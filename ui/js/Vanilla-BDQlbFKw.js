/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { M as Te, s as i, k as Fe, x as A, j as Ne, N as Be, l as Ie, o as V, c as ue, m as Pe, u as J, i as ce, F as xe, b as ee, d as ke, t as we, g as Ae, v as Le, C as te, O as De, I as fe, P as $e } from "./vendor-vue-D2NeXQ69.js";
import { Q as Ce } from "./NestingShape-CPEuq32f.js";
import { e as Ee, f as je, m as Re, g as w, i as G, p as Me, j as _e } from "./EcommerceCalculator-8t8wG_Ew.js";
import { i as Ue, t as Ve, b as Je } from "./i18n-PbSHxUgF.js";
import { c as He, a as Qe } from "./bandingAxesCache-DMR2pLrK.js";
import { t as We } from "./vendor-DrV3OrSj.js";
import { _ as Ke } from "./Launch-BVPT4LZt.js";
function ve(g, u, C) {
  if (!g) return null;
  const b = g[u], L = b?.pricing, m = b?.groupPricing, p = b?.defaultPrice, d = g[`${u}Pricing`];
  if (!L && !m && !d && p === void 0) return null;
  const h = C.filter((R) => !!R && typeof R == "string" && R.trim() !== "").join("|");
  return m && m[h] !== void 0 ? m[h] : L && L[h] !== void 0 ? L[h] : d && d[h] !== void 0 ? d[h] : typeof p == "number" ? p : null;
}
function qe(g, u) {
  return `${String(g).replace(/\/+$/, "")}/${u.replace(/^\/+/, "")}`;
}
function ze() {
  const g = i(!1);
  let u = null;
  function C(m, p) {
    u || !p || !m || (u = We(qe(m, "ecommerce"), {
      withCredentials: !0,
      autoConnect: !1
    }), u.on("connect", () => {
      u?.emit("join", p);
    }), u.on("inventory-changed", () => {
      g.value = !0;
    }), u.connect());
  }
  function b() {
    u && (u.disconnect(), u = null);
  }
  function L() {
    g.value = !1;
  }
  return Te(b), {
    inventoryChanged: g,
    start: C,
    stop: b,
    acknowledge: L
  };
}
function W(g) {
  return g.db_id ? g.db_id : `${g.material}-${g.l}-${g.w}-${g.t}`;
}
const ut = "stock-filter-selections";
function ct(g) {
  const {
    stockOptions: u,
    config: C,
    initialState: b,
    numberFormat: L = i("decimal"),
    serverPagination: m
  } = g, p = i(b?.activeFilters || []), d = i(b?.searchQuery || ""), D = i(b?.sortBy || C?.value?.defaultSort.field || "cost"), h = i(b?.sortOrder || C?.value?.defaultSort.order || "asc"), R = i(b?.displayMode || C?.value?.displayMode || "grid"), v = i(b?.currentPage || 1), s = i([]), c = m?.enabled || !1, T = i(!1), N = i([]), B = i(1), E = i(0), l = i(null);
  let S = null, _ = null;
  function $() {
    if (!m) return "";
    const { apiUrl: t, orgSlug: e, isCustomDomain: n } = m;
    return n ? `${t}ecommerce/stock` : `${t}ecommerce/${e}/stock`;
  }
  async function H() {
    if (!c || !m) return;
    _?.abort();
    const t = new AbortController();
    _ = t, T.value = !0;
    try {
      const e = new URL($());
      e.searchParams.set("page", String(v.value)), e.searchParams.set("limit", String(C?.value?.itemsPerPage || 20)), e.searchParams.set("sortBy", D.value), e.searchParams.set("sortOrder", h.value), e.searchParams.set("groupByThickness", "true"), d.value.trim() && e.searchParams.set("search", d.value.trim());
      const n = {};
      for (const o of p.value)
        if (o.type === "select" || o.type === "multiselect")
          n[o.field] = o.value;
        else if (o.type === "range" && o.value) {
          const { min: f, max: x } = o.value;
          let I;
          o.field === "l" ? I = "Length" : o.field === "w" ? I = "Width" : I = o.field.charAt(0).toUpperCase() + o.field.slice(1), f !== void 0 && (n[`min${I}`] = f), x !== void 0 && (n[`max${I}`] = x);
        } else if (o.type === "boolean" && o.field.startsWith("hasExtras.")) {
          const f = o.field.replace("hasExtras.", "");
          n.hasExtras || (n.hasExtras = {}), n.hasExtras[f] = o.value;
        }
      Object.keys(n).length > 0 && e.searchParams.set("filters", JSON.stringify(n)), m?.rule?.predicates?.length && e.searchParams.set("rule", JSON.stringify(m.rule));
      const r = await fetch(e.toString(), {
        credentials: "include",
        signal: t.signal
      });
      if (!r.ok)
        throw new Error(`Server returned ${r.status}`);
      const a = await r.json();
      if (t.signal.aborted) return;
      N.value = a.items || [], B.value = a.pagination?.totalPages || 1, E.value = a.pagination?.total || 0, a.filterOptions && v.value === 1 && (l.value = a.filterOptions);
    } catch (e) {
      if (e?.name === "AbortError") return;
      console.error("[useStockFilter] Server fetch error:", e), N.value = [], B.value = 1, E.value = 0;
    } finally {
      _ === t && (_ = null, T.value = !1);
    }
  }
  function P() {
    c && (N.value = [], E.value = 0, T.value = !0, S && clearTimeout(S), S = setTimeout(() => {
      H();
    }, m?.debounceMs || 300));
  }
  c && (Fe([d, p, D, h], () => {
    v.value = 1, P();
  }, { deep: !0 }), H());
  function F(t, e) {
    return e.split(".").reduce((n, r) => n?.[r], t);
  }
  function Q(t, e) {
    return typeof t == "object" && t !== null && typeof e == "object" && e !== null && "hex" in t && "hex" in e ? t.hex === e.hex : t === e;
  }
  function X(t, e) {
    const n = F(t, e.field);
    switch (e.type) {
      case "select":
        return Q(n, e.value);
      case "multiselect":
        return Array.isArray(e.value) ? e.value.some((r) => Q(n, r)) : Q(n, e.value);
      case "range":
        if (e.value && typeof e.value == "object") {
          const { min: r, max: a } = e.value, o = Number(n);
          return !(isNaN(o) || r !== void 0 && o < r || a !== void 0 && o > a);
        }
        return !1;
      case "boolean":
        return !!n == !!e.value;
      case "search":
        return !0;
      default:
        return !0;
    }
  }
  function K(t) {
    if (t && typeof t == "object" && "name" in t) {
      const e = t.name;
      return typeof e == "string" ? e : void 0;
    }
    return typeof t == "string" ? t : void 0;
  }
  function j(t, e) {
    if (!e.trim()) return !0;
    const n = e.toLowerCase().split(/\s+/).filter(Boolean), a = [
      t.name,
      t.material,
      t.code,
      t.description,
      t.category,
      t.variant,
      t.brand,
      t.finish,
      t.grain,
      K(t.color),
      ...t.tags || []
    ].filter(Boolean).map((o) => String(o).toLowerCase()).join(" ");
    return n.every((o) => a.includes(o));
  }
  const q = A(() => {
    let t = [...u.value];
    d.value && (t = t.filter((e) => j(e, d.value)));
    for (const e of p.value)
      t = t.filter((n) => X(n, e));
    return t;
  }), k = A(() => {
    const t = [...q.value];
    return t.sort((e, n) => {
      const r = F(e, D.value), a = F(n, D.value);
      if (r == null && a == null) return 0;
      if (r == null) return 1;
      if (a == null) return -1;
      let o = 0;
      return typeof r == "string" && typeof a == "string" ? o = r.localeCompare(a) : typeof r == "number" && typeof a == "number" ? o = r - a : o = String(r).localeCompare(String(a)), h.value === "asc" ? o : -o;
    }), t;
  }), ne = A(() => {
    if (c)
      return N.value;
    const t = C?.value?.itemsPerPage || 20, e = (v.value - 1) * t, n = e + t;
    return k.value.slice(e, n);
  }), y = A(() => {
    if (c)
      return B.value;
    const t = C?.value?.itemsPerPage || 20;
    return Math.ceil(k.value.length / t);
  }), Z = A(() => c ? E.value : k.value.length);
  function ge(t, e, n = "select") {
    re(t), p.value.push({ field: t, value: e, type: n }), v.value = 1;
  }
  function re(t) {
    p.value = p.value.filter((e) => e.field !== t);
  }
  function pe() {
    p.value = [], d.value = "", v.value = 1;
  }
  function de(t, e) {
    D.value = t, e ? h.value = e : h.value = h.value === "asc" ? "desc" : "asc", v.value = 1;
  }
  function me(t) {
    d.value = t, v.value = 1;
  }
  function he(t) {
    t >= 1 && t <= y.value && (v.value = t, c && (N.value = [], T.value = !0, H()));
  }
  function O(t) {
    const e = W(t), n = s.value.indexOf(e);
    return n === -1 ? C?.value?.maxSelection && s.value.length >= C.value.maxSelection ? !1 : (s.value.push(e), Y(t, !0), !0) : (s.value.splice(n, 1), Y(t, !1), !1);
  }
  function M(t) {
    return s.value.includes(W(t));
  }
  const z = i(/* @__PURE__ */ new Map());
  function Y(t, e) {
    const n = W(t);
    e ? z.value.set(n, t) : z.value.delete(n);
  }
  const ae = A(() => c ? s.value.map((t) => z.value.get(t)).filter((t) => t !== void 0) : u.value.filter((t) => M(t)));
  function U() {
    s.value = [], z.value.clear();
  }
  function oe(t) {
    const e = u.value.find((n) => n.db_id === t) || N.value.find((n) => n.db_id === t);
    return e ? (U(), s.value.push(W(e)), Y(e, !0), e) : null;
  }
  function ye(t) {
    const {
      colorHex: e,
      name: n,
      description: r,
      category: a,
      finish: o,
      sample: f,
      urls: x,
      minQuantity: I,
      extras: tt,
      ...Oe
    } = t;
    return new Ce(Oe, L.value);
  }
  function Se(t) {
    if (c && l.value) {
      if (t === "material" && l.value.materials)
        return l.value.materials;
      if (t === "category" && l.value.categories)
        return l.value.categories;
      if (t === "finish" && l.value.finishes)
        return l.value.finishes;
      if (t === "grain" && l.value.grains)
        return l.value.grains;
      if (t === "color" && l.value.colors)
        return l.value.colors;
      if (t === "t" && l.value.thicknesses)
        return l.value.thicknesses;
      if (t === "variant" && l.value.variants)
        return l.value.variants;
      if (t === "brand" && l.value.brands)
        return l.value.brands;
      if (t === "type" && l.value.types)
        return l.value.types;
    }
    const e = c ? N.value : u.value;
    if (t === "color") {
      const r = /* @__PURE__ */ new Map();
      return e.forEach((a) => {
        const o = F(a, t);
        o != null && (typeof o == "object" && "hex" in o ? o.hex && !r.has(o.hex) && r.set(o.hex, o) : typeof o == "string" && o.trim() !== "" && (r.has(o) || r.set(o, o)));
      }), Array.from(r.values()).sort((a, o) => {
        const f = typeof a == "object" && "name" in a ? a.name : String(a), x = typeof o == "object" && "name" in o ? o.name : String(o);
        return f.localeCompare(x);
      });
    }
    const n = /* @__PURE__ */ new Set();
    return e.forEach((r) => {
      const a = F(r, t);
      a != null && !(typeof a == "string" && a.trim() === "") && n.add(a);
    }), Array.from(n).sort();
  }
  function be(t) {
    if (c && l.value) {
      if (t === "t" && l.value.thicknessRange)
        return l.value.thicknessRange;
      if (t === "cost" && l.value.priceRange)
        return l.value.priceRange;
      if (t === "l" && l.value.dimensionRange?.length)
        return l.value.dimensionRange.length;
      if (t === "w" && l.value.dimensionRange?.width)
        return l.value.dimensionRange.width;
      if (t === "weight" && l.value.weightRange)
        return l.value.weightRange;
    }
    const n = (c ? N.value : u.value).map((r) => Number(F(r, t))).filter((r) => !isNaN(r));
    return n.length === 0 ? null : {
      min: Math.min(...n),
      max: Math.max(...n)
    };
  }
  function le() {
    if (c && l.value?.hasExtras)
      return l.value.hasExtras;
    const t = c ? N.value : u.value, e = { banding: !1, finish: !1, planing: !1, machining: !1 };
    for (const n of t)
      if (n.extras?.banding && (e.banding = !0), n.extras?.finish && (e.finish = !0), n.extras?.planing && (e.planing = !0), n.extras?.machining && (e.machining = !0), e.banding && e.finish && e.planing && e.machining) break;
    return e;
  }
  function ie(t) {
    const e = /* @__PURE__ */ new Map();
    if (c && l.value?.counts) {
      const r = l.value.counts[t];
      if (r) {
        for (const [a, o] of Object.entries(r))
          e.set(a, o);
        return e;
      }
      return e;
    }
    let n = [...u.value];
    d.value && (n = n.filter((r) => j(r, d.value)));
    for (const r of p.value)
      r.field !== t && (n = n.filter((a) => X(a, r)));
    for (const r of n) {
      const a = F(r, t);
      if (a != null && !(typeof a == "string" && a.trim() === "")) {
        const o = typeof a == "object" && a !== null && "hex" in a ? a.hex : String(a);
        e.set(o, (e.get(o) || 0) + 1);
      }
    }
    return e;
  }
  const se = A(() => ({
    activeFilters: p.value,
    searchQuery: d.value,
    sortBy: D.value,
    sortOrder: h.value,
    displayMode: R.value,
    currentPage: v.value,
    selectedStockIds: s.value
  }));
  return {
    // State
    activeFilters: p,
    searchQuery: d,
    sortBy: D,
    sortOrder: h,
    displayMode: R,
    currentPage: v,
    selectedStockIds: s,
    // Server pagination state
    isLoading: T,
    serverMode: c,
    serverFilterOptions: l,
    // Computed
    filteredStock: q,
    sortedStock: k,
    paginatedStock: ne,
    selectedStock: ae,
    totalPages: y,
    totalItems: Z,
    currentState: se,
    // Methods
    applyFilter: ge,
    removeFilter: re,
    clearFilters: pe,
    updateSort: de,
    updateSearch: me,
    goToPage: he,
    toggleStockSelection: O,
    isStockSelected: M,
    clearSelection: U,
    selectById: oe,
    createInputStock: ye,
    getUniqueValues: Se,
    getFieldRange: be,
    getFilterOptionCounts: ie,
    getHasExtrasOptions: le,
    fetchServerStock: H
  };
}
const Ye = {
  key: 2,
  class: "selected-product-header"
}, Ge = { class: "selected-product-info" }, Xe = { key: 0 }, Ze = /* @__PURE__ */ Ne({
  __name: "Vanilla",
  emits: ["ready"],
  setup(g, { expose: u, emit: C }) {
    const b = te(() => import("./Catalogue-BYMlDFBj.js")), L = te(() => import("./Configurator-DsWod1Pt.js")), m = te(() => import("./ProductBrowser-CU7oFvSK.js")), p = te(() => import("./Notices-B82rYv9l.js")), d = te(() => import("./OrderLookup-YUI65vcc.js")), D = C, h = "production", R = "4.6.7", v = i(!1), s = i([]), c = i({
      banding: null,
      finish: null,
      planing: null,
      machining: null
    }), T = i({}), N = A(() => s.value.map((e) => {
      if (e instanceof Ce) return e;
      const { issues: n, ...r } = e, a = Array.isArray(n) ? n : [];
      return new Ce({ ...r, issues: a });
    })), B = i("USD"), E = Ue(), l = i("metric"), S = i("manual"), _ = i(""), $ = De(null), H = i(null), P = i(), F = i(!1), Q = i([]), X = i(Ee()), K = i(!1), j = i(!1), q = i(!0), k = i(null), ne = i("calculator"), y = i(null), Z = i(null), { inventoryChanged: ge, start: re, acknowledge: pe } = ze(), de = A(() => j.value && !k.value || j.value && k.value?.type === "simple" || !(S.value === "manual" || S.value === "formula" && (_.value || $.value)) ? !1 : F.value ? s.value.length > 0 : !0), me = A(() => {
      if (!(!K.value || !y.value))
        return {
          enabled: !0,
          apiUrl: y.value.baseUrl,
          orgSlug: y.value.orgSlug,
          isCustomDomain: y.value.isCustomDomain
        };
    }), he = A(() => y.value ? {
      apiUrl: y.value.baseUrl,
      orgSlug: y.value.orgSlug,
      isCustomDomain: y.value.isCustomDomain
    } : null);
    $e("calculator", () => P.value);
    const O = (e) => {
      v.value && console.log("SmartCut -", ...e);
    }, M = (e) => {
      console.error(`SmartCut - ${e}`);
    }, z = () => {
      const e = new CustomEvent("smartcut/validationError");
      window.dispatchEvent(e);
    }, Y = () => {
      const e = new CustomEvent("smartcut/calculating");
      window.dispatchEvent(e);
    }, ae = (e) => {
      H.value = e;
    }, U = (e = 0, n = E) => {
      if (e === !0) return "";
      try {
        n = n.replace("_", "-");
        const r = Number(e);
        return !r && r !== 0 ? "" : isNaN(r) ? (console.error("formatPrice - invalid price:", e), "") : r.toLocaleString(n, {
          style: "currency",
          currency: B.value
        });
      } catch (r) {
        return console.error("Error formatting price:", r), "";
      }
    }, oe = (e, n) => (
      // Resolve groupPricing → pricing → legacy → defaultPrice, matching the
      // DB-backed storefront. (No groupPricing/defaultPrice in the config ⇒
      // falls through to the flat pricing map, i.e. the previous behaviour.)
      ve(T.value, e, n)
    ), ye = (e) => {
      if (e.length === 0) return;
      const n = e.map((f) => {
        const x = f.toData();
        return x.autoAdd = !0, x;
      }), r = [...s.value, ...n], a = [], o = /* @__PURE__ */ new Set();
      for (const f of r) {
        const x = W(f);
        o.has(x) || (o.add(x), a.push(f));
      }
      s.value = a, O(["Stock added. Total stocks:", s.value.length]), P.value && fe(() => {
        P.value.initMaterialsThicknesses({ stock: s.value });
      });
    }, Se = () => {
      const e = new CustomEvent("smartcut/selection-confirmed");
      window.dispatchEvent(e), fe(() => {
        const n = P.value?.$el;
        n && n.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, be = (e) => {
      const n = W(e);
      s.value = s.value.filter((r) => W(r) !== n), O(["Stock removed. Total stocks:", s.value.length]), P.value && fe(() => {
        P.value.initMaterialsThicknesses({ stock: s.value });
      });
    }, le = (e) => {
      if (k.value = e, O(["Product selected:", e.name, e.type]), e.type === "formula" && e.formulaSpec)
        S.value = "formula", _.value = e.formulaSpec.url ?? "", $.value = e.formulaSpec.spec ?? null, O(["Formula product - loading spec"]);
      else if (e.type === "simple") {
        S.value = "manual", O(["Simple product selected"]);
        const n = new CustomEvent("smartcut/product-selected", {
          detail: {
            product: JSON.parse(JSON.stringify(e)),
            type: "simple"
          }
        });
        window.dispatchEvent(n);
      }
    }, ie = () => {
      k.value = null, S.value === "formula" && (_.value = "", $.value = null, S.value = "manual");
    }, se = (e) => {
      Re(e), e.api && (y.value = {
        baseUrl: e.api.baseUrl,
        orgSlug: e.api.orgSlug,
        isCustomDomain: e.api.isCustomDomain
      }), e.stockFilter?.enabled ? (F.value = !0, K.value = e.stockFilter.serverMode || !1, Q.value = K.value ? [] : (e.stock || []).map((r) => ({ ...r })), X.value = e.stockFilter.config || Ee(), s.value = [], O(["Stock filter enabled", K.value ? "(server mode)" : `with ${Q.value.length} available options`])) : (F.value = !1, s.value = e.stock), e.products?.enabled ? (j.value = !0, q.value = e.products.showCategories !== !1, O(["Product browser enabled", q.value ? "with categories" : "without categories"])) : j.value = !1, c.value.banding = w(e, ["banding", "pricing"]), c.value.finish = w(e, ["finish", "pricing"]), c.value.planing = w(e, ["planing", "pricing"]), c.value.machining = w(e, ["machining", "pricing"]), T.value = {
        banding: w(e, ["banding"]) ?? null,
        finish: w(e, ["finish"]) ?? null,
        planing: w(e, ["planing"]) ?? null,
        machining: w(e, ["machining"]) ?? null
      }, G(e, ["options", "currency"]) && (B.value = w(e, ["options", "currency"])), G(e, ["options", "unitSystem"]) && (l.value = w(e, ["options", "unitSystem"])), G(e, ["options", "defaultLanguage"]) && Je(w(e, ["options", "defaultLanguage"])), G(e, ["config", "configurator", "enabled"]) && e.config.configurator.enabled ? (S.value = "formula", _.value = e.config.configurator.url ?? null, $.value = e.config.configurator.spec ?? null) : (G(e, ["options", "formula", "url"]) || G(e, ["options", "formula", "spec"])) && (S.value = "formula", _.value = w(e, ["options", "formula", "url"]) ?? null, $.value = w(e, ["options", "formula", "spec"]) ?? null), (w(e, ["options", "enable", "debug"]) ?? w(e, ["options", "debug"])) && (v.value = !0), e.api?.wsServer && e.api?.orgId && re(e.api.wsServer, e.api.orgId), fe(() => {
        if (P.value) {
          const r = {
            ...e,
            stock: s.value,
            // Pass flag to indicate stock filter is enabled
            stockFilterEnabled: F.value
          };
          P.value.init(r);
        }
      });
    }, t = (e) => {
      const n = e;
      if (n.checkout = {
        formattedTotalStockCost: "",
        formattedBandingCost: {},
        formattedFinishCost: {},
        formattedPlaningCost: {}
      }, e?.metadata?.totalStockCost && (n.checkout.formattedTotalStockCost = e.metadata.totalStockCost.toLocaleString(
        E,
        {
          style: "currency",
          currency: B.value
        }
      )), e?.metadata?.bandingLengthByType)
        for (const [a, o] of Object.entries(e.metadata.bandingLengthByType)) {
          const f = ve(T.value, "banding", a.split("|"));
          if (f === null) {
            M(`Banding price ${a} not found`);
            continue;
          }
          n.checkout.formattedBandingCost[a] = Me(f, Number(o)).toLocaleString(E, { style: "currency", currency: B.value });
        }
      if (e?.metadata?.finishAreaByType)
        for (const [a, o] of Object.entries(e.metadata.finishAreaByType)) {
          const f = ve(T.value, "finish", a.split("|"));
          if (f === null) {
            M(`Finish price ${a} not found`);
            continue;
          }
          n.checkout.formattedFinishCost[a] = _e(f, Number(o)).toLocaleString(E, { style: "currency", currency: B.value });
        }
      if (e?.metadata?.planingAreaByType)
        for (const [a, o] of Object.entries(e.metadata.planingAreaByType)) {
          const f = ve(T.value, "planing", a.split("|"));
          if (f === null) {
            M(`Planing price ${a} not found`);
            continue;
          }
          n.checkout.formattedPlaningCost[a] = _e(f, Number(o)).toLocaleString(E, { style: "currency", currency: B.value });
        }
      const r = new CustomEvent("smartcut/result", {
        detail: JSON.parse(JSON.stringify(n))
      });
      window.dispatchEvent(r);
    };
    return Fe(ge, (e) => {
      e && (He(), Qe(), window.dispatchEvent(new CustomEvent("smartcut/inventoryUpdated")), pe());
    }), Be(() => {
      console.log(`💥 Powered by https://smartcut.dev ${"V" + R} [${h}]`);
      const e = new URLSearchParams(window.location.search);
      v.value = !!e.has("debug");
      const n = e.get("view");
      (n === "track-order" || n === "order-lookup") && (ne.value = "order-lookup");
      const r = e.get("product");
      r && (Z.value = r, O(["Deep link to product:", r])), v.value && console.log("Smartcut - debug enabled");
    }), Ie(() => {
      window.smartcutCheckout = {
        init: se,
        // Test-only hooks. The vanilla page is a dev/test entry — no
        // production build ships from here — so it's safe to surface
        // these without a feature flag. Playwright specs in
        // `browser-tests/ecommerce/extras-*.spec.ts` use these to
        // inspect/seed per-shape state without driving the full UI
        // for every per-side selection.
        // defineExpose unwraps refs on the public instance, so
        // `calculator.value.inputShapes` IS the array (not Ref<array>).
        getInputShapes: () => {
          const n = P.value?.inputShapes;
          return (Array.isArray(n) ? n : n?.value ?? []).map((a) => JSON.parse(JSON.stringify(a)));
        },
        setShapeExtra: (n, r, a) => {
          const o = P.value?.inputShapes, x = (Array.isArray(o) ? o : o?.value ?? [])[n];
          if (!x?.extras?.[r]) return !1;
          const I = x.extras[r];
          return a.sides && (I.sides = { ...I.sides, ...a.sides }), a.faces && (I.faces = { ...I.faces, ...a.faces }), !0;
        },
        // Snapshot of currently-installed pricing + the Vanilla shell's
        // own banding/finish pricing maps. Useful for tests that need to
        // verify the test-side override merge with init() actually
        // landed (deepMerge / init-twice races have bitten before).
        getExtrasState: () => {
          const n = P.value;
          return {
            bandingPricing: c.value?.banding ?? null,
            finishPricing: c.value?.finish ?? null,
            calculatorHasInit: !!n?.init,
            stockCount: (() => {
              const r = n?.inputShapes;
              return Array.isArray(r) ? r.length : r?.value?.length ?? 0;
            })()
          };
        }
      }, D("ready");
      const e = new CustomEvent("smartcut/ready");
      window.dispatchEvent(e);
    }), u({
      init: se,
      debug: v,
      stock: s,
      pricing: c,
      currency: B,
      locale: E,
      unitSystem: l,
      inputType: S,
      formulaURL: _,
      formulaSpec: $,
      hardWareResult: H,
      // Product state
      productsEnabled: j,
      selectedProduct: k,
      selectProduct: le,
      clearProduct: ie,
      // Methods
      log: O,
      error: M,
      calculating: Y,
      result: t,
      formatPrice: U,
      findExtrasPrice: oe,
      setHardwareResult: ae
    }), (e, n) => (V(), ue(xe, null, [
      Pe(J(p), { position: "top-left" }),
      ne.value === "order-lookup" && y.value ? (V(), ce(J(d), {
        key: 0,
        "api-base-url": y.value.baseUrl,
        "org-slug": y.value.orgSlug,
        "is-custom-domain": y.value.isCustomDomain,
        "format-price": U,
        locale: J(E)
      }, null, 8, ["api-base-url", "org-slug", "is-custom-domain", "locale"])) : (V(), ue(xe, { key: 1 }, [
        j.value && !k.value ? (V(), ce(J(m), {
          key: 0,
          config: he.value,
          "show-categories": q.value,
          "initial-product-id": Z.value,
          colors: { button: "#0e7fa6", buttonText: "#ffffff" },
          onProductSelected: le
        }, null, 8, ["config", "show-categories", "initial-product-id"])) : ee("", !0),
        F.value && !j.value ? (V(), ce(J(b), {
          key: 1,
          "stock-options": Q.value,
          config: X.value,
          "format-price": U,
          colors: { button: "#0e7fa6", buttonText: "#ffffff" },
          "number-format": "decimal",
          locale: J(E),
          "unit-system": l.value,
          "initial-product-id": Z.value,
          "server-pagination": me.value,
          "show-selection-bar": !1,
          debug: v.value,
          onStockAdded: ye,
          onStockRemoved: be,
          onSelectionConfirmed: Se
        }, null, 8, ["stock-options", "config", "locale", "unit-system", "initial-product-id", "server-pagination", "debug"])) : ee("", !0),
        k.value ? (V(), ue("div", Ye, [
          ke("div", Ge, [
            ke("h3", null, we(k.value.name), 1),
            k.value.shortDescription ? (V(), ue("p", Xe, we(k.value.shortDescription), 1)) : ee("", !0)
          ]),
          ke("button", {
            type: "button",
            class: "c-btn c-btn--sm c-btn--outline",
            onClick: ie
          }, we(J(Ve)("ecommerce.product.change_product")), 1)
        ])) : ee("", !0),
        S.value === "formula" && (_.value || $.value) ? (V(), ce(J(L), {
          key: 3,
          ref: "configurator",
          "format-price": U,
          url: _.value,
          spec: $.value,
          debug: v.value,
          onHardwareResult: ae
        }, null, 8, ["url", "spec", "debug"])) : ee("", !0),
        Ae(Pe(je, {
          ref_key: "calculator",
          ref: P,
          readonly: S.value === "formula",
          "input-stock": N.value,
          "input-type": S.value,
          "org-slug": y.value?.orgSlug || "",
          "find-extras-price": oe,
          "format-price": U,
          debug: v.value,
          onLog: O,
          onError: M,
          onCalculating: Y,
          onValidationError: z,
          onResult: t
        }, null, 8, ["readonly", "input-stock", "input-type", "org-slug", "debug"]), [
          [Le, de.value]
        ])
      ], 64))
    ], 64));
  }
}), et = /* @__PURE__ */ Ke(Ze, [["__scopeId", "data-v-c2d033be"]]), ft = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, default: et }, Symbol.toStringTag, { value: "Module" }));
export {
  ut as S,
  ft as V,
  W as g,
  ct as u
};
