import { x as k, V as pt, j as re, o as n, c as o, F as U, e as J, b as $, d as r, m as ge, u as v, t as u, k as ae, i as te, p as Te, s as Q, f as Y, w as ee, n as ie, g as He, W as bt, X as yt, A as Ne, h as Z, a as $t, R as St, Y as wt, l as Ct, H as _t, Z as je, _ as xt } from "./vendor-vue-DgWtLhNd.js";
import { S as Ft, _ as Pt, L as at, G as Tt, H as et, B as Mt, J as tt, M as Lt, d as Rt, K as zt, u as Ot } from "./EcommerceCalculator-XURpPo_L.js";
import { tRaw as At, t as h, tData as Ut } from "./i18n-CfU4hyQn.js";
import { u as It, g as se, S as Dt } from "./Vanilla-DfYpkQwZ.js";
import { b as Nt } from "./NestingShape-DaCRF7Yh.js";
import { t as Be, u as Bt, b as qt, e as Et, f as Vt, d as it } from "./pricing-discount-BNSjZsen.js";
import { Icon as Ge } from "./index-Duz5V00l.js";
import { _ as fe } from "./Launch-BILPOA7m.js";
import { C as Kt, a as jt } from "./CatalogueSort-_n7lKRya.js";
const Ee = "search", Qe = /* @__PURE__ */ new Set([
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
function lt(e, i) {
  if (e instanceof URLSearchParams) return e.get(i);
  const t = e?.[i];
  return t == null ? null : Array.isArray(t) ? t[0] ?? null : String(t);
}
function Ht(e) {
  return e instanceof URLSearchParams ? [.../* @__PURE__ */ new Set([...e.keys()])] : Object.keys(e ?? {});
}
function Gt(e) {
  const i = /^(-?[\d.]*)-(-?[\d.]*)$/.exec(e.trim());
  if (!i) return null;
  const t = i[1] === "" ? void 0 : Number(i[1]), l = i[2] === "" ? void 0 : Number(i[2]);
  return t !== void 0 && !Number.isFinite(t) || l !== void 0 && !Number.isFinite(l) || t === void 0 && l === void 0 ? null : {
    ...t !== void 0 && { min: t },
    ...l !== void 0 && { max: l }
  };
}
function Qt(e, i) {
  if (i === "multiselect") {
    const l = e.split(",").map((s) => s.trim()).filter(Boolean);
    return l.length ? l : null;
  }
  if (i === "range") return Gt(e);
  if (i === "boolean") {
    const l = e.trim().toLowerCase();
    return l === "true" || l === "1" || l === "yes" ? !0 : null;
  }
  const t = e.trim();
  return t === "" ? null : t;
}
function Jt(e, i) {
  const t = { activeFilters: [], searchQuery: "" };
  if (!e) return t;
  const l = new Map((i ?? []).map((g) => [g.field, g])), s = [];
  for (const g of Ht(e)) {
    if (g === Ee || Qe.has(g)) continue;
    const L = l.get(g);
    if (!L) continue;
    const F = lt(e, g);
    if (F == null) continue;
    const P = Qt(F, L.type);
    P != null && s.push({ field: L.field, value: P, type: L.type });
  }
  const c = lt(e, Ee);
  return { activeFilters: s, searchQuery: c ? String(c).trim() : "" };
}
function Wt(e, i, t) {
  const l = {};
  for (const c of t ?? [])
    Qe.has(c.field) || (l[c.field] = void 0);
  l[Ee] = void 0;
  for (const c of e ?? []) {
    if (Qe.has(c.field)) continue;
    const g = Yt(c);
    g != null && (l[c.field] = g);
  }
  const s = (i || "").trim();
  return s && (l[Ee] = s), l;
}
function Yt(e) {
  const { value: i, type: t } = e;
  if (i == null) return null;
  if (t === "multiselect") {
    const s = (Array.isArray(i) ? i : [i]).map(String).filter(Boolean);
    return s.length ? s.join(",") : null;
  }
  if (t === "range") {
    const { min: s, max: c } = i ?? {};
    return s == null && c == null ? null : `${s ?? ""}-${c ?? ""}`;
  }
  if (t === "boolean") return i ? "true" : null;
  const l = String(i).trim();
  return l === "" ? null : l;
}
const Xt = 5e3, qe = /* @__PURE__ */ new Map(), Zt = /[-_]\d+(?:_\d+)?x\d+(?:_\d+)?$/;
function el(e) {
  if (!e) return e;
  const i = qe.get(e);
  if (i !== void 0) return i;
  const t = e.replace(Zt, "");
  return qe.size >= Xt && qe.clear(), qe.set(e, t), t;
}
const tl = [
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
function ll(e) {
  const i = [];
  for (const l of tl) {
    const s = e[l];
    i.push(s != null ? String(s) : "");
  }
  e.variant ? i.push(el(e.code ?? "")) : i.push("");
  const t = e.extras;
  if (t)
    for (const l of Ft)
      i.push(t[l] ? "1" : "0");
  else
    i.push("0000");
  return i.join("");
}
function Je(e) {
  return e.length > 0 && e[0].thicknessGroup ? sl(e) : nl(e);
}
function sl(e) {
  const i = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), l = [];
  for (const c of e) {
    const g = c.thicknessGroup;
    if (!g) {
      const F = `__solo_${c.db_id || Math.random()}`;
      i.set(F, [c]), l.push(F);
      continue;
    }
    const L = g.groupKey;
    i.has(L) || (i.set(L, []), t.set(L, g), l.push(L)), i.get(L).push(c);
  }
  const s = [];
  for (const c of l) {
    const g = i.get(c);
    g.sort((F, P) => (F.t ?? 0) - (P.t ?? 0));
    const L = t.get(c);
    s.push({
      groupKey: c,
      items: g,
      thicknesses: L?.thicknesses || g.map((F) => F.t).filter((F) => F != null),
      dimensions: L?.dimensions || rt(g),
      representative: g[0],
      priceRange: L?.priceRange || null,
      weightRange: L?.weightRange || null
    });
  }
  return s;
}
function rt(e) {
  const i = /* @__PURE__ */ new Set(), t = [];
  for (const l of e) {
    if (typeof l.l != "number" || typeof l.w != "number") continue;
    const s = `${l.l}x${l.w}`;
    i.has(s) || (i.add(s), t.push({ l: l.l, w: l.w }));
  }
  return t;
}
function nl(e) {
  const i = /* @__PURE__ */ new Map(), t = [];
  for (const s of e) {
    if (s.t == null) {
      const g = `__solo_${s.db_id || Math.random()}`;
      i.set(g, [s]), t.push(g);
      continue;
    }
    const c = ll(s);
    i.has(c) || (i.set(c, []), t.push(c)), i.get(c).push(s);
  }
  const l = [];
  for (const s of t) {
    const c = i.get(s);
    c.sort((y, S) => (y.t ?? 0) - (S.t ?? 0));
    const g = [...new Set(c.map((y) => y.t).filter((y) => y != null))].sort((y, S) => y - S), L = c.map((y) => y.cost).filter((y) => y != null && y > 0);
    let F = null;
    if (L.length > 1) {
      const y = Math.min(...L), S = Math.max(...L);
      y !== S && (F = { min: y, max: S });
    }
    const P = c.map((y) => y.weight).filter((y) => y != null && y > 0);
    let C = null;
    if (P.length > 1) {
      const y = Math.min(...P), S = Math.max(...P);
      y !== S && (C = { min: y, max: S });
    }
    l.push({
      groupKey: s,
      items: c,
      thicknesses: g,
      dimensions: rt(c),
      representative: c[0],
      priceRange: F,
      weightRange: C
    });
  }
  return l;
}
function st(e, i) {
  const t = i.find((s) => s.field === "t");
  if (!t) return !1;
  const l = t.value;
  return Array.isArray(l) ? !l.some((s) => Number(s) === e) : l != null ? Number(l) !== e : !1;
}
function ol(e, i) {
  const t = k(() => Je(e.value));
  function l(F, P) {
    return F.items.find((C) => C.t === P);
  }
  function s(F, P, C, y) {
    return F.items.find((S) => S.l === P && S.w === C && S.t === y);
  }
  function c(F, P, C) {
    const y = /* @__PURE__ */ new Set();
    for (const S of F.items)
      S.l === P && S.w === C && typeof S.t == "number" && y.add(S.t);
    return [...y].sort((S, R) => S - R);
  }
  function g(F, P) {
    const C = /* @__PURE__ */ new Set(), y = [];
    for (const S of F.items) {
      if (S.t !== P || typeof S.l != "number" || typeof S.w != "number") continue;
      const R = `${S.l}x${S.w}`;
      C.has(R) || (C.add(R), y.push({ l: S.l, w: S.w }));
    }
    return y;
  }
  function L(F) {
    const P = /* @__PURE__ */ new Set();
    for (const C of F.thicknesses)
      st(C, i.value) && P.add(C);
    return P;
  }
  return {
    groupedStock: t,
    getItemForThickness: l,
    getItemForCombo: s,
    getThicknessesForDimension: c,
    getDimensionsForThickness: g,
    getFilteredOutThicknesses: L,
    isThicknessFilteredOut: st
  };
}
const al = { length: 1, area: 2, weight: 2, density: 1 }, il = 2;
function rl(e) {
  return typeof e == "number" ? Number.isFinite(e) : e.trim() !== "" && Number.isFinite(Number(e));
}
function cl(e) {
  const i = () => pt(e) ?? "metric";
  function t(S) {
    return At(Bt(S, i()));
  }
  function l(S, R, E) {
    return E.numberFormat ? Nt({ v: S, nf: E.numberFormat, dp: R ?? 2, fr: E.fractionRoundTo ?? 0 }) : R == null ? String(S) : S.toFixed(R);
  }
  function s(S, R, E, j, G = al[S]) {
    const V = i();
    if (!rl(R)) return String(R);
    const x = E(Number(R), V);
    if (V === "metric" && j.dp == null && !j.numberFormat)
      return x === Number(R) ? String(R) : String(x);
    const O = j.dp ?? (V === "imperial" ? G : void 0);
    return l(x, O, j);
  }
  function c(S, R, E) {
    return E === !1 ? S : `${S} ${t(R)}`;
  }
  function g(S, R = {}) {
    return c(s("length", S, Be, R), "length", R.unit);
  }
  function L(S, R = {}) {
    return c(s("area", S, qt, R), "area", R.unit);
  }
  function F(S, R = {}) {
    return c(s("weight", S, Et, R), "weight", R.unit);
  }
  function P(S, R = {}) {
    return c(s("density", S, Vt, R), "density", R.unit);
  }
  function C(S, R, E, j = {}) {
    const G = [
      s("length", S, Be, j),
      s("length", R, Be, j)
    ];
    E != null && E !== "" && G.push(s("length", E, Be, j, il));
    const V = G.join(" × "), x = j.unit ?? !0, O = x === "imperial" ? i() === "imperial" : x;
    return c(V, "length", O);
  }
  function y(S, R = {}) {
    return `${R.dp == null ? String(S) : S.toFixed(R.dp)}%`;
  }
  return {
    unitSystem: i,
    formatLength: g,
    formatArea: L,
    formatWeight: F,
    formatDensity: P,
    formatDimensions: C,
    formatPercent: y
  };
}
const ul = {
  key: 0,
  class: "supplier-links"
}, dl = ["href"], fl = /* @__PURE__ */ re({
  __name: "SupplierLinks",
  props: {
    links: { default: () => [] }
  },
  setup(e, { expose: i }) {
    function t(l) {
      const s = (l.url || "").toLowerCase(), c = (l.label || "").toLowerCase();
      return /\.pdf(\?|$|#)/.test(s) || c.includes("pdf") ? "file-pdf" : /\/3d|\bviewer\b|visualization/.test(s) || c.includes("3d") || c.includes("viewer") ? "cube" : c.includes("spec") || c.includes("datasheet") ? "file-lines" : "arrow-up-right-from-square";
    }
    return i({ iconNameFor: t }), (l, s) => e.links.length ? (n(), o("ul", ul, [
      (n(!0), o(U, null, J(e.links, (c) => (n(), o("li", {
        key: c.url,
        class: "supplier-links__item"
      }, [
        r("a", {
          href: c.url,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "supplier-links__link"
        }, [
          ge(v(Ge), {
            icon: ["fass", t(c)],
            class: "supplier-links__icon"
          }, null, 8, ["icon"]),
          r("span", null, u(c.label), 1)
        ], 8, dl)
      ]))), 128))
    ])) : $("", !0);
  }
}), ml = /* @__PURE__ */ fe(fl, [["__scopeId", "data-v-71608431"]]), vl = ["aria-label"], gl = { key: 0 }, hl = {
  key: 0,
  class: "bim-description"
}, kl = {
  key: 1,
  class: "bim-empty"
}, pl = { key: 1 }, bl = { class: "bim-empty" }, yl = /* @__PURE__ */ re({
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
    const i = e, t = Q(!1), l = Q(!1), s = Q(null), c = () => typeof i.description == "string" && i.description.trim() !== "" || Array.isArray(i.urls) && i.urls.length > 0;
    let g = "";
    async function L() {
      if (!i.open) return;
      if (c()) {
        s.value = {
          name: i.brandName,
          fullDescription: i.description,
          urls: i.urls || []
        }, t.value = !1, l.value = !1;
        return;
      }
      if (!i.brandName || !i.catalogueKey || !i.apiUrl) {
        l.value = !0;
        return;
      }
      const F = `${i.catalogueKey}::${i.brandName}`;
      if (!(F === g && s.value)) {
        g = F, t.value = !0, l.value = !1, s.value = null;
        try {
          const C = `${i.apiUrl.endsWith("/") ? i.apiUrl : i.apiUrl + "/"}catalogues/${encodeURIComponent(i.catalogueKey)}/categories/${encodeURIComponent(i.brandName)}`, y = await fetch(C, { credentials: "include" });
          if (!y.ok) {
            l.value = !0;
            return;
          }
          s.value = await y.json();
        } catch {
          l.value = !0;
        } finally {
          t.value = !1;
        }
      }
    }
    return ae(
      () => [i.open, i.brandName, i.catalogueKey, i.description, i.urls],
      L,
      { immediate: !0, deep: !0 }
    ), (F, P) => (n(), te(Pt, {
      size: "sm",
      compact: !1,
      open: e.open,
      onClosed: P[2] || (P[2] = (C) => F.$emit("close"))
    }, {
      header: Te(() => [
        r("div", null, [
          r("h3", null, u(e.brandName), 1),
          t.value ? (n(), te(at, {
            key: 0,
            size: "small",
            label: v(h)("ecommerce.common.loading_short"),
            class: "bim-sub"
          }, null, 8, ["label"])) : $("", !0)
        ]),
        r("button", {
          class: "bim-close",
          "aria-label": v(h)("ecommerce.common.close"),
          onClick: P[0] || (P[0] = (C) => F.$emit("close"))
        }, "×", 8, vl)
      ]),
      footer: Te(() => [
        r("button", {
          class: "c-btn",
          onClick: P[1] || (P[1] = (C) => F.$emit("close"))
        }, u(v(h)("actions.done")), 1)
      ]),
      default: Te(() => [
        !t.value && !l.value && s.value ? (n(), o("div", gl, [
          s.value.fullDescription ? (n(), o("p", hl, u(s.value.fullDescription), 1)) : (n(), o("p", kl, u(v(h)("ecommerce.brand.no_description")), 1)),
          ge(ml, {
            links: s.value.urls || []
          }, null, 8, ["links"])
        ])) : !t.value && l.value ? (n(), o("div", pl, [
          r("p", bl, u(v(h)("ecommerce.brand.no_information")), 1)
        ])) : $("", !0)
      ]),
      _: 1
    }, 8, ["open"]));
  }
}), $l = /* @__PURE__ */ fe(yl, [["__scopeId", "data-v-f635a092"]]), Sl = { class: "extras-available" }, wl = { class: "extras-available__label" }, Cl = /* @__PURE__ */ re({
  __name: "ExtrasAvailable",
  props: {
    extras: { default: null },
    sampleEnabled: { type: Boolean, default: !1 },
    variant: { default: "badges" }
  },
  setup(e, { expose: i }) {
    const t = {
      banding: "stockFilter.banding",
      finish: "stockFilter.finishOption",
      planing: "stockFilter.planing",
      machining: "stockFilter.machining"
    }, l = ["banding", "finish", "planing", "machining"], s = e, c = k(() => s.extras && typeof s.extras == "object" ? s.extras : {}), g = k(() => {
      const P = [];
      s.sampleEnabled && P.push({ key: "sample", label: h("stockFilter.samplesAvailable") });
      for (const C of l)
        c.value[C] && P.push({ key: C, label: h(t[C]) });
      return P;
    }), L = k(() => {
      const P = [];
      for (const [C, y] of Object.entries(c.value)) {
        if (!y) continue;
        const S = typeof y == "object" && y !== null && "name" in y ? y.name : void 0;
        P.push({ key: C, label: String(S || C) });
      }
      return P;
    }), F = k(() => s.variant === "badges" ? g.value.length > 0 : L.value.length > 0);
    return i({ hasAny: F, badgeEntries: g, lozengeEntries: L }), (P, C) => (n(), o("div", Sl, [
      e.variant === "badges" ? (n(!0), o(U, { key: 0 }, J(g.value, (y) => (n(), o("span", {
        key: y.key,
        class: Y(["c-badge", `extras-badge--${y.key}`])
      }, u(y.label), 3))), 128)) : (n(), o(U, { key: 1 }, [
        r("span", wl, u(v(h)("ecommerce.itemDetail.available")), 1),
        (n(!0), o(U, null, J(L.value, (y) => (n(), o("span", {
          key: y.key,
          class: "c-loz c-loz--xs c-loz--pill"
        }, u(y.label), 1))), 128))
      ], 64))
    ]));
  }
}), _l = /* @__PURE__ */ fe(Cl, [["__scopeId", "data-v-d96c681f"]]), xl = {
  key: 0,
  class: "full-stock__options"
}, Fl = { class: "full-stock__option" }, Pl = ["value"], Tl = ["aria-label"], Ml = ["disabled", "onClick"], Ll = { class: "full-stock__qty-value" }, Rl = ["onClick"], zl = { class: "full-stock__buy" }, Ol = ["aria-label"], Al = ["disabled"], Ul = { class: "full-stock__qty-value" }, Il = /* @__PURE__ */ re({
  __name: "FullStockBuy",
  props: {
    stock: {},
    allowed: { type: Boolean, default: !1 },
    unitPrice: {},
    fullStockOptions: { default: () => [] },
    formatPrice: {},
    locale: { default: "en-US" },
    buttonColor: { default: "#0e7fa6" },
    buttonTextColor: { default: "#ffffff" }
  },
  emits: ["add-full-stock"],
  setup(e, { emit: i }) {
    const t = e, l = i, s = Q(1), c = Q([]), g = Q({}), L = Q({}), F = k(
      () => Tt(t.stock, t.allowed) && t.stock?.cost != null && t.stock.cost > 0
    ), P = k(() => t.fullStockOptions ?? []);
    function C(x) {
      return g.value[x] ?? s.value;
    }
    function y(x, O) {
      g.value = { ...g.value, [x]: Math.max(1, Math.floor(O) || 1) }, L.value = { ...L.value, [x]: !0 };
    }
    function S(x) {
      y(x, C(x) + 1);
    }
    function R(x) {
      y(x, C(x) - 1);
    }
    const E = k(
      () => P.value.filter((x) => c.value.includes(x.id)).map((x) => ({ ...x, quantity: C(x.id) }))
    );
    function j() {
      s.value++;
    }
    function G() {
      s.value = Math.max(1, s.value - 1);
    }
    ae(s, (x) => {
      for (const O of c.value)
        L.value[O] || (g.value = { ...g.value, [O]: x });
    });
    function V() {
      F.value && (l("add-full-stock", {
        quantity: Math.max(1, Math.floor(s.value)),
        options: E.value,
        unitPrice: t.unitPrice
      }), s.value = 1, c.value = [], g.value = {}, L.value = {});
    }
    return (x, O) => F.value ? (n(), o("div", {
      key: 0,
      class: "stock-filter-card__full-stock",
      onClick: O[1] || (O[1] = ee(() => {
      }, ["stop"]))
    }, [
      P.value.length ? (n(), o("div", xl, [
        (n(!0), o(U, null, J(P.value, (K) => (n(), o("div", {
          key: K.id,
          class: "full-stock__option-row"
        }, [
          r("label", Fl, [
            He(r("input", {
              type: "checkbox",
              value: K.id,
              "onUpdate:modelValue": O[0] || (O[0] = (ne) => c.value = ne)
            }, null, 8, Pl), [
              [bt, c.value]
            ]),
            r("span", null, u(K.label) + " (+" + u(e.formatPrice(K.price, e.locale)) + ")", 1)
          ]),
          c.value.includes(K.id) ? (n(), o("div", {
            key: 0,
            class: "full-stock__option-qty",
            role: "group",
            "aria-label": v(Ut)("stockFilter.option_quantity", { label: K.label })
          }, [
            r("button", {
              type: "button",
              class: "full-stock__qty-btn",
              disabled: C(K.id) <= 1,
              onClick: ee((ne) => R(K.id), ["stop"])
            }, "−", 8, Ml),
            r("span", Ll, u(C(K.id)), 1),
            r("button", {
              type: "button",
              class: "full-stock__qty-btn",
              onClick: ee((ne) => S(K.id), ["stop"])
            }, "+", 8, Rl)
          ], 8, Tl)) : $("", !0)
        ]))), 128))
      ])) : $("", !0),
      r("div", zl, [
        r("div", {
          class: "full-stock__qty",
          role: "group",
          "aria-label": v(h)("stockFilter.quantity")
        }, [
          r("button", {
            type: "button",
            class: "full-stock__qty-btn",
            disabled: s.value <= 1,
            onClick: ee(G, ["stop"])
          }, "−", 8, Al),
          r("span", Ul, u(s.value), 1),
          r("button", {
            type: "button",
            class: "full-stock__qty-btn",
            onClick: ee(j, ["stop"])
          }, "+")
        ], 8, Ol),
        r("button", {
          type: "button",
          class: "c-btn c-btn--sm full-stock__add",
          style: ie({ backgroundColor: e.buttonColor, color: e.buttonTextColor }),
          onClick: ee(V, ["stop"])
        }, u(s.value > 1 ? v(h)("stockFilter.add_full_sheets", { count: s.value }) : v(h)("stockFilter.add_full_sheet")), 5)
      ])
    ])) : $("", !0);
  }
}), Dl = /* @__PURE__ */ fe(Il, [["__scopeId", "data-v-654a97f4"]]);
function Nl(e, i, t = !1) {
  const l = t ? " [B]" : "";
  return i === "imperial" ? `${(e / 25.4).toFixed(2)}"${l}` : `${e}mm${l}`;
}
const Bl = ["src", "alt"], ql = ["src", "alt"], El = ["title"], Vl = /* @__PURE__ */ re({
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
  setup(e, { emit: i }) {
    const t = e, l = i, s = Q(!1), c = Q(!1), g = k(() => t.size !== "detail"), L = k(() => (!t.imageUrl || c.value) && !!t.colorHex), F = k(() => L.value ? { background: t.colorHex } : void 0);
    return ae(() => t.imageUrl, () => {
      s.value = !1, c.value = !1;
    }), ae(L, (P) => l("update:hexThumb", P), { immediate: !0 }), (P, C) => g.value ? (n(), o(U, { key: 0 }, [
      r("div", {
        class: Y(["media-block__placeholder", `media-block__placeholder--${e.size}`, e.placeholderClass]),
        style: ie(F.value)
      }, null, 6),
      e.imageUrl && !c.value ? (n(), o("img", {
        key: 0,
        class: Y([
          "media-block__image",
          `media-block__image--${e.size}`,
          e.imageClass,
          s.value ? "media-block__image--loaded" : "",
          s.value ? e.imageLoadedClass : ""
        ]),
        src: e.imageUrl,
        alt: e.alt,
        loading: "lazy",
        onLoad: C[0] || (C[0] = (y) => s.value = !0),
        onError: C[1] || (C[1] = (y) => c.value = !0)
      }, null, 42, Bl)) : $("", !0)
    ], 64)) : (n(), o(U, { key: 1 }, [
      e.imageUrl && !c.value ? (n(), o("img", {
        key: 0,
        class: Y([
          "media-block__image",
          `media-block__image--${e.size}`,
          e.imageClass,
          s.value ? "media-block__image--loaded" : "",
          s.value ? e.imageLoadedClass : ""
        ]),
        src: e.imageUrl,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onLoad: C[2] || (C[2] = (y) => s.value = !0),
        onError: C[3] || (C[3] = (y) => c.value = !0)
      }, null, 42, ql)) : e.colorHex ? (n(), o("div", {
        key: 1,
        class: Y(["media-block__swatch", `media-block__swatch--${e.size}`, e.swatchClass]),
        style: ie({ background: e.colorHex }),
        title: e.colorName || "",
        "aria-hidden": "true"
      }, null, 14, El)) : $("", !0)
    ], 64));
  }
}), nt = /* @__PURE__ */ fe(Vl, [["__scopeId", "data-v-b7ba4390"]]), Kl = {
  key: 0,
  class: "price__value"
}, jl = {
  key: 0,
  class: "price__original"
}, Hl = {
  key: 1,
  class: "c-loz c-loz--sm c-loz--pill c-loz--solid c-loz--danger price__badge"
}, Gl = /* @__PURE__ */ re({
  __name: "PriceBlock",
  props: {
    cost: { default: null },
    discount: { default: null },
    priceRange: { default: null },
    formatPrice: {},
    locale: { default: "en-US" }
  },
  setup(e, { expose: i }) {
    const t = e, l = k(() => typeof t.discount == "number" && t.discount > 0), s = k(() => t.cost ? it(t.cost, t.discount) : 0), c = k(() => t.cost ? t.formatPrice(t.cost, t.locale) : "N/A"), g = k(() => t.cost ? t.formatPrice(s.value, t.locale) : "N/A"), L = k(() => {
      const F = t.priceRange;
      return F ? `${t.formatPrice(F.min, t.locale)} – ${t.formatPrice(F.max, t.locale)}` : "";
    });
    return i({ hasDiscount: l, discountedPrice: s, formattedPrice: g, formattedOriginalPrice: c, rangeLabel: L }), (F, P) => (n(), o("div", null, [
      L.value ? (n(), o("span", Kl, u(L.value), 1)) : e.cost ? (n(), o(U, { key: 1 }, [
        l.value ? (n(), o("span", jl, u(c.value), 1)) : $("", !0),
        r("span", {
          class: Y(["price__value", { price__discounted: l.value }])
        }, u(g.value), 3),
        l.value ? (n(), o("span", Hl, "-" + u(e.discount) + "%", 1)) : $("", !0)
      ], 64)) : $("", !0)
    ]));
  }
}), ot = /* @__PURE__ */ fe(Gl, [["__scopeId", "data-v-7be4e570"]]), Ql = /* @__PURE__ */ re({
  __name: "SampleButton",
  props: {
    sample: {},
    formatPrice: {},
    locale: { default: "en-US" }
  },
  emits: ["order-sample"],
  setup(e) {
    const i = e, t = k(() => {
      const l = i.sample;
      return l?.enabled ? l.price && l.price > 0 ? `${h("stockFilter.orderSample")} (${i.formatPrice(l.price, i.locale)})` : h("stockFilter.freeSample") : "";
    });
    return (l, s) => e.sample?.enabled ? (n(), o("button", {
      key: 0,
      type: "button",
      class: "c-btn c-btn--sm c-btn--white",
      onClick: s[0] || (s[0] = ee((c) => l.$emit("order-sample"), ["stop"]))
    }, u(t.value), 1)) : $("", !0);
  }
}), Jl = /* @__PURE__ */ fe(Ql, [["__scopeId", "data-v-57ccb611"]]), Wl = ["onKeydown"], Yl = { class: "stock-filter-row__thumb" }, Xl = { class: "stock-filter-row__material" }, Zl = { class: "stock-filter-row__name" }, es = ["href"], ts = {
  key: 0,
  class: "stock-filter-row__code"
}, ls = {
  key: 0,
  class: "stock-filter-row__cell"
}, ss = {
  key: 1,
  class: "stock-filter-row__cell"
}, ns = {
  key: 2,
  class: "stock-filter-row__cell"
}, os = {
  key: 3,
  class: "stock-filter-row__cell"
}, as = {
  key: 4,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, is = {
  key: 5,
  class: "stock-filter-row__color"
}, rs = { key: 1 }, cs = {
  key: 6,
  class: "stock-filter-row__thickness"
}, us = {
  key: 0,
  class: "c-loz-group c-loz-group--tight"
}, ds = ["disabled", "onClick"], fs = {
  key: 1,
  class: "thickness-badge"
}, ms = {
  key: 7,
  class: "stock-filter-row__cell stock-filter-row__cell--center"
}, vs = {
  key: 8,
  class: "stock-filter-row__weight"
}, gs = { class: "stock-filter-row__action" }, hs = ["disabled"], ks = ["onKeydown"], ps = { class: "stock-filter-card__image-wrapper" }, bs = {
  key: 0,
  class: "c-badge stock-filter-card__badge--brand"
}, ys = {
  key: 1,
  class: "c-badge stock-filter-card__badge--thickness"
}, $s = {
  key: 2,
  class: "c-badge stock-filter-card__badge--thickness"
}, Ss = { class: "stock-filter-card__content" }, ws = { class: "stock-filter-card__title" }, Cs = ["href"], _s = {
  key: 0,
  class: "stock-filter-card__code"
}, xs = {
  key: 1,
  class: "stock-filter-card__specs-inline"
}, Fs = {
  key: 2,
  class: "stock-filter-card__quality-chips"
}, Ps = {
  key: 0,
  class: "qc-chip"
}, Ts = {
  key: 1,
  class: "qc-chip"
}, Ms = {
  key: 2,
  class: "qc-chip"
}, Ls = {
  key: 4,
  class: "stock-filter-card__spec-badges"
}, Rs = {
  key: 5,
  class: "stock-filter-card__dimensions"
}, zs = {
  key: 6,
  class: "c-loz-group"
}, Os = ["disabled", "onClick"], As = { class: "stock-filter-card__footer" }, Us = { class: "stock-filter-card__actions" }, Is = ["disabled"], Ds = /* @__PURE__ */ re({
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
    displayMode: { default: "grid" },
    unitSystem: { default: "metric" },
    visibleColumns: { default: () => ({ code: !0, finish: !0, variant: !0, brand: !0, grain: !0, color: !0, category: !0, thickness: !0, weight: !0, price: !0, quantity: !0, tags: !0 }) },
    group: {},
    selectedThicknesses: {},
    filteredOutThicknesses: {},
    detailHref: {},
    apiUrl: {},
    allowFullStockPurchase: { type: Boolean, default: !1 }
  },
  emits: ["toggle-selection", "open-detail", "order-sample", "toggle-thickness", "toggle-group", "select-group", "deselect-group", "add-full-stock"],
  setup(e, { emit: i }) {
    const t = e, l = i, s = Q(!1), c = k(() => t.stock._catalogueKey), g = k(() => et(t.stock)), L = k(() => g.value.brand || g.value.variant || g.value.material || ""), F = k(() => t.stock._hasDetailContent === !0), P = k(() => (t.stock.description || "").trim() || void 0), C = k(() => {
      const m = t.stock.urls;
      return Array.isArray(m) ? m.filter((M) => M && typeof M.url == "string" && M.url.trim()).map((M) => ({ label: String(M.label || M.url), url: String(M.url) })) : [];
    }), y = k(() => !!P.value || C.value.length > 0), S = k(() => t.stock._source === "library"), R = (m) => {
      const M = et(m), H = Array.isArray(m?.urls) ? m.urls.filter((T) => T && typeof T.url == "string" && T.url.trim()).map((T) => `${T.label || T.url}|${T.url}`) : [];
      return JSON.stringify([
        (m?.description || "").trim(),
        H,
        m?._catalogueKey || "",
        m?._hasDetailContent === !0,
        M.brand || M.variant || M.material || ""
      ]);
    }, E = k(() => {
      const m = t.group?.items;
      if (!m || m.length < 2) return !0;
      const M = R(m[0]);
      return m.every((H) => R(H) === M);
    }), j = k(() => B.value && !E.value ? !1 : y.value || S.value && F.value && !!L.value && !!c.value && !!t.apiUrl), G = k(() => t.stock.available !== !1), V = k(() => t.isDisabled), x = k(() => {
      const m = t.stock.color;
      return m && typeof m == "object" && "hex" in m && m.hex ? String(m.hex) : t.stock.colorHex || "";
    }), O = k(() => {
      const m = t.stock.color;
      return typeof m == "string" ? m : m && typeof m == "object" && "name" in m ? String(m.name || "") : "";
    }), K = Q(!t.stock.imageUrl && !!x.value), ne = k(() => x.value ? Mt(x.value) : "#fff"), ce = k(() => {
      if (!t.stock.grain) return "";
      switch (t.stock.grain) {
        case "l":
          return h("fields.grain.length");
        case "w":
          return h("fields.grain.width");
        default:
          return "";
      }
    }), be = k(() => {
      if (!ce.value) return "";
      const m = h("fields.grain");
      return `${m.charAt(0).toUpperCase()}${m.slice(1)}: ${ce.value}`;
    }), w = k(() => {
      const m = [], M = /* @__PURE__ */ new Set(), H = (ve) => {
        if (ve == null) return;
        const de = String(ve).trim();
        if (!de) return;
        const Ce = de.toLowerCase();
        M.has(Ce) || (M.add(Ce), m.push(de));
      }, T = ue.value.toLowerCase(), le = (ve) => {
        if (ve == null) return;
        const de = String(ve).trim();
        !de || T.includes(de.toLowerCase()) || H(de);
      };
      le(g.value.variant);
      const Ue = B.value && t.group?.weightRange ? `${t.group.weightRange.min}–${t.group.weightRange.max}kg` : t.stock.weight ? `${t.stock.weight}kg` : "";
      return Ue && le(Ue), m;
    }), b = k(() => {
      const m = [], M = (g.value.material || "").trim(), H = (t.stock.category || "").trim();
      return M && m.push({ kind: "material", label: M }), H && H.toLowerCase() !== M.toLowerCase() && m.push({ kind: "category", label: H }), m;
    }), { formatDimensions: p, formatLength: z } = cl(() => t.unitSystem);
    function I(m, M) {
      return p(m, M, void 0, { unit: "imperial" });
    }
    const _ = k(() => (t.group?.dimensions?.length ? t.group.dimensions : t.stock.l && t.stock.w ? [{ l: t.stock.l, w: t.stock.w }] : []).map((M) => I(M.l, M.w))), N = k(() => {
      if (t.stock.t == null) return "";
      const m = oe.value ? " [B]" : "";
      return `${z(t.stock.t, { dp: t.unitSystem === "imperial" ? 2 : void 0 })}${m}`;
    }), ye = k(() => {
      const m = t.stock.extras;
      return m ? !!(m.banding || m.finish || m.planing || m.machining) : !1;
    }), B = k(() => t.group && t.group.items.length > 1), Me = k(() => {
      if (!B.value || !t.selectedThicknesses) return !1;
      const m = t.selectedThicknesses.size;
      return m > 0 && m < t.group.thicknesses.length;
    }), me = k(() => !B.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size === t.group.thicknesses.length), D = k(() => !B.value || !t.selectedThicknesses ? t.isSelected : t.selectedThicknesses.size > 0);
    function he(m) {
      return (t.group?.items ?? [t.stock]).some(
        (H) => H?.t === m && !!tt(H)
      );
    }
    const oe = k(() => (t.group?.items ?? [t.stock]).some(
      (M) => !!tt(M)
    )), $e = (m) => Nl(m, t.unitSystem, he(m)), ke = k(() => B.value ? t.group?.priceRange ?? null : null), _e = k(() => t.group?.weightRange ? `${t.group.weightRange.min}–${t.group.weightRange.max}kg` : null);
    function Se(m, M) {
      if (M.stopPropagation(), t.filteredOutThicknesses?.has(m)) return;
      const H = t.group?.items.find((T) => T.t === m);
      H && l("toggle-thickness", H, m);
    }
    function we() {
      !G.value || V.value || (B.value && t.group ? l("toggle-group", t.group) : l("toggle-selection", t.stock));
    }
    function xe() {
      !G.value || V.value || (B.value && t.group ? D.value ? l("deselect-group", t.group) : l("select-group", t.group) : l("toggle-selection", t.stock));
    }
    const Le = k(() => {
      if (!t.group || t.group.thicknesses.length < 2) return "";
      const m = t.group.thicknesses[0], M = t.group.thicknesses[t.group.thicknesses.length - 1];
      return t.unitSystem === "imperial" ? `${(m / 25.4).toFixed(2)}" – ${(M / 25.4).toFixed(2)}"` : `${m} – ${M}mm`;
    }), Ve = k(() => {
      const m = ["60px", "2fr"];
      return t.visibleColumns.finish && m.push("1fr"), t.visibleColumns.brand && m.push("1fr"), t.visibleColumns.variant && m.push("1fr"), t.visibleColumns.category && m.push("1fr"), t.visibleColumns.grain && m.push("80px"), t.visibleColumns.color && m.push("100px"), t.visibleColumns.thickness && m.push(B.value ? "minmax(120px, auto)" : "80px"), t.visibleColumns.quantity && m.push("80px"), t.visibleColumns.weight && m.push("80px"), t.visibleColumns.price && m.push("100px"), m.push("50px"), { "grid-template-columns": m.join(" ") };
    }), ue = k(() => t.displayLabel ? t.displayLabel : g.value.productLabel && g.value.productLabel !== "(unnamed)" ? g.value.productLabel : `${t.stock.material} ${t.stock.l}×${t.stock.w}`), Re = k(() => g.value.code ? g.value.code.toLowerCase() !== ue.value.toLowerCase() : !1);
    function pe() {
      we();
    }
    function ze() {
      l("order-sample", t.stock);
    }
    const Oe = k(() => it(t.stock.cost, t.stock.discount));
    function Ae(m) {
      l("add-full-stock", {
        stock: t.stock,
        quantity: m.quantity,
        options: m.options,
        unitPrice: m.unitPrice
      });
    }
    return (m, M) => {
      const H = yt("tooltip");
      return n(), o(U, null, [
        e.displayMode === "list" ? He((n(), o("article", {
          key: 0,
          class: Y(["stock-filter-row", {
            "stock-filter-row--selected": B.value ? me.value : e.isSelected,
            "stock-filter-row--partial": Me.value,
            "stock-filter-row--unavailable": !G.value,
            "stock-filter-row--disabled": V.value
          }]),
          style: ie(Ve.value),
          role: "button",
          tabindex: "0",
          onClick: pe,
          onKeydown: [
            Ne(pe, ["enter"]),
            Ne(ee(pe, ["prevent"]), ["space"])
          ]
        }, [
          r("div", Yl, [
            ge(nt, {
              size: "row",
              "image-url": e.stock.imageUrl,
              "color-hex": x.value,
              "color-name": O.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-row__thumb-placeholder",
              "image-class": "stock-filter-row__thumb-img",
              "image-loaded-class": "stock-filter-row__thumb-img--loaded",
              "onUpdate:hexThumb": M[0] || (M[0] = (T) => K.value = T)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"])
          ]),
          r("div", Xl, [
            r("h3", Zl, [
              e.detailHref ? (n(), o("a", {
                key: 0,
                href: e.detailHref,
                class: "stock-filter-card__title-link",
                onClick: M[1] || (M[1] = ee((T) => l("open-detail", e.stock), ["stop", "prevent"]))
              }, u(ue.value), 9, es)) : (n(), o(U, { key: 1 }, [
                Z(u(ue.value), 1)
              ], 64))
            ]),
            Re.value ? (n(), o("span", ts, u(g.value.code), 1)) : $("", !0)
          ]),
          e.visibleColumns.finish ? (n(), o("div", ls, u(e.stock.finish || ""), 1)) : $("", !0),
          e.visibleColumns.brand ? (n(), o("div", ss, u(e.stock.brand || ""), 1)) : $("", !0),
          e.visibleColumns.variant ? (n(), o("div", ns, u(e.stock.variant || ""), 1)) : $("", !0),
          e.visibleColumns.category ? (n(), o("div", os, u(e.stock.category || ""), 1)) : $("", !0),
          e.visibleColumns.grain ? (n(), o("div", as, u(ce.value), 1)) : $("", !0),
          e.visibleColumns.color ? (n(), o("div", is, [
            x.value ? (n(), o("span", {
              key: 0,
              class: "color-swatch color-swatch--sm",
              style: ie({ backgroundColor: x.value })
            }, null, 4)) : $("", !0),
            O.value ? (n(), o("span", rs, u(O.value), 1)) : $("", !0)
          ])) : $("", !0),
          e.visibleColumns.thickness ? (n(), o("div", cs, [
            B.value ? (n(), o("div", us, [
              (n(!0), o(U, null, J(e.group.thicknesses, (T) => (n(), o("button", {
                key: T,
                type: "button",
                class: Y(["c-loz c-loz--sm c-loz--pill c-loz--clickable c-loz--custom", {
                  "c-loz--solid": !e.selectedThicknesses?.has(T) && !e.filteredOutThicknesses?.has(T),
                  active: e.selectedThicknesses?.has(T)
                }]),
                style: ie({
                  "--loz-custom-color": e.buttonColor,
                  "--loz-custom-text": e.buttonTextColor,
                  ...!e.selectedThicknesses?.has(T) && !e.filteredOutThicknesses?.has(T) ? { "--loz-bg": e.buttonColor, "--loz-color": e.buttonTextColor, "--loz-border-color": e.buttonColor } : {},
                  ...e.selectedThicknesses?.has(T) ? { "--loz-bg": "var(--surface-selected, #047857)", "--loz-color": "var(--surface-selected-ink, #ffffff)", "--loz-border-color": "var(--surface-selected, #047857)" } : {}
                }),
                disabled: e.filteredOutThicknesses?.has(T),
                onClick: (le) => Se(T, le)
              }, u($e(T)), 15, ds))), 128))
            ])) : e.stock.t != null ? (n(), o("span", fs, [
              Z(u(e.stock.t), 1),
              M[6] || (M[6] = r("small", null, "mm", -1))
            ])) : $("", !0)
          ])) : $("", !0),
          e.visibleColumns.quantity ? (n(), o("div", ms, u(e.stock.unlimitedQuantity ? v(h)("stockFilter.inStock") : e.stock.q), 1)) : $("", !0),
          e.visibleColumns.weight ? (n(), o("div", vs, u(_e.value || (e.stock.weight ? `${e.stock.weight}kg` : "")), 1)) : $("", !0),
          e.visibleColumns.price ? (n(), te(ot, {
            key: 9,
            class: "stock-filter-row__price",
            cost: e.stock.cost,
            discount: e.stock.discount,
            "format-price": e.formatPrice,
            locale: e.locale
          }, null, 8, ["cost", "discount", "format-price", "locale"])) : $("", !0),
          r("div", gs, [
            r("button", {
              type: "button",
              class: Y(["c-btn", { "c-btn--delete": B.value ? D.value : e.isSelected }]),
              disabled: !G.value || V.value,
              onClick: ee(xe, ["stop"])
            }, u((B.value ? D.value : e.isSelected) ? "−" : "+"), 11, hs)
          ])
        ], 46, Wl)), [
          [H, V.value && e.disabledReason ? e.disabledReason : ""]
        ]) : He((n(), o("article", {
          key: 1,
          class: Y(["stock-filter-card", {
            "stock-filter-card--selected": B.value ? me.value : e.isSelected,
            "stock-filter-card--partial": Me.value,
            "stock-filter-card--unavailable": !G.value,
            "stock-filter-card--disabled": V.value
          }]),
          role: "button",
          tabindex: "0",
          onClick: pe,
          onKeydown: [
            Ne(pe, ["enter"]),
            Ne(ee(pe, ["prevent"]), ["space"])
          ]
        }, [
          r("div", ps, [
            ge(nt, {
              size: "card",
              "image-url": e.stock.imageUrl,
              "color-hex": x.value,
              "color-name": O.value,
              alt: e.stock.name || e.stock.material,
              "placeholder-class": "stock-filter-card__image-placeholder",
              "image-class": "stock-filter-card__image",
              "image-loaded-class": "stock-filter-card__image--loaded",
              "onUpdate:hexThumb": M[2] || (M[2] = (T) => K.value = T)
            }, null, 8, ["image-url", "color-hex", "color-name", "alt"]),
            g.value.brand && !ue.value.toLowerCase().includes(g.value.brand.toLowerCase()) ? (n(), o("span", bs, u(g.value.brand), 1)) : $("", !0),
            B.value && Le.value ? (n(), o("span", ys, u(Le.value), 1)) : !B.value && e.stock.t != null ? (n(), o("span", $s, u(N.value), 1)) : $("", !0),
            K.value && O.value ? (n(), o("span", {
              key: 3,
              class: "stock-filter-card__swatch-label",
              style: ie({ color: ne.value })
            }, u(O.value), 5)) : $("", !0)
          ]),
          r("div", Ss, [
            r("h3", ws, [
              e.detailHref ? (n(), o("a", {
                key: 0,
                href: e.detailHref,
                class: "stock-filter-card__title-link",
                onClick: M[3] || (M[3] = ee((T) => l("open-detail", e.stock), ["stop", "prevent"]))
              }, u(ue.value), 9, Cs)) : (n(), o(U, { key: 1 }, [
                Z(u(ue.value), 1)
              ], 64))
            ]),
            Re.value ? (n(), o("div", _s, u(e.stock.code), 1)) : $("", !0),
            w.value.length ? (n(), o("div", xs, [
              (n(!0), o(U, null, J(w.value, (T, le) => (n(), o("span", {
                key: le,
                class: "spec-item"
              }, u(T), 1))), 128))
            ])) : $("", !0),
            O.value && !K.value || e.stock.finish || ce.value ? (n(), o("div", Fs, [
              O.value && !K.value ? (n(), o("span", Ps, [
                x.value ? (n(), o("span", {
                  key: 0,
                  class: "qc-chip__dot",
                  style: ie({ background: x.value })
                }, null, 4)) : $("", !0),
                Z(u(O.value), 1)
              ])) : $("", !0),
              e.stock.finish ? (n(), o("span", Ts, u(e.stock.finish), 1)) : $("", !0),
              ce.value ? (n(), o("span", Ms, u(be.value), 1)) : $("", !0)
            ])) : $("", !0),
            j.value ? (n(), o("button", {
              key: 3,
              type: "button",
              class: "stock-filter-card__detail-trigger",
              onClick: M[4] || (M[4] = ee((T) => s.value = !0, ["stop"]))
            }, u(v(h)("stockFilter.details")), 1)) : $("", !0),
            b.value.length ? (n(), o("div", Ls, [
              (n(!0), o(U, null, J(b.value, (T) => (n(), o("span", {
                key: T.kind,
                class: Y(["c-badge", `spec-badge--${T.kind}`])
              }, u(T.label), 3))), 128))
            ])) : $("", !0),
            _.value.length ? (n(), o("div", Rs, [
              (n(!0), o(U, null, J(_.value, (T) => (n(), o("span", {
                key: T,
                class: "c-badge stock-filter-card__dim"
              }, u(T), 1))), 128))
            ])) : $("", !0),
            B.value ? (n(), o("div", zs, [
              (n(!0), o(U, null, J(e.group.thicknesses, (T) => (n(), o("button", {
                key: T,
                type: "button",
                class: Y(["c-loz c-loz--md c-loz--pill c-loz--clickable c-loz--custom", {
                  "c-loz--solid": !e.selectedThicknesses?.has(T) && !e.filteredOutThicknesses?.has(T),
                  active: e.selectedThicknesses?.has(T)
                }]),
                style: ie({
                  "--loz-custom-color": e.buttonColor,
                  "--loz-custom-text": e.buttonTextColor,
                  ...!e.selectedThicknesses?.has(T) && !e.filteredOutThicknesses?.has(T) ? { "--loz-bg": e.buttonColor, "--loz-color": e.buttonTextColor, "--loz-border-color": e.buttonColor } : {},
                  ...e.selectedThicknesses?.has(T) ? { "--loz-bg": "var(--surface-selected, #047857)", "--loz-color": "var(--surface-selected-ink, #ffffff)", "--loz-border-color": "var(--surface-selected, #047857)" } : {}
                }),
                disabled: e.filteredOutThicknesses?.has(T),
                onClick: (le) => Se(T, le)
              }, u($e(T)), 15, Os))), 128))
            ])) : $("", !0),
            ye.value || e.stock.sample?.enabled ? (n(), te(_l, {
              key: 7,
              class: "stock-filter-card__extras",
              variant: "badges",
              extras: e.stock.extras,
              "sample-enabled": !!e.stock.sample?.enabled
            }, null, 8, ["extras", "sample-enabled"])) : $("", !0)
          ]),
          r("div", As, [
            ke.value || e.stock.cost ? (n(), te(ot, {
              key: 0,
              class: "stock-filter-card__price",
              cost: e.stock.cost,
              discount: e.stock.discount,
              "price-range": ke.value,
              "format-price": e.formatPrice,
              locale: e.locale
            }, null, 8, ["cost", "discount", "price-range", "format-price", "locale"])) : $("", !0),
            r("div", Us, [
              ge(Jl, {
                sample: e.stock.sample,
                "format-price": e.formatPrice,
                locale: e.locale,
                onOrderSample: ze
              }, null, 8, ["sample", "format-price", "locale"]),
              r("button", {
                type: "button",
                class: Y(["c-btn c-btn--sm", { "c-btn--delete": B.value ? D.value : e.isSelected }]),
                disabled: !G.value || V.value,
                onClick: ee(xe, ["stop"])
              }, u((B.value ? D.value : e.isSelected) ? v(h)("stockFilter.remove") : v(h)("stockFilter.select")), 11, Is)
            ]),
            B.value ? $("", !0) : (n(), te(Dl, {
              key: 1,
              stock: e.stock,
              allowed: e.allowFullStockPurchase,
              "unit-price": Oe.value,
              "full-stock-options": e.stock.fullStockOptions,
              "format-price": e.formatPrice,
              locale: e.locale,
              "button-color": e.buttonColor,
              "button-text-color": e.buttonTextColor,
              onAddFullStock: Ae
            }, null, 8, ["stock", "allowed", "unit-price", "full-stock-options", "format-price", "locale", "button-color", "button-text-color"]))
          ])
        ], 42, ks)), [
          [H, V.value && e.disabledReason ? e.disabledReason : ""]
        ]),
        j.value ? (n(), te($l, {
          key: 2,
          open: s.value,
          "brand-name": L.value,
          description: P.value,
          urls: C.value,
          "catalogue-key": c.value,
          "api-url": e.apiUrl,
          onClose: M[5] || (M[5] = (T) => s.value = !1)
        }, null, 8, ["open", "brand-name", "description", "urls", "catalogue-key", "api-url"])) : $("", !0)
      ], 64);
    };
  }
}), Ns = /* @__PURE__ */ fe(Ds, [["__scopeId", "data-v-3292356e"]]), Bs = { class: "stock-filter-panel" }, qs = { class: "filter-panel-content" }, Es = {
  key: 0,
  class: "filter-summary"
}, Vs = { class: "c-loz-group c-loz-group--tight filter-summary__chips" }, Ks = ["title"], js = { class: "filter-summary__chip-field" }, Hs = { class: "filter-summary__chip-value" }, Gs = { class: "filter-summary__chip-field" }, Qs = { class: "filter-summary__chip-value" }, Js = ["aria-label", "onClick"], Ws = { class: "filter-groups" }, Ys = { class: "filter-group__header" }, Xs = { class: "filter-group__label" }, Zs = { class: "filter-group__content" }, en = {
  key: 0,
  class: "filter-select"
}, tn = ["value", "onChange"], ln = { value: "" }, sn = ["value"], nn = {
  key: 2,
  class: "filter-range"
}, on = { class: "filter-range__inputs" }, an = ["value", "min", "max", "step", "placeholder", "onInput"], rn = ["value", "min", "max", "step", "placeholder", "onInput"], cn = {
  key: 3,
  class: "filter-boolean"
}, un = { class: "filter-checkbox" }, dn = ["checked", "onChange"], fn = /* @__PURE__ */ re({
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
  setup(e, { emit: i }) {
    const t = e, l = i, s = Q({}), c = k(() => t.activeFilters.length), g = k(() => {
      const w = /* @__PURE__ */ new Set();
      for (const b of t.preAppliedChips)
        b.field && w.add(b.field);
      return w;
    }), L = k(
      () => t.filterConfigs.filter((w) => !g.value.has(w.field))
    );
    function F(w, b) {
      const p = S(w), z = C(b), I = p.find((_) => C(_.value) === z);
      return I ? I.label : String(b);
    }
    const P = k(() => {
      const w = [];
      for (const b of t.activeFilters) {
        const p = t.filterConfigs.find((_) => _.field === b.field);
        if (!p) continue;
        const z = y(p);
        if (b.type === "multiselect" && Array.isArray(b.value)) {
          for (const _ of b.value)
            w.push({
              key: `${b.field}:${C(_)}`,
              fieldLabel: z,
              valueLabel: F(p, _),
              remove: () => {
                const N = b.value.filter((ye) => C(ye) !== C(_));
                N.length === 0 ? l("remove-filter", b.field) : l("apply-filter", b.field, N, "multiselect");
              }
            });
          continue;
        }
        let I;
        if (b.type === "range" && b.value && typeof b.value == "object") {
          const { min: _, max: N } = b.value;
          _ !== void 0 && N !== void 0 ? I = `${_} – ${N}` : _ !== void 0 ? I = `≥ ${_}` : N !== void 0 ? I = `≤ ${N}` : I = "";
        } else b.type === "boolean" ? I = p.label : I = F(p, b.value);
        w.push({
          key: b.field,
          fieldLabel: z,
          valueLabel: I,
          remove: () => {
            b.type === "range" && (s.value[b.field] = {}), l("remove-filter", b.field);
          }
        });
      }
      return w;
    });
    function C(w) {
      return typeof w == "object" && w !== null && "hex" in w ? String(w.hex) : String(w);
    }
    function y(w) {
      return {
        material: h("woodwork.material"),
        t: h("woodwork.thickness") + " (mm)",
        cost: h("stockFilter.price"),
        color: h("fields.color"),
        l: h("woodwork.length"),
        w: h("woodwork.width"),
        weight: h("fields.weight"),
        name: h("fields.name"),
        category: h("general.category"),
        brand: h("fields.brand"),
        variant: h("fields.variant"),
        finish: h("fields.finish")
      }[w.field] || w.label;
    }
    function S(w) {
      const b = t.getFilterOptionCounts?.(w.field) || /* @__PURE__ */ new Map(), p = b.size > 0, z = (_) => {
        if (!p) return;
        const N = typeof _ == "object" && _ !== null && "hex" in _ ? _.hex : String(_);
        return b.get(N) ?? 0;
      };
      return w.options?.length ? w.options.map((_) => ({
        ..._,
        count: z(_.value)
      })) : t.getUniqueValues(w.field).map((_) => {
        const N = z(_);
        return w.field === "color" && typeof _ == "object" && _ !== null ? "name" in _ && _.name ? {
          label: _.name,
          value: _,
          count: N
        } : {
          label: _.hex || String(_),
          value: _,
          count: N
        } : {
          label: String(_),
          value: _,
          count: N
        };
      });
    }
    function R(w) {
      return t.activeFilters.find((p) => p.field === w)?.value;
    }
    function E(w, b) {
      const z = b.target.value;
      if (z === "")
        l("remove-filter", w);
      else {
        const I = z !== "" && !isNaN(Number(z)) ? Number(z) : z;
        l("apply-filter", w, I, "select");
      }
    }
    function j(w) {
      return S(w).map((b) => ({
        value: C(b.value),
        label: b.count !== void 0 ? `${b.label} (${b.count})` : b.label,
        hidden: b.count === 0
      }));
    }
    function G(w) {
      const b = R(w);
      return Array.isArray(b) ? b.map(C) : [];
    }
    function V(w, b) {
      if (b.length === 0) {
        l("remove-filter", w);
        return;
      }
      const p = t.getUniqueValues(w), z = new Map(p.map((_) => [C(_), _])), I = b.map((_) => z.has(_) ? z.get(_) : _ !== "" && !isNaN(Number(_)) ? Number(_) : _);
      l("apply-filter", w, I, "multiselect");
    }
    function x(w) {
      const b = t.getFieldRange(w);
      return b ? { min: Math.floor(b.min), max: Math.ceil(b.max) } : { min: void 0, max: void 0 };
    }
    function O(w) {
      const b = t.getFieldRange(w);
      if (!b) return 1;
      const p = b.max - b.min;
      if (p <= 0) return 1;
      const z = p / 100, I = Math.pow(10, Math.floor(Math.log10(z)));
      return Math.max(I, 0.01);
    }
    function K(w, b) {
      if (s.value[w]?.[b] !== void 0)
        return s.value[w][b];
      const p = t.activeFilters.find((z) => z.field === w);
      if (p?.value && typeof p.value == "object")
        return p.value[b];
    }
    function ne(w, b, p) {
      const z = p.target, I = z.value ? Number(z.value) : void 0;
      s.value[w] || (s.value[w] = {}), s.value[w][b] = I;
      const _ = s.value[w].min, N = s.value[w].max;
      _ !== void 0 || N !== void 0 ? l("apply-filter", w, { min: _, max: N }, "range") : l("remove-filter", w);
    }
    function ce(w, b) {
      b.target.checked ? l("apply-filter", w, !0, "boolean") : l("remove-filter", w);
    }
    function be() {
      s.value = {}, l("clear-filters");
    }
    return (w, b) => (n(), o("div", Bs, [
      r("div", qs, [
        c.value > 0 || e.preAppliedChips.length > 0 ? (n(), o("div", Es, [
          r("div", Vs, [
            (n(!0), o(U, null, J(e.preAppliedChips, (p) => (n(), o("span", {
              key: `pre:${p.key}`,
              class: "c-loz c-loz--sm c-loz--pill filter-summary__chip filter-summary__chip--locked",
              title: p.title || v(h)("stockFilter.pre_applied")
            }, [
              r("span", js, u(p.fieldLabel) + ":", 1),
              r("span", Hs, u(p.valueLabel), 1)
            ], 8, Ks))), 128)),
            (n(!0), o(U, null, J(P.value, (p) => (n(), o("span", {
              key: p.key,
              class: "c-loz c-loz--sm c-loz--pill c-loz--removable filter-summary__chip"
            }, [
              r("span", Gs, u(p.fieldLabel) + ":", 1),
              r("span", Qs, u(p.valueLabel), 1),
              r("button", {
                type: "button",
                class: "c-loz__remove",
                "aria-label": v(h)("stockFilter.clear_filters"),
                onClick: p.remove
              }, "×", 8, Js)
            ]))), 128))
          ]),
          c.value > 0 ? (n(), o("button", {
            key: 0,
            type: "button",
            class: "c-btn c-btn--sm c-btn--delete",
            onClick: be
          }, u(v(h)("stockFilter.clear_filters")), 1)) : $("", !0)
        ])) : $("", !0),
        r("div", Ws, [
          (n(!0), o(U, null, J(L.value, (p) => (n(), o("div", {
            key: p.field,
            class: "filter-group"
          }, [
            r("div", Ys, [
              r("label", Xs, u(y(p)), 1)
            ]),
            r("div", Zs, [
              p.type === "select" ? (n(), o("div", en, [
                r("select", {
                  value: R(p.field),
                  class: "filter-select-input",
                  onChange: (z) => E(p.field, z)
                }, [
                  r("option", ln, u(v(h)("stockFilter.all")), 1),
                  (n(!0), o(U, null, J(S(p), (z) => (n(), o("option", {
                    key: z.value,
                    value: z.value
                  }, u(z.label) + u(z.count !== void 0 ? ` (${z.count})` : ""), 9, sn))), 128))
                ], 40, tn)
              ])) : p.type === "multiselect" ? (n(), te(Lt, {
                key: 1,
                id: `filter-${p.field}`,
                value: G(p.field),
                options: j(p),
                placeholder: v(h)("stockFilter.all"),
                searchable: "",
                "onUpdate:value": (z) => V(p.field, z)
              }, null, 8, ["id", "value", "options", "placeholder", "onUpdate:value"])) : p.type === "range" ? (n(), o("div", nn, [
                r("div", on, [
                  r("input", {
                    value: K(p.field, "min"),
                    min: x(p.field).min,
                    max: x(p.field).max,
                    step: O(p.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: v(h)("stockFilter.min"),
                    onInput: (z) => ne(p.field, "min", z)
                  }, null, 40, an),
                  b[0] || (b[0] = r("span", { class: "filter-range__separator" }, "–", -1)),
                  r("input", {
                    value: K(p.field, "max"),
                    min: x(p.field).min,
                    max: x(p.field).max,
                    step: O(p.field),
                    type: "number",
                    class: "filter-range__input",
                    placeholder: v(h)("stockFilter.max"),
                    onInput: (z) => ne(p.field, "max", z)
                  }, null, 40, rn)
                ])
              ])) : p.type === "boolean" ? (n(), o("div", cn, [
                r("label", un, [
                  r("input", {
                    checked: R(p.field) === !0,
                    type: "checkbox",
                    onChange: (z) => ce(p.field, z)
                  }, null, 40, dn),
                  r("span", null, u(p.label), 1)
                ])
              ])) : $("", !0)
            ])
          ]))), 128))
        ])
      ])
    ]));
  }
}), mn = /* @__PURE__ */ fe(fn, [["__scopeId", "data-v-d3ba4ee5"]]), vn = { class: "stock-filter-results" }, gn = { class: "results-header" }, hn = { class: "results-info" }, kn = {
  key: 0,
  class: "results-count"
}, pn = {
  key: 1,
  class: "results-count results-count--loading"
}, bn = { class: "results-controls" }, yn = { class: "c-btn-group display-mode-toggle" }, $n = ["title"], Sn = ["title"], wn = {
  key: 1,
  class: "results-empty"
}, Cn = { class: "empty-message" }, _n = { class: "th" }, xn = {
  key: 0,
  class: "th"
}, Fn = {
  key: 1,
  class: "th"
}, Pn = {
  key: 2,
  class: "th"
}, Tn = {
  key: 3,
  class: "th"
}, Mn = {
  key: 4,
  class: "th"
}, Ln = {
  key: 5,
  class: "th"
}, Rn = {
  key: 6,
  class: "th th--center"
}, zn = {
  key: 7,
  class: "th th--center"
}, On = {
  key: 8,
  class: "th th--center"
}, An = {
  key: 9,
  class: "th th--right"
}, Un = {
  key: 3,
  class: "results-pagination"
}, In = ["disabled", "aria-label"], Dn = { class: "catalogue-pagination__info" }, Nn = ["disabled", "aria-label"], Bn = /* @__PURE__ */ re({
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
  setup(e, { emit: i }) {
    const t = e, l = k(() => {
      const s = ["60px", "2fr"];
      return t.visibleColumns.finish && s.push("1fr"), t.visibleColumns.brand && s.push("1fr"), t.visibleColumns.variant && s.push("1fr"), t.visibleColumns.category && s.push("1fr"), t.visibleColumns.grain && s.push("80px"), t.visibleColumns.color && s.push("100px"), t.visibleColumns.thickness && s.push("80px"), t.visibleColumns.quantity && s.push("80px"), t.visibleColumns.weight && s.push("80px"), t.visibleColumns.price && s.push("100px"), s.push("50px"), { "grid-template-columns": s.join(" ") };
    });
    return (s, c) => (n(), o("div", vn, [
      r("header", gn, [
        r("div", hn, [
          e.loading ? (n(), o("div", pn, u(v(h)("actions.loading")) + "...", 1)) : (n(), o("div", kn, u(e.totalResults) + " " + u(e.totalResults === 1 ? v(h)("stockFilter.result_one") : v(h)("stockFilter.result_other")), 1))
        ]),
        r("div", bn, [
          r("div", yn, [
            r("button", {
              type: "button",
              class: Y(["c-btn c-btn--sm", { selected: e.displayMode === "grid" }]),
              title: v(h)("stockFilter.grid_view"),
              onClick: c[0] || (c[0] = (g) => s.$emit("update:displayMode", "grid"))
            }, [...c[5] || (c[5] = [
              $t('<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" data-v-e2eb6006><rect x="1" y="1" width="6" height="6" data-v-e2eb6006></rect><rect x="9" y="1" width="6" height="6" data-v-e2eb6006></rect><rect x="1" y="9" width="6" height="6" data-v-e2eb6006></rect><rect x="9" y="9" width="6" height="6" data-v-e2eb6006></rect></svg>', 1)
            ])], 10, $n),
            r("button", {
              type: "button",
              class: Y(["c-btn c-btn--sm", { selected: e.displayMode === "list" }]),
              title: v(h)("stockFilter.list_view"),
              onClick: c[1] || (c[1] = (g) => s.$emit("update:displayMode", "list"))
            }, [...c[6] || (c[6] = [
              r("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 16 16",
                fill: "currentColor"
              }, [
                r("rect", {
                  x: "1",
                  y: "1",
                  width: "14",
                  height: "2"
                }),
                r("rect", {
                  x: "1",
                  y: "7",
                  width: "14",
                  height: "2"
                }),
                r("rect", {
                  x: "1",
                  y: "13",
                  width: "14",
                  height: "2"
                })
              ], -1)
            ])], 10, Sn)
          ])
        ])
      ]),
      e.loading ? (n(), te(at, {
        key: 0,
        size: "medium",
        label: `${v(h)("actions.loading")}...`,
        block: "",
        class: "results-loading"
      }, null, 8, ["label"])) : e.totalResults === 0 ? (n(), o("div", wn, [
        r("p", Cn, u(v(h)("stockFilter.no_results")), 1),
        e.hasActiveFilters ? (n(), o("button", {
          key: 0,
          type: "button",
          class: "c-btn",
          onClick: c[2] || (c[2] = (g) => s.$emit("clear-filters"))
        }, u(v(h)("stockFilter.clear_filters")), 1)) : $("", !0)
      ])) : (n(), o(U, { key: 2 }, [
        e.displayMode === "list" ? (n(), o("div", {
          key: 0,
          class: "results-table-header",
          style: ie(l.value)
        }, [
          c[7] || (c[7] = r("div", { class: "th" }, null, -1)),
          r("div", _n, u(v(h)("woodwork.material")), 1),
          e.visibleColumns.finish ? (n(), o("div", xn, u(v(h)("fields.finish")), 1)) : $("", !0),
          e.visibleColumns.brand ? (n(), o("div", Fn, u(v(h)("fields.brand")), 1)) : $("", !0),
          e.visibleColumns.variant ? (n(), o("div", Pn, u(v(h)("fields.variant")), 1)) : $("", !0),
          e.visibleColumns.category ? (n(), o("div", Tn, u(v(h)("fields.category")), 1)) : $("", !0),
          e.visibleColumns.grain ? (n(), o("div", Mn, u(v(h)("fields.grain")), 1)) : $("", !0),
          e.visibleColumns.color ? (n(), o("div", Ln, u(v(h)("fields.color")), 1)) : $("", !0),
          e.visibleColumns.thickness ? (n(), o("div", Rn, u(v(h)("fields.t")), 1)) : $("", !0),
          e.visibleColumns.quantity ? (n(), o("div", zn, u(v(h)("fields.q")), 1)) : $("", !0),
          e.visibleColumns.weight ? (n(), o("div", On, u(v(h)("fields.weight")), 1)) : $("", !0),
          e.visibleColumns.price ? (n(), o("div", An, u(v(h)("stockFilter.price")), 1)) : $("", !0),
          c[8] || (c[8] = r("div", { class: "th th--center" }, null, -1))
        ], 4)) : $("", !0),
        r("div", {
          class: Y(["results-grid", { "results-grid--list": e.displayMode === "list" }])
        }, [
          St(s.$slots, "default", {}, void 0, !0)
        ], 2)
      ], 64)),
      e.totalPages > 1 ? (n(), o("div", Un, [
        r("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === 1,
          "aria-label": v(h)("pagination.previous"),
          onClick: c[3] || (c[3] = (g) => s.$emit("go-to-page", e.currentPage - 1))
        }, [
          ge(v(Ge), { name: "chevron-left" }),
          Z(" " + u(v(h)("pagination.previous")), 1)
        ], 8, In),
        r("span", Dn, u(e.currentPage) + " / " + u(e.totalPages), 1),
        r("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: e.currentPage === e.totalPages,
          "aria-label": v(h)("pagination.next"),
          onClick: c[4] || (c[4] = (g) => s.$emit("go-to-page", e.currentPage + 1))
        }, [
          Z(u(v(h)("pagination.next")) + " ", 1),
          ge(v(Ge), { name: "chevron-right" })
        ], 8, Nn)
      ])) : $("", !0)
    ]));
  }
}), qn = /* @__PURE__ */ fe(Bn, [["__scopeId", "data-v-e2eb6006"]]), En = ["aria-label"], Vn = {
  key: 1,
  class: "stock-filter-debug",
  style: { "margin-bottom": "20px", padding: "10px", background: "#1a1a2e", color: "#0f0", "font-family": "monospace", "font-size": "11px", "border-radius": "4px", "max-height": "400px", overflow: "auto" }
}, Kn = { style: { "margin-bottom": "6px", color: "#aaa" } }, jn = { style: { margin: "2px 0", "white-space": "pre-wrap" } }, Hn = { style: { "margin-bottom": "6px", color: "#aaa" } }, Gn = { style: { color: "#0ff" } }, Qn = { style: { color: "#aaa" } }, Jn = { style: { color: "#0ff" } }, Wn = { style: { color: "#0f0" } }, Yn = {
  key: 2,
  class: "stock-filter-search-sort"
}, Xn = {
  key: 0,
  class: "selection-bar"
}, Zn = { class: "selection-bar__left" }, eo = { class: "selection-bar__count" }, to = { class: "selection-bar__label--long" }, lo = { class: "selection-bar__label--short" }, so = ["aria-label", "title"], no = { class: "selection-bar__label--long" }, oo = 500, ho = /* @__PURE__ */ re({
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
      default: () => Rt()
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
  setup(e, { expose: i, emit: t }) {
    const l = e, s = t, c = Q(l.stockOptions), g = Q(l.config), L = Q(l.numberFormat);
    ae(() => l.stockOptions, (d) => {
      c.value = d;
    }), ae(() => l.config, (d) => {
      g.value = d;
    });
    const F = k(() => {
      if (l.serverPagination)
        return { ...l.serverPagination };
    }), P = k(() => {
      const d = Jt(
        l.urlQuery,
        g.value?.availableFilters ?? []
      );
      if (!(!d.activeFilters.length && !d.searchQuery))
        return { activeFilters: d.activeFilters, searchQuery: d.searchQuery };
    }), {
      activeFilters: C,
      searchQuery: y,
      sortBy: S,
      sortOrder: R,
      displayMode: E,
      currentPage: j,
      filteredStock: G,
      paginatedStock: V,
      selectedStock: x,
      totalItems: O,
      isLoading: K,
      applyFilter: ne,
      removeFilter: ce,
      clearFilters: be,
      goToPage: w,
      toggleStockSelection: b,
      isStockSelected: p,
      clearSelection: z,
      selectById: I,
      createInputStock: _,
      getUniqueValues: N,
      getFieldRange: ye,
      getFilterOptionCounts: B
    } = It({
      stockOptions: c,
      config: g,
      numberFormat: L,
      serverPagination: F.value,
      // Seeded from the link, so `?material=MDF` is filtered on the FIRST server fetch. Applying
      // it after mount would show the customer the whole catalogue and then snatch it away.
      initialState: P.value
    });
    ae([C, y], () => {
      l.urlQuery && s("filter-query-changed", Wt(
        C.value,
        y.value,
        g.value?.availableFilters ?? []
      ));
    }, { deep: !0 });
    const { addNotice: Me } = Ot(), me = wt(Dt, []), D = Q(!1), he = Q(1), oe = Q(/* @__PURE__ */ new Map());
    function $e(d, f, a) {
      for (const A of d)
        A.customData = {
          ...A.customData || {},
          selectionId: f,
          ...a?.name && { stockName: a.name },
          ...a?.material && { materialLabel: a.material }
        }, a?.extras && zt(A, a.extras);
      s("stock-added", d);
    }
    const ke = k(() => l.config.itemsPerPage || 20), _e = k(() => l.serverPagination ? [] : Je(G.value)), Se = k(() => Je(x.value)), we = k(() => {
      if (l.serverPagination && !D.value) return [];
      const d = D.value ? Se.value : _e.value, a = ((D.value ? he.value : j.value) - 1) * ke.value;
      return d.slice(a, a + ke.value);
    }), xe = k(() => D.value ? we.value.flatMap((d) => d.items) : l.serverPagination ? V.value : we.value.flatMap((d) => d.items)), { groupedStock: Le, getFilteredOutThicknesses: Ve } = ol(xe, C), ue = k(() => D.value ? we.value : l.serverPagination ? Le.value : we.value);
    function Re(d) {
      const f = /* @__PURE__ */ new Set();
      for (const a of d.items)
        p(a) && a.t != null && f.add(a.t);
      return f;
    }
    const pe = k(() => {
      const d = /* @__PURE__ */ new Map();
      for (const f of xe.value)
        d.set(se(f), f.name || f.material || "");
      return d;
    }), ze = k(() => {
      const d = l.serverPagination ? ue.value.map((a) => a.representative) : l.stockOptions.slice(0, oo);
      if (!d.length) return "";
      const f = d.map((a, A) => {
        const q = a.name || a.material;
        if (!q) return null;
        const W = a.db_id, X = a.cost && l.currency ? {
          "@type": "Offer",
          price: a.cost,
          priceCurrency: l.currency,
          availability: a.available !== !1 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        } : null, Fe = l.detailHrefFor?.(a), Xe = {
          "@type": "Product",
          name: q,
          ...Fe && { url: new URL(Fe, window.location.origin).toString() },
          ...a.imageUrl && { image: a.imageUrl },
          ...a.code && { sku: a.code },
          ...W && { productID: W },
          ...a.brand && { brand: { "@type": "Brand", name: a.brand } },
          ...a.category && { category: a.category },
          ...a.description && { description: a.description },
          ...X && { offers: X }
        };
        return {
          "@type": "ListItem",
          position: A + 1,
          item: Xe
        };
      }).filter((a) => a !== null);
      return f.length ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: f
      }).replace(/[<]/g, "\\u003c") : "";
    }), Oe = k(() => {
      const d = {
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
      }, f = l.serverPagination ? V.value : G.value;
      for (const a of f)
        a.code && (d.code = !0), a.finish && (d.finish = !0), a.variant && (d.variant = !0), a.brand && (d.brand = !0), a.grain && (d.grain = !0), a.color && (d.color = !0), a.category && (d.category = !0), a.t != null && (d.thickness = !0), a.weight && (d.weight = !0), a.cost && (d.price = !0), a.q != null && !a.unlimitedQuantity && (d.quantity = !0), a.tags?.length && (d.tags = !0);
      return d;
    }), Ae = k(() => D.value ? Se.value.length : l.serverPagination ? O.value : _e.value.length), m = k(() => {
      const d = Ae.value;
      return Math.max(1, Math.ceil(d / ke.value));
    }), M = k(() => D.value ? he.value : j.value);
    function H(d) {
      const f = m.value, a = Math.max(1, Math.min(d, f));
      D.value ? he.value = a : w(a);
    }
    ae(_e, (d) => {
      if (l.serverPagination || D.value) return;
      const f = Math.max(1, Math.ceil(d.length / ke.value));
      j.value > f && w(f);
    }), ae(D, () => {
      he.value = 1;
    }), ae(() => x.value.length, (d) => {
      d === 0 && D.value && (D.value = !1);
      const f = Math.max(1, Math.ceil(Se.value.length / ke.value));
      he.value > f && (he.value = f), x.value.length > 0 && s("labels-changed", /* @__PURE__ */ new Map());
    });
    const T = k(() => l.loading || K.value), le = Q(!1);
    ae(x, (d) => {
      le.value || (me.value = d.map((f) => se(f)));
    }, { deep: !0 });
    async function Ue(d) {
      if (!l.serverPagination) return null;
      const { apiUrl: f, orgSlug: a, isCustomDomain: A } = l.serverPagination, q = A ? `${f}ecommerce/stock` : `${f}ecommerce/${a}/stock`;
      try {
        const W = new URL(q);
        W.searchParams.set("limit", "1");
        const X = {};
        if (/^[a-f0-9]{24}$/i.test(d))
          X._id = d;
        else {
          const Pe = d.split("-");
          if (Pe.length >= 4) {
            const vt = parseFloat(Pe.pop()), gt = parseFloat(Pe.pop()), ht = parseFloat(Pe.pop()), kt = Pe.join("-");
            X.material = kt, X.l = ht, X.w = gt, X.t = vt;
          } else
            return null;
        }
        W.searchParams.set("filters", JSON.stringify(X));
        const Fe = await fetch(W.toString(), { credentials: "include" });
        if (!Fe.ok) return null;
        const Ze = (await Fe.json()).items || [];
        if (Ze.length === 0) return null;
        const Ke = Ze[0];
        return se(Ke) !== d ? (console.warn("[StockFilter] fetchStockById: server returned mismatched item", { requested: d, got: se(Ke) }), null) : Ke;
      } catch {
        return null;
      }
    }
    async function ve() {
      if (me.value.length) {
        le.value = !0;
        try {
          const d = [...me.value], f = [], a = [];
          for (const q of d) {
            let W = l.stockOptions.find((X) => se(X) === q);
            !W && l.serverPagination && (W = await Ue(q)), W && (f.push(q), a.push(W));
          }
          const A = d.length - f.length;
          A > 0 && (me.value = f, Me({
            message: h("stockFilter.selection_unavailable", { count: A }),
            type: "warning"
          }));
          for (const q of a) {
            const W = se(q);
            if (!p(q)) {
              b(q);
              const X = _(q);
              Ce([X], q), oe.value.set(W, [X]), $e([X], W, q);
            }
          }
        } finally {
          le.value = !1;
        }
      }
    }
    Ct(async () => {
      if (!l.singleSelect) {
        if (l.initialProductId) {
          const d = I(l.initialProductId);
          if (!d) return;
          const f = se(d), a = _(d);
          Ce([a], d), oe.value.set(f, [a]), $e([a], f, d);
          return;
        }
        await ve(), s("selections-restored", x.value.length);
      }
    });
    const de = k(() => {
      const d = l.config.availableFilters.filter((f) => {
        const a = N(f.field);
        return a.length > 0 && a.some((A) => A != null);
      });
      return d.length === 0 && C.value.length > 0 ? l.config.availableFilters : d;
    });
    function Ce(d, f) {
      const a = f.name || f.material;
      if (a)
        for (const A of d)
          A.material = a;
    }
    async function Ie(d) {
      if (l.singleSelect) {
        s("single-pick", d);
        return;
      }
      const f = p(d);
      b(d);
      const a = se(d);
      if (f) {
        const A = oe.value.get(a);
        A ? (A.forEach(De), oe.value.delete(a)) : De(_(d));
      } else {
        const A = _(d);
        Ce([A], d), oe.value.set(a, [A]), $e([A], a, d);
      }
    }
    function De(d) {
      s("stock-removed", d);
    }
    async function ct(d) {
      d.items.every((a) => p(a)) ? await Ye(d) : await We(d);
    }
    async function We(d) {
      for (const f of d.items)
        p(f) || await Ie(f);
    }
    async function Ye(d) {
      for (const f of d.items)
        p(f) && await Ie(f);
    }
    async function ut(d, f) {
      await Ie(d);
    }
    function dt() {
      for (const d of x.value) {
        const f = se(d), a = oe.value.get(f);
        a ? a.forEach(De) : De(_(d));
      }
      oe.value.clear(), z(), me.value = [], D.value = !1;
    }
    function ft(d) {
      s("order-sample", d);
    }
    function mt(d) {
      s("add-full-stock", d);
    }
    return i({
      applyFilter: ne,
      removeFilter: ce,
      clearFilters: be,
      clearSelection: z,
      selectedStock: x,
      filteredStock: G,
      getUniqueValues: N,
      getFieldRange: ye
    }), (d, f) => (n(), o("section", {
      id: "stock-filter",
      class: "smartcut-content",
      "aria-label": v(h)("stockFilter.catalogue_aria")
    }, [
      ze.value ? (n(), te(_t("script"), {
        key: 0,
        type: "application/ld+json",
        innerHTML: ze.value
      }, null, 8, ["innerHTML"])) : $("", !0),
      e.debug ? (n(), o("div", Vn, [
        f[16] || (f[16] = r("div", { style: { "font-weight": "bold", color: "#ff0", "margin-bottom": "8px" } }, "StockFilter Debug", -1)),
        r("div", Kn, [
          f[7] || (f[7] = r("strong", { style: { color: "#0ff" } }, "savedSelections (localStorage 'stock-filter-selections'):", -1)),
          r("pre", jn, u(JSON.stringify(v(me), null, 2)), 1)
        ]),
        r("div", Hn, [
          r("strong", Gn, "selectedStock (" + u(v(x).length) + " items):", 1),
          (n(!0), o(U, null, J(v(x), (a) => (n(), o("div", {
            key: v(se)(a),
            style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "2px" }
          }, [
            r("div", null, [
              f[8] || (f[8] = r("span", { style: { color: "#ff0" } }, "getStockId:", -1)),
              Z(" " + u(v(se)(a)), 1)
            ]),
            r("div", null, [
              f[9] || (f[9] = r("span", { style: { color: "#ff0" } }, "db_id:", -1)),
              Z(" " + u(a.db_id || "(none)"), 1)
            ]),
            r("div", null, [
              f[10] || (f[10] = r("span", { style: { color: "#ff0" } }, "code:", -1)),
              Z(" " + u(a.code || "(none)"), 1)
            ]),
            r("div", null, [
              f[11] || (f[11] = r("span", { style: { color: "#ff0" } }, "material:", -1)),
              Z(" " + u(a.material), 1)
            ]),
            r("div", null, [
              f[12] || (f[12] = r("span", { style: { color: "#ff0" } }, "name:", -1)),
              Z(" " + u(a.name), 1)
            ]),
            r("div", null, [
              f[13] || (f[13] = r("span", { style: { color: "#ff0" } }, "l×w×t:", -1)),
              Z(" " + u(a.l) + " × " + u(a.w) + " × " + u(a.t), 1)
            ]),
            r("div", null, [
              f[14] || (f[14] = r("span", { style: { color: "#ff0" } }, "variant:", -1)),
              Z(" " + u(a.variant || "(none)"), 1)
            ])
          ]))), 128))
        ]),
        r("div", Qn, [
          r("strong", Jn, "materialStockMap (" + u(oe.value.size) + " entries):", 1),
          (n(!0), o(U, null, J(oe.value, ([a, A]) => (n(), o("div", {
            key: a,
            style: { margin: "4px 0", padding: "4px", background: "#2a2a4e", "border-radius": "2px" }
          }, [
            r("div", null, [
              f[15] || (f[15] = r("span", { style: { color: "#ff0" } }, "key:", -1)),
              Z(" " + u(a) + " → ", 1),
              r("span", Wn, u(A.length) + " InputStock(s)", 1)
            ]),
            (n(!0), o(U, null, J(A, (q, W) => (n(), o("div", {
              key: W,
              style: { "margin-left": "12px" }
            }, u(q.material) + " " + u(q.l) + "×" + u(q.w) + "×" + u(q.t) + " db_id=" + u(q.db_id || "(none)") + " code=" + u(q.code || "(none)"), 1))), 128))
          ]))), 128))
        ])
      ])) : $("", !0),
      e.config.enableSearch || e.config.sortOptions.length > 0 ? (n(), o("div", Yn, [
        e.config.enableSearch ? (n(), te(Kt, {
          key: 0,
          modelValue: v(y),
          "onUpdate:modelValue": f[0] || (f[0] = (a) => je(y) ? y.value = a : null)
        }, null, 8, ["modelValue"])) : $("", !0),
        e.config.sortOptions.length > 0 ? (n(), te(jt, {
          key: 1,
          "sort-by": v(S),
          "onUpdate:sortBy": f[1] || (f[1] = (a) => je(S) ? S.value = a : null),
          "sort-order": v(R),
          "onUpdate:sortOrder": f[2] || (f[2] = (a) => je(R) ? R.value = a : null),
          "available-fields": e.config.sortOptions
        }, null, 8, ["sort-by", "sort-order", "available-fields"])) : $("", !0)
      ])) : $("", !0),
      de.value.length > 0 || e.preAppliedChips.length > 0 ? (n(), te(mn, {
        key: 3,
        "filter-configs": de.value,
        "active-filters": v(C),
        "get-unique-values": v(N),
        "get-field-range": v(ye),
        "get-filter-option-counts": v(B),
        "pre-applied-chips": e.preAppliedChips,
        onApplyFilter: v(ne),
        onRemoveFilter: v(ce),
        onClearFilters: v(be)
      }, null, 8, ["filter-configs", "active-filters", "get-unique-values", "get-field-range", "get-filter-option-counts", "pre-applied-chips", "onApplyFilter", "onRemoveFilter", "onClearFilters"])) : $("", !0),
      ge(qn, {
        "total-results": Ae.value,
        "display-mode": v(E),
        loading: T.value,
        "has-active-filters": v(C).length > 0,
        "current-page": M.value,
        "total-pages": m.value,
        "visible-columns": Oe.value,
        "onUpdate:displayMode": f[4] || (f[4] = (a) => E.value = a),
        onClearFilters: v(be),
        onGoToPage: H
      }, {
        default: Te(() => [
          (n(!0), o(U, null, J(ue.value, (a) => (n(), te(Ns, {
            key: a.groupKey,
            stock: a.representative,
            "is-selected": v(p)(a.representative),
            "display-label": pe.value.get(v(se)(a.representative)),
            "format-price": e.formatPrice,
            "button-color": e.colors.button,
            "button-text-color": e.colors.buttonText,
            locale: e.locale,
            "display-mode": v(E),
            "unit-system": e.unitSystem,
            "visible-columns": Oe.value,
            "api-url": e.serverPagination?.apiUrl,
            "detail-href": e.detailHrefFor?.(a.representative),
            "allow-full-stock-purchase": e.config.allowFullStockPurchase,
            group: a.items.length > 1 ? a : void 0,
            "selected-thicknesses": a.items.length > 1 ? Re(a) : void 0,
            "filtered-out-thicknesses": a.items.length > 1 ? v(Ve)(a) : void 0,
            onToggleSelection: Ie,
            onToggleGroup: ct,
            onSelectGroup: We,
            onDeselectGroup: Ye,
            onToggleThickness: ut,
            onOpenDetail: f[3] || (f[3] = (A) => d.$emit("open-detail", A)),
            onOrderSample: ft,
            onAddFullStock: mt
          }, null, 8, ["stock", "is-selected", "display-label", "format-price", "button-color", "button-text-color", "locale", "display-mode", "unit-system", "visible-columns", "api-url", "detail-href", "allow-full-stock-purchase", "group", "selected-thicknesses", "filtered-out-thicknesses"]))), 128))
        ]),
        _: 1
      }, 8, ["total-results", "display-mode", "loading", "has-active-filters", "current-page", "total-pages", "visible-columns", "onClearFilters"]),
      ge(xt, { name: "selection-bar" }, {
        default: Te(() => [
          l.showSelectionBar && v(x).length > 0 ? (n(), o("div", Xn, [
            r("div", Zn, [
              r("span", eo, u(v(h)("stockFilter.selected_materials", { count: v(x).length })), 1),
              r("button", {
                type: "button",
                class: "c-btn c-btn--sm",
                onClick: f[5] || (f[5] = (a) => D.value = !D.value)
              }, [
                r("span", to, u(D.value ? v(h)("stockFilter.show_all") : v(h)("stockFilter.show_selected")), 1),
                r("span", lo, u(D.value ? v(h)("stockFilter.show_all_short") : v(h)("stockFilter.show_selected_short")), 1)
              ]),
              r("button", {
                type: "button",
                class: "c-btn c-btn--sm c-btn--delete selection-bar__clear",
                "aria-label": v(h)("stockFilter.clear"),
                title: v(h)("stockFilter.clear"),
                onClick: dt
              }, [
                r("span", no, u(v(h)("stockFilter.clear")), 1),
                f[17] || (f[17] = r("span", {
                  class: "selection-bar__label--short",
                  "aria-hidden": "true"
                }, "×", -1))
              ], 8, so)
            ]),
            r("button", {
              type: "button",
              class: "c-btn c-btn--md selection-bar__confirm",
              style: ie({ backgroundColor: e.colors.button, color: e.colors.buttonText }),
              onClick: f[6] || (f[6] = (a) => s("selection-confirmed", v(x)))
            }, u(v(h)("stockFilter.create_cut_list")), 5)
          ])) : $("", !0)
        ]),
        _: 1
      })
    ], 8, En));
  }
});
export {
  ho as default
};
