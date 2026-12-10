// Bubblewrap çekirdeğiyle TWA projesini dist/twa/twa-manifest.json'dan üretir ve imza ayarını ekler.
// Kullanım (tools/android içinde bir kez `npm install`; önce `npm run build`):
//   node tools/android/generate.mjs <hedef-klasör> [simge-adresi-kökü]
// Site henüz yayında değilse simgeler yerel sunucudan alınır: önce `npm run serve` (localhost:8093),
// ikinci argüman http://localhost:8093/ .
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TwaGenerator, TwaManifest, ConsoleLog } from "@bubblewrap/core";
import { integrate } from "./integrate.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const [,, outArg, iconBase] = process.argv;
if (!outArg) { console.error("Kullanım: node tools/android/generate.mjs <hedef-klasör> [http://localhost:8093/]"); process.exit(1); }
const outDir = path.resolve(outArg);
const original = JSON.parse(fs.readFileSync(path.join(root, "dist/twa/twa-manifest.json"), "utf8"));
const json = { ...original };
if (iconBase) for (const k of ["iconUrl", "maskableIconUrl", "monochromeIconUrl", "webManifestUrl"]) json[k] = json[k].replace(/^https:\/\/[^/]+\/[^/]+\//, iconBase);

fs.mkdirSync(outDir, { recursive: true });
await new TwaGenerator().createTwaProject(outDir, new TwaManifest(json), new ConsoleLog("bubblewrap"));
fs.writeFileSync(path.join(outDir, "twa-manifest.json"), JSON.stringify(original, null, 2));
const g = path.join(outDir, "app/build.gradle");
let gradle = fs.readFileSync(g, "utf8");
if (iconBase) gradle = gradle.replace(json.webManifestUrl, original.webManifestUrl); // gerçek adres yazılsın
// İmza: anahtar yolu, takma ad ve şifre yalnızca ortam değişkenlerinden okunur (release.ps1 doldurur); dosyaya şifre yazılmaz.
if (!gradle.includes("TILMIZ_KEYSTORE")) gradle = gradle.replace("    buildTypes {\n        release {\n", `    signingConfigs {
        release {
            if (System.getenv("TILMIZ_KEYSTORE")) {
                storeFile file(System.getenv("TILMIZ_KEYSTORE"))
                storePassword System.getenv("TILMIZ_KS_PASS")
                keyAlias System.getenv("TILMIZ_KEY_ALIAS") ?: "tilmiz"
                keyPassword System.getenv("TILMIZ_KEY_PASS") ?: System.getenv("TILMIZ_KS_PASS")
            }
        }
    }
    buildTypes {
        release {
            if (System.getenv("TILMIZ_KEYSTORE")) signingConfig signingConfigs.release
`);
if (!gradle.includes("TILMIZ_KEYSTORE")) throw new Error("imza ayarı eklenemedi: build.gradle biçimi değişmiş");
fs.writeFileSync(g, gradle);
fs.writeFileSync(path.join(outDir, "local.properties"), "sdk.dir=D:/Tilmiz/Android/sdk\n");
integrate(outDir); // hatırlatmalar (AlarmManager) ve Play uygulama içi değerlendirme (Tilmiz'den uyarlandı)
console.log("Proje hazır:", outDir);
