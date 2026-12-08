// Uygulama akışları (jsdom)
import test from "node:test";
import assert from "node:assert/strict";
import { openApp, readData } from "./helpers.mjs";

const W = readData("words"), LES = readData("lessons");
const nowMin = () => Math.floor(Date.now() / 60000);
const base = (o = {}) => Object.assign({ v: 1, welcomed: 1, p: {}, les: {}, set: {} }, o);
// Kelimeler: hepsi tekrar zamanı gelmiş, belirtilen kutuda; yeni kelime verilmesin diye günlük sınır dolu
function dueState(ids, box = 4, extra = {}) {
  const p = {}, past = nowMin() - 2 * 1440;
  for (const id of ids) p[id] = [box, nowMin() - 5, 1, 0, past];
  const d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  return base(Object.assign({ p, day: { d: day, n: 99, r: 0, bonus: 0, ok: [] } }, extra));
}

test("ilk açılış: hoş geldin kartı, sekmeler hatasız açılır", () => {
  const a = openApp();
  assert.match(a.text(), /Hoş geldin/);
  for (const t of ["dersler", "pratik", "gelisim", "ayarlar", "calis"]) { a.go(t); assert.ok(a.text().length > 50, t); }
  assert.deepEqual(a.errors, []);
});

test("Kelimelere başla → yeni kelime kartı → öğrenmeye başla", () => {
  const a = openApp();
  a.click("#wStart");
  assert.match(a.$(".tile.card .badge").textContent, /Yeni kelime/);
  assert.equal(a.$(".tile.card .big").textContent, W[0][0]);
  a.click("#start");
  const s = a.state();
  assert.equal(s.p[0][0], 1);
  assert.equal(s.day.n, 1);
  assert.ok(s.xp > 0);
  assert.deepEqual(a.errors, []);
});

test("doğru bilinen kelime: yıldız kutusu artar, o gün yeniden sorulmaz", () => {
  const a = openApp({ state: dueState([5, 6, 7, 8]) });
  a.ev("drill = true; cur = null; study()");
  const id = a.ev("cur.id");
  a.click(`[data-o="${id}"]`);
  const s = a.state();
  assert.equal(s.p[id][0], 5);
  assert.ok(s.day.ok.includes(id));
  for (let i = 0; i < 12; i++) { const q = a.ev("pick()"); if (q.type === "done") break; assert.notEqual(q.id, id, "aynı gün yeniden soruldu"); }
  assert.deepEqual(a.errors, []);
});

test("yanlış bilinen kelime birkaç kart sonra yeniden gelir; Bilmiyorum yanlış sayılır", () => {
  const a = openApp({ state: dueState([10, 11, 12, 13, 14, 15, 16, 17], 6) });
  a.ev("drill = true; cur = null; study()");
  const id = a.ev("cur.id");
  a.click("#dunno");
  const s = a.state();
  assert.equal(s.p[id][3], 1, "yanlış sayısı");
  assert.equal(s.p[id][0], 5, "3★ → 2★ kademesine düşer");
  const seq = [];
  for (let i = 0; i < 6; i++) { const q = a.ev("pick()"); seq.push(q.id); if (q.id !== id) a.ev(`grade(${q.id}, true)`); }
  const at = seq.indexOf(id);
  assert.ok(at >= 2, "hemen yeniden sorulmamalı: " + seq.join(","));
  assert.ok(at >= 0 && at <= 4, "birkaç kart sonra yeniden sorulmalı: " + seq.join(","));
});

test("yanlış seçenekler doğru cevapla aynı yazılışta, anlamda ya da okunuşta olmaz", () => {
  const a = openApp({ state: dueState([0]) });
  for (let id = 0; id < W.length; id++) {
    const ds = a.ev(`distractors(${id})`);
    assert.equal(ds.length, 3);
    for (const j of ds) { assert.notEqual(W[j][0], W[id][0]); assert.notEqual(W[j][2], W[id][2]); assert.notEqual(W[j][1].toLowerCase(), W[id][1].toLowerCase()); }
  }
});

test("dersler sırayla açılır; kilit Ayarlar’dan kapatılabilir; kilitli ders sorulup açılır", () => {
  const a = openApp({ state: base() });
  a.go("dersler");
  const rows = a.$$(".hub[data-les]");
  assert.equal(rows.length, LES.length);
  assert.ok(!rows[0].classList.contains("locked"));
  assert.ok(rows[1].classList.contains("locked"));
  a.click(rows[3]); // confirm → evet
  assert.equal(a.state().unl[LES[3].id], 1);
  assert.match(a.$("h2").textContent, new RegExp(LES[3].t));
  const b = openApp({ state: base({ set: { seq: false } }) });
  b.go("dersler");
  assert.equal(b.$$(".hub.locked").length, 0);
  const c = openApp({ state: base(), confirmAnswer: false });
  c.go("dersler"); c.click(c.$$(".hub[data-les]")[5]);
  assert.match(c.$("h2").textContent, /Dersler/, "kilit açılmazsa liste kalır");
});

function passQuiz(a, wrong = 0) {
  for (let i = 0; i < 8; i++) {
    const opts = a.ev("gq.qs[gq.i].opts.map(o => o.ok)");
    const k = i < wrong ? opts.indexOf(false) : opts.indexOf(true);
    a.click(`[data-qo="${k}"]`); a.click("#qNext");
  }
}
test("ders: anlatım, alıştırma, geçince sıradaki açılır, XP ve rozet", () => {
  const a = openApp({ state: base() });
  a.ev("goLesson(0)");
  assert.match(a.text(), /Sağdan sola/);
  a.click("#lNext"); a.click("#lNext"); a.click("#lNext");
  assert.ok(a.$$(".lcard").length === 5, "harf tablosu");
  a.click("#lQuiz");
  passQuiz(a);
  assert.match(a.text(), /8\/8 doğru/);
  const s = a.state();
  assert.equal(s.les.h1.b, 8); assert.equal(s.les.h1.x, 1);
  assert.ok(s.xp >= 20 + 8 * 3);
  assert.ok(s.bd.d1 && s.bd.tam, "rozetler");
  a.click("#rBack");
  assert.ok(!a.$$(".hub[data-les]")[1].classList.contains("locked"), "sıradaki ders açıldı");
  // 5/8 ile geçilmez
  a.ev("goLesson(1)"); a.click("#lSkip"); passQuiz(a, 3);
  assert.equal(a.state().les.h2.b, 5); assert.equal(a.state().les.h2.x, 0);
  assert.deepEqual(a.errors, []);
});

test("bütün derslerin soruları üretilir: 4 farklı seçenek, tek doğru", () => {
  const a = openApp({ state: base() });
  for (let k = 0; k < LES.length; k++) for (let n = 0; n < 15; n++) {
    const qs = a.ev(`lessonQs(LES[${k}])`);
    assert.equal(qs.length, 8, LES[k].id);
    for (const q of qs) {
      assert.equal(q.opts.length, 4, `${LES[k].id}: ${q.q}`);
      assert.equal(new Set(q.opts.map(o => o.h)).size, 4, `${LES[k].id}: ${q.q} ${q.opts.map(o => o.h)}`);
      assert.equal(q.opts.filter(o => o.ok).length, 1);
    }
  }
});

test("plan ve Ne çalışayım?: yeni kullanıcıya önce harfler önerilir", () => {
  const a = openApp({ state: base() });
  const sg = a.ev("suggest().why");
  assert.match(sg, /harf/i);
  a.ev("suggest().go()");
  assert.equal(a.window.location.hash, "#dersler");
  const b = openApp({ state: dueState([1, 2, 3]) });
  assert.equal(b.ev("planItems().length"), 3);
  assert.match(b.ev("suggest().why"), /3 kelime tekrar bekliyor/);
  b.go("calis"); b.ev("drill = false; study()");
  assert.ok(b.$("#planD"), "plan kartı");
  b.click("#quick");
  assert.ok(b.$(".tile.card"), "Hızlı başla kelime kartına götürür");
});

test("seri: dün çalışan kullanıcı bugün çalışınca seri artar", () => {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
  const a = openApp({ state: dueState([1, 2], 4, { streak: { last: ys, c: 3 } }) });
  a.ev("drill = true; cur = null; study()");
  a.click(`[data-o="${a.ev("cur.id")}"]`);
  assert.equal(a.state().streak.c, 4);
});

test("yedekle / geri yükle", () => {
  const a = openApp({ state: dueState([1, 2, 3], 5, { xp: 123 }) });
  const txt = a.ev("exportText()");
  const b = openApp();
  assert.equal(b.ev(`importText(${JSON.stringify("{bozuk")})`), "Dosya okunamadı: geçerli bir yedek değil.");
  assert.match(b.ev(`importText(${JSON.stringify(JSON.stringify({ app: "baska", S: {} }))})`), /yedeği değil/);
  assert.equal(b.ev(`importText(${JSON.stringify(txt)})`), null);
  assert.equal(b.state().xp, 123);
  assert.deepEqual(Object.keys(b.state().p).sort(), ["1", "2", "3"]);
  b.go("ayarlar");
  assert.ok(b.$("#bkSave") && b.$("#bkFile"));
});

test("pratik: harf alıştırması, okuma metni, harf dizme", () => {
  const ids = Array.from({ length: 12 }, (_, i) => i);
  const a = openApp({ state: dueState(ids, 4) });
  a.go("pratik");
  assert.equal(a.$$("[data-pm]:disabled").length, 0);
  a.click('[data-pm="0"]');
  for (let i = 0; i < 10; i++) { a.click('[data-qo="0"]'); a.click("#qNext"); }
  assert.match(a.text(), /\/10 doğru/);
  const pr = a.state().pr.harf; assert.equal(pr.r + pr.w, 10);
  a.click("#rBack");
  a.click('[data-tx="0"]');
  assert.ok(a.$$(".wchip.hid").length > 5);
  a.click(".wchip"); assert.ok(!a.$(".wchip").classList.contains("hid"));
  a.click("#tDone"); assert.ok(a.state().tx[0]);
  a.click('[data-pm="4"]');
  const w = a.ev("W[sq.id][0]"), tiles = a.ev("sq.tiles.map(t => t.c)"), used = new Set();
  for (const ch of [...w].filter(c => c !== "‍")) { const i = tiles.findIndex((c, k) => c === ch && !used.has(k)); used.add(i); a.click(`[data-t="${i}"]`); }
  a.click("#sCheck");
  assert.match(a.text(), /Doğru!/);
  assert.equal(a.state().pr.diz.r, 1);
  assert.deepEqual(a.errors, []);
});

test("yeni kullanıcıya kelime pratikleri kilitli", () => {
  const a = openApp({ state: base() });
  a.go("pratik");
  assert.equal(a.$$("[data-pm]:disabled").length, 3);
});

test("Gelişim: özet, kelimelerim, rozetler; yıldız kademesi çalışılabilir", () => {
  const a = openApp({ state: dueState([1, 2, 3], 6) });
  a.go("gelisim");
  assert.match(a.text(), /toplam XP/);
  a.click('[data-star="3"]');
  assert.equal(a.$$(".list details").length, 3);
  a.click("#drillGo");
  assert.equal(a.window.location.hash, "#calis");
  assert.match(a.text(), /kelimeleri çalışıyorsun/);
  a.go("gelisim"); a.click('[data-gt="rozet"]');
  assert.ok(a.$$(".bdg").length >= 30);
  assert.deepEqual(a.errors, []);
});

test("Ayarlar: günlük kelime, tema, ders kilidi kaydedilir", () => {
  const a = openApp({ state: base() });
  a.go("ayarlar");
  a.click('[data-set="daily"][data-v="15"]');
  a.click('[data-set="theme"][data-v="dark"]');
  a.click('[data-set="seq"][data-v="false"]');
  const s = a.state().set;
  assert.equal(s.daily, 15); assert.equal(s.theme, "dark"); assert.equal(s.seq, false);
  assert.equal(a.document.documentElement.dataset.theme, "dark");
});
