// Cümle ve metin denetimi: her satırın harf düzeyini (uygulamadaki levelOf ile aynı kural) ve biçim kurallarını gösterir.
// Girdi: [[osmanlıca, okunuş, bugünkü Türkçe], ...] ya da texts.json biçimi ({t, s: [...]}).
// Kullanım: node tools/cumle-denetle.mjs dosya.json   (dosya verilmezse data/sentences.json)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LES = JSON.parse(fs.readFileSync(path.join(root, "data/lessons.json"), "utf8")), ALF = LES.filter(L => L.k === "alf");
const GRP = {}; ALF.forEach((L, i) => L.L.forEach(c => { for (const ch of c) if (!GRP[ch]) GRP[ch] = i + 1; }));
const NORM = { "آ": "ا", "أ": "ا", "إ": "ا", "ي": "ى", "ة": "ه", "ۀ": "ه", "ؤ": "و", "ئ": "ى", "ء": "ع" };
const SKIP = /[ٔ‌‍ـ\s،.؟!:؛«»]/;
export const levelOf = s => [...s].filter(c => !SKIP.test(c)).map(c => NORM[c] || c).reduce((m, c) => Math.max(m, GRP[c] || 99), 0);
export function problems([o, r, t]) {
  const p = [];
  if (!/^[؀-ۿ‌‍\s،.؟!:«»]+$/.test(o)) p.push("osmanlıca alanında Arap harfi dışı karakter");
  if (/[؀-ۿ]/.test(r + t)) p.push("okunuş/Türkçe alanında Arap harfi");
  if (/[کی]/.test(o)) p.push("Farsça ک/ی kullanılmış (ك/ي/ى olmalı)");
  for (const w of o.split(/[\s،.؟!:«»]+/).filter(Boolean)) { if (/ى(?!$)/.test(w)) p.push("ى kelime içinde: " + w); if (/ي$/.test(w)) p.push("kelime sonunda ي: " + w); }
  if (o.trim().split(/\s+/).length !== r.trim().split(/\s+/).length) p.push(`kelime sayısı eşit değil (${o.trim().split(/\s+/).length} / ${r.trim().split(/\s+/).length})`);
  if (levelOf(o) === 99) p.push("tanınmayan harf");
  return p;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const f = process.argv[2] || path.join(root, "data/sentences.json");
  let rows = JSON.parse(fs.readFileSync(f, "utf8"));
  if (rows[0] && rows[0].s) rows = rows.flatMap(t => t.s);
  const by = {}; let bad = 0;
  rows.forEach((x, i) => { const lv = levelOf(x[0]), p = problems(x); by[lv] = (by[lv] || 0) + 1; if (p.length) { bad++; console.log(`#${i} [düzey ${lv}] ${x[0]} | ${x[1]} → ${p.join("; ")}`); } });
  console.log("düzeylere göre:", Object.entries(by).map(([k, v]) => `${k}: ${v}`).join("  "), `· sorunlu ${bad}/${rows.length}`);
  process.exitCode = bad ? 1 : 0;
}
