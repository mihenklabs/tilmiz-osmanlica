// Eski adresten (mihenklabs.github.io/tilmiz-osmanlica) yeni adrese (tilmiz-osmanlica.github.io) ilerleme kurtarma
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { JSDOM } from "jsdom";
import { openApp, KEY, readData } from "./helpers.mjs";

const html = fs.readFileSync(new URL("../dist/site/kurtar.html", import.meta.url), "utf8");
const NEW = "https://tilmiz-osmanlica.github.io/", OLD = "https://mihenklabs.github.io/tilmiz-osmanlica/kurtar.html";
const LES = readData("lessons");
const setup = w => { Object.defineProperty(w, "crypto", { value: globalThis.crypto }); w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder; };
const oldPage = raw => new JSDOM(html, { url: OLD, runScripts: "dangerously", beforeParse(w) { setup(w); w.URL.createObjectURL = () => "blob:x"; if (raw) w.localStorage.setItem(KEY, raw); } });
const oldRec = JSON.stringify({ v: 3, set: {}, les: { [LES[0].id]: { ok: 1 }, [LES[1].id]: { ok: 1 } }, log: { "2026-12-01": { a: 9, c: 8 } } });
const mine = { v: 3, welcomed: 1, tour: 1, set: {}, les: { [LES[2].id]: { ok: 1 } }, log: { "2026-12-20": { a: 3, c: 3 } } };

// Yeni adreste anahtar üretilir, eski sayfa kaydı şifreler, yeni adres paketi açar
async function transfer({ state, raw, confirm = true, age = 0, tamper = false }) {
  const a = openApp({ url: NEW, state, beforeParse(w) { setup(w); w.confirm = () => confirm; } });
  const d = oldPage(raw);
  try {
    const u = new URL(a.ev("recoveryURL()"));
    assert.equal(u.origin + u.pathname, OLD);
    if (age) { const p = JSON.parse(a.window.localStorage.getItem(KEY + "-return-key")); p.time -= age; a.window.localStorage.setItem(KEY + "-return-key", JSON.stringify(p)); }
    let packet = await d.window.returnPacket(u.hash.slice(5), raw || null);
    if (tamper) packet = packet.slice(0, 20) + (packet[20] === "A" ? "B" : "A") + packet.slice(21);
    const res = await a.ev(`receiveTransfer(${JSON.stringify(packet)})`);
    return { a, res, toast: a.$("#toast").textContent, keys: Object.keys(a.window.localStorage) };
  } finally { d.window.close(); }
}

test("kurtarma: boş yeni kayıt + eski kayıt → sormadan geri yüklenir; anahtar tek kullanımlık", async () => {
  const { a, res, keys } = await transfer({ raw: oldRec });
  assert.equal(res, "ok");
  assert.equal(a.state().les[LES[1].id].ok, 1);
  assert.ok(!keys.includes(KEY + "-return-key"));
  assert.ok(!keys.some(k => k.includes("-aktarim-oncesi-")), "boş kayıt için kopya gerekmez");
});

test("kurtarma: iki tarafta da ilerleme → sorulur; hayır derse dokunulmaz, evet derse eski kayıt kopyalanıp üstüne yazılır", async () => {
  const no = await transfer({ state: mine, raw: oldRec, confirm: false });
  assert.equal(no.res, "kept");
  assert.deepEqual(Object.keys(no.a.state().les), [LES[2].id]);
  const yes = await transfer({ state: mine, raw: oldRec, confirm: true });
  assert.equal(yes.res, "ok");
  assert.equal(yes.a.state().les[LES[0].id].ok, 1);
  const snap = yes.keys.find(k => k.startsWith(KEY + "-aktarim-oncesi-"));
  assert.ok(snap, "şimdiki kaydın kopyası saklandı");
  assert.deepEqual(Object.keys(JSON.parse(yes.a.window.localStorage.getItem(snap)).les), [LES[2].id]);
});

test("kurtarma: bozuk paket, süresi geçmiş anahtar ve eski kayıt yok → şimdiki kayıt değişmez", async () => {
  const bad = await transfer({ state: mine, raw: oldRec, tamper: true });
  assert.equal(bad.res, "bad"); assert.deepEqual(Object.keys(bad.a.state().les), [LES[2].id]);
  const exp = await transfer({ state: mine, raw: oldRec, age: 301000 });
  assert.equal(exp.res, "expired"); assert.deepEqual(Object.keys(exp.a.state().les), [LES[2].id]);
  assert.ok(!exp.keys.includes(KEY + "-return-key"));
  const none = await transfer({ raw: null });
  assert.equal(none.res, "empty"); assert.match(none.toast, /kayıt bulunamadı/);
  // eski kayıtta ilerleme yoksa da dokunulmaz
  const blank = await transfer({ state: mine, raw: JSON.stringify({ v: 3, les: {}, log: {} }) });
  assert.equal(blank.res, "none"); assert.deepEqual(Object.keys(blank.a.state().les), [LES[2].id]);
});

test("kurtarma: v1/v2 eski kayıt normalize'dan geçer", async () => {
  const v1 = JSON.stringify({ v: 1, les: { [LES[0].id]: { b: 7 } }, log: { "2026-11-01": { a: 4 } }, xp: 50, p: { 3: [1, 0] } });
  const { a, res } = await transfer({ raw: v1 });
  assert.equal(res, "ok");
  const st = a.state();
  assert.equal(st.v, 3); assert.equal(st.les[LES[0].id].ok, 1); assert.equal(st.xp, undefined); assert.equal(st.p, undefined);
});

test("kurtarma: #geri- dönüşü açılışta işlenir, adres temizlenir; kart yalnızca yeni adreste ve boş kayıtta ana ekranda", async () => {
  const start = openApp({ url: NEW, beforeParse: setup });
  const u = new URL(start.ev("recoveryURL()")), pending = start.window.localStorage.getItem(KEY + "-return-key");
  const d = oldPage(oldRec);
  const packet = await d.window.returnPacket(u.hash.slice(5), oldRec); d.window.close();
  const dest = openApp({ url: NEW, hash: "geri-" + packet, beforeParse(w) { setup(w); w.localStorage.setItem(KEY + "-return-key", pending); } });
  assert.equal(await dest.ev("window.__recDone"), "ok");
  assert.equal(dest.window.location.hash, "");
  assert.equal(dest.state().les[LES[0].id].ok, 1);
  assert.ok(!dest.$("#findOld"), "ilerleme gelince ana ekrandaki kart kalkar");
  dest.go("ayarlar"); assert.ok(dest.$("#findOld"), "Ayarlar'da her zaman");
  assert.ok(start.$("#findOld"), "boş kayıtta ana ekranda");
  const other = openApp(); assert.ok(!other.$("#findOld")); other.go("ayarlar"); assert.ok(!other.$("#findOld"), "başka adreste yok");
});

test("kurtar.html: eski adreste kayıtları indirilebilir listeler, kayda dokunmaz", () => {
  const blobs = [];
  const d = new JSDOM(html, { url: OLD, runScripts: "dangerously", beforeParse(w) { w.Blob = Blob; w.URL.createObjectURL = b => { blobs.push(b); return "blob:x"; }; w.localStorage.setItem(KEY, oldRec); w.localStorage.setItem(KEY + "-okunamadi-1", "{bozuk"); } });
  try {
    assert.equal(d.window.localStorage.getItem(KEY), oldRec);
    assert.equal(blobs.length, 2);
    assert.match(d.window.document.body.textContent, /2 ders · 1 çalışma günü/);
  } finally { d.window.close(); }
});
