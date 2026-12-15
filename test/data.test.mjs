// Veri dosyalarının biçim ve tutarlılık denetimi
import test from "node:test";
import assert from "node:assert/strict";
import { readData } from "./helpers.mjs";

const DICT = readData("dict"), SEN = readData("sentences"), W = readData("words"), LET = readData("letters"), LES = readData("lessons"), TX = readData("texts");
const AR = /^[؀-ۿ‌‍\s،.؟!:«»]+$/; // ZWNJ: kelime sonundaki ه ekten ayrı yazılır (پوسته‌جى)
const LAT = /[؀-ۿ]/;
// Osmanlıca imlâ kuralları: Arapça kef (ك, U+0643) ve ye (ي/ى); Farsça ک ve ی kullanılmaz.
// ى (elif maksure) yalnızca kelime sonunda, ي kelime sonunda değil.
function imla(s, where) {
  if (s.length <= 2) return; // ek ya da harf parçası (اي، مق)
  assert.ok(!/[کی]/.test(s), `${where}: Farsça ک/ی yerine ك/ي kullan: ${s}`);
  for (const w of s.split(/[\s،.؟!:]+/).filter(Boolean)) {
    assert.ok(!/ى(?!$)/.test(w), `${where}: ى yalnızca kelime sonunda olur: ${w}`);
    assert.ok(!/ي$/.test(w), `${where}: kelime sonunda ي değil ى olmalı: ${w}`);
  }
}

test("kelimeler: biçim, tekillik, imlâ", () => {
  assert.ok(W.length >= 150);
  const seen = new Set();
  W.forEach((w, i) => {
    assert.equal(w.length, 5, `#${i} 5 alan olmalı`);
    const [o, r, m, k, t] = w;
    assert.match(o, AR, `#${i} yazılış Arap harfli olmalı`);
    assert.ok(r && !LAT.test(r), `#${i} okunuş Latin harfli olmalı`);
    assert.ok(m && !LAT.test(m), `#${i} anlam boş olmamalı`);
    assert.ok("tafd".includes(k) && k.length === 1, `#${i} köken t/a/f/d`);
    assert.ok(t, `#${i} konu`);
    assert.ok(!seen.has(o), `#${i} yinelenen yazılış ${o}`); seen.add(o);
    imla(o, "kelime #" + i);
  });
});

test("harfler: 34 işaret, Türkçeye özgü harfler, bağlanmayanlar", () => {
  assert.equal(LET.length, 34);
  const chars = LET.map(l => l[0]);
  for (const c of ["پ", "چ", "ژ", "ڭ", "گ"]) assert.ok(chars.includes(c), "eksik harf " + c);
  assert.deepEqual(LET.filter(l => l[3] === 0).map(l => l[0]).sort(), ["ا", "د", "ذ", "ر", "ز", "ژ", "و", "لا"].sort());
  for (const l of LET) { assert.ok(l[1] && l[2] && l[5]); assert.ok(l[4].length >= 1); for (const e of l[4]) { assert.match(e[0], AR); imla(e[0], "harf örneği"); assert.ok(e[0].includes(l[0]) || (l[0] === "ى" && /[ىي]/.test(e[0])) || (l[0] === "ا" && e[0].includes("آ")), `${l[1]} örneği ${e[0]} harfi içermeli`); } }
});

test("dersler: her harf bir harf dersinde; sorular geçerli", () => {
  const ids = new Set();
  const inAlf = LES.filter(L => L.k === "alf").flatMap(L => L.L);
  assert.deepEqual(inAlf.slice().sort(), LET.map(l => l[0]).sort(), "her harf tam bir harf dersinde");
  for (const L of LES) {
    assert.ok(L.id && !ids.has(L.id), "ders kimliği tekil"); ids.add(L.id);
    assert.ok(L.t && L.steps.length >= 1);
    assert.ok(["harf", "okuma", "yazim", "yazi"].includes(L.s), `${L.id}: bölüm`);
    for (const s of L.steps) { assert.ok(s.h && s.p); for (const e of s.ex || []) { assert.equal(e.length, 3); assert.match(e[0], AR); imla(e[0], L.id); } }
    if (L.k === "alf" || L.k === "yazi") continue;
    assert.ok(L.q.length >= 8, `${L.id}: en az 8 soru`);
    for (const q of L.q) {
      assert.ok(q.q && q.c.length === 4, `${L.id}: 4 seçenek`);
      assert.equal(new Set(q.c).size, 4, `${L.id}: seçenekler farklı olmalı: ${q.q}`);
      q.c.filter(isAr => /[؀-ۿ]/.test(isAr)).forEach(c => imla(c, L.id));
    }
  }
});

test("cümleler: okunuş kelime kelime eşleşir, imlâ", () => {
  assert.ok(SEN.length >= 30);
  SEN.forEach(([o, r, tr], i) => {
    assert.match(o, AR); assert.ok(r && tr && !LAT.test(r) && !LAT.test(tr)); imla(o, "cümle #" + i);
    assert.equal(o.split(" ").length, r.split(" ").length, `cümle #${i}: kelime sayıları eşit olmalı`);
  });
});

test("metinler: okunuş kelime kelime eşleşir", () => {
  for (const t of TX) {
    assert.ok(t.t && [1, 2, 3].includes(t.lv) && t.s.length >= 3);
    t.s.forEach(([o, r, tr], i) => {
      assert.match(o, AR); assert.ok(!LAT.test(r) && !LAT.test(tr));
      imla(o, t.t);
      assert.equal(o.split(" ").length, r.split(" ").length, `${t.t} #${i}: kelime sayıları eşit olmalı`);
    });
  }
});

test("sözlük: biçim, tekillik, imlâ", () => {
  assert.ok(DICT.length >= 100);
  const seen = new Set();
  DICT.forEach(([o, r, m], i) => {
    assert.match(o, AR, `sözlük #${i}`); assert.ok(r && m && !LAT.test(r) && !LAT.test(m), `sözlük #${i}`);
    assert.ok(!seen.has(o + r), `sözlük #${i} yinelenen ${o}`); seen.add(o + r);
    imla(o, "sözlük #" + i);
  });
});

test("ders sırası: harfler, okuma, yazım", () => {
  const S = ["harf", "okuma", "yazim", "yazi"], order = LES.map(L => L.s);
  assert.deepEqual(order.slice().sort((a, b) => S.indexOf(a) - S.indexOf(b)), order);
});
