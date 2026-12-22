const EMAIL = "colorai@hnu.edu.cn";

const QUOTES = [
  { text: "明明报了电气想当技术大佬啊\n电路电机也想搞懂，可公式符号全都绕着我转呢", src: "碎碎念 · 2026.11" },
  { text: "还是在宿舍继续摸鱼吧，可连仿真软件都不会用\n一看到实验报告要交我就慌得原地打转", src: "碎碎念 · 2026.11" },
  { text: "每天晚上在便利店用仅剩的补助买关东煮\n将来想进个安稳电网，有大把时间混日子摸鱼", src: "碎碎念 · 2026.11" },
  { text: "干脆就快些成为靠谱的工程师吧\n这样就能幻想自己不用熬夜画电路图了\n報酬は入社後並行線で", src: "碎碎念 · 2026.11" },
  { text: "在静滞中随波逐流，\n在微动中厚积薄发，\n在浪潮中尽显本色。", src: "碎碎念 · 2025.09.04" },
  { text: "湖灯铺湿径，\n缓步偶随人影过，\n心闲步自轻。", src: "后湖散步 · 2026.05" },
  { text: "请务必日复一日地相信自己。", src: "碎碎念 · 2026.10" },
  { text: "一直在玩 jrpg 的寒假。", src: "碎碎念 · 2025.02.10" },
  { text: "时间越来越不够用了。。。", src: "碎碎念 · 2025.02.17" },
  { text: "今天可能算虚度了一天吧。", src: "碎碎念 · 2025.02.18" },
  { text: "自从开学以来坚持不熬夜，才发现不熬夜的好处（）", src: "碎碎念 · 2025.02.22" },
  { text: "自由总是伴随一种背叛现实的余韵。", src: "长文 · 2024" },
  { text: "第一次如此深刻地感受世界的盛大。", src: "长文 · 2024" },
  { text: "看完演唱会后的激动久久难以忘怀。", src: "长文 · 2024" },
  { text: "不论是哭是笑，夏秋总会来临。", src: "长文 · 2024" },
  { text: "季节自顾自地回旋。", src: "长文 · 2024" },
];

// Countdown rows on the about page, in Beijing time. kind "year" / "day" are built in.
// Other rows count down to `to` ("YYYY-MM-DD" or "YYYY-MM-DD HH:MM"); `from` adds a progress bar; `done` is shown once `to` has passed.
const COUNTDOWNS = [
  { kind: "year" },
  { kind: "day" },
  { label: "距离 2027 届毕业", from: "2023-09-01", to: "2027-06-30", done: "已毕业" },
];

// NetEase Cloud Music song ids: [id, title, artist, seconds]
const TRACKS = {
  P3R: [
    [2121025432, "Full Moon, Full Life", "Lotus Juice · 高橋あず美", 293],
    [2683990860, "It's Going Down Now (Live)", "高橋あず美 · Lotus Juice", 180],
    [2683990861, "Color Your Night (Live)", "高橋あず美 · Lotus Juice", 211],
    [403034, "Mass Destruction", "Lotus Juice · 川村ゆみ", 208],
    [403026, "When The Moon's Reaching Out Stars", "川村ゆみ", 155],
    [403002, "Burn My Dread", "川村ゆみ", 95],
    [403180, "キミの記憶", "川村ゆみ · P3 原版", 369],
    [403010, "Want To Be Close", "川村ゆみ · P3 原版", 153],
    [403082, "Changing Seasons", "アトラスサウンドチーム · P3 原版", 179],
    [507585438, "Soul Phrase -long ver.-", "喜多修平 · P3P", 181],
    [403028, "巌戸台分寮", "アトラスサウンドチーム · P3 原版", 151],
    [403040, "Deep Breath Deep Breath", "Lotus Juice · P3 原版", 141],
    [403090, "Master of Tartarus", "アトラスサウンドチーム · P3 原版", 211],
    [507585434, "Wiping All Out", "藤田真由美 · Lotus Juice · P3P", 160],
    [507585431, "A Way of Life", "藤田真由美 · P3P", 141],
    [507585433, "Time", "藤田真由美 · P3P", 168],
    [402252, "P3 fes", "川村ゆみ · Lotus Juice · P3F", 89],
    [402265, "Heartful Cry -special ver.-", "目黒将司 · P3F", 367],
  ],
  P4G: [
    [402742, "Your Affection", "平田志穂子", 172],
    [402801, "Reach Out To The Truth", "平田志穂子", 167],
    [402722, "Pursuing My True Self", "平田志穂子", 86],
    [402815, "Heartbeat, Heartbreak", "平田志穂子", 135],
    [402271, "Signs Of Love", "平田志穂子", 180],
    [401798, "Shadow World", "平田志穂子", 283],
    [401800, "Time To Make History", "平田志穂子", 152],
    [402868, "Never More", "平田志穂子", 397],
    [402808, "specialist", "平田志穂子", 133],
    [439915109, "I'll Face Myself", "目黒将司", 161],
    [402850, "Heaven", "平田志穂子", 180],
    [402757, "Backside Of The TV", "平田志穂子", 174],
    [402862, "The Almighty", "目黒将司", 279],
    [402745, "Like a dream come true", "目黒将司", 157],
    [402732, "New Days", "目黒将司", 138],
  ],
  P5R: [
    [2655083909, "Colors Flying High", "Lyn", 241],
    [1403087325, "Take Over", "Lyn", 189],
    [454231736, "Life Will Change", "Lyn", 262],
    [454224842, "Beneath the Mask", "Lyn", 277],
    [454224836, "Last Surprise", "Lyn", 235],
    [454224827, "Wake Up, Get Up, Get Out There", "Lyn", 277],
    [454231899, "Rivers In the Desert", "Lyn", 315],
    [454231738, "全ての人の魂の詩", "小宮知子", 338],
    [1403087374, "I believe", "Lyn", 271],
    [454224871, "Tokyo Daylight", "Lyn", 124],
    [454231747, "Blooming Villain", "アトラスサウンドチーム", 248],
    [454231893, "The Whims of Fate", "Lyn", 194],
    [1403087373, "Throw Away Your Mask", "Lyn", 242],
    [454224997, "星と僕らと", "Lyn", 429],
    [454231783, "Beneath the Mask -rain-", "Lyn", 279],
    [454224839, "Layer Cake", "アトラスサウンドチーム", 148],
    [1403081948, "Royal Days", "アトラスサウンドチーム", 258],
    [864433789, "Life Goes On (P5D-EDIT)", "アトラスサウンドチーム", 167],
    [864433787, "Keeper of Lust (P5D-EDIT)", "アトラスサウンドチーム", 207],
  ],
  "CITY POP": [
    [26127770, "Plastic Love", "竹内まりや", 296],
    [1982975742, "真夜中のドア〜stay with me", "松原みき", 312],
    [3437227347, "フライディ・チャイナタウン", "泰葉", 210],
    [2067451466, "Remember Summer Days", "杏里", 296],
    [1946176119, "Dance in the memories", "中原めいこ", 260],
    [1986635206, "中央フリーウェイ", "松任谷由実", 221],
    [1891872781, "Wonderland", "Night Tempo · BONNIE PINK", 258],
    [1824891295, "OH NO, OH YES!", "Tokimeki Records · ひかり", 271],
    [3362244830, "夏日漱石", "橘子海", 264],
  ],
  "FUTURE FUNK": [
    [422960375, "Rainbow Roads", "マクロスMACROSS 82-99 · Timid Soul", 190],
    [422977359, "Peach", "マクロスMACROSS 82-99", 128],
    [1853307838, "Pink Jacket", "Desired", 168],
    [1853307836, "Wake Up", "Desired", 163],
    [1853281974, "Running Out of Time", "Desired", 214],
  ],
  ANIME: [
    [3442706021, "水平線は僕の古傷 finale", "青春ブタ野郎 Cast", 282],
    [3362251932, "Kawakiwoameku", "minami", 252],
    [2053707223, "星座になれたら (Anime Ver.)", "結束バンド", 188],
    [2024541857, "ギターと孤独と蒼い惑星 (Anime Ver.)", "結束バンド", 107],
    [22803838, "ふわふわ時間", "放課後ティータイム", 78],
    [26629704, "Hello Alone (TV Size)", "早見沙織 · 東山奈央", 92],
  ],
  "J-POP": [],
  OST: [],
};
const TRACK_GROUPS = [
  { id: "PERSONA", label: "PERSONA", subs: ["P3R", "P4G", "P5R"] },
  { id: "CITY POP", label: "CITY POP" },
  { id: "FUTURE FUNK", label: "FUNK" },
  { id: "ANIME", label: "ANIME" },
  { id: "J-POP", label: "J-POP" },
  { id: "OST", label: "OST" },
];

// [zh, en, level 1-5, rank]  P5 rank names: 5 = MAX
const STATS = [
  ["知识", "KNOWLEDGE", 5, "Erudite"],
  ["胆量", "GUTS", 4, "Dauntless"],
  ["技巧", "PROFICIENCY", 4, "Masterful"],
  ["温柔", "KINDNESS", 5, "Angelic"],
  ["魅力", "CHARM", 5, "Debonair"],
];

// [name, lat, lon]
const CITIES = [
  ["长沙", 28.23, 112.94], ["梅州", 24.29, 116.12], ["广州", 23.13, 113.26], ["深圳", 22.54, 114.06],
  ["惠州", 23.11, 114.42], ["东莞", 23.02, 113.75], ["香港", 22.32, 114.17], ["潮州", 23.66, 116.62],
  ["厦门", 24.48, 118.09], ["上海", 31.23, 121.47], ["北京", 39.9, 116.4], ["武汉", 30.59, 114.31],
  ["重庆", 29.56, 106.55], ["東京", 35.68, 139.69], ["江ノ島", 35.3, 139.48], ["横浜", 35.44, 139.64], ["京都", 35.01, 135.77],
  ["大阪", 34.69, 135.5], ["Singapore", 1.35, 103.82], ["Kuala Lumpur", 3.14, 101.69],
  ["Moscow", 55.76, 37.62], ["Saint Petersburg", 59.93, 30.34],
];
const HOME = "长沙";
// Globe city cards: [Chinese name for Baidu Baike, when, one line, photo under assets/photos or ""]
const CITY_INFO = {
  "长沙": ["长沙", "2023 —", "在湖大读书，晚上常去后湖散步。", ""],
  "梅州": ["梅州", "", "粤东的山城。", ""],
  "广州": ["广州", "2024 · 2025 · 2026", "去了好几次，沙面和珠江夜景。", "gz-cantontower.webp"],
  "深圳": ["深圳", "2024 · 2026", "秋招路上来回跑的城市。", "sz-night.webp"],
  "惠州": ["惠州", "2026.08", "实习的一个月，西湖和东江。", "hz-westlake.webp"],
  "东莞": ["东莞", "2026", "秋招路过。", ""],
  "香港": ["香港", "2024 · 2026.10", "国庆听了 TOGENASHI TOGEARI，第二天去 M+ 看海。", "hk-ferry.webp"],
  "潮州": ["潮州", "", "", ""],
  "厦门": ["厦门", "2025", "中山路和海边。", "xm-harbour.webp"],
  "上海": ["上海", "2024.05 · 2024.09", "上了上海之巅；九月听了人生第一场演唱会。", "sh-pearl.webp"],
  "北京": ["北京", "2026.07", "五天：故宫、颐和园、国贸和天安门。", "bj-taihe.webp"],
  "武汉": ["武汉", "2024", "暑假登了黄鹤楼。", "wh-yellowcrane.webp"],
  "重庆": ["重庆", "2025", "一个人探索山城：坡道、轻轨与江边的夜色。", "cq-night.webp"],
  "東京": ["东京", "2024.08", "巡礼的一周：下北泽、御茶水、须贺神社的台阶。", "t-shibuya-sky.webp"],
  "江ノ島": ["江之岛", "2024.08", "坐江之电到镰仓高校前，七里滨的海。", "e-enoden.webp"],
  "横浜": ["横滨", "2024.08", "人生第一场烟火大会。", "y-fireworks.webp"],
  "京都": ["京都", "2024.08", "伏见稻荷和岚山。", "j-inari-path.webp"],
  "大阪": ["大阪", "2024.08", "道顿堀和环球影城。", "o-dotonbori.webp"],
  "Singapore": ["新加坡", "2016", "第一次出国，赤道边潮湿的热。", ""],
  "Kuala Lumpur": ["吉隆坡", "2016", "第一次出国的第二站。", ""],
  "Moscow": ["莫斯科", "2018", "红场。", ""],
  "Saint Petersburg": ["圣彼得堡", "2018", "涅瓦河。", ""],
};

// Posts: add a new file under posts/ and one line here. date "YYYY" or "YYYY.MM" or "YYYY.MM.DD".
const POSTS = [
  { id: "hongkong-2026", title: "维港，十月一日", date: "2026.10.01", tags: ["旅行", "香港"], desc: "去香港听刺团，第二天去了 M+ 看海。" },
  { id: "beijing-2026", title: "北京五天", date: "2026.07.03", tags: ["旅行", "北京"], desc: "故宫、颐和园、国贸，还有天安门。" },
  { id: "mago-2026", title: "发那科写的马到成功", date: "2026.01", tags: ["广汽埃安", "机器人"], desc: "不是我写的，是我操作机械臂写的。" },
  { id: "vga-snake", title: "VGA 贪吃蛇踩过的坑", date: "2025.12", tags: ["FPGA", "课程设计"], desc: "黑屏、虚影、开局即撞墙。" },
  { id: "nuedc-2025", title: "电赛那四天三夜", date: "2025.08", tags: ["电赛", "硬件"], desc: "一块三相逆变主板，从画板到调通。" },
  { id: "sst-cell", title: "为什么把 cell 换成四电平", date: "2025", tags: ["电力电子", "课题组"], desc: "开关反而多了，省下来的是浮地驱动。" },
  { id: "mygo-6th", title: "MyGO!!!!! 6th LIVE 追加公演", date: "2024.09.21", tags: ["Live", "上海"], desc: "人生第一场演唱会。" },
  { id: "kyoto-2024", title: "京都，八月", date: "2024.08.08", tags: ["旅行", "日本"], desc: "伏见稻荷、岚山，然后去了大阪。" },
  { id: "enoshima-2024", title: "江之电，七里滨", date: "2024.08.04", tags: ["旅行", "日本", "巡礼"], desc: "《青春猪头少年》的舞台，坐江之电到镰仓高校前。" },
  { id: "tokyo-2024", title: "东京，巡礼的一周", date: "2024.08.02", tags: ["旅行", "日本", "巡礼"], desc: "池袋、御茶水、下北泽，还有须贺神社的台阶。" },
];

// Friend links: [name, url, one-line description, two-letter badge, colour, category]. The friends page groups by category.
const FRIENDS = [
  ["Rain Chen", "https://congjyu.github.io/blog/", "Rain Chen's Blog", "RC", "#8fb8ff", "Central HK"],
  ["木球小屋", "https://jupiterkwan.github.io/", "Jupiter's Lodge", "木", "#6f8fd8", "Central HK"],
  ["BBBNicolas", "https://dingbangliu.codeberg.page/", "Embrace life and what you are", "BN", "#5bb7a5", "Central HK"],
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const escHTML = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
let ROOT = document.documentElement.dataset.root || "";

/* ───── P3-style calendar with moon phase; refreshed every half minute ───── */
function clock() {
  const now = new Date();
  $$("#year").forEach((n) => (n.textContent = now.getFullYear()));
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const h = now.getHours();
  const slot =
    h === 0 ? ["影時間", "DARK HOUR"] :
    h >= 5 && h < 8 ? ["早朝", "EARLY MORNING"] :
    h >= 8 && h < 12 ? ["午前", "MORNING"] :
    h >= 12 && h < 13 ? ["昼休み", "LUNCHTIME"] :
    h >= 13 && h < 16 ? ["午後", "AFTERNOON"] :
    h >= 16 && h < 18 ? ["放課後", "AFTER SCHOOL"] :
    h >= 18 && h < 23 ? ["夜", "EVENING"] : ["深夜", "LATE NIGHT"];
  const m = now.getMonth() + 1, d = now.getDate();
  $$("[data-cal-date]").forEach((n) => (n.textContent = `${m}/${d}`));
  $$("[data-cal-m]").forEach((n) => (n.textContent = m));
  $$("[data-cal-d]").forEach((n) => (n.textContent = d));
  $$("[data-cal-day]").forEach((n) => (n.textContent = days[now.getDay()]));
  $$("[data-cal-time]").forEach((n) => (n.textContent = slot[0]));
  $$("[data-cal-time-full]").forEach((n) => (n.textContent = `${slot[0]} · ${slot[1]}`));
  $$(".calendar").forEach((n) => n.classList.toggle("dark-hour", h === 0));

  const SYNODIC = 29.530588853;
  const age = (((now - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;
  const p = age / SYNODIC;
  const names = ["新月", "三日月", "上弦の月", "十三夜", "満月", "寝待月", "下弦の月", "有明月"];
  $$("[data-moon-name]").forEach((n) => (n.textContent = names[Math.round(p * 8) % 8]));
  $$("[data-moon-path]").forEach((path) => {
    const c = path.previousElementSibling;
    const cx = +c.getAttribute("cx"), cy = +c.getAttribute("cy"), r = +c.getAttribute("r");
    const rx = (r * Math.abs(Math.cos(2 * Math.PI * p))).toFixed(2);
    const s1 = p < 0.5 ? 1 : 0;
    const s2 = p < 0.25 || (p >= 0.5 && p < 0.75) ? 0 : 1;
    path.setAttribute("d", `M${cx} ${cy - r} A${r} ${r} 0 0 ${s1} ${cx} ${cy + r} A${rx} ${r} 0 0 ${s2} ${cx} ${cy - r}Z`);
  });
  document.dispatchEvent(new CustomEvent("colorai:tick", { detail: now }));
}
setInterval(clock, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) clock(); });

const THEMES = {
  p3d: { fill: "#081638", edge: "#34c6ff" },
  p3l: { fill: "#0a1d52", edge: "#9fe9ff" },
  p4: { fill: "#141414", edge: "#ffe330" },
  p5: { fill: "#111111", edge: "#e5191c" },
  p5d: { fill: "#0d0d0d", edge: "#ff2a3c" },
};

/* ───── email & toast ───── */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}
function mail() {
  $$("[data-mail]").forEach((a) => (a.href = `mailto:${EMAIL}`));
  $$("[data-email-text]").forEach((el) => (el.textContent = EMAIL));
  $$("[data-copy-email]").forEach((b) =>
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        toast(`已复制：${EMAIL}`);
      } catch {
        toast(EMAIL);
      }
    })
  );
  $$("[data-copy-friend]").forEach((b) =>
    b.addEventListener("click", async () => {
      const text = $(".fr-me")?.textContent?.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        toast("已复制友链信息");
      } catch {
        toast("复制失败，请手动选中");
      }
    })
  );
}

/* ───── Monogatari / SHAFT intertitle cut transition (黒駒・赤駒・色彩駒) ───── */
const pixels = (() => {
  const canvas = $("#pixels");
  const ctx = canvas.getContext("2d");
  let w, h;
  let covered = true;
  const KOMA = {
    home:      { fill: "#0d0d10", fg: "#f4f2ec", edge: "#e5191c", title: "黒駒", sub: "零 · 色彩物語", code: "KURO" },
    posts:     { fill: "#1e0d04", fg: "#fff4eb", edge: "#ff7a1a", title: "橙駒", sub: "壱 · 随记", code: "DAIDAI" },
    about:     { fill: "#07163a", fg: "#eaf6ff", edge: "#34c6ff", title: "青駒", sub: "弐 · 档案", code: "AO" },
    journey:   { fill: "#1c1605", fg: "#fff8d6", edge: "#ffe047", title: "黄駒", sub: "弐之壱 · 轨迹", code: "KI" },
    works:     { fill: "#990c14", fg: "#fff5f5", edge: "#ffe330", title: "赤駒", sub: "参 · 作品", code: "AKA" },
    compendium:{ fill: "#0e1538", fg: "#eef2ff", edge: "#9cb4ff", title: "星駒", sub: "弐之参 · 运势", code: "HOSHI" },
    gallery:   { fill: "#160a2e", fg: "#f5eeff", edge: "#c792ff", title: "紫駒", sub: "肆 · 相册", code: "MURASAKI" },
    travel:    { fill: "#0a2e22", fg: "#eefaf4", edge: "#2ed894", title: "緑駒", sub: "伍 · 旅途", code: "MIDORI" },
    words:     { fill: "#141212", fg: "#f3efe8", edge: "#d41317", title: "墨駒", sub: "弐之伍 · 文字", code: "SUMI" },
    contact:   { fill: "#0f0f12", fg: "#f4f2ec", edge: "#e5191c", title: "黒駒", sub: "弐之陸 · 联系", code: "KURO" },
    friends:   { fill: "#1c1605", fg: "#fff8d6", edge: "#ffe047", title: "黄駒", sub: "陸 · 友链", code: "KI" },
    log:       { fill: "#0b1536", fg: "#eef3ff", edge: "#7aa7ff", title: "藍駒", sub: "柒 · 日志", code: "AI" },
    guestbook: { fill: "#f5f4ef", fg: "#141414", edge: "#141414", title: "白駒", sub: "捌 · 留言", code: "SHIRO" },
    recent:    { fill: "#07163a", fg: "#eaf6ff", edge: "#34c6ff", title: "青駒", sub: "零之壱 · 最近", code: "AO" },
    rooms:     { fill: "#990c14", fg: "#fff5f5", edge: "#ffe330", title: "赤駒", sub: "零之弐 · 色彩挂牌", code: "AKA" },
    p3d:       { fill: "#07163a", fg: "#eaf6ff", edge: "#34c6ff", title: "青駒", sub: "色彩物語", code: "AO" },
    p3l:       { fill: "#0d0d10", fg: "#f4f2ec", edge: "#34c6ff", title: "黒駒", sub: "色彩物語", code: "KURO" },
    p4:        { fill: "#1c1605", fg: "#fff8d6", edge: "#ffe047", title: "黄駒", sub: "色彩物語", code: "KI" },
    p5:        { fill: "#990c14", fg: "#fff5f5", edge: "#ffe330", title: "赤駒", sub: "色彩物語", code: "AKA" },
    p5d:       { fill: "#160a2e", fg: "#f5eeff", edge: "#c792ff", title: "紫駒", sub: "色彩物語", code: "MURASAKI" },
  };
  let pal = KOMA[document.body.dataset.page] || KOMA.home;
  let cutSeq = 1;

  function pickPal(key) {
    if (!key) return pal;
    const k = String(key).toLowerCase();
    if (KOMA[k]) return KOMA[k];
    return KOMA.home;
  }

  function setup() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (covered) fill();
  }

  function drawKomaCard(alpha = 1, sweep = 1) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const pad = Math.max(22, Math.min(44, w * 0.036));
    const b = 16;
    // SHAFT film-gate corner ticks
    ctx.strokeStyle = pal.fg;
    ctx.globalAlpha = alpha * 0.35;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad, pad + b); ctx.lineTo(pad, pad); ctx.lineTo(pad + b, pad);
    ctx.moveTo(w - pad - b, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + b);
    ctx.moveTo(pad, h - pad - b); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + b, h - pad);
    ctx.moveTo(w - pad - b, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - b);
    ctx.stroke();

    // Top metadata stamp
    ctx.fillStyle = pal.fg;
    ctx.globalAlpha = alpha * 0.56;
    ctx.font = '700 11px Consolas, "Cascadia Mono", monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`COLORAI // ${pal.code}`, pad + 10, pad + 8);
    ctx.textAlign = "right";
    ctx.fillText(`CUT ${String(cutSeq).padStart(3, "0")}`, w - pad - 10, pad + 8);

    // Center Monogatari intertitle kanji (e.g. 赤 駒)
    const fs = Math.round(Math.max(46, Math.min(84, w * 0.068)));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pal.fg;
    ctx.font = `900 ${fs}px "Noto Serif SC", "Songti SC", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const spaced = pal.title.split("").join(" ");
    ctx.fillText(spaced, w / 2, h / 2 - 12);

    // Thin accent rule sweeping through beneath the kanji
    const lineW = Math.min(240, w * 0.34) * Math.min(1, Math.max(0, sweep));
    ctx.fillStyle = pal.edge;
    ctx.globalAlpha = alpha * 0.92;
    ctx.fillRect(w / 2 - lineW / 2, h / 2 + fs * 0.52, lineW, 2);

    // Chapter subtitle
    ctx.fillStyle = pal.fg;
    ctx.globalAlpha = alpha * 0.78;
    ctx.font = '600 13px "Noto Serif SC", "PingFang SC", serif';
    ctx.fillText(pal.sub, w / 2, h / 2 + fs * 0.52 + 24);
    ctx.restore();
  }

  function fill() {
    ctx.fillStyle = pal.fill;
    ctx.fillRect(0, 0, w, h);
    drawKomaCard(1, 1);
  }

  // mode "cover": staggered vertical Monogatari shoji panels slam shut + intertitle cut flashes in.
  // mode "reveal": holds a crisp 3-frame intertitle beat, then film-gate shutters part outward cleanly.
  function run(mode, dur, theme, snap) {
    if (theme) pal = pickPal(theme);
    if (mode === "cover") cutSeq = (cutSeq % 999) + 1;
    canvas.classList.add("busy");
    const panels = w < 700 ? 4 : 6;
    const easeOut = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
    const easeInOut = (x) => {
      const c = Math.min(1, Math.max(0, x));
      return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
    };
    return new Promise((resolve) => {
      const t0 = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - t0) / dur);
        ctx.clearRect(0, 0, w, h);
        const pw = w / panels;

        if (snap && snap.width && snap.height && mode === "reveal") {
          // After the Dark Hour splash: crisp center-parting film gate
          const p = easeInOut(t);
          const half = (w / 2) * (1 - p);
          if (half > 0.5) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, half, h);
            ctx.rect(w - half, 0, half, h);
            ctx.clip();
            ctx.drawImage(snap, 0, 0, w, h);
            ctx.restore();
            ctx.fillStyle = pal.edge;
            ctx.fillRect(half - 1.5, 0, 2, h);
            ctx.fillRect(w - half - 0.5, 0, 2, h);
          }
        } else if (mode === "cover") {
          for (let i = 0; i < panels; i++) {
            const delay = (i / panels) * 0.28;
            const p = easeOut((t - delay) / 0.72);
            if (p <= 0) continue;
            const x = Math.floor(i * pw);
            const cw = Math.ceil(pw) + 1;
            const ch = Math.ceil(h * p);
            const fromTop = i % 2 === 0;
            const y = fromTop ? 0 : h - ch;
            ctx.fillStyle = pal.fill;
            ctx.fillRect(x, y, cw, ch);
            if (p < 0.995) {
              ctx.fillStyle = pal.edge;
              ctx.fillRect(x, fromTop ? ch - 2 : y, cw, 2);
            }
          }
          if (t > 0.42) {
            const ka = easeOut((t - 0.42) / 0.58);
            drawKomaCard(ka, ka);
          }
        } else {
          // Reveal: brief SHAFT intertitle hold (0..0.16), then crisp staggered panels slide away
          const hold = 0.16;
          const rt = Math.max(0, (t - hold) / (1 - hold));
          if (rt <= 0) {
            ctx.fillStyle = pal.fill;
            ctx.fillRect(0, 0, w, h);
            drawKomaCard(1, 1);
          } else {
            for (let i = 0; i < panels; i++) {
              const delay = (i / panels) * 0.24;
              const p = easeOut((rt - delay) / 0.76);
              if (p >= 1) continue;
              const x = Math.floor(i * pw);
              const cw = Math.ceil(pw) + 1;
              const ch = Math.ceil(h * (1 - p));
              const toTop = i % 2 === 0;
              const y = toTop ? 0 : h - ch;
              ctx.fillStyle = pal.fill;
              ctx.fillRect(x, y, cw, ch);
              ctx.fillStyle = pal.edge;
              ctx.fillRect(x, toTop ? ch - 2 : y, cw, 2);
            }
            if (rt < 0.35) {
              drawKomaCard(1 - rt / 0.35, 1);
            }
          }
        }

        if (t < 1) requestAnimationFrame(frame);
        else {
          if (mode === "cover") { fill(); covered = true; }
          else { ctx.clearRect(0, 0, w, h); covered = false; canvas.classList.remove("busy"); }
          resolve();
        }
      }
      requestAnimationFrame(frame);
    });
  }

  // Pixel-font glyphs: rasterise at a tiny size, keep the lit pixels as a grid of points.
  const glyphCache = new Map();
  const DIGITS = {
    0: "01110100011001110101110011000101110", 1: "00100011000010000100001000010001110",
    2: "01110100010000100110010001000011111", 3: "11110000010000101110000010000111110",
    4: "00010001100101010010111110001000010", 5: "11111100001111000001000011000101110",
    6: "00110010001000011110100011000101110", 7: "11111000010001000100010000100001000",
    8: "01110100011000101110100011000101110", 9: "01110100011000101111000010001001100",
    ":": "00000011000110000000001100011000000",
  };
  function glyphs(text, px = 10) {
    const key = text + px;
    if (glyphCache.has(key)) return glyphCache.get(key);
    if (/^[0-9:]+$/.test(text)) {
      const pts = [];
      let x0 = 0;
      for (const ch of text) {
        const bits = DIGITS[ch];
        for (let i = 0; i < bits.length; i++) if (bits[i] === "1") pts.push([x0 + (i % 5), Math.floor(i / 5)]);
        x0 += ch === ":" ? 4 : 6;
      }
      const g = { pts, tw: x0 - 1, th: 7 };
      glyphCache.set(key, g);
      return g;
    }
    const off = document.createElement("canvas");
    const o = off.getContext("2d");
    const font = `700 ${px}px "Noto Serif SC", "Songti SC", Georgia, serif`;
    o.font = font;
    const tw = Math.ceil(o.measureText(text).width) + 2, th = Math.ceil(px * 1.28);
    off.width = tw; off.height = th;
    o.font = font; o.textBaseline = "top"; o.fillStyle = "#000";
    o.fillText(text, 1, 1);
    const data = o.getImageData(0, 0, tw, th).data, pts = [];
    for (let y = 0; y < th; y++)
      for (let x = 0; x < tw; x++) if (data[(y * tw + x) * 4 + 3] > 125) pts.push([x, y]);
    const g = { pts, tw, th };
    glyphCache.set(key, g);
    return g;
  }
  function drawGlyphs(g, cx, cy, k, color, alpha = 1) {
    const x0 = Math.round(cx - (g.tw * k) / 2), y0 = Math.round(cy - (g.th * k) / 2);
    const cell = Math.max(1.6, k - 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    for (const [x, y] of g.pts) ctx.fillRect(x0 + x * k, y0 + y * k, cell, cell);
    ctx.globalAlpha = 1;
  }
  function caption(text, y, color, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.font = "12px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(text.split("").join(String.fromCharCode(8202)), w / 2, y);
    ctx.globalAlpha = 1;
  }
  const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

  // Splash: P3R clockwork + Monogatari framing -> Dark Hour emerald shockwave -> high-density pixel COLORAI convergence.
  function splash() {
    const T = { tick: 1050, dark: 1120, gather: 1840, settle: 2620, end: 3180 };
    const clockK = Math.max(4, Math.min(9, Math.floor((w * 0.36) / 50)));
    const logo = glyphs("COLORAI", 22);
    const darkG = glyphs("影時間", 28);
    const logoK = Math.max(2.5, Math.min(5.2, Math.floor((w * 0.48) / Math.max(1, logo.tw))));
    const darkK = Math.max(2.5, Math.min(5, Math.floor((w * 0.38) / Math.max(1, darkG.tw))));
    const lx = w / 2 - (logo.tw * logoK) / 2, ly = h / 2 - 20 - (logo.th * logoK) / 2;
    const parts = logo.pts.map(([x, y]) => {
      const a = Math.random() * Math.PI * 2, r = Math.max(w, h) * (0.36 + Math.random() * 0.42);
      return { tx: lx + x * logoK, ty: ly + y * logoK, sx: w / 2 + Math.cos(a) * r, sy: h / 2 + Math.sin(a) * r, d: Math.random() * 0.38 };
    });
    const stars = Array.from({ length: 110 }, () => [Math.random() * w, Math.random() * h, Math.random(), 0.4 + Math.random() * 1.4]);
    const embers = Array.from({ length: 42 }, () => [Math.random() * w, h * (0.3 + Math.random() * 0.8), 1.5 + Math.random() * 2.5, 0.5 + Math.random() * 1.4]);
    const nowDate = new Date();
    const dateStamp = `${String(nowDate.getMonth() + 1).padStart(2, "0")}/${String(nowDate.getDate()).padStart(2, "0")}`;

    function drawFrameHUD(accent, phaseLabel, subRight) {
      const pad = Math.max(18, Math.min(36, w * 0.03)), b = 18;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pad, pad + b); ctx.lineTo(pad, pad); ctx.lineTo(pad + b, pad);
      ctx.moveTo(w - pad - b, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + b);
      ctx.moveTo(pad, h - pad - b); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + b, h - pad);
      ctx.moveTo(w - pad - b, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - b);
      ctx.stroke();
      ctx.globalAlpha = 0.14;
      ctx.beginPath();
      ctx.moveTo(pad + b + 12, pad); ctx.lineTo(w - pad - b - 12, pad);
      ctx.moveTo(pad + b + 12, h - pad); ctx.lineTo(w - pad - b - 12, h - pad);
      ctx.stroke();
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = accent;
      ctx.font = "700 11px Consolas, monospace";
      ctx.textAlign = "left";
      ctx.fillText(phaseLabel, pad + 10, pad + 20);
      ctx.textAlign = "right";
      ctx.fillText(subRight, w - pad - 10, pad + 20);
      ctx.globalAlpha = 0.42;
      ctx.textAlign = "left";
      ctx.fillText("COLORAI // PERSONAL ARCHIVE", pad + 10, h - pad - 10);
      ctx.textAlign = "right";
      ctx.fillText("CLICK OR KEY TO SKIP", w - pad - 10, h - pad - 10);
      ctx.restore();
    }

    function drawClockDial(cx, cy, R, rot, secFrac, accent) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.16; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.24; ctx.setLineDash([3, 8]);
      ctx.beginPath(); ctx.arc(0, 0, R * 0.84, rot, rot + Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.1;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.18, -rot * 0.6, -rot * 0.6 + Math.PI * 1.4); ctx.stroke();
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2 - Math.PI / 2 + rot * 0.12;
        const maj = i % 5 === 0;
        const inner = maj ? R * 0.9 : R * 0.95;
        ctx.globalAlpha = maj ? 0.52 : 0.2;
        ctx.lineWidth = maj ? 1.4 : 0.8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
        ctx.stroke();
      }
      const ha = -Math.PI / 2 + secFrac * Math.PI * 2;
      ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ha) * R * 0.82, Math.sin(ha) * R * 0.82);
      ctx.stroke();
      ctx.restore();
    }

    function drawVerticalKanji(chars, x, y0, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.font = '700 16px "Noto Serif SC", "Songti SC", serif';
      ctx.textAlign = "center";
      chars.forEach((ch, idx) => ctx.fillText(ch, x, y0 + idx * 27));
      ctx.restore();
    }

    return new Promise((resolve) => {
      let skip = false;
      const onSkip = () => (skip = true);
      window.addEventListener("keydown", onSkip);
      canvas.addEventListener("pointerdown", onSkip);
      const t0 = performance.now();
      function frame(now) {
        const t = now - t0;
        if (skip || t >= T.end) {
          window.removeEventListener("keydown", onSkip);
          canvas.removeEventListener("pointerdown", onSkip);
          if (skip) { fill(); drawGlyphs(logo, w / 2, h / 2 - 20, logoK, "#eaf6ff"); }
          return resolve();
        }
        const R = Math.min(w, h) * 0.34;
        if (t < T.dark) {
          fill();
          ctx.save();
          const dg = ctx.createLinearGradient(0, 0, w, h);
          dg.addColorStop(0, "rgba(52,198,255,0.09)"); dg.addColorStop(0.5, "rgba(10,29,82,0)"); dg.addColorStop(1, "rgba(52,198,255,0.06)");
          ctx.fillStyle = dg; ctx.fillRect(0, 0, w, h);
          ctx.restore();
          for (const [x, y, z, sz] of stars) {
            const tw = 0.12 + 0.32 * (0.5 + 0.5 * Math.sin(t * 0.005 + z * 12));
            ctx.fillStyle = `rgba(159,233,255,${tw})`;
            ctx.fillRect((x + t * 0.012 * z) % w, y, sz, sz);
          }
          const stepMs = T.tick / 3;
          const sec = Math.min(3, Math.floor(t / stepMs));
          const pulse = (t % stepMs) / stepMs;
          drawClockDial(w / 2, h / 2 - 10, R, t * 0.0005, (57 + sec + ease(pulse)) / 60, sec === 3 ? "#b8ff6a" : "#34c6ff");
          ctx.save();
          ctx.strokeStyle = sec === 3 ? "#b8ff6a" : "#34c6ff";
          ctx.globalAlpha = Math.max(0, 0.38 * (1 - pulse));
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(w / 2, h / 2 - 10, R * (0.65 + pulse * 0.55), 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
          if (w > 700) {
            drawVerticalKanji(["「", "第", "廿", "五", "時", "」"], w * 0.09, h * 0.36, "#9fe9ff", 0.35);
            drawVerticalKanji(["影", "時", "間", "・", "前", "夜"], w * 0.91, h * 0.36, "#34c6ff", 0.35);
          }
          const label = sec < 3 ? `23:59:5${7 + sec}` : "00:00:00";
          const g = glyphs(label);
          const jit = sec === 3 ? (Math.random() - 0.5) * 6 : 0;
          drawGlyphs(g, w / 2 + jit, h / 2 - 16, clockK, sec === 3 ? "#b8ff6a" : "#eaf6ff");
          const bw = Math.min(360, w * 0.58), bx = (w - bw) / 2, by = h / 2 + (g.th * clockK) / 2 + 14, n = 36;
          for (let j = 0; j < n; j++) {
            ctx.fillStyle = j / n < t / T.tick ? (sec === 3 ? "#b8ff6a" : "#34c6ff") : "rgba(159,233,255,0.14)";
            ctx.fillRect(bx + (j * bw) / n, by, bw / n - 2, 3.5);
          }
          caption("MEMENTO MORI · NOW LOADING", by + 28, "rgba(159,233,255,0.7)");
          drawFrameHUD(sec === 3 ? "#b8ff6a" : "#34c6ff", "PHASE 01 // MIDNIGHT", `${dateStamp} · 23:59`);
        } else if (t < T.gather) {
          const k = (t - T.dark) / (T.gather - T.dark);
          ctx.fillStyle = "#04140c"; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = `rgba(184,255,106,${Math.max(0, 0.65 - k * 3.2)})`; ctx.fillRect(0, 0, w, h);
          const mg = ctx.createRadialGradient(w / 2, h / 2 - 10, R * 0.12, w / 2, h / 2 - 10, R * 1.9);
          mg.addColorStop(0, "rgba(232,255,150,0.36)"); mg.addColorStop(0.55, "rgba(77,255,166,0.12)"); mg.addColorStop(1, "rgba(4,20,12,0)");
          ctx.fillStyle = mg; ctx.fillRect(0, 0, w, h);
          for (let r = 0; r < 2; r++) {
            const rk = Math.max(0, k - r * 0.14);
            ctx.strokeStyle = `rgba(184,255,106,${Math.max(0, 0.58 * (1 - rk))})`;
            ctx.lineWidth = 1.6 - r * 0.5;
            ctx.beginPath(); ctx.arc(w / 2, h / 2 - 10, R * (0.5 + ease(rk) * 1.45), 0, Math.PI * 2); ctx.stroke();
          }
          drawClockDial(w / 2, h / 2 - 10, R, -k * 1.4, 0, "#b8ff6a");
          for (const [ex, ey, es, spd] of embers) {
            const y = ey - k * 140 * spd;
            ctx.fillStyle = `rgba(184,255,106,${0.25 + (es / 5) * 0.45})`;
            ctx.fillRect(ex + Math.sin(k * 8 + ex) * 6, ((y % h) + h) % h, es, es);
          }
          ctx.fillStyle = "rgba(10,36,22,0.85)";
          const cPos = [0.12, 0.24, 0.76, 0.88];
          for (const cp of cPos) {
            const cx = w * cp, ch = h * (0.14 + (cp * 7 % 1) * 0.08), cw = Math.min(48, w * 0.045);
            ctx.beginPath();
            ctx.moveTo(cx - cw * 0.3, h - ch); ctx.lineTo(cx + cw * 0.3, h - ch);
            ctx.lineTo(cx + cw * 0.55, h - ch * 0.76); ctx.lineTo(cx + cw * 0.36, h);
            ctx.lineTo(cx - cw * 0.36, h); ctx.lineTo(cx - cw * 0.55, h - ch * 0.76);
            ctx.closePath(); ctx.fill();
          }
          for (let y = 0; y < h; y += 4) { ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(0, y, w, 1); }
          if (w > 700) {
            drawVerticalKanji(["「", "黒", "駒", "」"], w * 0.1, h * 0.38, "#b8ff6a", 0.55 * Math.min(1, k * 3));
            drawVerticalKanji(["影", "時", "間", "突", "入"], w * 0.9, h * 0.36, "#4dffa6", 0.55 * Math.min(1, k * 3));
          }
          const flicker = Math.random() < 0.1 ? 0.65 : 1;
          const gx = Math.random() < 0.12 ? (Math.random() - 0.5) * 5 : 0;
          drawGlyphs(darkG, w / 2 + gx, h / 2 - 14, darkK, "#d8ff8a", flicker * Math.min(1, k * 4));
          caption("THE DARK HOUR · 00:00", h / 2 + (darkG.th * darkK) / 2 + 22, "rgba(216,255,138,0.82)", Math.min(1, k * 3));
          drawFrameHUD("#b8ff6a", "PHASE 02 // 影時間", "25TH HOUR · ACTIVE");
        } else {
          const k = (t - T.gather) / (T.settle - T.gather);
          const ek = ease(k);
          fill();
          if (k < 0.25) { ctx.fillStyle = `rgba(4,20,12,${1 - k * 4})`; ctx.fillRect(0, 0, w, h); }
          const cg = ctx.createRadialGradient(w / 2, h / 2 - 16, R * 0.08, w / 2, h / 2 - 16, R * 1.8);
          cg.addColorStop(0, `rgba(52,198,255,${0.22 * ek})`); cg.addColorStop(1, "rgba(10,29,82,0)");
          ctx.fillStyle = cg; ctx.fillRect(0, 0, w, h);
          for (const [x, y, z, sz] of stars) {
            ctx.fillStyle = `rgba(159,233,255,${0.12 + z * 0.3})`;
            ctx.fillRect((x + t * 0.014 * z) % w, y, sz, sz);
          }
          const dR = R * (1.3 - 0.36 * ek);
          ctx.save();
          ctx.translate(w / 2, h / 2 - 16);
          ctx.strokeStyle = "#34c6ff";
          ctx.globalAlpha = 0.22 * ek;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(0, 0, dR * 0.85, ek * 0.8, ek * 0.8 + Math.PI * 1.15); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, dR * 1.02, -ek * 0.6 + Math.PI, -ek * 0.6 + Math.PI * 1.85); ctx.stroke();
          ctx.rotate(Math.PI / 4);
          ctx.globalAlpha = 0.26 * ek;
          ctx.strokeRect(-dR * 0.5, -dR * 0.5, dR, dR);
          ctx.restore();
          if (w > 700) {
            drawVerticalKanji(["色", "彩", "物", "語"], w * 0.09, h * 0.38, "#34c6ff", 0.45 * ek);
            drawVerticalKanji(["木", "紋", "刀", "・", "岉", "雨"], w * 0.91, h * 0.34, "#9fe9ff", 0.42 * ek);
          }
          const aiSplit = lx + logo.tw * logoK * 0.72;
          const cell = Math.max(1.8, logoK - 1);
          for (const p of parts) {
            const e = ease((k - p.d) / 0.62);
            const x = p.sx + (p.tx - p.sx) * e, y = p.sy + (p.ty - p.sy) * e;
            const isAI = p.tx >= aiSplit;
            ctx.fillStyle = e >= 1 ? (isAI ? "#34c6ff" : "#eaf6ff") : (isAI ? "#9fe9ff" : "#34c6ff");
            ctx.globalAlpha = 0.35 + e * 0.65;
            ctx.fillRect(x, y, cell, cell);
          }
          ctx.globalAlpha = 1;
          const lw = logo.tw * logoK, lh = logo.th * logoK;
          const bOff = (1 - ek) * 26;
          ctx.save();
          ctx.strokeStyle = "#34c6ff";
          ctx.globalAlpha = 0.8 * ek;
          ctx.lineWidth = 1.6;
          const bx1 = lx - 22 - bOff, bx2 = lx + lw + 22 + bOff, by1 = ly - 14, by2 = ly + lh + 10, bk = 18;
          ctx.beginPath();
          ctx.moveTo(bx1, by1 + bk); ctx.lineTo(bx1, by1); ctx.lineTo(bx1 + bk, by1);
          ctx.moveTo(bx2 - bk, by2); ctx.lineTo(bx2, by2); ctx.lineTo(bx2, by2 - bk);
          ctx.stroke();
          ctx.restore();
          const k2 = (t - T.settle) / (T.end - T.settle);
          if (k2 > 0) {
            const ek2 = ease(k2);
            ctx.save();
            ctx.strokeStyle = `rgba(52,198,255,${Math.max(0, 0.55 * (1 - k2))})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(w / 2, h / 2 - 16, R * (0.55 + ek2 * 0.95), 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
            const sx = lx - 40 + (lw + 80) * ease(k2 * 1.25);
            ctx.save();
            ctx.strokeStyle = `rgba(234,246,255,${Math.max(0, 0.65 * (1 - k2 * 1.3))})`;
            ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(sx - 36, by1 - 12); ctx.lineTo(sx + 36, by2 + 12); ctx.stroke();
            ctx.restore();
            const by = by2 + 18, bw = Math.min(420, Math.max(lw, w * 0.45)) * ease(k2 * 1.6);
            ctx.fillStyle = "#34c6ff"; ctx.fillRect(w / 2 - bw / 2, by, bw, 1.5);
            caption("TAKE YOUR TIME · EVERY DAY, IN COLOR", by + 28, "#9fe9ff", ease(k2 * 2));
          }
          drawFrameHUD("#34c6ff", "PHASE 03 // COLORAI", `${dateStamp} · READY`);
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  async function boot(withSplash) {
    if (withSplash) pal = KOMA.about;
    if (reduceMotion) { ctx.clearRect(0, 0, w, h); covered = false; return; }
    let snap = null;
    if (withSplash) {
      await splash();
      snap = document.createElement("canvas");
      snap.width = canvas.width; snap.height = canvas.height;
      snap.getContext("2d").drawImage(canvas, 0, 0);
    }
    await run("reveal", withSplash ? 680 : 460, null, snap);
  }

  window.addEventListener("resize", setup);
  setup();
  return { cover: (d = 460, theme) => run("cover", d, theme), reveal: (d = 560) => run("reveal", d), boot };
})();

async function start(withSplash) {
  document.body.classList.add("booting");
  $(".hero")?.classList.remove("in");
  await pixels.boot(withSplash);
  document.body.classList.remove("booting");
  $(".hero")?.classList.add("in");
  welcome(withSplash);
}

/* ───── home: a Monogatari-style intertitle greeting that fades out gracefully; once per visit, again on Replay intro ───── */
function welcome(force) {
  const top = $("#top");
  if (!top || (!force && sessionStorage.getItem("colorai-welcome"))) return;
  sessionStorage.setItem("colorai-welcome", "1");
  const now = new Date(), h = now.getHours();
  // Aligned 1:1 with heroTime() (6-16 day, 16-19 dusk, 19-6 night) & clock() in the visitor's local time.
  const [zh, en, ja, kanji, slot] =
    h < 6 ? ["夜深了，来坐坐", "Still up? Welcome.", "夜更かしですね、ようこそ", "深夜", "night"]
    : h < 11 ? ["早安，欢迎光临", "Good morning, welcome.", "おはよう、ようこそ", "早朝", "day"]
    : h < 16 ? ["午后好，来坐坐", "Good afternoon, welcome.", "こんにちは、ようこそ", "午後", "day"]
    : h < 19 ? ["傍晚好，歇会儿吧", "Good evening, welcome.", "夕暮れですね、ようこそ", "夕暮れ", "dusk"]
    : ["晚上好，欢迎光临", "Good evening, welcome.", "こんばんは、ようこそ", "夜", "night"];
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const date = `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")} · ${days[now.getDay()]}`;
  const chars = [...zh].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  $(".ts-welcome")?.remove();
  const el = document.createElement("div");
  el.className = "ts-welcome";
  el.dataset.slot = slot;
  el.innerHTML =
    `<div class="tw-card" role="status">` +
      `<span class="tw-seal" aria-hidden="true">${kanji}<i>${date}</i></span>` +
      `<div class="tw-body">` +
        `<b class="tw-zh"><i>「</i>${chars}<i>」</i></b>` +
        `<p class="tw-sub"><em lang="ja">${ja}</em><span aria-hidden="true">·</span><em lang="en">${en}</em></p>` +
      `</div>` +
    `</div>`;
  top.append(el);
  let done = false;
  const end = () => { if (done) return; done = true; el.classList.add("off"); setTimeout(() => el.remove(), 560); };
  el.addEventListener("click", end, { once: true });
  requestAnimationFrame(() => el.classList.add("on"));
  setTimeout(end, reduceMotion ? 2200 : 2800);
}
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);
const firstVisit = !sessionStorage.getItem("colorai-booted");
sessionStorage.setItem("colorai-booted", "1");
start(firstVisit);
window.addEventListener("pageshow", (e) => { if (e.persisted) start(false); });

document.addEventListener("click", async (e) => {
  if (!e.target.closest("#replay")) return;
  if (reduceMotion) return window.scrollTo(0, 0);
  await pixels.cover(460, "p3d");
  window.scrollTo(0, 0);
  start(true);
});

/* ───── leaving the page ─────
   Over http(s) the new page is fetched and swapped into this document, so the player (and its music) never unloads.
   Opened from file:// that is impossible, so it falls back to a normal page load and the player resumes from where it was. */
const SWAP = /^https?:$/.test(location.protocol) && "DOMParser" in window;
const KEEP = "#pixels, #player, #lrc-float, #ask, #toast, .kbd-dlg";
const pagePath = (u) => { const x = new URL(u, location.href); return x.pathname + x.search; };
let shownPath = pagePath(location.href);
const depth = () => (history.state && history.state.depth) || 0;
{
  const cameFrom = sessionStorage.getItem("colorai-from");
  sessionStorage.removeItem("colorai-from");
  if (!history.state) history.replaceState({ depth: cameFrom ? 1 : 0 }, "");
}
const loadedScripts = new Set($$("script[src]").map((s) => s.src));
function needScripts(doc, base) {
  return Promise.all($$("script[src]", doc).map((s) => new URL(s.getAttribute("src"), base).href).filter((src) => !loadedScripts.has(src)).map((src) =>
    new Promise((ok) => { loadedScripts.add(src); const el = document.createElement("script"); el.src = src; el.onload = el.onerror = ok; document.head.append(el); })));
}
let swapping = false;
const pageCache = new Map();
function prefetchPage(href) {
  if (!SWAP) return;
  try {
    const u = new URL(href, location.href);
    if (u.origin !== location.origin || !/(\.html?|\/)$/i.test(u.pathname) || /^\/(admin|api)/.test(u.pathname)) return;
    const key = u.origin + u.pathname + u.search;
    const hit = pageCache.get(key);
    if (hit && Date.now() - hit.t < 300e3) return;
    pageCache.set(key, {
      t: Date.now(),
      p: fetch(key).then((r) => (r.ok && /html/.test(r.headers.get("content-type") || "") ? r.text() : null)).catch(() => null),
    });
  } catch {}
}
document.addEventListener("pointerenter", (e) => {
  const a = e.target?.closest?.("a[href]");
  if (a && a.target !== "_blank" && !a.hasAttribute("download")) prefetchPage(a.href);
}, true);
document.addEventListener("touchstart", (e) => {
  const a = e.target?.closest?.("a[href]");
  if (a && a.target !== "_blank" && !a.hasAttribute("download")) prefetchPage(a.href);
}, { capture: true, passive: true });
function komaKeyFor(href, fallbackTheme) {
  try {
    const u = new URL(href, location.href);
    const h = u.hash.replace(/^#/, "").toLowerCase();
    if (h && ["works", "travel", "journey", "compendium", "words", "contact", "rooms", "recent"].includes(h)) return h;
    const p = u.pathname.toLowerCase();
    if (p.includes("/posts")) return "posts";
    if (p.includes("/about")) return "about";
    if (p.includes("/gallery")) return "gallery";
    if (p.includes("/friends")) return "friends";
    if (p.includes("/log")) return "log";
    if (p.includes("/guestbook")) return "guestbook";
    if (p === "/" || p.endsWith("/index.html")) return "home";
  } catch {}
  return fallbackTheme || document.body.dataset.page || "home";
}
async function swap(href, theme, push) {
  if (swapping) return;
  swapping = true;
  const covering = reduceMotion ? null : pixels.cover(360, komaKeyFor(href, theme));
  let doc;
  try {
    const u = new URL(href, location.href);
    const key = u.origin + u.pathname + u.search;
    const hit = pageCache.get(key);
    let html = hit && Date.now() - hit.t < 300e3 ? await hit.p : null;
    if (!html) {
      const res = await fetch(href);
      if (!res.ok || !/html/.test(res.headers.get("content-type") || "")) throw new Error(res.status);
      html = await res.text();
    }
    doc = new DOMParser().parseFromString(html, "text/html");
  } catch {
    swapping = false;
    return (location.href = href);
  }
  await covering;
  await needScripts(doc, href);
  if (push) history.pushState({ depth: depth() + 1 }, "", href);
  shownPath = pagePath(href);
  document.title = doc.title;
  for (const k of ["root", "parent"]) {
    const v = doc.documentElement.dataset[k];
    v == null ? delete document.documentElement.dataset[k] : (document.documentElement.dataset[k] = v);
  }
  ROOT = document.documentElement.dataset.root || "";
  for (const sel of ['meta[name="description"]', 'meta[name="theme-color"]']) {
    const a = $(sel), b = $(sel, doc);
    if (a && b) a.content = b.content;
  }
  [...document.body.attributes].forEach((at) => document.body.removeAttribute(at.name));
  [...doc.body.attributes].forEach((at) => document.body.setAttribute(at.name, at.value));
  document.body.classList.add("booting");
  [...document.body.children].forEach((n) => { if (!n.matches(KEEP)) n.remove(); });
  const anchor = $("#player") || null;
  [...doc.body.children].forEach((n) => { if (!n.matches(KEEP) && n.tagName !== "SCRIPT") document.body.insertBefore(document.adoptNode(n), anchor); });
  const hash = new URL(href, location.href).hash;
  const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  target ? target.scrollIntoView({ behavior: "instant", block: "start" }) : window.scrollTo(0, 0);
  initPage();
  swapping = false;
  start(false);
}
async function leave(href, theme) {
  if (SWAP && /(\.html?|\/)$/i.test(new URL(href, location.href).pathname)) return swap(href, theme, true);
  sessionStorage.setItem("colorai-from", location.href);
  player.save();
  if (reduceMotion) return (location.href = href);
  await pixels.cover(420, theme || document.body.dataset.theme || "p3d");
  location.href = href;
}
window.addEventListener("popstate", () => {
  if (!SWAP || pagePath(location.href) === shownPath) return;
  swap(location.href, null, false);
});
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const href = a.getAttribute("href");
  if (a.target === "_blank" || a.hasAttribute("download") || href.startsWith("#") || /^(mailto|tel|javascript):/.test(href)) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.hash) return;
  e.preventDefault();
  leave(a.href, a.dataset.theme);
});
function goBackPage() {
  if (depth() > 0) {
    if (reduceMotion || SWAP) return history.back();
    return pixels.cover(380, document.body.dataset.theme || "p3d").then(() => history.back());
  }
  const parent = document.documentElement.dataset.parent;
  if (parent) leave(ROOT + parent);
  else toast("这里已经是首页了");
}

// In-page links travel through a pixel transition.
document.addEventListener("click", async (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains("skip")) return;
  const target = document.querySelector(a.getAttribute("href"));
  if (!target) return;
  e.preventDefault();
  if (reduceMotion) return target.scrollIntoView();
  await pixels.cover(420, target.dataset.theme);
  target.scrollIntoView({ behavior: "instant", block: "start" });
  history.replaceState(history.state, "", a.getAttribute("href"));
  await sleep(60);
  await pixels.reveal(520);
});

// A click on blank space that only closes a floating panel shouldn't also turn the page.
function eatBlankClick(e) {
  if (e.target.closest("a, button, input, textarea, select, label, [role=button], [tabindex]")) return;
  const eat = (c) => { c.stopPropagation(); c.preventDefault(); };
  document.addEventListener("click", eat, { capture: true, once: true });
  setTimeout(() => document.removeEventListener("click", eat, true), 800);
}

/* ───── song request player ───── */
const player = (function player() {
  const root = $("#player"), panel = $("#pl-panel"), mini = $("#pl-mini"), list = $("#pl-list");
  if (!root) return { bind() {}, save() {} };
  const audio = new Audio();
  audio.preload = "none";
  audio.volume = 0.7;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  let game = "P3R", lastPersona = "P3R", cur = null, fails = 0, resumeAt = 0;
  audio.addEventListener("loadedmetadata", () => { if (resumeAt) audio.currentTime = resumeAt; resumeAt = 0; });

  const tabs = $(".pl-tabs", root);
  const cats = document.createElement("div");
  cats.className = "pl-cats";
  cats.setAttribute("role", "tablist");
  cats.setAttribute("aria-label", "歌单分类");
  cats.innerHTML = TRACK_GROUPS.map((grp) => `<button type="button" data-cat="${grp.id}">${grp.label}</button>`).join("");
  if (tabs) {
    tabs.before(cats);
    tabs.innerHTML = TRACK_GROUPS[0].subs.map((g) => `<button type="button" data-game="${g}">${g}</button>`).join("");
  }
  const searchWrap = document.createElement("div");
  searchWrap.className = "pl-find";
  const countAll = () => Object.values(TRACKS).reduce((a, b) => a + b.length, 0);
  searchWrap.innerHTML = `<input type="search" placeholder="搜歌名或歌手（全部 ${countAll()} 首）…" aria-label="搜索歌曲" autocomplete="off">`;
  const searchIn = $("input", searchWrap);
  list.before(searchWrap);

  // Album label, NetEase external jump link, and synced LRC lyric bar inside .pl-now
  const nowBox = $(".pl-now", root);
  const extLink = document.createElement("a");
  extLink.className = "pl-ext";
  extLink.target = "_blank";
  extLink.rel = "noopener noreferrer";
  extLink.textContent = "↗ 网易云";
  extLink.hidden = true;
  $("#pl-game", nowBox)?.after(extLink);

  const albumEl = document.createElement("span");
  albumEl.className = "pl-album";
  albumEl.hidden = true;
  $("#pl-artist", nowBox)?.after(albumEl);

  const lrcBox = document.createElement("div");
  lrcBox.className = "pl-lrc";
  lrcBox.hidden = true;
  lrcBox.innerHTML = `<p class="pl-lrc-a"></p><p class="pl-lrc-b"></p>`;
  albumEl.after(lrcBox);
  const lrcA = $(".pl-lrc-a", lrcBox), lrcB = $(".pl-lrc-b", lrcBox);
  const lyricCache = new Map();
  let curLrc = [], curTlrc = [], showLrc = localStorage.getItem("colorai-lrc") !== "0";

  function parseLrc(raw) {
    if (!raw) return [];
    const out = [];
    for (const line of String(raw).split(/\r?\n/)) {
      const text = line.replace(/\[\d{1,2}:\d{2}(?:\.\d{1,3})?\]/g, "").trim();
      if (!text) continue;
      for (const m of line.matchAll(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g)) {
        const sec = +m[1] * 60 + +m[2] + (+(m[3] || 0)) / (m[3]?.length === 3 ? 1000 : 100);
        out.push([sec, text]);
      }
    }
    return out.sort((a, b) => a[0] - b[0]);
  }
  function findLine(arr, t) {
    let idx = -1;
    for (let k = 0; k < arr.length; k++) if (arr[k][0] <= t + 0.15) idx = k; else break;
    return idx;
  }
  function syncLyric(t = audio.currentTime) {
    let floatBox = $("#lrc-float");
    if (!floatBox) {
      floatBox = document.createElement("div");
      floatBox.id = "lrc-float";
      floatBox.className = "lrc-float";
      floatBox.hidden = true;
      floatBox.setAttribute("aria-live", "polite");
      floatBox.innerHTML = `<p class="lf-a"></p><p class="lf-b"></p>`;
      document.body.appendChild(floatBox);
    }
    if (!showLrc || !curLrc.length) {
      lrcBox.hidden = true;
      floatBox.hidden = true;
      return;
    }
    const i = findLine(curLrc, t);
    const curLine = i >= 0 ? curLrc[i][1] : curLrc[0][1];
    let sub = "";
    if (curTlrc.length && i >= 0) {
      const ti = findLine(curTlrc, curLrc[i][0] + 0.25);
      if (ti >= 0 && Math.abs(curTlrc[ti][0] - curLrc[i][0]) < 1.5) sub = curTlrc[ti][1];
    }
    if (!sub && i + 1 < curLrc.length) sub = curLrc[i + 1][1];
    lrcBox.hidden = false;
    lrcA.textContent = curLine;
    lrcB.textContent = sub;
    const showFloat = panel.hidden && !audio.paused && !!curLine;
    floatBox.hidden = !showFloat;
    if (showFloat) {
      floatBox.dataset.game = root.dataset.playing || game;
      $(".lf-a", floatBox).textContent = curLine;
      const bEl = $(".lf-b", floatBox);
      bEl.textContent = sub;
      bEl.hidden = !sub;
    }
  }
  async function loadMeta(id, fallbackAlbum = "") {
    albumEl.textContent = fallbackAlbum ? `《${fallbackAlbum}》` : "";
    albumEl.hidden = !fallbackAlbum;
    curLrc = []; curTlrc = [];
    lrcBox.hidden = true;
    const disc = $(".pl-disc", root);
    if (disc) disc.style.backgroundImage = "";
    if (location.protocol === "file:") return;
    try {
      let d = lyricCache.get(id);
      if (!d) {
        const r = await fetch(`/api/lyric?id=${id}`);
        if (!r.ok) return;
        d = await r.json();
        lyricCache.set(id, d);
      }
      if (!cur || TRACKS[cur.game]?.[cur.n]?.[0] !== id) return;
      const alb = d.album || fallbackAlbum;
      albumEl.textContent = alb ? `《${alb}》` : "";
      albumEl.hidden = !alb;
      if (d.pic && disc) disc.style.backgroundImage = `url("${d.pic}")`;
      curLrc = parseLrc(d.lrc);
      curTlrc = parseLrc(d.tlrc);
      syncLyric();
    } catch {}
  }

  // Load the full Apple Music library catalog (assets/tracks.json) and merge without duplicating IDs or base titles.
  if (location.protocol !== "file:") {
    const normT = (s) => String(s || "").toLowerCase().replace(/\s*[\(\[（【][^)\]}）】]*[\)\]）】]/g, "").replace(/[\s\-_~〜・.,!?'’"「」『』]/g, "");
    fetch(`${ROOT}assets/tracks.json`).then((r) => (r.ok ? r.json() : null)).then((extra) => {
      if (!extra || typeof extra !== "object") return;
      for (const [g, arr] of Object.entries(extra)) {
        if (!Array.isArray(arr)) continue;
        if (!TRACKS[g]) TRACKS[g] = [];
        const haveId = new Set(TRACKS[g].map((t) => t[0]));
        const haveTitle = new Set(TRACKS[g].map((t) => normT(t[1])));
        for (const t of arr) {
          if (!Array.isArray(t) || !t[0] || haveId.has(t[0])) continue;
          const nt = normT(t[1]);
          if (nt && haveTitle.has(nt)) continue;
          haveId.add(t[0]);
          if (nt) haveTitle.add(nt);
          TRACKS[g].push(t);
        }
      }
      searchIn.placeholder = `搜歌名或歌手（全部 ${countAll()} 首）…`;
      renderList();
    }).catch(() => {});
  }

  function renderList() {
    const q = (searchIn.value || "").trim().toLowerCase();
    if (q) {
      const hits = [];
      for (const [g, arr] of Object.entries(TRACKS)) {
        arr.forEach(([id, title, artist, sec], n) => {
          if (`${title} ${artist} ${g}`.toLowerCase().includes(q)) hits.push({ g, n, title, artist, sec });
        });
      }
      list.innerHTML = hits.length
        ? hits.slice(0, 120).map(({ g, n, title, artist, sec }) =>
            `<li><button type="button" data-g="${escHTML(g)}" data-n="${n}" class="${cur && cur.game === g && cur.n === n ? "on" : ""}">` +
            `<i>${escHTML(g === "FUTURE FUNK" ? "FNK" : g === "CITY POP" ? "CP" : g)}</i><b>${escHTML(title)}</b><span>${escHTML(artist)}</span><em>${fmt(sec)}</em></button></li>`
          ).join("")
        : `<li class="pl-none">没有找到匹配的歌曲</li>`;
      return;
    }
    const arr = TRACKS[game] || [];
    list.innerHTML = arr.map(([id, title, artist, sec], n) =>
      `<li><button type="button" data-n="${n}" class="${cur && cur.game === game && cur.n === n ? "on" : ""}">` +
      `<i>${String(n + 1).padStart(2, "0")}</i><b>${escHTML(title)}</b><span>${escHTML(artist)}</span><em>${fmt(sec)}</em></button></li>`
    ).join("");
  }
  searchIn.addEventListener("input", renderList);
  searchIn.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.stopPropagation(); searchIn.value = ""; renderList(); searchIn.blur(); }
  });
  function setGame(g) {
    if (!TRACKS[g]) g = "P3R";
    game = g;
    root.dataset.game = g;
    const grp = TRACK_GROUPS.find((x) => x.id === g || x.subs?.includes(g)) || TRACK_GROUPS[0];
    if (grp.subs) lastPersona = g;
    $$("button", cats).forEach((b) => b.classList.toggle("on", b.dataset.cat === grp.id));
    if (tabs) {
      tabs.hidden = !grp.subs;
      $$("button", tabs).forEach((b) => b.classList.toggle("on", b.dataset.game === g));
    }
    renderList();
  }
  function load(g, n, play = true) {
    const arr = TRACKS[g];
    n = (n + arr.length) % arr.length;
    const [id, title, artist, sec, album = ""] = arr[n];
    cur = { game: g, n };
    resumeAt = 0;
    audio.src = `https://music.163.com/song/media/outer/url?id=${id}.mp3`;
    $("#pl-title").textContent = title;
    $("#pl-artist").textContent = artist;
    $("#pl-game").textContent = g;
    extLink.href = `https://music.163.com/#/song?id=${id}`;
    extLink.hidden = false;
    $("#pl-mini-game").textContent = `NOW PLAYING · ${g}`;
    $("#pl-mini-title").textContent = title;
    $("#pl-dur").textContent = fmt(sec);
    $("#pl-fill").style.width = "0%";
    mini.style.setProperty("--p", "0");
    root.dataset.playing = g;
    if (g === game) renderList();
    loadMeta(id, album);
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title, artist, album: `Colorai · ${g}`,
          artwork: [{ src: `${ROOT}assets/avatar.png`, sizes: "512x512", type: "image/png" }],
        });
      } catch {}
    }
    if (play) audio.play().catch(() => {});
    syncNow();
  }
  // The home page's "在听" button mirrors whatever the player has loaded.
  function syncNow() {
    if (!cur) return;
    const [, title] = TRACKS[cur.game][cur.n];
    for (const b of $$(".now-play")) {
      b.dataset.play = `${cur.game}:${cur.n}`;
      b.textContent = `${audio.paused ? "▶" : "❚❚"} ${title}`;
      b.classList.toggle("playing", !audio.paused);
      b.setAttribute("aria-label", `${audio.paused ? "播放" : "暂停"}：${title}`);
    }
  }
  function toggle() {
    if (!cur) return load(game, 0);
    audio.paused ? audio.play().catch(() => {}) : audio.pause();
  }
  function open(v = panel.hidden) {
    panel.hidden = !v;
    mini.setAttribute("aria-expanded", String(v));
    root.classList.toggle("open", v);
    fit();
    syncLyric();
  }
  // The panel opens towards whichever side of the button has room: up or down, and left- or right-aligned.
  function fit() {
    if (panel.hidden) return;
    const m = mini.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    const gap = 12, pad = 8, top = 64;
    const w = Math.min(360, vw - pad * 2);
    panel.style.width = `${w}px`;
    panel.style.maxHeight = "none";
    const want = Math.min(panel.scrollHeight, 620);
    const above = m.top - gap - top, below = vh - m.bottom - gap - pad;
    const up = above >= want || above >= below;
    let left = m.left + w > vw - pad ? m.right - w : m.left;
    left = Math.max(pad, Math.min(vw - pad - w, left));
    Object.assign(panel.style, {
      left: `${left - m.left}px`, right: "auto",
      top: up ? "auto" : `calc(100% + ${gap}px)`, bottom: up ? `calc(100% + ${gap}px)` : "auto",
      maxHeight: `${Math.max(160, Math.min(want, up ? above : below))}px`,
    });
    root.classList.toggle("below", !up);
  }

  // Drag the mini button or the panel header to move the player; the spot is remembered across pages.
  const POS = "colorai-player-pos";
  let moved = false;
  function place(x, y) {
    const r = mini.getBoundingClientRect();
    x = Math.max(8, Math.min(window.innerWidth - r.width - 8, x));
    y = Math.max(68, Math.min(window.innerHeight - r.height - 8, y));
    Object.assign(root.style, { left: `${x}px`, top: `${y}px`, bottom: "auto" });
    fit();
  }
  function grab(handle) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest(".pl-x")) return;
      const r = root.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
      moved = false;
      handle.setPointerCapture(e.pointerId);
      const move = (ev) => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return;
        moved = true;
        root.classList.add("dragging");
        place(r.left + ev.clientX - sx, r.top + ev.clientY - sy);
      };
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        root.classList.remove("dragging");
        if (moved) { const p = root.getBoundingClientRect(); localStorage.setItem(POS, JSON.stringify([p.left, p.top])); }
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    });
  }
  grab(mini);
  grab($(".pl-head", root));
  try { const p = JSON.parse(localStorage.getItem(POS)); if (p) place(p[0], p[1]); } catch {}
  window.addEventListener("resize", () => { if (root.style.top) { const p = root.getBoundingClientRect(); place(p.left, p.top); } else fit(); });

  mini.addEventListener("click", () => { if (moved) { moved = false; return; } open(); });
  $("#pl-x").addEventListener("click", () => open(false));
  $$("button", cats).forEach((b) => b.addEventListener("click", () => {
    const grp = TRACK_GROUPS.find((x) => x.id === b.dataset.cat);
    setGame(grp?.subs ? lastPersona : b.dataset.cat);
  }));
  if (tabs) $$("button", tabs).forEach((b) => b.addEventListener("click", () => setGame(b.dataset.game)));
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const g = b.dataset.g || game;
    if (b.dataset.g) setGame(g);
    load(g, +b.dataset.n);
  });
  $("#pl-play").addEventListener("click", toggle);
  const VOL_KEY = "colorai-vol", SHUF_KEY = "colorai-shuf";
  let shuffle = localStorage.getItem(SHUF_KEY) === "1";
  const nextIdx = (dir = 1) => {
    if (!cur) return 0;
    const len = TRACKS[cur.game].length;
    if (shuffle && len > 1) {
      let r = cur.n;
      while (r === cur.n) r = Math.floor(Math.random() * len);
      return r;
    }
    return cur.n + dir;
  };
  const modeBtn = document.createElement("button");
  modeBtn.type = "button";
  modeBtn.className = "pl-mode";
  const syncMode = () => {
    modeBtn.textContent = shuffle ? "⇄" : "↻";
    modeBtn.classList.toggle("on", shuffle);
    modeBtn.title = modeBtn.ariaLabel = shuffle ? "随机播放（点击切换顺序）" : "顺序循环（点击切换随机）";
  };
  syncMode();
  const lrcBtn = document.createElement("button");
  lrcBtn.type = "button";
  lrcBtn.className = "pl-mode pl-lrc-btn";
  lrcBtn.textContent = "词";
  const syncLrcBtn = () => {
    lrcBtn.classList.toggle("on", showLrc);
    lrcBtn.title = lrcBtn.ariaLabel = showLrc ? "隐藏歌词" : "显示歌词";
    syncLyric();
  };
  syncLrcBtn();
  $("#pl-vol")?.before(modeBtn, lrcBtn);
  lrcBtn.addEventListener("click", () => {
    showLrc = !showLrc;
    localStorage.setItem("colorai-lrc", showLrc ? "1" : "0");
    syncLrcBtn();
  });
  modeBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    localStorage.setItem(SHUF_KEY, shuffle ? "1" : "0");
    syncMode();
    toast(shuffle ? "已切换为随机播放" : "已切换为顺序循环");
  });
  const savedVol = parseFloat(localStorage.getItem(VOL_KEY));
  if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
    audio.volume = savedVol;
    if ($("#pl-vol")) $("#pl-vol").value = String(savedVol);
  }
  $("#pl-prev").addEventListener("click", () => cur ? load(cur.game, nextIdx(-1)) : load(game, 0));
  $("#pl-next").addEventListener("click", () => cur ? load(cur.game, nextIdx(1)) : load(game, 0));
  $("#pl-vol").addEventListener("input", (e) => {
    audio.volume = +e.target.value;
    localStorage.setItem(VOL_KEY, String(audio.volume));
  });
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", () => audio.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      navigator.mediaSession.setActionHandler("previoustrack", () => cur ? load(cur.game, nextIdx(-1)) : load(game, 0));
      navigator.mediaSession.setActionHandler("nexttrack", () => cur ? load(cur.game, nextIdx(1)) : load(game, 0));
    } catch {}
  }
  $("#pl-bar").addEventListener("click", (e) => {
    if (!audio.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) return open(false);
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "m" || e.key === "M") { e.preventDefault(); toggle(); }
    if (e.key === "p" || e.key === "P") { e.preventDefault(); open(); }
    if (e.key === "?" || (e.key === "/" && e.shiftKey)) { e.preventDefault(); toggleShortcuts(); }
  });
  let helpDlg = null;
  function toggleShortcuts() {
    if (helpDlg?.open) return helpDlg.close();
    if (!helpDlg) {
      helpDlg = document.createElement("dialog");
      helpDlg.className = "kbd-dlg";
      helpDlg.setAttribute("aria-label", "快捷键一览");
      helpDlg.innerHTML =
        `<div class="kbd-head"><b>SHORTCUTS <i>快捷键</i></b><button type="button" aria-label="关闭">✕</button></div>` +
        `<dl class="kbd-list">` +
        `<div><dt><kbd>左键</kbd> / <kbd>↓</kbd> / <kbd>Space</kbd></dt><dd>下一页（首页与档案按区块翻）</dd></div>` +
        `<div><dt><kbd>右键</kbd> / <kbd>↑</kbd></dt><dd>返回上一屏或上一页</dd></div>` +
        `<div><dt><kbd>Shift</kbd> + <kbd>右键</kbd></dt><dd>打开浏览器原右键菜单</dd></div>` +
        `<div><dt><kbd>M</kbd> / <kbd>P</kbd></dt><dd>播放暂停音乐 / 展开收起点歌窗</dd></div>` +
        `<div><dt><kbd>T</kbd></dt><dd>全域开启四维超立方体切面空间</dd></div>` +
        `<div><dt><kbd>右下角页码</kbd></dt><dd>点击展开当前页章节目录，一键直达</dd></div>` +
        `<div><dt><kbd>/</kbd></dt><dd>在随记页聚焦搜索框</dd></div>` +
        `<div><dt><kbd>←</kbd> / <kbd>→</kbd></dt><dd>灯箱切照片 / 作品弹窗翻页</dd></div>` +
        `<div><dt><kbd>?</kbd> / <kbd>Esc</kbd></dt><dd>打开或关闭此帮助</dd></div>` +
        `</dl>`;
      document.body.append(helpDlg);
      $("button", helpDlg).addEventListener("click", () => helpDlg.close());
      helpDlg.addEventListener("click", (e) => { if (e.target === helpDlg) helpDlg.close(); });
    }
    helpDlg.showModal();
  }
  document.addEventListener("pointerdown", (e) => {
    if (panel.hidden || root.contains(e.target) || e.target.closest("[data-open-player], [data-play]")) return;
    open(false);
    eatBlankClick(e);
  }, true);

  audio.addEventListener("play", () => { root.classList.add("playing"); $("#pl-play").textContent = "❚❚"; $("#pl-play").setAttribute("aria-label", "暂停"); syncNow(); syncLyric(); });
  audio.addEventListener("pause", () => { root.classList.remove("playing"); $("#pl-play").textContent = "▶"; $("#pl-play").setAttribute("aria-label", "播放"); syncNow(); syncLyric(); });
  audio.addEventListener("playing", () => (fails = 0));
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = audio.currentTime / audio.duration;
    $("#pl-cur").textContent = fmt(audio.currentTime);
    $("#pl-dur").textContent = fmt(audio.duration);
    $("#pl-fill").style.width = `${pct * 100}%`;
    mini.style.setProperty("--p", pct.toFixed(4));
    syncLyric(audio.currentTime);
  });
  audio.addEventListener("ended", () => load(cur.game, nextIdx(1)));
  audio.addEventListener("error", () => {
    if (!cur || !audio.src) return;
    toast("这首暂时无法播放，换下一首");
    if (++fails < 3) load(cur.game, cur.n + 1);
  });
  // Buttons elsewhere on the page that open the player or start a song; rebound after every page swap.
  function bind() {
    $$("[data-open-player]").forEach((b) => b.addEventListener("click", () => { open(true); if (!cur) load("P3R", 0); }));
    $$("[data-play]").forEach((b) => b.addEventListener("click", () => {
      const [g, n] = b.dataset.play.split(":");
      if (b.classList.contains("now-play") && cur && cur.game === g && cur.n === +n) return toggle();
      open(true); setGame(g); load(g, +n);
    }));
    syncNow();
  }

  window.addEventListener("colorai:play", (e) => {
    const { game: g, n = 0 } = e.detail || {};
    if (g && TRACKS[g]) { setGame(g); load(g, n, true); }
  });
  // Full page loads (file://, reload, a new tab) pick the song up where it left off.
  const STATE = "colorai-player";
  function save() {
    if (!cur) return sessionStorage.removeItem(STATE);
    sessionStorage.setItem(STATE, JSON.stringify({ ...cur, t: audio.currentTime, on: !audio.paused, vol: audio.volume, open: !panel.hidden }));
  }
  window.addEventListener("pagehide", save);
  setGame("P3R");
  if ($("#pl-mini-title")?.textContent?.trim() === "点歌 · P-Series") $("#pl-mini-title").textContent = "点歌 · 唱片机";
  try {
    const s = JSON.parse(sessionStorage.getItem(STATE));
    if (s && TRACKS[s.game]) {
      audio.volume = s.vol ?? 0.7;
      $("#pl-vol").value = audio.volume;
      setGame(s.game);
      load(s.game, s.n, false);
      audio.preload = "auto";
      resumeAt = s.t || 0;
      if (s.open) open(true);
      if (s.on) audio.play().catch(() => {
        toast("点一下页面继续播放");
        document.addEventListener("pointerdown", () => audio.play().catch(() => {}), { once: true, capture: true });
      });
      else audio.load();
    }
  } catch {}
  return { bind, save };
})();

/* ───── ask AI: a floating chat backed by cloudflare/functions/api/ask.js (Workers AI) ─────
   Built once and listed in KEEP, so a conversation survives page swaps. Needs the deployed site, so file:// skips it (askUI is null).
   The one conversation is drawn into every attached "view": the floating panel always, plus the contact page's phone while docked. */
const askUI = (function ask() {
  if (!SWAP || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return null;
  const LOG = "colorai-ask";
  const root = document.createElement("aside");
  root.id = "ask";
  root.className = "ask";
  root.setAttribute("aria-label", "问 AI");
  root.innerHTML = `
    <button type="button" class="ask-btn" aria-expanded="false" aria-controls="ask-panel"><b>?</b><span><i>ASK</i>问 AI</span></button>
    <div class="ask-panel" id="ask-panel" hidden>
      <div class="ask-head"><span>✦ ASK <i lang="ja">しつもん</i></span><span><button type="button" class="ask-clear" title="清空对话">↺</button><button type="button" class="ask-x" aria-label="收起">—</button></span></div>
      <div class="ask-log" role="log" aria-live="polite"></div>
      <div class="ask-chips"></div>
      <form class="ask-form"><textarea rows="1" maxlength="800" placeholder="问点什么……（Enter 发送）" aria-label="你的问题"></textarea><button type="submit" aria-label="发送">▶</button></form>
      <p class="ask-note">AI 回答，可能出错；关于站长只知道网站上公开的内容。</p>
    </div>`;
  document.body.insertBefore(root, $("#toast"));
  const btn = $(".ask-btn", root), panel = $(".ask-panel", root), log = $(".ask-log", root), chips = $(".ask-chips", root);
  const form = $(".ask-form", root), input = $("textarea", form);
  const SUGGEST = ["Colorai 是谁？", "电赛做了什么？", "SST 是什么，为什么换四电平？", "推荐一首 P 系列的歌"];
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(LOG)) || []; } catch {}
  let busy = false, live = null;
  const views = new Set();

  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/^#{1,4}\s*/gm, "");
  // kind: "user" | "assistant" | "assistant pending" | "assistant error"
  function add(v, kind, text) {
    const el = v.make();
    v.paint(el, kind, fmt(text));
    v.log.append(el);
    return el;
  }
  const bottom = (v) => (v.log.scrollTop = v.log.scrollHeight);
  function draw(v) {
    v.reset();
    msgs.forEach((m) => add(v, m.role, m.content));
    if (live) live.els.set(v, add(v, live.kind, live.text));
    v.chips.innerHTML = msgs.length ? "" : SUGGEST.map((q) => `<button type="button">${esc(q)}</button>`).join("");
    v.send.disabled = busy;
    bottom(v);
  }
  const render = () => views.forEach(draw);
  // v: { log, chips, form, input, send, make() -> element, paint(el, kind, html), reset() }
  function attach(v) {
    v.ac = new AbortController();
    const o = { signal: v.ac.signal };
    v.chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) askAI(b.textContent); }, o);
    v.form.addEventListener("submit", (e) => { e.preventDefault(); const q = v.input.value; v.input.value = ""; v.input.style.height = ""; askAI(q); }, o);
    views.add(v);
    draw(v);
  }
  function detach(v) {
    v.ac?.abort();
    views.delete(v);
    live?.els.delete(v);
  }
  const save = () => sessionStorage.setItem(LOG, JSON.stringify(msgs.slice(-20)));
  function open(v = panel.hidden) {
    panel.hidden = !v;
    btn.setAttribute("aria-expanded", String(v));
    root.classList.toggle("open", v);
    if (v) { log.scrollTop = log.scrollHeight; setTimeout(() => input.focus(), 50); }
  }
  async function askAI(q) {
    q = q.trim();
    if (!q || busy) return;
    busy = true;
    msgs.push({ role: "user", content: q });
    live = { kind: "assistant pending", text: "……", els: new Map() };
    views.forEach((v) => {
      v.send.disabled = true;
      v.chips.innerHTML = "";
      add(v, "user", q);
      live.els.set(v, add(v, live.kind, live.text));
      bottom(v);
    });
    const show = (kind, t) => {
      live.kind = kind;
      live.text = t;
      live.els.forEach((el, v) => { v.paint(el, kind, fmt(t)); bottom(v); });
    };
    let text = "";
    try {
      const res = await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: msgs }) });
      if (!res.ok || !res.body) throw new Error((await res.json().catch(() => ({}))).error || "AI 暂时不在线");
      const reader = res.body.getReader(), dec = new TextDecoder();
      let buf = "", end = false;
      while (!end) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const parts = buf.split("\n\n");
        buf = parts.pop();
        for (const part of parts) {
          const d = part.replace(/^data:\s*/, "");
          if (d === "[DONE]") { end = true; reader.cancel().catch(() => {}); break; }
          try { text += JSON.parse(d).t || ""; } catch {}
        }
        text = text.replace(/^\s*<think>[\s\S]*?(<\/think>\s*|$)/, "");
        if (text) show("assistant", text);
      }
      if (!text.trim()) throw new Error("AI 没有回答，换个问法试试");
      msgs.push({ role: "assistant", content: text.trim() });
    } catch (err) {
      show("assistant error", err.message || "出错了");
      msgs.pop();
    }
    live = null;
    save();
    busy = false;
    views.forEach((v) => (v.send.disabled = false));
  }
  // Docking hides the floating widget, flying it toward `to` (the phone); dock(null) brings it back.
  // Returns whether focus was inside the widget, so the dock can take it over.
  function dock(to) {
    if (!!to === root.classList.contains("docked")) return false;
    const had = root.contains(document.activeElement);
    if (to) {
      open(false);
      const a = btn.getBoundingClientRect(), b = to.getBoundingClientRect();
      root.style.setProperty("--dx", `${Math.round(b.left + b.width / 2 - a.left - a.width / 2)}px`);
      root.style.setProperty("--dy", `${Math.round(b.top + b.height / 2 - a.top - a.height / 2)}px`);
    }
    root.classList.toggle("docked", !!to);
    root.inert = !!to;
    return had;
  }

  btn.addEventListener("click", () => open());
  $(".ask-x", root).addEventListener("click", () => open(false));
  $(".ask-clear", root).addEventListener("click", () => { if (busy) return; msgs = []; save(); render(); });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  input.addEventListener("input", () => { input.style.height = ""; input.style.height = `${Math.min(input.scrollHeight, 120)}px`; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) return open(false);
  });
  document.addEventListener("pointerdown", (e) => { if (!panel.hidden && !root.contains(e.target)) { open(false); eatBlankClick(e); } }, true);
  attach({
    log, chips, form, input, send: $("button", form),
    make: () => document.createElement("p"),
    paint(el, kind, html) { el.className = `ask-msg ${kind}`; el.innerHTML = html; },
    reset() { log.innerHTML = ""; add(this, "assistant", "你好，我是这个站的 AI 助手。可以问我关于 Colorai 的事，或者电气、动漫、音乐之类的问题。"); },
  });
  return { attach, detach, dock };
})();

/* ───── editable content: overrides saved from the admin panel live in D1, see cloudflare/functions/api/content.js ─────
   Text: an element tagged data-edit="page.name" shows the saved plain text instead (newlines become <br>, never parsed as HTML).
   Lists: data:QUOTES / POSTS / FRIENDS / CITY_INFO / STATS replace the constants above in place, before anything renders.
   The static HTML and the constants stay the fallback, so file:// or a failed request just shows them. */
const EDITABLE = { QUOTES, POSTS, FRIENDS, CITY_INFO, STATS };
const DEFAULTS = JSON.parse(JSON.stringify(EDITABLE));
const CONTENT_CACHE = "colorai-content";
let CONTENT = {};
const ORIGINAL = new WeakMap();
function setText(el, s) {
  el.replaceChildren(...String(s).split("\n").flatMap((line, i) => (i ? [document.createElement("br"), line] : [line])));
}
function applyText(root = document) {
  // The footer is the same on every page, so it shares one key.
  $$(".foot-note:not([data-edit])", root).forEach((el) => (el.dataset.edit = "site.foot-note"));
  for (const el of $$("[data-edit]", root)) {
    const v = CONTENT[`text:${el.dataset.edit}`];
    if (typeof v === "string") {
      if (!ORIGINAL.has(el)) ORIGINAL.set(el, [...el.childNodes].map((n) => n.cloneNode(true)));
      setText(el, v);
    } else if (ORIGINAL.has(el)) {
      el.replaceChildren(...ORIGINAL.get(el).map((n) => n.cloneNode(true)));
      ORIGINAL.delete(el);
    }
  }
}
function applyData() {
  for (const [name, target] of Object.entries(EDITABLE)) {
    let v = CONTENT[`data:${name}`];
    if (!v || typeof v !== "object" || Array.isArray(v) !== Array.isArray(target)) v = DEFAULTS[name];
    const copy = JSON.parse(JSON.stringify(v));
    if (Array.isArray(target)) target.splice(0, target.length, ...copy);
    else { Object.keys(target).forEach((k) => delete target[k]); Object.assign(target, copy); }
  }
}
function storeContent(c) {
  CONTENT = c;
  try { sessionStorage.setItem(CONTENT_CACHE, JSON.stringify({ t: Date.now(), c })); } catch {}
}
async function loadContent() {
  if (!SWAP || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return false;
  try {
    const res = await fetch("/api/content");
    if (!res.ok || !/json/.test(res.headers.get("content-type") || "")) return false;
    const d = await res.json();
    storeContent(d.content && typeof d.content === "object" ? d.content : {});
    return true;
  } catch { return false; }
}
/* admin.js (inline editing + admin.html) is only fetched by the browser holding the admin key, on admin.html, or with #admin. */
function adminTools() {
  if (!SWAP) return;
  if (window.coloraiAdmin) return window.coloraiAdmin.page();
  if (!localStorage.getItem("colorai-admin") && document.body.dataset.page !== "admin" && location.hash !== "#admin") return;
  const src = new URL(`${ROOT}admin.js`, location.href).href;
  if (loadedScripts.has(src)) return;
  loadedScripts.add(src);
  const s = document.createElement("script");
  s.src = src;
  document.head.append(s);
}

/* ───── per-page setup: runs on first load and after every in-site page swap ───── */
let pageAC = new AbortController();
const on = (t, type, fn, o) => t.addEventListener(type, fn, { ...(typeof o === "object" ? o : { capture: !!o }), signal: pageAC.signal });
function initPage() {
  pageAC.abort();
  pageAC = new AbortController();
  applyText();
  clock();
  mail();
  player.bind();
  /* ───── page-by-page navigation: click blank space, keys, or the pager ───── */
  (function pager() {
    const secs = $$("[data-hud]");
    const SKIP = "a, button, input, select, textarea, label, canvas, dialog, [role=button], .player, .ask, .dialog, .danmaku, .words-spread, .gb-box, .polaroid, .wall.stacked, .wk, .trips li, .phone, .cc-card, .status-card, .arcana, .omikuji, .globe-wrap, .timeline li, .gtl, .post-row, .fr-card, .prose, .branch, .key, .spec, .sec-tag, .topics li, .now-q, .motif, .ct-cat, .fortune-card, .fortune-stage, .hud, .float-plaque, .log-node, .log-tree, .about-toc";
    const KEEP_MENU = "a, img, input, textarea, select, [contenteditable], pre, code, .player, .ask";
    const paged = secs.length > 1;
    let busy = false;

    // Right click goes back: close open overlays first, then previous section, then the previous page. Shift + right click keeps the browser menu.
    on(document, "contextmenu", (e) => {
      if (e.shiftKey || document.body.classList.contains("booting")) return;
      const open = document.querySelector("dialog[open]");
      if (open) { e.preventDefault(); return open.close(); }
      const hudEl = $("#hud.open");
      if (hudEl) {
        e.preventDefault();
        hudEl.classList.remove("open");
        hudEl.setAttribute("aria-expanded", "false");
        const hm = $("#hud-menu", hudEl);
        if (hm) hm.hidden = true;
        return;
      }
      if (e.target.closest(KEEP_MENU) || String(window.getSelection())) return;
      e.preventDefault();
      if (paged && (current() > 0 || secs[0].getBoundingClientRect().top < -40)) prev();
      else goBackPage();
    });
    if (!sessionStorage.getItem("colorai-hint")) {
      sessionStorage.setItem("colorai-hint", "1");
      setTimeout(() => toast(paged ? "左键下一页 · 右键返回 · Shift+右键 打开原菜单" : "右键返回上一页 · Shift+右键 打开原菜单"), firstVisit ? 3600 : 900);
    }
    if (!paged) return;
    const current = () => {
      let k = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) k = i; });
      return k;
    };
    async function jump(i) {
      if (i < 0 || i >= secs.length || busy) return;
      busy = true;
      const target = secs[i];
      if (reduceMotion) target.scrollIntoView();
      else {
        await pixels.cover(320, target.id || target.dataset.theme);
        target.scrollIntoView({ behavior: "instant", block: "start" });
        await sleep(60);
        await pixels.reveal(400);
      }
      busy = false;
    }
    function next() {
      const k = current(), r = secs[k].getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom > vh + 40) window.scrollBy({ top: Math.min(vh * 0.85, r.bottom - vh), behavior: reduceMotion ? "auto" : "smooth" });
      else jump(k + 1);
    }
    function prev() {
      const k = current(), r = secs[k].getBoundingClientRect();
      if (r.top < -40) window.scrollBy({ top: Math.max(-window.innerHeight * 0.85, r.top), behavior: reduceMotion ? "auto" : "smooth" });
      else jump(k - 1);
    }
    on(document, "click", (e) => {
      if (document.body.classList.contains("booting") || e.button !== 0) return;
      if (e.target.closest(SKIP) || !e.target.closest("main")) return;
      if (String(window.getSelection())) return;
      next();
    });
    on(document, "keydown", (e) => {
      if (document.querySelector("dialog[open]") || e.target.closest("input, textarea, select, [role=tablist]") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (["PageDown", "ArrowDown"].includes(e.key) || (e.key === " " && !e.target.closest("button, a, .dialog, [role=button]"))) { e.preventDefault(); next(); }
      if (["PageUp", "ArrowUp"].includes(e.key)) { e.preventDefault(); prev(); }
    });
    $("#pg-next")?.addEventListener("click", next);
    $("#pg-prev")?.addEventListener("click", prev);
  })();
  /* ───── reveal on scroll ───── */
  (function reveal() {
    const els = $$(".rv");
    for (const n of els) {
      const sibs = [...n.parentElement.children].filter((c) => c.classList.contains("rv"));
      n.style.setProperty("--d", `${Math.min(sibs.indexOf(n), 6) * 0.07}s`);
    }
    if (!("IntersectionObserver" in window)) return els.forEach((n) => n.classList.add("shown"));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("shown"); io.unobserve(e.target); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((n) => io.observe(n));
  })();
  /* ───── contact phone: while it is on screen, the ask-AI widget docks into it and the phone goes ONLINE ───── */
  (function phone() {
    const ph = $(".phone");
    if (!ph) return;
    const st = $(".ph-st", ph);
    const status = (t) => { if (st) st.textContent = t; };
    status("OFFLINE");
    if (!askUI || !("IntersectionObserver" in window)) return;
    const chat = $(".ph-chat", ph);
    const chips = document.createElement("div");
    chips.className = "ph-chips";
    const form = document.createElement("form");
    form.className = "ph-form";
    form.innerHTML = `<input type="text" maxlength="800" enterkeyhint="send" autocomplete="off" placeholder="问点什么……" aria-label="问 AI"><button type="submit">发送 →</button>`;
    const mailto = document.createElement("a");
    mailto.className = "ph-mail";
    mailto.href = `mailto:${EMAIL}`;
    mailto.textContent = `${EMAIL} · 写信`;
    const view = {
      log: chat, chips, form, input: $("input", form), send: $("button", form),
      make: () => document.createElement("li"),
      paint(el, kind, html) {
        const [role, state = ""] = kind.split(" ");
        el.className = `ai ${role === "user" ? "in" : "out"} ${state}`.trim();
        el.innerHTML = (role === "user" ? "<b>你</b>" : "") + html.replace(/<(\/?)b>/g, "<$1strong>");
      },
      reset() {
        $$("li.ai", chat).forEach((n) => n.remove());
        const s = document.createElement("li");
        s.className = "ai sys";
        s.textContent = "AI 已接入 · 回答可能出错";
        chat.append(s);
      },
    };
    const label = ph.getAttribute("aria-label");
    let docked = false, timer = 0;
    function set(v) {
      if (v === docked) return;
      docked = v;
      clearTimeout(timer);
      ph.classList.toggle("on", v);
      if (v) {
        const refocus = askUI.dock(ph);
        ph.append(chips, form, mailto);
        askUI.attach(view);
        ph.setAttribute("aria-label", "问 AI");
        status(reduceMotion ? "ONLINE · 长沙" : "CONNECTING…");
        if (!reduceMotion) timer = setTimeout(() => status("ONLINE · 长沙"), 450);
        if (refocus) view.input.focus({ preventScroll: true });
      } else {
        askUI.detach(view);
        $$("li.ai", chat).forEach((n) => n.remove());
        chips.remove(); form.remove(); mailto.remove();
        if (label) ph.setAttribute("aria-label", label);
        status("OFFLINE");
        askUI.dock(null);
      }
    }
    // Dock once half the phone (or most of the screen) shows; undock only when it has nearly gone, and not while typing in it.
    const io = new IntersectionObserver(([e]) => {
      const r = e.intersectionRatio, fills = e.rootBounds && e.intersectionRect.height > e.rootBounds.height * 0.6;
      if (r >= 0.5 || fills) set(true);
      else if (!e.isIntersecting || (r < 0.2 && !ph.contains(document.activeElement))) set(false);
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] });
    io.observe(ph);
    pageAC.signal.addEventListener("abort", () => { io.disconnect(); set(false); }, { once: true });
  })();
  /* ───── bar & HUD ───── */
  (function chrome() {
    const bar = $("#bar");
    if (!bar) return;
    const secs = $$("[data-hud]");
    const page = document.body.dataset.page;
    $$(".bar-nav a").forEach((a) => a.classList.toggle("active", a.dataset.page === page));
    const links = new Map($$(".sub-nav a").map((a) => [a.getAttribute("href").slice(1), a]));
    const hud = $(".hud"), idx = $("#hud-idx"), name = $("#hud-name"), prog = $("#hud-prog"), game = $("#hud-game");
    const zones = $$("[data-theme]:not(body):not(#bar):not(.hud):not(dialog):not(.player)").filter((n) => !n.parentElement.closest("[data-theme]:not(body)"));
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight;
      bar.classList.toggle("solid", y > 40);
      const under = zones.find((x) => { const r = x.getBoundingClientRect(); return r.top <= 30 && r.bottom > 30; });
      if (under) { bar.dataset.theme = under.dataset.theme; bar.dataset.sec = under.id || ""; }
      if (!hud || secs.length < 2) return;
      let cur = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * 0.4) cur = i; });
      const s = secs[cur];
      idx.textContent = String(cur).padStart(2, "0");
      name.textContent = s.dataset.hud;
      links.forEach((a, id) => a.classList.toggle("active", id === s.id));
      $$(".hud-item", hud).forEach((b, i) => b.classList.toggle("on", i === cur));
      const low = zones.find((x) => { const r = x.getBoundingClientRect(); return r.top <= vh - 40 && r.bottom > vh - 40; });
      if (low) { hud.dataset.theme = low.dataset.theme; hud.dataset.sec = low.id || ""; }
      game.textContent = s.dataset.game;
      const max = document.documentElement.scrollHeight - vh;
      const isGone = y > max - 80;
      hud.classList.toggle("gone", isGone);
      if (isGone && hud.classList.contains("open")) {
        hud.classList.remove("open");
        hud.setAttribute("aria-expanded", "false");
        const hm = $("#hud-menu", hud);
        if (hm) hm.hidden = true;
      }
      prog.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
    on(window, "scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    on(window, "resize", update);
    update();
  })();
  /* ───── radar (social stats) ───── */
  (function radar() {
    const svg = $("#radar");
    if (!svg) return;
    const cx = 150, cy = 140, R = 90, n = STATS.length;
    const pt = (i, r) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    const poly = (r) => STATS.map((_, i) => pt(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");
    let html = "";
    for (let k = 1; k <= 5; k++) html += `<polygon class="grid${k === 5 ? " outer" : ""}" points="${poly((R * k) / 5)}"/>`;
    STATS.forEach((_, i) => { const [x, y] = pt(i, R); html += `<line class="axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; });
    const shape = STATS.map(([, , lv], i) => pt(i, (R * lv) / 5).map((v) => v.toFixed(1)).join(",")).join(" ");
    html += `<polygon class="shape" points="${shape}"/>`;
    STATS.forEach(([zh, en], i) => {
      const [x, y] = pt(i, R + 26);
      const anchor = Math.abs(x - cx) < 4 ? "middle" : x > cx ? "start" : "end";
      html += `<text x="${x}" y="${y - 2}" text-anchor="${anchor}">${escHTML(zh)}</text><text class="en" x="${x}" y="${y + 11}" text-anchor="${anchor}">${escHTML(en)}</text>`;
    });
    svg.innerHTML = html;

    $("#st-ranks").innerHTML = STATS.map(([zh, , lv, rank]) =>
      `<li class="${lv === 5 ? "max" : ""}"><span>${escHTML(zh)}</span><span class="pips">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= lv ? "on" : ""}"></i>`).join("")}</span><b>${escHTML(rank)}</b></li>`
    ).join("");
  })();
  /* ───── journey: stand at the current year (auto-updated) and look back along the timeline ───── */
  (function journeyLookback() {
    const stage = $("[data-lookback]");
    if (!stage) return;
    const stops = $$(".timeline > li", stage);
    const beam = $(".tl-beam", stage), gaze = $(".tl-gaze", stage);
    const walker = $(".tl-walker", stage), past = $(".tl-past", stage), fut = $(".tl-future", stage);
    const curY = new Date().getFullYear();
    // Auto-place NOW on the matching year (or latest year if curY has passed it) & update relative labels
    let nowIdx = stops.findIndex((li) => +li.dataset.year === curY);
    if (nowIdx < 0) nowIdx = curY > +stops[stops.length - 1].dataset.year ? stops.length - 1 : Math.max(0, stops.findIndex((li) => li.classList.contains("now-stop")));
    stops.forEach((li, k) => {
      const y = +li.dataset.year;
      const diff = y - curY;
      li.classList.toggle("now-stop", k === nowIdx);
      li.classList.toggle("next", diff > 0);
      const rel = $(".tl-rel", li);
      if (rel && y) rel.textContent = diff < 0 ? `${-diff} 年前` : diff === 0 ? "此刻 · NOW" : diff === 1 ? "明年 · NEXT" : `${diff} 年后`;
    });
    const pct = (idx) => ((idx + 0.5) / stops.length) * 100;
    const nowX = pct(nowIdx), firstX = pct(0), lastX = pct(stops.length - 1);
    if (walker) walker.style.left = `${nowX}%`;
    if (past) { past.style.left = `${firstX}%`; past.style.width = `${Math.max(0, nowX - firstX)}%`; }
    if (fut) { fut.style.left = `${nowX}%`; fut.style.width = `${Math.max(0, lastX - nowX)}%`; fut.hidden = nowIdx >= stops.length - 1; }
    let active = -1;
    function focus(idx) {
      active = idx;
      const has = idx >= 0 && idx < stops.length;
      stage.classList.toggle("focused", has && idx !== nowIdx);
      stops.forEach((li, k) => li.classList.toggle("on", k === idx));
      if (!has || idx === nowIdx) {
        stage.classList.remove("look-future");
        if (beam) { beam.style.left = `${nowX}%`; beam.style.width = "0%"; }
        if (gaze) gaze.textContent = "← 回望过去";
        return;
      }
      const x = pct(idx);
      const future = idx > nowIdx;
      stage.classList.toggle("look-future", future);
      if (beam) {
        beam.style.left = `${Math.min(x, nowX)}%`;
        beam.style.width = `${Math.abs(x - nowX)}%`;
      }
      if (gaze) {
        const y = stops[idx].dataset.year || "";
        gaze.textContent = future ? `望向 ${y} →` : `← 回望 ${y}`;
      }
    }
    stops.forEach((li, idx) => {
      on(li, "pointerenter", () => focus(idx));
      on(li, "click", (e) => { e.stopPropagation(); focus(active === idx ? nowIdx : idx); });
      on(li, "focus", () => focus(idx));
    });
    on(stage, "pointerleave", () => focus(nowIdx));
    focus(nowIdx);
  })();
  /* ───── works: filter & modal ───── */
  (function works() {
    const tabs = $$(".tab");
    const items = $$(".work");
    if (!items.length || !$("#wk-list")) return;
    tabs.forEach((b) =>
      b.addEventListener("click", () => {
        tabs.forEach((x) => x.classList.toggle("on", x === b));
        const f = b.dataset.filter;
        items.forEach((p) => p.classList.toggle("hidden", f !== "all" && p.dataset.cat !== f));
      })
    );

    const modal = $("#modal");
    function open(card) {
      $("#modal-no").textContent = $(".w-no", card).textContent;
      $("#modal-cat").textContent = $(".w-cat", card).textContent;
      $("#modal-title").textContent = $(".w-body h3", card).firstChild.textContent.trim();
      const body = $("#modal-body");
      body.replaceChildren($(".w-detail", card).content.cloneNode(true));
      if (!modal.open) modal.showModal();
      modal.scrollTop = 0;
      body.scrollTop = 0;
    }
    const list = $("#wk-list"), stage = $("#wk-stage");
    let cur = 0;
    function select(n, focus = false) {
      cur = (n + items.length) % items.length;
      const card = items[cur];
      $$("button", list).forEach((b, k) => { b.classList.toggle("on", k === cur); b.setAttribute("aria-selected", String(k === cur)); });
      const fig = $(".w-fig", card).cloneNode(true), body = $(".w-body", card).cloneNode(true);
      const more = document.createElement("button");
      more.type = "button"; more.className = "w-more"; more.textContent = "查看设定 →";
      more.addEventListener("click", () => open(card));
      $(".w-more", body).replaceWith(more);
      const head = $(".w-head", card).cloneNode(true);
      stage.replaceChildren(head, fig, body);
      stage.classList.remove("swap"); void stage.offsetWidth; stage.classList.add("swap");
      if (focus) $$("button", list)[cur].focus();
    }
    list.innerHTML = items.map((card, k) => {
      const title = $(".w-body h3", card).firstChild.textContent.trim();
      return `<li><button type="button" role="tab" data-n="${k}"><i>${String(k + 1).padStart(2, "0")}</i><b>${title}</b><span>${$(".w-cat", card).textContent}</span><em>${$(".w-state", card).textContent}</em></button></li>`;
    }).join("");
    list.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) select(+b.dataset.n); });
    list.addEventListener("pointerover", (e) => { const b = e.target.closest("button"); if (b && +b.dataset.n !== cur) select(+b.dataset.n); });
    list.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); select(cur + 1, true); }
      if (e.key === "ArrowUp") { e.preventDefault(); e.stopPropagation(); select(cur - 1, true); }
      if (e.key === "Enter") { e.preventDefault(); open(items[cur]); }
    });
    stage.addEventListener("click", (e) => { if (!e.target.closest("button")) open(items[cur]); });
    select(0);
    $("#modal-x").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); select(cur - 1); open(items[cur]); }
      if (e.key === "ArrowRight") { e.preventDefault(); select(cur + 1); open(items[cur]); }
    });
  })();
  /* ───── words: Monogatari / SHAFT anime cinematography reel (黒駒 / 赤駒 / 白駒 + 4 camera compositions) ───── */
  (function danmaku() {
    const root = $("#danmaku");
    const frame = $("#wd-frame");
    if (!root || !frame || !QUOTES.length) return;
    const text = $("#dm-text"), src = $("#dm-src"), count = $("#dm-count"), cap = $("#dm-cap");
    const copyBtn = $("#dm-copy"), playBtn = $("#dm-play");
    const cutEl = $("#wd-cut"), komaTag = $("#wd-koma-tag");
    const flashEl = $("#mf-flash"), flashKoma = $("#mf-flash-koma"), flashCut = $("#mf-flash-cut");
    const bgKanji = $("#mf-bg-kanji"), pillarNo = $("#mf-pillar-no"), reelBar = $("#mf-reel-bar");
    const KOMA_CYCLE = [
      ["kuro", "黒駒"],
      ["aka", "赤駒"],
      ["shiro", "白駒"],
    ];
    const COMPS = ["vert", "split", "zoom", "sub"];
    const JP_NUMS = ["零壱", "零弐", "零参", "零肆", "零伍", "零陸", "零柒", "零捌", "零玖", "拾", "拾壱", "拾弐", "拾参", "拾肆", "拾伍", "拾陸"];
    const N = QUOTES.length;
    const flat = (s) => s.replace(/\n+/g, "　");
    const INTERVAL = 5200;
    let cur = 0, playing = !reduceMotion, hovering = false, visible = false;
    let elapsed = 0, lastTs = 0, raf = 0, flashTimer = 0;

    $("#dm-all").innerHTML = QUOTES.map((q) => `<li>${escHTML(flat(q.text))} —— ${escHTML(q.src)}</li>`).join("");

    function paintCut(n) {
      cur = (n + N) % N;
      const q = QUOTES[cur];
      const [kKey, kLabel] = KOMA_CYCLE[cur % KOMA_CYCLE.length];
      const comp = COMPS[cur % COMPS.length];
      const numStr = String(cur + 1).padStart(2, "0");
      frame.dataset.koma = kKey;
      frame.dataset.comp = comp;
      if (cutEl) cutEl.textContent = `CUT ${numStr}`;
      if (komaTag) komaTag.textContent = kLabel;
      if (pillarNo) pillarNo.textContent = JP_NUMS[cur] || numStr;
      if (bgKanji) {
        const clean = q.text.replace(/[\s「」『』，。、？！…—\-]/g, "");
        bgKanji.textContent = clean.slice(0, 1) || "言";
      }
      text.textContent = `「${q.text}」`;
      src.textContent = q.src ? `— ${q.src}` : "";
      count.textContent = `${numStr} / ${String(N).padStart(2, "0")}`;
      if (!reduceMotion) {
        frame.classList.remove("cam-live");
        void frame.offsetWidth;
        frame.classList.add("cam-live");
      }
      elapsed = 0;
      if (reelBar) reelBar.style.width = "0%";
    }

    function cutTo(n, withFlash = true) {
      clearTimeout(flashTimer);
      const nextIdx = (n + N) % N;
      if (!withFlash || reduceMotion || !flashEl) {
        paintCut(nextIdx);
        return;
      }
      const [kKey, kLabel] = KOMA_CYCLE[nextIdx % KOMA_CYCLE.length];
      flashEl.dataset.koma = kKey;
      if (flashKoma) flashKoma.textContent = kLabel;
      if (flashCut) flashCut.textContent = `CUT ${String(nextIdx + 1).padStart(3, "0")}`;
      flashEl.classList.add("on");
      flashTimer = setTimeout(() => {
        paintCut(nextIdx);
        flashEl.classList.remove("on");
      }, 150);
    }

    function syncPlayUI() {
      if (playBtn) playBtn.textContent = playing ? "❚❚ 放映中" : "▶ 已定格";
      frame.classList.toggle("paused", !playing || hovering);
    }

    function tick(ts) {
      raf = 0;
      if (!frame.isConnected || !visible || !playing || hovering || document.hidden) { lastTs = 0; return; }
      if (lastTs) {
        elapsed += Math.min(100, ts - lastTs);
        if (reelBar) reelBar.style.width = `${Math.min(100, (elapsed / INTERVAL) * 100).toFixed(2)}%`;
        if (elapsed >= INTERVAL) {
          elapsed = 0;
          cutTo(cur + 1, true);
        }
      }
      lastTs = ts;
      raf = requestAnimationFrame(tick);
    }
    const wake = () => {
      syncPlayUI();
      if (!raf && visible && playing && !hovering && !document.hidden) { lastTs = 0; raf = requestAnimationFrame(tick); }
    };

    paintCut(0);
    syncPlayUI();

    on(frame, "click", (e) => {
      if (e.target.closest("button")) return;
      e.stopPropagation();
      cutTo(cur + 1, true);
    });
    on(frame, "pointerenter", () => { hovering = true; syncPlayUI(); });
    on(frame, "pointerleave", () => { hovering = false; wake(); });
    on(playBtn, "click", (e) => { e.stopPropagation(); playing = !playing; wake(); });
    on($("#dm-prev"), "click", (e) => { e.stopPropagation(); cutTo(cur - 1, true); });
    on($("#dm-next"), "click", (e) => { e.stopPropagation(); cutTo(cur + 1, true); });
    if (copyBtn) {
      on(copyBtn, "click", async (e) => {
        e.stopPropagation();
        const q = QUOTES[cur];
        const out = q.src ? `${q.text}\n— ${q.src}` : q.text;
        try { await navigator.clipboard.writeText(out); toast("已复制当前帧台词"); }
        catch { toast(q.text); }
      });
    }
    on(frame, "keydown", (e) => {
      if (e.target === frame && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); cutTo(cur + 1, true); }
    });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    }, { threshold: 0.35 });
    io.observe(root);
    on(document, "visibilitychange", () => { if (!document.hidden) wake(); });
    on(document, "keydown", (e) => {
      if (!visible || (e.key !== "ArrowRight" && e.key !== "ArrowLeft") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (document.querySelector("dialog[open]") || e.target.closest("input, textarea, select, [contenteditable], [role=tablist], [role=slider]")) return;
      e.preventDefault();
      cutTo(cur + (e.key === "ArrowRight" ? 1 : -1), true);
    });
    pageAC.signal.addEventListener("abort", () => {
      io.disconnect();
      clearTimeout(flashTimer);
      cancelAnimationFrame(raf);
    }, { once: true });
  })();
  /* ───── words: daily quote from hitokoto.cn (cached per day, site QUOTES as fallback) + live countdowns ───── */
  (function daily() {
    const box = $("#daily");
    if (!box) return;
    // All clock math runs on "Beijing wall time as UTC" milliseconds, so getUTC* gives Beijing fields.
    const BJ = 8 * 3600e3, DAY = 86400e3;
    const bjNow = () => Date.now() + BJ;
    const bjDate = (s) => { const [y, m, d, h = 0, mi = 0] = String(s).split(/[-\s:T]/).map(Number); return Date.UTC(y, m - 1, d, h, mi); };
    const pad = (n) => String(n).padStart(2, "0");
    const hms = (ms) => { const s = Math.floor(ms / 1000); return `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; };
    const left = (ms) => (ms >= DAY ? `${Math.floor(ms / DAY)} 天 ` : "") + hms(ms);

    const text = $("#dy-text"), from = $("#dy-from"), credit = $("#dy-credit"), more = $("#dy-more");
    const dyCard = $("#dy-card"), dyFlash = $("#dy-flash");
    const SUB_KOMA = ["kuro", "shiro", "aka"];
    let subKomaIdx = 0;
    const KEY = "colorai-daily", API = "https://v1.hitokoto.cn/?c=d&c=i&c=k&encode=json&max_length=40";
    const today = () => new Date(bjNow()).toISOString().slice(0, 10);
    function paint(d, flash = false) {
      const apply = () => {
        text.textContent = `「${d.text}」`;
        from.textContent = d.from ? `— ${d.from}` : "";
        credit.hidden = !d.api;
        if (dyCard && flash) {
          subKomaIdx = (subKomaIdx + 1) % SUB_KOMA.length;
          dyCard.dataset.koma = SUB_KOMA[subKomaIdx];
        }
      };
      if (flash && dyFlash && !reduceMotion) {
        dyFlash.classList.add("on");
        setTimeout(() => { apply(); dyFlash.classList.remove("on"); }, 120);
      } else apply();
    }
    function fallback() {
      const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      return q ? { text: q.text, from: q.src || "Colorai", api: false } : { text: "请务必日复一日地相信自己。", from: "Colorai", api: false };
    }
    async function fetchOne() {
      if (location.protocol === "file:") throw new Error("offline");
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
      try {
        const res = await fetch(API, { signal: ctl.signal, cache: "no-store" });
        const j = await res.json();
        if (!j || typeof j.hitokoto !== "string" || !j.hitokoto.trim()) throw new Error("empty");
        const who = typeof j.from_who === "string" ? j.from_who.trim() : "", work = typeof j.from === "string" && j.from.trim() ? `《${j.from.trim()}》` : "";
        return { text: j.hitokoto.trim().slice(0, 80), from: `${who}${work}`.slice(0, 60), api: true };
      } finally { clearTimeout(t); }
    }
    let busy = false;
    async function load(fresh) {
      if (busy) return;
      busy = true;
      more.classList.toggle("spin", fresh && !reduceMotion);
      text.classList.add("busy");
      let d;
      try {
        d = await fetchOne();
        try { localStorage.setItem(KEY, JSON.stringify({ date: today(), d })); } catch {}
      } catch { d = fallback(); }
      busy = false;
      if (!box.isConnected) return;
      more.classList.remove("spin");
      text.classList.remove("busy");
      paint(d, fresh);
    }
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
    if (cached && cached.date === today() && cached.d && typeof cached.d.text === "string") paint(cached.d);
    else load(false);
    more.addEventListener("click", () => load(true));

    const list = $("#dy-rows");
    const clkTabs = $("#clk-tabs"), clkFlash = $("#clk-flash"), clkBox = $("#dy-clock");
    const rows = COUNTDOWNS.map((c, idx) => {
      const li = document.createElement("li");
      if (idx === 0) li.classList.add("on");
      li.innerHTML = '<div class="dy-h"><b></b><span class="dy-p"></span></div><div class="dy-bar"><i></i></div><span class="dy-sub"></span>';
      list.append(li);
      return { c, li, head: $("b", li), pct: $(".dy-p", li), bar: $(".dy-bar", li), fill: $(".dy-bar i", li), sub: $(".dy-sub", li) };
    });
    let clkCur = 0, clkHover = false;
    function setClockCut(nextIdx, withFlash = true) {
      const target = (nextIdx + rows.length) % rows.length;
      const apply = () => {
        clkCur = target;
        rows.forEach((r, i) => r.li.classList.toggle("on", i === clkCur));
        if (clkTabs) $$("button", clkTabs).forEach((b, i) => b.classList.toggle("on", i === clkCur));
      };
      if (withFlash && clkFlash && !reduceMotion) {
        clkFlash.classList.add("on");
        setTimeout(() => { apply(); clkFlash.classList.remove("on"); }, 110);
      } else apply();
    }
    if (clkTabs) {
      on(clkTabs, "click", (e) => {
        e.stopPropagation();
        const b = e.target.closest("button[data-ci]");
        if (b) setClockCut(+b.dataset.ci, true);
      });
    }
    if (clkBox) {
      on(clkBox, "pointerenter", () => (clkHover = true));
      on(clkBox, "pointerleave", () => (clkHover = false));
      on(clkBox, "click", (e) => {
        if (e.target.closest("button")) return;
        e.stopPropagation();
        setClockCut(clkCur + 1, true);
      });
    }
    if (dyCard) {
      on(dyCard, "click", (e) => {
        if (e.target.closest("button, a")) return;
        e.stopPropagation();
        load(true);
      });
    }
    function tick() {
      const now = bjNow(), d = new Date(now), Y = d.getUTCFullYear();
      for (const r of rows) {
        const c = r.c;
        let head, sub, p = null;
        if (c.kind === "year") {
          const a = Date.UTC(Y, 0, 1), b = Date.UTC(Y + 1, 0, 1);
          p = (now - a) / (b - a);
          head = `${Y} 年已经过去 ${Math.floor((now - a) / DAY)} 天`;
          sub = `还剩 ${left(b - now)}`;
        } else if (c.kind === "day") {
          const a = Date.UTC(Y, d.getUTCMonth(), d.getUTCDate());
          p = (now - a) / DAY;
          head = "今天已经过去";
          sub = `还剩 ${hms(a + DAY - now)}`;
        } else {
          const to = bjDate(c.to), fr = c.from ? bjDate(c.from) : NaN;
          if (now >= to) {
            head = `${c.done || "已到"} ${Math.floor((now - to) / DAY)} 天`;
            sub = `${c.to} 已过`;
            if (c.from) p = 1;
          } else {
            head = c.label || c.to;
            sub = `还有 ${left(to - now)}`;
            if (!Number.isNaN(fr)) p = Math.min(1, Math.max(0, (now - fr) / (to - fr)));
          }
        }
        r.head.textContent = head;
        r.sub.textContent = sub;
        r.bar.hidden = p === null;
        r.pct.textContent = p === null ? "" : `${(p * 100).toFixed(c.kind === "year" ? 4 : 2)}%`;
        if (p !== null) r.fill.style.width = `${(p * 100).toFixed(3)}%`;
      }
    }
    tick();
    let iv = 0, clkIv = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(iv);
      clearInterval(clkIv);
      iv = e.isIntersecting ? setInterval(tick, 1000) : 0;
      clkIv = e.isIntersecting && !reduceMotion ? setInterval(() => { if (!clkHover && !document.hidden) setClockCut(clkCur + 1, true); }, 4600) : 0;
      if (e.isIntersecting) tick();
    });
    io.observe(list);
    pageAC.signal.addEventListener("abort", () => { clearInterval(iv); clearInterval(clkIv); io.disconnect(); }, { once: true });
  })();
  /* ───── globe ───── */
  (function globe() {
    const canvas = $("#globe");
    if (!canvas) return;
    const tip = $("#globe-tip");
    const ctx = canvas.getContext("2d");
    const D = Math.PI / 180;
    const card = $("#globe-card");
    let size, R0, R, L, cx, cy;
    let lon0 = 100, lat0 = 26, target = null, zoom = 1, zoomTo = 1, openCity = null;
    let dragging = false, hovering = false, last = null, t = 0, hoverCity = null, visible = true;
    const ZMIN = 1, ZMAX = 6;
    const pts = new Map();
    let pinch = null, downAt = null, moved = 0;

    const vec = (lat, lon) => [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)];
    const cities = CITIES.map(([name, lat, lon]) => ({ name, lat, lon, v: vec(lat, lon) }));
    const home = cities.find((c) => c.name === HOME);
    const land = (window.LAND_DOTS || []).map(([lat, lon]) => vec(lat, lon));
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

    function project(v) {
      const l = lon0 * D, p = lat0 * D;
      const x1 = v[0] * Math.cos(l) - v[2] * Math.sin(l);
      const z1 = v[0] * Math.sin(l) + v[2] * Math.cos(l);
      const y2 = v[1] * Math.cos(p) - z1 * Math.sin(p);
      const z2 = v[1] * Math.sin(p) + z1 * Math.cos(p);
      return { x: cx + R * x1, y: cy - R * y2, z: z2 };
    }
    function slerp(a, b, s) {
      const w = Math.acos(Math.min(1, Math.max(-1, dot3(a, b))));
      if (w < 1e-6) return a;
      const k1 = Math.sin((1 - s) * w) / Math.sin(w), k2 = Math.sin(s * w) / Math.sin(w);
      return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R0 = size * 0.44; cx = cy = size / 2;
    }
    function line(points) {
      ctx.beginPath();
      let pen = false;
      for (const v of points) {
        const p = project(v);
        if (p.z > 0) { pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true; } else pen = false;
      }
      ctx.stroke();
    }

    function draw() {
      ctx.clearRect(0, 0, size, size);
      R = R0 * zoom;
      // zoomed in, the globe is seen through a round lens the size of the unzoomed globe
      L = Math.min(R, size * 0.46);
      const sea = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      sea.addColorStop(0, "#ffffff");
      sea.addColorStop(0.6, "#dcebfb");
      sea.addColorStop(1, "#b6d3f4");
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, L, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = zoom > 1.02 ? "#b6d3f4" : sea;
      ctx.fillRect(0, 0, size, size);
      if (zoom > 1.02) { ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); }

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(10,29,82,0.09)";
      const step = zoom > 3 ? 5 : zoom > 1.8 ? 10 : 20;
      for (let lon = -180; lon < 180; lon += step) { const pts = []; for (let lat = -90; lat <= 90; lat += 2) pts.push(vec(lat, lon)); line(pts); }
      for (let lat = -80; lat <= 80; lat += step) { const pts = []; for (let lon = -180; lon <= 180; lon += 2) pts.push(vec(lat, lon)); line(pts); }

      const r = Math.max(1.6, R / 90);
      ctx.fillStyle = "#0a1d52";
      for (const v of land) {
        const p = project(v);
        if (p.z <= 0.02) continue;
        ctx.globalAlpha = 0.18 + p.z * 0.6;
        ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
      }
      ctx.globalAlpha = 1;

      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -t * 0.5;
      for (const c of cities) {
        if (c === home) continue;
        const span = Math.acos(Math.min(1, dot3(home.v, c.v)));
        const pts = [];
        for (let s = 0; s <= 1.0001; s += 0.04) {
          const v = slerp(home.v, c.v, s);
          const lift = 1 + 0.14 * Math.sin(Math.PI * s) * Math.min(1, span * 2);
          pts.push([v[0] * lift, v[1] * lift, v[2] * lift]);
        }
        ctx.strokeStyle = hoverCity === c ? "#1466ff" : "rgba(20,102,255,0.55)";
        line(pts);
      }
      ctx.setLineDash([]);

      for (const c of cities) {
        const p = project(c.v);
        c.p = p;
        c.shown = p.z > 0 && Math.hypot(p.x - cx, p.y - cy) < L - 2;
        if (!c.shown) continue;
        const isHome = c === home;
        const s = isHome ? 10 : 7;
        if (openCity === c) {
          ctx.strokeStyle = "#34c6ff"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(p.x, p.y, 9 + 2 * Math.sin(t * 0.08), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = isHome ? "#0a1d52" : "#1466ff";
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.restore();
      ctx.strokeStyle = "#0a1d52"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, L, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(52,198,255,0.5)"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(cx, cy, L + 6, 0, Math.PI * 2); ctx.stroke();

      // labels go on top of the lens edge; zoomed in, every visible city gets one
      ctx.font = "bold 12px " + font;
      const focus = (c) => hoverCity === c || openCity === c;
      const labelled = cities.filter((c) => c.shown && (focus(c) || c === home || zoom > 3));
      labelled.sort((a, b) => focus(a) - focus(b));
      for (const c of labelled) {
        const p = c.p;
        const tw = ctx.measureText(c.name).width;
        ctx.fillStyle = focus(c) ? "#1466ff" : "#0a1d52";
        ctx.fillRect(p.x + 8, p.y - 22, tw + 12, 18);
        ctx.fillStyle = "#fff";
        ctx.fillText(c.name, p.x + 14, p.y - 9);
      }
    }
    const font = getComputedStyle(document.body).fontFamily;

    let raf = 0;
    function tick() {
      raf = 0;
      if (!canvas.isConnected || !visible || document.hidden) return;
      t++;
      if (target) {
        const d = ((target[0] - lon0 + 540) % 360) - 180;
        lon0 += d * 0.08;
        lat0 += (target[1] - lat0) * 0.08;
        if (Math.abs(d) < 0.1 && Math.abs(target[1] - lat0) < 0.1) target = null;
      } else if (!dragging && !hovering && !openCity && zoom < 1.05 && !reduceMotion) {
        // sway over Asia so the visited cities stay in view
        lon0 += (92 + 38 * Math.sin(t * 0.004) - lon0) * 0.01;
      }
      zoom += (zoomTo - zoom) * (reduceMotion ? 1 : 0.18);
      draw();
      raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && visible && !document.hidden && canvas.isConnected) raf = requestAnimationFrame(tick); };

    const setZoom = (z) => (zoomTo = Math.max(ZMIN, Math.min(ZMAX, z)));
    function cityAt(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      let best = e.pointerType === "touch" ? 22 : 12, hit = null;
      for (const c of cities) {
        if (!c.shown) continue;
        const d = Math.hypot(c.p.x - mx, c.p.y - my);
        if (d < best) { best = d; hit = c; }
      }
      return hit;
    }
    function showTip(c) {
      if (!c) return tip.classList.remove("on");
      tip.textContent = `${c.lat.toFixed(1)}°, ${c.lon.toFixed(1)}°`;
      tip.style.left = `${canvas.offsetLeft + c.p.x}px`;
      tip.style.top = `${canvas.offsetTop + c.p.y + 44}px`;
      tip.classList.add("on");
    }

    function openCard(c) {
      openCity = c;
      target = [c.lon, c.lat];
      if (zoomTo < 3) setZoom(3.5);
      const [zh, when, note, photo] = CITY_INFO[c.name] || [c.name, "", "", ""];
      card.replaceChildren();
      const close = document.createElement("button");
      close.type = "button"; close.className = "gc-x"; close.setAttribute("aria-label", "关闭"); close.textContent = "×";
      close.addEventListener("click", closeCard);
      card.append(close);
      if (photo) {
        const img = new Image();
        img.src = `${ROOT}assets/photos/${photo}`; img.alt = zh; img.loading = "lazy";
        card.append(img);
      }
      const body = document.createElement("div");
      body.className = "gc-body";
      body.innerHTML = `<span class="gc-k">${c === home ? "HOME · " : ""}${c.lat.toFixed(2)}°N, ${c.lon.toFixed(2)}°E</span><h4></h4><b class="gc-when"></b><p></p><div class="gc-links"></div>`;
      body.querySelector("h4").textContent = c.name === zh ? zh : `${zh} ${c.name}`;
      body.querySelector(".gc-when").textContent = when;
      body.querySelector("p").textContent = note || "去过这里。";
      const links = body.querySelector(".gc-links");
      const a = document.createElement("a");
      a.href = `https://baike.baidu.com/item/${encodeURIComponent(zh)}`; a.target = "_blank"; a.rel = "noopener"; a.textContent = "百度百科 ↗";
      links.append(a);
      if (photo) {
        const g = document.createElement("a");
        g.href = `${ROOT}gallery.html`; g.textContent = "相册 →";
        links.append(g);
      }
      card.append(body);
      card.hidden = false;
    }
    function closeCard() { openCity = null; card.hidden = true; }

    canvas.addEventListener("pointerdown", (e) => {
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      canvas.setPointerCapture(e.pointerId);
      target = null;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: zoomTo };
        dragging = false;
        return;
      }
      dragging = true; last = [e.clientX, e.clientY]; downAt = last; moved = 0;
    });
    canvas.addEventListener("pointermove", (e) => {
      if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()];
        setZoom(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d);
        zoom = zoomTo;
        return;
      }
      if (dragging) {
        const k = 0.35 / zoom;
        lon0 -= (e.clientX - last[0]) * k;
        lat0 = Math.max(-75, Math.min(80, lat0 + (e.clientY - last[1]) * k));
        last = [e.clientX, e.clientY];
        moved = Math.max(moved, Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]));
      }
      hoverCity = cityAt(e);
      showTip(hoverCity);
    });
    const stop = (e) => {
      pts.delete(e.pointerId);
      if (pinch) { if (pts.size < 2) pinch = null; dragging = false; moved = 99; return; }
      if (!dragging) return;
      dragging = false;
      if (e.type !== "pointerup" || moved > 6) return;
      const c = cityAt(e);
      if (c) openCard(c);
      else if (openCity) closeCard();
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
    canvas.addEventListener("pointerenter", () => (hovering = true));
    canvas.addEventListener("pointerleave", () => { hovering = false; hoverCity = null; tip.classList.remove("on"); });
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      setZoom(zoomTo * Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)));
    }, { passive: false });
    canvas.addEventListener("dblclick", () => setZoom(zoomTo * 2));

    $$("[data-gz]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.gz;
      if (k === "in") setZoom(zoomTo * 1.6);
      else if (k === "out") setZoom(zoomTo / 1.6);
      else { setZoom(1); closeCard(); target = [100, 26]; }
    }));
    on(document, "keydown", (e) => { if (e.key === "Escape" && openCity) closeCard(); });

    $$(".trips li").forEach((li) => {
      const f = li.dataset.focus.split(",").map(Number);
      li.addEventListener("pointerenter", () => (target = f));
      li.addEventListener("click", () => (target = f));
    });

    const gio = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) wake(); });
    gio.observe(canvas);
    on(document, "visibilitychange", () => { if (!document.hidden) wake(); });
    on(window, "resize", () => { resize(); if (visible) draw(); });
    pageAC.signal.addEventListener("abort", () => { gio.disconnect(); if (raf) cancelAnimationFrame(raf); }, { once: true });
    resize();
    wake();
  })();
  /* ───── characters slide in with their section ───── */
  (function charas() {
    const els = $$(".chara");
    if (!("IntersectionObserver" in window)) return els.forEach((n) => n.classList.add("shown"));
    const io = new IntersectionObserver((es) => {
      for (const e of es) e.target.classList.toggle("shown", e.isIntersecting);
    }, { threshold: 0.25 });
    els.forEach((n) => io.observe(n));
  })();
  /* ───── guestbook: Cloudflare Pages Functions + D1, see cloudflare/ ─────
     Posting returns a token kept in localStorage, which lets the same browser edit or delete that message.
     Open guestbook.html#admin once to enter the admin key; it can reply to, hide, edit and delete anything. */
  (function guestbook() {
    const box = $("[data-guestbook]");
    if (!box || !SWAP) return;
    const form = $(".gb-form", box), wait = $(".gb-wait", box), list = $(".gb-list", box);
    const TOK = "colorai-gb-tokens", ADM = "colorai-admin", NAME = "colorai-gb-name";
    const tokens = () => { try { return JSON.parse(localStorage.getItem(TOK)) || {}; } catch { return {}; } };
    const setToken = (id, t) => { const m = tokens(); t ? (m[id] = t) : delete m[id]; localStorage.setItem(TOK, JSON.stringify(m)); };
    if (location.hash === "#admin" && !localStorage.getItem(ADM)) {
      const k = prompt("管理密码");
      if (k) localStorage.setItem(ADM, k.trim());
    }
    const headers = (id) => {
      const h = { "content-type": "application/json" };
      const k = localStorage.getItem(ADM), t = id != null && tokens()[id];
      if (k) h["X-Admin-Key"] = k;
      if (t) h["X-Token"] = t;
      return h;
    };
    const api = async (path, opt = {}) => {
      const res = await fetch(`/api/guestbook${path}`, { ...opt, headers: headers(opt.id), signal: pageAC.signal });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `出错了（${res.status}）`);
      return data;
    };
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    const when = (t) => { const d = new Date(t); return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
    let admin = false, items = [], loaded = false, filter = "";
    const views = $(".gb-views", box), dm = $(".gb-dm", box), cloud = $(".gb-cloud", box), filterBar = $(".gb-filter", box);
    const VIEW = "colorai-gb-view";
    let view = localStorage.getItem(VIEW) || "dm";
    const ipOf = (m) => (m.place ? `IP 属地 · ${m.place}` : "");
    const short = (t) => { const d = new Date(t); return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`; };

    function row(m) {
      const mine = !!tokens()[m.id];
      const acts = [
        (mine || admin) && `<button type="button" data-act="edit">编辑</button>`,
        admin && `<button type="button" data-act="reply">${m.reply ? "改回复" : "回复"}</button>`,
        admin && `<button type="button" data-act="hide">${m.hidden ? "取消隐藏" : "隐藏"}</button>`,
        (mine || admin) && `<button type="button" data-act="del">删除</button>`,
      ].filter(Boolean).join("");
      return `<li class="gb-item${m.hidden ? " hidden-msg" : ""}${mine ? " mine" : ""}" data-id="${m.id}">` +
        `<div class="gb-meta"><b>${esc(m.name)}</b><time>${when(m.created)}${m.updated ? " · 已编辑" : ""}</time>${m.place ? `<span class="gb-ip">${esc(ipOf(m))}</span>` : ""}${mine ? "<i>我的</i>" : ""}${m.hidden ? "<i>已隐藏</i>" : ""}</div>` +
        `<p class="gb-msg">${esc(m.text)}</p>` +
        (m.reply ? `<div class="gb-reply"><b>Colorai</b><p>${esc(m.reply)}</p></div>` : "") +
        (acts ? `<div class="gb-acts">${acts}</div>` : "") + `</li>`;
    }
    function render() {
      const shown = filter ? items.filter((m) => m.text.toLowerCase().includes(filter)) : items;
      list.innerHTML = shown.length ? shown.map(row).join("") : `<li class="gb-empty">${filter ? "没有找到这样的留言。" : "还没有人留言，来做第一个吧。"}</li>`;
      if (admin) wait.innerHTML = `管理模式 · <button type="button" class="gb-logout">退出</button>`;
      wait.hidden = !admin;
      $(".gb-total", views).textContent = `${items.length} 条留言`;
      filterBar.hidden = !filter || view !== "list";
      if (filter) filterBar.innerHTML = `含「${esc(filter)}」的留言 ${shown.length} 条 · <button type="button" class="gb-clear">看全部</button>`;
      show(view);
    }

    /* views: danmaku (default), word cloud, plain list. The list keeps the edit / reply buttons. */
    function show(v) {
      view = v;
      localStorage.setItem(VIEW, v);
      views.hidden = false;
      $$("[data-view]", views).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.view === v)));
      dm.hidden = v !== "dm";
      cloud.hidden = v !== "cloud";
      list.hidden = v !== "list";
      filterBar.hidden = !filter || v !== "list";
      v === "dm" ? flow.start() : flow.stop();
      if (v === "cloud") drawCloud();
    }
    function openMsg(id, word) {
      filter = word || "";
      show("list");
      render();
      const li = id != null && $(`.gb-item[data-id="${id}"]`, list);
      if (li) {
        li.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
        li.classList.add("flash");
        setTimeout(() => li.classList.remove("flash"), 1600);
      }
    }

    const flow = (() => {
      let lanes = [], W = 0, raf = 0, last = 0, hover = false, seen = false, running = false, order = [], q = 0;
      const narrow = () => window.matchMedia("(max-width: 640px)").matches;
      const LOOKS = ["", "cy", "", "line", "", "", "cy", ""];
      function bullet(m, i) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `gb-b ${LOOKS[i % LOOKS.length]}${tokens()[m.id] ? " mine" : ""}`;
        b.dataset.id = m.id;
        b.dataset.tip = [m.name, short(m.created), ipOf(m)].filter(Boolean).join(" · ");
        const t = m.text.replace(/\s+/g, " ");
        b.innerHTML = `<b>${esc(m.name)}</b>${esc(t.length > 48 ? t.slice(0, 47) + "…" : t)}`;
        if (m.reply) b.insertAdjacentHTML("beforeend", `<i>↩ 站长回复了</i>`);
        return b;
      }
      function next() {
        if (q >= order.length) { order = [...items.keys()].sort(() => Math.random() - 0.5); q = 0; }
        return order[q++];
      }
      function spawn(lane, x) {
        const i = next();
        const el = bullet(items[i], i);
        if (lane.k === 0) el.classList.add("down");
        el.style.top = `${lane.y}px`;
        el.style.transform = `translate3d(${x}px, -50%, 0)`;
        dm.append(el);
        lane.items.push({ el, x, w: el.offsetWidth });
        lane.gap = 40 + Math.random() * 160;
      }
      function layout() {
        dm.replaceChildren();
        W = dm.clientWidth;
        const n = Math.max(1, Math.min(narrow() ? 4 : 6, items.length)), H = dm.clientHeight, lh = H / n, base = narrow() ? 34 : 48;
        lanes = Array.from({ length: n }, (_, k) => ({ k, y: lh * (k + 0.5), speed: base + ((k * 5) % n) * 7 + Math.random() * 8, items: [], gap: 0 }));
        for (const lane of lanes) spawn(lane, Math.random() * W * 0.6);
      }
      function tick(t) {
        raf = 0;
        if (!running || !dm.isConnected) return;
        const dt = Math.min(0.05, (t - (last || t)) / 1000);
        last = t;
        if (!hover && seen) {
          for (const lane of lanes) {
            for (const it of lane.items) { it.x -= lane.speed * dt; it.el.style.transform = `translate3d(${it.x.toFixed(1)}px, -50%, 0)`; }
            while (lane.items.length && lane.items[0].x + lane.items[0].w < 0) lane.items.shift().el.remove();
            const tail = lane.items.at(-1);
            if (!tail || tail.x + tail.w + lane.gap < W) spawn(lane, W);
          }
        }
        raf = requestAnimationFrame(tick);
      }
      const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
      io.observe(dm);
      pageAC.signal.addEventListener("abort", () => { io.disconnect(); cancelAnimationFrame(raf); running = false; }, { once: true });
      on(dm, "pointerover", (e) => (hover = !!e.target.closest(".gb-b")));
      on(dm, "pointerleave", () => (hover = false));
      on(dm, "click", (e) => { const b = e.target.closest(".gb-b"); if (b) openMsg(+b.dataset.id); });
      let rw = 0;
      on(window, "resize", () => { if (!running || Math.abs(dm.clientWidth - rw) < 40) return; rw = dm.clientWidth; layout(); });
      return {
        start() {
          if (!items.length) { dm.classList.add("still"); dm.innerHTML = `<p class="gb-none">还没有人留言，来做第一个吧。</p>`; running = false; return; }
          if (reduceMotion) {
            dm.classList.add("still");
            dm.replaceChildren(...items.slice(0, 30).map(bullet));
            return;
          }
          dm.classList.remove("still");
          running = true;
          rw = dm.clientWidth;
          layout();
          last = 0;
          if (!raf) raf = requestAnimationFrame(tick);
        },
        stop() { running = false; cancelAnimationFrame(raf); raf = 0; },
      };
    })();

    const STOP = new Set("的 了 是 在 我 你 他 她 它 们 我们 你们 他们 这 那 这个 那个 就 都 也 还 很 和 与 及 或 吗 吧 啊 呀 呢 哦 嗯 哈 哈哈 哈哈哈 么 什么 怎么 一个 一下 没有 不是 可以 自己 因为 所以 但是 然后 如果 已经 还是 就是 真的 有点 一点 觉得 这样 那样 这里 那里 一直 现在 时候 之后 之前 以后 起来 出来 知道 感觉 应该 不过 还有 而且 其实 只是 一些 有些 比较 非常 特别 太 好 有 会 要 想 能 去 来 说 看 到 着 过 把 被 让 给 对 从 向 为 啊啊 嘿嘿 the and you for are this that with have was not but just".split(" "));
    function tally() {
      const seg = "Segmenter" in Intl ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
      const n = new Map();
      for (const m of items) {
        const t = m.text.toLowerCase();
        let words;
        if (seg) words = [...seg.segment(t)].filter((s) => s.isWordLike).map((s) => s.segment);
        else words = (t.match(/[\u4e00-\u9fff]{2}|[a-z0-9]{3,}/g) || []);
        for (const w of new Set(words)) {
          if (w.length < 2 && !/[\u4e00-\u9fff]/.test(w)) continue;
          if (/^[\u4e00-\u9fff]$/.test(w) || /^\d+$/.test(w) || STOP.has(w)) continue;
          n.set(w, (n.get(w) || 0) + 1);
        }
      }
      return [...n].sort((a, b) => b[1] - a[1]).slice(0, 48);
    }
    function drawCloud() {
      const top = tally();
      cloud.replaceChildren();
      if (top.length < 3) { cloud.innerHTML = `<p class="gb-none">留言还不多，词云还攒不起来。</p>`; return; }
      const W = cloud.clientWidth, H = cloud.clientHeight, max = top[0][1], min = top.at(-1)[1];
      const big = W < 520 ? 34 : 50, small = W < 520 ? 13 : 15;
      const placed = [];
      const hit = (r) => placed.some((p) => r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y);
      top.forEach(([w, c], i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `gb-w k${i % 4}`;
        b.dataset.word = w;
        b.title = `${c} 条留言提到`;
        b.textContent = w;
        const f = max === min ? (big + small) / 2 : small + (big - small) * Math.sqrt((c - min) / (max - min));
        b.style.fontSize = `${f.toFixed(1)}px`;
        cloud.append(b);
        const bw = b.offsetWidth + 6, bh = b.offsetHeight + 2;
        for (let s = 0; s < 1400; s++) {
          const a = s * 0.32, rad = 3.2 * a;
          const r = { x: W / 2 + rad * Math.cos(a) * 1.5 - bw / 2, y: H / 2 + rad * Math.sin(a) * 0.8 - bh / 2, w: bw, h: bh };
          if (r.x < 0 || r.y < 0 || r.x + r.w > W || r.y + r.h > H || hit(r)) continue;
          placed.push(r);
          b.style.left = `${r.x}px`;
          b.style.top = `${r.y}px`;
          return;
        }
        b.remove();
      });
    }
    on(cloud, "click", (e) => { const b = e.target.closest(".gb-w"); if (b) openMsg(null, b.dataset.word); });
    on(views, "click", (e) => { const b = e.target.closest("[data-view]"); if (b) { if (b.dataset.view !== "list") filter = ""; show(b.dataset.view); if (b.dataset.view === "list") render(); } });
    on(filterBar, "click", (e) => { if (e.target.closest(".gb-clear")) { filter = ""; render(); } });
    async function load() {
      wait.textContent = "留言板加载中……";
      try {
        const d = await api("");
        admin = d.admin;
        if (!admin && localStorage.getItem(ADM)) { localStorage.removeItem(ADM); toast("管理密码不对"); }
        items = d.messages;
        form.hidden = false;
        render();
      } catch (e) {
        if (e.name === "AbortError") return;
        wait.innerHTML = "留言板暂时连不上，可以过一会儿刷新，或者直接 <a>写信</a>。";
        $("a", wait).href = `mailto:${EMAIL}`;
      }
    }

    const nameIn = form.elements.name, textIn = form.elements.text, count = $(".gb-count", form);
    nameIn.value = localStorage.getItem(NAME) || "";
    on(textIn, "input", () => (count.textContent = `${textIn.value.length} / 500`));
    on(form, "submit", async (e) => {
      e.preventDefault();
      const btn = $(".gb-send", form);
      btn.disabled = true;
      try {
        const d = await api("", { method: "POST", body: JSON.stringify({ name: nameIn.value, text: textIn.value, website: form.elements.website.value }) });
        setToken(d.message.id, d.token);
        localStorage.setItem(NAME, nameIn.value.trim());
        items.unshift(d.message);
        textIn.value = "";
        count.textContent = "0 / 500";
        render();
        toast("留好了，谢谢！");
      } catch (err) { toast(err.message); }
      btn.disabled = false;
    });
    on(box, "click", async (e) => {
      if (e.target.closest(".gb-logout")) { localStorage.removeItem(ADM); admin = false; return load(); }
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const li = b.closest(".gb-item"), id = +li.dataset.id, m = items.find((x) => x.id === id);
      const patch = async (body) => {
        const d = await api(`/${id}`, { method: "PATCH", id, body: JSON.stringify(body) });
        Object.assign(m, d.message);
        render();
      };
      try {
        if (b.dataset.act === "edit") {
          const t = prompt("修改留言", m.text);
          if (t != null && t.trim() !== m.text) await patch({ text: t });
        } else if (b.dataset.act === "reply") {
          const t = prompt("回复（留空删除回复）", m.reply || "");
          if (t != null) await patch({ reply: t });
        } else if (b.dataset.act === "hide") {
          await patch({ hidden: !m.hidden });
        } else if (b.dataset.act === "del" && confirm("删除这条留言？")) {
          await api(`/${id}`, { method: "DELETE", id });
          setToken(id, null);
          items = items.filter((x) => x.id !== id);
          render();
        }
      } catch (err) { toast(err.message); }
    });
    load();
  })();
  /* ───── compendium: Monogatari Shrine Omikuji (御神签) ───── */
  (function omikuji() {
    const root = $("#omikuji");
    const stage = $("#omi-stage");
    const boxBtn = $("#omi-box");
    const drawBtn = $("#omi-draw");
    const tieBtn = $("#omi-tie");
    const stickNo = $("#omi-stick-no");
    const dateEl = $("#omi-date");
    const hintEl = $("#omi-hint");
    if (!root || !stage) return;

    const LOTS = [
      { no: "壱", tier: "大吉", en: "GREAT BLESSING", colorName: "赤", color: "#d41317",
        verse: "风起于青萍之末，今日宜迎光而行。",
        work: "思路通透，卡住的难题容易一下想通。",
        bond: "主动打个招呼，会有意料之外的回响。",
        trip: "出门走走极佳，傍晚的景色值得留步。",
        mood: "轻快笃定，把念头落到实处就会很顺。",
        yi: "开启新计划 · 见想见的人", ji: "原地犹豫", bgm: ["P3R", 0, "Full Moon, Full Life"] },
      { no: "弐", tier: "大吉", en: "GREAT BLESSING", colorName: "青", color: "#2b9eff",
        verse: "满月照彻屋顶，此刻正是出手的好时候。",
        work: "手感与专注力在线，适合啃最硬的那块骨头。",
        bond: "与老朋友聊几句，能收获很实在的启发。",
        trip: "夜里散步或兜风，灵感会顺着风吹过来。",
        mood: "心静如水，不必理会外界的嘈杂。",
        yi: "动手实践 · 写下此刻想法", ji: "三心二意", bgm: ["P5R", 0, "Colors Flying High"] },
      { no: "参", tier: "中吉", en: "MIDDLE BLESSING", colorName: "橙", color: "#d95204",
        verse: "黄昏将至未至，慢慢走反而最先到站。",
        work: "按部就班推进，比临时冲刺更稳妥。",
        bond: "真诚胜过客套，一句简单问候就够。",
        trip: "适合去熟悉的小店坐一会儿。",
        mood: "松弛一点，允许自己留出半小时空白。",
        yi: "整理桌面 · 吃顿热乎饭", ji: "急于求成", bgm: ["CITY POP", 0, "Plastic Love"] },
      { no: "肆", tier: "中吉", en: "MIDDLE BLESSING", colorName: "緑", color: "#0d8a5b",
        verse: "新叶承露，积攒的功夫正在悄悄显形。",
        work: "之前的铺垫开始生效，细节处多核一遍更好。",
        bond: "倾听比表达更讨喜，会有意外的默契。",
        trip: "往有树荫或水边的地方走，心情会更舒展。",
        mood: "稳健踏实，不慌不忙。",
        yi: "复盘总结 · 户外散步", ji: "半途而废", bgm: ["P4G", 0, "Your Affection"] },
      { no: "伍", tier: "大吉", en: "GREAT BLESSING", colorName: "黄", color: "#c98b00",
        verse: "晴空无云，今天的好运藏在最日常的小事里。",
        work: "灵感频出，适合头脑风暴或跨界尝试。",
        bond: "人缘极佳，聚会或合作都会很愉快。",
        trip: "随手拍下路过的光影，会成为好记忆。",
        mood: "明亮坦率，把开心直接说出来。",
        yi: "拍照记录 · 听首轻快的歌", ji: "宅着发呆", bgm: ["P4G", 5, "Shadow World"] },
      { no: "陸", tier: "吉", en: "BLESSING", colorName: "紫", color: "#8c52ff",
        verse: "薄暮微凉，安静读完十页书也是圆满。",
        work: "适合独自沉淀与打磨，不必急着交卷。",
        bond: "保持舒服的距离感，反而更自在。",
        trip: "近处逛逛即可，避免奔波赶场。",
        mood: "适合听点爵士或 City Pop 放空片刻。",
        yi: "阅读 · 泡杯热茶", ji: "深夜内耗", bgm: ["P3R", 2, "Color Your Night"] },
      { no: "柒", tier: "小吉", en: "SMALL BLESSING", colorName: "藍", color: "#3366cc",
        verse: "雨过檐角尚有余滴，慢半拍亦是风景。",
        work: "先做完最小的一件事，状态会随之回来。",
        bond: "少猜别人的心思，有话直说最省力。",
        trip: "出门记得带伞或外套，以备天气微变。",
        mood: "给情绪留点缓冲，不必事事追求满分。",
        yi: "专注单任务 · 早点休息", ji: "多线并行", bgm: ["P5R", 3, "Beneath the Mask"] },
      { no: "捌", tier: "吉", en: "BLESSING", colorName: "白", color: "#2b2b2b",
        verse: "白纸留白处，往往比墨迹更耐看。",
        work: "把冗余的步骤删掉，效率立刻翻倍。",
        bond: "旧识可能有新消息传来。",
        trip: "换一条平时没走过的路回家，会有小惊喜。",
        mood: "清醒克制，断舍离的好日子。",
        yi: "清理待办 · 换条路走", ji: "堆砌拖延", bgm: ["CITY POP", 1, "真夜中のドア"] },
      { no: "玖", tier: "中吉", en: "MIDDLE BLESSING", colorName: "赤", color: "#c2182b",
        verse: "电车穿过铁桥的瞬间，答案自然清晰。",
        work: "果断做取舍，把精力押在最关键的 20% 上。",
        bond: "和志同道合的人聊兴趣，会越聊越起劲。",
        trip: "坐车看窗外发会儿呆，很治愈。",
        mood: "干脆利落，不拖泥带水。",
        yi: "果断拍板 · 运动出汗", ji: "瞻前顾后", bgm: ["P5R", 2, "Life Will Change"] },
      { no: "拾", tier: "小吉", en: "SMALL BLESSING", colorName: "青", color: "#1c7ed6",
        verse: "云层之后仍是蓝天，傍晚自有晚霞补白。",
        work: "遇到小插曲别急躁，换个角度很快能绕过。",
        bond: "多一点耐心，误会很快就能散开。",
        trip: "适合黄昏时分出去透透气。",
        mood: "把没想通的事先放进抽屉，明天再拆。",
        yi: "抬头看天 · 听首燃曲", ji: "钻牛角尖", bgm: ["P3R", 3, "Mass Destruction"] },
      { no: "拾壱", tier: "末吉", en: "FUTURE BLESSING", colorName: "紫", color: "#6d3fd1",
        verse: "伏笔埋在今日，好运会在后面几日兑现。",
        work: "不宜大动干戈，守住基本盘就是胜利。",
        bond: "先照顾好自己的节奏，再回应他人。",
        trip: "宜静不宜动，窝在舒服的地方最妥当。",
        mood: "允许自己理直气壮地歇半天。",
        yi: "早睡早起 · 看部旧番", ji: "硬撑熬夜", bgm: ["P3R", 6, "キミの記憶"] },
      { no: "拾弐", tier: "末吉", en: "FUTURE BLESSING", colorName: "橙", color: "#c2590a",
        verse: "风向未定时，先把帆收好，静待顺风。",
        work: "检查备份与细节，防微杜渐能省大麻烦。",
        bond: "少说气话，留三分余地。",
        trip: "慢行不抢秒，平安即是大吉。",
        mood: "可以把这支签系在枝头，把烦恼交给风。",
        yi: "备份保存 · 慢步回程", ji: "冲动决定", bgm: ["P4G", 3, "Heartbeat, Heartbreak"] },
    ];

    const d = new Date();
    const todayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const todayPretty = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
    if (dateEl) dateEl.textContent = todayPretty;

    const STORE_KEY = "colorai-omikuji-v2";
    let saved = null;
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && raw.date === todayKey && typeof raw.idx === "number" && LOTS[raw.idx]) saved = raw;
    } catch {}

    let cur = saved ? saved.idx : -1;
    let busy = false;

    function renderIdle() {
      root.classList.remove("drawn", "shaking");
      if (tieBtn) tieBtn.hidden = true;
      if (drawBtn) drawBtn.textContent = "✦ 摇签求运";
      if (hintEl) hintEl.textContent = "点一下签筒，摇出今日竹签";
      stage.innerHTML =
        `<div class="omi-sealed">` +
        `<span class="omi-seal-band" aria-hidden="true">封</span>` +
        `<div class="omi-sealed-body">` +
        `<span class="omi-sealed-k">OMIKUJI // ${escHTML(todayPretty)}</span>` +
        `<h3>「诚心一摇，问今日运势。」</h3>` +
        `<p>共十二支竹签（大吉 / 中吉 / 吉 / 小吉 / 末吉），附四象签语、色彩物语幸运色与今日配乐。每天记住你的第一签，若抽到不合心意的签，也可点「结签于枝」系在树上重来。</p>` +
        `</div></div>`;
    }

    function renderSlip(idx, saveNow = false) {
      cur = (idx + LOTS.length) % LOTS.length;
      if (saveNow) {
        try { localStorage.setItem(STORE_KEY, JSON.stringify({ date: todayKey, idx: cur })); } catch {}
      }
      const lot = LOTS[cur];
      root.classList.add("drawn");
      if (stickNo) stickNo.textContent = lot.no;
      if (tieBtn) tieBtn.hidden = false;
      if (drawBtn) drawBtn.textContent = "↻ 再摇一签";
      if (hintEl) hintEl.textContent = `已摇出：第 ${lot.no} 番 · ${lot.tier}`;
      stage.style.setProperty("--lc", lot.color);
      stage.innerHTML =
        `<article class="omi-slip">` +
        `<div class="omi-slip-top">` +
        `<span class="omi-lot-no">第 <b>${escHTML(lot.no)}</b> 番</span>` +
        `<span class="omi-tier-wrap"><em class="omi-tier">${escHTML(lot.tier)}</em><small>${escHTML(lot.en)}</small></span>` +
        `<span class="omi-hanko" aria-hidden="true">色彩<br>神籤</span>` +
        `</div>` +
        `<blockquote class="omi-verse">「${escHTML(lot.verse)}」</blockquote>` +
        `<dl class="omi-grid">` +
        `<div><dt>学业 · 仕事</dt><dd>${escHTML(lot.work)}</dd></div>` +
        `<div><dt>缘分 · 人际</dt><dd>${escHTML(lot.bond)}</dd></div>` +
        `<div><dt>旅途 · 出行</dt><dd>${escHTML(lot.trip)}</dd></div>` +
        `<div><dt>心境 · 锦囊</dt><dd>${escHTML(lot.mood)}</dd></div>` +
        `</dl>` +
        `<div class="omi-meta">` +
        `<span><b>宜</b>${escHTML(lot.yi)}</span>` +
        `<span><b>忌</b>${escHTML(lot.ji)}</span>` +
        `<span><b>幸运色</b><i class="omi-dot"></i>${escHTML(lot.colorName)}色</span>` +
        `</div>` +
        `<div class="omi-foot">` +
        `<button type="button" class="omi-bgm" data-omi-bgm="${escHTML(lot.bgm[0])}:${lot.bgm[1]}">♪ 今日一曲：${escHTML(lot.bgm[2])}</button>` +
        `<button type="button" class="omi-copy" data-omi-copy>⧉ 复制签文</button>` +
        `</div>` +
        `</article>`;
    }

    function shakeAndDraw() {
      if (busy) return;
      busy = true;
      root.classList.remove("drawn");
      root.classList.add("shaking");
      if (hintEl) hintEl.textContent = "签筒摇动中……";
      const pick = Math.floor(Math.random() * LOTS.length);
      setTimeout(() => {
        root.classList.remove("shaking");
        renderSlip(pick, true);
        busy = false;
        const lot = LOTS[pick];
        toast(`✦ 第 ${lot.no} 番 · ${lot.tier}（幸运色：${lot.colorName}）`);
      }, reduceMotion ? 60 : 620);
    }

    on(boxBtn, "click", (e) => { e.stopPropagation(); shakeAndDraw(); });
    on(drawBtn, "click", (e) => { e.stopPropagation(); shakeAndDraw(); });
    on(tieBtn, "click", (e) => {
      e.stopPropagation();
      if (busy) return;
      try { localStorage.removeItem(STORE_KEY); } catch {}
      cur = -1;
      renderIdle();
      toast("已将此签系于神社枝头，心绪归零，可再摇一签。");
    });

    on(stage, "click", async (e) => {
      e.stopPropagation();
      const bgmBtn = e.target.closest("[data-omi-bgm]");
      if (bgmBtn) {
        const [g, n] = bgmBtn.dataset.omiBgm.split(":");
        window.dispatchEvent(new CustomEvent("colorai:play", { detail: { game: g, n: +n } }));
        toast("♪ 为你点播今日御神签配乐");
        return;
      }
      if (e.target.closest("[data-omi-copy]") && cur >= 0) {
        const lot = LOTS[cur];
        const txt = `【Colorai 影時間神社 · 御神签 ${todayPretty}】\n第 ${lot.no} 番 · ${lot.tier}\n「${lot.verse}」\n宜：${lot.yi} ｜ 忌：${lot.ji} ｜ 幸运色：${lot.colorName}色`;
        try { await navigator.clipboard.writeText(txt); toast("已复制今日御神签"); }
        catch { toast(`第 ${lot.no} 番 · ${lot.tier}`); }
      }
    });

    if (saved) renderSlip(saved.idx, false);
    else renderIdle();
  })();
  /* ───── Monogatari motifs: interactive hover/click story cards + gentle cursor & scroll parallax ───── */
  (function motifMotion() {
    const NOTES = {
      "profile.svg": ["弐 · 影時間", "三角尺与 23:59 的表盘。白天画电路，深夜写网页。"],
      "works.svg": ["参 · 回路", "三相正弦波与 PCB 走线。从仿真波形到真正上电的板子。"],
      "likes.svg": ["肆 · 満月", "新月与黑胶唱片。爵士、City Pop，还有满月下的日常。"],
      "travel.svg": ["伍 · 旅路", "鸟居与延伸向远方的铁道。22 座城市，都在路上想通。"],
      "words.svg": ["陸 · 言葉", "原稿用纸与钢笔尖。想到什么就写什么，留一点墨痕。"],
      "memories.svg": ["写 · 取景框", "35mm 胶片与快门光圈。从手记里翻出来的那些瞬间。"],
      "log.svg": ["録 · 电波塔", "黄昏电塔与版本年轮。从一张名片长成现在的模样。"],
      "guestbook.svg": ["伝言 · 纸飞机", "深夜折出的纸飞机。路过的话，留一句再走。"],
      "cat.svg": ["猫 · 羁绊", "坐在弯月下的黑猫。挂上友链，就是新的羁绊。"],
    };
    const figs = $$(".chara.motif, .page-chara.motif, .wk-chara.motif, .ct-cat");
    const items = figs.map((el, idx) => {
      const img = $("img", el);
      const src = img?.getAttribute("src") || "";
      const file = src.split("/").pop();
      const note = NOTES[file];
      if (note && !$(".motif-tip", el)) {
        el.removeAttribute("aria-hidden");
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
        el.setAttribute("aria-label", `${note[0]}：${note[1]}`);
        const tip = document.createElement("div");
        tip.className = "motif-tip";
        tip.innerHTML = `<b>「${escHTML(note[0])}」</b><p>${escHTML(note[1])}</p>`;
        el.append(tip);
        const togglePin = (e) => {
          e.stopPropagation();
          const onNow = !el.classList.contains("tip-pin");
          figs.forEach((f) => f.classList.remove("tip-pin"));
          el.classList.toggle("tip-pin", onNow);
        };
        on(el, "click", togglePin);
        on(el, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); togglePin(e); } });
      }
      return { el, img, phase: idx * 1.35, vis: false };
    }).filter((x) => x.img);
    on(document, "click", (e) => {
      if (!e.target.closest(".motif, .ct-cat")) figs.forEach((f) => f.classList.remove("tip-pin"));
    });
    if (reduceMotion || !items.length) return;
    let mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    on(window, "pointermove", (e) => {
      mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      my = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      wake();
    }, { passive: true });
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const it = items.find((x) => x.el === e.target);
        if (it) it.vis = e.isIntersecting;
      }
      if (items.some((x) => x.vis)) wake();
    }, { rootMargin: "120px 0px" });
    items.forEach((x) => io.observe(x.el));
    function tick(now) {
      raf = 0;
      if (document.hidden || !items.some((x) => x.vis && x.el.isConnected)) return;
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      const vh = window.innerHeight || 800;
      for (const it of items) {
        if (!it.vis) continue;
        const r = it.el.getBoundingClientRect();
        const prog = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        const tx = -cx * 11;
        const ty = -cy * 9 + prog * -20 + Math.sin(now * 0.0012 + it.phase) * 4.5;
        const rot = cx * 1.8 + Math.cos(now * 0.0009 + it.phase) * 0.6;
        it.img.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && !document.hidden && items.some((x) => x.vis && x.el.isConnected)) raf = requestAnimationFrame(tick); };
    on(document, "visibilitychange", () => { if (!document.hidden) wake(); });
    on(window, "scroll", wake, { passive: true });
    pageAC.signal.addEventListener("abort", () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); }, { once: true });
  })();
  /* ───── memories: lightbox ───── */
  (function lightbox() {
    const box = $("#lightbox"), img = $("#lb-img"), cap = $("#lb-cap"), idx = $("#lb-idx");
    const items = $$(".polaroid");
    if (!box || !items.length) return;
    let i = 0;
    const preloaded = new Set();
    const preload = (src) => {
      if (!src || preloaded.has(src)) return;
      preloaded.add(src);
      const im = new Image();
      im.src = src;
    };
    function show(n) {
      i = (n + items.length) % items.length;
      const src = items[i].dataset.src;
      img.classList.add("loading");
      img.onload = () => img.classList.remove("loading");
      img.src = src;
      if (img.complete && img.naturalWidth) img.classList.remove("loading");
      img.alt = $("img", items[i]).alt;
      cap.textContent = items[i].dataset.cap;
      idx.textContent = `${String(i + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
      if (items.length > 1) {
        preload(items[(i + 1) % items.length].dataset.src);
        preload(items[(i - 1 + items.length) % items.length].dataset.src);
      }
    }
    items.forEach((b, n) => b.addEventListener("click", () => { show(n); box.showModal(); }));
    $("#lb-prev").addEventListener("click", () => show(i - 1));
    $("#lb-next").addEventListener("click", () => show(i + 1));
    $("#lb-x").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    let tx = 0, ty = 0;
    box.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) show(dx < 0 ? i + 1 : i - 1);
    }, { passive: true });
  })();
  /* ───── memories: a timeline rail; the album group in view lights up, click a stop to jump there ───── */
  (function timeline() {
    const marks = $$(".memories .g-group").map((g) => {
      const t = ($(".g-head b", g)?.textContent || "").trim();
      const m = t.match(/^(\d{4})\.(.+)$/);
      return m && { g, y: m[1], md: m[2].replace(/\s+/g, ""), label: t, place: $(".g-head span", g)?.textContent || "" };
    }).filter(Boolean);
    if (marks.length < 2) return;
    const el = document.createElement("aside");
    el.className = "gtl";
    el.setAttribute("aria-label", "相册时间轴");
    let html = "", year = "";
    marks.forEach((k, i) => {
      if (k.y !== year) { year = k.y; html += `<li class="gtl-y" aria-hidden="true">${year}</li>`; }
      html += `<li><button type="button" data-i="${i}" aria-label="${k.label} ${k.place}"><i></i><b>${k.md}</b><span>${k.place}</span></button></li>`;
    });
    el.innerHTML = `<div class="gtl-head"><b>TIMELINE</b><span class="gtl-n"></span></div><ol>${html}<span class="gtl-fill" aria-hidden="true"></span></ol>`
      + `<div class="gtl-now" aria-hidden="true"><b></b><span></span></div>`;
    $("#main").append(el);
    pageAC.signal.addEventListener("abort", () => el.remove(), { once: true });
    const btns = $$("button", el), ol = $("ol", el), fill = $(".gtl-fill", el);

    let cur = -1;
    function set(i) {
      if (i < 0 || i === cur) return;
      cur = i;
      btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("past", j < i); b.toggleAttribute("aria-current", j === i); });
      const b = btns[i], k = marks[i];
      fill.style.height = `${b.offsetTop + b.offsetHeight / 2}px`;
      if (ol.scrollHeight > ol.clientHeight) ol.scrollTo({ top: b.offsetTop - ol.clientHeight / 2, behavior: reduceMotion ? "auto" : "smooth" });
      $(".gtl-n", el).textContent = `${String(i + 1).padStart(2, "0")} / ${String(marks.length).padStart(2, "0")}`;
      $(".gtl-now b", el).textContent = k.label;
      $(".gtl-now span", el).textContent = k.place;
    }
    set(0);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) set(marks.findIndex((k) => k.g === e.target));
    }, { rootMargin: "-40% 0px -55% 0px" });
    marks.forEach((k) => io.observe(k.g));
    pageAC.signal.addEventListener("abort", () => io.disconnect(), { once: true });
    on(el, "click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (b) {
        const k = marks[+b.dataset.i];
        el.classList.remove("open");
        window.scrollTo({ top: k.g.getBoundingClientRect().top + scrollY - 90, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      if (window.matchMedia("(max-width: 900px)").matches) el.classList.toggle("open");
    });
    on(document, "click", (e) => {
      if (el.classList.contains("open") && !el.contains(e.target)) el.classList.remove("open");
    });
  })();
  /* ───── memories: each album group starts as a pile; the pile spreads into the wall, 收起 piles it back ───── */
  (function albumStacks() {
    const FAN = [[0, 0, -2], [12, 6, 4.5], [-10, 10, -6], [16, 3, 8]];
    const EASE = getComputedStyle(document.documentElement).getPropertyValue("--ease").trim() || "cubic-bezier(.2, .8, .2, 1)";
    const deg = (v) => (!v || v === "none" ? "0deg" : v);
    const stacks = [];
    $$(".g-group > .wall").forEach((wall, g) => {
      const cards = $$(".polaroid", wall);
      $(".g-toggle", wall)?.remove();
      if (cards.length < 2) return;
      const n = cards.length, title = $(".g-head b", wall.parentElement)?.textContent || "";
      wall.id ||= `wall-${g + 1}`;
      cards.forEach((c, i) => {
        const [x, y, r] = FAN[Math.min(i, FAN.length - 1)];
        c.style.setProperty("--sx", `${x}px`);
        c.style.setProperty("--sy", `${y}px`);
        c.style.setProperty("--sr", `${r}deg`);
        c.style.setProperty("--sz", n - i);
        c.classList.toggle("stack-deep", i >= FAN.length);
      });
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "g-toggle";
      btn.setAttribute("aria-controls", wall.id);
      wall.append(btn);
      const box = (c) => {
        const r = c.getBoundingClientRect(), cs = getComputedStyle(c);
        return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: c.offsetWidth * (parseFloat(cs.scale) || 1), rot: deg(cs.rotate) };
      };
      function set(open, animate) {
        const first = animate && !reduceMotion && cards.map(box), h0 = wall.offsetHeight;
        cards.forEach((c) => c.getAnimations().forEach((a) => a.id === "stack" && a.cancel()));
        wall.getAnimations().forEach((a) => a.cancel());
        wall.classList.toggle("stacked", !open);
        cards.forEach((c) => (c.inert = !open));
        btn.setAttribute("aria-expanded", open);
        btn.setAttribute("aria-label", `${open ? "收起" : "展开"} ${title} 的 ${n} 张照片`);
        btn.innerHTML = open ? `收起<i>×${n}</i>` : `<i>×${n}</i><b>点击展开</b>`;
        if (!first) return;
        wall.animate({ height: [`${h0}px`, `${wall.offsetHeight}px`] }, { duration: 460, easing: EASE });
        cards.forEach((c, i) => {
          const f = first[i], l = box(c);
          l.rot = deg(open ? c.style.getPropertyValue("--r") : c.style.getPropertyValue("--sr"));
          c.animate(
            [{ translate: `${f.x - l.x}px ${f.y - l.y}px`, scale: `${f.w / l.w}`, rotate: f.rot }, { translate: "0px 0px", scale: "1", rotate: l.rot }],
            { id: "stack", duration: 460, delay: (open ? i : n - 1 - i) * 30, easing: EASE, fill: "backwards" }
          );
        });
      }
      set(false, false);
      stacks.push({ wall, set });
      on(btn, "click", () => { set(wall.classList.contains("stacked"), true); syncAll(); });
      on(wall, "click", (e) => { if (wall.classList.contains("stacked") && e.target === wall) { set(true, true); syncAll(); } });
    });
    const head = $(".memories .sec-head");
    let allBtn = null;
    const syncAll = () => {
      if (!allBtn) return;
      const anyClosed = stacks.some((s) => s.wall.classList.contains("stacked"));
      allBtn.textContent = anyClosed ? `展开全部（${stacks.length} 组）` : "全部收起";
      allBtn.setAttribute("aria-pressed", String(!anyClosed));
    };
    if (head && stacks.length >= 2) {
      $(".g-all", head.parentElement)?.remove();
      allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "g-all";
      head.after(allBtn);
      syncAll();
      on(allBtn, "click", () => {
        const openAll = stacks.some((s) => s.wall.classList.contains("stacked"));
        stacks.forEach((s) => s.set(openAll, false));
        syncAll();
      });
    }
  })();
  /* ───── title screen: background follows the time of day; click the calendar to change it ───── */
  (function heroTime() {
    const hero = $(".hero.title");
    if (!hero) return;
    const SCENES = [
      { key: "day", src: "roof-day", label: "屋上 · 昼" },
      { key: "dusk", src: "roof-dusk", label: "屋上 · 夕暮れ" },
      { key: "night", src: "lounge-night", label: "寮 · 夜" },
    ];
    const auto = (d = new Date()) => { const h = d.getHours(); return h >= 6 && h < 16 ? 0 : h >= 16 && h < 19 ? 1 : 2; };
    let i = auto(), last = i;
    // A scene picked by hand stays until the clock crosses into the next part of the day.
    on(document, "colorai:tick", (e) => { const k = auto(e.detail); if (k !== last) set((last = k)); });
    const img = $(".ts-bg img", hero), label = $("[data-scene]", hero);
    function set(n, animate = false) {
      i = (n + SCENES.length) % SCENES.length;
      const s = SCENES[i];
      hero.dataset.scene = s.key;
      img.src = `${ROOT}assets/bg/${s.src}.webp`;
      if (animate && !reduceMotion) { img.classList.remove("swap"); void img.offsetWidth; img.classList.add("swap"); }
      if (label) label.textContent = s.label;
    }
    set(i);
    const cal = $(".calendar", hero);
    cal?.addEventListener("click", (e) => { e.stopPropagation(); set(i + 1, true); });
    cal?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); set(i + 1, true); }
    });
  })();
  /* ───── post lists ───── */
  (function posts() {
    const fmtDate = (d) => d.replace(/^\d{4}\.?/, "") || "—";
    $$("[data-posts]").forEach((box) => {
      const limit = +box.dataset.posts || POSTS.length;
      const tag = new URLSearchParams(location.search).get("tag");
      const row = (p) =>
        `<li><a class="post-row" href="${ROOT}posts/${encodeURIComponent(p.id)}.html"><time>${escHTML(box.dataset.year === "group" ? fmtDate(p.date) : p.date)}</time>` +
        `<b>${escHTML(p.title)}</b><span>${escHTML(p.desc)}</span><em>${p.tags.map((t) => `#${escHTML(t)}`).join(" ")}</em></a></li>`;
      if (box.dataset.year !== "group") {
        const list = POSTS.filter((p) => !tag || p.tags.includes(tag)).slice(0, limit);
        return (box.innerHTML = `<ol class="post-list">${list.map(row).join("")}</ol>`);
      }
      const base = POSTS.filter((p) => !tag || p.tags.includes(tag));
      let bar = box.previousElementSibling?.classList.contains("post-search") ? box.previousElementSibling : null;
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "post-search";
        bar.innerHTML = `<input type="search" id="post-q" placeholder="搜索随记标题、简介或标签…  (/ 聚焦)" aria-label="搜索随记" autocomplete="off"><span class="post-count" aria-live="polite"></span>`;
        box.before(bar);
      }
      const input = $("#post-q", bar), countEl = $(".post-count", bar);
      const draw = (raw = "") => {
        const q = raw.trim().toLowerCase();
        const list = q
          ? base.filter((p) => `${p.title} ${p.desc || ""} ${(p.tags || []).join(" ")} ${p.date}`.toLowerCase().includes(q))
          : base;
        countEl.textContent = q ? `${list.length} / ${base.length} 篇` : `共 ${base.length} 篇`;
        const years = [...new Set(list.map((p) => p.date.slice(0, 4)))];
        const head = tag ? `<p class="tag-on">只看 <b>#${escHTML(tag)}</b> · <a href="index.html">看全部</a></p>` : "";
        box.innerHTML = head + (years.length
          ? years.map((y) => `<section class="year"><h2>${escHTML(y)}</h2><ol class="post-list">${list.filter((p) => p.date.startsWith(y)).map(row).join("")}</ol></section>`).join("")
          : `<p class="post-empty">没有找到包含「${escHTML(raw.trim())}」的随记。</p>`);
      };
      draw(input.value);
      on(input, "input", () => draw(input.value));
      on(input, "keydown", (e) => {
        if (e.key === "Escape") { input.value = ""; draw(""); input.blur(); }
      });
      on(document, "keydown", (e) => {
        if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest("input, textarea, select, [contenteditable]")) {
          e.preventDefault();
          input.focus();
        }
      });
    });
    $$("[data-tags]").forEach((box) => {
      const activeTag = new URLSearchParams(location.search).get("tag");
      const count = {};
      POSTS.forEach((p) => p.tags.forEach((t) => (count[t] = (count[t] || 0) + 1)));
      box.innerHTML = Object.entries(count).sort((a, b) => b[1] - a[1]).map(([t, n]) => {
        const on = activeTag === t;
        const href = on ? `${ROOT}posts/index.html` : `${ROOT}posts/index.html?tag=${encodeURIComponent(t)}`;
        return `<a href="${href}"${on ? ' class="on" aria-current="true" title="点击取消筛选"' : ""}>#${escHTML(t)}<i>${n}</i></a>`;
      }).join("");
    });
    // prev / next links at the end of a post
    const self = document.body.dataset.post;
    const nav = $("[data-post-nav]");
    if (self && nav) {
      const k = POSTS.findIndex((p) => p.id === self);
      const newer = POSTS[k - 1], older = POSTS[k + 1];
      nav.innerHTML =
        (older ? `<a href="${encodeURIComponent(older.id)}.html"><i>← 更早</i><b>${escHTML(older.title)}</b></a>` : "<span></span>") +
        (newer ? `<a class="r" href="${encodeURIComponent(newer.id)}.html"><i>更新 →</i><b>${escHTML(newer.title)}</b></a>` : "<span></span>");
    }
  })();
  /* ───── reading tools: progress bar, word count, TOC, and code copy ───── */
  (function readingTools() {
    const prose = $("article.post .prose");
    if (!prose) return;
    // 1. reading progress bar pinned under the top bar
    const prog = document.createElement("div");
    prog.className = "read-prog";
    prog.setAttribute("aria-hidden", "true");
    prog.innerHTML = "<span></span>";
    document.body.append(prog);
    const fill = $("span", prog);
    let raf = 0;
    const syncProg = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      fill.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(syncProg); };
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll, { passive: true });
    syncProg();
    pageAC.signal.addEventListener("abort", () => { if (raf) cancelAnimationFrame(raf); prog.remove(); }, { once: true });

    // 2. word count & estimated reading time
    const meta = $(".post-meta");
    if (meta && !$(".post-stat", meta)) {
      const txt = prose.textContent || "";
      const cjk = (txt.match(/[\u4e00-\u9fff\u3040-\u30ff]/g) || []).length;
      const latin = (txt.replace(/[\u4e00-\u9fff\u3040-\u30ff]/g, " ").match(/[A-Za-z0-9_]+/g) || []).length;
      const total = cjk + latin;
      if (total > 20) {
        const mins = Math.max(1, Math.round(total / 350));
        const stat = document.createElement("span");
        stat.className = "post-stat";
        stat.textContent = `约 ${total} 字 · ${mins} 分钟`;
        meta.append(stat);
      }
    }

    // 3. auto table of contents when the post has 2+ headings + click heading to copy section link
    const hs = $$("h2", prose);
    hs.forEach((h, i) => {
      if (!h.id) h.id = `sec-${i + 1}`;
      h.classList.add("has-anchor");
      h.title = "点击复制本节链接";
      on(h, "click", async () => {
        const u = `${location.origin}${location.pathname}#${h.id}`;
        try { await navigator.clipboard.writeText(u); toast("已复制本节链接"); } catch {}
      });
    });
    if (hs.length >= 2 && !$(".post-toc")) {
      const toc = document.createElement("nav");
      toc.className = "post-toc";
      toc.setAttribute("aria-label", "文章目录");
      toc.innerHTML = `<b>INDEX</b><ol>${hs.map((h) => `<li><a href="#${h.id}">${escHTML(h.textContent.trim())}</a></li>`).join("")}</ol>`;
      prose.before(toc);
      const tocLinks = $$("a", toc);
      const syncToc = () => {
        let cur = 0;
        hs.forEach((h, idx) => { if (h.getBoundingClientRect().top <= 130) cur = idx; });
        tocLinks.forEach((a, idx) => a.classList.toggle("on", idx === cur));
      };
      on(window, "scroll", syncToc, { passive: true });
      syncToc();
      on(toc, "click", (e) => {
        const a = e.target.closest("a[href^='#']");
        if (!a) return;
        const t = document.getElementById(a.getAttribute("href").slice(1));
        if (!t) return;
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 88, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    // 4. one-click copy button on code blocks
    $$("pre", prose).forEach((pre) => {
      if (pre.parentElement?.classList.contains("code-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "code-wrap";
      pre.replaceWith(wrap);
      wrap.append(pre);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy";
      btn.textContent = "COPY";
      btn.setAttribute("aria-label", "复制代码");
      wrap.append(btn);
      let timer = 0;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(pre.textContent || "");
          btn.textContent = "COPIED ✓";
          btn.classList.add("ok");
          toast("已复制代码");
          clearTimeout(timer);
          timer = setTimeout(() => { btn.textContent = "COPY"; btn.classList.remove("ok"); }, 1600);
        } catch { toast("复制失败，请手动选中"); }
      });
    });
  })();
  /* ───── mobile top-bar menu (<= 900px) ───── */
  (function mobileNav() {
    const bar = $("#bar"), nav = $(".bar-nav", bar);
    if (!bar || !nav) return;
    let btn = $(".bar-menu", bar);
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bar-menu";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "打开导航菜单");
      btn.textContent = "MENU";
      bar.append(btn);
    }
    const setOpen = (v) => {
      bar.classList.toggle("menu-open", v);
      btn.setAttribute("aria-expanded", String(v));
      btn.textContent = v ? "✕" : "MENU";
    };
    setOpen(false);
    on(btn, "click", (e) => { e.stopPropagation(); setOpen(!bar.classList.contains("menu-open")); });
    on(nav, "click", (e) => { if (e.target.closest("a")) setOpen(false); });
    on(document, "click", (e) => { if (bar.classList.contains("menu-open") && !bar.contains(e.target)) setOpen(false); });
    on(document, "keydown", (e) => { if (e.key === "Escape" && bar.classList.contains("menu-open")) setOpen(false); });
    pageAC.signal.addEventListener("abort", () => setOpen(false), { once: true });
  })();
  /* ───── back-to-top button on long non-paged pages ───── */
  (function backToTop() {
    if ($(".pager") || $(".gtl") || $$("[data-hud]").length > 1) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "to-top";
    btn.setAttribute("aria-label", "回到顶部");
    btn.innerHTML = "▲<span>TOP</span>";
    document.body.append(btn);
    const sync = () => btn.classList.toggle("on", window.scrollY > 480);
    on(window, "scroll", sync, { passive: true });
    on(btn, "click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
    sync();
    pageAC.signal.addEventListener("abort", () => btn.remove(), { once: true });
  })();
  /* ───── changelog node tree on log.html: hover/click a version node to inspect its details ───── */
  (function changelogTree() {
    const ol = $("ol.log");
    if (!ol) return;
    const rows = $$("li", ol).map((li) => ({
      ver: ($("b", li)?.textContent || "").trim(),
      time: ($("time", li)?.textContent || "").trim(),
      text: ($("p", li)?.textContent || "").trim(),
      era: li.dataset.era || "更新",
      tag: li.dataset.tag || ($("p", li)?.textContent || "").trim().slice(0, 6),
    })).reverse(); // oldest -> newest along the tree
    if (rows.length < 2) return;
    const eras = [...new Set(rows.map((r) => r.era))];
    const wrap = document.createElement("div");
    wrap.className = "log-tree";
    wrap.innerHTML =
      `<div class="lt-top"><span class="lt-hint">悬停或点击节点查看更新详情</span><button type="button" class="lt-mode">切换列表视图</button></div>` +
      `<div class="lt-map" role="list">` +
      eras.map((era) => {
        const items = rows.filter((r) => r.era === era);
        return `<div class="lt-branch" role="listitem"><span class="lt-era">${escHTML(era)}</span><div class="lt-nodes">` +
          items.map((r) => {
            const idx = rows.indexOf(r);
            return `<button type="button" class="lt-node${idx === rows.length - 1 ? " latest" : ""}" data-i="${idx}"><b>${escHTML(r.ver)}</b><span>${escHTML(r.tag)}</span></button>`;
          }).join("") +
          `</div></div>`;
      }).join("") +
      `</div>` +
      `<div class="lt-card" aria-live="polite"><div class="lt-meta"><b class="lt-ver"></b><span class="lt-tag"></span><time class="lt-time"></time></div><p class="lt-text"></p></div>`;
    ol.before(wrap);
    ol.hidden = true;
    const nodes = $$(".lt-node", wrap);
    const vEl = $(".lt-ver", wrap), tagEl = $(".lt-tag", wrap), tEl = $(".lt-time", wrap), pEl = $(".lt-text", wrap);
    let pinned = rows.length - 1;
    function show(i) {
      const r = rows[i];
      if (!r) return;
      nodes.forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
      vEl.textContent = r.ver;
      tagEl.textContent = r.tag;
      tEl.textContent = r.time;
      pEl.textContent = r.text;
    }
    show(pinned);
    nodes.forEach((b) => {
      const idx = +b.dataset.i;
      on(b, "pointerenter", () => show(idx));
      on(b, "focus", () => show(idx));
      on(b, "click", (e) => { e.stopPropagation(); pinned = idx; show(idx); });
    });
    on($(".lt-map", wrap), "pointerleave", () => show(pinned));
    const modeBtn = $(".lt-mode", wrap);
    on(modeBtn, "click", () => {
      const showList = ol.hidden;
      ol.hidden = !showList;
      $(".lt-map", wrap).hidden = showList;
      $(".lt-card", wrap).hidden = showList;
      $(".lt-hint", wrap).hidden = showList;
      modeBtn.textContent = showList ? "切换节点树" : "切换列表视图";
    });
    pageAC.signal.addEventListener("abort", () => { wrap.remove(); ol.hidden = false; }, { once: true });
  })();
  /* ───── visitor log: every page view is reported (except by the admin's browser);
     log.html shows the log only to the admin (key from guestbook.html#admin), the API answers 403 to everyone else ───── */
  (async function visits() {
    if (!SWAP) return;
    const ADM = "colorai-admin", key = localStorage.getItem(ADM);
    if (!key && !/^(localhost|127\.|\[::1\])/.test(location.hostname))
      fetch("/api/visit", { method: "POST", headers: { "content-type": "application/json" }, keepalive: true,
        body: JSON.stringify({ path: location.pathname, title: document.title }) }).catch(() => {});
    const box = $("[data-visits]");
    if (!box || !key) return;
    box.hidden = false;
    $("[data-log-tabs]") && ($("[data-log-tabs]").hidden = false);
    $("[data-log-privacy]") && ($("[data-log-privacy]").hidden = true);
    const msg = $(".visits-msg", box), table = $(".vt", box), list = $(".visits-list", box);
    const say = (html) => { msg.innerHTML = html; msg.hidden = !html; };
    const get = async (q = "") => {
      const res = await fetch(`/api/visit${q}`, { headers: { "X-Admin-Key": localStorage.getItem(ADM) || "" }, signal: pageAC.signal });
      if (res.status === 403) throw Object.assign(new Error("403"), { code: 403 });
      if (!res.ok || !/json/.test(res.headers.get("content-type") || "")) throw new Error("offline");
      return res.json();
    };
    msg.addEventListener("click", (e) => {
      if (!e.target.closest("[data-rekey]")) return;
      const k = prompt("管理密码");
      if (k) { localStorage.setItem(ADM, k.trim()); load(); }
    });
    const region = (() => { try { return new Intl.DisplayNames(["zh-CN"], { type: "region" }); } catch { return null; } })();
    const where = (v) => {
      const c = v.country && (region ? region.of(v.country) : v.country);
      const local = [v.region, v.city].filter((x, i, a) => x && a.indexOf(x) === i).join(" · ");
      return [c, local].filter(Boolean).join(" · ") || "未知地点";
    };
    const ago = (t) => {
      const m = Math.round((Date.now() - t) / 60e3);
      if (m < 1) return "刚刚";
      if (m < 60) return `${m} 分钟前`;
      if (m < 1440) return `${Math.round(m / 60)} 小时前`;
      const x = new Date(t);
      return `${x.getMonth() + 1}.${x.getDate()} ${String(x.getHours()).padStart(2, "0")}:${String(x.getMinutes()).padStart(2, "0")}`;
    };
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    const full = (t) => new Date(t).toLocaleString("zh-CN", { hour12: false });
    const tag = (vid) => `访客 #${String(vid).slice(0, 4)}`;
    const page = (v) => esc(v.title || v.path);
    const row = (v, who) =>
      `<li><time title="${full(v.ts)}">${ago(v.ts)}</time><span>${who ? `<b>${esc(who)}</b> ` : ""}来自 ${esc(where(v))}，看了「${page(v)}」</span><em>${esc(v.device)}</em></li>`;
    let people = {};
    const toggle = async (tr) => {
      const open = tr.nextElementSibling?.classList.contains("vt-more");
      $$(".vt-more", table).forEach((x) => x.remove());
      $$("tr[aria-expanded]", table).forEach((x) => x.setAttribute("aria-expanded", "false"));
      if (open) return;
      tr.setAttribute("aria-expanded", "true");
      const more = document.createElement("tr");
      more.className = "vt-more";
      more.innerHTML = `<td colspan="6"><ol class="visits-list"><li class="visits-empty">读取中…</li></ol></td>`;
      tr.after(more);
      try {
        const h = await get(`?vid=${encodeURIComponent(tr.dataset.vid)}`);
        $("ol", more).innerHTML = h.visits.map((v) => row(v)).join("") || `<li class="visits-empty">没有记录。</li>`;
      } catch { $("ol", more).innerHTML = `<li class="visits-empty">读取失败。</li>`; }
    };
    table.addEventListener("click", (e) => { const tr = e.target.closest("tr[data-vid]"); if (tr) toggle(tr); });
    table.addEventListener("keydown", (e) => {
      const tr = e.target.closest("tr[data-vid]");
      if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(tr); }
    });
    async function load() {
      say("");
      let d;
      try { d = await get(); } catch (err) {
        if (err.name === "AbortError") return;
        say(err.code === 403
          ? `管理员密钥失效，读不到访客记录。<button type="button" data-rekey>重新输入密钥</button>`
          : "读不到访客记录。本地预览没有后端，上线以后才能看。");
        $$(".visits-h3", box).forEach((x) => (x.hidden = true));
        table.hidden = list.hidden = true;
        $(".visits-stat", box).innerHTML = "";
        return;
      }
      const stat = (n, unit, what) => `<span><b>${n || 0}</b>${unit} · ${what}</span>`;
      $(".visits-stat", box).innerHTML =
        `<div><i>TODAY</i>${stat(d.uvToday, "人", "今天")}${stat(d.today, "次", "今天")}</div>` +
        `<div><i>24H</i>${stat(d.uv24, "人", "24 小时")}${stat(d.pv24, "次", "24 小时")}</div>` +
        `<div><i>TOTAL</i>${stat(d.uv, "人", "累计")}${stat(d.pv, "次", "累计")}</div>`;
      people = Object.fromEntries(d.visitors.map((p) => [p.vid, p]));
      $("tbody", table).innerHTML = d.visitors.map((p) => `<tr data-vid="${esc(p.vid)}" tabindex="0" aria-expanded="false">
        <td data-k="谁"><b>${esc(tag(p.vid))}</b>${p.name ? `<em>留言署名「${esc(p.name)}」</em>` : ""}</td>
        <td data-k="来自">${esc(where(p))}</td>
        <td data-k="设备">${esc(p.device)}</td>
        <td data-k="次数"><b>${p.n}</b> 次<em>${p.pages} 个页面</em></td>
        <td data-k="首次" title="${full(p.first)}">${ago(p.first)}</td>
        <td data-k="最近" title="${full(p.last)}">${ago(p.last)}</td></tr>`).join("");
      list.innerHTML = d.visits.map((v) => row(v, tag(v.vid) + (people[v.vid]?.name ? `（${people[v.vid].name}）` : ""))).join("");
      const any = d.visitors.length > 0;
      $$(".visits-h3", box).forEach((x) => (x.hidden = !any));
      table.hidden = list.hidden = !any;
      if (!any) say("还没有访客记录。");
    }
    load();
  })();
  /* ───── friend links ───── */
  (function friends() {
    const card = ([name, url, desc, badge, color, cat], tag) =>
      `<a class="fr-card" href="${escHTML(/^https?:\/\//.test(url) ? url : "#")}" target="_blank" rel="noopener" style="--fc:${/^#[0-9a-f]{3,8}$/i.test(color) ? color : "#34c6ff"}"><span class="fr-av">${escHTML(badge)}</span><b>${escHTML(name)}</b><span>${escHTML(desc)}</span><i>↗</i>${tag && cat ? `<em class="fr-tag">${escHTML(cat)}</em>` : ""}</a>`;
    $$("[data-friends]").forEach((box) => {
      if (box.dataset.friends === "more") {
        box.innerHTML = FRIENDS.map((f) => card(f, true)).join("") +
          `<a class="fr-card more" href="${ROOT}friends.html"><span class="fr-av">+</span><b>交换友链</b><span>写信给我</span><i>→</i></a>`;
        return;
      }
      const cats = [...new Set(FRIENDS.map((f) => f[5] || "其他"))];
      box.innerHTML = cats.map((c) =>
        `<h3 class="fr-cat"><span>${escHTML(c)}</span></h3>` + FRIENDS.filter((f) => (f[5] || "其他") === c).map((f) => card(f, false)).join("")
      ).join("");
    });
  })();
  /* ───── Monogatari floating hanging plaques & bidirectional jump ───── */
  (function chapterPlaques() {
    if (window._fpCleanup) { window._fpCleanup(); window._fpCleanup = null; }
    $$(".float-plaque").forEach((el) => el.remove());
    const page = document.body.dataset.page || "";
    if (page === "home") {
      const pulse = () => {
        const h = location.hash;
        if (!/^#room-[a-z]+$/.test(h)) return;
        const el = $(h);
        if (!el) return;
        const rooms = $("#rooms");
        if (rooms) rooms.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        $$(".plaque.is-target").forEach((x) => x.classList.remove("is-target"));
        el.classList.add("is-target");
        setTimeout(() => el.classList.remove("is-target"), 2800);
      };
      setTimeout(pulse, 120);
      window.addEventListener("hashchange", pulse);
      window._fpCleanup = () => window.removeEventListener("hashchange", pulse);
      return;
    }

    const MAP = {
      posts: { num: "壱", label: "随记", colorName: "橙", room: "posts", color: "#d95204", bg: "#fff4eb", fg: "#2b1305", tone: "light" },
      about: { num: "弐", label: "档案", colorName: "青", room: "about", color: "#34c6ff", bg: "#07163a", fg: "#eaf6ff", tone: "dark" },
      works: { num: "参", label: "作品", colorName: "赤", room: "works", color: "#ff4d52", bg: "#1a0709", fg: "#fff5f5", tone: "dark" },
      gallery: { num: "肆", label: "相册", colorName: "紫", room: "gallery", color: "#c792ff", bg: "#140928", fg: "#f5eeff", tone: "dark" },
      travel: { num: "伍", label: "旅途", colorName: "緑", room: "travel", color: "#0d8a5b", bg: "#eefaf4", fg: "#0a2e22", tone: "light" },
      friends: { num: "陸", label: "友链", colorName: "黄", room: "friends", color: "#ffe047", bg: "#1c1605", fg: "#fff4b8", tone: "dark" },
      log: { num: "柒", label: "日志", colorName: "藍", room: "log", color: "#7aa7ff", bg: "#0b1536", fg: "#eef3ff", tone: "dark" },
      guestbook: { num: "捌", label: "留言", colorName: "白", room: "guestbook", color: "#141414", bg: "#ffffff", fg: "#141414", tone: "white" },
    };
    const initial = MAP[page];
    if (!initial) return;

    const a = document.createElement("a");
    a.className = "float-plaque";
    a.setAttribute("aria-label", `回到首页挂牌 · ${initial.label}`);
    a.innerHTML =
      `<span class="fp-cord" aria-hidden="true"></span>` +
      `<span class="fp-body">` +
      `<em class="fp-stamp" lang="ja">色彩物語</em>` +
      `<b class="fp-num"></b>` +
      `<span class="fp-name"></span>` +
      `<i class="fp-ret">↩ 首页</i>` +
      `</span>`;
    document.body.appendChild(a);

    const setPlaque = (meta) => {
      const pkey = meta ? `${meta.room}:${meta.num}` : "";
      if (!meta || a.dataset.pkey === pkey) return;
      a.dataset.pkey = pkey;
      const in4D = sessionStorage.getItem("colorai-4d-mode") === "1";
      a.dataset.room = meta.room;
      a.dataset.tone = meta.tone || "dark";
      a.href = `${ROOT}index.html#room-${meta.room}`;
      a.title = in4D ? `点击返回四维切面空间（或直接右键返回）` : `点击回到首页「${meta.num} · ${meta.colorName} · ${meta.label}」挂牌`;
      a.style.setProperty("--pc", meta.color);
      a.style.setProperty("--pbg", meta.bg);
      a.style.setProperty("--pfg", meta.fg);
      $(".fp-stamp", a).textContent = `色彩物語・${meta.colorName}`;
      $(".fp-num", a).textContent = meta.num;
      $(".fp-name", a).textContent = meta.label;
      $(".fp-ret", a).textContent = in4D ? "↩ 4D" : "↩ 首页";
      a.classList.remove("fp-swap");
      void a.offsetWidth;
      a.classList.add("fp-swap");
    };
    const on4DChange = (ev) => {
      const r = $(".fp-ret", a);
      if (r) r.textContent = ev.detail ? "↩ 4D" : "↩ 首页";
    };
    document.addEventListener("colorai:4dmode", on4DChange);
    a.addEventListener("click", (e) => {
      if (sessionStorage.getItem("colorai-4d-mode") === "1") {
        e.preventDefault();
        window.ColoraiHyper?.openOverlay({ initialDim: 1 });
      }
    });
    setPlaque(initial);

    // On about.html, dynamically switch the floating hanging plaque as you scroll between chapters
    if (page === "about") {
      const WORDS_META = { num: "黒", label: "言葉", colorName: "墨", room: "about", color: "#e5191c", bg: "#0c0c0f", fg: "#f4f1ea", tone: "dark" };
      const CONTACT_META = { num: "縁", label: "联系", colorName: "白", room: "about", color: "#d41317", bg: "#ffffff", fg: "#161212", tone: "white" };
      const secs = [
        { el: $("#about"), meta: MAP.about },
        { el: $("#works"), meta: MAP.works },
        { el: $("#compendium"), meta: MAP.about },
        { el: $("#travel"), meta: MAP.travel },
        { el: $("#words"), meta: WORDS_META },
        { el: $("#contact"), meta: CONTACT_META },
      ].filter((x) => x.el);
      const syncAbout = () => {
        const mid = window.innerHeight * 0.42;
        let pick = MAP.about;
        for (const s of secs) {
          const r = s.el.getBoundingClientRect();
          if (r.top <= mid) pick = s.meta;
        }
        setPlaque(pick);
      };
      syncAbout();
      const onScroll = () => syncAbout();
      window.addEventListener("scroll", onScroll, { passive: true });
      window._fpCleanup = () => {
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("colorai:4dmode", on4DChange);
        a.remove();
      };
    } else {
      window._fpCleanup = () => {
        document.removeEventListener("colorai:4dmode", on4DChange);
        a.remove();
      };
    }
  })();
  /* ───── 4D Tesseract loader & global top-bar trigger ───── */
  (function hyperMount() {
    const ensureHyper = (cb) => {
      if (window.ColoraiHyper) { cb?.(); return; }
      if (!document.querySelector('script[data-hyper]')) {
        const s = document.createElement("script");
        s.src = `${ROOT}assets/hypercube.js`;
        s.dataset.hyper = "1";
        s.onload = () => { cb?.(); };
        document.head.appendChild(s);
      } else if (cb) {
        const t = setInterval(() => { if (window.ColoraiHyper) { clearInterval(t); cb(); } }, 60);
      }
    };
    const bar = $("#bar");
    const in4D = sessionStorage.getItem("colorai-4d-mode") === "1";
    document.body.classList.toggle("mode-4d", in4D);
    if (in4D) ensureHyper();
    if (bar && !$(".bar-4d", bar)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bar-4d";
      btn.title = "进入新版四维空间交互模式 (快捷键 T)";
      btn.setAttribute("aria-label", "进入新版四维空间交互模式");
      btn.innerHTML = "<i>❖</i><span>4D</span>";
      btn.addEventListener("click", () => ensureHyper(() => window.ColoraiHyper?.openOverlay({ initialDim: sessionStorage.getItem("colorai-4d-mode") === "1" ? 1 : 0.5 })));
      const cal = $(".bar-cal", bar);
      if (cal) bar.insertBefore(btn, cal);
      else bar.appendChild(btn);
    }
    if (!window._hyperKeyBound) {
      window._hyperKeyBound = true;
      window.addEventListener("keydown", (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const tag = (e.target?.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) return;
        if (e.key === "t" || e.key === "T") {
          e.preventDefault();
          ensureHyper(() => window.ColoraiHyper?.openOverlay({ initialDim: 0.5 }));
        }
      });
      // Persistent 4D Mode: right-clicking on ANY page entered from 4D pulls you right back into the 4D slice space instead of old linear history!
      window.addEventListener("contextmenu", (e) => {
        if (e.shiftKey || document.getElementById("hyper-overlay")) return;
        if (sessionStorage.getItem("colorai-4d-mode") !== "1") return;
        if (document.querySelector("dialog[open]") || $("#hud.open")) return;
        if (e.target.closest("input, textarea, a, img") && window.getSelection()?.toString()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        ensureHyper(() => window.ColoraiHyper?.openOverlay({ initialDim: 1 }));
      }, true);
      // Clicking "00 Home" exits 4D mode cleanly back to classic homepage
      document.addEventListener("click", (e) => {
        const homeLink = e.target.closest('a[data-page="home"], .bar-logo');
        if (homeLink && sessionStorage.getItem("colorai-4d-mode") === "1") {
          sessionStorage.removeItem("colorai-4d-mode");
          document.body.classList.remove("mode-4d");
        }
      }, true);
    }
  })();
  /* ───── Site-wide interconnected micro-interactions ───── */
  (function siteInteractions() {
    if (window._interClean) { window._interClean(); window._interClean = null; }
    const offs = [];
    const on = (el, ev, fn, opt) => {
      if (!el) return;
      el.addEventListener(ev, fn, opt);
      offs.push(() => el.removeEventListener(ev, fn, opt));
    };

    // 1. Top-bar calendar (.bar-cal): interactive on every page (cycles hero scene on home, shows lunar/time info elsewhere)
    const barCal = $(".bar-cal");
    if (barCal) {
      barCal.setAttribute("role", "button");
      barCal.setAttribute("tabindex", "0");
      barCal.title = document.body.dataset.page === "home" ? "点一下切换首页时段场景" : "查看今日月相与时刻";
      const actCal = (e) => {
        e?.stopPropagation?.();
        const heroCal = $(".hero .calendar");
        if (heroCal) { heroCal.click(); return; }
        const d = $("[data-cal-date]", barCal)?.textContent || "";
        const day = $("[data-cal-day]", barCal)?.textContent || "";
        const h = new Date().getHours();
        const slot = h === 0 ? "影時間" : h < 8 ? "早朝" : h < 12 ? "午前" : h < 16 ? "午後" : h < 19 ? "放課後" : "夜";
        toast(`${d} ${day} · ${slot} · 按 T 进入四维空间`);
      };
      on(barCal, "click", actCal);
      on(barCal, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); actCal(); } });
    }

    // 2. Bottom-right HUD (#hud): expandable quick-jump chapter drawer
    const hud = $("#hud");
    if (hud) {
      $(".hud-menu", hud)?.remove();
      $(".hud-arrow", hud)?.remove();
      hud.classList.remove("open", "has-menu");
      hud.removeAttribute("aria-hidden");
      hud.setAttribute("role", "button");
      hud.setAttribute("tabindex", "0");
      const secs = $$("[data-hud]");
      if (secs.length >= 2) {
        const ZH_FALLBACK = {
          Title: "首页", Recent: "最近", Rooms: "色彩挂牌",
          Profile: "人物档案", Journey: "轨迹", Works: "作品",
          Omikuji: "御神签", Oracle: "御神签", Compendium: "御神签", Travel: "旅途",
          Words: "文字", Contact: "联系",
        };
        hud.classList.add("has-menu");
        hud.setAttribute("aria-haspopup", "menu");
        hud.setAttribute("aria-expanded", "false");
        hud.title = "点击展开本页目录，快速跳转";

        const arrow = document.createElement("span");
        arrow.className = "hud-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "▴";
        const progEl = $(".hud-prog", hud);
        if (progEl) hud.insertBefore(arrow, progEl);
        else hud.appendChild(arrow);

        const menu = document.createElement("div");
        menu.className = "hud-menu";
        menu.id = "hud-menu";
        menu.setAttribute("role", "menu");
        menu.hidden = true;

        const hd = document.createElement("div");
        hd.className = "hud-menu-hd";
        hd.innerHTML = `<span>CHAPTERS · ${String(secs.length).padStart(2, "0")}</span><small>点击直达</small>`;
        menu.appendChild(hd);

        const curIdx = () => {
          let k = 0;
          const vh = window.innerHeight;
          secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * 0.4) k = i; });
          return k;
        };

        const activeNow = curIdx();
        secs.forEach((sec, i) => {
          const en = sec.dataset.hud || `Section ${i}`;
          const tagEl = $(".sec-tag", sec);
          let zh = ZH_FALLBACK[en] || "";
          if (tagEl) {
            const raw = Array.from(tagEl.childNodes)
              .filter((n) => n.nodeType === 3)
              .map((n) => n.textContent.trim())
              .join("")
              .trim();
            if (raw) zh = raw;
          }
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "hud-item" + (i === activeNow ? " on" : "");
          btn.setAttribute("role", "menuitem");
          btn.dataset.i = String(i);
          btn.innerHTML =
            `<span class="hud-item-no">${String(i).padStart(2, "0")}</span>` +
            `<span class="hud-item-label"><b>${en}</b>${zh ? `<small>${zh}</small>` : ""}</span>` +
            `<span class="hud-item-dot" aria-hidden="true">◆</span>`;
          on(btn, "click", (e) => {
            e.stopPropagation();
            setOpen(false);
            sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          });
          menu.appendChild(btn);
        });
        hud.appendChild(menu);

        const setOpen = (v) => {
          hud.classList.toggle("open", v);
          hud.setAttribute("aria-expanded", String(v));
          menu.hidden = !v;
          if (v) {
            const cur = curIdx();
            $$(".hud-item", menu).forEach((b, i) => b.classList.toggle("on", i === cur));
          }
        };

        on(menu, "click", (e) => e.stopPropagation());
        on(hud, "click", (e) => {
          e.stopPropagation();
          setOpen(menu.hidden);
        });
        on(hud, "keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            if (e.target === hud) { e.preventDefault(); setOpen(menu.hidden); }
          } else if (e.key === "Escape" && !menu.hidden) {
            e.preventDefault();
            setOpen(false);
            hud.focus();
          }
        });
        on(document, "click", (e) => {
          if (!menu.hidden && !hud.contains(e.target)) setOpen(false);
        });
        on(document, "keydown", (e) => {
          if (e.key === "Escape" && !menu.hidden) setOpen(false);
        });
        offs.push(() => {
          menu.remove();
          arrow.remove();
          hud.classList.remove("open", "has-menu");
          hud.removeAttribute("aria-haspopup");
          hud.removeAttribute("aria-expanded");
        });
      } else {
        hud.title = "点击回到顶部";
        const actHud = (e) => {
          e?.stopPropagation?.();
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        };
        on(hud, "click", actHud);
        on(hud, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); actHud(); } });
      }
    }

    // 3. Homepage Recent quote (.now-q): click to cycle through all QUOTES!
    const nowQ = $(".now-q");
    if (nowQ && QUOTES.length) {
      nowQ.setAttribute("role", "button");
      nowQ.setAttribute("tabindex", "0");
      nowQ.title = "点一下换一句碎碎念";
      let qi = Math.floor(Math.random() * QUOTES.length);
      const nextQuote = (e) => {
        e?.stopPropagation?.();
        qi = (qi + 1) % QUOTES.length;
        const q = QUOTES[qi];
        nowQ.style.opacity = "0";
        setTimeout(() => {
          nowQ.textContent = q.text.replace(/\n/g, " ");
          nowQ.style.opacity = "1";
        }, 140);
      };
      on(nowQ, "click", nextQuote);
      on(nowQ, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nextQuote(); } });
    }

    // 4. Archive #about: interactive Social Stats rows <-> Radar SVG vertex highlight + witty notes
    const statNotes = [
      "知识 Lv.5 Erudite — 电气工程 × 日语 N2 × 偶尔跨界写代码",
      "胆量 Lv.4 Dauntless — 一个人去重庆、日本巡礼、电赛四天三夜",
      "技巧 Lv.4 Masterful — 画 PCB、调三相逆变、写 Verilog 贪吃蛇",
      "温柔 Lv.5 Angelic — 做过图书馆志愿者，喜欢记住路过的每座城",
      "魅力 Lv.5 Debonair — 话不多但很乐意聊，随时欢迎来信",
    ];
    const radarSvg = $("#radar");
    const shapePoly = radarSvg ? $(".shape", radarSvg) : null;
    if (radarSvg && shapePoly && !$$(".pt", radarSvg).length) {
      const ptsAttr = (shapePoly.getAttribute("points") || "").trim().split(/\s+/);
      for (const pair of ptsAttr) {
        const [cx, cy] = pair.split(",");
        if (!cx || !cy) continue;
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("class", "pt");
        c.setAttribute("cx", cx);
        c.setAttribute("cy", cy);
        c.setAttribute("r", "3.5");
        radarSvg.appendChild(c);
      }
    }
    const rankItems = $$("#st-ranks li");
    const radarPts = $$("#radar .pt");
    rankItems.forEach((li, idx) => {
      li.classList.add("st-interactive");
      li.setAttribute("tabindex", "0");
      const hl = (active) => {
        const pt = radarPts[idx];
        if (pt) {
          pt.setAttribute("r", active ? "6.5" : "3.5");
          pt.style.fill = active ? "#34c6ff" : "#fff";
        }
        li.classList.toggle("hi", active);
      };
      on(li, "mouseenter", () => hl(true));
      on(li, "mouseleave", () => hl(false));
      on(li, "click", (e) => { e.stopPropagation(); hl(true); toast(statNotes[idx] || ""); });
      on(li, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toast(statNotes[idx] || ""); } });
    });

    // 5. Archive #about: Keyword cards -> jump directly to linked proof sections
    const keyTargets = ["#works", "#journey", "#travel"];
    const keyHints = ["前往 02.2 作品 →", "前往 02.1 轨迹 →", "前往 02.4 旅途 →"];
    $$("#about .key").forEach((card, idx) => {
      const target = keyTargets[idx];
      if (!target) return;
      card.classList.add("key-link");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.title = keyHints[idx];
      const jump = (e) => {
        e?.stopPropagation?.();
        const el = $(target);
        if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      };
      on(card, "click", jump);
      on(card, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jump(); } });
    });

    // 6. Archive #about: Spec grid cells -> copy alias or jump to travel/works
    $$("#about .spec > div").forEach((cell) => {
      const k = $("dt", cell)?.textContent?.trim().toLowerCase() || "";
      const v = $("dd", cell)?.textContent?.trim() || "";
      cell.classList.add("spec-link");
      cell.setAttribute("role", "button");
      cell.setAttribute("tabindex", "0");
      const act = async (e) => {
        e?.stopPropagation?.();
        if (k === "alias") {
          try { await navigator.clipboard.writeText(`Colorai · ${v}`); toast(`已复制名号：Colorai · ${v}`); }
          catch { toast(`Colorai · ${v}`); }
        } else if (k === "now" || k === "next") {
          $("#travel")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          toast(k === "now" ? "当前坐标：长沙 · 湖南大学" : "下一站：2027 回到广东");
        } else {
          $("#works")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      };
      on(cell, "click", act);
      on(cell, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
    });

    // 7. Section vertical tags (.sec-tag): click to copy direct section link
    $$(".sec-tag").forEach((tag) => {
      tag.classList.add("tag-btn");
      tag.title = "点击复制本节直达链接";
      on(tag, "click", async (e) => {
        e.stopPropagation();
        const sec = tag.closest("section[id]");
        const url = sec ? `${location.origin}${location.pathname}#${sec.id}` : location.href;
        try { await navigator.clipboard.writeText(url); toast("已复制本节链接"); }
        catch { toast(url); }
      });
    });

    // 8. Contact topic chips (#contact .topics li): click to copy ready-to-send email subject
    $$("#contact .topics li").forEach((chip) => {
      chip.classList.add("topic-btn");
      chip.setAttribute("role", "button");
      chip.setAttribute("tabindex", "0");
      chip.title = "点一下复制话题并准备发信";
      const t = chip.textContent.trim();
      const act = async (e) => {
        e?.stopPropagation?.();
        try { await navigator.clipboard.writeText(`${EMAIL}（想聊：${t}）`); toast(`已复制话题「${t}」与邮箱`); }
        catch { toast(`欢迎来信聊「${t}」：${EMAIL}`); }
      };
      on(chip, "click", act);
      on(chip, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
    });

    window._interClean = () => offs.forEach((fn) => fn());
  })();
  /* ───── Reading post: dynamic per-post blurred location photo backdrop (crossfades as you scroll through photos) ───── */
  (function postBackdrop() {
    $$(".post-bg").forEach((n) => n.remove());
    document.body.classList.remove("has-post-bg");
    if (!document.body.classList.contains("reading")) return;
    const post = $("article.post");
    if (!post) return;

    const FALLBACKS = {
      "sst-cell": `${ROOT}assets/photos/bench.webp`,
      "vga-snake": `${ROOT}assets/photos/board.webp`,
    };
    const slug = (location.pathname.split("/").pop() || "").replace(/\.html?$/i, "");
    const imgs = $$(".prose img[src]", post).filter((im) => !/\.svg(\?|$)/i.test(im.getAttribute("src") || ""));
    const firstSrc = imgs[0]?.currentSrc || imgs[0]?.src || FALLBACKS[slug] || `${ROOT}assets/photos/t-shibuya-sky.webp`;
    if (!firstSrc) return;

    const wrap = document.createElement("div");
    wrap.className = "post-bg";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `<div class="pbg-layer"></div><div class="pbg-layer"></div>`;
    document.body.insertBefore(wrap, document.body.firstChild);
    document.body.classList.add("has-post-bg");

    const layers = $$(".pbg-layer", wrap);
    let slot = 0, currentSrc = "";
    const showBg = (url) => {
      if (!url || url === currentSrc) return;
      currentSrc = url;
      const next = 1 - slot;
      layers[next].style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
      layers[next].classList.add("on");
      layers[slot].classList.remove("on");
      slot = next;
    };
    showBg(firstSrc);

    let io = null;
    if (imgs.length > 1 && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const s = e.target.currentSrc || e.target.src;
            if (s) showBg(s);
          }
        }
      }, { rootMargin: "-22% 0px -42% 0px", threshold: 0.05 });
      imgs.forEach((im) => io.observe(im));
    }

    // Auto-hide top bar (#bar) while stationary on reading posts; reveal on scroll or top-edge hover
    const bar = $("#bar");
    let hideTimer = 0;
    let barHover = false;
    const armHide = (ms = 1800) => {
      clearTimeout(hideTimer);
      if (!bar || barHover) return;
      hideTimer = setTimeout(() => { if (!barHover) bar.classList.add("bar-hidden"); }, ms);
    };
    const showBar = () => {
      if (!bar) return;
      bar.classList.remove("bar-hidden");
      armHide(1800);
    };
    if (bar) {
      bar.classList.add("bar-hidden");
      on(window, "scroll", showBar, { passive: true });
      on(bar, "pointerenter", () => { barHover = true; clearTimeout(hideTimer); bar.classList.remove("bar-hidden"); });
      on(bar, "pointerleave", () => { barHover = false; armHide(1200); });
      on(bar, "focusin", () => { barHover = true; clearTimeout(hideTimer); bar.classList.remove("bar-hidden"); });
      on(bar, "focusout", () => { barHover = false; armHide(1200); });
      on(window, "pointermove", (e) => {
        if (e.clientY <= 56 && bar.classList.contains("bar-hidden")) showBar();
      }, { passive: true });
    }

    pageAC.signal.addEventListener("abort", () => {
      io?.disconnect();
      clearTimeout(hideTimer);
      bar?.classList.remove("bar-hidden");
      wrap.remove();
      document.body.classList.remove("has-post-bg");
    }, { once: true });
  })();
  adminTools();
}
{
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(CONTENT_CACHE)); } catch {}
  if (cached && cached.c) CONTENT = cached.c;
  const loading = cached && Date.now() - cached.t < 60e3 ? null : loadContent();
  const firstPath = shownPath;
  // Without a cached copy, wait a moment for the overrides so the original text doesn't flash first.
  (loading && !cached ? Promise.race([loading, sleep(1500)]) : Promise.resolve()).then(() => {
    applyData();
    if (shownPath === firstPath && !swapping) initPage();
    loading?.then((ok) => { if (ok) { applyData(); applyText(); } });
  });
}
