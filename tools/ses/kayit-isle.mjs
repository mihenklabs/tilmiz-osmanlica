// Ham kayıtların hepsini (D:/Claude/tmp/osm-kayit/ham/*.webm) güncel süzgeçle yeniden işler → mp3/*.mp3.
// Süzgeç (kırpma, seviye eşitleme) değişince çalıştırılır. Kullanım: node tools/ses/kayit-isle.mjs
import fs from "node:fs";
import path from "node:path";
import { isle } from "./kayit.mjs";
const DIR = process.env.OSM_KAYIT || "D:/Claude/tmp/osm-kayit";
const ham = fs.readdirSync(path.join(DIR, "ham")).filter(f => f.endsWith(".webm"));
for (const f of ham) await isle(path.join(DIR, "ham", f), path.join(DIR, "mp3", f.replace(".webm", ".mp3")));
console.log(`${ham.length} kayıt yeniden işlendi`);
