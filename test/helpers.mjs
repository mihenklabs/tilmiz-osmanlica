// jsdom ile uygulamayı açan yardımcılar
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM, VirtualConsole } from "jsdom";
import { after } from "node:test";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8"));
const standalonePath = path.join(root, "dist", cfg.repo + ".html");
let cachedHtml = null;
// Açılan pencereler dosyanın testleri bitince kapatılır (uygulamadaki zamanlayıcılar süreci açık tutmasın)
const wins = [];
after(() => { for (const w of wins) try { w.close(); } catch (e) {} });
export const standaloneHtml = () => (cachedHtml ??= fs.readFileSync(standalonePath, "utf8"));
export const KEY = "tilmiz-osmanlica-v1";

/**
 * Uygulamayı açar. state verilirse localStorage'a önceden yazılır; confirm her zaman `confirmAnswer` döner.
 * Dönen nesne: { window, document, errors, $, $$, ev(kod), click(seçici), go(sekme), text(), state() }
 */
export function openApp({ state, hash = "", confirmAnswer = true, beforeParse, url = "https://osmanlica.test/" } = {}) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => errors.push(String(e && (e.stack || e.message) || e)));
  vc.on("error", (...a) => errors.push(a.map(String).join(" ")));
  const dom = new JSDOM(standaloneHtml(), {
    url: url + (hash ? "#" + hash : ""),
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      if (state) w.localStorage.setItem(KEY, JSON.stringify(state));
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.confirm = () => confirmAnswer;
      w.addEventListener("error", e => errors.push(String(e.error && e.error.stack || e.message)));
      if (beforeParse) beforeParse(w);
    },
  });
  const { window } = dom;
  wins.push(window);
  const document = window.document;
  return {
    window, document, errors,
    $: s => document.querySelector(s),
    $$: s => [...document.querySelectorAll(s)],
    ev: code => window.eval(code),
    click(sel) {
      const el = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (!el) throw new Error("bulunamadı: " + sel);
      el.click();
      return el;
    },
    go(tab) { window.location.hash = tab; window.dispatchEvent(new window.HashChangeEvent("hashchange")); },
    text: () => document.getElementById("app").textContent,
    state: () => JSON.parse(window.localStorage.getItem(KEY) || "null"),
  };
}

export const readData = name => JSON.parse(fs.readFileSync(path.join(root, "data", name + ".json"), "utf8"));
