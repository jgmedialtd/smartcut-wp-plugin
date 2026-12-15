/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { a0 as pe, X as J, Y as me, a1 as St, a2 as ge, Q as he } from "./NestingShape-Da-5_7HD.js";
import { J as _e } from "./vendor-jszip-D9Gyyjs6.js";
import { o as be, k as Ct, l as Rt, n as ye, F as ke, q as we, b as ve, g as z, f as Se, u as Ce, i as Pe, j as Ee, p as Fe } from "./EcommerceCalculator-Dvk75DjR.js";
import { b as Ae, d as xe } from "./i18n-Zhn6kJ6i.js";
import { a as Te, t as Le } from "./i18n-CDHONd0V.js";
import { c as $e, d as Oe, S as Ne, a as je, I as Ie, M as qe } from "./pricing-discount-BNSjZsen.js";
import { E as ze, a as H } from "./vendor-jspdf-CVbl1zyZ.js";
import { j as Ue, l as Re, o as ct, c as Nt, m as kt, u as lt, d as Be, b as wt, i as jt, F as Me, C as vt, s as B, P as Ve, x as De, I as He, G as Qe, Q as Ye } from "./vendor-vue-B_Fef1hD.js";
function ut(t) {
  const n = (o) => Ae(xe(o), 100).replace(/\|/g, "_");
  return Array.isArray(t) ? t.map(n).join(",") : n(t);
}
function It(t) {
  if (!t) return null;
  const n = {
    labels: [],
    pricing: {},
    displayNames: {}
  }, o = Object.values(t);
  for (const s of o)
    s?.variations ? (n.labels.push(...Object.keys(s.options)), Object.values(s.variations).forEach((c) => {
      const { options: i } = c, l = Object.values(i), w = l.map((b) => ut(b)), F = w.join("|");
      n.pricing[F] = parseFloat(c.price), c.sku && (n.codes ??= {}, n.codes[F] = c.sku), l.forEach((b, L) => {
        const e = w[L], y = Array.isArray(b) ? b.join(", ") : String(b);
        e && y && !n.displayNames[e] && (n.displayNames[e] = y);
      });
    })) : s?.options && Object.entries(s.options).forEach(([c, i]) => {
      const l = ut(c);
      n.pricing[l] = parseFloat(s.price), s.sku && (n.codes ??= {}, n.codes[l] = s.sku);
      const w = s.name || (typeof i == "string" ? i : Array.isArray(i) ? i.join(", ") : "");
      w && (n.displayNames[l] = w);
    });
  return n.labels.length || n.labels.push("type"), n;
}
function We(t, n) {
  if (!n.length || !be(t)) return null;
  const o = n.filter(
    (i) => i != null && String(i).trim() !== ""
  );
  if (!o.length) return null;
  const c = Object.values(t).map((i) => i?.variations ? Object.values(i.variations).map((l) => (l.type = "variable", l)) : (i.type = "simple", i)).flat().find((i) => {
    let l;
    return i.type === "simple" ? l = Object.keys(i.options) : l = Object.values(i.options), !l || l.length !== o.length ? !1 : l.every((w, F) => ut(w) === ut(o[F]));
  });
  return c?.price ? parseFloat(c.price) : null;
}
const Ke = [
  "AT",
  "BE",
  "BG",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "EL",
  "ES",
  "FI",
  "FR",
  "HR",
  "HU",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SK",
  "XI"
];
function Ge(t) {
  if (typeof t != "string") return !1;
  const n = t.trim().toUpperCase();
  return n ? Ke.includes(n === "GR" ? "EL" : n) : !1;
}
const Je = {
  usedFraction: { group: "Usage", label: "Used fraction", description: "Fraction of the sheet consumed by parts (0–1)." },
  stockArea: { group: "Usage", label: "Stock area", description: "Full sheet area in mm² (l × w)." },
  // Evaluated in `pricing-formula.ts` buildContext via `discountedUnitPrice`
  // (`@SH/types/pricing-discount`) — THE discount formula; do not re-encode it.
  discountedCost: { group: "Usage", label: "Discounted cost", description: "Per-sheet cost after the configured discount: cost × (1 - discount/100)." },
  l: { group: "Stock", label: "Length", description: "Stock length (mm)." },
  w: { group: "Stock", label: "Width", description: "Stock width (mm)." },
  t: { group: "Stock", label: "Thickness", description: "Stock thickness (mm)." },
  q: { group: "Stock", label: "Quantity", description: "Sheets of this stock used in the order." },
  cost: { group: "Stock", label: "Cost", description: "Configured cost of one full sheet (pre-discount)." },
  discount: { group: "Stock", label: "Discount %", description: "Configured percentage discount (0–100). 0 when unset." },
  weight: { group: "Stock", label: "Weight", description: "Per-sheet weight, when set." },
  country: { group: "Destination", label: "Delivery country", description: "ISO code of the country the order ships to, e.g. 'DE'. Compare with single quotes: country == 'DE'." },
  storeCountry: { group: "Destination", label: "Store country", description: "ISO code of the store's own country, from its shipping origin or VAT registration." },
  isHome: { group: "Destination", label: "Domestic", description: "1 when the delivery country is the store's own, else 0." },
  isEU: { group: "Destination", label: "EU delivery", description: "1 when the delivery country is in the EU VAT area, else 0." },
  "basket.totalParts": { group: "Basket", label: "Parts in basket", description: "Total parts across every line in the basket (Σ quantity), not just this material. E.g. basket.totalParts > 25 ? analysis.numberOfCuts * 3.5 / q : 0." }
}, Xe = [
  "usedFraction",
  "stockArea",
  "discountedCost",
  "l",
  "w",
  "t",
  "q",
  "cost",
  "discount",
  "weight",
  "country",
  "storeCountry",
  "isHome",
  "isEU",
  "basket.totalParts"
], Ze = Ct(pe), tn = Ct(Rt);
function Pt(t, n) {
  const o = Je[t];
  return {
    name: t,
    label: o?.label ?? ye(t),
    description: o?.description,
    group: o?.group ?? n
  };
}
const en = Xe.map((t) => Pt(t, "Stock")), nn = Ze.map(
  (t) => Pt(`analysis.${t}`, "Analysis")
), rn = tn.map(
  (t) => Pt(`metadata.${t}`, "Order")
), on = [
  ...en,
  ...nn,
  ...rn
];
on.map((t) => t.name);
function an(t) {
  const n = (t?.country ?? "").toUpperCase(), o = (t?.storeCountry ?? "").toUpperCase();
  return {
    country: n,
    storeCountry: o,
    isHome: n !== "" && n === o ? 1 : 0,
    isEU: Ge(n) ? 1 : 0
  };
}
const qt = new ke({});
function sn(t, n, o) {
  const c = typeof t?.pricingFormula == "string" && t.pricingFormula.trim() ? t.pricingFormulaDescription : n?.trim() ? o : void 0;
  return typeof c == "string" && c.trim() ? c.trim() : void 0;
}
function ft(t, n, o, s, c) {
  const i = t?.pricingFormula, l = typeof i == "string" && i.trim() ? i : typeof n == "string" && n.trim() ? n : null;
  if (!l) return null;
  const w = l.trim().startsWith("=") ? l.trim().substring(1).trim() : l.trim(), F = ln(o), b = { "basket.totalParts": c?.totalParts ?? F["metadata.totalPartsProduced"] ?? 0 }, L = Array.isArray(t.sheets) && t.sheets.length > 0 ? t.sheets : void 0;
  try {
    if (L) {
      let f = 0;
      for (const u of L) {
        const h = u.q ?? 1, g = zt(t, u.analysis ?? {}, h, F, s, b), v = qt.evaluateExpression(w, g), d = Number(v);
        if (!Number.isFinite(d) || d < 0) return null;
        f += d * h;
      }
      return f;
    }
    const e = t.q ?? 1, y = zt(t, t.analysis ?? {}, e, F, s, b), _ = qt.evaluateExpression(w, y), S = Number(_);
    return !Number.isFinite(S) || S < 0 ? null : S * e;
  } catch (e) {
    return console.error("[pricing-formula] evaluation failed", { formula: l, err: e }), null;
  }
}
function zt(t, n, o, s, c, i) {
  const l = (t.l ?? 0) * (t.w ?? 0), w = n?.partArea ?? 0, F = J({ v: t.cost }) ?? 0, b = $e(t.discount), L = Oe(F, b);
  return {
    usedFraction: l > 0 && o > 0 ? w / (l * o) : 0,
    stockArea: l,
    discountedCost: L,
    l: t.l ?? 0,
    w: t.w ?? 0,
    t: t.t ?? 0,
    q: o,
    cost: F,
    discount: b,
    // Per-row weight for the shipping formula. Falls through to density
    // × volume when the stock row carries `density` instead of a stored
    // `weight` — keeps the formula context in sync with the result-mapper
    // row payload (same compute helper, same fallback rules).
    weight: we(t) ?? 0,
    "analysis.partArea": w,
    "analysis.areaEfficiency": n?.areaEfficiency ?? 0,
    "analysis.totalParts": n?.totalParts ?? 0,
    "analysis.cutLength": n?.cutLength ?? 0,
    "analysis.stackedCutLength": n?.stackedCutLength ?? 0,
    "analysis.numberOfCuts": n?.numberOfCuts ?? 0,
    "analysis.stackedNumberOfCuts": n?.stackedNumberOfCuts ?? 0,
    "analysis.bandingLength": n?.bandingLength ?? 0,
    "analysis.finishArea": n?.finishArea ?? 0,
    "analysis.rollLength": n?.rollLength ?? 0,
    // Deepest saw turn the board needs (null when its cuts carry none → 0 for a formula).
    "analysis.maxPhase": n?.maxPhase ?? 0,
    // Where it ships — the same slice the tax formula reads (shared/pricing-tax.ts).
    ...an(c),
    ...i,
    ...s
  };
}
const cn = [
  "totalUsedStock",
  "totalStockCost",
  "totalPartArea",
  "totalCutLength",
  "totalPartsProduced"
];
function ln(t) {
  const n = {};
  for (const o of Ct(Rt))
    n[`metadata.${o}`] = 0;
  for (const o of cn) {
    const s = t?.[o];
    typeof s == "number" && (n[`metadata.${o}`] = s);
  }
  return n;
}
function un(t, n) {
  return !!n?.trim() || t.some((o) => typeof o.pricingFormula == "string" && o.pricingFormula.trim());
}
function et(t, n, o, s, c) {
  return t.reduce((i, l) => {
    const w = ft(l, o, n, s, c);
    if (w !== null) return i + w;
    const F = l.q ?? 1, b = typeof l.cost == "object" ? J(l.cost) : l.cost || 0;
    return i + b * F;
  }, 0);
}
function fn(t, n, o) {
  if (o.strategy === "cut_length") return [];
  const s = /* @__PURE__ */ new Set();
  for (const c of t) {
    const i = sn(c, o.pricingFormula, o.pricingFormulaDescription);
    i && ft(c, o.pricingFormula, n, o.destination, o.basket) !== null && s.add(i);
  }
  return [...s];
}
function V(t, n) {
  return n === "area" ? t === "imperial" ? Ne : je : t === "imperial" ? Ie : qe;
}
function dn(t, n, o, s) {
  const { strategy: c, unitSystem: i, cutLengthPrice: l = 0, perPartPrice: w = 0, productPrice: F = 0, pricingFormula: b, minCutLengthCharge: L, destination: e, basket: y } = o, _ = (u) => L && L > 0 && u > 0 ? Math.max(u, L) : u, S = {
    total: 0,
    breakdown: {},
    strategy: c
  };
  switch (c) {
    case "full_stock": {
      const u = et(n, t, b, e, y);
      S.breakdown.stockCost = u, S.total = u;
      break;
    }
    case "part_area": {
      const u = V(i, "area");
      let h = 0;
      for (const g of n) {
        const v = ft(g, b, t, e, y);
        if (v !== null) {
          h += v;
          continue;
        }
        const d = typeof g.cost == "object" ? J(g.cost) : g.cost || 0;
        if (!d) continue;
        const A = g.l * g.w;
        if (A === 0) continue;
        const E = g.analysis?.partArea || 0;
        E > 0 && (h += E / A * d);
      }
      h === 0 && t.totalPartArea > 0 && F > 0 && (h = t.totalPartArea / u * F), S.breakdown.partAreaCost = h, S.total = h;
      break;
    }
    case "cut_length": {
      const u = V(i, "length"), g = t.totalCutLength / u * l;
      S.breakdown.cutLengthCost = g, S.total = g;
      break;
    }
    case "full_stock_plus_cut_length": {
      const u = et(n, t, b, e, y);
      S.breakdown.stockCost = u;
      const h = V(i, "length"), g = t.totalCutLength / h, v = _(g * l);
      S.breakdown.cutLengthCost = v, S.total = u + v;
      break;
    }
    case "full_stock_plus_num_parts": {
      const u = et(n, t, b, e, y);
      S.breakdown.stockCost = u;
      const h = t.totalPartsProduced * w;
      S.breakdown.perPartCost = h, S.total = u + h;
      break;
    }
    case "full_stock_plus_part_perimeter": {
      const u = et(n, t, b, e, y);
      S.breakdown.stockCost = u;
      const h = V(i, "length"), g = s && s.length > 0 ? s.reduce((d, A) => d + 2 * (A.l + A.w) * (A.q ?? 1), 0) : t.totalCutLength, v = _(g / h * l);
      S.breakdown.cutLengthCost = v, S.total = u + v;
      break;
    }
    case "roll_length": {
      const u = V(i, "length");
      let h = 0;
      for (const g of n) {
        const v = ft(g, b, t, e, y);
        if (v !== null) {
          h += v;
          continue;
        }
        const d = g.analysis?.rollLength || 0, A = typeof g.cost == "object" ? J(g.cost) : g.cost || 0;
        h += d / u * A;
      }
      S.breakdown.rollLengthCost = h, S.total = h;
      break;
    }
    default: {
      const u = et(n, t, b, e, y);
      S.breakdown.stockCost = u, S.total = u;
    }
  }
  const f = fn(n, t, o);
  return f.length && (S.formulaNotes = f), S;
}
const Bt = ["banding", "finish", "cutLength", "perPart", "partArea", "offcutArea", "rollLength", "surcharge", "machining", "stock", "custom"], pn = (t) => Bt.includes(t);
function mn(t, n) {
  const o = (f) => {
    n.log?.(f);
  }, s = (f) => (n.error?.(f), { success: !1, error: f }), c = () => {
    for (const f of Bt) b(f, 0);
  };
  let i = 1;
  const l = (f, u = 0) => {
    n.setCartQuantity(f, u), i = Number(f.toFixed(u));
  }, w = () => {
    const { product: f, getCurrentVariationPrice: u } = n, h = f?.price || u(!0) || 0;
    return typeof h == "string" ? parseFloat(h) : h;
  }, F = (f) => {
    const u = t.pricing_strategy;
    return u === "cut_length" ? !0 : n.isQuantityPricing() && !un(f.stock, t.pricing_formula) && (u === "full_stock" || u === "part_area");
  }, b = (f, u) => {
    o(["setting price", f, u]);
    const { inputs: h, elements: g, setInputValue: v, formatPrice: d } = n;
    if (isNaN(u)) throw new Error("Price must be a number");
    if (!pn(f)) return;
    const E = {
      //this should not include any extra costs
      custom: {
        visible: null,
        hidden: "smartcut-custom-price"
      },
      perPart: {
        hidden: "smartcut-per-part-price",
        visible: "per_part_price"
      },
      partArea: {
        hidden: null,
        visible: "part_area_price"
      },
      offcutArea: {
        hidden: null,
        visible: "offcut_area_price"
      },
      rollLength: {
        hidden: null,
        visible: "roll_length_price"
      },
      banding: {
        hidden: "smartcut-banding-price",
        visible: "banding_total_price"
      },
      finish: {
        hidden: "smartcut-finish-price",
        visible: "finish_total_price"
      },
      machining: {
        hidden: "smartcut-machining-price",
        visible: "machining_total_price"
      },
      surcharge: {
        hidden: "smartcut-cut-to-size-surcharge",
        visible: "surcharge_price"
      },
      cutLength: {
        hidden: "smartcut-cut-length-price",
        visible: "cut_length_price"
      },
      stock: {
        hidden: "smartcut-stock-total-price",
        visible: "stock_total_price"
      }
    }[f];
    E?.hidden && h[E.hidden] && (o(["setting hidden price", E.hidden, u]), v(E.hidden, u)), E?.visible && g[E.visible] && (g[E.visible].innerText = d(u));
  }, L = (f, u, h) => {
    if (!f?.offcuts?.length) return 0;
    const g = f.offcuts.filter((A) => {
      const E = Math.max(A.l, A.w), C = Math.min(A.l, A.w);
      return E >= (t.offcut_min_length || 0) && C >= (t.offcut_min_width || 0);
    });
    if (g.length === 0) return 0;
    const v = t.offcut_pricing_mode || "percentage";
    let d = 0;
    switch (v) {
      case "free":
        d = 0, o(["offcut pricing mode: free, price = $0"]);
        break;
      case "fixed":
        d = t.offcut_fixed_price || 0, o([`offcut pricing mode: fixed, price = ${d}`]);
        break;
      default: {
        const A = (t.offcut_pricing_percentage ?? 100) / 100, E = /* @__PURE__ */ new Map();
        for (const C of g) {
          const T = C.stockId;
          T && (E.has(T) || E.set(T, []), E.get(T).push(C));
        }
        for (const [C, T] of E) {
          const k = f.stock?.find(($) => $.id === C);
          if (!k || !k.cost) continue;
          const j = k.l * k.w;
          if (j === 0) continue;
          const I = T.reduce(($, M) => $ + M.l * M.w * (M.q || 1), 0);
          d += I / j * J({ v: k.cost }) * A;
        }
        d === 0 && g.length > 0 && (d = g.reduce((k, j) => k + j.l * j.w * (j.q || 1), 0) / u * h * A), o([`offcut pricing mode: percentage (${A * 100}%), price = ${d}`]);
        break;
      }
    }
    return d;
  }, e = (f) => {
    const { isQuantityPricing: u } = n, h = w(), g = t.unit_system === "imperial" ? "feet" : "meters", v = t.pricing_formula, d = t.pricing_strategy, A = {
      strategy: d,
      unitSystem: t.unit_system,
      cutLengthPrice: t.cut_length_price,
      perPartPrice: t.per_part_price,
      productPrice: h,
      pricingFormula: v,
      minCutLengthCharge: t.min_cut_length_charge
    };
    o([`calculating cost by ${d} in ${g}`]);
    const E = dn(
      f.metadata,
      f.stock,
      A,
      f.inputs?.parts
    ), { breakdown: C } = E;
    C.stockCost !== void 0 && b("stock", C.stockCost), C.partAreaCost !== void 0 && b("partArea", C.partAreaCost), C.cutLengthCost !== void 0 && b("cutLength", C.cutLengthCost), C.perPartCost !== void 0 && b("perPart", C.perPartCost), C.rollLengthCost !== void 0 && b("rollLength", C.rollLengthCost);
    let T = E.total;
    if (d === "part_area" && t?.enable_offcut_pricing && f?.offcuts) {
      const k = V(t.unit_system, "area"), j = L(f, k, h);
      b("offcutArea", j), T += j;
    }
    if (u())
      if (d === "cut_length") {
        const k = V(t.unit_system, "length");
        l(f.metadata.totalCutLength / k, 2);
      } else if (d === "part_area") {
        const k = V(t.unit_system, "area");
        l(f.metadata.totalPartArea / k, 2);
      } else
        l(f.metadata.totalUsedStock);
    return T;
  }, y = (f) => {
    const {
      isExtraEnabled: u,
      isMachiningEnabled: h,
      isSurchargeEnabled: g,
      inputType: v,
      getTotalBandingPrice: d,
      getTotalFinishPrice: A,
      getTotalMachiningPrice: E,
      getInputValue: C
    } = n;
    let T = 0;
    if (u("banding") && f.metadata.bandingLengthByType) {
      const k = d(f);
      b("banding", k), T += k;
    }
    if (u("finish") && f.metadata.finishAreaByType) {
      const k = A(f);
      b("finish", k), T += k;
    }
    if (v.value === "formula") {
      const k = parseFloat(C("smartcut-hardware-price"));
      isNaN(k) || (T += k);
    }
    if (h()) {
      const k = E(f);
      b("machining", k), T += k;
    }
    if (g() && t.surcharge) {
      const k = t.surcharge_type === "per_sheet" ? parseFloat(t.surcharge.toString()) * f.metadata.totalUsedStock : parseFloat(t.surcharge.toString());
      b("surcharge", k), o(["added surcharge", k]), T += k;
    }
    return T;
  }, _ = (f) => {
    const { getInputValue: u, setInputValue: h } = n, g = {
      "smartcut-job-id": f.jobId,
      "smartcut-dimensions": f.parts.map((v) => `${v.l}x${v.w} [${v.q}]`).join(", "),
      "smartcut-total-cut-length": f.metadata.totalCutLength,
      "smartcut-part-area": f.metadata.totalPartArea,
      "smartcut-total-cuts": f.metadata.totalCuts,
      "smartcut-total-parts": f.metadata.totalPartsProduced,
      "smartcut-machining": f.metadata.hasMachining
    };
    if (Object.entries(g).forEach(([v, d]) => {
      u(v) !== void 0 && h(v, d);
    }), u("smartcut-stock-summary") !== void 0) {
      const v = f.stock.map((d) => `${d.l}x${d.w}${d.t ? "x" + d.t : ""} [${d.q}]`).join(", ");
      h("smartcut-stock-summary", v);
    }
  };
  return {
    calculatePrice: async (f) => {
      c(), i = 1;
      const { isQuantityPricing: u, selectedVariation: h, setVariationPrice: g, enableAddToCart: v } = n;
      if (!f?.jobId)
        return s("No job ID provided");
      u() || l(1);
      const d = e(f), A = y(f);
      if (v(), !u() && !f.metadata.totalStockCost)
        return s("Total stock cost not returned for a multiple size product");
      if (!(i > 0))
        return s(`Cart quantity resolved to ${i} — cannot derive a unit price`);
      const E = w();
      let C;
      F(f) ? C = A > 0 ? E + A / i : 0 : C = (d + A) / i, b("custom", C);
      const T = C > 0 ? C : E, k = T * i;
      return o([`order total ${k} = ${T} × ${i}`]), h.value && g(k), _(f), { success: !0, customPrice: C, orderTotal: k };
    },
    resetPricing: c
  };
}
const Ut = ["L1", "L2", "W1", "W2"], gn = ["A", "B"], hn = ["y1", "y2", "x1", "x2"];
function Mt(t) {
  return "extras" in t && t.extras ? me.map((n, o) => ({ label: Ut[o], value: St(t.extras?.banding?.sides?.[n], "-") })).filter(({ value: n }) => n !== "-").map(({ label: n, value: o }) => `${n}: ${o}`).join(`
`) || "-" : hn.map((n, o) => ({ label: Ut[o], value: St(t.banding?.[n], "-") })).filter(({ value: n }) => n !== "-").map(({ label: n, value: o }) => `${n}: ${o}`).join(`
`) || "-";
}
function Vt(t) {
  return ge.map((n, o) => ({ label: gn[o], value: St(t.extras?.finish?.faces?.[n] ?? t.finish?.faces?.[n], "-") })).filter(({ value: n }) => n !== "-").map(({ label: n, value: o }) => `${n}: ${o}`).join(`
`) || "-";
}
const _n = (t, n, o) => {
  const s = [];
  t?.name && s.push(`Name: ${t.name}`), t?.code && s.push(`Code: ${t.code}`);
  const c = n(t.l), i = n(t.w), l = t.t ? n(t.t) : null;
  s.push(`Dimensions: ${c} × ${i}${l ? ` × ${l}` : ""}`);
  const F = (t?.code ? o?.get(String(t.code).toUpperCase()) : void 0) || t?.customData?.materialName || t?.material;
  F && s.push(`Material: ${String(F).toUpperCase()}`), t?.q != null && s.push(`Quantity: ${n(t.q)}`);
  const b = Mt(t);
  if (b && b !== "-") {
    s.push("Banding:");
    for (const e of b.split(`
`)) s.push(`  ${e}`);
  }
  const L = Vt(t);
  if (L !== "-") {
    s.push("Finish:");
    for (const e of L.split(`
`)) s.push(`  ${e}`);
  }
  return t?.notes && s.push(`Notes: ${t.notes}`), s.join(`
`);
}, Q = 5, nt = 10, Y = {
  fillColor: [7, 59, 76],
  fontStyle: "normal"
}, W = {
  fontSize: 9
}, K = { left: 10 };
let G = [];
const bn = (t, n, o, s = (c) => c.toString()) => {
  const c = new ze({ orientation: "landscape" });
  let i = 10;
  c.setFontSize(20), c.text(t("pdf.order_summary"), 10, i), i += 15, c.setFontSize(14), c.text(`${t("general.your")} ${t("woodwork.part")}`, 10, i), i += Q, G = [
    t("woodwork.length"),
    t("woodwork.width"),
    t("woodwork.thickness"),
    t("woodwork.material"),
    t("woodwork.code"),
    t("woodwork.quantity"),
    t("woodwork.name"),
    t("woodwork.banding"),
    t("woodwork.finish")
  ];
  const l = /* @__PURE__ */ new Map();
  for (const e of n.stock || []) {
    const y = e?.customData?.materialName || e?.material;
    e?.code && y && l.set(String(e.code).toUpperCase(), String(y));
  }
  const w = n.parts.map((e) => {
    const _ = (e?.code ? l.get(String(e.code).toUpperCase()) : void 0) || e?.customData?.materialName || e?.material;
    return [
      s(e.l),
      s(e.w),
      s(e.t) || "-",
      _ ? String(_).toUpperCase() : "-",
      e?.code || "-",
      s(e.q),
      e.name || "-",
      Mt(e),
      Vt(e)
    ];
  }), F = 6;
  H(c, {
    startY: i,
    head: [G],
    body: w,
    margin: K,
    headStyles: Y,
    styles: W,
    didDrawCell: (e) => {
      if (e.section !== "body" || e.column.index !== F) return;
      const y = n.parts[e.row.index];
      if (y)
        try {
          const _ = _n(y, s, l);
          if (!_) return;
          c.createAnnotation({
            type: "text",
            title: y?.name || "Part",
            contents: _,
            bounds: {
              x: e.cell.x + 1,
              y: e.cell.y + 1,
              w: 8,
              h: 8
            },
            open: !1
          });
        } catch (_) {
          console.error("Error adding part annotation:", _);
        }
    }
  }), i = c.lastAutoTable.finalY + nt, c.setFontSize(14), c.text(t("pdf.stock_requirements"), 10, i), i += Q, G = [
    t("woodwork.length"),
    t("woodwork.width"),
    t("woodwork.thickness"),
    t("woodwork.material"),
    t("woodwork.code"),
    t("woodwork.quantity")
    // 'Cost'
  ];
  const b = n.stock.map((e) => {
    const y = e?.customData?.materialName || e?.material;
    return [
      s(e.l),
      s(e.w),
      s(e.t) || "-",
      y ? String(y).toUpperCase() : "-",
      e?.code || "-",
      s(e.q)
      // stock.cost
    ];
  });
  if (H(c, {
    startY: i,
    head: [G],
    body: b,
    margin: K,
    headStyles: Y,
    styles: W
  }), i = c.lastAutoTable.finalY + nt, n.metadata.totalRollLength > 0) {
    c.setFontSize(14), c.text(t("pdf.roll_requirements"), 10, i), i += Q, G = [
      t("woodwork.name"),
      t("woodwork.material"),
      t("woodwork.length")
    ];
    const e = n.stock.map((y) => {
      const _ = y?.customData?.materialName || y?.customData?.stockName || y?.material;
      return [
        y?.name?.toUpperCase() || "-",
        _ ? String(_).toUpperCase() : "-",
        s(y.analysis.rollLength)
      ];
    });
    H(c, {
      startY: i,
      head: [G],
      body: e,
      margin: K,
      headStyles: Y,
      styles: W
    }), i = c.lastAutoTable.finalY + nt;
  }
  if (o && Object.values(o)) {
    c.setFontSize(14), c.text(t("pdf.hardware"), 10, i), i += Q;
    const e = Object.values(o).map((y) => [
      y.name.toUpperCase(),
      s(y.q)
      // item.totalCost.toFixed( 2 )
    ]);
    H(c, {
      startY: i,
      head: [[t("pdf.item"), t("woodwork.quantity")]],
      body: e,
      margin: K,
      headStyles: Y,
      styles: W
    }), i = c.lastAutoTable.finalY + nt;
  }
  c.setFontSize(14), c.text(t("pdf.totals"), 10, i), i += Q;
  const L = [
    [t("pdf.total_parts"), s(n.metadata.totalPartsProduced)],
    [t("pdf.part_area"), s(n.metadata.totalPartArea)],
    [t("pdf.total_stock_required"), s(n.metadata.totalUsedStock)],
    [t("pdf.total_banding_length"), s(n.metadata.totalBandingLength)],
    [t("pdf.total_finish_area"), s(n.metadata.totalFinishArea)],
    [t("pdf.total_roll_length"), s(n.metadata.totalRollLength)]
  ];
  if (H(c, {
    startY: i,
    body: L,
    margin: K,
    headStyles: Y,
    styles: W
  }), i = c.lastAutoTable.finalY + nt, window?.smartcutImages?.length) {
    c.addPage();
    let e = 10;
    c.setFontSize(14), c.text(t("pdf.images"), 10, e), e += Q;
    const y = window.smartcutImages.flatMap((_, S) => _.metadata.map((f) => [
      S + 1,
      f.newName
    ]));
    H(c, {
      startY: e,
      body: y,
      head: [[t("pdf.part_index"), t("pdf.file_name")]],
      margin: K,
      headStyles: Y,
      styles: W
    });
  }
  return c.output("datauristring");
}, yn = "smartcut_fresh_nonces", kn = "smartcut_nonce", wn = 3600 * 1e3;
function vn(t) {
  if (!t || typeof t != "object") return !1;
  const n = t;
  return typeof n.cart == "string" && n.cart !== "" && typeof n.rest == "string" && n.rest !== "";
}
async function Sn(t, n = fetch) {
  try {
    const o = new URL(t, window.location.href);
    o.searchParams.set("action", yn), o.searchParams.set("_", String(Date.now()));
    const s = await n(o.toString(), { credentials: "same-origin", cache: "no-store" });
    if (!s.ok) return null;
    const c = await s.json(), i = c && typeof c == "object" ? c : null;
    return i?.success === !0 && vn(i.data) ? i.data : null;
  } catch {
    return null;
  }
}
function Cn(t, n = document) {
  const o = n.querySelectorAll(`input[name="${kn}"]`);
  return o.forEach((s) => {
    s.value = t.cart;
  }), window.smartcutConfig && (window.smartcutConfig.nonce = t.rest), o.length;
}
function Pn(t, n = {}) {
  if (!t) return () => {
  };
  const o = n.staleMs ?? wn, s = n.now ?? (() => Date.now());
  let c = 0, i = null;
  const l = () => i || (c = s(), i = Sn(t, n.fetchImpl).then((F) => {
    F && Cn(F);
  }).finally(() => {
    i = null;
  }), i), w = () => {
    document.visibilityState === "visible" && s() - c >= o && l();
  };
  return l(), document.addEventListener("visibilitychange", w), () => document.removeEventListener("visibilitychange", w);
}
const En = {
  key: 0,
  class: "debug"
}, In = /* @__PURE__ */ Ue({
  __name: "WordPress",
  setup(t) {
    const n = vt(() => import("./Configurator-Bzk2FXt3.js")), o = vt(() => import("./ObjectViewer-Cl71skQ2.js")), s = vt(() => import("./Notices-C5NsZcCF.js")), { inputShapes: c } = ve(), { addNotice: i } = Ce(), l = {}, w = {}, F = B(null);
    let b, L, e;
    const y = {
      banding: null,
      finish: null
    };
    let _ = null, S = [], f = null, u = {};
    const h = B(!1), g = B("manual"), v = B(""), d = Ve([]), A = De(() => d.value), E = B(null), C = B(!0), T = B(null), k = B(!1), j = B(null);
    Ye("calculator", () => j.value);
    const I = (r) => {
      h.value && console.log("SmartCut -", ...r);
    }, $ = (r) => {
      console.error(`SmartCut - ${r}`);
    }, M = (r = !0) => {
      k.value = !0, ["checkout", "intro_text", "offcuts", "banding_key"].forEach((p) => Z(p, "block")), ie() && Z("pricing_table", "table"), r ? it(!0) : dt(), R();
    }, rt = (r = !0, a = !0) => {
      k.value = !1, ["checkout", "intro_text", "offcuts", "banding_key", "pricing_table"].forEach((m) => Z(m, "none")), a === !0 ? Et() : a === !1 && R(), it ? it() : r === !1 && dt();
    }, it = (r = !1) => {
      Z("quantity", "inline-block"), l.quantity.readOnly = r;
    }, dt = () => {
      k.value !== !1 && (pt(1), Z("quantity", "none"), l.quantity.readOnly = !0);
    }, Et = () => {
      if (!l.cart_button) {
        $("Cart button not found");
        return;
      }
      l.cart_button.disabled = !1;
    }, R = () => {
      if (k.value !== !1) {
        if (!l.cart_button) {
          $("Cart button not found");
          return;
        }
        l.cart_button.disabled = !0;
      }
    }, Dt = () => {
      $("Validation error"), R();
    }, pt = (r, a = 0) => {
      if (I(["setting cart quantity", r]), !l.quantity) {
        $("Quantity field not found when trying to set");
        return;
      }
      l.quantity.value = r.toFixed(a), console.assert(l.quantity.value === r.toFixed(a), "Quantity field value not set correctly");
    }, Ht = (r) => {
      I(["setting variation price", r]);
      const a = document.querySelector(".woocommerce-variation-price .smartcut-price-selector");
      a && (a.innerText = D(r)), F.value = r;
    }, Qt = (r = !1) => {
      const a = r ? E.value?.display_price ?? 0 : F.value ?? E.value?.display_price ?? 0;
      return console.log("getCurrentVariationPrice", F.value, E.value?.display_price), typeof a == "string" ? parseFloat(a) : a;
    }, Yt = () => {
      if (!window?.smartcutConfig) {
        $("SmartCut config not found");
        return;
      }
      e = window.smartcutConfig.settings;
      const a = It(z(window, ["smartcutConfig", "banding_data"])), p = It(z(window, ["smartcutConfig", "finish_data"])), m = (q) => {
        switch (q) {
          case "length":
            return { cutType: "guillotine", cutPreference: "l" };
          case "width":
            return { cutType: "guillotine", cutPreference: "w" };
          // 'flex' is a live value (per-sheet direction choice), not a legacy alias for 'l'.
          case "flex":
            return { cutType: "guillotine", cutPreference: "flex" };
          // Efficiency has no direction — `undefined` is the representation (the saw-rules
          // registry clears any value sent here; there is no 'none' sentinel).
          case "efficiency":
            return { cutType: "efficiency", cutPreference: void 0 };
          case "beam":
            return { cutType: "beam", cutPreference: "l" };
          default:
            return { cutType: "guillotine", cutPreference: "l" };
        }
      }, { cutType: x, cutPreference: O } = m(e.cut_preference), N = {
        stockType: e.stock_type,
        bladeWidth: e.blade_width,
        cutType: x,
        cutPreference: O,
        stackHeight: e.stack_height || 100,
        guillotineOptions: {
          strategy: "efficiency",
          maxPhase: 0,
          headCuts: !1,
          limitStripDimensions: !1
        }
      }, P = {
        apiVersion: 3,
        debug: e.debug,
        numberFormat: e.numberFormat || "decimal",
        decimalPlaces: 2,
        fractionRoundTo: 0,
        currency: e.currency || "USD",
        stockSelection: e.stock_selection,
        stockGrain: e.stock_grain,
        minSpacing: e.min_spacing,
        maxParts: e.max_parts ?? null,
        orientationModel: e.orientation_model,
        resultOrientationModel: 0,
        minDimension: e.min_dimension,
        partTrim: e.part_trim,
        enable: {
          banding: e?.enable_banding || !1,
          finish: e?.enable_finish || !1,
          planing: e?.enable_planing || !1,
          orientation: e?.enable_orientation || !1,
          diagram: !e.hide_diagram,
          machining: e.enable_machining,
          csvImport: e.enable_import,
          partName: e.enable_part_name,
          imageUpload: e.enable_image_upload,
          focus: !0,
          click: !0,
          progressNumber: e.pricing_strategy !== "part_area"
        },
        colors: {
          partA: e?.part_a_color ?? "#1d9bc4",
          partB: e?.part_b_color ?? "#065d7a",
          partSelected: e?.part_selected_color ?? "#5bc85b",
          stock: e?.stock_color ?? "#ffd166",
          button: e?.button_color ?? "#0e7fa6",
          buttonText: e?.button_text_color ?? "#ffffff",
          text: e?.text_color ?? "#ffffff"
        }
      };
      h.value = P.debug;
      const U = {
        numberFormat: e.number_format,
        decimalPlaces: 2,
        fractionRoundTo: 0,
        faces: {
          enabled: e.machining_sides
        },
        holes: {
          enabled: e.machining_holes,
          defaultDiameter: e.machining_holes_default_diameter,
          diameters: e.machining_holes_diameters.split(",").map((q) => q.trim()).filter(Boolean),
          minDiameter: e.machining_holes_min_diameter,
          maxDiameter: e.machining_holes_max_diameter,
          enableDepth: e.machining_holes_depth,
          depths: e.machining_holes_depths.split(",").map((q) => q.trim()).filter(Boolean),
          defaultDepth: e.machining_holes_default_depth,
          minDepth: e.machining_holes_min_depth,
          maxDepth: e.machining_holes_max_depth
        },
        hingeHoles: {
          enabled: e.machining_hinge_holes,
          minimumHoleDistance: e.machining_hinge_holes_minimum_hole_distance,
          defaultDistanceFromEdge: e.machining_hinge_holes_default_distance_from_edge,
          defaultOuterSpacing: e.machining_hinge_holes_default_outer_spacing,
          defaultHingeLength: e.machining_hinge_holes_default_hinge_length
        },
        corners: {
          enabled: e.machining_radius_corners || e.machining_bevel_corners,
          types: [
            e.machining_radius_corners ? "radius" : null,
            e.machining_bevel_corners ? "bevel" : null
          ].filter(Boolean),
          minValue: e.machining_corners_min_value,
          maxValue: e.machining_corners_max_value,
          enableBanding: e.machining_corners_enable_banding
        }
      };
      C.value = Tt(), C.value ? it(!0) : dt(), _.type === "variable" ? rt(!1, !1) : M(C.value);
      const tt = {
        type: _.type,
        stock: d.value.map((q) => q.toData()),
        variations: S ?? null,
        saw: N,
        options: P,
        banding: a,
        finish: p,
        machining: U
      };
      tt.type === "variable" && (I(["setting variable product form listeners"]), jQuery(function(q) {
        const Ot = q(".variations_form");
        Ot.on("reset_data", () => rt(!1, !1)).on("found_variation", (yt, de) => se(yt, de));
        const bt = Ot.find("select");
        bt.length > 0 && bt.toArray().every((yt) => yt.value !== "") && bt.last().trigger("change");
      }));
      const st = {
        product: _,
        selectedVariation: E,
        inputs: w,
        elements: l,
        inputType: g,
        formatPrice: D,
        getCurrentVariationPrice: Qt,
        setInputValue: gt,
        setCartQuantity: pt,
        setVariationPrice: Ht,
        isExtraEnabled: ht,
        isQuantityPricing: Tt,
        isMachiningEnabled: Lt,
        isSurchargeEnabled: $t,
        getTotalBandingPrice: ee,
        getTotalFinishPrice: te,
        getTotalMachiningPrice: ne,
        getInputValue: re,
        enableAddToCart: Et,
        log: I,
        error: $
      }, _t = mn({
        pricing_strategy: e.pricing_strategy,
        number_format: e.number_format,
        unit_system: e.unit_system,
        cut_length_price: e.cut_length_price,
        min_cut_length_charge: e.min_cut_length_charge,
        per_part_price: e.per_part_price,
        surcharge: e.surcharge,
        surcharge_type: e.surcharge_type,
        enable_offcut_pricing: e.enable_offcut_pricing,
        offcut_min_length: e.offcut_min_length,
        offcut_min_width: e.offcut_min_width,
        // Forward the WC plugin's per-product pricing override. The
        // runtime in useProductPricing falls back to this when a stock
        // has no per-stock `pricingFormula` (the platform rules path).
        pricing_formula: e.pricing_formula
      }, st);
      b = _t.calculatePrice, L = _t.resetPricing, He(() => {
        j.value && j.value.init(tt);
      });
    }, Wt = (r) => {
      const a = r?.multiple_sizes === !0;
      _ = {
        type: r?.product_type,
        multiple_sizes: a,
        size: r?.size ? r.size.split(" | ") : [],
        l: !a && r?.l ? parseFloat(r.l) : null,
        w: !a && r?.w ? parseFloat(r.w) : null,
        t: r?.t ?? null,
        price: r?.price ? parseFloat(r.price) : null,
        stock_name: r?.stock_sku || r.stock_name,
        stock_sku: r?.stock_sku || null
      }, _.multiple_sizes || (_.l || $("product 'length' attribute not available"), _.w || $("product 'width' attribute not available"));
    }, Kt = (r) => {
      g.value = z(window, ["smartcutConfig", "settings", "enable_formula"]) === !0 ? "formula" : "manual", v.value = z(window, ["smartcutConfig", "settings", "formula_url"]), I([`Input type: ${g.value}`]), u = {
        thousands_separator: r?.thousands_separator,
        decimal_separator: r?.decimal_separator,
        number_of_decimals: r?.number_of_decimals,
        currency_symbol: r?.currency_symbol,
        currency_position: r?.currency_position
      };
    }, Gt = () => {
      const r = {
        checkout: "#smartcut-app",
        intro_text: "#smartcut-intro-text",
        pricing_table: "#smartcut-pricing-table",
        offcuts: "#include_offcuts_field",
        banding_key: "#smartcut-banding-key",
        finish_key: "#smartcut-finish-key",
        banding_total_price: "#smartcut-banding-total bdi .smartcut-price-selector",
        finish_total_price: "#smartcut-finish-total bdi .smartcut-price-selector",
        cut_length_price: "#smartcut-cut-length-total bdi .smartcut-price-selector",
        per_part_price: "#smartcut-per-part-total bdi .smartcut-price-selector",
        part_area_price: "#smartcut-area-total bdi .smartcut-price-selector",
        offcut_area_price: "#smartcut-offcut-area-total bdi .smartcut-price-selector",
        roll_length_price: "#smartcut-roll-length-total bdi .smartcut-price-selector",
        surcharge_price: "#smartcut-surcharge-total bdi .smartcut-price-selector",
        machining_total_price: "#smartcut-machining-total bdi .smartcut-price-selector",
        stock_total_price: "#smartcut-stock-total bdi .smartcut-price-selector",
        quantity: ".smartcut-stock-quantity",
        //this is the add to cart quantity element(s)
        cart_button: ".single_add_to_cart_button"
      };
      for (const [a, p] of Object.entries(r))
        l[a] = document.querySelector(p);
      if (!l.checkout)
        return $("checkout iframe not found");
      if (!l.quantity)
        return $("quantity field not found");
      if (!l.cart_button)
        return $("cart button not found");
      l.quantity.readOnly = !0, R();
    }, Jt = () => ({
      w1: e.stock_trim_x1 ?? 0,
      w2: e.stock_trim_x2 ?? 0,
      l1: e.stock_type === "linear" ? 0 : e.stock_trim_y1 ?? 0,
      l2: e.stock_type === "linear" ? 0 : e.stock_trim_y2 ?? 0
    }), X = (r = null, a = null, p = null, m = null, x = null) => {
      let O;
      if (x && typeof x == "object") {
        O = [];
        for (const [P, U] of Object.entries(x))
          P !== "attribute_size" && P !== "attribute_thickness" && O.push(`${P.replace("attribute_", "")}: ${U}`);
        O = O.join(" - ");
      }
      const N = {
        name: _.stock_name,
        code: _.stock_sku || void 0,
        l: r,
        w: a,
        t: p,
        grain: e.stock_grain,
        cost: parseFloat(m?.toString() || "0"),
        trim: Jt(),
        // Opt-in: a part matching the untrimmed sheet drops the stock trim so the
        // board ships whole. Off by default — with trim set, the usable size is
        // smaller than the raw sheet and ordering the raw size is not cuttable.
        allowExactFitShapes: e.allow_full_stock_orders === !0,
        notes: O
      };
      return new he(N, e.numberFormat || "decimal");
    }, Xt = () => {
      if (_?.stock_name || $("product name not specified"), d.value = [], _.multiple_sizes)
        for (const r of _.size) {
          if (!at(r)) continue;
          const [a, p] = r.split("x"), m = X(
            parseFloat(a),
            parseFloat(p),
            _?.t,
            _.price
          );
          d.value.push(m);
        }
      else
        d.value.push(X(
          _.l,
          _.w,
          _?.t,
          _?.price
        ));
    }, Ft = (r, a) => {
      const p = r.split(".");
      return p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, a), p.join(".");
    }, D = (r = 0, a = "") => {
      if (!r)
        return a ? At("0.00") : "0.00";
      typeof r == "string" && (r = parseFloat(r));
      const p = r.toFixed(u.number_of_decimals).replace(".", u.decimal_separator), m = Ft(p, u.thousands_separator);
      return a ? At(m) : m;
    }, Zt = (r) => {
      if (r == null) return "";
      typeof r == "string" && (r = parseFloat(r));
      const p = r % 1 !== 0 ? u.number_of_decimals : 0, m = r.toFixed(p).replace(".", u.decimal_separator);
      return Ft(m, u.thousands_separator);
    }, At = (r) => {
      switch (u.currency_position) {
        case "left":
          return `${u.currency_symbol}${r}`;
        case "right":
          return `${r}${u.currency_symbol}`;
        default:
          return `${u.currency_symbol}${r}`;
      }
    }, mt = (r, a) => We(z(y, [r]), a), te = (r) => {
      const a = r.metadata?.finishAreaByType ?? {};
      let p = 0;
      if (typeof a == "object") {
        for (let [m, x] of Object.entries(a)) {
          typeof x == "string" && (x = parseFloat(x));
          const O = m.split("|"), N = mt("finish", O);
          if (N === null) continue;
          const P = Ee(parseFloat(N.toString()), Number(x));
          p += P;
        }
        if ("min_finish_charge" in e) {
          const m = parseFloat(e?.min_finish_charge);
          if (m > 0 && p > 0 && p < m)
            return m;
        }
      }
      return p;
    }, ee = (r) => {
      const a = r.metadata?.bandingLengthByType ?? {};
      let p = 0;
      if (typeof a == "object") {
        for (let [m, x] of Object.entries(a)) {
          typeof x == "string" && (x = parseFloat(x));
          const O = m.split("|"), N = mt("banding", O);
          if (N === null) continue;
          const P = Fe(parseFloat(N.toString()), Number(x), e.unit_system === "imperial" ? "imperial" : "metric");
          p += P;
        }
        if ("min_banding_charge" in e) {
          const m = parseFloat(e?.min_banding_charge);
          if (m > 0 && p > 0 && p < m)
            return m;
        }
      }
      return p;
    }, ne = (r) => (f.holes ?? 0) * (r.metadata.numHoles ?? 0) + (f.corners ?? 0) * (r.metadata.numCorners ?? 0), Z = (r, a) => {
      r in l && l[r]?.style && (l[r].style.display = a);
    }, gt = (r, a) => {
      ot(r) ? w[r].value = a : $(`Attempting to set input but key '${r}' does not exist`);
    }, re = (r) => {
      if (ot(r))
        return w[r].value;
    }, ot = (r) => r in w && w[r] instanceof HTMLInputElement, xt = () => {
      pt(1), R(), L();
      for (const r in w)
        r !== "smartcut-hardware-price" && gt(r, null);
    }, Tt = () => {
      if (window.smartcutConfig?.product_type === "variable")
        return !1;
      switch (e.pricing_strategy) {
        case "full_stock":
        case "part_area":
        case "full_stock_plus_cut_length":
        case "full_stock_plus_num_parts":
        case "full_stock_plus_part_perimeter":
          return !0;
        case "roll_length":
        case "cut_length":
          return !1;
        default:
          return !1;
      }
    }, ht = (r) => {
      if (Pe(e, ["enable", r]) && z(e, ["enable", r]) === !1)
        return !1;
      const a = z(y, [r]);
      return !!(a && Object.values(a).length);
    }, Lt = () => e.enable_machining === !0, $t = () => !(e?.surcharge_type === "none" || !e?.surcharge || e.surcharge === "0.00"), ie = () => !!(e.pricing_strategy === "full_stock_plus_cut_length" || e.pricing_strategy === "full_stock_plus_num_parts" || e.pricing_strategy === "full_stock_plus_part_perimeter" || e.pricing_strategy === "part_area" || e.pricing_strategy === "roll_length" || $t() || ht("banding") || ht("finish") || Lt()), oe = (r) => {
      let a = r?.attributes?.attribute_size;
      return a || (a = _?.size), a;
    }, at = (r) => /\d+x\d+/.test(r), ae = () => {
      window.smartcutConfig.input_fields.forEach((r) => {
        const a = r.replaceAll("_", "-");
        w[a] = document.getElementById(a);
      });
    }, se = (r, a) => {
      xt(), E.value = a, I(["variation selected", a.attributes]), d.value = [];
      const p = z(a, ["attributes", "attribute_thickness"]) ?? null;
      if (_.selected_thickness = p, c.value.forEach((m) => {
        m.t = J({ v: p });
      }), _.multiple_sizes) {
        const m = oe(a);
        if (I([`variation found with size: ${m} & thickness: ${p}`]), !m)
          return rt(!1), $("The size of this multiple size product could not be found");
        if (Array.isArray(m) ? M(C.value) : at(m) ? rt(!0, !0) : M(C.value), S?.length) {
          let x;
          const O = p;
          let N = a.display_price;
          Array.isArray(m) ? x = m.map((P) => ({
            size: P,
            l: P.split("x")[0],
            w: P.split("x")[1],
            t: O,
            price: N
          })) : x = S.filter((P) => at(P?.attributes?.size) ? p === (P?.attributes?.thickness ?? null) : !1).map((P) => {
            const U = P?.attributes?.size.split("x")[0] ?? null, tt = P?.attributes?.size.split("x")[1] ?? null;
            let st = 0;
            return a.display_price || (st = S.find((q) => at(q.attributes?.size) && q.attributes?.thickness === P?.attributes?.thickness && q.attributes?.size === P?.attributes?.size && q.display_price > 0).display_price), I([
              `size attribute: '${P?.attributes?.size}'`,
              `price for thickness ${p}, dimensions: ${U}x${tt} is ${N}`
            ]), {
              size: P?.attributes?.size,
              l: U,
              w: tt,
              t: O,
              price: N || st
            };
          }), k.value === !0 && x.forEach((P) => {
            const U = X(
              P.l,
              P.w,
              P.t,
              P.price,
              a?.attributes
            );
            d.value.push(U);
          });
        }
      } else {
        if (!S.some((m) => "thickness" in m.attributes))
          d.value.push(X(
            _.l,
            _.w,
            p,
            a.display_price,
            a?.attributes
          ));
        else {
          const m = S.find((x) => x.attributes?.thickness === p);
          if (!m) return $(`variation not found for thickness ${p}`);
          d.value.push(X(
            _.l,
            _.w,
            p,
            m.price,
            a?.attributes
          ));
        }
        M(C.value);
      }
    }, ce = (r) => {
      if (!ot("smartcut-api-result")) return;
      const a = w["smartcut-api-result"].closest("form");
      if (!a) return;
      const p = JSON.stringify(r.apiResultV3), m = new Blob([p], { type: "application/json" }), x = new File([m], "api-result.json", { type: "application/json" }), O = new DataTransfer();
      O.items.add(x);
      const N = a.querySelector('[name="smartcut_api_result"]');
      N instanceof HTMLInputElement && (N.files = O.files);
    }, le = async (r) => {
      const p = bn(Le, r, T.value, Zt).split(",")[1], m = new _e();
      m.file("order-summary.pdf", p);
      const x = await m.generateAsync({ type: "blob" }), O = new File([x], "order-summary.zip", { type: "application/zip" });
      if (!ot("smartcut-order-summary")) return;
      const N = w["smartcut-order-summary"].closest("form");
      if (!N) return;
      const P = new DataTransfer();
      P.items.add(O);
      const U = N.querySelector('[name="smartcut_order_summary"]');
      U instanceof HTMLInputElement && (U.files = P.files);
    }, ue = async (r) => {
      xt(), I(["result event received", r]);
      const a = await b(r);
      if (!a.success) {
        console.error(a.error);
        return;
      }
      const p = e.minimum_cut_to_size_price ?? 0, m = a.orderTotal ?? 0;
      if (p > 0 && m < p) {
        R(), i({
          message: Te("ecommerce.checkout.minimum_order_warning", {
            minimum: D(p),
            total: D(m)
          }),
          type: "warning"
        });
        return;
      }
      await le(r), r.apiResultV3 && ce(r);
    }, fe = (r, a) => {
      R(), r && (T.value = Qe(r)), gt("smartcut-hardware-price", a ?? 0);
    };
    return Re(() => {
      console.log("💥 Powered by https://smartcut.dev", window?.smartcutConfig?.version), I(["Launching WordPress checkout..."]), Pn(window.smartcutConfig?.ajaxUrl), y.banding = z(window, ["smartcutConfig", "banding_data"]), y.finish = z(window, ["smartcutConfig", "finish_data"]), f = z(window, ["smartcutConfig", "machining_pricing"]), S = z(window, ["smartcutConfig", "variations"]), Gt(), ae(), Wt(window.smartcutConfig), Kt(window.smartcutConfig), Yt(), Xt(), [
        "div.quantity > input.plus",
        "div.quantity > input.minus",
        "div.quantity .qty-plus",
        "div.quantity .qty-minus"
      ].forEach((p) => {
        const m = document.querySelector(p);
        m && (m.style.display = "none");
      });
      const a = new CustomEvent("smartcut/ready");
      window.dispatchEvent(a), I(["Wordpress checkout ready"]);
    }), (r, a) => (ct(), Nt(Me, null, [
      kt(lt(s), { position: "top-left" }),
      h.value ? (ct(), Nt("div", En, [
        a[0] || (a[0] = Be("div", null, "WP - developer information", -1)),
        kt(lt(o), {
          data: [d.value],
          paths: ["stock"]
        }, null, 8, ["data"]),
        kt(lt(o), {
          data: [d.value.map((p) => p.trim)],
          paths: ["stock trim"]
        }, null, 8, ["data"])
      ])) : wt("", !0),
      g.value === "formula" && v.value ? (ct(), jt(lt(n), {
        key: 1,
        ref: "configurator",
        "format-price": D,
        url: v.value,
        debug: h.value,
        onHardwareResult: fe,
        onPanelResult: R
      }, null, 8, ["url", "debug"])) : wt("", !0),
      g.value === "manual" || g.value === "formula" && v.value ? (ct(), jt(Se, {
        key: 2,
        ref_key: "calculator",
        ref: j,
        readonly: g.value === "formula",
        "input-stock": A.value,
        "find-extras-price": mt,
        "format-price": D,
        "input-type": g.value,
        debug: h.value,
        onLog: I,
        onError: $,
        onInputsChanged: R,
        onValidationError: Dt,
        onResult: ue
      }, null, 8, ["readonly", "input-stock", "input-type", "debug"])) : wt("", !0)
    ], 64));
  }
});
export {
  In as default
};
