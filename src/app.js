"use strict";
// Tilmiz Osmanlıca – Türkçe konuşanlar için Osmanlı Türkçesi okuma uygulaması (GPL-3.0-or-later)
// Akış: Dersler (Harfler → Okuma → Yazım; sırayla açılır) → Talim (yalnızca öğrenilen harflerle okuma) → Terakkî (gelişim, rozetler). Üstte sözlük ve ayarlar.
// Veri: tek dosya sürümünde <script type="application/json"> etiketlerinden, site sürümünde önceden indirilen JSON'lardan okunur.
const DATA = id => { const D = window.__TO_DATA; if (D) return D[id]; return JSON.parse(document.getElementById(id).textContent); };

// ---------- veri ----------
const LET = DATA("letters"); // [harf, ad, ses, sonrakine bağlanır 1/0, örnekler, not]
const LES = DATA("lessons"); // {id, s: bölüm, t, k: "alf"|"kural", L?, steps, q?}
const W = DATA("words"); // [osmanlıca, okunuş, anlam, köken, konu] (okuma havuzu)
const SEN = DATA("sentences"); // [osmanlıca, okunuş, bugünkü Türkçe]
const TX = DATA("texts"); // {t, lv, s: [[osm, okunuş, Türkçe]]}
const DICT = DATA("dict"); // [osmanlıca, okunuş, anlam] (sözlük; kelime havuzu ve ders örnekleri de sözlüğe katılır)
const ALF = LES.filter(L => L.k === "alf");

// ---------- yardımcılar ----------
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const isAr = s => /[؀-ۿ]/.test(s);
const osm = (s, cls = "") => `<span class="ar${cls ? " " + cls : ""}" lang="ota">${esc(s)}</span>`;
const txt = s => isAr(s) ? osm(s) : esc(s);
const fmt = n => n.toLocaleString("tr-TR");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick1 = a => a[Math.floor(Math.random() * a.length)];
const dayStr = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
// Ağırlıklı seçim: zorlanılan öğeler daha sık gelir
function pickW(items, w) { const ws = items.map(w), sum = ws.reduce((a, b) => a + b, 0); let r = Math.random() * sum; for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; } return items[items.length - 1]; }

// Harf biçimleri: uzatma çizgisi (ـ, tatvil) ile baş, orta, son; her yazı tipinde bağlı görünür. Ye baş ve ortada noktalı (ي) yazılır.
const ZWJ = "ـ";
const mid = l => l === "ى" ? "ي" : l;
const FORMS = [["tek", l => l], ["baş", l => mid(l) + ZWJ], ["orta", l => ZWJ + mid(l) + ZWJ], ["son", l => ZWJ + l]];
const formsOf = L => L[3] ? FORMS : [FORMS[0], FORMS[3]];

// ---------- harf grupları ve okunabilirlik ----------
// Her harf, öğretildiği harf dersinin sırasını (1..8) taşır. Bir kelime ya da cümle, bütün harfleri öğrenilmişse gösterilir.
const GRP = {}; ALF.forEach((L, i) => L.L.forEach(c => { for (const ch of c) if (!GRP[ch]) GRP[ch] = i + 1; }));
const NORM = { "آ": "ا", "أ": "ا", "إ": "ا", "ي": "ى", "ة": "ه", "ۀ": "ه", "ؤ": "و", "ئ": "ى", "ء": "ع" };
const SKIP = /[ٔ‌‍ـ\s،.؟!:؛«»]/;
const charsOf = s => [...s].filter(c => !SKIP.test(c)).map(c => NORM[c] || c);
const levelOf = s => charsOf(s).reduce((m, c) => Math.max(m, GRP[c] || ALF.length), 0);
const LEVEL_W = W.map(w => levelOf(w[0]));
// Seçme Metinler satırları (şiir, eski dil) cümle talimine katılmaz
const POOL_S = SEN.concat(TX.filter(t => !t.src).flatMap(t => t.s)).map(s => ({ s, lv: levelOf(s[0]) }));
const TX_LV = TX.map(t => Math.max(...t.s.map(s => levelOf(s[0]))));

// ---------- kayıt ----------
const KEY = "tilmiz-osmanlica-v1";
const DEF = () => ({ v: 3, t: 0, set: { seq: true, tts: true, fx: true, hap: true, theme: "auto", acc: "firuze" }, streak: { last: "", c: 0 }, log: {}, les: {}, unl: {}, pr: {}, err: {}, werr: {}, tx: {}, bd: {}, pf: {}, m: {}, dn: 0, welcomed: 0 });
const obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
function normalize(o) {
  const d = DEF(); o = obj(o);
  const old = (+o.v || 1) < 3, ek1 = old && ((obj(o.les).ek1 || {}).b || 0) >= 6;
  const r = Object.assign(d, o, { set: Object.assign(d.set, obj(o.set)), streak: Object.assign(d.streak, obj(o.streak)), log: obj(o.log), les: obj(o.les), unl: obj(o.unl), pr: obj(o.pr), err: obj(o.err), werr: obj(o.werr), tx: obj(o.tx), bd: old ? {} : obj(o.bd), pf: obj(o.pf), m: obj(o.m), dn: +o.dn || 0 });
  delete r.p; delete r.day; // 1. sürümün kelime kartı alanları artık kullanılmıyor
  delete r.pr.ses; // sesli okuma kaldırıldı
  delete r.xp; delete r.set.goal; // XP ve günlük hedef kaldırıldı (10 Aralık 2026)
  // 2. sürümde ders, 8 sorudan en az 6 doğruyla geçilirdi (b); şimdi tamamlanınca ok = 1
  for (const k in r.les) { if (!LES.some(L => L.id === k)) { delete r.les[k]; continue; } const s = obj(r.les[k]); if (old && (s.b || 0) >= 6) s.ok = 1; delete s.b; r.les[k] = s; }
  if (ek1) r.les.ekler = { n: 1, ok: 1 }; // ekler dersi ek1'in yerini aldı
  r.v = 3; return r;
}
let S = DEF();
let loadErr = "";
try {
  const raw = localStorage.getItem(KEY);
  if (raw) try { S = normalize(JSON.parse(raw)); } catch (e) {
    // Okunamayan kayıt silinmez: ayrı bir anahtara taşınır, uygulama boş kayıtla açılır ve kullanıcıya söylenir
    try { localStorage.setItem(KEY + "-okunamadi-" + Date.now(), raw); } catch (x) {}
    loadErr = "Önceki kayıt okunamadı; silinmedi, ayrı saklandı. Yedek dosyan varsa Ayarlar → Geri yükle.";
  }
} catch (e) {}
// Eski ortak köken (mihenklabs.github.io) depolamayı üç Tilmiz uygulamasıyla paylaşıyordu; yeni adres kendi kökeni; tarayıcıdan kalıcı depolama istenir
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
// Kayıt boyutu (karakter): Ayarlar'da gösterilir; kökenin bütün localStorage'ı da ölçülür (K1, ortak kota)
const saveSize = () => { try { return (localStorage.getItem(KEY) || "").length; } catch (e) { return 0; } };
function originSize() { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || "").length; } } catch (e) {} return n; }
let saveFailed = false;
function saveBanner(on) {
  let b = document.getElementById("saveErr");
  if (!on) { if (b) b.remove(); return; }
  if (b) return;
  b = document.createElement("div"); b.id = "saveErr"; b.setAttribute("role", "alert");
  b.innerHTML = `<span>⚠️ İlerleme kaydedilemedi (tarayıcı depolaması dolu ya da kapalı).</span><button class="btn" id="saveRetry">Yeniden dene</button>`;
  document.body.appendChild(b);
  b.querySelector("#saveRetry").onclick = () => { save(); if (!saveFailed) toast("Kaydedildi."); };
}
// Ustalık motoru (src/mastery.js, Tilmiz ailesi ortak modülü): her harf, kelime, cümle ve kural sorusu S.m'de izlenir
const MS = Mastery.create(() => S.m);
// Önce ustalık motorunun seçimi (tekrar zamanı gelen > yeni > az bilinen; bu oturumda doğru bilinen hariç), havuz biterse eski ağırlık
function msPick(items, keyOf, extra = () => 1) {
  const keys = items.map(keyOf), k = MS.pick(keys, x => extra(items[keys.indexOf(x)]));
  return k !== null ? items[keys.indexOf(k)] : pickW(items, extra);
}
// Sorunun ustalık anahtarı: h: harf, w: kelime, y: yazım, c: cümle, q: kural sorusu (uygulama ve veriler değişse de metne bağlı kalır)
const mkey = q => q.mk || (q.letter ? "h:" + q.letter : q.word !== undefined ? (q.lat ? "y:" : "w:") + W[q.word][0] : null);
function save() {
  S.t = Date.now();
  // K1: hata yutulmaz; bellekteki son durum her kayıtta yeniden denenir, başarılı olunca uyarı kalkar
  try { localStorage.setItem(KEY, JSON.stringify(S)); if (saveFailed) { saveFailed = false; saveBanner(false); } }
  catch (e) { saveFailed = true; try { saveBanner(true); } catch (x) {} }
  try { natBackup(); } catch (e) {} // Android uygulamasına yedek (notify.js; kanal yoksa bir şey yapmaz)
}

// ---------- ses: efektler, titreşim, okutma ----------
let actx = null;
function fx(ok) {
  if (!S.set.fx) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, notes = ok ? [660, 880] : [220, 180];
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * 0.09); g.gain.exponentialRampToValueAtTime(0.12, t + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.16); o.connect(g).connect(actx.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.18); });
  } catch (e) {}
}
function buzz(ok) { try { if (S.set.hap && navigator.vibrate) navigator.vibrate(ok ? 15 : [35, 50, 35]); } catch (e) {} }
// Doğru okunuş: insan sesiyle kaydedilmiş ses dosyaları (tools/ses/kayit.mjs); telefonun kendi sesi kullanılmaz.
// Her okunuş düzleştirilip (sesKey) FNV-1a özetiyle (sesHash) adlandırılır: ses/<özet>.mp3 (tools/ses/liste.mjs ile aynı kural).
// DATA("ses"): sitede bulunan ses dosyalarının özetleri; tek dosya sürümünde boştur (dosyalar yanında yok).
const sesKey = s => String(s).normalize("NFC").toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/ñ/g, "n").replace(/['ʿ’‘]/g, "").replace(/-/g, " ").replace(/\s+/g, " ").trim();
function sesHash(s) { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); }
const SES = new Set((() => { try { return DATA("ses") || []; } catch (e) { return []; } })());
const sesOf = t => { const h = sesHash(sesKey(t)); return SES.has(h) ? "ses/" + h + ".mp3" : null; };
const canSpeak = t => !!(S.set.tts && sesOf(t));
let player = null;
function say(t) { const u = S.set.tts && sesOf(t); if (!u) return; try { if (player) player.pause(); player = new Audio(u); player.play().catch(() => {}); } catch (e) {} }
const sayBtn = t => canSpeak(t) ? `<button class="listen" data-say="${esc(t)}" aria-label="Doğru okunuşu dinle">🔊 Dinle</button>` : "";

// ---------- günlük kayıt ve seri ----------

function logDay(f, n) { const e = S.log[dayStr()] = S.log[dayStr()] || {}; e[f] = (e[f] || 0) + n; try { habitPing(); } catch (x) {} }
function markStudy() { const t = dayStr(); if (S.streak.last === t) return; const y = new Date(); y.setDate(y.getDate() - 1); S.streak.c = S.streak.last === dayStr(y) ? S.streak.c + 1 : 1; S.streak.last = t; }
function streakNow() { const y = new Date(); y.setDate(y.getDate() - 1); return (S.streak.last === dayStr() || S.streak.last === dayStr(y)) ? S.streak.c : 0; }
function tick(ok) { logDay("a", 1); if (ok) logDay("c", 1); markStudy(); }

// ---------- dersler ----------
// Dört bölüm, tek yol: Harfler → Okuma → Yazım (ileri). Bir ders, her birimi art arda 2 kez doğru cevaplanınca biter.
const SECS = [
  { id: "harf", t: "Harfler", d: "Harfler, okumayı en çabuk açan sırayla" },
  { id: "okuma", t: "Okuma", d: "Ünlüler, bitişik yazım, ekler, Arapça ve Farsça kelimeler" },
  { id: "yazim", t: "Yazım kuralları", d: "İleri seviye: hangi ses hangi harfle yazılır. Okuma bitince açılır." },
  { id: "yazi", t: "Yazı türleri", d: "Matbu nesihten sonra rika, talik ve kûfî yazıyla okumak" },
];
// Yazı türleri: yazı tipi ve adı. ڭ bu yazı tiplerinde yok; o harfi içeren kelimeler bu bölümde sorulmaz.
const FONTS = { rika: "rika", talik: "talik", kufi: "kûfî" };
const fcls = f => f ? "f-" + f : "";
const NEED = 2;
const lesOf = L => S.les[L.id] || null;
const passed = L => !!(lesOf(L) || {}).ok; // kilit açma için: tamamlanan ya da atlanan
const skipped = L => !!(lesOf(L) || {}).sk; // "Harfleri biliyorum" ile atlandı (başarı sayılmaz)
const earnedL = L => passed(L) && !skipped(L); // gerçekten tamamlanan (ilerleme ve rozetler bununla)
const lesUnlocked = k => S.set.seq === false || k === 0 || passed(LES[k - 1]) || !!S.unl[LES[k].id] || !!lesOf(LES[k]);
function nextLesson() { return LES.findIndex(L => !passed(L)); }
// Öğrenilen harf düzeyi: başlanmış ya da geçilmiş son harf dersi (kilit kapalıysa hepsi)
function level() { if (S.set.seq === false) return ALF.length; let n = 0; ALF.forEach((L, i) => { if (lesOf(L) || passed(L)) n = i + 1; }); return n; }
const secOpen = id => S.set.seq === false || LES.some((L, k) => L.s === id && (lesOf(L) || lesUnlocked(k)));
function lesDone(L) {
  const s = S.les[L.id] = S.les[L.id] || { n: 0 }, first = !s.ok;
  s.n = (s.n || 0) + 1; s.ok = 1; delete s.sk; s.at = dayStr();
  if (first) { logDay("L", 1); markStudy(); }
  save(); return first;
}
// "Harfleri biliyorum": bütün harf dersleri geçilmiş sayılır
function knowLetters() { ALF.forEach(L => { const s = S.les[L.id] = S.les[L.id] || { n: 0 }; if (!s.ok) { s.ok = 1; s.sk = 1; } s.at = s.at || dayStr(); }); S.welcomed = 1; save(); }

// ---------- soru üretimi ----------
// Benzer harfler: seçenekler önce aynı gövdeli harflerden gelir
const FAMILY = ["ب پ ت ث ن ى", "ج چ ح خ", "د ذ", "ر ز ژ", "س ش ص ض", "ط ظ", "ع غ", "ف ق", "ك گ ڭ ل", "و ه م", "ا لا"].map(s => s.split(" "));
const famOf = c => FAMILY.find(f => f.includes(c)) || [c];
// Benzer gövdeli harflerin ayırt edici işaretleri (yanlış cevaptan sonra gösterilir, O4)
const MARKS = { "ب": "Be: altta tek nokta", "پ": "Pe: altta üç nokta", "ت": "Te: üstte iki nokta", "ث": "Se: üstte üç nokta",
  "ن": "Nun: üstte tek nokta, çanağı daha derin", "ى": "Ye: altta iki nokta (kelime sonunda noktasız)",
  "ج": "Cim: altta tek nokta", "چ": "Çim: altta üç nokta", "ح": "Ha: noktasız", "خ": "Hı: üstte tek nokta",
  "د": "Dal: noktasız", "ذ": "Zel: üstte tek nokta", "ر": "Re: noktasız", "ز": "Ze: üstte tek nokta", "ژ": "Je: üstte üç nokta",
  "س": "Sin: noktasız", "ش": "Şın: üstte üç nokta", "ص": "Sad: noktasız", "ض": "Dad: üstte tek nokta", "ط": "Tı: noktasız", "ظ": "Zı: üstte tek nokta",
  "ع": "Ayın: noktasız", "غ": "Gayın: üstte tek nokta", "ف": "Fe: üstte tek nokta", "ق": "Kaf: üstte iki nokta",
  "ك": "Kef: içinde küçük işaret", "گ": "Gef: üstte iki çizgi", "ڭ": "Sağır kef: üstte üç nokta" };
const baseLetter = t => [...String(t).replace(/ـ/g, "")].find(ch => MARKS[ch]);
function marksNote(q, a) {
  const right = q.letter && MARKS[q.letter] ? q.letter : baseLetter(q.opts.find(o => o.ok).h);
  if (!right) return "";
  const fam = famOf(right), chosen = a >= 0 ? baseLetter(q.opts[a].h) : null;
  const shown = [right, ...(chosen && chosen !== right && fam.includes(chosen) ? [chosen] : q.opts.map(o => baseLetter(o.h)).filter(c => c && c !== right && fam.includes(c)))];
  const uniq = [...new Set(shown)].filter(c => MARKS[c]);
  return uniq.length > 1 ? uniq.map(c => MARKS[c]).join(" · ") : "";
}
const letterRow = c => LET.find(l => l[0] === c);
const lettersUpTo = g => ALF.slice(0, Math.max(1, g)).flatMap(L => L.L).map(letterRow);
const sounds = s => s.split(/[;,]\s*/).map(x => x.trim().replace(/ .*/, ""));
const soundClash = (a, b) => sounds(a).some(x => sounds(b).includes(x));
// Şık kuralı (CLASH; Tilmiz Tecvid ile aynı ilke): doğru cevapla aynı anlama gelen ya da onun da doğru sayılabileceği bir yanlış şık konmaz.
// Okumada bu, gösterilen yazılışın başka bir geçerli okunuşudur (عالم âlim/âlem, قوم kavm/kum): READS veriden (kelime havuzu, sözlük,
// cümle ve metinlerin kelime kelime eşlemesi) yazılış → okunuşlar tablosudur. CLASH elle eklenen çiftlerdir [doğru, yanında olamayacak şık].
// Test bütün bankayı tarar ("şıklarda eş anlam ve kapsama yok") ve ayrıca elle yazılmış KABUL listesine bakar.
const CLASH = [];
const tokOf = s => s.replace(/[.,!?؟:;«»“”"()…]+/g, "");
const READS = (() => { const m = new Map(), add = (o, r) => { o = tokOf(o); r = plainR(tokOf(r)); if (!o || !r) return; if (!m.has(o)) m.set(o, new Set()); m.get(o).add(r); };
  for (const x of W.concat(DICT)) add(x[0], x[1]);
  for (const s of SEN.concat(TX.flatMap(t => t.s))) { const o = s[0].split(/\s+/), r = s[1].split(/\s+/); if (o.length === r.length) o.forEach((x, i) => add(x, r[i])); }
  return m; })();
function plainR(s) { return s.toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/-/g, ""); }
// shown: gösterilen Osmanlıca yazılış (okuma sorusunda); o yazılışın bilinen başka okunuşu yanlış şık olamaz
const clash = (c, w, shown) => CLASH.some(([a, b]) => (a === c || a === "*") && b === w) || (!!shown && plainR(w) !== plainR(c) && !!(READS.get(tokOf(shown)) || { has: () => 0 }).has(plainR(tokOf(w))));
function opts4(correct, wrongs, shown) {
  const seen = new Set([correct]), o = [{ h: correct, ok: true }];
  for (const w of wrongs) { if (o.length >= 4) break; if (seen.has(w) || clash(correct, w, shown)) continue; seen.add(w); o.push({ h: w, ok: false }); }
  return shuffle(o);
}
const POS = { "baş": "başında", "orta": "ortasında", "son": "sonunda" };
// Harf sorusu. pool: sorulacak harfler; known: seçeneklerde görünebilecek harfler (öğrenilmiş olanlar)
// Türler: ses (harf → ses), harf (ses → harf), bicim (biçim → harf), yer (harf + yer → biçim)
function letterQ(pool, known, kind) {
  const L = msPick(pool, l => "h:" + l[0], l => 1 + (S.err[l[0]] || 0));
  const fam = famOf(L[0]), others = shuffle(known.filter(x => x !== L)).sort((a, b) => fam.includes(b[0]) - fam.includes(a[0]));
  kind = kind || pick1(["ses", "harf", "bicim", "bicim", "yer", "yer"]);
  if ((kind === "bicim" || kind === "yer") && L[0] === "لا") kind = "ses";
  const base = { letter: L[0] };
  if (kind === "harf") return Object.assign(base, { q: `“${L[2].split(/[;,]/)[0]}” sesini hangi harf gösterir?`, opts: opts4(L[0], others.filter(x => !soundClash(x[2], L[2])).map(x => x[0])), info: `${L[1]}: ${L[2]}` });
  if (kind === "bicim") { const [fn, f] = pick1(formsOf(L).slice(1)); return Object.assign(base, { q: `Kelimenin ${POS[fn]} böyle yazılan harf hangisi?`, show: f(L[0]), opts: opts4(L[0], others.filter(x => x[0] !== "لا").map(x => x[0])), info: `${L[1]} (${L[2]})` }); }
  if (kind === "yer") {
    const [fn, f] = pick1(formsOf(L).slice(1)), same = others.filter(x => x[0] !== "لا" && formsOf(x).some(y => y[0] === fn) && f(x[0]) !== f(L[0]));
    if (same.length >= 3) return Object.assign(base, { q: `Bu harf kelimenin ${POS[fn]} nasıl yazılır?`, show: L[0], opts: opts4(f(L[0]), same.map(x => f(x[0]))), info: `${L[1]}: ${POS[fn]} biçimi` });
  }
  return Object.assign(base, { q: "Bu harf hangi sesi verir?", show: L[0], opts: opts4(L[2], others.filter(x => !soundClash(x[2], L[2])).map(x => x[2])), info: `${L[1]}: ${L[2]}` });
}
// Okunuşa yakın ama yanlış seçenekler: yalnızca yazılışla çelişen değişiklikler.
// Ünsüzler: noktası ya da gövdesi karışan harflerin sesleri (b/t/n/y, c/ç/h, d/z/r, s/ş, f/k, m/n, v/f).
// k↔g, ı↔i, a↔e ve o/ö/u/ü birbirine çevrilmez: aynı harf (ك, ى, ا, و) bunların hepsini gösterebilir, seçenek doğru olabilir.
// و ile yazılan ünlü ise ا/ى ünlülerine çevrilebilir (yol → yal), çünkü yazılış değişir.
const SWAP = { b: "tnyp", t: "bns", n: "bty", y: "bnt", p: "bt", c: "çh", ç: "ch", h: "cç", d: "zr", r: "zd", z: "rd", s: "ş", ş: "s", k: "fl", f: "k", l: "k", m: "n", v: "yf", o: "a", ö: "e", u: "ı", ü: "i" };
const lowTr = s => s.toLocaleLowerCase("tr");
const plain = s => lowTr(s).replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u");
function nearMiss(reading, n = 3) {
  const cap = reading[0] !== lowTr(reading[0]), low = lowTr(reading), out = new Set();
  const idx = shuffle([...low].map((c, i) => i).filter(i => SWAP[low[i]]));
  for (const i of idx) for (const r of shuffle([...SWAP[low[i]]])) {
    let v = low.slice(0, i) + r + low.slice(i + 1);
    if (cap) v = v[0].toLocaleUpperCase("tr") + v.slice(1);
    if (plain(v) !== plain(reading)) out.add(v);
    if (out.size >= n * 3) break;
  }
  // kısa kelimelerde tek değişiklik yetmezse ikinci bir harf de değiştirilir
  if (out.size < n) for (const v of [...out]) for (const w of nearMiss1(v)) if (plain(w) !== plain(reading)) out.add(w);
  // hâlâ azsa: aynı harfle başlayan, uzunluğu yakın başka kelimelerin okunuşları
  if (out.size < n) for (const w of shuffle(W.map(x => x[1])).sort((x, y) => (lowTr(y)[0] === low[0]) - (lowTr(x)[0] === low[0]))) { if (out.size >= n) break; if (!w.includes(" ") && Math.abs(w.length - low.length) <= 1 && plain(w) !== plain(reading)) out.add(w); }
  return shuffle([...out]).slice(0, n);
}
function nearMiss1(v) { const low = lowTr(v), r = []; [...low].forEach((c, i) => { if (SWAP[c]) for (const x of SWAP[c]) r.push(low.slice(0, i) + x + low.slice(i + 1)); }); return r; }
function wordQ(i) {
  const w = W[i];
  return { q: "Nasıl okunur?", show: w[0], opts: opts4(w[1], nearMiss(w[1], 6), w[0]), say: w[1], word: i };
}
function sentQ(item) {
  const [o, r] = item.s, toks = r.split(" "), cands = shuffle(toks.map((t, i) => i).filter(i => /[a-zçğıöşüâîûñ]{2,}/i.test(toks[i])));
  const wrong = [];
  for (const i of cands) { const m = toks[i].match(/^(.*?)([.,!?؟]*)$/); const ot = o.split(/\s+/)[i]; for (const v of nearMiss(m[1], cands.length > 1 ? 3 : 5)) { if (ot && clash(m[1], v, ot)) continue; const t2 = toks.slice(); t2[i] = v + m[2]; wrong.push(t2.join(" ")); } if (wrong.length >= 6) break; }
  return { q: "Bu cümle nasıl okunur?", show: o, long: true, opts: opts4(r, shuffle(wrong)), say: r, mk: "c:" + o };
}
const wordsUpTo = g => W.map((w, i) => i).filter(i => LEVEL_W[i] <= g);
const sentsUpTo = g => POOL_S.filter(x => x.lv <= g);
// Uzun kelimeler daha sık: okumayı ilerletir
const wordPick = (ids, g) => msPick(ids, i => "w:" + W[i][0], i => 1 + (S.werr[i] || 0) + (LEVEL_W[i] === g ? 1 : 0) + Math.max(0, charsOf(W[i][0]).length - 3));
const sentPick = ss => msPick(ss, x => "c:" + x.s[0]);

// Yazım sorusu: okunuşu verilen Arapça/Farsça kelimenin doğru yazılışı. Yanlışlar aynı sesi veren başka harflerle yazılır
// (s: س ص ث, z: ز ذ ض ظ, t: ت ط, h: ح ه خ, k: ك ق). Başka bir kelimenin doğru yazılışı seçenek olmaz.
const SPELL = { "س": "صث", "ص": "سث", "ث": "سص", "ز": "ذضظ", "ذ": "زضظ", "ض": "زذظ", "ظ": "زذض", "ت": "ط", "ط": "ت", "ح": "هخ", "خ": "ح", "ك": "ق", "ق": "ك" };
const KNOWN_SP = new Set(W.map(w => w[0]).concat(DICT.map(d => d[0])));
function spellVariants(o) {
  const out = new Set(), cs = [...o];
  cs.forEach((c, i) => { if (!SPELL[c] || (c === "ه")) return; for (const r of SPELL[c]) { if (r === "ه" && i === cs.length - 1) continue; const v = cs.slice(); v[i] = r; const s = v.join(""); if (!KNOWN_SP.has(s)) out.add(s); } });
  return [...out];
}
const SPELLABLE = W.map((w, i) => i).filter(i => "af".includes(W[i][3]) && !W[i][0].includes(" ") && spellVariants(W[i][0]).length >= 3);
function spellQ(i) {
  const w = W[i];
  return { q: "Nasıl yazılır?", lat: w[1], opts: opts4(w[0], shuffle(spellVariants(w[0]))), info: `${w[1]}: ${w[3] === "a" ? "Arapça" : "Farsça"} kelime, aslındaki harflerle yazılır.`, word: i };
}

// Ders birimleri: her birim art arda NEED kez doğru cevaplanınca öğrenilmiş sayılır
function lessonUnits(L) {
  if (L.k === "alf") {
    const g = ALF.indexOf(L) + 1, known = lettersUpTo(g);
    const units = L.L.map(c => { const l = letterRow(c); return { key: c, label: c, gen: () => letterQ([l], known, pick1(["ses", "harf", "bicim", "bicim", "yer", "yer"])) }; });
    const ws = wordsUpTo(g), mine = ws.filter(i => LEVEL_W[i] === g);
    if (ws.length >= 3) units.push({ key: "kelime", label: "kelime", gen: () => wordQ(wordPick(mine.length >= 3 ? mine : ws, g)) });
    const ss = sentsUpTo(g).filter(x => x.lv === g);
    if (g >= 2 && ss.length >= 2) units.push({ key: "cumle", label: "cümle", gen: () => sentQ(sentPick(ss)) });
    return units;
  }
  if (L.k === "yazi") {
    const ws = W.map((w, i) => i).filter(i => !W[i][0].includes("ڭ") && charsOf(W[i][0]).length >= (L.font === "kufi" ? 2 : 3)), ss = POOL_S.filter(x => !x.s[0].includes("ڭ") && x.s[0].split(" ").length <= 4);
    const units = Array.from({ length: 6 }, (_, k) => ({ key: "k" + k, gen: () => fontQ(wordQ(wordPick(ws, ALF.length)), L.font) }));
    if (L.font === "rika") units.push({ key: "c0", gen: () => fontQ(sentQ(sentPick(ss)), L.font) }, { key: "c1", gen: () => fontQ(sentQ(sentPick(ss)), L.font) });
    return units;
  }
  return L.q.map((x, k) => ({ key: k, need: 1, gen: () => (q => Object.assign(q, { opts: opts4(x.c[0], shuffle(x.c.slice(1)), /okunur/.test(q.q) ? q.show : undefined), mk: "q:" + L.id + ":" + k }))(splitQ(x.q)) }));
}
const fontQ = (q, f) => Object.assign(q, { font: f, q: q.long ? `Bu ${FONTS[f]} cümle nasıl okunur?` : `Bu ${FONTS[f]} yazı nasıl okunur?` });
const yaziPool = W.map((w, i) => i).filter(i => !W[i][0].includes("ڭ") && charsOf(W[i][0]).length >= 3);
// Sorudaki tırnaklı ifade kartta büyük gösterilir: “مدرسه” nasıl okunur? → [مدرسه] Nasıl okunur?  “kız” nasıl yazılır? → [kız] Nasıl yazılır?
function splitQ(q) {
  const m = q.match(/^“([^”]+)”\s*(kelimesinde|kelimesinin|kelimesi)?\s*(.*)$/);
  if (!m) return { q };
  const rest = m[3][0].toLocaleUpperCase("tr") + m[3].slice(1);
  if (!isAr(m[1])) return /yazılır/.test(m[3]) ? { q: rest, lat: m[1] } : { q };
  const pre = { kelimesinde: "Bu kelimede ", kelimesinin: "Bu kelimenin ", kelimesi: "Bu kelime " }[m[2]];
  return { q: pre ? pre + m[3] : rest, show: m[1] };
}
// Zorlanılan harf ve kelimeler: yanlışta +2, doğruda −1
function noteResult(q, ok) {
  const bump = (o, k) => { o[k] = Math.max(0, (o[k] || 0) + (ok ? -1 : 3)); if (!o[k]) delete o[k]; };
  if (q.letter) bump(S.err, q.letter);
  if (q.word !== undefined) bump(S.werr, q.word);
}

// ---------- soru motoru ----------
// Ders kipi (units): birimler bitene kadar sorar; yanlış birim birkaç soru sonra yeniden gelir.
// Serbest kip (gen): antrenman; kullanıcı “Bitir” diyene kadar sürer.
// Doğru cevapta kısa bir “Doğru!” gösterilip sonraki soruya geçilir; yanlışta doğrusu gösterilir, “Devam” beklenir.
// “Önceki” ile cevaplanmış kartlara dönülüp bakılabilir.
let gq = null;
const AUTO_MS = 900;
function startQuiz(o) {
  gq = Object.assign({ hist: [], peek: null, right: 0, wrong: 0, cur: null, v: view }, o);
  if (gq.units) gq.units.forEach(u => Object.assign(u, { st: 0, wait: 0, done: false, miss: 0 }));
  // O2: aynı dersin yarım kalan durumu varsa (birim adımları, tekrar kuyruğu, doğru/yanlış) oradan devam
  const sq = S.q;
  if (gq.units && gq.qid && sq && sq.id === gq.qid && Date.now() - sq.t < 7 * 864e5) {
    for (const [k, st, wait, done, miss] of sq.u || []) { const u = gq.units.find(x => String(x.key) === String(k)); if (u) Object.assign(u, { st, wait, done: !!done, miss }); }
    gq.right = sq.r || 0; gq.wrong = sq.w || 0;
  }
  quizNext();
}
function pickUnit() {
  const open = gq.units.filter(u => !u.done); if (!open.length) return null;
  let c = open.filter(u => u.wait <= 0 && u !== gq.lastU); if (!c.length) c = open.filter(u => u !== gq.lastU); if (!c.length) c = open;
  return pickW(c, u => 1 + u.miss);
}
function quizNext() {
  if (!gq) return;
  if (gq.cur) { gq.hist.push(gq.cur); if (gq.hist.length > 40) gq.hist.shift(); }
  gq.peek = null;
  if (gq.units) { gq.units.forEach(u => u.wait--); const u = pickUnit(); if (!u) return quizEnd(); gq.lastU = u; gq.cur = { q: u.gen(), u, a: null }; }
  else {
    const rt = gq.retry || [], i = (rt.forEach(r => r.n--), rt.findIndex(r => r.n <= 0));
    gq.cur = { q: i >= 0 ? (q => Object.assign({}, q, { opts: shuffle(q.opts.slice()) }))(rt.splice(i, 1)[0].q) : gq.gen(), a: null };
  }
  render(); window.scrollTo(0, 0);
}
const unitsDone = () => gq.units.filter(u => u.done).length;
function qCard(q) {
  const big = q.lat ? `<div class="latbig">${esc(q.lat)}</div>` : q.show ? `<div class="${q.long ? "mid" : "big"}">${osm(q.show, fcls(q.font))}</div>` : `<div class="trbig">${esc(q.q)}</div>`;
  return `<section class="tile card qcard"><span class="badge">${q.show || q.lat ? esc(q.q) : "Soru"}</span>${big}</section>`;
}
function qOpts(q, a) {
  return `<div class="opts${q.long ? " one" : ""}">${q.opts.map((o, k) => { let c = ""; if (a !== null) c = o.ok ? "ok" : k === a ? "no" : "dim"; return `<button class="${c}" data-qo="${k}" ${a !== null ? "disabled" : ""}>${txt(o.h)}</button>`; }).join("")}</div>`;
}
function quizView() {
  const peek = gq.peek !== null, c = peek ? gq.hist[gq.peek] : gq.cur, q = c.q, a = c.a;
  const prog = gq.units ? unitsDone() / gq.units.length + gq.units.reduce((s, u) => s + (u.done ? 0 : Math.min(u.st, NEED - 1) / NEED), 0) / gq.units.length : 0;
  let h = `<div class="top"><button class="linkbtn" id="qBack">← ${esc(gq.backLabel || "Geri")}</button><span class="streak">${gq.units ? `${unitsDone()}/${gq.units.length} öğrenildi` : `${gq.right} doğru · ${gq.wrong} yanlış`}</span></div>
    <h2>${esc(gq.title)}</h2>${gq.units ? `<div class="meter"><i style="width:${Math.round(100 * prog)}%"></i></div>` : ""}`;
  if (peek) h += `<p class="note mut peekn">Önceki soru (${gq.hist.length - gq.peek} soru önce)</p>`;
  h += qCard(q) + qOpts(q, a);
  if (a !== null) {
    const ok = a >= 0 && q.opts[a].ok, right = q.opts.find(o => o.ok).h;
    h += `<div class="fb" role="status"><div class="verdict ${ok ? "good" : "bad"}">${ok ? "Doğru!" : a < 0 ? "Bilmiyorum dedin." : "Yanlış."}</div>${ok ? "" : `<div class="m">Doğrusu: ${txt(right)}</div>`}${q.info && !ok ? `<div class="t">${esc(q.info)}</div>` : ""}${!ok && marksNote(q, a) ? `<div class="t marks">${esc(marksNote(q, a))}</div>` : ""}</div>`;
  }
  const canPrev = peek ? gq.peek > 0 : gq.hist.length > 0;
  h += `<div class="row qnav">${canPrev ? `<button class="btn" id="qPrev">‹ Önceki</button>` : ""}`;
  if (peek) h += `<button class="btn primary" id="qFwd">${gq.peek < gq.hist.length - 1 ? "Sonraki ›" : "Soruya dön ›"}</button>`;
  else if (a !== null) h += `${q.say ? sayBtn(q.say) : ""}<button class="btn primary" id="qNext">Devam</button>`;
  h += `</div>`;
  if (!peek && a === null) h += `<div class="links"><button class="linkbtn" id="qDunno">Bilmiyorum</button>${gq.units ? "" : `<button class="linkbtn" id="qEnd">Bitir</button>`}</div>`;
  else if (!peek && !gq.units) h += `<div class="links"><button class="linkbtn" id="qEnd">Bitir</button></div>`;
  app.innerHTML = h;
  $("#qBack").onclick = () => { const b = gq.back; gq = null; b ? b() : render(); };
  const pv = $("#qPrev"); if (pv) pv.onclick = () => { gq.peek = peek ? gq.peek - 1 : gq.hist.length - 1; render(); };
  const fw = $("#qFwd"); if (fw) fw.onclick = () => { gq.peek = gq.peek < gq.hist.length - 1 ? gq.peek + 1 : null; render(); };
  const nx = $("#qNext"); if (nx) nx.onclick = quizNext;
  const en = $("#qEnd"); if (en) en.onclick = quizEnd;
  if (peek) return;
  const answer = k => {
    const cur = gq.cur; cur.a = k; const ok = k >= 0 && q.opts[k].ok;
    if (ok) gq.right++; else gq.wrong++;
    if (k >= 0) fx(ok); buzz(ok); noteResult(q, ok);
    { const mk = mkey(q); if (mk) MS.answer(mk, ok); }
    tick(ok);
    if (gq.id) { const o = S.pr[gq.id] = S.pr[gq.id] || { r: 0, w: 0 }; o[ok ? "r" : "w"]++; o.p = pctStep(o, ok); }
    if (!gq.units && !ok) (gq.retry = gq.retry || []).push({ q, n: 2 }); // yanlış soru talimde yeniden gelir
    if (cur.u) { const u = cur.u; if (ok) { u.st++; if (u.st >= (u.miss ? NEED : u.need || NEED)) u.done = true; } else { u.st = 0; u.wait = 2; u.miss++; } }
    if (gq.units && gq.qid) S.q = { id: gq.qid, u: gq.units.map(u => [u.key, u.st, u.wait, u.done ? 1 : 0, u.miss]), r: gq.right, w: gq.wrong, t: Date.now() };
    save(); checkBadges(); render();
    if (ok && q.say) say(q.say);
    const heard = ok && q.say && canSpeak(q.say); // sesli kart: Devam'a basılana kadar kalır (O1)
    if (ok && !heard) setTimeout(() => { if (gq && gq.cur === cur && gq.peek === null) quizNext(); }, AUTO_MS);
    else if (heard) { const n = $("#qNext"); if (n) n.focus({ preventScroll: true }); }
    else { if (q.say) say(q.say); const n = $("#qNext"); if (n) n.focus({ preventScroll: true }); }
  };
  app.querySelectorAll("[data-qo]").forEach(b => b.onclick = () => answer(+b.dataset.qo));
  const dn = $("#qDunno"); if (dn) dn.onclick = () => answer(-1);
}
function quizEnd() {
  const g = gq; if (!g) return;
  if (g.qid && S.q && S.q.id === g.qid) delete S.q; // ders bitti ya da sonuç gösterildi: yarım kayıt kalkar
  const total = g.right + g.wrong, full = !g.units || g.units.every(u => u.done), res = g.onDone ? g.onDone(full) : null;
  gq = null;
  if (!g.units && g.id && total) { const o = S.pr[g.id] = S.pr[g.id] || { r: 0, w: 0 }; o.f = (o.f || 0) + 1; save(); } // bitirilen talim
  checkBadges();
  const good = total && g.right >= total * 0.75;
  app.innerHTML = `<section class="tile done"><div class="ar" lang="ota">${full && (g.units || good) ? "آفرين" : "غيرت"}</div>
    <p><b>${g.right}/${total} doğru.</b></p><p>${esc(res || (good ? "Aferin!" : total ? "Biraz daha talimle olacak." : "Hiç soru cevaplamadın."))}</p></section>
    ${full && g.units && g.next >= 0
      ? `<div class="row"><button class="btn" id="rAgain">Tekrar çalış</button><button class="btn primary" id="rNext">Sonraki derse geç</button></div><div class="links"><button class="linkbtn" id="rBack">${esc(g.backLabel || "Geri")}</button></div>`
      : `<div class="row"><button class="btn" id="rBack">${esc(g.backLabel || "Geri")}</button><button class="btn primary" id="rAgain">${g.units ? "Yeniden çalış" : "Devam et"}</button></div>`}
    ${reviewNative() ? "" : nudgeCard()}`;
  bindNudge(() => { const c = document.querySelector(".nudge"); if (c) c.remove(); });
  $("#rBack").onclick = () => { g.back ? g.back() : render(); };
  const rn = $("#rNext"); if (rn) rn.onclick = () => { S.unl[LES[g.next].id] = 1; save(); goLesson(g.next); };
  $("#rAgain").onclick = () => startQuiz(Object.assign({}, g, { units: g.again ? g.again() : g.units, hist: [], cur: null, right: 0, wrong: 0, lastU: null }));
}

// ---------- görünümler ----------
let view = "dersler";
let lv = { mode: "list" }; // Dersler
let av = { mode: "hub" }; // Talim
const hdr = `<span class="hdi"><button class="ib" data-hd="sozluk" aria-label="Sözlük" title="Sözlük"><span class="emo" aria-hidden="true">📖</span></button><button class="ib" data-hd="ayarlar" aria-label="Ayarlar">⚙</button></span>`;
const streakTxt = () => { const st = streakNow(); return st ? "🔥 " + st + " gün" : ""; };

// Dersler: tek yol, sırayla; dört bölüm
function goLesson(k) { lv = { mode: "les", k, step: 0 }; gq = null; if (view !== "dersler") nav("dersler"); else { render(); window.scrollTo(0, 0); } }
function lessonsView() {
  if (gq) return quizView();
  if (lv.mode === "les") return lessonPage(lv.k);
  const nk = nextLesson(), np = LES.filter(earnedL).length, fresh = !S.welcomed && !Object.keys(S.les).length;
  let h = `<div class="top"><div class="brand"><span class="ar" lang="ota">ت</span>{{APP_NAME}}</div><div class="streak">${streakTxt()}</div>${hdr}</div>` + recoveryCard(true);
  if (fresh) h += `<section class="welcome askl"><b>Hoş geldin!</b><p>Burada Osmanlı Türkçesini, yani Türkçenin Arap harfleriyle yazılan eski hâlini okumayı öğreneceksin: önce harfler, sonra okuma; yazım kuralları ve yazı türleri ileri seviyededir.</p>
    <div class="askq"><span class="ar" lang="ota">ا ب ت</span><b>Osmanlıca harfleri biliyor musun?</b></div>
    <div class="askb"><button class="btn primary" id="wStart"><b>Hayır</b><small>Harflerden başlayayım</small></button><button class="btn" id="wKnow"><b>Evet</b><small>Doğrudan okumaya geçeyim</small></button></div></section>`;
  else if (nk >= 0) h += `<div class="nextc"><span>${fresh ? "İlk ders" : "Kaldığın yerden devam"} · ${esc(SECS.find(s => s.id === LES[nk].s).t)}</span><b>${esc(LES[nk].t)}</b><p>${esc(lesDesc(LES[nk]))}</p><button class="btn" data-les="${nk}">${lesOf(LES[nk]) ? "Devam et" : "Başla"}</button></div>`;
  else h += `<div class="nextc"><span>Bütün dersler bitti</span><b>Aferin!</b><p>Artık talimlerle okumanı hızlandırabilirsin.</p><button class="btn" id="goTrain">Talime git</button></div>`;
  if (!fresh && !S.tour && LES.some(earnedL)) h += `<section class="nudge" id="tourOffer"><b>🧭 Uygulamayı kısaca tanımak ister misin?</b><p>Sekmeler, sözlük ve ayarlar nerede; yarım dakikalık bir tur.</p><div class="row"><button class="btn primary" id="tourYes">Turu başlat</button><button class="btn" id="tourNo">Gerek yok</button></div></section>`;
  else if (!fresh) h += nudgeCard();
  h += `<div class="sh2"><b>Ders yolu</b><span>${np}/${LES.length}</span></div><div class="meter"><i style="width:${100 * np / LES.length}%"></i></div>`;
  if (!folds.has("_les")) { folds.add("_les"); folds.add("s-" + (nk >= 0 ? LES[nk].s : SECS[0].id)); }
  for (const sec of SECS) {
    const ls = LES.map((L, k) => [L, k]).filter(([L]) => L.s === sec.id), done = ls.filter(([L]) => passed(L)).length;
    // Her bölüm dokununca aşağı açılır; ilk açılışta sıradaki dersin bölümü açık gelir
    h += fold("s-" + sec.id, `<span class="fsec"><b>${esc(sec.t)}</b><small><span class="hl">${done}/${ls.length}</span> · ${esc(sec.d)}</small></span>`, `<div class="lesl">${ls.map(([L, k]) => lesRow(L, k)).join("")}</div>`);
  }
  h += `<p class="note mut">${S.set.seq === false ? "Ders kilidi kapalı: bütün dersler açık. Ayarlar’dan yeniden açabilirsin." : "Dersler sırayla açılır. Doğru bildiğin soru yeniden sorulmaz; yanlış yaptığın soru biraz sonra yeniden gelir ve art arda iki kez doğru bilince geçer. Harfler farklı soru türleriyle iki kez sorulur. Konuyu zaten biliyorsan kilitli derse dokunup açabilirsin."}</p>`;
  app.innerHTML = h;
  const gt = $("#goTrain"); if (gt) gt.onclick = () => nav("antrenman");
  const ty = $("#tourYes"); if (ty) ty.onclick = () => startTour(0);
  const tn = $("#tourNo"); if (tn) tn.onclick = () => { S.tour = 1; save(); render(); };
  app.querySelectorAll("details.fold").forEach(d => d.addEventListener("toggle", () => { if (d.open) folds.add(d.dataset.f); else folds.delete(d.dataset.f); }));
  bindNudge(render); bindRecovery();
  const ws = $("#wStart"); if (ws) ws.onclick = () => { S.welcomed = 1; save(); goLesson(0); };
  const wk = $("#wKnow"); if (wk) wk.onclick = () => { knowLetters(); checkBadges(); toast("Harf dersleri tamam sayıldı. Okuma bölümü açıldı."); render(); };
  app.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const k = +b.dataset.les, L = LES[k];
    if (!lesUnlocked(k)) {
      if (!confirm(`Önerilen: önce “${LES[k - 1].t}” dersini bitirmen.\n\nBu konuyu zaten biliyorsan “${L.t}” dersinin kilidini açabilirsin. Açılsın mı?`)) return;
      S.unl[L.id] = 1;
    }
    S.welcomed = 1; save(); goLesson(k);
  });
}
const lesDesc = L => L.k === "alf" ? "Yeni harfler: " + L.L.join(" ") : L.steps.map(s => s.h).join(" · ");
function lesRow(L, k) {
  const s = lesOf(L), open = lesUnlocked(k), ok = passed(L);
  const sub = !open ? "🔒 Önceki dersi bitir" : ok ? (skipped(L) ? "Atlandı (harfleri biliyorum)" : "Tamamlandı") : s ? "Başlandı" : "Başlanmadı";
  const icon = L.k === "alf" ? L.L.join(" ") : (L.steps.find(x => x.ex && x.ex.length) || { ex: [[""]] }).ex[0][0];
  return `<button class="hub${open ? "" : " locked"}${ok ? " passed" : ""}" data-les="${k}"><span class="ar ${fcls(L.font)}" lang="ota">${esc(icon)}</span><span><strong>${ok ? "✓ " : ""}${esc(L.t)}</strong><span>${esc(sub)}</span></span></button>`;
}
function exRows(ex, font) { return ex && ex.length ? `<div class="exlist">${ex.map(e => `<div class="exr">${osm(e[0], fcls(font))}<span><b>${esc(e[1])}</b>${e[2] && e[2] !== e[1] ? `<small>${esc(e[2])}</small>` : ""}</span>${sayBtn(e[1])}</div>`).join("")}</div>` : ""; }
// Harf örnekleri: o derse kadar öğrenilen harflerle okunabilen kelimelerden; yoksa harf verisindeki örnekler
function examplesFor(c, g) {
  const ws = W.filter((w, i) => LEVEL_W[i] <= g && charsOf(w[0]).includes(NORM[c] || c)).slice(0, 3).map(w => [w[0], w[1], w[2]]);
  return ws.length ? ws : letterRow(c)[4].slice(0, 2);
}
function letterTable(L) {
  const g = ALF.indexOf(L) + 1;
  return `<div class="lgrid">${L.L.map(letterRow).map(l => `<div class="lcard"><div class="lhead">${osm(l[0], "lbig")}<span><b>${esc(l[1])}</b><small>Ses: ${esc(l[2])}</small></span></div>
    <div class="forms">${formsOf(l).map(([n, f]) => `<div>${osm(f(l[0]))}<small>${n}</small></div>`).join("")}</div>
    <p class="note">${esc(l[5])}</p>${exRows(examplesFor(l[0], g))}</div>`).join("")}</div>`;
}
function lessonPage(k) {
  const L = LES[k], alf = L.k === "alf", steps = L.steps.length + (alf ? 1 : 0), i = Math.min(lv.step, steps - 1);
  let body;
  if (alf && i === steps - 1) body = `<h3>Harfler, sesleri ve biçimleri</h3><p>Her harfin tek başına, başta, ortada ve sondaki biçimi; altında yalnızca bildiğin harflerle yazılmış örnekler:</p>${letterTable(L)}`;
  else { const s = L.steps[i]; body = `<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>${exRows(s.ex, s.font)}`; }
  app.innerHTML = `<div class="top"><button class="linkbtn" id="lBack">← Dersler</button><span class="streak">${i + 1}/${steps}</span></div>
    <h2>${esc(L.t)}</h2><div class="stepbar">${Array.from({ length: steps }, (_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</div>
    <section class="lesson step">${body}</section>
    <div class="row">${i > 0 ? `<button class="btn" id="lPrev">Geri</button>` : ""}${i < steps - 1 ? `<button class="btn primary" id="lNext">İleri</button>` : `<button class="btn primary" id="lQuiz">Alıştırmaya başla</button>`}</div>
    ${i < steps - 1 ? `<div class="links"><button class="linkbtn" id="lSkip">Doğrudan alıştırmaya geç</button></div>` : ""}`;
  $("#lBack").onclick = () => { lv = { mode: "list" }; render(); };
  const pr = $("#lPrev"); if (pr) pr.onclick = () => { lv.step = i - 1; render(); window.scrollTo(0, 0); };
  const nx = $("#lNext"); if (nx) nx.onclick = () => { lv.step = i + 1; render(); window.scrollTo(0, 0); };
  const quiz = () => {
    if (!lesOf(L)) { S.les[L.id] = { n: 0 }; save(); } // başlanan harf dersi talimde harflerini açar
    const lk = LES.indexOf(L);
    startQuiz({ title: L.t, qid: "L:" + L.id, units: lessonUnits(L), again: () => lessonUnits(L), backLabel: "Dersler", back: () => { lv = { mode: "list" }; render(); },
      next: lk + 1 < LES.length ? lk + 1 : -1, // ders bitince "Sonraki derse geç"
      onDone: full => { if (!full) return "Ders yarıda kaldı. Kaldığın yerden yeniden başlayabilirsin."; const first = lesDone(L), nk = nextLesson(); if (!gq.wrong) { S.pf[L.id] = 1; save(); } return (first ? "Dersi bitirdin!" : "Ders pekişti.") + (nk >= 0 && first ? ` Sıradaki ders açıldı: “${LES[nk].t}”.` : "") + (alf && first ? " Talim’de yeni harflerle okuyabilirsin." : ""); } });
  };
  const q = $("#lQuiz"); if (q) q.onclick = quiz;
  if (lv.resume) { lv.resume = 0; return quiz(); } // O2: sayfa yenilenince yarım kalan alıştırmaya dön
  const sk = $("#lSkip"); if (sk) sk.onclick = quiz;
}

// Talim (antrenman): yalnızca öğrenilen harflerle
function goTrain(p) { av = p; gq = null; if (view !== "antrenman") nav("antrenman"); else { render(); window.scrollTo(0, 0); } }
const TR_MODES = [
  { id: "harf", t: "Harfler ve biçimleri", d: "Harfin sesi, başta, ortada ve sondaki biçimi", g: "ـبـ", ok: g => g >= 1, gen: g => letterQ(lettersUpTo(g), lettersUpTo(g)) },
  { id: "kelime", t: "Kelime oku", d: "Kelimenin doğru okunuşunu seç", g: "بابا", ok: g => wordsUpTo(g).length >= 4, gen: g => wordQ(wordPick(wordsUpTo(g), g)) },
  { id: "cumle", t: "Cümle oku", d: "Cümlenin doğru okunuşunu seç", g: "بو نه؟", ok: g => sentsUpTo(g).length >= 3, gen: g => sentQ(sentPick(sentsUpTo(g))) },
  { id: "yazi", t: "Yazı türleri", d: "Rika, talik ve kûfî yazıyla kelime ve cümle oku", g: "رقعه", ok: () => secOpen("yazi") && level() >= ALF.length, lock: "Yazı türleri bölümü açılınca", gen: () => { const f = pick1(Object.keys(FONTS)); return Math.random() < 0.25 && f === "rika" ? fontQ(sentQ(pick1(POOL_S.filter(x => !x.s[0].includes("ڭ") && x.s[0].split(" ").length <= 4))), f) : fontQ(wordQ(wordPick(yaziPool, ALF.length)), f); } },
  { id: "yazim", t: "Yazım", d: "İleri: Arapça ve Farsça kelimelerin doğru yazılışını seç", g: "ص س ث", ok: () => secOpen("yazim") && level() >= ALF.length, lock: "Yazım kuralları bölümü açılınca", gen: () => spellQ(msPick(SPELLABLE, i => "y:" + W[i][0], i => 1 + (S.werr[i] || 0))) },
];
function mixedQ(g) {
  const r = Math.random(), ws = wordsUpTo(g), ss = sentsUpTo(g);
  if (r < 0.3 || ws.length < 4) return letterQ(lettersUpTo(g), lettersUpTo(g));
  if (r < 0.7 || ss.length < 3) return TR_MODES[1].gen(g);
  return TR_MODES[2].gen(g);
}
function trainQuiz(m) {
  const g = level();
  startQuiz({ id: m.id, title: m.t, gen: () => m.gen(g), backLabel: "Talim", back: () => { av = { mode: "hub" }; render(); } });
}
function trainView() {
  if (gq) return quizView();
  if (av.mode === "text") return textPage(av.k);
  const g = level();
  let h = `<h2>Talim${hdr}</h2>`;
  if (!g) {
    h += `<div class="empty">Talimler öğrendiğin harflerle açılır. Önce Dersler’deki ilk dersi bitir.<div class="row"><button class="btn primary" id="toLes">İlk derse git</button></div></div>`;
    app.innerHTML = h; $("#toLes").onclick = () => goLesson(0); return;
  }
  const known = lettersUpTo(g).map(l => l[0]);
  h += TR_MODES.map((m, k) => { const ok = m.ok(g), o = S.pr[m.id]; return `<button class="hub" data-tm="${k}" ${ok ? "" : "disabled"}><span class="ar" lang="ota">${esc(m.g)}</span><span><strong>${esc(m.t)}</strong><span>${esc(ok ? m.d : (m.lock || "Biraz daha harf öğrenince") + " açılır")}${o ? ` · ${o.r} doğru` : ""}</span></span></button>`; }).join("");
  // Okuma metinleri: bu uygulama için yazılanlar; ardından Seçme Metinler: aslı Osmanlıca yazılmış metinlerden parçalar (src alanı olanlar)
  const txRow = k => { const t = TX[k], open = TX_LV[k] <= g; return `<button class="hub" data-tx="${k}" ${open ? "" : "disabled"}><span class="ar" lang="ota">${esc(t.s[0][0].split(" ").slice(0, 2).join(" "))}</span><span><strong>${esc(t.t)}${S.tx[k] ? ' <span class="pill ok">okundu</span>' : ""}</strong><span>${open ? (t.src ? esc(t.src.split(",")[0]) : "") : "🔒 Gereken harfleri öğrenince açılır"}</span></span></button>`; };
  const own = TX.map((t, k) => k).filter(k => !TX[k].src), famous = TX.map((t, k) => k).filter(k => TX[k].src);
  // Metinler: iki satır; dokununca ayrı sayfada metin listesi
  const LISTS = { own: ["Alıştırma metinleri", "Bu uygulama için yazılmış kısa okuma metinleri", own, "قرائت"], src: ["Seçme Metinler", "Aslı Osmanlıca yazılmış ibretlik metinlerden kısa parçalar", famous, "منتخب"] };
  if (av.mode === "txlist") {
    const [t, d, ks] = LISTS[av.w];
    app.innerHTML = `<div class="top"><button class="linkbtn" id="tlBack">← Talim</button></div><h2>${esc(t)}</h2><p class="sub">${esc(d)}.</p>` + ks.map(txRow).join("");
    $("#tlBack").onclick = () => { av = { mode: "hub" }; render(); };
    app.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => goTrain({ mode: "text", k: +b.dataset.tx, w: av.w }));
    return;
  }
  h += `<h3 class="sec">Metinler</h3>` + Object.entries(LISTS).filter(([, x]) => x[2].length).map(([w, [t, d, ks, ar]]) => { const n = ks.filter(k => TX_LV[k] <= g).length, rd = ks.filter(k => S.tx[k]).length;
    return `<button class="hub" data-txl="${w}" ${n ? "" : "disabled"}><span class="ar" lang="ota">${ar}</span><span><strong>${esc(t)}</strong><span>${n ? esc(d) + (rd ? ` · ${rd}/${ks.length} okundu` : "") : "🔒 Gereken harfleri öğrenince açılır"}</span></span></button>`; }).join("");
  app.innerHTML = h;
  app.querySelectorAll("[data-txl]").forEach(b => b.onclick = () => goTrain({ mode: "txlist", w: b.dataset.txl }));
  app.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => trainQuiz(TR_MODES[+b.dataset.tm]));
  app.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => goTrain({ mode: "text", k: +b.dataset.tx }));
}

// Okuma metni: kelimeye dokununca okunuşu görünür; cümlenin okunuşu ve bugünkü Türkçesi açılabilir
function textPage(k) {
  const t = TX[k], open = av.open || (av.open = {});
  app.innerHTML = `<div class="top"><button class="linkbtn" id="tBack">← ${av.w ? (av.w === "src" ? "Seçme Metinler" : "Alıştırma metinleri") : "Talim"}</button></div>
    <h2>${esc(t.t)}</h2>${t.src ? `<p class="txsrc">${esc(t.src)}</p>` : ""}<p class="sub">Önce kendin okumayı dene. Bir kelimeye dokununca okunuşu görünür.</p>
    ${t.src ? `<section class="flowtx" dir="rtl">${t.s.map(([o, r], i) => { const rs = r.split(" "); return `<p class="fline">${o.split(" ").map((x, j) => `<span class="fw${(open[i + ":" + j] || open.all) ? " on" : ""}" data-w="${i}:${j}">${osm(x)}<small>${esc(rs[j] || "")}</small></span>`).join(" ")}</p>`; }).join("")}</section>
      <div class="srow"><button class="linkbtn" data-sr="all">${open.all ? "Okunuşu gizle" : "Okunuşu göster"}</button><button class="linkbtn" data-st="all">${open.tall ? "Anlamı gizle" : "Anlamı göster"}</button></div>
      ${open.tall ? `<section class="trall">${t.s.map(x => `<p>${esc(x[2])}</p>`).join("")}</section>` : ""}` : t.s.map(([o, r, tr], i) => { const os = o.split(" "), rs = r.split(" "); return `<section class="sent">
      <div class="interlin">${os.map((x, j) => `<button class="wchip${(open[i + ":" + j] || open[i]) ? "" : " hid"}" data-w="${i}:${j}">${osm(x)}<small>${esc(rs[j] || "")}</small></button>`).join("")}</div>
      <div class="srow"><button class="linkbtn" data-sr="${i}">${open[i] ? "Okunuşu gizle" : "Okunuşu göster"}</button><button class="linkbtn" data-st="${i}">${open["t" + i] ? "Anlamı gizle" : "Anlamı göster"}</button></div>
      ${open["t" + i] ? `<p class="trline">${esc(tr)}</p>` : ""}</section>`; }).join("")}
    <div class="row"><button class="btn primary" id="tDone">${S.tx[k] ? "Yeniden okudum" : "Okudum"}</button></div>
    <p class="note mut">${t.src ? "Metnin aslı Osmanlıca yazılmıştır; okunuş ve bugünkü Türkçesi bu uygulama için hazırlandı." : "Metinler bu uygulama için yazıldı; yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler."}</p>`;
  $("#tBack").onclick = () => { av = av.w ? { mode: "txlist", w: av.w } : { mode: "hub" }; render(); };
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { open[b.dataset.w] = !open[b.dataset.w]; textPage(k); });
  app.querySelectorAll("[data-sr]").forEach(b => b.onclick = () => { open[b.dataset.sr] = !open[b.dataset.sr]; textPage(k); });
  app.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { open["t" + b.dataset.st] = !open["t" + b.dataset.st]; textPage(k); });
  $("#tDone").onclick = () => { const first = !S.tx[k]; S.tx[k] = dayStr(); logDay("t", 1); markStudy(); save(); checkBadges(); toast(first ? `“${t.t}” okundu.` : "Tekrar okumak pekiştirir."); av = av.w ? { mode: "txlist", w: av.w } : { mode: "hub" }; render(); };
}

// Terakkî: seri, takvim, bütün bölümlerin ilerlemesi, rozetler ve temalar; her bölüm tek satırdan dokununca büyür
const studyDays = () => Object.values(S.log).filter(e => (e.a || 0) + (e.xp || 0) + (e.L || 0) + (e.t || 0) > 0).length;
const todayC = () => (S.log[dayStr()] || {}).c || 0;
// Aylık çalışma takvimi (Tilmiz'deki gibi): renk o günün doğru cevap sayısına göre koyulaşır
let calM = null; // [yıl, ay] (0 tabanlı); null = bu ay
const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const dayC = e => (e.c || 0) + (e.xp ? Math.round(e.xp / 2) : 0); // 0.2 öncesi kayıtlarda XP vardı
const dayLv = e => { const c = dayC(e), any = c + (e.a || 0) + (e.L || 0) + (e.t || 0) + (e.xp || 0); return !any ? 0 : c >= 50 ? 3 : c >= 20 ? 2 : 1; };
function calSummary() {
  const ym = dayStr().slice(0, 7), act = Object.keys(S.log).filter(k => k.startsWith(ym) && dayLv(S.log[k])).length;
  const w7 = [...Array(7).keys()].map(i => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return dayLv(S.log[dayStr(d)] || {}); });
  return `<b>Çalışma takvimi</b><small>${MONTHS[new Date().getMonth()]} ayında <span class="hl">${act} gün</span> çalıştın${streakNow() ? ` · 🔥 ${streakNow()} gün seri` : ""}</small><span class="wk7" aria-label="Son 7 gün">${w7.map(l => `<i class="l${l}"></i>`).join("")}</span>`;
}
function calBlock() {
  const now = new Date(), [y, m] = calM || [now.getFullYear(), now.getMonth()], days = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7, today = dayStr();
  let act = 0, cor = 0, les = 0, cells = "";
  for (let i = 0; i < lead; i++) cells += `<i class="cd pad"></i>`;
  for (let d = 1; d <= days; d++) {
    const k = dayStr(new Date(y, m, d)), e = S.log[k] || {}, lv = dayLv(e);
    if (lv) act++; cor += dayC(e); les += e.L || 0;
    cells += `<i class="cd l${lv}${k === today ? " today" : ""}${k > today ? " fut" : ""}" title="${d} ${MONTHS[m]}: ${dayC(e)} doğru">${d}</i>`;
  }
  const first = Object.keys(S.log).sort()[0], minKey = (first || today).slice(0, 7), key = `${y}-${String(m + 1).padStart(2, "0")}`;
  return `<div class="statsbox cal"><div class="sh"><b>${MONTHS[m]} ${y}</b><span class="calnav"><button class="linkbtn" data-cal="-1" ${key > minKey ? "" : "disabled"} aria-label="Önceki ay">‹</button><button class="linkbtn" data-cal="1" ${key < today.slice(0, 7) ? "" : "disabled"} aria-label="Sonraki ay">›</button></span></div>
    <div class="calgrid">${["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"].map(t => `<b>${t}</b>`).join("")}${cells}</div>
    <div class="sf"><span><b>${act}</b> gün çalıştın</span><span><b>${fmt(cor)}</b> doğru</span><span><b>${les}</b> ders bitti</span><span><b>${studyDays()}</b> toplam gün</span></div>
    <p class="note mut"><span class="key l1"><i></i>çalıştın</span> <span class="key l2"><i></i>20+ doğru</span> <span class="key l3"><i></i>50+ doğru</span></p></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-cal]"); if (!b || b.disabled) return;
  const now = new Date(), [y, m] = calM || [now.getFullYear(), now.getMonth()], d = new Date(y, m + +b.dataset.cal, 1);
  calM = [d.getFullYear(), d.getMonth()]; if (view === "gelisim") growth();
});
// Terakkî bölümleri: tek satırlık özet, dokununca aynı yerde büyür (Tilmiz'deki gibi)
const folds = new Set();
const fold = (id, sum, body) => `<details class="fold" data-f="${id}"${folds.has(id) ? " open" : ""}><summary><span class="fsum">${sum}</span></summary>${body}</details>`;
const bar = (t, a, n, extra = "") => `<div class="covrow"><span>${t}</span><b>${fmt(a)}/${fmt(n)}${extra}</b></div><div class="meter"><i style="width:${n ? Math.min(100, 100 * a / n) : 0}%"></i></div>`;
const pct = (r, w) => r + w ? Math.round(100 * r / (r + w)) : 0;

// Rozetler: kademeli hedefler; durumdan hesaplanır, kazanıldığı gün S.bd'de tutulur. Her rozet bir değer (val) ve hedef (n) taşır.
const secDone = id => LES.filter(L => L.s === id).every(earnedL);
const corrects = () => Object.values(S.pr).reduce((a, o) => a + (o.r || 0), 0);
// Talim yüzdesi: doğru cevap kalan yolun %8'ini ekler, yanlış %12 düşürür; eski kayıtta başarı oranından başlar
const pctOf = o => o.p !== undefined ? o.p : (o.r || o.w) ? Math.round(100 * (o.r || 0) / ((o.r || 0) + (o.w || 0)) * Math.min(1, ((o.r || 0) + (o.w || 0)) / 40)) : 0;
const pctStep = (o, ok) => { const p = pctOf(o); return Math.round((ok ? p + (100 - p) * 0.08 : p * 0.88) * 10) / 10; };
const prR = id => (S.pr[id] || {}).r || 0;
const BADGE_CATS = [["ders", "Dersler"], ["talim", "Talim"], ["duzen", "Düzen"], ["okuma", "Okuma ve sözlük"]];
const BADGES = [];
const badge = (id, i, t, d, cat, val, n = 1) => BADGES.push({ id, i, t, d, cat, val, n });
const tier = (cat, idf, i, title, desc, val, list, ids = {}) => list.forEach(n => badge(ids[n] || idf + n, i, title(n), desc(n), cat, val, n));
badge("ilk", "🌱", "İlk adım", "İlk dersi bitir", "ders", () => LES.filter(earnedL).length);
badge("harf", "ا", "Elifbâ", "Bütün harf derslerini bitir", "ders", () => +secDone("harf"));
badge("okuma", "📖", "Okur", "Okuma bölümünü bitir", "ders", () => +secDone("okuma"));
badge("yazim", "✒️", "Kâtip", "Yazım kurallarını bitir", "ders", () => +secDone("yazim"));
badge("yazi", "🖋️", "Hattat", "Yazı türlerini bitir", "ders", () => +secDone("yazi"));
tier("ders", "L", "📗", n => n === LES.length ? "Bütün dersler" : n + " ders", n => n === LES.length ? "Bütün dersleri bitir" : n + " ders bitir", () => LES.filter(earnedL).length, [5, 10, 15, LES.length]);
tier("ders", "pf", "💎", n => n === 1 ? "Kusursuz" : n + " kusursuz ders", n => n === 1 ? "Bir dersi hiç yanlış yapmadan bitir" : n + " dersi hiç yanlış yapmadan bitir", () => Object.keys(S.pf).length, [1, 5, 10]);
tier("talim", "d", "🎯", n => fmt(n) + " doğru", n => "Talimde toplam " + fmt(n) + " doğru cevap", corrects, [25, 100, 250, 500, 1000, 2500, 5000]);
tier("talim", "kh", "ب", n => fmt(n) + " harf", n => "Harfler ve biçimleri talimi: " + fmt(n) + " doğru", () => prR("harf"), [50, 250]);
tier("talim", "kk", "🔤", n => fmt(n) + " kelime", n => "Kelime oku talimi: " + fmt(n) + " doğru", () => prR("kelime"), [50, 250, 1000]);
tier("talim", "kc", "💬", n => fmt(n) + " cümle", n => "Cümle oku talimi: " + fmt(n) + " doğru", () => prR("cumle"), [25, 100, 500]);
tier("talim", "ky", "✍️", n => fmt(n) + " yazım", n => "Yazım talimi: " + fmt(n) + " doğru", () => prR("yazim"), [25, 100]);
tier("talim", "kr", "🪶", n => fmt(n) + " hat", n => "Yazı türleri talimi: " + fmt(n) + " doğru", () => prR("yazi"), [25, 100]);
tier("duzen", "s", "🔥", n => n + " gün seri", n => n + " gün üst üste çalış", () => streakNow(), [3, 7, 14, 30, 60, 100, 365]);
tier("duzen", "g", "🗓️", n => n + " çalışma günü", n => "Toplam " + n + " gün çalış", studyDays, [5, 10, 25, 50, 100]);
tier("okuma", "m", "📜", n => n === TX.length ? "Kitap kurdu" : n === 1 ? "İlk metin" : n + " metin", n => n === TX.length ? "Bütün okuma metinlerini oku" : n + " okuma metni oku", () => Object.keys(S.tx).length, [1, 3, TX.length], { 1: "metin1", [TX.length]: "metinler" });
tier("okuma", "sz", "🔎", n => n === 1 ? "Lügat" : n + " kez sözlük", n => n === 1 ? "Sözlüğü aç" : "Sözlüğü " + n + " kez aç", () => S.dn || 0, [1, 10, 50]);
const BADGE_IDS = new Set(BADGES.map(b => b.id));
const badgeCount = () => Object.keys(S.bd).filter(id => BADGE_IDS.has(id)).length;
// Temalar: rozet sayısıyla açılır (Tilmiz'deki gibi)
const THEMES = [["firuze", "Firuze", 0], ["zumrut", "Zümrüt", 5], ["lacivert", "Lacivert", 10], ["bordo", "Bordo", 16], ["mor", "Mor", 24], ["kehribar", "Kehribar", 32], ["altin", "Altın gece", 42]];
function checkBadges() {
  const before = badgeCount(), fresh = BADGES.filter(b => { if (S.bd[b.id]) return false; try { return b.val() >= b.n; } catch (e) { return false; } });
  if (!fresh.length) return 0;
  fresh.forEach(b => S.bd[b.id] = dayStr()); save();
  const th = THEMES.find(x => x[2] > before && x[2] <= badgeCount());
  toast((fresh.length === 1 ? `🏅 Yeni rozet: ${fresh[0].t}` : `🏅 ${fresh.length} yeni rozet`) + (th ? ` · 🎨 “${th[1]}” teması açıldı` : ""));
  return fresh.length;
}
function mosaic() { // her rozet bir yıldız karo; kazanıldıkça merkezden dışa renkli bir desen tamamlanır
  const n = BADGES.length, cols = 10, rows = Math.ceil(n / cols), cx = (cols - 1) / 2, cy = (rows - 1) / 2, got = badgeCount();
  const cells = [...Array(n).keys()].sort((a, b) => Math.hypot(a % cols - cx, Math.floor(a / cols) - cy) - Math.hypot(b % cols - cx, Math.floor(b / cols) - cy));
  const ring = i => { const d = Math.hypot(i % cols - cx, Math.floor(i / cols) - cy); return d < 1.6 ? "m1" : d < 3 ? "m2" : d < 4.4 ? "m3" : "m4"; };
  const star = "M0,-9 L2.6,-6.3 6.4,-6.4 6.3,-2.6 9,0 6.3,2.6 6.4,6.4 2.6,6.3 0,9 -2.6,6.3 -6.4,6.4 -6.3,2.6 -9,0 -6.3,-2.6 -6.4,-6.4 -2.6,-6.3Z";
  return `<svg class="mosaic" viewBox="0 0 ${cols * 20} ${rows * 20}" role="img" aria-label="Rozet mozaiği: ${got}/${n} karo">${cells.map((c, k) => `<path transform="translate(${(c % cols) * 20 + 10},${Math.floor(c / cols) * 20 + 10})" class="${k < got ? ring(c) : "m0"}" d="${star}"/>`).join("")}</svg>`;
}
// Rozete dokununca büyüyen pencere: simge, ad, ne yapılacağı, kazanıldığı gün ya da ilerleme
function badgeOpen(id) {
  const b = BADGES.find(x => x.id === id); if (!b) return;
  const got = S.bd[b.id], v = Math.min(b.n, (() => { try { return b.val(); } catch (e) { return 0; } })());
  const d = got ? new Date(got + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "";
  const el = document.createElement("div"); el.className = "bmodal"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", b.t);
  el.innerHTML = `<div class="bcard${got ? " on" : ""}"><div class="bic">${got ? esc(b.i) : "🔒"}</div><b>${esc(b.t)}</b><p>${esc(b.d)}</p>
    ${got ? `<p class="bwhen">🏅 ${esc(d)} tarihinde kazandın</p>` : `<div class="meter"><i style="width:${Math.round(100 * v / b.n)}%"></i></div><p class="bwhen">${fmt(v)} / ${fmt(b.n)}</p>`}
    <button class="btn" id="bClose">Kapat</button></div>`;
  document.body.appendChild(el);
  const close = () => { el.classList.add("out"); setTimeout(() => el.remove(), 180); };
  el.onclick = e => { if (e.target === el || e.target.id === "bClose") close(); };
  el.querySelector("#bClose").focus({ preventScroll: true });
}
// Gelişim tablosunun verisi: Osmanlıca'nın başlıkları (SECS) ve dersleri; her dersin ustalık anahtarları
function lessonKeys(L) {
  if (L.k === "alf") { const g = ALF.indexOf(L) + 1; return L.L.map(c => "h:" + c).concat(wordsUpTo(g).filter(i => LEVEL_W[i] === g).map(i => "w:" + W[i][0]), sentsUpTo(g).filter(x => x.lv === g).map(x => "c:" + x.s[0])); }
  if (L.k === "kural") return L.q.map((x, k) => "q:" + L.id + ":" + k);
  return []; // yazı türleri: aynı kelimeler başka yazıyla; ayrı ustalık tutulmaz
}
const lessonState = (L, k) => passed(L) ? (skipped(L) ? "skip" : "done") : lesOf(L) ? "started" : lesUnlocked(k) ? "open" : "locked";
const progressSections = () => SECS.map(x => ({ id: x.id, title: x.t,
  lessons: LES.map((L, k) => [L, k]).filter(([L]) => L.s === x.id).map(([L, k]) => ({ id: L.id, title: L.t, state: lessonState(L, k), keys: lessonKeys(L) })),
  keys: x.id === "yazim" ? SPELLABLE.map(i => "y:" + W[i][0]) : [] }));
const harfExtra = (hard, nl) => `<div class="pgx">${bar("Bildiğin harfler", nl, LET.length)}<p class="note mut">${Object.keys(S.pf).length} ders hiç yanlış yapmadan bitti.</p>
  <div class="sh"><b>Zorlandığın harfler</b></div>${hard.length ? `<div class="hardl">${hard.map(([c]) => `<span class="chip">${osm(c)} ${esc((letterRow(c) || ["", c])[1])}</span>`).join("")}</div><p class="note mut">Talim bu harfleri daha sık sorar; doğru bildikçe listeden düşerler.</p>` : `<p class="note mut">Henüz belirgin bir zorluk yok; yanlış yaptığın harfler burada birikir.</p>`}</div>`;
function growth() {
  const np = LES.filter(earnedL).length, lvn = level(), nl = lvn ? lettersUpTo(lvn).length : 0, earned = badgeCount();
  const hard = Object.entries(S.err).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const nxT = THEMES.find(x => x[2] > earned), acc = S.set.acc || "firuze";
  // Ortak Gelişim tablosu (src/progress.js): başlık → dersler → tamamlanma ve pratikle oturma (ustalık motoru)
  const rows = Progress.build(progressSections(), MS), all = Progress.overall(progressSections(), MS);
    app.innerHTML = `<h2>Terakkî${hdr}</h2>
    <div class="stats"><div class="stat"><b>${streakNow()}</b><span>gün seri</span></div><div class="stat"><b>${np}/${LES.length}</b><span>ders bitti</span></div><div class="stat"><b>${earned}/${BADGES.length}</b><span>rozet</span></div></div>
    ${fold("cal", calSummary(), calBlock())}
    ${Progress.render(rows, { fold, esc, extra: id => id === "harf" ? harfExtra(hard, nl) : "" })}
    ${all ? `<p class="note mut pgnote">Pratikle oturma: ${esc(Progress.mtxt(all))}. Bir harf, kelime ya da soru ancak farklı günlerde (aralıklarla) üç kez doğru bilinince “öğrenildi” sayılır; aynı gün tekrar tekrar bilmek artırmaz, yanlış cevap biraz geri götürür.</p>` : ""}
    ${fold("rw", `<span class="rwrow"><span class="rwmini">${mosaic()}</span><span class="rwt"><b>Rozetler <span class="hl">${earned}/${BADGES.length}</span></b><small>${nxT ? `${nxT[2] - earned} rozet sonra “${nxT[1]}” teması` : "Bütün temalar açık"}</small></span></span>`,
      `<div class="rwbody"><div class="rwbig">${mosaic()}</div><p class="note mut">Her rozet mozaiğe bir karo ekler. Bir rozete dokunursan ayrıntısını görürsün.</p>
      <div class="sh"><b>Tema</b></div>
      <div class="themes">${THEMES.map(([id, t, need]) => { const open = earned >= need; return `<button data-acc="${id}" class="th th-${id}" aria-pressed="${acc === id}" ${open ? "" : "disabled"}><i></i>${t}${open ? "" : `<small>🔒 ${need}</small>`}</button>`; }).join("")}</div>
      ${BADGE_CATS.map(([c, t]) => { const list = BADGES.filter(b => b.cat === c); return `<div class="sh bcat"><b>${t}</b><span>${list.filter(b => S.bd[b.id]).length}/${list.length}</span></div><div class="badges">${list.map(b => `<button class="bdg${S.bd[b.id] ? " on" : ""}" data-bd="${b.id}"><span>${S.bd[b.id] ? esc(b.i) : "🔒"}</span><b>${esc(b.t)}</b></button>`).join("")}</div>`; }).join("")}</div>`)}`;
  app.querySelectorAll("[data-bd]").forEach(b => b.onclick = () => badgeOpen(b.dataset.bd));
  app.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => { S.set.acc = b.dataset.acc; save(); applyTheme(); growth(); });
  app.querySelectorAll("details.fold").forEach(d => d.addEventListener("toggle", () => { if (d.open) folds.add(d.dataset.f); else folds.delete(d.dataset.f); }));
}

// Sözlük: sözlük dosyası + kelime havuzu + ders örnekleri; Osmanlıca yazıda, okunuşta ya da anlamda arar
const DICT_ALL = (() => {
  const seen = new Set(), out = [];
  const add = (o, r, m) => { const k = o + "|" + plain(r); if (!o || seen.has(k)) return; seen.add(k); out.push([o, r, m]); };
  DICT.forEach(d => add(d[0], d[1], d[2])); W.forEach(w => add(w[0], w[1], w[2]));
  LES.forEach(L => L.steps.forEach(s => (s.ex || []).forEach(e => add(e[0], e[1], e[2]))));
  return out.sort((a, b) => plain(a[1]).localeCompare(plain(b[1]), "tr"));
})();
const arKey = s => charsOf(s).join("");
// Derslerde ve talimde okuduğun kelimeler: başladığın derslerin örnekleri + öğrendiğin harflerle okunabilen kelime havuzu
function learnedKeys() {
  const ks = new Set(), lv = level(), add = (o, r) => ks.add(o + "|" + plain(r));
  LES.forEach(L => { if (lesOf(L) || passed(L)) L.steps.forEach(st => (st.ex || []).forEach(e => add(e[0], e[1]))); });
  if (lv) wordsUpTo(lv).forEach(i => add(W[i][0], W[i][1]));
  return ks;
}
const dkey = d => d[0] + "|" + plain(d[1]);
function dictFind(q) {
  const L = learnedKeys(), mine = d => L.has(dkey(d));
  q = q.trim();
  if (!q) return DICT_ALL.filter(mine).concat(DICT_ALL.filter(d => !mine(d)));
  let r;
  if (isAr(q)) { const k = arKey(q); r = DICT_ALL.filter(d => arKey(d[0]).includes(k)); }
  else { const k = plain(q).replace(/['ʿ’-]/g, ""), f = s => plain(s).replace(/['ʿ’-]/g, ""); r = DICT_ALL.filter(d => f(d[1]).includes(k) || f(d[2]).includes(k)).sort((a, b) => f(b[1]).startsWith(k) - f(a[1]).startsWith(k)); }
  return r.filter(mine).concat(r.filter(d => !mine(d)));
}
let dq = "";
function dictView() {
  S.dn = (S.dn || 0) + 1; save(); checkBadges();
  app.innerHTML = `<div class="top"><button class="linkbtn" id="dBack">← Geri</button></div><h2>Sözlük <span class="ar" lang="ota">لغت</span></h2>
    <p class="sub">Osmanlıca yazıyla, okunuşla ya da bugünkü anlamla ara. Derslerde okuduğun kelimeler en üstte.</p>
    <input id="dq" class="dq" type="search" placeholder="ör. kitâb, كتاب, okul" value="${esc(dq)}" autocomplete="off" spellcheck="false">
    <div id="dres"></div>`;
  const row = d => `<div class="exr">${osm(d[0])}<span><b>${esc(d[1])}</b><small>${esc(d[2])}</small></span></div>`; // sözlükte ses yok (kullanıcı kararı)
  const draw = () => {
    const r = dictFind(dq), L = learnedKeys(), mine = r.filter(d => L.has(dkey(d))), rest = r.filter(d => !L.has(dkey(d))), max = 100;
    const shownMine = mine.slice(0, max), shownRest = rest.slice(0, Math.max(0, max - shownMine.length));
    $("#dres").innerHTML = `<p class="note mut">${fmt(r.length)} kelime${r.length > max ? `, ilk ${max}’ü gösteriliyor` : ""}</p>
      ${shownMine.length ? `<h3 class="sec dsec">📖 Derslerde okuduğun kelimeler <small>${fmt(mine.length)}</small></h3><div class="dlist">${shownMine.map(row).join("")}</div>` : ""}
      ${shownRest.length ? `${shownMine.length ? `<h3 class="sec dsec">Sözlükteki diğer kelimeler <small>${fmt(rest.length)}</small></h3>` : ""}<div class="dlist">${shownRest.map(row).join("")}</div>` : ""}`;
  };
  $("#dq").oninput = e => { dq = e.target.value; draw(); };
  $("#dBack").onclick = () => { if (history.length > 1) history.back(); else nav("dersler"); };
  draw();
}

// Ayarlar
const pills = (key, list) => `<div class="pills">${list.map(([v, t]) => `<button data-set="${key}" data-v="${v}" aria-pressed="${String(S.set[key]) === String(v)}">${t}</button>`).join("")}</div>`;
function exportText() { return JSON.stringify({ app: "tilmiz-osmanlica", v: 3, at: new Date().toISOString(), S }); }
function importText(t) {
  let o; try { o = JSON.parse(t); } catch (e) { return "Dosya okunamadı: geçerli bir yedek değil."; }
  if (!o || o.app !== "tilmiz-osmanlica" || !o.S || typeof o.S !== "object") return "Bu dosya Tilmiz Osmanlıca yedeği değil.";
  S = normalize(o.S); save(); applyTheme(); return null;
}
// Eski adresten kurtarma (20 Ara taşıması; Tilmiz Arapça'daki kurtar.html yolunun uyarlaması): 0.4.0/0.4.1'den doğrudan
// yeni adrese geçenin Android yedeği yok, eski kaydı mihenklabs.github.io kökeninde kalır. "Eski ilerlememi geri getir" aynı
// sekmede eski adresin kurtar.html sayfasına gider; o sayfa kaydı bu tarafın ürettiği tek kullanımlık anahtarla AES-GCM ile
// şifreleyip #geri-<paket> ile geri yollar (gizli iframe yolu depolama bölümlemesi yüzünden güvenilir değil). Anahtar 5 dakika geçerli.
const REC_NEW = "https://tilmiz-osmanlica.github.io", REC_OLD = "https://mihenklabs.github.io", REC_PAGE = REC_OLD + "/tilmiz-osmanlica/kurtar.html";
const REC_KEY = KEY + "-return-key", REC_TTL = 300000;
const recOn = () => location.origin === REC_NEW || !!window.__recTest;
const hasProgress = o => !!o && ["les", "log", "p"].some(k => Object.keys(obj(o[k])).length > 0);
function recoveryCard(main) {
  if (!recOn() || (main && (!localEmpty() || S.nbReset))) return "";
  return `<section class="nudge" id="recCard"><b>Güncellemeden sonra ilerlemen görünmüyor mu?</b><p>Eski adresteki kaydını bu cihazda arayacağız. Burada da ilerleme varsa önce sana soracağız.</p><button class="btn" id="findOld">Eski ilerlememi geri getir</button></section>`;
}
function bindRecovery() { const b = $("#findOld"); if (b) b.onclick = () => { try { location.replace(recoveryURL()); } catch (e) { toast("Aktarım başlatılamadı."); } }; }
function recoveryURL() {
  const secret = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))));
  localStorage.setItem(REC_KEY, JSON.stringify({ secret, time: Date.now() }));
  return REC_PAGE + "#don-" + secret;
}
async function receiveTransfer(packet) {
  let pending = null;
  try { pending = JSON.parse(localStorage.getItem(REC_KEY)); } catch (e) {}
  try { localStorage.removeItem(REC_KEY); } catch (e) {}
  if (!pending || !pending.secret || Date.now() - pending.time > REC_TTL) { toast("Aktarımın süresi doldu. “Eski ilerlememi geri getir”e yeniden bas; eski kayıt korunuyor."); return "expired"; }
  if (packet === "empty") { toast("Eski adreste bu tarayıcıda kayıt bulunamadı. Uygulamayı kullandığın tarayıcıda dene."); return "empty"; }
  let raw;
  try {
    const bytes = v => Uint8Array.from(atob(v), c => c.charCodeAt(0));
    const key = await crypto.subtle.importKey("raw", bytes(pending.secret), "AES-GCM", false, ["decrypt"]);
    const p = bytes(decodeURIComponent(packet).replace(/-/g, "+").replace(/_/g, "/"));
    raw = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: p.slice(0, 12) }, key, p.slice(12)));
  } catch (e) { toast("Aktarım verisi doğrulanamadı. Eski kayıt korunuyor."); return "bad"; }
  return applyOldRecord(raw);
}
function applyOldRecord(raw) {
  let data; try { data = JSON.parse(raw); } catch (e) { data = null; }
  if (!hasProgress(data)) { toast("Eski kayıtta ilerleme bulunamadı. Şimdiki kayıt değiştirilmedi."); return "none"; }
  const sum = o => Object.values(obj(o.les)).filter(x => x && x.ok).length + " ders, " + Object.keys(obj(o.log)).length + " çalışma günü";
  const before = localStorage.getItem(KEY);
  if (!localEmpty() || loadErr) {
    if (!confirm("Eski kayıt: " + sum(data) + "\nŞimdiki kayıt: " + sum(S) + "\n\nEski kayıt şimdikinin yerini alacak; kayıtlar birleştirilmez. Şimdiki kaydın bir kopyası bu cihazda saklanır. Devam edilsin mi?")) { toast("Şimdiki kayıt korundu."); return "kept"; }
  }
  try {
    if (before) { const snap = KEY + "-aktarim-oncesi-" + Date.now(); localStorage.setItem(snap, before); if (localStorage.getItem(snap) !== before) throw Error(); }
    S = normalize(data); save(); if (saveFailed) throw Error();
  } catch (e) { if (before) try { localStorage.setItem(KEY, before); S = normalize(JSON.parse(before)); } catch (x) {} toast("Kayıt cihazda saklanamadı. Eski kayıt korunuyor."); return "fail"; }
  applyTheme(); checkBadges(); toast("Eski ilerlemen geri yüklendi."); lv = { mode: "list" }; render();
  return "ok";
}
function handleTransferReturn() {
  if (!recOn() || !location.hash.startsWith("#geri-")) return false;
  const packet = location.hash.slice(6);
  try { history.replaceState(null, "", location.pathname); } catch (e) {}
  window.__recDone = receiveTransfer(packet);
  return true;
}
// Sıfırlama: S.nbReset bilerek sıfırlandığını kalıcı olarak işaretler. Android köprüsü o an kapalıysa yedek dolu kalır; sonraki açılışta
// gelen eski yedek yüklenmez ve boş kayıt yedeğe gönderilir (notify.js). Yedek gönderme/geri yükleme eşzamanlıdır, araya giremez.
function doReset() { S = Object.assign(DEF(), { nbReset: 1 }); save(); try { natBackup(true, true); } catch (e) {} applyTheme(); toast("İlerleme sıfırlandı."); lv = { mode: "list" }; nav("dersler"); }
// Basılı tutunca çalışan düğme (yanlışlıkla basılmasın): doluş çubuğu ms boyunca dolar, erken bırakınca iptal. Klavyede Enter/boşluk basılı tutulur.
function holdButton(b, ms, done) {
  if (!b) return;
  let t0 = 0, raf = 0;
  const bar = b.querySelector(".holdbar"), set = p => { if (bar) bar.style.width = (p * 100) + "%"; };
  const stop = () => { cancelAnimationFrame(raf); t0 = 0; set(0); };
  const step = () => { const p = Math.min(1, (Date.now() - t0) / ms); set(p); if (p >= 1) { stop(); done(); } else raf = requestAnimationFrame(step); };
  const start = e => { if (t0) return; if (e) e.preventDefault(); t0 = Date.now(); raf = requestAnimationFrame(step); };
  b.addEventListener("pointerdown", start); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, stop));
  b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") start(e); });
  b.addEventListener("keyup", e => { if (e.key === "Enter" || e.key === " ") stop(); });
  b.addEventListener("click", e => { e.preventDefault(); if (!t0) toast("Sıfırlamak için düğmeyi basılı tut."); });
  b.addEventListener("contextmenu", e => e.preventDefault());
}
function settings() {
  app.innerHTML = `<div class="top"><button class="linkbtn" id="setBack">← Geri</button></div><h2>Ayarlar</h2>
  <div class="set"><h3>Ders kilidi</h3><p>Açıkken dersler sırayla açılır. Kapatırsan bütün dersler ve antrenmanlarda bütün harfler açık olur.</p>${pills("seq", [[true, "Sırayla aç"], [false, "Kilidi kapat"]])}</div>
  ${secDone("harf") ? "" : `<div class="set"><h3>Harfleri biliyorum</h3><p>Harf derslerini bitmiş sayar; Okuma bölümü ve bütün harflerle talim açılır.</p><button class="btn" id="setKnow">Harf derslerini atla</button></div>`}
  <div class="set"><h3>Ses</h3>${pills("tts", [[true, "Açık"], [false, "Sessiz"]])}</div>
  ${remCard()}
  <div class="set"><h3>Ses efektleri ve titreşim</h3>${pills("fx", [[true, "Ses efektleri açık"], [false, "Kapalı"]])}<div style="height:8px"></div>${pills("hap", [[true, "Titreşim açık"], [false, "Kapalı"]])}</div>
  <div class="set"><h3>Görünüm</h3>${pills("theme", [["auto", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]])}</div>
  ${recoveryCard(false)}<div class="set"><h3>Yedekle ve geri yükle</h3><p>İlerlemen yalnızca bu cihazda saklanır. Telefon değiştirirken yedek dosyası alıp yeni cihazda geri yükleyebilirsin.${natPortOn() ? " Play uygulaması ilerlemenin bir kopyasını ayrıca kendi içinde saklar; tarayıcı verisi silinirse açılışta kendiliğinden geri yükler." : ""}</p><p class="note mut">Kayıt boyutu: ${Math.ceil(saveSize() / 1024)} KB (bu sitedeki bütün Tilmiz uygulamaları: ${Math.ceil(originSize() / 1024)} KB).</p>
    <div class="row"><button class="btn" id="bkSave">Yedek dosyası al</button><label class="btn" for="bkFile">Yedeği geri yükle</label><input type="file" id="bkFile" accept="application/json,.json" hidden></div>
    <details class="bkp"><summary>Metin olarak kopyala / yapıştır</summary><textarea id="bkTxt" rows="4" spellcheck="false"></textarea><div class="row"><button class="btn" id="bkCopy">Yedeği göster</button><button class="btn" id="bkPaste">Yapıştırılanı yükle</button></div></details></div>
  <div class="set"><h3>Sıfırla</h3><p>Bütün ilerlemeyi siler. Geri alınamaz; önce yedek almanı öneririz.</p><button class="btn danger hold" id="reset"><i class="holdbar"></i><span>Sıfırlamak için basılı tut</span></button></div>
  ${typeof appsBox === "function" ? appsBox() : ""}
  <details class="set about"><summary><b>Hakkında ve lisanslar</b></summary>
    <p>{{APP_NAME}} {{VERSION}} · {{DEV_NAME}}. Ücretsiz, reklamsız; kişisel veri toplamaz. Kaynak kodu GNU GPL 3.0 ya da sonraki sürümleriyle lisanslıdır.</p>
    <p>Dersler, kelimeler, sözlük, cümleler ve okuma metinleri bu uygulama için yazıldı. Yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler; aynı kelimenin farklı yazılışları da görülebilir.</p>
    <p>Yazı tipleri: Amiri, Rubik, Aref Ruqaa, Reem Kufi ve Noto Nastaliq Urdu (her birinin proje yazarları); hepsi SIL Open Font License 1.1.</p>
    <p>Seslendirme: kelime ve cümleler insan sesiyle okunup kaydedildi.</p>
    <p><button class="linkbtn" id="tourAgain">Tanıtımı yeniden göster</button></p>
    <p><a href="privacy.html">Gizlilik politikası</a> · <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p></details>`;
  const sk = $("#setKnow"); if (sk) sk.onclick = () => { if (!confirm("Bütün harf dersleri bitmiş sayılsın mı?")) return; knowLetters(); checkBadges(); toast("Harf dersleri tamam sayıldı."); settings(); };
  $("#setBack").onclick = () => { if (history.length > 1) history.back(); else nav("dersler"); };
  app.querySelectorAll("[data-set]").forEach(b => b.onclick = () => { const raw = b.dataset.v, v = raw === "true" ? true : raw === "false" ? false : isNaN(+raw) ? raw : +raw; S.set[b.dataset.set] = v; save(); applyTheme(); if (/^rem/.test(b.dataset.set)) schedulePlan(); settings(); });
  bindRemCard(); bindRecovery();
  const tr = $("#tourAgain"); if (tr) tr.onclick = () => { nav("dersler"); setTimeout(() => startTour(0), 200); };
  $("#bkSave").onclick = () => { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportText()], { type: "application/json" })); a.download = "tilmiz-osmanlica-yedek-" + dayStr() + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast("Yedek dosyası indirildi."); } catch (e) { toast("Dosya kaydedilemedi; metin olarak kopyalayabilirsin."); } };
  $("#bkFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const err = importText(String(r.result)); toast(err || "Yedek geri yüklendi."); if (!err) settings(); }; r.readAsText(f); };
  $("#bkCopy").onclick = () => { $("#bkTxt").value = exportText(); $("#bkTxt").select(); };
  $("#bkPaste").onclick = () => { const err = importText($("#bkTxt").value.trim()); toast(err || "Yedek geri yüklendi."); if (!err) settings(); };
  holdButton($("#reset"), 2000, doReset);
}
function applyTheme() {
  const t = S.set.theme, de = document.documentElement; if (t === "light" || t === "dark") de.dataset.theme = t; else delete de.dataset.theme;
  const a = THEMES.find(x => x[0] === S.set.acc); de.dataset.acc = a && badgeCount() >= a[2] ? a[0] : "firuze";
}

// ---------- Tanıtım turu (ilk açılışta bir kez; Ayarlar → Hakkında'dan yeniden): ekranda ne nerede ----------
const TOUR = [
  [null, "{{APP_NAME}}’ya hoş geldin", "Türkçenin Arap harfleriyle yazılan eski hâlini, Osmanlı Türkçesini okumayı öğreneceksin. Ücretsiz ve reklamsız; ilerlemen yalnızca bu cihazda kalır."],
  ['nav a[data-v="dersler"]', "Dersler", "Harflerden başlayıp okuma, yazım kuralları ve rika gibi yazı türlerine adım adım ilerlersin. Bütün soruları doğru bilince ders biter; yanlış yaptığın soru yeniden gelir."],
  ['nav a[data-v="antrenman"]', "Talim", "Yalnızca öğrendiğin harflerle kelime ve cümle okursun; zorlandıkların daha sık gelir. Okuma metinleri de burada."],
  ['nav a[data-v="gelisim"]', "Terakkî", "Serin, son 30 günün ve rozetlerin. Rozet topladıkça yeni renk temaları açılır."],
  ['[data-hd="sozluk"]', "Sözlük", "Yaklaşık iki bin eski kelime: Osmanlıca yazıyla, okunuşla ya da anlamla ara."],
  ['[data-hd="ayarlar"]', "Ayarlar", "Hatırlatmalar, ses, görünüm, ders kilidi ve yedekleme."]];
function startTour(k = 0) {
  document.querySelectorAll(".tour").forEach(x => x.remove());
  const end = () => { document.querySelectorAll(".tour").forEach(x => x.remove()); S.tour = 1; save(); };
  while (k < TOUR.length && TOUR[k][0] && !document.querySelector(TOUR[k][0])) k++;
  if (k >= TOUR.length) return end();
  const sel = TOUR[k][0], el = sel && document.querySelector(sel);
  const box = document.createElement("div"); box.className = "tour"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Tanıtım");
  let ring = "", pos = "top:50%;transform:translateY(-50%)";
  if (el) {
    const r = el.getBoundingClientRect(), pad = 6, below = r.top + r.height / 2 < innerHeight / 2;
    ring = `<div class="tring" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + 2 * pad}px;height:${r.height + 2 * pad}px"></div>`;
    pos = below ? `top:${Math.min(innerHeight - 200, r.bottom + 14)}px` : `bottom:${Math.min(innerHeight - 200, innerHeight - r.top + 14)}px`;
  } else ring = `<div class="tdim"></div>`;
  box.innerHTML = `${ring}<div class="tcard" style="${pos}">${el ? "" : `<div class="tlogo ar" lang="ota">تلميذ</div>`}
    <small>${k + 1}/${TOUR.length}</small><b>${esc(TOUR[k][1])}</b><p>${esc(TOUR[k][2])}</p>
    <div class="row"><button class="btn sm" data-tour="skip">Geç</button><button class="btn primary sm" data-tour="next">${k === TOUR.length - 1 ? "Başla" : "İleri"}</button></div></div>`;
  document.body.appendChild(box);
  box.querySelector('[data-tour="skip"]').onclick = end;
  box.querySelector('[data-tour="next"]').onclick = () => startTour(k + 1);
  box.querySelector('[data-tour="next"]').focus({ preventScroll: true });
}

// ---------- yönlendirici ----------
const VIEWS = { dersler: lessonsView, antrenman: trainView, gelisim: growth, ayarlar: settings, sozluk: dictView };
// Geri dönünce kalınan yer: her liste sayfasının kaydırma yeri saklanır; sayfa değişince oraya dönülür (ders, soru ve metin sayfaları üstten açılır)
const SCR = {}; let curPage = "";
const pageKey = () => view + ":" + (gq ? "q" : view === "dersler" ? lv.mode : view === "antrenman" ? av.mode + (av.w || "") : "");
const depthOf = k => /:q$/.test(k) ? 3 : /:text/.test(k) ? (av.w ? 2 : 1) : /:(les|txlist\w*)$/.test(k) ? 1 : 0;
let popping = false, skipPops = 0;
function goUp() {
  if (gq) { const b = gq.back; gq = null; return b ? b() : render(); }
  if (view === "dersler" && lv.mode !== "list") { lv = { mode: "list" }; return render(); }
  if (view === "antrenman" && av.mode !== "hub") { av = av.mode === "text" && av.w ? { mode: "txlist", w: av.w } : { mode: "hub" }; return render(); }
}
// Sekme (hash) değişiminde de popstate gelir; onu hashchange ayırır: yalnızca aynı sekmedeki geri adımında bir üst sayfaya çıkılır
let hashMoved = false;
addEventListener("hashchange", () => { hashMoved = true; });
addEventListener("popstate", () => { hashMoved = false; setTimeout(() => {
  if (hashMoved) { hashMoved = false; return; }
  if (skipPops) { skipPops--; return; }
  popping = true; try { goUp(); } finally { popping = false; } }, 0); });
function render() {
  const before = curPage; if (before) SCR[before] = window.scrollY;
  VIEWS[view](); curPage = pageKey();
  if (curPage !== before && before && before.split(":")[0] === view) { // aynı sekmede derinlik değişti: tarayıcı geçmişini eşle
    const d = depthOf(curPage) - depthOf(before);
    if (d > 0 && !popping) history.pushState({ d: 1 }, "");
    else if (d < 0 && !popping && history.state && history.state.d) { skipPops++; history.back(); }
  }
  if (curPage !== before) { const list = /:(list|hub|txlist\w*|)$/.test(curPage); window.scrollTo(0, list ? SCR[curPage] || 0 : 0); }
}
// Sekme değiştir: hash güncellenir ve hemen çizilir (hashchange olayı sonradan gelince yeniden çizmek zararsız)
function nav(t) { if (location.hash !== "#" + t) location.hash = "#" + t; route(); }
function route() {
  const h = location.hash.slice(1), prev = view; view = VIEWS[h] ? h : "dersler";
  if (gq && gq.v !== view && ["dersler", "antrenman", "gelisim"].includes(view)) gq = null; // yarım soru başka sekmede görünmesin
  document.querySelectorAll("nav.tabs a").forEach(a => { if (a.dataset.v === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  render();
}
addEventListener("hashchange", route);
// Sekmeye yeniden dokununca o sekmenin ana ekranına dönülür
document.querySelectorAll("nav.tabs a").forEach(a => a.addEventListener("click", () => {
  if (a.dataset.v !== view) return;
  gq = null; if (view === "dersler") lv = { mode: "list" }; if (view === "antrenman") av = { mode: "hub" };
  render(); window.scrollTo(0, 0);
}));
app.addEventListener("click", e => {
  const h = e.target.closest("[data-hd]"); if (h) { nav(h.dataset.hd); return; }
  const s = e.target.closest("[data-say]"); if (s) say(s.dataset.say);
});
checkBadges();
applyTheme();
route();
handleTransferReturn(); // eski adresten şifreli dönüş (#geri-…)
addEventListener("hashchange", handleTransferReturn);
// Süresi geçmiş aktarım anahtarı bırakılmaz
try { const p = JSON.parse(localStorage.getItem(REC_KEY)); if (p && Date.now() - p.time > REC_TTL && !location.hash.startsWith("#geri-")) localStorage.removeItem(REC_KEY); } catch (e) {}
// İlk açılışta tek tanıtım: ekranda ne nerede (kullanıcı kararı, 15 Aralık: tam ekran tanıtım sayfaları kaldırıldı)
// Tanıtım turu kendiliğinden açılmaz (O5): ilk ders bitince Dersler ekranında isteğe bağlı sunulur
// O2: yarım kalan ders alıştırması varsa (son 7 gün) açılışta doğrudan oraya dönülür
{ const sq = S.q, k = sq && /^L:/.test(sq.id) ? LES.findIndex(L => "L:" + L.id === sq.id) : -1;
  if (k >= 0 && view === "dersler" && Date.now() - sq.t < 7 * 864e5) { lv = { mode: "les", k, step: 0, resume: 1 }; render(); } }
if (loadErr) setTimeout(() => toast(loadErr), 600);
try { performance.mark("tilmiz-ready"); } catch (e) {}
