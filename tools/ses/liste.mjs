// Seslendirilecek bütün okunuşları toplar: kelime havuzu, sözlük, ders örnekleri, harf örnekleri, cümleler, okuma metinleri.
// Her metin ortak kuralla düzleştirilir (sesKey: küçük harf, â/î/û → a/i/u, ñ → n, kesme işaretleri silinir, tire → boşluk)
// ve FNV-1a 32 bit özetiyle adlandırılır: audio/<özet>.mp3. Uygulama (src/app.js sesKey/sesHash) aynı kuralı kullanır.
// Kullanım: node tools/ses/liste.mjs → D:/Claude/tmp/osm-ses/liste.json  (tools/ses/uret.py bunu okur)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
export const sesKey = s => String(s).normalize("NFC").toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/ñ/g, "n").replace(/['ʿ’‘]/g, "").replace(/-/g, " ").replace(/\s+/g, " ").trim();
export function sesHash(s) { let h = 0x811c9dc5; for (const b of Buffer.from(s, "utf8")) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); }

export function collect() {
  const texts = new Set();
  const add = r => { if (r && /[a-zçğıöşü]/i.test(r)) texts.add(sesKey(r)); };
  read("data/words.json").forEach(w => add(w[1]));
  read("data/dict.json").forEach(d => add(d[1]));
  read("data/letters.json").forEach(l => l[4].forEach(e => add(e[1])));
  read("data/lessons.json").forEach(L => L.steps.forEach(s => (s.ex || []).forEach(e => add(e[1]))));
  read("data/sentences.json").forEach(s => add(s[1]));
  read("data/texts.json").forEach(t => t.s.forEach(s => add(s[1])));
  return [...texts].map(t => ({ t, h: sesHash(t) }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const list = collect(), hs = new Set(list.map(x => x.h));
  if (hs.size !== list.length) throw new Error("özet çakışması");
  const out = process.argv[2] || "D:/Claude/tmp/osm-ses/liste.json";
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(list));
  console.log(`${list.length} metin → ${out}`);
}
