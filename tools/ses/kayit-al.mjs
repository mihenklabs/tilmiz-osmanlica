// Kendi ses kayıtlarını uygulamaya alır: audio/ klasörü kayıtlarla eşitlenir (kullanıcı kararı, 15 Aralık:
// robotik Piper sesleri kaldırıldı; yalnızca kendi sesimiz). Kaydı olmayan okunuşlarda uygulama "Dinle" göstermez.
// Kullanım: node tools/ses/kayit-al.mjs   (sonra npm run build / yayın)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { collect } from "./liste.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(process.env.OSM_KAYIT || "D:/Claude/tmp/osm-kayit", "mp3"), DST = path.join(root, "audio");
const want = new Set(collect().map(x => x.h)); // yalnızca uygulamada hâlâ geçen okunuşlar
const rec = fs.readdirSync(SRC).filter(f => /^[0-9a-f]{8}\.mp3$/.test(f) && want.has(f.slice(0, 8)));
fs.mkdirSync(DST, { recursive: true });
let add = 0, same = 0, del = 0;
for (const f of rec) {
  const a = fs.readFileSync(path.join(SRC, f)), d = path.join(DST, f);
  if (fs.existsSync(d) && fs.readFileSync(d).equals(a)) { same++; continue; }
  fs.writeFileSync(d, a); add++;
}
const keep = new Set(rec);
for (const f of fs.readdirSync(DST)) if (f.endsWith(".mp3") && !keep.has(f)) { fs.unlinkSync(path.join(DST, f)); del++; }
console.log(`audio/: ${add} eklendi/güncellendi, ${same} aynı, ${del} çıkarıldı; toplam ${rec.length} kayıt (${want.size} okunuştan)`);
