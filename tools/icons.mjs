// ESKİ simge üreticisi (0.3.0 öncesi yıldız simgesi). Yeni simge: tools/assets/generator.html (Tilmiz gibi ت, bordo zemin).
// Bağımlılıksız: düz Node + zlib ile PNG yazılır, 4×4 örnekleme ile kenarlar yumuşatılır.
// Kullanım: node tools/icons.mjs  → src/pwa/icons/*.png
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/pwa/icons");
const BG = [0x4E, 0x24, 0x30], GOLD = [0xE6, 0xB8, 0x5C], INNER = [0x1D, 0x6F, 0x82];

const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const len = Buffer.alloc(4); len.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
function png(size, px) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) { raw[y * (size * 4 + 1)] = 0; px.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
// u, v: merkeze göre -1..1 koordinatlar
const inSquare = (u, v, s, rot) => { const c = Math.cos(rot), d = Math.sin(rot), x = u * c + v * d, y = -u * d + v * c; return Math.abs(x) <= s && Math.abs(y) <= s; };
function shade(u, v, o) {
  const r = Math.hypot(u, v);
  if (o.round && (Math.abs(u) > 1 - o.round || Math.abs(v) > 1 - o.round) && Math.hypot(Math.max(0, Math.abs(u) - (1 - o.round)), Math.max(0, Math.abs(v) - (1 - o.round))) > o.round) return null;
  const s = o.star;
  if (r <= s * 0.42) return o.mono ? [255, 255, 255, 0] : [...INNER, 255];
  if (r <= s * 0.5) return o.mono ? [255, 255, 255, 255] : [...GOLD, 255];
  if (inSquare(u, v, s * 0.72, 0) || inSquare(u, v, s * 0.72, Math.PI / 4)) return o.mono ? [255, 255, 255, 255] : [...GOLD, 255];
  return o.mono ? [0, 0, 0, 0] : [...BG, 255];
}
function draw(size, o) {
  const px = Buffer.alloc(size * size * 4), ss = 4;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const acc = [0, 0, 0, 0];
    for (let j = 0; j < ss; j++) for (let i = 0; i < ss; i++) {
      const u = ((x + (i + 0.5) / ss) / size) * 2 - 1, v = ((y + (j + 0.5) / ss) / size) * 2 - 1, c = shade(u, v, o);
      if (!c) continue; const a = c[3] / 255; acc[0] += c[0] * a; acc[1] += c[1] * a; acc[2] += c[2] * a; acc[3] += a;
    }
    const n = ss * ss, k = (y * size + x) * 4, a = acc[3];
    px[k] = a ? Math.round(acc[0] / a) : 0; px[k + 1] = a ? Math.round(acc[1] / a) : 0; px[k + 2] = a ? Math.round(acc[2] / a) : 0; px[k + 3] = Math.round(255 * a / n);
  }
  return png(size, px);
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "icon-192.png"), draw(192, { star: 0.78, round: 0.22 }));
fs.writeFileSync(path.join(out, "icon-512.png"), draw(512, { star: 0.78, round: 0.22 }));
fs.writeFileSync(path.join(out, "maskable-512.png"), draw(512, { star: 0.56 }));
fs.writeFileSync(path.join(out, "monochrome-192.png"), draw(192, { star: 0.78, mono: true }));
console.log("simgeler yazıldı:", out);
