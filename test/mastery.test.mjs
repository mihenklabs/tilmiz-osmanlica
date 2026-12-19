// Ustalık motoru (src/mastery.js, Tilmiz ailesi ortak modülü) birim testleri
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { openApp, readData } from "./helpers.mjs";

const ctx = {}; vm.runInNewContext(fs.readFileSync(new URL("../src/mastery.js", import.meta.url), "utf8") + "\nthis.Mastery = Mastery;", ctx);
const { Mastery } = ctx;
const DAY = 864e5, T0 = Date.UTC(2026, 11, 1, 12);

test("ustalık: aynı gün tekrar tekrar doğru bilmek kutuyu şişirmez; üç ayrı günde öğrenilir", () => {
  const store = {}, M = Mastery.create(() => store);
  M.answer("w:a", true, T0); M.answer("w:a", true, T0); M.answer("w:a", true, T0);
  assert.equal(M.box("w:a"), 1, "aynı gün yalnızca bir kutu");
  assert.equal(M.known("w:a"), false);
  M.answer("w:a", true, T0 + DAY); assert.equal(M.box("w:a"), 2);
  M.answer("w:a", true, T0 + 2 * DAY); assert.equal(M.box("w:a"), 2, "tekrar zamanı gelmeden artmaz");
  M.answer("w:a", true, T0 + 4 * DAY); assert.equal(M.box("w:a"), 3);
  assert.equal(M.known("w:a"), true, "üç ayrı günde doğru → öğrenildi");
  M.answer("w:a", false, T0 + 5 * DAY); assert.equal(M.box("w:a"), 1, "yanlış iki kutu geri");
});

test("ustalık: oturumda doğru bilinen yeniden seçilmez; havuz bitince null", () => {
  const store = {}, M = Mastery.create(() => store);
  M.answer("a", true); M.answer("b", true);
  for (let i = 0; i < 50; i++) assert.equal(M.pick(["a", "b", "c"]), "c");
  M.answer("c", true);
  assert.equal(M.pick(["a", "b", "c"]), null);
  M.resetSession(); assert.ok(["a", "b", "c"].includes(M.pick(["a", "b", "c"])));
  const s = M.summary(["a", "b", "c", "d"]); assert.equal(s.total, 4); assert.equal(s.fresh, 1); assert.equal(s.known, 0);
});

test("uygulama: cevaplar S.m'ye yazılır, kural sorusu ilk doğruda biter, talimde doğru bilinen kelime o oturumda dönmez", () => {
  const LES = readData("lessons"), base = { v: 3, welcomed: 1, tour: 1, set: {}, les: Object.fromEntries(LES.slice(0, 8).map(L => [L.id, { ok: 1, n: 1 }])) };
  const a = openApp({ state: base });
  a.go("antrenman"); a.click('[data-tm="1"]');
  const seen = [];
  for (let i = 0; i < 25; i++) { const w = a.ev("gq.cur.q.show"); seen.push(w); a.click(`[data-qo="${a.ev("gq.cur.q.opts.findIndex(o => o.ok)")}"]`); a.ev("quizNext()"); }
  assert.equal(new Set(seen).size, seen.length, "doğru bilinen kelime aynı oturumda yeniden sorulmadı");
  assert.ok(Object.keys(a.state().m).some(k => k.startsWith("w:")), "kelime ustalığı kaydedildi");
  const ks = a.ev(`lessonUnits(LES.find(L => L.k === "kural")).map(u => u.need)`);
  assert.ok(ks.every(n => n === 1));
});
