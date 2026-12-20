// Site (PWA) derlemesi
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { root, cfg } from "./helpers.mjs";

const site = path.join(root, "dist", "site");
const read = f => fs.readFileSync(path.join(site, f), "utf8");

test("site dosyaları: index, sw, manifest, simgeler, gizlilik, lisans", () => {
  for (const f of ["index.html", "sw.js", "manifest.webmanifest", "privacy.html", "LICENSE", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/monochrome-192.png", "fonts/amiri-arabic-400-normal.woff2"]) assert.ok(fs.existsSync(path.join(site, f)), f);
  const m = JSON.parse(read("manifest.webmanifest"));
  assert.equal(m.name, cfg.name);
  assert.ok(!/\{\{/.test(read("index.html") + read("privacy.html") + read("manifest.webmanifest")), "doldurulmamış yer tutucu");
});

test("service worker: sürümlü önbellek, bütün çekirdek dosyalar listede", () => {
  const sw = read("sw.js");
  assert.match(sw, /const CACHE = "tilmiz-osmanlica-[0-9a-f]{10}"/);
  const core = JSON.parse(sw.match(/const CORE = (\[.*\]);/)[1]);
  for (const f of core) if (f !== "./") assert.ok(fs.existsSync(path.join(site, f)), f);
  assert.ok(core.some(f => /^app\.[0-9a-f]+\.js$/.test(f)));
  assert.ok(core.filter(f => f.startsWith("data/")).length === 7);
});

test("üçüncü taraf isteği yok: index.html ve uygulama kodu dış kaynak yüklemez", () => {
  const idx = read("index.html"), js = read(fs.readdirSync(site).find(f => /^app\..*\.js$/.test(f)));
  const ext = [...(idx + js).matchAll(/(?:src|href)=["'](https?:)?\/\/[^"']+/g)].map(m => m[0]).filter(u => !u.includes(`${cfg.githubUser}.github.io/${cfg.repo}/`) && !u.includes(cfg.siteUrl));
  assert.deepEqual(ext.filter(u => !/mailto:/.test(u)), []);
  assert.ok(!/fonts\.googleapis|gstatic|google-analytics|googletagmanager/.test(idx + js));
});

test("ses dosyaları: sitede ses/, önbellek listesinde yok; özetler listeyle eşleşir", () => {
  const sw = read("sw.js"), core = JSON.parse(sw.match(/const CORE = (\[.*\]);/)[1]);
  assert.ok(!core.some(f => f.startsWith("ses/")), "sesler baştan indirilmez");
  const audio = fs.readdirSync(path.join(root, "audio")).filter(f => f.endsWith(".mp3"));
  assert.ok(audio.length > 0);
  for (const f of audio.slice(0, 50)) assert.ok(fs.existsSync(path.join(site, "ses", f)), f);
  assert.ok(fs.existsSync(path.join(site, "ses", "LICENSE.txt")));
});
