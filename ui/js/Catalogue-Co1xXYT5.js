/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { x as k, W as Et, j as ae, o as n, c as a, F as j, e as ee, b as h, d as f, m as ge, u as p, t as c, k as oe, i as X, p as Ue, s as q, f as Q, w as le, n as se, g as tt, X as Nt, Y as Bt, A as Ge, h as de, Z as yt, _ as Kt, l as _t, z as St, q as qt, K as Ht, I as Gt, a as Vt, M as jt, $ as Qt, r as Wt, H as Xt, a0 as Ze, a1 as Jt } from "./vendor-vue-B_Fef1hD.js";
import { S as Yt, _ as Zt, L as ot, N as el, O as ft, c as $t, P as lt, Q as tl, R as ll, e as nl, T as sl, U as al, u as ol } from "./EcommerceCalculator-Dvk75DjR.js";
import { c as il, t as y, a as rl } from "./i18n-CDHONd0V.js";
import { S as xt, g as ne, C as cl, a as ul, b as dl, u as fl, c as ml } from "./Vanilla-nIymDWFe.js";
import { b as vl } from "./NestingShape-Da-5_7HD.js";
import { t as Ve, u as gl, b as hl, e as pl, f as bl, d as wt } from "./pricing-discount-BNSjZsen.js";
import { Icon as nt } from "./index-DNKN5YaK.js";
import { _ as ie } from "./Launch-C-ays9Su.js";
import { b as kl, o as yl, f as _l, s as Sl } from "./vendor-floating-ui-D9lzk19Y.js";
import { C as $l, a as xl } from "./CatalogueSort-B2bFdinH.js";
const Qe = "search", st = /* @__PURE__ */ new Set([
  "stock",
  "product",
  "tab",
  "step",
  "mode",
  "payment",
  "view",
  "full",
  "opt",
  "sample",
  "page",
  "debug",
  "library",
  "kind"
]);
function mt(e, s) {
  if (e instanceof URLSearchParams) return e.get(s);
  const t = e?.[s];
  return t == null ? null : Array.isArray(t) ? t[0] ?? null : String(t);
}
function wl(e) {
  return e instanceof URLSearchParams ? [.../* @__PURE__ */ new Set([...e.keys()])] : Object.keys(e ?? {});
}
function Cl(e) {
  const s = /^(-?[\d.]*)-(-?[\d.]*)$/.exec(e.trim());
  if (!s) return null;
  const t = s[1] === "" ? void 0 : Number(s[1]), l = s[2] === "" ? void 0 : Number(s[2]);
  return t !== void 0 && !Number.isFinite(t) || l !== void 0 && !Number.isFinite(l) || t === void 0 && l === void 0 ? null : {
    ...t !== void 0 && { min: t },
    ...l !== void 0 && { max: l }
  };
}
function Fl(e, s) {
  if (s === "multiselect") {
    const l = e.split(",").map((o) => o.trim()).filter(Boolean);
    return l.length ? l : null;
  }
  if (s === "range") return Cl(e);
  if (s === "boolean") {
    const l = e.trim().toLowerCase();
    return l === "true" || l === "1" || l === "yes" ? !0 : null;
  }
  const t = e.trim();
  return t === "" ? null : t;
}
function Tl(e, s) {
  const t = { activeFilters: [], searchQuery: "" };
  if (!e) return t;
  const l = new Map((s ?? []).map((T) => [T.field, T])), o = [];
  for (const T of wl(e)) {
    if (T === Qe || st.has(T)) continue;
    const L = l.get(T);
    if (!L) continue;
    const x = mt(e, T);
    if (x == null) continue;
    const S = Fl(x, L.type);
    S != null && o.push({ field: L.field, value: S, type: L.type });
  }
  const v = mt(e, Qe);
  return { activeFilters: o, searchQuery: v ? String(v).trim() : "" };
}
function Ll(e, s, t) {
  const l = {};
  for (const v of t ?? [])
    st.has(v.field) || (l[v.field] = void 0);
  l[Qe] = void 0;
  for (const v of e ?? []) {
    if (st.has(v.field)) continue;
    const T = Pl(v);
    T != null && (l[v.field] = T);
  }
  const o = (s || "").trim();
  return o && (l[Qe] = o), l;
}
function Pl(e) {
  const { value: s, type: t } = e;
  if (s == null) return null;
  if (t === "multiselect") {
    const o = (Array.isArray(s) ? s : [s]).map(String).filter(Boolean);
    return o.length ? o.join(",") : null;
  }
  if (t === "range") {
    const { min: o, max: v } = s ?? {};
    return o == null && v == null ? null : `${o ?? ""}-${v ?? ""}`;
  }
  if (t === "boolean") return s ? "true" : null;
  const l = String(s).trim();
  return l === "" ? null : l;
}
const Ml = 5e3, je = /* @__PURE__ */ new Map(), Rl = /[-_]\d+(?:_\d+)?x\d+(?:_\d+)?$/;
function zl(e) {
  if (!e) return e;
  const s = je.get(e);
  if (s !== void 0) return s;
  const t = e.replace(Rl, "");
  return je.size >= Ml && je.clear(), je.set(e, t), t;
}
const Al = [" ", "-", "_"], Il = [" ", ",", "_", "-"], Ol = 2;
function Ul(e) {
  const s = e.t == null ? "" : String(e.t);
  return [
    s,
    ...Il.map((t) => s.replaceAll(".", t)),
    e.w == null ? "" : String(e.w),
    e.l == null ? "" : String(e.l)
  ];
}
function Dl(e, s) {
  const t = e.length, l = s.length;
  return l === 0 || t <= l || e.slice(t - l) !== s ? e : Al.includes(e[t - l - 1]) ? e.slice(0, t - l - 1) : e;
}
function El(e, s) {
  if (!e) return e;
  const t = Ul(s);
  let l = e;
  for (let o = 0; o < Ol; o++)
    for (const v of t) l = Dl(l, v);
  return l;
}
const Nl = [
  "l",
  "w",
  "material",
  "name",
  "grain",
  "finish",
  "variant",
  "category",
  "color",
  "imageUrl",
  "db_sawId"
];
function Bl(e, s) {
  const t = typeof s.t == "number" ? s.t : Number(s.t);
  return El(zl(e), { l: s.l, w: s.w, t: Number.isFinite(t) ? t : null });
}
function Kl(e) {
  const s = Nl.map((t) => {
    const l = e[t];
    return l != null ? String(l) : "";
  });
  return s.push(e.variant ? Bl(e.code ?? "", e) : ""), s.join("");
}
function ql(e) {
  const s = [Kl(e)], t = e.extras;
  if (t)
    for (const l of Yt)
      s.push(t[l] ? "1" : "0");
  else
    s.push("0000");
  return s.join("");
}
function at(e) {
  return e.length > 0 && e[0].thicknessGroup ? Hl(e) : Gl(e);
}
function Hl(e) {
  const s = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), l = [];
  for (const v of e) {
    const T = v.thicknessGroup;
    if (!T) {
      const x = `__solo_${v.db_id || Math.random()}`;
      s.set(x, [v]), l.push(x);
      continue;
    }
    const L = T.groupKey;
    s.has(L) || (s.set(L, []), t.set(L, T), l.push(L)), s.get(L).push(v);
  }
  const o = [];
  for (const v of l) {
    const T = s.get(v);
    T.sort((x, S) => (x.t ?? 0) - (S.t ?? 0));
    const L = t.get(v);
    o.push({
      groupKey: v,
      items: T,
      thicknesses: L?.thicknesses || T.map((x) => x.t).filter((x) => x != null),
      dimensions: L?.dimensions || Ct(T),
      representative: T[0],
      priceRange: L?.priceRange || null,
      weightRange: L?.weightRange || null
    });
  }
  return o;
}
function Ct(e) {
  const s = /* @__PURE__ */ new Set(), t = [];
  for (const l of e) {
    if (typeof l.l != "number" || typeof l.w != "number") continue;
    const o = `${l.l}x${l.w}`;
    s.has(o) || (s.add(o), t.push({ l: l.l, w: l.w }));
  }
  return t;
}
function Gl(e) {
  const s = /* @__PURE__ */ new Map(), t = [];
  for (const o of e) {
    if (o.t == null) {
      const T = `__solo_${o.db_id || Math.random()}`;
      s.set(T, [o]), t.push(T);
      continue;
    }
    const v = ql(o);
    s.has(v) || (s.set(v, []), t.push(v)), s.get(v).push(o);
  }
  const l = [];
  for (const o of t) {
    const v = s.get(o);
    v.sort((r, b) => (r.t ?? 0) - (b.t ?? 0));
    const T = [...new Set(v.map((r) => r.t).filter((r) => r != null))].sort((r, b) => r - b), L = v.map((r) => r.cost).filter((r) => r != null && r > 0);
    let x = null;
    if (L.length > 1) {
      const r = Math.min(...L), b = Math.max(...L);
      r !== b && (x = { min: r, max: b });
    }
    const S = v.map((r) => r.weight).filter((r) => r != null && r > 0);
    let $ = null;
    if (S.length > 1) {
      const r = Math.min(...S), b = Math.max(...S);
      r !== b && ($ = { min: r, max: b });
    }
    l.push({
      groupKey: o,
      items: v,
      thicknesses: T,
      dimensions: Ct(v),
      representative: v[0],
      priceRange: x,
      weightRange: $
    });
  }
  return l;
}
function vt(e, s) {
  const t = s.find((o) => o.field === "t");
  if (!t) return !1;
  const l = t.value;
  return Array.isArray(l) ? !l.some((o) => Number(o) === e) : l != null ? Number(l) !== e : !1;
}
function Vl(e, s) {
  const t = k(() => at(e.value));
  function l(x, S) {
    return x.items.find(($) => $.t === S);
  }
  function o(x, S, $, r) {
    return x.items.find((b) => b.l === S && b.w === $ && b.t === r);
  }
  function v(x, S, $) {
    const r = /* @__PURE__ */ new Set();
    for (const b of x.items)
      b.l === S && b.w === $ && typeof b.t == "number" && r.add(b.t);
    return [...r].sort((b, A) => b - A);
  }
  function T(x, S) {
    const $ = /* @__PURE__ */ new Set(), r = [];
    for (const b of x.items) {
      if (b.t !== S || typeof b.l != "number" || typeof b.w != "number") continue;
      const A = `${b.l}x${b.w}`;
      $.has(A) || ($.add(A), r.push({ l: b.l, w: b.w }));
    }
    return r;
  }
  function L(x) {
    const S = /* @__PURE__ */ new Set();
    for (const $ of x.thicknesses)
      vt($, s.value) && S.add($);
    return S;
  }
  return {
    groupedStock: t,
    getItemForThickness: l,
    getItemForCombo: o,
    getThicknessesForDimension: v,
    getDimensionsForThickness: T,
    getFilteredOutThicknesses: L,
    isThicknessFilteredOut: vt
  };
}
const jl = { length: 1, area: 2, weight: 2, density: 1 }, Ql = 2;
function Wl(e) {
  return typeof e == "number" ? Number.isFinite(e) : e.trim() !== "" && Number.isFinite(Number(e));
}
function Xl(e) {
  const s = () => Et(e) ?? "metric";
  function t(b) {
    return il(gl(b, s()));
  }
  function l(b, A, D) {
    return D.numberFormat ? vl({ v: b, nf: D.numberFormat, dp: A ?? 2, fr: D.fractionRoundTo ?? 0 }) : A == null ? String(b) : b.toFixed(A);
  }
  function o(b, A, D, N, J = jl[b]) {
    const H = s();
    if (!Wl(A)) return String(A);
    const O = D(Number(A), H);
    if (H === "metric" && N.dp == null && !N.numberFormat)
      return O === Number(A) ? String(A) : String(O);
    const I = N.dp ?? (H === "imperial" ? J : void 0);
    return l(O, I, N);
  }
  function v(b, A, D) {
    return D === !1 ? b : `${b} ${t(A)}`;
  }
  function T(b, A = {}) {
    return v(o("length", b, Ve, A), "length", A.unit);
  }
  function L(b, A = {}) {
    return v(o("area", b, hl, A), "area", A.unit);
  }
  function x(b, A = {}) {
    return v(o("weight", b, pl, A), "weight", A.unit);
  }
  function S(b, A = {}) {
    return v(o("density", b, bl, A), "density", A.unit);
  }
  function $(b, A, D, N = {}) {
    const J = [
      o("length", b, Ve, N),
      o("length", A, Ve, N)
    ];
    D != null && D !== "" && J.push(o("length", D, Ve, N, Ql));
    const H = J.join(" × "), O = N.unit ?? !0, I = O === "imperial" ? s() === "imperial" : O;
    return v(H, "length", I);
  }
  function r(b, A = {}) {
    return `${A.dp == null ? String(b) : b.toFixed(A.dp)}%`;
  }
  return {
    unitSystem: s,
    formatLength: T,
    formatArea: L,
    formatWeight: x,
    formatDensity: S,
    formatDimensions: $,
    formatPercent: r
  };
}
const Jl = {
  key: 0,
  class: "supplier-links"
}, Yl = ["href"], Zl = /* @__PURE__ */ ae({
  __name: "SupplierLinks",
  props: {
    links: { default: () => [] }
  },
  setup(e, { expose: s }) {
    function t(l) {
      const o = (l.url || "").toLowerCase(), v = (l.label || "").toLowerCase();
      return /\.pdf(\?|$|#)/.test(o) || v.includes("pdf") ? "file-pdf" : /\/3d|\bviewer\b|visualization/.test(o) || v.includes("3d") || v.includes("viewer") ? "cube" : v.includes("spec") || v.includes("datasheet") ? "file-lines" : "arrow-up-right-from-square";
    }
    return s({ iconNameFor: t }), (l, o) => e.links.length ? (n(), a("ul", Jl, [
      (n(!0), a(j, null, ee(e.links, (v) => (n(), a("li", {
        key: v.url,
        class: "supplier-links__item"
      }, [
        f("a", {
          href: v.url,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "supplier-links__link"
        }, [
          ge(p(nt), {
            icon: ["fass", t(v)],
            class: "supplier-links__icon"
          }, null, 8, ["icon"]),
          f("span", null, c(v.label), 1)
        ], 8, Yl)
      ]))), 128))
    ])) : h("", !0);
  }
}), en = /* @__PURE__ */ ie(Zl, [["__scopeId", "data-v-71608431"]]), tn = ["aria-label"], ln = { key: 0 }, nn = {
  key: 0,
  class: "bim-description"
}, sn = {
  key: 1,
  class: "bim-empty"
}, an = { key: 1 }, on = { class: "bim-empty" }, rn = /* @__PURE__ */ ae({
  __name: "DetailModal",
  props: {
    open: { type: Boolean },
    brandName: {},
    description: {},
    urls: {},
    catalogueKey: {},
    apiUrl: {}
  },
  emits: ["close"],
  setup(e) {
    const s = e, t = q(!1), l = q(!1), o = q(null), v = () => typeof s.description == "string" && s.description.trim() !== "" || Array.isArray(s.urls) && s.urls.length > 0;
    let T = "";
    async function L() {
      if (!s.open) return;
      if (v()) {
        o.value = {
          name: s.brandName,
          fullDescription: s.description,
          urls: s.urls || []
        }, t.value = !1, l.value = !1;
        return;
      }
      if (!s.brandName || !s.catalogueKey || !s.apiUrl) {
        l.value = !0;
        return;
      }
      const x = `${s.catalogueKey}::${s.brandName}`;
      if (!(x === T && o.value)) {
        T = x, t.value = !0, l.value = !1, o.value = null;
        try {
          const $ = `${s.apiUrl.endsWith("/") ? s.apiUrl : s.apiUrl + "/"}catalogues/${encodeURIComponent(s.catalogueKey)}/categories/${encodeURIComponent(s.brandName)}`, r = await fetch($, { credentials: "include" });
          if (!r.ok) {
            l.value = !0;
            return;
          }
          o.value = await r.json();
        } catch {
          l.value = !0;
        } finally {
          t.value = !1;
        }
      }
    }
    return oe(
      () => [s.open, s.brandName, s.catalogueKey, s.description, s.urls],
      L,
      { immediate: !0, deep: !0 }
    ), (x, S) => (n(), X(Zt, {
      size: "sm",
      compact: !1,
      open: e.open,
      onClosed: S[2] || (S[2] = ($) => x.$emit("close"))
    }, {
      header: Ue(() => [
        f("div", null, [
          f("h3", null, c(e.brandName), 1),
          t.value ? (n(), X(ot, {
            key: 0,
            size: "small",
            label: p(y)("ecommerce.common.loading_short"),
            class: "bim-sub"
          }, null, 8, ["label"])) : h("", !0)
        ]),
        f("button", {
          class: "bim-close",
          "aria-label": p(y)("ecommerce.common.close"),
          onClick: S[0] || (S[0] = ($) => x.$emit("close"))
        }, "×", 8, tn)
      ]),
      footer: Ue(() => [
        f("button", {
          class: "c-btn",
          onClick: S[1] || (S[1] = ($) => x.$emit("close"))
        }, c(p(y)("actions.done")), 1)
      ]),
      default: Ue(() => [
        !t.value && !l.value && o.value ? (n(), a("div", ln, [
          o.value.fullDescription ? (n(), a("p", nn, c(o.value.fullDescription), 1)) : (n(), a("p", sn, c(p(y)("ecommerce.brand.no_description")), 1)),
          ge(en, {
            links: o.value.urls || []
          }, null, 8, ["links"])
        ])) : !t.value && l.value ? (n(), a("div", an, [
          f("p", on, c(p(y)("ecommerce.brand.no_information")), 1)
        ])) : h("", !0)
      ]),
      _: 1
    }, 8, ["open"]));
  }
}), cn = /* @__PURE__ */ ie(rn, [["__scopeId", "data-v-f635a092"]]), un = { class: "extras-available" }, dn = { class: "extras-available__label" }, fn = /* @__PURE__ */ ae({
  __name: "ExtrasAvailable",
  props: {
    extras: { default: null },
    sampleEnabled: { type: Boolean, default: !1 },
    variant: { default: "badges" }
  },
  setup(e, { expose: s }) {
    const t = {
      banding: "stockFilter.banding",
      finish: "stockFilter.finishOption",
      planing: "stockFilter.planing",
      machining: "stockFilter.machining"
    }, l = ["banding", "finish", "planing", "machining"], o = e, v = k(() => o.extras && typeof o.extras == "object" ? o.extras : {}), T = k(() => {
      const S = [];
      o.sampleEnabled && S.push({ key: "sample", label: y("stockFilter.samplesAvailable") });
      for (const $ of l)
        v.value[$] && S.push({ key: $, label: y(t[$]) });
      return S;
    }), L = k(() => {
      const S = [];
      for (const [$, r] of Object.entries(v.value)) {
        if (!r) continue;
        const b = typeof r == "object" && r !== null && "name" in r ? r.name : void 0;
        S.push({ key: $, label: String(b || $) });
      }
      return S;
    }), x = k(() => o.variant === "badges" ? T.value.length > 0 : L.value.length > 0);
    return s({ hasAny: x, badgeEntries: T, lozengeEntries: L }), (S, $) => (n(), a("div", un, [
      e.variant === "badges" ? (n(!0), a(j, { key: 0 }, ee(T.value, (r) => (n(), a("span", {
        key: r.key,
        class: Q(["c-badge", `extras-badge--${r.key}`])
      }, c(r.label), 3))), 128)) : (n(), a(j, { key: 1 }, [
        f("span", dn, c(p(y)("ecommerce.itemDetail.available")), 1),
        (n(!0), a(j, null, ee(L.value, (r) => (n(), a("span", {
          key: r.key,
          class: "c-loz c-loz--xs c-loz--pill"
        }, c(r.label), 1))), 128))
      ], 64))
    ]));
  }
}), mn = /* @__PURE__ */ ie(fn, [["__scopeId", "data-v-64b559a9"]]), vn = {
  key: 0,
  class: "full-stock__options"
}, gn = { class: "full-stock__option" }, hn = ["value"], pn = ["aria-label"], bn = ["disabled", "onClick"], kn = { class: "full-stock__qty-value" }, yn = ["onClick"], _n = { class: "full-stock__buy" }, Sn = ["aria-label"], $n = ["disabled"], xn = { class: "full-stock__qty-value" }, wn = /* @__PURE__ */ ae({
  __name: "FullStockBuy",
  props: {
    stock: {},
    allowed: { type: Boolean, default: !1 },
    unitPrice: {},
    fullStockOptions: { default: () => [] },
    formatPrice: {},
    locale: { default: "en-US" },
    buttonColor: { default: void 0 },
    buttonTextColor: { default: void 0 },
    inline: { type: Boolean, default: !1 }
  },
  emits: ["add-full-stock"],
  setup(e, { emit: s }) {
    const t = e, l = s, o = q(1), v = q([]), T = q({}), L = q({}), x = k(
      () => el(t.stock, t.allowed) && t.stock?.cost != null && t.stock.cost > 0
    ), S = k(() => t.fullStockOptions ?? []);
    function $(O) {
      return T.value[O] ?? o.value;
    }
    function r(O, I) {
      T.value = { ...T.value, [O]: Math.max(1, Math.floor(I) || 1) }, L.value = { ...L.value, [O]: !0 };
    }
    function b(O) {
      r(O, $(O) + 1);
    }
    function A(O) {
      r(O, $(O) - 1);
    }
    const D = k(
      () => S.value.filter((O) => v.value.includes(O.id)).map((O) => ({ ...O, quantity: $(O.id) }))
    );
    function N() {
      o.value++;
    }
    function J() {
      o.value = Math.max(1, o.value - 1);
    }
    oe(o, (O) => {
      for (const I of v.value)
        L.value[I] || (T.value = { ...T.value, [I]: O });
    });
    function H() {
      x.value && (l("add-full-stock", {
        quantity: Math.max(1, Math.floor(o.value)),
        options: D.value,
        unitPrice: t.unitPrice
      }), o.value = 1, v.value = [], T.value = {}, L.value = {});
    }
    return (O, I) => x.value ? (n(), a("div", {
      key: 0,
      class: Q(["stock-filter-card__full-stock", { "full-stock--inline": e.inline }]),
      onClick: I[1] || (I[1] = le(() => {
      }, ["stop"]))
    }, [
      S.value.length ? (n(), a("div", vn, [
        (n(!0), a(j, null, ee(S.value, (B) => (n(), a("div", {
          key: B.id,
          class: "full-stock__option-row"
        }, [
          f("label", gn, [
            tt(f("input", {
              type: "checkbox",
              value: B.id,
              "onUpdate:modelValue": I[0] || (I[0] = (W) => v.value = W)
            }, null, 8, hn), [
              [Nt, v.value]
            ]),
            f("span", null, c(B.label) + " (+" + c(e.formatPrice(B.price, e.locale)) + ")", 1)
          ]),
          v.value.includes(B.id) ? (n(), a("div", {
            key: 0,
            class: "full-stock__option-qty",
            role: "group",
            "aria-label": p(rl)("stockFilter.option_quantity", { label: B.label })
          }, [
            f("button", {
              type: "button",
              class: "full-stock__qty-btn",
              disabled: $(B.id) <= 1,
              onClick: le((W) => A(B.id), ["stop"])
            }, "−", 8, bn),
            f("span", kn, c($(B.id)), 1),
            f("button", {
              type: "button",
              class: "full-stock__qty-btn",
              onClick: le((W) => b(B.id), ["stop"])
            }, "+", 8, yn)
          ], 8, pn)) : h("", !0)
        ]))), 128))
      ])) : h("", !0),
      f("div", _n, [
        f("div", {
          class: "full-stock__qty",
          role: "group",
          "aria-label": p(y)("stockFilter.quantity")
        }, [
          f("button", {
            type: "button",
            class: "full-stock__qty-btn",
            disabled: o.value <= 1,
            onClick: le(J, ["stop"])
          }, "−", 8, $n),
          f("span", xn, c(o.value), 1),
          f("button", {
            type: "button",
            class: "full-stock__qty-btn",
            onClick: le(N, ["stop"])
          }, "+")
        ], 8, Sn),
        f("button", {
          type: "button",
          class: "c-btn c-btn--sm full-stock__add",
          style: se(e.buttonColor ? { backgroundColor: e.buttonColor, color: e.buttonTextColor || "#ffffff" } : void 0),
          onClick: le(H, ["stop"])
        }, c(o.value > 1 ? p(y)("stockFilter.add_full_sheets", { count: o.value }) : p(y)("stockFilter.add_full_sheet")), 5)
      ])
    ], 2)) : h("", !0);
  }
}), Cn = /* @__PURE__ */ ie(wn, [["__scopeId", "data-v-b99482d0"]]);
function Fn(e, s, t = !1) {
  const l = t ? " [B]" : "";
  return s === "imperial" ? `${(e / 25.4).toFixed(2)}"${l}` : `${e}mm${l}`;
}
function Ft(e) {
  const s = ["60px", "2fr"];
  return e.finish && s.push("1fr"), e.brand && s.push("1fr"), e.variant && s.push("1fr"), e.category && s.push("1fr"), e.grain && s.push("80px"), e.color && s.push("100px"), e.thickness && s.push("200px"), e.quantity && s.push("80px"), e.weight && s.push("80px"), e.price && s.push("100px"), s.push("50px"), { "grid-template-columns": s.join(" ") };
}
const Tn = ["src", "alt"], Ln = ["src", "alt"], Pn = ["title"], Mn = /* @__PURE__ */ ae({
  __name: "MediaBlock",
  props: {
    imageUrl: { default: "" },
    colorHex: { default: "" },
    colorName: { default: "" },
    alt: { default: "" },
    size: { default: "card" },
    placeholderClass: {},
    imageClass: {},
    imageLoadedClass: {},
    swatchClass: {}
  },
  emits: ["update:hexThumb"],
  setup(e, { emit: s }) {
    const t = e, l = s, o = q(!1), v = q(!1), T = k(() => t.size !== "detail"), L = k(() => (!t.imageUrl || v.value) && !!t.colorHex), x = k(() => !!t.imageUrl && !v.value && !o.value), S = k(() => L.value ? { background: t.colorHex } : void 0);
    return oe(() => t.imageUrl, () => {
      o.value = !1, v.value = !1;
    }), oe(L, ($) => l("update:hexThumb", $), { immediate: !0 }), ($, r) => T.value ? (n(), a(j, { key: 0 }, [
      f("div", {
        class: Q(["media-block__placeholder", `media-block__placeholder--${e.size}`, e.placeholderClass, { "ec-skeleton": x.value }]),
        style: se(S.value)
      }, null, 6),
      e.imageUrl && !v.value ? (n(), a("img", {
        key: 0,
        class: Q([
          "media-block__image",
          `media-block__image--${e.size}`,
          e.imageClass,
          o.value ? "media-block__image--loaded" : "",
          o.value ? e.imageLoadedClass : ""
        ]),
        src: e.imageUrl,
        alt: e.alt,
        loading: "lazy",
        onLoad: r[0] || (r[0] = (b) => o.value = !0),
        onError: r[1] || (r[1] = (b) => v.value = !0)
      }, null, 42, Tn)) : h("", !0)
    ], 64)) : (n(), a(j, { key: 1 }, [
      e.imageUrl && !v.value ? (n(), a("img", {
        key: 0,
        class: Q([
          "media-block__image",
          `media-block__image--${e.size}`,
          e.imageClass,
          o.value ? "media-block__image--loaded" : "",
          o.value ? e.imageLoadedClass : ""
        ]),
        src: e.imageUrl,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onLoad: r[2] || (r[2] = (b) => o.value = !0),
        onError: r[3] || (r[3] = (b) => v.value = !0)
      }, null, 42, Ln)) : e.colorHex ? (n(), a("div", {
        key: 1,
        class: Q(["media-block__swatch", `media-block__swatch--${e.size}`, e.swatchClass]),
        style: se({ background: e.colorHex }),
        title: e.colorName || "",
        "aria-hidden": "true"
      }, null, 14, Pn)) : h("", !0)
    ], 64));
  }
}), gt = /* @__PURE__ */ ie(Mn, [["__scopeId", "data-v-7cacdd03"]]);
function it(e) {
  if (!e?.enabled || e.type === "none") return !1;
  const s = Number(e.rate);
  return Number.isFinite(s) && s > 0;
}
function rt(e) {
  return e?.display === "inclusive";
}
function et(e, s) {
  if (e == null) return null;
  const t = Number(e);
  if (!Number.isFinite(t) || !it(s)) return null;
  const l = 1 + Number(s.rate) / 100;
  return l <= 0 ? null : rt(s) ? t / l : t * l;
}
function ht(e, s = "Tax") {
  const t = e?.label?.trim();
  if (t) return t;
  switch (e?.type) {
    case "vat":
      return "VAT";
    case "gst":
      return "GST";
    case "sales_tax":
      return "Sales Tax";
    default:
      return s;
  }
}
function Rn(e) {
  return rt(e) ? "exclusive" : "inclusive";
}
function zn(e) {
  return !!e?.showBothPrices && it(e);
}
const An = {
  key: 0,
  class: "price__value"
}, In = {
  key: 0,
  class: "price__original"
}, On = {
  key: 1,
  class: "c-loz c-loz--sm c-loz--pill c-loz--solid c-loz--danger price__badge"
}, Un = {
  key: 2,
  class: "price__tax-basis"
}, Dn = {
  key: 3,
  class: "price__counterpart"
}, En = /* @__PURE__ */ ae({
  __name: "PriceBlock",
  props: {
    cost: { default: null },
    discount: { default: null },
    priceRange: { default: null },
    formatPrice: {},
    locale: { default: "en-US" },
    tax: { default: null }
  },
  setup(e, { expose: s }) {
    const t = e, l = k(() => typeof t.discount == "number" && t.discount > 0), o = k(() => t.cost ? wt(t.cost, t.discount) : 0), v = k(() => t.cost ? t.formatPrice(t.cost, t.locale) : "N/A"), T = k(() => t.cost ? t.formatPrice(o.value, t.locale) : "N/A"), L = (b) => b.replace(/^\D+/, "").replace(/\D+$/, ""), x = (b, A) => `${t.formatPrice(b, t.locale)} – ${L(t.formatPrice(A, t.locale))}`, S = k(() => {
      const b = t.priceRange;
      return b ? x(b.min, b.max) : "";
    }), $ = k(() => {
      if (!it(t.tax)) return "";
      const b = ht(t.tax, y("ecommerce.pricing.tax_generic"));
      return rt(t.tax) ? y("ecommerce.pricing.incl_tax", { tax: b }) : y("ecommerce.pricing.excl_tax", { tax: b });
    }), r = k(() => {
      if (!zn(t.tax)) return "";
      const b = ht(t.tax, y("ecommerce.pricing.tax_generic")), A = Rn(t.tax) === "inclusive" ? y("ecommerce.pricing.incl_tax", { tax: b }) : y("ecommerce.pricing.excl_tax", { tax: b }), D = t.priceRange;
      if (D) {
        const J = et(D.min, t.tax), H = et(D.max, t.tax);
        return J === null || H === null ? "" : `${x(J, H)} ${A}`;
      }
      if (!t.cost) return "";
      const N = et(o.value, t.tax);
      return N === null ? "" : `${t.formatPrice(N, t.locale)} ${A}`;
    });
    return s({
      hasDiscount: l,
      discountedPrice: o,
      formattedPrice: T,
      formattedOriginalPrice: v,
      rangeLabel: S,
      taxBasisLabel: $,
      counterpartLabel: r
    }), (b, A) => (n(), a("div", null, [
      S.value ? (n(), a("span", An, c(S.value), 1)) : e.cost ? (n(), a(j, { key: 1 }, [
        l.value ? (n(), a("span", In, c(v.value), 1)) : h("", !0),
        f("span", {
          class: Q(["price__value", { price__discounted: l.value }])
        }, c(T.value), 3),
        l.value ? (n(), a("span", On, "-" + c(e.discount) + "%", 1)) : h("", !0)
      ], 64)) : h("", !0),
      $.value ? (n(), a("span", Un, c($.value), 1)) : h("", !0),
      r.value ? (n(), a("span", Dn, c(r.value), 1)) : h("", !0)
    ]));
  }
}), pt = /* @__PURE__ */ ie(En, [["__scopeId", "data-v-a6bd0fac"]]), Nn = /* @__PURE__ */ ae({
  __name: "SampleButton",
  props: {
    sample: {},
    formatPrice: {},
    locale: { default: "en-US" }
  },
  emits: ["order-sample"],
  setup(e) {
    const s = e, t = k(() => {
      const l = s.sample;
      return l?.enabled ? l.price && l.price > 0 ? `${y("stockFilter.orderSample")} (${s.formatPrice(l.price, s.locale)})` : y("stockFilter.freeSample") : "";
    });
    return (l, o) => e.sample?.enabled ? (n(), a("button", {
      key: 0,
      type: "button",
      class: "c-btn c-btn--sm c-btn--white",
      onClick: o[0] || (o[0] = le((v) => l.$emit("order-sample"), ["stop"]))
    }, c(t.value), 1)) : h("", !0);
  }
}), Bn = /* @__PURE__ */ ie(Nn, [["__scopeId", "data-v-c7dfeaa5"]]), Kn = { class: "c-loz-group" }, qn = ["disabled", "aria-pressed", "onClick"], Hn = /* @__PURE__ */ ae({
  __name: "ThicknessLozenges",
  props: {
    thicknesses: {},
    selected: { default: null },
    disabled: { default: null },
    label: {},
    size: { default: "md" },
    buttonColor: { default: "#0e7fa6" },
    buttonTextColor: { default: "#ffffff" }
  },
  emits: ["toggle"],
  setup(e, { emit: s }) {
    const t = e, l = s, o = (S) => t.selected?.has(S) ?? !1, v = (S) => t.disabled?.has(S) ?? !1, T = () => t.buttonColor || "#0e7fa6", L = () => t.buttonTextColor || "#ffffff", x = (S) => {
      const $ = { "--loz-custom-color": T(), "--loz-custom-text": L() };
      return o(S) ? {
        ...$,
        "--loz-bg": "var(--surface-selected, #047857)",
        "--loz-color": "var(--surface-selected-ink, #ffffff)",
        "--loz-border-color": "var(--surface-selected, #047857)"
      } : v(S) ? $ : {
        ...$,
        "--loz-bg": T(),
        "--loz-color": L(),
        "--loz-border-color": T()
      };
    };
    return (S, $) => (n(), a("div", Kn, [
      (n(!0), a(j, null, ee(e.thicknesses, (r) => (n(), a("button", {
        key: r,
        type: "button",
        class: Q(["c-loz c-loz--pill c-loz--clickable c-loz--custom", [`c-loz--${e.size}`, {
          "c-loz--solid": !o(r) && !v(r),
          active: o(r)
        }]]),
        style: se(x(r)),
        disabled: v(r),
        "aria-pressed": o(r),
        onClick: (b) => l("toggle", r, b)
      }, c(e.label(r)), 15, qn))), 128))
    ]));
  }
}), bt = /* @__PURE__ */ ie(Hn, [["__scopeId", "data-v-575a01a1"]]), Gn = ["data-tour", "onKeydown"], Vn = { class: "stock-filter-row__thumb" }, jn = { class: "stock-filter-row__material" }, Qn = { class: "stock-filter-row__name" }, Wn = {
  key: 0,
  class: "stock-filter-row__code"
}, Xn = ["href"], Jn = {
  key: 0,
  class: "stock-filter-row__cell"
}, Yn = {
  key: 1,
  class: "stock-filter-row__cell"
}, Zn = {
  key: 2,
  class: "stock-filter-row__cell"
}, es = {
  key: 3,
  class: "stock-filter-row__cell"
}, ts = {
  key: 4,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, ls = {
  key: 5,
  class: "stock-filter-row__color"
}, ns = { key: 1 }, ss = {
  key: 6,
  class: "stock-filter-row__thickness"
}, as = {
  key: 1,
  class: "c-loz-group c-loz-group--tight"
}, os = {
  key: 7,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, is = {
  key: 8,
  class: "stock-filter-row__weight"
}, rs = { class: "stock-filter-row__action" }, cs = ["disabled"], us = ["data-tour", "onKeydown"], ds = { class: "stock-filter-card__image-wrapper" }, fs = {
  key: 0,
  class: "c-badge stock-filter-card__badge--brand"
}, ms = {
  key: 1,
  class: "c-badge stock-filter-card__badge--thickness"
}, vs = {
  key: 2,
  class: "c-badge stock-filter-card__badge--thickness"
}, gs = { class: "stock-filter-card__content" }, hs = { class: "stock-filter-card__title" }, ps = {
  key: 0,
  class: "stock-filter-card__code"
}, bs = {
  key: 1,
  class: "stock-filter-card__specs-inline"
}, ks = {
  key: 2,
  class: "stock-filter-card__quality-chips"
}, ys = {
  key: 0,
  class: "qc-chip"
}, _s = ["title"], Ss = ["title"], $s = ["href"], xs = {
  key: 5,
  class: "stock-filter-card__spec-badges"
}, ws = ["title"], Cs = {
  key: 6,
  class: "stock-filter-card__dimensions"
}, Fs = ["title"], Ts = { class: "stock-filter-card__footer" }, Ls = { class: "stock-filter-card__actions" }, Ps = ["disabled"], Ms = {
  key: 1,
  class: "stock-filter-card__sample"
}, Rs = /* @__PURE__ */ ae({
  __name: "CatalogueCard",
  props: {
    stock: {},
    isSelected: { type: Boolean },
    isDisabled: { type: Boolean, default: !1 },
    disabledReason: { default: "" },
    displayLabel: {},
    formatPrice: {},
    buttonColor: { default: "#0e7fa6" },
    buttonTextColor: { default: "#ffffff" },
    locale: { default: "en-US" },
    tax: { default: null },
    displayMode: { default: "grid" },
    unitSystem: { default: "metric" },
    visibleColumns: { default: () => ({ code: !0, finish: !0, variant: !0, brand: !0, grain: !0, color: !0, category: !0, thickness: !0, weight: !0, price: !0, quantity: !0, tags: !0 }) },
    group: {},
    selectedThicknesses: {},
    filteredOutThicknesses: {},
    detailHref: {},
    apiUrl: {},
    allowFullStockPurchase: { type: Boolean, default: !1 },
    isFirstResult: { type: Boolean, default: !1 }
  },
  emits: ["toggle-selection", "open-detail", "order-sample", "toggle-thickness", "toggle-group", "select-group", "deselect-group", "add-full-stock"],
  setup(e, { emit: s }) {
    const t = e, l = s, o = q(!1);
    function v(d) {
      d.metaKey || d.ctrlKey || d.shiftKey || d.altKey || d.button !== 0 || (d.preventDefault(), l("open-detail", t.stock));
    }
    const T = k(() => t.stock._catalogueKey), L = k(() => ft(t.stock)), x = k(() => L.value.brand || L.value.variant || L.value.material || ""), S = k(() => t.stock._hasDetailContent === !0), $ = k(() => (t.stock.description || "").trim() || void 0), r = k(() => {
      const d = t.stock.urls;
      return Array.isArray(d) ? d.filter((R) => R && typeof R.url == "string" && R.url.trim()).map((R) => ({ label: String(R.label || R.url), url: String(R.url) })) : [];
    }), b = k(() => !!$.value || r.value.length > 0), A = k(() => t.stock._source === "library"), D = (d) => {
      const R = ft(d), K = Array.isArray(d?.urls) ? d.urls.filter((E) => E && typeof E.url == "string" && E.url.trim()).map((E) => `${E.label || E.url}|${E.url}`) : [];
      return JSON.stringify([
        (d?.description || "").trim(),
        K,
        d?._catalogueKey || "",
        d?._hasDetailContent === !0,
        R.brand || R.variant || R.material || ""
      ]);
    }, N = k(() => {
      const d = t.group?.items;
      if (!d || d.length < 2) return !0;
      const R = D(d[0]);
      return d.every((K) => D(K) === R);
    }), J = k(() => U.value && !N.value ? !1 : b.value || A.value && S.value && !!x.value && !!T.value && !!t.apiUrl), H = k(() => t.stock.available !== !1), O = k(() => t.isDisabled), I = k(() => {
      const d = t.stock.color;
      return d && typeof d == "object" && "hex" in d && d.hex ? String(d.hex) : t.stock.colorHex || "";
    }), B = k(() => {
      const d = t.stock.color;
      return typeof d == "string" ? d : d && typeof d == "object" && "name" in d ? String(d.name || "") : "";
    }), W = q(!t.stock.imageUrl && !!I.value), pe = k(() => I.value ? $t(I.value) : "#fff"), re = k(() => {
      if (!t.stock.grain) return "";
      switch (t.stock.grain) {
        case "l":
          return y("fields.grain.length");
        case "w":
          return y("fields.grain.width");
        default:
          return "";
      }
    }), fe = k(() => {
      if (!re.value) return "";
      const d = y("fields.grain");
      return `${d.charAt(0).toUpperCase()}${d.slice(1)}: ${re.value}`;
    }), w = k(() => {
      const d = [], R = /* @__PURE__ */ new Set(), K = (he) => {
        if (he == null) return;
        const me = String(he).trim();
        if (!me) return;
        const ve = me.toLowerCase();
        R.has(ve) || (R.add(ve), d.push(me));
      }, E = Ce.value.toLowerCase(), Pe = (he) => {
        if (he == null) return;
        const me = String(he).trim();
        !me || E.includes(me.toLowerCase()) || K(me);
      };
      return Pe(L.value.variant), ye.value && Pe(ye.value), d;
    }), F = k(() => {
      const d = [], R = (L.value.material || "").trim(), K = (t.stock.category || "").trim();
      return R && d.push({ kind: "material", label: R }), K && K.toLowerCase() !== R.toLowerCase() && d.push({ kind: "category", label: K }), d;
    }), { formatDimensions: M, formatLength: m } = Xl(() => t.unitSystem);
    function C(d, R) {
      return M(d, R, void 0, { unit: "imperial" });
    }
    const i = k(() => (t.group?.dimensions?.length ? t.group.dimensions : t.stock.l && t.stock.w ? [{ l: t.stock.l, w: t.stock.w }] : []).map((R) => C(R.l, R.w))), z = k(() => {
      if (t.stock.t == null) return "";
      const d = De.value ? " [B]" : "";
      return `${m(t.stock.t, { dp: t.unitSystem === "imperial" ? 2 : void 0 })}${d}`;
    }), Y = k(() => {
      const d = t.stock.extras;
      return d ? !!(d.banding || d.finish || d.planing || d.machining) : !1;
    }), U = k(() => t.group && t.group.items.length > 1), _e = k(() => {
      if (!U.value || !t.selectedThicknesses) return !1;
      const d = t.selectedThicknesses.size;
      return d > 0 && d < t.group.thicknesses.length;
    }), Se = k(() => !U.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size === t.group.thicknesses.length), ue = k(() => !U.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size > 0);
    function We(d) {
      return (t.group?.items ?? [t.stock]).some(
        (K) => K?.t === d && !!lt(K)
      );
    }
    const De = k(() => (t.group?.items ?? [t.stock]).some(
      (R) => !!lt(R)
    )), Fe = (d) => Fn(d, t.unitSystem, We(d)), Me = k(() => {
      if (!U.value || !t.group) return null;
      const d = t.selectedThicknesses;
      return !d || d.size === 0 ? null : t.group.items.filter((R) => R.t != null && d.has(R.t));
    }), Z = k(() => Me.value?.map((d) => d.cost).filter((d) => d != null && d > 0) ?? null), be = k(() => {
      if (!U.value) return null;
      const d = Z.value;
      if (d === null) return t.group?.priceRange ?? null;
      if (d.length < 2) return null;
      const R = Math.min(...d), K = Math.max(...d);
      return R === K ? null : { min: R, max: K };
    }), ce = k(() => {
      const d = Me.value;
      return d ? d.find((R) => R.cost != null && R.cost > 0) ?? d[0] ?? t.stock : t.stock;
    }), Te = k(() => ce.value.cost), $e = k(() => ce.value.discount), Re = k(() => Me.value?.map((d) => d.weight).filter((d) => d != null && d > 0) ?? null), xe = k(() => {
      if (!U.value) return null;
      const d = Re.value;
      if (d === null) return t.group?.weightRange ?? null;
      if (d.length < 2) return null;
      const R = Math.min(...d), K = Math.max(...d);
      return R === K ? null : { min: R, max: K };
    }), ye = k(() => {
      if (xe.value) return `${xe.value.min}–${xe.value.max}kg`;
      const d = U.value ? ce.value.weight : t.stock.weight;
      return d ? `${d}kg` : "";
    });
    function we(d, R) {
      if (R.stopPropagation(), t.filteredOutThicknesses?.has(d)) return;
      const K = t.group?.items.find((E) => E.t === d);
      K && l("toggle-thickness", K, d);
    }
    function Ee() {
      !H.value || O.value || (U.value && t.group ? l("toggle-group", t.group) : l("toggle-selection", t.stock));
    }
    function Ne() {
      !H.value || O.value || (U.value && t.group ? ue.value ? l("deselect-group", t.group) : l("select-group", t.group) : l("toggle-selection", t.stock));
    }
    const Be = k(() => {
      if (!t.group || t.group.thicknesses.length < 2) return "";
      const d = t.group.thicknesses[0], R = t.group.thicknesses[t.group.thicknesses.length - 1];
      return t.unitSystem === "imperial" ? `${(d / 25.4).toFixed(2)}" – ${(R / 25.4).toFixed(2)}"` : `${d} – ${R}mm`;
    }), ze = k(() => Ft(t.visibleColumns)), Ce = k(() => t.displayLabel ? t.displayLabel : L.value.productLabel && L.value.productLabel !== "(unnamed)" ? L.value.productLabel : `${t.stock.material} ${t.stock.l}×${t.stock.w}`), Le = k(() => (t.group?.thicknesses.length ?? 0) > 1 ? "" : L.value.code ?? ""), Ae = k(() => Le.value ? Le.value.toLowerCase() !== Ce.value.toLowerCase() : !1);
    function ke() {
      Ee();
    }
    function Ke() {
      l("order-sample", t.stock);
    }
    const qe = k(() => wt(t.stock.cost, t.stock.discount));
    function Xe(d) {
      l("add-full-stock", {
        stock: t.stock,
        quantity: d.quantity,
        options: d.options,
        unitPrice: d.unitPrice
      });
    }
    return (d, R) => {
      const K = Bt("tooltip");
      return n(), a(j, null, [
        e.displayMode === "list" ? tt((n(), a("article", {
          key: 0,
          "data-tour": e.isFirstResult ? "catalogue-card" : void 0,
          class: Q(["stock-filter-row", {
            "stock-filter-row--selected": U.value ? Se.value : e.isSelected,
            "stock-filter-row--partial": _e.value,
            "stock-filter-row--unavailable": !H.value,
            "stock-filter-row--disabled": O.value
          }]),
          style: se(ze.value),
          role: "button",
          tabindex: "0",
          onClick: ke,
          onKeydown: [
            Ge(ke, ["enter"]),
            Ge(le(ke, ["prevent"]), ["space"])
          ]
        }, [
          f("div", Vn, [
            ge(gt, {
              size: "row",
              "image-url": e.stock.imageUrl,
              "color-hex": I.value,
              "color-name": B.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-row__thumb-placeholder",
              "image-class": "stock-filter-row__thumb-img",
              "image-loaded-class": "stock-filter-row__thumb-img--loaded",
              "onUpdate:hexThumb": R[0] || (R[0] = (E) => W.value = E)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"])
          ]),
          f("div", jn, [
            f("h3", Qn, c(Ce.value), 1),
            Ae.value ? (n(), a("span", Wn, c(Le.value), 1)) : h("", !0),
            e.detailHref ? (n(), a("a", {
              key: 1,
              href: e.detailHref,
              class: "stock-filter-card__detail-trigger stock-filter-row__details",
              onClick: le(v, ["stop"])
            }, c(p(y)("stockFilter.details")), 9, Xn)) : h("", !0)
          ]),
          e.visibleColumns.finish ? (n(), a("div", Jn, c(e.stock.finish || ""), 1)) : h("", !0),
          e.visibleColumns.brand ? (n(), a("div", Yn, c(e.stock.brand || ""), 1)) : h("", !0),
          e.visibleColumns.variant ? (n(), a("div", Zn, c(e.stock.variant || ""), 1)) : h("", !0),
          e.visibleColumns.category ? (n(), a("div", es, c(e.stock.category || ""), 1)) : h("", !0),
          e.visibleColumns.grain ? (n(), a("div", ts, c(re.value), 1)) : h("", !0),
          e.visibleColumns.color ? (n(), a("div", ls, [
            I.value ? (n(), a("span", {
              key: 0,
              class: "color-swatch color-swatch--sm",
              style: se({ backgroundColor: I.value })
            }, null, 4)) : h("", !0),
            B.value ? (n(), a("span", ns, c(B.value), 1)) : h("", !0)
          ])) : h("", !0),
          e.visibleColumns.thickness ? (n(), a("div", ss, [
            U.value ? (n(), X(bt, {
              key: 0,
              class: "c-loz-group--tight",
              size: "sm",
              thicknesses: e.group.thicknesses,
              selected: e.selectedThicknesses,
              disabled: e.filteredOutThicknesses,
              label: Fe,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onToggle: we
            }, null, 8, ["thicknesses", "selected", "disabled", "button-color", "button-text-color"])) : e.stock.t != null ? (n(), a("div", as, [
              f("span", {
                class: "c-loz c-loz--sm c-loz--pill c-loz--custom c-loz--solid",
                style: se({
                  "--loz-custom-color": e.buttonColor,
                  "--loz-custom-text": e.buttonTextColor,
                  "--loz-bg": e.buttonColor,
                  "--loz-color": e.buttonTextColor,
                  "--loz-border-color": e.buttonColor
                })
              }, c(Fe(Number(e.stock.t))), 5)
            ])) : h("", !0)
          ])) : h("", !0),
          e.visibleColumns.quantity ? (n(), a("div", os, c(e.stock.unlimitedQuantity ? p(y)("stockFilter.inStock") : e.stock.q), 1)) : h("", !0),
          e.visibleColumns.weight ? (n(), a("div", is, c(ye.value), 1)) : h("", !0),
          e.visibleColumns.price ? (n(), X(pt, {
            key: 9,
            class: "stock-filter-row__price",
            cost: e.stock.cost,
            discount: e.stock.discount,
            "format-price": e.formatPrice,
            locale: e.locale,
            tax: e.tax
          }, null, 8, ["cost", "discount", "format-price", "locale", "tax"])) : h("", !0),
          f("div", rs, [
            f("button", {
              type: "button",
              class: Q(["c-btn", { "c-btn--delete": U.value ? ue.value : e.isSelected }]),
              disabled: !H.value || O.value,
              onClick: le(Ne, ["stop"])
            }, c((U.value ? ue.value : e.isSelected) ? "−" : "+"), 11, cs)
          ])
        ], 46, Gn)), [
          [K, O.value && e.disabledReason ? e.disabledReason : ""]
        ]) : tt((n(), a("article", {
          key: 1,
          "data-tour": e.isFirstResult ? "catalogue-card" : void 0,
          class: Q(["stock-filter-card", {
            "stock-filter-card--selected": U.value ? Se.value : e.isSelected,
            "stock-filter-card--partial": _e.value,
            "stock-filter-card--unavailable": !H.value,
            "stock-filter-card--disabled": O.value
          }]),
          role: "button",
          tabindex: "0",
          onClick: ke,
          onKeydown: [
            Ge(ke, ["enter"]),
            Ge(le(ke, ["prevent"]), ["space"])
          ]
        }, [
          f("div", ds, [
            ge(gt, {
              size: "card",
              "image-url": e.stock.imageUrl,
              "color-hex": I.value,
              "color-name": B.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-card__image-placeholder",
              "image-class": "stock-filter-card__image",
              "image-loaded-class": "stock-filter-card__image--loaded",
              "onUpdate:hexThumb": R[1] || (R[1] = (E) => W.value = E)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"]),
            L.value.brand && !Ce.value.toLowerCase().includes(L.value.brand.toLowerCase()) ? (n(), a("span", fs, c(L.value.brand), 1)) : h("", !0),
            U.value && Be.value ? (n(), a("span", ms, c(Be.value), 1)) : !U.value && e.stock.t != null ? (n(), a("span", vs, c(z.value), 1)) : h("", !0),
            W.value && B.value ? (n(), a("span", {
              key: 3,
              class: "stock-filter-card__swatch-label",
              style: se({ color: pe.value })
            }, c(B.value), 5)) : h("", !0)
          ]),
          f("div", gs, [
            f("h3", hs, c(Ce.value), 1),
            Ae.value ? (n(), a("div", ps, c(Le.value), 1)) : h("", !0),
            w.value.length ? (n(), a("div", bs, [
              (n(!0), a(j, null, ee(w.value, (E, Pe) => (n(), a("span", {
                key: Pe,
                class: "spec-item"
              }, c(E), 1))), 128))
            ])) : h("", !0),
            B.value && !W.value || e.stock.finish || re.value ? (n(), a("div", ks, [
              B.value && !W.value ? (n(), a("span", ys, [
                I.value ? (n(), a("span", {
                  key: 0,
                  class: "qc-chip__dot",
                  style: se({ background: I.value })
                }, null, 4)) : h("", !0),
                de(c(B.value), 1)
              ])) : h("", !0),
              e.stock.finish ? (n(), a("span", {
                key: 1,
                class: "qc-chip",
                title: e.stock.finish
              }, c(e.stock.finish), 9, _s)) : h("", !0),
              re.value ? (n(), a("span", {
                key: 2,
                class: "qc-chip",
                title: fe.value
              }, c(fe.value), 9, Ss)) : h("", !0)
            ])) : h("", !0),
            e.detailHref ? (n(), a("a", {
              key: 3,
              href: e.detailHref,
              class: "stock-filter-card__detail-trigger",
              onClick: le(v, ["stop"])
            }, c(p(y)("stockFilter.details")), 9, $s)) : J.value ? (n(), a("button", {
              key: 4,
              type: "button",
              class: "stock-filter-card__detail-trigger",
              onClick: R[2] || (R[2] = le((E) => o.value = !0, ["stop"]))
            }, c(p(y)("stockFilter.details")), 1)) : h("", !0),
            F.value.length ? (n(), a("div", xs, [
              (n(!0), a(j, null, ee(F.value, (E) => (n(), a("span", {
                key: E.kind,
                class: Q(["c-badge", `spec-badge--${E.kind}`]),
                title: E.label
              }, c(E.label), 11, ws))), 128))
            ])) : h("", !0),
            i.value.length ? (n(), a("div", Cs, [
              (n(!0), a(j, null, ee(i.value, (E) => (n(), a("span", {
                key: E,
                class: "c-badge stock-filter-card__dim",
                title: E
              }, c(E), 9, Fs))), 128))
            ])) : h("", !0),
            U.value ? (n(), X(bt, {
              key: 7,
              thicknesses: e.group.thicknesses,
              selected: e.selectedThicknesses,
              disabled: e.filteredOutThicknesses,
              label: Fe,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onToggle: we
            }, null, 8, ["thicknesses", "selected", "disabled", "button-color", "button-text-color"])) : h("", !0),
            Y.value || e.stock.sample?.enabled ? (n(), X(mn, {
              key: 8,
              class: "stock-filter-card__extras",
              variant: "badges",
              extras: e.stock.extras,
              "sample-enabled": !!e.stock.sample?.enabled
            }, null, 8, ["extras", "sample-enabled"])) : h("", !0)
          ]),
          f("div", Ts, [
            be.value || Te.value ? (n(), X(pt, {
              key: 0,
              class: "stock-filter-card__price",
              cost: Te.value,
              discount: $e.value,
              "price-range": be.value,
              "format-price": e.formatPrice,
              locale: e.locale,
              tax: e.tax
            }, null, 8, ["cost", "discount", "price-range", "format-price", "locale", "tax"])) : h("", !0),
            f("div", Ls, [
              f("button", {
                type: "button",
                class: Q(["c-btn c-btn--sm", { "c-btn--delete": U.value ? ue.value : e.isSelected }]),
                disabled: !H.value || O.value,
                onClick: le(Ne, ["stop"])
              }, c((U.value ? ue.value : e.isSelected) ? p(y)("stockFilter.remove") : p(y)("stockFilter.select")), 11, Ps)
            ]),
            e.stock.sample?.enabled ? (n(), a("div", Ms, [
              ge(Bn, {
                sample: e.stock.sample,
                "format-price": e.formatPrice,
                locale: e.locale,
                onOrderSample: Ke
              }, null, 8, ["sample", "format-price", "locale"])
            ])) : h("", !0),
            U.value ? h("", !0) : (n(), X(Cn, {
              key: 2,
              stock: e.stock,
              allowed: e.allowFullStockPurchase,
              "unit-price": qe.value,
              "full-stock-options": e.stock.fullStockOptions,
              "format-price": e.formatPrice,
              locale: e.locale,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onAddFullStock: Xe
            }, null, 8, ["stock", "allowed", "unit-price", "full-stock-options", "format-price", "locale", "button-color", "button-text-color"]))
          ])
        ], 42, us)), [
          [K, O.value && e.disabledReason ? e.disabledReason : ""]
        ]),
        J.value ? (n(), X(cn, {
          key: 2,
          open: o.value,
          "brand-name": x.value,
          description: $.value,
          urls: r.value,
          "catalogue-key": T.value,
          "api-url": e.apiUrl,
          onClose: R[3] || (R[3] = (E) => o.value = !1)
        }, null, 8, ["open", "brand-name", "description", "urls", "catalogue-key", "api-url"])) : h("", !0)
      ], 64);
    };
  }
}), zs = /* @__PURE__ */ ie(Rs, [["__scopeId", "data-v-e50f4826"]]), As = { class: "c-loz-group c-loz-group--loose thickness-lozenges" }, Is = ["title"], Os = ["aria-label", "onClick"], Us = /* @__PURE__ */ ae({
  __name: "ThicknessLozenges",
  props: {
    thicknesses: {},
    bonded: { default: () => [] },
    removable: { type: Boolean, default: !1 }
  },
  emits: ["remove"],
  setup(e) {
    return (s, t) => (n(), a("span", As, [
      (n(!0), a(j, null, ee(e.thicknesses, (l) => (n(), a("span", {
        key: l,
        class: Q(["c-loz c-loz--xs c-loz--pill c-loz--col-2", { "c-loz--removable": e.removable }])
      }, [
        de(c(l) + "mm", 1),
        e.bonded.includes(l) ? (n(), a("span", {
          key: 0,
          class: "thickness-lozenges__bonded",
          title: p(y)("ecommerce.materials.bonded_title")
        }, "B", 8, Is)) : h("", !0),
        e.removable ? (n(), a("button", {
          key: 1,
          type: "button",
          class: "c-loz__remove",
          "aria-label": p(y)("ecommerce.materials.remove_thickness", { thickness: l }),
          onClick: le((o) => s.$emit("remove", l), ["stop"])
        }, "×", 8, Os)) : h("", !0)
      ], 2))), 128))
    ]));
  }
}), kt = /* @__PURE__ */ ie(Us, [["__scopeId", "data-v-90070ee9"]]), Ds = {
  key: 2,
  class: "materials-summary__content"
}, Es = {
  key: 0,
  class: "materials-summary__label"
}, Ns = ["aria-expanded", "aria-pressed", "onClick"], Bs = ["src", "alt", "onError"], Ks = ["title"], qs = { class: "materials-summary__item-text" }, Hs = { class: "materials-summary__item-headline" }, Gs = { class: "materials-summary__item-name" }, Vs = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm materials-summary__brand"
}, js = ["aria-hidden"], Qs = { class: "materials-summary__details-inner" }, Ws = {
  key: 0,
  class: "materials-summary__details-code"
}, Xs = {
  key: 1,
  class: "materials-summary__details-meta"
}, Js = { key: 0 }, Ys = { key: 1 }, Zs = {
  key: 2,
  class: "materials-summary__details-meta"
}, ea = ["disabled", "onClick"], ta = { class: "materials-summary__popover-headline" }, la = { class: "materials-summary__popover-name" }, na = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm"
}, sa = {
  key: 0,
  class: "materials-summary__popover-code"
}, aa = {
  key: 1,
  class: "materials-summary__popover-meta"
}, oa = { key: 0 }, ia = { key: 1 }, ra = 4, ca = /* @__PURE__ */ ae({
  __name: "MaterialsSummary",
  props: {
    materials: {},
    variant: { default: "header" },
    allowEmpty: { type: Boolean, default: !1 },
    expandable: { type: Boolean, default: !1 }
  },
  emits: ["back", "remove", "active-change"],
  setup(e, { expose: s, emit: t }) {
    const l = Ht(/* @__PURE__ */ new Set());
    function o(m) {
      return typeof m == "string" && m.trim().length > 0 ? m.trim() : void 0;
    }
    const v = e, T = t, L = yt(xt, []), x = q(null), S = q(null), $ = q(null), r = k(() => W.value.find((m) => m.name === x.value) ?? null), { floatingStyles: b } = Kt(S, $, {
      placement: "bottom-start",
      strategy: "fixed",
      middleware: [yl(8), _l({ padding: 8 }), Sl({ padding: 8 })],
      whileElementsMounted: kl
    });
    function A() {
      if (!S.value || !$.value) return;
      const m = getComputedStyle(S.value), C = $.value;
      C.style.font = m.font, C.style.color = m.color;
    }
    const D = q(!1);
    let N = !1;
    function J(m) {
      if (m.pointerType === "touch" || m.button !== 0) return;
      const C = m.currentTarget;
      if (C.scrollWidth <= C.clientWidth) return;
      const i = m.clientX, z = C.scrollLeft;
      N = !1;
      const Y = (_e) => {
        const Se = _e.clientX - i;
        !N && Math.abs(Se) < ra || (N || (N = !0, D.value = !0, C.setPointerCapture(_e.pointerId)), C.scrollLeft = z - Se);
      }, U = () => {
        D.value = !1, C.removeEventListener("pointermove", Y), C.removeEventListener("pointerup", U), C.removeEventListener("pointercancel", U), setTimeout(() => {
          N = !1;
        }, 0);
      };
      C.addEventListener("pointermove", Y), C.addEventListener("pointerup", U), C.addEventListener("pointercancel", U);
    }
    function H(m) {
      N && (N = !1, m.stopPropagation(), m.preventDefault());
    }
    function O(m, C) {
      if (v.variant !== "bar") {
        if (x.value === m.name) {
          x.value = null, S.value = null;
          return;
        }
        x.value = m.name, !v.expandable && (S.value = C.currentTarget, Gt(A));
      }
    }
    function I(m) {
      const C = m.items.filter((i) => Number(i.l) > 0 && Number(i.w) > 0).map((i) => `${Number(i.l)} × ${Number(i.w)}`);
      return [...new Set(C)];
    }
    function B(m) {
      if (v.expandable || x.value === null) return;
      const C = m.target;
      C?.closest(".materials-summary__item") || C?.closest(".materials-summary__popover") || (x.value = null, S.value = null);
    }
    _t(() => document.addEventListener("click", B)), St(() => document.removeEventListener("click", B));
    const W = k(() => {
      const m = /* @__PURE__ */ new Map();
      for (let C = 0; C < v.materials.length; C++) {
        const i = v.materials[C], z = tl(i), Y = (z.productLabel || z.fullLabel || y("stockFilter.unknownMaterial")).trim();
        m.has(z.groupKey) || m.set(z.groupKey, {
          name: Y,
          brand: z.brand,
          code: z.code,
          // `summary.finish` + `summary.imageUrl` come from the
          // shared helper (already trimmed + inheritance-aware).
          // The colour fields aren't covered by the helper so we
          // read them off the source row — `colorHex` powers the
          // swatch, `color` is the textual fallback when no hex
          // is available.
          finish: z.finish,
          color: o(i.color),
          colorHex: o(i.colorHex),
          imageUrl: z.imageUrl,
          thicknesses: [],
          indices: [],
          items: []
        });
        const U = m.get(z.groupKey);
        i.t != null && !U.thicknesses.includes(i.t) && U.thicknesses.push(i.t), U.indices.push(C), U.items.push(i);
      }
      for (const C of m.values())
        C.thicknesses.sort((i, z) => i - z);
      return Array.from(m.values());
    });
    oe([x, W], () => {
      if (!v.expandable) return;
      const m = W.value.find((C) => C.name === x.value) ?? null;
      x.value && !m && (x.value = null), T("active-change", m ? m.items : null);
    }), s({ clearActive: () => {
      x.value = null, S.value = null;
    } });
    function pe(m, C) {
      return m.items.some(
        (i) => i.t === C && !!lt(i)
      );
    }
    function re(m) {
      return m.thicknesses.filter((C) => pe(m, C));
    }
    function fe(m) {
      return v.allowEmpty || W.value.length > 1 || m.thicknesses.length > 1;
    }
    function w(m, C) {
      for (const i of m) {
        const z = i.customData?.selectionId || ne(i);
        L.value = L.value.filter((Y) => Y !== z);
      }
      T("remove", [...C].sort((i, z) => z - i));
    }
    function F(m, C) {
      const i = [], z = [];
      for (let Y = 0; Y < m.items.length; Y++)
        m.items[Y].t === C && (i.push(m.items[Y]), z.push(m.indices[Y]));
      w(i, z);
    }
    function M(m) {
      w(m.items, m.indices);
    }
    return (m, C) => (n(), a("div", {
      class: Q(["materials-summary", `materials-summary--${e.variant}`])
    }, [
      e.variant === "header" ? (n(), a("button", {
        key: 0,
        class: "c-btn c-btn--sm materials-summary__back",
        type: "button",
        onClick: C[0] || (C[0] = (i) => m.$emit("back"))
      }, " ← " + c(p(y)("ecommerce.checkout.back_to_materials")), 1)) : h("", !0),
      e.materials.length === 0 ? (n(), X(ot, {
        key: 1,
        size: "small",
        label: p(y)("ecommerce.materials.loading")
      }, null, 8, ["label"])) : (n(), a("div", Ds, [
        e.variant === "header" ? (n(), a("span", Es, c(p(y)("ecommerce.materials.selected")), 1)) : h("", !0),
        f("div", {
          class: Q(["c-loz-group", { "is-dragging": D.value }]),
          onPointerdown: C[1] || (C[1] = (i) => e.variant === "bar" && J(i)),
          onClickCapture: H
        }, [
          (n(!0), a(j, null, ee(W.value, (i) => (n(), a("span", {
            key: i.name,
            class: Q(["c-loz c-loz--lg materials-summary__item", { "is-active": x.value === i.name, "is-expandable": e.expandable }]),
            "aria-expanded": e.expandable ? x.value !== null : void 0,
            "aria-pressed": e.expandable ? x.value === i.name : void 0,
            onClick: (z) => O(i, z)
          }, [
            i.imageUrl && !l.has(i.imageUrl) ? (n(), a("img", {
              key: 0,
              src: i.imageUrl,
              class: "materials-summary__thumb",
              alt: i.name,
              onError: (z) => l.add(i.imageUrl)
            }, null, 40, Bs)) : i.colorHex ? (n(), a("span", {
              key: 1,
              class: "materials-summary__swatch materials-summary__swatch--lg",
              style: se({ background: i.colorHex }),
              title: i.color || "",
              "aria-hidden": "true"
            }, null, 12, Ks)) : h("", !0),
            f("span", qs, [
              f("span", Hs, [
                f("span", Gs, c(i.name), 1),
                i.brand ? (n(), a("span", Vs, c(i.brand), 1)) : h("", !0)
              ]),
              i.thicknesses.length ? (n(), X(kt, {
                key: 0,
                class: "materials-summary__thicknesses",
                thicknesses: i.thicknesses,
                bonded: re(i),
                removable: fe(i),
                onRemove: (z) => F(i, z)
              }, null, 8, ["thicknesses", "bonded", "removable", "onRemove"])) : h("", !0),
              e.expandable ? (n(), a("span", {
                key: 1,
                class: Q(["materials-summary__details", { "is-open": x.value !== null }]),
                "aria-hidden": x.value === null
              }, [
                f("span", Qs, [
                  i.code ? (n(), a("span", Ws, c(i.code), 1)) : h("", !0),
                  i.finish || i.color && !i.colorHex ? (n(), a("span", Xs, [
                    i.finish ? (n(), a("span", Js, c(i.finish), 1)) : h("", !0),
                    i.color && !i.colorHex ? (n(), a("span", Ys, c(i.color), 1)) : h("", !0)
                  ])) : h("", !0),
                  I(i).length ? (n(), a("span", Zs, [
                    (n(!0), a(j, null, ee(I(i), (z) => (n(), a("span", { key: z }, c(z), 1))), 128))
                  ])) : h("", !0)
                ])
              ], 10, js)) : h("", !0)
            ]),
            f("button", {
              type: "button",
              class: "c-btn c-btn--delete materials-summary__remove",
              disabled: !e.allowEmpty && W.value.length <= 1 && i.thicknesses.length <= 1,
              onClick: le((z) => M(i), ["stop"])
            }, "×", 8, ea)
          ], 10, Ns))), 128))
        ], 34)
      ])),
      (n(), X(qt, { to: "body" }, [
        r.value && !e.expandable ? (n(), a("div", {
          key: 0,
          ref_key: "floatingEl",
          ref: $,
          class: "materials-summary__popover",
          style: se(p(b)),
          onClick: C[3] || (C[3] = le(() => {
          }, ["stop"]))
        }, [
          f("div", ta, [
            f("span", la, c(r.value.name), 1),
            r.value.brand ? (n(), a("span", na, c(r.value.brand), 1)) : h("", !0)
          ]),
          r.value.code ? (n(), a("div", sa, c(r.value.code), 1)) : h("", !0),
          r.value.finish || r.value.color && !r.value.colorHex ? (n(), a("div", aa, [
            r.value.finish ? (n(), a("span", oa, c(r.value.finish), 1)) : h("", !0),
            r.value.color && !r.value.colorHex ? (n(), a("span", ia, c(r.value.color), 1)) : h("", !0)
          ])) : h("", !0),
          r.value.thicknesses.length ? (n(), X(kt, {
            key: 2,
            class: "materials-summary__popover-thicknesses",
            thicknesses: r.value.thicknesses,
            bonded: re(r.value),
            removable: fe(r.value),
            onRemove: C[2] || (C[2] = (i) => F(r.value, i))
          }, null, 8, ["thicknesses", "bonded", "removable"])) : h("", !0)
        ], 4)) : h("", !0)
      ]))
    ], 2));
  }
}), ua = /* @__PURE__ */ ie(ca, [["__scopeId", "data-v-c36a0929"]]), da = {
  key: 0,
  class: "filter-summary"
}, fa = { class: "c-loz-group c-loz-group--tight filter-summary__chips" }, ma = ["title"], va = { class: "filter-summary__chip-field" }, ga = { class: "filter-summary__chip-value" }, ha = ["aria-label", "onClick"], pa = /* @__PURE__ */ ae({
  __name: "ActiveFilterSummary",
  props: {
    chips: {},
    clearLabel: { default: void 0 },
    removeLabel: { default: void 0 }
  },
  emits: ["clear-all"],
  setup(e) {
    return (s, t) => e.chips.length ? (n(), a("div", da, [
      f("div", fa, [
        (n(!0), a(j, null, ee(e.chips, (l) => (n(), a("span", {
          key: l.key,
          class: Q(["c-loz c-loz--xl c-loz--pill filter-summary__chip", l.locked ? "filter-summary__chip--locked" : "c-loz--removable"]),
          title: l.title
        }, [
          f("span", va, c(l.fieldLabel) + ":", 1),
          f("span", ga, c(l.valueLabel), 1),
          !l.locked && l.remove ? (n(), a("button", {
            key: 0,
            type: "button",
            class: "c-loz__remove",
            "aria-label": e.removeLabel,
            onClick: (o) => l.remove()
          }, "×", 8, ha)) : h("", !0)
        ], 10, ma))), 128))
      ]),
      e.clearLabel ? (n(), a("button", {
        key: 0,
        type: "button",
        class: "c-btn c-btn--sm c-btn--delete filter-summary__clear-all",
        onClick: t[0] || (t[0] = (l) => s.$emit("clear-all"))
      }, c(e.clearLabel), 1)) : h("", !0)
    ])) : h("", !0);
  }
}), ba = /* @__PURE__ */ ie(pa, [["__scopeId", "data-v-24000863"]]), ka = { class: "stock-filter-panel" }, ya = { class: "filter-panel-content" }, _a = { class: "filter-groups" }, Sa = { class: "filter-group__header" }, $a = { class: "filter-group__label" }, xa = { class: "filter-group__content" }, wa = {
  key: 0,
  class: "filter-select"
}, Ca = ["value", "onChange"], Fa = { value: "" }, Ta = ["value"], La = {
  key: 2,
  class: "filter-range"
}, Pa = { class: "filter-range__inputs" }, Ma = ["value", "min", "max", "step", "placeholder", "onInput"], Ra = ["value", "min", "max", "step", "placeholder", "onInput"], za = {
  key: 3,
  class: "filter-boolean"
}, Aa = { class: "filter-checkbox" }, Ia = ["checked", "onChange"], Oa = /* @__PURE__ */ ae({
  __name: "CatalogueFilters",
  props: {
    filterConfigs: {},
    activeFilters: {},
    getUniqueValues: {},
    getFieldRange: {},
    getFilterOptionCounts: {},
    preAppliedChips: { default: () => [] }
  },
  emits: ["apply-filter", "remove-filter", "clear-filters"],
  setup(e, { emit: s }) {
    const t = e, l = s, o = q({}), v = k(() => t.activeFilters.length), T = k(() => {
      const w = /* @__PURE__ */ new Set();
      for (const F of t.preAppliedChips)
        F.field && w.add(F.field);
      return w;
    }), L = k(
      () => t.filterConfigs.filter((w) => !T.value.has(w.field))
    );
    function x(w, F) {
      const M = A(w), m = r(F), C = M.find((i) => r(i.value) === m);
      return C ? C.label : String(F);
    }
    const S = k(() => {
      const w = [];
      for (const F of t.activeFilters) {
        const M = t.filterConfigs.find((i) => i.field === F.field);
        if (!M) continue;
        const m = b(M);
        if (F.type === "multiselect" && Array.isArray(F.value)) {
          for (const i of F.value)
            w.push({
              key: `${F.field}:${r(i)}`,
              fieldLabel: m,
              valueLabel: x(M, i),
              remove: () => {
                const z = F.value.filter((Y) => r(Y) !== r(i));
                z.length === 0 ? l("remove-filter", F.field) : l("apply-filter", F.field, z, "multiselect");
              }
            });
          continue;
        }
        let C;
        if (F.type === "range" && F.value && typeof F.value == "object") {
          const { min: i, max: z } = F.value;
          i !== void 0 && z !== void 0 ? C = `${i} – ${z}` : i !== void 0 ? C = `≥ ${i}` : z !== void 0 ? C = `≤ ${z}` : C = "";
        } else F.type === "boolean" ? C = M.label : C = x(M, F.value);
        w.push({
          key: F.field,
          fieldLabel: m,
          valueLabel: C,
          remove: () => {
            F.type === "range" && (o.value[F.field] = {}), l("remove-filter", F.field);
          }
        });
      }
      return w;
    }), $ = k(() => [
      ...t.preAppliedChips.map((w) => ({
        key: `pre:${w.key}`,
        fieldLabel: w.fieldLabel,
        valueLabel: w.valueLabel,
        title: w.title || y("stockFilter.pre_applied"),
        locked: !0
      })),
      ...S.value
    ]);
    function r(w) {
      return typeof w == "object" && w !== null && "hex" in w ? String(w.hex) : String(w);
    }
    function b(w) {
      return {
        material: y("woodwork.material"),
        t: y("woodwork.thickness") + " (mm)",
        cost: y("stockFilter.price"),
        color: y("fields.color"),
        l: y("woodwork.length"),
        w: y("woodwork.width"),
        weight: y("fields.weight"),
        name: y("fields.name"),
        category: y("general.category"),
        brand: y("fields.brand"),
        variant: y("fields.variant"),
        finish: y("fields.finish")
      }[w.field] || w.label;
    }
    function A(w) {
      const F = t.getFilterOptionCounts?.(w.field) || /* @__PURE__ */ new Map(), M = F.size > 0, m = (i) => {
        if (!M) return;
        const z = typeof i == "object" && i !== null && "hex" in i ? i.hex : String(i);
        return F.get(z) ?? 0;
      };
      return w.options?.length ? w.options.map((i) => ({
        ...i,
        count: m(i.value)
      })) : t.getUniqueValues(w.field).map((i) => {
        const z = m(i);
        return w.field === "color" && typeof i == "object" && i !== null ? "name" in i && i.name ? {
          label: i.name,
          value: i,
          count: z
        } : {
          label: i.hex || String(i),
          value: i,
          count: z
        } : {
          label: String(i),
          value: i,
          count: z
        };
      });
    }
    function D(w) {
      return t.activeFilters.find((M) => M.field === w)?.value;
    }
    function N(w, F) {
      const m = F.target.value;
      if (m === "")
        l("remove-filter", w);
      else {
        const C = m !== "" && !isNaN(Number(m)) ? Number(m) : m;
        l("apply-filter", w, C, "select");
      }
    }
    function J(w) {
      return A(w).map((F) => ({
        value: r(F.value),
        label: F.count !== void 0 ? `${F.label} (${F.count})` : F.label,
        hidden: F.count === 0
      }));
    }
    function H(w) {
      const F = D(w);
      return Array.isArray(F) ? F.map(r) : [];
    }
    function O(w, F) {
      if (F.length === 0) {
        l("remove-filter", w);
        return;
      }
      const M = t.getUniqueValues(w), m = new Map(M.map((i) => [r(i), i])), C = F.map((i) => m.has(i) ? m.get(i) : i !== "" && !isNaN(Number(i)) ? Number(i) : i);
      l("apply-filter", w, C, "multiselect");
    }
    function I(w) {
      const F = t.getFieldRange(w);
      return F ? { min: Math.floor(F.min), max: Math.ceil(F.max) } : { min: void 0, max: void 0 };
    }
    function B(w) {
      const F = t.getFieldRange(w);
      if (!F) return 1;
      const M = F.max - F.min;
      if (M <= 0) return 1;
      const m = M / 100, C = Math.pow(10, Math.floor(Math.log10(m)));
      return Math.max(C, 0.01);
    }
    function W(w, F) {
      if (o.value[w]?.[F] !== void 0)
        return o.value[w][F];
      const M = t.activeFilters.find((m) => m.field === w);
      if (M?.value && typeof M.value == "object")
        return M.value[F];
    }
    function pe(w, F, M) {
      const m = M.target, C = m.value ? Number(m.value) : void 0;
      o.value[w] || (o.value[w] = {}), o.value[w][F] = C;
      const i = o.value[w].min, z = o.value[w].max;
      i !== void 0 || z !== void 0 ? l("apply-filter", w, { min: i, max: z }, "range") : l("remove-filter", w);
    }
    function re(w, F) {
      F.target.checked ? l("apply-filter", w, !0, "boolean") : l("remove-filter", w);
    }
    function fe() {
      o.value = {}, l("clear-filters");
    }
    return (w, F) => (n(), a("div", ka, [
      f("div", ya, [
        ge(ba, {
          chips: $.value,
          "clear-label": v.value > 0 ? p(y)("stockFilter.clear_filters") : void 0,
          "remove-label": p(y)("stockFilter.clear_filters"),
          onClearAll: fe
        }, null, 8, ["chips", "clear-label", "remove-label"]),
        f("div", _a, [
          (n(!0), a(j, null, ee(L.value, (M) => (n(), a("div", {
            key: M.field,
            class: "filter-group"
          }, [
            f("div", Sa, [
              f("label", $a, c(b(M)), 1)
            ]),
            f("div", xa, [
              M.type === "select" ? (n(), a("div", wa, [
                f("select", {
                  value: D(M.field),
                  class: "filter-select-input",
                  onChange: (m) => N(M.field, m)
                }, [
                  f("option", Fa, c(p(y)("stockFilter.all")), 1),
                  (n(!0), a(j, null, ee(A(M), (m) => (n(), a("option", {
                    key: m.value,
                    value: m.value
                  }, c(m.label) + c(m.count !== void 0 ? ` (${m.count})` : ""), 9, Ta))), 128))
                ], 40, Ca)
              ])) : M.type === "multiselect" ? (n(), X(ll, {
                key: 1,
                id: `filter-${M.field}`,
                value: H(M.field),
                options: J(M),
                placeholder: p(y)("stockFilter.all"),
                searchable: "",
                "onUpdate:value": (m) => O(M.field, m)
              }, null, 8, ["id", "value", "options", "placeholder", "onUpdate:value"])) : M.type === "range" ? (n(), a("div", La, [
                f("div", Pa, [
                  f("input", {
                    value: W(M.field, "min"),
                    min: I(M.field).min,
                    max: I(M.field).max,
                    step: B(M.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: p(y)("stockFilter.min"),
                    onInput: (m) => pe(M.field, "min", m)
                  }, null, 40, Ma),
                  F[0] || (F[0] = f("span", { class: "filter-range__separator" }, "–", -1)),
                  f("input", {
                    value: W(M.field, "max"),
                    min: I(M.field).min,
                    max: I(M.field).max,
                    step: B(M.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: p(y)("stockFilter.max"),
                    onInput: (m) => pe(M.field, "max", m)
                  }, null, 40, Ra)
                ])
              ])) : M.type === "boolean" ? (n(), a("div", za, [
                f("label", Aa, [
                  f("input", {
                    checked: D(M.field) === !0,
                    type: "checkbox",
                    onChange: (m) => re(M.field, m)
                  }, null, 40, Ia),
                  f("span", null, c(M.label), 1)
                ])
              ])) : h("", !0)
            ])
          ]))), 128))
        ])
      ])
    ]));
  }
}), Ua = /* @__PURE__ */ ie(Oa, [["__scopeId", "data-v-c5868efe"]]), Da = { class: "stock-filter-results" }, Ea = { class: "results-header" }, Na = { class: "results-info" }, Ba = {
  key: 0,
  class: "results-count"
}, Ka = {
  key: 1,
  class: "results-count results-count--loading"
}, qa = { class: "results-controls" }, Ha = { class: "c-btn-group display-mode-toggle" }, Ga = ["title"], Va = ["title"], ja = {
  key: 1,
  class: "results-empty"
}, Qa = { class: "empty-message" }, Wa = { class: "th" }, Xa = {
  key: 0,
  class: "th"
}, Ja = {
  key: 1,
  class: "th"
}, Ya = {
  key: 2,
  class: "th"
}, Za = {
  key: 3,
  class: "th"
}, eo = {
  key: 4,
  class: "th th--center"
}, to = {
  key: 5,
  class: "th"
}, lo = {
  key: 6,
  class: "th"
}, no = {
  key: 7,
  class: "th th--center"
}, so = {
  key: 8,
  class: "th th--center"
}, ao = {
  key: 9,
  class: "th th--right"
}, oo = {
  key: 3,
  class: "results-pagination"
}, io = ["disabled", "aria-label"], ro = { class: "catalogue-pagination__info" }, co = ["disabled", "aria-label"], uo = /* @__PURE__ */ ae({
  __name: "CatalogueResults",
  props: {
    totalResults: {},
    displayMode: {},
    loading: { type: Boolean, default: !1 },
    hasActiveFilters: { type: Boolean, default: !1 },
    currentPage: { default: 1 },
    totalPages: { default: 1 },
    visibleColumns: { default: () => ({ code: !0, finish: !0, variant: !0, brand: !0, grain: !0, color: !0, category: !0, thickness: !0, weight: !0, price: !0, quantity: !0, tags: !0 }) }
  },
  emits: ["update:displayMode", "clear-filters", "go-to-page", "update:columns"],
  setup(e, { emit: s }) {
    const t = e, l = k(() => Ft(t.visibleColumns)), o = s, v = {
      "--catalogue-max-columns": String(dl),
      "--catalogue-card-min": `${ul}px`,
      "--catalogue-gap": `${cl}px`
    }, T = q(null);
    let L = null;
    function x() {
      const S = T.value;
      if (!S) return;
      const $ = getComputedStyle(S).gridTemplateColumns.split(/\s+/).filter(Boolean);
      $.length && o("update:columns", $.length);
    }
    return oe(T, (S) => {
      L?.disconnect(), L = null, !(!S || typeof ResizeObserver > "u") && (L = new ResizeObserver(x), L.observe(S), x());
    }, { flush: "post" }), St(() => L?.disconnect()), (S, $) => (n(), a("div", Da, [
      f("header", Ea, [
        f("div", Na, [
          e.loading ? (n(), a("div", Ka, c(p(y)("actions.loading")) + "...", 1)) : (n(), a("div", Ba, c(e.totalResults) + " " + c(e.totalResults === 1 ? p(y)("stockFilter.result_one") : p(y)("stockFilter.result_other")), 1))
        ]),
        f("div", qa, [
          f("div", Ha, [
            f("button", {
              type: "button",
              class: Q(["c-btn c-btn--sm", { selected: e.displayMode === "grid" }]),
              title: p(y)("stockFilter.grid_view"),
              onClick: $[0] || ($[0] = (r) => S.$emit("update:displayMode", "grid"))
            }, [...$[5] || ($[5] = [
              Vt('<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" data-v-0471b68f><rect x="1" y="1" width="6" height="6" data-v-0471b68f></rect><rect x="9" y="1" width="6" height="6" data-v-0471b68f></rect><rect x="1" y="9" width="6" height="6" data-v-0471b68f></rect><rect x="9" y="9" width="6" height="6" data-v-0471b68f></rect></svg>', 1)
            ])], 10, Ga),
            f("button", {
              type: "button",
              class: Q(["c-btn c-btn--sm", { selected: e.displayMode === "list" }]),
              title: p(y)("stockFilter.list_view"),
              onClick: $[1] || ($[1] = (r) => S.$emit("update:displayMode", "list"))
            }, [...$[6] || ($[6] = [
              f("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 16 16",
                fill: "currentColor"
              }, [
                f("rect", {
                  x: "1",
                  y: "1",
                  width: "14",
                  height: "2"
                }),
                f("rect", {
                  x: "1",
                  y: "7",
                  width: "14",
                  height: "2"
                }),
                f("rect", {
                  x: "1",
                  y: "13",
                  width: "14",
                  height: "2"
                })
              ], -1)
            ])], 10, Va)
          ])
        ])
      ]),
      e.loading ? (n(), X(ot, {
        key: 0,
        size: "medium",
        label: `${p(y)("actions.loading")}...`,
        block: "",
        class: "results-loading"
      }, null, 8, ["label"])) : e.totalResults === 0 ? (n(), a("div", ja, [
        f("p", Qa, c(p(y)("stockFilter.no_results")), 1),
        e.hasActiveFilters ? (n(), a("button", {
          key: 0,
          type: "button",
          class: "c-btn",
          onClick: $[2] || ($[2] = (r) => S.$emit("clear-filters"))
        }, c(p(y)("stockFilter.clear_filters")), 1)) : h("", !0)
      ])) : (n(), a(j, { key: 2 }, [
        e.displayMode === "list" ? (n(), a("div", {
          key: 0,
          class: "results-table-header",
          style: se(l.value)
        }, [
          $[7] || ($[7] = f("div", { class: "th" }, null, -1)),
          f("div", Wa, c(p(y)("woodwork.material")), 1),
          e.visibleColumns.finish ? (n(), a("div", Xa, c(p(y)("fields.finish")), 1)) : h("", !0),
          e.visibleColumns.brand ? (n(), a("div", Ja, c(p(y)("fields.brand")), 1)) : h("", !0),
          e.visibleColumns.variant ? (n(), a("div", Ya, c(p(y)("fields.variant")), 1)) : h("", !0),
          e.visibleColumns.category ? (n(), a("div", Za, c(p(y)("fields.category")), 1)) : h("", !0),
          e.visibleColumns.grain ? (n(), a("div", eo, c(p(y)("fields.grain")), 1)) : h("", !0),
          e.visibleColumns.color ? (n(), a("div", to, c(p(y)("fields.color")), 1)) : h("", !0),
          e.visibleColumns.thickness ? (n(), a("div", lo, c(p(y)("fields.t")), 1)) : h("", !0),
          e.visibleColumns.quantity ? (n(), a("div", no, c(p(y)("fields.q")), 1)) : h("", !0),
          e.visibleColumns.weight ? (n(), a("div", so, c(p(y)("fields.weight")), 1)) : h("", !0),
          e.visibleColumns.price ? (n(), a("div", ao, c(p(y)("stockFilter.price")), 1)) : h("", !0),
          $[8] || ($[8] = f("div", { class: "th th--center" }, null, -1))
        ], 4)) : h("", !0),
        f("div", {
          ref_key: "gridEl",
          ref: T,
          class: Q(["results-grid", { "results-grid--list": e.displayMode === "list" }]),
          style: v
        }, [
          jt(S.$slots, "default", {}, void 0, !0)
        ], 2)
      ], 64)),
      e.totalPages > 1 ? (n(), a("div", oo, [
        f("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === 1,
          "aria-label": p(y)("pagination.previous"),
          onClick: $[3] || ($[3] = (r) => S.$emit("go-to-page", e.currentPage - 1))
        }, [
          ge(p(nt), { name: "chevron-left" }),
          de(" " + c(p(y)("pagination.previous")), 1)
        ], 8, io),
        f("span", ro, c(e.currentPage) + " / " + c(e.totalPages), 1),
        f("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === e.totalPages,
          "aria-label": p(y)("pagination.next"),
          onClick: $[4] || ($[4] = (r) => S.$emit("go-to-page", e.currentPage + 1))
        }, [
          de(c(p(y)("pagination.next")) + " ", 1),
          ge(p(nt), { name: "chevron-right" })
        ], 8, co)
      ])) : h("", !0)
    ]));
  }
}), fo = /* @__PURE__ */ ie(uo, [["__scopeId", "data-v-0471b68f"]]), mo = ["aria-label"], vo = {
  key: 1,
  class: "stock-filter-debug",
  style: { "margin-bottom": "20px", padding: "10px", background: "#1a1a2e", color: "#0f0", "font-family": "monospace", "font-size": "11px", "border-radius": "var(--radius-box)", "max-height": "400px", overflow: "auto" }
}, go = { style: { "margin-bottom": "6px", color: "#aaa" } }, ho = { style: { margin: "2px 0", "white-space": "pre-wrap" } }, po = { style: { "margin-bottom": "6px", color: "#aaa" } }, bo = { style: { color: "#0ff" } }, ko = { style: { color: "#aaa" } }, yo = { style: { color: "#0ff" } }, _o = { style: { color: "#0f0" } }, So = {
  key: 2,
  class: "stock-filter-search-sort"
}, $o = {
  key: 0,
  class: "selection-bar",
  "data-tour": "catalogue-selection"
}, xo = { class: "selection-bar__left" }, wo = {
  class: "selection-bar__count",
  "aria-live": "polite"
}, Co = { class: "selection-bar__label--long" }, Fo = { class: "selection-bar__label--short" }, To = ["aria-label", "title"], Lo = { class: "selection-bar__label--long" }, Po = 500, Bo = /* @__PURE__ */ ae({
  __name: "Catalogue",
  props: {
    stockOptions: {
      type: Array,
      required: !0
    },
    debug: {
      type: Boolean,
      default: !1
    },
    config: {
      type: Object,
      default: () => nl()
    },
    // Builds the href of a row's material detail page. A FUNCTION rather than a base string
    // because only the host knows the URL shape (custom domain drops the store segment) and
    // whether a given row even has a page. The embeds pass nothing, so their titles stay plain.
    detailHrefFor: {
      type: Function,
      default: void 0
    },
    formatPrice: {
      type: Function,
      required: !0
    },
    numberFormat: {
      type: String,
      default: "decimal"
    },
    colors: {
      type: Object,
      default: () => ({
        button: "#0e7fa6",
        buttonText: "#ffffff"
      })
    },
    locale: {
      type: String,
      default: "en-US"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    initialProductId: {
      type: String,
      default: null
    },
    serverPagination: {
      type: Object,
      default: null
    },
    // The store's tax settings, so a card can show the price both ways when the merchant asked
    // for it. Null for the embeds, which have no store config to read it from.
    tax: {
      type: Object,
      default: null
    },
    // The page's query, when the host owns a URL worth reflecting filters into. Absent for the
    // embeds and for the picker dialog inside a product, neither of which owns the address bar.
    urlQuery: {
      type: Object,
      default: null
    },
    unitSystem: {
      type: String,
      default: "metric"
    },
    showSelectionBar: {
      type: Boolean,
      default: !0
    },
    // Single-select mode for embedded usage (e.g. MaterialGroupPicker
    // dialog). Clicking a card emits `single-pick` with the chosen
    // stock and *does not* mutate the multi-select selection state or
    // touch localStorage. The host is expected to close itself on the
    // emit; we don't toggle anything internally.
    singleSelect: {
      type: Boolean,
      default: !1
    },
    currency: {
      type: String,
      default: ""
    },
    // Read-only chips for filters the spec author baked into the
    // request (e.g. a MaterialGroup's `code IN [...]` predicate that
    // scopes a picker dialog to a single material). Surface alongside
    // `activeFilters` in CatalogueFilters so the customer sees what's
    // constraining the result set, but with no remove affordance —
    // they can't widen past these.
    preAppliedChips: {
      type: Array,
      default: () => []
    }
  },
  emits: ["stock-added", "stock-removed", "selection-changed", "selection-confirmed", "labels-changed", "open-detail", "order-sample", "selections-restored", "filter-query-changed", "single-pick", "add-full-stock"],
  setup(e, { expose: s, emit: t }) {
    const l = e, o = t, v = q(l.stockOptions), T = q(l.config), L = q(l.numberFormat), x = q(typeof window > "u" ? null : ml(window.innerWidth));
    oe(() => l.stockOptions, (u) => {
      v.value = u;
    }), oe(() => l.config, (u) => {
      T.value = u;
    });
    const S = k(() => {
      if (l.serverPagination)
        return { ...l.serverPagination };
    }), $ = k(() => {
      const u = Tl(
        l.urlQuery,
        T.value?.availableFilters ?? []
      );
      if (!(!u.activeFilters.length && !u.searchQuery))
        return { activeFilters: u.activeFilters, searchQuery: u.searchQuery };
    }), {
      activeFilters: r,
      searchQuery: b,
      sortBy: A,
      sortOrder: D,
      displayMode: N,
      currentPage: J,
      filteredStock: H,
      paginatedStock: O,
      selectedStock: I,
      totalItems: B,
      isLoading: W,
      applyFilter: pe,
      removeFilter: re,
      clearFilters: fe,
      goToPage: w,
      effectiveItemsPerPage: F,
      toggleStockSelection: M,
      isStockSelected: m,
      clearSelection: C,
      selectById: i,
      createInputStock: z,
      getUniqueValues: Y,
      getFieldRange: U,
      getFilterOptionCounts: _e
    } = fl({
      stockOptions: v,
      config: T,
      numberFormat: L,
      gridColumns: x,
      serverPagination: S.value,
      // Seeded from the link, so `?material=MDF` is filtered on the FIRST server fetch. Applying
      // it after mount would show the customer the whole catalogue and then snatch it away.
      initialState: $.value
    });
    oe([r, b], () => {
      l.urlQuery && o("filter-query-changed", Ll(
        r.value,
        b.value,
        T.value?.availableFilters ?? []
      ));
    }, { deep: !0 });
    const { addNotice: Se } = ol(), ue = yt(xt, []), We = Qt("(min-width: 901px)");
    function De(u, g) {
      const _ = g?.trim() || $t(u);
      return { "--btn-bg": u, "--btn-color": _, backgroundColor: u, color: _ };
    }
    const Fe = k(() => De(l.colors.button, l.colors.buttonText)), Me = k(() => {
      const u = typeof document > "u" ? "" : getComputedStyle(document.documentElement).getPropertyValue("--color-delete").trim();
      return u ? De(u) : { color: "#ffffff" };
    }), Z = q(!1), be = q(1), ce = q(/* @__PURE__ */ new Map());
    function Te(u, g, _) {
      for (const P of u)
        P.customData = {
          ...P.customData || {},
          selectionId: g,
          ...sl(_)
        }, _?.extras && al(P, _.extras);
      o("stock-added", u);
    }
    const $e = F, Re = k(() => l.serverPagination ? [] : at(H.value)), xe = k(() => at(I.value)), ye = q(!1);
    oe(() => I.value.length, (u, g) => {
      u <= (g ?? 0) || (ye.value = !1, requestAnimationFrame(() => {
        ye.value = !0;
      }));
    });
    const we = k(() => {
      if (l.serverPagination && !Z.value) return [];
      const u = Z.value ? xe.value : Re.value, _ = ((Z.value ? be.value : J.value) - 1) * $e.value;
      return u.slice(_, _ + $e.value);
    }), Ee = k(() => Z.value ? we.value.flatMap((u) => u.items) : l.serverPagination ? O.value : we.value.flatMap((u) => u.items)), { groupedStock: Ne, getFilteredOutThicknesses: Be } = Vl(Ee, r), ze = k(() => Z.value ? we.value : l.serverPagination ? Ne.value : we.value);
    function Ce(u) {
      const g = /* @__PURE__ */ new Set();
      for (const _ of u.items)
        m(_) && _.t != null && g.add(_.t);
      return g;
    }
    const Le = k(() => {
      const u = /* @__PURE__ */ new Map();
      for (const g of Ee.value)
        u.set(ne(g), g.name || g.material || "");
      return u;
    }), Ae = k(() => {
      const u = l.serverPagination ? ze.value.map((_) => _.representative) : l.stockOptions.slice(0, Po);
      if (!u.length) return "";
      const g = u.map((_, P) => {
        const G = _.name || _.material;
        if (!G) return null;
        const V = _.db_id, te = _.cost && l.currency ? {
          "@type": "Offer",
          price: _.cost,
          priceCurrency: l.currency,
          availability: _.available !== !1 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        } : null, Ie = l.detailHrefFor?.(_), ut = {
          "@type": "Product",
          name: G,
          ...Ie && { url: new URL(Ie, window.location.origin).toString() },
          ..._.imageUrl && { image: _.imageUrl },
          ..._.code && { sku: _.code },
          ...V && { productID: V },
          ..._.brand && { brand: { "@type": "Brand", name: _.brand } },
          ..._.category && { category: _.category },
          ..._.description && { description: _.description },
          ...te && { offers: te }
        };
        return {
          "@type": "ListItem",
          position: P + 1,
          item: ut
        };
      }).filter((_) => _ !== null);
      return g.length ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: g
      }).replace(/[<]/g, "\\u003c") : "";
    }), ke = k(() => {
      const u = {
        code: !1,
        finish: !1,
        variant: !1,
        brand: !1,
        grain: !1,
        color: !1,
        category: !1,
        thickness: !1,
        weight: !1,
        price: !1,
        quantity: !1,
        tags: !1
      }, g = l.serverPagination ? O.value : H.value;
      for (const _ of g)
        _.code && (u.code = !0), _.finish && (u.finish = !0), _.variant && (u.variant = !0), _.brand && (u.brand = !0), _.grain && (u.grain = !0), _.color && (u.color = !0), _.category && (u.category = !0), _.t != null && (u.thickness = !0), _.weight && (u.weight = !0), _.cost && (u.price = !0), _.q != null && !_.unlimitedQuantity && (u.quantity = !0), _.tags?.length && (u.tags = !0);
      return u;
    }), Ke = k(() => Z.value ? xe.value.length : l.serverPagination ? B.value : Re.value.length), qe = k(() => {
      const u = Ke.value;
      return Math.max(1, Math.ceil(u / $e.value));
    }), Xe = k(() => Z.value ? be.value : J.value);
    function d(u) {
      const g = qe.value, _ = Math.max(1, Math.min(u, g));
      Z.value ? be.value = _ : w(_);
    }
    oe(Re, (u) => {
      if (l.serverPagination || Z.value) return;
      const g = Math.max(1, Math.ceil(u.length / $e.value));
      J.value > g && w(g);
    }), oe(Z, () => {
      be.value = 1;
    }), oe(() => I.value.length, (u) => {
      u === 0 && Z.value && (Z.value = !1);
      const g = Math.max(1, Math.ceil(xe.value.length / $e.value));
      be.value > g && (be.value = g), I.value.length > 0 && o("labels-changed", /* @__PURE__ */ new Map());
    });
    const R = k(() => l.loading || W.value), K = q(!1);
    oe(I, (u) => {
      K.value || (ue.value = u.map((g) => ne(g)));
    }, { deep: !0 });
    async function E(u) {
      if (!l.serverPagination) return null;
      const { apiUrl: g, orgSlug: _, isCustomDomain: P } = l.serverPagination, G = P ? `${g}ecommerce/stock` : `${g}ecommerce/${_}/stock`;
      try {
        const V = new URL(G);
        V.searchParams.set("limit", "1");
        const te = {};
        if (/^[a-f0-9]{24}$/i.test(u))
          te._id = u;
        else {
          const Oe = u.split("-");
          if (Oe.length >= 4) {
            const It = parseFloat(Oe.pop()), Ot = parseFloat(Oe.pop()), Ut = parseFloat(Oe.pop()), Dt = Oe.join("-");
            te.material = Dt, te.l = Ut, te.w = Ot, te.t = It;
          } else
            return null;
        }
        V.searchParams.set("filters", JSON.stringify(te));
        const Ie = await fetch(V.toString(), { credentials: "include" });
        if (!Ie.ok) return null;
        const dt = (await Ie.json()).items || [];
        if (dt.length === 0) return null;
        const Ye = dt[0];
        return ne(Ye) !== u ? (console.warn("[StockFilter] fetchStockById: server returned mismatched item", { requested: u, got: ne(Ye) }), null) : Ye;
      } catch {
        return null;
      }
    }
    async function Pe() {
      if (ue.value.length) {
        K.value = !0;
        try {
          const u = [...ue.value], g = [], _ = [];
          for (const G of u) {
            let V = l.stockOptions.find((te) => ne(te) === G);
            !V && l.serverPagination && (V = await E(G)), V && (g.push(G), _.push(V));
          }
          const P = u.length - g.length;
          P > 0 && (ue.value = g, Se({
            message: y("stockFilter.selection_unavailable", { count: P }),
            type: "warning"
          }));
          for (const G of _) {
            const V = ne(G);
            if (!m(G)) {
              M(G);
              const te = z(G);
              me([te], G), ce.value.set(V, [te]), Te([te], V, G);
            }
          }
        } finally {
          K.value = !1;
        }
      }
    }
    _t(async () => {
      if (!l.singleSelect) {
        if (l.initialProductId) {
          const u = i(l.initialProductId);
          if (!u) return;
          const g = ne(u), _ = z(u);
          me([_], u), ce.value.set(g, [_]), Te([_], g, u);
          return;
        }
        await Pe(), o("selections-restored", I.value.length);
      }
    });
    const he = k(() => {
      const u = l.config.availableFilters.filter((g) => {
        const _ = Y(g.field);
        return _.length > 0 && _.some((P) => P != null);
      });
      return u.length === 0 && r.value.length > 0 ? l.config.availableFilters : u;
    });
    function me(u, g) {
      const _ = g.name || g.material;
      if (_)
        for (const P of u)
          P.material = _;
    }
    async function ve(u) {
      if (l.singleSelect) {
        o("single-pick", u);
        return;
      }
      const g = m(u);
      M(u);
      const _ = ne(u);
      if (g) {
        const P = ce.value.get(_);
        P ? (P.forEach(He), ce.value.delete(_)) : He(z(u));
      } else {
        const P = z(u);
        me([P], u), ce.value.set(_, [P]), Te([P], _, u);
      }
    }
    function He(u) {
      o("stock-removed", u);
    }
    async function Tt(u) {
      if (l.singleSelect) return Je(u);
      u.items.every((_) => m(_)) ? await ct(u) : await Je(u);
    }
    async function Je(u) {
      if (l.singleSelect) {
        o("single-pick", u.representative);
        return;
      }
      for (const g of u.items)
        m(g) || await ve(g);
    }
    async function ct(u) {
      for (const g of u.items)
        m(g) && await ve(g);
    }
    async function Lt(u, g) {
      await ve(u);
    }
    async function Pt(u) {
      const g = new Set(u), _ = new Set(I.value.map((P) => ne(P)));
      for (const P of I.value.filter((G) => !g.has(ne(G))))
        await ve(P);
      for (const P of u) {
        if (_.has(P)) continue;
        const G = l.stockOptions.find((V) => ne(V) === P) ?? await E(P);
        G && await ve(G);
      }
    }
    async function Mt(u) {
      const g = u.map((_) => I.value[_]).filter(Boolean);
      for (const _ of g) await ve(_);
    }
    function Rt() {
      for (const u of I.value) {
        const g = ne(u), _ = ce.value.get(g);
        _ ? _.forEach(He) : He(z(u));
      }
      ce.value.clear(), C(), ue.value = [], Z.value = !1;
    }
    function zt(u) {
      o("order-sample", u);
    }
    function At(u) {
      o("add-full-stock", u);
    }
    return s({
      applyFilter: pe,
      removeFilter: re,
      clearFilters: fe,
      clearSelection: C,
      selectedStock: I,
      filteredStock: H,
      getUniqueValues: Y,
      getFieldRange: U,
      // What is actually on screen, and the component's own selection path.
      // The guided tour picks the first card for a customer who has chosen
      // nothing yet, and it has to go through `toggleSelection` rather than
      // writing `selectedStock` — that handler owns the localStorage sync and
      // the `stock-added` emit the checkout flow is driven by.
      groupedStock: ze,
      toggleSelection: ve,
      // The material modal's size table (Ecommerce.vue).
      syncSelectionIds: Pt
    }), (u, g) => {
      const _ = Wt("Icon");
      return n(), a("section", {
        id: "stock-filter",
        class: "smartcut-content",
        "aria-label": p(y)("stockFilter.catalogue_aria")
      }, [
        Ae.value ? (n(), X(Xt("script"), {
          key: 0,
          type: "application/ld+json",
          innerHTML: Ae.value
        }, null, 8, ["innerHTML"])) : h("", !0),
        e.debug ? (n(), a("div", vo, [
          g[18] || (g[18] = f("div", { style: { "font-weight": "bold", color: "#ff0", "margin-bottom": "8px" } }, "StockFilter Debug", -1)),
          f("div", go, [
            g[9] || (g[9] = f("strong", { style: { color: "#0ff" } }, "savedSelections (localStorage 'stock-filter-selections'):", -1)),
            f("pre", ho, c(JSON.stringify(p(ue), null, 2)), 1)
          ]),
          f("div", po, [
            f("strong", bo, "selectedStock (" + c(p(I).length) + " items):", 1),
            (n(!0), a(j, null, ee(p(I), (P) => (n(), a("div", {
              key: p(ne)(P),
              style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "var(--radius-box)" }
            }, [
              f("div", null, [
                g[10] || (g[10] = f("span", { style: { color: "#ff0" } }, "getStockId:", -1)),
                de(" " + c(p(ne)(P)), 1)
              ]),
              f("div", null, [
                g[11] || (g[11] = f("span", { style: { color: "#ff0" } }, "db_id:", -1)),
                de(" " + c(P.db_id || "(none)"), 1)
              ]),
              f("div", null, [
                g[12] || (g[12] = f("span", { style: { color: "#ff0" } }, "code:", -1)),
                de(" " + c(P.code || "(none)"), 1)
              ]),
              f("div", null, [
                g[13] || (g[13] = f("span", { style: { color: "#ff0" } }, "material:", -1)),
                de(" " + c(P.material), 1)
              ]),
              f("div", null, [
                g[14] || (g[14] = f("span", { style: { color: "#ff0" } }, "name:", -1)),
                de(" " + c(P.name), 1)
              ]),
              f("div", null, [
                g[15] || (g[15] = f("span", { style: { color: "#ff0" } }, "l×w×t:", -1)),
                de(" " + c(P.l) + " × " + c(P.w) + " × " + c(P.t), 1)
              ]),
              f("div", null, [
                g[16] || (g[16] = f("span", { style: { color: "#ff0" } }, "variant:", -1)),
                de(" " + c(P.variant || "(none)"), 1)
              ])
            ]))), 128))
          ]),
          f("div", ko, [
            f("strong", yo, "materialStockMap (" + c(ce.value.size) + " entries):", 1),
            (n(!0), a(j, null, ee(ce.value, ([P, G]) => (n(), a("div", {
              key: P,
              style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "var(--radius-box)" }
            }, [
              f("div", null, [
                g[17] || (g[17] = f("span", { style: { color: "#ff0" } }, "key:", -1)),
                de(" " + c(P) + " → ", 1),
                f("span", _o, c(G.length) + " InputStock(s)", 1)
              ]),
              (n(!0), a(j, null, ee(G, (V, te) => (n(), a("div", {
                key: te,
                style: { "margin-left": "12px" }
              }, c(V.material) + " " + c(V.l) + "×" + c(V.w) + "×" + c(V.t) + " db_id=" + c(V.db_id || "(none)") + " code=" + c(V.code || "(none)"), 1))), 128))
            ]))), 128))
          ])
        ])) : h("", !0),
        e.config.enableSearch || e.config.sortOptions.length > 0 ? (n(), a("div", So, [
          e.config.enableSearch ? (n(), X($l, {
            key: 0,
            modelValue: p(b),
            "onUpdate:modelValue": g[0] || (g[0] = (P) => Ze(b) ? b.value = P : null)
          }, null, 8, ["modelValue"])) : h("", !0),
          e.config.sortOptions.length > 0 ? (n(), X(xl, {
            key: 1,
            "sort-by": p(A),
            "onUpdate:sortBy": g[1] || (g[1] = (P) => Ze(A) ? A.value = P : null),
            "sort-order": p(D),
            "onUpdate:sortOrder": g[2] || (g[2] = (P) => Ze(D) ? D.value = P : null),
            "available-fields": e.config.sortOptions
          }, null, 8, ["sort-by", "sort-order", "available-fields"])) : h("", !0)
        ])) : h("", !0),
        he.value.length > 0 || e.preAppliedChips.length > 0 ? (n(), X(Ua, {
          key: 3,
          "filter-configs": he.value,
          "active-filters": p(r),
          "get-unique-values": p(Y),
          "get-field-range": p(U),
          "get-filter-option-counts": p(_e),
          "pre-applied-chips": e.preAppliedChips,
          onApplyFilter: p(pe),
          onRemoveFilter: p(re),
          onClearFilters: p(fe)
        }, null, 8, ["filter-configs", "active-filters", "get-unique-values", "get-field-range", "get-filter-option-counts", "pre-applied-chips", "onApplyFilter", "onRemoveFilter", "onClearFilters"])) : h("", !0),
        ge(fo, {
          "total-results": Ke.value,
          "display-mode": p(N),
          loading: R.value,
          "has-active-filters": p(r).length > 0,
          "current-page": Xe.value,
          "total-pages": qe.value,
          "visible-columns": ke.value,
          "onUpdate:displayMode": g[4] || (g[4] = (P) => N.value = P),
          "onUpdate:columns": g[5] || (g[5] = (P) => x.value = P),
          onClearFilters: p(fe),
          onGoToPage: d
        }, {
          default: Ue(() => [
            (n(!0), a(j, null, ee(ze.value, (P, G) => (n(), X(zs, {
              key: P.groupKey,
              "is-first-result": G === 0,
              stock: P.representative,
              "is-selected": p(m)(P.representative),
              "display-label": Le.value.get(p(ne)(P.representative)),
              "format-price": e.formatPrice,
              "button-color": e.colors.button,
              "button-text-color": e.colors.buttonText,
              locale: e.locale,
              tax: e.tax,
              "display-mode": p(N),
              "unit-system": e.unitSystem,
              "visible-columns": ke.value,
              "api-url": e.serverPagination?.apiUrl,
              "detail-href": e.detailHrefFor?.(P.representative),
              "allow-full-stock-purchase": e.config.allowFullStockPurchase,
              group: P.items.length > 1 ? P : void 0,
              "selected-thicknesses": P.items.length > 1 ? Ce(P) : void 0,
              "filtered-out-thicknesses": P.items.length > 1 ? p(Be)(P) : void 0,
              onToggleSelection: ve,
              onToggleGroup: Tt,
              onSelectGroup: Je,
              onDeselectGroup: ct,
              onToggleThickness: Lt,
              onOpenDetail: g[3] || (g[3] = (V) => u.$emit("open-detail", V)),
              onOrderSample: zt,
              onAddFullStock: At
            }, null, 8, ["is-first-result", "stock", "is-selected", "display-label", "format-price", "button-color", "button-text-color", "locale", "tax", "display-mode", "unit-system", "visible-columns", "api-url", "detail-href", "allow-full-stock-purchase", "group", "selected-thicknesses", "filtered-out-thicknesses"]))), 128))
          ]),
          _: 1
        }, 8, ["total-results", "display-mode", "loading", "has-active-filters", "current-page", "total-pages", "visible-columns", "onClearFilters"]),
        ge(Jt, { name: "selection-bar" }, {
          default: Ue(() => [
            l.showSelectionBar && p(I).length > 0 ? (n(), a("div", $o, [
              f("div", xo, [
                f("span", wo, c(p(y)("stockFilter.selected_materials", { count: p(I).length })), 1),
                f("button", {
                  type: "button",
                  class: "c-btn c-btn--sm",
                  style: se(Fe.value),
                  onClick: g[6] || (g[6] = (P) => Z.value = !Z.value)
                }, [
                  f("span", Co, c(Z.value ? p(y)("stockFilter.show_all") : p(y)("stockFilter.show_selected")), 1),
                  f("span", Fo, c(Z.value ? p(y)("stockFilter.show_all_short") : p(y)("stockFilter.show_selected_short")), 1)
                ], 4),
                f("button", {
                  type: "button",
                  class: "c-btn c-btn--sm c-btn--delete selection-bar__clear",
                  style: se(Me.value),
                  "aria-label": p(y)("stockFilter.clear"),
                  title: p(y)("stockFilter.clear"),
                  onClick: Rt
                }, [
                  ge(_, {
                    icon: ["fass", "trash"],
                    "aria-hidden": "true"
                  }),
                  f("span", Lo, c(p(y)("stockFilter.clear")), 1)
                ], 12, To)
              ]),
              p(We) ? (n(), X(ua, {
                key: 0,
                class: "selection-bar__materials",
                variant: "bar",
                "allow-empty": "",
                materials: p(I),
                onRemove: Mt
              }, null, 8, ["materials"])) : h("", !0),
              f("button", {
                type: "button",
                class: Q(["c-btn c-btn--md selection-bar__confirm", { "selection-bar__confirm--shake": ye.value }]),
                "data-tour": "catalogue-create-cutlist",
                style: se(Fe.value),
                onAnimationend: g[7] || (g[7] = (P) => ye.value = !1),
                onClick: g[8] || (g[8] = (P) => o("selection-confirmed", p(I)))
              }, c(p(y)("stockFilter.create_cut_list")), 39)
            ])) : h("", !0)
          ]),
          _: 1
        })
      ], 8, mo);
    };
  }
});
export {
  Bo as default
};
