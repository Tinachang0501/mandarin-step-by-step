"use strict";
/* ========== Utilities ========== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const PUNCT = /[，。！？、：；「」（）()!?,.\s~～…]/g;
const isP = t => /^[，。！？、：；「」（）()!?,.\s~～…]+$/.test(t);
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

/* ========== Build item bank ========== */
const ITEMS = {};
const BY_LESSON = {};
LESSONS.forEach(L => {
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
});
const allWords = () => Object.values(ITEMS).filter(i => i.kind === "word");
const lessonOf = id => LESSONS.find(L => L.id === id);

/* ========== State ========== */
const KEY = "huayu-forward-v1";
const defaultState = () => ({ lesson: 1, goal: 25, pinyin: true, english: true, rate: 0.85, voice: "", srs: {}, wrong: {}, days: {}, streak: 0, lastDay: 0, name: "" });
let S;
try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = defaultState(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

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
  if (S.lesson < LESSONS.length && lessonProgress(S.lesson) >= 70) { S.lesson++; save(); return true; }
  return false;
}

/* ========== Session builder ========== */
const GAMES = [
  { id: "cards", icon: "🃏", name: "Flashcards", desc: "Flip & learn words", kinds: ["word"], types: ["flash"] },
  { id: "listen", icon: "🎧", name: "Listening", desc: "Hear it, pick it", kinds: ["word", "sent"], types: ["listen", "listenmean"] },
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
    return pick(["meaning", "listen", "reverse", "speakword", "meaning", "listen"], 1)[0];
  }
  if (it.kind === "sent") {
    if (!seen) return pick(["build", "listenmean"], 1)[0];
    return pick(["build", "fill", "speak", "listenmean", "speak"], 1)[0];
  }
  return pick(["reply", "replyspeak"], 1)[0];
}
function buildSession(opts = {}) {
  const N = opts.n || S.goal; const d = today(); const out = []; const used = new Set();
  const add = (it, type) => { if (!it || used.has(it.id) || out.length >= N) return; used.add(it.id); out.push({ it, type: type || questionFor(it) }); };
  if (opts.game) {
    const g = GAMES.find(g => g.id === opts.game);
    const pool = Object.values(ITEMS).filter(i => i.lesson <= S.lesson && g.kinds.includes(i.kind));
    const seenFirst = pool.filter(i => S.srs[i.id]), fresh = pool.filter(i => !S.srs[i.id]);
    shuffle(seenFirst).concat(shuffle(fresh)).slice(0, opts.n || 12).forEach(i => add(i, pick(g.types, 1)[0]));
    return shuffle(out);
  }
  if (opts.mistakes) {
    shuffle(Object.keys(S.wrong)).forEach(id => add(ITEMS[id]));
    return out;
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
  const unlocked = Object.values(ITEMS).filter(i => i.lesson <= S.lesson);
  shuffle(unlocked.filter(i => S.srs[i.id] && S.srs[i.id].due <= d)).slice(0, Math.round(N * 0.35)).forEach(i => add(i));
  // 3) new items from current lesson (words first, then sentences, then replies)
  const cur = BY_LESSON[S.lesson];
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
function pyHTML(py) { return S.pinyin && py ? `<div class="py">${esc(py)}</div>` : ""; }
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
  const L = lessonOf(S.lesson); const mist = Object.keys(S.wrong).length;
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
    <div class="tag">Current: ${L.label} · ${L.id}/${LESSONS.length}</div>
    <div class="lt">${esc(L.zh)}</div>${pyHTML(L.py)}<div class="en">${esc(L.en)}</div>
    <div class="bar"><i style="width:${lessonProgress(L.id)}%"></i></div><div class="muted small">${lessonProgress(L.id)}% learned · next lesson unlocks at 70%</div>
  </section>
  <h3>🎮 Games — pick one</h3>
  <div class="grid2">${GAMES.map(g => `<button class="tile" data-game="${g.id}">${g.icon}<b>${g.name}</b><span>${g.desc}</span></button>`).join("")}
    <button class="tile" data-go="talk">🗣️<b>Talk</b><span>Role-play a real chat</span></button>
    <button class="tile" data-go="mistakes">📕<b>Mistakes</b><span>${mist} to fix</span></button>
  </div>`;
  $("#go").onclick = () => startSession(buildSession());
  $("#curLesson").onclick = () => renderLesson(L.id);
  view.querySelectorAll("[data-go]").forEach(b => b.onclick = () => route(b.dataset.go));
  view.querySelectorAll("[data-game]").forEach(b => b.onclick = () => startSession(buildSession({ game: b.dataset.game })));
}

/* ========== LESSONS ========== */
function renderLessons() {
  setTab("lessons");
  view.innerHTML = `<h2>Lessons</h2><p class="muted">From 《學華語向前走》Books 1–${Math.max(...LESSONS.map(L => L.book))} (${LESSONS.length} lessons), with 🇹🇼 everyday Taiwan extras for adults.</p>` +
    LESSONS.map(L => `${L.num === 1 ? `<h3>📘 Book ${L.book} 第${"一二三四五六七八九十"[L.book - 1] || L.book}冊</h3>` : ""}<button class="card lrow ${L.id > S.lesson ? "locked" : ""}" data-l="${L.id}">
      <div class="num">${L.num}</div><div class="lmain"><div class="lt2">${esc(L.zh)}</div><div class="muted small">${esc(L.en)}</div>
      <div class="bar sm"><i style="width:${lessonProgress(L.id)}%"></i></div></div><div class="chev">${L.id > S.lesson ? "🔒" : "›"}</div></button>`).join("");
  view.querySelectorAll("[data-l]").forEach(b => b.onclick = () => renderLesson(+b.dataset.l));
}
function renderLesson(id) {
  setTab("lessons");
  const L = lessonOf(id);
  const words = BY_LESSON[id].filter(i => i.kind === "word");
  view.innerHTML = `
  <button class="back" id="back">‹ Lessons</button>
  <div class="tag">${L.label}</div><h2 class="zh-h">${esc(L.zh)}</h2>${pyHTML(L.py)}<p class="en">${esc(L.en)} — <i>${esc(L.goal)}</i></p>
  ${id > S.lesson ? `<div class="note">🔒 This lesson unlocks when the previous one reaches 70%. You can still look and practise.</div>` : ""}
  <div class="row gap"><button class="btn" id="pl">Practise this lesson</button><button class="btn ghost" id="rp">🗣️ Role-play</button></div>
  <h3>Dialogue <button class="mini" id="playAll">▶ Play all</button></h3>
  <div class="dlg">${L.dialogue.map(([who, zh, py, en]) => `<div class="line"><div class="who">${esc(who)}</div><div class="lmain"><div class="zh">${esc(zh)} ${spk(zh)}</div>${pyHTML(py)}${enHTML(en)}</div></div>`).join("")}</div>
  <h3>Words</h3>
  <div class="wlist">${words.filter(w => !w.tw).map(wordRow).join("")}</div>
  <h3>🇹🇼 How people really say it in Taiwan</h3>
  <div class="wlist">${words.filter(w => w.tw).map(wordRow).join("")}</div>
  <h3>Grammar in plain English</h3>
  ${L.grammar.map(g => `<div class="card gram"><b>${esc(g.t)}</b><p>${esc(g.en)}</p>${g.ex.map(x => `<div class="ex">${esc(x)} ${spk(x)}</div>`).join("")}</div>`).join("")}`;
  $("#back").onclick = renderLessons;
  $("#pl").onclick = () => startSession(buildSession({ lesson: id, n: Math.min(30, BY_LESSON[id].length) }));
  $("#rp").onclick = () => renderTalk(id);
  $("#playAll").onclick = async () => { for (const [, zh] of L.dialogue) await speak(zh); };
}
function wordRow(w) {
  return `<div class="wrow"><div class="lmain"><span class="zh">${esc(w.zh)}</span> <span class="pyi">${S.pinyin ? esc(w.py) : ""}</span><div class="en">${esc(w.en)}</div>${w.note ? `<div class="muted small">${esc(w.note)}</div>` : ""}</div>${spk(w.zh)}</div>`;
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
  const head = `<div class="qhead"><button class="x" id="quit" aria-label="Quit">✕</button><div class="bar qbar"><i style="width:${(s.i / s.qs.length) * 100}%"></i></div><span class="muted small">${s.i + 1}/${s.qs.length}</span></div>`;
  view.innerHTML = head + `<div id="q" class="q"></div><div id="fb"></div>`;
  $("#quit").onclick = () => { document.body.classList.remove("in-session"); SESSION = null; renderHome(); toast("Saved — see you soon!"); };
  const Q = $("#q");
  (it.kind === "sent" && type === "listen" ? qListenMean : { flash: qFlash, meaning: qMeaning, listen: qListen, reverse: qReverse, speakword: qSpeak, speak: qSpeak, build: qBuild, fill: qFill, listenmean: qListenMean, reply: qReply, replyspeak: qReplySpeak }[type] || qMeaning)(Q, it);
  window.scrollTo(0, 0);
}
function answered(it, correct, extra = "") {
  const s = SESSION; if (!s || s.locked) return; s.locked = true;
  record(it.id, correct);
  const d = today(); S.days[d] = (S.days[d] || 0) + 1; save();
  if (correct) s.right++; else s.wrongIds.push(it.id);
  const expl = explainHTML(it);
  $("#fb").innerHTML = `<div class="fb ${correct ? "ok" : "no"}"><div class="fbh">${correct ? "✅ 對了！duì le! Correct" : "❌ Not quite — added to Mistakes"}</div>${extra}
    <div class="ans"><span class="zh">${esc(it.kind === "reply" ? it.ans : it.zh)}</span> ${spk(it.kind === "reply" ? it.ans : it.zh)}${pyHTML(it.kind === "reply" ? it.ansPy : it.py)}<div class="en">${esc(it.kind === "reply" ? it.ansEn : it.en)}</div></div>
    ${expl ? `<details class="why"><summary>💡 Explain</summary>${expl}</details>` : ""}
    <button class="btn big" id="next">Continue →</button></div>`;
  $("#next").onclick = () => { s.locked = false; s.i++; nextQ(); };
  $("#fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (!correct) speak(it.kind === "reply" ? it.ans : it.zh);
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
  mcq(Q, it, `<div class="qtype">🎧 Listen and choose</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => `<span class="zh">${esc(o.zh)}</span>${S.pinyin ? `<small>${esc(o.py)}</small>` : ""}`);
  setTimeout(() => speak(it.zh), 300);
}
function qReverse(Q, it) {
  const opts = shuffle([it, ...distractWords(it, 3, "zh")]);
  mcq(Q, it, `<div class="qtype">How do you say this in Chinese?</div><div class="prompt"><div class="en big-en">${esc(it.en)}</div></div>`, opts, opts.indexOf(it), o => `<span class="zh">${esc(o.zh)}</span>${S.pinyin ? `<small>${esc(o.py)}</small>` : ""}`);
}
function qListenMean(Q, it) {
  const pool = Object.values(ITEMS).filter(i => i.kind === "sent" && i.id !== it.id && i.lesson <= Math.max(S.lesson, it.lesson));
  const opts = shuffle([it, ...pick(pool.filter(i => i.lesson === it.lesson).length >= 3 ? pool.filter(i => i.lesson === it.lesson) : pool, 3)]);
  mcq(Q, it, `<div class="qtype">🎧 Listen — what does it mean?</div><div class="prompt">${spk(it.zh, "huge-btn")} ${slowSpk(it.zh)}</div>`, opts, opts.indexOf(it), o => esc(o.en));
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
    $("#tiles").innerHTML = pool.map((x, i) => `<button class="tile-w ${picked.includes(x) ? "used" : ""}" data-p="${i}">${esc(x.t)}${S.pinyin ? `<small>${esc(pyOf(x.t))}</small>` : ""}</button>`).join("");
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
  mcq(Q, it, `<div class="qtype">✏️ Fill in the blank</div><div class="prompt"><div class="zh big-zh">${shown}</div>${enHTML(it.en)}</div>`, opts, opts.indexOf(c.w), o => `<span class="zh">${esc(o.zh)}</span>${S.pinyin ? `<small>${esc(o.py)}</small>` : ""}`);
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
  mcq(Q, it, `<div class="qtype">💬 Someone says this to you. Best reply?</div><div class="prompt bubble"><div class="zh big-zh">${esc(it.zh)}</div>${spk(it.zh)}${pyHTML(it.py)}${enHTML(it.en)}</div>`, opts, opts.findIndex(o => o.ok), o => `<span class="zh">${esc(o.zh)}</span>${S.pinyin ? `<small>${esc(o.py)}</small>` : ""}`);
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
function renderTalk(lid) {
  setTab("talk");
  if (!lid) {
    view.innerHTML = `<h2>Talk 🗣️</h2><p class="muted">Have a short conversation with 小美 Xiaomei. She speaks, you answer out loud (or type). She'll understand any answer that fits — it doesn't have to match the hint exactly.</p>` +
      LESSONS.map(L => `${L.num === 1 ? `<h3>📘 Book ${L.book}</h3>` : ""}<button class="card lrow" data-t="${L.id}"><div class="num">${L.num}</div><div class="lmain"><div class="lt2">${esc(L.zh)}</div><div class="muted small">${esc(L.roleplay.map(r => r.npc.split(";")[2]).filter(Boolean)[0] || L.en)}</div></div><div class="chev">›</div></button>`).join("");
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
    if (matchExpect(r.expect, alts)) {
      if (ITEMS[id]) record(id, true);
      const [oz, op, oe] = r.ok.split(";");
      let name = ""; const m = norm(alts[0]).match(/我叫(.{1,4})/); if (step === 1 && L.id === 1 && m) name = m[1] + "，";
      if (oz) { bubble("npc", name + oz, op || "", oe || ""); if (op) speak(name + oz); }
      step++; setTimeout(npcTurn, 1100);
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
  <div class="wlist">${ids.map(id => { const it = ITEMS[id]; if (!it) return ""; const z = it.kind === "reply" ? it.zh + " → " + it.ans : it.zh; return `<div class="wrow"><div class="lmain"><span class="zh">${esc(z)}</span>${pyHTML(it.kind === "reply" ? it.ansPy : it.py)}<div class="en">${esc(it.kind === "reply" ? it.ansEn : it.en)}</div><div class="muted small">Missed ${S.wrong[id].n}× · right in a row: ${S.wrong[id].streak}/2 · ${lessonOf(it.lesson).label}</div></div>${spk(it.kind === "reply" ? it.ans : it.zh)}</div>`; }).join("")}</div>`;
  const pm = $("#pm"); if (pm) pm.onclick = () => startSession(buildSession({ mistakes: true }));
}

/* ========== ASK (search + explanations) ========== */
function renderAsk() {
  setTab("ask");
  view.innerHTML = `<h2>Ask ❓</h2><p class="muted">Look up any word or sentence from your lessons (English, pinyin or Chinese), or read the explanations below.</p>
  <input class="search" id="sq" placeholder="e.g. birthday, xihuan, 喜歡, how many…" autocomplete="off"><div id="sr"></div>
  <h3>Common questions</h3>${FAQ.map(([q, a]) => `<details class="card faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
  <h3>All grammar points</h3>${LESSONS.map(L => L.grammar.map(g => `<details class="card faq"><summary><span class="tag">B${L.book}·L${L.num}</span> ${esc(g.t)}</summary><p>${esc(g.en)}</p>${g.ex.map(x => `<div class="ex">${esc(x)} ${spk(x)}</div>`).join("")}</details>`).join("")).join("")}`;
  const strip = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "").toLowerCase();
  $("#sq").oninput = e => {
    const q = e.target.value.trim(); if (!q) { $("#sr").innerHTML = ""; return; }
    const qs = strip(q);
    const hits = Object.values(ITEMS).filter(i => i.kind !== "reply" && (i.zh.includes(q) || strip(i.py || "").includes(qs) || (i.en || "").toLowerCase().includes(q.toLowerCase()))).slice(0, 25);
    $("#sr").innerHTML = hits.length ? `<div class="wlist">${hits.map(h => `<div class="wrow"><div class="lmain"><span class="zh">${esc(h.zh)}</span>${pyHTML(h.py)}<div class="en">${esc(h.en)}</div>${h.note ? `<div class="muted small">${esc(h.note)}</div>` : ""}<div class="muted small">${lessonOf(h.lesson).label}${h.tw ? " · 🇹🇼" : ""}</div></div>${spk(h.zh)}</div>`).join("")}</div>`
      : `<div class="card muted">Not in your lessons yet. Try another word, or ask your Chinese-speaking friend 😊</div>`;
  };
}

/* ========== SETTINGS ========== */
function renderSettings() {
  setTab("");
  view.innerHTML = `<button class="back" id="back">‹ Back</button><h2>Settings ⚙️</h2>
  <div class="card set"><label>Your name <input id="nm" value="${esc(S.name)}" placeholder="optional"></label>
  <label>Questions per day <select id="gl">${[20, 25, 30].map(n => `<option ${S.goal === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <label class="chk"><input type="checkbox" id="py" ${S.pinyin ? "checked" : ""}> Show pinyin</label>
  <label class="chk"><input type="checkbox" id="en" ${S.english ? "checked" : ""}> Show English translations</label>
  <label>Speech speed <input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="${S.rate}"></label>
  <label>Voice <select id="vc">${VOICES.length ? VOICES.map(v => `<option value="${esc(v.name)}" ${S.voice === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") : `<option>Default</option>`}</select></label>
  <button class="mini" id="test">🔊 Test voice</button>
  ${VOICES.some(v => /zh[-_]TW/i.test(v.lang)) ? "" : `<p class="muted small">No Taiwan (zh-TW) voice found on this device. On iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese (Taiwan). On Android: install Google “Chinese (Taiwan)” voice data.</p>`}
  <p class="muted small">Speaking checks: ${SR ? "✅ supported in this browser" : "❌ not supported here — use Chrome or Safari"}</p></div>
  <div class="card set"><b>Move progress between devices</b>
  <button class="btn ghost" id="cp">Copy progress code</button>
  <textarea id="code" placeholder="Paste a progress code here"></textarea><button class="btn ghost" id="ps">Load pasted code</button></div>
  <div class="card set"><b>Lessons</b><label>Unlock up to lesson <select id="ul">${LESSONS.map(L => `<option value="${L.id}" ${S.lesson === L.id ? "selected" : ""}>${L.label} ${esc(L.zh)}</option>`).join("")}</select></label>
  <button class="mini danger" id="rs">Reset all progress</button></div>
  <p class="muted small">Lesson content adapted from 《學華語向前走》第一至三冊, © 僑務委員會 (OCAC, Taiwan), used under its open licence. Audio uses your device's Taiwan Mandarin voice.</p>`;
  $("#back").onclick = renderHome;
  $("#nm").onchange = e => { S.name = e.target.value.trim(); save(); };
  $("#gl").onchange = e => { S.goal = +e.target.value; save(); };
  $("#py").onchange = e => { S.pinyin = e.target.checked; save(); };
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

/* ========== Router ========== */
function route(name) {
  SESSION = null; document.body.classList.remove("in-session");
  ({ home: renderHome, lessons: renderLessons, talk: () => renderTalk(), mistakes: renderMistakes, ask: renderAsk, settings: renderSettings }[name] || renderHome)();
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => route(b.dataset.tab));
$("#gear").onclick = () => route("settings");
renderHome();
