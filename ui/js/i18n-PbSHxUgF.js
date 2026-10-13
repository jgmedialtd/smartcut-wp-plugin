/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { i as u } from "./environment-Bzz1LHYH.js";
import { i as w, B as S } from "./vendor-i18next-uO-ujSfZ.js";
import { s as m, c as I, a as E } from "./i18n-Zhn6kJ6i.js";
const b = (n, t, i) => {
  const r = n[t];
  return r ? typeof r == "function" ? r() : Promise.resolve(r) : new Promise((e, y) => {
    (typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(y.bind(null, /* @__PURE__ */ new Error("Unknown variable dynamic import: " + t + (t.split("/").length !== i ? ". Note that variables only represent file names one level deep." : ""))));
  });
};
function k(n) {
  return String(n).split(/[-_]/)[0].toLowerCase();
}
function M() {
  if (typeof navigator > "u") return "en-US";
  const n = navigator.language || navigator.languages?.[0];
  return n ? n.replace(/_/g, "-") : "en-US";
}
const l = "smartcut.lng", v = [
  "path",
  "querystring",
  "cookie",
  "localStorage",
  "sessionStorage",
  "navigator",
  "htmlTag"
], _ = ["querystring", "cookie", "localStorage", "navigator"];
function f(n) {
  return {
    ...{
      order: n ? _ : v,
      caches: ["localStorage", "cookie"],
      // Only consulted when 'path' is in the order — first path segment carries the language.
      lookupFromPathIndex: 0,
      convertDetectedLanguage: k
    },
    lookupLocalStorage: l,
    lookupSessionStorage: l,
    lookupCookie: l
  };
}
function g() {
  return !0;
}
const L = /* @__PURE__ */ Object.assign({ "../translation/ca.json": () => import("./ca-Dsed3nvJ.js"), "../translation/cs.json": () => import("./cs-B8IOUQ84.js"), "../translation/da.json": () => import("./da-D9FRvRkW.js"), "../translation/de.json": () => import("./de-Cl4zC0Wi.js"), "../translation/el.json": () => import("./el-kob5I-C3.js"), "../translation/en.json": () => import("./en-Cw-5mgp9.js"), "../translation/es.json": () => import("./es-DCK17kIm.js"), "../translation/fi.json": () => import("./fi-Bva_nLrK.js"), "../translation/fr.json": () => import("./fr-_DJmSqez.js"), "../translation/hi.json": () => import("./hi-BmTy5_n6.js"), "../translation/hr.json": () => import("./hr-CZpUws4C.js"), "../translation/hu.json": () => import("./hu-FT9vj_G3.js"), "../translation/id.json": () => import("./id-Bh28DEuh.js"), "../translation/it.json": () => import("./it-D-u0jK7u.js"), "../translation/ja.json": () => import("./ja-oYcvlirt.js"), "../translation/ko.json": () => import("./ko-DW3m0X4p.js"), "../translation/ms.json": () => import("./ms-Bzk_ztR3.js"), "../translation/nl.json": () => import("./nl-CcnxFgkh.js"), "../translation/no.json": () => import("./no-J-gp33d9.js"), "../translation/pl.json": () => import("./pl-DTuyni_c.js"), "../translation/pt.json": () => import("./pt-CJJPKBSH.js"), "../translation/ro.json": () => import("./ro-BXdk_cDU.js"), "../translation/ru.json": () => import("./ru-BtDLMfqd.js"), "../translation/sk.json": () => import("./sk-llew2s-i.js"), "../translation/sv.json": () => import("./sv-BtBtK7nj.js"), "../translation/th.json": () => import("./th-BGkUbfOf.js"), "../translation/tr.json": () => import("./tr-DWb3l0SP.js"), "../translation/uk.json": () => import("./uk-w3sXGl4y.js"), "../translation/vi.json": () => import("./vi-DdJhXjux.js"), "../translation/zh.json": () => import("./zh-DyrtckLT.js") }), a = Object.keys(L).map((n) => {
  const t = n.match(/\/([a-zA-Z0-9_-]+)\.json$/);
  return t ? t[1] : "";
}).filter((n) => n !== "");
a.length === 0 && console.warn("[i18n] No language files found in ../translation/. Check paths and bundler setup for import.meta.glob.");
const c = "en", o = w.createInstance();
function j(n, t) {
  if (u())
    return n;
  if (!o.isInitialized) {
    const r = Array.isArray(n) ? n.join(", ") : String(n);
    return console.warn(`[i18n] t function called before i18next was initialized. Key: ${r}. Returning key.`), r;
  }
  let i = o.t(n, t);
  return i = typeof i == "string" ? i : String(i), m(i);
}
function A(n, t) {
  if (u()) return n;
  if (!o.isInitialized) return String(n);
  const i = o.t(n, t);
  return typeof i == "string" ? i : String(i);
}
function R(n, t) {
  return u() ? `${n} ${Object.values(t).join(" ")}`.trim() : j(n, { ...t, interpolation: { escapeValue: !1 } });
}
const s = {}, z = {
  type: "backend",
  init: () => {
  },
  // The `namespace` parameter will now be ignored by your backend logic
  read: async (n, t, i) => {
    try {
      if (s[n]) {
        i(null, s[n]);
        return;
      }
      const r = await b(/* @__PURE__ */ Object.assign({ "../translation/ca.json": () => import("./ca-Dsed3nvJ.js"), "../translation/cs.json": () => import("./cs-B8IOUQ84.js"), "../translation/da.json": () => import("./da-D9FRvRkW.js"), "../translation/de.json": () => import("./de-Cl4zC0Wi.js"), "../translation/el.json": () => import("./el-kob5I-C3.js"), "../translation/en.json": () => import("./en-Cw-5mgp9.js"), "../translation/es.json": () => import("./es-DCK17kIm.js"), "../translation/fi.json": () => import("./fi-Bva_nLrK.js"), "../translation/fr.json": () => import("./fr-_DJmSqez.js"), "../translation/hi.json": () => import("./hi-BmTy5_n6.js"), "../translation/hr.json": () => import("./hr-CZpUws4C.js"), "../translation/hu.json": () => import("./hu-FT9vj_G3.js"), "../translation/id.json": () => import("./id-Bh28DEuh.js"), "../translation/it.json": () => import("./it-D-u0jK7u.js"), "../translation/ja.json": () => import("./ja-oYcvlirt.js"), "../translation/ko.json": () => import("./ko-DW3m0X4p.js"), "../translation/ms.json": () => import("./ms-Bzk_ztR3.js"), "../translation/nl.json": () => import("./nl-CcnxFgkh.js"), "../translation/no.json": () => import("./no-J-gp33d9.js"), "../translation/pl.json": () => import("./pl-DTuyni_c.js"), "../translation/pt.json": () => import("./pt-CJJPKBSH.js"), "../translation/ro.json": () => import("./ro-BXdk_cDU.js"), "../translation/ru.json": () => import("./ru-BtDLMfqd.js"), "../translation/sk.json": () => import("./sk-llew2s-i.js"), "../translation/sv.json": () => import("./sv-BtBtK7nj.js"), "../translation/th.json": () => import("./th-BGkUbfOf.js"), "../translation/tr.json": () => import("./tr-DWb3l0SP.js"), "../translation/uk.json": () => import("./uk-w3sXGl4y.js"), "../translation/vi.json": () => import("./vi-DdJhXjux.js"), "../translation/zh.json": () => import("./zh-DyrtckLT.js") }), `../translation/${n}.json`, 3);
      s[n] = r.default, i(null, s[n]);
    } catch (r) {
      const e = `[i18n] Failed to load local resource module for language '${n}'. Error: ${r.message}`;
      console.warn(e, r), i(r, null);
    }
  }
};
let d = !1;
function C() {
  if (typeof window > "u") return !1;
  try {
    if (new URLSearchParams(window.location.search).has("lng")) return !0;
  } catch {
  }
  const { lookupLocalStorage: n, lookupCookie: t } = f(g()), i = n ?? "i18nextLng", r = t ?? "i18next";
  try {
    if (window.localStorage?.getItem(i)) return !0;
  } catch {
  }
  if (typeof document < "u") {
    const e = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(?:^|; )${e}=`).test(document.cookie)) return !0;
  }
  return !1;
}
async function D() {
  d = C(), E(o);
  const n = console.info;
  return console.info = (...t) => {
    typeof t[0] == "string" && t[0].includes("locize.com") || n(...t);
  }, await o.use(S).use(z).init({
    debug: !1,
    fallbackLng: c,
    supportedLngs: a.length > 0 ? a : [c],
    // Path first for URL-based language routing (e.g., /de/plans); the embedded
    // widget gets a reduced order and its own cache keys. Policy + rationale in
    // ./i18n-detection.
    detection: f(g())
  }), o.services.formatter?.add("c", (t) => I(t)), o.services.formatter?.add("sc", (t) => m(t)), console.info = n, o;
}
const p = D().catch((n) => {
  console.error("[i18n] CRITICAL: Initialization failed.", n);
});
function O() {
  return o.isInitialized;
}
const h = async (n) => {
  if (a.length > 0 && !a.includes(n))
    return console.warn(`[i18n] Attempted to change to unsupported language: ${n}. Current: ${o.language}`), o.language;
  o.isInitialized || (console.warn("[i18n] changeLanguage called before initialization. Awaiting i18nextReady."), await p);
  try {
    return await o.changeLanguage(n), o.language;
  } catch (t) {
    return console.error(`[i18n] Failed to change language to ${n}:`, t), o.language;
  }
};
async function T(n) {
  n && a.includes(n) && (await p, !d && o.language !== n && await h(n));
}
const N = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, FALLBACK_LANGUAGE: c, SUPPORTED_LANGUAGES: a, applyStoreDefaultLanguage: T, changeLanguage: h, i18nextInstance: o, i18nextReady: p, isI18nInitialized: O, t: j, tData: R, tRaw: A }, Symbol.toStringTag, { value: "Module" }));
export {
  R as a,
  T as b,
  A as c,
  N as d,
  M as i,
  j as t
};
