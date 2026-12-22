/* ───── 4D Tesseract (四維超立方体) Continuous-Flow Global Portal Engine ─────
 * - Global entry across all pages (top-bar ❖ 4D or T key); right-click or ESC returns cleanly.
 * - Rich 4D Prism: 24 depth-sorted translucent glass faces + 32 luminous edges + 8 live cell worlds
 *   (real photos, motifs, live micro-graphics) shimmering INSIDE the flowing 4D hypercube.
 * - Continuous Dimension Zoom (dim in [0, 2]) driven smoothly by mouse wheel / pinch or click:
 *     dim = 0.0 -> Unified 4D Hypercube (breathing gently within viewport bounds)
 *     dim = 1.0 -> Flowing 3D Orbital Constellation (8 cubic cells continuously orbiting in 3D!)
 *     dim = 2.0 -> Flowing 2D Hyperplane Slices (real-time polygonal portal cuts drifting in orbit!)
 * - Drag anywhere to rotate 3D/4D perspective; click any orbiting cell to dive straight into that page.
 */
(function () {
  if (window.ColoraiHyper) return;

  const CELLS = [
    {
      key: "posts", num: "壱", colorName: "橙", label: "随记", sub: "JOURNAL · x = -1",
      href: "posts/index.html", color: "#e86a17", axis: 0, sign: -1,
      motto: "想到什么写什么，字里行间留着季节。",
      photo: "assets/photos/thumb/t-shibuya-sky.webp", motif: "assets/motifs/words.svg", badge: "10 篇随记",
      tags: ["维港，十月一日", "北京五天", "电赛四天三夜"],
    },
    {
      key: "about", num: "弐", colorName: "青", label: "档案", sub: "PROFILE · x = +1",
      href: "about.html", color: "#34c6ff", axis: 0, sign: 1,
      motto: "湖大电气 · 经历、五维雷达与今日运势。",
      photo: "assets/bg/roof-day.webp", motif: "assets/motifs/profile.svg", badge: "HNU · 2027", kind: "radar",
      tags: ["五维雷达", "时间轴回望", "今日运势测算"],
    },
    {
      key: "works", num: "参", colorName: "赤", label: "作品", sub: "WORKS · y = -1",
      href: "about.html#works", color: "#e5191c", axis: 1, sign: -1,
      motto: "三相逆变、SST、FPGA 与代码图纸。",
      photo: "assets/bg/works-red.svg", motif: "assets/motifs/works.svg", badge: "THD < 0.3%", kind: "wave",
      tags: ["三相能量回馈", "四电平 SST", "VGA 贪吃蛇"],
    },
    {
      key: "gallery", num: "肆", colorName: "紫", label: "相册", sub: "ALBUM · y = +1",
      href: "gallery.html", color: "#c792ff", axis: 1, sign: 1,
      motto: "按时间排好的七十余帧旅行与日常。",
      photo: "assets/photos/thumb/hk-ferry.webp", motif: "assets/motifs/memories.svg", badge: "79 帧记忆",
      tags: ["香港 M+ 维港", "东京江之电", "深圳湾夜景"],
    },
    {
      key: "travel", num: "伍", colorName: "緑", label: "旅途", sub: "TRAVEL · z = -1",
      href: "about.html#travel", color: "#18a974", axis: 2, sign: -1,
      motto: "走过二十二座城市，记住二十二个季节。",
      photo: "assets/photos/thumb/e-enoden.webp", motif: "assets/motifs/travel.svg", badge: "22 座城市",
      tags: ["交互点阵地球", "日本巡礼", "大湾区与山城"],
    },
    {
      key: "friends", num: "陸", colorName: "黄", label: "友链", sub: "LINKS · z = +1",
      href: "friends.html", color: "#f0b90b", axis: 2, sign: 1,
      motto: "海内存知己，去看看朋友们的房间。",
      photo: "assets/photos/thumb/y-fireworks.webp", motif: "assets/motifs/cat.svg", badge: "SOCIAL LINK",
      tags: ["Rain Chen", "木球小屋", "BBBNicolas"],
    },
    {
      key: "log", num: "柒", colorName: "藍", label: "日志", sub: "LOG · w = -1",
      href: "log.html", color: "#5b8cff", axis: 3, sign: -1,
      motto: "从一张名片长成色彩物語的十二次进化。",
      photo: "assets/bg/log-indigo.svg", motif: "assets/motifs/log.svg", badge: "v1 → v12", kind: "nodes",
      tags: ["萌芽 v1–v4", "成型 v5–v8", "进化 v9–v12"],
    },
    {
      key: "guestbook", num: "捌", colorName: "白", label: "留言", sub: "MESSAGE · w = +1",
      href: "guestbook.html", color: "#f3f0e9", axis: 3, sign: 1,
      motto: "路过这间四维回廊，留一句话再走。",
      photo: "assets/photos/thumb/cq-night.webp", motif: "assets/motifs/guestbook.svg", badge: "でんごん",
      tags: ["无需登录", "国内直连", "欢迎留墨"],
    },
  ];

  // 16 vertices of Q4
  const VERTS = [];
  for (let i = 0; i < 16; i++) {
    VERTS.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
  }
  // 32 edges of Q4
  const EDGES = [];
  for (let i = 0; i < 16; i++) {
    for (let b = 0; b < 4; b++) {
      const j = i ^ (1 << b);
      if (j > i) EDGES.push([i, j, b]);
    }
  }
  // 24 square 2D faces of Q4 (fix 2 axes, vary the other 2)
  const FACES = [];
  const AXIS_COLORS = ["#e86a17", "#34c6ff", "#18a974", "#c792ff", "#f0b90b", "#e5191c"];
  let fColorIdx = 0;
  for (let a = 0; a < 4; a++) {
    for (let b = a + 1; b < 4; b++) {
      const fixed = [0, 1, 2, 3].filter((k) => k !== a && k !== b);
      for (const s0 of [0, 1]) {
        for (const s1 of [0, 1]) {
          const base = (s0 << fixed[0]) | (s1 << fixed[1]);
          const v0 = base;
          const v1 = base | (1 << a);
          const v2 = base | (1 << a) | (1 << b);
          const v3 = base | (1 << b);
          FACES.push({ v: [v0, v1, v2, v3], color: AXIS_COLORS[fColorIdx % AXIS_COLORS.length] });
        }
      }
      fColorIdx++;
    }
  }

  // Local 3D cube geometry for each cell
  for (let idx = 0; idx < CELLS.length; idx++) {
    const cell = CELLS[idx];
    const localV = [];
    for (let k = 0; k < 8; k++) localV.push([k & 1 ? 1 : -1, k & 2 ? 1 : -1, k & 4 ? 1 : -1]);
    const localE = [];
    for (let k = 0; k < 8; k++) {
      for (let b = 0; b < 3; b++) {
        const m = k ^ (1 << b);
        if (m > k) localE.push([k, m]);
      }
    }
    cell.localV = localV;
    cell.localE = localE;
    // Evenly spaced 360-degree dual-elevation 3D ring so all 8 orbiting cells stay well-separated
    const theta = (idx / CELLS.length) * Math.PI * 2;
    const elev = idx % 2 === 0 ? 0.56 : -0.56;
    cell.orbitBase = [
      Math.cos(theta) * 1.05,
      elev,
      Math.sin(theta) * 1.05,
    ];
  }

  const imgCache = new Map();
  const getRoot = () => document.documentElement.dataset.root || "";
  function loadAsset(relPath) {
    if (!relPath) return null;
    if (imgCache.has(relPath)) return imgCache.get(relPath);
    const im = new Image();
    im.decoding = "async";
    im.src = getRoot() + relPath;
    imgCache.set(relPath, im);
    return im;
  }
  function preloadAllAssets() {
    for (const c of CELLS) {
      if (c.photo) loadAsset(c.photo);
      if (c.motif) loadAsset(c.motif);
    }
  }

  function drawImageCover(ctx, im, cx, cy, size) {
    if (!im || !im.complete || !im.naturalWidth) return false;
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const s = Math.max(size / iw, size / ih);
    ctx.drawImage(im, cx - (iw * s) / 2, cy - (ih * s) / 2, iw * s, ih * s);
    return true;
  }
  function drawImageContain(ctx, im, cx, cy, wMax, hMax) {
    if (!im || !im.complete || !im.naturalWidth) return false;
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const s = Math.min(wMax / iw, hMax / ih);
    ctx.drawImage(im, cx - (iw * s) / 2, cy - (ih * s) / 2, iw * s, ih * s);
    return true;
  }

  function rotPlane(p, a, b, ang) {
    const c = Math.cos(ang), s = Math.sin(ang);
    const pa = p[a], pb = p[b];
    p[a] = pa * c - pb * s;
    p[b] = pa * s + pb * c;
  }

  function project4D(v, angs, d4 = 3.2, d3 = 4.8) {
    const p = [v[0], v[1], v[2], v[3]];
    rotPlane(p, 0, 3, angs.xw);
    rotPlane(p, 1, 2, angs.yz);
    rotPlane(p, 2, 3, angs.zw);
    rotPlane(p, 0, 2, angs.xz);
    rotPlane(p, 0, 1, angs.xy);
    const wScale = d4 / (d4 - p[3]);
    const x3 = p[0] * wScale, y3 = p[1] * wScale, z3 = p[2] * wScale;
    const zScale = d3 / (d3 - z3);
    return { x: x3 * zScale, y: y3 * zScale, z: z3, w: p[3], s: wScale * zScale };
  }

  function project3D(v, rx, ry, rz, d3 = 4.6) {
    const p = [v[0], v[1], v[2]];
    rotPlane(p, 0, 2, ry);
    rotPlane(p, 1, 2, rx);
    rotPlane(p, 0, 1, rz);
    const s = d3 / (d3 - p[2]);
    return { x: p[0] * s, y: p[1] * s, z: p[2], s };
  }

  function sliceCube2D(localV, localE, rx, ry, rz, sliceZ) {
    const rotV = localV.map((v) => {
      const p = [v[0], v[1], v[2]];
      rotPlane(p, 0, 2, ry);
      rotPlane(p, 1, 2, rx);
      rotPlane(p, 0, 1, rz);
      return p;
    });
    const pts = [];
    for (const [i, j] of localE) {
      const a = rotV[i], b = rotV[j];
      const da = a[2] - sliceZ, db = b[2] - sliceZ;
      if ((da >= 0 && db <= 0) || (da <= 0 && db >= 0)) {
        const denom = a[2] - b[2];
        if (Math.abs(denom) < 1e-5) continue;
        const t = (a[2] - sliceZ) / denom;
        if (t >= 0 && t <= 1) pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    if (pts.length < 3) return [];
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0]; cy += p[1]; }
    cx /= pts.length; cy /= pts.length;
    pts.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
    return pts;
  }

  function drawSliceInterior(ctx, cell, px, py, r, now, alpha, compact = false) {
    ctx.save();
    const ph = cell.photo ? loadAsset(cell.photo) : null;
    if (ph && ph.complete && ph.naturalWidth) {
      ctx.globalAlpha = alpha * 0.78;
      drawImageCover(ctx, ph, px, py, r * 2.15);
      ctx.fillStyle = "#050b1f";
      ctx.globalAlpha = alpha * 0.34;
      ctx.fillRect(px - r * 1.2, py - r * 1.2, r * 2.4, r * 2.4);
      ctx.fillStyle = cell.color;
      ctx.globalAlpha = alpha * 0.16;
      ctx.fillRect(px - r * 1.2, py - r * 1.2, r * 2.4, r * 2.4);
    } else {
      const g = ctx.createRadialGradient(px, py, 2, px, py, r * 1.25);
      g.addColorStop(0, cell.color + "52");
      g.addColorStop(1, "#070c1e");
      ctx.fillStyle = g;
      ctx.globalAlpha = alpha * 0.92;
      ctx.fillRect(px - r * 1.2, py - r * 1.2, r * 2.4, r * 2.4);
    }

    if (!compact) {
      if (cell.kind === "wave") {
        ctx.globalAlpha = alpha * 0.85;
        const phases = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
        const cols = ["#ffe330", "#ff6b6b", "#ffffff"];
        for (let p = 0; p < 3; p++) {
          ctx.beginPath();
          for (let k = -14; k <= 14; k++) {
            const x = px + (k / 14) * r * 0.9;
            const y = py + Math.sin(k * 0.35 + now * 0.004 + phases[p]) * r * 0.3;
            if (k === -14) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = cols[p];
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      } else if (cell.kind === "radar") {
        ctx.globalAlpha = alpha * 0.75;
        ctx.strokeStyle = "#34c6ff";
        ctx.lineWidth = 1;
        const stats = [1, 0.82, 0.85, 1, 0.96];
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
          const x = px + Math.cos(a) * r * 0.56 * stats[k];
          const y = py + Math.sin(a) * r * 0.56 * stats[k];
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(52, 198, 255, 0.25)";
        ctx.fill();
        ctx.stroke();
      } else if (cell.kind === "nodes") {
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = "#7aa7ff";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px - r * 0.62, py + r * 0.18);
        ctx.lineTo(px + r * 0.62, py - r * 0.18);
        ctx.stroke();
        for (let k = 0; k < 5; k++) {
          const t = k / 4;
          ctx.beginPath();
          ctx.arc(px - r * 0.62 + t * r * 1.24, py + r * 0.18 - t * r * 0.36, k === 4 ? 3.8 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = k === 4 ? "#ffffff" : "#7aa7ff";
          ctx.fill();
        }
      }
    }

    const mf = cell.motif ? loadAsset(cell.motif) : null;
    if (mf && mf.complete && mf.naturalWidth) {
      ctx.globalAlpha = alpha * (cell.photo ? 0.48 : 0.72);
      drawImageContain(ctx, mf, px, py, r * 1.1, r * 1.1);
    }

    if (!compact && r > 32) {
      ctx.globalAlpha = alpha * 0.88;
      ctx.fillStyle = "rgba(5, 11, 31, 0.74)";
      ctx.fillRect(px - r * 0.62, py + r * 0.46, r * 1.24, 15);
      ctx.fillStyle = cell.color;
      ctx.font = '700 9.5px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cell.badge, px, py + r * 0.46 + 7.5);
    }
    ctx.restore();
  }

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function navigateTo(href) {
    const a = document.createElement("a");
    a.href = getRoot() + href;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  const MODE_KEY = "colorai-4d-mode";
  const is4DMode = () => sessionStorage.getItem(MODE_KEY) === "1";
  const set4DMode = (on) => {
    try {
      if (on) sessionStorage.setItem(MODE_KEY, "1");
      else sessionStorage.removeItem(MODE_KEY);
    } catch {}
    document.body.classList.toggle("mode-4d", !!on);
    document.dispatchEvent(new CustomEvent("colorai:4dmode", { detail: !!on }));
  };
  if (is4DMode()) document.body.classList.add("mode-4d");

  /* ───── Global Full-Screen 4D Tesseract Continuous-Flow Observatory ───── */
  let overlay = null;

  function openOverlay(opts = {}) {
    if (overlay) return;
    set4DMode(true);
    preloadAllAssets();
    const ov = document.createElement("div");
    ov.id = "hyper-overlay";
    ov.className = "hyper-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "四维超立方体切面空间");
    ov.innerHTML = `
      <canvas class="hyper-full-canvas"></canvas>
      <div class="hyper-hud-top">
        <div class="hyper-brand">
          <span class="hyper-k">4D TESSERACT // 四次元回廊 · 全新交互模式</span>
          <b class="hyper-title">色彩物語 · 连续降维视窗</b>
        </div>
        <div class="hyper-dim-gauge" aria-live="polite">
          <span class="hd-lbl" data-d="0">4D</span>
          <span class="hd-track"><i id="hd-dot"></i></span>
          <span class="hd-lbl" data-d="1">3D</span>
          <span class="hd-track"><i id="hd-dot2"></i></span>
          <span class="hd-lbl" data-d="2">2D</span>
          <em id="hd-readout">3.5D</em>
        </div>
        <button type="button" class="hyper-close" aria-label="退出四维模式">× 退出 4D 模式</button>
      </div>
      <div class="hyper-info" id="hyper-info" hidden>
        <div class="hi-thumb">
          <img class="hi-img" alt="">
          <img class="hi-motif" alt="">
          <span class="hi-chip"></span>
        </div>
        <div class="hi-body">
          <div class="hi-top"><span class="hi-badge"></span><em class="hi-sub"></em></div>
          <b class="hi-name"></b>
          <p class="hi-motto"></p>
          <div class="hi-tags"></div>
          <span class="hi-go">点击潜入此页面（进入后右键返回四维空间） →</span>
        </div>
      </div>
      <div class="hyper-hud-bot">
        <label class="hyper-w-ctrl">
          <span>W 轴相位</span>
          <input type="range" id="hyper-w-range" min="-100" max="100" value="0" aria-label="第四维相位">
          <i id="hyper-w-val">w = 0.00</i>
        </label>
        <span class="hyper-hint">滚轮 / 点击平滑切换 4D ↔ 3D ↔ 2D · 拖拽旋转 · 点击切面进入（页面内右键回到这里） · ESC 退出 4D</span>
        <span class="hyper-ang" id="hyper-ang">XW 000° · YZ 000°</span>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
    overlay = ov;

    const canvas = ov.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const infoBox = ov.querySelector("#hyper-info");
    const wRange = ov.querySelector("#hyper-w-range");
    const wVal = ov.querySelector("#hyper-w-val");
    const angEl = ov.querySelector("#hyper-ang");
    const hdReadout = ov.querySelector("#hd-readout");
    const hdDot1 = ov.querySelector("#hd-dot");
    const hdDot2 = ov.querySelector("#hd-dot2");
    const hdLabels = [...ov.querySelectorAll(".hd-lbl")];

    let w = window.innerWidth, h = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    // Continuous state: dim in [0, 2] (0 = 4D Prism, 1 = 3D Flowing Orbit, 2 = 2D Flowing Slices)
    const angs = { xw: 0.45, yz: 0.28, zw: 0.2, xz: 0.52, xy: 0.12 };
    let orbitYaw = 0, orbitPitch = 0.22;
    let velX = 0, velY = 0, dragging = false, moved = false, lx = 0, ly = 0;
    let pointerX = -999, pointerY = -999;
    const initD = typeof opts.initialDim === "number" ? clamp(opts.initialDim, 0, 2) : 0.5;
    let dim = initD;
    let targetDim = initD;
    let openT = 0;
    let manualW = 0;
    let wManualActive = false;
    let hovered = -1;
    let diving = null;
    let raf = 0;

    const dust = Array.from({ length: 85 }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, sz: 0.8 + Math.random() * 1.4,
    }));

    requestAnimationFrame(() => ov.classList.add("on"));

    wRange.addEventListener("input", () => {
      wManualActive = true;
      manualW = Number(wRange.value) / 100;
      wVal.textContent = `w = ${manualW.toFixed(2)}`;
    });

    function close(exitMode = true) {
      if (!overlay) return;
      if (exitMode) set4DMode(false);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("contextmenu", onContext, true);
      ov.classList.remove("on");
      document.body.style.overflow = "";
      const ref = ov;
      overlay = null;
      setTimeout(() => ref.remove(), 260);
    }

    // Right-click inside 4D observatory: if in 3D/2D fold smoothly back to 4D; if already at 4D exit 4D mode cleanly
    const onContext = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (targetDim > 0.35) targetDim = 0;
      else close(true);
    };
    window.addEventListener("contextmenu", onContext, true);
    ov.querySelector(".hyper-close").addEventListener("click", () => close(true));

    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === " ") {
        e.preventDefault();
        targetDim = targetDim < 0.5 ? 1 : targetDim < 1.5 ? 2 : 0;
      } else if (e.key === "ArrowDown" || e.key === "+") {
        targetDim = clamp(targetDim + 0.35, 0, 2);
      } else if (e.key === "ArrowUp" || e.key === "-") {
        targetDim = clamp(targetDim - 0.35, 0, 2);
      } else if (/^[1-8]$/.test(e.key) && !diving) {
        diving = { idx: Number(e.key) - 1, t: 0 };
      }
    };
    window.addEventListener("keydown", onKey);

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true; moved = false;
      lx = e.clientX; ly = e.clientY;
      pointerX = e.clientX; pointerY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      pointerX = e.clientX; pointerY = e.clientY;
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      if (Math.hypot(dx, dy) > 5) moved = true;
      lx = e.clientX; ly = e.clientY;
      velX = dx * 0.0075; velY = dy * 0.0075;
      angs.xz += velX; angs.yz += velY;
      orbitYaw += velX * 0.9;
      orbitPitch = clamp(orbitPitch + velY * 0.6, -0.85, 0.85);
    });
    canvas.addEventListener("pointerup", () => { dragging = false; });
    canvas.addEventListener("pointercancel", () => { dragging = false; });

    // Mouse wheel smoothly zooms continuously between 4D (0) <-> 3D (1) <-> 2D (2)!
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      targetDim = clamp(targetDim + e.deltaY * 0.0016, 0, 2);
      angs.xw += e.deltaY * 0.0012;
    }, { passive: false });

    const cellRects = CELLS.map(() => ({ cx: 0, cy: 0, r: 60 }));

    // Click: if on a scattered cell (dim > 0.35) -> dive in! Otherwise smoothly advance 4D -> 3D -> 2D -> 4D!
    canvas.addEventListener("click", (e) => {
      if (moved || diving) { moved = false; return; }
      const mx = e.clientX, my = e.clientY;
      if (dim > 0.35) {
        let hit = -1, bestD = Infinity;
        for (let i = 0; i < CELLS.length; i++) {
          const cr = cellRects[i];
          const d = Math.hypot(mx - cr.cx, my - cr.cy);
          if (d < cr.r && d < bestD) { bestD = d; hit = i; }
        }
        if (hit >= 0) { diving = { idx: hit, t: 0 }; return; }
      }
      // Cycle continuous dimension smoothly on click
      targetDim = targetDim < 0.5 ? 1 : targetDim < 1.5 ? 2 : 0;
    });

    function updateInfoBox(idx) {
      if (idx < 0 || diving) { infoBox.hidden = true; return; }
      const c = CELLS[idx];
      infoBox.hidden = false;
      infoBox.style.setProperty("--hc", c.color);
      const img = infoBox.querySelector(".hi-img");
      const mf = infoBox.querySelector(".hi-motif");
      if (img) { img.src = c.photo ? getRoot() + c.photo : ""; img.hidden = !c.photo; }
      if (mf) { mf.src = c.motif ? getRoot() + c.motif : ""; mf.hidden = !c.motif; }
      infoBox.querySelector(".hi-chip").textContent = c.badge;
      infoBox.querySelector(".hi-badge").textContent = `${c.num} · 色彩物語・${c.colorName}`;
      infoBox.querySelector(".hi-name").textContent = c.label;
      infoBox.querySelector(".hi-sub").textContent = c.sub;
      infoBox.querySelector(".hi-motto").textContent = c.motto;
      infoBox.querySelector(".hi-tags").innerHTML = (c.tags || []).map((t) => `<span>${t}</span>`).join("");
    }

    let last = performance.now();
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      openT = Math.min(1, openT + dt * 2.1);
      // Smooth spring interpolation for continuous dimension zoom (4D <-> 3D <-> 2D)
      dim += (targetDim - dim) * Math.min(1, dt * 4.8);
      const scatter = smoothstep(0.02, 1.0, dim);  // 0 -> 1 as 4D unfolds to 3D
      const slice2d = smoothstep(1.0, 1.98, dim);  // 0 -> 1 as 3D slices into 2D

      const orbitSlow = hovered >= 0 ? 0.16 : 1;
      if (!dragging) {
        velX *= 0.92; velY *= 0.92;
        angs.xz += velX + (reduceMotion() ? 0 : 0.22 * dt * orbitSlow);
        angs.yz += velY + (reduceMotion() ? 0 : 0.13 * dt * orbitSlow);
        orbitYaw += velX * 0.8 + (reduceMotion() ? 0 : 0.26 * dt * orbitSlow);
      }
      if (!reduceMotion()) {
        angs.xw += 0.42 * dt * orbitSlow;
        angs.zw += 0.24 * dt * orbitSlow;
        if (!wManualActive) {
          manualW = Math.sin(now * 0.0012) * 0.65;
          wRange.value = String(Math.round(manualW * 100));
          wVal.textContent = `w = ${manualW.toFixed(2)}`;
        }
      }

      if (diving) {
        diving.t += dt * 1.9;
        if (diving.t >= 1) {
          const targetHref = CELLS[diving.idx].href;
          // Keep 4D mode active so right-clicking inside the target page brings you right back to 4D space!
          close(false);
          navigateTo(targetHref);
          return;
        }
      }

      // Cosmic SHAFT dark background
      ctx.fillStyle = "#050b1f";
      ctx.fillRect(0, 0, w, h);

      const auraColor = hovered >= 0 ? CELLS[hovered].color : "#34c6ff";
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.58);
      bgGrad.addColorStop(0, auraColor + "26");
      bgGrad.addColorStop(0.55, "#08143833");
      bgGrad.addColorStop(1, "#04081400");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      for (const d of dust) {
        ctx.fillStyle = `rgba(159, 233, 255, ${0.14 + d.z * 0.2})`;
        ctx.fillRect((d.x * w + now * 0.007 * d.z) % w, d.y * h, d.sz, d.sz);
      }

      const cx = w / 2, cy = h / 2;
      const enterE = easeOut(openT);
      // Bounded harmonic breathing strictly within viewport safe margins (never clips off-screen!)
      const breath = reduceMotion() ? 1 : 1 + Math.sin(now * 0.0011) * 0.055;
      const safeMin = Math.min(w - 96, h - 170);
      const coreScale = safeMin * 0.225 * (0.45 + 0.55 * enterE) * breath * (1 - scatter * 0.36);

      // Subtle astrolabe framing ring
      ctx.save();
      ctx.strokeStyle = "rgba(159, 233, 255, 0.12)";
      ctx.lineWidth = 1;
      const ringR = safeMin * (0.38 + scatter * 0.06) * breath;
      ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([4, 10]);
      ctx.beginPath(); ctx.arc(cx, cy, ringR * 0.72, angs.xw * 0.4, angs.xw * 0.4 + Math.PI * 1.7); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 1. Rich 4D Prism Core: 24 depth-sorted translucent glass faces + 32 luminous edges
      const coreAlpha = (1 - scatter * 0.62) * (diving ? Math.max(0, 1 - diving.t * 2) : 1);
      const proj = VERTS.map((v) => project4D(v, angs));

      // Sort & render 24 translucent glass faces back-to-front so 4D view feels lush & volumetric!
      const sortedFaces = FACES.map((f) => {
        const zAvg = (proj[f.v[0]].z + proj[f.v[1]].z + proj[f.v[2]].z + proj[f.v[3]].z) * 0.25;
        const wAvg = (proj[f.v[0]].w + proj[f.v[1]].w + proj[f.v[2]].w + proj[f.v[3]].w) * 0.25;
        return { f, depth: zAvg + wAvg * 0.6 };
      }).sort((a, b) => a.depth - b.depth);

      ctx.save();
      for (const { f, depth } of sortedFaces) {
        const p0 = proj[f.v[0]], p1 = proj[f.v[1]], p2 = proj[f.v[2]], p3 = proj[f.v[3]];
        ctx.beginPath();
        ctx.moveTo(cx + p0.x * coreScale, cy + p0.y * coreScale);
        ctx.lineTo(cx + p1.x * coreScale, cy + p1.y * coreScale);
        ctx.lineTo(cx + p2.x * coreScale, cy + p2.y * coreScale);
        ctx.lineTo(cx + p3.x * coreScale, cy + p3.y * coreScale);
        ctx.closePath();
        ctx.fillStyle = f.color;
        ctx.globalAlpha = coreAlpha * clamp(0.045 + depth * 0.025, 0.02, 0.11);
        ctx.fill();
      }
      ctx.restore();

      // 32 luminous edges of the 4D hypercube
      const AXIS_COL = ["#e86a17", "#34c6ff", "#18a974", "#c792ff"];
      ctx.save();
      for (const [i, j, b] of EDGES) {
        const a = proj[i], p2 = proj[j];
        ctx.beginPath();
        ctx.moveTo(cx + a.x * coreScale, cy + a.y * coreScale);
        ctx.lineTo(cx + p2.x * coreScale, cy + p2.y * coreScale);
        ctx.strokeStyle = AXIS_COL[b];
        ctx.globalAlpha = coreAlpha * clamp(0.45 + (a.w + p2.w) * 0.24, 0.16, 0.92);
        ctx.lineWidth = 1.2 + Math.max(0, (a.w + p2.w) * 0.4);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Compute wider, well-spaced continuous flowing 3D orbital positions for all 8 cells
      const orbitRx = Math.min(w * 0.42, 540) * breath;
      const orbitRy = Math.min(h * 0.31, 275) * breath;

      const cellDrawList = [];
      for (let i = 0; i < CELLS.length; i++) {
        const cell = CELLS[i];
        // Folded 4D cell centroid inside the hypercube
        const cv = [0, 0, 0, 0];
        cv[cell.axis] = cell.sign * 0.78;
        const fp = project4D(cv, angs);
        const fx = cx + fp.x * coreScale;
        const fy = cy + fp.y * coreScale;

        // Continuously flowing 3D wide dual-elevation orbit
        const ob = [cell.orbitBase[0], cell.orbitBase[1], cell.orbitBase[2]];
        const localPhase = reduceMotion() ? 0 : now * 0.0005 + i * 0.85;
        ob[1] += Math.sin(localPhase * 1.3) * 0.14;
        rotPlane(ob, 0, 2, orbitYaw);
        rotPlane(ob, 1, 2, orbitPitch);
        const persp = 3.8 / (3.8 - ob[2]);
        const sx = cx + ob[0] * orbitRx * persp;
        const sy = cy + ob[1] * orbitRy * persp;

        const scE = easeOut(scatter);
        // Clamp strictly inside safe viewport padding so spread-out cells never clip off-screen
        const padX = w < 720 ? 54 : 84, padY = 96;
        let px = clamp(lerp(fx, sx, scE), padX, w - padX);
        let py = clamp(lerp(fy, sy, scE), padY, h - padY);
        const depthScale = lerp(0.84 + fp.s * 0.16, 0.78 + persp * 0.25, scE);
        let cellR = lerp(Math.min(32, coreScale * 0.24), Math.min(w < 720 ? 38 : 54, safeMin * 0.084), scE) * depthScale;

        let cellAlpha = 1;
        if (diving) {
          const de = easeOut(diving.t);
          if (diving.idx === i) {
            px = lerp(px, cx, de);
            py = lerp(py, cy, de);
            cellR = lerp(cellR, Math.max(w, h) * 0.65, de * de);
          } else {
            cellAlpha = Math.max(0, 1 - de * 2.2);
          }
        }
        cellDrawList.push({ i, cell, px, py, cellR, depth: lerp(fp.z + fp.w * 0.5, ob[2], scE), cellAlpha, blurPx: 0 });
      }

      // Depth-sort cells back-to-front so nearer orbiting cells cleanly pass in front of farther ones!
      cellDrawList.sort((a, b) => a.depth - b.depth);

      // Zero-lag optical occlusion softening (no expensive Canvas ctx.filter Gaussian blur!)
      if (scatter > 0.25 && !diving) {
        for (let a = 0; a < cellDrawList.length; a++) {
          const rear = cellDrawList[a];
          let occ = 0;
          for (let b = a + 1; b < cellDrawList.length; b++) {
            const front = cellDrawList[b];
            const dist = Math.hypot(front.px - rear.px, front.py - rear.py);
            const thresh = (front.cellR + rear.cellR) * 1.32;
            if (dist < thresh) occ = Math.max(occ, 1 - dist / thresh);
          }
          const farDim = rear.depth < -0.25 ? Math.min(0.28, (-rear.depth - 0.25) * 0.35) : 0;
          rear.occ = occ;
          rear.cellAlpha *= Math.max(0.32, 1 - occ * 0.58 - farDim);
        }
      }

      // Hit-test hover (works in 4D, 3D, AND 2D so moving cursor onto any cell immediately previews that page!)
      let newHover = -1;
      for (let k = cellDrawList.length - 1; k >= 0; k--) {
        const it = cellDrawList[k];
        const hitR = Math.max(30, it.cellR * 1.18);
        cellRects[it.i] = { cx: it.px, cy: it.py, r: hitR };
        if (Math.hypot(pointerX - it.px, pointerY - it.py) < hitR) {
          newHover = it.i;
          break;
        }
      }

      // Render each of the 8 cells (inside 4D prism when dim~0, flowing 3D cubes at dim~1, flowing 2D slices at dim~2!)
      for (const it of cellDrawList) {
        const { i, cell, px, py, cellR, cellAlpha } = it;
        const isHov = hovered === i && !diving && dim > 0.35;
        const drawR = cellR * (isHov ? 1.16 : 1);
        const rx = angs.yz + i * 0.42;
        const ry = angs.xz + i * 0.55;
        const rz = angs.zw * 0.5 + i * 0.25;

        // Luminous filament connecting cell to central 4D core
        if (scatter > 0.06 && cellAlpha > 0.05) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = cell.color;
          ctx.globalAlpha = 0.14 * scatter * cellAlpha * (isHov ? 2.6 : 1);
          ctx.setLineDash([2, 6]);
          ctx.lineWidth = isHov ? 1.4 : 0.85;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = cellAlpha;

        // Embedded miniature portal inside 4D core (dim~0) smoothly expanding into full 3D portal (dim~1)
        const portalAlpha = cellAlpha * (0.68 + scatter * 0.32) * (1 - slice2d);
        if (portalAlpha > 0.04) {
          const fr = drawR * (0.72 + scatter * 0.32);
          ctx.save();
          if (scatter < 0.35) {
            ctx.beginPath();
            ctx.arc(px, py, fr, 0, Math.PI * 2);
          } else {
            ctx.beginPath();
            ctx.rect(px - fr * 0.9, py - fr * 0.9, fr * 1.8, fr * 1.8);
          }
          ctx.clip();
          drawSliceInterior(ctx, cell, px, py, fr, now, portalAlpha, scatter < 0.35);
          ctx.restore();

          // Rim border around cell
          ctx.strokeStyle = cell.color;
          ctx.globalAlpha = portalAlpha * (isHov ? 0.95 : 0.55);
          ctx.lineWidth = isHov ? 1.8 : 1.1;
          if (scatter < 0.35) {
            ctx.beginPath();
            ctx.arc(px, py, fr, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            const bk = 12;
            ctx.beginPath();
            ctx.moveTo(px - fr, py - fr + bk); ctx.lineTo(px - fr, py - fr); ctx.lineTo(px - fr + bk, py - fr);
            ctx.moveTo(px + fr - bk, py - fr); ctx.lineTo(px + fr, py - fr); ctx.lineTo(px + fr, py - fr + bk);
            ctx.moveTo(px - fr, py + fr - bk); ctx.lineTo(px - fr, py + fr); ctx.lineTo(px - fr + bk, py + fr);
            ctx.moveTo(px + fr - bk, py + fr); ctx.lineTo(px + fr, py + fr); ctx.lineTo(px + fr, py + fr - bk);
            ctx.stroke();
          }
        }

        // Flowing 3D Cubic Wireframe around each orbiting cell (peaks at dim = 1, fades as it flattens into 2D)
        const c3Alpha = cellAlpha * scatter * (1 - slice2d * 0.82);
        if (c3Alpha > 0.04) {
          const p3 = cell.localV.map((v) => project3D(v, rx, ry, rz));
          const s3 = drawR * 0.5;
          ctx.strokeStyle = cell.color;
          ctx.lineWidth = isHov ? 2 : 1.25;
          for (const [a, b] of cell.localE) {
            const pa = p3[a], pb = p3[b];
            ctx.globalAlpha = c3Alpha * clamp(0.72 + (pa.z + pb.z) * 0.22, 0.3, 1);
            ctx.beginPath();
            ctx.moveTo(px + pa.x * s3, py + pa.y * s3);
            ctx.lineTo(px + pb.x * s3, py + pb.y * s3);
            ctx.stroke();
          }
        }

        // Flowing 2D Hyperplane Cross-Section Polygon (emerges smoothly as dim -> 2!)
        const sliceZ = manualW * 1.05;
        const poly = sliceCube2D(cell.localV, cell.localE, rx, ry, rz, sliceZ);
        const s2Alpha = cellAlpha * scatter * (0.18 + slice2d * 0.82);
        if (poly.length >= 3 && s2Alpha > 0.05) {
          const s2 = drawR * (0.56 + slice2d * 0.32);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(px + poly[0][0] * s2, py + poly[0][1] * s2);
          for (let k = 1; k < poly.length; k++) ctx.lineTo(px + poly[k][0] * s2, py + poly[k][1] * s2);
          ctx.closePath();
          if (slice2d > 0.12) {
            ctx.save();
            ctx.clip();
            drawSliceInterior(ctx, cell, px, py, drawR * 0.96, now, cellAlpha * slice2d, false);
            ctx.restore();
          } else {
            ctx.fillStyle = cell.color;
            ctx.globalAlpha = s2Alpha * 0.18;
            ctx.fill();
          }
          ctx.strokeStyle = slice2d > 0.45 ? cell.color : "#ffffff";
          ctx.globalAlpha = s2Alpha * (0.65 + slice2d * 0.35);
          ctx.lineWidth = isHov ? 2.4 : 1.7;
          ctx.stroke();
          for (const pt of poly) {
            ctx.beginPath();
            ctx.arc(px + pt[0] * s2, py + pt[1] * s2, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.globalAlpha = s2Alpha * 0.95;
            ctx.fill();
          }
          ctx.restore();
        }

        // Kanji numeral & label (visible both gently in 4D and crisply in 3D/2D orbits!)
        if (!diving) {
          const fr = drawR * 1.06;
          ctx.globalAlpha = cellAlpha * (0.55 + scatter * 0.45);
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = cell.color;
          ctx.font = `900 ${scatter < 0.35 ? 13 : 18}px "Noto Serif SC", Georgia, serif`;
          ctx.fillText(cell.num, px, scatter < 0.35 ? py : py - fr - 12);
          if (scatter > 0.3) {
            ctx.fillStyle = "#f3f0e9";
            ctx.font = '700 12.5px "Noto Serif SC", Georgia, serif';
            ctx.fillText(`${cell.label} · ${cell.colorName}`, px, py + fr + 14);
          }
        }
        ctx.restore();
      }

      if (diving && diving.t > 0.55) {
        ctx.fillStyle = CELLS[diving.idx].color;
        ctx.globalAlpha = easeOut((diving.t - 0.55) / 0.45) * 0.92;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }

      if (newHover !== hovered) {
        hovered = newHover;
        canvas.style.cursor = hovered >= 0 ? "pointer" : (dragging ? "grabbing" : "grab");
        updateInfoBox(hovered);
      }

      // Update continuous 4D <-> 3D <-> 2D dimension gauge
      const dimVal = 4 - dim;
      if (hdReadout) hdReadout.textContent = `${dimVal.toFixed(1)}D`;
      if (hdDot1) hdDot1.style.width = `${clamp(dim, 0, 1) * 100}%`;
      if (hdDot2) hdDot2.style.width = `${clamp(dim - 1, 0, 1) * 100}%`;
      hdLabels.forEach((el) => {
        const d = Number(el.dataset.d);
        el.classList.toggle("on", Math.abs(dim - d) < 0.55);
      });

      if (angEl && Math.floor(now / 110) !== Math.floor((now - dt * 1000) / 110)) {
        const deg = (r) => String(((Math.round((r * 180) / Math.PI) % 360) + 360) % 360).padStart(3, "0");
        angEl.textContent = `XW ${deg(angs.xw)}° · YZ ${deg(angs.yz)}° · ZW ${deg(angs.zw)}°`;
      }
    }
    raf = requestAnimationFrame(frame);
  }

  window.ColoraiHyper = { openOverlay, is4DMode, set4DMode };
})();
