"use strict";
// Tilmiz Osmanlıca – Türkçe konuşanlar için Osmanlı Türkçesi okuma uygulaması (GPL-3.0-or-later)
// Akış: Dersler (harfler, sonra kurallar; sırayla açılır) → Antrenman (yalnızca öğrenilen harflerle okuma) → Gelişim.
// Veri: tek dosya sürümünde <script type="application/json"> etiketlerinden, site sürümünde önceden indirilen JSON'lardan okunur.
const DATA = id => { const D = window.__TO_DATA; if (D) return D[id]; return JSON.parse(document.getElementById(id).textContent); };

// ---------- veri ----------
const LET = DATA("letters"); // [harf, ad, ses, sonrakine bağlanır 1/0, örnekler, not]
const LES = DATA("lessons"); // {id, t, k: "alf"|"kural", L?, steps, q?}
const W = DATA("words"); // [osmanlıca, okunuş, anlam, köken, konu] (okuma havuzu)
const SEN = DATA("sentences"); // [osmanlıca, okunuş, bugünkü Türkçe]
const TX = DATA("texts"); // {t, lv, s: [[osm, okunuş, Türkçe]]}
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

// Harf biçimleri: sıfır genişlikli birleştirici (ZWJ) ile baş, orta, son. Ye baş ve ortada noktalı (ي) yazılır.
const ZWJ = "‍";
const mid = l => l === "ى" ? "ي" : l;
const FORMS = [["tek", l => l], ["baş", l => mid(l) + ZWJ], ["orta", l => ZWJ + mid(l) + ZWJ], ["son", l => ZWJ + l]];
const formsOf = L => L[3] ? FORMS : [FORMS[0], FORMS[3]];

// ---------- harf grupları ve okunabilirlik ----------
// Her harf, öğretildiği harf dersinin sırasını (1..8) taşır. Bir kelime ya da cümle, bütün harfleri öğrenilmişse gösterilir.
const GRP = {}; ALF.forEach((L, i) => L.L.forEach(c => { for (const ch of c) if (!GRP[ch]) GRP[ch] = i + 1; }));
const NORM = { "آ": "ا", "أ": "ا", "إ": "ا", "ي": "ى", "ة": "ه", "ۀ": "ه", "ؤ": "و", "ئ": "ى", "ء": "ع" };
const SKIP = /[ٔ‌‍\s،.؟!:؛]/;
const charsOf = s => [...s].filter(c => !SKIP.test(c)).map(c => NORM[c] || c);
const levelOf = s => charsOf(s).reduce((m, c) => Math.max(m, GRP[c] || ALF.length), 0);
const LEVEL_W = W.map(w => levelOf(w[0]));
const POOL_S = SEN.concat(TX.flatMap(t => t.s)).map(s => ({ s, lv: levelOf(s[0]) }));
const TX_LV = TX.map(t => Math.max(...t.s.map(s => levelOf(s[0]))));

// ---------- kayıt ----------
const KEY = "tilmiz-osmanlica-v1";
const DEF = () => ({ v: 2, t: 0, set: { goal: 60, seq: true, tts: true, fx: true, hap: true, theme: "auto" }, streak: { last: "", c: 0 }, log: {}, xp: 0, les: {}, unl: {}, pr: {}, err: {}, werr: {}, tx: {}, welcomed: 0 });
const obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
function normalize(o) {
  const d = DEF(); o = obj(o);
  const r = Object.assign(d, o, { set: Object.assign(d.set, obj(o.set)), streak: Object.assign(d.streak, obj(o.streak)), log: obj(o.log), les: obj(o.les), unl: obj(o.unl), pr: obj(o.pr), err: obj(o.err), werr: obj(o.werr), tx: obj(o.tx), xp: +o.xp || 0 });
  delete r.p; delete r.day; delete r.bd; // 1. sürümün kelime kartı / rozet alanları artık kullanılmıyor
  for (const k in r.les) if (!LES.some(L => L.id === k)) delete r.les[k];
  r.v = 2; return r;
}
let S = DEF();
try { const raw = localStorage.getItem(KEY); if (raw) S = normalize(JSON.parse(raw)); } catch (e) {}
function save() { S.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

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
// Doğru okunuş cihazın Türkçe sesiyle okunur (okunuş Latin harfli olduğu için ses dosyası gerekmez)
let trVoice = null;
function loadVoices() { try { const vs = speechSynthesis.getVoices(); trVoice = vs.find(v => /^tr/i.test(v.lang)) || null; } catch (e) {} }
try { loadVoices(); speechSynthesis.addEventListener("voiceschanged", loadVoices); } catch (e) {}
const canSpeak = () => !!(S.set.tts && window.speechSynthesis && trVoice);
const forTTS = s => s.replace(/[âÂ]/g, "a").replace(/[îÎ]/g, "i").replace(/[ûÛ]/g, "u").replace(/ñ/g, "n").replace(/['ʿ’]/g, "").replace(/-/g, " ");
function say(t) { if (!canSpeak()) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(forTTS(t)); u.lang = "tr-TR"; u.voice = trVoice; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {} }
const sayBtn = t => canSpeak() ? `<button class="listen" data-say="${esc(t)}" aria-label="Doğru okunuşu dinle">🔊 Dinle</button>` : "";

// ---------- XP ve seri ----------
const XPW = { q: 2, lq: 3, L: 20, v: 2, tx: 10 };
function logDay(f, n) { const e = S.log[dayStr()] = S.log[dayStr()] || {}; e[f] = (e[f] || 0) + n; }
function markStudy() { const t = dayStr(); if (S.streak.last === t) return; const y = new Date(); y.setDate(y.getDate() - 1); S.streak.c = S.streak.last === dayStr(y) ? S.streak.c + 1 : 1; S.streak.last = t; }
function streakNow() { const y = new Date(); y.setDate(y.getDate() - 1); return (S.streak.last === dayStr() || S.streak.last === dayStr(y)) ? S.streak.c : 0; }
function addXP(n) { if (!n) return; S.xp = (S.xp || 0) + n; logDay("xp", n); markStudy(); }
const todayXP = () => (S.log[dayStr()] || {}).xp || 0;

// ---------- dersler ----------
const QN = 8, PASS = 6;
const lesOf = L => S.les[L.id] || null;
const passed = L => ((lesOf(L) || {}).b || 0) >= PASS;
const lesUnlocked = k => S.set.seq === false || k === 0 || passed(LES[k - 1]) || !!S.unl[LES[k].id] || !!lesOf(LES[k]);
function nextLesson() { return LES.findIndex(L => !passed(L)); }
// Öğrenilen harf düzeyi: başlanmış ya da geçilmiş son harf dersi (kilit kapalıysa hepsi)
function level() { if (S.set.seq === false) return ALF.length; let n = 0; ALF.forEach((L, i) => { if (lesOf(L) || passed(L)) n = i + 1; }); return n; }
function lesGrade(L, score) {
  const s = S.les[L.id] = S.les[L.id] || { b: 0, n: 0 };
  s.n++; s.b = Math.max(s.b || 0, score); s.at = dayStr();
  if (score >= PASS) { logDay("L", 1); addXP(XPW.L); }
  save();
}

// ---------- soru üretimi ----------
// Benzer harfler: seçenekler önce aynı gövdeli harflerden gelir
const FAMILY = ["ب پ ت ث ن ى", "ج چ ح خ", "د ذ", "ر ز ژ", "س ش ص ض", "ط ظ", "ع غ", "ف ق", "ك گ ڭ ل", "و ه م", "ا لا"].map(s => s.split(" "));
const famOf = c => FAMILY.find(f => f.includes(c)) || [c];
const letterRow = c => LET.find(l => l[0] === c);
const lettersUpTo = g => ALF.slice(0, Math.max(1, g)).flatMap(L => L.L).map(letterRow);
const sounds = s => s.split(/[;,]\s*/).map(x => x.trim().replace(/ .*/, ""));
const soundClash = (a, b) => sounds(a).some(x => sounds(b).includes(x));
function opts4(correct, wrongs) {
  const seen = new Set([correct]), o = [{ h: correct, ok: true }];
  for (const w of wrongs) { if (o.length >= 4) break; if (seen.has(w)) continue; seen.add(w); o.push({ h: w, ok: false }); }
  return shuffle(o);
}
// Harf sorusu. pool: sorulacak harfler; known: seçeneklerde görünebilecek harfler (öğrenilmiş olanlar)
function letterQ(pool, known, kind) {
  const L = pickW(pool, l => 1 + (S.err[l[0]] || 0));
  const fam = famOf(L[0]), others = shuffle(known.filter(x => x !== L)).sort((a, b) => fam.includes(b[0]) - fam.includes(a[0]));
  kind = kind || pick1(["ses", "ses", "harf", "bicim", "ad"]);
  if (kind === "bicim" && (L[0] === "لا" || Math.random() < 0.3 && !L[3])) kind = "ses";
  const base = { letter: L[0] };
  if (kind === "ad") return Object.assign(base, { q: "Bu harfin adı ne?", show: L[0], opts: opts4(L[1], others.map(x => x[1])) });
  if (kind === "harf") return Object.assign(base, { q: `“${L[2].split(/[;,]/)[0]}” sesini hangi harf gösterir?`, opts: opts4(L[0], others.filter(x => !soundClash(x[2], L[2])).map(x => x[0])) });
  if (kind === "bicim") { const [fn, f] = pick1(formsOf(L).slice(1)); return Object.assign(base, { q: `Bu biçim (${fn}) hangi harfin?`, show: f(L[0]), opts: opts4(L[0], others.filter(x => x[0] !== "لا").map(x => x[0])) }); }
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
  return { q: "Nasıl okunur?", show: w[0], opts: opts4(w[1], nearMiss(w[1], 3)), info: `${w[1]}: ${w[2]}`, say: w[1], word: i };
}
function sentQ(item) {
  const [o, r, tr] = item.s, toks = r.split(" "), cands = shuffle(toks.map((t, i) => i).filter(i => /[a-zçğıöşüâîûñ]{2,}/i.test(toks[i])));
  const wrong = [];
  for (const i of cands) { const m = toks[i].match(/^(.*?)([.,!?؟]*)$/); for (const v of nearMiss(m[1], cands.length > 1 ? 2 : 3)) { const t2 = toks.slice(); t2[i] = v + m[2]; wrong.push(t2.join(" ")); } if (wrong.length >= 6) break; }
  return { q: "Bu cümle nasıl okunur?", show: o, long: true, opts: opts4(r, shuffle(wrong)), info: tr, say: r };
}
const wordsUpTo = g => W.map((w, i) => i).filter(i => LEVEL_W[i] <= g);
const sentsUpTo = g => POOL_S.filter(x => x.lv <= g);
function lessonQs(L) {
  if (L.k === "alf") {
    const g = ALF.indexOf(L) + 1, mine = L.L.map(letterRow), known = lettersUpTo(g);
    const ws = shuffle(wordsUpTo(g)).sort((a, b) => (LEVEL_W[b] === g) - (LEVEL_W[a] === g)).slice(0, 3);
    const qs = ["ses", "harf", "bicim", "ses", "ad"].map(k => letterQ(mine, known, k));
    while (qs.length + ws.length < QN) qs.push(letterQ(mine, known));
    return shuffle(qs).concat(ws.map(wordQ)).slice(0, QN);
  }
  return shuffle(L.q).slice(0, QN).map(x => Object.assign(splitQ(x.q), { opts: opts4(x.c[0], shuffle(x.c.slice(1))) }));
}
// Sorudaki tırnaklı Osmanlıca ifade kartta büyük gösterilir: “مدرسه” nasıl okunur? → [مدرسه] Bu nasıl okunur?
function splitQ(q) {
  const m = q.match(/^“([^”]+)”\s*(kelimesinde|kelimesinin|kelimesi)?\s*(.*)$/);
  if (!m || !isAr(m[1])) return { q };
  const pre = { kelimesinde: "Bu kelimede ", kelimesinin: "Bu kelimenin ", kelimesi: "Bu kelime " }[m[2]] || "Bu ";
  return { q: pre + m[3], show: m[1] };
}
// Zorlanılan harf ve kelimeler: yanlışta +2, doğruda −1
function noteResult(q, ok) {
  const bump = (o, k) => { o[k] = Math.max(0, (o[k] || 0) + (ok ? -1 : 2)); if (!o[k]) delete o[k]; };
  if (q.letter) bump(S.err, q.letter);
  if (q.word !== undefined) bump(S.werr, q.word);
}

// ---------- soru motoru ----------
let gq = null;
function startQuiz(o) { gq = Object.assign({ i: 0, score: 0, picked: null }, o); render(); window.scrollTo(0, 0); }
function quizView() {
  const q = gq.qs[gq.i], a = gq.picked, total = gq.qs.length;
  let h = `<div class="top"><button class="linkbtn" id="qBack">← ${esc(gq.backLabel || "Geri")}</button><span class="streak">${gq.i + 1}/${total}</span></div>
    <h2>${esc(gq.title)}</h2>
    <div class="stepbar">${gq.qs.map((_, k) => `<i class="${k < gq.i || (k === gq.i && a !== null) ? "on" : ""}"></i>`).join("")}</div>
    <section class="tile card qcard"><span class="badge">${q.show ? esc(q.q) : "Soru"}</span>${q.show ? `<div class="${q.long ? "mid" : "big"}">${osm(q.show)}</div>` : `<div class="trbig">${esc(q.q)}</div>`}</section>
    <div class="opts${q.long ? " one" : ""}">${q.opts.map((o, k) => { let c = ""; if (a !== null) c = o.ok ? "ok" : k === a ? "no" : "dim"; return `<button class="${c}" data-qo="${k}" ${a !== null ? "disabled" : ""}>${txt(o.h)}</button>`; }).join("")}</div>`;
  if (a !== null) {
    const ok = a >= 0 && q.opts[a].ok, right = q.opts.find(o => o.ok).h;
    h += `<div class="fb" role="status"><div class="verdict ${ok ? "good" : "bad"}">${ok ? "Doğru!" : a < 0 ? "Bilmiyorum dedin." : "Yanlış."}</div>${ok ? "" : `<div class="m">Doğrusu: ${txt(right)}</div>`}${q.info ? `<div class="t">${esc(q.info)}</div>` : ""}</div>
    <div class="row">${q.say ? sayBtn(q.say) : ""}<button class="btn primary" id="qNext">${gq.i + 1 < total ? "Devam" : "Sonucu gör"}</button></div>`;
  } else h += `<div class="links"><button class="linkbtn" id="qDunno">Bilmiyorum</button></div>`;
  app.innerHTML = h;
  $("#qBack").onclick = () => { const b = gq.back; gq = null; b ? b() : render(); };
  const answer = k => {
    gq.picked = k; const ok = k >= 0 && q.opts[k].ok;
    if (ok) gq.score++; if (k >= 0) fx(ok); buzz(ok); noteResult(q, ok);
    if (ok) addXP(gq.xp || XPW.q); if (gq.id) { const o = S.pr[gq.id] = S.pr[gq.id] || { r: 0, w: 0 }; o[ok ? "r" : "w"]++; }
    save(); render(); if (!ok && q.say) say(q.say); const n = $("#qNext"); if (n) n.focus({ preventScroll: true });
  };
  app.querySelectorAll("[data-qo]").forEach(b => b.onclick = () => answer(+b.dataset.qo));
  const dn = $("#qDunno"); if (dn) dn.onclick = () => answer(-1);
  const nx = $("#qNext"); if (nx) nx.onclick = () => { gq.i++; gq.picked = null; if (gq.i >= total) return quizEnd(); render(); };
}
function quizEnd() {
  const g = gq, total = g.qs.length, good = g.score >= Math.ceil(total * 0.75), res = g.onDone ? g.onDone(g.score, total) : null;
  gq = null;
  app.innerHTML = `<section class="tile done"><div class="ar" lang="ota">${good ? "آفرين" : "غيرت"}</div>
    <p><b>${g.score}/${total} doğru.</b></p><p>${esc(res || (good ? "Aferin!" : "Biraz daha antrenmanla olacak."))}</p></section>
    <div class="row"><button class="btn" id="rBack">${esc(g.backLabel || "Geri")}</button><button class="btn primary" id="rAgain">Yeniden dene</button></div>`;
  $("#rBack").onclick = () => { g.back ? g.back() : render(); };
  $("#rAgain").onclick = () => startQuiz(Object.assign({}, g, { qs: g.again ? g.again() : shuffle(g.qs), i: 0, score: 0, picked: null }));
}

// ---------- görünümler ----------
let view = "dersler";
let lv = { mode: "list" }; // Dersler
let av = { mode: "hub" }; // Antrenman
const gear = `<span class="hdi"><button class="ib" data-hd="set" aria-label="Ayarlar">⚙</button></span>`;
const streakTxt = () => { const st = streakNow(); return st ? "🔥 " + st + " gün üst üste" : "Bugün ilk çalışmanı yap"; };

// Dersler: tek yol, sırayla
function goLesson(k) { lv = { mode: "les", k, step: 0 }; gq = null; if (view !== "dersler") nav("dersler"); else { render(); window.scrollTo(0, 0); } }
function lessonsView() {
  if (gq) return quizView();
  if (lv.mode === "les") return lessonPage(lv.k);
  const nk = nextLesson(), np = LES.filter(passed).length, fresh = !S.welcomed && !Object.keys(S.les).length;
  let h = `<div class="top"><div class="brand"><span class="ar" lang="ota">ت</span>{{APP_NAME}}</div><div class="streak">${streakTxt()}</div>${gear}</div>`;
  if (fresh) h += `<section class="welcome"><b>Hoş geldin!</b><p>Burada Osmanlı Türkçesini, yani Türkçenin Arap harfleriyle yazılan eski hâlini okumayı öğreneceksin.</p><p>Dersler harfleri, okumayı en çabuk açan sırayla öğretir. Her dersten sonra Antrenman’da yalnızca öğrendiğin harflerle yazılmış kelime ve cümleleri okursun.</p></section>`;
  if (nk >= 0) h += `<div class="nextc"><span>${fresh ? "İlk ders" : "Kaldığın yerden devam"}</span><b>${esc(LES[nk].t)}</b><p>${esc(lesDesc(LES[nk]))}</p><button class="btn" data-les="${nk}">${lesOf(LES[nk]) ? "Devam et" : "Başla"}</button></div>`;
  else h += `<div class="nextc"><span>Bütün dersler bitti</span><b>Aferin!</b><p>Artık antrenmanlarla okumanı hızlandırabilirsin.</p><button class="btn" id="goTrain">Antrenmana git</button></div>`;
  h += `<div class="sh2"><b>Ders yolu</b><span>${np}/${LES.length}</span></div><div class="meter"><i style="width:${100 * np / LES.length}%"></i></div>`;
  h += `<h3 class="sec">Harfler</h3>` + LES.map((L, k) => [L, k]).filter(([L]) => L.k === "alf").map(([L, k]) => lesRow(L, k)).join("");
  h += `<h3 class="sec">Okuma ve yazım kuralları</h3>` + LES.map((L, k) => [L, k]).filter(([L]) => L.k !== "alf").map(([L, k]) => lesRow(L, k)).join("");
  h += `<p class="note mut">${S.set.seq === false ? "Ders kilidi kapalı: bütün dersler açık. Ayarlar’dan yeniden açabilirsin." : "Dersler sırayla açılır: bir dersi geçmek için alıştırmada 8 sorudan 6’sını bil. Konuyu zaten biliyorsan kilitli derse dokunup açabilirsin."}</p>`;
  app.innerHTML = h;
  const gt = $("#goTrain"); if (gt) gt.onclick = () => nav("antrenman");
  app.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const k = +b.dataset.les, L = LES[k];
    if (!lesUnlocked(k)) {
      if (!confirm(`Önerilen: önce “${LES[k - 1].t}” dersini geçmen.\n\nBu konuyu zaten biliyorsan “${L.t}” dersinin kilidini açabilirsin. Açılsın mı?`)) return;
      S.unl[L.id] = 1;
    }
    S.welcomed = 1; save(); goLesson(k);
  });
}
const lesDesc = L => L.k === "alf" ? "Yeni harfler: " + L.L.join(" ") : L.steps.map(s => s.h).join(" · ");
function lesRow(L, k) {
  const s = lesOf(L), open = lesUnlocked(k), ok = passed(L);
  const sub = !open ? "🔒 Önceki dersi geç" : ok ? `Geçildi · en iyi ${s.b}/${QN}` : s && s.n ? `Denendi · en iyi ${s.b}/${QN}` : "Başlanmadı";
  const icon = L.k === "alf" ? L.L.join(" ") : (L.steps.find(x => x.ex) || { ex: [[""]] }).ex[0][0];
  return `<button class="hub${open ? "" : " locked"}${ok ? " passed" : ""}" data-les="${k}"><span class="ar" lang="ota">${esc(icon)}</span><span><strong>${ok ? "✓ " : ""}${esc(L.t)}</strong><span>${esc(sub)}</span></span></button>`;
}
function exRows(ex) { return ex && ex.length ? `<div class="exlist">${ex.map(e => `<div class="exr">${osm(e[0])}<span><b>${esc(e[1])}</b><small>${esc(e[2])}</small></span>${sayBtn(e[1])}</div>`).join("")}</div>` : ""; }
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
  else { const s = L.steps[i]; body = `<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>${exRows(s.ex)}`; }
  app.innerHTML = `<div class="top"><button class="linkbtn" id="lBack">← Dersler</button><span class="streak">${i + 1}/${steps}</span></div>
    <h2>${esc(L.t)}</h2><div class="stepbar">${Array.from({ length: steps }, (_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</div>
    <section class="lesson step">${body}</section>
    <div class="row">${i > 0 ? `<button class="btn" id="lPrev">Geri</button>` : ""}${i < steps - 1 ? `<button class="btn primary" id="lNext">İleri</button>` : `<button class="btn primary" id="lQuiz">Alıştırmaya başla</button>`}</div>
    ${i < steps - 1 ? `<div class="links"><button class="linkbtn" id="lSkip">Doğrudan alıştırmaya geç</button></div>` : ""}`;
  $("#lBack").onclick = () => { lv = { mode: "list" }; render(); };
  const pr = $("#lPrev"); if (pr) pr.onclick = () => { lv.step = i - 1; render(); window.scrollTo(0, 0); };
  const nx = $("#lNext"); if (nx) nx.onclick = () => { lv.step = i + 1; render(); window.scrollTo(0, 0); };
  const quiz = () => {
    if (!lesOf(L)) { S.les[L.id] = { b: 0, n: 0 }; save(); } // başlanan harf dersi antrenmanda harflerini açar
    startQuiz({ title: L.t, qs: lessonQs(L), again: () => lessonQs(L), xp: XPW.lq, backLabel: "Dersler", back: () => { lv = { mode: "list" }; render(); },
      onDone: sc => { const was = passed(L); lesGrade(L, sc); if (sc >= PASS) { const nk = nextLesson(); return (was ? "Ders pekişti." : "Dersi geçtin!") + (nk >= 0 && !was ? ` Sıradaki ders açıldı: “${LES[nk].t}”.` : "") + (alf && !was ? " Antrenman’da yeni harflerle okuyabilirsin." : ""); } return `Dersi geçmek için en az ${PASS} doğru gerekiyor. Anlatımı yeniden okuyup tekrar dene.`; } });
  };
  const q = $("#lQuiz"); if (q) q.onclick = quiz;
  const sk = $("#lSkip"); if (sk) sk.onclick = quiz;
}

// Antrenman: yalnızca öğrenilen harflerle
function goTrain(p) { av = p; gq = null; if (view !== "antrenman") nav("antrenman"); else { render(); window.scrollTo(0, 0); } }
const TR_MODES = [
  { id: "karisik", t: "Karışık antrenman", d: "Harf, kelime ve cümle; zorlandıkların daha sık", g: "ب ت ن", ok: g => g >= 1, gen: g => mixedQ(g) },
  { id: "harf", t: "Harf → ses", d: "Harfi gör, hangi sesi verdiğini seç", g: "ب", ok: g => g >= 1, gen: g => letterQ(lettersUpTo(g), lettersUpTo(g), pick1(["ses", "ses", "harf", "bicim"])) },
  { id: "kelime", t: "Kelime oku", d: "Kelimenin doğru okunuşunu seç", g: "بابا", ok: g => wordsUpTo(g).length >= 4, gen: g => wordQ(pickW(wordsUpTo(g), i => 1 + (S.werr[i] || 0) + (LEVEL_W[i] === g ? 1 : 0))) },
  { id: "cumle", t: "Cümle oku", d: "Cümlenin doğru okunuşunu seç", g: "بو نه؟", ok: g => sentsUpTo(g).length >= 3, gen: g => sentQ(pick1(sentsUpTo(g))) },
];
function mixedQ(g) {
  const r = Math.random(), ws = wordsUpTo(g), ss = sentsUpTo(g);
  if (r < 0.3 || ws.length < 4) return letterQ(lettersUpTo(g), lettersUpTo(g));
  if (r < 0.75 || ss.length < 3) return TR_MODES[2].gen(g);
  return TR_MODES[3].gen(g);
}
function trainQuiz(m) {
  const g = level(), qs = () => Array.from({ length: 10 }, () => m.gen(g));
  startQuiz({ id: m.id, title: m.t, qs: qs(), again: qs, xp: XPW.q, backLabel: "Antrenman", back: () => { av = { mode: "hub" }; render(); } });
}
function trainView() {
  if (gq) return quizView();
  if (av.mode === "voice") return voiceView();
  if (av.mode === "text") return textPage(av.k);
  const g = level();
  let h = `<h2>Antrenman${gear}</h2>`;
  if (!g) {
    h += `<div class="empty">Antrenmanlar öğrendiğin harflerle açılır. Önce Dersler’deki ilk dersi bitir.<div class="row"><button class="btn primary" id="toLes">İlk derse git</button></div></div>`;
    app.innerHTML = h; $("#toLes").onclick = () => goLesson(0); return;
  }
  const known = lettersUpTo(g).map(l => l[0]);
  h += `<p class="sub">Bildiğin harfler (${known.length}/${LET.length}): ${osm(known.join(" "), "known")}</p>`;
  h += TR_MODES.map((m, k) => { const ok = m.ok(g), o = S.pr[m.id]; return `<button class="hub" data-tm="${k}" ${ok ? "" : "disabled"}><span class="ar" lang="ota">${esc(m.g)}</span><span><strong>${esc(m.t)}</strong><span>${esc(ok ? m.d : "Biraz daha harf öğrenince açılır")}${o ? ` · ${o.r} doğru` : ""}</span></span></button>`; }).join("");
  const vok = VOICE_OK && wordsUpTo(g).length >= 4;
  h += `<button class="hub" id="toVoice" ${vok ? "" : "disabled"}><span class="ar">🎙</span><span><strong>Sesli okuma</strong><span>${esc(!VOICE_OK ? "Bu cihazda ses kaydı desteklenmiyor" : vok ? "Kendin sesli oku, kaydet, doğru okunuşla karşılaştır" : "Biraz daha harf öğrenince açılır")}</span></span></button>`;
  h += `<h3 class="sec">Okuma metinleri</h3>` + TX.map((t, k) => { const open = TX_LV[k] <= g; return `<button class="hub" data-tx="${k}" ${open ? "" : "disabled"}><span class="ar" lang="ota">${esc(t.s[0][0].split(" ").slice(0, 2).join(" "))}</span><span><strong>${esc(t.t)}${S.tx[k] ? ' <span class="pill ok">okundu</span>' : ""}</strong><span>${open ? `${t.s.length} cümle` : "🔒 Gereken harfleri öğrenince açılır"}</span></span></button>`; }).join("");
  app.innerHTML = h;
  app.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => trainQuiz(TR_MODES[+b.dataset.tm]));
  app.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => goTrain({ mode: "text", k: +b.dataset.tx }));
  const tv = $("#toVoice"); if (tv) tv.onclick = () => goTrain({ mode: "voice" });
}

// Sesli okuma: kelimeyi ya da cümleyi sesli oku, kaydet, kendi sesini ve doğru okunuşu dinle, kendin değerlendir.
// Kayıt yalnızca bellekte tutulur; hiçbir yere yazılmaz, gönderilmez; sıradakine geçince silinir.
const VOICE_OK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let vp = null; // {item: [osm, okunuş, anlam], url, rec, stream, shown}
function voiceItem() { const g = level(), ss = sentsUpTo(g); if (ss.length >= 3 && Math.random() < 0.5) return pick1(ss).s; const i = pickW(wordsUpTo(g), i => 1 + (S.werr[i] || 0)); return [W[i][0], W[i][1], W[i][2]]; }
function voiceDrop() { if (!vp) return; if (vp.rec && vp.rec.state === "recording") try { vp.rec.stop(); } catch (e) {} if (vp.stream) vp.stream.getTracks().forEach(t => t.stop()); if (vp.url) URL.revokeObjectURL(vp.url); vp.url = null; vp.rec = null; vp.stream = null; }
async function voiceRecord() {
  if (vp.rec && vp.rec.state === "recording") { vp.rec.stop(); return; }
  voiceDrop();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { toast(e && e.name === "NotAllowedError" ? "Mikrofon izni verilmedi. Telefon ayarlarından izin verebilirsin." : "Mikrofon açılamadı."); return; }
  const chunks = [], rec = new MediaRecorder(stream), t0 = Date.now(), cur = vp;
  cur.stream = stream; cur.rec = rec;
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); cur.stream = null; clearInterval(cur.tick); if (vp !== cur) return; cur.url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); if (view === "antrenman" && av.mode === "voice") voiceView(); try { new Audio(cur.url).play(); } catch (e) {} };
  rec.start();
  cur.tick = setInterval(() => { if (Date.now() - t0 > 12000 && rec.state === "recording") rec.stop(); }, 250); // en fazla 12 sn
  voiceView();
}
function voiceView() {
  if (!vp || !vp.item) vp = { item: voiceItem() };
  const [o, r, m] = vp.item, recording = vp.rec && vp.rec.state === "recording";
  app.innerHTML = `<div class="top"><button class="linkbtn" id="vBack">← Antrenman</button><span class="streak">${(S.pr.ses || { r: 0 }).r} iyi okuma</span></div><h2>Sesli okuma</h2>
    <p class="sub">Önce kendin sesli oku ve kaydet. Sonra kendi sesini ve doğru okunuşu dinleyip karşılaştır.</p>
    <section class="tile card qcard"><span class="badge">Sesli oku</span><div class="${o.includes(" ") ? "mid" : "big"}">${osm(o)}</div>${vp.shown ? `<div class="tl">${esc(r)}</div><div class="en">${esc(m)}</div>` : ""}</section>
    <div class="row"><button class="btn rec${recording ? " on" : ""}" id="vRec">${recording ? "■ Durdur" : vp.url ? "🎙 Yeniden kaydet" : "🎙 Oku ve kaydet"}</button>${vp.url ? `<button class="btn" id="vMine">▶ Kendi sesim</button>` : ""}</div>
    <div class="row">${vp.shown ? sayBtn(r) : `<button class="btn" id="vShow">Doğru okunuşu göster</button>`}</div>
    ${vp.shown ? `<div class="row"><button class="btn" id="vHard">Zorlandım</button><button class="btn primary" id="vGood">Doğru okudum</button></div>` : ""}
    <p class="note mut">Kaydın yalnızca bu ekranda, cihazının belleğinde durur; hiçbir yere gönderilmez ve sıradakine geçince silinir.</p>`;
  $("#vBack").onclick = () => { voiceDrop(); vp = null; av = { mode: "hub" }; render(); };
  $("#vRec").onclick = voiceRecord;
  const mn = $("#vMine"); if (mn) mn.onclick = () => { try { new Audio(vp.url).play(); } catch (e) {} };
  const sh = $("#vShow"); if (sh) sh.onclick = () => { vp.shown = true; voiceView(); say(r); };
  const fin = good => { const s = S.pr.ses = S.pr.ses || { r: 0, w: 0 }; s[good ? "r" : "w"]++; if (good) addXP(XPW.v); const wi = W.findIndex(w => w[0] === o); if (wi >= 0) noteResult({ word: wi }, good); save(); voiceDrop(); vp = { item: voiceItem() }; voiceView(); };
  const gd = $("#vGood"); if (gd) gd.onclick = () => fin(true);
  const hd = $("#vHard"); if (hd) hd.onclick = () => fin(false);
}

// Okuma metni: kelimeye dokununca okunuşu görünür; cümlenin okunuşu ve bugünkü Türkçesi açılabilir
function textPage(k) {
  const t = TX[k], open = av.open || (av.open = {});
  app.innerHTML = `<div class="top"><button class="linkbtn" id="tBack">← Antrenman</button></div>
    <h2>${esc(t.t)}</h2><p class="sub">Önce kendin sesli okumayı dene. Bir kelimeye dokununca okunuşu görünür.</p>
    ${t.s.map(([o, r, tr], i) => { const os = o.split(" "), rs = r.split(" "); return `<section class="sent">
      <div class="interlin">${os.map((x, j) => `<button class="wchip${(open[i + ":" + j] || open[i]) ? "" : " hid"}" data-w="${i}:${j}">${osm(x)}<small>${esc(rs[j] || "")}</small></button>`).join("")}</div>
      <div class="srow">${open[i] ? sayBtn(r) : ""}<button class="linkbtn" data-sr="${i}">${open[i] ? "Okunuşu gizle" : "Okunuşu göster"}</button><button class="linkbtn" data-st="${i}">${open["t" + i] ? "Anlamı gizle" : "Anlamı göster"}</button></div>
      ${open["t" + i] ? `<p class="trline">${esc(tr)}</p>` : ""}</section>`; }).join("")}
    <div class="row"><button class="btn primary" id="tDone">${S.tx[k] ? "Yeniden okudum" : "Okudum"}</button></div>
    <p class="note mut">Metinler bu uygulama için yazıldı; yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler.</p>`;
  $("#tBack").onclick = () => { av = { mode: "hub" }; render(); };
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { open[b.dataset.w] = !open[b.dataset.w]; textPage(k); });
  app.querySelectorAll("[data-sr]").forEach(b => b.onclick = () => { open[b.dataset.sr] = !open[b.dataset.sr]; textPage(k); });
  app.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { open["t" + b.dataset.st] = !open["t" + b.dataset.st]; textPage(k); });
  $("#tDone").onclick = () => { const first = !S.tx[k]; S.tx[k] = dayStr(); addXP(first ? XPW.tx : 2); save(); toast(first ? `“${t.t}” okundu. +${XPW.tx} XP` : "Tekrar okumak pekiştirir."); av = { mode: "hub" }; render(); window.scrollTo(0, 0); };
}

// Gelişim
const studyDays = () => Object.values(S.log).filter(e => (e.xp || 0) > 0).length;
function chart30() {
  const goal = +S.set.goal || 60, days = Array.from({ length: 30 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 29 + i); return (S.log[dayStr(d)] || {}).xp || 0; });
  const mx = Math.max(goal, ...days), W2 = 300, H = 80, bw = W2 / 30;
  return `<svg viewBox="0 0 ${W2} ${H + 2}" role="img" aria-label="Son 30 günün XP grafiği">${days.map((v, i) => { const h = v ? Math.max(2, H * v / mx) : 0; return `<rect x="${i * bw + 1}" y="${H - h}" width="${bw - 2}" height="${h}" rx="1.5" class="${v >= goal ? "bar g" : "bar"}"/>`; }).join("")}<line x1="0" x2="${W2}" y1="${H - H * goal / mx}" y2="${H - H * goal / mx}" class="gl"/></svg>`;
}
function growth() {
  const g = +S.set.goal || 60, t = todayXP(), np = LES.filter(passed).length, lvn = level(), nl = lvn ? lettersUpTo(lvn).length : 0;
  const hard = Object.entries(S.err).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const pr = Object.values(S.pr).reduce((a, o) => a + (o.r || 0), 0);
  app.innerHTML = `<h2>Gelişim${gear}</h2>
    <div class="stats"><div class="stat"><b>${fmt(S.xp || 0)}</b><span>toplam XP</span></div><div class="stat"><b>${streakNow()}</b><span>gün seri</span></div><div class="stat"><b>${np}/${LES.length}</b><span>ders geçildi</span></div></div>
    <div class="statsbox"><div class="sh"><b>Bugün</b><span>${fmt(t)}/${fmt(g)} XP</span></div><div class="meter"><i style="width:${Math.min(100, 100 * t / g)}%"></i></div>${chart30()}<div class="sf"><span>Son 30 gün</span><span>${studyDays()} çalışma günü</span></div></div>
    <div class="statsbox"><div class="sh"><b>Bildiğin harfler</b><span>${nl}/${LET.length}</span></div><div class="meter"><i style="width:${100 * nl / LET.length}%"></i></div>
      <div class="sh"><b>Okuyabildiğin</b><span>${lvn ? wordsUpTo(lvn).length : 0} kelime · ${lvn ? sentsUpTo(lvn).length : 0} cümle</span></div>
      <div class="sh"><b>Antrenman</b><span>${pr} doğru · ${Object.keys(S.tx).length}/${TX.length} metin okundu</span></div></div>
    <div class="statsbox"><div class="sh"><b>Zorlandığın harfler</b></div>${hard.length ? `<div class="hardl">${hard.map(([c]) => `<span class="chip">${osm(c)} ${esc((letterRow(c) || ["", c])[1])}</span>`).join("")}</div><p class="note mut">Karışık antrenman bu harfleri daha sık sorar.</p>` : `<p class="note mut">Henüz belirgin bir zorluk yok.</p>`}</div>`;
}

// Ayarlar
const pills = (key, list) => `<div class="pills">${list.map(([v, t]) => `<button data-set="${key}" data-v="${v}" aria-pressed="${String(S.set[key]) === String(v)}">${t}</button>`).join("")}</div>`;
function exportText() { return JSON.stringify({ app: "tilmiz-osmanlica", v: 2, at: new Date().toISOString(), S }); }
function importText(t) {
  let o; try { o = JSON.parse(t); } catch (e) { return "Dosya okunamadı: geçerli bir yedek değil."; }
  if (!o || o.app !== "tilmiz-osmanlica" || !o.S || typeof o.S !== "object") return "Bu dosya Tilmiz Osmanlıca yedeği değil.";
  S = normalize(o.S); save(); applyTheme(); return null;
}
function settings() {
  app.innerHTML = `<div class="top"><button class="linkbtn" id="setBack">← Geri</button></div><h2>Ayarlar</h2>
  <div class="set"><h3>Ders kilidi</h3><p>Açıkken dersler sırayla açılır. Kapatırsan bütün dersler ve antrenmanlarda bütün harfler açık olur.</p>${pills("seq", [[true, "Sırayla aç"], [false, "Kilidi kapat"]])}</div>
  <div class="set"><h3>Günlük XP hedefi</h3>${pills("goal", [[30, "30"], [60, "60"], [100, "100"], [150, "150"]])}</div>
  <div class="set"><h3>Doğru okunuşu dinletme</h3><p>Cihazın Türkçe sesiyle okunur.${window.speechSynthesis && !trVoice ? " Bu cihazda Türkçe ses bulunamadı." : ""}</p>${pills("tts", [[true, "Açık"], [false, "Kapalı"]])}</div>
  <div class="set"><h3>Ses efektleri ve titreşim</h3>${pills("fx", [[true, "Ses efektleri açık"], [false, "Kapalı"]])}<div style="height:8px"></div>${pills("hap", [[true, "Titreşim açık"], [false, "Kapalı"]])}</div>
  <div class="set"><h3>Görünüm</h3>${pills("theme", [["auto", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]])}</div>
  <div class="set"><h3>Yedekle ve geri yükle</h3><p>İlerlemen yalnızca bu cihazda saklanır. Telefon değiştirirken yedek dosyası alıp yeni cihazda geri yükleyebilirsin.</p>
    <div class="row"><button class="btn" id="bkSave">Yedek dosyası al</button><label class="btn" for="bkFile">Yedeği geri yükle</label><input type="file" id="bkFile" accept="application/json,.json" hidden></div>
    <details class="bkp"><summary>Metin olarak kopyala / yapıştır</summary><textarea id="bkTxt" rows="4" spellcheck="false"></textarea><div class="row"><button class="btn" id="bkCopy">Yedeği göster</button><button class="btn" id="bkPaste">Yapıştırılanı yükle</button></div></details></div>
  <div class="set"><h3>Sıfırla</h3><p>Bütün ilerlemeyi siler. Geri alınamaz; önce yedek almanı öneririz.</p><button class="btn danger" id="reset">İlerlemeyi sıfırla</button></div>
  <details class="set about"><summary><b>Hakkında ve lisanslar</b></summary>
    <p>{{APP_NAME}} {{VERSION}} · {{DEV_NAME}}. Ücretsiz, reklamsız; kişisel veri toplamaz. Kaynak kodu GNU GPL 3.0 ya da sonraki sürümleriyle lisanslıdır.</p>
    <p>Dersler, kelimeler, cümleler ve okuma metinleri bu uygulama için yazıldı. Yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler; aynı kelimenin farklı yazılışları da görülebilir.</p>
    <p>Yazı tipleri: Amiri (Khaled Hosny) ve Rubik, SIL Open Font License 1.1.</p>
    <p><a href="privacy.html">Gizlilik politikası</a> · <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a></p></details>`;
  $("#setBack").onclick = () => { if (history.length > 1) history.back(); else nav("dersler"); };
  app.querySelectorAll("[data-set]").forEach(b => b.onclick = () => { const raw = b.dataset.v, v = raw === "true" ? true : raw === "false" ? false : isNaN(+raw) ? raw : +raw; S.set[b.dataset.set] = v; save(); applyTheme(); settings(); });
  $("#bkSave").onclick = () => { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportText()], { type: "application/json" })); a.download = "tilmiz-osmanlica-yedek-" + dayStr() + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast("Yedek dosyası indirildi."); } catch (e) { toast("Dosya kaydedilemedi; metin olarak kopyalayabilirsin."); } };
  $("#bkFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const err = importText(String(r.result)); toast(err || "Yedek geri yüklendi."); if (!err) settings(); }; r.readAsText(f); };
  $("#bkCopy").onclick = () => { $("#bkTxt").value = exportText(); $("#bkTxt").select(); };
  $("#bkPaste").onclick = () => { const err = importText($("#bkTxt").value.trim()); toast(err || "Yedek geri yüklendi."); if (!err) settings(); };
  $("#reset").onclick = () => { if (!confirm("Bütün ilerlemen silinsin mi? Bu işlem geri alınamaz.")) return; S = DEF(); save(); applyTheme(); toast("İlerleme sıfırlandı."); lv = { mode: "list" }; nav("dersler"); };
}
function applyTheme() { const t = S.set.theme; if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }

// ---------- yönlendirici ----------
const VIEWS = { dersler: lessonsView, antrenman: trainView, gelisim: growth, ayarlar: settings };
function render() { VIEWS[view](); }
// Sekme değiştir: hash güncellenir ve hemen çizilir (hashchange olayı sonradan gelince yeniden çizmek zararsız)
function nav(t) { if (location.hash !== "#" + t) location.hash = "#" + t; route(); }
function route() {
  const h = location.hash.slice(1), prev = view; view = VIEWS[h] ? h : "dersler";
  if (prev === "antrenman" && view !== prev && vp) { voiceDrop(); vp = null; if (av.mode === "voice") av = { mode: "hub" }; }
  document.querySelectorAll("nav.tabs a").forEach(a => { if (a.dataset.v === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  render(); window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
// Sekmeye yeniden dokununca o sekmenin ana ekranına dönülür
document.querySelectorAll("nav.tabs a").forEach(a => a.addEventListener("click", () => {
  if (a.dataset.v !== view) return;
  gq = null; if (view === "dersler") lv = { mode: "list" }; if (view === "antrenman") { voiceDrop(); vp = null; av = { mode: "hub" }; }
  render(); window.scrollTo(0, 0);
}));
app.addEventListener("click", e => {
  const h = e.target.closest("[data-hd]"); if (h) { nav("ayarlar"); return; }
  const s = e.target.closest("[data-say]"); if (s) say(s.dataset.say);
});
applyTheme();
route();
try { performance.mark("tilmiz-ready"); } catch (e) {}
