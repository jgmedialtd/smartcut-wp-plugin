import { a3 as pe, X as J, Y as me, a4 as vt, a2 as ge, Q as _e } from "./NestingShape-DaCRF7Yh.js";
import { J as he } from "./vendor-jszip-CEg29QmW.js";
import { o as be, n as Ct, q as Nt, w as ye, F as ke, x as we, b as ve, g as U, e as Se, u as Ce, f as Pe, i as Ee, p as Ae } from "./EcommerceCalculator-D2h2EWJk.js";
import { b as xe, d as Fe } from "./i18n-tp40YXJo.js";
import { tData as Te, t as Le } from "./i18n-CfU4hyQn.js";
import { c as $e, d as Oe, S as Ie, a as je, I as ze, M as qe } from "./pricing-discount-BNSjZsen.js";
import { E as Ue, a as H } from "./vendor-jspdf-8YEbh7Dq.js";
import { j as Be, l as Ne, o as ct, c as It, m as yt, u as lt, d as Re, b as kt, i as jt, F as Me, C as wt, s as R, O as Ve, x as De, I as He, G as Qe, P as Ye } from "./vendor-vue-DgWtLhNd.js";
function ut(t) {
  const r = (l) => xe(Fe(l), 100).replace(/\|/g, "_");
  return Array.isArray(t) ? t.map(r).join(",") : r(t);
}
function zt(t) {
  if (!t) return null;
  const r = {
    labels: [],
    pricing: {},
    displayNames: {}
  }, l = Object.values(t);
  for (const u of l)
    u?.variations ? (r.labels.push(...Object.keys(u.options)), Object.values(u.variations).forEach((d) => {
      const { options: a } = d, f = Object.values(a), S = f.map((_) => ut(_)), A = S.join("|");
      r.pricing[A] = parseFloat(d.price), d.sku && (r.codes ??= {}, r.codes[A] = d.sku), f.forEach((_, I) => {
        const e = S[I], b = Array.isArray(_) ? _.join(", ") : String(_);
        e && b && !r.displayNames[e] && (r.displayNames[e] = b);
      });
    })) : u?.options && Object.entries(u.options).forEach(([d, a]) => {
      const f = ut(d);
      r.pricing[f] = parseFloat(u.price), u.sku && (r.codes ??= {}, r.codes[f] = u.sku);
      const S = u.name || (typeof a == "string" ? a : Array.isArray(a) ? a.join(", ") : "");
      S && (r.displayNames[f] = S);
    });
  return r.labels.length || r.labels.push("type"), r;
}
function We(t, r) {
  if (!r.length || !be(t)) return null;
  const l = r.filter(
    (a) => a != null && String(a).trim() !== ""
  );
  if (!l.length) return null;
  const d = Object.values(t).map((a) => a?.variations ? Object.values(a.variations).map((f) => (f.type = "variable", f)) : (a.type = "simple", a)).flat().find((a) => {
    let f;
    return a.type === "simple" ? f = Object.keys(a.options) : f = Object.values(a.options), !f || f.length !== l.length ? !1 : f.every((S, A) => ut(S) === ut(l[A]));
  });
  return d?.price ? parseFloat(d.price) : null;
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
  const r = t.trim().toUpperCase();
  return r ? Ke.includes(r === "GR" ? "EL" : r) : !1;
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
  isEU: { group: "Destination", label: "EU delivery", description: "1 when the delivery country is in the EU VAT area, else 0." }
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
  "isEU"
], Ze = Ct(pe), tn = Ct(Nt);
function Pt(t, r) {
  const l = Je[t];
  return {
    name: t,
    label: l?.label ?? ye(t),
    description: l?.description,
    group: l?.group ?? r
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
  const r = (t?.country ?? "").toUpperCase(), l = (t?.storeCountry ?? "").toUpperCase();
  return {
    country: r,
    storeCountry: l,
    isHome: r !== "" && r === l ? 1 : 0,
    isEU: Ge(r) ? 1 : 0
  };
}
const qt = new ke({});
function St(t, r, l, u) {
  const d = t?.pricingFormula, a = typeof d == "string" && d.trim() ? d : typeof r == "string" && r.trim() ? r : null;
  if (!a) return null;
  const f = a.trim().startsWith("=") ? a.trim().substring(1).trim() : a.trim(), S = cn(l), A = Array.isArray(t.sheets) && t.sheets.length > 0 ? t.sheets : void 0;
  try {
    if (A) {
      let s = 0;
      for (const y of A) {
        const i = y.q ?? 1, c = Ut(t, y.analysis ?? {}, i, S, u), k = qt.evaluateExpression(f, c), w = Number(k);
        if (!Number.isFinite(w) || w < 0) return null;
        s += w * i;
      }
      return s;
    }
    const _ = t.q ?? 1, I = Ut(t, t.analysis ?? {}, _, S, u), e = qt.evaluateExpression(f, I), b = Number(e);
    return !Number.isFinite(b) || b < 0 ? null : b * _;
  } catch (_) {
    return console.error("[pricing-formula] evaluation failed", { formula: a, err: _ }), null;
  }
}
function Ut(t, r, l, u, d) {
  const a = (t.l ?? 0) * (t.w ?? 0), f = r?.partArea ?? 0, S = J({ v: t.cost }) ?? 0, A = $e(t.discount), _ = Oe(S, A);
  return {
    usedFraction: a > 0 && l > 0 ? f / (a * l) : 0,
    stockArea: a,
    discountedCost: _,
    l: t.l ?? 0,
    w: t.w ?? 0,
    t: t.t ?? 0,
    q: l,
    cost: S,
    discount: A,
    // Per-row weight for the shipping formula. Falls through to density
    // × volume when the stock row carries `density` instead of a stored
    // `weight` — keeps the formula context in sync with the result-mapper
    // row payload (same compute helper, same fallback rules).
    weight: we(t) ?? 0,
    "analysis.partArea": f,
    "analysis.areaEfficiency": r?.areaEfficiency ?? 0,
    "analysis.totalParts": r?.totalParts ?? 0,
    "analysis.cutLength": r?.cutLength ?? 0,
    "analysis.stackedCutLength": r?.stackedCutLength ?? 0,
    "analysis.numberOfCuts": r?.numberOfCuts ?? 0,
    "analysis.stackedNumberOfCuts": r?.stackedNumberOfCuts ?? 0,
    "analysis.bandingLength": r?.bandingLength ?? 0,
    "analysis.finishArea": r?.finishArea ?? 0,
    "analysis.rollLength": r?.rollLength ?? 0,
    // Where it ships — the same slice the tax formula reads (shared/pricing-tax.ts).
    ...an(d),
    ...u
  };
}
const sn = [
  "totalUsedStock",
  "totalStockCost",
  "totalPartArea",
  "totalCutLength",
  "totalPartsProduced"
];
function cn(t) {
  const r = {};
  for (const l of Ct(Nt))
    r[`metadata.${l}`] = 0;
  for (const l of sn) {
    const u = t?.[l];
    typeof u == "number" && (r[`metadata.${l}`] = u);
  }
  return r;
}
function ln(t, r) {
  return !!r?.trim() || t.some((l) => typeof l.pricingFormula == "string" && l.pricingFormula.trim());
}
function et(t, r, l, u) {
  return t.reduce((d, a) => {
    const f = St(a, l, r, u);
    if (f !== null) return d + f;
    const S = a.q ?? 1, A = typeof a.cost == "object" ? J(a.cost) : a.cost || 0;
    return d + A * S;
  }, 0);
}
function V(t, r) {
  return r === "area" ? t === "imperial" ? Ie : je : t === "imperial" ? ze : qe;
}
function un(t, r, l, u) {
  const { strategy: d, unitSystem: a, cutLengthPrice: f = 0, perPartPrice: S = 0, productPrice: A = 0, pricingFormula: _, minCutLengthCharge: I, destination: e } = l, b = (y) => I && I > 0 && y > 0 ? Math.max(y, I) : y, s = {
    total: 0,
    breakdown: {},
    strategy: d
  };
  switch (d) {
    case "full_stock": {
      const y = et(r, t, _, e);
      s.breakdown.stockCost = y, s.total = y;
      break;
    }
    case "part_area": {
      const y = V(a, "area");
      let i = 0;
      for (const c of r) {
        const k = St(c, _, t, e);
        if (k !== null) {
          i += k;
          continue;
        }
        const w = typeof c.cost == "object" ? J(c.cost) : c.cost || 0;
        if (!w) continue;
        const C = c.l * c.w;
        if (C === 0) continue;
        const g = c.analysis?.partArea || 0;
        g > 0 && (i += g / C * w);
      }
      i === 0 && t.totalPartArea > 0 && A > 0 && (i = t.totalPartArea / y * A), s.breakdown.partAreaCost = i, s.total = i;
      break;
    }
    case "cut_length": {
      const y = V(a, "length"), c = t.totalCutLength / y * f;
      s.breakdown.cutLengthCost = c, s.total = c;
      break;
    }
    case "full_stock_plus_cut_length": {
      const y = et(r, t, _, e);
      s.breakdown.stockCost = y;
      const i = V(a, "length"), c = t.totalCutLength / i, k = b(c * f);
      s.breakdown.cutLengthCost = k, s.total = y + k;
      break;
    }
    case "full_stock_plus_num_parts": {
      const y = et(r, t, _, e);
      s.breakdown.stockCost = y;
      const i = t.totalPartsProduced * S;
      s.breakdown.perPartCost = i, s.total = y + i;
      break;
    }
    case "full_stock_plus_part_perimeter": {
      const y = et(r, t, _, e);
      s.breakdown.stockCost = y;
      const i = V(a, "length"), c = u && u.length > 0 ? u.reduce((w, C) => w + 2 * (C.l + C.w) * (C.q ?? 1), 0) : t.totalCutLength, k = b(c / i * f);
      s.breakdown.cutLengthCost = k, s.total = y + k;
      break;
    }
    case "roll_length": {
      const y = V(a, "length");
      let i = 0;
      for (const c of r) {
        const k = St(c, _, t, e);
        if (k !== null) {
          i += k;
          continue;
        }
        const w = c.analysis?.rollLength || 0, C = typeof c.cost == "object" ? J(c.cost) : c.cost || 0;
        i += w / y * C;
      }
      s.breakdown.rollLengthCost = i, s.total = i;
      break;
    }
    default: {
      const y = et(r, t, _, e);
      s.breakdown.stockCost = y, s.total = y;
    }
  }
  return s;
}
const Rt = ["banding", "finish", "cutLength", "perPart", "partArea", "offcutArea", "rollLength", "surcharge", "machining", "stock", "custom"], dn = (t) => Rt.includes(t);
function fn(t, r) {
  const l = (i) => {
    r.log?.(i);
  }, u = (i) => (r.error?.(i), { success: !1, error: i }), d = () => {
    for (const i of Rt) _(i, 0);
  };
  let a = 1;
  const f = (i, c = 0) => {
    r.setCartQuantity(i, c), a = Number(i.toFixed(c));
  }, S = () => {
    const { product: i, getCurrentVariationPrice: c } = r, k = i?.price || c(!0) || 0;
    return typeof k == "string" ? parseFloat(k) : k;
  }, A = (i) => {
    const c = t.pricing_strategy;
    return c === "cut_length" ? !0 : r.isQuantityPricing() && !ln(i.stock, t.pricing_formula) && (c === "full_stock" || c === "part_area");
  }, _ = (i, c) => {
    l(["setting price", i, c]);
    const { inputs: k, elements: w, setInputValue: C, formatPrice: g } = r;
    if (isNaN(c)) throw new Error("Price must be a number");
    if (!dn(i)) return;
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
    }[i];
    E?.hidden && k[E.hidden] && (l(["setting hidden price", E.hidden, c]), C(E.hidden, c)), E?.visible && w[E.visible] && (w[E.visible].innerText = g(c));
  }, I = (i, c, k) => {
    if (!i?.offcuts?.length) return 0;
    const w = i.offcuts.filter((L) => {
      const E = Math.max(L.l, L.w), v = Math.min(L.l, L.w);
      return E >= (t.offcut_min_length || 0) && v >= (t.offcut_min_width || 0);
    });
    if (w.length === 0) return 0;
    const C = t.offcut_pricing_mode || "percentage";
    let g = 0;
    switch (C) {
      case "free":
        g = 0, l(["offcut pricing mode: free, price = $0"]);
        break;
      case "fixed":
        g = t.offcut_fixed_price || 0, l([`offcut pricing mode: fixed, price = ${g}`]);
        break;
      default: {
        const L = (t.offcut_pricing_percentage ?? 100) / 100, E = /* @__PURE__ */ new Map();
        for (const v of w) {
          const F = v.stockId;
          F && (E.has(F) || E.set(F, []), E.get(F).push(v));
        }
        for (const [v, F] of E) {
          const h = i.stock?.find((T) => T.id === v);
          if (!h || !h.cost) continue;
          const j = h.l * h.w;
          if (j === 0) continue;
          const z = F.reduce((T, M) => T + M.l * M.w * (M.q || 1), 0);
          g += z / j * J({ v: h.cost }) * L;
        }
        g === 0 && w.length > 0 && (g = w.reduce((h, j) => h + j.l * j.w * (j.q || 1), 0) / c * k * L), l([`offcut pricing mode: percentage (${L * 100}%), price = ${g}`]);
        break;
      }
    }
    return g;
  }, e = (i) => {
    const { isQuantityPricing: c } = r, k = S(), w = t.unit_system === "imperial" ? "feet" : "meters", C = t.pricing_formula, g = t.pricing_strategy, L = {
      strategy: g,
      unitSystem: t.unit_system,
      cutLengthPrice: t.cut_length_price,
      perPartPrice: t.per_part_price,
      productPrice: k,
      pricingFormula: C,
      minCutLengthCharge: t.min_cut_length_charge
    };
    l([`calculating cost by ${g} in ${w}`]);
    const E = un(
      i.metadata,
      i.stock,
      L,
      i.inputs?.parts
    ), { breakdown: v } = E;
    v.stockCost !== void 0 && _("stock", v.stockCost), v.partAreaCost !== void 0 && _("partArea", v.partAreaCost), v.cutLengthCost !== void 0 && _("cutLength", v.cutLengthCost), v.perPartCost !== void 0 && _("perPart", v.perPartCost), v.rollLengthCost !== void 0 && _("rollLength", v.rollLengthCost);
    let F = E.total;
    if (g === "part_area" && t?.enable_offcut_pricing && i?.offcuts) {
      const h = V(t.unit_system, "area"), j = I(i, h, k);
      _("offcutArea", j), F += j;
    }
    if (c())
      if (g === "cut_length") {
        const h = V(t.unit_system, "length");
        f(i.metadata.totalCutLength / h, 2);
      } else if (g === "part_area") {
        const h = V(t.unit_system, "area");
        f(i.metadata.totalPartArea / h, 2);
      } else
        f(i.metadata.totalUsedStock);
    return F;
  }, b = (i) => {
    const {
      isExtraEnabled: c,
      isMachiningEnabled: k,
      isSurchargeEnabled: w,
      inputType: C,
      getTotalBandingPrice: g,
      getTotalFinishPrice: L,
      getTotalMachiningPrice: E,
      getInputValue: v
    } = r;
    let F = 0;
    if (c("banding") && i.metadata.bandingLengthByType) {
      const h = g(i);
      _("banding", h), F += h;
    }
    if (c("finish") && i.metadata.finishAreaByType) {
      const h = L(i);
      _("finish", h), F += h;
    }
    if (C.value === "formula") {
      const h = parseFloat(v("smartcut-hardware-price"));
      isNaN(h) || (F += h);
    }
    if (k()) {
      const h = E(i);
      _("machining", h), F += h;
    }
    if (w() && t.surcharge) {
      const h = t.surcharge_type === "per_sheet" ? parseFloat(t.surcharge.toString()) * i.metadata.totalUsedStock : parseFloat(t.surcharge.toString());
      _("surcharge", h), l(["added surcharge", h]), F += h;
    }
    return F;
  }, s = (i) => {
    const { getInputValue: c, setInputValue: k } = r, w = {
      "smartcut-job-id": i.jobId,
      "smartcut-dimensions": i.parts.map((C) => `${C.l}x${C.w} [${C.q}]`).join(", "),
      "smartcut-total-cut-length": i.metadata.totalCutLength,
      "smartcut-part-area": i.metadata.totalPartArea,
      "smartcut-total-cuts": i.metadata.totalCuts,
      "smartcut-total-parts": i.metadata.totalPartsProduced,
      "smartcut-machining": i.metadata.hasMachining
    };
    if (Object.entries(w).forEach(([C, g]) => {
      c(C) !== void 0 && k(C, g);
    }), c("smartcut-stock-summary") !== void 0) {
      const C = i.stock.map((g) => `${g.l}x${g.w}${g.t ? "x" + g.t : ""} [${g.q}]`).join(", ");
      k("smartcut-stock-summary", C);
    }
  };
  return {
    calculatePrice: async (i) => {
      d(), a = 1;
      const { isQuantityPricing: c, selectedVariation: k, setVariationPrice: w, enableAddToCart: C } = r;
      if (!i?.jobId)
        return u("No job ID provided");
      c() || f(1);
      const g = e(i), L = b(i);
      if (C(), !c() && !i.metadata.totalStockCost)
        return u("Total stock cost not returned for a multiple size product");
      if (!(a > 0))
        return u(`Cart quantity resolved to ${a} — cannot derive a unit price`);
      const E = S();
      let v;
      A(i) ? v = L > 0 ? E + L / a : 0 : v = (g + L) / a, _("custom", v);
      const F = v > 0 ? v : E, h = F * a;
      return l([`order total ${h} = ${F} × ${a}`]), k.value && w(h), s(i), { success: !0, customPrice: v, orderTotal: h };
    },
    resetPricing: d
  };
}
const Bt = ["L1", "L2", "W1", "W2"], pn = ["A", "B"], mn = ["y1", "y2", "x1", "x2"];
function Mt(t) {
  return "extras" in t && t.extras ? me.map((r, l) => ({ label: Bt[l], value: vt(t.extras?.banding?.sides?.[r], "-") })).filter(({ value: r }) => r !== "-").map(({ label: r, value: l }) => `${r}: ${l}`).join(`
`) || "-" : mn.map((r, l) => ({ label: Bt[l], value: vt(t.banding?.[r], "-") })).filter(({ value: r }) => r !== "-").map(({ label: r, value: l }) => `${r}: ${l}`).join(`
`) || "-";
}
function Vt(t) {
  return ge.map((r, l) => ({ label: pn[l], value: vt(t.extras?.finish?.faces?.[r] ?? t.finish?.faces?.[r], "-") })).filter(({ value: r }) => r !== "-").map(({ label: r, value: l }) => `${r}: ${l}`).join(`
`) || "-";
}
const gn = (t, r, l) => {
  const u = [];
  t?.name && u.push(`Name: ${t.name}`), t?.code && u.push(`Code: ${t.code}`);
  const d = r(t.l), a = r(t.w), f = t.t ? r(t.t) : null;
  u.push(`Dimensions: ${d} × ${a}${f ? ` × ${f}` : ""}`);
  const A = (t?.code ? l?.get(String(t.code).toUpperCase()) : void 0) || t?.customData?.materialName || t?.material;
  A && u.push(`Material: ${String(A).toUpperCase()}`), t?.q != null && u.push(`Quantity: ${r(t.q)}`);
  const _ = Mt(t);
  if (_ && _ !== "-") {
    u.push("Banding:");
    for (const e of _.split(`
`)) u.push(`  ${e}`);
  }
  const I = Vt(t);
  if (I !== "-") {
    u.push("Finish:");
    for (const e of I.split(`
`)) u.push(`  ${e}`);
  }
  return t?.notes && u.push(`Notes: ${t.notes}`), u.join(`
`);
}, Q = 5, nt = 10, Y = {
  fillColor: [7, 59, 76],
  fontStyle: "normal"
}, W = {
  fontSize: 9
}, K = { left: 10 };
let G = [];
const _n = (t, r, l, u = (d) => d.toString()) => {
  const d = new Ue({ orientation: "landscape" });
  let a = 10;
  d.setFontSize(20), d.text(t("pdf.order_summary"), 10, a), a += 15, d.setFontSize(14), d.text(`${t("general.your")} ${t("woodwork.part")}`, 10, a), a += Q, G = [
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
  const f = /* @__PURE__ */ new Map();
  for (const e of r.stock || []) {
    const b = e?.customData?.materialName || e?.material;
    e?.code && b && f.set(String(e.code).toUpperCase(), String(b));
  }
  const S = r.parts.map((e) => {
    const s = (e?.code ? f.get(String(e.code).toUpperCase()) : void 0) || e?.customData?.materialName || e?.material;
    return [
      u(e.l),
      u(e.w),
      u(e.t) || "-",
      s ? String(s).toUpperCase() : "-",
      e?.code || "-",
      u(e.q),
      e.name || "-",
      Mt(e),
      Vt(e)
    ];
  }), A = 6;
  H(d, {
    startY: a,
    head: [G],
    body: S,
    margin: K,
    headStyles: Y,
    styles: W,
    didDrawCell: (e) => {
      if (e.section !== "body" || e.column.index !== A) return;
      const b = r.parts[e.row.index];
      if (b)
        try {
          const s = gn(b, u, f);
          if (!s) return;
          d.createAnnotation({
            type: "text",
            title: b?.name || "Part",
            contents: s,
            bounds: {
              x: e.cell.x + 1,
              y: e.cell.y + 1,
              w: 8,
              h: 8
            },
            open: !1
          });
        } catch (s) {
          console.error("Error adding part annotation:", s);
        }
    }
  }), a = d.lastAutoTable.finalY + nt, d.setFontSize(14), d.text(t("pdf.stock_requirements"), 10, a), a += Q, G = [
    t("woodwork.length"),
    t("woodwork.width"),
    t("woodwork.thickness"),
    t("woodwork.material"),
    t("woodwork.code"),
    t("woodwork.quantity")
    // 'Cost'
  ];
  const _ = r.stock.map((e) => {
    const b = e?.customData?.materialName || e?.material;
    return [
      u(e.l),
      u(e.w),
      u(e.t) || "-",
      b ? String(b).toUpperCase() : "-",
      e?.code || "-",
      u(e.q)
      // stock.cost
    ];
  });
  if (H(d, {
    startY: a,
    head: [G],
    body: _,
    margin: K,
    headStyles: Y,
    styles: W
  }), a = d.lastAutoTable.finalY + nt, r.metadata.totalRollLength > 0) {
    d.setFontSize(14), d.text(t("pdf.roll_requirements"), 10, a), a += Q, G = [
      t("woodwork.name"),
      t("woodwork.material"),
      t("woodwork.length")
    ];
    const e = r.stock.map((b) => {
      const s = b?.customData?.materialName || b?.customData?.stockName || b?.material;
      return [
        b?.name?.toUpperCase() || "-",
        s ? String(s).toUpperCase() : "-",
        u(b.analysis.rollLength)
      ];
    });
    H(d, {
      startY: a,
      head: [G],
      body: e,
      margin: K,
      headStyles: Y,
      styles: W
    }), a = d.lastAutoTable.finalY + nt;
  }
  if (l && Object.values(l)) {
    d.setFontSize(14), d.text(t("pdf.hardware"), 10, a), a += Q;
    const e = Object.values(l).map((b) => [
      b.name.toUpperCase(),
      u(b.q)
      // item.totalCost.toFixed( 2 )
    ]);
    H(d, {
      startY: a,
      head: [[t("pdf.item"), t("woodwork.quantity")]],
      body: e,
      margin: K,
      headStyles: Y,
      styles: W
    }), a = d.lastAutoTable.finalY + nt;
  }
  d.setFontSize(14), d.text(t("pdf.totals"), 10, a), a += Q;
  const I = [
    [t("pdf.total_parts"), u(r.metadata.totalPartsProduced)],
    [t("pdf.part_area"), u(r.metadata.totalPartArea)],
    [t("pdf.total_stock_required"), u(r.metadata.totalUsedStock)],
    [t("pdf.total_banding_length"), u(r.metadata.totalBandingLength)],
    [t("pdf.total_finish_area"), u(r.metadata.totalFinishArea)],
    [t("pdf.total_roll_length"), u(r.metadata.totalRollLength)]
  ];
  if (H(d, {
    startY: a,
    body: I,
    margin: K,
    headStyles: Y,
    styles: W
  }), a = d.lastAutoTable.finalY + nt, window?.smartcutImages?.length) {
    d.addPage();
    let e = 10;
    d.setFontSize(14), d.text(t("pdf.images"), 10, e), e += Q;
    const b = window.smartcutImages.flatMap((s, y) => s.metadata.map((i) => [
      y + 1,
      i.newName
    ]));
    H(d, {
      startY: e,
      body: b,
      head: [[t("pdf.part_index"), t("pdf.file_name")]],
      margin: K,
      headStyles: Y,
      styles: W
    });
  }
  return d.output("datauristring");
}, hn = {
  key: 0,
  class: "debug"
}, An = /* @__PURE__ */ Be({
  __name: "WordPress",
  setup(t) {
    const r = wt(() => import("./Configurator-DFqf0Ktr.js")), l = wt(() => import("./ObjectViewer-Bb35l8LH.js")), u = wt(() => import("./Notices-fAOSwVxH.js")), { inputShapes: d } = ve(), { addNotice: a } = Ce(), f = {}, S = {}, A = R(null);
    let _, I, e;
    const b = {
      banding: null,
      finish: null
    };
    let s = null, y = [], i = null, c = {};
    const k = R(!1), w = R("manual"), C = R(""), g = Ve([]), L = De(() => g.value), E = R(null), v = R(!0), F = R(null), h = R(!1), j = R(null);
    Ye("calculator", () => j.value);
    const z = (n) => {
      k.value && console.log("SmartCut -", ...n);
    }, T = (n) => {
      console.error(`SmartCut - ${n}`);
    }, M = (n = !0) => {
      h.value = !0, ["checkout", "intro_text", "offcuts", "banding_key"].forEach((p) => Z(p, "block")), ie() && Z("pricing_table", "table"), n ? it(!0) : dt(), N();
    }, rt = (n = !0, o = !0) => {
      h.value = !1, ["checkout", "intro_text", "offcuts", "banding_key", "pricing_table"].forEach((m) => Z(m, "none")), o === !0 ? Et() : o === !1 && N(), it ? it() : n === !1 && dt();
    }, it = (n = !1) => {
      Z("quantity", "inline-block"), f.quantity.readOnly = n;
    }, dt = () => {
      h.value !== !1 && (ft(1), Z("quantity", "none"), f.quantity.readOnly = !0);
    }, Et = () => {
      if (!f.cart_button) {
        T("Cart button not found");
        return;
      }
      f.cart_button.disabled = !1;
    }, N = () => {
      if (h.value !== !1) {
        if (!f.cart_button) {
          T("Cart button not found");
          return;
        }
        f.cart_button.disabled = !0;
      }
    }, Dt = () => {
      T("Validation error"), N();
    }, ft = (n, o = 0) => {
      if (z(["setting cart quantity", n]), !f.quantity) {
        T("Quantity field not found when trying to set");
        return;
      }
      f.quantity.value = n.toFixed(o), console.assert(f.quantity.value === n.toFixed(o), "Quantity field value not set correctly");
    }, Ht = (n) => {
      z(["setting variation price", n]);
      const o = document.querySelector(".woocommerce-variation-price .smartcut-price-selector");
      o && (o.innerText = D(n)), A.value = n;
    }, Qt = (n = !1) => {
      const o = n ? E.value?.display_price ?? 0 : A.value ?? E.value?.display_price ?? 0;
      return console.log("getCurrentVariationPrice", A.value, E.value?.display_price), typeof o == "string" ? parseFloat(o) : o;
    }, Yt = () => {
      if (!window?.smartcutConfig) {
        T("SmartCut config not found");
        return;
      }
      const n = window.smartcutConfig;
      e = n.settings;
      const o = zt(U(window, ["smartcutConfig", "banding_data"])), p = zt(U(window, ["smartcutConfig", "finish_data"])), m = (q) => {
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
      }, { cutType: x, cutPreference: $ } = m(e.cut_preference), O = {
        stockType: e.stock_type,
        bladeWidth: e.blade_width,
        cutType: x,
        cutPreference: $,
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
        locale: n.locale,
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
      k.value = P.debug;
      const B = {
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
      v.value = Tt(), v.value ? it(!0) : dt(), s.type === "variable" ? rt(!1, !1) : M(v.value);
      const tt = {
        type: s.type,
        stock: g.value.map((q) => q.toData()),
        variations: y ?? null,
        saw: O,
        options: P,
        banding: o,
        finish: p,
        machining: B
      };
      tt.type === "variable" && (z(["setting variable product form listeners"]), jQuery(function(q) {
        const Ot = q(".variations_form");
        Ot.on("reset_data", () => rt(!1, !1)).on("found_variation", (bt, fe) => se(bt, fe));
        const ht = Ot.find("select");
        ht.length > 0 && ht.toArray().every((bt) => bt.value !== "") && ht.last().trigger("change");
      }));
      const st = {
        product: s,
        selectedVariation: E,
        inputs: S,
        elements: f,
        inputType: w,
        formatPrice: D,
        getCurrentVariationPrice: Qt,
        setInputValue: mt,
        setCartQuantity: ft,
        setVariationPrice: Ht,
        isExtraEnabled: gt,
        isQuantityPricing: Tt,
        isMachiningEnabled: Lt,
        isSurchargeEnabled: $t,
        getTotalBandingPrice: ee,
        getTotalFinishPrice: te,
        getTotalMachiningPrice: ne,
        getInputValue: re,
        enableAddToCart: Et,
        log: z,
        error: T
      }, _t = fn({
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
      _ = _t.calculatePrice, I = _t.resetPricing, He(() => {
        j.value && j.value.init(tt);
      });
    }, Wt = (n) => {
      const o = n?.multiple_sizes === !0;
      s = {
        type: n?.product_type,
        multiple_sizes: o,
        size: n?.size ? n.size.split(" | ") : [],
        l: !o && n?.l ? parseFloat(n.l) : null,
        w: !o && n?.w ? parseFloat(n.w) : null,
        t: n?.t ?? null,
        price: n?.price ? parseFloat(n.price) : null,
        stock_name: n?.stock_sku || n.stock_name,
        stock_sku: n?.stock_sku || null
      }, s.multiple_sizes || (s.l || T("product 'length' attribute not available"), s.w || T("product 'width' attribute not available"));
    }, Kt = (n) => {
      w.value = U(window, ["smartcutConfig", "settings", "enable_formula"]) === !0 ? "formula" : "manual", C.value = U(window, ["smartcutConfig", "settings", "formula_url"]), z([`Input type: ${w.value}`]), c = {
        thousands_separator: n?.thousands_separator,
        decimal_separator: n?.decimal_separator,
        number_of_decimals: n?.number_of_decimals,
        currency_symbol: n?.currency_symbol,
        currency_position: n?.currency_position
      };
    }, Gt = () => {
      const n = {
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
      for (const [o, p] of Object.entries(n))
        f[o] = document.querySelector(p);
      if (!f.checkout)
        return T("checkout iframe not found");
      if (!f.quantity)
        return T("quantity field not found");
      if (!f.cart_button)
        return T("cart button not found");
      f.quantity.readOnly = !0, N();
    }, Jt = () => ({
      w1: e.stock_trim_x1 ?? 0,
      w2: e.stock_trim_x2 ?? 0,
      l1: e.stock_type === "linear" ? 0 : e.stock_trim_y1 ?? 0,
      l2: e.stock_type === "linear" ? 0 : e.stock_trim_y2 ?? 0
    }), X = (n = null, o = null, p = null, m = null, x = null) => {
      let $;
      if (x && typeof x == "object") {
        $ = [];
        for (const [P, B] of Object.entries(x))
          P !== "attribute_size" && P !== "attribute_thickness" && $.push(`${P.replace("attribute_", "")}: ${B}`);
        $ = $.join(" - ");
      }
      const O = {
        name: s.stock_name,
        code: s.stock_sku || void 0,
        l: n,
        w: o,
        t: p,
        grain: e.stock_grain,
        cost: parseFloat(m?.toString() || "0"),
        trim: Jt(),
        // Opt-in: a part matching the untrimmed sheet drops the stock trim so the
        // board ships whole. Off by default — with trim set, the usable size is
        // smaller than the raw sheet and ordering the raw size is not cuttable.
        allowExactFitShapes: e.allow_full_stock_orders === !0,
        notes: $
      };
      return new _e(O, e.numberFormat || "decimal");
    }, Xt = () => {
      if (s?.stock_name || T("product name not specified"), g.value = [], s.multiple_sizes)
        for (const n of s.size) {
          if (!at(n)) continue;
          const [o, p] = n.split("x"), m = X(
            parseFloat(o),
            parseFloat(p),
            s?.t,
            s.price
          );
          g.value.push(m);
        }
      else
        g.value.push(X(
          s.l,
          s.w,
          s?.t,
          s?.price
        ));
    }, At = (n, o) => {
      const p = n.split(".");
      return p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, o), p.join(".");
    }, D = (n = 0, o = "") => {
      if (!n)
        return o ? xt("0.00") : "0.00";
      typeof n == "string" && (n = parseFloat(n));
      const p = n.toFixed(c.number_of_decimals).replace(".", c.decimal_separator), m = At(p, c.thousands_separator);
      return o ? xt(m) : m;
    }, Zt = (n) => {
      if (n == null) return "";
      typeof n == "string" && (n = parseFloat(n));
      const p = n % 1 !== 0 ? c.number_of_decimals : 0, m = n.toFixed(p).replace(".", c.decimal_separator);
      return At(m, c.thousands_separator);
    }, xt = (n) => {
      switch (c.currency_position) {
        case "left":
          return `${c.currency_symbol}${n}`;
        case "right":
          return `${n}${c.currency_symbol}`;
        default:
          return `${c.currency_symbol}${n}`;
      }
    }, pt = (n, o) => We(U(b, [n]), o), te = (n) => {
      const o = n.metadata?.finishAreaByType ?? {};
      let p = 0;
      if (typeof o == "object") {
        for (let [m, x] of Object.entries(o)) {
          typeof x == "string" && (x = parseFloat(x));
          const $ = m.split("|"), O = pt("finish", $);
          if (O === null) continue;
          const P = Ee(parseFloat(O.toString()), Number(x));
          p += P;
        }
        if ("min_finish_charge" in e) {
          const m = parseFloat(e?.min_finish_charge);
          if (m > 0 && p > 0 && p < m)
            return m;
        }
      }
      return p;
    }, ee = (n) => {
      const o = n.metadata?.bandingLengthByType ?? {};
      let p = 0;
      if (typeof o == "object") {
        for (let [m, x] of Object.entries(o)) {
          typeof x == "string" && (x = parseFloat(x));
          const $ = m.split("|"), O = pt("banding", $);
          if (O === null) continue;
          const P = Ae(parseFloat(O.toString()), Number(x), e.unit_system === "imperial" ? "imperial" : "metric");
          p += P;
        }
        if ("min_banding_charge" in e) {
          const m = parseFloat(e?.min_banding_charge);
          if (m > 0 && p > 0 && p < m)
            return m;
        }
      }
      return p;
    }, ne = (n) => (i.holes ?? 0) * (n.metadata.numHoles ?? 0) + (i.corners ?? 0) * (n.metadata.numCorners ?? 0), Z = (n, o) => {
      n in f && f[n]?.style && (f[n].style.display = o);
    }, mt = (n, o) => {
      ot(n) ? S[n].value = o : T(`Attempting to set input but key '${n}' does not exist`);
    }, re = (n) => {
      if (ot(n))
        return S[n].value;
    }, ot = (n) => n in S && S[n] instanceof HTMLInputElement, Ft = () => {
      ft(1), N(), I();
      for (const n in S)
        n !== "smartcut-hardware-price" && mt(n, null);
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
    }, gt = (n) => {
      if (Pe(e, ["enable", n]) && U(e, ["enable", n]) === !1)
        return !1;
      const o = U(b, [n]);
      return !!(o && Object.values(o).length);
    }, Lt = () => e.enable_machining === !0, $t = () => !(e?.surcharge_type === "none" || !e?.surcharge || e.surcharge === "0.00"), ie = () => !!(e.pricing_strategy === "full_stock_plus_cut_length" || e.pricing_strategy === "full_stock_plus_num_parts" || e.pricing_strategy === "full_stock_plus_part_perimeter" || e.pricing_strategy === "part_area" || e.pricing_strategy === "roll_length" || $t() || gt("banding") || gt("finish") || Lt()), oe = (n) => {
      let o = n?.attributes?.attribute_size;
      return o || (o = s?.size), o;
    }, at = (n) => /\d+x\d+/.test(n), ae = () => {
      window.smartcutConfig.input_fields.forEach((n) => {
        const o = n.replaceAll("_", "-");
        S[o] = document.getElementById(o);
      });
    }, se = (n, o) => {
      Ft(), E.value = o, z(["variation selected", o.attributes]), g.value = [];
      const p = U(o, ["attributes", "attribute_thickness"]) ?? null;
      if (s.selected_thickness = p, d.value.forEach((m) => {
        m.t = J({ v: p });
      }), s.multiple_sizes) {
        const m = oe(o);
        if (z([`variation found with size: ${m} & thickness: ${p}`]), !m)
          return rt(!1), T("The size of this multiple size product could not be found");
        if (Array.isArray(m) ? M(v.value) : at(m) ? rt(!0, !0) : M(v.value), y?.length) {
          let x;
          const $ = p;
          let O = o.display_price;
          Array.isArray(m) ? x = m.map((P) => ({
            size: P,
            l: P.split("x")[0],
            w: P.split("x")[1],
            t: $,
            price: O
          })) : x = y.filter((P) => at(P?.attributes?.size) ? p === (P?.attributes?.thickness ?? null) : !1).map((P) => {
            const B = P?.attributes?.size.split("x")[0] ?? null, tt = P?.attributes?.size.split("x")[1] ?? null;
            let st = 0;
            return o.display_price || (st = y.find((q) => at(q.attributes?.size) && q.attributes?.thickness === P?.attributes?.thickness && q.attributes?.size === P?.attributes?.size && q.display_price > 0).display_price), z([
              `size attribute: '${P?.attributes?.size}'`,
              `price for thickness ${p}, dimensions: ${B}x${tt} is ${O}`
            ]), {
              size: P?.attributes?.size,
              l: B,
              w: tt,
              t: $,
              price: O || st
            };
          }), h.value === !0 && x.forEach((P) => {
            const B = X(
              P.l,
              P.w,
              P.t,
              P.price,
              o?.attributes
            );
            g.value.push(B);
          });
        }
      } else {
        if (!y.some((m) => "thickness" in m.attributes))
          g.value.push(X(
            s.l,
            s.w,
            p,
            o.display_price,
            o?.attributes
          ));
        else {
          const m = y.find((x) => x.attributes?.thickness === p);
          if (!m) return T(`variation not found for thickness ${p}`);
          g.value.push(X(
            s.l,
            s.w,
            p,
            m.price,
            o?.attributes
          ));
        }
        M(v.value);
      }
    }, ce = (n) => {
      if (!ot("smartcut-api-result")) return;
      const o = S["smartcut-api-result"].closest("form");
      if (!o) return;
      const p = JSON.stringify(n.apiResultV3), m = new Blob([p], { type: "application/json" }), x = new File([m], "api-result.json", { type: "application/json" }), $ = new DataTransfer();
      $.items.add(x);
      const O = o.querySelector('[name="smartcut_api_result"]');
      O instanceof HTMLInputElement && (O.files = $.files);
    }, le = async (n) => {
      const p = _n(Le, n, F.value, Zt).split(",")[1], m = new he();
      m.file("order-summary.pdf", p);
      const x = await m.generateAsync({ type: "blob" }), $ = new File([x], "order-summary.zip", { type: "application/zip" });
      if (!ot("smartcut-order-summary")) return;
      const O = S["smartcut-order-summary"].closest("form");
      if (!O) return;
      const P = new DataTransfer();
      P.items.add($);
      const B = O.querySelector('[name="smartcut_order_summary"]');
      B instanceof HTMLInputElement && (B.files = P.files);
    }, ue = async (n) => {
      Ft(), z(["result event received", n]);
      const o = await _(n);
      if (!o.success) {
        console.error(o.error);
        return;
      }
      const p = e.minimum_cut_to_size_price ?? 0, m = o.orderTotal ?? 0;
      if (p > 0 && m < p) {
        N(), a({
          message: Te("ecommerce.checkout.minimum_order_warning", {
            minimum: D(p),
            total: D(m)
          }),
          type: "warning"
        });
        return;
      }
      await le(n), n.apiResultV3 && ce(n);
    }, de = (n, o) => {
      N(), n && (F.value = Qe(n)), mt("smartcut-hardware-price", o ?? 0);
    };
    return Ne(() => {
      console.log("💥 Powered by https://smartcut.dev", window?.smartcutConfig?.version), z(["Launching WordPress checkout..."]), b.banding = U(window, ["smartcutConfig", "banding_data"]), b.finish = U(window, ["smartcutConfig", "finish_data"]), i = U(window, ["smartcutConfig", "machining_pricing"]), y = U(window, ["smartcutConfig", "variations"]), Gt(), ae(), Wt(window.smartcutConfig), Kt(window.smartcutConfig), Yt(), Xt(), [
        "div.quantity > input.plus",
        "div.quantity > input.minus",
        "div.quantity .qty-plus",
        "div.quantity .qty-minus"
      ].forEach((p) => {
        const m = document.querySelector(p);
        m && (m.style.display = "none");
      });
      const o = new CustomEvent("smartcut/ready");
      window.dispatchEvent(o), z(["Wordpress checkout ready"]);
    }), (n, o) => (ct(), It(Me, null, [
      yt(lt(u), { position: "top-left" }),
      k.value ? (ct(), It("div", hn, [
        o[0] || (o[0] = Re("div", null, "WP - developer information", -1)),
        yt(lt(l), {
          data: [g.value],
          paths: ["stock"]
        }, null, 8, ["data"]),
        yt(lt(l), {
          data: [g.value.map((p) => p.trim)],
          paths: ["stock trim"]
        }, null, 8, ["data"])
      ])) : kt("", !0),
      w.value === "formula" && C.value ? (ct(), jt(lt(r), {
        key: 1,
        ref: "configurator",
        "format-price": D,
        url: C.value,
        debug: k.value,
        onHardwareResult: de,
        onPanelResult: N
      }, null, 8, ["url", "debug"])) : kt("", !0),
      w.value === "manual" || w.value === "formula" && C.value ? (ct(), jt(Se, {
        key: 2,
        ref_key: "calculator",
        ref: j,
        readonly: w.value === "formula",
        "input-stock": L.value,
        "find-extras-price": pt,
        "format-price": D,
        "input-type": w.value,
        debug: k.value,
        onLog: z,
        onError: T,
        onInputsChanged: N,
        onValidationError: Dt,
        onResult: ue
      }, null, 8, ["readonly", "input-stock", "input-type", "debug"])) : kt("", !0)
    ], 64));
  }
});
export {
  An as default
};
