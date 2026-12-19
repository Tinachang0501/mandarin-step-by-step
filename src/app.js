"use strict";
/* ========== Utilities ========== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const PUNCT = /[，。！？、：；「」（）()!?,.\s~～…]/g;
const isP = t => /^[，。！？、：；「」（）()!?,.\s~～…]+$/.test(t);
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

/* ========== Pinyin → Zhuyin (注音符號) ========== */
const ZY = (() => {
  const SYL = new Set(("a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo " +
    "da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo " +
    "ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo " +
    "la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu " +
    "na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu " +
    "qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo " +
    "ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun " +
    "za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo").split(" "));
  const INI = { b: "ㄅ", p: "ㄆ", m: "ㄇ", f: "ㄈ", d: "ㄉ", t: "ㄊ", n: "ㄋ", l: "ㄌ", g: "ㄍ", k: "ㄎ", h: "ㄏ", j: "ㄐ", q: "ㄑ", x: "ㄒ", zh: "ㄓ", ch: "ㄔ", sh: "ㄕ", r: "ㄖ", z: "ㄗ", c: "ㄘ", s: "ㄙ" };
  const FIN = { a: "ㄚ", o: "ㄛ", e: "ㄜ", ai: "ㄞ", ei: "ㄟ", ao: "ㄠ", ou: "ㄡ", an: "ㄢ", en: "ㄣ", ang: "ㄤ", eng: "ㄥ", ong: "ㄨㄥ", er: "ㄦ",
    i: "ㄧ", ia: "ㄧㄚ", io: "ㄧㄛ", ie: "ㄧㄝ", iao: "ㄧㄠ", iu: "ㄧㄡ", iou: "ㄧㄡ", ian: "ㄧㄢ", in: "ㄧㄣ", iang: "ㄧㄤ", ing: "ㄧㄥ", iong: "ㄩㄥ",
    u: "ㄨ", ua: "ㄨㄚ", uo: "ㄨㄛ", uai: "ㄨㄞ", ui: "ㄨㄟ", uei: "ㄨㄟ", uan: "ㄨㄢ", un: "ㄨㄣ", uen: "ㄨㄣ", uang: "ㄨㄤ", ueng: "ㄨㄥ",
    "ü": "ㄩ", "üe": "ㄩㄝ", "üan": "ㄩㄢ", "ün": "ㄩㄣ" };
  const TONED = { "ā": "a1", "á": "a2", "ǎ": "a3", "à": "a4", "ē": "e1", "é": "e2", "ě": "e3", "è": "e4", "ī": "i1", "í": "i2", "ǐ": "i3", "ì": "i4",
    "ō": "o1", "ó": "o2", "ǒ": "o3", "ò": "o4", "ū": "u1", "ú": "u2", "ǔ": "u3", "ù": "u4", "ǖ": "ü1", "ǘ": "ü2", "ǚ": "ü3", "ǜ": "ü4", "v": "ü0", "ń": "n2", "ň": "n3", "ǹ": "n4" };
  const MARK = ["˙", "", "ˊ", "ˇ", "ˋ"];
  function syl(s) {
    if (s === "r") return "ㄦ";
    if (/^(zh|ch|sh|r|z|c|s)i$/.test(s)) return INI[s.slice(0, -1)];
    let ini = "", fin = s;
    const m = s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/);
    if (m) { ini = m[1]; fin = s.slice(ini.length); }
    else if (s[0] === "y") fin = /^yu/.test(s) ? "ü" + s.slice(2) : s === "yong" ? "iong" : /^yi/.test(s) ? s.slice(1) : "i" + s.slice(1);
    else if (s[0] === "w") fin = s === "wu" ? "u" : "u" + s.slice(1);
    if (/[jqx]/.test(ini) && fin[0] === "u") fin = "ü" + fin.slice(1);
    if (fin === "iu" || fin === "ui" || fin === "un") fin = { iu: "iu", ui: "ui", un: "un" }[fin];
    return (INI[ini] || "") + (FIN[fin] ?? fin);
  }
  function word(w) {
    let base = "", tones = [];
    for (const ch of w.normalize("NFC").toLowerCase()) { const t = TONED[ch]; if (t) { base += t[0]; tones.push(+t[1]); } else if (/[a-zü]/.test(ch)) { base += ch; tones.push(0); } }
    if (!base) return w;
    if (base === "ng" || base === "n") return "ㄣ" + MARK[tones.find(Boolean) || 0].replace("˙", "");
    const n = base.length, dp = Array(n + 1).fill(Infinity), back = Array(n + 1).fill(-1); dp[0] = 0;
    for (let i = 1; i <= n; i++) for (let j = Math.max(0, i - 6); j < i; j++) {
      if (dp[j] === Infinity) continue;
      const sub = base.slice(j, i), marks = tones.slice(j, i).filter(Boolean).length;
      const ok = SYL.has(sub) || (sub === "r" && j > 0 && i === n);
      if (!ok || marks > 1 || (j > 0 && /^[aoe]/.test(sub))) continue;
      const c = dp[j] + (marks ? 1 : 1.6);
      if (c < dp[i]) { dp[i] = c; back[i] = j; }
    }
    if (dp[n] === Infinity) return w;
    const out = []; let i = n;
    while (i > 0) { const j = back[i]; const t = tones.slice(j, i).find(Boolean) || 0; const z = syl(base.slice(j, i)); out.unshift(base.slice(j, i) === "r" ? z : t === 0 ? MARK[0] + z : z + MARK[t]); i = j; }
    return out.join(" ");
  }
  const cache = {};
  return py => {
    if (!py) return "";
    if (cache[py]) return cache[py];
    const r = py.replace(/[A-Za-zÀ-ɏüÜ]+/g, w => (/^[A-Z]{2,}$|[a-z][A-Z]|^(app|code)$/.test(w) ? w : word(w)))
      .replace(/,\s*/g, "，").replace(/\.\s*/g, "。").replace(/\?\s*/g, "？").replace(/!\s*/g, "！").replace(/[“”"]/g, m => (m === "”" ? "」" : "「"))
      .replace(/['’]/g, " ").replace(/\s+/g, " ").trim();
    return (cache[py] = r);
  };
})();

/* ========== Build item bank ========== */
if (typeof EXTRAS === "undefined") window.EXTRAS = [];
const TRACKS = {
  tw: { icon: "🇹🇼", name: "Taiwan Life", zh: "臺灣生活會話", desc: "Real situations: shops, bubble tea, the MRT, clinics, taxis…" },
  news: { icon: "📰", name: "Easy News", zh: "簡易新聞", desc: "Short news reports — listen first, check you understood, then read aloud." }
};
EXTRAS.sort((a, b) => (a.track === b.track ? (a.weekly ? 1 : 0) - (b.weekly ? 1 : 0) || a.id - b.id : a.track === "tw" ? -1 : 1));
EXTRAS.filter(L => L.track === "news").forEach((L, i) => { L.num = i + 1; });
EXTRAS.forEach(L => { L.label = L.track === "tw" ? `Taiwan Life · ${L.num}` : L.weekly ? `This week's news · ${L.date}` : `Easy News · ${L.num}`; });
LESSONS.forEach(L => { L.tag = `B${L.book}·L${L.num}`; });
EXTRAS.forEach(L => { L.tag = L.track === "tw" ? `TW·${L.num}` : `News·${L.num}`; });
const ALL = LESSONS.concat(EXTRAS);
const isExtra = lid => lid > 1000;
const ITEMS = {};
const BY_LESSON = {};
const DLG_BY_LESSON = {};
ALL.forEach(L => {
  const list = BY_LESSON[L.id] = [];
  const addV = (s, i, tw) => {
    const [zh, py, en, note] = s.split("|");
    const it = { id: (tw ? "t" : "v") + L.id + "-" + i, kind: "word", tw, zh, py, en, note, lesson: L.id };
    ITEMS[it.id] = it; list.push(it);
  };
  L.vocab.forEach((s, i) => addV(s, i, false));
  L.tw.forEach((s, i) => addV(s, i, true));
  L.sentences.forEach((s, i) => {
    let tw = false; if (s[0] === "*") { tw = true; s = s.slice(1); }
    const [toks, py, en] = s.split(";");
    const tokens = toks.split("|");
    const it = { id: "s" + L.id + "-" + i, kind: "sent", tw, tokens, zh: tokens.join(""), py, en, lesson: L.id };
    ITEMS[it.id] = it; list.push(it);
  });
  L.roleplay.forEach((r, i) => {
    const [zh, py, en] = r.npc.split(";");
    if (!zh || zh.startsWith("（")) return;
    const [hz, hp, he] = r.hint.split(";");
    const it = { id: "r" + L.id + "-" + i, kind: "reply", zh, py, en, ans: hz.split(" / ")[0], ansPy: hp.split(" / ")[0], ansEn: he, expect: r.expect, lesson: L.id };
    ITEMS[it.id] = it; list.push(it);
  });
  // dialogue pairs for listening/conversation training (not counted in lesson progress)
  const dl = DLG_BY_LESSON[L.id] = [];
  L.dialogue.forEach(([who, zh, py, en], i) => {
    const nx = L.dialogue[i + 1];
    if (!nx || nx[0] === who || zh.startsWith("（") || nx[1].startsWith("（")) return;
    const it = { id: "d" + L.id + "-" + i, kind: "dlg", zh, py, en, who, ans: nx[1], ansPy: nx[2], ansEn: nx[3], ansWho: nx[0], lesson: L.id };
    ITEMS[it.id] = it; dl.push(it);
  });
});
const isPair = it => it && (it.kind === "reply" || it.kind === "dlg");
const allWords = () => Object.values(ITEMS).filter(i => i.kind === "word");
const lessonOf = id => ALL.find(L => L.id === id);
/* ===== Members-only lessons (see members.js) ===== */
if (typeof LOCKED === "undefined") window.LOCKED = [];
const lockedOf = id => LOCKED.find(L => L.id === id);
const TEXT_TOTAL = LESSONS.length + LOCKED.filter(L => !L.track).length;
// the textbook lesson to work on now: S.lesson if it is loaded, otherwise the highest loaded lesson before it (progress is kept)
const CUR = () => (lessonOf(S.lesson) && !isExtra(S.lesson) ? S.lesson : (LESSONS.filter(L => L.id <= S.lesson).slice(-1)[0] || LESSONS[0]).id);
// what a learner can be quizzed on: unlocked textbook lessons, plus extra (Taiwan Life / news) items they've already met
const avail = i => i.lesson <= S.lesson || (isExtra(i.lesson) && !!S.srs[i.id]);

/* ========== State ========== */
const KEY = "huayu-forward-v1";
const defaultState = () => ({ lesson: 1, goal: 25, pinyin: true, phon: "pinyin", english: true, rate: 0.85, voice: "", size: 1, bg: "cream", fg: "ink", srs: {}, wrong: {}, days: {}, streak: 0, lastDay: 0, name: "" });
let S;
try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = defaultState(); }
if (!["pinyin", "zhuyin", "both", "none"].includes(S.phon)) S.phon = "pinyin";
try { if (S.pinyin === false && !JSON.parse(localStorage.getItem(KEY) || "{}").phon) S.phon = "none"; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const PHON = ["pinyin", "zhuyin", "both", "none"];
const PHON_LABEL = { pinyin: "Pinyin", zhuyin: "注音", both: "拼音+注音", none: "Off" };
function applyPhon() {
  document.body.classList.remove(...PHON.map(p => "phon-" + p)); document.body.classList.add("phon-" + S.phon);
  document.querySelectorAll("[data-phon]").forEach(b => b.textContent = (S.phon === "none" ? "ㄅ/a " : "") + PHON_LABEL[S.phon]);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-phon]"); if (!b) return;
  S.phon = PHON[(PHON.indexOf(S.phon) + 1) % PHON.length]; save(); applyPhon(); toast("Pronunciation guide: " + PHON_LABEL[S.phon]);
});

/* ========== Text size & colours 字體與顏色 ========== */
const SIZES = [0.9, 1, 1.15, 1.3, 1.5];
const BGS = { cream: ["#fbf6ee", "Cream 米色"], white: ["#ffffff", "White 白色"], yellow: ["#fff6cc", "Yellow 淺黃"], blue: ["#e6f0fa", "Blue 淺藍"], green: ["#e6f4e8", "Green 淺綠"], pink: ["#fbeaf0", "Pink 淺粉"] };
const FGS = { ink: ["#22302f", "Dark grey 深灰"], black: ["#000000", "Black 黑色"], navy: ["#14285c", "Navy 深藍"], brown: ["#3d2814", "Brown 咖啡"], green: ["#0f3d2a", "Dark green 墨綠"] };
function applyLook() {
  if (!SIZES.includes(S.size)) S.size = 1;
  if (!BGS[S.bg]) S.bg = "cream";
  if (!FGS[S.fg]) S.fg = "ink";
  const r = document.documentElement.style;
  r.setProperty("--bg", BGS[S.bg][0]); r.setProperty("--ink", FGS[S.fg][0]);
  if (S.fg !== "ink") r.setProperty("--muted", FGS[S.fg][0] + "c0"); else r.removeProperty("--muted");
  const v = document.getElementById("view"); if (v) v.style.zoom = S.size;
}
function lookCard() {
  const pct = Math.round(S.size * 100);
  const sw = (key, list, cur, kind) => Object.entries(list).map(([k, [c, n]]) => `<button class="swatch ${k === cur ? "on" : ""}" data-${kind}="${k}" style="background:${kind === "bg" ? c : "#fff"};color:${kind === "fg" ? c : "#22302f"}" aria-label="${n}" title="${n}">${kind === "fg" ? "字A" : ""}</button>`).join("");
  return `<div class="card set" id="lookCard"><b>Text size &amp; colours 字體與顏色</b>
  <label>Text size 字體大小 <span class="row" style="gap:8px;align-items:center;flex-wrap:nowrap;flex:none"><button class="mini" id="szDown" aria-label="Smaller text">A−</button><b id="szPct">${pct}%</b><button class="mini" id="szUp" aria-label="Larger text">A+</button></span></label>
  <div class="small muted">Background 背景顏色</div><div class="swatches">${sw("bg", BGS, S.bg, "bg")}</div>
  <div class="small muted">Text colour 文字顏色</div><div class="swatches">${sw("fg", FGS, S.fg, "fg")}</div>
  <div class="look-prev"><span class="zh">你好！我是小美。</span> Hello! I'm Xiaomei.</div>
  <button class="mini" id="lookReset">Reset 恢復預設</button></div>`;
}
function wireLook(rerender) {
  const set = (k, v) => { S[k] = v; save(); applyLook(); rerender(); };
  const i = SIZES.indexOf(S.size);
  $("#szDown").onclick = () => i > 0 && set("size", SIZES[i - 1]);
  $("#szUp").onclick = () => i < SIZES.length - 1 && set("size", SIZES[i + 1]);
  view.querySelectorAll("[data-bg]").forEach(b => b.onclick = () => set("bg", b.dataset.bg));
  view.querySelectorAll("[data-fg]").forEach(b => b.onclick = () => set("fg", b.dataset.fg));
  $("#lookReset").onclick = () => { S.size = 1; S.bg = "cream"; set("fg", "ink"); };
}

/* ========== Speech output (Taiwan voice first) ========== */
let VOICES = [];
function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const all = speechSynthesis.getVoices();
  const score = v => (/zh[-_]TW/i.test(v.lang) ? 3 : /zh[-_]HK|yue/i.test(v.lang) ? 0 : /^zh|cmn/i.test(v.lang) ? 1 : -1);
  VOICES = all.filter(v => score(v) > 0).sort((a, b) => score(b) - score(a));
}
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, rate) {
  return new Promise(res => {
    if (!("speechSynthesis" in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/___/g, "什麼"));
    u.lang = "zh-TW";
    const v = VOICES.find(v => v.name === S.voice) || VOICES[0];
    if (v) u.voice = v;
    u.rate = rate || S.rate;
    u.onend = u.onerror = () => res();
    speechSynthesis.speak(u);
  });
}

/* ========== Speech input ========== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error("unsupported"));
    try { speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    const r = new SR();
    r.lang = "zh-TW"; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    let done = false;
    r.onresult = e => { done = true; const alts = []; for (const a of e.results[0]) alts.push(a.transcript); resolve(alts); };
    r.onerror = e => { if (!done) { done = true; reject(new Error(e.error || "error")); } };
    r.onend = () => { if (!done) { done = true; resolve([]); } };
    r.start();
    listen.current = r;
  });
}
const S2T = { "们": "們", "个": "個", "么": "麼", "东": "東", "陈": "陳", "师": "師", "几": "幾", "妈": "媽", "两": "兩", "学": "學", "来": "來", "饭": "飯", "还": "還", "面": "麵", "欢": "歡", "觉": "覺", "点": "點", "热": "熱", "号": "號", "礼": "禮", "画": "畫", "书": "書", "会": "會", "吗": "嗎", "头": "頭", "体": "體", "课": "課", "后": "後", "电": "電", "视": "視", "听": "聽", "乐": "樂", "运": "運", "动": "動", "气": "氣", "说": "說", "浆": "漿", "内": "內", "带": "帶", "认": "認", "识": "識", "兴": "興", "请": "請", "问": "問", "谢": "謝", "庆": "慶", "周": "週", "剧": "劇", "篮": "籃", "图": "圖", "睛": "睛", "这": "這", "国": "國", "湾": "灣", "台": "臺", "颱": "颱", "风": "風", "饱": "飽", "杯": "杯", "苹": "蘋", "见": "見", "对": "對", "关": "關", "系": "係", "汉": "漢", "语": "語", "华": "華", "边": "邊", "张": "張", "里": "裡", "钱": "錢", "乐": "樂", "妹": "妹", "车": "車" };
const DIG = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
function numToZh(n) {
  n = parseInt(n, 10); if (isNaN(n)) return "";
  if (n < 10) return DIG[n];
  if (n < 20) return "十" + (n % 10 ? DIG[n % 10] : "");
  if (n < 100) return DIG[Math.floor(n / 10)] + "十" + (n % 10 ? DIG[n % 10] : "");
  return String(n);
}
function norm(s) {
  return String(s || "").replace(/\d+/g, numToZh).split("").map(c => S2T[c] || c).join("")
    .replace(/[妳]/g, "你").replace(/[台]/g, "臺").replace(/拜拜/g, "掰掰").replace(PUNCT, "").replace(/[a-zA-Z]/g, m => m.toLowerCase());
}
// LCS alignment -> which target chars were heard
function align(target, heard) {
  const a = target.split(""), b = heard.split("");
  const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(m).fill(false); let i = 0, j = 0;
  while (i < m && j < n) { if (a[i] === b[j]) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  const lcs = dp[0][0];
  return { ok, score: m ? (2 * lcs) / (m + n) : 0 };
}
function bestMatch(targetRaw, alts) {
  const t = norm(targetRaw); let best = { ok: t.split("").map(() => false), score: 0, heard: alts[0] || "" };
  alts.forEach(h => { const r = align(t, norm(h)); if (r.score > best.score) best = { ...r, heard: h }; });
  best.chars = t.split(""); return best;
}
function matchExpect(expect, alts) {
  return alts.some(h => { const n = norm(h); return expect.some(group => group.every(k => n.includes(norm(k)))); });
}

/* ========== SRS + mistakes ========== */
const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
function record(id, correct) {
  const d = today();
  const r = S.srs[id] || { box: 0, due: d, seen: 0, right: 0 };
  r.seen++;
  if (correct) { r.right++; r.box = Math.min(6, r.box + 1); } else { r.box = Math.max(0, r.box - 2); }
  r.due = d + INTERVALS[r.box];
  S.srs[id] = r;
  if (!correct) { const w = S.wrong[id] || { n: 0, streak: 0 }; w.n++; w.streak = 0; w.at = Date.now(); S.wrong[id] = w; }
  else if (S.wrong[id]) { S.wrong[id].streak++; if (S.wrong[id].streak >= 2) delete S.wrong[id]; }
  save();
}
function lessonProgress(lid) {
  const list = BY_LESSON[lid]; const learned = list.filter(i => (S.srs[i.id]?.box || 0) >= 2).length;
  return Math.round((learned / list.length) * 100);
}
function maybeAdvance() {
  if (lessonOf(S.lesson) && LESSONS.some(L => L.id === S.lesson + 1) && lessonProgress(S.lesson) >= 70) { S.lesson++; save(); return true; }
  return false;
}

/* ========== Session builder ========== */
const LISTEN_GAMES = [
  { id: "lword", icon: "🎧", name: "Word listening", desc: "Hear a word — pick it or its meaning", kinds: ["word"], types: ["listen", "listenword"] },
  { id: "lsent", icon: "👂", name: "Sentence listening", desc: "What did they say? What does it mean?", kinds: ["sent"], types: ["listenpick", "listenmean"] },
  { id: "ldlg", icon: "📞", name: "Conversation", desc: "Hear it, understand it, reply", kinds: ["dlg", "reply"], types: ["dialog"] }
];
const GAMES = [
  { id: "cards", icon: "🃏", name: "Flashcards", desc: "Flip & learn words", kinds: ["word"], types: ["flash"] },
  { id: "meaning", icon: "🔤", name: "Word quiz", desc: "Chinese ⇄ English", kinds: ["word"], types: ["meaning", "reverse"] },
  { id: "build", icon: "🧩", name: "Sentence builder", desc: "Put words in order", kinds: ["sent"], types: ["build"] },
  { id: "fill", icon: "✏️", name: "Fill the gap", desc: "Sentence patterns", kinds: ["sent"], types: ["fill"] },
  { id: "speak", icon: "🎤", name: "Speak it", desc: "Pronunciation check", kinds: ["word", "sent"], types: ["speak"] },
  { id: "reply", icon: "💬", name: "Quick replies", desc: "Answer like a local", kinds: ["reply"], types: ["reply", "replyspeak"] }
];
function questionFor(it) {
  const seen = S.srs[it.id]?.seen || 0;
  if (it.kind === "word") {
    if (!seen) return "flash";
    return pick(["meaning", "listen", "reverse", "speakword", "listenword", "listen"], 1)[0];
  }
  if (it.kind === "sent") {
    if (!seen) return pick(["build", "listenmean"], 1)[0];
    return pick(["build", "fill", "speak", "listenmean", "listenpick", "speak"], 1)[0];
  }
  if (it.kind === "dlg") return "dialog";
  return pick(["reply", "replyspeak", "dialog"], 1)[0];
}
function buildSession(opts = {}) {
  const N = opts.n || S.goal; const d = today(); const out = []; const used = new Set();
  const add = (it, type) => { if (!it || used.has(it.id) || out.length >= N) return; used.add(it.id); out.push({ it, type: type || questionFor(it) }); };
  if (opts.game) {
    const g = GAMES.concat(LISTEN_GAMES).find(g => g.id === opts.game);
    const pool = Object.values(ITEMS).filter(i => avail(i) && g.kinds.includes(i.kind));
    const seenFirst = pool.filter(i => S.srs[i.id]), fresh = pool.filter(i => !S.srs[i.id]);
    shuffle(seenFirst).concat(shuffle(fresh)).slice(0, opts.n || 12).forEach(i => add(i, pick(g.types, 1)[0]));
    return shuffle(out);
  }
  if (opts.mistakes) {
    shuffle(Object.keys(S.wrong)).forEach(id => add(ITEMS[id]));
    return out;
  }
  if (opts.listen) {
    const own = Object.values(ITEMS).filter(i => i.lesson === opts.lesson);
    const typeOf = i => i.kind === "word" ? pick(["listen", "listenword"], 1)[0] : i.kind === "sent" ? pick(["listenpick", "listenmean"], 1)[0] : "dialog";
    const take = (k, n) => shuffle(own.filter(i => k.includes(i.kind))).slice(0, n).forEach(i => add(i, typeOf(i)));
    take(["word"], 6); take(["sent"], 6); take(["dlg", "reply"], 8);
    return shuffle(out);
  }
  if (opts.lesson) {
    const list = BY_LESSON[opts.lesson];
    list.filter(i => !S.srs[i.id] && i.kind === "word").slice(0, 10).forEach(i => add(i));
    shuffle(list).forEach(i => add(i));
    return shuffle(out.slice(0, Math.min(10, out.length))).concat(out.slice(10));
  }
  // 1) mistakes (up to ~30%)
  shuffle(Object.keys(S.wrong)).slice(0, Math.round(N * 0.3)).forEach(id => add(ITEMS[id]));
  // 2) due reviews from unlocked lessons
  const unlocked = Object.values(ITEMS).filter(avail);
  shuffle(unlocked.filter(i => S.srs[i.id] && S.srs[i.id].due <= d)).slice(0, Math.round(N * 0.35)).forEach(i => add(i));
  // 3) new items from current lesson (words first, then sentences, then replies)
  const cur = BY_LESSON[CUR()];
  const order = { word: 0, sent: 1, reply: 2 };
  cur.filter(i => !S.srs[i.id]).sort((a, b) => order[a.kind] - order[b.kind]).slice(0, Math.max(6, N - out.length - 4)).forEach(i => add(i));
  // 4) top up with current lesson, then anything unlocked
  shuffle(cur).forEach(i => add(i));
  shuffle(unlocked).forEach(i => add(i));
  // at most 8 flashcards per session; other new words become games
  let fc = 0;
  out.forEach(q => { if (q.type === "flash" && ++fc > 8) q.type = pick(["meaning", "listen", "reverse"], 1)[0]; });
  const flashes = out.filter(q => q.type === "flash"), rest = shuffle(out.filter(q => q.type !== "flash"));
  const mixed = [];
  flashes.forEach((f, k) => { mixed.push(f); if (rest.length && k % 2 === 1) mixed.push(rest.shift()); if (rest.length && k % 2 === 1) mixed.push(rest.shift()); });
  return mixed.concat(rest);
}

/* ========== Rendering helpers ========== */
const view = $("#view");
function phonSpans(py) { return py ? `<span class="ph-py">${esc(py)}</span><span class="ph-zy">${esc(ZY(py))}</span>` : ""; }
function phSmall(py) { return py ? `<small class="ph">${phonSpans(py)}</small>` : ""; }
function pyHTML(py) { return py ? `<div class="py ph">${phonSpans(py)}</div>` : ""; }
function enHTML(en) { return S.english && en ? `<div class="en">${esc(en)}</div>` : ""; }
function spk(text, cls = "") { return `<button class="spk ${cls}" data-say="${esc(text)}" aria-label="Play audio">🔊</button>`; }
function slowSpk(text) { return `<button class="spk slow" data-say="${esc(text)}" data-rate="0.6" aria-label="Play slowly">🐢</button>`; }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]"); if (!b) return;
  e.stopPropagation(); b.classList.add("playing");
  speak(b.dataset.say, b.dataset.rate ? parseFloat(b.dataset.rate) : undefined).then(() => b.classList.remove("playing"));
});
function setTab(name) {
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  window.scrollTo(0, 0);
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); }

/* ========== HOME ========== */
function renderHome() {
  setTab("home");
  const d = today(); const doneToday = S.days[d] || 0;
  const L = lessonOf(CUR()); const mist = Object.keys(S.wrong).length;
  const dueCount = Object.values(S.srs).filter(r => r.due <= d).length;
  view.innerHTML = `
  <section class="hero">
    <div class="hero-top"><div><div class="hi">${S.name ? "Hi " + esc(S.name) + "! " : ""}今天也加油！</div><div class="hi-py">jīntiān yě jiāyóu! — Keep it up today!</div></div>
    <div class="streak" title="Day streak">🔥 ${S.streak}</div></div>
    <div class="ring-wrap"><div class="ring" style="--p:${Math.min(100, Math.round(doneToday / S.goal * 100))}"><span>${doneToday}<small>/${S.goal}</small></span></div>
    <div class="ring-txt"><b>${doneToday >= S.goal ? "Daily goal done! 🎉" : "Today's practice"}</b><br>${S.goal} questions · new words, review & your mistakes<br><span class="muted">${dueCount} due for review · ${mist} in Mistakes</span></div></div>
    <button class="btn big" id="go">${doneToday ? "Practise more" : "Start today's practice"} →</button>
  </section>
  <section class="card cur" id="curLesson">
    <div class="tag">Current: ${L.label} · ${L.id}/${TEXT_TOTAL}</div>
    <div class="lt">${esc(L.zh)}</div>${pyHTML(L.py)}<div class="en">${esc(L.en)}</div>
    <div class="bar"><i style="width:${lessonProgress(L.id)}%"></i></div><div class="muted small">${lessonProgress(L.id)}% learned · next lesson unlocks at 70%</div>
  </section>
  <h3>🎧 Listening Lab 聽力練習</h3>
  <div class="grid2 lab">${LISTEN_GAMES.map(g => `<button class="tile" data-game="${g.id}">${g.icon}<b>${g.name}</b><span>${g.desc}</span></button>`).join("")}</div>
  <h3>🇹🇼 Real-life Taiwan</h3>
  ${(() => { const wk = EXTRAS.concat(LOCKED).filter(L => L.weekly).sort((a, b) => a.id - b.id).slice(-1)[0]; return wk ? `<button class="card news-hl" data-l="${wk.id}"><div class="tag">🗞️ This week's news · ${esc(wk.date)}${lockedOf(wk.id) ? `<span class="lock-pill">🔐 Members</span>` : ""}</div><div class="lt2">${esc(wk.zh)}</div><div class="muted small">${esc(wk.en)}</div></button>` : ""; })()}
  <div class="grid2">${Object.entries(TRACKS).map(([k, t]) => `<button class="tile" data-track="${k}">${t.icon}<b>${t.name}</b><span>${t.zh} · ${EXTRAS.concat(LOCKED).filter(L => L.track === k).length} ${k === "news" ? "reports" : "conversations"}</span></button>`).join("")}</div>
  ${LOCKED.length ? `<button class="card join-cta" id="joinCta"><div class="tag">🔐 Members</div><div class="lt2">Unlock all ${LESSONS.length + EXTRAS.length + LOCKED.length} lessons</div><div class="muted small">You're using the free lessons (first 3 of each section). ${MEMBER.status === "pending" ? "Your account isn't on the members list yet." : "Members get every textbook lesson, Taiwan Life chat and weekly news."}</div></button>` : ""}
  <h3>🎮 Games — pick one</h3>
  <div class="grid2">${GAMES.map(g => `<button class="tile" data-game="${g.id}">${g.icon}<b>${g.name}</b><span>${g.desc}</span></button>`).join("")}
    <button class="tile" data-go="talk">🗣️<b>Talk</b><span>Role-play a real chat</span></button>
    <button class="tile" data-go="mistakes">📕<b>Mistakes</b><span>${mist} to fix</span></button>
  </div>`;
  $("#go").onclick = () => startSession(buildSession());
  $("#curLesson").onclick = () => renderLesson(L.id);
  view.querySelectorAll("[data-go]").forEach(b => b.onclick = () => route(b.dataset.go));
  view.querySelectorAll("[data-game]").forEach(b => b.onclick = () => startSession(buildSession({ game: b.dataset.game })));
  view.querySelectorAll("[data-track]").forEach(b => b.onclick = () => renderLessons(b.dataset.track));
  view.querySelectorAll(".news-hl[data-l]").forEach(b => b.onclick = () => renderLesson(+b.dataset.l));
  const jc = $("#joinCta"); if (jc) jc.onclick = () => renderJoin();
}

/* ========== LESSONS ========== */
let LESSON_TAB = "book";
function lockedRow(L) {
  return `<button class="card lrow members" data-l="${L.id}"><div class="num ${L.track || ""}">${L.weekly ? "🗞️" : L.num || ""}</div><div class="lmain"><div class="lt2">${esc(L.zh)}<span class="lock-pill">🔐 Members</span></div><div class="muted small">${esc(L.en)}</div></div><div class="chev">🔐</div></button>`;
}
function trackRows(list) {
  return list.map(L => lockedOf(L.id) ? lockedRow(L) : `<button class="card lrow" data-l="${L.id}"><div class="num ${L.track}">${L.weekly ? "🗞️" : L.num}</div><div class="lmain"><div class="lt2">${esc(L.zh)}</div><div class="muted small">${esc(L.en)}</div>
    <div class="bar sm"><i style="width:${lessonProgress(L.id)}%"></i></div></div><div class="chev">›</div></button>`).join("");
}
function renderLessons(tab) {
  setTab("lessons");
  if (tab) LESSON_TAB = tab;
  const segs = `<div class="seg">${[["book", "📘 Textbook"], ["tw", "🇹🇼 Taiwan Life"], ["news", "📰 News"]].map(([k, n]) => `<button data-seg="${k}" class="${LESSON_TAB === k ? "on" : ""}">${n}</button>`).join("")}</div>`;
  if (LESSON_TAB !== "book") {
    const t = TRACKS[LESSON_TAB], list = EXTRAS.concat(LOCKED).filter(L => L.track === LESSON_TAB).sort((a, b) => a.id - b.id);
    const weekly = list.filter(L => L.weekly).reverse(), base = list.filter(L => !L.weekly);
    view.innerHTML = `<h2>${t.icon} ${t.name} <span class="zh">${t.zh}</span></h2>${segs}<p class="muted">${t.desc} A step up from the textbook — no unlocking needed${LOCKED.length ? " (🔐 = members only)" : ""}.</p>` +
      (weekly.length ? `<h3>🗞️ This week's news 每週時事</h3>` + trackRows(weekly) + `<h3>📰 Everyday Taiwan reports</h3>` : "") + trackRows(base);
  } else {
  const BOOK = LESSONS.concat(LOCKED.filter(L => !L.track)).sort((a, b) => a.id - b.id);
  view.innerHTML = `<h2>Lessons</h2>${segs}<p class="muted">From 《學華語向前走》Books 1–${Math.max(...BOOK.map(L => L.book))} (${BOOK.length} lessons), with 🇹🇼 everyday Taiwan extras for adults.</p>` +
    BOOK.map(L => lockedOf(L.id) ? `${L.num === 1 ? `<h3>📘 Book ${L.book} 第${"一二三四五六七八九十"[L.book - 1] || L.book}冊</h3>` : ""}${lockedRow(L)}` : `${L.num === 1 ? `<h3>📘 Book ${L.book} 第${"一二三四五六七八九十"[L.book - 1] || L.book}冊</h3>` : ""}<button class="card lrow ${L.id > S.lesson ? "locked" : ""}" data-l="${L.id}">
      <div class="num">${L.num}</div><div class="lmain"><div class="lt2">${esc(L.zh)}</div><div class="muted small">${esc(L.en)}</div>
      <div class="bar sm"><i style="width:${lessonProgress(L.id)}%"></i></div></div><div class="chev">${L.id > S.lesson ? "🔒" : "›"}</div></button>`).join("");
  }
  view.querySelectorAll("[data-l]").forEach(b => b.onclick = () => renderLesson(+b.dataset.l));
  view.querySelectorAll("[data-seg]").forEach(b => b.onclick = () => renderLessons(b.dataset.seg));
}
function renderLesson(id) {
  if (!lessonOf(id)) return renderJoin(id);
  setTab("lessons");
  const L = lessonOf(id);
  const words = BY_LESSON[id].filter(i => i.kind === "word");
  view.innerHTML = `
  <button class="back" id="back">‹ Lessons</button>
  <div class="tag">${L.label}</div><h2 class="zh-h">${esc(L.zh)}</h2>${pyHTML(L.py)}<p class="en">${esc(L.en)} — <i>${esc(L.goal)}</i></p>
  ${!isExtra(id) && id > S.lesson ? `<div class="note">🔒 This lesson unlocks when the previous one reaches 70%. You can still look and practise.</div>` : ""}
  <div class="row gap wrap"><button class="btn" id="pl">Practise this lesson</button><button class="btn ghost" id="rp">🗣️ Role-play</button></div>
  <div class="row gap wrap"><button class="btn ghost" id="lp">🎧 Listening practice</button><button class="btn ghost" id="ra">🎙️ Read-along</button></div>
  ${L.track === "news" ? newsTop(L) : ""}
  <h3>${L.track === "news" ? "News report 新聞稿" : "Dialogue"} <button class="mini" id="playAll">▶ Play all</button></h3>
  <div class="dlg ${L.track === "news" ? "newsdlg" : ""}" id="dlgBox">${L.dialogue.map(([who, zh, py, en]) => `<div class="line"><div class="who">${esc(who)}</div><div class="lmain"><div class="zh">${esc(zh)} ${spk(zh)}</div>${pyHTML(py)}${enHTML(en)}</div></div>`).join("")}</div>
  <h3>Words</h3>
  <div class="wlist">${words.filter(w => !w.tw).map(wordRow).join("")}</div>
  <h3>🇹🇼 How people really say it in Taiwan</h3>
  <div class="wlist">${words.filter(w => w.tw).map(wordRow).join("")}</div>
  <h3>Grammar in plain English</h3>
  ${L.grammar.map(g => `<div class="card gram"><b>${esc(g.t)}</b><p>${esc(g.en)}</p>${g.ex.map(x => `<div class="ex">${esc(x)} ${spk(x)}</div>`).join("")}</div>`).join("")}`;
  $("#back").onclick = renderLessons;
  $("#pl").onclick = () => startSession(buildSession({ lesson: id, n: Math.min(30, BY_LESSON[id].length) }));
  $("#rp").onclick = () => renderTalk(id);
  $("#lp").onclick = () => startSession(buildSession({ lesson: id, listen: true }));
  $("#ra").onclick = () => renderReadAlong(id);
  $("#playAll").onclick = async () => { for (const [, zh] of L.dialogue) await speak(zh); };
  if (L.track === "news") wireNews(L);
}
function newsTop(L) {
  const src = (L.sources || []).map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(" · ");
  return `<div class="note">${L.weekly ? `🗞️ Real news from ${esc(L.date)}, rewritten in simpler Chinese.${src ? `<br><span class="small">Sources: ${src}</span>` : ""}` : "📰 A practice news report written for learners, about everyday life in Taiwan."}</div>
  <div class="card listen-first"><b>Step 1 · Listen first, no peeking 👂</b><p class="muted small">Play the report (slow version too) and see how much you catch before reading.</p>
    <div class="row gap"><button class="btn" id="nPlay">▶ Play</button><button class="btn ghost" id="nSlow">🐢 Slow</button><button class="btn ghost" id="nShow">👀 Show text</button></div></div>
  <div class="card"><b>Step 2 · Did you understand? 聽懂了嗎？</b><div id="quiz">${(L.quiz || []).map((q, k) => { const [qz, qe] = q.q.split(";"); return `<div class="qz" data-q="${k}"><div class="zh qzq">${k + 1}. ${esc(qz)} ${spk(qz)}</div>${enHTML(qe)}<div class="opts">${shuffle(q.opts.map((o, j) => ({ o, j }))).map(({ o, j }) => { const [oz, oe] = o.split(";"); return `<button class="opt" data-a="${j}"><span class="zh">${esc(oz)}</span>${S.english ? `<small>${esc(oe)}</small>` : ""}</button>`; }).join("")}</div></div>`; }).join("")}</div><div id="qzScore" class="muted small"></div></div>
  <p class="muted small">Step 3 · Read the report below, then try 🎙️ Read-along to read it like a newsreader.</p>`;
}
function wireNews(L) {
  const box = $("#dlgBox"); box.classList.add("hide-text");
  const play = async rate => { for (const [, zh] of L.dialogue) { if (!document.contains(box)) return; await speak(zh, rate); } };
  $("#nPlay").onclick = () => play();
  $("#nSlow").onclick = () => play(0.6);
  $("#nShow").onclick = () => { box.classList.toggle("hide-text"); $("#nShow").textContent = box.classList.contains("hide-text") ? "👀 Show text" : "🙈 Hide text"; };
  let right = 0, done = 0;
  view.querySelectorAll(".qz").forEach(q => q.querySelectorAll(".opt").forEach(b => b.onclick = e => {
    if (e.target.closest("[data-say]") || q.dataset.done) return;
    q.dataset.done = 1; done++;
    const ans = L.quiz[+q.dataset.q].a, ok = +b.dataset.a === ans; if (ok) right++;
    q.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.a === ans) x.classList.add("right"); });
    if (!ok) b.classList.add("bad");
    if (done === L.quiz.length) $("#qzScore").innerHTML = `<b>${right} / ${L.quiz.length}</b> ${right === L.quiz.length ? "— 全對！Spot on!" : "— tap 👀 Show text and listen again to check."}`;
  }));
}
function wordRow(w) {
  return `<div class="wrow"><div class="lmain"><span class="zh">${esc(w.zh)}</span> <span class="pyi ph">${phonSpans(w.py)}</span><div class="en">${esc(w.en)}</div>${w.note ? `<div class="muted small">${esc(w.note)}</div>` : ""}</div>${spk(w.zh)}</div>`;
}

/* ========== PRACTICE SESSION ========== */
let SESSION = null;
function startSession(qs) {
  if (!qs.length) { toast("Nothing to practise here yet!"); return; }
  SESSION = { qs, i: 0, right: 0, wrongIds: [] };
  document.body.classList.add("in-session");
  nextQ();
}
function endSession() {
  document.body.classList.remove("in-session");
  const s = SESSION; const n = s.qs.length;
  const d = today();
  if (S.lastDay !== d) { S.streak = S.lastDay === d - 1 ? S.streak + 1 : 1; S.lastDay = d; }
  save();
  const adv = maybeAdvance();
  view.innerHTML = `<section class="hero done"><div class="big-emoji">${s.right / n >= 0.8 ? "🎉" : s.right / n >= 0.5 ? "👍" : "💪"}</div>
    <h2>${s.right} / ${n} correct</h2><p>${s.right / n >= 0.8 ? "太棒了！tài bàng le! — Excellent!" : "加油！jiāyóu! — Keep going, mistakes are how you learn."}</p>
    ${adv ? `<div class="note good">🔓 New lesson unlocked: ${lessonOf(S.lesson).label} ${esc(lessonOf(S.lesson).zh)}</div>` : ""}
    ${s.wrongIds.length ? `<p class="muted">${s.wrongIds.length} item(s) added to your Mistakes book.</p>` : ""}
    <p class="muted">🔥 ${S.streak}-day streak</p>
    <div class="row gap center"><button class="btn" id="h">Home</button>${s.wrongIds.length ? `<button class="btn ghost" id="m">Fix mistakes now</button>` : ""}</div></section>`;
  $("#h").onclick = renderHome;
  const m = $("#m"); if (m) m.onclick = () => startSession(buildSession({ mistakes: true }));
  SESSION = null;
}
function nextQ() {
  const s = SESSION;
  if (s.i >= s.qs.length) return endSession();
  const { it, type } = s.qs[s.i];
  const head = `<div class="qhead"><button class="x" id="quit" aria-label="Quit">✕</button><div class="bar qbar"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div><span class="muted small">${s.i + 1}/${s.qs.length}</span><button class="mini phon-btn" data-phon></button></div>`;
  view.innerHTML = head + `<div id="q" class="q"></div><div id="fb"></div>`;
  $("#quit").onclick = () => { document.body.classList.remove("in-session"); SESSION = null; renderHome(); toast("Saved — see you soon!"); };
  applyPhon();
  const Q = $("#q");
  (it.kind === "sent" && type === "listen" ? qListenMean : { flash: qFlash, meaning: qMeaning, listen: qListen, reverse: qReverse, speakword: qSpeak, speak: qSpeak, listenword: qListenWord, listenpick: qListenPick, dialog: qDialog, build: qBuild, fill: qFill, listenmean: qListenMean, reply: qReply, replyspeak: qReplySpeak }[type] || qMeaning)(Q, it);
  window.scrollTo(0, 0);
}
function answered(it, correct, extra = "") {
  const s = SESSION; if (!s || s.locked) return; s.locked = true;
  record(it.id, correct);
  const d = today(); S.days[d] = (S.days[d] || 0) + 1; save();
  if (correct) s.right++; else s.wrongIds.push(it.id);
  const expl = explainHTML(it);
  $("#fb").innerHTML = `<div class="fb ${correct ? "ok" : "no"}"><div class="fbh">${correct ? "✅ 對了！duì le! Correct" : "❌ Not quite — added to Mistakes"}</div>${extra}
    ${isPair(it) ? `<div class="ans"><div class="muted small">They said</div><span class="zh">${esc(it.zh)}</span> ${spk(it.zh)}${pyHTML(it.py)}<div class="en">${esc(it.en)}</div></div><div class="muted small">A good reply</div>` : ""}
    <div class="ans"><span class="zh">${esc(isPair(it) ? it.ans : it.zh)}</span> ${spk(isPair(it) ? it.ans : it.zh)}${pyHTML(isPair(it) ? it.ansPy : it.py)}<div class="en">${esc(isPair(it) ? it.ansEn : it.en)}</div></div>
    ${expl ? `<details class="why"><summary>💡 Explain</summary>${expl}</details>` : ""}
    <button class="btn big" id="next">Continue →</button></div>`;
  $("#next").onclick = () => { s.locked = false; s.i++; nextQ(); };
  $("#fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (!correct) speak(isPair(it) ? it.ans : it.zh);
}
function explainHTML(it) {
  const L = lessonOf(it.lesson); let h = "";
  if (it.note) h += `<p>${esc(it.note)}</p>`;
  if (it.kind !== "word") {
    const g = L.grammar.filter(g => g.ex.some(x => [...norm(x)].filter(c => norm(it.zh).includes(c)).length >= 3) || g.t.split(/[^一-鿿]+/).some(k => k && it.zh.includes(k)));
    g.slice(0, 2).forEach(g => h += `<p><b>${esc(g.t)}</b> — ${esc(g.en)}</p>`);
    if (it.kind === "sent") h += `<p class="muted small">Word by word: ${it.tokens.filter(t => !isP(t)).map(t => { const w = allWords().find(w => w.zh === t); return w ? `${esc(t)} = ${esc(w.en)}` : esc(t); }).join(" · ")}</p>`;
  } else {
    const ex = Object.values(ITEMS).find(i => i.kind === "sent" && i.zh.includes(it.zh));
    if (ex) h += `<p>Example: ${esc(ex.zh)} ${spk(ex.zh)}<br><span class="muted">${esc(ex.en)}</span></p>`;
  }
  h += `<p class="muted small">From ${L.label} 「${esc(L.zh)}」${it.tw ? " · 🇹🇼 everyday Taiwan usage" : ""}</p>`;
  return h;
}
function distractWords(it, n, key) {
  const pool = allWords().filter(w => w.id !== it.id && w[key] !== it[key] && w.lesson <= Math.max(S.lesson, it.lesson));
  const same = pool.filter(w => w.lesson === it.lesson);
  return pick(same.length >= n ? same : pool, n);
}
function mcq(Q, it, prompt, options, correctIdx, renderOpt) {
  Q.innerHTML = prompt + `<div class="opts">${options.map((o, k) => `<button class="opt" data-k="${k}">${renderOpt(o)}</button>`).join("")}</div>`;
  Q.querySelectorAll(".opt").forEach(b => b.onclick = e => {
    if (e.target.closest("[data-say]") || SESSION.locked) return;
    const k = +b.dataset.k; const ok = k === correctIdx;
    Q.querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === correctIdx) x.classList.add("right"); });
    if (!ok) b.classList.add("bad");
    answered(it, ok);
  });
}
function qFlash(Q, it) {
  Q.innerHTML = `<div class="qtype">🆕 New ${it.tw ? "🇹🇼 Taiwan word" : "word"} — tap the card to flip</div>
  <div class="flip" id="fc"><div class="face front"><div class="zh huge">${esc(it.zh)}</div>${pyHTML(it.py)}${spk(it.zh)} ${slowSpk(it.zh)}</div>
  <div class="face back"><div class="zh">${esc(it.zh)}</div>${pyHTML(it.py)}<div class="en big-en">${esc(it.en)}</div>${it.note ? `<div class="muted">${esc(it.note)}</div>` : ""}</div></div>
  <div class="row gap center hidden" id="rate"><button class="btn ghost" id="no">😕 Didn't know</button><button class="btn" id="yes">😀 I knew it</button></div>`;
  speak(it.zh);
  $("#fc").onclick = e => { if (e.target.closest("[data-say]")) return; $("#fc").classList.add("flipped"); $("#rate").classList.remove("hidden"); };
  $("#yes").onclick = () => { record(it.id, true); S.srs[it.id].box = 1; save(); SESSION.right++; bump(); };
  $("#no").onclick = () => { record(it.id, true); S.srs[it.id].box = 0; S.srs[it.id].due = today(); save(); SESSION.right++; bump(); };
  function bump() { const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); SESSION.i++; nextQ(); }
}
function qMeaning(Q, it) {
  const opts = shuffle([it, ...distractWords(it, 3, "en")]);
  mcq(Q, it, `<div class="qtype">What does this mean?</div><div class="prompt"><div class="zh huge">${esc(it.zh)}</div>${pyHTML(it.py)}${spk(it.zh)}</div>`, opts, opts.indexOf(it), o => esc(o.en));
}
function qListen(Q, it) {
  const opts = shuffle([it, ...distractWords(it, 3, "zh")]);
  mcq(Q, it, `<div class="qtype">🎧 Listen and choose</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => `<span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}`);
  setTimeout(() => speak(it.zh), 300);
}
function qReverse(Q, it) {
  const opts = shuffle([it, ...distractWords(it, 3, "zh")]);
  mcq(Q, it, `<div class="qtype">How do you say this in Chinese?</div><div class="prompt"><div class="en big-en">${esc(it.en)}</div></div>`, opts, opts.indexOf(it), o => `<span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}`);
}
function qListenMean(Q, it) {
  const pool = Object.values(ITEMS).filter(i => i.kind === "sent" && i.id !== it.id && i.lesson <= Math.max(S.lesson, it.lesson));
  const opts = shuffle([it, ...pick(pool.filter(i => i.lesson === it.lesson).length >= 3 ? pool.filter(i => i.lesson === it.lesson) : pool, 3)]);
  mcq(Q, it, `<div class="qtype">🎧 Listen — what does it mean?</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => esc(o.en));
  setTimeout(() => speak(it.zh), 300);
}
function qListenWord(Q, it) {
  const opts = shuffle([it, ...distractWords(it, 3, "en")]);
  mcq(Q, it, `<div class="qtype">🎧 Listen — what does this word mean?</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => esc(o.en));
  setTimeout(() => speak(it.zh), 300);
}
function qListenPick(Q, it) {
  const pool = Object.values(ITEMS).filter(i => i.kind === "sent" && i.id !== it.id && i.zh !== it.zh && i.lesson <= Math.max(S.lesson, it.lesson));
  const same = pool.filter(i => i.lesson === it.lesson);
  const opts = shuffle([it, ...pick(same.length >= 3 ? same : pool, 3)]);
  mcq(Q, it, `<div class="qtype">👂 Listen — which sentence did you hear?</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => `<span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}`);
  setTimeout(() => speak(it.zh), 300);
}
function qDialog(Q, it) {
  const pool = Object.values(ITEMS).filter(i => isPair(i) && i.id !== it.id && i.lesson <= Math.max(S.lesson, it.lesson));
  const uniq = (arr, key) => { const seen = new Set([it[key]]); return arr.filter(i => !seen.has(i[key]) && seen.add(i[key])); };
  const sameEn = uniq(shuffle(pool.filter(i => i.lesson === it.lesson)), "en");
  const mOpts = shuffle([it, ...(sameEn.length >= 3 ? sameEn : sameEn.concat(uniq(shuffle(pool), "en").filter(i => !sameEn.includes(i)))).slice(0, 3)]);
  const otherAns = uniq(shuffle(pool.filter(i => i.lesson !== it.lesson)), "ans").slice(0, 2);
  const rOpts = shuffle([{ zh: it.ans, py: it.ansPy, en: it.ansEn, ok: true }, ...otherAns.map(p => ({ zh: p.ans, py: p.ansPy, en: p.ansEn, ok: false }))]);
  Q.innerHTML = `<div class="qtype">📞 Conversation — listen, understand, reply</div>
  <div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}<div class="muted small">${it.who ? esc(it.who) + " says something to " + esc(it.ansWho) + " — you answer as " + esc(it.ansWho) : "Someone says this to you"}</div></div>
  <div class="step"><b>Step 1 of 2 · What does it mean?</b></div>
  <div class="opts" id="o1">${mOpts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.en)}</button>`).join("")}</div><div id="o2"></div>`;
  let ok1 = false;
  Q.querySelectorAll("#o1 .opt").forEach(b => b.onclick = () => {
    if (SESSION.locked || $("#o2").innerHTML) return;
    const k = +b.dataset.k, right = mOpts.indexOf(it); ok1 = k === right;
    Q.querySelectorAll("#o1 .opt").forEach((x, j) => { x.disabled = true; if (j === right) x.classList.add("right"); });
    if (!ok1) b.classList.add("bad");
    $("#o2").innerHTML = `<div class="heard"><span class="zh big-zh">${esc(it.zh)}</span>${pyHTML(it.py)}</div>
    <div class="step"><b>Step 2 of 2 · How would you reply?</b></div>
    <div class="opts">${rOpts.map((o, k) => `<button class="opt" data-r="${k}"><span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}</button>`).join("")}</div>`;
    $("#o2").querySelectorAll(".opt").forEach(c => c.onclick = () => {
      if (SESSION.locked) return;
      const r = +c.dataset.r, okR = rOpts.findIndex(o => o.ok);
      $("#o2").querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === okR) x.classList.add("right"); });
      if (r !== okR) c.classList.add("bad");
      answered(it, ok1 && r === okR, `<div class="muted small">Meaning ${ok1 ? "✅" : "❌"} · Reply ${r === okR ? "✅" : "❌"}</div>`);
    });
    $("#o2").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  setTimeout(() => speak(it.zh), 300);
}
function qBuild(Q, it) {
  const tiles = it.tokens.map((t, k) => ({ t, k })).filter(x => !isP(x.t));
  const target = tiles.map(x => x.t);
  let picked = [];
  Q.innerHTML = `<div class="qtype">🧩 Build the sentence</div><div class="prompt"><div class="en big-en">${esc(it.en)}</div></div>
  <div class="slots" id="slots"></div><div class="tiles" id="tiles"></div><div class="row gap center"><button class="btn ghost" id="clr">Clear</button><button class="btn" id="chk" disabled>Check</button></div>`;
  const pool = shuffle(tiles);
  function draw() {
    $("#slots").innerHTML = picked.length ? picked.map((x, i) => `<button class="tile-w in" data-i="${i}">${esc(x.t)}</button>`).join("") : `<span class="muted">Tap the words in order</span>`;
    $("#tiles").innerHTML = pool.map((x, i) => `<button class="tile-w ${picked.includes(x) ? "used" : ""}" data-p="${i}">${esc(x.t)}${phSmall(pyOf(x.t))}</button>`).join("");
    $("#chk").disabled = picked.length !== pool.length;
    Q.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { const x = pool[+b.dataset.p]; if (!picked.includes(x)) { picked.push(x); speak(x.t, 1); draw(); } });
    Q.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { picked.splice(+b.dataset.i, 1); draw(); });
  }
  draw();
  $("#clr").onclick = () => { picked = []; draw(); };
  $("#chk").onclick = () => {
    const ok = picked.map(x => x.t).join("") === target.join("");
    Q.querySelectorAll("button").forEach(b => b.disabled = true);
    answered(it, ok, ok ? "" : `<div class="muted">You built: ${esc(picked.map(x => x.t).join(" "))}</div>`);
  };
}
function pyOf(tok) { const w = allWords().find(w => w.zh === tok); return w ? w.py : ""; }
function qFill(Q, it) {
  const cands = it.tokens.map((t, k) => ({ t, k, w: allWords().find(w => w.zh === t) })).filter(x => x.w);
  if (!cands.length) return qBuild(Q, it);
  const c = pick(cands, 1)[0];
  const others = pick(allWords().filter(w => w.zh !== c.t && w.lesson <= Math.max(S.lesson, it.lesson) && !it.tokens.includes(w.zh) && (w.lesson === it.lesson)), 3);
  const opts = shuffle([c.w, ...others]);
  const shown = it.tokens.map((t, k) => k === c.k ? `<span class="blank">＿＿</span>` : esc(t)).join("");
  mcq(Q, it, `<div class="qtype">✏️ Fill in the blank</div><div class="prompt"><div class="zh big-zh">${shown}</div>${enHTML(it.en)}</div>`, opts, opts.indexOf(c.w), o => `<span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}`);
}
function micUI(id = "mic") {
  return SR ? `<button class="mic" id="${id}" aria-label="Speak">🎤</button><div class="muted small center" id="micMsg">Tap the mic and speak</div>`
    : `<div class="note">Your browser can't listen. Use Chrome (Android/computer) or Safari (iPhone) for speaking checks. For now, type it or check yourself.</div>`;
}
function qSpeak(Q, it) {
  Q.innerHTML = `<div class="qtype">🎤 Say it out loud</div><div class="prompt"><div class="zh big-zh">${esc(it.zh)}</div>${pyHTML(it.py)}${enHTML(it.en)}<div>${spk(it.zh)} ${slowSpk(it.zh)}</div></div>
  ${micUI()}<div id="heard"></div>
  <div class="row gap center"><button class="mini" id="skip">Can't speak now</button>${SR ? "" : `<button class="btn" id="self">I said it ✓</button>`}</div>`;
  let tries = 0;
  const skip = $("#skip"); skip.onclick = () => { SESSION.locked = false; SESSION.i++; nextQ(); };
  const self = $("#self"); if (self) self.onclick = () => answered(it, true);
  const mic = $("#mic"); if (!mic) return;
  mic.onclick = async () => {
    if (mic.classList.contains("rec")) { try { listen.current.stop(); } catch (e) {} return; }
    mic.classList.add("rec"); $("#micMsg").textContent = "Listening… speak now";
    try {
      const alts = await listen(); mic.classList.remove("rec");
      if (!alts.length) { $("#micMsg").textContent = "Didn't catch that — tap and try again"; return; }
      tries++;
      const m = bestMatch(it.zh, alts);
      const html = `<div class="heard"><div class="muted small">I heard: “${esc(m.heard)}”</div><div class="chars">${m.chars.map((c, k) => `<span class="${m.ok[k] ? "g" : "r"}">${esc(c)}</span>`).join("")}</div><div class="muted small">${Math.round(m.score * 100)}% match</div></div>`;
      if (m.score >= 0.8) { $("#heard").innerHTML = ""; answered(it, true, html); }
      else if (tries < 3) { $("#heard").innerHTML = html + `<div class="muted small center">Close! Listen again 🔊 and try once more (${3 - tries} left)</div>`; $("#micMsg").textContent = "Tap to try again"; }
      else { $("#heard").innerHTML = ""; answered(it, false, html); }
    } catch (err) {
      mic.classList.remove("rec");
      $("#micMsg").textContent = err.message === "not-allowed" ? "Microphone blocked — allow it in your browser settings" : "Mic problem (" + err.message + "). Try again or skip.";
    }
  };
}
function replyOptions(it) {
  const pool = Object.values(ITEMS).filter(i => i.kind === "reply" && i.id !== it.id && i.ans !== it.ans);
  return shuffle([{ zh: it.ans, py: it.ansPy, ok: true }, ...pick(pool, 2).map(p => ({ zh: p.ans, py: p.ansPy, ok: false }))]);
}
function qReply(Q, it) {
  const opts = replyOptions(it);
  mcq(Q, it, `<div class="qtype">💬 Someone says this to you. Best reply?</div><div class="prompt bubble"><div class="zh big-zh">${esc(it.zh)}</div>${spk(it.zh)}${pyHTML(it.py)}${enHTML(it.en)}</div>`, opts, opts.findIndex(o => o.ok), o => `<span class="zh">${esc(o.zh)}</span>${phSmall(o.py)}`);
  setTimeout(() => speak(it.zh), 300);
}
function qReplySpeak(Q, it) {
  if (!SR) return qReply(Q, it);
  Q.innerHTML = `<div class="qtype">💬 Answer out loud</div><div class="prompt bubble"><div class="zh big-zh">${esc(it.zh)}</div>${spk(it.zh)}${pyHTML(it.py)}${enHTML(it.en)}</div>
  ${micUI()}<div id="heard"></div><div class="row gap center"><button class="mini" id="hint">💡 Hint</button><button class="mini" id="skip">Can't speak now</button></div><div id="hintBox"></div>`;
  setTimeout(() => speak(it.zh), 300);
  $("#hint").onclick = () => $("#hintBox").innerHTML = `<div class="note">Try: <span class="zh">${esc(it.ans)}</span> ${spk(it.ans)}${pyHTML(it.ansPy)}</div>`;
  $("#skip").onclick = () => { SESSION.locked = false; SESSION.i++; nextQ(); };
  let tries = 0; const mic = $("#mic");
  mic.onclick = async () => {
    if (mic.classList.contains("rec")) { try { listen.current.stop(); } catch (e) {} return; }
    mic.classList.add("rec"); $("#micMsg").textContent = "Listening…";
    try {
      const alts = await listen(); mic.classList.remove("rec");
      if (!alts.length) { $("#micMsg").textContent = "Didn't catch that — try again"; return; }
      tries++;
      const ok = matchExpect(it.expect, alts);
      const html = `<div class="heard"><div class="muted small">I heard: “${esc(alts[0])}”</div></div>`;
      if (ok) answered(it, true, html);
      else if (tries < 3) { $("#heard").innerHTML = html + `<div class="muted small center">Hmm, that doesn't answer the question yet. Tap 💡 Hint and try again.</div>`; }
      else answered(it, false, html);
    } catch (err) { mic.classList.remove("rec"); $("#micMsg").textContent = "Mic problem (" + err.message + ")."; }
  };
}

/* ========== TALK (role-play) ========== */
// the learner asked 小美 a question back (嗎/呢/什麼/哪… or a question mark)
const ASKS = /[嗎呢？?]|什麼|哪|誰|怎麼|幾點|幾歲|多少錢|為什麼|是不是|有沒有|要不要|對不對|好不好/;
function renderTalk(lid) {
  setTab("talk");
  if (!lid) {
    view.innerHTML = `<h2>Talk 🗣️</h2><p class="muted">Have a short conversation with 小美 Xiaomei. She speaks, you answer out loud (or type). She'll understand any answer that fits — it doesn't have to match the hint exactly.</p>` +
      ALL.map(L => `${L.num === 1 && !L.track ? `<h3>📘 Book ${L.book}</h3>` : ""}${L.track && (L.num === 1) ? `<h3>${TRACKS[L.track].icon} ${TRACKS[L.track].name}</h3>` : ""}<button class="card lrow" data-t="${L.id}"><div class="num">${L.num}</div><div class="lmain"><div class="lt2">${esc(L.zh)}</div><div class="muted small">${esc(L.roleplay.map(r => r.npc.split(";")[2]).filter(Boolean)[0] || L.en)}</div></div><div class="chev">›</div></button>`).join("");
    view.querySelectorAll("[data-t]").forEach(b => b.onclick = () => renderTalk(+b.dataset.t));
    return;
  }
  const L = lessonOf(lid); let step = 0, tries = 0;
  view.innerHTML = `<button class="back" id="back">‹ Talk</button><h2>Chat with 小美 · ${L.label}</h2>
  <div class="chat" id="chat"></div>
  <div class="composer" id="comp">
    ${SR ? `<button class="mic small-mic" id="mic">🎤</button>` : ""}
    <input id="txt" placeholder="${SR ? "or type in Chinese…" : "Type your answer in Chinese…"}" autocomplete="off">
    <button class="btn" id="send">Send</button>
  </div>
  <div class="row gap center"><button class="mini" id="hint">💡 Hint</button><button class="mini" id="restart">↺ Restart</button></div><div id="hintBox"></div>`;
  $("#back").onclick = () => renderTalk();
  const chat = $("#chat");
  const bubble = (who, zh, py, en, extra = "") => {
    const d = document.createElement("div"); d.className = "msg " + who;
    d.innerHTML = `<div class="zh">${esc(zh)} ${who === "npc" && zh ? spk(zh) : ""}</div>${pyHTML(py)}${enHTML(en)}${extra}`;
    chat.appendChild(d); d.scrollIntoView({ behavior: "smooth", block: "end" });
  };
  function npcTurn() {
    $("#hintBox").innerHTML = "";
    if (step >= L.roleplay.length) {
      bubble("npc", "你說得很好！下次見！", "nǐ shuō de hěn hǎo! xià cì jiàn!", "You did great! See you next time!");
      speak("你說得很好！下次見！");
      $("#comp").classList.add("hidden");
      return;
    }
    const [zh, py, en] = L.roleplay[step].npc.split(";");
    bubble("npc", zh, py, en); if (zh && !zh.startsWith("（")) speak(zh);
    tries = 0;
  }
  function userSaid(alts, typed) {
    const r = L.roleplay[step];
    bubble("me", alts[0], "", typed ? "" : "(heard by mic)");
    const id = "r" + L.id + "-" + step;
    const hit = list => (list || []).find(x => matchExpect(x.if, alts));
    if (matchExpect(r.expect, alts) || hit(r.reacts)) { // an answer she has a reaction for counts as understood too
      if (ITEMS[id]) record(id, true);
      // 小美 reacts to WHAT was said: a matching `reacts` entry (e.g. yes / no / a preference) beats the default `ok`,
      // and if the learner asked something back she answers it (`qa`), or admits she doesn't know.
      const found = list => (list || []).find(x => matchExpect(x.if, alts));
      const react = found(r.reacts);
      const asked = alts.some(a => ASKS.test(a));
      const ans = asked ? found(r.qa) : null;
      const lines = [];
      const [oz, op, oe] = (react ? react.say : r.ok).split(";");
      let name = ""; const m = norm(alts[0]).match(/我叫(.{1,4})/); if (step === 1 && L.id === 1 && m) name = m[1] + "，";
      if (oz) lines.push([name + oz, op || "", oe || ""]);
      // skip an answer that only repeats what the reaction already said (我也沒有哥哥。/ 我沒有哥哥。)
      const same = (a, b) => { const x = [...norm(a)]; return x.length && x.filter(c => norm(b).includes(c)).length / x.length >= 0.75; };
      if (ans) { if (!(lines.length && same(ans.say.split(";")[0], lines[0][0]))) lines.push(ans.say.split(";")); }
      else if (asked) lines.push(["嗯……這個我也不太清楚耶！", "ǹg…… zhège wǒ yě bú tài qīngchǔ ye!", "Hmm… I'm not really sure about that one!"]);
      (async () => {
        for (const [z, p, e] of lines) { bubble("npc", z, p, e); if (p) await Promise.race([speak(z), new Promise(r => setTimeout(r, 1500 + 400 * z.length))]); }
        step++; setTimeout(npcTurn, 900);
      })();
    } else {
      tries++;
      if (tries >= 2) { if (ITEMS[id]) record(id, false); showHint(); }
      const t = "嗯？可以再說一次嗎？";
      bubble("npc", t, "ǹg? kěyǐ zài shuō yí cì ma?", "Hmm? Could you say that again?"); speak(t);
    }
  }
  function showHint() {
    const [hz, hp, he] = L.roleplay[step].hint.split(";");
    $("#hintBox").innerHTML = `<div class="note">Try: <span class="zh">${esc(hz)}</span> ${spk(hz.split(" / ")[0])}${pyHTML(hp)}${enHTML(he)}</div>`;
  }
  $("#hint").onclick = showHint;
  $("#restart").onclick = () => renderTalk(lid);
  $("#send").onclick = () => { const v = $("#txt").value.trim(); if (!v) return; $("#txt").value = ""; userSaid([v], true); };
  $("#txt").onkeydown = e => { if (e.key === "Enter") $("#send").click(); };
  const mic = $("#mic");
  if (mic) mic.onclick = async () => {
    if (mic.classList.contains("rec")) { try { listen.current.stop(); } catch (e) {} return; }
    mic.classList.add("rec");
    try { const alts = await listen(); mic.classList.remove("rec"); if (alts.length) userSaid(alts, false); else toast("Didn't catch that — try again"); }
    catch (err) { mic.classList.remove("rec"); toast(err.message === "not-allowed" ? "Please allow the microphone" : "Mic problem: " + err.message); }
  };
  npcTurn();
}

/* ========== MISTAKES ========== */
function renderMistakes() {
  setTab("mistakes");
  const ids = Object.keys(S.wrong).sort((a, b) => (S.wrong[b].at || 0) - (S.wrong[a].at || 0));
  view.innerHTML = `<h2>Mistakes book 📕</h2><p class="muted">Items leave this book after you get them right twice in a row.</p>
  ${ids.length ? `<button class="btn big" id="pm">Practise my ${ids.length} mistake${ids.length > 1 ? "s" : ""}</button>` : `<div class="card center">No mistakes right now. 太棒了！🎉</div>`}
  <div class="wlist">${ids.map(id => { const it = ITEMS[id]; if (!it) return ""; const z = isPair(it) ? it.zh + " → " + it.ans : it.zh; return `<div class="wrow"><div class="lmain"><span class="zh">${esc(z)}</span>${pyHTML(isPair(it) ? it.ansPy : it.py)}<div class="en">${esc(isPair(it) ? it.ansEn : it.en)}</div><div class="muted small">Missed ${S.wrong[id].n}× · right in a row: ${S.wrong[id].streak}/2 · ${lessonOf(it.lesson).label}</div></div>${spk(isPair(it) ? it.ans : it.zh)}</div>`; }).join("")}</div>`;
  const pm = $("#pm"); if (pm) pm.onclick = () => startSession(buildSession({ mistakes: true }));
}

/* ========== ASK (search + explanations) ========== */
function renderAsk() {
  setTab("ask");
  view.innerHTML = `<h2>Ask ❓</h2><p class="muted">Look up any word or sentence from your lessons (English, pinyin or Chinese), or read the explanations below.</p>
  <input class="search" id="sq" placeholder="e.g. birthday, xihuan, 喜歡, how many…" autocomplete="off"><div id="sr"></div>
  <h3>Common questions</h3>${FAQ.map(([q, a]) => `<details class="card faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
  <h3>All grammar points</h3>${ALL.map(L => L.grammar.map(g => `<details class="card faq"><summary><span class="tag">${L.tag}</span> ${esc(g.t)}</summary><p>${esc(g.en)}</p>${g.ex.map(x => `<div class="ex">${esc(x)} ${spk(x)}</div>`).join("")}</details>`).join("")).join("")}`;
  const strip = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "").toLowerCase();
  $("#sq").oninput = e => {
    const q = e.target.value.trim(); if (!q) { $("#sr").innerHTML = ""; return; }
    const qs = strip(q);
    const hits = Object.values(ITEMS).filter(i => (i.kind === "word" || i.kind === "sent") && (i.zh.includes(q) || strip(i.py || "").includes(qs) || (i.en || "").toLowerCase().includes(q.toLowerCase()))).slice(0, 25);
    $("#sr").innerHTML = hits.length ? `<div class="wlist">${hits.map(h => `<div class="wrow"><div class="lmain"><span class="zh">${esc(h.zh)}</span>${pyHTML(h.py)}<div class="en">${esc(h.en)}</div>${h.note ? `<div class="muted small">${esc(h.note)}</div>` : ""}<div class="muted small">${lessonOf(h.lesson).label}${h.tw ? " · 🇹🇼" : ""}</div></div>${spk(h.zh)}</div>`).join("")}</div>`
      : `<div class="card muted">Not in your lessons yet. Try another word, or ask your Chinese-speaking friend 😊</div>`;
  };
}

/* ========== SETTINGS ========== */
function renderSettings() {
  setTab("");
  view.innerHTML = `<button class="back" id="back">‹ Back</button><h2>Settings ⚙️</h2>
  ${lookCard()}
  <div class="card set"><label>Your name <input id="nm" value="${esc(S.name)}" placeholder="optional"></label>
  <label>Questions per day <select id="gl">${[20, 25, 30].map(n => `<option ${S.goal === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <label>Pronunciation guide <select id="ph">${PHON.map(p => `<option value="${p}" ${S.phon === p ? "selected" : ""}>${{ pinyin: "Pinyin", zhuyin: "Zhuyin 注音符號", both: "Pinyin + Zhuyin", none: "None" }[p]}</option>`).join("")}</select></label>
  <label class="chk"><input type="checkbox" id="en" ${S.english ? "checked" : ""}> Show English translations</label>
  <label>Speech speed <input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="${S.rate}"></label>
  <label>Voice <select id="vc">${VOICES.length ? VOICES.map(v => `<option value="${esc(v.name)}" ${S.voice === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") : `<option>Default</option>`}</select></label>
  <button class="mini" id="test">🔊 Test voice</button>
  ${VOICES.some(v => /zh[-_]TW/i.test(v.lang)) ? "" : `<p class="muted small">No Taiwan (zh-TW) voice found on this device. On iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese (Taiwan). On Android: install Google “Chinese (Taiwan)” voice data.</p>`}
  <p class="muted small">Speaking checks: ${SR ? "✅ supported in this browser" : "❌ not supported here — use Chrome or Safari"}</p></div>
  ${accountCard()}
  <div class="card set"><b>Move progress between devices</b>
  <button class="btn ghost" id="cp">Copy progress code</button>
  <textarea id="code" placeholder="Paste a progress code here"></textarea><button class="btn ghost" id="ps">Load pasted code</button></div>
  <div class="card set"><b>Lessons</b><label>Unlock up to lesson <select id="ul">${LESSONS.map(L => `<option value="${L.id}" ${S.lesson === L.id ? "selected" : ""}>${L.label} ${esc(L.zh)}</option>`).join("")}</select></label>
  <button class="mini danger" id="rs">Reset all progress</button></div>
  <p class="muted small">Lesson content adapted from 《學華語向前走》第一至三冊, © 僑務委員會 (OCAC, Taiwan), used under its open licence. Audio uses your device's Taiwan Mandarin voice.</p>`;
  $("#back").onclick = renderHome;
  wireLook(() => { const y = window.scrollY; renderSettings(); window.scrollTo(0, y); });
  wireAccount();
  $("#nm").onchange = e => { S.name = e.target.value.trim(); save(); };
  $("#gl").onchange = e => { S.goal = +e.target.value; save(); };
  $("#ph").onchange = e => { S.phon = e.target.value; save(); applyPhon(); };
  $("#en").onchange = e => { S.english = e.target.checked; save(); };
  $("#rt").onchange = e => { S.rate = +e.target.value; save(); };
  $("#vc").onchange = e => { S.voice = e.target.value; save(); };
  $("#test").onclick = () => speak("你好！我是你的華語老師。歡迎來臺灣！");
  $("#ul").onchange = e => { S.lesson = +e.target.value; save(); toast("Current: " + lessonOf(S.lesson).label); };
  $("#cp").onclick = async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    try { await navigator.clipboard.writeText(code); toast("Copied! Paste it on your other device."); } catch (e) { $("#code").value = code; toast("Select and copy the code below"); }
  };
  $("#ps").onclick = () => {
    try { const o = JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim())))); S = Object.assign(defaultState(), o); save(); toast("Progress loaded ✅"); renderHome(); }
    catch (e) { toast("That code doesn't look right"); }
  };
  $("#rs").onclick = e => { const b = e.target; if (b.dataset.sure) { S = defaultState(); save(); renderHome(); toast("Progress reset"); } else { b.dataset.sure = 1; b.textContent = "Tap again to confirm reset"; } };
}

/* ========== MEMBERSHIP 會員 ========== */
function accountCard() {
  const st = MEMBER.status;
  if (st === "free") return "";
  return `<div class="card set"><b>Account 會員帳號</b><div class="acct"><span class="muted small">${MEMBER.email ? "Signed in as " + esc(MEMBER.email) : "Not signed in"} · ${{ member: "✅ Member", pending: "⏳ Not on the members list yet", guest: "Free lessons", offline: "⚠️ Couldn't reach the server" }[st] || ""}</span>
    ${MEMBER.email ? `<button class="mini" id="so">Sign out</button>` : `<button class="mini" id="si">Sign in with Google</button>`}</div>${st === "member" ? "" : `<button class="mini" id="jn">🔐 About membership</button>`}</div>`;
}
function wireAccount() {
  const si = $("#si"), so = $("#so"), jn = $("#jn");
  if (si) si.onclick = () => memberSignIn();
  if (so) so.onclick = () => memberSignOut();
  if (jn) jn.onclick = () => renderJoin();
}
function renderJoin(id) {
  setTab("lessons");
  const L = id ? lockedOf(id) || lessonOf(id) : null, st = MEMBER.status, c = window.JOIN_CONTACT || {};
  const contact = [c.email ? `✉️ <a href="mailto:${esc(c.email)}?subject=${encodeURIComponent("Step-by-Step Mandarin membership")}">${esc(c.email)}</a>` : "", c.line ? `LINE ID: <b>${esc(c.line)}</b>` : "", c.page ? `<a href="${esc(c.page)}" target="_blank" rel="noopener">More about membership</a>` : ""].filter(Boolean).join("<br>");
  view.innerHTML = `<button class="back" id="back">‹ Lessons</button>
  ${L ? `<div class="tag">🔐 Members only</div><h2 class="zh-h">${esc(L.zh)}</h2>${pyHTML(L.py)}<p class="en">${esc(L.en)}</p>` : `<h2>🔐 Membership 會員</h2>`}
  <div class="card join">
    <p><b>Free:</b> the first 3 lessons of every section — Textbook, Taiwan Life, Easy News and weekly news.<br><b>Members:</b> all ${LESSONS.length + EXTRAS.length + LOCKED.length} lessons, with new weekly news every week.</p>
    ${st === "free" || st === "offline" ? `<p class="muted small">${st === "offline" ? "Couldn't reach the members server — check your connection and reload." : "Sign-in isn't switched on yet."}</p>`
      : st === "pending" ? `<div class="note">You're signed in as <b>${esc(MEMBER.email)}</b>, but this account isn't on the members list yet. Once your teacher adds it, reload this page.</div><button class="mini" id="so">Use a different Google account</button>`
      : st === "member" ? `<div class="note good">✅ You're a member.</div>`
      : `<p>Already a member? Sign in with the Google account you gave your teacher.</p><button class="btn" id="si">Sign in with Google</button>`}
    <h3>How to join</h3>
    <p class="small">Contact Teacher Tina with the Gmail address you'd like to use. After payment, she adds it to the members list and every lesson unlocks when you sign in.</p>
    ${contact ? `<p class="small">${contact}</p>` : ""}
  </div>
  <p class="muted small">Your practice progress is saved on this device and is kept when you become a member.</p>`;
  $("#back").onclick = () => renderLessons();
  wireAccount();
  if (MEMBER.status === "pending") { const so = $("#so"); so.onclick = async () => { await FB.auth.signOut(); memberSignIn(); }; }
}

/* ========== READ-ALONG 課文朗讀 ========== */
function renderReadAlong(id, role = "") {
  setTab("lessons");
  const L = lessonOf(id);
  const who = [...new Set(L.dialogue.map(d => d[0]))];
  const mine = i => !role || L.dialogue[i][0] === role;
  const scores = {};
  let cur = -1, running = false;
  view.innerHTML = `<button class="back" id="back">‹ ${esc(L.zh)}</button>
  <h2>🎙️ Read-along ${L.track === "news" ? "新聞朗讀" : "課文朗讀"}</h2>
  <p class="muted">Listen to each line, then tap 🎤 and read it aloud. Characters turn <span class="g">green</span> when heard correctly and <span class="r">red</span> when missed.${role ? "" : " Pick a character to act out a part — 小美's voice reads the other lines for you."}</p>
  ${SR ? "" : `<div class="note">Speech checking isn't supported in this browser (try Chrome or Safari). You can still listen and read along, then tap ✓.</div>`}
  <div class="chips">${["", ...who].map(w => `<button class="chip ${w === role ? "on" : ""}" data-role="${esc(w)}">${w ? (w === "主播" ? "I'm the newsreader 主播" : "I'm " + esc(w)) : "All lines"}</button>`).join("")}</div>
  <div class="row gap"><button class="btn" id="start">▶ ${role ? "Start the scene" : "Start from the top"}</button></div>
  <div class="dlg ra">${L.dialogue.map(([w, zh, py, en], i) => `<div class="line ra-line ${mine(i) ? "mine" : "theirs"}" id="ra${i}"><div class="who">${esc(w)}</div><div class="lmain">
    <div class="zh ra-zh" id="raz${i}">${esc(zh)}</div>${pyHTML(py)}${enHTML(en)}
    <div class="row gap ra-btns">${spk(zh)} ${slowSpk(zh)}${mine(i) ? (SR ? `<button class="mic small-mic" data-mic="${i}" aria-label="Read aloud">🎤</button>` : `<button class="mini" data-self="${i}">✓ I read it</button>`) : ""}<span class="badge" id="rab${i}"></span></div>
    <div class="muted small" id="rah${i}"></div></div></div>`).join("")}</div>
  <div id="raSum"></div>`;
  const root = view.firstElementChild;
  $("#back").onclick = () => { running = false; renderLesson(id); };
  view.querySelectorAll("[data-role]").forEach(b => b.onclick = () => { speechSynthesis && speechSynthesis.cancel(); renderReadAlong(id, b.dataset.role); });
  const mark = i => { view.querySelectorAll(".ra-line").forEach(x => x.classList.remove("cur")); const el = $("#ra" + i); if (el) { el.classList.add("cur"); el.scrollIntoView({ behavior: "smooth", block: "center" }); } };
  function summary() {
    const ks = Object.keys(scores).map(Number), need = L.dialogue.map((_, i) => i).filter(mine);
    if (!ks.length) return;
    const avg = Math.round(ks.reduce((s, k) => s + scores[k], 0) / ks.length);
    const weak = ks.filter(k => scores[k] < 80).sort((a, b) => a - b);
    $("#raSum").innerHTML = `<div class="card center"><b>${ks.length}/${need.length} lines read · average ${avg}%</b><br>${ks.length >= need.length ? (avg >= 85 ? "太棒了！tài bàng le! — Lovely reading!" : "加油！Try the red characters again.") : ""}
      ${weak.length ? `<div class="muted small">Worth another go: ${weak.map(k => "line " + (k + 1)).join(", ")}</div>` : ""}</div>`;
  }
  async function playFrom(i) {
    running = true;
    for (; i < L.dialogue.length && running; i++) {
      if (!document.contains(root)) { running = false; return; }
      cur = i; mark(i);
      if (mine(i) && role) { $("#rah" + i).textContent = SR ? "Your line — tap 🎤 and read it" : "Your line — read it aloud, then tap ✓"; return; }
      await speak(L.dialogue[i][1]);
      if (!role) { $("#rah" + i).textContent = SR ? "Now you — tap 🎤 and read it" : "Now you — read it aloud, then tap ✓"; return; }
    }
    running = false; cur = -1; summary();
  }
  function done(i, score, heard) {
    scores[i] = score; const d = today(); S.days[d] = (S.days[d] || 0) + 1; save();
    $("#rab" + i).textContent = score + "%"; $("#rab" + i).className = "badge " + (score >= 80 ? "good" : "low");
    summary();
    if (running && cur === i) setTimeout(() => { if (document.contains(root)) playFrom(i + 1); }, score >= 80 ? 900 : 2200);
  }
  $("#start").onclick = () => { Object.keys(scores).forEach(k => delete scores[k]); playFrom(0); };
  view.querySelectorAll("[data-self]").forEach(b => b.onclick = () => { const i = +b.dataset.self; $("#rah" + i).textContent = ""; done(i, 100); });
  view.querySelectorAll("[data-mic]").forEach(mic => mic.onclick = async () => {
    const i = +mic.dataset.mic; const zh = L.dialogue[i][1];
    if (mic.classList.contains("rec")) { try { listen.current.stop(); } catch (e) {} return; }
    if (!running) { cur = i; mark(i); }
    mic.classList.add("rec"); $("#rah" + i).textContent = "Listening… read the line now";
    try {
      const alts = await listen(); mic.classList.remove("rec");
      if (!alts.length) { $("#rah" + i).textContent = "Didn't catch that — tap 🎤 and try again"; return; }
      const m = bestMatch(zh, alts);
      // colour each character of the original line (punctuation stays neutral)
      let k = 0;
      $("#raz" + i).innerHTML = /\d/.test(zh) ? m.chars.map((c, j) => `<span class="${m.ok[j] ? "g" : "r"}">${esc(c)}</span>`).join("") : zh.split("").map(c => norm(c) ? `<span class="${m.ok[k++] ? "g" : "r"}">${esc(c)}</span>` : esc(c)).join("");
      const sc = Math.round(m.score * 100);
      $("#rah" + i).textContent = `I heard: “${m.heard}”` + (sc < 80 ? " — listen 🔊 and try again" : "");
      done(i, sc, m.heard);
    } catch (err) {
      mic.classList.remove("rec");
      $("#rah" + i).textContent = err.message === "not-allowed" ? "Microphone blocked — allow it in your browser settings" : "Mic problem (" + err.message + "). Try again.";
    }
  });
}

/* ========== Router ========== */
function route(name) {
  SESSION = null; document.body.classList.remove("in-session");
  ({ home: renderHome, lessons: renderLessons, talk: () => renderTalk(), mistakes: renderMistakes, ask: renderAsk, settings: renderSettings }[name] || renderHome)();
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => route(b.dataset.tab));
$("#gear").onclick = () => route("settings");
$("#aa").onclick = () => { route("settings"); const c = $("#lookCard"); if (c) c.scrollIntoView({ block: "start" }); };
applyLook();
applyPhon();
renderHome();
