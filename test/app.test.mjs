// Uygulama akışları (jsdom)
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { openApp, readData } from "./helpers.mjs";

const LES = readData("lessons"), W = readData("words");
const ALF = LES.filter(L => L.k === "alf");
const base = (o = {}) => Object.assign({ v: 3, welcomed: 1, les: {}, set: {} }, o);
// İlk n ders bitmiş
const passedUpTo = n => base({ les: Object.fromEntries(LES.slice(0, n).map(L => [L.id, { ok: 1, n: 1 }])) });
const wait = ms => new Promise(r => setTimeout(r, ms));

// Şimdiki soruyu cevaplar: doğru (ok = true) ya da yanlış; sonra hemen sıradakine geçer
function answer(a, ok = true) {
  const opts = a.ev("gq.cur.q.opts.map(o => o.ok)");
  a.click(`[data-qo="${ok ? opts.indexOf(true) : opts.indexOf(false)}"]`);
  a.ev("quizNext()");
}
// Ders bitene kadar doğru cevaplar; cevap sayısını döner
function finish(a) { let n = 0; while (a.ev("!!gq") && n < 400) { answer(a); n++; } return n; }

test("ilk açılış: Dersler, hoş geldin, üç sekme, bölümler hatasız", () => {
  const a = openApp();
  const tabs = a.$$("nav.tabs a").map(x => x.textContent);
  assert.deepEqual(tabs, ["درسلرDersler", "تعليمTalim", "ترقىTerakkî"]);
  assert.match(a.text(), /Hoş geldin/);
  assert.match(a.$(".welcome").textContent, /harfleri biliyor musun/);
  assert.equal(a.$(".nextc"), null, "ilk açılışta önce soru");
  assert.deepEqual(a.$$('details.fold[data-f^="s-"] .fsec b').map(h => h.textContent.trim()), ["Harfler", "Okuma", "Yazım kuralları", "Yazı türleri"]);
  assert.equal(a.$("#knowL"), null);
  for (const t of ["antrenman", "gelisim", "ayarlar", "sozluk", "dersler"]) { a.go(t); assert.ok(a.text().length > 40, t); }
  assert.doesNotMatch(a.$("#app").innerHTML, /Sesli okuma|toVoice|XP/);
  a.click("#wStart"); assert.match(a.$("h2").textContent, /Harfler 1/);
  assert.equal(a.state().welcomed, 1);
  assert.deepEqual(a.errors, []);
});

test("talim ilk dersten önce kapalı", () => {
  const a = openApp(); a.go("antrenman");
  assert.match(a.text(), /Önce Dersler’deki ilk dersi bitir/);
  a.click("#toLes"); assert.match(a.$("h2").textContent, /Harfler 1/);
});

test("ders: anlatım, harf tablosu; her birim art arda 2 doğruyla biter", () => {
  const a = openApp({ state: base() });
  a.ev("goLesson(0)");
  assert.match(a.text(), /Sağdan sola/);
  a.click("#lNext"); a.click("#lNext"); a.click("#lNext");
  assert.equal(a.$$(".lcard").length, 5);
  a.click("#lQuiz");
  const units = a.ev("gq.units.length");
  assert.ok(units >= 5, "her harf bir birim");
  // bir yanlış: o birimin serisi sıfırlanır, ders uzar
  answer(a, false);
  assert.equal(a.ev("gq.units.filter(u => u.miss).length"), 1);
  const n = finish(a);
  assert.ok(n >= units * 2, `en az ${units * 2} doğru gerekir, ${n} soru`);
  assert.match(a.text(), /Dersi bitirdin/);
  const s = a.state();
  assert.equal(s.les.h1.ok, 1); assert.equal(s.xp, undefined, "XP yok");
  assert.ok(Object.values(s.log)[0].c > 0 && Object.values(s.log)[0].L === 1, "günlük kayıt");
  assert.equal(s.pf.h1, undefined, "yanlış yapılan ders kusursuz sayılmaz");
  a.click("#rBack");
  assert.ok(!a.$$(".hub[data-les]")[1].classList.contains("locked"));
  // yarıda bırakılan ders bitmiş sayılmaz
  a.ev("goLesson(1)"); a.click("#lSkip"); answer(a); a.click("#qBack");
  assert.equal(a.ev("passed(LES[1])"), false);
  assert.deepEqual(a.errors, []);
});

test("doğru cevapta kendiliğinden geçer, yanlışta Devam bekler", async () => {
  const a = openApp({ state: passedUpTo(2) });
  a.go("antrenman"); a.click('[data-tm="1"]');
  const ok = a.ev("gq.cur.q.opts.map(o => o.ok)");
  a.click(`[data-qo="${ok.indexOf(true)}"]`);
  assert.match(a.$(".fb").textContent, /Doğru/);
  await wait(1100);
  assert.equal(a.ev("gq.hist.length"), 1, "sıradaki soruya geçti");
  assert.equal(a.$(".fb"), null);
  const ok2 = a.ev("gq.cur.q.opts.map(o => o.ok)");
  a.click(`[data-qo="${ok2.indexOf(false)}"]`);
  await wait(1100);
  assert.equal(a.ev("gq.hist.length"), 1, "yanlışta beklenir");
  assert.match(a.$(".fb").textContent, /Doğrusu/);
  a.click("#qNext"); assert.equal(a.ev("gq.hist.length"), 2);
  assert.deepEqual(a.errors, []);
});

test("önceki kartlara dönülür, salt okunur gösterilir", () => {
  const a = openApp({ state: passedUpTo(3) });
  a.go("antrenman"); a.click('[data-tm="0"]');
  assert.equal(a.$("#qPrev"), null, "ilk soruda önceki yok");
  answer(a); answer(a, false);
  const first = a.ev("gq.hist[0].q.opts.map(o => o.h).join('|')");
  a.click("#qPrev"); a.click("#qPrev");
  assert.equal(a.$$("[data-qo]").map(b => b.textContent).join("|").length > 0, true);
  assert.ok(a.$$("[data-qo]").every(b => b.disabled), "salt okunur");
  assert.equal(a.ev("gq.hist[gq.peek].q.opts.map(o => o.h).join('|')"), first);
  assert.match(a.text(), /Önceki soru/);
  a.click("#qFwd"); a.click("#qFwd");
  assert.equal(a.ev("gq.peek"), null);
  assert.ok(a.$$("[data-qo]").some(b => !b.disabled), "şimdiki soruya dönüldü");
  assert.deepEqual(a.errors, []);
});

test("ders kilidi: kilitli ders sorulup açılır; Ayarlar’dan kapatılır", () => {
  const a = openApp({ state: base() });
  const rows = a.$$(".hub[data-les]");
  assert.equal(rows.length, LES.length);
  assert.ok(rows[1].classList.contains("locked"));
  a.click(rows[3]); assert.equal(a.state().unl[LES[3].id], 1);
  const c = openApp({ state: base(), confirmAnswer: false });
  c.click(c.$$(".hub[data-les]")[5]); assert.ok(c.$(".nextc"), "liste kalır");
  const b = openApp({ state: base({ set: { seq: false } }) });
  assert.equal(b.$$(".hub.locked").length, 0);
  assert.equal(b.ev("level()"), ALF.length);
});

test("harfleri biliyorum: açılışta sorulur; harf dersleri biter, okuma açılır, rozet", () => {
  const a = openApp();
  a.click("#wKnow");
  const s = a.state();
  for (const L of ALF) assert.equal(s.les[L.id].ok, 1);
  assert.equal(a.ev("level()"), ALF.length);
  assert.match(a.$(".nextc").textContent, /Okuma/);
  assert.equal(a.$(".welcome"), null);
  assert.ok(!s.bd.harf && !s.bd.ilk, "atlanan dersler başarı sayılmaz (O3)"); assert.ok(ALF.every(L => s.les[L.id].sk));
  assert.match(a.text(), /Atlandı/);
  const b = openApp({ state: base() }); b.go("ayarlar"); b.click("#setKnow"); assert.equal(b.ev("level()"), ALF.length, "Ayarlar'dan da atlanır");
  a.go("antrenman"); assert.equal(a.$$("[data-txl]:not(:disabled)").length, 2, "iki metin listesi");
  let nt = 0; for (const w of ["own", "src"]) { a.go("antrenman"); a.click(`[data-txl="${w}"]`); nt += a.$$("[data-tx]:not(:disabled)").length; a.click("#tlBack"); }
  assert.equal(nt, readData("texts").length, "bütün metinler açık"); a.go("antrenman");
  assert.ok(a.$('[data-tm="3"]').disabled, "yazım talimi okuma bitmeden kapalı");
});

test("talimde ve harf derslerinde yalnızca öğrenilen harfler görünür", () => {
  for (let g = 1; g <= ALF.length; g++) {
    const a = openApp({ state: passedUpTo(g) });
    const known = new Set(a.ev(`lettersUpTo(${g}).map(l => l[0])`));
    const allowed = new Set([...known].flatMap(c => [...c]).concat(["آ", "ي", "ـ"]));
    const check = q => { const shown = [q.show || "", ...q.opts.map(o => o.h)].join(""); for (const ch of shown) if (/[؀-ۿ]/.test(ch) && !/[،؟.؛]/.test(ch)) assert.ok(allowed.has(ch), `düzey ${g}: öğrenilmemiş harf ${ch} (${q.show})`); };
    for (let n = 0; n < 40; n++) check(a.ev(`mixedQ(${g})`));
    for (let n = 0; n < 15; n++) for (const q of a.ev(`lessonUnits(ALF[${g - 1}]).map(u => u.gen())`)) check(q);
  }
});

test("okunuş seçenekleri: 4 farklı, tek doğru, doğruya yakın", () => {
  const a = openApp({ state: passedUpTo(8) });
  for (let i = 0; i < W.length; i++) {
    const q = a.ev(`wordQ(${i})`);
    assert.equal(q.opts.length, 4, W[i][1]);
    assert.equal(new Set(q.opts.map(o => o.h)).size, 4);
    assert.equal(q.opts.filter(o => o.ok).length, 1);
    for (const o of q.opts) if (!o.ok) assert.ok(Math.abs(o.h.length - W[i][1].length) <= 1, `${W[i][1]} → ${o.h} benzer olmalı`);
  }
  for (let n = 0; n < 60; n++) {
    const q = a.ev("sentQ(pick1(sentsUpTo(8)))");
    assert.equal(new Set(q.opts.map(o => o.h)).size, 4);
    const right = q.opts.find(o => o.ok).h.split(" ");
    for (const o of q.opts) if (!o.ok) assert.equal(o.h.split(" ").filter((w, k) => w !== right[k]).length, 1, "yalnızca bir kelime farklı");
  }
});

test("harf biçimi soruları: başta/ortada/sonda biçimler", () => {
  const a = openApp({ state: passedUpTo(8) });
  let yer = 0, bicim = 0;
  for (let n = 0; n < 200; n++) {
    const q = a.ev("letterQ(lettersUpTo(8), lettersUpTo(8))");
    assert.equal(new Set(q.opts.map(o => o.h)).size, 4, q.q);
    assert.equal(q.opts.filter(o => o.ok).length, 1);
    if (/nasıl yazılır/.test(q.q)) { yer++; assert.ok(q.opts.every(o => o.h.includes("ـ")), "seçenekler biçim"); }
    if (/böyle yazılan/.test(q.q)) bicim++;
    assert.doesNotMatch(q.q, /adı ne/);
  }
  assert.ok(yer > 20 && bicim > 20, `yer ${yer}, biçim ${bicim}`);
});

test("bütün derslerin birimleri: 4 farklı seçenek, tek doğru; okumada anlam ve yazım sorusu yok", () => {
  const a = openApp({ state: base() });
  for (let k = 0; k < LES.length; k++) for (let n = 0; n < 6; n++) {
    const qs = a.ev(`lessonUnits(LES[${k}]).map(u => u.gen())`);
    assert.ok(qs.length >= 5, LES[k].id);
    for (const q of qs) {
      assert.equal(new Set(q.opts.map(o => o.h)).size, 4, `${LES[k].id}: ${q.q}`); assert.equal(q.opts.filter(o => o.ok).length, 1);
      assert.doesNotMatch(q.q, /ne demek|çevrilir/, `${LES[k].id}: anlam sorusu`);
      if (LES[k].s === "okuma") assert.doesNotMatch(q.q, /yazılır\?$/, `${LES[k].id}: okuma dersinde yazım sorusu: ${q.q}`);
    }
  }
  const y = a.ev(`lessonUnits(LES.find(L => L.id === "y_unsuz")).map(u => u.gen())`);
  assert.ok(y.some(q => q.lat === "kız" && /Nasıl yazılır/.test(q.q)), "yazım sorusunda okunuş büyük gösterilir");
});

test("yazım talimi: Arapça/Farsça kelimeler, başka kelime seçenek olmaz", () => {
  const a = openApp({ state: passedUpTo(LES.length) });
  const n = a.ev("SPELLABLE.length"); assert.ok(n >= 12, "yazım havuzu " + n);
  for (const i of a.ev("SPELLABLE")) {
    const q = a.ev(`spellQ(${i})`);
    assert.equal(new Set(q.opts.map(o => o.h)).size, 4); assert.equal(q.opts.filter(o => o.ok).length, 1);
    for (const o of q.opts) if (!o.ok) assert.equal(a.ev(`KNOWN_SP.has(${JSON.stringify(o.h)})`), false, o.h);
  }
  a.go("antrenman"); assert.ok(!a.$('[data-tm="4"]').disabled);
});

test("talim: serbest kip, Bitir ile sonuç; zorlanılan harf daha sık", () => {
  const a = openApp({ state: passedUpTo(4) });
  a.go("antrenman");
  assert.equal(a.$$("[data-tm]:disabled").length, 2, "yalnızca yazı türleri ve yazım kapalı");
  a.click('[data-tm="0"]'); for (let i = 0; i < 12; i++) answer(a, false);
  a.click("#qEnd");
  assert.match(a.text(), /0\/12 doğru/);
  const s = a.state(); assert.equal(s.pr.harf.w, 12); assert.equal(s.pr.harf.f, 1, "bitirilen talim sayıldı");
  assert.ok(Object.keys(s.err).length + Object.keys(s.werr).length > 0, "zorlanılanlar kaydedildi");
  a.go("gelisim"); assert.match(a.text(), /Zorlandığın harfler/);
  const b = openApp({ state: Object.assign(passedUpTo(8), { err: { "ث": 200 } }) });
  let n = 0; for (let i = 0; i < 100; i++) if (b.ev("letterQ(lettersUpTo(8), lettersUpTo(8)).letter") === "ث") n++;
  assert.ok(n > 40, "ث sık sorulmalı: " + n);
  assert.deepEqual(a.errors, []);
});

test("okuma metinleri harfleri öğrenilince açılır; kelimeye dokununca okunuş", () => {
  const a = openApp({ state: passedUpTo(2) });
  a.go("antrenman");
  assert.equal(a.$$("[data-txl]:not(:disabled)").length, 0);
  const b = openApp({ state: passedUpTo(8) });
  b.go("antrenman"); b.click('[data-txl="own"]'); b.click('[data-tx="0"]');
  assert.ok(b.$$(".wchip.hid").length > 5);
  b.click(".wchip"); assert.ok(!b.$(".wchip").classList.contains("hid"));
  b.click("#tDone"); assert.ok(b.state().tx[0]); assert.ok(b.state().bd.metin1);
});

test("sözlük: yazıyla, okunuşla ve anlamla arar", () => {
  const a = openApp({ state: base() });
  assert.ok(a.ev("DICT_ALL.length") > 300);
  a.click('[data-hd="sozluk"]');
  assert.match(a.$("h2").textContent, /Sözlük/);
  const search = v => { const i = a.$("#dq"); i.value = v; i.dispatchEvent(new a.window.Event("input")); return a.$("#dres").textContent; };
  assert.match(search("kitâb"), /kitâb/);
  assert.match(search("kitab"), /kitâb/, "şapkasız da bulur");
  assert.match(search("كتاب"), /kitâb/);
  assert.match(search("üniversite"), /Dârülfünûn/);
  assert.match(search("qqqq"), /^0 kelime/);
  assert.deepEqual(a.errors, []);
});

test("seri, rozetler, temalar ve rozet penceresi", () => {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
  const a = openApp({ state: Object.assign(passedUpTo(2), { streak: { last: ys, c: 2 } }) });
  a.go("antrenman"); a.click('[data-tm="0"]'); answer(a);
  const s = a.state(); assert.equal(s.streak.c, 3);
  assert.ok(s.bd.s3 && s.bd.ilk, "seri ve ilk ders rozeti");
  a.go("gelisim"); assert.match(a.text(), /Rozetler/); assert.ok(a.$$(".bdg.on").length >= 2);
  assert.ok(a.ev("BADGES.length") >= 45, "rozet sayısı");
  assert.ok(a.$(".mosaic"));
  a.click('[data-bd="s3"]'); assert.match(a.$(".bmodal").textContent, /kazandın/);
  a.click("#bClose");
  a.click('[data-bd="d1000"]'); assert.match(a.$$(".bmodal").pop().textContent, /\/ 1\.000/, "kazanılmamış rozette ilerleme");
  // temalar rozetle açılır
  assert.ok(a.$('[data-acc="altin"]').disabled);
  a.click('[data-acc="firuze"]'); assert.equal(a.document.documentElement.dataset.acc, "firuze");
  const many = Object.fromEntries(a.ev("BADGES.map(b => b.id)").slice(0, 12).map(id => [id, "2026-12-01"]));
  const b = openApp({ state: Object.assign(passedUpTo(2), { bd: many, set: { acc: "lacivert" } }) });
  assert.equal(b.document.documentElement.dataset.acc, "lacivert");
  const c = openApp({ state: Object.assign(passedUpTo(2), { set: { acc: "altin" } }) });
  assert.equal(c.document.documentElement.dataset.acc, "firuze", "kilitli tema uygulanmaz");
  assert.deepEqual(a.errors.concat(b.errors, c.errors), []);
});

test("eski kayıtlar yeni düzene taşınır", () => {
  const a = openApp({ state: { v: 1, p: { 0: [3, 0, 1, 0] }, bd: { ilk: "x" }, les: { h1: { b: 8, x: 1, due: 0, n: 1 }, turkce: { b: 8 } }, xp: 50 } });
  const s = a.ev("S");
  assert.equal(s.v, 3); assert.equal(s.p, undefined);
  assert.equal(s.xp, undefined); assert.equal(s.les.h1.ok, 1); assert.equal(s.les.turkce, undefined);
  const b = openApp({ state: { v: 2, les: { h1: { b: 8, n: 2 }, h2: { b: 3, n: 1 }, ek1: { b: 7, n: 1 }, cogul1: { b: 8 } }, pr: { ses: { r: 3 }, harf: { r: 2, w: 0 } } } });
  const t = b.ev("S");
  assert.equal(t.les.h1.ok, 1); assert.ok(t.les.h2 && !t.les.h2.ok, "başlanmış ama geçilmemiş");
  assert.equal(t.les.ekler.ok, 1); assert.equal(t.les.cogul1, undefined); assert.equal(t.pr.ses, undefined);
  assert.deepEqual(a.errors.concat(b.errors), []);
});

test("yedekle / geri yükle ve Ayarlar", () => {
  const a = openApp({ state: Object.assign(passedUpTo(3), { tx: { 0: "2026-12-01" } }) });
  const t = a.ev("exportText()");
  const b = openApp();
  assert.match(b.ev(`importText(${JSON.stringify("{bozuk")})`), /okunamadı/);
  assert.match(b.ev(`importText(${JSON.stringify(JSON.stringify({ app: "baska", S: {} }))})`), /yedeği değil/);
  assert.equal(b.ev(`importText(${JSON.stringify(t)})`), null);
  assert.equal(b.state().tx[0], "2026-12-01"); assert.equal(b.state().les.h3.ok, 1);
  b.go("ayarlar");
  b.click('[data-set="theme"][data-v="dark"]'); b.click('[data-set="seq"][data-v="false"]'); b.click('[data-set="tts"][data-v="false"]');
  const s = b.state().set; assert.equal(s.theme, "dark"); assert.equal(s.seq, false); assert.equal(s.tts, false);
  assert.equal(b.document.documentElement.dataset.theme, "dark");
});

test("yazı türleri: rika, talik, kûfî yazıyla okuma; yazı tipi yerelde", () => {
  const a = openApp({ state: passedUpTo(LES.length) });
  for (const L of LES.filter(L => L.s === "yazi")) {
    assert.ok(["rika", "talik", "kufi"].includes(L.font), L.id);
    for (let n = 0; n < 5; n++) for (const q of a.ev(`lessonUnits(LES.find(L => L.id === "${L.id}")).map(u => u.gen())`)) {
      assert.equal(q.font, L.font); assert.ok(!q.show.includes("ڭ"), "yazı tipinde ڭ yok");
      assert.equal(new Set(q.opts.map(o => o.h)).size, 4); assert.equal(q.opts.filter(o => o.ok).length, 1);
    }
  }
  a.ev(`goLesson(LES.findIndex(L => L.id === "rika"))`); a.click("#lSkip");
  assert.ok(a.$(".qcard .ar.f-rika"), "kartta rika yazı tipi");
  assert.ok(a.document.head.innerHTML.includes("Aref Ruqaa"), "yazı tipi gömülü");
  a.go("antrenman"); assert.ok(!a.$('[data-tm="3"]').disabled);
  assert.deepEqual(a.errors, []);
});

test("ilk açılış: tek tanıtım (ekranda ne nerede), bir kez; Ayarlar'dan yeniden", async () => {
  const z = openApp(); await wait(500);
  assert.equal(z.$(".tour"), null, "tur ilk seçimin önüne geçmez (O5)");
  const a = openApp({ state: passedUpTo(1) });
  await wait(500);
  assert.equal(a.$(".intro"), null, "tam ekran tanıtım sayfaları yok");
  assert.equal(a.$(".tour"), null); assert.ok(a.$("#tourOffer"), "ilk dersten sonra isteğe bağlı sunulur");
  a.click("#tourYes");
  assert.ok(a.$(".tour")); assert.match(a.$(".tcard").textContent, /hoş geldin/);
  a.click('[data-tour="next"]'); assert.match(a.$(".tcard").textContent, /Dersler/);
  a.click('[data-tour="skip"]'); assert.equal(a.$(".tour"), null); assert.equal(a.state().tour, 1);
  const b = openApp({ state: base({ tour: 1 }) }); await wait(500); assert.equal(b.$(".tour"), null, "ikinci açılışta yok");
  b.go("ayarlar"); b.click("#tourAgain"); await wait(400); assert.ok(b.$(".tour"), "Ayarlar'dan yeniden");
  assert.deepEqual(a.errors.concat(b.errors), []);
});

test("rozetler başta küçük özet, dokununca açılır", () => {
  const a = openApp({ state: passedUpTo(2) });
  a.go("gelisim");
  const d = a.$("details.fold[data-f='rw']");
  assert.ok(d && !d.open, "kapalı başlar");
  assert.match(d.querySelector("summary").textContent, /Rozetler \d+\/\d+/);
  d.open = true; d.dispatchEvent(new a.window.Event("toggle"));
  a.go("dersler"); a.go("gelisim"); assert.ok(a.$("details.fold[data-f='rw']").open, "oturumda açık kalır");
});

test("puan verme kartı yalnızca Play sürümünde ve yeterli kullanımdan sonra; hatırlatma ayarları", () => {
  const a = openApp({ state: Object.assign(passedUpTo(2), { twa: 1, use: 60, tour: 1 }) });
  assert.ok(a.$("#rvCard"), "kart çıktı");
  assert.match(a.$("#rvGo").getAttribute("href"), /io\.github\.mihenklabs\.tilmiz\.osmanlica/);
  a.click("#rvNo"); assert.equal(a.$("#rvCard"), null); assert.equal(a.state().rv.done, 1);
  const b = openApp({ state: Object.assign(passedUpTo(2), { use: 60 }) }); assert.equal(b.$("#rvCard"), null, "web sürümünde yok");
  const c = openApp({ state: passedUpTo(2) }); c.go("ayarlar");
  assert.ok(c.$("#remSet")); c.click('[data-set="rem"][data-v="fixed"]'); assert.equal(c.state().set.rem, "fixed"); assert.ok(c.$("#remT"));
  assert.ok(c.ev("buildPlan().length") > 0, "hatırlatma planı");
  assert.ok(c.ev("buildPlan()[0].title"), "bildirim başlığı");
  assert.deepEqual(a.errors.concat(b.errors, c.errors), []);
});

test("Terakkî: takvim ve bütün bölümler açılır özetlerle tek sayfada", () => {
  const d = new Date(), ds = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const a = openApp({ state: Object.assign(passedUpTo(10), { log: { [ds]: { a: 60, c: 55, L: 1 } }, pr: { kelime: { r: 30, w: 10, f: 3 } } }) });
  a.go("gelisim");
  assert.deepEqual(a.$$("details.fold").map(x => x.dataset.f), ["cal", "p-harf", "p-okuma", "p-yazim", "p-yazi", "rw"], "ayrı Dersler/Talim kutusu yok; başlıklar tablo");
  assert.ok(a.$$("details.fold").every(x => !x.open), "hepsi kapalı başlar");
  assert.equal(a.$("svg rect.bar"), null, "bar grafiği yok");
  assert.match(a.$('details.fold[data-f="p-harf"] summary').textContent, /8\/8 ders tamamlandı/);
  assert.match(a.$('details.fold[data-f="p-okuma"] summary').textContent, /2\/7 ders tamamlandı/);
  assert.equal(a.$$('details.fold[data-f="p-okuma"] .pgr').length, 7, "başlığın içinde dersleri");
  assert.match(a.$('details.fold[data-f="p-harf"]').textContent, /Zorlandığın harfler/);
  assert.ok(a.$(".calgrid .cd.today.l3"), "bugün 50+ doğru");
  assert.deepEqual(a.errors, []);
});

test("sözlük: derslerde okunan kelimeler en üstte", () => {
  const a = openApp({ state: passedUpTo(2) });
  a.go("sozluk");
  assert.match(a.$(".dsec").textContent, /Derslerde okuduğun kelimeler/);
  const first = a.$(".dlist .exr b").textContent;
  assert.ok(a.ev(`wordsUpTo(level()).some(i => W[i][1] === ${JSON.stringify(first)}) || LES.slice(0, 2).some(L => L.steps.some(s => (s.ex || []).some(e => e[1] === ${JSON.stringify(first)})))`), "ilk kelime öğrenilenlerden: " + first);
  const b = openApp(); b.go("sozluk"); assert.equal(b.$(".dsec"), null, "hiç ders yoksa bölüm başlığı yok");
  assert.deepEqual(a.errors.concat(b.errors), []);
});

test("seslendirme: uygulama ile üretim betiği aynı özeti hesaplar; tek dosya sürümünde Dinle düğmesi yok", async () => {
  const { sesKey, sesHash } = await import("../tools/ses/liste.mjs");
  const a = openApp({ state: passedUpTo(8) });
  for (const t of ["kitâb", "âb-ı hayât", "Bu ne?", "deñiz", "İstanbul", "mes'ele"]) {
    assert.equal(a.ev(`sesKey(${JSON.stringify(t)})`), sesKey(t), t);
    assert.equal(a.ev(`sesHash(sesKey(${JSON.stringify(t)}))`), sesHash(sesKey(t)), t);
  }
  assert.equal(a.ev("SES.size"), 0);
  a.go("sozluk"); assert.equal(a.$(".listen"), null, "ses dosyası yoksa düğme yok");
  assert.doesNotMatch(a.ev("String(say)"), /speechSynthesis/, "telefonun sesi kullanılmaz");
  assert.deepEqual(a.errors, []);
});

test("Diğer Tilmiz uygulamaları: Ayarlar'da her zaman, kart 3 saatten sonra bir kez (kendini listelemez)", () => {
  const a = openApp({ state: passedUpTo(2) });
  a.go("ayarlar");
  assert.match(a.text(), /Diğer Tilmiz uygulamaları/);
  const names = a.$$(".apps .app b").map(b => b.textContent);
  assert.ok(names.length >= 1 && !names.includes("Tilmiz Osmanlıca"), "kendini listelemez: " + names);
  assert.ok(a.$$(".apps .app").every(x => /^https:\/\/(mihenklabs|tilmiz-[a-z]+)\.github\.io\//.test(x.getAttribute("href"))));
  a.go("dersler"); assert.equal(a.$("#apCard"), null, "3 saatten önce kart yok");
  const b = openApp({ state: Object.assign(passedUpTo(2), { use: 200, tour: 1, rv: { done: 1 }, nq: { off: 1 } }) });
  b.go("dersler"); assert.ok(b.$("#apCard"), "3 saatten sonra kart çıkar");
  b.click("#apNo"); assert.equal(b.$("#apCard"), null); assert.equal(b.state().ap.done, 1);
  const c = openApp({ state: Object.assign(passedUpTo(2), { use: 200, tour: 1, nq: { off: 1 }, rv: { done: 1, d: b.ev("dayStr()") } }) });
  c.go("dersler"); assert.equal(c.$("#apCard"), null, "değerlendirme kartıyla aynı gün çıkmaz");
});

test("ders bitince Tekrar çalış ve Sonraki derse geç", () => {
  const a = openApp({ state: base() });
  a.ev("goLesson(0)"); a.click("#lSkip");
  for (let i = 0; i < 200 && a.ev("!!gq"); i++) {
    const ok = a.ev("gq.cur.q.opts.findIndex(o => o.ok)"); a.click(`[data-qo="${ok}"]`); a.ev("quizNext()");
  }
  assert.ok(a.$("#rAgain") && a.$("#rNext"), "iki düğme var");
  assert.match(a.$("#rAgain").textContent, /Tekrar çalış/);
  a.click("#rNext");
  assert.equal(a.ev("lv.mode + ':' + lv.k"), "les:1", "sonraki dersin sayfası açıldı");
});

test("yanlış cevaptan sonra benzer harflerin farkı (O4)", () => {
  const a = openApp({ state: passedUpTo(1) });
  const n = a.ev(`(() => { const q = letterQ([letterRow("ب")], lettersUpTo(1), "harf"); const k = q.opts.findIndex(o => !o.ok && /ن|ت|ى/.test(o.h)); return k >= 0 ? marksNote(q, k) : marksNote(q, -1); })()`);
  assert.match(n, /Be: altta tek nokta/);
});

test("O2: yarım kalan ders sayfa yenilenince kaldığı yerden sürer", () => {
  const a = openApp({ state: base({ tour: 1 }) });
  a.ev("goLesson(0)"); a.click("#lSkip");
  for (let i = 0; i < 3; i++) { a.click(`[data-qo="${a.ev("gq.cur.q.opts.findIndex(o => o.ok)")}"]`); a.ev("quizNext()"); }
  const st = a.state(); assert.equal(st.q.id, "L:" + LES[0].id); assert.equal(st.q.r, 3);
  const b = openApp({ state: st });
  assert.ok(b.ev("!!gq"), "açılışta alıştırma kendiliğinden açıldı");
  assert.equal(b.ev("gq.right"), 3, "doğru sayısı korunmuş");
  assert.equal(b.ev("gq.units.reduce((a, u) => a + u.st, 0)"), 3, "birim adımları korunmuş");
});

test("K1: kaydedilemezse kalıcı uyarı, yeniden deneyince kalkar; okunamayan kayıt silinmez", () => {
  const a = openApp({ state: base({ tour: 1 }) });
  a.ev(`(() => { const orig = Storage.prototype.setItem; window.__orig = orig; Storage.prototype.setItem = function () { throw new DOMException("dolu", "QuotaExceededError"); }; save(); })()`);
  assert.ok(a.$("#saveErr"), "uyarı çıktı");
  a.ev("Storage.prototype.setItem = window.__orig");
  a.click("#saveRetry");
  assert.equal(a.$("#saveErr"), null, "uyarı kalktı");
  const b = openApp({ beforeParse: w => w.localStorage.setItem("tilmiz-osmanlica-v1", "{bozuk") });
  const keys = b.ev("Object.keys(localStorage)");
  assert.ok(keys.some(k => k.startsWith("tilmiz-osmanlica-v1-okunamadi-")), "bozuk kayıt ayrı saklandı");
});

test("sıfırlama basılı tutarak çalışır; kısa dokunuş silmez", async () => {
  const a = openApp({ state: passedUpTo(3) });
  a.go("ayarlar");
  a.click("#reset");
  assert.ok(Object.keys(a.state().les).length >= 3, "tek dokunuş silmedi");
  const b = a.$("#reset");
  b.dispatchEvent(new a.window.Event("pointerdown")); await wait(2300);
  assert.equal(Object.keys(a.state().les).length, 0, "basılı tutunca sıfırlandı");
});

test("Android yedeği: yerel kayıt boşsa kendiliğinden geri yüklenir, doluysa dokunulmaz", () => {
  const LESd = readData("lessons"), full = { v: 3, welcomed: 1, tour: 1, set: {}, les: { [LESd[0].id]: { ok: 1, n: 1 } }, log: { "2026-12-01": { a: 5, c: 4 } } };
  const data = JSON.stringify({ app: "tilmiz-osmanlica", v: 3, S: full });
  const a = openApp();
  a.ev(`natBackupMsg(${JSON.stringify({ type: "backup", t: 1, data })})`);
  assert.equal(a.state().les[LESd[0].id].ok, 1, "boş kayda geri yüklendi");
  const b = openApp({ state: { v: 3, welcomed: 1, tour: 1, set: {}, les: { [LESd[1].id]: { ok: 1 } }, log: {} } });
  b.ev(`natBackupMsg(${JSON.stringify({ type: "backup", t: 1, data })})`);
  assert.equal(b.state().les[LESd[0].id], undefined, "dolu kayda dokunulmadı");
  // Yerel kayıt boş, yedek henüz gelmeden sayfa gizlenir: yedeğe boş kayıt yazılmamalı; sıfırlama ise yazar
  const c = openApp();
  c.ev(`window.__sent = []; natPort = { postMessage: m => /tilmiz-backup/.test(m) && window.__sent.push(m) }; natCapsMsg({ type: "caps", backup: 1 })`);
  Object.defineProperty(c.document, "visibilityState", { value: "hidden", configurable: true });
  c.document.dispatchEvent(new c.window.Event("visibilitychange"));
  c.ev("save(); natBackup(true)");
  assert.equal(c.ev("window.__sent.length"), 0, "boş kayıt yedeğin üstüne yazılmadı");
  c.ev("natBackup(true, true)");
  assert.equal(c.ev("window.__sent.length"), 1, "sıfırlama boş kaydı gönderir");
  c.ev(`natBackupMsg(${JSON.stringify({ type: "backup", t: 1, data })}); natBackup(true)`);
  assert.match(c.ev("window.__sent[1]"), /tilmiz-backup/, "geri yüklendikten sonra yedek yine yazılır");
});

test("ortak Gelişim tablosu (src/progress.js): veri katmanı DOM'suz, ustalık özetini başlık ve derse dağıtır", () => {
  const ctx = {}; vm.runInNewContext(fs.readFileSync(new URL("../src/mastery.js", import.meta.url), "utf8") + fs.readFileSync(new URL("../src/progress.js", import.meta.url), "utf8") + "\nthis.M = Mastery; this.P = Progress;", ctx);
  const store = {}, MS = ctx.M.create(() => store);
  MS.answer("a", true); MS.answer("b", false);
  const rows = ctx.P.build([{ id: "x", title: "Başlık", lessons: [{ id: "1", title: "Ders 1", state: "done", keys: ["a", "b"] }, { id: "2", title: "Ders 2", state: "skip", keys: [] }] }], MS);
  assert.equal(rows[0].done, 1); assert.equal(rows[0].skip, 1); assert.equal(rows[0].total, 2);
  assert.equal(rows[0].m.learning, 2); assert.equal(rows[0].lessons[1].m, null);
  const html = ctx.P.render(rows, { fold: (id, sum, body) => `<details data-f="${id}"><summary>${sum}</summary>${body}</details>`, esc: x => String(x) });
  assert.match(html, /1\/2<\/span> ders tamamlandı · 1 atlandı/);
});

// CLASH (Tilmiz Tecvid ile aynı ilke): bütün banka taranır; hiçbir soruda doğru sayılabilecek bir cevap yanlış şık olmaz.
// KABUL: üretim kodundan (READS/clash) bağımsız, elle yazılmış ve veriden ayrı hesaplanan kabul edilebilir okunuşlar.
const KABUL = { "âlim": ["âlem"], "âlem": ["âlim"], "kavm": ["kum"], "kum": ["kavm"], "âlet": ["alt"], "alt": ["âlet"], "mühür": ["mihr"], "mihr": ["mühür"] };
test("şıklar: eş anlam ve kapsama yok (CLASH); aynı yazılışın başka okunuşu yanlış şık olmaz (KABUL, bütün banka)", () => {
  const pl = s => s.toLocaleLowerCase("tr").replace(/[.,!?؟:;«»“”"()…]+/g, "").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/-/g, "");
  const reads = new Map(), add = (o, r) => { o = o.replace(/[.,!?؟:;«»“”"()…]+/g, ""); if (!reads.has(o)) reads.set(o, new Set()); reads.get(o).add(pl(r)); };
  for (const x of W.concat(readData("dict"))) add(x[0], x[1]);
  for (const s of readData("sentences").concat(readData("texts").flatMap(t => t.s))) { const o = s[0].split(/\s+/), r = s[1].split(/\s+/); if (o.length === r.length) o.forEach((x, i) => add(x, r[i])); }
  const les = {}; for (const L of LES) les[L.id] = { n: 1, ok: 1 };
  const a = openApp({ state: { v: 3, welcomed: 1, tour: 1, set: {}, les, log: {} } });
  const qs = a.ev(`(() => { const out = [], add = (q, src) => q && q.opts && out.push({ src, show: q.show || "", q: q.q, ok: q.opts.find(o => o.ok).h, wrong: q.opts.filter(o => !o.ok).map(o => o.h), n: q.opts.length });
    for (let i = 0; i < W.length; i++) for (let k = 0; k < 4; k++) add(wordQ(i), "kelime");
    for (const x of POOL_S) for (let k = 0; k < 2; k++) add(sentQ(x), "cümle");
    for (const L of LES) for (const u of lessonUnits(L)) for (let k = 0; k < 6; k++) add(u.gen(), L.id);
    for (const m of TR_MODES) if (m.ok(ALF.length)) for (let k = 0; k < 200; k++) add(m.gen(ALF.length), m.id);
    for (const i of SPELLABLE) add(spellQ(i), "yazım");
    return out; })()`);
  assert.ok(qs.length > 3000, "banka tarandı: " + qs.length);
  const bad = new Set();
  for (const q of qs) {
    if (q.n < 2) bad.add(q.src + " tek şık: " + q.q);
    for (const w of q.wrong) {
      if (a.ev(`clash(${JSON.stringify(q.ok)}, ${JSON.stringify(w)}, ${JSON.stringify(q.show)})`)) bad.add(q.src + " çakışan şık: " + q.ok + " / " + w);
      if ((KABUL[pl(q.ok)] || KABUL[q.ok] || []).some(x => pl(x) === pl(w))) bad.add(q.src + " KABUL: " + q.ok + " / " + w);
      // tek kelimelik okuma: gösterilen yazılışın veriden bilinen başka okunuşu
      const rs = reads.get(q.show.replace(/[.,!?؟:;«»“”"()…]+/g, ""));
      if (rs && /okunur/.test(q.q) && pl(w) !== pl(q.ok) && rs.has(pl(w))) bad.add(q.src + " başka okunuş: " + q.show + " " + q.ok + " / " + w);
      // cümle: değişen kelime o yazılışın başka okunuşu olmamalı
      if (q.src === "cümle") { const o = q.show.split(/\s+/), r = q.ok.split(" "), x = w.split(" "); r.forEach((t, i) => { if (t !== x[i]) { const s = reads.get((o[i] || "").replace(/[.,!?؟:;«»“”"()…]+/g, "")); if (s && s.has(pl(x[i]))) bad.add("cümle başka okunuş: " + o[i] + " " + t + " / " + x[i]); } }); }
    }
  }
  assert.deepEqual([...bad].slice(0, 20), []);
  // kural, en az bir çakışmayı gerçekten eler (veride عالم âlim/âlem var)
  assert.equal(a.ev(`clash("âlim", "âlem", "عالم")`), true);
  assert.equal(a.ev(`clash("âlim", "âlün", "عالم")`), false);
});

test("sıfırlama: Android köprüsü kapalıyken sıfırlanırsa sonraki açılışta eski yedek geri yüklenmez, yedek de boşaltılır; yedek eşzamanlı (yarış yok)", () => {
  const LESd = readData("lessons"), full = { v: 3, welcomed: 1, tour: 1, set: {}, les: { [LESd[0].id]: { ok: 1, n: 1 } }, log: { "2026-12-01": { a: 5, c: 4 } } };
  const data = JSON.stringify({ app: "tilmiz-osmanlica", v: 3, S: full });
  const a = openApp({ state: full });
  a.ev(`natPort = null; doReset()`); // basılı tutunca çalışan sıfırlama; Android köprüsü o an kapalı
  const st = a.state(); a.window.close();
  const b = openApp({ state: st });
  b.ev(`window.__sent = []; natPort = { postMessage: m => /tilmiz-backup/.test(m) && window.__sent.push(JSON.parse(m)) }`);
  b.ev(`natCapsMsg({ type: "caps", backup: 1 })`);
  b.ev(`natBackupMsg(${JSON.stringify({ type: "backup", t: 1, data })})`);
  assert.equal(b.state().les[LESd[0].id], undefined, "eski ilerleme geri gelmedi");
  assert.equal(b.ev("window.__sent.length"), 1, "boş kayıt yedeğe gönderildi");
  assert.equal(Object.keys(JSON.parse(b.ev("window.__sent[0].data")).S.les).length, 0);
  // gönderme ve geri yükleme eşzamanlıdır: arada sıfırlama işlenemez
  assert.equal(b.ev("natBackup.constructor.name"), "Function"); assert.equal(b.ev("natBackupMsg.constructor.name"), "Function");
});
