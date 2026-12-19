// Checks every role-play turn's smart replies (reacts / qa) and the base fields.
// Usage: node tools/check_roleplay.js [lessonId ...]   (no ids = all lessons)
// Checks: "中文;pinyin;English" has exactly 3 parts (no ; inside the English), `if` is a list of lists of strings,
// pinyin converts fully to zhuyin and has one syllable per Chinese character, each turn's hint passes its expect.
const fs = require("fs"), vm = require("vm"), path = require("path");
const SRC = path.join(__dirname, "..", "src");
const files = fs.readdirSync(SRC).filter(f => /^data\d*\.js$/.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .concat(["tw.js", "news.js", "news_weekly.js"]);
const app = fs.readFileSync(path.join(SRC, "app.js"), "utf8");
const zs = app.indexOf("const ZY"), ze = app.indexOf("})();", zs) + 5;
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(files.map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n;\n") + "\n;" + app.slice(zs, ze) +
  "\n;this.__L = LESSONS.concat(EXTRAS); this.__ZY = ZY;", ctx);
const ZY = ctx.__ZY, want = process.argv.slice(2).map(Number);
const ALL = ctx.__L.filter(L => !want.length || want.includes(L.id));
const errs = []; let turns = 0, reacts = 0, qas = 0;
const norm = s => s.replace(/[，。！？、：；「」（）()!?,.\s~～…—-]/g, "");
const matches = (expect, text) => expect.some(g => g.every(k => norm(text).includes(norm(k))));
function line(where, s) {
  const parts = String(s).split(";");
  if (parts.length === 1 && !/[\u4e00-\u9fff]/.test(s)) return; // emoji-only reply
  if (parts.length !== 3) { errs.push(`${where}: needs exactly 3 parts "中文;pinyin;English" → ${s}`); return; }
  const [zh, py] = parts;
  const z = ZY(py).split(/\s+/).filter(w => !(/[A-Za-z]/.test(w) && zh.includes(w.replace(/[^A-Za-z]/g, "")))).join(" "); // Latin words kept as in the Chinese (YouBike)
  if (/[a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜńňǹ]/i.test(z)) errs.push(`${where}: pinyin not convertible → ${py} ⇒ ${z}`);
  const hz = (zh.match(/[\u4e00-\u9fff0-9]/g) || []).length, sy = (z.match(/[\u3105-\u3129]+/g) || []).length;
  if (hz !== sy) errs.push(`${where}: ${hz} characters but ${sy} syllables → ${zh} | ${py}`);
}
const isIf = v => Array.isArray(v) && v.length && v.every(g => Array.isArray(g) && g.length && g.every(k => typeof k === "string" && k));
for (const L of ALL) (L.roleplay || []).forEach((r, i) => {
  const w = `${L.id} ${L.zh} turn ${i + 1}`; turns++;
  ["npc", "hint", "ok"].forEach(k => line(`${w} ${k}`, r[k]));
  if (!matches(r.expect, r.hint.split(";")[0])) errs.push(`${w}: hint does not pass expect`);
  (r.reacts || []).forEach((x, j) => { reacts++; if (!isIf(x.if)) errs.push(`${w} reacts[${j}]: bad if`); line(`${w} reacts[${j}]`, x.say); });
  (r.qa || []).forEach((x, j) => { qas++; if (!isIf(x.if)) errs.push(`${w} qa[${j}]: bad if`); line(`${w} qa[${j}]`, x.say); });
  Object.keys(r).forEach(k => { if (!["npc", "expect", "hint", "ok", "reacts", "qa"].includes(k)) errs.push(`${w}: unknown field ${k}`); });
});
console.log(errs.length ? errs.join("\n") : "ALL OK");
console.log(`${ALL.length} lessons · ${turns} turns · ${reacts} reacts · ${qas} qa`);
process.exit(errs.length ? 1 : 0);
