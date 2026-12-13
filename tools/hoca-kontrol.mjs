// Hoca kontrol paketi: uygulamadaki bütün Osmanlıca içeriği bir hocanın tek seferde gözden geçirebileceği biçimde dışa aktarır.
//   docs/hoca-kontrol/hoca-kontrol.html  yazdırılabilir tek dosya (Amiri gömülü; tarayıcıda açıp PDF'e yazdırılabilir)
//   docs/hoca-kontrol/hoca-kontrol.md    aynı içerik, düz metin
// Her satırda bir "✓ / ✗ / not" sütunu var; hoca işaretleyip geri gönderir. (TilmizTecvid'deki tools/hoca-kontrol.mjs örnek alındı.)
// Kullanım: node tools/hoca-kontrol.mjs   (önce npm run build gerekmez; yalnızca data/ ve src/app.js okunur)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const LET = read("data/letters.json"), LES = read("data/lessons.json"), W = read("data/words.json"), SEN = read("data/sentences.json"), TX = read("data/texts.json"), DICT = read("data/dict.json");
const pkg = read("package.json");
const KOKEN = { t: "Türkçe", a: "Arapça", f: "Farsça", d: "diğer" };

// Yazım talimindeki yanlış seçenekler koddan üretilir (spellVariants); hoca bunların gerçekten yanlış olduğunu da görmeli.
// app.js'teki aynı işlev, uygulama yüklenmeden burada çalıştırılır.
function spellList() {
  const src = fs.readFileSync(path.join(root, "src/app.js"), "utf8");
  const pick = name => { const m = src.match(new RegExp(`^const ${name} = .*$`, "m")); if (!m) throw new Error(name + " app.js'te bulunamadı"); return m[0]; };
  const fn = src.match(/^function spellVariants\(o\) \{[\s\S]*?^\}/m)[0];
  const ctx = { W, DICT }; vm.createContext(ctx);
  vm.runInContext([pick("SPELL"), pick("KNOWN_SP"), fn, pick("SPELLABLE"), "this.out = SPELLABLE.map(i => [W[i][0], W[i][1], spellVariants(W[i][0])]);"].join("\n"), ctx);
  return ctx.out;
}
const SP = spellList();

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ar = s => `<span class="ar" lang="ota">${esc(s)}</span>`;
const isAr = s => /[؀-ۿ]/.test(s);
const cell = s => isAr(s) ? ar(s) : esc(s);
const sections = []; // [başlık, açıklama, sütunlar, satırlar]
const add = (t, d, cols, rows) => sections.push({ t, d, cols, rows });

add("1. Harfler", "Harfin adı, okunuşu, notu ve örnek kelimeleri. Harf dersleri bu bilgilerden kurulur; harf soruları koddan üretilir.",
  ["Harf", "Ad", "Ses", "Sonrakine bağlanır", "Not", "Örnekler"],
  LET.map(l => [l[0], l[1], l[2], l[3] ? "evet" : "hayır", l[5], l[4].map(e => `${e[0]} ${e[1]} (${e[2]})`).join(" · ")]));

for (const L of LES) {
  if (L.k === "alf") {
    add(`2. Ders: ${L.t}`, `Yeni harfler: ${L.L.join(" ")}. Anlatım adımları:`, ["Adım", "Anlatım", "Örnekler"],
      L.steps.map(s => [s.h, s.p, (s.ex || []).map(e => `${e[0]} ${e[1]}`).join(" · ")]));
    continue;
  }
  add(`2. Ders: ${L.t}`, L.k === "yazi" ? `Yazı türü dersi (${L.font}); sorular kelime havuzundan koddan üretilir.` : "Anlatım adımları:", ["Adım", "Anlatım", "Örnekler"],
    L.steps.map(s => [s.h, s.p, (s.ex || []).map(e => `${e[0]} ${e[1]} (${e[2]})`).join(" · ")]));
  if (L.q) add(`   Sorular: ${L.t}`, "İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?",
    ["Soru", "Doğru", "Yanlış seçenekler"], L.q.map(q => [q.q, q.c[0], q.c.slice(1).join(" · ")]));
}

add("3. Okuma kelimeleri", `${W.length} kelime. Talimde “Nasıl okunur?” sorularında kullanılır; yanlış okunuş seçenekleri koddan, yazılışla çelişen tek harf değişikliğiyle üretilir (b/t/n/y, c/ç/h, d/z/r, s/ş, f/k/l, m/n, v/f; و ünlüsü → a/e/ı/i; k↔g, ı↔i, a↔e, o/ö/u/ü değiştirilmez).`,
  ["Yazılış", "Okunuş", "Anlam", "Köken"], W.map(w => [w[0], w[1], w[2], KOKEN[w[3]] || w[3]]));

add("4. Yazım talimi: koddan üretilen yanlış yazılışlar", `${SP.length} Arapça/Farsça kelime. Yanlış seçenekler aynı sesi veren başka harfle yazılır (s: س ص ث, z: ز ذ ض ظ, t: ت ط, h: ح ه خ, k: ك ق). Bunlardan biri dönemde geçerli bir yazılışsa lütfen işaretleyin.`,
  ["Doğru yazılış", "Okunuş", "Uygulamanın yanlış saydığı yazılışlar"], SP.map(([o, r, v]) => [o, r, v.join(" · ")]));

add("5. Cümleler", `${SEN.length} kısa cümle. Okunuş kelime kelime yazılışa karşılık gelir.`, ["Osmanlıca", "Okunuş", "Bugünkü Türkçe"], SEN.map(s => [s[0], s[1], s[2]]));

for (const t of TX) add(`6. Okuma metni: ${t.t}`, "", ["Osmanlıca", "Okunuş", "Bugünkü Türkçe"], t.s.map(s => [s[0], s[1], s[2]]));

add("7. Sözlük", `${DICT.length} kelime (yazılış, okunuş, bugünkü anlam). Yapay zekâ taslağı ve otomatik denetimden geçti; en çok hoca gözüne ihtiyaç duyan bölüm budur.`,
  ["Yazılış", "Okunuş", "Anlam"], DICT.map(d => [d[0], d[1], d[2]]));

const intro = [
  `Uygulama: Tilmiz Osmanlıca ${pkg.version} (Türkçe konuşanlara Osmanlı Türkçesi okumayı öğreten ücretsiz uygulama, 7 yaş üstü).`,
  "İmlâ tercihi: 19. yüzyıl sonu – 20. yüzyıl başı basılı metinler; Arapça kef (ك) ve ye (ي, kelime sonunda ى); sağır kef için ڭ.",
  "Bilinçli tercihler: bazı yazılışlar birden çok okunur (او ev/o, كوز göz/güz, عالم âlim/âlem); bu yüzden okuma sorularında o/ö/u/ü değişimi yanlış seçenek yapılmaz. -yor eki iki yazılışla geçer (كليور / كيدييور).",
  "Nasıl işaretlenir: her satırın son sütununa ✓ (doğru), ✗ (yanlış; doğrusunu yazın) ya da kısa not. Bütün içerik bu uygulama için yazıldı; dış kaynaktan metin alınmadı.",
];
const total = sections.reduce((a, s) => a + s.rows.length, 0);

// Markdown
let md = `# Hoca kontrol paketi – Tilmiz Osmanlıca ${pkg.version}\n\n\`node tools/hoca-kontrol.mjs\` üretir; elle düzenleme. Toplam ${total} satır.\n\n${intro.map(x => "- " + x).join("\n")}\n`;
for (const s of sections) {
  md += `\n## ${s.t.trim()} (${s.rows.length})\n${s.d ? s.d + "\n" : ""}\n| ${s.cols.join(" | ")} | ✓ / ✗ / not |\n|${s.cols.map(() => "---").join("|")}|---|\n`;
  md += s.rows.map(r => `| ${r.map(x => String(x).replace(/\|/g, "\\|")).join(" | ")} |  |`).join("\n") + "\n";
}

// HTML (Amiri gömülü, A4 yazdırmaya uygun)
const amiri = fs.readFileSync(path.join(root, "src/fonts/amiri-arabic-400-normal.woff2")).toString("base64");
let html = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Hoca kontrol paketi – Tilmiz Osmanlıca ${pkg.version}</title>
<style>@font-face{font-family:Amiri;src:url(data:font/woff2;base64,${amiri}) format("woff2");unicode-range:U+0600-06FF,U+FB50-FDFF,U+FE70-FEFC}
body{font-family:system-ui,"Segoe UI",sans-serif;font-size:11pt;line-height:1.45;max-width:1000px;margin:24px auto;padding:0 16px;color:#1E1A17}
h1{font-size:18pt}h2{font-size:13pt;margin-top:22px;page-break-after:avoid}p.d{color:#555;margin:4px 0 8px}
table{border-collapse:collapse;width:100%;margin-bottom:12px}th,td{border:1px solid #bbb;padding:4px 6px;vertical-align:top;text-align:left}th{background:#f2ede6}
td:last-child{width:90px}.ar{font-family:Amiri,serif;font-size:1.35em;direction:rtl;unicode-bidi:isolate}tr{page-break-inside:avoid}
@media print{body{margin:0}a{color:inherit}}</style></head><body>
<h1>Hoca kontrol paketi – Tilmiz Osmanlıca ${esc(pkg.version)}</h1><ul>${intro.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p>Toplam ${total} satır. Bölümler: ${sections.map(s => esc(s.t.trim())).join(" · ")}</p>`;
for (const s of sections) {
  html += `<h2>${esc(s.t.trim())} (${s.rows.length})</h2>${s.d ? `<p class="d">${esc(s.d)}</p>` : ""}<table><thead><tr>${s.cols.map(c => `<th>${esc(c)}</th>`).join("")}<th>✓ / ✗ / not</th></tr></thead><tbody>`;
  html += s.rows.map(r => `<tr>${r.map(x => `<td>${String(x).split(" · ").map(cell).join(" · ")}</td>`).join("")}<td></td></tr>`).join("") + "</tbody></table>";
}
html += "</body></html>\n";

const dir = path.join(root, "docs/hoca-kontrol"); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "hoca-kontrol.md"), md);
fs.writeFileSync(path.join(dir, "hoca-kontrol.html"), html);
console.log(`docs/hoca-kontrol/: ${sections.length} bölüm, ${total} satır (${SP.length} yazım listesi, ${DICT.length} sözlük)`);
