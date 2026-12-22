// Proxy NetEase Cloud Music lyric + album detail for the song request player (avoids browser CORS).
// GET /api/lyric?id=<songId>  ->  { lrc, tlrc, album, pic }
const H = { "User-Agent": "Mozilla/5.0", Referer: "https://music.163.com/" };

export async function onRequestGet({ request }) {
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^\d{1,12}$/.test(id)) {
    return new Response(JSON.stringify({ error: "bad id" }), { status: 400, headers: { "content-type": "application/json" } });
  }
  const [lr, dr] = await Promise.all([
    fetch(`https://music.163.com/api/song/lyric?id=${id}&lv=1&tv=1`, { headers: H }).then((r) => r.json()).catch(() => null),
    fetch(`https://music.163.com/api/song/detail/?id=${id}&ids=%5B${id}%5D`, { headers: H }).then((r) => r.json()).catch(() => null),
  ]);
  const s = dr?.songs?.[0];
  const pic = s?.album?.picUrl ? `${s.album.picUrl.replace(/^http:/, "https:")}?param=120y120` : "";
  const out = {
    lrc: lr?.lrc?.lyric || "",
    tlrc: lr?.tlyric?.lyric || "",
    album: s?.album?.name || "",
    pic,
  };
  return new Response(JSON.stringify(out), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=604800, stale-while-revalidate=86400",
    },
  });
}
