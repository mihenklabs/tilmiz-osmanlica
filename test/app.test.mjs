// Uygulama akışları (jsdom)
import test from "node:test";
import assert from "node:assert/strict";
import { openApp, readData } from "./helpers.mjs";

const LES = readData("lessons"), W = readData("words");
const ALF = LES.filter(L => L.k === "alf");
const base = (o = {}) => Object.assign({ v: 2, welcomed: 1, les: {}, set: {} }, o);
// İlk n harf dersi geçilmiş
const passedUpTo = n => base({ les: Object.fromEntries(LES.slice(0, n).map(L => [L.id, { b: 8, n: 1 }])) });

function answerAll(a, n, wrong = 0) {
  for (let i = 0; i < n; i++) {
    const ok = a.ev("gq.qs[gq.i].opts.map(o => o.ok)");
    a.click(`[data-qo="${i < wrong ? ok.indexOf(false) : ok.indexOf(true)}"]`); a.click("#qNext");
  }
}

test("ilk açılış: Dersler, hoş geldin, üç sekme hatasız", () => {
  const a = openApp();
  assert.equal(a.$$("nav.tabs a").length, 3);
  assert.match(a.text(), /Hoş geldin/);
  assert.match(a.$(".nextc").textContent, /Harfler 1/);
  for (const t of ["antrenman", "gelisim", "ayarlar", "dersler"]) { a.go(t); assert.ok(a.text().length > 40, t); }
  assert.deepEqual(a.errors, []);
});

test("antrenman ilk dersten önce kapalı", () => {
  const a = openApp(); a.go("antrenman");
  assert.match(a.text(), /Önce Dersler’deki ilk dersi bitir/);
  a.click("#toLes"); assert.match(a.$("h2").textContent, /Harfler 1/);
});

test("ders: anlatım, harf tablosu, alıştırma; geçince sıradaki açılır", () => {
  const a = openApp({ state: base() });
  a.ev("goLesson(0)");
  assert.match(a.text(), /Sağdan sola/);
  a.click("#lNext"); a.click("#lNext"); a.click("#lNext");
  assert.equal(a.$$(".lcard").length, 5);
  a.click("#lQuiz"); answerAll(a, 8);
  assert.match(a.text(), /8\/8 doğru/);
  const s = a.state();
  assert.equal(s.les.h1.b, 8); assert.ok(s.xp >= 20 + 8 * 3);
  a.click("#rBack");
  assert.ok(!a.$$(".hub[data-les]")[1].classList.contains("locked"));
  a.ev("goLesson(1)"); a.click("#lSkip"); answerAll(a, 8, 3);
  assert.equal(a.state().les.h2.b, 5, "5/8 geçmez");
  assert.equal(a.ev("passed(LES[1])"), false);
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

test("antrenmanda yalnızca öğrenilen harfler görünür", () => {
  for (let g = 1; g <= ALF.length; g++) {
    const a = openApp({ state: passedUpTo(g) });
    const known = new Set(a.ev(`lettersUpTo(${g}).map(l => l[0])`));
    const allowed = new Set([...known].flatMap(c => [...c]).concat(["آ", "ي", "‍"]));
    for (let n = 0; n < 40; n++) {
      const q = a.ev(`mixedQ(${g})`);
      const shown = [q.show || "", ...q.opts.map(o => o.h)].join("");
      for (const ch of shown) if (/[؀-ۿ]/.test(ch) && !/[،؟.]/.test(ch)) assert.ok(allowed.has(ch), `düzey ${g}: öğrenilmemiş harf ${ch} (${q.show})`);
    }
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

test("bütün derslerin soruları: 8 soru, 4 farklı seçenek, tek doğru", () => {
  const a = openApp({ state: base() });
  for (let k = 0; k < LES.length; k++) for (let n = 0; n < 10; n++) {
    const qs = a.ev(`lessonQs(LES[${k}])`);
    assert.equal(qs.length, 8, LES[k].id);
    for (const q of qs) { assert.equal(new Set(q.opts.map(o => o.h)).size, 4, `${LES[k].id}: ${q.q}`); assert.equal(q.opts.filter(o => o.ok).length, 1); }
  }
});

test("antrenman: karışık 10 soru, sonuç kaydı, zorlanılan harf daha sık", () => {
  const a = openApp({ state: passedUpTo(4) });
  a.go("antrenman");
  assert.equal(a.$$("[data-tm]:disabled").length, 0);
  a.click('[data-tm="0"]'); answerAll(a, 10, 10);
  assert.match(a.text(), /0\/10 doğru/);
  const s = a.state(); assert.equal(s.pr.karisik.w, 10);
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
  assert.equal(a.$$("[data-tx]:not(:disabled)").length, 0);
  const b = openApp({ state: passedUpTo(8) });
  b.go("antrenman"); b.click('[data-tx="0"]');
  assert.ok(b.$$(".wchip.hid").length > 5);
  b.click(".wchip"); assert.ok(!b.$(".wchip").classList.contains("hid"));
  b.click("#tDone"); assert.ok(b.state().tx[0]);
});

test("sesli okuma ekranı: kayıt yoksa uyarı, varsa değerlendirme", () => {
  const a = openApp({ state: passedUpTo(4), beforeParse(w) { w.navigator.mediaDevices = { getUserMedia: async () => ({ getTracks: () => [] }) }; w.MediaRecorder = function () {}; } });
  a.go("antrenman");
  a.click("#toVoice");
  assert.match(a.$("h2").textContent, /Sesli okuma/);
  a.click("#vShow"); a.click("#vGood");
  assert.equal(a.state().pr.ses.r, 1);
  assert.deepEqual(a.errors, []);
  const b = openApp({ state: passedUpTo(4) });
  b.go("antrenman"); assert.ok(b.$("#toVoice").disabled, "kayıt desteklenmiyorsa kapalı");
});

test("seri ve XP", () => {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
  const a = openApp({ state: Object.assign(passedUpTo(2), { streak: { last: ys, c: 3 } }) });
  a.go("antrenman"); a.click('[data-tm="1"]'); answerAll(a, 1);
  assert.equal(a.state().streak.c, 4); assert.ok(a.state().xp > 0);
});

test("1. sürüm kaydı yeni düzene taşınır", () => {
  const a = openApp({ state: { v: 1, p: { 0: [3, 0, 1, 0] }, bd: { ilk: "x" }, les: { h1: { b: 8, x: 1, due: 0, n: 1 }, turkce: { b: 8 } }, xp: 50 } });
  const s = a.ev("S");
  assert.equal(s.v, 2); assert.equal(s.p, undefined); assert.equal(s.bd, undefined);
  assert.equal(s.xp, 50); assert.ok(s.les.h1); assert.equal(s.les.turkce, undefined);
  assert.deepEqual(a.errors, []);
});

test("yedekle / geri yükle ve Ayarlar", () => {
  const a = openApp({ state: Object.assign(passedUpTo(3), { xp: 123 }) });
  const t = a.ev("exportText()");
  const b = openApp();
  assert.match(b.ev(`importText(${JSON.stringify("{bozuk")})`), /okunamadı/);
  assert.match(b.ev(`importText(${JSON.stringify(JSON.stringify({ app: "baska", S: {} }))})`), /yedeği değil/);
  assert.equal(b.ev(`importText(${JSON.stringify(t)})`), null);
  assert.equal(b.state().xp, 123);
  b.go("ayarlar");
  b.click('[data-set="theme"][data-v="dark"]'); b.click('[data-set="seq"][data-v="false"]'); b.click('[data-set="tts"][data-v="false"]');
  const s = b.state().set; assert.equal(s.theme, "dark"); assert.equal(s.seq, false); assert.equal(s.tts, false);
  assert.equal(b.document.documentElement.dataset.theme, "dark");
});
