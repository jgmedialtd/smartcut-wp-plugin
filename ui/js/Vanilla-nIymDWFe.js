/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { N as Be, s, k as xe, x as I, j as Le, O as De, l as Re, o as j, c as ve, m as _e, u as V, i as ge, F as Fe, b as ne, d as we, t as Pe, g as Ue, v as $e, C as re, P as je, I as me, Q as Ve } from "./vendor-vue-B_Fef1hD.js";
import { Q as Ee } from "./NestingShape-Da-5_7HD.js";
import { e as Te, f as He, m as Je, g as C, i as z, p as Ge, j as Ae } from "./EcommerceCalculator-Dvk75DjR.js";
import { i as Qe, t as We, b as Ke } from "./i18n-CDHONd0V.js";
import { c as qe, a as ze } from "./bandingAxesCache-DMR2pLrK.js";
import { t as Xe } from "./vendor-DrV3OrSj.js";
import { _ as Ye } from "./Launch-C-ays9Su.js";
function de(f, u, p) {
  if (!f) return null;
  const h = f[u], T = h?.pricing, m = h?.groupPricing, B = h?.defaultPrice, y = f[`${u}Pricing`];
  if (!T && !m && !y && B === void 0) return null;
  const b = p.filter((P) => !!P && typeof P == "string" && P.trim() !== "").join("|");
  return m && m[b] !== void 0 ? m[b] : T && T[b] !== void 0 ? T[b] : y && y[b] !== void 0 ? y[b] : typeof B == "number" ? B : null;
}
function Ze(f, u) {
  return `${String(f).replace(/\/+$/, "")}/${u.replace(/^\/+/, "")}`;
}
function et() {
  const f = s(!1);
  let u = null;
  function p(m, B) {
    u || !B || !m || (u = Xe(Ze(m, "ecommerce"), {
      withCredentials: !0,
      autoConnect: !1
    }), u.on("connect", () => {
      u?.emit("join", B);
    }), u.on("inventory-changed", () => {
      f.value = !0;
    }), u.connect());
  }
  function h() {
    u && (u.disconnect(), u = null);
  }
  function T() {
    f.value = !1;
  }
  return Be(h), {
    inventoryChanged: f,
    start: p,
    stop: h,
    acknowledge: T
  };
}
const Me = 3, tt = 260, Oe = 20, Ne = 21;
function pt(f, u = Me) {
  if (!Number.isFinite(f) || f <= 0) return 1;
  const p = Math.floor((f + Oe) / (tt + Oe));
  return Math.max(1, Math.min(u, p));
}
function nt(f, u, p = Me) {
  const h = Number.isFinite(f) && f > 0 ? Math.floor(f) : Ne, T = Math.max(1, Math.min(Math.floor(u) || 1, p));
  return Math.max(1, Math.ceil(h / p)) * T;
}
function W(f) {
  return f.db_id ? f.db_id : `${f.material}-${f.l}-${f.w}-${f.t}`;
}
const ht = "stock-filter-selections";
function yt(f) {
  const {
    stockOptions: u,
    config: p,
    initialState: h,
    numberFormat: T = s("decimal"),
    serverPagination: m,
    gridColumns: B
  } = f, y = s(h?.activeFilters || []), w = s(h?.searchQuery || ""), b = s(h?.sortBy || p?.value?.defaultSort.field || "cost"), P = s(h?.sortOrder || p?.value?.defaultSort.order || "asc"), A = s(h?.displayMode || p?.value?.displayMode || "grid"), c = s(h?.currentPage || 1), E = I(() => {
    const e = p?.value?.itemsPerPage || Ne, t = B?.value;
    return A.value !== "grid" || !t ? e : nt(e, t);
  }), k = s([]), v = m?.enabled || !1, _ = s(!1), d = s([]), H = s(1), S = s(0), i = s(null);
  let O = null, J = null;
  function x() {
    if (!m) return "";
    const { apiUrl: e, orgSlug: t, isCustomDomain: r } = m;
    return r ? `${e}ecommerce/stock` : `${e}ecommerce/${t}/stock`;
  }
  async function L() {
    if (!v || !m) return;
    J?.abort();
    const e = new AbortController();
    J = e, _.value = !0;
    try {
      const t = new URL(x());
      t.searchParams.set("page", String(c.value)), t.searchParams.set("limit", String(E.value)), t.searchParams.set("sortBy", b.value), t.searchParams.set("sortOrder", P.value), t.searchParams.set("groupByThickness", "true"), w.value.trim() && t.searchParams.set("search", w.value.trim());
      const r = {};
      for (const a of y.value)
        if (a.type === "select" || a.type === "multiselect")
          r[a.field] = a.value;
        else if (a.type === "range" && a.value) {
          const { min: N, max: te } = a.value;
          let q;
          a.field === "l" ? q = "Length" : a.field === "w" ? q = "Width" : q = a.field.charAt(0).toUpperCase() + a.field.slice(1), N !== void 0 && (r[`min${q}`] = N), te !== void 0 && (r[`max${q}`] = te);
        } else if (a.type === "boolean" && a.field.startsWith("hasExtras.")) {
          const N = a.field.replace("hasExtras.", "");
          r.hasExtras || (r.hasExtras = {}), r.hasExtras[N] = a.value;
        }
      Object.keys(r).length > 0 && t.searchParams.set("filters", JSON.stringify(r)), m?.rule?.predicates?.length && t.searchParams.set("rule", JSON.stringify(m.rule));
      const l = await fetch(t.toString(), {
        credentials: "include",
        signal: e.signal
      });
      if (!l.ok)
        throw new Error(`Server returned ${l.status}`);
      const o = await l.json();
      if (e.signal.aborted) return;
      d.value = o.items || [], H.value = o.pagination?.totalPages || 1, S.value = o.pagination?.total || 0, o.filterOptions && c.value === 1 && (i.value = o.filterOptions);
    } catch (t) {
      if (t?.name === "AbortError") return;
      console.error("[useStockFilter] Server fetch error:", t), d.value = [], H.value = 1, S.value = 0;
    } finally {
      J === e && (J = null, _.value = !1);
    }
  }
  function K() {
    v && (d.value = [], S.value = 0, _.value = !0, O && clearTimeout(O), O = setTimeout(() => {
      L();
    }, m?.debounceMs || 300));
  }
  v && (xe([w, y, b, P], () => {
    c.value = 1, K();
  }, { deep: !0 }), L()), xe(E, (e, t) => {
    if (e === t) return;
    const r = (c.value - 1) * t;
    c.value = Math.floor(r / e) + 1, v && K();
  });
  function D(e, t) {
    return t.split(".").reduce((r, l) => r?.[l], e);
  }
  function $(e, t) {
    return typeof e == "object" && e !== null && typeof t == "object" && t !== null && "hex" in e && "hex" in t ? e.hex === t.hex : e === t;
  }
  function R(e, t) {
    const r = D(e, t.field);
    switch (t.type) {
      case "select":
        return $(r, t.value);
      case "multiselect":
        return Array.isArray(t.value) ? t.value.some((l) => $(r, l)) : $(r, t.value);
      case "range":
        if (t.value && typeof t.value == "object") {
          const { min: l, max: o } = t.value, a = Number(r);
          return !(isNaN(a) || l !== void 0 && a < l || o !== void 0 && a > o);
        }
        return !1;
      case "boolean":
        return !!r == !!t.value;
      case "search":
        return !0;
      default:
        return !0;
    }
  }
  function X(e) {
    if (e && typeof e == "object" && "name" in e) {
      const t = e.name;
      return typeof t == "string" ? t : void 0;
    }
    return typeof e == "string" ? e : void 0;
  }
  function F(e, t) {
    if (!t.trim()) return !0;
    const r = t.toLowerCase().split(/\s+/).filter(Boolean), o = [
      e.name,
      e.material,
      e.code,
      e.description,
      e.category,
      e.variant,
      e.brand,
      e.finish,
      e.grain,
      X(e.color),
      ...e.tags || []
    ].filter(Boolean).map((a) => String(a).toLowerCase()).join(" ");
    return r.every((a) => o.includes(a));
  }
  const Y = I(() => {
    let e = [...u.value];
    w.value && (e = e.filter((t) => F(t, w.value)));
    for (const t of y.value)
      e = e.filter((r) => R(r, t));
    return e;
  }), g = I(() => {
    const e = [...Y.value];
    return e.sort((t, r) => {
      const l = D(t, b.value), o = D(r, b.value);
      if (l == null && o == null) return 0;
      if (l == null) return 1;
      if (o == null) return -1;
      let a = 0;
      return typeof l == "string" && typeof o == "string" ? a = l.localeCompare(o) : typeof l == "number" && typeof o == "number" ? a = l - o : a = String(l).localeCompare(String(o)), P.value === "asc" ? a : -a;
    }), e;
  }), Z = I(() => {
    if (v)
      return d.value;
    const e = E.value, t = (c.value - 1) * e, r = t + e;
    return g.value.slice(t, r);
  }), ae = I(() => v ? H.value : Math.ceil(g.value.length / E.value)), pe = I(() => v ? S.value : g.value.length);
  function he(e, t, r = "select") {
    oe(e), y.value.push({ field: e, value: t, type: r }), c.value = 1;
  }
  function oe(e) {
    y.value = y.value.filter((t) => t.field !== e);
  }
  function ye() {
    y.value = [], w.value = "", c.value = 1;
  }
  function Se(e, t) {
    b.value = e, t ? P.value = t : P.value = P.value === "asc" ? "desc" : "asc", c.value = 1;
  }
  function M(e) {
    w.value = e, c.value = 1;
  }
  function G(e) {
    e >= 1 && e <= ae.value && (c.value = e, v && (d.value = [], _.value = !0, L()));
  }
  function be(e) {
    const t = W(e), r = k.value.indexOf(t);
    return r === -1 ? p?.value?.maxSelection && k.value.length >= p.value.maxSelection ? !1 : (k.value.push(t), U(e, !0), !0) : (k.value.splice(r, 1), U(e, !1), !1);
  }
  function ee(e) {
    return k.value.includes(W(e));
  }
  const Q = s(/* @__PURE__ */ new Map());
  function U(e, t) {
    const r = W(e);
    t ? Q.value.set(r, e) : Q.value.delete(r);
  }
  const le = I(() => v ? k.value.map((e) => Q.value.get(e)).filter((e) => e !== void 0) : u.value.filter((e) => ee(e)));
  function ie() {
    k.value = [], Q.value.clear();
  }
  function ke(e) {
    const t = u.value.find((r) => r.db_id === e) || d.value.find((r) => r.db_id === e);
    return t ? (ie(), k.value.push(W(t)), U(t, !0), t) : null;
  }
  function Ce(e) {
    const {
      colorHex: t,
      name: r,
      description: l,
      category: o,
      finish: a,
      sample: N,
      urls: te,
      minQuantity: q,
      extras: st,
      ...Ie
    } = e;
    return new Ee(Ie, T.value);
  }
  function se(e) {
    if (v && i.value) {
      if (e === "material" && i.value.materials)
        return i.value.materials;
      if (e === "category" && i.value.categories)
        return i.value.categories;
      if (e === "finish" && i.value.finishes)
        return i.value.finishes;
      if (e === "grain" && i.value.grains)
        return i.value.grains;
      if (e === "color" && i.value.colors)
        return i.value.colors;
      if (e === "t" && i.value.thicknesses)
        return i.value.thicknesses;
      if (e === "variant" && i.value.variants)
        return i.value.variants;
      if (e === "brand" && i.value.brands)
        return i.value.brands;
      if (e === "type" && i.value.types)
        return i.value.types;
    }
    const t = v ? d.value : u.value;
    if (e === "color") {
      const l = /* @__PURE__ */ new Map();
      return t.forEach((o) => {
        const a = D(o, e);
        a != null && (typeof a == "object" && "hex" in a ? a.hex && !l.has(a.hex) && l.set(a.hex, a) : typeof a == "string" && a.trim() !== "" && (l.has(a) || l.set(a, a)));
      }), Array.from(l.values()).sort((o, a) => {
        const N = typeof o == "object" && "name" in o ? o.name : String(o), te = typeof a == "object" && "name" in a ? a.name : String(a);
        return N.localeCompare(te);
      });
    }
    const r = /* @__PURE__ */ new Set();
    return t.forEach((l) => {
      const o = D(l, e);
      o != null && !(typeof o == "string" && o.trim() === "") && r.add(o);
    }), Array.from(r).sort();
  }
  function ue(e) {
    if (v && i.value) {
      if (e === "t" && i.value.thicknessRange)
        return i.value.thicknessRange;
      if (e === "cost" && i.value.priceRange)
        return i.value.priceRange;
      if (e === "l" && i.value.dimensionRange?.length)
        return i.value.dimensionRange.length;
      if (e === "w" && i.value.dimensionRange?.width)
        return i.value.dimensionRange.width;
      if (e === "weight" && i.value.weightRange)
        return i.value.weightRange;
    }
    const r = (v ? d.value : u.value).map((l) => Number(D(l, e))).filter((l) => !isNaN(l));
    return r.length === 0 ? null : {
      min: Math.min(...r),
      max: Math.max(...r)
    };
  }
  function ce() {
    if (v && i.value?.hasExtras)
      return i.value.hasExtras;
    const e = v ? d.value : u.value, t = { banding: !1, finish: !1, planing: !1, machining: !1 };
    for (const r of e)
      if (r.extras?.banding && (t.banding = !0), r.extras?.finish && (t.finish = !0), r.extras?.planing && (t.planing = !0), r.extras?.machining && (t.machining = !0), t.banding && t.finish && t.planing && t.machining) break;
    return t;
  }
  function fe(e) {
    const t = /* @__PURE__ */ new Map();
    if (v && i.value?.counts) {
      const l = i.value.counts[e];
      if (l) {
        for (const [o, a] of Object.entries(l))
          t.set(o, a);
        return t;
      }
      return t;
    }
    let r = [...u.value];
    w.value && (r = r.filter((l) => F(l, w.value)));
    for (const l of y.value)
      l.field !== e && (r = r.filter((o) => R(o, l)));
    for (const l of r) {
      const o = D(l, e);
      if (o != null && !(typeof o == "string" && o.trim() === "")) {
        const a = typeof o == "object" && o !== null && "hex" in o ? o.hex : String(o);
        t.set(a, (t.get(a) || 0) + 1);
      }
    }
    return t;
  }
  const n = I(() => ({
    activeFilters: y.value,
    searchQuery: w.value,
    sortBy: b.value,
    sortOrder: P.value,
    displayMode: A.value,
    currentPage: c.value,
    selectedStockIds: k.value
  }));
  return {
    // State
    activeFilters: y,
    searchQuery: w,
    sortBy: b,
    sortOrder: P,
    displayMode: A,
    effectiveItemsPerPage: E,
    currentPage: c,
    selectedStockIds: k,
    // Server pagination state
    isLoading: _,
    serverMode: v,
    serverFilterOptions: i,
    // Computed
    filteredStock: Y,
    sortedStock: g,
    paginatedStock: Z,
    selectedStock: le,
    totalPages: ae,
    totalItems: pe,
    currentState: n,
    // Methods
    applyFilter: he,
    removeFilter: oe,
    clearFilters: ye,
    updateSort: Se,
    updateSearch: M,
    goToPage: G,
    toggleStockSelection: be,
    isStockSelected: ee,
    clearSelection: ie,
    selectById: ke,
    createInputStock: Ce,
    getUniqueValues: se,
    getFieldRange: ue,
    getFilterOptionCounts: fe,
    getHasExtrasOptions: ce,
    fetchServerStock: L
  };
}
const rt = {
  key: 2,
  class: "selected-product-header"
}, at = { class: "selected-product-info" }, ot = { key: 0 }, lt = /* @__PURE__ */ Le({
  __name: "Vanilla",
  emits: ["ready"],
  setup(f, { expose: u, emit: p }) {
    const h = re(() => import("./Catalogue-Co1xXYT5.js")), T = re(() => import("./Configurator-Bzk2FXt3.js")), m = re(() => import("./ProductBrowser-NYKc6Kqt.js")), B = re(() => import("./Notices-C5NsZcCF.js")), y = re(() => import("./OrderLookup-BiGMWEKj.js")), w = p, b = "production", P = "4.6.8", A = s(!1), c = s([]), E = s({
      banding: null,
      finish: null,
      planing: null,
      machining: null
    }), k = s({}), v = I(() => c.value.map((n) => {
      if (n instanceof Ee) return n;
      const { issues: e, ...t } = n, r = Array.isArray(e) ? e : [];
      return new Ee({ ...t, issues: r });
    })), _ = s("USD"), d = Qe(), H = s("metric"), S = s("manual"), i = s(""), O = je(null), J = s(null), x = s(), L = s(!1), K = s([]), D = s(Te()), $ = s(!1), R = s(!1), X = s(!0), F = s(null), Y = s("calculator"), g = s(null), Z = s(null), { inventoryChanged: ae, start: pe, acknowledge: he } = et(), oe = I(() => R.value && !F.value || R.value && F.value?.type === "simple" || !(S.value === "manual" || S.value === "formula" && (i.value || O.value)) ? !1 : L.value ? c.value.length > 0 : !0), ye = I(() => {
      if (!(!$.value || !g.value))
        return {
          enabled: !0,
          apiUrl: g.value.baseUrl,
          orgSlug: g.value.orgSlug,
          isCustomDomain: g.value.isCustomDomain
        };
    }), Se = I(() => g.value ? {
      apiUrl: g.value.baseUrl,
      orgSlug: g.value.orgSlug,
      isCustomDomain: g.value.isCustomDomain
    } : null);
    Ve("calculator", () => x.value);
    const M = (n) => {
      A.value && console.log("SmartCut -", ...n);
    }, G = (n) => {
      console.error(`SmartCut - ${n}`);
    }, be = () => {
      const n = new CustomEvent("smartcut/validationError");
      window.dispatchEvent(n);
    }, ee = () => {
      const n = new CustomEvent("smartcut/calculating");
      window.dispatchEvent(n);
    }, Q = (n) => {
      J.value = n;
    }, U = (n = 0, e = d) => {
      if (n === !0) return "";
      try {
        e = e.replace("_", "-");
        const t = Number(n);
        return !t && t !== 0 ? "" : isNaN(t) ? (console.error("formatPrice - invalid price:", n), "") : t.toLocaleString(e, {
          style: "currency",
          currency: _.value
        });
      } catch (t) {
        return console.error("Error formatting price:", t), "";
      }
    }, le = (n, e) => (
      // Resolve groupPricing → pricing → legacy → defaultPrice, matching the
      // DB-backed storefront. (No groupPricing/defaultPrice in the config ⇒
      // falls through to the flat pricing map, i.e. the previous behaviour.)
      de(k.value, n, e)
    ), ie = (n) => {
      if (n.length === 0) return;
      const e = n.map((o) => {
        const a = o.toData();
        return a.autoAdd = !0, a;
      }), t = [...c.value, ...e], r = [], l = /* @__PURE__ */ new Set();
      for (const o of t) {
        const a = W(o);
        l.has(a) || (l.add(a), r.push(o));
      }
      c.value = r, M(["Stock added. Total stocks:", c.value.length]), x.value && me(() => {
        x.value.initMaterialsThicknesses({ stock: c.value });
      });
    }, ke = () => {
      const n = new CustomEvent("smartcut/selection-confirmed");
      window.dispatchEvent(n), me(() => {
        const e = x.value?.$el;
        e && e.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, Ce = (n) => {
      const e = W(n);
      c.value = c.value.filter((t) => W(t) !== e), M(["Stock removed. Total stocks:", c.value.length]), x.value && me(() => {
        x.value.initMaterialsThicknesses({ stock: c.value });
      });
    }, se = (n) => {
      if (F.value = n, M(["Product selected:", n.name, n.type]), n.type === "formula" && n.formulaSpec)
        S.value = "formula", i.value = n.formulaSpec.url ?? "", O.value = n.formulaSpec.spec ?? null, M(["Formula product - loading spec"]);
      else if (n.type === "simple") {
        S.value = "manual", M(["Simple product selected"]);
        const e = new CustomEvent("smartcut/product-selected", {
          detail: {
            product: JSON.parse(JSON.stringify(n)),
            type: "simple"
          }
        });
        window.dispatchEvent(e);
      }
    }, ue = () => {
      F.value = null, S.value === "formula" && (i.value = "", O.value = null, S.value = "manual");
    }, ce = (n) => {
      Je(n), n.api && (g.value = {
        baseUrl: n.api.baseUrl,
        orgSlug: n.api.orgSlug,
        isCustomDomain: n.api.isCustomDomain
      }), n.stockFilter?.enabled ? (L.value = !0, $.value = n.stockFilter.serverMode || !1, K.value = $.value ? [] : (n.stock || []).map((t) => ({ ...t })), D.value = n.stockFilter.config || Te(), c.value = [], M(["Stock filter enabled", $.value ? "(server mode)" : `with ${K.value.length} available options`])) : (L.value = !1, c.value = n.stock), n.products?.enabled ? (R.value = !0, X.value = n.products.showCategories !== !1, M(["Product browser enabled", X.value ? "with categories" : "without categories"])) : R.value = !1, E.value.banding = C(n, ["banding", "pricing"]), E.value.finish = C(n, ["finish", "pricing"]), E.value.planing = C(n, ["planing", "pricing"]), E.value.machining = C(n, ["machining", "pricing"]), k.value = {
        banding: C(n, ["banding"]) ?? null,
        finish: C(n, ["finish"]) ?? null,
        planing: C(n, ["planing"]) ?? null,
        machining: C(n, ["machining"]) ?? null
      }, z(n, ["options", "currency"]) && (_.value = C(n, ["options", "currency"])), z(n, ["options", "unitSystem"]) && (H.value = C(n, ["options", "unitSystem"])), z(n, ["options", "defaultLanguage"]) && Ke(C(n, ["options", "defaultLanguage"])), z(n, ["config", "configurator", "enabled"]) && n.config.configurator.enabled ? (S.value = "formula", i.value = n.config.configurator.url ?? null, O.value = n.config.configurator.spec ?? null) : (z(n, ["options", "formula", "url"]) || z(n, ["options", "formula", "spec"])) && (S.value = "formula", i.value = C(n, ["options", "formula", "url"]) ?? null, O.value = C(n, ["options", "formula", "spec"]) ?? null), (C(n, ["options", "enable", "debug"]) ?? C(n, ["options", "debug"])) && (A.value = !0), n.api?.wsServer && n.api?.orgId && pe(n.api.wsServer, n.api.orgId), me(() => {
        if (x.value) {
          const t = {
            ...n,
            stock: c.value,
            // Pass flag to indicate stock filter is enabled
            stockFilterEnabled: L.value
          };
          x.value.init(t);
        }
      });
    }, fe = (n) => {
      const e = n;
      if (e.checkout = {
        formattedTotalStockCost: "",
        formattedBandingCost: {},
        formattedFinishCost: {},
        formattedPlaningCost: {}
      }, n?.metadata?.totalStockCost && (e.checkout.formattedTotalStockCost = n.metadata.totalStockCost.toLocaleString(
        d,
        {
          style: "currency",
          currency: _.value
        }
      )), n?.metadata?.bandingLengthByType)
        for (const [r, l] of Object.entries(n.metadata.bandingLengthByType)) {
          const o = de(k.value, "banding", r.split("|"));
          if (o === null) {
            G(`Banding price ${r} not found`);
            continue;
          }
          e.checkout.formattedBandingCost[r] = Ge(o, Number(l)).toLocaleString(d, { style: "currency", currency: _.value });
        }
      if (n?.metadata?.finishAreaByType)
        for (const [r, l] of Object.entries(n.metadata.finishAreaByType)) {
          const o = de(k.value, "finish", r.split("|"));
          if (o === null) {
            G(`Finish price ${r} not found`);
            continue;
          }
          e.checkout.formattedFinishCost[r] = Ae(o, Number(l)).toLocaleString(d, { style: "currency", currency: _.value });
        }
      if (n?.metadata?.planingAreaByType)
        for (const [r, l] of Object.entries(n.metadata.planingAreaByType)) {
          const o = de(k.value, "planing", r.split("|"));
          if (o === null) {
            G(`Planing price ${r} not found`);
            continue;
          }
          e.checkout.formattedPlaningCost[r] = Ae(o, Number(l)).toLocaleString(d, { style: "currency", currency: _.value });
        }
      const t = new CustomEvent("smartcut/result", {
        detail: JSON.parse(JSON.stringify(e))
      });
      window.dispatchEvent(t);
    };
    return xe(ae, (n) => {
      n && (qe(), ze(), window.dispatchEvent(new CustomEvent("smartcut/inventoryUpdated")), he());
    }), De(() => {
      console.log(`💥 Powered by https://smartcut.dev ${"V" + P} [${b}]`);
      const n = new URLSearchParams(window.location.search);
      A.value = !!n.has("debug");
      const e = n.get("view");
      (e === "track-order" || e === "order-lookup") && (Y.value = "order-lookup");
      const t = n.get("product");
      t && (Z.value = t, M(["Deep link to product:", t])), A.value && console.log("Smartcut - debug enabled");
    }), Re(() => {
      window.smartcutCheckout = {
        init: ce,
        // Test-only hooks. The vanilla page is a dev/test entry — no
        // production build ships from here — so it's safe to surface
        // these without a feature flag. Playwright specs in
        // `browser-tests/ecommerce/extras-*.spec.ts` use these to
        // inspect/seed per-shape state without driving the full UI
        // for every per-side selection.
        // defineExpose unwraps refs on the public instance, so
        // `calculator.value.inputShapes` IS the array (not Ref<array>).
        getInputShapes: () => {
          const e = x.value?.inputShapes;
          return (Array.isArray(e) ? e : e?.value ?? []).map((r) => JSON.parse(JSON.stringify(r)));
        },
        setShapeExtra: (e, t, r) => {
          const l = x.value?.inputShapes, a = (Array.isArray(l) ? l : l?.value ?? [])[e];
          if (!a?.extras?.[t]) return !1;
          const N = a.extras[t];
          return r.sides && (N.sides = { ...N.sides, ...r.sides }), r.faces && (N.faces = { ...N.faces, ...r.faces }), !0;
        },
        // Snapshot of currently-installed pricing + the Vanilla shell's
        // own banding/finish pricing maps. Useful for tests that need to
        // verify the test-side override merge with init() actually
        // landed (deepMerge / init-twice races have bitten before).
        getExtrasState: () => {
          const e = x.value;
          return {
            bandingPricing: E.value?.banding ?? null,
            finishPricing: E.value?.finish ?? null,
            calculatorHasInit: !!e?.init,
            stockCount: (() => {
              const t = e?.inputShapes;
              return Array.isArray(t) ? t.length : t?.value?.length ?? 0;
            })()
          };
        }
      }, w("ready");
      const n = new CustomEvent("smartcut/ready");
      window.dispatchEvent(n);
    }), u({
      init: ce,
      debug: A,
      stock: c,
      pricing: E,
      currency: _,
      locale: d,
      unitSystem: H,
      inputType: S,
      formulaURL: i,
      formulaSpec: O,
      hardWareResult: J,
      // Product state
      productsEnabled: R,
      selectedProduct: F,
      selectProduct: se,
      clearProduct: ue,
      // Methods
      log: M,
      error: G,
      calculating: ee,
      result: fe,
      formatPrice: U,
      findExtrasPrice: le,
      setHardwareResult: Q
    }), (n, e) => (j(), ve(Fe, null, [
      _e(V(B), { position: "top-left" }),
      Y.value === "order-lookup" && g.value ? (j(), ge(V(y), {
        key: 0,
        "api-base-url": g.value.baseUrl,
        "org-slug": g.value.orgSlug,
        "is-custom-domain": g.value.isCustomDomain,
        "format-price": U,
        locale: V(d)
      }, null, 8, ["api-base-url", "org-slug", "is-custom-domain", "locale"])) : (j(), ve(Fe, { key: 1 }, [
        R.value && !F.value ? (j(), ge(V(m), {
          key: 0,
          config: Se.value,
          "show-categories": X.value,
          "initial-product-id": Z.value,
          colors: { button: "#0e7fa6", buttonText: "#ffffff" },
          onProductSelected: se
        }, null, 8, ["config", "show-categories", "initial-product-id"])) : ne("", !0),
        L.value && !R.value ? (j(), ge(V(h), {
          key: 1,
          "stock-options": K.value,
          config: D.value,
          "format-price": U,
          colors: { button: "#0e7fa6", buttonText: "#ffffff" },
          "number-format": "decimal",
          locale: V(d),
          "unit-system": H.value,
          "initial-product-id": Z.value,
          "server-pagination": ye.value,
          "show-selection-bar": !1,
          debug: A.value,
          onStockAdded: ie,
          onStockRemoved: Ce,
          onSelectionConfirmed: ke
        }, null, 8, ["stock-options", "config", "locale", "unit-system", "initial-product-id", "server-pagination", "debug"])) : ne("", !0),
        F.value ? (j(), ve("div", rt, [
          we("div", at, [
            we("h3", null, Pe(F.value.name), 1),
            F.value.shortDescription ? (j(), ve("p", ot, Pe(F.value.shortDescription), 1)) : ne("", !0)
          ]),
          we("button", {
            type: "button",
            class: "c-btn c-btn--sm c-btn--outline",
            onClick: ue
          }, Pe(V(We)("ecommerce.product.change_product")), 1)
        ])) : ne("", !0),
        S.value === "formula" && (i.value || O.value) ? (j(), ge(V(T), {
          key: 3,
          ref: "configurator",
          "format-price": U,
          url: i.value,
          spec: O.value,
          debug: A.value,
          onHardwareResult: Q
        }, null, 8, ["url", "spec", "debug"])) : ne("", !0),
        Ue(_e(He, {
          ref_key: "calculator",
          ref: x,
          readonly: S.value === "formula",
          "input-stock": v.value,
          "input-type": S.value,
          "org-slug": g.value?.orgSlug || "",
          "find-extras-price": le,
          "format-price": U,
          debug: A.value,
          onLog: M,
          onError: G,
          onCalculating: ee,
          onValidationError: be,
          onResult: fe
        }, null, 8, ["readonly", "input-stock", "input-type", "org-slug", "debug"]), [
          [$e, oe.value]
        ])
      ], 64))
    ], 64));
  }
}), it = /* @__PURE__ */ Ye(lt, [["__scopeId", "data-v-c2d033be"]]), St = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, default: it }, Symbol.toStringTag, { value: "Module" }));
export {
  Oe as C,
  ht as S,
  St as V,
  tt as a,
  Me as b,
  pt as c,
  W as g,
  yt as u
};
