// Mağaza görselleri: uygulamanın kendisi başsız Chrome/Edge'de açılıp ekran alınır (yazı tipleri yerel, ağ yok).
//   store/feature-graphic-1024x500.png  Play öne çıkan görsel
//   store/play-icon-512.png             Play simgesi (src/pwa/icons/icon-512.png kopyası)
//   store/ekran-1..6.png                telefon ekran görüntüleri, 1080×1920
//   src/pwa/og.png                      paylaşım görseli 1200×630 (index.html og:image)
// Kullanım: npm run build && node tools/assets/shots.mjs   (CHROME=... ile tarayıcı yolu verilebilir)
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PORT = 8099, DBG = 9339;
const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8"));
const out = p => { const f = path.join(root, p); fs.mkdirSync(path.dirname(f), { recursive: true }); return f; };

function findChrome() {
  const c = [process.env.CHROME, "/usr/bin/google-chrome", "/usr/bin/chromium", "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].filter(Boolean);
  const f = c.find(p => fs.existsSync(p)); if (!f) throw new Error("Chrome/Edge bulunamadı"); return f;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000) { const t = Date.now(); for (;;) { try { const v = await fn(); if (v) return v; } catch (e) {} if (Date.now() - t > ms) throw new Error("zaman aşımı"); await sleep(200); } }
class CDP {
  constructor(url) { this.ws = new WebSocket(url); this.id = 0; this.wait = new Map(); this.ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && this.wait.has(m.id)) { const [ok, no] = this.wait.get(m.id); this.wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } }; }
  open() { return new Promise((ok, no) => { this.ws.onopen = ok; this.ws.onerror = no; }); }
  send(method, params = {}) { const id = ++this.id; this.ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => this.wait.set(id, [ok, no])); }
  async ev(expr) { const r = await this.send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; }
}

// Ekran görüntüleri için örnek kullanıcı: harfleri ve okumanın bir kısmını bitirmiş, birkaç rozet kazanmış
const LES = JSON.parse(fs.readFileSync(path.join(root, "data/lessons.json"), "utf8"));
const day = d => { const x = new Date(); x.setDate(x.getDate() - d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
const log = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [day(i), { a: 30 + 7 * (i % 4), c: 24 + 6 * (i % 5) }]));
const STATE = { v: 3, t: Date.now(), welcomed: 1, tour: 1, intro: 1, set: { seq: true, acc: "firuze" }, les: Object.fromEntries(LES.slice(0, 11).map(L => [L.id, { ok: 1, n: 1 }]).concat([[LES[11].id, { n: 1 }]])),
  pr: { kelime: { r: 140, w: 12 }, harf: { r: 80, w: 6 }, cumle: { r: 30, w: 4 } }, tx: { 0: day(2), 1: day(1) }, nq: { off: 1 }, err: { "ث": 4, "ذ": 2, "ظ": 2 }, streak: { last: day(0), c: 12 }, log, dn: 3 };

// Kart (öne çıkan görsel ve og.png): uygulamanın renkleri ve yazı tipleriyle
const card = (w, h) => `(() => {
  document.querySelectorAll(".tour,.bmodal,.toast").forEach(x => x.remove());
  const d = document.createElement("div"); d.id = "card";
  d.style.cssText = "position:fixed;inset:0;z-index:999;background:#5A2A27;color:#FBF6EF;display:flex;align-items:center;justify-content:space-between;padding:0 ${Math.round(w * 0.07)}px;font-family:Rubik,sans-serif;overflow:hidden";
  d.innerHTML = '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.12" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="p" width="${Math.round(h / 4.5)}" height="${Math.round(h / 4.5)}" patternUnits="userSpaceOnUse"><g fill="none" stroke="#FBF6EF" stroke-width="2" transform="translate(${Math.round(h / 9)},${Math.round(h / 9)})"><rect x="-${Math.round(h / 22)}" y="-${Math.round(h / 22)}" width="${Math.round(h / 11)}" height="${Math.round(h / 11)}"/><rect x="-${Math.round(h / 22)}" y="-${Math.round(h / 22)}" width="${Math.round(h / 11)}" height="${Math.round(h / 11)}" transform="rotate(45)"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>'
    + '<div style="position:relative;max-width:58%"><div style="font-size:${Math.round(h * 0.15)}px;font-weight:700;line-height:1.05">${cfg.name}</div>'
    + '<div style="font-size:${Math.round(h * 0.062)}px;margin-top:${Math.round(h * 0.05)}px;opacity:.92;line-height:1.35">Osmanlı Türkçesini okumayı öğren:<br>harfler, okuma, yazım, rika ve sözlük</div>'
    + '<div style="font-size:${Math.round(h * 0.045)}px;margin-top:${Math.round(h * 0.05)}px;color:#E9B44C">Ücretsiz · reklamsız · internetsiz çalışır</div></div>'
    + '<div lang="ota" dir="rtl" style="position:relative;font-family:Amiri,serif;font-size:${Math.round(h * 0.36)}px;line-height:1.2;text-align:center;color:#FBF6EF">تلميذ<div style="font-size:${Math.round(h * 0.13)}px;color:#E9B44C">عثمانليجه</div></div>';
  document.body.appendChild(d); return true;
})()`;

// Telefon ekranları: [dosya, kod]
const go = (hash, extra = "") => `(async () => { document.querySelectorAll(".tour,.bmodal,.intro").forEach(x => x.remove()); gq = null; lv = { mode: "list" }; av = { mode: "hub" }; nav("${hash}"); await new Promise(r => setTimeout(r, 80)); ${extra}; window.scrollTo(0, 0); return true; })()`;
const SHOTS = [
  ["store/ekran-1.png", go("dersler")],
  ["store/ekran-2.png", go("dersler", `goLesson(1); lv.step = 3; render(); window.scrollTo(0, 0)`)],
  ["store/ekran-3.png", go("dersler", `goLesson(LES.findIndex(L => L.id === "kalin")); document.querySelector("#lSkip").click()`)],
  ["store/ekran-4.png", go("antrenman", `trainQuiz(TR_MODES.find(m => m.id === "cumle"))`)],
  ["store/ekran-5.png", go("sozluk", `const i = document.querySelector("#dq"); i.value = "mekteb"; i.dispatchEvent(new Event("input"))`)],
  ["store/ekran-7.png", go("dersler", `startIntro(1)`)],
  ["store/ekran-6.png", go("gelisim", `document.querySelector("details.fold[data-f='rw']").open = true; await new Promise(r => setTimeout(r, 400))`)],
];

async function shot(c, file, w, h, dpr) {
  const r = await c.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: w, height: h, scale: 1 }, captureBeyondViewport: false });
  fs.writeFileSync(out(file), Buffer.from(r.data, "base64")); console.log("yazıldı", file, `${w * dpr}×${h * dpr}`);
}

async function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "osmanlica-shots-"));
  const srv = spawn(process.execPath, [path.join(root, "tools/serve.mjs"), String(PORT)], { stdio: "ignore" });
  const chrome = spawn(findChrome(), ["--headless=new", `--remote-debugging-port=${DBG}`, `--user-data-dir=${tmp}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  try {
    await until(() => fetch(`http://localhost:${PORT}/`).then(r => r.ok));
    const tabs = await until(() => fetch(`http://127.0.0.1:${DBG}/json/list`).then(r => r.json()).then(l => l.find(t => t.type === "page") && l));
    const c = new CDP(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await c.open();
    await c.send("Page.enable"); await c.send("Runtime.enable"); await c.send("Network.enable"); await c.send("Network.setBypassServiceWorker", { bypass: true });
    await c.send("Page.addScriptToEvaluateOnNewDocument", { source: `try { localStorage.setItem("tilmiz-osmanlica-v1", ${JSON.stringify(JSON.stringify(STATE))}); } catch (e) {}` });
    await c.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }, { name: "prefers-reduced-motion", value: "reduce" }] });
    const load = async () => {
      await c.send("Page.navigate", { url: `http://localhost:${PORT}/?r=${Math.random().toString(36).slice(2)}#dersler` });
      await until(() => c.ev(`!!(typeof render === "function" && document.querySelector("#app .top"))`));
      await c.ev(`document.fonts.ready.then(() => Promise.all(["700 40px Rubik", "400 40px Rubik", "40px Amiri", "40px 'Aref Ruqaa'"].map(f => document.fonts.load(f, "Tilmiz ğış تلميذ")))).then(() => true)`);
    };
    // Telefon: 360×640 css px, 3 kat → 1080×1920 (Play: 9:16)
    await c.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 640, deviceScaleFactor: 3, mobile: true });
    await load();
    for (const [file, code] of SHOTS) { await c.ev(code); await sleep(500); await c.ev(`document.querySelectorAll(".toast").forEach(x => x.classList.remove("on")); true`); await sleep(250); await shot(c, file, 360, 640, 3); }
    // Kartlar
    for (const [file, w, h] of [["store/feature-graphic-1024x500.png", 1024, 500], ["src/pwa/og.png", 1200, 630]]) {
      await c.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await load(); await c.ev(card(w, h)); await sleep(300); await shot(c, file, w, h, 1);
    }
    fs.copyFileSync(path.join(root, "src/pwa/icons/icon-512.png"), out("store/play-icon-512.png")); console.log("yazıldı store/play-icon-512.png");
    c.ws.close();
  } finally {
    chrome.kill(); srv.kill(); await sleep(500); try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  }
}
main().catch(e => { console.error(e); process.exit(1); });
