import { json, isAdmin } from "../../../lib/util.js";

// Same caps as api/ask.js: per visitor per hour, then the qwen and glm daily budgets (sliding 24 h windows in `hits`).
const ASK_LIMITS = { hour: 20, qwen: 150, cheap: 1000 };

// Tables other than messages/hits are created lazily by their own endpoints, so a missing one just reads as empty.
const first = async (stmt) => { try { return await stmt.first(); } catch { return null; } };
const all = async (stmt) => { try { return (await stmt.all()).results; } catch { return []; } };

export async function onRequestGet({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: "仅站长可见" }, 403);
  const db = env.DB;
  const now = Date.now(), day = now - 864e5, hour = now - 36e5;
  const today = Math.floor((now + 8 * 36e5) / 864e5) * 864e5 - 8 * 36e5; // midnight, China time
  const weekStart = today - 6 * 864e5;
  const [visits, msgs, latest, ask, content, weekRows, topPages, topRegions, devices, recentVisits, pkCount, sessCount] = await Promise.all([
    first(db.prepare(`SELECT COUNT(*) AS pv, COUNT(DISTINCT vid) AS uv, COALESCE(SUM(ts >= ?1), 0) AS today,
      COUNT(DISTINCT CASE WHEN ts >= ?1 THEN vid END) AS uvToday, COALESCE(SUM(ts > ?2), 0) AS pv24,
      COUNT(DISTINCT CASE WHEN ts > ?2 THEN vid END) AS uv24 FROM visits`).bind(today, day)),
    first(db.prepare("SELECT COUNT(*) AS total, COALESCE(SUM(hidden), 0) AS hidden, COALESCE(SUM(created >= ?), 0) AS today, COALESCE(SUM(reply IS NULL), 0) AS unreplied FROM messages").bind(today)),
    all(db.prepare("SELECT id, name, text, reply, hidden, created FROM messages ORDER BY created DESC LIMIT 6")),
    first(db.prepare(`SELECT COALESCE(SUM(kind = 'ask-day' AND ts > ?1), 0) AS qwen, COALESCE(SUM(kind = 'ask-day-cheap' AND ts > ?1), 0) AS cheap,
      COALESCE(SUM(kind = 'ask' AND ts > ?2), 0) AS hour, COUNT(DISTINCT CASE WHEN kind = 'ask' AND ts > ?1 THEN ip END) AS askers,
      COALESCE(SUM(kind = 'post' AND ts > ?1), 0) AS posts FROM hits WHERE ts > ?1`).bind(day, hour)),
    first(db.prepare("SELECT COUNT(*) AS n, MAX(updated) AS last FROM content")),
    all(db.prepare("SELECT ts, vid FROM visits WHERE ts >= ?1").bind(weekStart)),
    all(db.prepare("SELECT path, COALESCE(MAX(title), path) AS title, COUNT(*) AS pv, COUNT(DISTINCT vid) AS uv FROM visits GROUP BY path ORDER BY pv DESC LIMIT 8")),
    all(db.prepare("SELECT country, region, city, COUNT(*) AS pv, COUNT(DISTINCT vid) AS uv FROM visits GROUP BY country, region, city ORDER BY uv DESC, pv DESC LIMIT 8")),
    all(db.prepare("SELECT COALESCE(device, '未知设备') AS device, COUNT(*) AS pv, COUNT(DISTINCT vid) AS uv FROM visits GROUP BY device ORDER BY uv DESC, pv DESC LIMIT 6")),
    all(db.prepare("SELECT ts, vid, path, title, country, region, city, device FROM visits ORDER BY ts DESC LIMIT 8")),
    first(db.prepare("SELECT COUNT(*) AS n FROM passkeys")),
    first(db.prepare("SELECT COUNT(*) AS n FROM passkey_sessions WHERE expires > ?1").bind(now)),
  ]);

  // Build 7-day daily trend buckets (China time)
  const buckets = Array.from({ length: 7 }, (_, i) => {
    const start = weekStart + i * 864e5;
    const d = new Date(start + 8 * 36e5);
    return {
      start,
      end: start + 864e5,
      day: `${String(d.getUTCMonth() + 1).padStart(2, "0")}.${String(d.getUTCDate()).padStart(2, "0")}`,
      pv: 0,
      vids: new Set(),
    };
  });
  for (const r of weekRows) {
    const idx = Math.floor((r.ts - weekStart) / 864e5);
    if (idx >= 0 && idx < 7) {
      buckets[idx].pv++;
      if (r.vid) buckets[idx].vids.add(r.vid);
    }
  }
  const trend = buckets.map((b) => ({ day: b.day, pv: b.pv, uv: b.vids.size }));

  return json({
    now,
    visits,
    messages: msgs && { ...msgs, latest: latest.map((m) => ({ ...m, hidden: !!m.hidden })) },
    ask: ask && { ...ask, limits: ASK_LIMITS },
    content: content || { n: 0, last: null },
    trend,
    topPages,
    topRegions,
    devices,
    recentVisits,
    security: { passkeys: pkCount?.n ?? 0, sessions: sessCount?.n ?? 0 },
  });
}
