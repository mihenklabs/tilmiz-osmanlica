"use strict";
// Tilmiz Osmanlıca – Türkçe konuşanlar için Osmanlı Türkçesi öğrenme uygulaması (GPL-3.0-or-later)
// Veri: tek dosya sürümünde <script type="application/json"> etiketlerinden, site sürümünde önceden indirilen JSON'lardan okunur.
const DATA = id => { const D = window.__TO_DATA; if (D) return D[id]; return JSON.parse(document.getElementById(id).textContent); };

// ---------- veri ----------
// kelime: [osmanlıca, okunuş, bugünkü Türkçe anlamı, köken (t/a/f/d), konu]
const W = DATA("words");
const N = W.length;
// harf: [harf, ad, ses, sonrakine bağlanır mı (1/0), örnekler [[osm, okunuş, anlam]], not]
const LET = DATA("letters");
// ders: {id, t, k: "alf"|"kural", L?: [harfler], steps: [{h, p, ex?}], q?: [{q, c: [doğru, yanlış...]}]}
const LES = DATA("lessons");
// metin: {t, lv, s: [[osm, okunuş, Türkçe]]}
const TX = DATA("texts");
const KOKEN = { t: "Türkçe", a: "Arapça", f: "Farsça", d: "başka dil" };
const KONU = { temel: "Temel", sayi: "Sayılar", insan: "İnsanlar", ev: "Ev ve çarşı", yiyecek: "Yiyecek", doga: "Doğa", zaman: "Zaman", renk: "Renkler", sifat: "Sıfatlar", fiil: "Fiiller", kultur: "Kültür ve devlet" };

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
const nowMin = () => Math.floor(Date.now() / 60000);
const dayStr = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const starSvg = on => `<svg class="st${on ? " on" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8l-5.8 3.3 1.4-6.4L2.7 9.3l6.5-.7z"/></svg>`;
const stars = (n, max = 4) => `<span class="stars" aria-label="${n} yıldız">${Array.from({ length: max }, (_, i) => starSvg(i < n)).join("")}</span>`;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function when(m) { const d = m - nowMin(); if (d <= 0) return "şimdi"; if (d < 60) return d + " dk sonra"; if (d < 1440) return Math.round(d / 60) + " saat sonra"; return Math.round(d / 1440) + " gün sonra"; }
// Harf biçimleri: sıfır genişlikli birleştirici (ZWJ) ile baş, orta ve son biçimleri gösterilir
const ZWJ = "‍";
// Ye: baş ve orta biçimde noktalı (ي), tek ve son biçimde noktasız (ى) yazılır
const mid = l => l === "ى" ? "ي" : l;
const FORMS = [["tek", l => l], ["baş", l => mid(l) + ZWJ], ["orta", l => ZWJ + mid(l) + ZWJ], ["son", l => ZWJ + l]];
const formsOf = L => L[3] ? FORMS : [FORMS[0], FORMS[3]];

// ---------- kayıt ----------
const KEY = "tilmiz-osmanlica-v1";
const DEF = () => ({ v: 1, t: 0, p: {}, set: { daily: 8, goal: 60, seq: true, dir: "mix", okSec: 2, badSec: 4, fx: true, hap: true, theme: "auto" }, day: { d: "", n: 0, r: 0, bonus: 0, ok: [] }, streak: { last: "", c: 0 }, log: {}, xp: 0, bd: {}, les: {}, unl: {}, pr: {}, tx: {}, welcomed: 0 });
const obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
function normalize(o) {
  const d = DEF(); o = obj(o);
  return Object.assign(d, o, { set: Object.assign(d.set, obj(o.set)), day: Object.assign(d.day, obj(o.day)), streak: Object.assign(d.streak, obj(o.streak)), p: obj(o.p), log: obj(o.log), bd: obj(o.bd), les: obj(o.les), unl: obj(o.unl), pr: obj(o.pr), tx: obj(o.tx), xp: +o.xp || 0 });
}
let S = DEF();
try { const raw = localStorage.getItem(KEY); if (raw) S = normalize(JSON.parse(raw)); } catch (e) {}
function save() {
  try { checkBadges(); } catch (e) {}
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

// ---------- ses efektleri ve titreşim ----------
let actx = null;
function fx(ok) {
  if (!S.set.fx) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, notes = ok ? [660, 880] : [220, 180];
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; o.type = "sine"; g.gain.setValueAtTime(0.0001, t + i * 0.09); g.gain.exponentialRampToValueAtTime(0.12, t + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.16); o.connect(g).connect(actx.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.18); });
  } catch (e) {}
}
function buzz(ok) { try { if (S.set.hap && navigator.vibrate) navigator.vibrate(ok ? 15 : [35, 50, 35]); } catch (e) {} }

// ---------- günlük kayıt, XP, seri ----------
function ensureDay() { const t = dayStr(); if (S.day.d !== t) S.day = { d: t, n: 0, r: 0, bonus: 0, ok: [] }; }
function logDay(f, n) { const e = S.log[dayStr()] = S.log[dayStr()] || {}; e[f] = (e[f] || 0) + n; }
function markStudy() {
  const t = dayStr(); if (S.streak.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  S.streak.c = S.streak.last === dayStr(y) ? S.streak.c + 1 : 1; S.streak.last = t;
}
function streakNow() { const y = new Date(); y.setDate(y.getDate() - 1); return (S.streak.last === dayStr() || S.streak.last === dayStr(y)) ? S.streak.c : 0; }
// XP: kelime cevabı 2 (+3 doğruysa), yeni kelime 3, ders/pratik doğru cevabı 3/2, ders geçme 20, metin okuma 10
const XPW = { r: 2, ok: 3, n: 3, lq: 3, L: 20, pq: 2, tx: 10 };
function addXP(n) { if (!n) return; S.xp = (S.xp || 0) + n; logDay("xp", n); markStudy(); }
const todayXP = () => (S.log[dayStr()] || {}).xp || 0;

// ---------- kelime tekrarı (aralıklı tekrar) ----------
// S.p[id] = [kutu, sonraki tekrar (dk), doğru, yanlış, son çalışma (dk)]
// Kutu 1..8; aralıklar 1 dk, 10 dk, 1, 3, 7, 16, 30, 60 gün. Yıldız: 1★ kutu 1–4, 2★ 5, 3★ 6–7, 4★ 8.
const INT = [0, 1, 10, 1440, 4320, 10080, 23040, 43200, 86400];
const STAR = b => b >= 8 ? 4 : b >= 6 ? 3 : b >= 5 ? 2 : 1;
const STAR_FIRST = [0, 1, 5, 6, 8];
const STAR_TXT = ["", "birkaç günde bir", "haftada bir", "2 haftada–ayda bir", "iki ayda bir"];
const learned = id => !!S.p[id] && S.p[id][0] >= 3;
const learnedIds = () => Object.keys(S.p).map(Number).filter(learned);
const lastStudy = s => s[4] !== undefined ? s[4] : s[1] - (INT[s[0]] || 0);
const studiedToday = s => dayStr(new Date(lastStudy(s) * 60000)) === dayStr();
const leftToday = (f = () => true) => { let n = 0; const ok = new Set(S.day.ok || []); for (const k in S.p) if (W[k] && !ok.has(+k) && f(+k)) n++; return n; };
function counts() {
  let learn = 0, known = 0, due = 0; const nm = nowMin();
  for (const k in S.p) { if (!W[k]) continue; const s = S.p[k]; if (s[0] >= 5) known++; else learn++; if (s[1] <= nm) due++; }
  return { learn, known, due };
}
function nextNewId() { for (let i = 0; i < N; i++) if (!S.p[i]) return i; return null; }
const newLimit = () => (+S.set.daily || 8) + (S.day.bonus || 0);
// Kurallar:
// - Doğru bilinen kelime o gün yeniden sorulmaz (S.day.ok); yalnızca öğrenme adımındaki kelime (kutu 1–2) birkaç kart sonra bir kez daha sorulur.
// - Yıldız, kelime en son çalışıldığı günden FARKLI bir günde doğru bilinince artar.
// - Yanlış ya da "Bilmiyorum": bir yıldız kademesi düşer, birkaç kart sonra yeniden sorulur.
let recent = [], sinceNew = 0, more = false, cur = null, retry = [], cardNo = 0, drillStar = 0, advTimer = null;
const RETRY_GAP = 3;
function pick() {
  ensureDay(); cardNo++;
  const nm = nowMin(), okd = new Set(S.day.ok || []);
  const usable = id => S.p[id] && W[id] && !okd.has(id) && (!drillStar || STAR(S.p[id][0]) === drillStar);
  retry = retry.filter(r => usable(r.id));
  const rr = retry.find(r => r.at <= cardNo && !recent.includes(r.id));
  if (rr) { retry.splice(retry.indexOf(rr), 1); return makeQ(rr.id); }
  const inRetry = new Set(retry.map(r => r.id)), due = [], rest = []; let learning = 0;
  for (const k in S.p) {
    if (!W[k]) continue; const id = +k, s = S.p[k];
    if (s[0] <= 2) learning++;
    if (!usable(id) || recent.includes(id) || inRetry.has(id)) continue;
    (s[1] <= nm ? due : rest).push(id);
  }
  const ord = (a, b) => S.p[a][0] - S.p[b][0] || S.p[a][1] - S.p[b][1];
  due.sort(ord);
  const nid = drillStar ? null : nextNewId();
  const canNew = nid !== null && S.day.n < newLimit() && learning < 10;
  const intro = () => { sinceNew = 0; return { type: "intro", id: nid }; };
  if (due.length) { if (canNew && sinceNew >= 3) return intro(); sinceNew++; return makeQ(due[0]); }
  if (canNew) return intro();
  if ((more || drillStar) && rest.length) { rest.sort(ord); sinceNew++; return makeQ(rest[0]); }
  if (retry.length) { const r = retry.find(x => !recent.includes(x.id)) || retry[0]; retry.splice(retry.indexOf(r), 1); return makeQ(r.id); }
  if (drillStar) { toast("Bu kademedeki kelimelerin hepsini bugün çalıştın."); drillStar = 0; return pick(); }
  more = false;
  return { type: "done" };
}
const DIRS = { ot: "Osmanlıca → Türkçe", to: "Türkçe → Osmanlıca", ol: "Nasıl okunur?" };
// Yanlış seçenekler: aynı yazılış, aynı anlam ya da aynı okunuş olmasın; önce aynı konudan
function distractors(id, n = 3) {
  const w = W[id], out = [], seen = new Set([w[0]]), seenM = new Set([w[2]]), seenR = new Set([w[1].toLocaleLowerCase("tr")]);
  const pool = shuffle(W.map((x, j) => j).filter(j => j !== id));
  pool.sort((a, b) => (W[b][4] === w[4]) - (W[a][4] === w[4]));
  for (const j of pool) {
    if (out.length >= n) break; const x = W[j];
    if (seen.has(x[0]) || seenM.has(x[2]) || seenR.has(x[1].toLocaleLowerCase("tr"))) continue;
    seen.add(x[0]); seenM.add(x[2]); seenR.add(x[1].toLocaleLowerCase("tr")); out.push(j);
  }
  return out;
}
function makeQ(id) {
  const s = S.p[id], r = Math.random();
  let dir = S.set.dir === "mix" ? (s[0] <= 1 ? "ot" : r < 0.45 ? "ot" : r < 0.75 ? "to" : "ol") : S.set.dir;
  if (!DIRS[dir]) dir = "ot";
  return { type: "q", id, dir, opts: shuffle([id, ...distractors(id)]), picked: null };
}
function grade(id, ok) {
  buzz(ok); ensureDay();
  const s = S.p[id], nm = nowMin();
  let up = false;
  if (ok) {
    up = s[0] < 3 || !studiedToday(s);
    if (up) s[0] = Math.min(8, s[0] + 1);
    s[2]++; s[1] = nm + (s[0] >= 3 ? Math.round(INT[s[0]] * (0.9 + Math.random() * 0.2)) : INT[s[0]]);
    if (s[0] < 3) retry = retry.filter(r => r.id !== +id).concat({ id: +id, at: cardNo + RETRY_GAP + 1 });
    else S.day.ok = (S.day.ok || []).concat(+id);
  } else {
    const st = STAR(s[0]); s[0] = st <= 1 ? 1 : STAR_FIRST[st - 1]; s[3]++; s[1] = nm + 10;
    retry = retry.filter(r => r.id !== +id).concat({ id: +id, at: cardNo + RETRY_GAP + 1 });
  }
  s[4] = nm;
  S.day.r++; logDay("r", 1); if (ok) logDay("ok", 1);
  addXP(XPW.r + (ok ? XPW.ok : 0));
  recent.push(+id); if (recent.length > 2) recent.shift();
  save();
  return up;
}

// ---------- dersler ----------
// S.les[id] = {b: en iyi puan, x: kutu (0–6), due: sonraki tekrar (dk), n: deneme sayısı}
const QN = 8, PASS = 6;
const SK_INT = [0, 1440, 4320, 10080, 23040, 50400, 86400]; // 1, 3, 7, 16, 35, 60 gün
const SK_STAR = [0, 1, 2, 2, 3, 3, 4];
const lesOf = L => S.les[L.id] || null;
const passed = L => (lesOf(L) || {}).b >= PASS;
const lesUnlocked = k => S.set.seq === false || k === 0 || passed(LES[k - 1]) || !!S.unl[LES[k].id] || !!lesOf(LES[k]);
const lesDue = () => LES.filter(L => { const s = lesOf(L); return s && s.x > 0 && s.due <= nowMin(); });
function nextLesson() { const k = LES.findIndex(L => !passed(L)); return k >= 0 && lesUnlocked(k) ? k : -1; }
const alfPassed = () => LES.filter(L => L.k === "alf").every(passed);
function lesGrade(L, score) {
  const s = S.les[L.id] = S.les[L.id] || { b: 0, x: 0, due: 0, n: 0 }, nm = nowMin();
  s.n++; s.b = Math.max(s.b, score);
  if (score >= PASS) { if (s.x === 0 || s.due <= nm) s.x = Math.min(6, s.x + 1); s.due = nm + SK_INT[s.x]; logDay("L", 1); addXP(XPW.L); }
  else if (s.x > 0) { s.x = Math.max(1, s.x - 1); s.due = nm; }
  save();
}

// Harf soruları (Harfler dersleri ve Pratik → Harfler)
const lettersBy = chars => LET.filter(l => chars.includes(l[0]));
function letterQ(pool, kind) {
  const L = pick1(pool), others = shuffle(LET.filter(x => x !== L));
  // yakın harfler (aynı dersten) önce, daha öğretici olsun
  others.sort((a, b) => pool.includes(b) - pool.includes(a));
  kind = kind || pick1(["ad", "harf", "ses", "bicim", "ornek"]);
  if (kind === "bicim" && L[3] === 0 && Math.random() < 0.5) kind = "ad";
  if (kind === "ad") return { q: "Bu harfin adı ne?", show: L[0], opts: opts4(L[1], others.map(x => x[1])) };
  if (kind === "harf") return { q: `“${L[1]}” harfi hangisi?`, opts: opts4(L[0], others.map(x => x[0])) };
  if (kind === "ses") return { q: "Bu harf hangi sesi gösterir?", show: L[0], opts: opts4(L[2], others.filter(x => !soundClash(x[2], L[2])).map(x => x[2])) };
  if (kind === "bicim") {
    const fs = formsOf(L).slice(1), [fn, f] = pick1(fs);
    return { q: `Bu biçim (${fn}) hangi harfin?`, show: f(L[0]), opts: opts4(L[0], others.filter(x => x[0] !== "لا").map(x => x[0])) };
  }
  const ex = pick1(L[4]), wrong = shuffle(LET.flatMap(x => x[4])).filter(e => e[0] !== ex[0]).map(e => e[1]);
  return { q: "Bu kelime nasıl okunur?", show: ex[0], opts: opts4(ex[1], wrong), info: `${ex[1]}: ${ex[2]}` };
}
const sounds = s => s.split(/[;,]\s*/).map(x => x.trim().replace(/ .*/, ""));
const soundClash = (a, b) => sounds(a).some(x => sounds(b).includes(x));
function opts4(correct, wrongs) {
  const seen = new Set([correct]), o = [{ h: correct, ok: true }];
  for (const w of wrongs) { if (o.length >= 4) break; if (seen.has(w)) continue; seen.add(w); o.push({ h: w, ok: false }); }
  return shuffle(o);
}
// Sorudaki tırnaklı Osmanlıca ifade kartta büyük gösterilir: “مدرسه” nasıl okunur? → [مدرسه] Bu nasıl okunur?
function splitQ(q) {
  const m = q.match(/^“([^”]+)”\s*(kelimesinde|kelimesinin|kelimesi)?\s*(.*)$/);
  if (!m || !isAr(m[1])) return { q };
  const pre = { kelimesinde: "Bu kelimede ", kelimesinin: "Bu kelimenin ", kelimesi: "Bu kelime " }[m[2]] || "Bu ";
  return { q: pre + m[3], show: m[1] };
}
function lessonQs(L) {
  if (L.k === "alf") {
    const pool = lettersBy(L.L), kinds = ["harf", "ad", "ses", "bicim", "ornek", "harf", "bicim", "ornek"];
    return shuffle(kinds).map(k => letterQ(pool, k));
  }
  return shuffle(L.q).slice(0, QN).map(x => Object.assign(splitQ(x.q), { opts: opts4(x.c[0], shuffle(x.c.slice(1))) }));
}

// ---------- soru motoru (dersler ve pratik) ----------
// gq = {title, qs, i, score, picked, onDone(score, total), back, xp}
let gq = null;
function startQuiz(o) { gq = Object.assign({ i: 0, score: 0, picked: null }, o); render(); window.scrollTo(0, 0); }
function quizView() {
  const q = gq.qs[gq.i], a = gq.picked, total = gq.qs.length;
  let h = `<div class="top"><button class="linkbtn" id="qBack">← ${esc(gq.backLabel || "Geri")}</button><span class="streak">${gq.i + 1}/${total}</span></div>
    <h2>${esc(gq.title)}</h2>
    <div class="stepbar">${gq.qs.map((_, k) => `<i class="${k < gq.i || (k === gq.i && a !== null) ? "on" : ""}"></i>`).join("")}</div>
    <section class="tile card qcard"><span class="badge">${q.show ? esc(q.q) : "Soru"}</span>${q.show ? `<div class="big">${osm(q.show)}</div>` : `<div class="trbig">${esc(q.q)}</div>`}</section>
    <div class="opts">${q.opts.map((o, k) => { let c = ""; if (a !== null) c = o.ok ? "ok" : k === a ? "no" : "dim"; return `<button class="${c}" data-qo="${k}" ${a !== null ? "disabled" : ""}>${txt(o.h)}</button>`; }).join("")}</div>`;
  if (a !== null) {
    const ok = a >= 0 && q.opts[a].ok, right = q.opts.find(o => o.ok).h;
    h += `<div class="fb" role="status"><div class="verdict ${ok ? "good" : "bad"}">${ok ? "Doğru!" : a < 0 ? "Bilmiyorum dedin." : "Yanlış."}</div>${ok ? "" : `<div class="m">Doğrusu: ${txt(right)}</div>`}${q.info ? `<div class="t">${esc(q.info)}</div>` : ""}</div>
    <div class="row"><button class="btn primary" id="qNext">${gq.i + 1 < total ? "Devam" : "Sonucu gör"}</button></div>`;
  } else h += `<div class="links dunno"><button class="linkbtn" id="qDunno">Bilmiyorum</button></div>`;
  app.innerHTML = h;
  $("#qBack").onclick = () => { const b = gq.back; gq = null; b ? b() : render(); };
  const answer = k => { gq.picked = k; const ok = k >= 0 && q.opts[k].ok; if (ok) gq.score++; if (k >= 0) fx(ok); buzz(ok); if (ok) addXP(gq.xp || XPW.pq); if (gq.onAnswer) gq.onAnswer(ok); save(); render(); const n = $("#qNext"); if (n) n.focus({ preventScroll: true }); };
  app.querySelectorAll("[data-qo]").forEach(b => b.onclick = () => answer(+b.dataset.qo));
  const dn = $("#qDunno"); if (dn) dn.onclick = () => answer(-1);
  const nx = $("#qNext"); if (nx) nx.onclick = () => { gq.i++; gq.picked = null; if (gq.i >= total) return quizEnd(); render(); };
}
function quizEnd() {
  const g = gq, total = g.qs.length, res = g.onDone ? g.onDone(g.score, total) : null;
  gq = null;
  app.innerHTML = `<section class="tile done"><div class="ar" lang="ota">${g.score >= Math.ceil(total * 0.75) ? "آفرين" : "غيرت"}</div>
    <p><b>${g.score}/${total} doğru.</b></p><p>${esc(res || (g.score >= Math.ceil(total * 0.75) ? "Aferin!" : "Biraz daha pratikle olacak."))}</p></section>
    <div class="row"><button class="btn" id="rBack">${esc(g.backLabel || "Geri")}</button><button class="btn primary" id="rAgain">Yeniden dene</button></div>`;
  $("#rBack").onclick = () => { g.back ? g.back() : render(); };
  $("#rAgain").onclick = () => startQuiz(Object.assign({}, g, { qs: g.again ? g.again() : shuffle(g.qs), i: 0, score: 0, picked: null }));
}

// ---------- görünümler ----------
let view = "calis";
let lv = { mode: "list" }; // Dersler sekmesi
let pv = { mode: "hub" }; // Pratik sekmesi
let gv = { tab: "ozet", star: 0 }; // Gelişim sekmesi
let planOpen = false, drill = false;

function header() {
  const st = streakNow();
  return `<div class="top"><div class="brand"><span class="ar" lang="ota">ت</span>{{APP_NAME}}</div><div class="streak">${st ? "🔥 " + st + " gün üst üste" : "Bugün ilk çalışmanı yap"}</div><span class="hdi"><button class="ib" data-hd="set" aria-label="Ayarlar">⚙</button></span></div>`;
}
const kokenLine = w => `<div class="en">${KOKEN[w[3]] ? KOKEN[w[3]] + " kökenli" : ""}${w[4] && KONU[w[4]] ? " · " + KONU[w[4]] : ""}</div>`;

// Bugünün planı ve "Ne çalışayım?"
function planItems() {
  ensureDay(); const c = counts(), limit = newLimit(), due = lesDue(), nl = nextLesson(), e = S.log[dayStr()] || {};
  return [
    { t: c.due ? `Bekleyen ${c.due} kelime tekrarını bitir` : "Bekleyen kelime tekrarı yok", ok: c.due === 0, w: 1 },
    { t: `${limit} yeni kelime öğren (${Math.min(S.day.n, limit)}/${limit})`, ok: S.day.n >= limit || nextNewId() === null, w: 2 },
    due.length ? { t: `Ders tekrarı: “${due[0].t}”`, ok: false, L: due[0] }
      : e.L ? { t: "Bugün bir dersi geçtin", ok: true, L: null }
      : nl >= 0 ? { t: `Yeni ders: “${LES[nl].t}”`, ok: false, L: LES[nl] }
      : { t: "Ders tekrarı yok", ok: true, L: null },
  ];
}
function suggest(practiceOnly) {
  ensureDay(); const c = counts(), nl = nextLesson(), due = lesDue();
  if (!practiceOnly && !passed(LES[0]) && !Object.keys(S.p).length) return { why: "Önce harfleri tanıyalım: Dersler sekmesindeki ilk ders Osmanlı alfabesinin ilk harflerini öğretir.", go: () => goLesson(0) };
  if (!practiceOnly && c.due > 0) return { why: `${c.due} kelime tekrar bekliyor; önce onları bitirmek hafızayı en çok güçlendirir.`, go: toCard };
  if (due.length) return { why: `“${due[0].t}” dersinin tekrar zamanı geldi; pekiştirmek yıldızını artırır.`, go: () => goLesson(LES.indexOf(due[0])) };
  if (!alfPassed() && nl >= 0) return { why: `Sıradaki harf dersin: “${LES[nl].t}”. Harfleri bilmek kelimeleri okumayı kolaylaştırır.`, go: () => goLesson(nl) };
  if (!practiceOnly && S.day.n < newLimit() && nextNewId() !== null) return { why: "Bugünkü yeni kelimelerin tamamlanmadı.", go: toCard };
  if (nl >= 0 && !(S.log[dayStr()] || {}).L) return { why: `Sıradaki dersin: “${LES[nl].t}”.`, go: () => goLesson(nl) };
  const tk = TX.findIndex((t, k) => !S.tx[k] && textReady(t) >= 0.6);
  if (tk >= 0) return { why: `“${TX[tk].t}” metnindeki kelimelerin çoğunu biliyorsun; okumayı dene.`, go: () => goPv({ mode: "text", k: tk }) };
  const mods = PR_MODES.filter(m => m.ok());
  const score = m => { const o = S.pr[m.id] || { r: 0, w: 0 }, n = o.r + o.w; return n < 20 ? n / 20 - 1 : o.r / n; };
  mods.sort((a, b) => score(a) - score(b)); const m = mods[0], o = S.pr[m.id] || { r: 0, w: 0 }, n = o.r + o.w;
  return { why: n < 20 ? `“${m.t}” alıştırmasını az çalıştın; biraz pratik iyi gelir.` : `En düşük başarı oranın “${m.t}” alıştırmasında (%${Math.round(100 * o.r / n)}).`, go: () => goPv({ mode: "hub" }, () => m.start()) };
}
function planCard() {
  const P = planItems(), done = P.filter(x => x.ok).length, all = done === P.length, g = +S.set.goal || 60, t = todayXP();
  return `<details class="plan" id="planD"${planOpen ? " open" : ""}><summary><span class="pt"><b>Bugünün planı · ${done}/${P.length}</b><small>⭐ ${fmt(t)}/${fmt(g)} XP</small></span><button class="btn primary sm" id="quick">${all ? "Biraz daha" : "▶ Hızlı başla"}</button></summary>
    <div class="meter"><i style="width:${Math.min(100, 100 * t / g)}%"></i></div>
    <ul>${P.map((x, k) => `<li><button class="pli${x.ok ? " ok" : ""}" data-pi="${k}"><span>${x.ok ? "✓" : "○"}</span>${esc(x.t)}${x.ok ? "" : "<i>›</i>"}</button></li>`).join("")}</ul>
    <div class="row"><button class="btn" id="suggest">Ne çalışayım?</button></div></details>`;
}
function toCard() { drill = true; planOpen = false; if (view !== "calis") { nav("calis"); return; } study(); const c = app.querySelector(".tile.card, .tile.done"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }
function planGo(k) {
  const P = planItems();
  if (k === undefined) { k = P.findIndex(x => !x.ok); if (k < 0) { const sg = suggest(); toast("Bugünkü planı tamamladın. " + sg.why); sg.go(); return; } }
  const it = P[k] || {};
  if (it.w) { if (it.w === 2 && S.day.n >= newLimit()) { S.day.bonus = (S.day.bonus || 0) + 5; save(); cur = null; } else if (it.w === 1 && it.ok && leftToday()) { more = true; cur = null; } toCard(); return; }
  if (it.L) { goLesson(LES.indexOf(it.L)); return; }
  const sg = suggest(true); toast(sg.why); sg.go();
}
function bindPlan() {
  const b = $("#suggest"); if (b) b.onclick = e => { e.preventDefault(); const s = suggest(); toast(s.why); s.go(); };
  const q = $("#quick"); if (q) q.onclick = e => { e.preventDefault(); e.stopPropagation(); planGo(); };
  const d = $("#planD"); if (d) d.addEventListener("toggle", () => { planOpen = d.open; });
  app.querySelectorAll("[data-pi]").forEach(x => x.onclick = () => planGo(+x.dataset.pi));
}

// Çalış sekmesi: kelime kartları
const secs = ok => +(ok ? S.set.okSec : S.set.badSec) || 0;
function study() {
  clearTimeout(advTimer);
  if (!cur) cur = pick();
  const fresh = !S.welcomed && !Object.keys(S.p).length && !Object.keys(S.les).length;
  let h = header();
  if (fresh) {
    h += `<section class="welcome"><b>Hoş geldin!</b><p>Bu uygulama Osmanlı Türkçesini, yani Türkçenin Arap harfleriyle yazılan eski hâlini okumayı öğretir.</p><p>Harfleri henüz bilmiyorsan Dersler sekmesindeki ilk dersten başla. Kelime kartları her gün birkaç yeni kelime öğretir; bilemediklerin sık, bildiklerin seyrek sorulur.</p>
      <div class="row"><button class="btn primary" id="wAlf">Harflerle başla</button><button class="btn" id="wStart">Kelimelere başla</button></div></section>`;
    app.innerHTML = h; bindWelcome(); return;
  }
  if (!drill) h += planCard();
  if (drillStar) h += `<div class="drillbar"><span>${stars(drillStar, drillStar)} kelimeleri çalışıyorsun · bugün ${fmt(leftToday(id => STAR(S.p[id][0]) === drillStar))} kelime kaldı</span><button class="linkbtn" id="drillEnd">Bitir</button></div>`;
  else if (more && cur.type !== "done") h += `<div class="drillbar"><span>Ek tekrar · bugün ${fmt(leftToday())} kelime kaldı</span><button class="linkbtn" id="moreEnd">Tekrarı bitir</button></div>`;
  if (cur.type === "intro") {
    const w = W[cur.id];
    h += `<section class="tile card"><span class="badge">Yeni kelime</span><span class="badge r">#${cur.id + 1}</span>
      <div class="big">${osm(w[0])}</div><div class="tl">${esc(w[1])}</div><div class="mean">${esc(w[2])}</div>${kokenLine(w)}</section>
      <div class="row"><button class="btn" id="knowit">Zaten biliyorum</button><button class="btn primary" id="start">Öğrenmeye başla</button></div>`;
  } else if (cur.type === "q") {
    const w = W[cur.id], a = cur.picked, s = S.p[cur.id];
    h += `<section class="tile card"><span class="badge">${DIRS[cur.dir]}</span><span class="badge r">${stars(STAR(s[0]))}</span>
      ${cur.dir === "to" ? `<div class="trbig">${esc(w[2])}</div>` : `<div class="big">${osm(w[0])}</div>`}</section>
      <div class="opts">${cur.opts.map(j => {
        let cls = ""; if (a !== null) cls = j === cur.id ? "ok" : j === a ? "no" : "dim";
        const x = W[j], lab = cur.dir === "ot" ? esc(x[2]) : cur.dir === "to" ? osm(x[0]) : esc(x[1]);
        return `<button class="${cls}" data-o="${j}" ${a !== null ? "disabled" : ""}>${lab}</button>`;
      }).join("")}</div>${a === null ? `<div class="links dunno"><button class="linkbtn" id="dunno">Bilmiyorum</button></div>` : ""}`;
    if (a !== null) {
      const ok = a === cur.id;
      h += `<div class="fb" role="status">
        <div class="verdict ${ok ? "good" : "bad"}">${ok ? "Doğru!" + (cur.up === false ? " Bugün bu kelimeyi zaten çalıştın; yıldızı yarın artar." : s[0] < 3 ? " Biraz sonra bir kez daha soracağım." : " Bugün yeniden sorulmayacak.") : (cur.dunno ? "Bilmiyorum dedin." : "Yanlış.") + " Birkaç kart sonra yeniden soracağım."}</div>
        ${osm(w[0])}<div class="m">${esc(w[2])}</div><div class="t">${esc(w[1])} ${stars(STAR(s[0]))}</div><div class="t">${KOKEN[w[3]] ? KOKEN[w[3]] + " kökenli" : ""}</div></div>
      <div class="row"><button class="btn primary adv" id="next"><span class="fill" id="fill"></span><span class="lbl">Devam</span></button></div>
      ${secs(ok) ? `<div class="links"><button class="linkbtn" id="pause">${cur.paused ? "Otomatik geçiş durdu" : "Duraklat"}</button></div>` : ""}`;
    }
  } else {
    const hasNew = nextNewId() !== null, left = leftToday();
    h += `<section class="tile done"><div class="ar" lang="ota">آفرين</div>
      <p><b>Aferin!</b> Bugünkü yeni kelimeler ve bekleyen tekrarlar bitti.</p>
      <p>${left ? `İstersen diğer kelimelerini de tekrar edebilirsin (${fmt(left)} kelime).` : hasNew ? "Bugün bütün kelimelerini çalıştın." : "Listedeki bütün kelimelere başladın. Tekrarlar zamanı gelince burada."}</p></section>
      <div class="row">${hasNew ? `<button class="btn${left ? "" : " primary"}" id="more5">5 yeni kelime daha</button>` : ""}${left ? `<button class="btn primary" id="early">Tekrara devam et</button>` : ""}</div>
      <div class="row"><button class="btn" id="goHome">Ana sayfaya dön</button><button class="btn" id="goDaily">Günlük plana devam et</button></div>`;
  }
  app.innerHTML = h;
  bindPlan();
  const de = $("#drillEnd"); if (de) de.onclick = () => { drillStar = 0; cur = null; study(); };
  const me = $("#moreEnd"); if (me) me.onclick = () => { more = false; retry = []; cur = pick(); study(); };
  const gh = $("#goHome"); if (gh) gh.onclick = () => { drill = false; more = false; planOpen = true; cur = null; study(); window.scrollTo(0, 0); };
  const gd = $("#goDaily"); if (gd) gd.onclick = () => { drill = false; planGo(); };
  if (cur.type === "intro") {
    const w = W[cur.id];
    $("#start").onclick = () => { drill = true; S.welcomed = 1; ensureDay(); S.p[cur.id] = [1, nowMin() + 1, 0, 0, nowMin()]; retry.push({ id: cur.id, at: cardNo + RETRY_GAP + 1 }); S.day.n++; logDay("n", 1); addXP(XPW.n); recent.push(cur.id); if (recent.length > 2) recent.shift(); save(); cur = pick(); study(); };
    $("#knowit").onclick = () => { drill = true; S.welcomed = 1; S.p[cur.id] = [6, nowMin() + INT[6], 1, 0, nowMin()]; save(); toast("“" + w[2] + "” iyi bildiklerine eklendi."); cur = pick(); study(); };
  } else if (cur.type === "q") {
    if (cur.picked === null) {
      const answer = (picked, dunno) => {
        drill = true; cur.picked = picked; cur.dunno = dunno; const ok = picked === cur.id; if (!dunno) fx(ok);
        cur.up = grade(cur.id, ok);
        cur.advAt = secs(ok) ? Date.now() + secs(ok) * 1000 : 0;
        study(); const n = $("#next"); if (n) n.focus({ preventScroll: true });
      };
      app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => answer(+b.dataset.o, false));
      $("#dunno").onclick = () => answer(-1, true);
    } else {
      const go = () => { clearTimeout(advTimer); cur = pick(); study(); };
      $("#next").onclick = go;
      const pz = $("#pause"); if (pz) pz.onclick = () => { cur.paused = true; clearTimeout(advTimer); study(); };
      if (cur.advAt && !cur.paused) {
        const total = secs(cur.picked === cur.id) * 1000, left = Math.max(0, cur.advAt - Date.now()), f = $("#fill");
        f.style.transition = "none"; f.style.width = (100 * (1 - left / (total || 1))) + "%";
        requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = "width " + left + "ms linear"; f.style.width = "100%"; }));
        advTimer = setTimeout(() => { if (view === "calis" && cur && cur.picked !== null) go(); }, left);
      }
    }
  } else {
    const m = $("#more5"); if (m) m.onclick = () => { ensureDay(); S.day.bonus = (S.day.bonus || 0) + 5; save(); cur = pick(); study(); };
    const ea = $("#early"); if (ea) ea.onclick = () => { more = true; cur = pick(); study(); };
  }
}
function bindWelcome() {
  const wa = $("#wAlf"); if (wa) wa.onclick = () => { S.welcomed = 1; save(); goLesson(0); };
  const ws = $("#wStart"); if (ws) ws.onclick = () => { S.welcomed = 1; save(); cur = null; drill = true; study(); };
  const st = app.querySelector('[data-hd="set"]'); if (st) st.onclick = () => { nav("ayarlar"); };
}

// Dersler sekmesi
function goLesson(k) { lv = { mode: "les", k, step: 0 }; gq = null; if (view !== "dersler") nav("dersler"); else { render(); window.scrollTo(0, 0); } }
function lessonsView() {
  if (gq) return quizView();
  if (lv.mode === "les") return lessonPage(lv.k);
  const nl = nextLesson(), due = lesDue(), np = LES.filter(passed).length;
  let h = `<h2>Dersler</h2><p class="sub">${np}/${LES.length} ders geçildi. Bir dersi geçmek için alıştırmada ${PASS}/${QN} doğru yap.</p>`;
  if (due.length) h += `<div class="nextc"><span>Tekrar zamanı</span><b>${esc(due[0].t)}</b><p>Bu dersi tekrar edersen yıldızı artar.</p><button class="btn" data-les="${LES.indexOf(due[0])}">Tekrar et</button></div>`;
  else if (nl >= 0) h += `<div class="nextc"><span>Sıradaki ders</span><b>${esc(LES[nl].t)}</b><p>${esc(lesDesc(LES[nl]))}</p><button class="btn" data-les="${nl}">Başla</button></div>`;
  h += `<h3 class="sec">Osmanlı alfabesi</h3>` + LES.map((L, k) => [L, k]).filter(([L]) => L.k === "alf").map(([L, k]) => lesRow(L, k)).join("");
  h += `<h3 class="sec">Okuma ve yazım kuralları</h3>` + LES.map((L, k) => [L, k]).filter(([L]) => L.k !== "alf").map(([L, k]) => lesRow(L, k)).join("");
  h += `<p class="note mut">${S.set.seq === false ? "Ders kilidi kapalı: bütün dersler açık. Ayarlar’dan yeniden açabilirsin." : "Dersler sırayla açılır. Bir konuyu zaten biliyorsan kilitli derse dokunup açabilir ya da Ayarlar’dan kilidi kapatabilirsin."}</p>`;
  app.innerHTML = h;
  app.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const k = +b.dataset.les, L = LES[k];
    if (!lesUnlocked(k)) {
      const prev = LES[k - 1];
      if (!confirm(`Önerilen: önce “${prev.t}” dersini geçmen.\n\nBu konuyu zaten biliyorsan “${L.t}” dersinin kilidini açabilirsin. Açılsın mı?`)) return;
      S.unl[L.id] = 1; save();
    }
    goLesson(k);
  });
}
const lesDesc = L => L.k === "alf" ? "Harfler: " + L.L.join(" ") : L.steps.map(s => s.h).join(" · ");
function lesRow(L, k) {
  const s = lesOf(L), open = lesUnlocked(k), st = s ? SK_STAR[s.x] : 0;
  const sub = !open ? "🔒 Önceki dersi geç" : s ? `En iyi ${s.b}/${QN}${s.x ? " · tekrar " + when(s.due) : ""}` : "Başlanmadı";
  return `<button class="hub${open ? "" : " locked"}" data-les="${k}"><span class="ar" lang="ota">${esc(L.k === "alf" ? L.L.slice(0, 3).join(" ") : (L.steps.find(s => s.ex) || { ex: [[""]] }).ex[0][0])}</span><span><strong>${esc(L.t)}${st ? stars(st) : ""}</strong><span>${esc(sub)}</span></span></button>`;
}
function exRows(ex) { return ex && ex.length ? `<div class="exlist">${ex.map(e => `<div class="exr">${osm(e[0])}<span><b>${esc(e[1])}</b><small>${esc(e[2])}</small></span></div>`).join("")}</div>` : ""; }
function letterTable(L) {
  return `<div class="lgrid">${lettersBy(L.L).map(l => `<div class="lcard"><div class="lhead">${osm(l[0], "lbig")}<span><b>${esc(l[1])}</b><small>${esc(l[2])}</small></span></div>
    <div class="forms">${formsOf(l).map(([n, f]) => `<div>${osm(f(l[0]))}<small>${n}</small></div>`).join("")}</div>
    <p class="note">${esc(l[5])}</p>${exRows(l[4])}</div>`).join("")}</div>`;
}
function lessonPage(k) {
  const L = LES[k], steps = L.steps.length + (L.k === "alf" ? 1 : 0), i = Math.min(lv.step, steps - 1);
  let body;
  if (L.k === "alf" && i === steps - 1) body = `<h3>Harfler ve biçimleri</h3><p>Her harfin tek başına, başta, ortada ve sondaki biçimleri:</p>${letterTable(L)}`;
  else { const s = L.steps[i]; body = `<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>${exRows(s.ex)}`; }
  app.innerHTML = `<div class="top"><button class="linkbtn" id="lBack">← Dersler</button><span class="streak">${i + 1}/${steps}</span></div>
    <h2>${esc(L.t)}</h2><div class="stepbar">${Array.from({ length: steps }, (_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</div>
    <section class="lesson step">${body}</section>
    <div class="row">${i > 0 ? `<button class="btn" id="lPrev">Geri</button>` : ""}${i < steps - 1 ? `<button class="btn primary" id="lNext">İleri</button>` : `<button class="btn primary" id="lQuiz">Alıştırmaya başla</button>`}</div>
    ${i < steps - 1 ? `<div class="links"><button class="linkbtn" id="lSkip">Doğrudan alıştırmaya geç</button></div>` : ""}`;
  $("#lBack").onclick = () => { lv = { mode: "list" }; render(); };
  const pr = $("#lPrev"); if (pr) pr.onclick = () => { lv.step = i - 1; render(); window.scrollTo(0, 0); };
  const nx = $("#lNext"); if (nx) nx.onclick = () => { lv.step = i + 1; render(); window.scrollTo(0, 0); };
  const quiz = () => startQuiz({ title: L.t, qs: lessonQs(L), again: () => lessonQs(L), xp: XPW.lq, backLabel: "Dersler", back: () => { lv = { mode: "list" }; render(); },
    onDone: (sc) => { const wasPassed = passed(L); lesGrade(L, sc); if (sc >= PASS) { const nk = LES.findIndex(x => !passed(x)); return (wasPassed ? "Ders pekişti." : "Dersi geçtin!") + (nk >= 0 && !wasPassed ? ` Sıradaki ders açıldı: “${LES[nk].t}”.` : ""); } return `Dersi geçmek için en az ${PASS} doğru gerekiyor. Anlatımı yeniden okuyup tekrar dene.`; } });
  const q = $("#lQuiz"); if (q) q.onclick = quiz;
  const sk = $("#lSkip"); if (sk) sk.onclick = quiz;
}

// Pratik sekmesi
function goPv(p, then) { pv = p; gq = null; if (view !== "pratik") { nav("pratik"); if (then) then(); } else { if (then) then(); else { render(); window.scrollTo(0, 0); } } }
const learnPool = () => { const l = learnedIds(); return l.length >= 6 ? l : Object.keys(S.p).map(Number).filter(i => W[i]).length >= 6 ? Object.keys(S.p).map(Number).filter(i => W[i]) : null; };
function prQuiz(id, title, gen, n = 10) {
  const qs = () => Array.from({ length: n }, gen);
  startQuiz({ title, qs: qs(), again: qs, xp: XPW.pq, backLabel: "Pratik", back: () => { pv = { mode: "hub" }; render(); },
    onAnswer: ok => { const o = S.pr[id] = S.pr[id] || { r: 0, w: 0 }; o[ok ? "r" : "w"]++; } });
}
const openLetters = () => { const ls = LES.filter((L, k) => L.k === "alf" && (passed(L) || lesOf(L) || lesUnlocked(k) && k === 0)).flatMap(L => L.L); return lettersBy(ls.length >= 4 ? ls : LES[0].L.concat(LES[1].L)); };
function readQ() { const pool = learnPool(), id = pick1(pool), o = opts4(W[id][1], distractors(id, 6).map(j => W[j][1])); return { q: "Nasıl okunur?", show: W[id][0], opts: o, info: `${W[id][1]}: ${W[id][2]}` }; }
function writeQ() { const pool = learnPool(), id = pick1(pool), o = opts4(W[id][0], distractors(id, 6).map(j => W[j][0])); return { q: `“${W[id][1]}” (${W[id][2]}) nasıl yazılır?`, opts: o }; }
const PR_MODES = [
  { id: "harf", t: "Harfleri tanı", d: "Harfin adı, sesi ve biçimleri", g: "ب ت ث", ok: () => true, start: () => prQuiz("harf", "Harfleri tanı", () => letterQ(openLetters())) },
  { id: "bicim", t: "Harf biçimleri", d: "Baştaki, ortadaki, sondaki biçimden harfi bul", g: "ـبـ", ok: () => true, start: () => prQuiz("bicim", "Harf biçimleri", () => letterQ(openLetters().filter(l => l[0] !== "لا"), "bicim")) },
  { id: "oku", t: "Kelime oku", d: "Osmanlıca yazılan kelimenin okunuşunu seç", g: "كتاب", ok: () => !!learnPool(), need: "6 kelimeye başlamış olmalısın", start: () => prQuiz("oku", "Kelime oku", readQ) },
  { id: "yaz", t: "Kelime yaz", d: "Okunuşu verilen kelimenin yazılışını seç", g: "قلم", ok: () => !!learnPool(), need: "6 kelimeye başlamış olmalısın", start: () => prQuiz("yaz", "Kelime yaz", writeQ) },
  { id: "diz", t: "Harf dizme", d: "Kelimeyi harf harf kendin yaz", g: "د ر س", ok: () => !!learnPool(), need: "6 kelimeye başlamış olmalısın", start: () => { sq = null; goPv({ mode: "spell" }); } },
];
function textReady(t) { const known = new Set(learnedIds().map(i => W[i][0])); const toks = t.s.flatMap(s => s[0].split(" ").map(clean)); return toks.filter(x => known.has(x)).length / toks.length; }
const clean = s => s.replace(/[.,،؛:!?؟]/g, "");
function practice() {
  if (gq) return quizView();
  if (pv.mode === "spell") return spellView();
  if (pv.mode === "text") return textPage(pv.k);
  let h = `<h2>Pratik</h2><p class="sub">Harfleri, kelimeleri ve kısa metinleri okuma alıştırmaları.</p>`;
  h += PR_MODES.map((m, k) => { const o = S.pr[m.id], ok = m.ok(); return `<button class="hub" data-pm="${k}" ${ok ? "" : "disabled"}><span class="ar" lang="ota">${esc(m.g)}</span><span><strong>${esc(m.t)}</strong><span>${esc(ok ? m.d : "Kilitli: " + m.need)}${o ? ` · ${o.r} doğru` : ""}</span></span></button>`; }).join("");
  h += `<h3 class="sec">Okuma metinleri</h3>` + TX.map((t, k) => `<button class="hub" data-tx="${k}"><span class="ar" lang="ota">${esc(t.s[0][0].split(" ").slice(0, 2).join(" "))}</span><span><strong>${esc(t.t)}${S.tx[k] ? ' <span class="pill ok">okundu</span>' : ""}</strong><span>${"●".repeat(t.lv)}${"○".repeat(3 - t.lv)} · ${t.s.length} cümle · bildiğin kelimeler %${Math.round(100 * textReady(t))}</span></span></button>`).join("");
  app.innerHTML = h;
  app.querySelectorAll("[data-pm]").forEach(b => b.onclick = () => PR_MODES[+b.dataset.pm].start());
  app.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => goPv({ mode: "text", k: +b.dataset.tx }));
}
// Harf dizme: kelimenin harfleri (ve iki şaşırtmaca harf) karışık verilir, sırayla dokunarak yazılır
let sq = null;
const graphemes = s => [...s].filter(c => c !== ZWJ);
function makeSQ() {
  const all = learnPool(), ok = all.filter(i => !W[i][0].includes(" ") && graphemes(W[i][0]).length >= 2 && graphemes(W[i][0]).length <= 7), id = pick1(ok.length ? ok : all), g = graphemes(W[id][0]);
  const extra = shuffle(LET.map(l => l[0]).filter(c => c.length === 1 && !g.includes(c))).slice(0, 2);
  return { id, tiles: shuffle(g.concat(extra)).map(c => ({ c, used: false })), built: [], done: null };
}
function spellView() {
  if (!sq) sq = makeSQ();
  const w = W[sq.id], word = sq.built.map(i => sq.tiles[i].c).join("");
  app.innerHTML = `<div class="top"><button class="linkbtn" id="sBack">← Pratik</button><span class="streak">${(S.pr.diz || { r: 0 }).r} doğru</span></div><h2>Harf dizme</h2>
    <section class="tile card qcard"><span class="badge">Bu kelimeyi yaz</span><div class="trbig">${esc(w[1])}</div><div class="en">${esc(w[2])}</div></section>
    <div class="built${sq.done === true ? " ok" : sq.done === false ? " no" : ""}">${word ? osm(word) : '<span class="mut">Harflere sırayla dokun (sağdan sola)</span>'}</div>
    ${sq.done === null ? `<div class="tiles">${sq.tiles.map((t, i) => `<button class="tl8 ar" lang="ota" data-t="${i}" ${t.used ? "disabled" : ""}>${esc(t.c)}</button>`).join("")}</div>
    <div class="row"><button class="btn" id="sUndo" ${sq.built.length ? "" : "disabled"}>Sil</button><button class="btn primary" id="sCheck" ${sq.built.length ? "" : "disabled"}>Kontrol et</button></div><div class="links"><button class="linkbtn" id="sShow">Bilmiyorum</button></div>`
    : `<div class="fb" role="status"><div class="verdict ${sq.done ? "good" : "bad"}">${sq.done ? "Doğru!" : "Olmadı. Doğrusu:"}</div>${osm(w[0])}<div class="m">${esc(w[2])}</div><div class="t">${esc(w[1])}</div></div><div class="row"><button class="btn primary" id="sNext">Sıradaki kelime</button></div>`}`;
  $("#sBack").onclick = () => { sq = null; pv = { mode: "hub" }; render(); };
  app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const i = +b.dataset.t; sq.tiles[i].used = true; sq.built.push(i); spellView(); });
  const u = $("#sUndo"); if (u) u.onclick = () => { const i = sq.built.pop(); if (i !== undefined) sq.tiles[i].used = false; spellView(); };
  const fin = ok => { sq.done = ok; fx(ok); buzz(ok); const o = S.pr.diz = S.pr.diz || { r: 0, w: 0 }; o[ok ? "r" : "w"]++; if (ok) addXP(XPW.pq + 1); save(); spellView(); };
  const c = $("#sCheck"); if (c) c.onclick = () => fin(word === w[0]);
  const sh = $("#sShow"); if (sh) sh.onclick = () => fin(false);
  const n = $("#sNext"); if (n) n.onclick = () => { sq = makeSQ(); spellView(); };
}
// Okuma metni: kelimeye dokununca okunuşu görünür; her cümlenin okunuşu ve bugünkü Türkçesi açılabilir
function textPage(k) {
  const t = TX[k], open = pv.open || (pv.open = {});
  app.innerHTML = `<div class="top"><button class="linkbtn" id="tBack">← Pratik</button><span class="streak">${"●".repeat(t.lv)}${"○".repeat(3 - t.lv)}</span></div>
    <h2>${esc(t.t)}</h2><p class="sub">Önce kendin okumayı dene. Bir kelimeye dokununca okunuşu görünür.</p>
    ${t.s.map(([o, r, tr], i) => { const os = o.split(" "), rs = r.split(" "); return `<section class="sent">
      <div class="interlin">${os.map((x, j) => `<button class="wchip${(open[i + ":" + j] || open[i]) ? "" : " hid"}" data-w="${i}:${j}">${osm(x)}<small>${esc(rs[j] || "")}</small></button>`).join("")}</div>
      <div class="srow"><button class="linkbtn" data-sr="${i}">${open[i] ? "Okunuşu gizle" : "Okunuşu göster"}</button><button class="linkbtn" data-st="${i}">${open["t" + i] ? "Anlamı gizle" : "Anlamı göster"}</button></div>
      ${open["t" + i] ? `<p class="trline">${esc(tr)}</p>` : ""}</section>`; }).join("")}
    <div class="row"><button class="btn" id="tAll">${open.all ? "Hepsini gizle" : "Hepsini göster"}</button><button class="btn primary" id="tDone">${S.tx[k] ? "Yeniden okudum" : "Okudum"}</button></div>
    <p class="note mut">Metinler bu uygulama için yazıldı; yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler.</p>`;
  $("#tBack").onclick = () => { pv = { mode: "hub" }; render(); };
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { open[b.dataset.w] = !open[b.dataset.w]; textPage(k); });
  app.querySelectorAll("[data-sr]").forEach(b => b.onclick = () => { open[b.dataset.sr] = !open[b.dataset.sr]; textPage(k); });
  app.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { open["t" + b.dataset.st] = !open["t" + b.dataset.st]; textPage(k); });
  $("#tAll").onclick = () => { const v = !open.all; pv.open = { all: v }; if (v) t.s.forEach((_, i) => { pv.open[i] = true; pv.open["t" + i] = true; }); textPage(k); };
  $("#tDone").onclick = () => { const first = !S.tx[k]; S.tx[k] = dayStr(); logDay("tx", 1); addXP(first ? XPW.tx : 2); save(); toast(first ? `“${t.t}” okundu. +${XPW.tx} XP` : "Tekrar okumak pekiştirir."); pv = { mode: "hub" }; render(); window.scrollTo(0, 0); };
}

// ---------- rozetler ----------
const studyDays = () => Object.values(S.log).filter(e => (e.xp || 0) > 0).length;
const goalDays = () => { const g = +S.set.goal || 60; return Object.values(S.log).filter(e => (e.xp || 0) >= g).length; };
const star4 = () => Object.keys(S.p).filter(k => W[k] && S.p[k][0] >= 8).length;
const prRight = () => Object.values(S.pr).reduce((a, o) => a + (o.r || 0), 0);
const BADGE_CATS = [["kelime", "Kelime"], ["seri", "Düzen"], ["xp", "XP"], ["ders", "Dersler"], ["pratik", "Pratik ve okuma"]];
const BADGES = [["ilk", "İlk adım", "İlk kelimene başla", () => Object.keys(S.p).length >= 1, "kelime"]];
const tier = (cat, idf, title, desc, val, list) => { for (const n of list) BADGES.push([idf + n, title(n), desc(n), () => val() >= n, cat]); };
tier("kelime", "k", n => n + " kelime", n => n + " kelime öğren (en az bir gün sonra doğru bil)", () => learnedIds().length, [10, 25, 50, 100, 150, 200]);
tier("kelime", "y", n => n + " × ★★★★", n => n + " kelimeyi dört yıldıza çıkar", star4, [10, 50, 100]);
tier("seri", "s", n => n + " gün seri", n => n + " gün üst üste çalış", streakNow, [3, 7, 14, 30, 60, 100]);
tier("seri", "gun", n => n + " çalışma günü", n => "Toplam " + n + " gün çalış", studyDays, [10, 30, 100]);
tier("seri", "hedef", n => n === 1 ? "İlk hedef" : n + " hedef günü", n => n === 1 ? "Günlük XP hedefini ilk kez tuttur" : n + " gün günlük XP hedefini tuttur", goalDays, [1, 7, 30]);
tier("xp", "xp", n => fmt(n) + " XP", n => "Toplam " + fmt(n) + " XP topla", () => S.xp || 0, [100, 500, 1000, 2500, 5000, 10000]);
tier("ders", "d", n => n === 1 ? "İlk ders" : n + " ders", n => n + " dersi geç", () => LES.filter(passed).length, [1, 5, 10, LES.length]);
BADGES.push(["elifba", "Elifbâ", "Bütün harf derslerini geç", alfPassed, "ders"], ["tam", "Tam puan", "Bir dersin alıştırmasını hatasız bitir", () => Object.values(S.les).some(s => s.b >= QN), "ders"]);
tier("pratik", "p", n => n + " pratik", n => "Pratik alıştırmalarında " + n + " doğru yap", prRight, [50, 200, 500]);
tier("pratik", "m", n => n === TX.length ? "Bütün metinler" : n === 1 ? "İlk metin" : n + " metin", n => n + " okuma metnini oku", () => Object.keys(S.tx).length, [1, 4, TX.length]);
const BADGE_IDS = new Set(BADGES.map(b => b[0]));
const badgeCount = () => Object.keys(S.bd).filter(id => BADGE_IDS.has(id)).length;
function checkBadges() {
  const won = [];
  for (const [id, t, , c] of BADGES) { if (S.bd[id]) continue; let ok = false; try { ok = c(); } catch (e) {} if (ok) { S.bd[id] = dayStr(); won.push(t); } }
  if (won.length) setTimeout(() => toast(won.length > 3 ? "🏅 " + won.length + " yeni rozet" : "🏅 Yeni rozet: " + won.join(", ")), 400);
  return won.length;
}

// ---------- Gelişim ----------
function chart30() {
  const days = Array.from({ length: 30 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 29 + i); return (S.log[dayStr(d)] || {}).xp || 0; });
  const mx = Math.max(+S.set.goal || 60, ...days), W2 = 300, H = 80, bw = W2 / 30;
  return `<svg viewBox="0 0 ${W2} ${H + 2}" role="img" aria-label="Son 30 günün XP grafiği">${days.map((v, i) => { const h = v ? Math.max(2, H * v / mx) : 0; return `<rect x="${i * bw + 1}" y="${H - h}" width="${bw - 2}" height="${h}" rx="1.5" class="${v >= (+S.set.goal || 60) ? "bar g" : "bar"}"/>`; }).join("")}<line x1="0" x2="${W2}" y1="${H - H * (+S.set.goal || 60) / mx}" y2="${H - H * (+S.set.goal || 60) / mx}" class="gl"/></svg>`;
}
function growth() {
  const c = counts(), byStar = [0, 0, 0, 0, 0]; for (const k in S.p) if (W[k]) byStar[STAR(S.p[k][0])]++;
  const started = byStar.reduce((a, b) => a + b, 0), g = +S.set.goal || 60, t = todayXP();
  let h = `<h2>Gelişim</h2><div class="seg" role="group" aria-label="Gelişim"><button data-gt="ozet" aria-pressed="${gv.tab === "ozet"}">Özet</button><button data-gt="kelime" aria-pressed="${gv.tab === "kelime"}">Kelimelerim</button><button data-gt="rozet" aria-pressed="${gv.tab === "rozet"}">Rozetler</button></div>`;
  if (gv.tab === "kelime") h += wordList();
  else if (gv.tab === "rozet") h += badgeView();
  else {
    h += `<div class="stats"><div class="stat"><b>${fmt(S.xp || 0)}</b><span>toplam XP</span></div><div class="stat"><b>${streakNow()}</b><span>gün seri</span></div><div class="stat"><b>${badgeCount()}</b><span>rozet</span></div></div>
    <div class="statsbox"><div class="sh"><b>Bugün</b><span>${fmt(t)}/${fmt(g)} XP</span></div><div class="meter"><i style="width:${Math.min(100, 100 * t / g)}%"></i></div>${chart30()}<div class="sf"><span>Son 30 gün</span><span>${studyDays()} çalışma günü</span></div></div>
    <div class="statsbox"><div class="sh"><b>Kelimeler</b><span>${started}/${N} başlandı · ${learnedIds().length} öğrenildi</span></div><div class="meter"><i style="width:${100 * started / N}%"></i></div>
      <div class="starrow">${[1, 2, 3, 4].map(n => `<button class="stat" data-star="${n}"><b>${byStar[n]}</b><span>${stars(n, n)}<br>${STAR_TXT[n]}</span></button>`).join("")}</div>
      <p class="note mut">${c.due ? `${c.due} kelimenin tekrar zamanı geldi.` : "Şu an tekrar bekleyen kelime yok."}</p></div>
    <div class="statsbox"><div class="sh"><b>Dersler</b><span>${LES.filter(passed).length}/${LES.length} geçildi</span></div><div class="meter"><i style="width:${100 * LES.filter(passed).length / LES.length}%"></i></div>
      <div class="sh"><b>Okuma metinleri</b><span>${Object.keys(S.tx).length}/${TX.length} okundu</span></div><div class="meter"><i style="width:${100 * Object.keys(S.tx).length / TX.length}%"></i></div>
      <div class="sh"><b>Pratik</b><span>${prRight()} doğru cevap</span></div></div>`;
  }
  app.innerHTML = h;
  app.querySelectorAll("[data-gt]").forEach(b => b.onclick = () => { gv = { tab: b.dataset.gt, star: 0 }; growth(); });
  app.querySelectorAll("[data-star]").forEach(b => b.onclick = () => { gv = { tab: "kelime", star: +b.dataset.star }; growth(); });
  app.querySelectorAll("[data-ls]").forEach(b => b.onclick = () => { gv.star = +b.dataset.ls; growth(); });
  const dr = $("#drillGo"); if (dr) dr.onclick = () => { drillStar = gv.star; cur = null; drill = true; nav("calis"); };
}
function wordList() {
  const ids = Object.keys(S.p).map(Number).filter(i => W[i] && (!gv.star || STAR(S.p[i][0]) === gv.star)).sort((a, b) => a - b);
  return `<div class="pills small">${[0, 1, 2, 3, 4].map(n => `<button data-ls="${n}" aria-pressed="${gv.star === n}">${n ? n + "★" : "Hepsi"}</button>`).join("")}</div>
    ${gv.star && ids.length ? `<div class="row"><button class="btn primary" id="drillGo">Bu kelimeleri çalış</button></div>` : ""}
    ${ids.length ? `<div class="list">${ids.map(i => { const w = W[i], s = S.p[i]; return `<details><summary>${osm(w[0])}<span class="m">${esc(w[2])}${stars(STAR(s[0]))}</span><span class="t">${esc(w[1])}</span></summary>
      <div class="det"><div class="dmeta">${KOKEN[w[3]] ? KOKEN[w[3]] + " kökenli · " : ""}${KONU[w[4]] || ""}</div><div class="dmeta">${s[2]} doğru · ${s[3]} yanlış · tekrar ${when(s[1])}</div></div></details>`; }).join("")}</div>` : `<div class="empty">${gv.star ? "Bu kademede kelime yok." : "Henüz kelimeye başlamadın. Çalış sekmesinden başlayabilirsin."}</div>`}`;
}
function badgeView() {
  const nextB = BADGES.filter(b => !S.bd[b[0]]).slice(0, 3);
  return `${nextB.length ? `<div class="statsbox"><div class="sh"><b>Sıradaki rozetler</b></div><ul class="nextb">${nextB.map(b => `<li><b>${esc(b[1])}</b> · ${esc(b[2])}</li>`).join("")}</ul></div>` : ""}
    ${BADGE_CATS.map(([c, t]) => { const list = BADGES.filter(b => b[4] === c); return `<h3 class="sec">${t} <span class="mut">${list.filter(b => S.bd[b[0]]).length}/${list.length}</span></h3><div class="badges">${list.map(b => `<div class="bdg${S.bd[b[0]] ? " on" : ""}" title="${esc(b[2])}"><span>${S.bd[b[0]] ? "🏅" : "🔒"}</span><b>${esc(b[1])}</b><small>${esc(b[2])}</small></div>`).join("")}</div>`; }).join("")}`;
}

// ---------- Ayarlar ----------
const pills = (key, list) => `<div class="pills">${list.map(([v, t]) => `<button data-set="${key}" data-v="${v}" aria-pressed="${String(S.set[key]) === String(v)}">${t}</button>`).join("")}</div>`;
function exportText() { return JSON.stringify({ app: "tilmiz-osmanlica", v: 1, at: new Date().toISOString(), S }); }
function importText(txt) {
  let o; try { o = JSON.parse(txt); } catch (e) { return "Dosya okunamadı: geçerli bir yedek değil."; }
  if (!o || o.app !== "tilmiz-osmanlica" || !o.S || typeof o.S !== "object") return "Bu dosya Tilmiz Osmanlıca yedeği değil.";
  S = normalize(o.S); cur = null; retry = []; recent = []; save(); applyTheme(); return null;
}
function settings() {
  app.innerHTML = `<div class="top"><button class="linkbtn" id="setBack">← Geri</button></div><h2>Ayarlar</h2>
  <div class="set"><h3>Günlük yeni kelime</h3><p>Her gün kaç yeni kelime öğrenmek istersin?</p>${pills("daily", [[5, "5"], [8, "8"], [10, "10"], [15, "15"]])}</div>
  <div class="set"><h3>Günlük XP hedefi</h3>${pills("goal", [[30, "30"], [60, "60"], [100, "100"], [150, "150"]])}</div>
  <div class="set"><h3>Soru türü</h3><p>Kelime kartlarında hangi yönde sorulsun?</p>${pills("dir", [["mix", "Karışık"], ["ot", "Osm. → Tr."], ["to", "Tr. → Osm."], ["ol", "Okunuş"]])}</div>
  <div class="set"><h3>Ders kilidi</h3><p>Açıkken dersler sırayla açılır: bir ders geçilince sıradaki açılır. Kapatırsan bütün dersler açık olur.</p>${pills("seq", [[true, "Sırayla aç"], [false, "Kilidi kapat"]])}</div>
  <div class="set"><h3>Otomatik geçiş</h3><p>Cevaptan sonra sıradaki karta kendiliğinden geçilsin mi?</p>${pills("okSec", [[0, "Kapalı"], [2, "2 sn"], [4, "4 sn"]])}</div>
  <div class="set"><h3>Ses ve titreşim</h3>${pills("fx", [[true, "Ses efektleri açık"], [false, "Kapalı"]])}<div style="height:8px"></div>${pills("hap", [[true, "Titreşim açık"], [false, "Kapalı"]])}</div>
  <div class="set"><h3>Görünüm</h3>${pills("theme", [["auto", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]])}</div>
  <div class="set"><h3>Yedekle ve geri yükle</h3><p>İlerlemen yalnızca bu cihazda saklanır. Telefon değiştirirken yedek dosyası alıp yeni cihazda geri yükleyebilirsin.</p>
    <div class="row"><button class="btn" id="bkSave">Yedek dosyası al</button><label class="btn" for="bkFile">Yedeği geri yükle</label><input type="file" id="bkFile" accept="application/json,.json" hidden></div>
    <details class="bkp"><summary>Metin olarak kopyala / yapıştır</summary><textarea id="bkTxt" rows="4" spellcheck="false"></textarea><div class="row"><button class="btn" id="bkCopy">Yedeği göster</button><button class="btn" id="bkPaste">Yapıştırılanı yükle</button></div></details></div>
  <div class="set"><h3>Sıfırla</h3><p>Bütün ilerlemeyi siler. Geri alınamaz; önce yedek almanı öneririz.</p><button class="btn danger" id="reset">İlerlemeyi sıfırla</button></div>
  <details class="set about"><summary><b>Hakkında ve lisanslar</b></summary>
    <p>{{APP_NAME}} {{VERSION}} · {{DEV_NAME}}. Ücretsiz, reklamsız; kişisel veri toplamaz. Kaynak kodu GNU GPL 3.0 ya da sonraki sürümleriyle lisanslıdır.</p>
    <p>Kelimeler, kurallar ve okuma metinleri bu uygulama için yazıldı. Yazılışlar 19. yüzyıl sonu ve 20. yüzyıl başı basılı metinlerin imlâsını izler; aynı kelimenin farklı yazılışları da görülebilir.</p>
    <p>Yazı tipleri: Amiri (Khaled Hosny) ve Rubik, SIL Open Font License 1.1.</p>
    <p><a href="privacy.html">Gizlilik politikası</a>${"{{CONTACT_EMAIL}}" ? ` · <a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>` : ""}</p></details>`;
  $("#setBack").onclick = () => { if (history.length > 1) history.back(); else location.hash = "#calis"; };
  app.querySelectorAll("[data-set]").forEach(b => b.onclick = () => {
    const k = b.dataset.set, raw = b.dataset.v, v = raw === "true" ? true : raw === "false" ? false : isNaN(+raw) ? raw : +raw;
    S.set[k] = v; if (k === "okSec") S.set.badSec = v ? v + 2 : 0; save(); applyTheme(); settings();
  });
  $("#bkSave").onclick = () => {
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportText()], { type: "application/json" })); a.download = "tilmiz-osmanlica-yedek-" + dayStr() + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast("Yedek dosyası indirildi."); } catch (e) { toast("Dosya kaydedilemedi; metin olarak kopyalayabilirsin."); }
  };
  $("#bkFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const err = importText(String(r.result)); toast(err || "Yedek geri yüklendi."); if (!err) settings(); }; r.readAsText(f); };
  $("#bkCopy").onclick = () => { $("#bkTxt").value = exportText(); $("#bkTxt").select(); };
  $("#bkPaste").onclick = () => { const err = importText($("#bkTxt").value.trim()); toast(err || "Yedek geri yüklendi."); if (!err) settings(); };
  $("#reset").onclick = () => { if (!confirm("Bütün ilerlemen silinsin mi? Bu işlem geri alınamaz.")) return; S = DEF(); cur = null; retry = []; recent = []; save(); applyTheme(); toast("İlerleme sıfırlandı."); nav("calis"); };
}
function applyTheme() { const t = S.set.theme; if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }

// ---------- yönlendirici ----------
const VIEWS = { calis: study, dersler: lessonsView, pratik: practice, gelisim: growth, ayarlar: settings };
function render() { VIEWS[view](); }
// Sekme değiştir: hash güncellenir ve hemen çizilir (hashchange olayı sonradan gelince yeniden çizmek zararsız)
function nav(t) { if (location.hash !== "#" + t) location.hash = "#" + t; route(); }
function route() {
  clearTimeout(advTimer);
  const h = location.hash.slice(1), prev = view; view = VIEWS[h] ? h : "calis";
  if (view !== prev) { if (prev === "calis") { drill = false; if (drillStar && view !== "calis") { drillStar = 0; cur = null; } } }
  document.querySelectorAll("nav.tabs a").forEach(a => { if (a.dataset.v === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (view === "calis" && cur && cur.type === "done") cur = null;
  render(); window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
// Sekmeye yeniden dokununca o sekmenin ana ekranına dönülür
document.querySelectorAll("nav.tabs a").forEach(a => a.addEventListener("click", () => {
  if (a.dataset.v !== view) return;
  clearTimeout(advTimer); gq = null; sq = null;
  if (view === "dersler") lv = { mode: "list" }; if (view === "pratik") pv = { mode: "hub" }; if (view === "gelisim") gv = { tab: "ozet", star: 0 };
  if (view === "calis") { drill = false; drillStar = 0; }
  render(); window.scrollTo(0, 0);
}));
app.addEventListener("click", e => { const h = e.target.closest("[data-hd]"); if (h) nav("ayarlar"); });
applyTheme();
route();
try { performance.mark("tilmiz-ready"); } catch (e) {}
