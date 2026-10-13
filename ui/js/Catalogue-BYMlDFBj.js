/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { x as b, W as Ot, j as oe, o as n, c as a, F as j, e as ee, b as h, d as m, m as ve, u as k, t as c, k as ce, i as J, p as Ae, s as G, f as Q, w as le, n as ae, g as et, X as Dt, Y as Nt, A as Ee, h as fe, Z as bt, _ as Ut, l as yt, z as Et, q as Bt, K as Kt, I as qt, a as Ht, Q as Vt, $ as Gt, r as jt, H as Qt, a0 as Ye, a1 as Wt } from "./vendor-vue-D2NeXQ69.js";
import { S as Xt, _ as Jt, L as at, N as Yt, O as dt, c as _t, P as tt, Q as Zt, R as el, e as tl, T as ll, U as nl, u as sl } from "./EcommerceCalculator-8t8wG_Ew.js";
import { c as al, t as y, a as ol } from "./i18n-PbSHxUgF.js";
import { S as St, g as se, u as il } from "./Vanilla-BDQlbFKw.js";
import { b as rl } from "./NestingShape-CPEuq32f.js";
import { t as Be, u as cl, b as ul, e as dl, f as fl, d as $t } from "./pricing-discount-BNSjZsen.js";
import { Icon as lt } from "./index-C9a6opAI.js";
import { _ as re } from "./Launch-BVPT4LZt.js";
import { b as ml, o as vl, f as gl, s as hl } from "./vendor-floating-ui-D9lzk19Y.js";
import { C as kl, a as pl } from "./CatalogueSort-Cb1j4X53.js";
const qe = "search", nt = /* @__PURE__ */ new Set([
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
function ft(e, s) {
  if (e instanceof URLSearchParams) return e.get(s);
  const t = e?.[s];
  return t == null ? null : Array.isArray(t) ? t[0] ?? null : String(t);
}
function bl(e) {
  return e instanceof URLSearchParams ? [.../* @__PURE__ */ new Set([...e.keys()])] : Object.keys(e ?? {});
}
function yl(e) {
  const s = /^(-?[\d.]*)-(-?[\d.]*)$/.exec(e.trim());
  if (!s) return null;
  const t = s[1] === "" ? void 0 : Number(s[1]), l = s[2] === "" ? void 0 : Number(s[2]);
  return t !== void 0 && !Number.isFinite(t) || l !== void 0 && !Number.isFinite(l) || t === void 0 && l === void 0 ? null : {
    ...t !== void 0 && { min: t },
    ...l !== void 0 && { max: l }
  };
}
function _l(e, s) {
  if (s === "multiselect") {
    const l = e.split(",").map((o) => o.trim()).filter(Boolean);
    return l.length ? l : null;
  }
  if (s === "range") return yl(e);
  if (s === "boolean") {
    const l = e.trim().toLowerCase();
    return l === "true" || l === "1" || l === "yes" ? !0 : null;
  }
  const t = e.trim();
  return t === "" ? null : t;
}
function Sl(e, s) {
  const t = { activeFilters: [], searchQuery: "" };
  if (!e) return t;
  const l = new Map((s ?? []).map((w) => [w.field, w])), o = [];
  for (const w of bl(e)) {
    if (w === qe || nt.has(w)) continue;
    const L = l.get(w);
    if (!L) continue;
    const C = ft(e, w);
    if (C == null) continue;
    const F = _l(C, L.type);
    F != null && o.push({ field: L.field, value: F, type: L.type });
  }
  const r = ft(e, qe);
  return { activeFilters: o, searchQuery: r ? String(r).trim() : "" };
}
function $l(e, s, t) {
  const l = {};
  for (const r of t ?? [])
    nt.has(r.field) || (l[r.field] = void 0);
  l[qe] = void 0;
  for (const r of e ?? []) {
    if (nt.has(r.field)) continue;
    const w = xl(r);
    w != null && (l[r.field] = w);
  }
  const o = (s || "").trim();
  return o && (l[qe] = o), l;
}
function xl(e) {
  const { value: s, type: t } = e;
  if (s == null) return null;
  if (t === "multiselect") {
    const o = (Array.isArray(s) ? s : [s]).map(String).filter(Boolean);
    return o.length ? o.join(",") : null;
  }
  if (t === "range") {
    const { min: o, max: r } = s ?? {};
    return o == null && r == null ? null : `${o ?? ""}-${r ?? ""}`;
  }
  if (t === "boolean") return s ? "true" : null;
  const l = String(s).trim();
  return l === "" ? null : l;
}
const wl = 5e3, Ke = /* @__PURE__ */ new Map(), Cl = /[-_]\d+(?:_\d+)?x\d+(?:_\d+)?$/;
function Fl(e) {
  if (!e) return e;
  const s = Ke.get(e);
  if (s !== void 0) return s;
  const t = e.replace(Cl, "");
  return Ke.size >= wl && Ke.clear(), Ke.set(e, t), t;
}
const Tl = [" ", "-", "_"], Pl = [" ", ",", "_", "-"], Ll = 2;
function Ml(e) {
  const s = e.t == null ? "" : String(e.t);
  return [
    s,
    ...Pl.map((t) => s.replaceAll(".", t)),
    e.w == null ? "" : String(e.w),
    e.l == null ? "" : String(e.l)
  ];
}
function zl(e, s) {
  const t = e.length, l = s.length;
  return l === 0 || t <= l || e.slice(t - l) !== s ? e : Tl.includes(e[t - l - 1]) ? e.slice(0, t - l - 1) : e;
}
function Rl(e, s) {
  if (!e) return e;
  const t = Ml(s);
  let l = e;
  for (let o = 0; o < Ll; o++)
    for (const r of t) l = zl(l, r);
  return l;
}
const Il = [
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
function Al(e, s) {
  const t = typeof s.t == "number" ? s.t : Number(s.t);
  return Rl(Fl(e), { l: s.l, w: s.w, t: Number.isFinite(t) ? t : null });
}
function Ol(e) {
  const s = Il.map((t) => {
    const l = e[t];
    return l != null ? String(l) : "";
  });
  return s.push(e.variant ? Al(e.code ?? "", e) : ""), s.join("");
}
function Dl(e) {
  const s = [Ol(e)], t = e.extras;
  if (t)
    for (const l of Xt)
      s.push(t[l] ? "1" : "0");
  else
    s.push("0000");
  return s.join("");
}
function st(e) {
  return e.length > 0 && e[0].thicknessGroup ? Nl(e) : Ul(e);
}
function Nl(e) {
  const s = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), l = [];
  for (const r of e) {
    const w = r.thicknessGroup;
    if (!w) {
      const C = `__solo_${r.db_id || Math.random()}`;
      s.set(C, [r]), l.push(C);
      continue;
    }
    const L = w.groupKey;
    s.has(L) || (s.set(L, []), t.set(L, w), l.push(L)), s.get(L).push(r);
  }
  const o = [];
  for (const r of l) {
    const w = s.get(r);
    w.sort((C, F) => (C.t ?? 0) - (F.t ?? 0));
    const L = t.get(r);
    o.push({
      groupKey: r,
      items: w,
      thicknesses: L?.thicknesses || w.map((C) => C.t).filter((C) => C != null),
      dimensions: L?.dimensions || xt(w),
      representative: w[0],
      priceRange: L?.priceRange || null,
      weightRange: L?.weightRange || null
    });
  }
  return o;
}
function xt(e) {
  const s = /* @__PURE__ */ new Set(), t = [];
  for (const l of e) {
    if (typeof l.l != "number" || typeof l.w != "number") continue;
    const o = `${l.l}x${l.w}`;
    s.has(o) || (s.add(o), t.push({ l: l.l, w: l.w }));
  }
  return t;
}
function Ul(e) {
  const s = /* @__PURE__ */ new Map(), t = [];
  for (const o of e) {
    if (o.t == null) {
      const w = `__solo_${o.db_id || Math.random()}`;
      s.set(w, [o]), t.push(w);
      continue;
    }
    const r = Dl(o);
    s.has(r) || (s.set(r, []), t.push(r)), s.get(r).push(o);
  }
  const l = [];
  for (const o of t) {
    const r = s.get(o);
    r.sort((d, p) => (d.t ?? 0) - (p.t ?? 0));
    const w = [...new Set(r.map((d) => d.t).filter((d) => d != null))].sort((d, p) => d - p), L = r.map((d) => d.cost).filter((d) => d != null && d > 0);
    let C = null;
    if (L.length > 1) {
      const d = Math.min(...L), p = Math.max(...L);
      d !== p && (C = { min: d, max: p });
    }
    const F = r.map((d) => d.weight).filter((d) => d != null && d > 0);
    let P = null;
    if (F.length > 1) {
      const d = Math.min(...F), p = Math.max(...F);
      d !== p && (P = { min: d, max: p });
    }
    l.push({
      groupKey: o,
      items: r,
      thicknesses: w,
      dimensions: xt(r),
      representative: r[0],
      priceRange: C,
      weightRange: P
    });
  }
  return l;
}
function mt(e, s) {
  const t = s.find((o) => o.field === "t");
  if (!t) return !1;
  const l = t.value;
  return Array.isArray(l) ? !l.some((o) => Number(o) === e) : l != null ? Number(l) !== e : !1;
}
function El(e, s) {
  const t = b(() => st(e.value));
  function l(C, F) {
    return C.items.find((P) => P.t === F);
  }
  function o(C, F, P, d) {
    return C.items.find((p) => p.l === F && p.w === P && p.t === d);
  }
  function r(C, F, P) {
    const d = /* @__PURE__ */ new Set();
    for (const p of C.items)
      p.l === F && p.w === P && typeof p.t == "number" && d.add(p.t);
    return [...d].sort((p, I) => p - I);
  }
  function w(C, F) {
    const P = /* @__PURE__ */ new Set(), d = [];
    for (const p of C.items) {
      if (p.t !== F || typeof p.l != "number" || typeof p.w != "number") continue;
      const I = `${p.l}x${p.w}`;
      P.has(I) || (P.add(I), d.push({ l: p.l, w: p.w }));
    }
    return d;
  }
  function L(C) {
    const F = /* @__PURE__ */ new Set();
    for (const P of C.thicknesses)
      mt(P, s.value) && F.add(P);
    return F;
  }
  return {
    groupedStock: t,
    getItemForThickness: l,
    getItemForCombo: o,
    getThicknessesForDimension: r,
    getDimensionsForThickness: w,
    getFilteredOutThicknesses: L,
    isThicknessFilteredOut: mt
  };
}
const Bl = { length: 1, area: 2, weight: 2, density: 1 }, Kl = 2;
function ql(e) {
  return typeof e == "number" ? Number.isFinite(e) : e.trim() !== "" && Number.isFinite(Number(e));
}
function Hl(e) {
  const s = () => Ot(e) ?? "metric";
  function t(p) {
    return al(cl(p, s()));
  }
  function l(p, I, N) {
    return N.numberFormat ? rl({ v: p, nf: N.numberFormat, dp: I ?? 2, fr: N.fractionRoundTo ?? 0 }) : I == null ? String(p) : p.toFixed(I);
  }
  function o(p, I, N, E, Y = Bl[p]) {
    const V = s();
    if (!ql(I)) return String(I);
    const R = N(Number(I), V);
    if (V === "metric" && E.dp == null && !E.numberFormat)
      return R === Number(I) ? String(I) : String(R);
    const O = E.dp ?? (V === "imperial" ? Y : void 0);
    return l(R, O, E);
  }
  function r(p, I, N) {
    return N === !1 ? p : `${p} ${t(I)}`;
  }
  function w(p, I = {}) {
    return r(o("length", p, Be, I), "length", I.unit);
  }
  function L(p, I = {}) {
    return r(o("area", p, ul, I), "area", I.unit);
  }
  function C(p, I = {}) {
    return r(o("weight", p, dl, I), "weight", I.unit);
  }
  function F(p, I = {}) {
    return r(o("density", p, fl, I), "density", I.unit);
  }
  function P(p, I, N, E = {}) {
    const Y = [
      o("length", p, Be, E),
      o("length", I, Be, E)
    ];
    N != null && N !== "" && Y.push(o("length", N, Be, E, Kl));
    const V = Y.join(" × "), R = E.unit ?? !0, O = R === "imperial" ? s() === "imperial" : R;
    return r(V, "length", O);
  }
  function d(p, I = {}) {
    return `${I.dp == null ? String(p) : p.toFixed(I.dp)}%`;
  }
  return {
    unitSystem: s,
    formatLength: w,
    formatArea: L,
    formatWeight: C,
    formatDensity: F,
    formatDimensions: P,
    formatPercent: d
  };
}
const Vl = {
  key: 0,
  class: "supplier-links"
}, Gl = ["href"], jl = /* @__PURE__ */ oe({
  __name: "SupplierLinks",
  props: {
    links: { default: () => [] }
  },
  setup(e, { expose: s }) {
    function t(l) {
      const o = (l.url || "").toLowerCase(), r = (l.label || "").toLowerCase();
      return /\.pdf(\?|$|#)/.test(o) || r.includes("pdf") ? "file-pdf" : /\/3d|\bviewer\b|visualization/.test(o) || r.includes("3d") || r.includes("viewer") ? "cube" : r.includes("spec") || r.includes("datasheet") ? "file-lines" : "arrow-up-right-from-square";
    }
    return s({ iconNameFor: t }), (l, o) => e.links.length ? (n(), a("ul", Vl, [
      (n(!0), a(j, null, ee(e.links, (r) => (n(), a("li", {
        key: r.url,
        class: "supplier-links__item"
      }, [
        m("a", {
          href: r.url,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "supplier-links__link"
        }, [
          ve(k(lt), {
            icon: ["fass", t(r)],
            class: "supplier-links__icon"
          }, null, 8, ["icon"]),
          m("span", null, c(r.label), 1)
        ], 8, Gl)
      ]))), 128))
    ])) : h("", !0);
  }
}), Ql = /* @__PURE__ */ re(jl, [["__scopeId", "data-v-71608431"]]), Wl = ["aria-label"], Xl = { key: 0 }, Jl = {
  key: 0,
  class: "bim-description"
}, Yl = {
  key: 1,
  class: "bim-empty"
}, Zl = { key: 1 }, en = { class: "bim-empty" }, tn = /* @__PURE__ */ oe({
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
    const s = e, t = G(!1), l = G(!1), o = G(null), r = () => typeof s.description == "string" && s.description.trim() !== "" || Array.isArray(s.urls) && s.urls.length > 0;
    let w = "";
    async function L() {
      if (!s.open) return;
      if (r()) {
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
      const C = `${s.catalogueKey}::${s.brandName}`;
      if (!(C === w && o.value)) {
        w = C, t.value = !0, l.value = !1, o.value = null;
        try {
          const P = `${s.apiUrl.endsWith("/") ? s.apiUrl : s.apiUrl + "/"}catalogues/${encodeURIComponent(s.catalogueKey)}/categories/${encodeURIComponent(s.brandName)}`, d = await fetch(P, { credentials: "include" });
          if (!d.ok) {
            l.value = !0;
            return;
          }
          o.value = await d.json();
        } catch {
          l.value = !0;
        } finally {
          t.value = !1;
        }
      }
    }
    return ce(
      () => [s.open, s.brandName, s.catalogueKey, s.description, s.urls],
      L,
      { immediate: !0, deep: !0 }
    ), (C, F) => (n(), J(Jt, {
      size: "sm",
      compact: !1,
      open: e.open,
      onClosed: F[2] || (F[2] = (P) => C.$emit("close"))
    }, {
      header: Ae(() => [
        m("div", null, [
          m("h3", null, c(e.brandName), 1),
          t.value ? (n(), J(at, {
            key: 0,
            size: "small",
            label: k(y)("ecommerce.common.loading_short"),
            class: "bim-sub"
          }, null, 8, ["label"])) : h("", !0)
        ]),
        m("button", {
          class: "bim-close",
          "aria-label": k(y)("ecommerce.common.close"),
          onClick: F[0] || (F[0] = (P) => C.$emit("close"))
        }, "×", 8, Wl)
      ]),
      footer: Ae(() => [
        m("button", {
          class: "c-btn",
          onClick: F[1] || (F[1] = (P) => C.$emit("close"))
        }, c(k(y)("actions.done")), 1)
      ]),
      default: Ae(() => [
        !t.value && !l.value && o.value ? (n(), a("div", Xl, [
          o.value.fullDescription ? (n(), a("p", Jl, c(o.value.fullDescription), 1)) : (n(), a("p", Yl, c(k(y)("ecommerce.brand.no_description")), 1)),
          ve(Ql, {
            links: o.value.urls || []
          }, null, 8, ["links"])
        ])) : !t.value && l.value ? (n(), a("div", Zl, [
          m("p", en, c(k(y)("ecommerce.brand.no_information")), 1)
        ])) : h("", !0)
      ]),
      _: 1
    }, 8, ["open"]));
  }
}), ln = /* @__PURE__ */ re(tn, [["__scopeId", "data-v-f635a092"]]), nn = { class: "extras-available" }, sn = { class: "extras-available__label" }, an = /* @__PURE__ */ oe({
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
    }, l = ["banding", "finish", "planing", "machining"], o = e, r = b(() => o.extras && typeof o.extras == "object" ? o.extras : {}), w = b(() => {
      const F = [];
      o.sampleEnabled && F.push({ key: "sample", label: y("stockFilter.samplesAvailable") });
      for (const P of l)
        r.value[P] && F.push({ key: P, label: y(t[P]) });
      return F;
    }), L = b(() => {
      const F = [];
      for (const [P, d] of Object.entries(r.value)) {
        if (!d) continue;
        const p = typeof d == "object" && d !== null && "name" in d ? d.name : void 0;
        F.push({ key: P, label: String(p || P) });
      }
      return F;
    }), C = b(() => o.variant === "badges" ? w.value.length > 0 : L.value.length > 0);
    return s({ hasAny: C, badgeEntries: w, lozengeEntries: L }), (F, P) => (n(), a("div", nn, [
      e.variant === "badges" ? (n(!0), a(j, { key: 0 }, ee(w.value, (d) => (n(), a("span", {
        key: d.key,
        class: Q(["c-badge", `extras-badge--${d.key}`])
      }, c(d.label), 3))), 128)) : (n(), a(j, { key: 1 }, [
        m("span", sn, c(k(y)("ecommerce.itemDetail.available")), 1),
        (n(!0), a(j, null, ee(L.value, (d) => (n(), a("span", {
          key: d.key,
          class: "c-loz c-loz--xs c-loz--pill"
        }, c(d.label), 1))), 128))
      ], 64))
    ]));
  }
}), on = /* @__PURE__ */ re(an, [["__scopeId", "data-v-64b559a9"]]), rn = {
  key: 0,
  class: "full-stock__options"
}, cn = { class: "full-stock__option" }, un = ["value"], dn = ["aria-label"], fn = ["disabled", "onClick"], mn = { class: "full-stock__qty-value" }, vn = ["onClick"], gn = { class: "full-stock__buy" }, hn = ["aria-label"], kn = ["disabled"], pn = { class: "full-stock__qty-value" }, bn = /* @__PURE__ */ oe({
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
    const t = e, l = s, o = G(1), r = G([]), w = G({}), L = G({}), C = b(
      () => Yt(t.stock, t.allowed) && t.stock?.cost != null && t.stock.cost > 0
    ), F = b(() => t.fullStockOptions ?? []);
    function P(R) {
      return w.value[R] ?? o.value;
    }
    function d(R, O) {
      w.value = { ...w.value, [R]: Math.max(1, Math.floor(O) || 1) }, L.value = { ...L.value, [R]: !0 };
    }
    function p(R) {
      d(R, P(R) + 1);
    }
    function I(R) {
      d(R, P(R) - 1);
    }
    const N = b(
      () => F.value.filter((R) => r.value.includes(R.id)).map((R) => ({ ...R, quantity: P(R.id) }))
    );
    function E() {
      o.value++;
    }
    function Y() {
      o.value = Math.max(1, o.value - 1);
    }
    ce(o, (R) => {
      for (const O of r.value)
        L.value[O] || (w.value = { ...w.value, [O]: R });
    });
    function V() {
      C.value && (l("add-full-stock", {
        quantity: Math.max(1, Math.floor(o.value)),
        options: N.value,
        unitPrice: t.unitPrice
      }), o.value = 1, r.value = [], w.value = {}, L.value = {});
    }
    return (R, O) => C.value ? (n(), a("div", {
      key: 0,
      class: Q(["stock-filter-card__full-stock", { "full-stock--inline": e.inline }]),
      onClick: O[1] || (O[1] = le(() => {
      }, ["stop"]))
    }, [
      F.value.length ? (n(), a("div", rn, [
        (n(!0), a(j, null, ee(F.value, (B) => (n(), a("div", {
          key: B.id,
          class: "full-stock__option-row"
        }, [
          m("label", cn, [
            et(m("input", {
              type: "checkbox",
              value: B.id,
              "onUpdate:modelValue": O[0] || (O[0] = (W) => r.value = W)
            }, null, 8, un), [
              [Dt, r.value]
            ]),
            m("span", null, c(B.label) + " (+" + c(e.formatPrice(B.price, e.locale)) + ")", 1)
          ]),
          r.value.includes(B.id) ? (n(), a("div", {
            key: 0,
            class: "full-stock__option-qty",
            role: "group",
            "aria-label": k(ol)("stockFilter.option_quantity", { label: B.label })
          }, [
            m("button", {
              type: "button",
              class: "full-stock__qty-btn",
              disabled: P(B.id) <= 1,
              onClick: le((W) => I(B.id), ["stop"])
            }, "−", 8, fn),
            m("span", mn, c(P(B.id)), 1),
            m("button", {
              type: "button",
              class: "full-stock__qty-btn",
              onClick: le((W) => p(B.id), ["stop"])
            }, "+", 8, vn)
          ], 8, dn)) : h("", !0)
        ]))), 128))
      ])) : h("", !0),
      m("div", gn, [
        m("div", {
          class: "full-stock__qty",
          role: "group",
          "aria-label": k(y)("stockFilter.quantity")
        }, [
          m("button", {
            type: "button",
            class: "full-stock__qty-btn",
            disabled: o.value <= 1,
            onClick: le(Y, ["stop"])
          }, "−", 8, kn),
          m("span", pn, c(o.value), 1),
          m("button", {
            type: "button",
            class: "full-stock__qty-btn",
            onClick: le(E, ["stop"])
          }, "+")
        ], 8, hn),
        m("button", {
          type: "button",
          class: "c-btn c-btn--sm full-stock__add",
          style: ae(e.buttonColor ? { backgroundColor: e.buttonColor, color: e.buttonTextColor || "#ffffff" } : void 0),
          onClick: le(V, ["stop"])
        }, c(o.value > 1 ? k(y)("stockFilter.add_full_sheets", { count: o.value }) : k(y)("stockFilter.add_full_sheet")), 5)
      ])
    ], 2)) : h("", !0);
  }
}), yn = /* @__PURE__ */ re(bn, [["__scopeId", "data-v-b99482d0"]]);
function _n(e, s, t = !1) {
  const l = t ? " [B]" : "";
  return s === "imperial" ? `${(e / 25.4).toFixed(2)}"${l}` : `${e}mm${l}`;
}
function wt(e) {
  const s = ["60px", "2fr"];
  return e.finish && s.push("1fr"), e.brand && s.push("1fr"), e.variant && s.push("1fr"), e.category && s.push("1fr"), e.grain && s.push("80px"), e.color && s.push("100px"), e.thickness && s.push("200px"), e.quantity && s.push("80px"), e.weight && s.push("80px"), e.price && s.push("100px"), s.push("50px"), { "grid-template-columns": s.join(" ") };
}
const Sn = ["src", "alt"], $n = ["src", "alt"], xn = ["title"], wn = /* @__PURE__ */ oe({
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
    const t = e, l = s, o = G(!1), r = G(!1), w = b(() => t.size !== "detail"), L = b(() => (!t.imageUrl || r.value) && !!t.colorHex), C = b(() => !!t.imageUrl && !r.value && !o.value), F = b(() => L.value ? { background: t.colorHex } : void 0);
    return ce(() => t.imageUrl, () => {
      o.value = !1, r.value = !1;
    }), ce(L, (P) => l("update:hexThumb", P), { immediate: !0 }), (P, d) => w.value ? (n(), a(j, { key: 0 }, [
      m("div", {
        class: Q(["media-block__placeholder", `media-block__placeholder--${e.size}`, e.placeholderClass, { "ec-skeleton": C.value }]),
        style: ae(F.value)
      }, null, 6),
      e.imageUrl && !r.value ? (n(), a("img", {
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
        onLoad: d[0] || (d[0] = (p) => o.value = !0),
        onError: d[1] || (d[1] = (p) => r.value = !0)
      }, null, 42, Sn)) : h("", !0)
    ], 64)) : (n(), a(j, { key: 1 }, [
      e.imageUrl && !r.value ? (n(), a("img", {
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
        onLoad: d[2] || (d[2] = (p) => o.value = !0),
        onError: d[3] || (d[3] = (p) => r.value = !0)
      }, null, 42, $n)) : e.colorHex ? (n(), a("div", {
        key: 1,
        class: Q(["media-block__swatch", `media-block__swatch--${e.size}`, e.swatchClass]),
        style: ae({ background: e.colorHex }),
        title: e.colorName || "",
        "aria-hidden": "true"
      }, null, 14, xn)) : h("", !0)
    ], 64));
  }
}), vt = /* @__PURE__ */ re(wn, [["__scopeId", "data-v-7cacdd03"]]);
function ot(e) {
  if (!e?.enabled || e.type === "none") return !1;
  const s = Number(e.rate);
  return Number.isFinite(s) && s > 0;
}
function it(e) {
  return e?.display === "inclusive";
}
function Ze(e, s) {
  if (e == null) return null;
  const t = Number(e);
  if (!Number.isFinite(t) || !ot(s)) return null;
  const l = 1 + Number(s.rate) / 100;
  return l <= 0 ? null : it(s) ? t / l : t * l;
}
function gt(e, s = "Tax") {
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
function Cn(e) {
  return it(e) ? "exclusive" : "inclusive";
}
function Fn(e) {
  return !!e?.showBothPrices && ot(e);
}
const Tn = {
  key: 0,
  class: "price__value"
}, Pn = {
  key: 0,
  class: "price__original"
}, Ln = {
  key: 1,
  class: "c-loz c-loz--sm c-loz--pill c-loz--solid c-loz--danger price__badge"
}, Mn = {
  key: 2,
  class: "price__tax-basis"
}, zn = {
  key: 3,
  class: "price__counterpart"
}, Rn = /* @__PURE__ */ oe({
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
    const t = e, l = b(() => typeof t.discount == "number" && t.discount > 0), o = b(() => t.cost ? $t(t.cost, t.discount) : 0), r = b(() => t.cost ? t.formatPrice(t.cost, t.locale) : "N/A"), w = b(() => t.cost ? t.formatPrice(o.value, t.locale) : "N/A"), L = (p) => p.replace(/^\D+/, "").replace(/\D+$/, ""), C = (p, I) => `${t.formatPrice(p, t.locale)} – ${L(t.formatPrice(I, t.locale))}`, F = b(() => {
      const p = t.priceRange;
      return p ? C(p.min, p.max) : "";
    }), P = b(() => {
      if (!ot(t.tax)) return "";
      const p = gt(t.tax, y("ecommerce.pricing.tax_generic"));
      return it(t.tax) ? y("ecommerce.pricing.incl_tax", { tax: p }) : y("ecommerce.pricing.excl_tax", { tax: p });
    }), d = b(() => {
      if (!Fn(t.tax)) return "";
      const p = gt(t.tax, y("ecommerce.pricing.tax_generic")), I = Cn(t.tax) === "inclusive" ? y("ecommerce.pricing.incl_tax", { tax: p }) : y("ecommerce.pricing.excl_tax", { tax: p }), N = t.priceRange;
      if (N) {
        const Y = Ze(N.min, t.tax), V = Ze(N.max, t.tax);
        return Y === null || V === null ? "" : `${C(Y, V)} ${I}`;
      }
      if (!t.cost) return "";
      const E = Ze(o.value, t.tax);
      return E === null ? "" : `${t.formatPrice(E, t.locale)} ${I}`;
    });
    return s({
      hasDiscount: l,
      discountedPrice: o,
      formattedPrice: w,
      formattedOriginalPrice: r,
      rangeLabel: F,
      taxBasisLabel: P,
      counterpartLabel: d
    }), (p, I) => (n(), a("div", null, [
      F.value ? (n(), a("span", Tn, c(F.value), 1)) : e.cost ? (n(), a(j, { key: 1 }, [
        l.value ? (n(), a("span", Pn, c(r.value), 1)) : h("", !0),
        m("span", {
          class: Q(["price__value", { price__discounted: l.value }])
        }, c(w.value), 3),
        l.value ? (n(), a("span", Ln, "-" + c(e.discount) + "%", 1)) : h("", !0)
      ], 64)) : h("", !0),
      P.value ? (n(), a("span", Mn, c(P.value), 1)) : h("", !0),
      d.value ? (n(), a("span", zn, c(d.value), 1)) : h("", !0)
    ]));
  }
}), ht = /* @__PURE__ */ re(Rn, [["__scopeId", "data-v-a6bd0fac"]]), In = /* @__PURE__ */ oe({
  __name: "SampleButton",
  props: {
    sample: {},
    formatPrice: {},
    locale: { default: "en-US" }
  },
  emits: ["order-sample"],
  setup(e) {
    const s = e, t = b(() => {
      const l = s.sample;
      return l?.enabled ? l.price && l.price > 0 ? `${y("stockFilter.orderSample")} (${s.formatPrice(l.price, s.locale)})` : y("stockFilter.freeSample") : "";
    });
    return (l, o) => e.sample?.enabled ? (n(), a("button", {
      key: 0,
      type: "button",
      class: "c-btn c-btn--sm c-btn--white",
      onClick: o[0] || (o[0] = le((r) => l.$emit("order-sample"), ["stop"]))
    }, c(t.value), 1)) : h("", !0);
  }
}), An = /* @__PURE__ */ re(In, [["__scopeId", "data-v-c7dfeaa5"]]), On = { class: "c-loz-group" }, Dn = ["disabled", "aria-pressed", "onClick"], Nn = /* @__PURE__ */ oe({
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
    const t = e, l = s, o = (F) => t.selected?.has(F) ?? !1, r = (F) => t.disabled?.has(F) ?? !1, w = () => t.buttonColor || "#0e7fa6", L = () => t.buttonTextColor || "#ffffff", C = (F) => {
      const P = { "--loz-custom-color": w(), "--loz-custom-text": L() };
      return o(F) ? {
        ...P,
        "--loz-bg": "var(--surface-selected, #047857)",
        "--loz-color": "var(--surface-selected-ink, #ffffff)",
        "--loz-border-color": "var(--surface-selected, #047857)"
      } : r(F) ? P : {
        ...P,
        "--loz-bg": w(),
        "--loz-color": L(),
        "--loz-border-color": w()
      };
    };
    return (F, P) => (n(), a("div", On, [
      (n(!0), a(j, null, ee(e.thicknesses, (d) => (n(), a("button", {
        key: d,
        type: "button",
        class: Q(["c-loz c-loz--pill c-loz--clickable c-loz--custom", [`c-loz--${e.size}`, {
          "c-loz--solid": !o(d) && !r(d),
          active: o(d)
        }]]),
        style: ae(C(d)),
        disabled: r(d),
        "aria-pressed": o(d),
        onClick: (p) => l("toggle", d, p)
      }, c(e.label(d)), 15, Dn))), 128))
    ]));
  }
}), kt = /* @__PURE__ */ re(Nn, [["__scopeId", "data-v-575a01a1"]]), Un = ["data-tour", "onKeydown"], En = { class: "stock-filter-row__thumb" }, Bn = { class: "stock-filter-row__material" }, Kn = { class: "stock-filter-row__name" }, qn = {
  key: 0,
  class: "stock-filter-row__code"
}, Hn = ["href"], Vn = {
  key: 0,
  class: "stock-filter-row__cell"
}, Gn = {
  key: 1,
  class: "stock-filter-row__cell"
}, jn = {
  key: 2,
  class: "stock-filter-row__cell"
}, Qn = {
  key: 3,
  class: "stock-filter-row__cell"
}, Wn = {
  key: 4,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, Xn = {
  key: 5,
  class: "stock-filter-row__color"
}, Jn = { key: 1 }, Yn = {
  key: 6,
  class: "stock-filter-row__thickness"
}, Zn = {
  key: 1,
  class: "c-loz-group c-loz-group--tight"
}, es = {
  key: 7,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, ts = {
  key: 8,
  class: "stock-filter-row__weight"
}, ls = { class: "stock-filter-row__action" }, ns = ["disabled"], ss = ["data-tour", "onKeydown"], as = { class: "stock-filter-card__image-wrapper" }, os = {
  key: 0,
  class: "c-badge stock-filter-card__badge--brand"
}, is = {
  key: 1,
  class: "c-badge stock-filter-card__badge--thickness"
}, rs = {
  key: 2,
  class: "c-badge stock-filter-card__badge--thickness"
}, cs = { class: "stock-filter-card__content" }, us = { class: "stock-filter-card__title" }, ds = {
  key: 0,
  class: "stock-filter-card__code"
}, fs = {
  key: 1,
  class: "stock-filter-card__specs-inline"
}, ms = {
  key: 2,
  class: "stock-filter-card__quality-chips"
}, vs = {
  key: 0,
  class: "qc-chip"
}, gs = ["title"], hs = ["title"], ks = ["href"], ps = {
  key: 5,
  class: "stock-filter-card__spec-badges"
}, bs = ["title"], ys = {
  key: 6,
  class: "stock-filter-card__dimensions"
}, _s = ["title"], Ss = { class: "stock-filter-card__footer" }, $s = { class: "stock-filter-card__actions" }, xs = ["disabled"], ws = {
  key: 1,
  class: "stock-filter-card__sample"
}, Cs = /* @__PURE__ */ oe({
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
    const t = e, l = s, o = G(!1);
    function r(f) {
      f.metaKey || f.ctrlKey || f.shiftKey || f.altKey || f.button !== 0 || (f.preventDefault(), l("open-detail", t.stock));
    }
    const w = b(() => t.stock._catalogueKey), L = b(() => dt(t.stock)), C = b(() => L.value.brand || L.value.variant || L.value.material || ""), F = b(() => t.stock._hasDetailContent === !0), P = b(() => (t.stock.description || "").trim() || void 0), d = b(() => {
      const f = t.stock.urls;
      return Array.isArray(f) ? f.filter((z) => z && typeof z.url == "string" && z.url.trim()).map((z) => ({ label: String(z.label || z.url), url: String(z.url) })) : [];
    }), p = b(() => !!P.value || d.value.length > 0), I = b(() => t.stock._source === "library"), N = (f) => {
      const z = dt(f), K = Array.isArray(f?.urls) ? f.urls.filter((U) => U && typeof U.url == "string" && U.url.trim()).map((U) => `${U.label || U.url}|${U.url}`) : [];
      return JSON.stringify([
        (f?.description || "").trim(),
        K,
        f?._catalogueKey || "",
        f?._hasDetailContent === !0,
        z.brand || z.variant || z.material || ""
      ]);
    }, E = b(() => {
      const f = t.group?.items;
      if (!f || f.length < 2) return !0;
      const z = N(f[0]);
      return f.every((K) => N(K) === z);
    }), Y = b(() => D.value && !E.value ? !1 : p.value || I.value && F.value && !!C.value && !!w.value && !!t.apiUrl), V = b(() => t.stock.available !== !1), R = b(() => t.isDisabled), O = b(() => {
      const f = t.stock.color;
      return f && typeof f == "object" && "hex" in f && f.hex ? String(f.hex) : t.stock.colorHex || "";
    }), B = b(() => {
      const f = t.stock.color;
      return typeof f == "string" ? f : f && typeof f == "object" && "name" in f ? String(f.name || "") : "";
    }), W = G(!t.stock.imageUrl && !!O.value), ke = b(() => O.value ? _t(O.value) : "#fff"), ie = b(() => {
      if (!t.stock.grain) return "";
      switch (t.stock.grain) {
        case "l":
          return y("fields.grain.length");
        case "w":
          return y("fields.grain.width");
        default:
          return "";
      }
    }), ge = b(() => {
      if (!ie.value) return "";
      const f = y("fields.grain");
      return `${f.charAt(0).toUpperCase()}${f.slice(1)}: ${ie.value}`;
    }), x = b(() => {
      const f = [], z = /* @__PURE__ */ new Set(), K = (ne) => {
        if (ne == null) return;
        const de = String(ne).trim();
        if (!de) return;
        const Ue = de.toLowerCase();
        z.has(Ue) || (z.add(Ue), f.push(de));
      }, U = Se.value.toLowerCase(), $e = (ne) => {
        if (ne == null) return;
        const de = String(ne).trim();
        !de || U.includes(de.toLowerCase()) || K(de);
      };
      return $e(L.value.variant), Pe.value && $e(Pe.value), f;
    }), S = b(() => {
      const f = [], z = (L.value.material || "").trim(), K = (t.stock.category || "").trim();
      return z && f.push({ kind: "material", label: z }), K && K.toLowerCase() !== z.toLowerCase() && f.push({ kind: "category", label: K }), f;
    }), { formatDimensions: M, formatLength: v } = Hl(() => t.unitSystem);
    function $(f, z) {
      return M(f, z, void 0, { unit: "imperial" });
    }
    const i = b(() => (t.group?.dimensions?.length ? t.group.dimensions : t.stock.l && t.stock.w ? [{ l: t.stock.l, w: t.stock.w }] : []).map((z) => $(z.l, z.w))), A = b(() => {
      if (t.stock.t == null) return "";
      const f = He.value ? " [B]" : "";
      return `${v(t.stock.t, { dp: t.unitSystem === "imperial" ? 2 : void 0 })}${f}`;
    }), Z = b(() => {
      const f = t.stock.extras;
      return f ? !!(f.banding || f.finish || f.planing || f.machining) : !1;
    }), D = b(() => t.group && t.group.items.length > 1), ue = b(() => {
      if (!D.value || !t.selectedThicknesses) return !1;
      const f = t.selectedThicknesses.size;
      return f > 0 && f < t.group.thicknesses.length;
    }), xe = b(() => !D.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size === t.group.thicknesses.length), ye = b(() => !D.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size > 0);
    function Oe(f) {
      return (t.group?.items ?? [t.stock]).some(
        (K) => K?.t === f && !!tt(K)
      );
    }
    const He = b(() => (t.group?.items ?? [t.stock]).some(
      (z) => !!tt(z)
    )), X = (f) => _n(f, t.unitSystem, Oe(f)), he = b(() => {
      if (!D.value || !t.group) return null;
      const f = t.selectedThicknesses;
      return !f || f.size === 0 ? null : t.group.items.filter((z) => z.t != null && f.has(z.t));
    }), me = b(() => he.value?.map((f) => f.cost).filter((f) => f != null && f > 0) ?? null), Ce = b(() => {
      if (!D.value) return null;
      const f = me.value;
      if (f === null) return t.group?.priceRange ?? null;
      if (f.length < 2) return null;
      const z = Math.min(...f), K = Math.max(...f);
      return z === K ? null : { min: z, max: K };
    }), pe = b(() => {
      const f = he.value;
      return f ? f.find((z) => z.cost != null && z.cost > 0) ?? f[0] ?? t.stock : t.stock;
    }), Fe = b(() => pe.value.cost), Me = b(() => pe.value.discount), Te = b(() => he.value?.map((f) => f.weight).filter((f) => f != null && f > 0) ?? null), _e = b(() => {
      if (!D.value) return null;
      const f = Te.value;
      if (f === null) return t.group?.weightRange ?? null;
      if (f.length < 2) return null;
      const z = Math.min(...f), K = Math.max(...f);
      return z === K ? null : { min: z, max: K };
    }), Pe = b(() => {
      if (_e.value) return `${_e.value.min}–${_e.value.max}kg`;
      const f = D.value ? pe.value.weight : t.stock.weight;
      return f ? `${f}kg` : "";
    });
    function De(f, z) {
      if (z.stopPropagation(), t.filteredOutThicknesses?.has(f)) return;
      const K = t.group?.items.find((U) => U.t === f);
      K && l("toggle-thickness", K, f);
    }
    function Ve() {
      !V.value || R.value || (D.value && t.group ? l("toggle-group", t.group) : l("toggle-selection", t.stock));
    }
    function Le() {
      !V.value || R.value || (D.value && t.group ? ye.value ? l("deselect-group", t.group) : l("select-group", t.group) : l("toggle-selection", t.stock));
    }
    const Ne = b(() => {
      if (!t.group || t.group.thicknesses.length < 2) return "";
      const f = t.group.thicknesses[0], z = t.group.thicknesses[t.group.thicknesses.length - 1];
      return t.unitSystem === "imperial" ? `${(f / 25.4).toFixed(2)}" – ${(z / 25.4).toFixed(2)}"` : `${f} – ${z}mm`;
    }), Ge = b(() => wt(t.visibleColumns)), Se = b(() => t.displayLabel ? t.displayLabel : L.value.productLabel && L.value.productLabel !== "(unnamed)" ? L.value.productLabel : `${t.stock.material} ${t.stock.l}×${t.stock.w}`), we = b(() => (t.group?.thicknesses.length ?? 0) > 1 ? "" : L.value.code ?? ""), ze = b(() => we.value ? we.value.toLowerCase() !== Se.value.toLowerCase() : !1);
    function be() {
      Ve();
    }
    function je() {
      l("order-sample", t.stock);
    }
    const Qe = b(() => $t(t.stock.cost, t.stock.discount));
    function We(f) {
      l("add-full-stock", {
        stock: t.stock,
        quantity: f.quantity,
        options: f.options,
        unitPrice: f.unitPrice
      });
    }
    return (f, z) => {
      const K = Nt("tooltip");
      return n(), a(j, null, [
        e.displayMode === "list" ? et((n(), a("article", {
          key: 0,
          "data-tour": e.isFirstResult ? "catalogue-card" : void 0,
          class: Q(["stock-filter-row", {
            "stock-filter-row--selected": D.value ? xe.value : e.isSelected,
            "stock-filter-row--partial": ue.value,
            "stock-filter-row--unavailable": !V.value,
            "stock-filter-row--disabled": R.value
          }]),
          style: ae(Ge.value),
          role: "button",
          tabindex: "0",
          onClick: be,
          onKeydown: [
            Ee(be, ["enter"]),
            Ee(le(be, ["prevent"]), ["space"])
          ]
        }, [
          m("div", En, [
            ve(vt, {
              size: "row",
              "image-url": e.stock.imageUrl,
              "color-hex": O.value,
              "color-name": B.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-row__thumb-placeholder",
              "image-class": "stock-filter-row__thumb-img",
              "image-loaded-class": "stock-filter-row__thumb-img--loaded",
              "onUpdate:hexThumb": z[0] || (z[0] = (U) => W.value = U)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"])
          ]),
          m("div", Bn, [
            m("h3", Kn, c(Se.value), 1),
            ze.value ? (n(), a("span", qn, c(we.value), 1)) : h("", !0),
            e.detailHref ? (n(), a("a", {
              key: 1,
              href: e.detailHref,
              class: "stock-filter-card__detail-trigger stock-filter-row__details",
              onClick: le(r, ["stop"])
            }, c(k(y)("stockFilter.details")), 9, Hn)) : h("", !0)
          ]),
          e.visibleColumns.finish ? (n(), a("div", Vn, c(e.stock.finish || ""), 1)) : h("", !0),
          e.visibleColumns.brand ? (n(), a("div", Gn, c(e.stock.brand || ""), 1)) : h("", !0),
          e.visibleColumns.variant ? (n(), a("div", jn, c(e.stock.variant || ""), 1)) : h("", !0),
          e.visibleColumns.category ? (n(), a("div", Qn, c(e.stock.category || ""), 1)) : h("", !0),
          e.visibleColumns.grain ? (n(), a("div", Wn, c(ie.value), 1)) : h("", !0),
          e.visibleColumns.color ? (n(), a("div", Xn, [
            O.value ? (n(), a("span", {
              key: 0,
              class: "color-swatch color-swatch--sm",
              style: ae({ backgroundColor: O.value })
            }, null, 4)) : h("", !0),
            B.value ? (n(), a("span", Jn, c(B.value), 1)) : h("", !0)
          ])) : h("", !0),
          e.visibleColumns.thickness ? (n(), a("div", Yn, [
            D.value ? (n(), J(kt, {
              key: 0,
              class: "c-loz-group--tight",
              size: "sm",
              thicknesses: e.group.thicknesses,
              selected: e.selectedThicknesses,
              disabled: e.filteredOutThicknesses,
              label: X,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onToggle: De
            }, null, 8, ["thicknesses", "selected", "disabled", "button-color", "button-text-color"])) : e.stock.t != null ? (n(), a("div", Zn, [
              m("span", {
                class: "c-loz c-loz--sm c-loz--pill c-loz--custom c-loz--solid",
                style: ae({
                  "--loz-custom-color": e.buttonColor,
                  "--loz-custom-text": e.buttonTextColor,
                  "--loz-bg": e.buttonColor,
                  "--loz-color": e.buttonTextColor,
                  "--loz-border-color": e.buttonColor
                })
              }, c(X(Number(e.stock.t))), 5)
            ])) : h("", !0)
          ])) : h("", !0),
          e.visibleColumns.quantity ? (n(), a("div", es, c(e.stock.unlimitedQuantity ? k(y)("stockFilter.inStock") : e.stock.q), 1)) : h("", !0),
          e.visibleColumns.weight ? (n(), a("div", ts, c(Pe.value), 1)) : h("", !0),
          e.visibleColumns.price ? (n(), J(ht, {
            key: 9,
            class: "stock-filter-row__price",
            cost: e.stock.cost,
            discount: e.stock.discount,
            "format-price": e.formatPrice,
            locale: e.locale,
            tax: e.tax
          }, null, 8, ["cost", "discount", "format-price", "locale", "tax"])) : h("", !0),
          m("div", ls, [
            m("button", {
              type: "button",
              class: Q(["c-btn", { "c-btn--delete": D.value ? ye.value : e.isSelected }]),
              disabled: !V.value || R.value,
              onClick: le(Le, ["stop"])
            }, c((D.value ? ye.value : e.isSelected) ? "−" : "+"), 11, ns)
          ])
        ], 46, Un)), [
          [K, R.value && e.disabledReason ? e.disabledReason : ""]
        ]) : et((n(), a("article", {
          key: 1,
          "data-tour": e.isFirstResult ? "catalogue-card" : void 0,
          class: Q(["stock-filter-card", {
            "stock-filter-card--selected": D.value ? xe.value : e.isSelected,
            "stock-filter-card--partial": ue.value,
            "stock-filter-card--unavailable": !V.value,
            "stock-filter-card--disabled": R.value
          }]),
          role: "button",
          tabindex: "0",
          onClick: be,
          onKeydown: [
            Ee(be, ["enter"]),
            Ee(le(be, ["prevent"]), ["space"])
          ]
        }, [
          m("div", as, [
            ve(vt, {
              size: "card",
              "image-url": e.stock.imageUrl,
              "color-hex": O.value,
              "color-name": B.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-card__image-placeholder",
              "image-class": "stock-filter-card__image",
              "image-loaded-class": "stock-filter-card__image--loaded",
              "onUpdate:hexThumb": z[1] || (z[1] = (U) => W.value = U)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"]),
            L.value.brand && !Se.value.toLowerCase().includes(L.value.brand.toLowerCase()) ? (n(), a("span", os, c(L.value.brand), 1)) : h("", !0),
            D.value && Ne.value ? (n(), a("span", is, c(Ne.value), 1)) : !D.value && e.stock.t != null ? (n(), a("span", rs, c(A.value), 1)) : h("", !0),
            W.value && B.value ? (n(), a("span", {
              key: 3,
              class: "stock-filter-card__swatch-label",
              style: ae({ color: ke.value })
            }, c(B.value), 5)) : h("", !0)
          ]),
          m("div", cs, [
            m("h3", us, c(Se.value), 1),
            ze.value ? (n(), a("div", ds, c(we.value), 1)) : h("", !0),
            x.value.length ? (n(), a("div", fs, [
              (n(!0), a(j, null, ee(x.value, (U, $e) => (n(), a("span", {
                key: $e,
                class: "spec-item"
              }, c(U), 1))), 128))
            ])) : h("", !0),
            B.value && !W.value || e.stock.finish || ie.value ? (n(), a("div", ms, [
              B.value && !W.value ? (n(), a("span", vs, [
                O.value ? (n(), a("span", {
                  key: 0,
                  class: "qc-chip__dot",
                  style: ae({ background: O.value })
                }, null, 4)) : h("", !0),
                fe(c(B.value), 1)
              ])) : h("", !0),
              e.stock.finish ? (n(), a("span", {
                key: 1,
                class: "qc-chip",
                title: e.stock.finish
              }, c(e.stock.finish), 9, gs)) : h("", !0),
              ie.value ? (n(), a("span", {
                key: 2,
                class: "qc-chip",
                title: ge.value
              }, c(ge.value), 9, hs)) : h("", !0)
            ])) : h("", !0),
            e.detailHref ? (n(), a("a", {
              key: 3,
              href: e.detailHref,
              class: "stock-filter-card__detail-trigger",
              onClick: le(r, ["stop"])
            }, c(k(y)("stockFilter.details")), 9, ks)) : Y.value ? (n(), a("button", {
              key: 4,
              type: "button",
              class: "stock-filter-card__detail-trigger",
              onClick: z[2] || (z[2] = le((U) => o.value = !0, ["stop"]))
            }, c(k(y)("stockFilter.details")), 1)) : h("", !0),
            S.value.length ? (n(), a("div", ps, [
              (n(!0), a(j, null, ee(S.value, (U) => (n(), a("span", {
                key: U.kind,
                class: Q(["c-badge", `spec-badge--${U.kind}`]),
                title: U.label
              }, c(U.label), 11, bs))), 128))
            ])) : h("", !0),
            i.value.length ? (n(), a("div", ys, [
              (n(!0), a(j, null, ee(i.value, (U) => (n(), a("span", {
                key: U,
                class: "c-badge stock-filter-card__dim",
                title: U
              }, c(U), 9, _s))), 128))
            ])) : h("", !0),
            D.value ? (n(), J(kt, {
              key: 7,
              thicknesses: e.group.thicknesses,
              selected: e.selectedThicknesses,
              disabled: e.filteredOutThicknesses,
              label: X,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onToggle: De
            }, null, 8, ["thicknesses", "selected", "disabled", "button-color", "button-text-color"])) : h("", !0),
            Z.value || e.stock.sample?.enabled ? (n(), J(on, {
              key: 8,
              class: "stock-filter-card__extras",
              variant: "badges",
              extras: e.stock.extras,
              "sample-enabled": !!e.stock.sample?.enabled
            }, null, 8, ["extras", "sample-enabled"])) : h("", !0)
          ]),
          m("div", Ss, [
            Ce.value || Fe.value ? (n(), J(ht, {
              key: 0,
              class: "stock-filter-card__price",
              cost: Fe.value,
              discount: Me.value,
              "price-range": Ce.value,
              "format-price": e.formatPrice,
              locale: e.locale,
              tax: e.tax
            }, null, 8, ["cost", "discount", "price-range", "format-price", "locale", "tax"])) : h("", !0),
            m("div", $s, [
              m("button", {
                type: "button",
                class: Q(["c-btn c-btn--sm", { "c-btn--delete": D.value ? ye.value : e.isSelected }]),
                disabled: !V.value || R.value,
                onClick: le(Le, ["stop"])
              }, c((D.value ? ye.value : e.isSelected) ? k(y)("stockFilter.remove") : k(y)("stockFilter.select")), 11, xs)
            ]),
            e.stock.sample?.enabled ? (n(), a("div", ws, [
              ve(An, {
                sample: e.stock.sample,
                "format-price": e.formatPrice,
                locale: e.locale,
                onOrderSample: je
              }, null, 8, ["sample", "format-price", "locale"])
            ])) : h("", !0),
            D.value ? h("", !0) : (n(), J(yn, {
              key: 2,
              stock: e.stock,
              allowed: e.allowFullStockPurchase,
              "unit-price": Qe.value,
              "full-stock-options": e.stock.fullStockOptions,
              "format-price": e.formatPrice,
              locale: e.locale,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onAddFullStock: We
            }, null, 8, ["stock", "allowed", "unit-price", "full-stock-options", "format-price", "locale", "button-color", "button-text-color"]))
          ])
        ], 42, ss)), [
          [K, R.value && e.disabledReason ? e.disabledReason : ""]
        ]),
        Y.value ? (n(), J(ln, {
          key: 2,
          open: o.value,
          "brand-name": C.value,
          description: P.value,
          urls: d.value,
          "catalogue-key": w.value,
          "api-url": e.apiUrl,
          onClose: z[3] || (z[3] = (U) => o.value = !1)
        }, null, 8, ["open", "brand-name", "description", "urls", "catalogue-key", "api-url"])) : h("", !0)
      ], 64);
    };
  }
}), Fs = /* @__PURE__ */ re(Cs, [["__scopeId", "data-v-e50f4826"]]), Ts = { class: "c-loz-group c-loz-group--loose thickness-lozenges" }, Ps = ["title"], Ls = ["aria-label", "onClick"], Ms = /* @__PURE__ */ oe({
  __name: "ThicknessLozenges",
  props: {
    thicknesses: {},
    bonded: { default: () => [] },
    removable: { type: Boolean, default: !1 }
  },
  emits: ["remove"],
  setup(e) {
    return (s, t) => (n(), a("span", Ts, [
      (n(!0), a(j, null, ee(e.thicknesses, (l) => (n(), a("span", {
        key: l,
        class: Q(["c-loz c-loz--xs c-loz--pill c-loz--col-2", { "c-loz--removable": e.removable }])
      }, [
        fe(c(l) + "mm", 1),
        e.bonded.includes(l) ? (n(), a("span", {
          key: 0,
          class: "thickness-lozenges__bonded",
          title: k(y)("ecommerce.materials.bonded_title")
        }, "B", 8, Ps)) : h("", !0),
        e.removable ? (n(), a("button", {
          key: 1,
          type: "button",
          class: "c-loz__remove",
          "aria-label": k(y)("ecommerce.materials.remove_thickness", { thickness: l }),
          onClick: le((o) => s.$emit("remove", l), ["stop"])
        }, "×", 8, Ls)) : h("", !0)
      ], 2))), 128))
    ]));
  }
}), pt = /* @__PURE__ */ re(Ms, [["__scopeId", "data-v-90070ee9"]]), zs = {
  key: 2,
  class: "materials-summary__content"
}, Rs = {
  key: 0,
  class: "materials-summary__label"
}, Is = ["aria-expanded", "aria-pressed", "onClick"], As = ["src", "alt", "onError"], Os = ["title"], Ds = { class: "materials-summary__item-text" }, Ns = { class: "materials-summary__item-headline" }, Us = { class: "materials-summary__item-name" }, Es = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm materials-summary__brand"
}, Bs = ["aria-hidden"], Ks = { class: "materials-summary__details-inner" }, qs = {
  key: 0,
  class: "materials-summary__details-code"
}, Hs = {
  key: 1,
  class: "materials-summary__details-meta"
}, Vs = { key: 0 }, Gs = { key: 1 }, js = {
  key: 2,
  class: "materials-summary__details-meta"
}, Qs = ["disabled", "onClick"], Ws = { class: "materials-summary__popover-headline" }, Xs = { class: "materials-summary__popover-name" }, Js = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm"
}, Ys = {
  key: 0,
  class: "materials-summary__popover-code"
}, Zs = {
  key: 1,
  class: "materials-summary__popover-meta"
}, ea = { key: 0 }, ta = { key: 1 }, la = 4, na = /* @__PURE__ */ oe({
  __name: "MaterialsSummary",
  props: {
    materials: {},
    variant: { default: "header" },
    allowEmpty: { type: Boolean, default: !1 },
    expandable: { type: Boolean, default: !1 }
  },
  emits: ["back", "remove", "active-change"],
  setup(e, { expose: s, emit: t }) {
    const l = Kt(/* @__PURE__ */ new Set());
    function o(v) {
      return typeof v == "string" && v.trim().length > 0 ? v.trim() : void 0;
    }
    const r = e, w = t, L = bt(St, []), C = G(null), F = G(null), P = G(null), d = b(() => W.value.find((v) => v.name === C.value) ?? null), { floatingStyles: p } = Ut(F, P, {
      placement: "bottom-start",
      strategy: "fixed",
      middleware: [vl(8), gl({ padding: 8 }), hl({ padding: 8 })],
      whileElementsMounted: ml
    });
    function I() {
      if (!F.value || !P.value) return;
      const v = getComputedStyle(F.value), $ = P.value;
      $.style.font = v.font, $.style.color = v.color;
    }
    const N = G(!1);
    let E = !1;
    function Y(v) {
      if (v.pointerType === "touch" || v.button !== 0) return;
      const $ = v.currentTarget;
      if ($.scrollWidth <= $.clientWidth) return;
      const i = v.clientX, A = $.scrollLeft;
      E = !1;
      const Z = (ue) => {
        const xe = ue.clientX - i;
        !E && Math.abs(xe) < la || (E || (E = !0, N.value = !0, $.setPointerCapture(ue.pointerId)), $.scrollLeft = A - xe);
      }, D = () => {
        N.value = !1, $.removeEventListener("pointermove", Z), $.removeEventListener("pointerup", D), $.removeEventListener("pointercancel", D), setTimeout(() => {
          E = !1;
        }, 0);
      };
      $.addEventListener("pointermove", Z), $.addEventListener("pointerup", D), $.addEventListener("pointercancel", D);
    }
    function V(v) {
      E && (E = !1, v.stopPropagation(), v.preventDefault());
    }
    function R(v, $) {
      if (r.variant !== "bar") {
        if (C.value === v.name) {
          C.value = null, F.value = null;
          return;
        }
        C.value = v.name, !r.expandable && (F.value = $.currentTarget, qt(I));
      }
    }
    function O(v) {
      const $ = v.items.filter((i) => Number(i.l) > 0 && Number(i.w) > 0).map((i) => `${Number(i.l)} × ${Number(i.w)}`);
      return [...new Set($)];
    }
    function B(v) {
      if (r.expandable || C.value === null) return;
      const $ = v.target;
      $?.closest(".materials-summary__item") || $?.closest(".materials-summary__popover") || (C.value = null, F.value = null);
    }
    yt(() => document.addEventListener("click", B)), Et(() => document.removeEventListener("click", B));
    const W = b(() => {
      const v = /* @__PURE__ */ new Map();
      for (let $ = 0; $ < r.materials.length; $++) {
        const i = r.materials[$], A = Zt(i), Z = (A.productLabel || A.fullLabel || y("stockFilter.unknownMaterial")).trim();
        v.has(A.groupKey) || v.set(A.groupKey, {
          name: Z,
          brand: A.brand,
          code: A.code,
          // `summary.finish` + `summary.imageUrl` come from the
          // shared helper (already trimmed + inheritance-aware).
          // The colour fields aren't covered by the helper so we
          // read them off the source row — `colorHex` powers the
          // swatch, `color` is the textual fallback when no hex
          // is available.
          finish: A.finish,
          color: o(i.color),
          colorHex: o(i.colorHex),
          imageUrl: A.imageUrl,
          thicknesses: [],
          indices: [],
          items: []
        });
        const D = v.get(A.groupKey);
        i.t != null && !D.thicknesses.includes(i.t) && D.thicknesses.push(i.t), D.indices.push($), D.items.push(i);
      }
      for (const $ of v.values())
        $.thicknesses.sort((i, A) => i - A);
      return Array.from(v.values());
    });
    ce([C, W], () => {
      if (!r.expandable) return;
      const v = W.value.find(($) => $.name === C.value) ?? null;
      C.value && !v && (C.value = null), w("active-change", v ? v.items : null);
    }), s({ clearActive: () => {
      C.value = null, F.value = null;
    } });
    function ke(v, $) {
      return v.items.some(
        (i) => i.t === $ && !!tt(i)
      );
    }
    function ie(v) {
      return v.thicknesses.filter(($) => ke(v, $));
    }
    function ge(v) {
      return r.allowEmpty || W.value.length > 1 || v.thicknesses.length > 1;
    }
    function x(v, $) {
      for (const i of v) {
        const A = i.customData?.selectionId || se(i);
        L.value = L.value.filter((Z) => Z !== A);
      }
      w("remove", [...$].sort((i, A) => A - i));
    }
    function S(v, $) {
      const i = [], A = [];
      for (let Z = 0; Z < v.items.length; Z++)
        v.items[Z].t === $ && (i.push(v.items[Z]), A.push(v.indices[Z]));
      x(i, A);
    }
    function M(v) {
      x(v.items, v.indices);
    }
    return (v, $) => (n(), a("div", {
      class: Q(["materials-summary", `materials-summary--${e.variant}`])
    }, [
      e.variant === "header" ? (n(), a("button", {
        key: 0,
        class: "c-btn c-btn--sm materials-summary__back",
        type: "button",
        onClick: $[0] || ($[0] = (i) => v.$emit("back"))
      }, " ← " + c(k(y)("ecommerce.checkout.back_to_materials")), 1)) : h("", !0),
      e.materials.length === 0 ? (n(), J(at, {
        key: 1,
        size: "small",
        label: k(y)("ecommerce.materials.loading")
      }, null, 8, ["label"])) : (n(), a("div", zs, [
        e.variant === "header" ? (n(), a("span", Rs, c(k(y)("ecommerce.materials.selected")), 1)) : h("", !0),
        m("div", {
          class: Q(["c-loz-group", { "is-dragging": N.value }]),
          onPointerdown: $[1] || ($[1] = (i) => e.variant === "bar" && Y(i)),
          onClickCapture: V
        }, [
          (n(!0), a(j, null, ee(W.value, (i) => (n(), a("span", {
            key: i.name,
            class: Q(["c-loz c-loz--lg materials-summary__item", { "is-active": C.value === i.name, "is-expandable": e.expandable }]),
            "aria-expanded": e.expandable ? C.value !== null : void 0,
            "aria-pressed": e.expandable ? C.value === i.name : void 0,
            onClick: (A) => R(i, A)
          }, [
            i.imageUrl && !l.has(i.imageUrl) ? (n(), a("img", {
              key: 0,
              src: i.imageUrl,
              class: "materials-summary__thumb",
              alt: i.name,
              onError: (A) => l.add(i.imageUrl)
            }, null, 40, As)) : i.colorHex ? (n(), a("span", {
              key: 1,
              class: "materials-summary__swatch materials-summary__swatch--lg",
              style: ae({ background: i.colorHex }),
              title: i.color || "",
              "aria-hidden": "true"
            }, null, 12, Os)) : h("", !0),
            m("span", Ds, [
              m("span", Ns, [
                m("span", Us, c(i.name), 1),
                i.brand ? (n(), a("span", Es, c(i.brand), 1)) : h("", !0)
              ]),
              i.thicknesses.length ? (n(), J(pt, {
                key: 0,
                class: "materials-summary__thicknesses",
                thicknesses: i.thicknesses,
                bonded: ie(i),
                removable: ge(i),
                onRemove: (A) => S(i, A)
              }, null, 8, ["thicknesses", "bonded", "removable", "onRemove"])) : h("", !0),
              e.expandable ? (n(), a("span", {
                key: 1,
                class: Q(["materials-summary__details", { "is-open": C.value !== null }]),
                "aria-hidden": C.value === null
              }, [
                m("span", Ks, [
                  i.code ? (n(), a("span", qs, c(i.code), 1)) : h("", !0),
                  i.finish || i.color && !i.colorHex ? (n(), a("span", Hs, [
                    i.finish ? (n(), a("span", Vs, c(i.finish), 1)) : h("", !0),
                    i.color && !i.colorHex ? (n(), a("span", Gs, c(i.color), 1)) : h("", !0)
                  ])) : h("", !0),
                  O(i).length ? (n(), a("span", js, [
                    (n(!0), a(j, null, ee(O(i), (A) => (n(), a("span", { key: A }, c(A), 1))), 128))
                  ])) : h("", !0)
                ])
              ], 10, Bs)) : h("", !0)
            ]),
            m("button", {
              type: "button",
              class: "c-btn c-btn--delete materials-summary__remove",
              disabled: !e.allowEmpty && W.value.length <= 1 && i.thicknesses.length <= 1,
              onClick: le((A) => M(i), ["stop"])
            }, "×", 8, Qs)
          ], 10, Is))), 128))
        ], 34)
      ])),
      (n(), J(Bt, { to: "body" }, [
        d.value && !e.expandable ? (n(), a("div", {
          key: 0,
          ref_key: "floatingEl",
          ref: P,
          class: "materials-summary__popover",
          style: ae(k(p)),
          onClick: $[3] || ($[3] = le(() => {
          }, ["stop"]))
        }, [
          m("div", Ws, [
            m("span", Xs, c(d.value.name), 1),
            d.value.brand ? (n(), a("span", Js, c(d.value.brand), 1)) : h("", !0)
          ]),
          d.value.code ? (n(), a("div", Ys, c(d.value.code), 1)) : h("", !0),
          d.value.finish || d.value.color && !d.value.colorHex ? (n(), a("div", Zs, [
            d.value.finish ? (n(), a("span", ea, c(d.value.finish), 1)) : h("", !0),
            d.value.color && !d.value.colorHex ? (n(), a("span", ta, c(d.value.color), 1)) : h("", !0)
          ])) : h("", !0),
          d.value.thicknesses.length ? (n(), J(pt, {
            key: 2,
            class: "materials-summary__popover-thicknesses",
            thicknesses: d.value.thicknesses,
            bonded: ie(d.value),
            removable: ge(d.value),
            onRemove: $[2] || ($[2] = (i) => S(d.value, i))
          }, null, 8, ["thicknesses", "bonded", "removable"])) : h("", !0)
        ], 4)) : h("", !0)
      ]))
    ], 2));
  }
}), sa = /* @__PURE__ */ re(na, [["__scopeId", "data-v-c36a0929"]]), aa = {
  key: 0,
  class: "filter-summary"
}, oa = { class: "c-loz-group c-loz-group--tight filter-summary__chips" }, ia = ["title"], ra = { class: "filter-summary__chip-field" }, ca = { class: "filter-summary__chip-value" }, ua = ["aria-label", "onClick"], da = /* @__PURE__ */ oe({
  __name: "ActiveFilterSummary",
  props: {
    chips: {},
    clearLabel: { default: void 0 },
    removeLabel: { default: void 0 }
  },
  emits: ["clear-all"],
  setup(e) {
    return (s, t) => e.chips.length ? (n(), a("div", aa, [
      m("div", oa, [
        (n(!0), a(j, null, ee(e.chips, (l) => (n(), a("span", {
          key: l.key,
          class: Q(["c-loz c-loz--xl c-loz--pill filter-summary__chip", l.locked ? "filter-summary__chip--locked" : "c-loz--removable"]),
          title: l.title
        }, [
          m("span", ra, c(l.fieldLabel) + ":", 1),
          m("span", ca, c(l.valueLabel), 1),
          !l.locked && l.remove ? (n(), a("button", {
            key: 0,
            type: "button",
            class: "c-loz__remove",
            "aria-label": e.removeLabel,
            onClick: (o) => l.remove()
          }, "×", 8, ua)) : h("", !0)
        ], 10, ia))), 128))
      ]),
      e.clearLabel ? (n(), a("button", {
        key: 0,
        type: "button",
        class: "c-btn c-btn--sm c-btn--delete filter-summary__clear-all",
        onClick: t[0] || (t[0] = (l) => s.$emit("clear-all"))
      }, c(e.clearLabel), 1)) : h("", !0)
    ])) : h("", !0);
  }
}), fa = /* @__PURE__ */ re(da, [["__scopeId", "data-v-24000863"]]), ma = { class: "stock-filter-panel" }, va = { class: "filter-panel-content" }, ga = { class: "filter-groups" }, ha = { class: "filter-group__header" }, ka = { class: "filter-group__label" }, pa = { class: "filter-group__content" }, ba = {
  key: 0,
  class: "filter-select"
}, ya = ["value", "onChange"], _a = { value: "" }, Sa = ["value"], $a = {
  key: 2,
  class: "filter-range"
}, xa = { class: "filter-range__inputs" }, wa = ["value", "min", "max", "step", "placeholder", "onInput"], Ca = ["value", "min", "max", "step", "placeholder", "onInput"], Fa = {
  key: 3,
  class: "filter-boolean"
}, Ta = { class: "filter-checkbox" }, Pa = ["checked", "onChange"], La = /* @__PURE__ */ oe({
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
    const t = e, l = s, o = G({}), r = b(() => t.activeFilters.length), w = b(() => {
      const x = /* @__PURE__ */ new Set();
      for (const S of t.preAppliedChips)
        S.field && x.add(S.field);
      return x;
    }), L = b(
      () => t.filterConfigs.filter((x) => !w.value.has(x.field))
    );
    function C(x, S) {
      const M = I(x), v = d(S), $ = M.find((i) => d(i.value) === v);
      return $ ? $.label : String(S);
    }
    const F = b(() => {
      const x = [];
      for (const S of t.activeFilters) {
        const M = t.filterConfigs.find((i) => i.field === S.field);
        if (!M) continue;
        const v = p(M);
        if (S.type === "multiselect" && Array.isArray(S.value)) {
          for (const i of S.value)
            x.push({
              key: `${S.field}:${d(i)}`,
              fieldLabel: v,
              valueLabel: C(M, i),
              remove: () => {
                const A = S.value.filter((Z) => d(Z) !== d(i));
                A.length === 0 ? l("remove-filter", S.field) : l("apply-filter", S.field, A, "multiselect");
              }
            });
          continue;
        }
        let $;
        if (S.type === "range" && S.value && typeof S.value == "object") {
          const { min: i, max: A } = S.value;
          i !== void 0 && A !== void 0 ? $ = `${i} – ${A}` : i !== void 0 ? $ = `≥ ${i}` : A !== void 0 ? $ = `≤ ${A}` : $ = "";
        } else S.type === "boolean" ? $ = M.label : $ = C(M, S.value);
        x.push({
          key: S.field,
          fieldLabel: v,
          valueLabel: $,
          remove: () => {
            S.type === "range" && (o.value[S.field] = {}), l("remove-filter", S.field);
          }
        });
      }
      return x;
    }), P = b(() => [
      ...t.preAppliedChips.map((x) => ({
        key: `pre:${x.key}`,
        fieldLabel: x.fieldLabel,
        valueLabel: x.valueLabel,
        title: x.title || y("stockFilter.pre_applied"),
        locked: !0
      })),
      ...F.value
    ]);
    function d(x) {
      return typeof x == "object" && x !== null && "hex" in x ? String(x.hex) : String(x);
    }
    function p(x) {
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
      }[x.field] || x.label;
    }
    function I(x) {
      const S = t.getFilterOptionCounts?.(x.field) || /* @__PURE__ */ new Map(), M = S.size > 0, v = (i) => {
        if (!M) return;
        const A = typeof i == "object" && i !== null && "hex" in i ? i.hex : String(i);
        return S.get(A) ?? 0;
      };
      return x.options?.length ? x.options.map((i) => ({
        ...i,
        count: v(i.value)
      })) : t.getUniqueValues(x.field).map((i) => {
        const A = v(i);
        return x.field === "color" && typeof i == "object" && i !== null ? "name" in i && i.name ? {
          label: i.name,
          value: i,
          count: A
        } : {
          label: i.hex || String(i),
          value: i,
          count: A
        } : {
          label: String(i),
          value: i,
          count: A
        };
      });
    }
    function N(x) {
      return t.activeFilters.find((M) => M.field === x)?.value;
    }
    function E(x, S) {
      const v = S.target.value;
      if (v === "")
        l("remove-filter", x);
      else {
        const $ = v !== "" && !isNaN(Number(v)) ? Number(v) : v;
        l("apply-filter", x, $, "select");
      }
    }
    function Y(x) {
      return I(x).map((S) => ({
        value: d(S.value),
        label: S.count !== void 0 ? `${S.label} (${S.count})` : S.label,
        hidden: S.count === 0
      }));
    }
    function V(x) {
      const S = N(x);
      return Array.isArray(S) ? S.map(d) : [];
    }
    function R(x, S) {
      if (S.length === 0) {
        l("remove-filter", x);
        return;
      }
      const M = t.getUniqueValues(x), v = new Map(M.map((i) => [d(i), i])), $ = S.map((i) => v.has(i) ? v.get(i) : i !== "" && !isNaN(Number(i)) ? Number(i) : i);
      l("apply-filter", x, $, "multiselect");
    }
    function O(x) {
      const S = t.getFieldRange(x);
      return S ? { min: Math.floor(S.min), max: Math.ceil(S.max) } : { min: void 0, max: void 0 };
    }
    function B(x) {
      const S = t.getFieldRange(x);
      if (!S) return 1;
      const M = S.max - S.min;
      if (M <= 0) return 1;
      const v = M / 100, $ = Math.pow(10, Math.floor(Math.log10(v)));
      return Math.max($, 0.01);
    }
    function W(x, S) {
      if (o.value[x]?.[S] !== void 0)
        return o.value[x][S];
      const M = t.activeFilters.find((v) => v.field === x);
      if (M?.value && typeof M.value == "object")
        return M.value[S];
    }
    function ke(x, S, M) {
      const v = M.target, $ = v.value ? Number(v.value) : void 0;
      o.value[x] || (o.value[x] = {}), o.value[x][S] = $;
      const i = o.value[x].min, A = o.value[x].max;
      i !== void 0 || A !== void 0 ? l("apply-filter", x, { min: i, max: A }, "range") : l("remove-filter", x);
    }
    function ie(x, S) {
      S.target.checked ? l("apply-filter", x, !0, "boolean") : l("remove-filter", x);
    }
    function ge() {
      o.value = {}, l("clear-filters");
    }
    return (x, S) => (n(), a("div", ma, [
      m("div", va, [
        ve(fa, {
          chips: P.value,
          "clear-label": r.value > 0 ? k(y)("stockFilter.clear_filters") : void 0,
          "remove-label": k(y)("stockFilter.clear_filters"),
          onClearAll: ge
        }, null, 8, ["chips", "clear-label", "remove-label"]),
        m("div", ga, [
          (n(!0), a(j, null, ee(L.value, (M) => (n(), a("div", {
            key: M.field,
            class: "filter-group"
          }, [
            m("div", ha, [
              m("label", ka, c(p(M)), 1)
            ]),
            m("div", pa, [
              M.type === "select" ? (n(), a("div", ba, [
                m("select", {
                  value: N(M.field),
                  class: "filter-select-input",
                  onChange: (v) => E(M.field, v)
                }, [
                  m("option", _a, c(k(y)("stockFilter.all")), 1),
                  (n(!0), a(j, null, ee(I(M), (v) => (n(), a("option", {
                    key: v.value,
                    value: v.value
                  }, c(v.label) + c(v.count !== void 0 ? ` (${v.count})` : ""), 9, Sa))), 128))
                ], 40, ya)
              ])) : M.type === "multiselect" ? (n(), J(el, {
                key: 1,
                id: `filter-${M.field}`,
                value: V(M.field),
                options: Y(M),
                placeholder: k(y)("stockFilter.all"),
                searchable: "",
                "onUpdate:value": (v) => R(M.field, v)
              }, null, 8, ["id", "value", "options", "placeholder", "onUpdate:value"])) : M.type === "range" ? (n(), a("div", $a, [
                m("div", xa, [
                  m("input", {
                    value: W(M.field, "min"),
                    min: O(M.field).min,
                    max: O(M.field).max,
                    step: B(M.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: k(y)("stockFilter.min"),
                    onInput: (v) => ke(M.field, "min", v)
                  }, null, 40, wa),
                  S[0] || (S[0] = m("span", { class: "filter-range__separator" }, "–", -1)),
                  m("input", {
                    value: W(M.field, "max"),
                    min: O(M.field).min,
                    max: O(M.field).max,
                    step: B(M.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: k(y)("stockFilter.max"),
                    onInput: (v) => ke(M.field, "max", v)
                  }, null, 40, Ca)
                ])
              ])) : M.type === "boolean" ? (n(), a("div", Fa, [
                m("label", Ta, [
                  m("input", {
                    checked: N(M.field) === !0,
                    type: "checkbox",
                    onChange: (v) => ie(M.field, v)
                  }, null, 40, Pa),
                  m("span", null, c(M.label), 1)
                ])
              ])) : h("", !0)
            ])
          ]))), 128))
        ])
      ])
    ]));
  }
}), Ma = /* @__PURE__ */ re(La, [["__scopeId", "data-v-c5868efe"]]), za = { class: "stock-filter-results" }, Ra = { class: "results-header" }, Ia = { class: "results-info" }, Aa = {
  key: 0,
  class: "results-count"
}, Oa = {
  key: 1,
  class: "results-count results-count--loading"
}, Da = { class: "results-controls" }, Na = { class: "c-btn-group display-mode-toggle" }, Ua = ["title"], Ea = ["title"], Ba = {
  key: 1,
  class: "results-empty"
}, Ka = { class: "empty-message" }, qa = { class: "th" }, Ha = {
  key: 0,
  class: "th"
}, Va = {
  key: 1,
  class: "th"
}, Ga = {
  key: 2,
  class: "th"
}, ja = {
  key: 3,
  class: "th"
}, Qa = {
  key: 4,
  class: "th th--center"
}, Wa = {
  key: 5,
  class: "th"
}, Xa = {
  key: 6,
  class: "th"
}, Ja = {
  key: 7,
  class: "th th--center"
}, Ya = {
  key: 8,
  class: "th th--center"
}, Za = {
  key: 9,
  class: "th th--right"
}, eo = {
  key: 3,
  class: "results-pagination"
}, to = ["disabled", "aria-label"], lo = { class: "catalogue-pagination__info" }, no = ["disabled", "aria-label"], so = /* @__PURE__ */ oe({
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
  emits: ["update:displayMode", "clear-filters", "go-to-page"],
  setup(e, { emit: s }) {
    const t = e, l = b(() => wt(t.visibleColumns));
    return (o, r) => (n(), a("div", za, [
      m("header", Ra, [
        m("div", Ia, [
          e.loading ? (n(), a("div", Oa, c(k(y)("actions.loading")) + "...", 1)) : (n(), a("div", Aa, c(e.totalResults) + " " + c(e.totalResults === 1 ? k(y)("stockFilter.result_one") : k(y)("stockFilter.result_other")), 1))
        ]),
        m("div", Da, [
          m("div", Na, [
            m("button", {
              type: "button",
              class: Q(["c-btn c-btn--sm", { selected: e.displayMode === "grid" }]),
              title: k(y)("stockFilter.grid_view"),
              onClick: r[0] || (r[0] = (w) => o.$emit("update:displayMode", "grid"))
            }, [...r[5] || (r[5] = [
              Ht('<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" data-v-0c63ce4a><rect x="1" y="1" width="6" height="6" data-v-0c63ce4a></rect><rect x="9" y="1" width="6" height="6" data-v-0c63ce4a></rect><rect x="1" y="9" width="6" height="6" data-v-0c63ce4a></rect><rect x="9" y="9" width="6" height="6" data-v-0c63ce4a></rect></svg>', 1)
            ])], 10, Ua),
            m("button", {
              type: "button",
              class: Q(["c-btn c-btn--sm", { selected: e.displayMode === "list" }]),
              title: k(y)("stockFilter.list_view"),
              onClick: r[1] || (r[1] = (w) => o.$emit("update:displayMode", "list"))
            }, [...r[6] || (r[6] = [
              m("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 16 16",
                fill: "currentColor"
              }, [
                m("rect", {
                  x: "1",
                  y: "1",
                  width: "14",
                  height: "2"
                }),
                m("rect", {
                  x: "1",
                  y: "7",
                  width: "14",
                  height: "2"
                }),
                m("rect", {
                  x: "1",
                  y: "13",
                  width: "14",
                  height: "2"
                })
              ], -1)
            ])], 10, Ea)
          ])
        ])
      ]),
      e.loading ? (n(), J(at, {
        key: 0,
        size: "medium",
        label: `${k(y)("actions.loading")}...`,
        block: "",
        class: "results-loading"
      }, null, 8, ["label"])) : e.totalResults === 0 ? (n(), a("div", Ba, [
        m("p", Ka, c(k(y)("stockFilter.no_results")), 1),
        e.hasActiveFilters ? (n(), a("button", {
          key: 0,
          type: "button",
          class: "c-btn",
          onClick: r[2] || (r[2] = (w) => o.$emit("clear-filters"))
        }, c(k(y)("stockFilter.clear_filters")), 1)) : h("", !0)
      ])) : (n(), a(j, { key: 2 }, [
        e.displayMode === "list" ? (n(), a("div", {
          key: 0,
          class: "results-table-header",
          style: ae(l.value)
        }, [
          r[7] || (r[7] = m("div", { class: "th" }, null, -1)),
          m("div", qa, c(k(y)("woodwork.material")), 1),
          e.visibleColumns.finish ? (n(), a("div", Ha, c(k(y)("fields.finish")), 1)) : h("", !0),
          e.visibleColumns.brand ? (n(), a("div", Va, c(k(y)("fields.brand")), 1)) : h("", !0),
          e.visibleColumns.variant ? (n(), a("div", Ga, c(k(y)("fields.variant")), 1)) : h("", !0),
          e.visibleColumns.category ? (n(), a("div", ja, c(k(y)("fields.category")), 1)) : h("", !0),
          e.visibleColumns.grain ? (n(), a("div", Qa, c(k(y)("fields.grain")), 1)) : h("", !0),
          e.visibleColumns.color ? (n(), a("div", Wa, c(k(y)("fields.color")), 1)) : h("", !0),
          e.visibleColumns.thickness ? (n(), a("div", Xa, c(k(y)("fields.t")), 1)) : h("", !0),
          e.visibleColumns.quantity ? (n(), a("div", Ja, c(k(y)("fields.q")), 1)) : h("", !0),
          e.visibleColumns.weight ? (n(), a("div", Ya, c(k(y)("fields.weight")), 1)) : h("", !0),
          e.visibleColumns.price ? (n(), a("div", Za, c(k(y)("stockFilter.price")), 1)) : h("", !0),
          r[8] || (r[8] = m("div", { class: "th th--center" }, null, -1))
        ], 4)) : h("", !0),
        m("div", {
          class: Q(["results-grid", { "results-grid--list": e.displayMode === "list" }])
        }, [
          Vt(o.$slots, "default", {}, void 0, !0)
        ], 2)
      ], 64)),
      e.totalPages > 1 ? (n(), a("div", eo, [
        m("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === 1,
          "aria-label": k(y)("pagination.previous"),
          onClick: r[3] || (r[3] = (w) => o.$emit("go-to-page", e.currentPage - 1))
        }, [
          ve(k(lt), { name: "chevron-left" }),
          fe(" " + c(k(y)("pagination.previous")), 1)
        ], 8, to),
        m("span", lo, c(e.currentPage) + " / " + c(e.totalPages), 1),
        m("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === e.totalPages,
          "aria-label": k(y)("pagination.next"),
          onClick: r[4] || (r[4] = (w) => o.$emit("go-to-page", e.currentPage + 1))
        }, [
          fe(c(k(y)("pagination.next")) + " ", 1),
          ve(k(lt), { name: "chevron-right" })
        ], 8, no)
      ])) : h("", !0)
    ]));
  }
}), ao = /* @__PURE__ */ re(so, [["__scopeId", "data-v-0c63ce4a"]]), oo = ["aria-label"], io = {
  key: 1,
  class: "stock-filter-debug",
  style: { "margin-bottom": "20px", padding: "10px", background: "#1a1a2e", color: "#0f0", "font-family": "monospace", "font-size": "11px", "border-radius": "var(--radius-box)", "max-height": "400px", overflow: "auto" }
}, ro = { style: { "margin-bottom": "6px", color: "#aaa" } }, co = { style: { margin: "2px 0", "white-space": "pre-wrap" } }, uo = { style: { "margin-bottom": "6px", color: "#aaa" } }, fo = { style: { color: "#0ff" } }, mo = { style: { color: "#aaa" } }, vo = { style: { color: "#0ff" } }, go = { style: { color: "#0f0" } }, ho = {
  key: 2,
  class: "stock-filter-search-sort"
}, ko = {
  key: 0,
  class: "selection-bar",
  "data-tour": "catalogue-selection"
}, po = { class: "selection-bar__left" }, bo = {
  class: "selection-bar__count",
  "aria-live": "polite"
}, yo = { class: "selection-bar__label--long" }, _o = { class: "selection-bar__label--short" }, So = ["aria-label", "title"], $o = { class: "selection-bar__label--long" }, xo = 500, Ao = /* @__PURE__ */ oe({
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
      default: () => tl()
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
    const l = e, o = t, r = G(l.stockOptions), w = G(l.config), L = G(l.numberFormat);
    ce(() => l.stockOptions, (u) => {
      r.value = u;
    }), ce(() => l.config, (u) => {
      w.value = u;
    });
    const C = b(() => {
      if (l.serverPagination)
        return { ...l.serverPagination };
    }), F = b(() => {
      const u = Sl(
        l.urlQuery,
        w.value?.availableFilters ?? []
      );
      if (!(!u.activeFilters.length && !u.searchQuery))
        return { activeFilters: u.activeFilters, searchQuery: u.searchQuery };
    }), {
      activeFilters: P,
      searchQuery: d,
      sortBy: p,
      sortOrder: I,
      displayMode: N,
      currentPage: E,
      filteredStock: Y,
      paginatedStock: V,
      selectedStock: R,
      totalItems: O,
      isLoading: B,
      applyFilter: W,
      removeFilter: ke,
      clearFilters: ie,
      goToPage: ge,
      toggleStockSelection: x,
      isStockSelected: S,
      clearSelection: M,
      selectById: v,
      createInputStock: $,
      getUniqueValues: i,
      getFieldRange: A,
      getFilterOptionCounts: Z
    } = il({
      stockOptions: r,
      config: w,
      numberFormat: L,
      serverPagination: C.value,
      // Seeded from the link, so `?material=MDF` is filtered on the FIRST server fetch. Applying
      // it after mount would show the customer the whole catalogue and then snatch it away.
      initialState: F.value
    });
    ce([P, d], () => {
      l.urlQuery && o("filter-query-changed", $l(
        P.value,
        d.value,
        w.value?.availableFilters ?? []
      ));
    }, { deep: !0 });
    const { addNotice: D } = sl(), ue = bt(St, []), xe = Gt("(min-width: 901px)");
    function ye(u, g) {
      const _ = g?.trim() || _t(u);
      return { "--btn-bg": u, "--btn-color": _, backgroundColor: u, color: _ };
    }
    const Oe = b(() => ye(l.colors.button, l.colors.buttonText)), He = b(() => {
      const u = typeof document > "u" ? "" : getComputedStyle(document.documentElement).getPropertyValue("--color-delete").trim();
      return u ? ye(u) : { color: "#ffffff" };
    }), X = G(!1), he = G(1), me = G(/* @__PURE__ */ new Map());
    function Ce(u, g, _) {
      for (const T of u)
        T.customData = {
          ...T.customData || {},
          selectionId: g,
          ...ll(_)
        }, _?.extras && nl(T, _.extras);
      o("stock-added", u);
    }
    const pe = b(() => l.config.itemsPerPage || 20), Fe = b(() => l.serverPagination ? [] : st(Y.value)), Me = b(() => st(R.value)), Te = G(!1);
    ce(() => R.value.length, (u, g) => {
      u <= (g ?? 0) || (Te.value = !1, requestAnimationFrame(() => {
        Te.value = !0;
      }));
    });
    const _e = b(() => {
      if (l.serverPagination && !X.value) return [];
      const u = X.value ? Me.value : Fe.value, _ = ((X.value ? he.value : E.value) - 1) * pe.value;
      return u.slice(_, _ + pe.value);
    }), Pe = b(() => X.value ? _e.value.flatMap((u) => u.items) : l.serverPagination ? V.value : _e.value.flatMap((u) => u.items)), { groupedStock: De, getFilteredOutThicknesses: Ve } = El(Pe, P), Le = b(() => X.value ? _e.value : l.serverPagination ? De.value : _e.value);
    function Ne(u) {
      const g = /* @__PURE__ */ new Set();
      for (const _ of u.items)
        S(_) && _.t != null && g.add(_.t);
      return g;
    }
    const Ge = b(() => {
      const u = /* @__PURE__ */ new Map();
      for (const g of Pe.value)
        u.set(se(g), g.name || g.material || "");
      return u;
    }), Se = b(() => {
      const u = l.serverPagination ? Le.value.map((_) => _.representative) : l.stockOptions.slice(0, xo);
      if (!u.length) return "";
      const g = u.map((_, T) => {
        const q = _.name || _.material;
        if (!q) return null;
        const H = _.db_id, te = _.cost && l.currency ? {
          "@type": "Offer",
          price: _.cost,
          priceCurrency: l.currency,
          availability: _.available !== !1 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        } : null, Re = l.detailHrefFor?.(_), ct = {
          "@type": "Product",
          name: q,
          ...Re && { url: new URL(Re, window.location.origin).toString() },
          ..._.imageUrl && { image: _.imageUrl },
          ..._.code && { sku: _.code },
          ...H && { productID: H },
          ..._.brand && { brand: { "@type": "Brand", name: _.brand } },
          ..._.category && { category: _.category },
          ..._.description && { description: _.description },
          ...te && { offers: te }
        };
        return {
          "@type": "ListItem",
          position: T + 1,
          item: ct
        };
      }).filter((_) => _ !== null);
      return g.length ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: g
      }).replace(/[<]/g, "\\u003c") : "";
    }), we = b(() => {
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
      }, g = l.serverPagination ? V.value : Y.value;
      for (const _ of g)
        _.code && (u.code = !0), _.finish && (u.finish = !0), _.variant && (u.variant = !0), _.brand && (u.brand = !0), _.grain && (u.grain = !0), _.color && (u.color = !0), _.category && (u.category = !0), _.t != null && (u.thickness = !0), _.weight && (u.weight = !0), _.cost && (u.price = !0), _.q != null && !_.unlimitedQuantity && (u.quantity = !0), _.tags?.length && (u.tags = !0);
      return u;
    }), ze = b(() => X.value ? Me.value.length : l.serverPagination ? O.value : Fe.value.length), be = b(() => {
      const u = ze.value;
      return Math.max(1, Math.ceil(u / pe.value));
    }), je = b(() => X.value ? he.value : E.value);
    function Qe(u) {
      const g = be.value, _ = Math.max(1, Math.min(u, g));
      X.value ? he.value = _ : ge(_);
    }
    ce(Fe, (u) => {
      if (l.serverPagination || X.value) return;
      const g = Math.max(1, Math.ceil(u.length / pe.value));
      E.value > g && ge(g);
    }), ce(X, () => {
      he.value = 1;
    }), ce(() => R.value.length, (u) => {
      u === 0 && X.value && (X.value = !1);
      const g = Math.max(1, Math.ceil(Me.value.length / pe.value));
      he.value > g && (he.value = g), R.value.length > 0 && o("labels-changed", /* @__PURE__ */ new Map());
    });
    const We = b(() => l.loading || B.value), f = G(!1);
    ce(R, (u) => {
      f.value || (ue.value = u.map((g) => se(g)));
    }, { deep: !0 });
    async function z(u) {
      if (!l.serverPagination) return null;
      const { apiUrl: g, orgSlug: _, isCustomDomain: T } = l.serverPagination, q = T ? `${g}ecommerce/stock` : `${g}ecommerce/${_}/stock`;
      try {
        const H = new URL(q);
        H.searchParams.set("limit", "1");
        const te = {};
        if (/^[a-f0-9]{24}$/i.test(u))
          te._id = u;
        else {
          const Ie = u.split("-");
          if (Ie.length >= 4) {
            const zt = parseFloat(Ie.pop()), Rt = parseFloat(Ie.pop()), It = parseFloat(Ie.pop()), At = Ie.join("-");
            te.material = At, te.l = It, te.w = Rt, te.t = zt;
          } else
            return null;
        }
        H.searchParams.set("filters", JSON.stringify(te));
        const Re = await fetch(H.toString(), { credentials: "include" });
        if (!Re.ok) return null;
        const ut = (await Re.json()).items || [];
        if (ut.length === 0) return null;
        const Je = ut[0];
        return se(Je) !== u ? (console.warn("[StockFilter] fetchStockById: server returned mismatched item", { requested: u, got: se(Je) }), null) : Je;
      } catch {
        return null;
      }
    }
    async function K() {
      if (ue.value.length) {
        f.value = !0;
        try {
          const u = [...ue.value], g = [], _ = [];
          for (const q of u) {
            let H = l.stockOptions.find((te) => se(te) === q);
            !H && l.serverPagination && (H = await z(q)), H && (g.push(q), _.push(H));
          }
          const T = u.length - g.length;
          T > 0 && (ue.value = g, D({
            message: y("stockFilter.selection_unavailable", { count: T }),
            type: "warning"
          }));
          for (const q of _) {
            const H = se(q);
            if (!S(q)) {
              x(q);
              const te = $(q);
              $e([te], q), me.value.set(H, [te]), Ce([te], H, q);
            }
          }
        } finally {
          f.value = !1;
        }
      }
    }
    yt(async () => {
      if (!l.singleSelect) {
        if (l.initialProductId) {
          const u = v(l.initialProductId);
          if (!u) return;
          const g = se(u), _ = $(u);
          $e([_], u), me.value.set(g, [_]), Ce([_], g, u);
          return;
        }
        await K(), o("selections-restored", R.value.length);
      }
    });
    const U = b(() => {
      const u = l.config.availableFilters.filter((g) => {
        const _ = i(g.field);
        return _.length > 0 && _.some((T) => T != null);
      });
      return u.length === 0 && P.value.length > 0 ? l.config.availableFilters : u;
    });
    function $e(u, g) {
      const _ = g.name || g.material;
      if (_)
        for (const T of u)
          T.material = _;
    }
    async function ne(u) {
      if (l.singleSelect) {
        o("single-pick", u);
        return;
      }
      const g = S(u);
      x(u);
      const _ = se(u);
      if (g) {
        const T = me.value.get(_);
        T ? (T.forEach(de), me.value.delete(_)) : de($(u));
      } else {
        const T = $(u);
        $e([T], u), me.value.set(_, [T]), Ce([T], _, u);
      }
    }
    function de(u) {
      o("stock-removed", u);
    }
    async function Ue(u) {
      if (l.singleSelect) return Xe(u);
      u.items.every((_) => S(_)) ? await rt(u) : await Xe(u);
    }
    async function Xe(u) {
      if (l.singleSelect) {
        o("single-pick", u.representative);
        return;
      }
      for (const g of u.items)
        S(g) || await ne(g);
    }
    async function rt(u) {
      for (const g of u.items)
        S(g) && await ne(g);
    }
    async function Ct(u, g) {
      await ne(u);
    }
    async function Ft(u) {
      const g = new Set(u), _ = new Set(R.value.map((T) => se(T)));
      for (const T of R.value.filter((q) => !g.has(se(q))))
        await ne(T);
      for (const T of u) {
        if (_.has(T)) continue;
        const q = l.stockOptions.find((H) => se(H) === T) ?? await z(T);
        q && await ne(q);
      }
    }
    async function Tt(u) {
      const g = u.map((_) => R.value[_]).filter(Boolean);
      for (const _ of g) await ne(_);
    }
    function Pt() {
      for (const u of R.value) {
        const g = se(u), _ = me.value.get(g);
        _ ? _.forEach(de) : de($(u));
      }
      me.value.clear(), M(), ue.value = [], X.value = !1;
    }
    function Lt(u) {
      o("order-sample", u);
    }
    function Mt(u) {
      o("add-full-stock", u);
    }
    return s({
      applyFilter: W,
      removeFilter: ke,
      clearFilters: ie,
      clearSelection: M,
      selectedStock: R,
      filteredStock: Y,
      getUniqueValues: i,
      getFieldRange: A,
      // What is actually on screen, and the component's own selection path.
      // The guided tour picks the first card for a customer who has chosen
      // nothing yet, and it has to go through `toggleSelection` rather than
      // writing `selectedStock` — that handler owns the localStorage sync and
      // the `stock-added` emit the checkout flow is driven by.
      groupedStock: Le,
      toggleSelection: ne,
      // The material modal's size table (Ecommerce.vue).
      syncSelectionIds: Ft
    }), (u, g) => {
      const _ = jt("Icon");
      return n(), a("section", {
        id: "stock-filter",
        class: "smartcut-content",
        "aria-label": k(y)("stockFilter.catalogue_aria")
      }, [
        Se.value ? (n(), J(Qt("script"), {
          key: 0,
          type: "application/ld+json",
          innerHTML: Se.value
        }, null, 8, ["innerHTML"])) : h("", !0),
        e.debug ? (n(), a("div", io, [
          g[17] || (g[17] = m("div", { style: { "font-weight": "bold", color: "#ff0", "margin-bottom": "8px" } }, "StockFilter Debug", -1)),
          m("div", ro, [
            g[8] || (g[8] = m("strong", { style: { color: "#0ff" } }, "savedSelections (localStorage 'stock-filter-selections'):", -1)),
            m("pre", co, c(JSON.stringify(k(ue), null, 2)), 1)
          ]),
          m("div", uo, [
            m("strong", fo, "selectedStock (" + c(k(R).length) + " items):", 1),
            (n(!0), a(j, null, ee(k(R), (T) => (n(), a("div", {
              key: k(se)(T),
              style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "var(--radius-box)" }
            }, [
              m("div", null, [
                g[9] || (g[9] = m("span", { style: { color: "#ff0" } }, "getStockId:", -1)),
                fe(" " + c(k(se)(T)), 1)
              ]),
              m("div", null, [
                g[10] || (g[10] = m("span", { style: { color: "#ff0" } }, "db_id:", -1)),
                fe(" " + c(T.db_id || "(none)"), 1)
              ]),
              m("div", null, [
                g[11] || (g[11] = m("span", { style: { color: "#ff0" } }, "code:", -1)),
                fe(" " + c(T.code || "(none)"), 1)
              ]),
              m("div", null, [
                g[12] || (g[12] = m("span", { style: { color: "#ff0" } }, "material:", -1)),
                fe(" " + c(T.material), 1)
              ]),
              m("div", null, [
                g[13] || (g[13] = m("span", { style: { color: "#ff0" } }, "name:", -1)),
                fe(" " + c(T.name), 1)
              ]),
              m("div", null, [
                g[14] || (g[14] = m("span", { style: { color: "#ff0" } }, "l×w×t:", -1)),
                fe(" " + c(T.l) + " × " + c(T.w) + " × " + c(T.t), 1)
              ]),
              m("div", null, [
                g[15] || (g[15] = m("span", { style: { color: "#ff0" } }, "variant:", -1)),
                fe(" " + c(T.variant || "(none)"), 1)
              ])
            ]))), 128))
          ]),
          m("div", mo, [
            m("strong", vo, "materialStockMap (" + c(me.value.size) + " entries):", 1),
            (n(!0), a(j, null, ee(me.value, ([T, q]) => (n(), a("div", {
              key: T,
              style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "var(--radius-box)" }
            }, [
              m("div", null, [
                g[16] || (g[16] = m("span", { style: { color: "#ff0" } }, "key:", -1)),
                fe(" " + c(T) + " → ", 1),
                m("span", go, c(q.length) + " InputStock(s)", 1)
              ]),
              (n(!0), a(j, null, ee(q, (H, te) => (n(), a("div", {
                key: te,
                style: { "margin-left": "12px" }
              }, c(H.material) + " " + c(H.l) + "×" + c(H.w) + "×" + c(H.t) + " db_id=" + c(H.db_id || "(none)") + " code=" + c(H.code || "(none)"), 1))), 128))
            ]))), 128))
          ])
        ])) : h("", !0),
        e.config.enableSearch || e.config.sortOptions.length > 0 ? (n(), a("div", ho, [
          e.config.enableSearch ? (n(), J(kl, {
            key: 0,
            modelValue: k(d),
            "onUpdate:modelValue": g[0] || (g[0] = (T) => Ye(d) ? d.value = T : null)
          }, null, 8, ["modelValue"])) : h("", !0),
          e.config.sortOptions.length > 0 ? (n(), J(pl, {
            key: 1,
            "sort-by": k(p),
            "onUpdate:sortBy": g[1] || (g[1] = (T) => Ye(p) ? p.value = T : null),
            "sort-order": k(I),
            "onUpdate:sortOrder": g[2] || (g[2] = (T) => Ye(I) ? I.value = T : null),
            "available-fields": e.config.sortOptions
          }, null, 8, ["sort-by", "sort-order", "available-fields"])) : h("", !0)
        ])) : h("", !0),
        U.value.length > 0 || e.preAppliedChips.length > 0 ? (n(), J(Ma, {
          key: 3,
          "filter-configs": U.value,
          "active-filters": k(P),
          "get-unique-values": k(i),
          "get-field-range": k(A),
          "get-filter-option-counts": k(Z),
          "pre-applied-chips": e.preAppliedChips,
          onApplyFilter: k(W),
          onRemoveFilter: k(ke),
          onClearFilters: k(ie)
        }, null, 8, ["filter-configs", "active-filters", "get-unique-values", "get-field-range", "get-filter-option-counts", "pre-applied-chips", "onApplyFilter", "onRemoveFilter", "onClearFilters"])) : h("", !0),
        ve(ao, {
          "total-results": ze.value,
          "display-mode": k(N),
          loading: We.value,
          "has-active-filters": k(P).length > 0,
          "current-page": je.value,
          "total-pages": be.value,
          "visible-columns": we.value,
          "onUpdate:displayMode": g[4] || (g[4] = (T) => N.value = T),
          onClearFilters: k(ie),
          onGoToPage: Qe
        }, {
          default: Ae(() => [
            (n(!0), a(j, null, ee(Le.value, (T, q) => (n(), J(Fs, {
              key: T.groupKey,
              "is-first-result": q === 0,
              stock: T.representative,
              "is-selected": k(S)(T.representative),
              "display-label": Ge.value.get(k(se)(T.representative)),
              "format-price": e.formatPrice,
              "button-color": e.colors.button,
              "button-text-color": e.colors.buttonText,
              locale: e.locale,
              tax: e.tax,
              "display-mode": k(N),
              "unit-system": e.unitSystem,
              "visible-columns": we.value,
              "api-url": e.serverPagination?.apiUrl,
              "detail-href": e.detailHrefFor?.(T.representative),
              "allow-full-stock-purchase": e.config.allowFullStockPurchase,
              group: T.items.length > 1 ? T : void 0,
              "selected-thicknesses": T.items.length > 1 ? Ne(T) : void 0,
              "filtered-out-thicknesses": T.items.length > 1 ? k(Ve)(T) : void 0,
              onToggleSelection: ne,
              onToggleGroup: Ue,
              onSelectGroup: Xe,
              onDeselectGroup: rt,
              onToggleThickness: Ct,
              onOpenDetail: g[3] || (g[3] = (H) => u.$emit("open-detail", H)),
              onOrderSample: Lt,
              onAddFullStock: Mt
            }, null, 8, ["is-first-result", "stock", "is-selected", "display-label", "format-price", "button-color", "button-text-color", "locale", "tax", "display-mode", "unit-system", "visible-columns", "api-url", "detail-href", "allow-full-stock-purchase", "group", "selected-thicknesses", "filtered-out-thicknesses"]))), 128))
          ]),
          _: 1
        }, 8, ["total-results", "display-mode", "loading", "has-active-filters", "current-page", "total-pages", "visible-columns", "onClearFilters"]),
        ve(Wt, { name: "selection-bar" }, {
          default: Ae(() => [
            l.showSelectionBar && k(R).length > 0 ? (n(), a("div", ko, [
              m("div", po, [
                m("span", bo, c(k(y)("stockFilter.selected_materials", { count: k(R).length })), 1),
                m("button", {
                  type: "button",
                  class: "c-btn c-btn--sm",
                  style: ae(Oe.value),
                  onClick: g[5] || (g[5] = (T) => X.value = !X.value)
                }, [
                  m("span", yo, c(X.value ? k(y)("stockFilter.show_all") : k(y)("stockFilter.show_selected")), 1),
                  m("span", _o, c(X.value ? k(y)("stockFilter.show_all_short") : k(y)("stockFilter.show_selected_short")), 1)
                ], 4),
                m("button", {
                  type: "button",
                  class: "c-btn c-btn--sm c-btn--delete selection-bar__clear",
                  style: ae(He.value),
                  "aria-label": k(y)("stockFilter.clear"),
                  title: k(y)("stockFilter.clear"),
                  onClick: Pt
                }, [
                  ve(_, {
                    icon: ["fass", "trash"],
                    "aria-hidden": "true"
                  }),
                  m("span", $o, c(k(y)("stockFilter.clear")), 1)
                ], 12, So)
              ]),
              k(xe) ? (n(), J(sa, {
                key: 0,
                class: "selection-bar__materials",
                variant: "bar",
                "allow-empty": "",
                materials: k(R),
                onRemove: Tt
              }, null, 8, ["materials"])) : h("", !0),
              m("button", {
                type: "button",
                class: Q(["c-btn c-btn--md selection-bar__confirm", { "selection-bar__confirm--shake": Te.value }]),
                "data-tour": "catalogue-create-cutlist",
                style: ae(Oe.value),
                onAnimationend: g[6] || (g[6] = (T) => Te.value = !1),
                onClick: g[7] || (g[7] = (T) => o("selection-confirmed", k(R)))
              }, c(k(y)("stockFilter.create_cut_list")), 39)
            ])) : h("", !0)
          ]),
          _: 1
        })
      ], 8, oo);
    };
  }
});
export {
  Ao as default
};
