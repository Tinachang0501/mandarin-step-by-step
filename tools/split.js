// Loads all lesson data from src/ and splits it into the free set (public) and the members-only set.
// Free = the first 3 of each section: Textbook Book 1 L1–3, Taiwan Life, Easy News, Weekly news.
// Usage: node tools/split.js <outdir>   → writes free.json, paid.json, catalog.json
const fs = require("fs"), vm = require("vm"), path = require("path");
const SRC = path.join(__dirname, "..", "src");
const files = fs.readdirSync(SRC).filter(f => /^data\d*\.js$/.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .concat(["tw.js", "news.js", "news_weekly.js"]);
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(files.map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n;\n") + "\n;this.__L = LESSONS; this.__E = EXTRAS;", ctx);
const LESSONS = ctx.__L, EXTRAS = ctx.__E;
const FREE_N = 3;
const section = L => L.track ? (L.weekly ? "weekly" : L.track) : "book";
const free = new Set();
LESSONS.filter(L => L.book === 1).sort((a, b) => a.num - b.num).slice(0, FREE_N).forEach(L => free.add(L.id));
["tw", "news", "weekly"].forEach(s => EXTRAS.filter(L => section(L) === s).sort((a, b) => a.id - b.id).slice(0, FREE_N).forEach(L => free.add(L.id)));
const ids = LESSONS.concat(EXTRAS).map(L => L.id);
if (new Set(ids).size !== ids.length) throw new Error("duplicate lesson id");
const meta = L => { const m = { id: L.id, zh: L.zh, py: L.py, en: L.en }; ["book", "num", "track", "weekly", "date"].forEach(k => { if (L[k] !== undefined) m[k] = L[k]; }); return m; };
const out = process.argv[2] || "build";
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "free.json"), JSON.stringify({ lessons: LESSONS.filter(L => free.has(L.id)), extras: EXTRAS.filter(L => free.has(L.id)) }));
fs.writeFileSync(path.join(out, "paid.json"), JSON.stringify(LESSONS.concat(EXTRAS).filter(L => !free.has(L.id))));
fs.writeFileSync(path.join(out, "catalog.json"), JSON.stringify(LESSONS.concat(EXTRAS).filter(L => !free.has(L.id)).map(meta)));
console.log(`free ${free.size} · members-only ${ids.length - free.size}`);
