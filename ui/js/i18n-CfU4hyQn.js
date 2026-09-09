import { a as e } from "./environment-BCYVY3oS.js";
import { i as u, B as j } from "./vendor-i18next-uO-ujSfZ.js";
import { s as p, c as f, a as d } from "./i18n-tp40YXJo.js";
const g = (n, t, i) => {
  const r = n[t];
  return r ? typeof r == "function" ? r() : Promise.resolve(r) : new Promise((l, c) => {
    (typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(c.bind(null, /* @__PURE__ */ new Error("Unknown variable dynamic import: " + t + (t.split("/").length !== i ? ". Note that variables only represent file names one level deep." : ""))));
  });
}, h = /* @__PURE__ */ Object.assign({ "../translation/ca.json": () => import("./ca-DfqztSaO.js"), "../translation/cs.json": () => import("./cs-CUnqYvCT.js"), "../translation/da.json": () => import("./da-C_vgKPi9.js"), "../translation/de.json": () => import("./de-CHDydkYg.js"), "../translation/el.json": () => import("./el-BAb4x1WJ.js"), "../translation/en.json": () => import("./en-Vsof29Km.js"), "../translation/es.json": () => import("./es-CRk9jM78.js"), "../translation/fi.json": () => import("./fi-D9YgK15f.js"), "../translation/fr.json": () => import("./fr-ZqM3sE5V.js"), "../translation/hi.json": () => import("./hi-DOAIGQaG.js"), "../translation/hr.json": () => import("./hr-jfeIKSKp.js"), "../translation/hu.json": () => import("./hu-CMcFC_DG.js"), "../translation/id.json": () => import("./id-BIf5jeN3.js"), "../translation/it.json": () => import("./it-HHVBI94y.js"), "../translation/ja.json": () => import("./ja-RonAypAo.js"), "../translation/ko.json": () => import("./ko-CK51OEpH.js"), "../translation/ms.json": () => import("./ms-kGcwamHb.js"), "../translation/nl.json": () => import("./nl-UmqWg7yf.js"), "../translation/no.json": () => import("./no-Bwkaly1a.js"), "../translation/pl.json": () => import("./pl-HcYm1E2J.js"), "../translation/pt.json": () => import("./pt-CE-Y3nC9.js"), "../translation/ro.json": () => import("./ro-SnH_2xAH.js"), "../translation/ru.json": () => import("./ru-Ch4OZ-sy.js"), "../translation/sk.json": () => import("./sk-7kqOgpYK.js"), "../translation/sv.json": () => import("./sv-B974nubI.js"), "../translation/th.json": () => import("./th-BY2Ek2FO.js"), "../translation/tr.json": () => import("./tr-CABGL__i.js"), "../translation/uk.json": () => import("./uk-C3cqPWnk.js"), "../translation/vi.json": () => import("./vi-CY4EBAtC.js"), "../translation/zh.json": () => import("./zh-CjOJlhBH.js") }), a = Object.keys(h).map((n) => {
  const t = n.match(/\/([a-zA-Z0-9_-]+)\.json$/);
  return t ? t[1] : "";
}).filter((n) => n !== "");
a.length === 0 && console.warn("[i18n] No language files found in ../translation/. Check paths and bundler setup for import.meta.glob.");
const m = "en", o = u.createInstance();
function I(n, t) {
  if (e())
    return n;
  if (!o.isInitialized) {
    const r = Array.isArray(n) ? n.join(", ") : String(n);
    return console.warn(`[i18n] t function called before i18next was initialized. Key: ${r}. Returning key.`), r;
  }
  let i = o.t(n, t);
  return i = typeof i == "string" ? i : String(i), p(i);
}
function k(n, t) {
  if (e()) return n;
  if (!o.isInitialized) return String(n);
  const i = o.t(n, t);
  return typeof i == "string" ? i : String(i);
}
function L(n, t) {
  return e() ? `${n} ${Object.values(t).join(" ")}`.trim() : I(n, { ...t, interpolation: { escapeValue: !1 } });
}
const s = {}, y = {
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
      const r = await g(/* @__PURE__ */ Object.assign({ "../translation/ca.json": () => import("./ca-DfqztSaO.js"), "../translation/cs.json": () => import("./cs-CUnqYvCT.js"), "../translation/da.json": () => import("./da-C_vgKPi9.js"), "../translation/de.json": () => import("./de-CHDydkYg.js"), "../translation/el.json": () => import("./el-BAb4x1WJ.js"), "../translation/en.json": () => import("./en-Vsof29Km.js"), "../translation/es.json": () => import("./es-CRk9jM78.js"), "../translation/fi.json": () => import("./fi-D9YgK15f.js"), "../translation/fr.json": () => import("./fr-ZqM3sE5V.js"), "../translation/hi.json": () => import("./hi-DOAIGQaG.js"), "../translation/hr.json": () => import("./hr-jfeIKSKp.js"), "../translation/hu.json": () => import("./hu-CMcFC_DG.js"), "../translation/id.json": () => import("./id-BIf5jeN3.js"), "../translation/it.json": () => import("./it-HHVBI94y.js"), "../translation/ja.json": () => import("./ja-RonAypAo.js"), "../translation/ko.json": () => import("./ko-CK51OEpH.js"), "../translation/ms.json": () => import("./ms-kGcwamHb.js"), "../translation/nl.json": () => import("./nl-UmqWg7yf.js"), "../translation/no.json": () => import("./no-Bwkaly1a.js"), "../translation/pl.json": () => import("./pl-HcYm1E2J.js"), "../translation/pt.json": () => import("./pt-CE-Y3nC9.js"), "../translation/ro.json": () => import("./ro-SnH_2xAH.js"), "../translation/ru.json": () => import("./ru-Ch4OZ-sy.js"), "../translation/sk.json": () => import("./sk-7kqOgpYK.js"), "../translation/sv.json": () => import("./sv-B974nubI.js"), "../translation/th.json": () => import("./th-BY2Ek2FO.js"), "../translation/tr.json": () => import("./tr-CABGL__i.js"), "../translation/uk.json": () => import("./uk-C3cqPWnk.js"), "../translation/vi.json": () => import("./vi-CY4EBAtC.js"), "../translation/zh.json": () => import("./zh-CjOJlhBH.js") }), `../translation/${n}.json`, 3);
      s[n] = r.default, i(null, s[n]);
    } catch (r) {
      const l = `[i18n] Failed to load local resource module for language '${n}'. Error: ${r.message}`;
      console.warn(l, r), i(r, null);
    }
  }
};
async function w() {
  d(o);
  const n = console.info;
  return console.info = (...t) => {
    typeof t[0] == "string" && t[0].includes("locize.com") || n(...t);
  }, await o.use(j).use(y).init({
    debug: !1,
    fallbackLng: m,
    supportedLngs: a.length > 0 ? a : [m],
    detection: {
      // Path first for URL-based language routing (e.g., /de/plans)
      order: ["path", "querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"],
      caches: ["localStorage", "cookie"],
      lookupFromPathIndex: 0
      // Look at first path segment for language
    }
  }), o.services.formatter?.add("c", (t) => f(t)), o.services.formatter?.add("sc", (t) => p(t)), console.info = n, o;
}
const v = w().catch((n) => {
  console.error("[i18n] CRITICAL: Initialization failed.", n);
});
function S() {
  return o.isInitialized;
}
const $ = async (n) => {
  if (a.length > 0 && !a.includes(n))
    return console.warn(`[i18n] Attempted to change to unsupported language: ${n}. Current: ${o.language}`), o.language;
  o.isInitialized || (console.warn("[i18n] changeLanguage called before initialization. Awaiting i18nextReady."), await v);
  try {
    return await o.changeLanguage(n), o.language;
  } catch (t) {
    return console.error(`[i18n] Failed to change language to ${n}:`, t), o.language;
  }
};
export {
  m as FALLBACK_LANGUAGE,
  a as SUPPORTED_LANGUAGES,
  $ as changeLanguage,
  o as i18nextInstance,
  v as i18nextReady,
  S as isI18nInitialized,
  I as t,
  L as tData,
  k as tRaw
};
