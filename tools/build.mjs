// Derleme: src/ + data/ → dist/
//   dist/<repo>.html : tek dosya (her şey gömülü; testler bunu açar, yazı tipleri gömülmez)
//   dist/site/       : GitHub Pages / Play sürümü (PWA; veri içerik özetli ayrı dosyalarda, service worker önbelleği otomatik sürümlenir)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const r = p => path.join(root, p);
const read = p => fs.readFileSync(r(p), "utf8");
const hash = s => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);
const cfg = JSON.parse(read("app.config.json"));
const pkgVersion = JSON.parse(read("package.json")).version;

export function loadParts() {
  const tpl = read("src/index.html");
  const css = read("src/style.css");
  // Hatırlatmalar (notify.js) ve değerlendirme/bildirim kartları (nudge.js) yönlendiriciden önce eklenir (Tilmiz'den uyarlandı)
  // Ustalık motoru (src/mastery.js, Tilmiz ailesi ortak modülü) en başa; "use strict" satırından hemen sonra
  const js = read("src/app.js").replace('"use strict";\n', '"use strict";\n' + read("src/mastery.js") + "\n" + read("src/progress.js") + "\n").replace("// ---------- yönlendirici ----------", read("src/notify.js") + "\n" + read("src/nudge.js") + "\n// ---------- yönlendirici ----------");
  const order = JSON.parse(read("data/_order.json"));
  const data = {};
  for (const k of order) data[k] = JSON.stringify(JSON.parse(read("data/" + k + ".json")));
  // Ses dosyaları (audio/<özet>.mp3, tools/ses/uret.py üretir): yalnızca sitede; listesi "ses" verisi olarak gömülür
  const audio = fs.existsSync(r("audio")) ? fs.readdirSync(r("audio")).filter(f => /^[0-9a-f]{8}\.mp3$/.test(f)).map(f => f.slice(0, 8)).sort() : [];
  return { tpl, css, js, order: order.concat("ses"), data: Object.assign(data, { ses: JSON.stringify(audio) }), audio };
}

const fill = (tpl, head, scripts) => tpl.replace("<!-- @head -->\n", head).replace("<!-- @scripts -->\n", scripts);
// Diğer Tilmiz uygulamaları: yalnızca kök sitenin listesi (Tilmiz deposundaki src/root/uygulamalar.json);
// bu uygulama kendini çıkarır. Önce yerel kopya (TILMIZ_ROOT ya da D:/ElifBe), yoksa GitHub'dan; ikisi de yoksa liste boş kalır.
async function otherApps() {
  let list = null;
  for (const f of [process.env.TILMIZ_ROOT && path.join(process.env.TILMIZ_ROOT, "src/root/uygulamalar.json"), "D:/ElifBe/src/root/uygulamalar.json"].filter(Boolean))
    if (!list && fs.existsSync(f)) try { list = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) {}
  if (!list) try { const r = await fetch("https://raw.githubusercontent.com/mihenklabs/tilmiz/main/src/root/uygulamalar.json"); if (r.ok) list = await r.json(); } catch (e) {}
  if (!list) { console.warn("uyarı: uygulamalar.json okunamadı; Diğer Tilmiz uygulamaları boş"); return []; }
  return list.filter(a => a.repo !== cfg.repo) // kendini repo alanına göre çıkarır (Tilmiz'deki gibi)
    .map(a => { const url = a.url || `https://${cfg.githubUser}.github.io/${a.repo}/`; /* kendi alan adı (url), yoksa eski adres */ return { name: a.name, ar: a.ar, color: a.color, tagline: a.tagline, url, icon: a.icon ? new URL(a.icon, url).href : url + "icons/icon-192.png" }; });
}
const DIGER_APPS = JSON.stringify(await otherApps());
const names = s => s.replaceAll("{{DIGER_APPS}}", DIGER_APPS).replaceAll("{{APP_NAME}}", cfg.name).replaceAll("{{APP_SHORT}}", cfg.shortName).replaceAll("{{DEV_NAME}}", cfg.developer)
  .replaceAll("{{GITHUB_USER}}", cfg.githubUser).replaceAll("{{REPO}}", cfg.repo).replaceAll("{{PACKAGE_ID}}", cfg.packageId)
  .replaceAll("{{THEME_COLOR}}", cfg.themeColor).replaceAll("{{TAGLINE}}", cfg.tagline)
  .replaceAll("{{CONTACT_EMAIL}}", cfg.contactEmail || "").replaceAll("{{VERSION}}", pkgVersion);

// JSON'u <script> içine güvenle koy
const safe = s => s.replace(/<\/(script)/gi, "<\\/$1");

// Tek dosya sürümünde yazı tipleri dosyanın içine gömülür (çift tıklayınca internetsiz ve doğru görünsün).
// Amiri'nin yalnızca Arapça harf alt kümesi gerekir; Latin metin Rubik ile yazılır.
function embeddedFonts() {
  const css = read("src/fonts/fonts.css");
  return css.split("@font-face").filter(b => /amiri-arabic|rubik-latin|aref-ruqaa|reem-kufi|noto-nastaliq/.test(b)).map(b => "@font-face" + b.replace(/url\(fonts\/([^)]+)\)/, (m, f) => `url(data:font/woff2;base64,${fs.readFileSync(r("src/fonts/" + f)).toString("base64")})`)).join("");
}

export function buildStandalone(p = loadParts(), fonts = true) {
  const head = `<style>\n${fonts ? embeddedFonts() : ""}${p.css}</style>\n`;
  const dataTags = p.order.map(k => `<script type="application/json" id="${k}">${safe(k === "ses" ? "[]" : p.data[k])}</script>\n`).join("");
  return names(fill(p.tpl, head, dataTags + `<script>\n${p.js}</script>\n`));
}

export function buildSite(out = r("dist/site"), p = loadParts()) {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, "data"), { recursive: true });
  const files = [];
  const emit = (rel, content) => { const f = path.join(out, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); files.push(rel.replace(/\\/g, "/")); return rel; };

  const dataUrls = {};
  for (const k of p.order) dataUrls[k] = emit(`data/${k}.${hash(p.data[k])}.json`, p.data[k]);
  const js = names(p.js);
  const jsName = emit(`app.${hash(js)}.js`, js);

  // Yazı tipleri yerelde (çevrimdışı, üçüncü tarafa istek yok)
  const fontCss = read("src/fonts/fonts.css");
  for (const f of fs.readdirSync(r("src/fonts"))) if (/\.(woff2|txt)$/.test(f)) emit("fonts/" + f, fs.readFileSync(r("src/fonts/" + f)));

  // PWA statik dosyaları (sw.js ayrıca sürümlenir)
  const pwa = r("src/pwa");
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(pwa)) {
    const rel = path.relative(pwa, f);
    if (rel === "sw.js") continue;
    const buf = fs.readFileSync(f);
    emit(rel, /\.(html|webmanifest|md|json)$/.test(rel) ? names(buf.toString("utf8")) : buf);
  }
  emit("LICENSE", fs.readFileSync(r("LICENSE")));
  // Ses dosyaları önbellek listesine (CORE) girmez; dinlendikçe service worker önbelleğe alır
  for (const h of p.audio) emit("ses/" + h + ".mp3", fs.readFileSync(r("audio/" + h + ".mp3")));
  if (p.audio.length) emit("ses/LICENSE.txt", fs.readFileSync(r("audio/LICENSE.txt")));
  emit(".nojekyll", "");

  const boot = `<script>
(function () {
  var U = ${JSON.stringify(dataUrls)}, D = window.__TO_DATA = {};
  var msg = function (t) { var a = document.getElementById("app"); if (a) a.innerHTML = '<p class="sub" style="padding-top:40px;text-align:center">' + t + "</p>"; };
  Promise.all(Object.keys(U).map(function (k) { return fetch(U[k]).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { D[k] = j; }); }))
    .then(function () { var s = document.createElement("script"); s.src = ${JSON.stringify(jsName)}; document.body.appendChild(s); })
    .catch(function () { msg("Veriler yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile."); });
})();
// Güncelleme: yeni service worker devralınca uygulama arka plandaysa öne gelince yenilenir
if ("serviceWorker" in navigator) {
  var swHad = !!navigator.serviceWorker.controller, swNew = false;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { if (swNew) location.reload(); else reg.update().catch(function () {}); } });
    }).catch(function () {});
  });
  navigator.serviceWorker.addEventListener("controllerchange", function () { if (!swHad) { swHad = true; return; } swNew = true; if (document.visibilityState !== "visible") location.reload(); });
}
</script>
`;
  const preload = Object.values(dataUrls).map(u => `<link rel="preload" href="${u}" as="fetch" crossorigin="anonymous">\n`).join("") + `<link rel="preload" href="${jsName}" as="script">\n`;
  const siteUrl = cfg.siteUrl; // kendi alan adı (20 Ara: tilmiz-osmanlica.github.io); eski adres de aynı derlemeyi yayınlar
  const seoDesc = "Türkçe konuşanlar için ücretsiz, reklamsız Osmanlı Türkçesi: Osmanlı alfabesi, okuma, yazım kuralları, rika ve diğer yazı türleri, sözlük ve kısa okuma metinleri.";
  const ld = { "@context": "https://schema.org", "@type": "WebApplication", name: cfg.name, url: siteUrl, applicationCategory: "EducationalApplication", operatingSystem: "Android, Web", inLanguage: "tr", description: seoDesc, isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, author: { "@type": "Organization", name: cfg.developer } };
  const pwaHead = `<meta name="theme-color" content="${cfg.themeColor}">
<meta name="description" content="${seoDesc}">
<link rel="canonical" href="${siteUrl}">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="${cfg.name}">
<meta property="og:title" content="${cfg.name} – ücretsiz Osmanlıca öğren"><meta property="og:description" content="${seoDesc}"><meta property="og:url" content="${siteUrl}"><meta property="og:image" content="${siteUrl}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">
${preload}`;
  const head = pwaHead + `<style>\n${fontCss}${p.css}</style>\n`;
  emit("index.html", names(fill(p.tpl, head, boot)));

  const version = hash(files.slice().sort().map(f => f + ":" + hash(fs.readFileSync(path.join(out, f)))).join("|"));
  const core = ["./", ...files.filter(f => !f.startsWith(".well-known/") && !/\.(md|txt)$/.test(f) && f !== "LICENSE" && f !== ".nojekyll" && !f.startsWith("ses/"))];
  emit("sw.js", names(read("src/pwa/sw.js")).replace("__VERSION__", version).replace("__CORE__", JSON.stringify(core)));
  return { out, files, version };
}

// Bubblewrap (Android TWA) yapılandırması: tools/android/generate.mjs projeyi bundan üretir.
// Uygulama cfg.siteUrl adresini açar (eski 0.4.2: mihenklabs.github.io/tilmiz-osmanlica/); imza anahtarı depoda tutulmaz.
export function buildTwa(out = r("dist/twa/twa-manifest.json")) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const base = cfg.siteUrl, host = new URL(base).host;
  const [maj, min = 0, pat = 0] = pkgVersion.split(".").map(Number);
  const dark = "#15120F", bg = "#F3EFE8";
  const m = {
    packageId: cfg.packageId, host, name: cfg.name, launcherName: cfg.shortName,
    display: "standalone", orientation: "portrait", themeColor: cfg.themeColor, themeColorDark: dark,
    navigationColor: cfg.themeColor, navigationColorDark: dark, navigationDividerColor: cfg.themeColor, navigationDividerColorDark: dark,
    backgroundColor: bg, enableNotifications: true, splashScreenFadeOutDuration: 300, startUrl: new URL(base).pathname,
    iconUrl: base + "icons/icon-512.png", maskableIconUrl: base + "icons/maskable-512.png", monochromeIconUrl: base + "icons/monochrome-192.png",
    webManifestUrl: base + "manifest.webmanifest", fallbackType: "customtabs",
    appVersion: pkgVersion, appVersionCode: maj * 10000 + min * 1000 + pat * 10,
    features: {}, enableSiteSettingsShortcut: false, isChromeOSOnly: false, isMetaQuest: false, minSdkVersion: 24,
    signingKey: { path: "D:/Tilmiz/tilmiz-imza/tilmiz-upload.keystore", alias: "tilmiz" },
    generatorApp: "bubblewrap-cli", shortcuts: [], additionalTrustedOrigins: [], retainedBundles: [], fingerprints: [],
  };
  fs.writeFileSync(out, JSON.stringify(m, null, 2) + "\n");
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(r("dist"), { recursive: true });
  fs.writeFileSync(r("dist/" + cfg.repo + ".html"), buildStandalone());
  const s = buildSite();
  buildTwa();
  const size = f => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
  console.log("dist/" + cfg.repo + ".html", size(r("dist/" + cfg.repo + ".html")));
  console.log("dist/site/ ", s.files.length, "dosya, sürüm", s.version, "· index.html", size(path.join(s.out, "index.html")));
}
