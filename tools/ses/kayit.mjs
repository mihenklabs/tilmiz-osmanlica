// Kendi sesinle seslendirme: yerel kayıt sunucusu + sayfa (tools/ses/kayit.html).
// Sırayla: 1) derslerde geçen kelimeler, 2) cümleler (okuma metinleri ve sözlük seslendirilmez).
// Kayıtlar yalnızca bu bilgisayarda: ham kayıt D:/Claude/tmp/osm-kayit/ham/<özet>.webm, işlenmiş ses .../mp3/<özet>.mp3
// (ffmpeg: baştaki/sondaki sessizlik kırpılır, ses seviyesi eşitlenir, mono MP3). Uygulamaya koymak: tools/ses/kayit-al.mjs.
// Kullanım: node tools/ses/kayit.mjs  → http://localhost:8095/ (mikrofon izni ister; yalnızca localhost'ta çalışır)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { sesKey, sesHash } from "./liste.mjs";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../..");
const DIR = process.env.OSM_KAYIT || "D:/Claude/tmp/osm-kayit", HAM = path.join(DIR, "ham"), MP3 = path.join(DIR, "mp3");
fs.mkdirSync(HAM, { recursive: true }); fs.mkdirSync(MP3, { recursive: true });
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));

// Okunacaklar: [osmanlıca, okunuş] → {h, osm, r, g (grup)}; aynı okunuş bir kez
function liste() {
  const seen = new Set(), out = [];
  const add = (g, o, r) => { if (!r || !/[a-zçğıöşüâîû]/i.test(r)) return; const h = sesHash(sesKey(r)); if (seen.has(h)) return; seen.add(h); out.push({ h, osm: o, r, g }); };
  const W = read("data/words.json"), LES = read("data/lessons.json"), LET = read("data/letters.json");
  W.forEach(w => add(1, w[0], w[1]));
  LES.forEach(L => L.steps.forEach(s => (s.ex || []).forEach(e => add(1, e[0], e[1]))));
  LET.forEach(l => l[4].forEach(e => add(1, e[0], e[1])));
  read("data/sentences.json").forEach(s => add(2, s[0], s[1]));
  return out;
}
const L = liste();
// İşleme iki adımda: 1) süzgeç (uğultu, baş/son kırpma, hafif sıkıştırma) → geçici WAV;
// 2) ses eğrisine bakılır: konuşma bittikten sonraki kuyruk (nefes, hışırtı, tık) 120 ms pay bırakılıp yumuşakça kesilir,
//    konuşmanın ortalaması -20 dBFS'ye getirilir (tepe -1,5 dBFS'yi geçmez) → mono 24 kHz 48 kbps MP3.
export async function isle(ham, mp3) {
  const wav = mp3.replace(/\.mp3$/, ".tmp.wav");
  await ffmpeg(["-i", ham, "-af", FILTER, "-ac", "1", "-ar", "24000", "-c:a", "pcm_s16le", wav]);
  const b = fs.readFileSync(wav), d0 = b.indexOf("data") + 8, x = new Int16Array(b.buffer.slice(b.byteOffset + d0, b.byteOffset + d0 + ((b.length - d0) & ~1))), W = 240; // 10 ms; WAV "data" bölümü
  const env = []; for (let i = 0; i + W <= x.length; i += W) { let s = 0; for (let k = i; k < i + W; k++) s += x[k] * x[k]; env.push(10 * Math.log10(s / W / 32768 / 32768 + 1e-12)); }
  // Son: en son güçlü yer (zirvenin 28 dB altına kadar), sonra sesin kesintisiz azaldığı kısım (son ünsüzün sönümü) korunur;
  // 40 ms boyunca zirvenin 36 dB altında kalınca biter (son ünsüz sönümü ~25 dB altına kadar iner). Sonraki tık, nefes, oda sesi atılır.
  // Konuşmadan 300 ms'den uzun sessizlikle ayrılan ve 150 ms'den kısa süren güçlü ses (tık, nefes) konuşma sayılmaz.
  const mx = Math.max(...env), strong = env.map((e, i) => e > mx - 28 ? i : -1).filter(i => i >= 0);
  let last = strong[0] || 0, q = 0;
  for (let k = 1; k < strong.length; k++) { const f = strong[k]; if (f - last > 30 && strong.length - k < 15) break; last = f; }
  for (let i = last + 1; i < env.length; i++) { if (env[i] < mx - 36) { if (++q >= 4) break; } else { q = 0; last = i; } }
  const end = Math.min(x.length / 24000, (last + 1) / 100 + 0.12);
  const sp = env.filter(e => e > mx - 20), mean = sp.reduce((a, e) => a + e, 0) / Math.max(1, sp.length);
  let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v)); const peakDb = 20 * Math.log10(peak / 32768 + 1e-9);
  const gain = Math.min(-20 - mean, -1.5 - peakDb);
  await ffmpeg(["-i", wav, "-af", `atrim=end=${end.toFixed(3)},afade=t=out:st=${Math.max(0, end - 0.06).toFixed(3)}:d=0.06,volume=${gain.toFixed(2)}dB,apad=pad_dur=0.08`, "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", mp3]);
  fs.unlinkSync(wav);
}
const done = () => new Set(fs.readdirSync(MP3).filter(f => f.endsWith(".mp3")).map(f => f.slice(0, 8)));

function ffmpeg(args) { return new Promise((ok, no) => { const p = spawn("ffmpeg", ["-loglevel", "error", "-y", ...args]); let e = ""; p.stderr.on("data", d => e += d); p.on("close", c => c ? no(new Error(e)) : ok()); }); }
// Sessizlik kırpma (baş ve son), uğultu süzgeci, ses seviyesi eşitleme (EBU R128), mono 24 kHz 48 kbps MP3
// Kırpma. Baş: en az 60 ms süren -45 dB üstü ses konuşma sayılır (dudak, tuş tıkı atlanır), 40 ms pay.
// Son: kelime sonundaki sessiz ünsüzler (k, t, p) kesilmesin diye -58 dB'ye kadar ses korunur, 150 ms pay.
// Sıkıştırma hafif (2:1, -26 dB üstü): yüksek ve alçak hecelerin farkını azaltır, sesi daha düzgün duyulur.
export const FILTER = "highpass=f=70,silenceremove=start_periods=1:start_duration=0.06:start_threshold=-45dB:start_silence=0.04:detection=rms,areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-58dB:start_silence=0.15:detection=rms,areverse,acompressor=threshold=-26dB:ratio=2:attack=8:release=120:makeup=1";

const TYPES = { ".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".json": "application/json" };
const handler = async (req, res) => {
  const u = new URL(req.url, "http://x"), h = u.searchParams.get("h");
  const send = (code, body, type = "application/json") => { if (code >= 400) console.log(`${req.method} ${u.pathname}${u.search} → ${code}`); res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" }); res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
  try {
    if (u.pathname === "/") return send(200, fs.readFileSync(path.join(here, "kayit.html")), TYPES[".html"]);
    if (u.pathname.startsWith("/fonts/")) { const f = path.join(root, "src", u.pathname); if (fs.existsSync(f)) return send(200, fs.readFileSync(f), TYPES[".woff2"]); }
    if (u.pathname === "/liste") { const d = done(); return send(200, L.map(x => Object.assign({}, x, { ok: d.has(x.h) }))); }
    const valid = h && /^[0-9a-f]{8}$/.test(h) && L.some(x => x.h === h);
    if (u.pathname === "/kaydet" && req.method === "POST" && valid) {
      const chunks = []; for await (const c of req) chunks.push(c);
      const ham = path.join(HAM, h + ".webm"); fs.writeFileSync(ham, Buffer.concat(chunks));
      await isle(ham, path.join(MP3, h + ".mp3"));
      return send(200, { ok: 1 });
    }
    if (u.pathname === "/ses" && valid) { const f = path.join(MP3, h + ".mp3"); return fs.existsSync(f) ? send(200, fs.readFileSync(f), TYPES[".mp3"]) : send(404, "{}"); }
    if (u.pathname === "/sil" && req.method === "POST" && valid) { for (const f of [path.join(MP3, h + ".mp3"), path.join(HAM, h + ".webm")]) if (fs.existsSync(f)) fs.unlinkSync(f); return send(200, { ok: 1 }); }
    send(404, "{}");
  } catch (e) { console.error(e.message); send(500, { err: e.message }); }
};
// Yalnızca bu bilgisayardan erişilir; tarayıcı "localhost"u IPv6 (::1) ya da IPv4 (127.0.0.1) olarak açabilir, ikisi de dinlenir
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
http.createServer(handler).listen(8095, "127.0.0.1", () => console.log(`Kayıt sayfası: http://localhost:8095/  (${L.length} okunuş, ${done().size} kayıtlı; kayıtlar ${DIR})`));
http.createServer(handler).listen(8095, "::1").on("error", () => {});
}
