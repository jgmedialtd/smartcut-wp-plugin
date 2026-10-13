/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { s as ee, k as Ge, a2 as Dd, a3 as kn, x as F, U as ot, a0 as $r, a4 as Rd, I as _t, j as St, _ as Eo, l as Jt, M as ia, o as $, c as J, d as we, f as ht, u as _, i as $e, b as ue, t as ye, q as Va, w as va, n as Wt, F as Dt, e as fn, H as $d, a5 as Sn, p as pn, Q as mn, h as xn, z as fs, g as Qi, E as Ul, m as ct, r as Ba, A as jl, C as rn, D as Vd, a6 as yn, a1 as Bd, a7 as qd, O as Qn, Z as Ud, $ as jd, v as Wd, K as _n } from "./vendor-vue-D2NeXQ69.js";
import { Z as yt, a9 as rt, aa, ab as ps, ac as Yt, n as kt, ad as Hd, E as Zn, ae as Gd, I as lo, Q as Ca, af as Kd, ag as zd, ah as Oa, ai as Wl, aj as Hl, ak as Gl, al as Xd, am as Zd, an as Kl, ao as ea, ap as Xt, aq as Jd, ar as Yd, as as Qd, at as co, au as ri, av as ef, aw as Bs, ax as tf, ay as Jn, az as Vr, aA as Ci, N as xa, M as An, aB as Na, aC as Hn, aD as Br, T as nf, K as af, aE as zl, aF as qr, aG as Ur, X as he, a7 as Li, t as Wi, B as Za, aH as Ja, F as Ya, a2 as Qa, aI as jr, aJ as Wr, aK as Ao, aL as Xl, aM as sf, h as wt, aN as qs, z as Oo, aO as of, aP as Hr, aQ as rf, aR as lf, aS as cf, aT as uf, aU as df, aV as ff, aW as Zl, a as Gr, b as pf, aX as mf, aY as hf, W as La, a3 as gf, w as Ti, u as ei, y as Kr, U as bf, O as vf, aZ as A, a_ as yf, a$ as zr, b0 as Xr, b1 as Mo, b2 as Fo, b3 as uo, A as wf, c as Zr, b4 as kf, d as Sf, f as xf, b5 as If, b6 as Pf, b7 as Jl, b8 as Cf, b9 as Us, ba as Lf, a0 as Tf, bb as Yl, bc as Ef, bd as Af, be as Of, bf as Mf, bg as Ff, bh as Nf, bi as _f, bj as Df, bk as Rf, bl as $f, bm as fo, bn as Vf, bo as Bf, bp as qf, bq as Uf, br as jf, bs as Wf, bt as Hf, bu as Ma, bv as js, bw as Gf, bx as Jr, by as Yr, bz as Kf, bA as Ws, bB as zf, _ as Xf } from "./NestingShape-CPEuq32f.js";
import { o as T, n as p, q as K, h as l, i as Se, k as _e, D as He, I as Ei, G as un, l as Pe, j as Q, u as Xe, Q as Zf, y as ut, A as Jf, K as Fa, w as Yf, J as Qr, L as Qf, S as ep, T as el, U as tp, C as Ai, M as Hs, N as Gs, O as Ks, t as np, V as es } from "./vendor-DrV3OrSj.js";
import { s as zs, t as ts, l as Oi, d as ap } from "./i18n-Zhn6kJ6i.js";
import { g as ip, h as sp, s as op } from "./vendor-lodash-wbyiOdVF.js";
import { Icon as ns } from "./index-C9a6opAI.js";
import { t as ie, a as dn, i as rp } from "./i18n-PbSHxUgF.js";
import { o as No, f as _o, s as Do, b as Ro, d as lp } from "./vendor-floating-ui-D9lzk19Y.js";
import { _ as On } from "./Launch-BVPT4LZt.js";
import { F as Kt } from "./zod-error-map-BIGcA9-D.js";
import { b as po } from "./environment-Bzz1LHYH.js";
import "./vendor-i18next-uO-ujSfZ.js";
function tl(e, t) {
  return sp(e, t);
}
function Zt(e, t) {
  return ip(e, t);
}
function Xs(e, t, n) {
  op(e, t, n);
}
function nl(e, t = !1) {
  if (!yt(e) || typeof e != "object") return !1;
  const n = Object.values(e);
  return n.length === 0 ? !1 : t ? n.some((a) => yt(a) && a) : n.some((a) => yt(a));
}
function Ql(e) {
  const t = e?.parentId;
  if (t && t !== "clone" && !t.startsWith("clone.")) return t;
  const n = String(e?.autoId ?? ""), a = n.indexOf(".");
  return `auto:${a === -1 ? n : n.slice(0, a)}`;
}
function cp(e, t) {
  if (!e?.length) return [];
  const n = e.filter((i) => !i.added), a = {};
  return n.forEach((i) => {
    const s = ec(i.stock) || 1, r = Ql(i);
    if (a[r])
      a[r].count += s;
    else {
      const c = r.startsWith("auto:") ? r.slice(5) : r, d = (f) => f == null || f === "" || f === "clone" || String(f).startsWith("clone.") ? "" : String(f);
      a[r] = {}, a[r].count = s, a[r].id = c, a[r].autoId = i.autoId || "", a[r].name = d(i?.name) || d(i?.id) || c, a[r].l = i.l, a[r].w = i.w, a[r].t = i.t ?? null, a[r].material = i.material == null ? "" : String(i.material), a[r].rot = i.rot, a[r].orientationLock = i.orientationLock;
    }
  }), Object.values(a);
}
function ec(e, t = []) {
  if (!e) return 1;
  if (e?.stack?.number) return e.stack.number;
  if (e?.stack?.stock) {
    const n = typeof e.stack.stock == "string" ? e.stack.stock : e.stack.stock?.id;
    if (n && t.length > 0)
      return t.find((i) => i.id === n)?.stack?.number || 1;
  }
  return typeof e?.stack == "string" && t.find((a) => a.id === e.stack)?.stack?.number || 1;
}
function up() {
  const e = document.documentElement;
  return "requestFullscreen" in e || "webkitRequestFullscreen" in e || "mozRequestFullScreen" in e || "msRequestFullscreen" in e;
}
const tc = {
  /**
   * Model 0: Original behavior
   * - L column means larger dimension
   * - L and W order does not matter
   * - Orientation set by orientationLock
   */
  0: {
    name: "Original",
    lColumnMeaning: "Larger dimension (visual)",
    orientationBasedOnDimensions: !1,
    sidesLMatchShapeL: !1,
    affectedExtraTypes: [],
    calculateOrientationLock: () => "",
    defaultOrientationLock: () => ""
  },
  /**
   * Model 1: L = stock length dimension
   * - Orientation and banding controlled by L/W order
   * - Clicking orientation button allows free rotation
   */
  1: {
    name: "L = Stock Length",
    lColumnMeaning: "Stock length dimension",
    orientationBasedOnDimensions: !0,
    sidesLMatchShapeL: !0,
    affectedExtraTypes: ["banding", "planing"],
    calculateOrientationLock: (e, t, n) => t >= n ? e === "n" ? "l" : e === "y" ? "" : e : e === "n" ? "w" : e === "y" ? "" : e === "l" ? "w" : "l",
    defaultOrientationLock: () => ""
  },
  /**
   * Model 2: L = grain direction
   * - L field means direction of GRAIN
   * - Banding L values match L column values
   */
  2: {
    name: "L = Grain Direction",
    lColumnMeaning: "Grain direction",
    orientationBasedOnDimensions: !0,
    sidesLMatchShapeL: !0,
    affectedExtraTypes: ["banding", "planing"],
    calculateOrientationLock: (e, t, n) => e === "n" || e === "y" ? "" : t >= n ? e : e === "l" ? "w" : "l",
    defaultOrientationLock: (e) => e === "n" || e === "y" ? "" : "l"
  }
};
function dp(e) {
  return e !== 0 && e !== 1 && e !== 2 ? !1 : tc[e].sidesLMatchShapeL;
}
function fp(e) {
  return e !== 0 && e !== 1 && e !== 2 ? [] : tc[e].affectedExtraTypes;
}
function Hi(e = 0, t, n = null, a = null, i = null) {
  if (!rt(n) && !aa || a === "stock") return !1;
  let s, r;
  if (rt(n) ? s = n.orientationLock : aa(n) ? s = "l" : a === "shape" && (s = i), e === 0 || aa(n))
    switch (t) {
      case "n":
        r = s === "w" || i === "w";
        break;
      case "l":
      case "y":
        r = s === "w" || i === "w";
        break;
      case "w":
        r = s === "l" || i === "l";
        break;
      default:
        r = i === "w";
    }
  else if (e === 1)
    if (n) r = n.w > n.l;
    else return !1;
  else if (e === 2) {
    if (!n) return !1;
    switch (t) {
      case "n":
        r = n.w > n.l;
        break;
      case "y":
      case "l":
        r = n.w > n.l;
        break;
      case "w":
        r = n.l >= n.w;
        break;
      default:
        r = !1;
    }
  }
  return r;
}
function pp(e, t, n = null, a = null, i = null) {
  if (!rt(n) || a === "shape") return !1;
  let s;
  return e === 0 || e === 1 || e === 2 ? Hi(e, t, n, a, i) ? "cc" : !1 : s;
}
function mp(e, t, n, a) {
  switch (e) {
    case 0:
      return "";
    // Model 0 uses current orientation from shape
    case 1:
      return t === "y" || t === "n" ? n >= a ? "l" : "w" : n >= a ? t : t === "l" ? "w" : "l";
    case 2:
      return n >= a ? "l" : "w";
    default:
      return "";
  }
}
function hp(e, t = "cc") {
  if (!e) return e;
  const n = {
    l1: "w2",
    l2: "w1",
    w1: "l1",
    w2: "l2"
  }, a = {
    x1: "y1",
    x2: "y2",
    y1: "x2",
    y2: "x1"
  }, i = {
    a: "d",
    // bottom left -> bottom right
    b: "a",
    // top left -> bottom left
    c: "b",
    // top right -> top left
    d: "c"
    // bottom right -> top right
  }, s = {}, c = Object.keys(e).some((d) => ["x1", "x2", "y1", "y2"].includes(d)) ? a : n;
  if (t === "cc") {
    for (const [d, f] of Object.entries(c))
      d in e && (s[f] = e[d]);
    for (const [d, f] of Object.entries(i))
      d in e && (s[f] = e[d]);
  } else {
    for (const [d, f] of Object.entries(c))
      f in e && (s[d] = e[f]);
    for (const [d, f] of Object.entries(i))
      f in e && (s[d] = e[f]);
  }
  return s;
}
function zk(e, t, n = "metric") {
  return t / (n === "imperial" ? 12 : 1e3) * e;
}
function Xk(e, t) {
  return t / 1e6 * e;
}
const ai = [
  "#03171d",
  // near-black teal
  "#073b4c",
  // deep teal
  "#118ab2",
  // cyan
  "#ef476f",
  // rose
  "#ffd166",
  // amber
  "#06d6a0",
  // mint
  "#7048e8",
  // violet
  "#f77f00",
  // orange
  "#2b8a3e",
  // forest
  "#d6336c",
  // magenta
  "#4263eb",
  // indigo
  "#a61e4d",
  // wine
  "#0ca678",
  // jade
  "#c2410c",
  // rust
  "#5f3dc4",
  // grape
  "#1098ad"
  // teal-bright
];
function nc(e) {
  const t = (Math.trunc(e) % ai.length + ai.length) % ai.length;
  return ai[t];
}
const Ta = T({
  id: l(),
  name: l().max(200).default(""),
  colorIndex: p().int().min(0).default(0),
  grain: ps,
  thicknesses: K(p().positive()).default([]),
  cost: p().nonnegative().optional(),
  saw: Yt.optional()
}), $o = Se(l(), T({
  sheet: p().int().min(1),
  of: p().int().min(1),
  /** autoId of the sheet-1 (parent-board) part cut at the same position of the stack — the
   *  pattern part this part is one layer of. Equal to the key on sheet 1. Absent on results
   *  written before it was recorded; `shared/stacks/stack-sheets.ts` then pairs by position. */
  position: l().optional()
}));
function gp(e) {
  if (e == null) return {};
  const t = $o.safeParse(e);
  if (t.success) return { stackSheets: t.data };
  const n = t.error.issues[0];
  return { issue: `stackSheets ignored — ${n ? `${n.path.join(".") || "(root)"}: ${n.message}` : "invalid"}` };
}
const bp = T({
  kind: _e(["stack-incomplete", "stack-orphan", "stack-sheets-invalid"]),
  /** The board's autoId, when the defect sits on one board. */
  stockId: l().optional(),
  /** The part's autoId, when the defect is one part. */
  partId: l().optional(),
  message: l()
});
function ac(e) {
  return {
    entities: /* @__PURE__ */ new Map(),
    stockList: [],
    shapeList: [],
    ...e
  };
}
function Gi(e, t) {
  if (Array.isArray(t))
    for (const n of t)
      n && typeof n == "object" && (n.autoId && e.entities.set(n.autoId, n), n.id && n.id !== n.autoId && e.entities.set(n.id, n));
}
function vp(e, t) {
  if (t) {
    if (t && typeof t == "object" && typeof t.getType == "function")
      return t;
    if (typeof t == "string")
      return e.entities.get(t);
    if (t && typeof t == "object" && t.autoId)
      return e.entities.get(t.autoId);
  }
}
function mo(e, t) {
  if (!e || typeof e != "object") return e;
  if (Array.isArray(e))
    return e.map((a) => mo(a, t));
  if (typeof e.getType == "function")
    return e;
  if (e.__ref && (e.id || e.autoId)) {
    const a = e.autoId || e.id;
    return vp(t, a) || e;
  }
  const n = { ...e };
  for (const a in n)
    Object.prototype.hasOwnProperty.call(n, a) && (n[a] = mo(n[a], t));
  return n;
}
function Vo(e, t, n) {
  if (e == null || e && typeof e == "object" && typeof e.getType == "function")
    return e;
  if (Array.isArray(e))
    return e.every((c) => c && typeof c == "object" && typeof c.getType == "function") ? e : e.map((c) => Vo(c, t));
  if (!e || typeof e != "object" || !e.__entityType && !e.__ref && !e.type)
    return e;
  const a = e.__entityType;
  t?.preventAutoRotation && a && (a === Zn.Rectangle || a === Zn.Placeable || a === Zn.Container || a === Zn.Shape || a === Zn.Group || a === Zn.Offcut || a === Zn.Stock || a === Zn.Segment) && (e.preventAutoRotation = !0), t && (e.__context = t);
  const i = e.__ref || a, s = Hd();
  if (i && s.has(i)) {
    const r = s.get(i), { __ref: c, __entityType: d, __context: f, ...h } = e, b = new r(h);
    return b.issues && Array.isArray(b.issues) && (b.issues = b.issues.map((P) => P instanceof kt ? P : kt.fromData(P, b))), b.warnings && Array.isArray(b.warnings) && (b.warnings = b.warnings.map((P) => P instanceof kt ? P : kt.fromData(P, b))), b;
  }
  return delete e.__context, e;
}
function ta(e, t) {
  if (t || (t = ac()), Array.isArray(e)) {
    const i = [];
    for (const s of e) {
      const r = ta(s, t);
      i.push(r), r && typeof r == "object" && (r.autoId || r.id) && Gi(t, [r]);
    }
    return i;
  }
  if (e && typeof e == "object" && typeof e.getType == "function")
    return (e.autoId || e.id) && Gi(t, [e]), e;
  const n = mo(e, t), a = Vo(n, t);
  return a && typeof a == "object" && (a.autoId || a.id) && Gi(t, [a]), a;
}
function yp(e, t) {
  const n = ac(t), a = e?.saw ? ta(e.saw, n) : void 0;
  a && Gi(n, [a]);
  const i = e?.stockList ? ta(e.stockList, n) : [];
  i.length > 0 && (n.stockList = i);
  const s = Array.isArray(e?.shapeList) ? e.shapeList.map((v) => !v || typeof v != "object" ? v : (v.added === !0 || typeof v.x == "number" && typeof v.y == "number") && v.preventAutoRotation !== !0 ? { ...v, preventAutoRotation: !0 } : v) : e?.shapeList, r = s ? ta(s, n) : [];
  r.length > 0 && (n.shapeList = r);
  const c = e?.cutList ? ta(e.cutList, n) : [], d = e?.segmentList ? ta(e.segmentList, n) : [];
  d.length > 0 && (n.segmentList = d);
  const f = e?.offcuts ? ta(e.offcuts, n) : [], h = Array.isArray(e?.stackedShapes) && e.stackedShapes.length ? ta(e.stackedShapes.map((v) => {
    if (!v || typeof v != "object") return v;
    const R = "preventAutoRotation" in v && v.preventAutoRotation === !0;
    return { __entityType: "shape", ...v, ...R ? {} : { preventAutoRotation: !0 } };
  }), n) : [], { stackSheets: b, issue: P } = gp(e?.stackSheets);
  return {
    saw: a,
    stockList: i,
    shapeList: r,
    cutList: c,
    segmentList: d,
    offcuts: f,
    stackedShapes: h,
    stackSheets: b,
    ...P ? { stackSheetsIssue: P } : {},
    context: n
  };
}
function wp(e, t = []) {
  if (!e?.length) return [];
  const n = e.map((a) => a && typeof a.getType == "function" ? a : Vo(a)).filter((a) => a instanceof lo);
  return t.length && ic(n, t), n;
}
function ic(e = [], t = []) {
  if (!e.length) return;
  const n = (a) => t.some((i) => i.autoId === a);
  e.forEach((a) => {
    a.shapeIds = (a.shapeIds ?? []).filter((i) => n(i)), a.positions?.length && (a.positions = a.positions.filter((i) => n(i.autoId)));
  });
}
function kp(e) {
  const t = {};
  return e.forEach((n) => {
    n.shapeIds.forEach((a) => {
      const i = n.q || 1;
      t[a] ? t[a] += i : t[a] = i;
    });
  }), t;
}
function Sp(e, t, n = !0) {
  const a = kp(e), i = [];
  for (const s in a) {
    const r = a[s], c = t.findIndex((h) => h.autoId === s), d = t[c], f = Gd({
      item: null,
      // No specific item context for this validation
      index: c >= 0 ? c : 0,
      shapeId: s,
      requiredQuantity: r,
      availableQuantity: Number(d?.q ?? 0),
      shapeName: d?.name,
      shapeIndex: c >= 0 ? c : void 0
    });
    i.push(...f);
  }
  return n && e.forEach((s) => {
    const r = s.validateWithShapes(t);
    r?.length && i.push(...r);
  }), i;
}
function xp(e, t) {
  return e.map((n) => {
    const { grain: a, ...i } = n, s = new Ca(i, t);
    return a && (s.grain = a), s;
  });
}
const sc = 0.08;
function Zk(e, t) {
  const n = e.saw ?? null;
  return {
    ...Ip(e),
    saw: n ?? t ?? null,
    sawIsInherited: !n
  };
}
function Ip(e) {
  return {
    id: e.id,
    name: e.name,
    colorIndex: e.colorIndex,
    colorHex: nc(e.colorIndex),
    grain: e.grain,
    thicknesses: [...e.thicknesses],
    cost: e.cost,
    hasOwnSaw: !!e.saw,
    stockType: e.saw?.stockType ?? null,
    isNesting: e.saw?.cutType === "nesting"
  };
}
function Pp(e) {
  return Kd(e);
}
let Ki = null;
if (po())
  try {
    Ki = require("~/helpers/applicationSettings").applicationSettings;
  } catch (e) {
    console.error("[useCrossPlatformStorage] Failed to load ApplicationSettings:", e);
  }
const Cp = 400;
function al(e, t) {
  let n = null, a = null;
  const i = () => {
    n !== null && (clearTimeout(n), n = null);
  };
  a = Ge(e, (r) => {
    t(r), a?.pause(), i(), n = setTimeout(() => {
      n = null, a?.resume();
    }, Cp);
  }, { deep: !0 });
  const s = () => {
    i(), a?.resume();
  };
  typeof document < "u" && (document.addEventListener("visibilitychange", s), window.addEventListener("pagehide", s)), Dd(() => {
    i(), typeof document < "u" && (document.removeEventListener("visibilitychange", s), window.removeEventListener("pagehide", s));
  }, !0);
}
function ba(e, t, n = {}) {
  const {
    serializer: a = {
      read: (s) => {
        try {
          return JSON.parse(s);
        } catch {
          return s;
        }
      },
      write: (s) => JSON.stringify(s)
    }
  } = n;
  if (!po()) {
    const r = ee((() => {
      try {
        if (typeof window < "u" && window.localStorage) {
          const c = localStorage.getItem(e);
          if (c)
            return a.read(c);
        }
      } catch (c) {
        console.error("[useCrossPlatformStorage] Failed to load", e, "from localStorage:", c);
      }
      return t;
    })());
    return al(r, (c) => {
      try {
        if (typeof window < "u" && window.localStorage) {
          const d = a.write(c);
          localStorage.setItem(e, d);
        }
      } catch (d) {
        console.error("[useCrossPlatformStorage] Failed to save", e, "to localStorage:", d);
      }
    }), r;
  }
  if (po()) {
    if (!Ki)
      return console.error("[useCrossPlatformStorage] ApplicationSettings not available! Using in-memory fallback."), ee(t);
    const r = ee((() => {
      try {
        const c = Ki.getString(e);
        if (c)
          return a.read(c);
      } catch (c) {
        console.error("[useCrossPlatformStorage] Failed to load", e, "from ApplicationSettings:", c);
      }
      return t;
    })());
    return al(r, (c) => {
      try {
        const d = a.write(c);
        Ki.setString(e, d);
      } catch (d) {
        console.error("[useCrossPlatformStorage] Failed to save", e, "to ApplicationSettings:", d);
      }
    }), r;
  }
  return console.warn("[useCrossPlatformStorage] No storage available for key", e, "- using in-memory fallback"), ee(t);
}
function Zs(e) {
  if (typeof e != "string" || !e || !(e.startsWith("errors.") || e.startsWith("fields.") || e.startsWith("extras.") || e.startsWith("woodwork.") || e.startsWith("validation."))) return e;
  const n = ts(e);
  return n && n !== e ? n : e;
}
function Lp() {
  const e = Date.now(), t = Math.random().toString(36).substring(2, 15), n = Math.random().toString(36).substring(2, 15);
  return `${e.toString(36)}-${t}-${n}`;
}
const Yn = ee([]), Tp = 6;
function ms() {
  const e = ({
    message: n,
    type: a = "info",
    additional: i = [],
    options: s = {},
    action: r = () => {
    }
  }) => {
    Array.isArray(i) || (console.warn("addNotice - additional must be an array"), i = []);
    const c = {
      id: Lp(),
      message: zs(Zs(n)),
      additional: i.length > 5 ? i.slice(0, 5).map((f) => zs(Zs(f))).join("<br>") + "<br>..." : i.slice(0, 5).map((f) => zs(Zs(f))).join("<br>"),
      type: a,
      persistent: s.persistent || !1,
      timestamp: /* @__PURE__ */ new Date(),
      action: r
    }, d = s.maxNotices ?? Tp;
    if (Yn.value.length >= d) {
      const f = Yn.value.findIndex((h) => !h.persistent);
      if (f !== -1)
        Yn.value.splice(f, 1);
      else if (!c.persistent)
        return console.warn("Cannot add new notice: maximum limit reached and all existing notices are persistent"), c.id;
    }
    return Yn.value.push(c), !c.persistent && s.timeout !== 0 && setTimeout(() => t(c.id), s.timeout || 6e3), c.id;
  }, t = (n) => {
    Yn.value.findIndex((i) => i.id === n) !== -1 && (Yn.value = Yn.value.filter((i) => i.id !== n));
  };
  return {
    notices: Yn,
    addNotice: e,
    dismissNotice: t
  };
}
const Bo = ba("cle-extras-config", {}), ho = (e, t) => {
  Bo.value[e] = t;
}, $n = (e) => Bo.value[e] || null, Ep = () => Bo.value;
let il = !1;
const Ap = () => {
  il || (zd({
    getExtrasConfig: $n,
    getAllExtrasConfigs: Ep,
    setExtrasConfig: ho
  }), il = !0);
}, Op = (e, t) => {
  const n = $n(e);
  if (!n || !n.options || n.options.length === 0)
    return { cleanedCount: 0, invalidOptions: [] };
  const a = n.options[0], i = Array.isArray(a) && typeof a[0] == "string" ? a : [];
  if (i.length === 0)
    return { cleanedCount: 0, invalidOptions: [] };
  const s = (d) => n.options.length > 1 ? d.includes("|") ? n.pricing && Object.keys(n.pricing).length > 0 ? Object.prototype.hasOwnProperty.call(n.pricing, d) ? !0 : Object.keys(n.pricing).some((b) => b.startsWith(d + "|") || b === d) : d.split("|").every((h, b) => {
    if (b >= n.options.length) return !1;
    const P = n.options[b];
    return Array.isArray(P) && typeof P[0] == "string" && P.includes(h);
  }) : n.options.some((f) => Array.isArray(f) && typeof f[0] == "string" && f.includes(d)) : i.includes(d), r = /* @__PURE__ */ new Set();
  let c = 0;
  return t.forEach((d) => {
    if (!d.extras?.[e]) return;
    const f = d.extras[e].sides || {};
    Object.entries(f).forEach(([b, P]) => {
      typeof P == "string" && P && !s(P) && (r.add(P), f[b] = "", c++);
    });
    const h = d.extras[e].faces || {};
    Object.entries(h).forEach(([b, P]) => {
      typeof P == "string" && P && !s(P) && (r.add(P), h[b] = "", c++);
    });
  }), {
    cleanedCount: c,
    invalidOptions: Array.from(r)
  };
}, Mp = (e) => {
  const {
    customNames: t,
    usedNames: n,
    allowCustomNames: a,
    getSelectOptions: i,
    onCustomNameAdded: s,
    onCustomNameDeleted: r
  } = e, c = ee(""), d = F(() => a && c.value?.trim()), f = F(() => !a || !t.value || t.value.length === 0 || t.value.length === 1 && t.value[0] === !0 ? !0 : t.value.filter((R) => typeof R == "string").every((R) => n.value.includes(R))), h = F(() => {
    const v = [];
    if (a && t.value && t.value.length > 0) {
      if (t.value.length === 1 && t.value[0] === !0)
        return v;
      const G = [...t.value.filter((U) => typeof U == "string")].sort(), le = new Set(n.value ?? []), M = G.filter((U) => !le.has(U));
      v.push({
        id: "delete-header",
        type: "group",
        label: ie("ecommerce.extras.delete_type")
      }), M.length > 1 && v.push({
        id: "delete-all-custom-names",
        label: ie("actions.delete_all"),
        icon: ["fass", "trash"],
        class: "del"
      }), G.forEach((U) => {
        const Y = le.has(U);
        v.push({
          id: `delete-${U}`,
          // tData, not t: `name` is user-authored and must not be HTML-escaped.
          label: Y ? dn("ecommerce.extras.type_in_use", { name: U }) : dn("ecommerce.extras.delete_named", { name: U }),
          icon: ["fass", "trash"],
          class: "del",
          disabled: Y
        });
      });
    }
    return v;
  }), b = () => {
    const v = c.value?.trim();
    if (!v) return;
    if (i("", 0).map((G) => G.value).includes(v)) {
      c.value = "";
      return;
    }
    s(v), c.value = "";
  }, P = (v) => {
    const R = v.item || v;
    if (R.id === "delete-all-custom-names") {
      t.value.filter((G) => typeof G == "string").filter((G) => !(n.value?.includes(G) ?? !1)).forEach((G) => r(G));
      return;
    }
    if (R.id?.startsWith("delete-")) {
      const G = R.id.replace("delete-", "");
      if (n.value?.includes(G)) {
        console.warn(`Cannot delete ${e.extraType} type "${G}" - it is currently in use`);
        return;
      }
      r(G);
    }
  };
  return {
    newCustomName: c,
    canAddCustomName: kn(d),
    isActionMenuDisabled: kn(f),
    customNameActions: h,
    handleAddCustomName: b,
    handleCustomNameAction: P
  };
}, Fp = (e) => {
  const {
    extraType: t,
    labels: n,
    shapeIndex: a,
    enablePricing: i,
    shouldShowAll: s,
    locations: r,
    locationGroups: c = ee([]),
    shape: d = ee(null),
    orientationModel: f = 0,
    getInputType: h,
    getInputConfig: b,
    getAllInputConfig: P,
    getInputConfigForLocation: v,
    canDelete: R,
    getLocationLabel: G,
    shouldShowDeleteButton: le
  } = e, M = F(() => {
    const S = [], B = c.value && c.value.length > 0, q = /* @__PURE__ */ new Set();
    if (B && c.value.forEach((W) => {
      W.hideIndividualLocations && W.locations.forEach((ce) => q.add(ce));
    }), B && c.value.forEach((W) => S.push(W.id)), !B && s.value && S.push("all"), r.value && r.value.length > 0)
      S.push(...r.value.filter((W) => W !== "all" && !q.has(W)));
    else {
      const W = Oa(t), ce = Wl(t), De = Hl(t), je = Gl(t);
      !B && (ce && De && je) && (Xd(t).length > 0 && S.push("faces"), Zd(t).length > 0 && S.push("sides")), S.push(...W.filter((gt) => !q.has(gt)));
    }
    let E = Array.from(new Set(S));
    if ((f === 1 || f === 2) && d.value && d.value.w > d.value.l) {
      const W = ["side.l1", "side.l2", "side.w1", "side.w2"], ce = E.map((De, je) => ({ loc: De, i: je })).filter((De) => W.includes(De.loc));
      if (ce.length > 0) {
        const De = ce[0].i, je = ce.filter((Ze) => Ze.loc.includes(".w")).sort((Ze, Je) => Ze.loc.localeCompare(Je.loc)), pt = ce.filter((Ze) => Ze.loc.includes(".l")).sort((Ze, Je) => Ze.loc.localeCompare(Je.loc)), gt = [...je.map((Ze) => Ze.loc), ...pt.map((Ze) => Ze.loc)];
        E = E.filter((Ze) => !W.includes(Ze)), E.splice(De, 0, ...gt);
      }
    }
    return E;
  }), U = F(() => `1fr${i ? " max-content" : ""}`), Y = (S, B) => `${t}-${S}-${n[B]}-${B}-${a}`, X = (S) => {
    const B = G(S);
    return `Delete ${t} for ${B}`;
  }, I = (S) => ({
    show: le(S),
    enabled: R(S),
    ariaLabel: X(S)
  }), C = (S, B) => h(S, B);
  return {
    renderLocations: kn(M),
    gridStyle: kn(U),
    getInputId: Y,
    getDeleteAriaLabel: X,
    getInputConfigForLocation: v,
    getDeleteConfig: I,
    getInputTypeForLocation: C,
    // Re-export the passed functions for consistency
    getInputType: h,
    getInputConfig: b,
    getAllInputConfig: P,
    canDelete: R,
    shouldShowDeleteButton: le,
    getLocationLabel: G
  };
}, sl = /* @__PURE__ */ new Set(), Np = {
  banding: "stockFilter.banding",
  finish: "stockFilter.finishOption",
  planing: "stockFilter.planing",
  machining: "stockFilter.machining"
}, li = (e) => {
  const t = Np[e];
  return t ? ie(t) : Kl(e);
}, _p = (e) => {
  Ap();
  const {
    shape: t,
    extraType: n,
    allOptions: a,
    labels: i,
    userFriendlyFieldMap: s,
    allowCustomNames: r,
    customNames: c = ee([]),
    enablePricing: d = !1,
    pricing: f,
    displayNames: h,
    locations: b = ee([]),
    locationGroups: P = ee([]),
    orientationModel: v = 0,
    getAvailablePricingOptions: R,
    getPrice: G,
    findExtrasPrice: le,
    formatPrice: M
  } = e, U = F(() => $r(a) ? a.value : a), Y = F(() => $r(h) ? h.value : h), X = () => {
    const m = $n(n), w = U.value?.length ? U.value : m?.options || [], V = m?.labels || i;
    ea(t.value, n, w, V, c.value);
  };
  X(), Ge(
    () => t.value?.extras?.[n],
    (m) => {
      if (m) {
        const w = m?.sides || {}, V = m?.options?.sides || {};
        let z = !1;
        for (const [Z, ae] of Object.entries(w))
          if (typeof ae == "string" && ae !== "" && !V[Z]) {
            z = !0;
            break;
          }
        z && X();
      }
    },
    { immediate: !1 }
  );
  const I = F(() => $n(n)), C = F(() => {
    const m = U.value?.length ? U.value : I.value?.options || [];
    if (m.length > 1)
      return "multiple";
    const V = (m[0] || []).filter((me) => typeof me == "string"), z = (c.value || []).filter((me) => typeof me == "string"), ae = Array.from(/* @__PURE__ */ new Set([...V, ...z])).length;
    return ae === 0 ? "boolean" : ae === 1 ? "single" : "multiple";
  }), S = F(() => Oa(n)), B = F(() => b.value && b.value.length > 0 ? b.value.filter((m) => m !== "all" && m !== "faces" && m !== "sides") : S.value), q = F(() => B.value.filter((m) => ri(m) === "face")), E = F(() => B.value.filter((m) => ri(m) === "side")), W = F(() => Hl(n)), ce = F(() => Gl(n)), De = F(() => Wl(n)), je = () => {
    const m = U.value?.length ? U.value : I.value?.options;
    return !!m && m.length > 1;
  }, pt = (m, w, V) => {
    const { singleOption: z = Pn(), operation: Z } = V;
    switch (w) {
      case "boolean":
        return !!m;
      case "single":
        return z ? Z === "process" || Z === "set" ? m && z ? z : "" : m === z ? z : "" : !!m;
      case "multiple":
        return m || "";
      default:
        return m;
    }
  }, gt = (m, w, V) => pt(w, V, { operation: "process" }), Ze = (m, w, V, z, Z, ae) => {
    switch (ae) {
      case "boolean":
        Ci(m, w, V, z, !!Z);
        break;
      case "single": {
        const me = Pn();
        Ci(m, w, V, z, Z ? me : "");
        break;
      }
      case "multiple":
        Ci(m, w, V, z, Z || "");
        break;
    }
  }, Je = (m, w, V = {}) => {
    const z = V.singleOption || Pn();
    return V.allowCustomNames, pt(m, w, {
      operation: "get",
      singleOption: z
    });
  }, xt = (m, w, V, z) => {
    switch (z) {
      case "boolean":
        return !!m;
      case "single": {
        const Z = Pn();
        if (Z) {
          const ae = w.map((Ce) => Jn(t.value, n, Ce, V)), me = ae.every((Ce) => Ce === Z || Ce === !0), Ve = ae.every((Ce) => !Ce || Ce === "");
          return me ? Z : Ve ? "" : null;
        }
        return !!m;
      }
      case "multiple":
        return typeof m == "string" ? m : m || "";
      default:
        return m;
    }
  }, ge = (m, w, V, z = !1) => {
    if (z)
      m.forEach((Z) => fe(Z, w, V));
    else {
      const Z = i[w] || "", ae = gt(Z, V, C.value);
      m.forEach((me) => {
        Ze(t.value, n, me, Z, ae, C.value);
      });
    }
  }, ke = (m, w) => {
    if (je()) {
      const V = i[w] || "", z = m.map((Ve) => {
        const Ce = Jn(t.value, n, Ve, V);
        return Ce === !0 ? qt(w)[0] || "" : String(Ce || "");
      }), Z = z[0] || "";
      return z.every((Ve) => Ve === Z) ? Z : null;
    } else {
      const V = i[w] || "";
      if (C.value === "single") {
        const Z = Pn();
        if (Z) {
          const ae = m.map((Ce) => Jn(t.value, n, Ce, V)), me = ae.every((Ce) => Ce === Z || Ce === !0), Ve = ae.every((Ce) => !Ce || Ce === "");
          return me ? Z : Ve ? "" : null;
        }
      }
      const z = Vr(t.value, n, m, V, C.value);
      return C.value === "multiple" && z === !1 && m.every((ae) => {
        const me = Jn(t.value, n, ae, V, C.value);
        return me === "" || me === !1 || me === null || me === void 0;
      }) ? "" : z;
    }
  }, it = (m) => {
    const { location: w, locationType: V = "single", optionIndex: z, stateValue: Z, isAggregate: ae = !1 } = m, me = qt(z), Ve = ae && w !== void 0 && Xt(w), Ce = Ve && me.some((Be) => typeof Be == "string" && Be.endsWith(`|${w}`)), dt = Ve && (me.length <= 1 || Ce), Ke = ae ? bn(z, w && Xt(w) ? w : V) : bn(z, w), Qe = d && me.length > 1 && Ke.length === 0, It = (() => {
      if (!Qe || z === 0 || !w) return !1;
      for (let Be = 0; Be < z; Be++) {
        let Ht = null;
        if (Ve && typeof w == "string" ? Ht = At(w, Be) : ae ? w === "all" ? Ht = Ie(Be) : w === "faces" ? Ht = xe(Be) : w === "sides" && (Ht = Oe(Be)) : Ht = se(w, Be), !Ht) return !0;
      }
      return !1;
    })(), nn = !dt && me.length > 1 ? "select" : "checkbox";
    if (Qe && w && !It) {
      const Be = `${n}:${w}:${z}`;
      sl.has(Be) || (sl.add(Be), ms().addNotice({
        type: "warning",
        message: dn("ecommerce.extras.no_price_notice", {
          type: li(n),
          location: w
        })
      }));
    }
    const Lt = C.value === "multiple" && Ke.length === 1 && d && z > 0;
    if (Lt && Ke[0]) {
      if (ae) {
        let Be = [];
        V === "all" ? Be = B.value : V === "faces" ? Be = q.value : V === "sides" ? Be = E.value : w && Xt(w) && (Be = Ee(w)), Be.forEach((Ht) => {
          const Ut = se(Ht, z);
          (!Ut || Ut !== Ke[0]) && fe(Ht, z, Ke[0]);
        });
      } else if (w) {
        const Be = se(w, z);
        (!Be || Be !== Ke[0]) && fe(w, z, Ke[0]);
      }
    }
    let Mt = !1;
    const Le = $n(n);
    if (Le?.optionLocations && w && w !== "all" && nn === "checkbox" && me.length === 1) {
      const Be = Le.optionLocations[me[0]];
      Be && !Be.includes(w) && (Mt = !0);
    }
    const at = Qe || C.value === "multiple" && (Ke.length === 0 || Lt), Ln = Z !== void 0 ? Z : w ? se(w, z) : null, vt = nn === "select" ? oa(w || V, z) : void 0, mi = (Be) => (Y.value ?? I.value?.displayNames)?.[Be] || Be, vn = nn === "checkbox" ? dt ? m.customLabel : me.length === 1 ? mi(me[0]) : void 0 : void 0;
    let st, Tt;
    if (nn === "checkbox")
      if (dt && me.length > 1) {
        const Be = me.find((Ht) => Ht.endsWith(`|${w}`));
        Be && (st = Be, Tt = "");
      } else me.length === 1 && (st = me[0], Tt = "");
    return {
      inputType: nn,
      // Alias for backward compatibility
      type: nn,
      value: Ln,
      options: vt,
      disabled: at,
      hidden: Mt,
      label: vn,
      indeterminate: Ln === null && nn === "checkbox",
      trueValue: st,
      falseValue: Tt
    };
  }, We = (m, w, V) => it({
    locationType: m,
    optionIndex: w,
    stateValue: V,
    isAggregate: !0
  }), fe = (m, w, V) => {
    const z = i[w] || "";
    if (je()) {
      const Z = bt(m, w);
      let ae;
      if (Z === "checkbox") {
        const Ve = qt(w)[0];
        ae = V ? Ve : "";
      } else
        ae = V || "";
      Ci(t.value, n, m, z, ae);
    } else
      Ze(t.value, n, m, z, V, C.value);
  }, se = (m, w) => {
    const V = i[w] || "";
    if (je()) {
      const z = Jn(t.value, n, m, V);
      if (bt(m, w) === "checkbox") {
        const me = qt(w)[0];
        return z === !0 || z === me ? me : "";
      } else
        return z || "";
    } else {
      const z = Jn(t.value, n, m, V, C.value);
      return Je(z, C.value);
    }
  }, te = (m, w) => {
    ge(B.value, m, w, je());
  }, Ie = (m) => {
    if (je()) {
      const w = i[m] || "", V = B.value.map((ae) => {
        const me = Jn(t.value, n, ae, w);
        return me === !0 ? qt(m)[0] || "" : String(me || "");
      }), z = V[0] || "";
      return V.every((ae) => ae === z) ? z : null;
    } else {
      const w = i[m] || "", V = Vr(t.value, n, B.value, w, C.value);
      return xt(V, B.value, w, C.value);
    }
  }, qe = () => {
    Bs(t.value, n, B.value, C.value), ot(t);
  }, oe = (m) => m === "faces" ? {
    locations: q.value,
    isSupported: W.value
  } : {
    locations: E.value,
    isSupported: ce.value
  }, be = (m, w, V) => {
    const { locations: z, isSupported: Z } = oe(m);
    Z && ge(z, w, V, je());
  }, Ue = (m, w) => {
    const { locations: V, isSupported: z } = oe(m);
    return z ? ke(V, w) : null;
  }, ze = (m) => {
    const { locations: w, isSupported: V } = oe(m);
    V && (Bs(t.value, n, w, C.value), ot(t));
  }, Rt = (m, w) => {
    const { isSupported: V } = oe(m);
    if (!V) return { type: "checkbox", value: !1 };
    const z = Ue(m, w);
    return We(m, w, z);
  }, $t = (m, w) => {
    be("faces", m, w);
  }, pe = (m, w) => {
    be("sides", m, w);
  }, xe = (m) => Ue("faces", m), Oe = (m) => Ue("sides", m), Ne = () => {
    ze("faces");
  }, Ye = () => {
    ze("sides");
  }, lt = (m) => P.value.find((w) => w.id === m), Ee = (m) => {
    const w = lt(m);
    return w ? w.locations.filter((V) => B.value.includes(V)) : [];
  }, Ae = (m, w, V) => {
    const z = Ee(m);
    z.length !== 0 && (z.forEach((Z) => fe(Z, w, V)), ot(t));
  }, At = (m, w) => {
    const V = Ee(m);
    if (V.length === 0) return null;
    if (!je()) {
      const ae = qt(w).find((me) => me.endsWith(`|${m}`));
      if (ae) {
        const me = i[w] || "", Ve = V.map((Ke) => Jn(t.value, n, Ke, me)), Ce = Ve.every((Ke) => Ke === ae), dt = Ve.some((Ke) => Ke === ae);
        return Ce ? ae : dt ? null : "";
      }
    }
    const z = ke(V, w);
    return !je() && (z === null || z === !1 || z === "") ? "" : z;
  }, Vt = (m) => {
    const w = Ee(m);
    w.length !== 0 && (Bs(t.value, n, w, C.value), ot(t));
  }, Ot = (m, w) => {
    const V = At(m, w), z = lt(m);
    return it({
      location: m,
      optionIndex: w,
      stateValue: V,
      isAggregate: !0,
      customLabel: z?.label
    });
  }, Vn = (m) => {
    tf(t.value, n, m, C.value), ot(t);
  }, sa = (m) => m === "all" ? B.value.some((w) => !!se(w, 0)) : m === "faces" && W.value ? q.value.some((w) => !!se(w, 0)) : m === "sides" && ce.value ? E.value.some((w) => !!se(w, 0)) : Xt(m) ? Ee(m).some((V) => !!se(V, 0)) : B.value.includes(m) ? !!se(m, 0) : !1, Kn = (m) => {
    if (m === "all") return ie("general.all");
    if (m === "faces") return `${ie("general.all")} ${ie("machining.face_other")}`;
    if (m === "sides") return `${ie("general.all")} ${ie("woodwork.edge_other")}`;
    if (Xt(m)) {
      const z = lt(m);
      if (z) return z.label;
    }
    if (m.startsWith("face.")) {
      const Z = `faces.${m.replace("face.", "")}`;
      return ie(Z);
    }
    if (m.startsWith("side.")) {
      const z = !!(t.value && t.value.w > t.value.l);
      return ie(ef(m, v, z));
    }
    const w = `fields.${m}`, V = ie(w);
    return V !== w ? V : s?.[m] ? s[m] : m;
  }, bt = (m, w) => C.value === "boolean" ? "checkbox" : qt(w).length > 1 ? "select" : "checkbox", Bn = (m, w) => it({
    location: m,
    optionIndex: w,
    isAggregate: !1
  }), Qt = (m) => {
    const w = Ie(m);
    return We("all", m, w);
  }, qn = (m) => Rt("faces", m), Mn = (m) => Rt("sides", m), Ct = (m, w) => m === "all" ? Qt(w) : m === "faces" ? qn(w) : m === "sides" ? Mn(w) : Xt(m) ? Ot(m, w) : Bn(m, w), bn = (m, w) => {
    const V = $n(n), Z = (U.value?.length ? U.value : V?.options || [])[m];
    if (!Z || Z[0] === !0)
      return [];
    const ae = w && typeof w == "string" && (w.startsWith("face.") || w.startsWith("side.")), me = w && typeof w == "string" && Xt(w), Ve = !ae && (w === "all" || w === "faces" || w === "sides" || me);
    if (Array.isArray(Z) && Z.length === 1 && typeof Z[0] == "string" && !(d && R && (ae || Ve) && m > 0))
      return Z;
    if (d && R && ae) {
      const Ke = [];
      if (m > 0)
        for (let Qe = 0; Qe < m; Qe++) {
          const It = se(w, Qe);
          if (typeof It == "string" && It)
            Ke.push(It);
          else if (typeof It == "boolean")
            Ke.push(It);
          else {
            const nn = $n(n), Lt = co(t.value, n, w);
            return Lt && typeof Lt == "object" && !Array.isArray(Lt) && Object.keys(Lt).length > 1 && nn?.options[m] ? nn.options[m] : [];
          }
        }
      return R(f, Ke, m);
    }
    if (d && R && Ve) {
      const Ke = [];
      if (m > 0)
        for (let Qe = 0; Qe < m; Qe++) {
          let It;
          if (w === "all" ? It = Ie(Qe) : w === "faces" ? It = xe(Qe) : w === "sides" ? It = Oe(Qe) : me && typeof w == "string" && (It = At(w, Qe)), typeof It == "string" && It)
            Ke.push(It);
          else if (typeof It == "boolean")
            Ke.push(It);
          else
            return [];
        }
      return R(f, Ke, m);
    }
    const Ce = Z, dt = r ? (c.value || []).filter((Ke) => typeof Ke == "string") : [];
    return [.../* @__PURE__ */ new Set([...Ce, ...dt])];
  }, oa = (m, w) => {
    const V = $n(n), Z = (U.value?.length ? U.value : V?.options)?.[w] || [], ae = r && c.value ? c.value.filter((Lt) => typeof Lt == "string") : [];
    let me = [.../* @__PURE__ */ new Set([...Z, ...ae])];
    V?.optionLocations && m && m !== "all" && (me = me.filter((Lt) => {
      const Mt = V.optionLocations[Lt];
      return Mt ? Mt.includes(m) : !0;
    }));
    const Ve = bn(w, m), Ce = new Set(Ve), dt = Y.value ?? V?.displayNames, Qe = typeof m == "string" && (m.startsWith("face.") || m.startsWith("side.")) ? se(m, w) : null, It = typeof Qe == "string" ? Qe : null;
    return me.filter((Lt) => Ce.has(Lt) || Lt === It).map((Lt) => ({
      value: Lt,
      label: dt?.[Lt] || Lt,
      disabled: !Ce.has(Lt)
    }));
  }, Pn = () => {
    const m = bn(0);
    return m.length === 1 ? m[0] : void 0;
  }, ya = (m) => {
    const w = bn(m);
    return w.length === 1 ? w[0] : void 0;
  }, qt = (m) => {
    const w = $n(n), V = U.value?.length ? U.value : w?.options;
    let z = [];
    if (V && V[m] && Array.isArray(V[m])) {
      const ae = V[m];
      Array.isArray(ae) && ae.every((me) => typeof me == "string") && (z = ae);
    }
    const Z = r && c.value ? c.value.filter((ae) => typeof ae == "string") : [];
    return [.../* @__PURE__ */ new Set([...z, ...Z])];
  }, ra = (m, w = 0) => {
    if (m === "all" || m === "faces" || m === "sides")
      return "";
    if (Xt(m)) {
      const z = lt(m);
      return z?.price !== void 0 && At(m, w) ? M ? M(z.price) : z.price.toString() : "";
    }
    if (!d || !G)
      return "";
    if (!B.value.includes(m))
      return "N/A";
    const V = G(t.value, n, m, le);
    return V ? M ? M(V) : V.toString() : "N/A";
  }, la = (m) => {
    if (!d || !G) return !1;
    if (typeof m == "string" && Xt(m)) {
      const w = lt(m);
      return typeof w?.price == "number" ? w.price : !1;
    }
    return G(t.value, n, m, le);
  }, ca = F(() => B.value.length > 1), Cn = F(() => S.value.length > 1), Bt = () => C.value === "multiple", Fn = () => {
    const m = 1 + U.value.length, w = C.value === "multiple", V = d, z = m + (w ? 1 : 0) + (V ? 1 : 0);
    return {
      columns: z,
      style: `repeat(${z}, max-content)`
    };
  }, en = (m) => m === "all" ? "all" : m === "faces" ? "faces" : m === "sides" ? "sides" : "individual", tn = (m) => ri(m), ve = (m) => {
    if (m === "all")
      return ca.value;
    if (Xt(m))
      return lt(m) ? Ee(m).length > 0 : !1;
    if (b.value && b.value.length > 0)
      return b.value.includes(m);
    const w = en(m);
    return w === "all" ? ca.value : w === "faces" || w === "sides" ? w === "faces" && W.value && q.value.length > 0 || w === "sides" && ce.value && E.value.length > 0 ? Cn.value : !1 : S.value.includes(m);
  }, Fe = (m) => {
    Qd(m, n, c);
  }, Ua = (m) => {
    Yd([t.value], n, m, i);
  }, ja = (m) => {
    Jd([t.value], n, m);
  }, L = (m, w, V) => {
    if (m === "all")
      te(w, V);
    else if (m === "faces")
      $t(w, V);
    else if (m === "sides")
      pe(w, V);
    else if (Xt(m)) {
      let Z = V;
      if (!je() && typeof V == "boolean") {
        const ae = qt(w), me = ae.find((Ve) => Ve.endsWith(`|${m}`));
        me ? Z = V ? me : "" : ae.length === 1 && (Z = V ? ae[0] : "");
      }
      if (!je() && Z) {
        const ae = Ee(m), me = new Set(ae);
        P.value && (P.value.forEach((Ve) => {
          Ve.id !== m && Ee(Ve.id).filter((Ke) => !me.has(Ke)).forEach((Ke) => {
            fe(Ke, w, "");
          });
        }), ot(t));
      }
      Ae(m, w, Z);
    } else
      fe(m, w, V), je() || ot(t);
    const z = i.length;
    for (let Z = w + 1; Z < z; Z++) {
      let ae;
      if (m === "all" ? ae = Ie(Z) : m === "faces" ? ae = xe(Z) : m === "sides" ? ae = Oe(Z) : Xt(m) ? ae = At(m, Z) : ae = se(m, Z), !ae)
        continue;
      const me = bn(Z, m);
      let Ve = !1;
      if (typeof ae == "string" ? Ve = me.includes(ae) : typeof ae == "boolean" && ae === !0 && (Ve = me.length > 0), !Ve) {
        const Ce = bt(m, Z) === "checkbox" ? !1 : "";
        m === "all" ? te(Z, Ce) : m === "faces" ? $t(Z, Ce) : m === "sides" ? pe(Z, Ce) : Xt(m) ? Ae(m, Z, Ce) : fe(m, Z, Ce);
      }
    }
  }, x = (m, w = !0) => w && !confirm(dn("ecommerce.extras.delete_confirm", {
    type: li(n),
    location: Kn(m)
  })) ? !1 : (m === "all" ? qe() : m === "faces" ? Ne() : m === "sides" ? Ye() : Xt(m) ? Vt(m) : Vn(m), !0), k = () => {
    const m = t.value[n], w = t.value[`${n}Options`];
    return !(!m || typeof m != "object" || !w || typeof w != "object" || W.value && (!("faces" in m) || !("faces" in w)) || ce.value && (!("sides" in m) || !("sides" in w)));
  }, D = () => {
    const m = [], w = t.value[n], V = t.value[`${n}Options`];
    return !w || typeof w != "object" ? m.push(`Missing or invalid ${n} property in shape`) : (W.value && !("faces" in w) && m.push(`Missing faces property in ${n}`), ce.value && !("sides" in w) && m.push(`Missing sides property in ${n}`)), !V || typeof V != "object" ? m.push(`Missing or invalid ${n}Options property in shape`) : (W.value && !("faces" in V) && m.push(`Missing faces property in ${n}Options`), ce.value && !("sides" in V) && m.push(`Missing sides property in ${n}Options`)), m;
  };
  return {
    // State - provide raw computed refs for other composables
    mode: C,
    // Raw computed ref (not readonly wrapped)
    allLocations: kn(B),
    faceLocations: kn(q),
    sideLocations: kn(E),
    shouldShowAll: ca,
    // Raw computed ref (not readonly wrapped)
    shouldShowGroupControls: kn(Cn),
    // Support flags
    supportsFaces: kn(W),
    supportsSides: kn(ce),
    supportsBoth: kn(De),
    // Core operations
    setValue: fe,
    getValue: se,
    setAll: te,
    getAll: Ie,
    getAllState: Ie,
    // Alias for backward compatibility
    deleteSingle: Vn,
    deleteAll: qe,
    canDelete: sa,
    // Group-specific operations
    setAllFaces: $t,
    setAllSides: pe,
    getAllFaces: xe,
    getAllSides: Oe,
    deleteAllFaces: Ne,
    deleteAllSides: Ye,
    // UI helpers
    getLocationLabel: Kn,
    getInputType: bt,
    getInputConfig: Bn,
    getAllInputConfig: Qt,
    getAllFacesInputConfig: qn,
    getAllSidesInputConfig: Mn,
    getInputConfigForLocation: Ct,
    getSelectOptions: oa,
    getSingleOptionLabel: ya,
    // Pricing
    getPriceDisplay: ra,
    getCalculatedPrice: la,
    // Layout & rendering
    shouldShowDeleteButton: Bt,
    getGridConfig: Fn,
    getLocationGroup: en,
    getLocationScope: tn,
    isLocationVisible: ve,
    // Options management
    getAvailableOptions: bn,
    getSingleAvailableOption: Pn,
    // Initialization & migration
    initialize: X,
    initializeExtra: X,
    // Alias for backward compatibility
    initializeCustomNames: Fe,
    migrateToSingle: Ua,
    migrateToBoolean: ja,
    // Event handlers
    handleInputChange: L,
    handleDelete: x,
    // Validation
    validateShape: k,
    getValidationErrors: D,
    // Debug helpers (development only)
    getDebugInfo: (m, w) => ({
      mode: C.value,
      location: m,
      optionIndex: w,
      value: B.value.includes(m) ? se(m, w) : "N/A",
      inputType: bt(m, w),
      canDelete: sa(m),
      allState: Ie(w),
      availableOptions: bn(w),
      locationGroup: en(m),
      config: I.value,
      supportsFaces: W.value,
      supportsSides: ce.value,
      supportsBoth: De.value,
      ...W.value && {
        allFacesState: xe(w)
      },
      ...ce.value && {
        allSidesState: Oe(w)
      },
      ...B.value.includes(m) && {
        locationScope: tn(m)
      }
    })
  };
};
function as(e) {
  return e.reduce((t, n) => {
    if (!n || n.multiEdit) return t;
    const a = Number(n.q);
    return !a || a <= 0 ? t : t + a;
  }, 0);
}
function go(e) {
  const t = {}, n = e, a = n.code;
  if (a === "invalid_type") {
    let i = "unknown";
    if ("input" in n)
      i = typeof n.input;
    else if ("received" in n) {
      const s = n.received;
      i = typeof s == "string" ? s : typeof s;
    }
    t.expected = n.expected, t.received = i;
  } else a === "too_small" ? (t.minimum = n.minimum, t.min = n.minimum, t.inclusive = n.inclusive) : a === "too_big" ? (t.maximum = n.maximum, t.max = n.maximum, t.inclusive = n.inclusive) : a === "invalid_string" && (t.validation = n.validation);
  {
    const i = n.path, s = Array.isArray(i) && i.length > 0 ? String(i[i.length - 1]) : "field";
    t.field = `fields.${s}`;
  }
  return t;
}
function ol(e) {
  return e.map((t) => {
    const n = t.path.length > 0 ? t.path.join(".") : "root", a = go(t), i = Wi(t.message, a);
    return `[${n}] ${i}`;
  });
}
function ti(e, t) {
  const n = e.safeParse(t);
  return {
    success: n.success,
    data: n.success ? n.data : void 0,
    errors: n.success ? void 0 : n.error.issues
  };
}
function Dp(e = {}) {
  try {
    let t = function(L) {
      if (!L || typeof L != "object") return L;
      const x = { ...L };
      if (delete x.issues, delete x.warnings, x.trim && typeof x.trim == "object") {
        const k = x.trim;
        ("x1" in k || "x2" in k || "y1" in k || "y2" in k) && (x.trim = {
          l1: k.y1 ?? k.l1 ?? 0,
          l2: k.y2 ?? k.l2 ?? 0,
          w1: k.x1 ?? k.w1 ?? 0,
          w2: k.x2 ?? k.w2 ?? 0
        });
      }
      if (x.extras?.banding?.sides && typeof x.extras.banding.sides == "object") {
        const k = x.extras.banding.sides;
        ("x1" in k || "x2" in k || "y1" in k || "y2" in k) && (x.extras.banding.sides = {
          l1: k.y1 ?? k.l1,
          l2: k.y2 ?? k.l2,
          w1: k.x1 ?? k.w1,
          w2: k.x2 ?? k.w2
        });
      }
      if (x.extras?.finish?.sides && typeof x.extras.finish.sides == "object") {
        const k = x.extras.finish.sides;
        ("x1" in k || "x2" in k || "y1" in k || "y2" in k) && (x.extras.finish.sides = {
          l1: k.y1 ?? k.l1,
          l2: k.y2 ?? k.l2,
          w1: k.x1 ?? k.w1,
          w2: k.x2 ?? k.w2
        });
      }
      if (x.extras?.planing?.sides && typeof x.extras.planing.sides == "object") {
        const k = x.extras.planing.sides;
        ("x1" in k || "x2" in k || "y1" in k || "y2" in k) && (x.extras.planing.sides = {
          l1: k.y1 ?? k.l1,
          l2: k.y2 ?? k.l2,
          w1: k.x1 ?? k.w1,
          w2: k.x2 ?? k.w2
        });
      }
      if (x.efficiencyOptions?.primaryCompression) {
        const k = x.efficiencyOptions.primaryCompression;
        k === "x" ? x.efficiencyOptions = {
          ...x.efficiencyOptions,
          primaryCompression: "l"
        } : k === "y" && (x.efficiencyOptions = {
          ...x.efficiencyOptions,
          primaryCompression: "w"
        });
      }
      for (const k in x)
        x[k] === null && delete x[k];
      return x;
    }, n = function(L, x) {
      if (!Array.isArray(L))
        return [];
      const k = [];
      for (let D = 0; D < L.length; D++) {
        const m = L[D], w = t(m);
        try {
          const V = {
            ...w,
            skipSchemaValidation: !0,
            // Skip Zod validation during construction
            isNew: !0
            // Treat restored shapes as new to avoid showing validation errors immediately
          };
          m.autoId && (V.autoId = m.autoId), delete V.issues, delete V.warnings;
          const z = new xa(V, x);
          k.push(z);
        } catch (V) {
          console.error(`Failed to create InputShape at index ${D}:`, V);
        }
      }
      return k;
    }, a = function(L, x) {
      if (!Array.isArray(L)) return [];
      const k = [];
      for (let D = 0; D < L.length; D++) {
        const m = L[D], w = t(m);
        try {
          const V = {
            ...w,
            skipSchemaValidation: !0,
            // Skip Zod validation during construction
            isNew: !0
            // Treat restored stock as new to avoid showing validation errors immediately
          };
          m.autoId && (V.autoId = m.autoId);
          const z = new Ca(V, x);
          k.push(z);
        } catch (V) {
          console.error(`Failed to create InputStock at index ${D}:`, V);
        }
      }
      return k;
    }, i = function(L) {
      const x = t(L), k = ti(Yt, x);
      if (k.success && k.data) {
        const D = {
          ...k.data,
          issues: [],
          warnings: []
        };
        return L?.autoId && (D.autoId = L.autoId), new An(D);
      } else
        return console.error("Failed to parse input saw:", k.errors), new An({});
    }, s = function(L, x) {
      return Array.isArray(L) ? x && x.length ? wp(L, x) : L.map((k) => new lo(k)).filter(Boolean) : [];
    }, r = function(L = {}) {
      try {
        const D = { ...He(
          (w) => {
            if (typeof w != "object" || w === null) return w;
            const V = { ...w };
            for (const z in V)
              V[z] === null && delete V[z];
            return V;
          },
          Na
        ).parse(L), isNew: !0 }, m = new xa(D, xt);
        return m.createId(ge.value.length), ge.value.push(m), m;
      } catch (x) {
        return x instanceof Ei && (console.error("Shape validation failed:", x.issues), I("part", "validation.invalid_shape_data", x.issues)), null;
      }
    }, c = function(L = {}) {
      try {
        const k = { ...Hn.parse(L), isNew: !0 }, D = new Ca(k, xt);
        return D.createId(ke.value.length), ke.value.push(D), D;
      } catch (x) {
        return x instanceof Ei && (console.error("Stock validation failed:", x.issues), I("stock", "validation.invalid_stock_data", x.issues)), null;
      }
    }, d = function(L) {
      try {
        const x = L.toData(), k = Na.parse(x);
        return new xa(k, xt);
      } catch (x) {
        return x instanceof Ei && (console.error("Shape clone validation failed:", x.issues), I("part", "validation.invalid_shape_clone", x.issues)), null;
      }
    }, f = function(L) {
      try {
        const x = L.toData(), k = Hn.parse(x);
        return new Ca(k, xt);
      } catch (x) {
        return x instanceof Ei && (console.error("Stock clone validation failed:", x.issues), I("stock", "validation.invalid_stock_clone", x.issues)), null;
      }
    }, h = function(L) {
      const x = ge.value.findIndex((D) => D.autoId === L);
      if (x === -1) return null;
      const k = d(ge.value[x]);
      return k ? (ge.value.splice(x + 1, 0, k), ge.value.forEach((D, m) => D.createId(m)), k) : null;
    }, b = function(L) {
      const x = ke.value.findIndex((D) => D.autoId === L);
      if (x === -1) return null;
      const k = f(ke.value[x]);
      return k ? (ke.value.splice(x + 1, 0, k), ke.value.forEach((D, m) => D.createId(m)), k) : null;
    }, P = function(L, x) {
      const k = ge.value.findIndex((V) => V.autoId === L);
      if (k === -1) return !1;
      const D = ge.value[k], m = { ...D.toData(), ...x }, w = ti(Na, m);
      if (w.success && w.data) {
        if (D.update(w.data), !D.isNew) {
          const V = Object.keys(x);
          D.validate({ fields: V, index: k });
        }
        return !0;
      } else {
        const V = w.errors ? ol(w.errors) : [];
        console.error("Shape update validation failed:", V);
        const z = w.errors || [], Z = Object.keys(x);
        for (let ae = D.issues.length - 1; ae >= 0; ae--)
          D.issues[ae].field.some((me) => Z.includes(me[0])) && D.issues.splice(ae, 1);
        for (const ae of z) {
          const me = go(ae), Ve = Array.isArray(ae.path) ? ae.path.map((Ce) => String(Ce)) : [];
          Ve.length > 0 && !Z.includes(Ve[0]) || new kt({
            item: D,
            category: ["part"],
            message: Br(ae),
            params: me,
            field: Ve.length > 0 ? [Ve] : []
          });
        }
        return !1;
      }
    }, v = function(L, x) {
      const k = ge.value.findIndex((m) => m.autoId === L);
      if (k === -1) return !1;
      const D = ge.value[k];
      return D.validate({ fields: [x], index: k }), D.issues.length === 0;
    }, R = function(L, x) {
      const k = ke.value.find((w) => w.autoId === L);
      if (!k) return !1;
      const D = { ...k.toData(), ...x }, m = ti(Hn, D);
      if (m.success && m.data)
        return k.update(m.data), k.isNew || X(), !0;
      {
        const w = m.errors ? ol(m.errors) : [];
        console.error("Stock update validation failed:", w);
        const V = m.errors || [], z = Object.keys(x);
        for (let Z = k.issues.length - 1; Z >= 0; Z--)
          k.issues[Z].field.some((ae) => z.includes(ae[0])) && k.issues.splice(Z, 1);
        for (const Z of V) {
          const ae = go(Z), me = Array.isArray(Z.path) ? Z.path.map((Ve) => String(Ve)) : [];
          me.length > 0 && !z.includes(me[0]) || new kt({
            item: k,
            category: ["stock"],
            message: Br(Z),
            params: ae,
            field: me.length > 0 ? [me] : []
          });
        }
        return ot(ke), !1;
      }
    }, G = function(L, x) {
      const k = ke.value.findIndex((m) => m.autoId === L);
      if (k === -1) return !1;
      const D = ke.value[k];
      return D.validate({ fields: [x], index: k }), ot(ke), D.issues.length === 0;
    }, le = function() {
      if (!We.value?.length) return !1;
      const L = We.value.reduce(
        (k, D) => k + (D.shapeIds?.length ?? 0),
        0
      );
      return ic(We.value, ge.value), We.value.reduce(
        (k, D) => k + (D.shapeIds?.length ?? 0),
        0
      ) < L;
    }, M = function(L) {
      if (ge.value.length === 1) return !1;
      const x = ge.value.findIndex((k) => k.autoId === L);
      return x === -1 ? !1 : (ge.value.splice(x, 1), le() && ms().addNotice({
        type: "info",
        message: ts("inputs.messages.part_removed_from_groups")
      }), !0);
    }, U = function(L) {
      if (ke.value.length === 1) return !1;
      const x = ke.value.findIndex((k) => k.autoId === L);
      return x === -1 ? !1 : (ke.value.splice(x, 1), !0);
    }, Y = function(L) {
      Ie.value = !0;
      const x = [];
      try {
        ge.value.forEach((D) => D.issues.length = 0);
        for (let D = 0; D < ge.value.length; D++) {
          const m = ge.value[D];
          if (m.isNew || m.multiEdit)
            continue;
          const w = m.validate({
            inputStockList: ke.value,
            index: D,
            stockType: L?.stockType ?? null,
            partTrim: 0,
            useInventory: !1,
            saw: L
          });
          x.push(...w);
        }
        ge.value.some((D) => Number(D.q) > 0) || new kt({
          category: ["part"],
          message: "errors.validation.no_parts",
          issues: x
        });
        const k = Number(L?.bladeWidth);
        if (Number.isFinite(k) && k > 0) {
          const D = ge.value.filter((m) => !m.multiEdit).map((m) => Math.min(Number(m.l), Number(m.w))).filter((m) => Number.isFinite(m) && m > 0).sort((m, w) => m - w);
          if (D.length) {
            const m = D[Math.floor(D.length / 2)];
            k / m > sc && new kt({
              category: ["saw"],
              type: "warning",
              message: "errors.validation.blade_width_units",
              params: { blade: k },
              issues: x
            });
          }
        }
      } finally {
        Ie.value = !1;
      }
      return te.value = x, x;
    }, X = function(L) {
      Ie.value = !0;
      const x = [];
      try {
        ke.value.forEach((k) => k.issues.length = 0);
        for (let k = 0; k < ke.value.length; k++) {
          const D = ke.value[k];
          if (D.multiEdit)
            continue;
          const m = D.validate({ saw: L }, k);
          x.push(...m);
        }
        ke.value.some((k) => Number(k.q) > 0 || k.autoAdd) || new kt({
          category: ["stock"],
          message: "errors.validation.no_stock",
          issues: x
        });
      } finally {
        Ie.value = !1;
      }
      return te.value = x, x;
    }, I = function(L, x, k) {
      new kt({
        category: [L],
        message: x,
        issues: te.value
      }), k && console.log("Validation details:", k);
    }, C = function() {
      te.value = [], ge.value.forEach((L) => L.issues.length = 0), ke.value.forEach((L) => L.issues.length = 0);
    }, S = function(L = {}) {
      const x = [], k = [], D = L.inputShapesOverride ?? ge.value;
      if (!D.length)
        return { shapeList: [], issues: [] };
      for (let m = 0; m < D.length; m++) {
        const w = D[m];
        if (!w.q) continue;
        w.createId(m), w.applyPartTrim(L.trim, L.stockType);
        const V = w.toShape();
        x.push(V), k.push(...V.issues);
      }
      return { shapeList: x, issues: k };
    }, B = function(L) {
      if (!ke.value.length)
        return { stockList: [], issues: [] };
      const x = [], k = [];
      for (let D = 0; D < ke.value.length; D++) {
        const m = ke.value[D];
        if (!m.q && !m.autoAdd) continue;
        m.createId(D), m.saw = L;
        const w = m.toStock();
        x.push(w), k.push(...w.issues);
      }
      return { stockList: x, issues: k };
    }, q = function(L, x = xt) {
      const k = {
        saw: { success: !1, failed: !1 },
        shapes: { success: 0, failed: 0 },
        stock: { success: 0, failed: 0 },
        groups: { success: 0, failed: 0 }
      };
      if (se.value = [], L.saw) {
        const D = ti(Yt, t(L.saw));
        if (D.success && D.data) {
          const m = { ...D.data };
          L.saw?.autoId && (m.autoId = L.saw.autoId), it.value = new An(m), k.saw.success = !0;
        } else
          console.error("Failed to parse input saw:", D.errors), k.saw.failed = !0;
      }
      if (L.shapes) {
        const D = n(L.shapes, x);
        k.shapes.success = D.length, k.shapes.failed = L.shapes.length - D.length, ge.value = D, te.value = te.value.filter(
          (m) => !m.category.includes("part")
        );
      }
      if (L.stock) {
        const D = a(L.stock, x);
        k.stock.success = D.length, k.stock.failed = L.stock.length - D.length, ke.value = D, te.value = te.value.filter(
          (m) => !m.category.includes("stock")
        );
      }
      if (L.groups) {
        const D = s(L.groups);
        k.groups.success = D.length, k.groups.failed = L.groups.length - D.length, We.value = D;
      }
      return L.extrasOptions && (fe.value = { ...L.extrasOptions }), L.materials && (se.value = L.materials.map((D) => Ta.safeParse(D)).filter((D) => D.success).map((D) => D.data)), k;
    }, E = function() {
      return {
        shapes: ge.value.map((L) => L.toData()),
        stock: ke.value.map((L) => L.toData()),
        inputUserGroups: We.value.map((L) => L.toData()),
        extrasOptions: fe.value,
        materials: se.value
      };
    }, W = function() {
      ge.value = [], ke.value = [], We.value = [], C();
    }, ce = function(L, x = {}) {
      const k = x.numberFormat ?? xt, D = (V, z) => (ge.value.forEach((Z, ae) => Z.createId(ae)), { created: V, failed: z });
      if (x.replace) {
        const V = q({ shapes: L }, k);
        return D([...ge.value], V.shapes.failed);
      }
      const m = [];
      let w = 0;
      for (const V of L) {
        const z = r(V);
        z ? m.push(z) : w++;
      }
      return D(m, w);
    }, De = function(L) {
      try {
        const x = (L.shapeIds ?? []).filter(Boolean);
        if (x.length < 2)
          return I("group", "validation.group_min_parts"), null;
        const k = new lo({
          q: L.q ?? 1,
          shapeIds: x,
          positions: L.positions ?? [],
          ...L.name ? { name: L.name } : {}
        }), D = k.validateWithShapes(ge.value).filter((m) => m.type === "error");
        return D.length ? (I("group", D[0].message), null) : (We.value = [...We.value, k], k);
      } catch (x) {
        return console.error("Group creation failed:", x), I("group", "validation.invalid_group_data"), null;
      }
    }, je = function(L, x) {
      if (!(!L || !x?.length)) {
        L.machining || (L.machining = new nf());
        for (const k of x)
          L.machining.addHole(new af({
            x: k.x,
            y: k.y,
            diameter: k.diameter,
            depth: void 0,
            face: 0,
            type: "regular",
            edge: null
          }));
      }
    }, pt = function(L, x = {}) {
      const k = x.replace ?? !1, D = x.numberFormat ?? xt, m = [...L.warnings];
      k || (ge.value = ge.value.filter((Ce) => Ce.l && Ce.w && Ce.q));
      let w = 0;
      for (const Ce of L.merges) {
        const dt = Ce.autoId ? ge.value.find((Ke) => Ke.autoId === Ce.autoId) : ge.value[Ce.index];
        if (!dt) {
          m.push("A matching part could not be found to merge into, so its quantity was not added.");
          continue;
        }
        dt.q = (Number(dt.q) || 0) + Ce.addQuantity, w++;
      }
      const V = L.shapes.map(({ machiningHoles: Ce, ...dt }) => dt), { created: z, failed: Z } = ce(V, { replace: k, numberFormat: D }), ae = z.length === L.shapes.length;
      ae ? L.shapes.forEach((Ce, dt) => je(z[dt], Ce.machiningHoles)) : L.shapes.some((Ce) => Ce.machiningHoles?.length) && m.push("Some parts could not be created, so their drilling was left off.");
      let me = [];
      L.stock.length && (me = xp(L.stock, D), k && (ke.value.length = 0), ke.value.push(...me));
      const Ve = [];
      if (ae)
        for (const Ce of L.groups) {
          const dt = Ce.members.map((Qe) => z[Qe.rowIndex]);
          if (dt.some((Qe) => !Qe)) continue;
          const Ke = De({
            name: Ce.name,
            q: Ce.q,
            shapeIds: dt.map((Qe) => Qe.autoId),
            positions: Ce.members.map((Qe, It) => ({
              autoId: dt[It].autoId,
              x: Qe.x,
              y: Qe.y
            }))
          });
          Ke ? Ve.push(Ke) : m.push(`Group "${Ce.name ?? ""}" could not be created, so its parts were imported ungrouped.`);
        }
      return ot(ge), ot(ke), { shapes: z, failed: Z, merged: w, stock: me, groups: Ve, warnings: m };
    }, gt = function(L) {
      const x = { ...it.value.toData(), ...L }, k = ti(Yt, x);
      return k.success && k.data ? (it.value.update(k.data), !0) : (console.error("InputSaw update validation failed:", k.errors), I("saw", "validation.invalid_saw_update", k.errors), !1);
    }, Ze = function() {
      it.value = new An({});
    }, Je = function() {
      const L = it.value.validate();
      return te.value = [...te.value.filter((x) => x.category?.[0] !== "saw"), ...L], L;
    };
    const { numberFormat: xt = "decimal" } = e, ge = ba("inputs/inputShapes", [], {
      serializer: {
        read: (L) => {
          if (!L) return [];
          let x;
          try {
            x = JSON.parse(L);
          } catch (k) {
            return console.error("Failed to parse input shapes JSON:", k), [];
          }
          return n(x, xt);
        },
        write: (L) => {
          const k = L.filter((m) => !m?.multiEdit).map((m) => m.toData());
          return JSON.stringify(k);
        }
      },
      listenToStorageChanges: !1
    }), ke = ba("inputs/inputStock", [], {
      serializer: {
        read: (L) => {
          if (!L) return [];
          let x;
          try {
            x = JSON.parse(L);
          } catch (D) {
            return console.error("  Failed to parse stock JSON:", D), [];
          }
          return a(x, xt);
        },
        write: (L) => {
          const k = L.filter((m) => !m?.multiEdit).map((m) => m.toData());
          return JSON.stringify(k);
        }
      },
      listenToStorageChanges: !1
    }), it = ba("inputs/inputSaw", new An({}), {
      serializer: {
        read: (L) => {
          if (!L) return new An({});
          try {
            const x = JSON.parse(L);
            return i(x);
          } catch (x) {
            return console.error("  Failed to parse saw JSON:", x), new An({});
          }
        },
        write: (L) => {
          if (!L)
            return JSON.stringify({});
          const x = L.toData();
          return JSON.stringify(x);
        }
      },
      listenToStorageChanges: !1
    }), We = ba("inputs/inputUserGroups", [], {
      serializer: {
        read: (L) => s(L ? JSON.parse(L) : []),
        write: (L) => JSON.stringify(L.map((x) => x.toData()))
      }
    }), fe = ba("inputs/extrasOptions", {
      banding: { options: [] },
      finish: { options: [] },
      planing: { options: [] }
    }, {
      serializer: {
        read: (L) => {
          if (!L) return { banding: { options: [] }, finish: { options: [] }, planing: { options: [] } };
          try {
            return JSON.parse(L);
          } catch {
            return { banding: { options: [] }, finish: { options: [] }, planing: { options: [] } };
          }
        },
        write: (L) => JSON.stringify(L)
      }
    }), se = ba("inputs/materials", [], {
      serializer: {
        read: (L) => {
          if (!L) return [];
          try {
            const x = JSON.parse(L);
            return Array.isArray(x) ? x.map((k) => Ta.safeParse(k)).filter((k) => k.success).map((k) => k.data) : [];
          } catch (x) {
            return console.error("Failed to parse materials JSON:", x), [];
          }
        },
        write: (L) => JSON.stringify(L)
      },
      listenToStorageChanges: !1
    }), te = ee([]), Ie = ee(!1);
    ge.value.length === 0 && (ge.value = [new xa({ isNew: !0 })]), ke.value.length === 0 && (ke.value = [new Ca({ isNew: !0 })]);
    const qe = F(() => as(ge.value)), oe = F(() => as(ke.value)), be = F(() => ge.value.reduce((L, x) => x?.multiEdit ? L : L + 1, 0)), Ue = F(() => ke.value.reduce((L, x) => x?.multiEdit ? L : L + 1, 0)), ze = F(() => te.value.length > 0), Rt = () => [
      {
        name: "banding",
        type: "object",
        label: "fields.banding",
        fieldMap: "banding",
        w: "32px",
        required: !1
      },
      {
        name: "finish",
        type: "object",
        label: "fields.finish",
        fieldMap: "finish",
        w: "32px",
        required: !1
      },
      {
        name: "planing",
        type: "object",
        label: "fields.planing",
        fieldMap: "planing",
        w: "32px",
        required: !1
      },
      {
        name: "machining",
        type: "object",
        label: "fields.machining",
        fieldMap: "machining",
        w: "32px",
        required: !1
      },
      {
        name: "dxfPreview",
        type: "object",
        label: "fields.dxfPreview",
        fieldMap: "dxfPreview",
        w: "80px",
        required: !1
      }
    ], $t = ee(null), pe = ee(null), xe = () => {
      $t.value = null;
    }, Oe = C, Ne = (L = null) => {
      const x = (L?.inputShapesOverride ?? ge.value).filter((D) => !D.multiEdit), k = Y(L?.saw || void 0);
      if (x.length) {
        zl(x, ke.value, L?.saw || it.value);
        const D = x.flatMap((m) => m.issues);
        return [...k, ...D];
      }
      return k;
    }, Ye = async (L, x = "decimal") => {
      const k = L?.inputSaw, D = L?.inputShapes, m = L?.inputStock, w = L?.inputUserGroups, V = q({
        saw: k,
        shapes: D,
        stock: m,
        groups: w,
        materials: L?.materials
      }, x);
      return ot(ge), ot(ke), await _t(), V;
    }, lt = (L, x = "decimal") => q({ shapes: L }, x).shapes.success > 0, Ee = (L, x = "decimal") => q({ stock: L }, x).stock.success > 0, Ae = (L, x, k, D, m) => {
      x[0]?.length > 0 && (fe.value[L] || (fe.value[L] = { options: [] }), fe.value[L].options = [...x[0]]), k && D && x.length > 0 ? ho(L, {
        options: x,
        // Use all columns extracted from pricing
        labels: k,
        pricing: D,
        displayNames: m
      }) : x.length > 0 && console.warn("[setExtrasOptionsFromPricing] Missing data for centralized config:", { labels: k, pricingData: D, pricingOptionsLength: x.length });
    }, At = () => {
      if (!Object.values(fe.value).some(
        (k) => k.options.length > 0
      )) return;
      const x = (k, D) => {
        const m = {};
        for (const w of D)
          m[w] = [...k];
        return m;
      };
      return {
        banding: fe.value.banding.options.length > 0 ? {
          options: {
            sides: x(fe.value.banding.options, ["l1", "l2", "w1", "w2"])
          }
        } : void 0,
        finish: fe.value.finish.options.length > 0 ? {
          options: {
            faces: x(fe.value.finish.options, ["a", "b"])
          }
        } : void 0,
        planing: fe.value.planing.options.length > 0 ? {
          options: {
            sides: x(fe.value.planing.options, ["l1", "l2", "w1", "w2"]),
            faces: x(fe.value.planing.options, ["a", "b"])
          }
        } : void 0
      };
    }, Vt = (L) => {
      if (!ke.value.length) return "n";
      const x = L.material, k = L.t, D = ke.value.filter((z) => z.material === x && z.t === k);
      if (!D.length)
        return "n";
      let m = !1, w = !1, V = !1;
      for (const z of D)
        z.grain === "l" ? (m = !0, w = !0) : z.grain === "w" && (m = !0, V = !0);
      return m ? w && V ? "y" : w ? "l" : V ? "w" : "n" : "n";
    }, Ot = ({ stock: L = !0, shapes: x = !0 } = {}) => {
      L && (ke.value = [new Ca({ l: 2440, w: 1220, q: 1 })]), x && (ge.value = [
        new xa({ l: 500, w: 500, q: 1 }),
        new xa({ l: 400, w: 400, q: 1 })
      ]);
    }, Vn = (L) => {
      for (const x of ge.value)
        qr(x, L);
      for (const x of ke.value)
        qr(x, L);
    };
    let sa = !1;
    Ge(ge, (L) => {
      sa || !L.length || _t(() => {
        const x = ["banding", "finish", "planing"], k = [];
        x.forEach((D) => {
          const m = /* @__PURE__ */ new Set();
          if (L.forEach((w) => {
            const V = w.extras?.[D];
            V && (V.faces && Object.values(V.faces).forEach((z) => {
              typeof z == "string" && z.trim() && z !== "Y" && m.add(z);
            }), V.sides && Object.values(V.sides).forEach((z) => {
              typeof z == "string" && z.trim() && z !== "Y" && m.add(z);
            }));
          }), m.size > 0) {
            const w = $n(D);
            if (w) {
              const V = w.options[0];
              if (Array.isArray(V) && (V.length === 0 || typeof V[0] == "string")) {
                const z = new Set(V), Z = Array.from(m).filter((ae) => !z.has(ae));
                if (Z.length > 0) {
                  const ae = [...V, ...Z];
                  ho(D, {
                    ...w,
                    options: [ae, ...w.options.slice(1)]
                  });
                }
              }
            }
          }
        }), x.forEach((D) => {
          const m = Op(D, L);
          m.cleanedCount > 0 && k.push(
            `${D}: ${m.invalidOptions.join(", ")}`
          );
        }), k.length > 0 && (console.warn(
          `Some extras options no longer exist and have been reset:
` + k.join(`
`)
        ), typeof window < "u" && window.alert && setTimeout(() => {
          alert(
            ts("ecommerce.calculator.extras_reset_alert") + `
` + k.join(`
`)
          );
        }, 500)), sa = !0;
      });
    }, { immediate: !0 });
    const Kn = ai.length, bt = (L) => (L ?? "").trim().toUpperCase(), Bn = (L) => {
      const x = (L ?? "").trim(), k = x.match(/^ID:[0-9a-fA-F]+\s*:\s*(.+?)(?:\s*\|\s*([\d.]+))?\s*$/i);
      if (!k) return { name: x, thickness: null };
      const D = k[2] != null ? Number(k[2]) : null;
      return {
        name: k[1].trim() || x,
        thickness: D != null && Number.isFinite(D) && D > 0 ? D : null
      };
    }, Qt = (L) => {
      if (L?.materialId) {
        const k = se.value.find((D) => D.id === L.materialId);
        if (k) return k;
      }
      const x = bt(L?.material);
      if (x)
        return se.value.find((k) => bt(k.name) === x);
    }, qn = (L) => Qt(L)?.saw ?? it.value.toData(), Mn = (L) => qn(L).stockType, Ct = (L) => qn(L).cutType === "nesting", bn = F(() => {
      const L = [...ge.value, ...ke.value].filter((w) => !w.multiEdit), x = /* @__PURE__ */ new Set();
      let k = 0, D = 0;
      const m = (w) => {
        x.add(w.stockType ?? "sheet"), w.cutType === "nesting" ? k++ : D++;
      };
      if (!L.length)
        m(it.value);
      else
        for (const w of L)
          m(Qt(w)?.saw ?? it.value);
      return {
        hasNesting: k > 0,
        allNesting: k > 0 && D === 0,
        hasRect: D > 0,
        typesInPlay: x
      };
    }), oa = F(() => it.value?.cutType === "nesting" ? "nesting" : "rectangular"), Pn = (L = {}) => {
      const x = Ta.parse({
        id: Ur(),
        colorIndex: se.value.length % Kn,
        ...L
      });
      return se.value = [...se.value, x], x;
    }, ya = (L, x) => {
      for (const k of [...ke.value, ...ge.value]) {
        if (k.materialId !== L) continue;
        const D = k.t;
        if (D == null || D === "") continue;
        const m = he({ v: D });
        m != null && x.some((w) => Li.equalTo(w, m)) && (k.t = null);
      }
    }, qt = (L, x) => {
      for (const k of ke.value)
        k.materialId === L && (k.grain = x);
    }, ra = (L, x) => {
      const k = se.value.findIndex((ae) => ae.id === L);
      if (k === -1) return;
      const D = se.value[k];
      let m = x;
      if ("saw" in x && x.saw !== void 0) {
        const ae = D.saw ?? it.value.toData();
        m = { ...x, saw: Pp({ ...ae, ...x.saw }) };
      }
      const w = Ta.parse({ ...D, ...m, id: L }), V = D.thicknesses.filter(
        (ae) => !w.thicknesses.some((me) => Li.equalTo(me, ae))
      ), z = D.grain !== w.grain, Z = [...se.value];
      Z[k] = w, se.value = Z, V.length && ya(L, V), z && qt(L, w.grain), ot(ke), ot(ge);
    }, la = (L) => {
      se.value = se.value.filter((x) => x.id !== L);
      for (const x of [...ke.value, ...ge.value])
        x.materialId === L && (x.materialId = void 0, x.material = "", x.t = null);
      ot(ke), ot(ge);
    }, ca = (L, x, k = {}) => {
      const D = new Set(k.stock ?? []), m = new Set(k.shapes ?? []), w = L ? se.value.find((Z) => Z.id === L) : void 0, V = (Z) => {
        if (!w) return null;
        if (x != null) return x;
        if (w.thicknesses.length === 1) return w.thicknesses[0];
        const ae = Z.t == null || Z.t === "" ? null : he({ v: Z.t });
        return ae != null && w.thicknesses.some((me) => Li.equalTo(me, ae)) ? ae : null;
      }, z = (Z, ae) => {
        w ? (Z.materialId = w.id, Z.material = bt(w.name), Z.t = V(Z), ae && (Z.grain = w.grain), Z.isNew = !1) : (Z.materialId = void 0, Z.material = "", Z.t = null);
      };
      for (const Z of ke.value) D.has(Z.autoId) && z(Z, !0);
      for (const Z of ge.value) m.has(Z.autoId) && z(Z, !1);
      ot(ke), ot(ge);
    }, Cn = (L) => {
      const x = bt(L), k = se.value.find((m) => bt(m.name) === x);
      if (k) return k;
      const D = Ta.parse({
        id: Ur(),
        name: x,
        colorIndex: se.value.length % Kn
      });
      return se.value = [...se.value, D], D;
    }, Bt = (L, x, k = !1) => {
      const D = k ? ke : ge, m = D.value.find((w) => w.autoId === L);
      if (m) {
        if (!bt(x))
          m.materialId = void 0, m.material = "";
        else {
          const w = Cn(x);
          m.materialId = w.id, m.material = w.name;
        }
        ot(D);
      }
    }, Fn = () => {
      const L = [...ke.value, ...ge.value].filter((D) => !D.multiEdit);
      let x = 0, k = 0;
      for (const D of L) {
        const m = Bn(D.material), w = bt(m.name);
        if (!w) continue;
        const V = se.value.length, z = Cn(w);
        se.value.length !== V && x++;
        const Z = D.t, ae = Z == null || Z === "" ? m.thickness : he({ v: Z });
        ae != null && ae > 0 && Number.isFinite(ae) && !z.thicknesses.some((me) => Li.equalTo(me, ae)) && (z.thicknesses = [...z.thicknesses, ae].sort((me, Ve) => me - Ve)), D.materialId !== z.id && (D.materialId = z.id, k++), D.material = z.name;
      }
      return ot(se), ot(ke), ot(ge), { created: x, mapped: k };
    }, en = () => {
      let L = "";
      for (const x of [...ke.value, ...ge.value]) {
        const k = x;
        L += `${k.multiEdit ? 1 : 0}${k.materialId ?? ""}${k.material ?? ""}${k.t ?? ""}`;
      }
      return L;
    };
    let tn = !1;
    Ge(
      [se, en],
      () => {
        if (!tn) {
          tn = !0;
          try {
            const L = new Map(se.value.map((k) => [k.id, k]));
            let x = !1;
            for (const k of [...ke.value, ...ge.value]) {
              if (!k.materialId) continue;
              const D = L.get(k.materialId);
              if (!D) {
                k.materialId = void 0, x = !0;
                continue;
              }
              const m = bt(D.name);
              k.material !== m && (k.material = m, x = !0);
            }
            x && (ot(ke), ot(ge));
          } finally {
            tn = !1;
          }
        }
      },
      { deep: !0 }
    ), Ge(
      en,
      () => {
        if (tn) return;
        [...ke.value, ...ge.value].some(
          (x) => !x.multiEdit && bt(x.material) && !x.materialId
        ) && Fn();
      },
      { immediate: !0 }
    );
    let ve = null;
    return {
      // Bundled object
      inputs: {
        inputStock: ke,
        inputShapes: ge,
        inputUserGroups: We,
        currentInputShape: $t,
        selectedSaw: pe,
        inputSaw: it,
        materials: se
      },
      // State
      inputShapes: ge,
      inputStock: ke,
      inputUserGroups: We,
      inputSaw: it,
      currentInputShape: $t,
      selectedSaw: pe,
      validationIssues: te,
      isValidating: Ie,
      // Computed
      totalInputShapes: qe,
      totalInputStock: oe,
      totalInputShapeLines: be,
      totalInputStockLines: Ue,
      hasValidationIssues: ze,
      // Actions
      addInputShape: r,
      addInputShapes: ce,
      addInputStock: c,
      addInputUserGroup: De,
      executeCommit: pt,
      cloneInputShape: d,
      cloneInputStock: f,
      duplicateInputShape: h,
      duplicateInputStock: b,
      updateInputShape: P,
      updateInputStock: R,
      updateInputSaw: gt,
      removeInputShape: M,
      removeInputStock: U,
      reset: xe,
      resetInputSaw: Ze,
      clear: W,
      clearIssues: Oe,
      // Validation
      validateInputShapes: Ne,
      validateInputShapeField: v,
      validateInputStock: X,
      validateInputStockField: G,
      validateInputSaw: Je,
      clearValidationIssues: C,
      // Conversion
      createShapeList: S,
      createStockList: B,
      // Import/Export/Update
      importData: q,
      exportData: E,
      updateInputs: Ye,
      importInputShapes: lt,
      importInputStock: Ee,
      // Additional functions
      getShapeGrainSummary: Vt,
      updateNumberFormat: Vn,
      createTestData: Ot,
      getSpecialShapeFields: Rt,
      // Extras Options Management
      extrasOptions: fe,
      setExtrasOptionsFromPricing: Ae,
      getCentralizedOptions: At,
      // Materials list (CLE)
      materials: se,
      addMaterial: Pn,
      updateMaterial: ra,
      removeMaterial: la,
      assignMaterialToRows: ca,
      linkRowMaterialByName: Bt,
      generateMaterialsFromInputs: Fn,
      materialFor: Qt,
      materialColorHex: nc,
      // Per-row saw resolution + job composition
      resolveSawForRow: qn,
      rowStockType: Mn,
      rowIsNesting: Ct,
      jobComposition: bn,
      defaultImportMode: oa,
      // Show part
      showPart: (L) => {
        ve && ve(L);
      },
      registerShowPart: (L) => {
        ve = L;
      }
    };
  } catch (t) {
    throw console.error("[createInputs] Fatal error during initialization:", t), t;
  }
}
let Js = null;
function oc(e = { numberFormat: "decimal" }) {
  try {
    return Js || (Js = Rd(!0).run(() => Dp(e))), Js;
  } catch (t) {
    throw console.error("[useInputs] FATAL ERROR in useInputs:", t), console.error("[useInputs] Error stack:", t?.stack), t;
  }
}
const rc = {
  y1: "l1",
  y2: "l2",
  x1: "w1",
  x2: "w2"
}, Rp = {
  l1: "y1",
  l2: "y2",
  w1: "x1",
  w2: "x2"
};
function bo(e = !1) {
  return {
    l1: e,
    l2: e,
    w1: e,
    w2: e
  };
}
function $p(e = !1) {
  return {
    x1: e,
    x2: e,
    y1: e,
    y2: e
  };
}
function is(e = !1) {
  return {
    a: e,
    b: e
  };
}
function Vp(e = !1) {
  return {
    sides: bo(e),
    faces: is(e)
  };
}
function Bp(e = !1) {
  return {
    x1: e,
    x2: e,
    y1: e,
    y2: e,
    a: e,
    b: e
  };
}
function qp(e) {
  const t = {};
  for (const [n, a] of Object.entries(rc))
    n in e && (t[a] = e[n]);
  return t;
}
function Up(e) {
  const t = {};
  for (const [n, a] of Object.entries(Rp))
    n in e && (t[a] = e[n]);
  return t;
}
class rl {
  /**
   * Migrate a single shape from old structure to new structure
   */
  static migrateShape(t) {
    this.migrateBanding(t), this.migrateFinish(t), this.migrateStorageFormat(t);
  }
  /**
   * Migrate multiple shapes at once
   */
  static migrateShapes(t) {
    t.forEach((n) => {
      const a = Object.keys(n);
      this.migrateShape(n);
      const i = Object.keys(n);
      a.length, i.length;
    });
  }
  /**
   * Migrate old side format (x1/x2/y1/y2) to new format (l1/l2/w1/w2).
   * Direction is the canonical SideMapper map (x1→w1, y1→l1) — the legacy
   * API x-axis is the WIDTH side. (This previously inverted it to x1→l1,
   * putting banding on the wrong edge — a real bug, not just duplication.)
   */
  static migrateSideNames(t) {
    const n = {};
    for (const [a, i] of Object.entries(t)) {
      const s = rc[a] ?? a;
      n[s] = i;
    }
    return n;
  }
  /**
   * Migrate banding from flat to nested structure
   * Also handles migration from old side names (x1/x2/y1/y2) to new names (l1/l2/w1/w2)
   */
  static migrateBanding(t) {
    const n = t.banding, a = "_banding" in t ? t._banding : void 0, i = rt(t) ? t.bandingOptions : void 0;
    if (!n && !a && !i) return !1;
    if (n && n instanceof Za) {
      const h = n.sides;
      if (h && typeof h == "object" && ("x1" in h || "x2" in h || "y1" in h || "y2" in h)) {
        const P = this.migrateSideNames(h);
        return n.sides = P, !0;
      }
      return !1;
    }
    const s = {}, r = {}, c = { sides: {} };
    if (n && typeof n == "object") {
      const h = this.migrateSideNames(n);
      for (const [b, P] of Object.entries(h))
        Ja.includes(b) && (s[b] = P);
    }
    if (a && typeof a == "object") {
      const h = this.migrateSideNames(a);
      for (const [b, P] of Object.entries(h))
        Ja.includes(b) && (r[b] = P);
    }
    if (i && typeof i == "object") {
      i.all && (c.sides.all = i.all);
      for (const [h, b] of Object.entries(i))
        h !== "all" && Ja.includes(h) && b && (c.sides[h] = b);
    }
    const d = new Za(Object.keys(s).length > 0 ? { sides: s } : {}), f = Object.keys(r).length > 0 ? new Za({ sides: r }) : void 0;
    return "extras" in t && t.extras ? t.extras.banding = d : rt(t) && (t.banding = d), f && "_banding" in t && (t._banding = f), rt(t) && i && (t.bandingOptions = c), !0;
  }
  /**
   * Migrate finish from flat to nested structure
   */
  static migrateFinish(t) {
    const n = t.finish, a = "_finish" in t ? t._finish : void 0, i = rt(t) ? t.finishOptions : void 0;
    if (!n && !a && !i || n && n instanceof Ya)
      return !1;
    const s = {}, r = {}, c = { faces: {} };
    if (n && typeof n == "object")
      for (const [h, b] of Object.entries(n))
        Qa.includes(h) && (s[h] = b);
    if (a && typeof a == "object")
      for (const [h, b] of Object.entries(a))
        Qa.includes(h) && (r[h] = b);
    if (i && typeof i == "object") {
      i.all && (c.faces.all = i.all);
      for (const [h, b] of Object.entries(i))
        h !== "all" && Qa.includes(h) && b && (c.faces[h] = b);
    }
    const d = new Ya(Object.keys(s).length > 0 ? { faces: s } : {}), f = Object.keys(r).length > 0 ? new Ya({ faces: r }) : void 0;
    return "extras" in t && t.extras ? t.extras.finish = d : rt(t) && (t.finish = d), f && "_finish" in t && (t._finish = f), rt(t) && i && (t.finishOptions = c), !0;
  }
  /**
   * Migrate storage format: Convert boolean true to option name strings in multi-column configs
   * This handles legacy data where single-option checkboxes stored boolean true instead of the option name
   */
  static migrateStorageFormat(t) {
    let n = !1;
    const a = "extras" in t && t.extras ? t.extras : t;
    if (a.banding) {
      const i = jr("banding");
      if (i && i.labels && i.labels.length > 1)
        for (const s of Ja) {
          const r = `side.${s}`, c = co(t, "banding", r);
          if (c && typeof c == "object" && !Array.isArray(c)) {
            let d = !1;
            const f = { ...c };
            for (const h of i.labels)
              if (f[h] === !0) {
                const P = i.labels.indexOf(h);
                if (P !== -1 && i.options[P] && Array.isArray(i.options[P])) {
                  const v = i.options[P];
                  v.length === 1 && (f[h] = v[0], d = !0);
                }
              }
            d && (Wr(t, "banding", r, f), n = !0);
          }
        }
    }
    if (a.finish) {
      const i = jr("finish");
      if (i && i.labels && i.labels.length > 1)
        for (const s of Qa) {
          const r = `face.${s}`, c = co(t, "finish", r);
          if (c && typeof c == "object" && !Array.isArray(c)) {
            let d = !1;
            const f = { ...c };
            for (const h of i.labels)
              if (f[h] === !0) {
                const P = i.labels.indexOf(h);
                if (P !== -1 && i.options[P] && Array.isArray(i.options[P])) {
                  const v = i.options[P];
                  v.length === 1 && (f[h] = v[0], d = !0);
                }
              }
            d && (Wr(t, "finish", r, f), n = !0);
          }
        }
    }
    return n;
  }
  /**
   * Check if shape needs migration (has old structure)
   */
  static needsMigration(t) {
    const n = t.banding;
    if (n && typeof n == "object" && !(n instanceof Za) && !("sides" in n) && !("faces" in n))
      return !0;
    if ("_banding" in t) {
      const i = t._banding;
      if (i && typeof i == "object" && !(i instanceof Za) && !("sides" in i) && !("faces" in i))
        return !0;
    }
    const a = t.finish;
    if (a && typeof a == "object" && !(a instanceof Ya) && !("sides" in a) && !("faces" in a))
      return !0;
    if ("_finish" in t) {
      const i = t._finish;
      if (i && typeof i == "object" && !(i instanceof Ya) && !("sides" in i) && !("faces" in i))
        return !0;
    }
    return !1;
  }
  /**
   * Validate that migrated data is in correct new format
   */
  static validateMigratedShape(t) {
    try {
      const n = t.banding;
      if (n) {
        if ("faces" in n && n.faces)
          throw new Error("Banding should not have faces property");
        if ("sides" in n && n.sides) {
          const i = Object.keys(n.sides).filter((s) => !Ja.includes(s));
          if (i.length > 0)
            throw new Error(`Invalid side keys in banding: ${i.join(", ")}`);
        }
      }
      const a = t.finish;
      if (a) {
        if ("sides" in a && a.sides)
          throw new Error("Finish should not have sides property");
        if ("faces" in a && a.faces) {
          const i = Object.keys(a.faces).filter((s) => !Qa.includes(s));
          if (i.length > 0)
            throw new Error(`Invalid face keys in finish: ${i.join(", ")}`);
        }
      }
      return !0;
    } catch {
      return !1;
    }
  }
  /**
   * Get migration summary
   */
  static getMigrationSummary(t) {
    const n = {
      totalShapes: t.length,
      shapesNeedingMigration: 0,
      shapesWithBanding: 0,
      shapesWithFinish: 0,
      shapesAlreadyMigrated: 0
    };
    return t.forEach((a) => {
      this.needsMigration(a) ? n.shapesNeedingMigration++ : (a.banding || a.finish) && n.shapesAlreadyMigrated++, a.banding && n.shapesWithBanding++, a.finish && n.shapesWithFinish++;
    }), n;
  }
  /**
   * Create backup of shape before migration
   */
  static createBackup(t) {
    const n = {
      banding: t.banding ? JSON.parse(JSON.stringify(t.banding)) : void 0,
      finish: t.finish ? JSON.parse(JSON.stringify(t.finish)) : void 0
    };
    return "_banding" in t && t._banding && (n._banding = JSON.parse(JSON.stringify(t._banding))), "_finish" in t && t._finish && (n._finish = JSON.parse(JSON.stringify(t._finish))), rt(t) && (t.bandingOptions && (n.bandingOptions = JSON.parse(JSON.stringify(t.bandingOptions))), t.finishOptions && (n.finishOptions = JSON.parse(JSON.stringify(t.finishOptions)))), n;
  }
  /**
   * Restore shape from backup
   */
  static restoreFromBackup(t, n) {
    "extras" in t && t.extras ? (n.banding && (t.extras.banding = n.banding), n.finish && (t.extras.finish = n.finish)) : rt(t) && (n.banding && (t.banding = n.banding), n.finish && (t.finish = n.finish)), n._banding && "_banding" in t && (t._banding = n._banding), n._finish && "_finish" in t && (t._finish = n._finish), rt(t) && (n.bandingOptions && (t.bandingOptions = n.bandingOptions), n.finishOptions && (t.finishOptions = n.finishOptions));
  }
}
function cn(e) {
  return e === 1 ? !0 : e === 0 ? !1 : e;
}
function Wn(e) {
  if (!e) return e;
  const t = "x1" in e || "x2" in e || "y1" in e || "y2" in e, n = "l1" in e || "l2" in e || "w1" in e || "w2" in e;
  if (t && n && console.warn("Mixed side format detected in data - using old format (x/y) and ignoring new format (l/w)", e), t) {
    const i = qp(e), s = {};
    return "l1" in i && (s.l1 = cn(i.l1)), "l2" in i && (s.l2 = cn(i.l2)), "w1" in i && (s.w1 = cn(i.w1)), "w2" in i && (s.w2 = cn(i.w2)), s;
  }
  const a = {};
  return "l1" in e && (a.l1 = cn(e.l1)), "l2" in e && (a.l2 = cn(e.l2)), "w1" in e && (a.w1 = cn(e.w1)), "w2" in e && (a.w2 = cn(e.w2)), Object.keys(a).length > 0 ? a : e;
}
function jp(e) {
  return !e || typeof e != "string" ? e : {
    "side.x1": "side.w1",
    "side.x2": "side.w2",
    "side.y1": "side.l1",
    "side.y2": "side.l2"
  }[e] || e;
}
function Ia(e) {
  return !e || !Array.isArray(e) ? e : e.map(jp);
}
function Wp(e) {
  const t = {};
  if (e.banding && typeof e.banding == "object")
    for (const [n, a] of Object.entries(e.banding))
      a === !0 || a === !1 ? t[n] = a : typeof a == "number" ? t[n] = cn(a) : typeof a == "string" && a.length > 0 && (t[n] = a);
  if (e.bandingType && typeof e.bandingType == "object")
    for (const [n, a] of Object.entries(e.bandingType))
      if (e.banding) {
        const i = t[n];
        (i === !0 || typeof i == "string" && i.length > 0) && (typeof a == "string" && a.length > 0 ? t[n] = a : typeof a == "number" && a !== 0 && (t[n] = String(a)));
      } else
        typeof a == "string" && a.length > 0 ? t[n] = a : typeof a == "number" && a !== 0 && (t[n] = String(a));
  return Object.keys(t).length > 0 ? t : void 0;
}
function vo(e) {
  return e && Up(e);
}
function Hp(e) {
  e?.type && delete e.type, Gp.call(this, e), Kp.call(this, e), zp.call(this, e), e.shapes && Array.isArray(e.shapes) && e.shapes.forEach((t) => yo(t));
}
function Gp(e) {
  if (!e?.banding || typeof e.banding != "object") return;
  const t = Object.keys(e.banding);
  if (!t.length) return;
  const n = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  t.every((a) => n.includes(a)) || (e.banding = {
    labels: Object.keys(e.banding),
    pricing: e.bandingPricing || {}
  }, e.bandingPricing && delete e.bandingPricing);
}
function Kp(e) {
  if (!e?.finish || typeof e.finish != "object") return;
  const t = Object.keys(e.finish);
  if (!t.length) return;
  const n = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  t.every((a) => n.includes(a)) || (e.finish = {
    labels: Object.keys(e.finish),
    pricing: e.finishPricing || {}
  }, e.finishPricing && delete e.finishPricing);
}
function zp(e) {
  if (!e?.planing || typeof e.planing != "object") return;
  const t = Object.keys(e.planing);
  if (!t.length) return;
  const n = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  t.every((a) => n.includes(a)) || (e.planing = {
    labels: Object.keys(e.planing),
    pricing: e.planingPricing || {}
  }, e.planingPricing && delete e.planingPricing);
}
function yo(e) {
  !e || typeof e != "object" || (rl.needsMigration(e) && rl.migrateShape(e), e._banding && delete e._banding, e._finish && delete e._finish, e._bandingType && delete e._bandingType);
}
function lc(e) {
  if (e?.enable) return;
  e.enable = {};
  const t = {
    // Existing mappings
    showDiagram: { new: "diagram", map: "equal" },
    enableFocus: { new: "focus", map: "equal" },
    enableMachining: { new: "machining", map: "equal" },
    enableCSVImport: { new: "csvImport", map: "equal" },
    showProgressNumber: { new: "progressNumber", map: "equal" },
    // Extras mappings
    disableBanding: { new: "banding", map: "reverse" },
    disableFinish: { new: "finish", map: "reverse" },
    disablePlaning: { new: "planing", map: "reverse" },
    // NEW
    disableInfo: { new: "info", map: "reverse" },
    // NEW
    disableImageUpload: { new: "imageUpload", map: "reverse" },
    // NEW
    // Other mappings
    disableOrientation: { new: "orientation", map: "reverse" },
    disableClick: { new: "click", map: "reverse" },
    disablePartName: { new: "partName", map: "reverse" }
  };
  for (const n of Object.keys(t))
    if (n in e) {
      const a = t[n];
      e.enable[a.new] = a.map === "reverse" ? !e[n] : e[n], delete e[n];
    }
}
function Jk(e) {
  if (!(!e || typeof e != "object")) {
    if (Hp(e), e.parts && Array.isArray(e.parts) && (e.parts = e.parts.map((t) => (t.extras?.banding?.sides && (t.extras.banding.sides = Wn(t.extras.banding.sides)), t.extras?.finish?.sides && (t.extras.finish.sides = Wn(t.extras.finish.sides)), t.extras?.planing?.sides && (t.extras.planing.sides = Wn(t.extras.planing.sides)), t))), e.stock && Array.isArray(e.stock) && (e.stock = e.stock.map((t) => t?.trim ? {
      ...t,
      trim: Wn(t.trim)
    } : t)), e.options) {
      if (lc(e.options), e.options.bandingLocations && (e.options.bandingLocations = Ia(e.options.bandingLocations)), e.options.finishLocations && (e.options.finishLocations = Ia(e.options.finishLocations)), e.options.planingLocations && (e.options.planingLocations = Ia(e.options.planingLocations)), e.options.extrasLocationGroups)
        for (const t of ["banding", "finish", "planing"]) {
          const n = e.options.extrasLocationGroups[t];
          n && Array.isArray(n) && n.forEach((a) => {
            a.locations && (a.locations = Ia(a.locations));
          });
        }
      if (!e.saw) {
        const t = {}, n = ["bladeWidth", "cutType", "cutPreference", "guillotineOptions", "stackHeight", "stockType"];
        for (const a of n)
          a in e.options && (t[a] = e.options[a], delete e.options[a]);
        Object.keys(t).length > 0 && (console.log("[migrateLegacyData] Migrating saw properties from options to saw:", t), e.saw = t);
      }
    }
    for (const t of ["banding", "finish", "planing"])
      if (e[t]) {
        const n = e[t];
        n.locations && Array.isArray(n.locations) && (n.locations = Ia(n.locations)), n.groups && Array.isArray(n.groups) && n.groups.forEach((a) => {
          a.locations && (a.locations = Ia(a.locations));
        });
      }
    if (e.saw?.cutPreference && ["efficiency", "length", "width", "beam"].includes(e.saw.cutPreference)) {
      const a = {
        efficiency: { cutType: "guillotine", cutPreference: null },
        length: { cutType: "guillotine", cutPreference: "l" },
        width: { cutType: "guillotine", cutPreference: "w" },
        beam: { cutType: "beam", cutPreference: "l" }
      }[e.saw.cutPreference];
      a && (e.saw.cutType = a.cutType, e.saw.cutPreference = a.cutPreference);
    }
    e.shapes && Array.isArray(e.shapes) && e.shapes.forEach((t) => yo(t)), (e.l !== void 0 || e.w !== void 0 || e.banding !== void 0) && yo(e);
  }
}
function Xp(e) {
  if (!e || typeof e != "object")
    return e;
  const t = { ...e };
  return t.saw && (t.saw = Zp(t.saw)), Array.isArray(t.stock) && (t.stock = t.stock.map(Jp)), Array.isArray(t.parts) && (t.parts = t.parts.map(Yp)), t;
}
function Zp(e) {
  const t = { ...e };
  if (t.guillotineOptions && (t.guillotineOptions = { ...t.guillotineOptions }, t.guillotineOptions.strategy === "stock" && (t.guillotineOptions.strategy = "efficiency")), t.efficiencyOptions) {
    t.efficiencyOptions = { ...t.efficiencyOptions };
    const n = t.efficiencyOptions.primaryCompression;
    n === "x" ? t.efficiencyOptions.primaryCompression = "l" : n === "y" && (t.efficiencyOptions.primaryCompression = "w");
  }
  return t.bladeWidth !== void 0 && (t.bladeWidth = Number(t.bladeWidth)), t.stackHeight !== void 0 && (t.stackHeight = Number(t.stackHeight)), t.cutPreference === "" && (t.cutPreference = void 0), (t.cutPreference === null || t.cutPreference === void 0) && (t.cutType === "guillotine" || t.cutType === "beam") && (t.cutPreference = "l"), t;
}
function Jp(e) {
  const t = { ...e };
  return delete t.numberFormatKeys, delete t.issues, delete t.warnings, t.trim && (t.trim = Wn(t.trim)), t.l !== void 0 && (t.l = Number(t.l)), t.w !== void 0 && (t.w = Number(t.w)), t.t !== void 0 && (t.t = Number(t.t)), t.q !== void 0 && (t.q = Number(t.q)), t.cost !== void 0 && (t.cost = Number(t.cost)), t;
}
function Yp(e) {
  const t = { ...e };
  if (delete t.numberFormatKeys, delete t.issues, delete t.warnings, t.banding || t.bandingType) {
    const n = Wp(t);
    n && Object.keys(n).length > 0 && (t.extras || (t.extras = {}), t.extras.banding || (t.extras.banding = {}), t.extras.banding.sides = Wn(n)), delete t.banding, delete t.bandingType;
  }
  if (t.extras?.banding?.sides && (t.extras = { ...t.extras }, t.extras.banding = { ...t.extras.banding }, t.extras.banding.sides = Wn(t.extras.banding.sides)), t.finish && !t.extras?.finish) {
    if (t.extras || (t.extras = {}), t.extras.finish || (t.extras.finish = {}), t.finish.a !== void 0 || t.finish.b !== void 0) {
      const n = {};
      "a" in t.finish && (n.a = cn(t.finish.a)), "b" in t.finish && (n.b = cn(t.finish.b)), t.extras.finish.faces = n;
    } else
      t.extras.finish.sides = Wn(t.finish);
    delete t.finish;
  }
  if (t.extras?.finish?.sides && (t.extras = { ...t.extras }, t.extras.finish = { ...t.extras.finish }, t.extras.finish.sides = Wn(t.extras.finish.sides)), t.extras?.finish?.faces) {
    t.extras = { ...t.extras }, t.extras.finish = { ...t.extras.finish };
    const n = t.extras.finish.faces;
    "a" in n && (n.a = cn(n.a)), "b" in n && (n.b = cn(n.b));
  }
  return t.l !== void 0 && (t.l = Number(t.l)), t.w !== void 0 && (t.w = Number(t.w)), t.t !== void 0 && (t.t = Number(t.t)), t.q !== void 0 && (t.q = Number(t.q)), t;
}
const Qp = 9001, ss = (e) => e == null || e === "" ? null : String(e);
function em(e, t, n) {
  if (e == null) return 1 / 0;
  if (typeof e == "string") return t.get(e) ?? n.get(e) ?? 1 / 0;
  const a = ss(e.autoId), i = ss(e.id);
  return (a !== null ? t.get(a) : void 0) ?? (i !== null ? n.get(i) : void 0) ?? 1 / 0;
}
function tm(e, t) {
  const n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  t.forEach((f, h) => {
    const b = ss(f?.autoId), P = ss(f?.id);
    b !== null && !n.has(b) && n.set(b, h), P !== null && !a.has(P) && a.set(P, h);
  });
  const i = (f) => typeof f == "number" && Number.isFinite(f) ? f : 0, s = e.map((f, h) => ({ o: f, i: h, board: em(f?.stock, n, a) })).filter((f) => f.o).sort((f, h) => f.board - h.board || i(f.o.y) - i(h.o.y) || i(f.o.x) - i(h.o.x) || i(f.o.l) - i(h.o.l) || i(f.o.w) - i(h.o.w) || f.i - h.i), r = /* @__PURE__ */ new Map();
  let c = Qp, d = 0;
  for (const { o: f } of s) r.set(f, f.retained !== !1 ? String(c++) : `W${++d}`);
  return r;
}
function gn(e) {
  if (!e || typeof e != "object") return e;
  if (Array.isArray(e)) return e.map(gn);
  const t = {};
  for (const [n, a] of Object.entries(e))
    n === "__entityType" || n === "autoId" || (t[n] = gn(a));
  return t;
}
function os(e) {
  if (!e || typeof e != "object") return null;
  if (Array.isArray(e)) return e.map(os);
  const t = {};
  for (const [n, a] of Object.entries(e))
    n === "__entityType" || n === "autoId" || n === "enabled" || n === "type" || n === "issues" || n === "warnings" || (t[n] = a && typeof a == "object" ? os(a) : a);
  return Object.keys(t).length > 0 ? t : null;
}
function cc(e) {
  if (!e) return null;
  const {
    enabled: t,
    __entityType: n,
    autoId: a,
    issues: i,
    warnings: s,
    ...r
  } = e;
  return gn(r);
}
function nm(e) {
  return e ? typeof e == "string" ? e : e.id ? e.id : e.autoId ? e.autoId : "" : "";
}
function am(e) {
  return e.rot !== void 0 ? e.rot ? 1 : 0 : e.rotated !== void 0 ? e.rotated ? 1 : 0 : e.isRotated !== void 0 ? e.isRotated ? 1 : 0 : e.w > e.l ? 1 : 0;
}
const im = {
  successMetric: "efficiency"
}, sm = {
  // Populated by the rename-setting codemod as renames land (see docs/architecture/algorithm-settings.md).
  "secondRun.enabled": { to: "secondRun.enable" },
  "groups.efficiency.firstShapes": { to: "groups.efficiency.firstShape" },
  "groups.shapeAreaCutOff": { to: "groups.shapeAreaThreshold" },
  // `guillotine.viableShapeArea` → `viableShapeAreaThreshold` retired with the setting itself
  // (2026-08-18): the alias faithfully migrated a stored key onto a knob nothing read. Both
  // paths now drop as `unknown_path`, which is the honest report.
  "subset.shuffles": { to: "subset.efficiency.shuffles" },
  "evo.disable": { to: "evo.enable", transform: (e) => !e },
  // Saw-constraint surface (2026-08-18, `2dbe1d065`): `constraints.kerfRip`/`kerfCross` became
  // `bladeWidth`/`bladeWidthCross`, ending the grep collision with `ptx/parser.ts`'s
  // format-facing `PtxMaterial.kerfRip`. The rename shipped its `@aliases` JSDoc without these
  // runtime entries, so the catalogue resolved the old names and nothing else did.
  kerfRip: { to: "bladeWidth", surface: "saw-constraint" },
  kerfCross: { to: "bladeWidthCross", surface: "saw-constraint" }
};
function uc(e) {
  const t = {};
  for (const [n, a] of Object.entries(sm))
    (a.surface ?? "config") === e && (t[n] = a);
  return t;
}
const om = uc("config");
function dc(e, t) {
  const n = t.split(".");
  let a = e;
  for (const i of n) {
    if (!Da(a) || !(i in a)) return;
    a = a[i];
  }
  return a;
}
function Ys(e, t) {
  const n = t.split(".");
  let a = e;
  for (const i of n) {
    if (!Da(a) || !(i in a)) return !1;
    a = a[i];
  }
  return !0;
}
function rm(e, t, n) {
  const a = t.split(".");
  let i = e;
  for (let s = 0; s < a.length - 1; s++) {
    const r = a[s];
    Da(i[r]) || (i[r] = {}), i = i[r];
  }
  i[a[a.length - 1]] = n;
}
function fc(e, t) {
  const n = t.split(".");
  let a = e;
  for (let i = 0; i < n.length - 1; i++) {
    const s = n[i];
    if (!Da(a[s])) return;
    a = a[s];
  }
  delete a[n[n.length - 1]];
  for (let i = n.length - 2; i >= 0; i--) {
    const s = n.slice(0, i + 1).join("."), r = dc(e, s);
    Da(r) && Object.keys(r).length === 0 && fc(e, s);
  }
}
function lm(e, t = om) {
  if (!Da(e)) return e;
  const n = Object.keys(t);
  if (n.length === 0 || !n.some((i) => Ys(e, i))) return e;
  const a = structuredClone(e);
  for (const i of n) {
    if (!Ys(a, i)) continue;
    const { to: s, transform: r } = t[i], c = dc(a, i);
    fc(a, i), Ys(a, s) || rm(a, s, r ? r(c) : c);
  }
  return a;
}
function Da(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
T({
  // Context - using z.any() for complex external types
  job: Pe().nullable().default(null).describe("BullMQ Job instance"),
  // Type: Job<any, any, string> | null
  socketId: l().nullable().default(null).describe("Socket.io connection ID"),
  user: Pe().nullable().default(null).describe("User instance"),
  // Type: IUser | null
  config: Pe().optional().describe("Configuration object"),
  // Type: Config (optional: a bare z.any() key is REQUIRED since Zod 4.4)
  api: Q().nullable().default(null).describe("API mode flag"),
  app: Q().nullable().default(null).describe("App mode flag"),
  // Core data lists
  saw: Oo("Saw").describe("Saw configuration"),
  stockList: wt("Stock").default([]).describe("List of stock materials"),
  shapeList: qs(["Shape", "Group"]).default([]).describe("List of shapes and groups"),
  groupList: wt("Group").default([]).describe("Temporary groups (strip/segment) created during optimization"),
  userGroups: wt("Group").default([]).describe("User-defined groups"),
  // Derived lists
  uniqueStock: wt("Stock").default([]).describe("Unique stock by parent"),
  uniqueShapes: qs(["Shape", "Group"]).default([]).describe("Unique shapes without duplicates"),
  unusableShapes: qs(["Shape", "Group"]).default([]).describe("Shapes that cannot be placed"),
  // Stock type
  stockType: sf,
  // Results storage
  cutList: wt("Cut").default([]).describe("List of cuts to make"),
  segmentList: wt("Segment").default([]).describe("List of segments"),
  /** EVERY leftover the layout produced. Never culled: the target saw's declared minimum marks
   *  each one's `retained` flag instead (pass-pipeline), so viewers draw the whole board while
   *  the emitters offer back only what that machine would take. */
  offcuts: wt("Offcut").default([]).describe("Offcut pieces — all of them; `retained` says which the target saw would take back"),
  placementPositions: wt("Point").default([]).describe("Placement positions"),
  // Configuration
  useInventory: Q().default(!1).describe("Use inventory system"),
  successMetric: l().default(im.successMetric).describe("Metric for optimization success"),
  enableEvo: Q().default(!0).describe("Enable evolutionary algorithm"),
  weighting: Se(l(), Pe()).default({}).describe("Weighting configuration"),
  // Results
  bestResult: Pe().nullable().default(null).describe("Best optimization result"),
  bestPartialResult: Pe().nullable().default(null).describe("Best partial result"),
  // Counters
  counters: T({
    placement: p().default(0),
    group: p().default(0)
  }).default({ placement: 0, group: 0 }).describe("Operation counters"),
  // Flags
  runningEvo: Q().default(!1).describe("Currently running evolution"),
  evolutionVisData: K(Se(l(), Zf())).default([]).describe("Evolution visualization data"),
  final: Q().default(!1).describe("Final run flag"),
  // Spacing flags
  hasMinSpacing: Q().default(!1).describe("Has minimum spacing requirement")
});
const cm = _e(["decimal", "fraction"]), Qs = T({
  sku: Se(l(), l()).optional(),
  name: Se(l(), l()).optional()
}), qo = T({
  banding: Qs.optional(),
  finish: Qs.optional(),
  planing: Qs.optional()
}), pc = Yt.extend({
  autoId: l().optional(),
  __entityType: l().optional()
}), mc = pc.extend({ id: l().min(1) }), um = Xe([
  pc,
  K(mc).min(1)
]), dm = T({
  id: l().optional(),
  // defaults to `name`
  name: l().min(1),
  type: _e(["sheet", "linear", "roll"]).default("sheet"),
  sawId: l().optional(),
  saw: Yt.optional(),
  thicknesses: K(p().positive()).optional(),
  grain: ps.optional()
}), hc = T({
  job: Pe().optional(),
  // Type: Job from BullMQ
  // Input data (will be converted to runtime classes in worker)
  // Extend with autoId/entityType so they survive Zod validation for worker reconstruction
  inputSaw: um,
  inputShapes: K(Na.extend({ autoId: l().optional(), __entityType: l().optional() })),
  inputStock: K(Hn.extend({ autoId: l().optional(), __entityType: l().optional() })),
  inputUserGroups: K(Xl.extend({ autoId: l().optional(), __entityType: l().optional() })).optional(),
  /**
   * Canonical identified-saw array (post-normalisation). Callers may send it explicitly
   * alongside a single `inputSaw`, or send `inputSaw` AS an array and let
   * `normaliseSawInput` populate this. Absent on single-saw jobs — never added for them,
   * so legacy payloads stay byte-identical (the worker's cache hash depends on this).
   */
  inputSaws: K(mc).optional(),
  /** Materials with saw associations — the grouping the worker partitions a mixed job by. */
  inputMaterials: K(dm).optional(),
  // Number format for conversion
  numberFormat: cm.optional(),
  // Algorithm configuration
  enableEvo: Q().default(!0),
  weighting: Pe().optional(),
  successMetric: l().optional(),
  useInventory: Q().default(!1),
  // Context
  socketId: l().optional(),
  user: Pe().optional(),
  // IUser type
  // Application flags
  widget: Q().optional(),
  api: Q().optional(),
  app: Q().optional(),
  domain: l().optional(),
  /**
   * Storefront identity for a PLATFORM-HOSTED shop (`ecommerce.slug` on the
   * Organisation). Custom-domain shops resolve server-side from the request host
   * via `api.domains`; a platform-hosted shop shares OUR hostname, so it asserts
   * its slug here and the server resolves the owning account from it. Mirror of
   * the field in the server copy (server/optimiser/classes/Optimiser.zod.ts).
   */
  orgSlug: l().optional(),
  // Extras options (centralized configuration)
  extrasOptions: T({
    banding: T({
      options: T({
        sides: Se(l(), K(l())).optional()
      }).optional()
    }).optional(),
    finish: T({
      options: T({
        faces: Se(l(), K(l())).optional()
      }).optional()
    }).optional(),
    planing: T({
      options: T({
        sides: Se(l(), K(l())).optional(),
        faces: Se(l(), K(l())).optional()
      }).optional()
    }).optional()
  }).optional(),
  // Extras display-value resolution for the cutlist CSV (internal-only;
  // SKU → name → tuple). Storefront-supplied; never on the public /v3 API.
  extrasResolution: qo.optional(),
  // API specific
  config: Pe().optional(),
  v: p().optional(),
  // API version
  webhook: l().optional(),
  /** RM-516 — epoch ms the server received the request; SERVER-stamped (overwritten on submit), timing only, not in the cache key. */
  receivedAt: p().optional(),
  /**
   * Job-level label-printer fields — the socket wire's equivalent of the V3
   * request's top-level `labels` (the embedded calculator sends it from
   * `options.labels`). Part-level labels travel inside `inputShapes`; this
   * carries the job-level ones (today `customer` → PTX JOBS.CUSTOMER) to the
   * worker, which reads `data.labels` onto the job result. Without the
   * declaration zod strips the key and a storefront job could never set it.
   */
  labels: Ao.optional(),
  // Named optimisation MODEL (the solver approach). One naming convention — only the canonical ids
  // below are accepted (no aliases); the server maps the value to a config bundle. Canonical ids:
  // 'rectangle-guillotine-fast' (default) and the Max tiers 'rectangle-guillotine-max-1|2|3'.
  // NOTE: the Max tiers run on beam/guillotine saws, need a recognised profile on a BEAM saw, and run
  // ONLY on an UNCAPPED job (RM-458) — a Max request on another cut type, on a beam saw without a
  // recognised profile, or on a job with a phase cap (its own maxPhase, or the saw profile's
  // default), is downgraded to Fast (see server/optimiser/models.ts selectAlgorithm /
  // maxModelBlockReason).
  model: l().optional().describe(
    "Optimisation model. Canonical ids only (no aliases): 'rectangle-guillotine-fast' (default) | 'rectangle-guillotine-max-1' | 'rectangle-guillotine-max-2' | 'rectangle-guillotine-max-3'. The Max tiers run on beam/guillotine saws; a beam saw needs a recognised beam saw profile. They run only on an uncapped job: no maxPhase from the request, and none from the saw profile (e.g. Mayer and Biesse profiles cap at 3; an explicit maxPhase 0 does not remove a profile's cap). Otherwise the job runs Fast and the result's modelDowngrade names the reason. Unknown/absent → Fast."
  ),
  // Admin-only per-request config override (algolab smoke-testing from the UI). Carries experimental
  // flags / guillotine overrides for ONE calc; the server applies it ONLY when the requesting user is
  // an admin (server/workers/bull-process.ts), so a non-admin payload is ignored. Mirrors the
  // __configOverrides the batch-run/run-single tools use.
  __configOverrides: T({
    experimental: Se(l(), un()).optional(),
    guillotine: Se(l(), un()).optional()
  }).passthrough().optional(),
  //source
  sourceVersion: l().nullish(),
  source: l().optional()
});
hc.pick({ inputSaw: !0, inputSaws: !0, inputMaterials: !0 });
T({
  job: Pe().optional(),
  // Type: Job from BullMQ
  saw: Pe().optional(),
  // Runtime Saw instance (optional: a bare z.any() key is REQUIRED since Zod 4.4)
  shapeList: K(Pe()),
  // Runtime Shape instances
  stockList: K(Pe()),
  // Runtime Stock instances
  userGroups: K(Pe()).optional(),
  // Runtime Group instances
  enableEvo: Q(),
  weighting: Pe().optional(),
  successMetric: l().optional(),
  useInventory: Q(),
  socketId: l().optional(),
  user: Pe().optional(),
  widget: Q().optional(),
  api: Q().optional(),
  app: Q().optional(),
  domain: l().optional(),
  config: Pe().optional(),
  v: p().optional(),
  webhook: l().optional()
});
const gc = T({
  /** The route / socket handler received the request (rides the job data from submit). */
  receivedAt: p().optional(),
  /** `processJob` entered — the sandbox has the job. */
  workerStartAt: p().optional(),
  /** Hash + cache lookup + runtime flags done; the `started` event goes out. */
  initAt: p().optional(),
  /** First material group about to optimise (after the box start gate). */
  optimiserStartAt: p().optional(),
  /** Last group finished. */
  optimiserEndAt: p().optional(),
  /** The result is stored — or, for a socket job, its save is DISPATCHED (it finishes in the
   *  background; the socket carries the result, so delivery never waits for it). */
  persistedAt: p().optional(),
  /** The worker queued the API job's webhook itself (the API no longer does — RM-516). */
  webhookQueuedAt: p().optional(),
  /** `processJob` returns the result to BullMQ. */
  returnedAt: p().optional()
});
T({
  jobId: p(),
  queue: l(),
  /** How the result reached the customer: the socket room, a queued webhook, or neither. */
  channel: _e(["socket", "webhook", "none"]),
  source: l().nullable(),
  cached: Q(),
  parts: p().nullable(),
  algoMs: p().nullable(),
  /** BullMQ `timestamp` (added), `processedOn` (picked up), `finishedOn` (completed). */
  queuedAt: p().nullable(),
  pickedUpAt: p().nullable(),
  finishedAt: p().nullable(),
  stages: gc,
  /** The API process got the `completed` event. */
  completedEventAt: p(),
  /** The result left for the customer: socket emit, or the webhook queued. */
  deliveredAt: p().nullable()
});
const bc = _e(["stock-exhausted", "no-usable-stock", "saw-last-cut-remainder"]), fm = T({
  id: l(),
  count: p(),
  name: l(),
  l: p(),
  w: p(),
  // Thickness is optional on parts (null = not given, the norm on app/API jobs). Requiring a number
  // failed every all-unusable job with thickness-less parts at `metadataSchema.parse` (job 1403495).
  t: p().nullable(),
  material: l(),
  reason: bc.optional().describe("Why this part was left out: stock-exhausted (every sheet that fits it was used), no-usable-stock (nothing it fits can be added) or saw-last-cut-remainder (on every stock that fits it, it would leave a final cut smaller than the saw allows)")
}), pm = T({
  stock: l().describe('Id of the board that ships with unseparated parts, e.g. "8.0"'),
  parts: K(l()).describe("Ids of the placed parts on that board that no emitted cut frees")
}), vc = T({
  phaseLifts: p().default(0).describe("Parts lifted off committed boards by the maxPhase repair because no cut sequence within the saw's turn cap could free them"),
  cutBudgetLifts: p().default(0).describe("Parts lifted to bring a board inside the saw's declared maxCutsPerPattern"),
  liftRepacks: p().default(0).describe("Re-packs triggered by a lift (0 where the counter does not exist on this build)"),
  cornerFillRefusals: p().default(0).describe("End-game corner seats refused because the seat would have left a part uncut or pushed the board over its cut budget"),
  sawSafetyLifts: p().default(0).describe("Parts lifted off committed boards by the last-cut repair because a plate's final cut, or the strip ripped last, was one the target saw cannot make (RM-369)")
}), yc = T({
  preference: l().describe("The saw setting the plan exceeded, by its field name (today `limitStripDimensions`)"),
  sheetsSaved: p().int().positive().describe("Sheets the job saved against the best plan within the preference")
}), wc = T({
  group: l().describe("The material group key (`__default` for a single-saw job)"),
  label: l().describe("The material group's label (its material name; `Default` for the default saw)"),
  den: p().int().positive().describe("Ticks per unit of the grid the engine ran on — the step is 1 / den"),
  roundedTo: p().int().positive().describe("Ticks per unit the inputs were rounded to (the saw step, else the job grid)"),
  source: _e(["saw", "grid"]).describe("`saw` = the saw spec's measured precision; `grid` = the job's own rational grid"),
  changes: K(T({
    kind: _e(["part", "stock", "trim", "kerf"]),
    id: l().optional(),
    autoId: l().optional(),
    field: l(),
    original: p(),
    rounded: p()
  })).describe("Every input dimension that moved, with its original value")
}), ll = T({
  feed: p(),
  open: p(),
  position: p(),
  cut: p(),
  handling: p(),
  close: p()
}), mm = T({
  cap: p().int().describe("The cap this construction was built at"),
  sheets: p().nullable().describe("Sheets it ships (null = the construction produced no result)"),
  seconds: p().optional().describe("Its predicted cutting seconds; absent with no time estimate"),
  kept: Q().describe("Whether it replaced the incumbent at the time it was judged"),
  reason: l().describe("Why: fewer-sheets · same-sheets-faster · same-sheets-better-offcut (kept); more-sheets · more-stock-area · slower · same-time-no-better-offcut · no-time-estimate · hard-gate · no-result (not kept). An open vocabulary.")
}), Uo = T({
  from: p().int().describe("The cap the job runs at (stated by the request, or the saw / profile default)"),
  to: p().int().describe("The cap that ships when `kept`, else the deepest cap tried (never above the control's ceiling)"),
  kept: Q().describe("Whether a deeper construction ships"),
  sheetsSaved: p().describe("Sheets the deeper construction saves (negative = costs)"),
  secondsAdded: p().optional().describe("Predicted production seconds it adds (negative = saves); absent with no time estimate"),
  costSaved: p().optional().describe("Priced cost it saves (material + time; negative = costs); the priced rule only"),
  rule: _e(["priced", "sheets", "adaptive"]).optional().describe("`adaptive` (`guillotineOptions.adaptiveMaxPhase` / `PHASE_STEP_FOR_SHEET`): each cap up to the ceiling, kept for fewer sheets or the same sheets in no more time; `sheets`: the older one-step, fewer-sheets-only record; `priced` (TIME_OBJECTIVE): kept when cheaper"),
  capSource: _e(["request", "default"]).optional().describe("Where the job's cap came from: stated in the request or the saw / profile default"),
  switchedBy: _e(["request", "flag"]).optional().describe("What armed the step: the request's `adaptiveMaxPhase`, or the `PHASE_STEP_FOR_SHEET` default"),
  tried: K(mm).optional().describe("Every deeper cap built, shallowest first, with its verdict"),
  reason: l().optional().describe("Why the shipped cap won (the kept trial's reason), or why none did"),
  boards: K(l()).describe("Stock ids of the shipped (or deepest tried) result's boards cut deeper than `from`"),
  note: l().describe("The trade in one line")
}), hm = T({
  mode: _e(["shadow", "on"]).describe("The `TIME_OBJECTIVE` mode the job ran under"),
  sheetCost: p().describe("The default sheet cost applied (a stock row's own `cost` outranks it)"),
  machineCostPerMin: p().describe("Applied to every predicted second"),
  operatorCostPerMin: p().describe("Applied on top to the operator's seconds: sheet loads and strips fed back"),
  sheets: p().describe("Sheets priced (a stack counts its depth)"),
  materialCost: p(),
  timeCost: p(),
  cost: p().describe("`materialCost + timeCost`"),
  capStep: Uo.optional()
}), cl = T({
  sheets: p(),
  seconds: p().nullable().describe("Predicted production seconds; null without an estimate")
}), gm = T({
  mode: _e(["on", "shadow"]).describe("The `TIME_OBJECTIVE` mode the job ran under (or `on` for an adaptiveMaxPhase job)"),
  ships: _e(["time", "material"]).describe("Which run this result is"),
  wouldShip: _e(["time", "material"]).describe("Which run the guard picks (= `ships` under on; in shadow the material run ships regardless)"),
  timeRun: cl.describe("The time-shaped run (objective / adaptive step on)"),
  materialRun: cl.nullable().describe("The material-first run; null when skipped (`TIME_GUARD_FLOOR_SKIP`, time run on its certified floor)")
}), ul = T({
  x: p(),
  y: p(),
  l: p(),
  w: p()
}).describe("A rectangle on the board, in the board's own frame (the parts' frame: x along the length, y up)"), bm = T({
  sheetStack: T({
    depth: p().int().describe("Sheets cut together as one stack (`stock.stack.number`; 1 = cut alone)"),
    secondsSaved: p().describe("Seconds the stack saves against cutting its sheets one at a time (0 when cut alone)")
  }),
  strips: K(ul.extend({
    autoId: l().describe("The strip's segment autoId — a synthetic `<stock autoId>:strip:<n>` when the cut tree holds no segment for it")
  })).describe("The board's written strips in the order the `.may` writes them (strip n = index + 1), each as the band it is ripped as"),
  passes: K(T({
    level: p().int().describe("1 = a strip brought back to the saw; 2 = a column of a strip; deeper = further in"),
    strips: K(l()).describe("Per unit cut in this pass, the autoId of the strip it is (or lies in) — one entry per strip or column cut together"),
    rects: K(ul).describe("Per unit cut in this pass, the strip or column it is — parallel to `strips`")
  })).describe("Every saw pass after the sheet itself, in cutting order: each plate the control brings back to the saw"),
  stripStacks: K(T({
    pass: p().int().describe("Index into `passes`"),
    strips: K(l()).describe("The autoIds of the strips cut together (for a column stack, the strip each column lies in)"),
    depth: p().int().describe("Units cut together in the one pass (≥ 2)"),
    secondsSaved: p().describe("Seconds this stack saves against cutting its units one at a time")
  })).describe("The passes that cut more than one strip or column together (the control's StripeStacking: identical, no more than 3 plans apart, within 0.1)"),
  sawPasses: T({
    before: p().int().describe("Saw passes after the sheet if every strip and column were cut alone"),
    after: p().int().describe("Saw passes after the sheet as the control cuts it, with StripeStacking")
  })
}), jo = T({
  model: l().describe("The machine time model priced with (a `time-models` manifest id, e.g. `mayer-ps80p`)"),
  modelVersion: p().int().describe("The model's fit version"),
  lengthUnit: l().describe("The length unit the rates are per (the job's unit — the estimate is withheld when they differ)"),
  total: p().describe("Seconds for the whole job: every board's stack cut once, operator feed included"),
  machine: p().describe("The machine's share of `total` (every plate open → close)"),
  operator: p().describe("The operator's share of `total` (bringing each plate to the table)"),
  load: p().optional().describe("The SHEET LOADS in `operator`: each stack fed off the pile (the rest of `operator` is strips turned back in)"),
  perOp: ll.describe("Seconds per operation class over the job"),
  sheets: K(T({
    stock: l().describe("The board's stock autoId"),
    seconds: p().describe("One pass of the board's stack, feed included"),
    machine: p(),
    operator: p(),
    load: p().optional().describe("Loading this board's stack off the pile (in `operator`)"),
    perSheet: p().describe("`seconds` credited to each sheet of the stack"),
    stackDepth: p().int().describe("Sheets cut together as one plate sequence (n-high cuts)"),
    stripStacks: p().int().describe("Strips the control's StripeStacking cuts together with an identical one (a plate cut k high counts k − 1)"),
    plates: p().int().describe("Plates the control cuts for the board (the sheet, then each strip turned back in)"),
    perOp: ll.optional().describe("The board's seconds per operation class (one pass of its stack; RM-494). Absent on results produced before it was reported"),
    stockId: l().optional().describe("The board's stock id (`stock[].id`) — how a reader of the V3 API, which carries no autoIds, finds the board"),
    stacking: bm.optional().describe("RM-496 — what the saw cuts together on this board: its sheet stack, its strips and every saw pass, and the strips StripeStacking cuts as one. Absent where the board's plates could not be traced, and on results produced before it was reported")
  })).describe("Per board (per pattern), in stock order"),
  unpriced: K(T({ stock: l(), reason: l() })).default([]).describe("Boards the plate expander could not expand (their time is not in `total`)"),
  objective: hm.optional().describe("RM-479 step 3 — the material-plus-time objective's pricing of this result (absent when `TIME_OBJECTIVE` is off)"),
  guard: gm.optional().describe("RM-479 — the time objective / adaptiveMaxPhase job guard's verdict: both runs' sheets and predicted seconds, and which shipped")
});
T({
  sheetCost: p().nonnegative().optional().describe("Cost of one sheet where the stock row states none"),
  machineCostPerMin: p().nonnegative().optional().describe("Machine cost per minute of predicted production time"),
  operatorCostPerMin: p().nonnegative().optional().describe("Operator cost per minute of the operator's predicted seconds (sheet loads and strips fed back), charged on top of the machine rate"),
  allowCapStep: Q().optional().describe("The customer opts in to the cap step (E3) ABOVE a maxPhase the request states — one phase deeper, never past the control's ceiling, kept only when the material it saves is worth more than the time it adds. Without it a stated maxPhase is never overridden.")
});
const Wo = T({
  inputStock: K(Hn),
  inputShapes: K(Na),
  inputSaw: Yt,
  inputUserGroups: K(Xl),
  // CLE materials list (project-scoped). Optional for back-compat with projects saved
  // before the materials feature — reverse-engineered from stock/parts on load if absent.
  materials: K(Ta).optional(),
  // Centralized extras options for UI dropdowns
  extrasOptions: T({
    banding: T({
      options: K(l())
    }).optional(),
    finish: T({
      options: K(l())
    }).optional(),
    planing: T({
      options: K(l())
    }).optional()
  }).optional()
}).optional(), kc = T({
  // Banding metrics
  bandingLengthByType: Se(l(), p()).default({}),
  // Finish metrics (by face)
  finishAreaByType: Se(l(), p()).default({}),
  // Planing metrics (by type)
  planingAreaByType: Se(l(), p()).default({}),
  // Material summary with nested structure
  materialSummary: Se(
    l(),
    // material name
    Se(
      l(),
      // thickness
      T({
        used: p(),
        stacks: p(),
        bandingLengthByType: Se(l(), p())
      })
    )
  ).default({}),
  // Tallies
  usedStockTally: Se(l(), p()).default({}),
  addedPartTally: Se(l(), p()).default({}),
  // Cost metrics
  stockAreaCost: p().default(0),
  totalStockCost: p().default(0),
  // Machining metrics
  hasMachining: Q().default(!1),
  numHoles: p().default(0),
  numCorners: p().default(0),
  // Efficiency metrics
  totalBandingLength: p().default(0),
  totalFinishArea: p().default(0),
  totalPlaningArea: p().default(0),
  totalEfficiency: p().default(0),
  // Cutting metrics
  totalCutLength: p().default(0),
  totalStackedCutLength: p().default(0),
  totalCuts: p().default(0),
  totalStackedCuts: p().default(0),
  maxPhase: p().int().nullable().optional().describe("Deepest saw turn any board in the job needs — the max of stock[].analysis.maxPhase (root cuts at 0, +1 per direction flip; the quantity guillotineOptions.maxPhase caps). null when no board carries turn-stamped cuts"),
  // Area metrics
  totalStockArea: p().default(0),
  totalStockUsedArea: p().default(0),
  totalStockUnusedArea: p().default(0),
  totalPartArea: p().optional(),
  // Legacy name
  totalPartsArea: p().default(0),
  totalUnusedPartsArea: p().default(0),
  totalOffcutsArea: p().default(0),
  totalOffcuts: p().default(0),
  totalBladeArea: p().default(0),
  totalTrimArea: p().default(0),
  // Integrity report — the two things about this result a customer must be told.
  // Both live on the ANALYSIS schema (rather than only on `metadata`) so they reach every
  // surface metadata reaches: the stored result, the V3 response and the telemetry row.
  warnings: K(l()).default([]).describe("Human-readable warnings about this result. Empty on a sound job. Today: one entry per board that ships with parts no cut separates (see unseparatedParts), and one when a saw strip preference was exceeded to save stock (see stripPreferenceRelaxed)"),
  unseparatedParts: K(pm).default([]).describe("Boards that ship holding placed parts the emitted cut list does not free — the saw cannot fully cut these patterns. Empty means every placed part is separated"),
  guardStats: vc.optional().describe("Commit-time repair + gap-fill counters for this job (see optimiserGuardStatsSchema). Absent when the caller did not supply them"),
  stripPreferenceRelaxed: yc.optional().describe("Present when the planner exceeded a saw strip preference because that saved at least one sheet (with a matching entry in `warnings`). Absent when every preference bound"),
  phaseStep: Uo.optional().describe("Present when the optimiser tried a deeper turn cap than the job's (`saw.guillotineOptions.adaptiveMaxPhase`): the cap the job ran at (`from`), every deeper cap built (`tried`, each with its sheets, predicted seconds and verdict), whether one shipped (`kept`, at cap `to`) and why (`reason`). Absent when no deeper cap was tried"),
  tickRounding: K(wc).optional().describe("RM-484 `TICK_MODE on`: per material group, the grid the engine ran on and every input dimension rounded onto the step, with its original (a matching entry in `warnings` when any moved). Absent on the decimal path"),
  stackDefects: K(bp).optional().describe("Stacks whose per-sheet parts are not fully recorded: a position missing some sheets' parts (those sheets are counted as the sheet-1 part — a guess), a stacked part that pairs with no position, or an unreadable stackSheets map. Absent or empty on a sound result"),
  // Additional metrics
  totalPartsProduced: p().optional(),
  totalUsedStock: p().optional(),
  totalRollLength: p().optional(),
  totalStockWeight: p().optional(),
  totalPartWeight: p().optional()
}), fi = kc.extend({
  bandingLengthByType: Se(l(), p()).default({}),
  // Authoritative "parts left out of the layout" list (superset of the top-level
  // unusableParts). Empty ⇒ every requested part placed. See unplacedShapeTallySchema.
  unplacedParts: K(fm).default([]).describe('Every part not placed in the returned layout (attempted-but-unfitted PLUS the up-front-unusable parts). Authoritative completeness list — empty means all parts placed. Do not use the top-level unusableParts alone for completeness; it is only the "can never fit" subset.'),
  // Ecommerce pricing - calculated client-side
  offcutCost: p().optional(),
  /** RM-479 step 2 — copied from `optimisation.productionTime` by `resultMetadata`. */
  productionTime: jo.optional()
}), vm = T({
  // Core optimization results
  stockList: wt("Stock"),
  shapeList: wt("Shape"),
  cutList: wt("Cut").optional(),
  segmentList: wt("Segment").optional(),
  offcuts: wt("Offcut").optional(),
  saw: Oo("Saw"),
  unusableShapes: wt("Shape").optional(),
  /** Parts cut on stacked CHILD boards. The fold in `go()` drops those boards (the parent's
   *  layout × `stack.number` describes the stack), but a stack matched by dimensions can carry
   *  different parts from the parent's — these are them, re-pointed at the parent stock. Not
   *  part of the layout; the API appends them to `parts` so every produced part is listed. */
  stackedShapes: wt("Shape").optional(),
  /** Which sheet of its stack each stacked part was cut from, keyed by shape autoId (`sheet` 1 =
   *  the parent board, 2… = the folded children; `of` = sheets in the stack). Covers the parent's
   *  parts as well as `stackedShapes`; surfaced per part as `stacked` in the API. */
  stackSheets: $o.optional(),
  unavailableStock: wt("Stock").optional(),
  /** RM-345 — supply-limit reason per unplaced demanded copy, keyed by shape autoId. Written
   *  at the end of `go()` and refreshed at pipeline exit (`classifyUnplacedDemand`); the demand
   *  gate treats a copy listed here as REPORTED. Surfaced durably as
   *  `metadata.unplacedParts[].reason`. */
  unplacedReasons: Se(l(), bc).optional(),
  evolutionVisData: K(T({})).optional(),
  performance: l().optional(),
  /** BILLED compute, wall ms: one `go()` here, the whole job's runs once `runOptimisationPasses` stamps it (`billJobCompute`). */
  algoMs: p().optional(),
  /** The shipped layout's own `go()` window (what `algoMs` was before 2026-10-01) — speed telemetry, not billed. */
  goMs: p().optional(),
  /** Named optimisation MODEL that actually produced this result (canonical id from
   *  composeModelSelection, e.g. `rectangle-guillotine-fast` / `…-max-1`). Recorded for
   *  telemetry — "which algorithm ran" + its speed (algoMs) on real jobs. */
  model: l().optional(),
  /** The model the CALLER asked for, before any gate downgraded it (`model` above is the
   *  post-downgrade id). Null when nothing was requested. */
  modelRequested: l().nullable().optional(),
  /** Set only when a requested model was NOT honoured — e.g. a Max tier refused because the job is
   *  phase-capped ("MAX needs an uncapped job; this saw/request sets maxPhase N", RM-458). Without
   *  this a downgraded job is indistinguishable from
   *  one that never asked for Max, and the customer is never told they got Fast. */
  modelDowngrade: T({
    from: l(),
    to: l(),
    reason: l()
  }).optional(),
  /** Deterministic, machine-independent work count (placement-scoring evals) — the
   *  algorithm-lab gates regressions on this instead of wall-clock `algoMs`. */
  algoComplexity: p().optional(),
  /** Commit-time repair + gap-fill counters from the Optimiser that produced THIS candidate
   *  (`Optimiser.guardStats`). Every retry pass runs its own `go()` and produces its own result
   *  object, so the counters have to ride the candidate that WINS — a process-level census would
   *  sum the discarded ones too. The worker copies them onto `metadata.guardStats`, which is the
   *  form that persists and reaches the API and the telemetry row. */
  guardStats: vc.optional(),
  /** RM-437 — the saw preference the staged planner exceeded to save a sheet, if any
   *  (`Optimiser.stripPreferenceRelaxed`). The worker copies it onto `metadata`. */
  stripPreferenceRelaxed: yc.optional(),
  /** RM-484 — `TICK_MODE on`: per material group, the grid the engine ran on and the inputs rounded
   *  onto it. The worker copies it onto `metadata` (with a warning when an input moved). */
  tickRounding: K(wc).optional(),
  /** RM-479 step 2 — the formula production-time estimate (see `productionTimeSchema`). Off the hot
   *  path: computed once at the end of the job from the final layout; reported, never optimised. */
  productionTime: jo.optional(),
  /** RM-479 — the phase step the job's first pass tried (`guillotineOptions.adaptiveMaxPhase`, else
   *  the `PHASE_STEP_FOR_SHEET` default, or the priced E3 under `TIME_OBJECTIVE`): which cap it came
   *  from, the caps tried, which shipped and why. Absent when no step was tried. */
  phaseStep: Uo.optional(),
  // Per-stage timings for benchmark/debugging. Populated by the optimiser pipeline
  // and surfaced in the benchmark report as a stacked bar chart next to layouts.
  phaseTimings: K(T({ phase: l(), ms: p() })).optional(),
  /** One record per GDRR search this job ran (flex runs the pipeline per cut direction, so a
   *  job can have several). `stopReason` is the load-invariance observable: anything other
   *  than `deadline` means an iteration/state bound fixed the answer, so the same inputs
   *  reproduce it on any machine. `deadline` means the wall clock truncated the search and
   *  this board count depends on how busy the box was. */
  gdrrRuns: K(T({
    parts: p(),
    seedBoards: p(),
    planBoards: p().nullable().optional(),
    iterations: p(),
    ms: p(),
    stopReason: l().optional(),
    budgetMs: p().optional(),
    iterCap: p().optional(),
    oracleCalls: p().optional(),
    oracleMs: p().optional(),
    /** RM-268 — served runs with the rescue futility cap armed: refused rescue calls, and
     *  whether the streak cap stopped the rescues for the rest of the run. */
    oracleRefusals: p().optional(),
    oracleFutile: Q().optional(),
    /** RM-458 — the iteration at which the search's best plan arrived (box-served runs only). */
    bestIteration: p().optional()
  })).optional(),
  apiVersion: p().optional(),
  // Renamed from 'v'
  metadata: fi.optional(),
  time: p().optional(),
  // billedMs — what the customer is charged for
  // CNC cutting plans per stock (keyed by stock autoId)
  cuttingPlans: Se(l(), Pe()).optional(),
  // Saw-profile constraint violations — populated when the caller passes
  // `sawProfileId` in RuntimeCalculationData. Each entry describes a way
  // the produced layout cannot be faithfully emitted to the declared saw.
  // REPORT-ONLY today; downstream code can choose to refuse emission or
  // fall back to a different saw / format.
  sawViolations: K(T({
    kind: l(),
    stockId: l(),
    message: l(),
    shapeIds: K(l()).optional()
  })).optional(),
  /**
   * Mixed-job markers. A mixed job runs one sub-calculation per material group and
   * merges the outputs; `groups` records what ran. The job-level `saw` above is the
   * DEFAULT group's saw — per-stock truth is each stock's inlined `saw` snapshot.
   * Absent on single-group (legacy) jobs.
   */
  mixed: Q().optional(),
  groups: K(T({
    key: l(),
    label: l(),
    materialId: l().optional(),
    sawId: l().optional(),
    taxonomy: l(),
    model: l().optional(),
    algoMs: p().optional(),
    stockAutoIds: K(l()).optional()
  })).optional(),
  // Optional input data for debugging/API reporting
  inputs: Wo
});
T({
  // Job execution metadata
  success: Q(),
  socketId: l().nullable().default(null),
  userId: l(),
  api: Q(),
  app: Q(),
  widget: Q().optional(),
  // Billed per compute-millisecond (a CLE calc by an API subscriber). Distinct from `api`
  // and `widget`, which carry their own semantics — see Optimiser.zod.ts::calculationDataSchema.
  metered: Q().optional(),
  // Raw request origin ('web' | 'checkout' | 'app' | …) — kept so telemetry can
  // distinguish web-app calcs from external-API calls (both have api=true).
  source: l().optional(),
  cached: Q().optional(),
  hash: l().optional(),
  webhook: l().optional(),
  config: Pe().optional(),
  error: l().optional(),
  jobId: p().optional(),
  // Job-level label-printer fields (mirrors V3 request top-level `labels`).
  // Persisted so the export step (post-processor emit) can thread values
  // like JOBS.CUSTOMER into the PTX output without re-loading the request.
  labels: T({
    customer: l().max(100).optional()
  }).optional(),
  // Per-type SKU/name maps to resolve operator-meaningful cutlist labels at
  // export (internal-only; see optimiser.zod extrasResolutionSchema).
  extrasResolution: qo.optional(),
  // RM-516 — the worker's stage stamps, read by the API's timing record. Internal: never stored
  // (not on the stored-result schema) and stripped before a socket emit.
  stageTimes: gc.optional(),
  // Input data
  inputs: Wo,
  // The actual optimization results
  optimisation: vm
});
T({
  // Database metadata
  jobId: p().optional(),
  // Job execution data
  success: Q(),
  socketId: l().nullable().default(null),
  userId: l(),
  api: Q(),
  app: Q(),
  widget: Q().optional(),
  // Billed per compute-millisecond (a CLE calc by an API subscriber). Distinct from `api`
  // and `widget`, which carry their own semantics — see Optimiser.zod.ts::calculationDataSchema.
  metered: Q().optional(),
  // Raw request origin (see `jobResultSchema.source`).
  source: l().optional(),
  cached: Q().optional(),
  hash: l().optional(),
  webhook: l().optional(),
  config: Pe().optional(),
  error: l().optional(),
  // Job-level label-printer fields (see `jobResultSchema.labels`).
  labels: T({
    customer: l().max(100).optional()
  }).optional(),
  // Extras display-value resolution maps (see `jobResultSchema.extrasResolution`).
  extrasResolution: qo.optional(),
  // Optimization results (flattened from optimization object)
  stockList: wt("Stock"),
  shapeList: wt("Shape"),
  cutList: wt("Cut").optional(),
  segmentList: wt("Segment").optional(),
  offcuts: wt("Offcut").optional(),
  saw: Oo("Saw"),
  unusableShapes: wt("Shape").optional(),
  /** See `optimisationOutputSchema.stackedShapes` / `.stackSheets`. */
  stackedShapes: wt("Shape").optional(),
  stackSheets: $o.optional(),
  unavailableStock: wt("Stock").optional(),
  performance: l().optional(),
  algoMs: p().optional(),
  goMs: p().optional(),
  /** Named optimisation MODEL that produced this result (see optimisationOutputSchema.model) —
   *  flattened here so the telemetry performance query can group jobs by algorithm. */
  model: l().optional(),
  /** Deterministic, machine-independent work count (placement-scoring evals) — the
   *  algorithm-lab gates regressions on this instead of wall-clock `algoMs`. */
  algoComplexity: p().optional(),
  metadata: fi.optional(),
  apiVersion: p().optional(),
  time: p().optional(),
  // billedMs — what the customer is charged for
  // CNC cutting plans per stock (keyed by stock autoId)
  cuttingPlans: Se(l(), Pe()).optional(),
  /** Mixed-job markers (see optimisationOutputSchema) — absent on single-group jobs. */
  mixed: Q().optional(),
  groups: K(Pe()).optional(),
  // Input data
  inputs: Wo,
  // Computed fields for easier querying/display
  numParts: p().optional(),
  numStock: p().optional(),
  workerName: l().optional(),
  queueName: l().optional()
});
T({
  id: l().optional(),
  name: l().optional(),
  l: p(),
  w: p(),
  t: p().nullable().optional(),
  material: l().optional(),
  q: p().optional(),
  orientationLock: Xe([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // Basic extras for display
  banding: Pe().optional(),
  finish: Pe().optional(),
  planing: Pe().optional()
});
const ym = T({
  issues: K(l()),
  id: l(),
  duplicate: Q(),
  name: l(),
  added: Q(),
  x: p(),
  y: p(),
  l: p(),
  w: p(),
  t: p(),
  q: p().optional(),
  // Add quantity for checkout compatibility
  orientationLock: Xe([
    ut(""),
    ut("l"),
    ut("w")
  ]),
  trim: T({
    l1: p(),
    l2: p(),
    w1: p(),
    w2: p()
  }),
  material: l(),
  // `.optional()`: a bare z.any() key is REQUIRED since Zod 4.4; these may be absent.
  banding: Pe().optional(),
  // Using any for now, could use bandingPropertiesSchema
  bandingType: Pe().optional(),
  // Legacy field
  finish: Pe().optional(),
  // Using any for now, could use finishPropertiesSchema
  stock: T({ id: l() }),
  rot: Q(),
  notes: l(),
  customData: Se(l(), Xe([l(), p(), Q()]))
});
T({
  issues: K(l()),
  id: l(),
  duplicate: Q().optional(),
  name: l(),
  l: p(),
  w: p(),
  t: p().nullable(),
  material: l(),
  cost: p(),
  used: Q(),
  grain: Xe([
    ut(""),
    ut("l"),
    ut("w"),
    Jf()
  ]).nullable(),
  trim: T({
    l1: p(),
    l2: p(),
    w1: p(),
    w2: p()
  }),
  parts: K(ym),
  efficiency: p(),
  notes: l().optional(),
  // Legacy V1 fields
  blade: T({
    width: p()
  }).optional(),
  cutPreference: Xe([
    ut("l"),
    ut("w")
  ]).optional(),
  // Analysis data
  analysis: T({
    partArea: p(),
    totalParts: p(),
    areaEfficiency: p(),
    cutLength: p(),
    bandingLength: p(),
    numberOfCuts: p(),
    rollLength: p().optional()
  }).optional(),
  // Stack info
  stack: Pe().optional(),
  // Stock quantity for checkout compatibility
  q: p().optional()
});
function wm(e) {
  return e === "clone" || e.startsWith("clone.");
}
function wo(e) {
  const t = e.parentId == null ? "" : String(e.parentId);
  if (t.length > 0 && !wm(t))
    return t;
  const n = e.name ?? "", a = e.l ?? 0, i = e.w ?? 0, s = Math.max(a, i), r = Math.min(a, i), c = e.material ?? "";
  return `phys:${n || (e.id == null ? "" : String(e.id)) || "PART"}|${s}x${r}|${c}`;
}
const wn = (e) => e?.autoId == null ? "" : String(e.autoId);
function dl(e) {
  const t = (n) => Math.round((n ?? 0) * 1e4) / 1e4;
  return `${t(e.x)}|${t(e.y)}`;
}
function km(e) {
  return typeof e == "number" ? e : e && typeof e == "object" && "number" in e && typeof e.number == "number" ? e.number : null;
}
function zi(e) {
  const t = e?.stack;
  if (t == null || typeof t == "string" || typeof t == "object" && t.stock) return 1;
  const n = km(t);
  return n != null && n > 1 ? Math.floor(n) : 1;
}
function rs(e) {
  return wo(e);
}
function Sm(e, t) {
  if (e === t) return !0;
  const n = wn(e);
  return n !== "" && n === wn(t) ? !0 : rs(e) === rs(t);
}
function fl(e, t, n) {
  const a = e.get(t);
  a ? a.push(n) : e.set(t, [n]);
}
function xm(e, t) {
  const n = t?.stackSheets ?? {}, a = (I) => wn(I.stock), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const I of e)
    I?.added && (fl(i, a(I), I), !(zi(I.stock) < 2) && (s.set(wn(I), I), r.set(`${a(I)}#${dl(I)}`, I)));
  const c = /* @__PURE__ */ new Map(), d = [], f = /* @__PURE__ */ new Map(), h = (I) => {
    d.push(I), fl(f, a(I), I);
  };
  for (const I of t?.stackedShapes ?? []) {
    if (!I?.added) continue;
    const C = n[wn(I)], S = (C?.position != null ? s.get(C.position) : void 0) ?? r.get(`${a(I)}#${dl(I)}`), B = C?.sheet, q = S ? zi(S.stock) : 0;
    if (!S || !B || B < 2 || B > q) {
      h(I);
      continue;
    }
    let E = c.get(wn(S));
    if (E || c.set(wn(S), E = new Array(q).fill(void 0)), E[B - 1]) {
      h(I);
      continue;
    }
    E[B - 1] = I;
  }
  const b = (I) => I?.added ? zi(I.stock) : 1, P = (I) => {
    const C = b(I);
    if (C < 2) return [I];
    const S = c.get(wn(I)), B = [I];
    for (let q = 1; q < C; q++) B.push(S?.[q] ?? I);
    return B;
  }, v = (I) => {
    const C = b(I);
    if (C < 2) return !0;
    const S = c.get(wn(I));
    for (let B = 1; B < C; B++) if (!S?.[B]) return !1;
    return !0;
  }, R = (I) => {
    const C = b(I) < 2 ? void 0 : c.get(wn(I));
    if (!C) return !0;
    for (const S of C) if (S && !Sm(S, I)) return !1;
    return !0;
  }, G = (I = e) => {
    const C = [];
    for (const S of I)
      S?.added && C.push(...P(S));
    return C;
  }, le = (I) => i.get(wn(I)) ?? [], M = (I) => G(le(I)), U = (I) => f.get(wn(I)) ?? [], Y = /* @__PURE__ */ new Set();
  for (const I of c.keys()) {
    const C = s.get(I);
    C && Y.add(a(C));
  }
  const X = [];
  for (const I of s.values())
    Y.has(a(I)) && !v(I) && X.push(I);
  return { layers: P, isUniform: R, isComplete: v, physicalParts: G, physicalPartsOn: M, leadsOn: le, orphans: d, orphansOn: U, incomplete: X };
}
const ii = (e) => e?.autoId == null ? "" : String(e.autoId), jt = (e) => typeof e == "number" && Number.isFinite(e) ? e : 0;
function Im(e) {
  const t = /* @__PURE__ */ new Map(), n = (i) => {
    let s = i;
    for (; t.has(s) && t.get(s) !== s; ) s = t.get(s);
    return t.set(i, s), s;
  }, a = (i, s) => {
    const r = n(i), c = n(s);
    r !== c && t.set(r < c ? c : r, r < c ? r : c);
  };
  for (const i of e) {
    const s = wo(i);
    n(s);
    for (const r of i.identicalTo ?? []) r != null && String(r) !== "" && a(s, String(r));
  }
  return (i) => n(wo(i));
}
const Pm = (e) => e.phase ?? e.guillotineState?.phase;
function Cm(e) {
  const t = e.guillotineState?.sawOrder ?? e.order ?? e.guillotineState?.order;
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function Lm(e, t, n, a) {
  const i = n.filter((M) => Pm(M) === 0 && !M.isTrim);
  if (!i.length || !t.length) return [];
  const s = (M) => Math.abs(jt(M.x2) - jt(M.x1)) >= Math.abs(jt(M.y2) - jt(M.y1)), r = s(i[0]);
  if (i.some((M) => s(M) !== r)) return [];
  const c = (M) => r ? [jt(M.y), jt(M.w)] : [jt(M.x), jt(M.l)], d = (M) => r ? [jt(M.x), jt(M.l)] : [jt(M.y), jt(M.w)], f = i.map((M) => {
    const U = jt(r ? M.y1 : M.x1);
    return { pos: U, seq: Cm(M) ?? Number.MAX_SAFE_INTEGER / 2 + U };
  }).sort((M, U) => M.pos - U.pos), h = f.map((M) => M.pos), b = (M) => {
    const U = f[M - 1]?.seq, Y = f[M]?.seq, X = [U, Y].filter((I) => I !== void 0);
    return [Math.max(...X), X.length === 2 ? Math.min(...X) : 1 / 0];
  }, P = (M) => {
    const [U, Y] = c(M), X = U + Y / 2;
    let I = 0;
    for (; I < h.length && X >= h[I]; ) I++;
    return I;
  }, v = /* @__PURE__ */ new Map();
  for (const M of t) {
    const U = P(M), Y = v.get(U);
    Y ? Y.push(M) : v.set(U, [M]);
  }
  const R = zi(e), G = [], le = [...v.keys()].sort((M, U) => {
    const Y = b(M), X = b(U);
    return Y[0] - X[0] || Y[1] - X[1] || M - U;
  });
  for (const M of le) {
    const U = v.get(M), Y = Math.min(...U.map((B) => c(B)[0])), X = Math.max(...U.map((B) => c(B)[0] + c(B)[1])), I = Math.min(...U.map((B) => d(B)[0])), C = Math.max(...U.map((B) => d(B)[0] + d(B)[1])), S = U.map((B) => ({ family: a(B), along: d(B)[0] - I, across: c(B)[0] - Y, l: jt(B.l), w: jt(B.w) })).sort((B, q) => B.along - q.along || B.across - q.across);
    G.push({
      member: { stockAutoId: ii(e), stockId: e.id == null ? "" : String(e.id), strip: G.length + 1, at: Y, sheets: R },
      width: X - Y,
      length: C - I,
      slots: S,
      parts: U
    });
  }
  return G;
}
function Tm(e, t, n) {
  const a = (i, s) => Math.abs(i - s) <= n;
  return !a(e.width, t.width) || !a(e.length, t.length) || e.slots.length !== t.slots.length ? !1 : e.slots.every((i, s) => {
    const r = t.slots[s];
    return i.family === r.family && a(i.along, r.along) && a(i.across, r.across) && a(i.l, r.l) && a(i.w, r.w);
  });
}
function Em(e) {
  const t = Math.max(0, e.tolerance), n = xm(e.shapeList, { stackedShapes: e.stackedShapes ? [...e.stackedShapes] : null, stackSheets: e.stackSheets ?? null }), a = Im([...e.shapeList, ...e.stackedShapes ?? []]), i = /* @__PURE__ */ new Map();
  for (const r of e.cutList) {
    const c = ii(r?.stock);
    if (!c) continue;
    const d = i.get(c);
    d ? d.push(r) : i.set(c, [r]);
  }
  const s = [];
  for (const r of e.stockList) {
    if (!r?.used || !ii(r)) continue;
    const c = n.leadsOn(r);
    for (const d of Lm(r, c, i.get(ii(r)) ?? [], a)) {
      if (d.member.sheets > 1 && !d.parts.every((h) => n.isUniform(h))) continue;
      const f = s.find((h) => Tm(h[0], d, t));
      f ? f.push(d) : s.push([d]);
    }
  }
  return s.filter((r) => r.length >= 2).map((r) => ({
    width: r[0].width,
    length: r[0].length,
    members: r.map((c) => c.member),
    partAutoIds: [...new Set(r.flatMap((c) => c.parts.flatMap((d) => n.layers(d)).map(ii)))].filter((c) => c !== "")
  }));
}
const Sc = Yt.extend({
  id: l().min(1).describe("Identifier materials reference via sawId. The FIRST element of the saw array is the job's default saw")
}), Am = Xe([
  Yt,
  K(Sc).min(1)
]), xc = T({
  id: l().optional().describe("Material identifier stock/parts reference via their materialId. Defaults to `name`"),
  name: l().min(1).describe("Material name. Stock/parts without a materialId attach by matching their `material` (and thickness, when `thicknesses` is set)"),
  type: _e(["sheet", "linear", "roll"]).default("sheet").describe("Stock type of this material — must equal the associated saw's stockType"),
  sawId: l().optional().describe("Reference to an identified saw in the `saw` array. Mutually exclusive with inline `saw`; when neither is set the material runs on the job's default saw"),
  saw: Yt.optional().describe("Inline saw for this material (hoisted to an identified saw with id = material id). Mutually exclusive with `sawId`"),
  thicknesses: K(p().positive()).optional().describe("Thicknesses this material is available in — used for name-based association"),
  grain: ps.optional().describe("Grain direction of the material")
}), Om = p().nullable().optional().describe(
  "Position of this cut in its board's cutting sequence. Numbering restarts on every board: to cut a board, take the cuts whose `stock.id` is that board and run them in ascending `order`. Stock trim cuts carry negative values and come first. With `guillotineOptions.verticalPanelSaw` the sequence works from the top of the board down."
), Mm = p().nullable().optional().describe(
  "The saw turn this cut is made on, read from the cut's geometry: 0 = the board's first cutting direction (the opening rips), 1 = after the material is turned once, and so on. A head cut counts like any other cut: the section it opens is turned before it is ripped, so that section's first cuts are one turn later. The quantity `guillotineOptions.maxPhase` caps; `stock[].analysis.maxPhase` is the deepest on each board. Null on cuts that carry no turn (efficiency, nesting and roll layouts)."
), Fm = T({
  sheet: p().int().min(1).describe("The sheet of the stack this part was cut from — 1 is the top sheet"),
  of: p().int().min(1).describe("Number of sheets in the stack (its depth)"),
  stack: p().int().min(1).optional().describe("The stack's `stacks[].stack` number")
}), Nm = T({
  stack: p().int().min(1).describe("Stack number, 1…n in `stock` order"),
  stockId: l().describe("The `stock[].id` of the pattern this stack is cut to"),
  depth: p().int().min(1).describe("Sheets in the stack, cut together (1 = a single sheet)"),
  sheets: K(T({
    sheet: p().int().min(1).describe("Position in the stack: 1 is the top sheet"),
    number: p().int().min(1).describe("The sheet's number in the whole job, 1…n")
  })).describe("Every sheet of the stack, top first")
}), _m = T({
  group: p().int().min(1).describe("Group number, 1…n in the order the first strip of each group is cut; the `stripGroup` its parts carry"),
  width: p().describe("The strip's width: the extent of its parts across the opening rips"),
  length: p().describe("The extent of the strip's parts along the rips"),
  strips: p().int().min(2).describe("Member strips in the layout (each listed in `members`)"),
  sheets: p().int().min(2).describe("Physical strips cut: the members' `sheets` summed (a strip on a stack of n sheets is n strips)"),
  members: K(T({
    stockId: l().describe("The `stock[].id` of the sheet (or stack) the strip is on"),
    stack: p().int().min(1).optional().describe("The `stacks[].stack` number, when the response lists stacks"),
    strip: p().int().min(1).describe("The strip's number on its sheet in cutting order, 1…n: strips are numbered in the order the rip that frees each one is cut (the cuts' `order`), counting strips that hold parts. With `guillotineOptions.verticalPanelSaw` (cut from the top down) strip 1 is the top strip"),
    at: p().describe("The strip's offset from the origin edge across the rips (y = 0 for rips along x, x = 0 for rips along y)"),
    sheets: p().int().min(1).describe("Sheets this strip is cut through: its stack depth (1 = a single sheet)")
  })).describe("Every strip of the group, in stock order then strip number")
});
T({
  // Job metadata
  jobId: p().describe("Job identifier"),
  calcTime: p().optional().describe("Calculation time in milliseconds"),
  // Input configuration (preserved)
  saw: Yt.describe("Saw configuration used. On a mixed (multi-saw) job this is the job's DEFAULT saw — attribute each stock via its sawId and the `saws` echo"),
  // Mixed-job echoes — present ONLY on mixed jobs (single-saw responses are byte-identical)
  saws: K(Sc).optional().describe("The identified saws a mixed job ran with (the request's saw array plus any hoisted inline material saws). Present only on mixed jobs"),
  materials: K(xc).optional().describe("The materials a mixed job was partitioned by. Present only on mixed jobs"),
  // Result data (internal format - l1/l2/w1/w2)
  // Using actual schemas to strip internal-only fields
  stock: K(rf.extend({
    sawId: l().optional().describe("Id of the saw this stock was optimised on (mixed jobs only — see `saws`)"),
    materialId: l().optional().describe("Id of the material this stock belongs to (mixed jobs only — see `materials`)")
  })).describe("Stock items"),
  parts: K(Hr.extend({
    stacked: Fm.optional(),
    stripGroup: p().int().min(1).optional().describe("The `stripRepeats[].group` of the strip this part is cut from, when that strip repeats")
  })).describe("Parts with coordinates and properties"),
  stacks: K(Nm).optional().describe("What the saw cuts together: every used sheet pattern with its stack depth and each sheet's position and job-wide number. Present only when the result has at least one stack of two or more sheets"),
  stripRepeats: K(_m).optional().describe("Strips that repeat across the job's sheets and within one — same width and the same parts at the same places along it — which an operator can stack and cut together. Present only when at least one strip repeats"),
  cuts: K(of.extend({
    order: Om,
    phase: Mm
  })).optional().describe("Cut instructions"),
  offcuts: K(cf).optional().describe("Every remaining offcut piece. `retained` says whether the target saw would take one back as stock — it is false for a piece under that machine's declared minimum reusable offcut (`constraints.minOffcut`), which the operator cannot rack because the control software rejects it. The list is never culled: a sub-minimum piece is still real empty space on the board, so anything drawing the sheet needs it. True throughout for a saw that declares no minimum."),
  unusableParts: K(Hr).optional().describe('Parts rejected before optimisation because no available stock can ever hold them (too large for every stock size, or no matching material/thickness). The "can never fit" subset only — NOT a completeness signal. For "did every part place?" use metadata.unplacedParts (which also contains these) or compare placed vs. requested counts.'),
  // Complete metadata (ALL internal analysis fields)
  metadata: kc.extend({
    productionTime: jo.optional().describe("The predicted production time on the saw, per board — with what the saw cuts together (`sheets[].stacking`). Present only for a saw with a cutting-time model (Mayer `.may`)")
  }).describe("Complete analysis and metrics")
});
T({
  saw: Am.describe("Saw configuration — a single saw (every stock cut on it; today's behaviour, unchanged) OR a non-empty ARRAY of identified saws for a mixed job. Array form: the FIRST element is the job's default saw; materials bind stock/parts to the others via sawId"),
  stock: K(Hn).describe("Stock items"),
  // No `preventAutoRotation` — an internal result lock, never a request field (RM-398).
  parts: K(df).describe("Parts to cut"),
  // Mixed jobs: materials with saw associations. Stock/parts attach to a material via
  // their existing `materialId` (or by material name + thickness); each material's group
  // is optimised on its associated saw. Absent → the whole job runs on `saw` (legacy).
  materials: K(xc).optional().describe("Materials with saw associations — the groups a MIXED job is partitioned and optimised by. Stock/parts attach to a material via their materialId (or by material name + thickness). Each material runs on its sawId / inline saw, or on the job's default saw when neither is set"),
  groups: K(uf).optional().describe("User-defined part groups with XY positions"),
  // Per-job optimisation MODEL — the same canonical ids as `saw.algorithm`, which this overrides for
  // this job only. Deliberately an open `z.string()`, not an enum: an unrecognised id must resolve to
  // null and fall back to the default model (selectAlgorithm), never fail the request — and the same
  // applies to a model that doesn't fit the job (a nesting tier on a beam saw, a Max tier the caller
  // isn't entitled to). The accepted values + their gating are published at `GET /v3/spec`.
  model: l().optional().describe("Optimisation model for this job (canonical id, e.g. `rectangle-guillotine-max-2` or `irregular-nesting-max-1`). Overrides `saw.algorithm`. Max tiers cost more compute time, which is billed. An unrecognised or ineligible model safely falls back to the default — it never fails the request. Full catalogue: GET /v3/spec."),
  webhook: l().url().optional().describe("Webhook URL for async result delivery"),
  // Job-level label-printer fields (distinct from /v3/labels printable PDFs).
  // `customer` maps to PTX JOBS.CUSTOMER. Mismatches with the chosen saw's
  // format(s) surface as warnings, not request failures.
  labels: Ao.describe("Job-level fields fed to the saw label printer. `customer` is printed as PTX JOBS.CUSTOMER.").optional()
});
T({
  error: l().describe("Error message"),
  details: un().optional().describe("Detailed error information (Zod validation errors, etc.)"),
  version: ut("V3").describe("API version"),
  help: l().optional().describe("Helpful migration guidance"),
  example: un().optional().describe("Example of correct format"),
  docs: l().url().optional().describe("Link to V3 documentation")
});
function Dm(e) {
  if (!e) return e;
  const { unseparatedParts: t, guardStats: n, ...a } = e, i = gn(a), s = a.productionTime?.sheets;
  return Array.isArray(s) && Array.isArray(i?.productionTime?.sheets) && (i.productionTime.sheets = i.productionTime.sheets.map((r, c) => s[c]?.stacking ? { ...r, stacking: s[c].stacking } : r)), i;
}
function Rm(e, t) {
  const n = e?.productionTime;
  if (!e || !n?.sheets?.some((i) => !i.stockId)) return e;
  const a = new Map(t.filter((i) => i?.autoId && i?.id).map((i) => [String(i.autoId), String(i.id)]));
  return {
    ...e,
    productionTime: { ...n, sheets: n.sheets.map((i) => i.stockId || !a.has(i.stock) ? i : { ...i, stockId: a.get(i.stock) }) }
  };
}
function $m(e) {
  if (!e) return null;
  const {
    fitsAll: t,
    fitsAny: n,
    largestShape: a,
    smallestShape: i,
    // Which turn-count model judged maxPhase — internal diagnostics.
    turnModel: s,
    ...r
  } = e;
  return gn(r);
}
function Vm(e, t) {
  return e ? {
    id: e.id,
    name: e.name,
    l: e.l,
    w: e.w,
    t: e.t,
    material: e.material,
    grain: e.grain ?? null,
    type: e.type ?? "sheet",
    used: e.used ?? !1,
    trim: gn(e.trim),
    cost: e.cost ?? 0,
    notes: e.notes ?? "",
    code: e.code,
    analysis: $m(e.analysis),
    stack: e.stack?.number ?? 1,
    customData: gn(e.customData),
    // Mixed-job attribution — see the `saws` / `materials` echoes on the response
    ...t?.sawId ? { sawId: t.sawId } : {},
    ...t?.materialId ? { materialId: t.materialId } : {}
  } : null;
}
function Bm(e, t) {
  if (!e) return null;
  let n = null;
  const a = nm(e.stock);
  if (a && t) {
    const s = t.get(a);
    s && (n = { ...s });
  } else a && (n = { id: a });
  const i = {
    id: e.id,
    name: e.name,
    l: e.l,
    w: e.w,
    t: e.t,
    material: e.material ?? "",
    x: e.x,
    y: e.y,
    rot: am(e),
    added: e.added ?? !1,
    notes: e.notes ?? "",
    code: e.code,
    stock: n,
    trim: gn(e.trim),
    extras: os(e.extras),
    customData: gn(e.customData)
  };
  return e.machining && (i.machining = cc(e.machining)), i;
}
function qm(e) {
  if (!e) return null;
  const t = {
    id: e.id,
    name: e.name,
    l: e.l,
    w: e.w,
    t: e.t,
    material: e.material ?? "",
    notes: e.notes ?? "",
    trim: gn(e.trim),
    extras: os(e.extras),
    customData: gn(e.customData)
  };
  return e.machining && (t.machining = cc(e.machining)), e.issues && Array.isArray(e.issues) && e.issues.length > 0 ? t.issues = e.issues.map((n) => ({
    message: ts(n.message) || n.message,
    type: n.type,
    category: n.category,
    field: n.field
  })) : t.issues = [], t;
}
function Um(e) {
  return e ? {
    x1: e.x1,
    x2: e.x2,
    y1: e.y1,
    y2: e.y2,
    dimension: e.dimension,
    position: e.position,
    isTrim: e.isTrim ?? !1,
    order: e.order ?? e.guillotineState?.order ?? null,
    // The saw TURN the cut is made on (RM-447: counted from cut geometry, the quantity the
    // saw's `maxPhase` caps). Lifted out of the internal `guillotineState` so the response
    // stays flat; the layout projection (shared/layout/engine-schema.ts) reads this spelling
    // as well as the internal one. The internal structural `depth` is not published.
    phase: e.guillotineState?.phase ?? null,
    stock: e.stock ? { id: e.stock.id || e.stock.autoId } : null
  } : null;
}
function jm(e, t) {
  return e ? {
    // The derived public id (`offcutPublicIds`), never the internal segment counter.
    id: t ?? e.id,
    l: e.l,
    w: e.w,
    t: e.t,
    x: e.x,
    y: e.y,
    q: e.q ?? 1,
    material: e.material,
    grain: e.grain ?? null,
    // Would the target saw take this back as stock? False only for a piece under that
    // machine's declared minimum; true when nothing judged it, so a caller never sees a
    // leftover quietly demoted. See `Offcut.retained`.
    retained: e.retained !== !1,
    stock: e.stock ? { id: e.stock.id || e.stock.autoId } : null
  } : null;
}
function Ic(e, t) {
  const n = new Set(e.stockAutoIds ?? []);
  return t.find((i) => i.saw && (n.has(i.autoId) || n.has(i.id)))?.saw;
}
function Wm(e, t) {
  const n = [], a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (!i.sawId || a.has(i.sawId)) continue;
    const s = Ic(i, t);
    s && (a.add(i.sawId), n.push({ ...gn(s), id: i.sawId }));
  }
  return n;
}
function Hm(e, t) {
  const n = [], a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (!i.materialId || a.has(i.materialId)) continue;
    a.add(i.materialId);
    const s = Ic(i, t);
    n.push({
      id: i.materialId,
      name: i.label || i.materialId,
      type: s?.stockType ?? "sheet",
      ...i.sawId ? { sawId: i.sawId } : {}
    });
  }
  return n;
}
function Gm(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  let a = 0;
  for (const i of e) {
    if (!i?.used) continue;
    const s = i.stack?.number, r = typeof s == "number" && Number.isInteger(s) && s >= 1 ? s : 1, c = t.length + 1;
    i.autoId != null && n.set(String(i.autoId), c), t.push({
      stack: c,
      stockId: typeof i.id == "string" ? i.id : String(i.id ?? ""),
      depth: r,
      sheets: Array.from({ length: r }, (d, f) => ({ sheet: f + 1, number: ++a }))
    });
  }
  return { stacks: t, stackOf: n };
}
function Km(e, t, n, a) {
  const i = /* @__PURE__ */ new Map(), s = (...f) => f.find(Array.isArray) ?? [], r = Number(e.saw?.bladeWidth);
  return { stripRepeats: Em({
    stockList: t,
    shapeList: s(e.shapeList, e.parts),
    cutList: s(e.cutList, e.cuts),
    stackedShapes: s(e.stackedShapes),
    stackSheets: e.stackSheets && typeof e.stackSheets == "object" ? e.stackSheets : null,
    tolerance: Number.isFinite(r) && r > 0 ? r / 2 : 0
  }).map((f, h) => {
    const b = h + 1;
    for (const P of f.partAutoIds) i.set(P, b);
    return {
      group: b,
      width: f.width,
      length: f.length,
      strips: f.members.length,
      sheets: f.members.reduce((P, v) => P + v.sheets, 0),
      members: f.members.map((P) => {
        const v = a ? n.get(P.stockAutoId) : void 0;
        return { stockId: P.stockId, ...v ? { stack: v } : {}, strip: P.strip, at: P.at, sheets: P.sheets };
      })
    };
  }), stripGroupOf: i };
}
function zm(e) {
  const t = e.stockList || e.stock || [], n = /* @__PURE__ */ new Map();
  for (const M of t) {
    const U = { id: M.id || "" };
    M.code && (U.code = M.code), M.id && n.set(M.id, U), M.autoId && M.autoId !== M.id && n.set(M.autoId, U);
  }
  const a = e.mixed && Array.isArray(e.groups) ? e.groups : [], i = /* @__PURE__ */ new Map();
  for (const M of a)
    for (const U of M.stockAutoIds ?? []) i.set(U, M);
  const s = t.map((M) => Vm(M, i.get(M.autoId) ?? i.get(M.id))), { stacks: r, stackOf: c } = Gm(t), { stripRepeats: d, stripGroupOf: f } = Km(e, t, c, r.some((M) => M.depth > 1)), h = [...e.shapeList || e.parts || [], ...e.stackedShapes || []].map((M) => {
    const U = Bm(M, n), Y = M?.autoId ? e.stackSheets?.[M.autoId] : void 0;
    if (U && Y) {
      const I = c.get(String(M.stock?.autoId));
      U.stacked = { sheet: Y.sheet, of: Y.of, ...I ? { stack: I } : {} };
    }
    const X = M?.autoId ? f.get(String(M.autoId)) : void 0;
    return U && X && (U.stripGroup = X), U;
  }), b = (e.unusableShapes || []).map(qm), P = (e.cutList || e.cuts || []).map(Um), v = e.offcuts || [], R = tm(v, t), G = v.map((M) => jm(M, R.get(M))), le = {
    jobId: e.jobId,
    // Billed compute ms (`time` on the stored result); raw algorithm ms covers
    // results saved before a billed value was recorded.
    calcTime: e.time ?? e.algoMs,
    saw: gn(e.saw),
    stock: s,
    parts: h,
    cuts: P,
    offcuts: G,
    unusableParts: b,
    metadata: Rm(Dm(e.metadata), t)
  };
  if (r.some((M) => M.depth > 1) && (le.stacks = r), d.length && (le.stripRepeats = d), a.length) {
    const M = Wm(a, t);
    M.length && (le.saws = M);
    const U = Hm(a, t);
    U.length && (le.materials = U);
  }
  return le;
}
const Xm = lf.pick({ x: !0, y: !0, diameter: !0, depth: !0, face: !0, type: !0 }).describe("A hole to drill. Every measurement is in the response's `units`, not necessarily mm"), Zm = T({
  name: l().describe("Part name, from the model where it had one"),
  l: p().describe("Length — the long side"),
  w: p().describe("Width — the short side"),
  t: p().describe("Thickness"),
  q: p().int().describe("Quantity. Above 1 when identical copies were merged into one row"),
  material: l().describe("Material name read from the model, or empty when the file carried none"),
  outline: K(T({ x: p(), y: p() })).optional().describe("Closed polygon outline. Present for shaped parts; feed it to a nesting model"),
  holes: K(K(T({ x: p(), y: p() }))).optional().describe("Inner rings that are SHAPE — slots, cut-outs — in the outline's own frame. Round ones are drilling and come back in `machining.holes` instead, never in both"),
  machining: T({
    holes: K(Xm).describe("Array of holes")
  }).optional().describe("Machining read off the model, in `/v3/calculate`'s `machining` shape"),
  role: _e(["rect", "nesting", "fixture"]).describe("What the part is FOR: a plain rectangle, a shape worth nesting, or a fitting that was never cut from sheet. Ignored by /v3/calculate")
}), Jm = T({
  code: l().describe("Stable machine-readable code, e.g. `open-mesh`, `fixture-detected`, `parts-overlap`"),
  severity: _e(["info", "warning", "error"]).describe("How much it matters. `error` means the part cannot be cut as measured"),
  message: l().describe("Human-readable explanation"),
  partIndex: p().int().optional().describe("Index into `parts`. Absent for advice about the file as a whole"),
  otherPartIndex: p().int().optional().describe("The second part, for advice about a PAIR (overlaps)"),
  penetrationFraction: p().optional().describe("How deeply two parts overlap, as a fraction of the smaller part's smallest dimension"),
  wastePct: p().optional().describe("Fraction of the bounding rectangle that is waste, 0..1 — what nesting this part would save"),
  confidence: p().optional().describe("How sure the role verdict was, 0..1")
});
T({
  version: ut("3"),
  model: T({
    format: l().nullable().describe("Detected format: obj, stl, ply, gltf, 3mf, dae or step"),
    units: l().describe("The unit every number in this response is in"),
    sourceUnits: l().describe("The unit the geometry was read as — the `sourceUnits` you sent, else the unit the file declared, else `units`"),
    declaredUnits: l().nullable().describe("The unit the FILE itself declared, where the format carries one (3MF, Collada, STEP). Null otherwise"),
    suggestedUnits: l().optional().describe("A different `sourceUnits` that would make the model plausible against the `bladeWidth` you supplied. Only ever present when you supplied one"),
    stats: T({
      parts: p().int().describe("Rows in `parts`"),
      rectangular: p().int(),
      irregular: p().int(),
      unrecognised: p().int(),
      fixtures: p().int().describe("Parts judged to be fittings rather than sheet goods"),
      merged: p().int().describe("Identical parts collapsed into a quantity"),
      triangles: p().int(),
      components: p().int().describe("Separate solids found in the file"),
      debris: p().int().describe("Fragments too small to be parts, ignored"),
      modelDiagonal: p().describe("Bounding-box diagonal of the whole model, in `units`"),
      modelSize: T({ x: p(), y: p(), z: p() })
    })
  }),
  parts: K(Zm),
  advice: K(Jm),
  warnings: K(l()).describe("Notes from the file reader itself, e.g. that an STL carries no part names")
});
const ci = { minEdgeLength: 140, minPanelDepth: 70 };
function Ym(e, t, n, a, i = ci) {
  const { minEdgeLength: s, minPanelDepth: r } = i, c = (Y) => ({ allowed: !1, reason: Y, recut: !1, cutLength: e, cutWidth: t, finalLength: e, finalWidth: t, sequence: [] });
  if (n === 2 && t < r)
    return c(`Both long sides requested but the short side is permanently under ${r}mm.`);
  if (a === 2 && e < r)
    return c(`Both short sides requested but the long side is permanently under ${r}mm.`);
  if (n === 2 && a === 2 && e < s && t < s)
    return c(`All four sides requested but both dimensions are under ${s}mm — no valid cutting order exists.`);
  const d = n > 0 ? s : a > 0 ? r : 0, f = a > 0 ? s : n > 0 ? r : 0, h = e < d, b = t < f;
  if (!h && !b)
    return { allowed: !0, recut: !1, cutLength: e, cutWidth: t, finalLength: e, finalWidth: t, sequence: [{ step: "band", edges: "all" }] };
  const P = h ? d : e, v = b ? f : t, R = [];
  h && R.push(`L${e}`), b && R.push(`W${t}`);
  const G = `**RC ${R.join(" ")}**`, le = n === 2 && b, M = a === 2 && h, U = [{ step: "cutBlank", length: P, width: v }];
  return a > 0 && !M && U.push({ step: "band", edges: "width" }), n > 0 && !le && U.push({ step: "band", edges: "length" }), le ? (U.push({ step: "recut", dimension: "width", to: t }), U.push({ step: "band", edges: "length" }), h && U.push({ step: "recut", dimension: "length", to: e })) : M ? (U.push({ step: "recut", dimension: "length", to: e }), U.push({ step: "band", edges: "width" }), b && U.push({ step: "recut", dimension: "width", to: t })) : (b && U.push({ step: "recut", dimension: "width", to: t }), h && U.push({ step: "recut", dimension: "length", to: e })), { allowed: !0, recut: !0, cutLength: P, cutWidth: v, finalLength: e, finalWidth: t, tag: G, sequence: U };
}
const Mi = (e) => e != null && e !== !1 && e !== "";
function ko(e, t = ci) {
  const n = Number(e.l) || 0, a = Number(e.w) || 0, i = e.extras?.banding?.sides ?? {}, s = (Mi(i.l1) ? 1 : 0) + (Mi(i.l2) ? 1 : 0), r = (Mi(i.w1) ? 1 : 0) + (Mi(i.w2) ? 1 : 0);
  return Ym(n, a, s, r, t);
}
function Qm(e) {
  const t = Number(e?.minEdgeLength), n = Number(e?.minPanelDepth);
  return {
    minEdgeLength: Number.isFinite(t) && t > 0 ? t : ci.minEdgeLength,
    minPanelDepth: Number.isFinite(n) && n > 0 ? n : ci.minPanelDepth
  };
}
function eh(e, t) {
  const n = (t ?? "").trim();
  return n ? n.startsWith(e) ? n : `${e} ${n}` : e;
}
function th(e, t = ci) {
  const n = ko(e, t);
  if (!n.allowed || !n.recut) return n;
  e.l = n.cutLength, e.w = n.cutWidth, e.name = eh(n.tag, e.name);
  const a = {
    finalLength: n.finalLength,
    finalWidth: n.finalWidth,
    tag: n.tag,
    sequence: n.sequence
  };
  return e.customData = { ...e.customData ?? {}, edgeBandingRecut: a }, n;
}
const pl = (e) => e == null || e === !1;
function nh(e, t, n) {
  if (t > 0 && pl(n[t - 1])) return [];
  const a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (i.length <= t) continue;
    let s = !0;
    for (let r = 0; r < t; r++) {
      const c = n[r];
      if (!pl(c) && i[r] !== c) {
        s = !1;
        break;
      }
    }
    s && a.add(i[t]);
  }
  return [...a];
}
function ah(e, t) {
  return e === !0 ? !0 : e === !1 ? !1 : t === !0;
}
function ih(e, t) {
  return e ? ah(e.allowExactFitShapes, t) : !1;
}
const sh = {
  cutlistevo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7247 868" role="img" aria-label="Cutlist Evolution"><g transform="translate(57.8,57.8) scale(3.2710)"><g fill="#ffc53d"><rect x="8" y="8" width="84" height="84" rx="15"/><rect x="108" y="8" width="84" height="84" rx="15"/><rect x="8" y="108" width="84" height="84" rx="15"/></g><rect x="138" y="138" width="84" height="84" rx="15" fill="#2fb7e0"/></g><g fill="currentColor" transform="translate(1022.0,84.0)"><path d="M60.0 587V113L173.0 0H501.0L612.0 111V203H496.0V152L443.0 100H233.0L176.0 156V544L233.0 600H443.0L496.0 548V497H612.0V589L501.0 700H173.0Z M747.0 583V0H863.0V544L920.0 600H1126.0L1183.0 544V0H1299.0V583L1182.0 700H864.0Z M1629.0 99H1419.0V0H1955.0V99H1745.0V700H1629.0Z M2075.0 0H2191.0V601H2543.0V700H2075.0Z M2663.0 0H2779.0V700H2663.0Z M2939.0 597V509H3053.0V562L3091.0 600H3309.0L3349.0 560V431L3310.0 392H3044.0L2941.0 290V103L3044.0 0H3352.0L3455.0 103V192H3341.0V138L3302.0 100H3094.0L3055.0 138V254L3094.0 292H3360.0L3463.0 395V595L3358.0 700H3042.0Z M3773.0 99H3563.0V0H4099.0V99H3889.0V700H3773.0Z"/></g><g fill="#ffc53d" transform="translate(5171.0,84.0)"><path d="M70.0 0H558.0V99H186.0V299H529.0V397H186.0V601H558.0V700H70.0Z M643.0 0H763.0L948.0 562H950.0L1135.0 0H1255.0L1007.0 700H891.0Z M1360.0 587V113L1473.0 0H1819.0L1932.0 113V587L1819.0 700H1473.0ZM1759.0 600 1816.0 544V156L1759.0 100H1533.0L1476.0 156V544L1533.0 600Z"/></g></svg>',
  smartcut: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6533 868" role="img" aria-label="SmartCut"><g transform="translate(57.8,57.8) scale(3.2710)"><g fill="#ffc53d"><rect x="8" y="8" width="84" height="84" rx="15"/><rect x="108" y="8" width="84" height="84" rx="15"/><rect x="8" y="108" width="84" height="84" rx="15"/></g><rect x="138" y="138" width="84" height="84" rx="15" fill="#2fb7e0"/></g><g fill="currentColor" transform="translate(1022.0,84.0)"><path d="M55.0 597V509H169.0V562L207.0 600H425.0L465.0 560V431L426.0 392H160.0L57.0 290V103L160.0 0H468.0L571.0 103V192H457.0V138L418.0 100H210.0L171.0 138V254L210.0 292H476.0L579.0 395V595L474.0 700H158.0Z M729.0 0H840.0L1054.0 482H1056.0L1270.0 0H1382.0V700H1271.0V232H1269.0L1093.0 611H1017.0L842.0 232H840.0V700H729.0Z M1746.0 0H1856.0L2109.0 700H1991.0L1931.0 534H1670.0L1610.0 700H1492.0ZM1904.0 437 1801.0 141H1799.0L1698.0 437Z M2751.0 474V700H2635.0V502L2563.0 423H2335.0V700H2219.0V0H2645.0L2747.0 103V318L2674.0 391ZM2335.0 327H2593.0L2633.0 287V138L2593.0 98H2335.0Z M3076.0 99H2866.0V0H3402.0V99H3192.0V700H3076.0Z"/></g><g fill="#ffc53d" transform="translate(4474.0,84.0)"><path d="M60.0 587V113L173.0 0H501.0L612.0 111V203H496.0V152L443.0 100H233.0L176.0 156V544L233.0 600H443.0L496.0 548V497H612.0V589L501.0 700H173.0Z M747.0 583V0H863.0V544L920.0 600H1126.0L1183.0 544V0H1299.0V583L1182.0 700H864.0Z M1629.0 99H1419.0V0H1955.0V99H1745.0V700H1629.0Z"/></g></svg>'
};
function eo(e, t, n) {
  const a = {};
  for (const [i, s] of Object.entries(e ?? {})) {
    if (typeof s?.from != "string") {
      a[i] = s;
      continue;
    }
    const { from: r, ...c } = s, d = t[r], f = n?.[r]?.options?.find((b) => String(b.value) === String(d)), h = typeof f?.code == "string" ? f.code : void 0;
    h !== "" && (a[i] = { ...c, type: h ?? s.type });
  }
  return a;
}
const ml = 500, hl = /* @__PURE__ */ new WeakMap();
function So(e, t, n) {
  if (typeof e == "string") return e.split(t).join(String(n));
  if (Array.isArray(e)) return e.map((a) => So(a, t, n));
  if (e && typeof e == "object") {
    const a = {};
    for (const [i, s] of Object.entries(e)) a[i] = So(s, t, n);
    return a;
  }
  return e;
}
function oh(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.var == "string" && Number.isInteger(t.from) && Number.isInteger(t.to);
}
function gl(e) {
  if (!Object.values(e).some((n) => n && typeof n == "object" && "each" in n)) return e;
  const t = {};
  for (const [n, a] of Object.entries(e)) {
    const i = a?.each;
    if (i === void 0) {
      if (n in t) throw new Error(`"${n}" is defined twice (once by an \`each\`)`);
      t[n] = a;
      continue;
    }
    if (!oh(i)) throw new Error(`"${n}": \`each\` needs { var, from, to } with whole numbers`);
    const s = `{${i.var}}`;
    if (!n.includes(s)) throw new Error(`"${n}": a repeated key must contain ${s}, so each copy gets its own key`);
    const r = i.to - i.from + 1;
    if (r < 0 || r > ml) throw new Error(`"${n}": \`each\` makes ${r} copies (allowed 0–${ml})`);
    const { each: c, ...d } = a;
    for (let f = i.from; f <= i.to; f++) {
      const h = n.split(s).join(String(f));
      if (h in t || h !== n && h in e) throw new Error(`"${h}" (from "${n}") collides with another key`);
      t[h] = So(d, s, f);
    }
  }
  return t;
}
function rh(e) {
  const t = e, n = hl.get(e);
  if (n) return n;
  const a = t.panels ? gl(t.panels) : t.panels, i = t.hardware ? gl(t.hardware) : t.hardware, s = a === t.panels && i === t.hardware ? e : { ...e, panels: a, hardware: i };
  return hl.set(e, s), s;
}
class Dn extends Error {
  constructor(t, n) {
    super(t), this.code = n, this.name = "FormulaError";
  }
}
const Fi = /* @__PURE__ */ new Map();
function lh(e) {
  let t = Fi.get(e);
  return t || (t = [...new Set([...e.matchAll(/inputs\.(\w+)/g)].map((n) => n[1]))], Fi.size >= Pc && Fi.clear(), Fi.set(e, t)), t;
}
const Ni = /* @__PURE__ */ new Map(), Pc = 2e3;
class Ho {
  url;
  spec;
  // private formulaCache: FormulaCache = new Map();
  // Update the evaluate method to use the type guard
  evaluate(t, n = {}) {
    if (typeof t == "number" || typeof t == "boolean") return t;
    if (typeof t == "string") {
      if (this.isStringLiteral(t))
        return t.slice(1, -1);
      if (t.includes("."))
        return this.resolveNestedVariable(t, n);
      if (!(t in n))
        throw new Error(`Undefined variable: ${t}`);
      return n[t];
    }
    const { operation: a, operands: i } = t;
    if (!a)
      throw new Error("Invalid formula structure");
    if (!this.isFormulaOperation(a))
      throw new Error(`Invalid operation: ${a}`);
    if (a === "ternary")
      return this.evaluate(t.condition, n) ? this.evaluate(t.trueExpr, n) : this.evaluate(t.falseExpr, n);
    if (a === "!") {
      if (!i || !Array.isArray(i) || i.length !== 1)
        throw new Error("Invalid unary NOT expression");
      return !this.evaluate(i[0], n);
    }
    if (!i || !Array.isArray(i) || i.length !== 2)
      throw new Error("Invalid formula structure");
    if (a === "&&") {
      const c = this.evaluate(i[0], n);
      return c && this.evaluate(i[1], n);
    }
    if (a === "||") {
      const c = this.evaluate(i[0], n);
      return c || this.evaluate(i[1], n);
    }
    const [s, r] = i.map((c) => this.evaluate(c, n));
    return [">", "<", ">=", "<=", "==", "!="].includes(a) ? this.evaluateComparison(a, s, r) : this.operations[a](s, r);
  }
  /**
   * Resolve nested variable access via dot-notation
   * e.g., "extras.banding.sides.l1" -> variables.extras.banding.sides.l1
   */
  resolveNestedVariable(t, n) {
    const a = t.split(".");
    let i = n;
    for (const s of a) {
      if (i == null)
        return;
      if (typeof i != "object" || !(s in i)) {
        if (t in n)
          return n[t];
        throw new Error(`Undefined variable: ${t}`);
      }
      i = i[s];
    }
    return i;
  }
  // Update the operations object to use the FormulaOperation type
  operations = {
    add: (t, n) => t + n,
    subtract: (t, n) => t - n,
    multiply: (t, n) => t * n,
    divide: (t, n) => {
      if (n === 0) throw new Dn("Division by zero", "DIVISION_BY_ZERO");
      return t / n;
    },
    ">": (t, n) => t > n,
    "<": (t, n) => t < n,
    ">=": (t, n) => t >= n,
    "<=": (t, n) => t <= n,
    "==": (t, n) => t === n,
    "!=": (t, n) => t !== n,
    "&&": (t, n) => t && n,
    "||": (t, n) => t || n
  };
  // Update getOperation to use the type guard
  getOperation(t) {
    const a = {
      "+": "add",
      "-": "subtract",
      "*": "multiply",
      "/": "divide",
      ">": ">",
      "<": "<",
      ">=": ">=",
      "<=": "<=",
      "==": "==",
      "!=": "!=",
      "&&": "&&",
      "||": "||",
      "!": "!",
      "?:": "ternary"
    }[t];
    if (!this.isFormulaOperation(a))
      throw new Error(`Unsupported operator: ${t}`);
    return a;
  }
  precedence = {
    "||": 1,
    "&&": 2,
    "+": 4,
    "-": 4,
    "*": 5,
    "/": 5,
    "!": 6,
    // Unary-minus on the operator stack is tagged 'UNARY_MINUS' to
    // distinguish it from binary subtract. Listed here so the standard
    // shunting-yard precedence comparison correctly pops it before
    // lower-precedence binary ops (e.g. `-3 + 4` → pop unary, then `+`).
    UNARY_MINUS: 6,
    ">": 3,
    "<": 3,
    ">=": 3,
    "<=": 3,
    "!=": 3,
    "==": 3,
    "?": 2,
    ":": 2
  };
  constructor({ url: t = null, spec: n = null }) {
    t && (this.url = t), n && (this.spec = n);
  }
  isFormulaOperation(t) {
    return ["add", "subtract", "multiply", "divide", ">", "<", ">=", "<=", "==", "!=", "&&", "||", "!", "ternary"].includes(t);
  }
  isFormula(t) {
    return typeof t == "string" && t.startsWith("=");
  }
  stripFormulaPrefix(t) {
    return t.substring(1);
  }
  evaluateValue(t, n, a = {}) {
    return typeof t == "number" || !this.isFormula(t) ? t : this.evaluateFormula(this.stripFormulaPrefix(t), n, a);
  }
  extractDependencies(t) {
    const n = /* @__PURE__ */ new Set();
    if (typeof t == "string") {
      const a = Array.from(t.matchAll(/panels\.(\w+)\.([lwtq])\b/g));
      for (const r of a)
        n.add(`${r[1]}.${r[2]}`);
      const i = Array.from(t.matchAll(/inputs\.(\w+)/g));
      for (const r of i)
        n.add(`input.${r[1]}`);
      const s = /* @__PURE__ */ new Set(["width", "depth", "height", "quantity"]);
      for (const r of s)
        t.includes(r) && n.add(`input.${r}`);
    }
    return n;
  }
  /** A panel's graph depends only on its definition — built once per panel object, not per tick. */
  graphs = /* @__PURE__ */ new WeakMap();
  buildFormulaGraph(t, n) {
    const a = this.graphs.get(n);
    if (a && a.key === t) return a.graph;
    const i = this.buildFormulaGraphUncached(t, n);
    return this.graphs.set(n, { key: t, graph: i }), i;
  }
  buildFormulaGraphUncached(t, n) {
    const a = {
      nodes: /* @__PURE__ */ new Map(),
      edges: /* @__PURE__ */ new Map()
    }, i = (s, r) => {
      const c = `${t}.${s}`;
      a.nodes.set(c, {
        panelKey: t,
        attribute: s,
        formula: r
      }), a.edges.set(c, this.isFormula(r) ? this.extractDependencies(this.stripFormulaPrefix(r.toString())) : /* @__PURE__ */ new Set());
    };
    return i("l", n.l), i("w", n.w), i("t", n.t), i("q", n.q), a;
  }
  resolveFormulas(t, n, a, i = {}) {
    const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), c = (d) => {
      if (s.has(d))
        return s.get(d);
      const [f, h] = d.split(".");
      if (!t.nodes.has(d)) {
        const G = i[f];
        if (G)
          return h === "q" ? G.q : G[h];
        throw new Error(`Node not found: ${d}`);
      }
      if (r.has(d))
        throw new Error(`Circular dependency detected at ${d}`);
      const b = t.nodes.get(d);
      if (typeof b.formula == "number")
        return s.set(d, b.formula), b.formula;
      r.add(d);
      const P = t.edges.get(d) || /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
      for (const G of P)
        if (G.startsWith("input.")) {
          const le = G.split(".")[1];
          v.set(G, a[le]);
        } else
          v.set(G, c(G));
      const R = this.evaluateFormulaWithDeps(b.formula, v, a);
      return s.set(d, R), r.delete(d), R;
    };
    for (const d of t.nodes.keys())
      c(d);
    return Object.fromEntries(s);
  }
  evaluateFormulaWithDeps(t, n, a, i) {
    if (!this.isFormula(t)) return t;
    const s = this.stripFormulaPrefix(t.toString()), r = this.parseForEvaluate(s);
    let c;
    if (s.includes("panels.")) {
      c = {};
      for (const [d, f] of n) {
        const h = d.indexOf("."), b = d.slice(0, h);
        b !== "input" && ((c[b] ??= {})[d.slice(h + 1)] = f);
      }
      if (i?.panelKey) {
        const d = c[i.panelKey] ??= {};
        for (const f of ["l", "w", "t", "q"]) i[f] !== void 0 && (d[f] = i[f]);
      }
      for (const [, d, f] of s.matchAll(/panels\.(\w+)\.(\w+)/g))
        if (c[d]?.[f] === void 0) throw new Error(`Undefined variable in formula: panels.${d}.${f}`);
    }
    return this.evaluate(r, this.valueBag(a, c));
  }
  /**
   * What a panel formula reads: `inputs.x` (an input the formula names but the customer hasn't
   * set reads 0, as it always has), bare input names, `vars.x` and `panels.k.a`. One base per
   * calculation; a formula that mentions panels gets its own layer on top.
   */
  bagBase = null;
  valueBag(t, n) {
    let a = this.bagBase;
    if (!a || a.inputs !== t || a.vars !== this.currentVars) {
      const s = new Proxy(t, {
        has: () => !0,
        get: (r, c) => typeof c == "string" ? r[c] ?? 0 : void 0
      });
      a = this.bagBase = { inputs: t, vars: this.currentVars, bag: { ...t, inputs: s, vars: this.currentVars } };
    }
    if (!n) return a.bag;
    const i = Object.create(a.bag);
    return i.panels = n, i;
  }
  //----------------------------------------------------------------
  // NAMED VALUES (`vars`) — an expression the spec uses in many places (a cabinet's width, a
  // corpus height) written once and calculated once per evaluation, in dependency order. Any
  // formula reads it as `vars.<name>`: panels, hardware, `when`, visibleWhen, and the assembly.
  // A var may use inputs and other vars (not panels — those come later).
  //----------------------------------------------------------------
  /** The spec with `each` expanded — what every calculation reads. Cached per spec object. */
  get expanded() {
    return rh(this.spec);
  }
  /** Every `vars` value for these inputs. Throws on a cycle or an unknown var. */
  calculateVars(t) {
    const n = this.spec?.vars;
    if (!n || !Object.keys(n).length) return {};
    const a = {}, i = /* @__PURE__ */ new Set(), s = (r) => {
      if (r in a) return a[r];
      if (!(r in n)) throw new Dn(`Unknown var: vars.${r}`, "UNKNOWN_VAR");
      if (i.has(r)) throw new Dn(`vars.${r} refers back to itself`, "CIRCULAR_VAR");
      i.add(r);
      const c = n[r];
      let d;
      if (typeof c == "number") d = c;
      else {
        const f = this.isFormula(c) ? this.stripFormulaPrefix(c) : c;
        for (const [, h] of f.matchAll(/vars\.(\w+)/g)) s(h);
        this.currentVars = a, d = Number(this.evaluate(this.parseForEvaluate(f), this.valueBag(t)));
      }
      return i.delete(r), a[r] = d, d;
    };
    for (const r of Object.keys(n)) s(r);
    return a;
  }
  /** The vars of the calculation in progress — read by the formula evaluators below. */
  currentVars = {};
  /** The last panel calculation, by spec object and input values — hardware re-asks for the same one. */
  lastPanels = null;
  calculatePanels(t) {
    const n = this.expanded;
    if (!n?.panels) return {};
    const a = JSON.stringify(t), i = {};
    this.currentVars = this.calculateVars(t);
    for (const [s, r] of Object.entries(n.panels)) {
      if (r.when !== void 0 && !this.isOn(r.when, t)) {
        i[s] = {
          name: r.name,
          material: r.material,
          bandingOptions: {},
          finishOptions: {},
          orientationLock: void 0,
          ...r.cut === !1 ? { cut: !1 } : {},
          ...r.color ? { color: r.color } : {},
          l: 0,
          w: 0,
          t: 0,
          q: 0
        };
        continue;
      }
      const c = this.buildFormulaGraph(s, r), d = this.resolveFormulas(c, r, t, i), f = {
        panelKey: s,
        l: d[`${s}.l`],
        w: d[`${s}.w`],
        t: d[`${s}.t`],
        // Use `??` so a deliberately-zero q (e.g. `inputs.hasDoor` when
        // the customer turned the door off) survives instead of being
        // coerced back to 1. Only undefined falls through to the
        // default — the panel-not-defined case.
        q: d[`${s}.q`] ?? 1
      };
      i[s] = {
        name: r.name,
        material: r.material,
        bandingOptions: eo(r.bandingOptions, t, n.inputs),
        finishOptions: eo(r.finishOptions, t, n.inputs),
        ...r.planingOptions !== void 0 ? { planingOptions: eo(r.planingOptions, t, n.inputs) } : {},
        orientationLock: r.orientationLock !== void 0 ? this.evaluateFormulaWithDeps(r.orientationLock, /* @__PURE__ */ new Map(), t, f) : void 0,
        ...r.cut === !1 ? { cut: !1 } : {},
        ...r.color ? { color: r.color } : {},
        ...f
      };
    }
    return this.lastPanels = { spec: this.spec, key: a, results: i }, i;
  }
  /** A `when` guard: a number, or an expression with or without the leading `=`. */
  isOn(t, n) {
    return typeof t != "string" ? !!t : !!this.evaluate(this.parseForEvaluate(t.trim().replace(/^=\s*/, "")), this.valueBag(n));
  }
  evaluateFormula(t, n, a = {}) {
    if (typeof t == "number") return t;
    if (typeof t == "string") {
      for (const s of lh(t))
        if (!(s in n)) throw new Error(`Input not found: ${s}`);
      const i = t.match(/panels\.(\w+)\.(l|w|t|q)/);
      if (i) {
        const [, s, r] = i;
        if (!a[s])
          throw new Error(`Panel not found: ${s}`);
        return r === "q" ? a[s].q ?? 1 : a[s].dimensions[r];
      }
      return this.evaluate(this.parseForEvaluate(t), { ...n, inputs: n, vars: this.currentVars });
    }
    throw new Error("Invalid formula type");
  }
  tokenize(t) {
    const n = /('(?:\\'|[^'])*'|[0-9.]+|>=|<=|==|!=|&&|\|\||\+|-|\*|\/|>|<|\?|:|\(|\)|!|[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*)/g;
    return t.match(n) || [];
  }
  isValidToken(t) {
    return this.isNumber(t) || this.isVariable(t) || t in this.precedence || t === "(" || t === ")" || this.isIdentifier(t);
  }
  isIdentifier(t) {
    return /^[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*$/.test(t);
  }
  evaluateComparison(t, n, a) {
    switch (t) {
      case ">":
        return n > a;
      case "<":
        return n < a;
      case ">=":
        return n >= a;
      case "<=":
        return n <= a;
      case "==":
        return n === a;
      case "!=":
        return n !== a;
      default:
        throw new Error(`Unsupported comparison operator: ${t}`);
    }
  }
  isNumber(t) {
    return !isNaN(Number(t));
  }
  isVariable(t) {
    return /^[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*$/.test(t);
  }
  toPostfix(t) {
    const n = [], a = [];
    let i = !1;
    for (let s = 0; s < t.length; s++) {
      const r = t[s];
      if (this.isNumber(r) || this.isStringLiteral(r) || this.isIdentifier(r))
        n.push(this.isNumber(r) ? Number(r) : r), i = !0;
      else if (r === "(")
        a.push(r), i = !1;
      else if (r === ")") {
        for (; a.length && a[a.length - 1] !== "("; )
          n.push(a.pop());
        if (a.length === 0)
          throw new Error("Mismatched parentheses");
        a.pop(), i = !0;
      } else if (r === "!") {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] > this.precedence[r]; )
          n.push(a.pop());
        a.push("UNARY_NOT"), i = !1;
      } else if (r === "?") {
        for (; a.length && this.precedence[a[a.length - 1]] > this.precedence[r]; )
          n.push(a.pop());
        a.push(r), i = !1;
      } else if (r === ":") {
        for (; a.length && a[a.length - 1] !== "?"; )
          n.push(a.pop());
        if (a.length === 0)
          throw new Error("Mismatched ternary operator");
        a.pop(), a.push("?:"), i = !1;
      } else if (r === "-" && !i) {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] > this.precedence["!"]; )
          n.push(a.pop());
        a.push("UNARY_MINUS"), i = !1;
      } else if (r in this.precedence) {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] >= this.precedence[r]; )
          n.push(a.pop());
        a.push(r), i = !1;
      } else
        throw new Error(`Invalid token: ${r}`);
    }
    for (; a.length; ) {
      const s = a.pop();
      if (s === "(" || s === ")")
        throw new Error("Mismatched parentheses");
      n.push(s);
    }
    return n;
  }
  /**
   * `parse`, remembered by formula text — for the evaluate paths only, which never modify the tree.
   * A configurator re-evaluates the same formulas (often with the same substituted values) on every
   * input change. Shared across instances; cleared when full so a long session can't grow it.
   */
  parseForEvaluate(t) {
    const n = Ni.get(t);
    if (n !== void 0) return n;
    const a = this.parse(t);
    return Ni.size >= Pc && Ni.clear(), Ni.set(t, a), a;
  }
  parse(t) {
    if (typeof t != "string")
      throw new Error("Parse input must be a string");
    if (!t.trim())
      throw new Error("Empty input");
    const n = this.tokenize(t), a = this.toPostfix(n);
    return this.toFormulaJSON(a);
  }
  isStringLiteral(t) {
    return /^'.*'$/.test(t);
  }
  toFormulaJSON(t) {
    const n = [];
    for (const a of t) {
      if (!(a === "UNARY_MINUS" || a === "UNARY_NOT" || a === "?:")) {
        if (typeof a == "number" || this.isStringLiteral(a.toString()) || this.isVariable(a.toString())) {
          n.push(a);
          continue;
        }
      }
      if (a === "?:") {
        if (n.length < 3)
          throw new Error("Invalid ternary expression");
        const i = n.pop(), s = n.pop(), r = n.pop();
        n.push({
          operation: "ternary",
          condition: r,
          trueExpr: s,
          falseExpr: i
        });
      } else if (a === "UNARY_NOT") {
        if (n.length < 1)
          throw new Error("Invalid expression: insufficient operands for NOT");
        const i = n.pop();
        n.push({
          operation: "!",
          operands: [i]
        });
      } else if (a === "UNARY_MINUS") {
        if (n.length < 1)
          throw new Error("Invalid expression: insufficient operands for negation");
        const i = n.pop();
        n.push({
          operation: "subtract",
          operands: [0, i]
        });
      } else {
        if (n.length < 2)
          throw new Error("Invalid expression: insufficient operands");
        const i = n.pop(), s = n.pop();
        n.push({
          operation: this.getOperation(a.toString()),
          operands: [s, i]
        });
      }
    }
    if (n.length !== 1)
      throw new Error("Invalid expression: too many operands");
    return n[0];
  }
  calculateHardware(t) {
    const n = {}, a = this.expanded;
    this.currentVars = this.calculateVars(t);
    for (const [s, r] of Object.entries(a?.hardware ?? {})) {
      const c = this.evaluateValue(r.q, t), d = this.evaluateValue(r.cost, t);
      n[s] = {
        name: r.name,
        q: Math.ceil(c),
        totalCost: Math.ceil(c) * d
      };
    }
    const i = Object.entries(a?.panels ?? {}).filter(([, s]) => s.cut === !1 && s.hardware);
    if (i.length > 0) {
      const s = this.lastPanels, r = s && s.spec === this.spec && s.key === JSON.stringify(t) ? s.results : this.calculatePanels(t);
      for (const [c, d] of i) {
        const f = Math.ceil(Number(r[c]?.q) || 0);
        if (f <= 0) continue;
        const h = this.evaluateValue(d.hardware.cost, t);
        n[`panel:${c}`] = { name: d.hardware.name || d.name, q: f, totalCost: f * h };
      }
    }
    return n;
  }
  calculateAll(t) {
    this.validateInputs(t);
    const n = this.calculatePanels(t), a = this.calculateHardware(t);
    return {
      inputs: t,
      panels: n,
      hardware: a
    };
  }
  validateInputs(t) {
    if (!this.spec?.inputs) throw new Dn("No input specifications defined", "NO_INPUTS");
    for (const [n, a] of Object.entries(this.spec.inputs)) {
      const i = t[n];
      if (i === void 0)
        throw new Dn(`Missing required input: ${n}`, "MISSING_INPUT");
      if (i < a.min || i > a.max)
        throw new Dn(`Input ${n} value ${i} out of range [min: ${a.min}, max: ${a.max}]`, "INPUT_OUT_OF_RANGE");
    }
  }
  async getSpec() {
    if (this.spec)
      return this.validateSpec(), this.spec;
    if (!this.url) return null;
    try {
      const t = await fetch(this.url);
      if (!t.ok)
        throw new Error(`HTTP error! status: ${t.status}`);
      const n = await t.json();
      return this.spec = n, this.validateSpec(), n;
    } catch (t) {
      return console.error("Error fetching or parsing JSON file:", t), null;
    }
  }
  validateSpec() {
    const t = [];
    return this.spec ? ((!this.spec.inputs || Object.keys(this.spec.inputs).length === 0) && t.push("Specification must contain inputs"), { isValid: t.length === 0, errors: t }) : (t.push("Specification is required"), { isValid: !1, errors: t });
  }
  validateFields(t) {
    if (!this.spec?.inputs)
      throw new Dn("No input specifications defined", "NO_INPUTS");
    const n = Object.keys(this.spec.inputs);
    if (t.length !== n.length)
      throw new Dn(`Expected ${n.length} fields, got ${t.length}`, "INVALID_FIELD_COUNT");
    let a = 0;
    for (const i of t) {
      const s = n[a], r = this.spec.inputs[s];
      if (i.value === null || i.value === void 0)
        throw new Dn(`Missing value for field ${a}`, "MISSING_FIELD_VALUE");
      if (!!!r.optionsFrom && typeof r.min == "number" && typeof r.max == "number" && (i.value < r.min || i.value > r.max))
        throw new Dn(`Field ${a} value ${i.value} out of range [min: ${r.min}, max: ${r.max}]`, "FIELD_OUT_OF_RANGE");
      a++;
    }
  }
  fieldsToInputs(t) {
    const n = Object.keys(this.spec?.inputs || {});
    return t.reduce((a, i, s) => {
      const r = n[s];
      return r && (a[r] = i.value), a;
    }, {});
  }
  getEmptyFields() {
    const t = {};
    return this.spec?.inputs && Object.keys(this.spec.inputs).forEach((n, a) => {
      t[a] = { value: 0 };
    }), t;
  }
  getDefaultFields() {
    const t = {};
    return this.spec?.inputs && Object.values(this.spec.inputs).forEach((n, a) => {
      const i = n.default;
      let s;
      typeof i == "number" ? s = i : typeof i == "boolean" ? s = i ? 1 : 0 : s = 0, t[a] = { value: s };
    }), t;
  }
  calculatePanelsFromFields(t) {
    this.validateFields(t);
    const n = this.fieldsToInputs(t);
    return this.calculatePanels(n);
  }
  calculateHardwareFromFields(t) {
    this.validateFields(t);
    const n = this.fieldsToInputs(t);
    return this.calculateHardware(n);
  }
  calculateAllFromFields(t) {
    this.validateFields(t);
    const n = this.fieldsToInputs(t);
    return this.calculateAll(n);
  }
  getFieldMetadata() {
    const t = [];
    return this.spec?.inputs && Object.entries(this.spec.inputs).forEach(([n, a], i) => {
      t.push({
        index: i,
        name: n,
        label: a.label,
        type: a.type,
        min: a.min,
        max: a.max,
        default: a.default
      });
    }), t;
  }
  /**
   * Evaluate a formula string with custom variables
   * Supports: arithmetic (+,-,*,/), comparison (>,<,>=,<=,==), logical (&&,||,!), ternary (?:)
   * Variables can use dot-notation (e.g., extras.banding.sides.l1)
   *
   * @param formula - Formula string to evaluate (e.g., "l > 100 && w > 50")
   * @param variables - Object containing variable values
   * @returns Evaluated result (number or boolean)
   */
  evaluateExpression(t, n = {}) {
    return this.evaluate(this.parseForEvaluate(t), n);
  }
  /**
   * Validate formula syntax without evaluating
   * Returns validation result with any syntax errors
   *
   * @param formula - Formula string to validate
   * @returns Object with isValid flag and error message if invalid
   */
  validateFormula(t) {
    try {
      return this.parse(t), { isValid: !0 };
    } catch (n) {
      return {
        isValid: !1,
        error: n instanceof Error ? n.message : "Invalid formula"
      };
    }
  }
  /**
   * Parse a formula and return every variable / identifier it references.
   *
   * Uses the engine's own parser so the result reflects what the
   * evaluator will actually look up at runtime — including dot-paths
   * (`analysis.partArea`) treated as single identifiers and string
   * literals correctly excluded.
   *
   * Used by schema-aware validators to spot references to fields that
   * have been renamed or removed from the result schema before evaluation
   * silently falls back.
   *
   * Returns an empty array on syntactically invalid input (callers should
   * combine this with `validateFormula` to distinguish "no refs" from
   * "couldn't parse"). Throws nothing.
   */
  getReferencedIdentifiers(t) {
    const n = /* @__PURE__ */ new Set();
    try {
      const a = this.parse(this.stripFormulaPrefixSafely(t));
      this.collectIdentifiers(a, n);
    } catch {
    }
    return Array.from(n);
  }
  collectIdentifiers(t, n) {
    if (t != null) {
      if (typeof t == "string") {
        this.isStringLiteral(t) || n.add(t);
        return;
      }
      if (typeof t == "object") {
        if (t.operation === "ternary") {
          this.collectIdentifiers(t.condition, n), this.collectIdentifiers(t.trueExpr, n), this.collectIdentifiers(t.falseExpr, n);
          return;
        }
        if (Array.isArray(t.operands))
          for (const a of t.operands) this.collectIdentifiers(a, n);
      }
    }
  }
  /**
   * Mirror of `stripFormulaPrefix` that tolerates non-`=`-prefixed input.
   * Public-method-facing only — internal evaluation paths still use
   * `stripFormulaPrefix` directly after their own `isFormula` check.
   */
  stripFormulaPrefixSafely(t) {
    const n = t.trim();
    return n.startsWith("=") ? n.substring(1).trim() : n;
  }
}
const ch = new Ho({});
function uh(e) {
  const t = e.trim();
  return t.startsWith("=") ? t.substring(1).trim() : t;
}
function Go(e, t) {
  const n = uh(e);
  if (!n) return null;
  try {
    const a = ch.evaluateExpression(n, t), i = Number(a);
    return !Number.isFinite(i) || i < 0 ? null : i;
  } catch (a) {
    return console.error("[extras-formula] evaluation failed", { formula: e, err: a }), null;
  }
}
function dh(e, t) {
  return Go(t, e);
}
function fh(e, t) {
  return Go(t, e);
}
function bl(e, t) {
  return Go(t, e);
}
const Ko = {
  stockL: 0,
  stockW: 0,
  stockCost: 0,
  stockDiscount: 0,
  stockDiscountedCost: 0
};
function ph(e, t, n, a) {
  return {
    length: t,
    edge: e,
    isLongEdge: e === "l1" || e === "l2" ? 1 : 0,
    partL: n.partL,
    partW: n.partW,
    partT: n.partT,
    partQuantity: n.partQuantity,
    ...Ko,
    ...a
  };
}
function mh(e, t, n, a) {
  return {
    area: t,
    face: e,
    partL: n.partL,
    partW: n.partW,
    partT: n.partT,
    partQuantity: n.partQuantity,
    ...Ko,
    ...a
  };
}
function vl(e, t, n, a, i, s) {
  return {
    area: t,
    length: n,
    target: e,
    isFace: a,
    partL: i.partL,
    partW: i.partW,
    partT: i.partT,
    partQuantity: i.partQuantity,
    ...Ko,
    ...s
  };
}
function hh(e) {
  let t = e;
  for (let n = 0; n < 16 && t; n++) {
    if (t instanceof Fa) return t;
    if (typeof t.unwrap == "function") {
      const i = t.unwrap();
      if (i === t) break;
      t = i;
      continue;
    }
    const a = t._def?.innerType ?? t._zod?.def?.innerType;
    if (a && a !== t) {
      t = a;
      continue;
    }
    break;
  }
  return t;
}
function gh(e) {
  const t = e.shape ?? {};
  return Object.entries(t).filter(([, n]) => hh(n) instanceof Fa).map(([n]) => n);
}
function yl(e) {
  const n = (e.split(".").pop() ?? e).replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  return n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
}
gh(fi);
function zo(e) {
  const t = (s) => {
    const r = e.meta[s];
    return {
      name: s,
      label: r?.label ?? yl(s),
      description: r?.description,
      group: r?.group ?? e.defaultGroup
    };
  }, n = e.handCuratedNames.map(t), a = e.relevantOrderKeys.map((s) => ({
    name: `order.${s}`,
    label: yl(s),
    group: "Order"
  })), i = [...n, ...a];
  return { variables: i, variableNames: i.map((s) => s.name) };
}
const bh = {
  length: { group: "Edge", label: "Edge length", description: "This edge's length in mm." },
  edge: { group: "Edge", label: "Edge name", description: "Edge identifier: 'l1' | 'l2' | 'w1' | 'w2'. Compare with quoted strings." },
  isLongEdge: { group: "Edge", label: "Is long edge", description: "1 when the edge is along the long side (l1/l2), else 0." },
  partL: { group: "Part", label: "Part length", description: "Part's long-side dimension (mm)." },
  partW: { group: "Part", label: "Part width", description: "Part's short-side dimension (mm)." },
  partT: { group: "Part", label: "Part thickness", description: "Part thickness (mm)." },
  partQuantity: { group: "Part", label: "Part quantity", description: "Copies of this part in the order." },
  stockL: { group: "Stock", label: "Stock length" },
  stockW: { group: "Stock", label: "Stock width" },
  stockCost: { group: "Stock", label: "Stock cost", description: "Configured cost per sheet (pre-discount)." },
  stockDiscount: { group: "Stock", label: "Stock discount %" },
  stockDiscountedCost: { group: "Stock", label: "Discounted stock cost" }
}, vh = [
  "length",
  "edge",
  "isLongEdge",
  "partL",
  "partW",
  "partT",
  "partQuantity",
  "stockL",
  "stockW",
  "stockCost",
  "stockDiscount",
  "stockDiscountedCost"
], yh = [
  "totalBandingLength",
  // the headline one for banding tiering
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: wh } = zo({
  handCuratedNames: vh,
  meta: bh,
  relevantOrderKeys: yh,
  defaultGroup: "Edge"
}), kh = wh, Sh = {
  area: { group: "Face", label: "Face area", description: "This face's area in mm² (partL × partW)." },
  face: { group: "Face", label: "Face name", description: "Face identifier: 'a' | 'b'. Compare with quoted strings." },
  partL: { group: "Part", label: "Part length" },
  partW: { group: "Part", label: "Part width" },
  partT: { group: "Part", label: "Part thickness" },
  partQuantity: { group: "Part", label: "Part quantity", description: "Copies of this part in the order." },
  stockL: { group: "Stock", label: "Stock length" },
  stockW: { group: "Stock", label: "Stock width" },
  stockCost: { group: "Stock", label: "Stock cost", description: "Configured cost per sheet (pre-discount)." },
  stockDiscount: { group: "Stock", label: "Stock discount %" },
  stockDiscountedCost: { group: "Stock", label: "Discounted stock cost" }
}, xh = [
  "area",
  "face",
  "partL",
  "partW",
  "partT",
  "partQuantity",
  "stockL",
  "stockW",
  "stockCost",
  "stockDiscount",
  "stockDiscountedCost"
], Ih = [
  "totalFinishArea",
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: Ph } = zo({
  handCuratedNames: xh,
  meta: Sh,
  relevantOrderKeys: Ih,
  defaultGroup: "Face"
}), Ch = Ph, Lh = {
  area: { group: "Feature", label: "Face area", description: "Face area in mm² for face-mode planing; 0 for side-mode." },
  length: { group: "Feature", label: "Side length", description: "Side length in mm for side-mode planing; 0 for face-mode." },
  target: { group: "Feature", label: "Target", description: "Location id: 'face.a' | 'face.b' | 'side.l1' | …" },
  isFace: { group: "Feature", label: "Is face", description: "1 when planing a face, 0 when planing a side." },
  partL: { group: "Part", label: "Part length" },
  partW: { group: "Part", label: "Part width" },
  partT: { group: "Part", label: "Part thickness" },
  partQuantity: { group: "Part", label: "Part quantity" },
  stockL: { group: "Stock", label: "Stock length" },
  stockW: { group: "Stock", label: "Stock width" },
  stockCost: { group: "Stock", label: "Stock cost" },
  stockDiscount: { group: "Stock", label: "Stock discount %" },
  stockDiscountedCost: { group: "Stock", label: "Discounted stock cost" }
}, Th = [
  "area",
  "length",
  "target",
  "isFace",
  "partL",
  "partW",
  "partT",
  "partQuantity",
  "stockL",
  "stockW",
  "stockCost",
  "stockDiscount",
  "stockDiscountedCost"
], Eh = [
  "totalPlaningArea",
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: Ah } = zo({
  handCuratedNames: Th,
  meta: Lh,
  relevantOrderKeys: Eh,
  defaultGroup: "Feature"
}), Oh = Ah, En = ee(null);
let Mh = 0;
function Fh(e) {
  const t = e || `action-menu-${++Mh}-${Date.now()}`, n = F({
    get: () => En.value === t,
    set: (h) => {
      h ? En.value = t : En.value === t && (En.value = null);
    }
  }), a = () => {
    En.value = t;
  }, i = () => {
    En.value === t && (En.value = null);
  }, s = () => {
    En.value = null;
  }, r = () => {
    n.value = !n.value;
  }, c = F(() => En.value !== null), d = F(() => En.value), f = F(() => En.value === t);
  return {
    // Instance-specific
    id: kn(ee(t)),
    isOpen: n,
    open: a,
    close: i,
    toggle: r,
    isThisMenuOpen: f,
    // Global singleton state (shared across all instances)
    closeAll: s,
    isAnyMenuOpen: c,
    currentOpenMenuId: d
  };
}
const Nh = { class: "action-menu" }, _h = ["textContent"], Dh = {
  key: 0,
  class: "menu-divider"
}, Rh = {
  key: 1,
  class: "group-label"
}, $h = /* @__PURE__ */ St({
  __name: "ActionMenu",
  props: {
    menuItems: {},
    label: { default: "" },
    showLabel: { type: Boolean, default: !0 },
    icon: { default: () => ["fas", "ellipsis-v"] },
    placement: { default: "bottom-start" },
    closeOnLinkClick: { type: Boolean, default: !0 },
    offset: { default: 8 },
    menuId: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["action"],
  setup(e, { emit: t }) {
    const n = e, a = t, { isOpen: i, close: s, toggle: r } = Fh(n.menuId), c = ee(), d = ee(), f = F(() => n.disabled), h = F(() => n.label || ie("general.actions")), b = F(() => n.showLabel), P = F(() => n.icon), { floatingStyles: v } = Eo(c, d, {
      placement: n.placement,
      whileElementsMounted: Ro,
      middleware: [
        No(n.offset),
        _o(),
        Do({ padding: 8 })
      ]
    }), R = (E) => {
      if (!E) return ["fas", "question"];
      if (typeof E == "function" && (E = E(n)), Array.isArray(E))
        return E;
      if (typeof E == "string") {
        const W = E.split(" ");
        if (W.length >= 2) {
          const ce = W[0], De = W.slice(1).join("-").replace("fa-", "");
          return [ce, De];
        }
        return ["fas", E.replace("fa-", "")];
      }
      return ["fas", "question"];
    }, G = F(() => R(P.value)), le = (E) => typeof E.active == "function" ? E.active(n) : typeof E.active == "boolean" ? E.active : !1, M = (E) => {
      if (!E.href) return !1;
      try {
        const W = typeof E.href == "function" ? E.href(n) : E.href;
        return new URL(W, window.location.origin).origin !== window.location.origin;
      } catch {
        return !1;
      }
    }, U = (E) => E.href ? "a" : "div", Y = (E) => {
      const W = {};
      if (E.href) {
        const ce = typeof E.href == "function" ? E.href(n) : E.href;
        if (W.href = ce, M(E)) {
          const De = typeof E.target == "function" ? E.target(n) : E.target;
          W.target = De || "_blank", W.rel = E.rel || "noopener noreferrer";
        } else if (E.target) {
          const De = typeof E.target == "function" ? E.target(n) : E.target;
          W.target = De;
        }
        E.rel && (W.rel = E.rel);
      }
      return E.attrs && Object.assign(W, E.attrs), W;
    }, X = F(() => n.menuItems.map((E) => {
      const W = { ...E };
      return typeof E.href == "function" && (W.href = E.href(n)), typeof E.icon == "function" && (W.icon = E.icon(n)), typeof E.disabled == "function" && (W.disabled = E.disabled(n)), typeof E.label == "function" && (W.label = E.label(n)), typeof E.variant == "function" && (W.variant = E.variant(n)), typeof E.active == "function" && (W.active = E.active(n)), typeof E.target == "function" && (W.target = E.target(n)), typeof E.show == "function" && (W.show = E.show(n)), W;
    })), I = (E) => {
      E.stopPropagation(), E.preventDefault(), !f.value && r();
    }, C = (E, W) => {
      if (W.stopPropagation(), E.disabled && !E.href) {
        W.preventDefault();
        return;
      }
      if (typeof E.action == "function" && E.action(E) === !1 && E.href) {
        W.preventDefault();
        return;
      }
      a("action", {
        id: E.id,
        item: E
      }), E.href && n.closeOnLinkClick ? s() : E.href || s();
    }, S = (E) => {
      const W = [];
      if (E.variant) {
        const De = typeof E.variant == "function" ? E.variant(n) : E.variant;
        W.push(`variant-${De}`);
      }
      if ((typeof E.disabled == "function" ? E.disabled(n) : E.disabled) && !E.href && W.push("disabled"), le(E) && W.push("active"), E.href && W.push("menu-link"), M(E) && W.push("external-link"), E.class) {
        const De = typeof E.class == "function" ? E.class(n) : E.class;
        W.push(De);
      }
      return W.join(" ");
    }, B = (E) => {
      const W = E.target;
      i.value && c.value && d.value && !c.value.contains(W) && !d.value.contains(W) && s();
    }, q = (E) => {
      E.key === "Escape" && i.value && s();
    };
    return Jt(() => {
      document.addEventListener("click", B), document.addEventListener("keydown", q);
    }), ia(() => {
      document.removeEventListener("click", B), document.removeEventListener("keydown", q);
    }), (E, W) => ($(), J("div", Nh, [
      we("div", {
        ref_key: "trigger",
        ref: c,
        onClick: I,
        class: ht(["actions-btn", { active: _(i), disabled: f.value }])
      }, [
        P.value ? ($(), $e(_(ns), {
          key: 0,
          icon: G.value,
          class: "icon"
        }, null, 8, ["icon"])) : ue("", !0),
        b.value ? ($(), J("span", {
          key: 1,
          class: "label",
          textContent: ye(h.value)
        }, null, 8, _h)) : ue("", !0)
      ], 2),
      ($(), $e(Va, { to: "body" }, [
        _(i) && !f.value ? ($(), J("div", {
          key: 0,
          ref_key: "floating",
          ref: d,
          style: Wt(_(v)),
          class: "smartcut-dropdown-menu",
          "data-app": "smartcut",
          onClick: W[0] || (W[0] = va(() => {
          }, ["stop"]))
        }, [
          ($(!0), J(Dt, null, fn(X.value, (ce, De) => ($(), J(Dt, { key: De }, [
            ce.type === "divider" ? ($(), J("div", Dh)) : ce.type === "group" ? ($(), J("div", Rh, ye(ce.label), 1)) : ce.show !== !1 ? ($(), $e($d(U(ce)), Sn({
              key: 2,
              ref_for: !0
            }, Y(ce), {
              onClick: (je) => C(ce, je),
              id: ce.id,
              class: ["menu-item", S(ce)],
              disabled: ce.disabled && !ce.href
            }), {
              default: pn(() => [
                ce.icon || le(ce) ? ($(), $e(_(ns), {
                  key: 0,
                  icon: le(ce) ? ["fass", "check"] : R(ce.icon)
                }, null, 8, ["icon"])) : ue("", !0),
                we("span", null, ye(ce.label), 1)
              ]),
              _: 2
            }, 1040, ["onClick", "id", "class", "disabled"])) : ue("", !0)
          ], 64))), 128))
        ], 4)) : ue("", !0),
        _(i) && !f.value ? ($(), J("div", {
          key: 1,
          class: "backdrop",
          onClick: W[1] || (W[1] = //@ts-ignore
          (...ce) => _(s) && _(s)(...ce))
        })) : ue("", !0)
      ]))
    ]));
  }
}), Vh = {
  key: 0,
  class: "extras-price-display"
}, Bh = { class: "extras-price-breakdown" }, qh = { class: "extras-price-rate" }, Uh = {
  key: 0,
  class: "extras-price-label"
}, jh = {
  key: 1,
  class: "extras-price-op"
}, Wh = {
  key: 0,
  class: "extras-price-total"
}, Hh = /* @__PURE__ */ St({
  __name: "ExtrasPriceDisplay",
  props: {
    pricePerUnit: { default: void 0 },
    quantity: { default: void 0 },
    quantityUnit: { default: "m" },
    priceLabel: { default: "" },
    formatPrice: { type: Function, default: void 0 }
  },
  setup(e) {
    const t = e, n = F(() => t.quantity !== void 0 && t.quantity > 0), a = (i) => t.formatPrice ? t.formatPrice(i) : i.toFixed(2);
    return (i, s) => e.pricePerUnit !== void 0 ? ($(), J("span", Vh, [
      we("span", Bh, [
        we("strong", qh, ye(a(e.pricePerUnit)), 1),
        e.priceLabel ? ($(), J("span", Uh, ye(e.priceLabel), 1)) : ue("", !0),
        n.value ? ($(), J("span", jh, " × " + ye(e.quantity.toFixed(2)) + ye(e.quantityUnit ? " " + e.quantityUnit : "") + " = ", 1)) : ue("", !0)
      ]),
      n.value ? ($(), J("strong", Wh, ye(a(e.pricePerUnit * e.quantity)), 1)) : ue("", !0)
    ])) : ue("", !0);
  }
}), Gh = /* @__PURE__ */ On(Hh, [["__scopeId", "data-v-2e4e7ac7"]]);
function Xo(e) {
  const t = e.trim();
  if (t.startsWith("#")) {
    const n = t.slice(1);
    if (n.length === 3)
      return {
        r: parseInt(n[0] + n[0], 16),
        g: parseInt(n[1] + n[1], 16),
        b: parseInt(n[2] + n[2], 16)
      };
    if (n.length >= 6)
      return {
        r: parseInt(n.slice(0, 2), 16),
        g: parseInt(n.slice(2, 4), 16),
        b: parseInt(n.slice(4, 6), 16)
      };
  }
  if (t.startsWith("rgb")) {
    const n = t.match(/\d+/g);
    if (n && n.length >= 3)
      return { r: +n[0], g: +n[1], b: +n[2] };
  }
  return null;
}
function Yk(e, t) {
  const n = Xo(e);
  return n ? (0.299 * n.r + 0.587 * n.g + 0.114 * n.b) / 255 > 0.55 ? "#000000" : "#ffffff" : "#000000";
}
function Kh(e, t = 30, n = 75) {
  const a = Xo(e);
  if (!a) return e;
  const i = Xh(a.r, a.g, a.b);
  if (i.l >= t && i.l <= n && i.s >= 25) return e;
  const r = Math.min(n, Math.max(t, i.l)), c = i.s < 25 ? 60 : i.s, [d, f, h] = Zh(i.h, c, r);
  return "#" + [d, f, h].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function Qk(e) {
  const t = zh(e);
  return t === null ? "white" : t > 0.55 ? "#cc1f8c" : "white";
}
function zh(e) {
  const t = Xo(e);
  return t ? (0.299 * t.r + 0.587 * t.g + 0.114 * t.b) / 255 : null;
}
function Xh(e, t, n) {
  const a = e / 255, i = t / 255, s = n / 255, r = Math.max(a, i, s), c = Math.min(a, i, s), d = (r + c) / 2;
  let f = 0, h = 0;
  if (r !== c) {
    const b = r - c;
    switch (h = d > 0.5 ? b / (2 - r - c) : b / (r + c), r) {
      case a:
        f = (i - s) / b + (i < s ? 6 : 0);
        break;
      case i:
        f = (s - a) / b + 2;
        break;
      case s:
        f = (a - i) / b + 4;
        break;
    }
    f *= 60;
  }
  return { h: f, s: h * 100, l: d * 100 };
}
function Zh(e, t, n) {
  t /= 100, n /= 100;
  const a = (1 - Math.abs(2 * n - 1)) * t, i = a * (1 - Math.abs(e / 60 % 2 - 1)), s = n - a / 2;
  let r = 0, c = 0, d = 0;
  return e >= 0 && e < 60 ? (r = a, c = i, d = 0) : e >= 60 && e < 120 ? (r = i, c = a, d = 0) : e >= 120 && e < 180 ? (r = 0, c = a, d = i) : e >= 180 && e < 240 ? (r = 0, c = i, d = a) : e >= 240 && e < 300 ? (r = i, c = 0, d = a) : e >= 300 && e < 360 && (r = a, c = 0, d = i), [
    Math.round((r + s) * 255),
    Math.round((c + s) * 255),
    Math.round((d + s) * 255)
  ];
}
const wl = (e, t, n) => {
  if (t === "unitDependent")
    if (n === "fraction") {
      if (/\/0$/.test(e))
        return {
          value: e,
          valid: !1,
          message: Kt.DIVISION_BY_ZERO
        };
      const a = /^-?\d*(\s+\d*)?(\/\d*)?$/.test(e), i = Zl(e);
      return {
        value: e,
        valid: a || i
      };
    } else {
      const i = /^-?\d*\.?\d*$/.test(e);
      if (i && e !== "" && e !== "-" && e !== "." && !e.endsWith(".")) {
        const s = parseFloat(e);
        if (!isNaN(s))
          return {
            value: s,
            valid: !0
          };
      }
      return {
        value: e,
        // Keep as string for partial inputs
        valid: i
      };
    }
  if (t === "integer") {
    const i = /^-?\d*$/.test(e);
    if (i && e !== "" && e !== "-") {
      const s = parseInt(e, 10);
      if (!isNaN(s))
        return {
          value: s,
          valid: !0
        };
    }
    return {
      value: e,
      // Keep as string for partial inputs
      valid: i
    };
  }
  if (t === "float") {
    const i = /^-?\d*\.?\d*$/.test(e);
    if (i && e !== "" && e !== "-" && e !== "." && !e.endsWith(".")) {
      const s = parseFloat(e);
      if (!isNaN(s))
        return {
          value: s,
          valid: !0
        };
    }
    return {
      value: e,
      // Keep as string for partial inputs
      valid: i
    };
  }
  return { value: e, valid: !0 };
};
function Cc(e) {
  return typeof e.min == "number" ? e.min < 0 : e.allowZero !== !1;
}
function Jh({
  props: e,
  emit: t,
  isMounted: n
}) {
  const a = ee({
    isTyping: !1,
    isMouseDown: !1,
    isComposing: !1,
    lastValidValue: String(e.value ?? "")
  }), i = () => Cc(e), s = (d, f = !1) => {
    if (d == null || d === "") {
      const b = e.required && !e.disableRequiredValidation;
      return e.type === "string" ? b ? { value: null, valid: !1, message: Kt.FIELD_REQUIRED } : { value: d === null ? null : "", valid: !0 } : ff(d, "decimal", b);
    }
    const h = String(d);
    switch (e.type) {
      case "string":
        return { value: h, valid: !0 };
      case "unitDependent":
        if (f)
          return wl(h, e.type, e.numberFormat);
        try {
          const b = he({
            v: d,
            nf: e.numberFormat,
            dp: e.decimalPlaces,
            fr: e.fractionRoundTo
          });
          if (typeof b == "number") {
            let P = b, v = !0, R;
            return typeof e.min == "number" && P < e.min && (P = e.min, v = !1, R = Kt.BELOW_MIN), typeof e.max == "number" && P > e.max && (P = e.max, v = !1, R = Kt.ABOVE_MAX), { value: P, valid: v, message: R };
          }
          return { value: b, valid: !0 };
        } catch (b) {
          return console.warn("Error converting value:", b), {
            value: null,
            valid: !1,
            message: Kt.INVALID_NUMBER
          };
        }
      case "integer":
      case "float":
        if (f)
          return wl(h, e.type);
        try {
          const P = he({
            v: d,
            nf: "decimal"
          });
          if (P === null)
            return e.required && !e.disableRequiredValidation ? { value: null, valid: !1, message: Kt.FIELD_REQUIRED } : { value: null, valid: !0 };
          let v = P;
          if (e.type === "integer" && (v = Math.round(v)), e.allowZero === !1 && v === 0)
            return {
              value: v,
              valid: !1,
              message: Kt.ZERO_NOT_ALLOWED
            };
          let R = !0, G;
          return typeof e.min == "number" && v < e.min && (v = e.min, R = !1, G = Kt.BELOW_MIN), typeof e.max == "number" && v > e.max && (v = e.max, R = !1, G = Kt.ABOVE_MAX), { value: v, valid: R, message: G };
        } catch {
          return {
            value: null,
            valid: !1,
            message: Kt.INVALID_NUMBER
          };
        }
      default:
        return { value: d, valid: !0 };
    }
  }, r = (d, f = !1) => f && e.type === "unitDependent" && e.numberFormat === "fraction" ? !1 : f && (e.type === "integer" || e.type === "float" || e.type === "unitDependent" && e.numberFormat === "decimal") ? typeof d.value == "number" && d.valid : !!(d.valid || d.message === Kt.ZERO_NOT_ALLOWED || d.message === Kt.BELOW_MIN || d.message === Kt.ABOVE_MAX || d.message === Kt.FIELD_REQUIRED && !e.disableRequiredValidation);
  return {
    state: a,
    ...{
      //Handler to set the flag on mouse down
      handleMouseDown: () => {
        n.value && (a.value.isMouseDown = !0);
      },
      //Handler to reset the flag on mouse up
      handleMouseUp: () => {
        n.value && (a.value.isMouseDown = !1);
      },
      handleInput: (d) => {
        if (!n.value) return;
        const f = d.target;
        if (a.value.isMouseDown) {
          const b = s(f.value, !1);
          r(b, !1) && (t("update:value", b.value), t("validation", b, e.id)), a.value.isMouseDown = !1;
          return;
        }
        a.value.isTyping = !0;
        const h = s(f.value, !0);
        t("validation", h, e.id), t("input", f.value), r(h, !0) && t("update:value", h.value);
      },
      handleBlur: (d) => {
        if (!n.value) return;
        a.value.isTyping = !1;
        const f = d.target, h = s(f.value, !1);
        t("validation", h, e.id), r(h) && (t("update:value", h.value), a.value.lastValidValue = String(h.value ?? "")), t("blur", d);
      },
      handleFocus: (d) => {
        n.value && (a.value.isTyping = !0, t("focus", d));
      },
      handleKeydown: (d) => {
        if (n.value && !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(d.key)) {
          if (!["Backspace", "Delete", "Tab", "Enter", "Escape"].includes(d.key)) {
            if (d.key === "-" && !i()) {
              d.preventDefault();
              return;
            }
            if (e.type === "unitDependent" && e.numberFormat === "fraction") {
              const f = d.target, h = f.value, b = f.selectionStart || 0, P = h.substring(0, b);
              if (d.key === "/" && h.includes("/")) {
                d.preventDefault();
                return;
              }
              if (d.key === " " && /\s$/.test(P)) {
                d.preventDefault();
                return;
              }
              /^[-0-9\s/]$/.test(d.key) || d.preventDefault();
            } else (e.type === "integer" || e.type === "float") && ((e.type === "integer" ? /^[-0-9]$/.test(d.key) : /^[-0-9.]$/.test(d.key)) || d.preventDefault());
          }
          if (d.key === "Enter") {
            a.value.isTyping = !1;
            const f = d.target, h = s(f.value, !1);
            t("validation", h, e.id), r(h) && (t("update:value", h.value), a.value.lastValidValue = String(h.value ?? "")), t("enter", h);
          }
          d.key === "Escape" && (a.value.isTyping = !1, t("escape"));
        }
      },
      // Better input pattern for HTML validation
      getInputPattern: () => {
        switch (e.type) {
          case "integer":
            return "-?[0-9]*";
          case "float":
            return "-?[0-9]*\\.?[0-9]*";
          case "unitDependent":
            return e.numberFormat === "fraction" ? "-?([0-9]+( [0-9]+)?)?(/[0-9]+)?" : "-?[0-9]*\\.?[0-9]*";
          default:
            return;
        }
      },
      getInputMode: () => {
        switch (e.type) {
          case "integer":
            return "numeric";
          case "float":
            return "decimal";
          case "unitDependent":
            return e.numberFormat === "fraction" ? "numeric" : "decimal";
          default:
            return "text";
        }
      },
      handleCompositionStart: () => {
        a.value.isComposing = !0;
      },
      handleCompositionEnd: (d) => {
        a.value.isComposing = !1, a.value.isTyping = !1;
        const f = d.target, h = s(f.value, !1);
        t("validation", h, e.id), r(h) && (t("update:value", h.value), a.value.lastValidValue = String(h.value ?? ""));
      },
      handlePaste: (d) => {
        if (!n.value) return;
        const f = d.clipboardData?.getData("text")?.trim() || "";
        if (e.type === "unitDependent" && e.numberFormat === "fraction") {
          const h = f.replace(/[""'']/g, "").replace(/\s+/g, " ");
          if (!Zl(h)) {
            d.preventDefault(), t("validation", {
              value: h,
              valid: !1,
              message: Kt.INVALID_FRACTION_FORMAT
            }, e.id);
            return;
          }
          if (h !== f) {
            d.preventDefault();
            const b = d.target;
            b.value = h;
            const P = s(h, !0);
            t("validation", P, e.id), t("input", h);
          }
        }
        t("paste", d);
      }
    },
    processValue: s
  };
}
function Yh({
  props: e,
  emit: t,
  isMounted: n
}) {
  const a = ee({
    isTyping: !1,
    isComposing: !1,
    lastValidValue: String(e.value ?? "")
  }), i = (s) => {
    if (!e?.output || e.output === "string")
      return {
        value: s,
        valid: !0
      };
    if (e.options && e.options.length > 0) {
      let r = s;
      return e.numberFormat && (e.numberFormat === "fraction" ? r = String(s) : r = Number(s)), e.options.some((d) => d.value === r) ? {
        value: r,
        valid: !0
      } : {
        value: r,
        valid: !1,
        message: "invalid_option"
      };
    }
    return {
      value: s,
      valid: !0
    };
  };
  return {
    state: a,
    processValue: i,
    handleSelectChange: (s) => {
      if (!n.value) return;
      const r = s.target;
      if (e.multiEdit && r.value === " ") {
        t("update:value", null);
        return;
      }
      const c = i(r.value);
      t("validation", c, e.id), c.valid && t("update:value", c.value);
    }
  };
}
function Qh({
  props: e,
  emit: t,
  isMounted: n
}) {
  return {
    handleCheckboxChange: (a) => {
      if (!n.value) return;
      const s = a.target.checked ? e.trueValue : e.falseValue;
      if (s === void 0) {
        console.warn("Checkbox true/false values not properly configured");
        return;
      }
      t("update:value", s);
    },
    handleFocus: (a) => {
      n.value && t("focus", a);
    },
    handleBlur: (a) => {
      n.value && t("blur", a);
    }
  };
}
const eg = ["id", "name", "checked", "disabled", "required", "aria-label", "aria-invalid", "aria-describedby"], tg = /* @__PURE__ */ St({
  __name: "CheckBoxInput",
  props: {
    trueValue: {},
    falseValue: {},
    id: {},
    name: {},
    value: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    required: { type: Boolean },
    issue: { type: Boolean },
    ariaLabel: {},
    errorId: {},
    inputClasses: {},
    decimalPlaces: {},
    fractionRoundTo: {}
  },
  emits: ["update:value", "input", "focus", "blur"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee(!0), s = ee(null), r = F(() => n.value === n.trueValue), {
      handleCheckboxChange: c,
      handleFocus: d,
      handleBlur: f
    } = Qh({
      props: n,
      emit: a,
      isMounted: i
    });
    return (h, b) => ($(), J("input", {
      id: n.id,
      name: n.name || n.id,
      ref_key: "inputRef",
      ref: s,
      type: "checkbox",
      checked: r.value,
      disabled: n.readonly || n.disabled,
      required: n.required,
      "aria-label": n.ariaLabel,
      "aria-invalid": !!n.issue,
      "aria-describedby": n.errorId,
      onChange: b[0] || (b[0] = //@ts-ignore
      (...P) => _(c) && _(c)(...P)),
      onFocus: b[1] || (b[1] = //@ts-ignore
      (...P) => _(d) && _(d)(...P)),
      onBlur: b[2] || (b[2] = //@ts-ignore
      (...P) => _(f) && _(f)(...P))
    }, null, 40, eg));
  }
}), ng = ["for"], si = /* @__PURE__ */ St({
  __name: "InputLabel",
  props: {
    id: {},
    label: {},
    required: { type: Boolean }
  },
  setup(e) {
    return (t, n) => ($(), J("label", {
      for: e.id,
      class: "input-label"
    }, [
      mn(t.$slots, "default", {}, () => [
        xn(ye(e.label), 1)
      ])
    ], 8, ng));
  }
}), Xi = /* @__PURE__ */ new Set();
function ag(e) {
  for (const t of Xi)
    t !== e && t();
}
function Lc(e, t, n = {}, a) {
  const i = ee(null);
  if (a) {
    const h = () => {
      a.value && (a.value = !1);
    };
    Ge(a, (b) => {
      b ? (ag(h), Xi.add(h)) : Xi.delete(h);
    }, { flush: "sync" }), fs(() => {
      Xi.delete(h);
    });
  }
  Jt(() => {
    const h = e.value;
    i.value = h?.closest("dialog") ?? h?.closest(".smartcut-content") ?? document.body;
  });
  const s = [
    No(n.offsetPx ?? 4),
    _o({ padding: n.padding ?? 8 }),
    Do({ padding: n.padding ?? 8 })
  ];
  n.sizeApply && s.push(lp({
    padding: n.padding ?? 8,
    apply: n.sizeApply
  })), n.extraMiddleware && s.push(...n.extraMiddleware);
  const { floatingStyles: r, isPositioned: c } = Eo(e, t, {
    placement: n.placement ?? "bottom-start",
    strategy: "fixed",
    // Passing `open` lets floating-ui reset `isPositioned` to false when
    // the dropdown closes, so the next open starts hidden again until
    // the first middleware run resolves a position. Without this the
    // reveal-on-positioned trick below only works on the first open.
    open: a,
    // `animationFrame: true` runs the recompute on every rAF while the
    // dropdown is open, so the floating element tracks the trigger
    // smoothly during ancestor scrolls instead of lagging behind scroll
    // events. The per-frame work is fine — the dropdown is short-lived.
    whileElementsMounted: (h, b, P) => Ro(h, b, P, { animationFrame: !0 }),
    // `transform: true` (the default) places the dropdown via
    // `transform: translate()`. We pair it with a short CSS transition
    // on transform in `useFloatingDropdownStyle` below so per-frame
    // position updates ease across small jumps instead of stuttering.
    transform: !0,
    middleware: s
  }), d = F(() => ({
    ...r.value,
    visibility: c.value ? "visible" : "hidden",
    opacity: c.value ? 1 : 0,
    transition: "opacity 80ms ease-out"
  }));
  function f() {
    if (!e.value || !t.value) return;
    const h = getComputedStyle(e.value), b = t.value;
    b.style.font = h.font, b.style.color = h.color;
  }
  return {
    floatingStyles: d,
    teleportTarget: i,
    syncFloatingFont: f
  };
}
const ig = ["id", "disabled", "aria-label"], sg = { class: "multiselect__text" }, og = ["placeholder"], rg = { class: "multiselect__list" }, lg = ["checked", "disabled", "onChange"], cg = { class: "multiselect__option-label" }, ug = {
  key: 0,
  class: "multiselect__no-results"
}, dg = /* @__PURE__ */ St({
  __name: "MultiselectInput",
  props: {
    id: {},
    name: {},
    value: {},
    options: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    ariaLabel: {},
    placeholder: {},
    searchable: { type: Boolean, default: !1 }
  },
  emits: ["update:value"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee(!1), s = ee(null), r = ee(), c = ee(), d = ee(null), f = ee(""), { floatingStyles: h, teleportTarget: b, syncFloatingFont: P } = Lc(
      r,
      c,
      {
        sizeApply({ rects: X, availableWidth: I, availableHeight: C, elements: S }) {
          const B = X.reference.width, q = Math.min(I, Math.max(B, 400));
          Object.assign(S.floating.style, {
            maxHeight: `${Math.max(200, C)}px`,
            minWidth: `${B}px`,
            maxWidth: `${q}px`
          });
        }
      },
      i
    ), v = F(() => {
      const X = n.value;
      return X ? Array.isArray(X) ? new Set(X.map(String)) : new Set(String(X).split(",").filter(Boolean)) : /* @__PURE__ */ new Set();
    }), R = F(() => n.options.map((X) => ({
      value: X.value,
      label: X.label ?? String(X.value),
      hidden: X.hidden ?? !1,
      disabled: X.disabled ?? !1
    }))), G = F(() => {
      if (!f.value) return R.value;
      const X = f.value.toLowerCase();
      return R.value.filter(
        (I) => (I.label ?? String(I.value)).toLowerCase().includes(X)
      );
    }), le = F(() => {
      const X = v.value.size;
      if (X === 0) return n.placeholder || ie("general.all");
      if (X === 1) {
        const I = [...v.value][0];
        return R.value.find((S) => String(S.value) === I)?.label || I;
      }
      return ie("general.selected_count", { count: X });
    });
    function M() {
      n.disabled || (i.value = !i.value, i.value && (f.value = "", _t(() => {
        P(), n.searchable && d.value?.focus();
      })));
    }
    function U(X) {
      const I = String(X), C = new Set(v.value);
      C.has(I) ? C.delete(I) : C.add(I), a("update:value", [...C]);
    }
    function Y(X) {
      const I = X.target;
      s.value?.contains(I) || c.value?.contains(I) || (i.value = !1);
    }
    return Jt(() => document.addEventListener("click", Y)), fs(() => document.removeEventListener("click", Y)), (X, I) => ($(), J("div", {
      class: "multiselect",
      ref_key: "rootRef",
      ref: s
    }, [
      we("button", {
        ref_key: "triggerRef",
        ref: r,
        type: "button",
        class: "multiselect__trigger",
        id: n.id,
        disabled: n.disabled,
        "aria-label": n.ariaLabel,
        onClick: M
      }, [
        we("span", sg, ye(le.value), 1)
      ], 8, ig),
      ($(), $e(Va, {
        to: _(b),
        disabled: !_(b)
      }, [
        i.value ? ($(), J("div", {
          key: 0,
          ref_key: "floatingRef",
          ref: c,
          class: "multiselect__dropdown",
          style: Wt(_(h))
        }, [
          n.searchable ? Qi(($(), J("input", {
            key: 0,
            ref_key: "searchRef",
            ref: d,
            "onUpdate:modelValue": I[0] || (I[0] = (C) => f.value = C),
            type: "text",
            class: "multiselect__search",
            placeholder: _(ie)("general.search_placeholder"),
            onClick: I[1] || (I[1] = va(() => {
            }, ["stop"]))
          }, null, 8, og)), [
            [Ul, f.value]
          ]) : ue("", !0),
          we("div", rg, [
            ($(!0), J(Dt, null, fn(G.value, (C) => ($(), J("label", {
              key: C.value,
              class: ht(["multiselect__option", { "multiselect__option--zero": C.hidden }])
            }, [
              we("input", {
                type: "checkbox",
                checked: v.value.has(String(C.value)),
                disabled: C.disabled,
                onChange: (S) => U(C.value)
              }, null, 40, lg),
              we("span", cg, ye(C.label), 1)
            ], 2))), 128)),
            n.searchable && G.value.length === 0 ? ($(), J("div", ug, ye(_(ie)("general.no_matches")), 1)) : ue("", !0)
          ])
        ], 4)) : ue("", !0)
      ], 8, ["to", "disabled"]))
    ], 512));
  }
}), fg = /* @__PURE__ */ On(dg, [["__scopeId", "data-v-a44b4d39"]]), pg = ["id", "name", "value", "disabled", "required", "aria-label", "aria-invalid", "aria-describedby"], mg = ["disabled", "selected"], hg = {
  key: 0,
  value: " "
}, gg = ["hidden", "value", "disabled"], bg = /* @__PURE__ */ St({
  __name: "SelectInput",
  props: {
    options: {},
    selectFirstOptionDisabled: { type: Boolean },
    multiEdit: { type: Boolean },
    numberFormat: {},
    output: {},
    text: {},
    id: {},
    name: {},
    value: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    required: { type: Boolean },
    issue: { type: Boolean },
    ariaLabel: {},
    errorId: {},
    inputClasses: {},
    decimalPlaces: {},
    fractionRoundTo: {}
  },
  emits: ["update:value", "focus", "blur", "validation"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee(!0), s = ee(null), r = F(() => n.options.map((d) => ({
      value: d.value,
      label: d.label?.toUpperCase() ?? d.value?.toString()?.toUpperCase(),
      hidden: d.hidden ?? !1,
      disabled: d.disabled ?? !1
    }))), {
      handleSelectChange: c
    } = Yh({
      props: n,
      emit: a,
      isMounted: i
    });
    return (d, f) => ($(), J("select", Sn(d.$attrs, {
      id: n.id,
      name: n.name || n.id,
      ref_key: "inputRef",
      ref: s,
      value: n.value,
      disabled: n.readonly || n.disabled,
      required: n.required,
      "aria-label": n.ariaLabel,
      "aria-invalid": !!n.issue,
      "aria-describedby": n.errorId,
      onChange: f[0] || (f[0] = //@ts-ignore
      (...h) => _(c) && _(c)(...h))
    }), [
      we("option", {
        value: "",
        disabled: n.selectFirstOptionDisabled,
        selected: !n.value
      }, ye(n.text?.select?.toUpperCase() ?? "SELECT"), 9, mg),
      n.multiEdit ? ($(), J("option", hg, ye(n.text?.delete?.toUpperCase() ?? "DELETE"), 1)) : ue("", !0),
      ($(!0), J(Dt, null, fn(r.value, (h) => ($(), J("option", {
        key: h.value,
        hidden: h.hidden,
        value: h.value,
        disabled: h.disabled
      }, ye(h.label), 9, gg))), 128))
    ], 16, pg));
  }
}), vg = ["id", "name", "value", "inputmode", "type", "placeholder", "disabled", "default", "readonly", "min", "max", "step", "autocomplete", "aria-label", "aria-invalid", "aria-describedby"], Zi = /* @__PURE__ */ St({
  __name: "TextInput",
  props: {
    type: {},
    inputType: {},
    inputMode: {},
    placeholder: {},
    focus: { type: Boolean },
    allowZero: { type: Boolean },
    min: {},
    max: {},
    default: {},
    debounceMs: {},
    numberFormat: {},
    autocomplete: {},
    id: {},
    name: {},
    value: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    required: { type: Boolean },
    issue: { type: Boolean },
    ariaLabel: {},
    errorId: {},
    inputClasses: {},
    decimalPlaces: {},
    fractionRoundTo: {},
    disableRequiredValidation: { type: Boolean, default: !1 }
  },
  emits: ["update:value", "input", "focus", "blur", "validation", "enter", "escape", "paste"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = F(() => n.min ?? (Cc(n) ? void 0 : 0)), s = ee(!0), r = ee(null), {
      handleInput: c,
      handleMouseDown: d,
      handleMouseUp: f,
      handleFocus: h,
      handleBlur: b,
      handleKeydown: P,
      handleCompositionStart: v,
      handleCompositionEnd: R,
      handlePaste: G
    } = Jh({
      props: n,
      emit: a,
      isMounted: s
    }), le = (M) => {
      const U = M.getBoundingClientRect(), Y = window.getComputedStyle(M);
      return U.width > 0 && U.height > 0 && Y.display !== "none" && Y.visibility !== "hidden";
    };
    return Jt(() => {
      yt(n.default) && (n.value === void 0 || n.value === null) && a("update:value", n.default), n.focus && r.value && le(r.value) && _t(() => r.value.focus());
    }), ia(() => {
      s.value = !1;
    }), (M, U) => ($(), J("input", Sn(M.$attrs, {
      id: n.id,
      name: n.name || n.id,
      ref_key: "inputRef",
      ref: r,
      value: n.value,
      inputmode: n.inputMode,
      type: n.inputType,
      placeholder: n.placeholder,
      disabled: n.disabled,
      default: n.default,
      readonly: n.readonly,
      min: i.value,
      max: n.max,
      step: n.inputType === "number" ? n.type === "integer" ? "1" : "any" : void 0,
      autocomplete: n.autocomplete,
      "aria-label": n.ariaLabel,
      "aria-invalid": !!n.issue,
      "aria-describedby": n.errorId,
      onInput: U[0] || (U[0] = //@ts-ignore
      (...Y) => _(c) && _(c)(...Y)),
      onFocus: U[1] || (U[1] = //@ts-ignore
      (...Y) => _(h) && _(h)(...Y)),
      onBlur: U[2] || (U[2] = //@ts-ignore
      (...Y) => _(b) && _(b)(...Y)),
      onKeydown: U[3] || (U[3] = //@ts-ignore
      (...Y) => _(P) && _(P)(...Y)),
      onCompositionstart: U[4] || (U[4] = //@ts-ignore
      (...Y) => _(v) && _(v)(...Y)),
      onCompositionend: U[5] || (U[5] = //@ts-ignore
      (...Y) => _(R) && _(R)(...Y)),
      onPaste: U[6] || (U[6] = //@ts-ignore
      (...Y) => _(G) && _(G)(...Y)),
      onMousedown: U[7] || (U[7] = //@ts-ignore
      (...Y) => _(d) && _(d)(...Y)),
      onMouseup: U[8] || (U[8] = //@ts-ignore
      (...Y) => _(f) && _(f)(...Y))
    }), null, 16, vg));
  }
}), yg = ["data-field-id"], wg = {
  key: 0,
  class: "input-label-group"
}, kg = {
  key: 1,
  class: "password-input-wrapper"
}, Sg = ["aria-label"], xg = {
  key: 2,
  class: "clearable-input-wrapper"
}, Ig = ["aria-label", "title"], Pg = ["disabled", "selected"], Cg = {
  key: 0,
  value: " "
}, Lg = ["hidden", "value", "disabled"], Tg = ["id", "name", "value", "disabled"], Eg = {
  key: 7,
  class: "slider-wrapper"
}, Ag = ["id", "name", "value", "min", "max", "step", "disabled", "readonly"], Og = ["for"], Mg = {
  key: 8,
  class: "clearable-input-wrapper clearable-input-wrapper--textarea"
}, Fg = ["id", "name", "value", "placeholder", "disabled", "readonly", "required", "rows", "autocomplete"], Ng = ["aria-label", "title"], _g = ["id", "name", "value", "placeholder", "disabled", "readonly", "required", "rows", "autocomplete"], Dg = {
  key: 2,
  class: "help-text"
}, Rg = /* @__PURE__ */ St({
  inheritAttrs: !1,
  __name: "InputField",
  props: {
    value: { default: null },
    id: { default: "" },
    name: { default: void 0 },
    type: { default: "string" },
    focus: { type: Boolean, default: !1 },
    label: { default: "" },
    enableLabel: { type: Boolean, default: !0 },
    labelPosition: { default: void 0 },
    output: { default: null },
    options: { default: () => [] },
    selectFirstOptionDisabled: { type: Boolean, default: !0 },
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    allowZero: { type: Boolean, default: !0 },
    trueValue: { default: !0 },
    falseValue: { default: !1 },
    default: { default: null },
    numberFormat: { default: "decimal" },
    shouldConvertNumberFormat: { type: Boolean, default: !0 },
    min: { default: null },
    max: { default: null },
    custom: { type: Boolean, default: !1 },
    multiEdit: { type: Boolean, default: !1 },
    text: { default: () => ({ select: ie("actions.select"), delete: ie("actions.delete") }) },
    issue: { type: Boolean, default: !1 },
    warning: { type: Boolean, default: !1 },
    additional: {},
    debounceMs: {},
    inputClasses: {},
    ariaLabel: {},
    autocomplete: { default: void 0 },
    searchable: { type: Boolean, default: !1 },
    disableRequiredValidation: { type: Boolean, default: !1 },
    rows: { default: 3 },
    info: { default: "" },
    step: {},
    clearable: { type: Boolean, default: !1 },
    clampColor: { type: Boolean, default: !0 },
    spacing: { default: "default" }
  },
  emits: ["update:value", "validation", "blur"],
  setup(e, { emit: t }) {
    const n = t, a = e, i = ee(null), s = ee(null), r = ee(!0), c = ee(a.numberFormat), d = ee(!1), f = F(() => a.custom ? "custom-" + a.id : a.id), h = F(() => `${f.value}-error`), b = F(() => a.label || a.placeholder), P = F(() => ke(a.type, a.numberFormat, d.value)), v = F(() => it(a.type, a.numberFormat)), R = F(() => typeof a.value == "string" && a.value.length > 0), G = (te) => a.clampColor ? Kh(te) : te, le = F(() => R.value ? G(a.value) : "#ffffff"), M = (te) => {
      const Ie = te.target.value;
      n("update:value", G(Ie));
    }, U = () => {
      n("update:value", null);
    }, Y = F(() => {
      const te = a.value;
      if (typeof te == "number" && Number.isFinite(te)) return te;
      const Ie = parseFloat(te);
      return Number.isFinite(Ie) ? Ie : typeof a.default == "number" && Number.isFinite(a.default) ? a.default : typeof a.min == "number" ? a.min : 0;
    }), X = (te) => {
      const Ie = te.target.value, qe = parseFloat(Ie);
      n("update:value", Number.isFinite(qe) ? qe : null);
    }, I = F(() => ["string", "integer", "float", "unitDependent", "password", "email", "tel"].includes(a.type)), C = F(() => a.value !== null && a.value !== void 0 && a.value !== "");
    function S() {
      const te = I.value && ["integer", "float", "unitDependent"].includes(a.type) ? null : "";
      n("update:value", te);
    }
    const B = F(() => {
      let te = a.value;
      if (a.multiEdit && (te === 0 || te === 1)) return null;
      if (a.type !== "unitDependent" || !te) return te;
      try {
        return he({ v: te, nf: a.numberFormat });
      } catch {
        return a.numberFormat === "decimal" ? 0 : "0";
      }
    }), q = F(() => a.options.map((te) => ({
      value: te.value,
      label: te.label || te.value?.toString(),
      hidden: te.hidden || !1,
      disabled: te.disabled || !1
    }))), E = F(() => q.value.map((te) => {
      const Ie = te.label ? ie(te.label) : te.value?.toString();
      return {
        ...te,
        // Translate the label key first, then uppercase the translated result
        label: Ie?.toUpperCase() || te.value?.toString().toUpperCase()
      };
    })), W = F(() => ({
      input: !0,
      issue: a.issue || !r.value,
      warning: a.warning,
      required: a.required,
      disabled: a.disabled,
      // See the `spacing` prop. `field-spaced` predates it and is still set
      // directly by some callers, so the class is the contract, not the prop.
      "field-spaced": a.spacing === "spaced",
      "field-flush": a.spacing === "none"
    })), ce = F(() => ({
      id: f.value,
      name: a.name,
      value: a.value,
      disabled: a.disabled,
      readonly: a.readonly,
      required: a.required,
      "aria-label": b.value,
      "aria-invalid": !!a.issue,
      "aria-describedby": a.issue ? h.value : void 0
    })), De = F(() => ({
      ...ce.value,
      type: a.type,
      inputMode: v.value,
      inputType: P.value,
      placeholder: a.placeholder,
      allowZero: a.allowZero,
      min: a.min,
      max: a.max,
      focus: a.focus,
      numberFormat: a.numberFormat,
      default: a.default,
      disableRequiredValidation: a.disableRequiredValidation,
      autocomplete: a.autocomplete
    })), je = F(() => ({
      ...ce.value,
      trueValue: a.trueValue,
      falseValue: a.falseValue
    })), pt = F(() => ({
      ...ce.value,
      options: E.value,
      selectFirstOptionDisabled: a.selectFirstOptionDisabled,
      multiEdit: a.multiEdit,
      numberFormat: a.numberFormat,
      text: a.text,
      output: a.output
    })), gt = F(() => (a.text?.select || ie("actions.select")).toUpperCase()), Ze = F(() => (a.text?.delete || ie("actions.delete")).toUpperCase()), Je = (te) => {
      s.value = te;
    }, xt = F(() => a.labelPosition ?? (a.type === "checkbox" ? "last" : "first")), ge = (te) => a.label && a.enableLabel && xt.value === te, ke = (te, Ie, qe) => {
      switch (te) {
        case "integer":
        case "float":
          return "number";
        case "unitDependent":
          return Ie === "fraction" ? "text" : "number";
        case "password":
          return qe ? "text" : "password";
        case "email":
          return "email";
        case "tel":
          return "tel";
        default:
          return "text";
      }
    }, it = (te, Ie) => {
      if (te === "unitDependent")
        return Ie === "fraction" ? "text" : "decimal";
      switch (te) {
        case "integer":
          return "numeric";
        case "float":
          return "decimal";
        case "email":
          return "email";
        case "tel":
          return "tel";
        case "string":
          return "text";
        default:
          return "text";
      }
    }, We = (te) => {
      n("update:value", te);
    }, fe = (te, Ie) => {
      te.valid === void 0 || te.valid === !0 ? (r.value = !0, n("validation", i.value, te)) : te.valid === !1 && te.message && (r.value = !1, console.warn(`Field validation error for field ${Ie} - ${te.message}`), n("validation", i.value, te));
    }, se = () => {
      n("blur");
    };
    return Ge(() => a.numberFormat, (te, Ie) => {
      if (a.shouldConvertNumberFormat !== !1) {
        if (a.type === "unitDependent" && te !== Ie && a.value !== null && a.value !== void 0 && a.value !== "")
          try {
            const qe = he({ v: a.value, nf: te });
            n("update:value", qe);
          } catch {
            n("update:value", te === "decimal" ? 0 : "0");
          }
        c.value = te;
      }
    }), (te, Ie) => ($(), J("div", {
      ref_key: "fieldRef",
      ref: i,
      class: ht(["input-wrapper", [W.value, te.$attrs.class]]),
      "data-field-id": f.value
    }, [
      e.type === "checkbox" ? ($(), J("div", wg, [
        ge("first") ? ($(), $e(si, {
          key: 0,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: pn(() => [
            mn(te.$slots, "label", {}, () => [
              xn(ye(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ue("", !0),
        e.type === "checkbox" ? ($(), $e(tg, Sn({
          key: 1,
          ref: Je,
          type: "checkbox"
        }, je.value, {
          value: e.value,
          "onUpdate:value": Ie[0] || (Ie[0] = (qe) => n("update:value", qe))
        }), null, 16, ["value"])) : ue("", !0),
        ge("last") ? ($(), $e(si, {
          key: 2,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: pn(() => [
            mn(te.$slots, "label", {}, () => [
              xn(ye(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ue("", !0)
      ])) : ($(), J(Dt, { key: 1 }, [
        ge("first") ? ($(), $e(si, {
          key: 0,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: pn(() => [
            mn(te.$slots, "label", {}, () => [
              xn(ye(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ue("", !0),
        e.type === "password" ? ($(), J("div", kg, [
          ct(Zi, Sn({ ref: Je }, De.value, {
            name: a.name,
            "input-type": P.value,
            "input-mode": v.value,
            value: B.value,
            "disable-required-validation": e.disableRequiredValidation,
            onValidation: fe,
            "onUpdate:value": We,
            onBlur: se
          }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"]),
          we("button", {
            type: "button",
            class: "password-toggle c-btn--unstyled",
            "aria-label": d.value ? _(ie)("general.hide_password") : _(ie)("general.show_password"),
            onClick: Ie[1] || (Ie[1] = (qe) => d.value = !d.value)
          }, ye(d.value ? "🙈" : "👁"), 9, Sg)
        ])) : I.value && e.clearable ? ($(), J("div", xg, [
          ct(Zi, Sn({ ref: Je }, De.value, {
            name: a.name,
            "input-type": P.value,
            "input-mode": v.value,
            value: B.value,
            "disable-required-validation": e.disableRequiredValidation,
            onValidation: fe,
            "onUpdate:value": We,
            onBlur: se
          }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"]),
          C.value && !e.disabled && !e.readonly ? ($(), J("button", {
            key: 0,
            type: "button",
            class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn clearable-input__clear",
            "aria-label": _(ie)("actions.clear"),
            title: _(ie)("actions.clear"),
            onClick: S
          }, "×", 8, Ig)) : ue("", !0)
        ])) : I.value ? ($(), $e(Zi, Sn({
          key: 3,
          ref: Je
        }, De.value, {
          name: a.name,
          "input-type": P.value,
          "input-mode": v.value,
          value: B.value,
          "disable-required-validation": e.disableRequiredValidation,
          onValidation: fe,
          "onUpdate:value": We,
          onBlur: se
        }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"])) : e.type === "select" ? ($(), $e(bg, Sn({
          key: 4,
          ref: Je
        }, pt.value, {
          name: a.name,
          "onUpdate:value": Ie[2] || (Ie[2] = (qe) => n("update:value", qe))
        }), {
          default: pn(() => [
            we("option", {
              value: "",
              disabled: e.selectFirstOptionDisabled,
              selected: !e.value
            }, ye(gt.value), 9, Pg),
            e.multiEdit ? ($(), J("option", Cg, ye(Ze.value), 1)) : ue("", !0),
            ($(!0), J(Dt, null, fn(E.value, (qe) => ($(), J("option", {
              key: qe.value,
              hidden: qe.hidden,
              value: qe.value,
              disabled: qe.disabled
            }, ye(qe.label), 9, Lg))), 128))
          ]),
          _: 1
        }, 16, ["name"])) : e.type === "multiselect" ? ($(), $e(fg, {
          key: 5,
          ref: Je,
          id: f.value,
          name: a.name,
          value: e.value,
          options: q.value,
          disabled: e.disabled,
          readonly: e.readonly,
          "aria-label": b.value,
          placeholder: e.placeholder,
          searchable: a.searchable,
          "onUpdate:value": Ie[3] || (Ie[3] = (qe) => n("update:value", qe))
        }, null, 8, ["id", "name", "value", "options", "disabled", "readonly", "aria-label", "placeholder", "searchable"])) : e.type === "color" ? ($(), J("input", {
          key: 6,
          id: f.value,
          name: a.name || f.value,
          ref: Je,
          type: "color",
          value: le.value,
          class: ht({ "color-input--empty": !R.value }),
          disabled: e.disabled,
          onChange: M,
          onContextmenu: va(U, ["prevent"])
        }, null, 42, Tg)) : e.type === "slider" ? ($(), J("div", Eg, [
          we("input", {
            id: f.value,
            name: a.name || f.value,
            ref: Je,
            type: "range",
            class: "slider-input",
            value: Y.value,
            min: a.min ?? 0,
            max: a.max ?? 100,
            step: a.step ?? 1,
            disabled: e.disabled,
            readonly: e.readonly,
            onInput: X
          }, null, 40, Ag),
          we("output", {
            class: "slider-output",
            for: f.value
          }, ye(Y.value), 9, Og)
        ])) : e.type === "textarea" && e.clearable ? ($(), J("div", Mg, [
          we("textarea", {
            id: f.value,
            name: a.name || f.value,
            ref: Je,
            value: e.value,
            placeholder: e.placeholder,
            disabled: e.disabled,
            readonly: e.readonly,
            required: e.required,
            rows: e.rows,
            autocomplete: e.autocomplete,
            onInput: Ie[4] || (Ie[4] = (qe) => n("update:value", qe.target.value)),
            onBlur: se
          }, null, 40, Fg),
          C.value && !e.disabled && !e.readonly ? ($(), J("button", {
            key: 0,
            type: "button",
            class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn clearable-input__clear",
            "aria-label": _(ie)("actions.clear"),
            title: _(ie)("actions.clear"),
            onClick: S
          }, "×", 8, Ng)) : ue("", !0)
        ])) : e.type === "textarea" ? ($(), J("textarea", {
          key: 9,
          id: f.value,
          name: a.name || f.value,
          ref: Je,
          value: e.value,
          placeholder: e.placeholder,
          disabled: e.disabled,
          readonly: e.readonly,
          required: e.required,
          rows: e.rows,
          autocomplete: e.autocomplete,
          onInput: Ie[5] || (Ie[5] = (qe) => n("update:value", qe.target.value)),
          onBlur: se
        }, null, 40, _g)) : ue("", !0),
        ge("last") ? ($(), $e(si, {
          key: 10,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: pn(() => [
            mn(te.$slots, "label", {}, () => [
              xn(ye(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ue("", !0)
      ], 64)),
      e.info ? ($(), J("small", Dg, ye(e.info), 1)) : ue("", !0),
      mn(te.$slots, "default", {}, void 0, !0)
    ], 10, yg));
  }
}), oi = /* @__PURE__ */ On(Rg, [["__scopeId", "data-v-db89a57f"]]), $g = {
  key: 0,
  class: "loading-spinner__label"
}, Vg = /* @__PURE__ */ St({
  __name: "LoadingSpinner",
  props: {
    size: { default: "medium" },
    label: { default: "" },
    block: { type: Boolean, default: !1 },
    fullPage: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => ($(), J("div", {
      class: ht(["loading-spinner", [
        `loading-spinner--${e.size}`,
        {
          "loading-spinner--block": e.block || e.fullPage,
          "loading-spinner--full-page": e.fullPage
        }
      ]]),
      role: "status",
      "aria-live": "polite"
    }, [
      n[0] || (n[0] = we("span", {
        class: "loading-spinner__circle",
        "aria-hidden": "true"
      }, null, -1)),
      e.label ? ($(), J("span", $g, ye(e.label), 1)) : ue("", !0)
    ], 2));
  }
}), Tc = /* @__PURE__ */ On(Vg, [["__scopeId", "data-v-ef6d8370"]]), Bg = {
  key: 0,
  class: "action-bar"
}, qg = { class: "add-custom" }, Ug = ["disabled"], jg = {
  key: 0,
  class: "extras-row"
}, Wg = { class: "c-field-action extras-field-group" }, Hg = ["disabled", "title", "onClick"], Gg = {
  key: 0,
  class: "price"
}, Kg = {
  key: 0,
  class: "formula-price"
}, zg = {
  key: 0,
  class: "price-label"
}, Xg = /* @__PURE__ */ St({
  __name: "ExtrasInputs",
  props: {
    translate: { type: Boolean, default: !0 },
    shape: {},
    shapeIndex: { default: 0 },
    extraType: {},
    extraLabel: {},
    allOptions: {},
    labels: {},
    userFriendlyFieldMap: {},
    partColumns: {},
    orientationModel: { default: 0 },
    stockGrain: { default: "n" },
    allowCustomNames: { type: Boolean, default: !1 },
    customNames: { default: () => [] },
    usedNames: { default: () => [] },
    existingTypes: {},
    enablePricing: { type: Boolean, default: !0 },
    priceLabel: { default: "" },
    pricing: { default: () => ({}) },
    formulas: { default: () => ({}) },
    displayNames: { default: () => ({}) },
    locations: { default: () => [] },
    locationGroups: { default: () => [] },
    getPrice: {},
    formatPrice: {},
    getAvailablePricingOptions: {},
    findExtrasPrice: {},
    debug: { type: Boolean, default: !1 },
    catalogueKey: { default: "" },
    catalogueExtraId: { default: "" },
    extraName: { default: "" },
    pricePerLength: { default: void 0 },
    catalogueMaxGap: { default: void 0 },
    cataloguePerSide: { type: Boolean, default: !1 },
    codes: { default: void 0 }
  },
  emits: ["update-all", "set", "custom-name-added", "custom-name-deleted", "changed"],
  setup(e, { emit: t }) {
    const n = rn({
      loader: () => import("./CatalogueBandingExtra-N0uqIIYd.js"),
      loadingComponent: () => Vd(Tc, { size: "small", label: ie("ecommerce.extras.loading_banding") }),
      delay: 200
    }), a = rn(() => import("./ObjectViewer-CooeDF0S.js")), i = !1, s = e, r = F(() => (s.extraType === "banding" || s.extraType === "finish" || s.extraType === "planing") && !!s.catalogueKey), c = t, {
      mode: d,
      shouldShowAll: f,
      supportsFaces: h,
      supportsSides: b,
      canDelete: P,
      getLocationLabel: v,
      getInputType: R,
      getInputConfigForLocation: G,
      getSelectOptions: le,
      getPriceDisplay: M,
      getCalculatedPrice: U,
      shouldShowDeleteButton: Y,
      getLocationGroup: X,
      isLocationVisible: I,
      handleInputChange: C,
      handleDelete: S
    } = _p({
      shape: yn(s, "shape"),
      extraType: s.extraType,
      allOptions: yn(s, "allOptions"),
      labels: s.labels,
      userFriendlyFieldMap: s.userFriendlyFieldMap,
      allowCustomNames: s.allowCustomNames,
      customNames: yn(s, "customNames"),
      enablePricing: s.enablePricing,
      pricing: s.pricing,
      displayNames: yn(s, "displayNames"),
      orientationModel: s.orientationModel,
      stockGrain: s.stockGrain,
      getAvailablePricingOptions: s.getAvailablePricingOptions,
      getPrice: s.getPrice,
      formatPrice: s.formatPrice,
      findExtrasPrice: s.findExtrasPrice,
      locations: yn(s, "locations"),
      locationGroups: yn(s, "locationGroups")
    }), {
      newCustomName: B,
      canAddCustomName: q,
      isActionMenuDisabled: E,
      customNameActions: W,
      handleAddCustomName: ce,
      handleCustomNameAction: De
    } = Mp({
      extraType: s.extraType,
      customNames: yn(s, "customNames"),
      usedNames: yn(s, "usedNames"),
      allowCustomNames: s.allowCustomNames,
      getSelectOptions: le,
      onCustomNameAdded: (pe) => c("custom-name-added", s.extraType, pe),
      onCustomNameDeleted: (pe) => c("custom-name-deleted", s.extraType, pe)
    }), {
      renderLocations: je,
      getInputId: pt,
      getDeleteConfig: gt
    } = Fp({
      extraType: s.extraType,
      allOptions: s.allOptions,
      labels: s.labels,
      shapeIndex: s.shapeIndex || 0,
      enablePricing: s.enablePricing,
      shouldShowAll: f,
      getInputType: R,
      getInputConfig: (pe, xe) => G(pe, xe),
      getAllInputConfig: (pe) => G("all", pe),
      getInputConfigForLocation: G,
      canDelete: P,
      getLocationLabel: v,
      shouldShowDeleteButton: Y,
      locations: yn(s, "locations"),
      locationGroups: yn(s, "locationGroups"),
      shape: yn(s, "shape"),
      orientationModel: s.orientationModel
    }), Ze = ee(!1), Je = ee(null), xt = ee("auto"), ge = F(() => `${je.value.filter((xe) => I(xe)).map((xe) => v(xe)).join("|")}::${JSON.stringify(s.allOptions)}`), ke = (pe) => [...pe.querySelectorAll(":scope > .c-field-action > .input-wrapper")], it = async () => {
      const pe = Je.value;
      if (!pe) return;
      const xe = [...pe.querySelectorAll(".extras-row")];
      xt.value = "auto", xe.forEach((lt) => ke(lt).forEach((Ee) => Ee.style.removeProperty("--col-w"))), await _t();
      let Oe = 0;
      pe.querySelectorAll(".extras-location-label").forEach((lt) => {
        Oe = Math.max(Oe, lt.offsetWidth);
      }), Oe > 0 && (xt.value = `${Math.ceil(Oe)}px`);
      const Ne = [], Ye = xe.map(ke);
      Ye.forEach((lt) => lt.forEach((Ee, Ae) => {
        Ne[Ae] = Math.max(Ne[Ae] ?? 0, Ee.offsetWidth);
      })), Ye.forEach((lt) => lt.forEach((Ee, Ae) => {
        Ee.style.setProperty("--col-w", `${Math.ceil(Ne[Ae])}px`);
      }));
    };
    Ge(ge, () => {
      it();
    }, { flush: "post" });
    const We = F(() => (pe) => {
      const xe = X(pe);
      return xe === "all" || xe === "faces" || xe === "sides";
    }), fe = F(() => (pe) => Oa(s.extraType).includes(pe) ? ri(pe) === "face" : !1), se = F(() => (pe) => Oa(s.extraType).includes(pe) ? ri(pe) === "side" : !1), te = (pe) => {
      const xe = M(pe);
      return !!xe && xe !== "N/A";
    };
    function Ie(pe) {
      const Oe = s.shape?.extras?.[s.extraType];
      if (!Oe) return null;
      if (pe.startsWith("side.")) {
        const Ne = pe.replace(/^side\./, ""), Ye = Oe.sides?.[Ne];
        return typeof Ye == "string" && Ye ? Ye : null;
      }
      if (pe.startsWith("face.")) {
        const Ne = pe.replace(/^face\./, ""), Ye = Oe.faces?.[Ne];
        return typeof Ye == "string" && Ye ? Ye : null;
      }
      return null;
    }
    const qe = (pe) => {
      const xe = Ie(pe);
      if (!xe) return null;
      const Oe = s.formulas?.[xe];
      if (!Oe) return null;
      const Ne = Number(s.shape?.l) || 0, Ye = Number(s.shape?.w) || 0, lt = Number(s.shape?.t) || 0, Ee = Number(s.shape?.q) || 1, Ae = { partL: Ne, partW: Ye, partT: lt, partQuantity: Ee }, At = {}, Vt = s.extraType === "banding" ? kh : s.extraType === "finish" ? Ch : s.extraType === "planing" ? Oh : [];
      for (const Ot of Vt)
        Ot.startsWith("order.") && (At[Ot] = 0);
      if (s.extraType === "banding" && pe.startsWith("side.")) {
        const Ot = pe.replace(/^side\./, "");
        return dh(ph(Ot, Ot === "l1" || Ot === "l2" ? Ne : Ye, Ae, At), Oe);
      }
      if (s.extraType === "finish" && pe.startsWith("face.")) {
        const Ot = pe.replace(/^face\./, "");
        return fh(mh(Ot, Ne * Ye, Ae, At), Oe);
      }
      if (s.extraType === "planing") {
        if (pe.startsWith("face.")) {
          const Ot = pe.replace(/^face\./, "");
          return bl(vl(`face.${Ot}`, Ne * Ye, 0, 1, Ae, At), Oe);
        }
        if (pe.startsWith("side.")) {
          const Ot = pe.replace(/^side\./, ""), Vn = Ot === "l1" || Ot === "l2" ? Ne : Ye;
          return bl(vl(`side.${Ot}`, 0, Vn, 0, Ae, At), Oe);
        }
      }
      return null;
    }, oe = (pe) => {
      const xe = qe(pe);
      return typeof xe == "number" && Number.isFinite(xe);
    }, be = (pe) => s.formatPrice ? s.formatPrice(pe) : pe.toFixed(2), Ue = (pe) => {
      const xe = U(pe);
      return typeof xe == "number" && Number.isFinite(xe) ? xe : void 0;
    }, ze = (pe) => {
      if (Oa(s.extraType).includes(pe))
        return Gr(s.shape, pe).quantity;
    }, Rt = (pe) => Oa(s.extraType).includes(pe) ? Gr(s.shape, pe).unit : "m", $t = F(() => (pe) => s.shape.issues?.some((xe) => xe.category?.includes("extras") && xe.field?.some((Oe) => Oe[0] === "extras" && Oe[1] === s.extraType && Oe[2] === pe)) ?? !1);
    return Jt(() => {
      const xe = s.shape.extras?.[s.extraType];
      if (!xe || typeof xe != "object") {
        Ze.value = !0, console.error(`Missing or invalid ${s.extraType} in shape`);
        return;
      }
      if (h.value && !("faces" in xe)) {
        Ze.value = !0, console.error(`Missing faces property in ${s.extraType}`);
        return;
      }
      if (b.value && !("sides" in xe)) {
        Ze.value = !0, console.error(`Missing sides property in ${s.extraType}`);
        return;
      }
      it();
    }), (pe, xe) => {
      const Oe = Ba("Icon");
      return Ze.value ? ue("", !0) : ($(), J("div", {
        key: 0,
        class: ht(["extras group", [e.extraType]]),
        style: Wt({ "grid-column-end": "span " + e.partColumns })
      }, [
        e.allowCustomNames ? ($(), J("div", Bg, [
          we("div", qg, [
            ct(Zi, {
              id: `${e.extraType}-custom-input-${e.shapeIndex}`,
              type: "string",
              "input-type": "text",
              value: _(B),
              placeholder: _(dn)("ecommerce.extras.add_type", { type: _(li)(e.extraType) }),
              style: { flex: "1" },
              "onUpdate:value": xe[0] || (xe[0] = (Ne) => B.value = Ne || ""),
              onKeydown: jl(_(ce), ["enter"])
            }, null, 8, ["id", "value", "placeholder", "onKeydown"]),
            we("button", {
              type: "button",
              class: "c-btn c-btn--primary c-btn--sm",
              disabled: !_(q),
              onClick: xe[1] || (xe[1] = //@ts-ignore
              (...Ne) => _(ce) && _(ce)(...Ne))
            }, ye(_(ie)("actions.add")), 9, Ug)
          ]),
          ct($h, {
            "menu-items": _(W),
            icon: ["fass", "bars"],
            "show-label": !1,
            "show-chevron": !1,
            disabled: _(E),
            onAction: _(De)
          }, null, 8, ["menu-items", "disabled", "onAction"])
        ])) : ue("", !0),
        r.value ? ($(), $e(_(n), {
          key: 1,
          shape: s.shape,
          "shape-index": s.shapeIndex,
          "extra-type": s.extraType,
          "catalogue-key": s.catalogueKey,
          "extra-id": s.catalogueExtraId,
          "extra-name": s.extraName,
          locations: s.locations,
          "price-per-length": s.pricePerLength,
          pricing: s.pricing,
          "price-label": s.priceLabel,
          "format-price": s.formatPrice,
          "max-gap": s.catalogueMaxGap,
          "per-side": s.cataloguePerSide,
          "orientation-model": s.orientationModel,
          debug: s.debug || i,
          onChanged: xe[2] || (xe[2] = (Ne) => c("changed"))
        }, null, 8, ["shape", "shape-index", "extra-type", "catalogue-key", "extra-id", "extra-name", "locations", "price-per-length", "pricing", "price-label", "format-price", "max-gap", "per-side", "orientation-model", "debug"])) : ($(), J("div", {
          key: 2,
          ref_key: "gridRef",
          ref: Je,
          class: ht(["inputs extras-grid grid-layout", { "has-pricing": e.enablePricing }]),
          style: Wt({ "--extras-label-w": xt.value })
        }, [
          ($(!0), J(Dt, null, fn(_(je), (Ne) => ($(), J(Dt, { key: Ne }, [
            _(I)(Ne) ? ($(), J("div", jg, [
              we("div", Wg, [
                we("label", {
                  class: ht(["extras-location-label", {
                    "group-label": We.value(Ne),
                    "face-label": fe.value(Ne),
                    "side-label": se.value(Ne),
                    "has-validation-issue": $t.value(Ne)
                  }])
                }, ye(_(v)(Ne)), 3),
                ($(!0), J(Dt, null, fn(e.allOptions, (Ye, lt) => ($(), $e(oi, Sn({
                  key: `${Ne}-${lt}`,
                  id: _(pt)(Ne, lt),
                  "data-field": `${e.extraType}-${Ne}`,
                  "data-index": e.shapeIndex,
                  "data-option-index": lt
                }, { ref_for: !0 }, _(G)(Ne, lt), {
                  "onUpdate:value": (Ee) => {
                    _(C)(Ne, lt, Ee), c("changed");
                  }
                }), null, 16, ["id", "data-field", "data-index", "data-option-index", "onUpdate:value"]))), 128)),
                _(gt)(Ne).show ? ($(), J("button", {
                  key: 0,
                  type: "button",
                  class: "c-btn c-btn--delete",
                  disabled: !_(gt)(Ne).enabled,
                  title: _(gt)(Ne).ariaLabel,
                  onClick: (Ye) => {
                    _(S)(Ne), c("changed");
                  }
                }, [
                  ct(Oe, { icon: ["fass", "trash"] })
                ], 8, Hg)) : ue("", !0)
              ]),
              e.enablePricing ? ($(), J("div", Gg, [
                oe(Ne) ? ($(), J("span", Kg, [
                  xn(ye(be(qe(Ne))), 1),
                  e.priceLabel ? ($(), J("span", zg, ye(e.priceLabel), 1)) : ue("", !0)
                ])) : te(Ne) ? ($(), $e(Gh, {
                  key: 1,
                  "price-per-unit": Ue(Ne),
                  quantity: ze(Ne),
                  "quantity-unit": Rt(Ne),
                  "price-label": e.priceLabel,
                  "format-price": s.formatPrice
                }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])) : ue("", !0)
              ])) : ue("", !0)
            ])) : ue("", !0)
          ], 64))), 128))
        ], 6)),
        s.debug || i ? ($(), $e(_(a), {
          key: 3,
          title: `${e.extraType} debug`,
          data: [{
            extraType: e.extraType,
            mode: _(d),
            catalogueKey: s.catalogueKey,
            useCataloguePicker: r.value,
            allOptions: s.allOptions,
            labels: s.labels,
            pricing: s.pricing,
            displayNames: s.displayNames,
            enablePricing: s.enablePricing,
            shapeMaterial: s.shape?.material,
            shapeStockDbId: s.shape?.stock?.db_id,
            stockExtras: s.shape?.stock?.customData?.stockExtras,
            hasGetPrice: !!s.getPrice,
            hasFindExtrasPrice: !!s.findExtrasPrice,
            locationsProp: s.locations,
            locationGroupsProp: s.locationGroups
          }],
          paths: [`${e.extraType}`],
          root: !1
        }, null, 8, ["title", "data", "paths"])) : ue("", !0)
      ], 6));
    };
  }
}), Zg = /* @__PURE__ */ On(Xg, [["__scopeId", "data-v-248628aa"]]), Jg = ["data-placement"], Yg = /* @__PURE__ */ St({
  __name: "ToolTip",
  props: {
    show: { type: Boolean },
    content: { default: "" },
    referenceEl: {},
    type: { default: "info" },
    placement: { default: "top" },
    offset: { default: 8 },
    panelClass: { default: void 0 },
    persistent: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = ee(null), a = ee(null), i = ee(!0);
    let s = null, r = null;
    const c = () => {
      if (!t.referenceEl) {
        i.value = !1;
        return;
      }
      const X = window.getComputedStyle(t.referenceEl), I = X.display !== "none", C = X.visibility !== "hidden", S = parseFloat(X.opacity) > 0, B = t.referenceEl.getBoundingClientRect(), q = B.width > 0 && B.height > 0, E = B.top < window.innerHeight && B.bottom > 0 && B.left < window.innerWidth && B.right > 0, W = !d(t.referenceEl);
      i.value = I && C && S && q && E && W;
    }, d = (X) => {
      const I = X.getBoundingClientRect();
      let C = X.parentElement;
      for (; C && C !== document.body; ) {
        const S = window.getComputedStyle(C);
        if (S.overflow === "hidden" || S.overflowX === "hidden" || S.overflowY === "hidden") {
          const B = C.getBoundingClientRect();
          if (I.right < B.left || I.left > B.right || I.bottom < B.top || I.top > B.bottom)
            return !0;
        }
        C = C.parentElement;
      }
      return !1;
    }, f = () => {
      if (!t.referenceEl) return;
      s = new IntersectionObserver(
        (I) => {
          I.forEach((C) => {
            C.target === t.referenceEl && c();
          });
        },
        {
          root: null,
          threshold: 0
        }
      ), s.observe(t.referenceEl), r = new MutationObserver((I) => {
        I.forEach((C) => {
          C.type === "attributes" && (C.attributeName === "style" || C.attributeName === "class" || C.attributeName === "hidden") && c();
        });
      }), r.observe(t.referenceEl, {
        attributes: !0,
        attributeFilter: ["style", "class", "hidden"]
      });
      let X = t.referenceEl.parentElement;
      for (; X && X !== document.body; )
        r.observe(X, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }), X = X.parentElement;
    }, h = () => {
      s && (s.disconnect(), s = null), r && (r.disconnect(), r = null);
    };
    Ge([() => t.referenceEl, () => t.show], ([X, I], [C]) => {
      C !== X && h(), I && X ? (c(), f()) : h();
    }, { immediate: !0 });
    const b = () => {
      t.show && t.referenceEl && c();
    };
    Jt(() => {
      window.addEventListener("scroll", b, { passive: !0 }), window.addEventListener("resize", b, { passive: !0 });
    }), ia(() => {
      h(), window.removeEventListener("scroll", b), window.removeEventListener("resize", b);
    });
    const P = F(() => ({
      getBoundingClientRect: () => t.referenceEl?.getBoundingClientRect() || new DOMRect()
    })), v = F(() => {
      const X = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left"
      }, I = ["top", "bottom", "right", "left"].filter((C) => C !== t.placement && C !== X[t.placement]);
      return [
        No(t.offset),
        _o({
          padding: 8,
          fallbackPlacements: [X[t.placement], ...I]
        }),
        Do({
          padding: 8,
          mainAxis: !0,
          crossAxis: !0,
          boundary: document.body
        }),
        qd({ element: a })
      ];
    }), { floatingStyles: R, middlewareData: G, placement: le, isPositioned: M } = Eo(
      P,
      n,
      {
        placement: F(() => t.placement),
        middleware: v,
        whileElementsMounted: (X, I, C) => Ro(
          X,
          I,
          C,
          {
            ancestorScroll: !0,
            ancestorResize: !0,
            elementResize: !0,
            animationFrame: !0
          }
        )
      }
    ), U = F(() => ({
      position: R.value.position,
      top: R.value.top,
      left: R.value.left,
      transform: R.value.transform,
      zIndex: "1000",
      // Floating UI places the panel on the frame AFTER it mounts; until then it sits at the page's
      // top-left, and the fade-in made that first frame visible as a flash. Hidden until placed.
      ...!M.value && { visibility: "hidden" }
    })), Y = F(() => {
      if (!G.value.arrow) return {};
      const { x: X, y: I } = G.value.arrow, C = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left"
      }[le.value.split("-")[0]] || "top";
      return {
        left: X != null ? `${X}px` : void 0,
        top: I != null ? `${I}px` : void 0,
        [C]: "-4px"
      };
    });
    return (X, I) => ($(), $e(Va, { to: "body" }, [
      ct(Bd, { name: "fade" }, {
        default: pn(() => [
          e.show && e.referenceEl && (e.persistent || i.value) ? ($(), J("div", {
            key: 0,
            ref_key: "floatingRef",
            ref: n,
            class: ht(["smartcut-tooltip", e.type, e.panelClass]),
            style: Wt(U.value),
            "data-placement": _(le)
          }, [
            mn(X.$slots, "default", {}, () => [
              xn(ye(e.content), 1)
            ]),
            we("div", {
              ref_key: "arrowRef",
              ref: a,
              class: "arrow",
              style: Wt(Y.value)
            }, null, 4)
          ], 14, Jg)) : ue("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), Qg = {
  key: 0,
  class: "part-info-tip__body"
}, eb = { class: "part-info-tip__identity" }, tb = { key: 0 }, nb = { key: 1 }, ab = {
  key: 0,
  class: "part-info-tip__material"
}, ib = {
  key: 1,
  class: "part-info-tip__row"
}, sb = { class: "part-info-tip__row" }, ob = /* @__PURE__ */ St({
  __name: "PartInfoTip",
  props: {
    shape: {},
    referenceEl: {},
    numberFormat: { default: "decimal" },
    decimalPlaces: { default: 2 },
    fractionRoundTo: { default: 0 },
    showInInputs: { type: Boolean, default: !0 },
    showPosition: { type: Boolean, default: !0 }
  },
  emits: ["show-in-inputs"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = (r) => String(pf({ v: r, nf: n.numberFormat, dp: n.decimalPlaces, fr: n.fractionRoundTo })), s = F(() => {
      const r = n.shape;
      return r ? [r.l, r.w, ...r.t ? [r.t] : []].map(i).join(" × ") : "";
    });
    return (r, c) => ($(), $e(Yg, {
      show: !!e.shape && !!e.referenceEl,
      "reference-el": e.referenceEl,
      placement: "top",
      offset: 10,
      "panel-class": "part-info-tip"
    }, {
      default: pn(() => [
        e.shape ? ($(), J("div", Qg, [
          we("div", eb, [
            e.shape.id ? ($(), J("span", tb, ye(e.shape.id), 1)) : ue("", !0),
            e.shape.name ? ($(), J("span", nb, ye(e.shape.name), 1)) : ue("", !0)
          ]),
          e.shape.material ? ($(), J("div", ab, ye(e.shape.material), 1)) : ue("", !0),
          e.showPosition ? ($(), J("div", ib, [
            we("span", null, ye(_(ie)("woodwork.x")) + " " + ye(i(e.shape.x)), 1),
            we("span", null, ye(_(ie)("woodwork.y")) + " " + ye(i(e.shape.y)), 1)
          ])) : ue("", !0),
          we("div", sb, ye(s.value), 1),
          e.showInInputs ? ($(), J("button", {
            key: 2,
            type: "button",
            class: "c-btn c-btn--xs part-info-tip__show",
            onClick: c[0] || (c[0] = (d) => a("show-in-inputs"))
          }, ye(_(ie)("workbench.show_in_inputs")), 1)) : ue("", !0)
        ])) : ue("", !0)
      ]),
      _: 1
    }, 8, ["show", "reference-el"]));
  }
}), rb = ["step", "tab"];
function lb(e) {
  const t = new URL(e);
  for (const a of rb) t.searchParams.delete(a);
  const n = t.searchParams.toString();
  return t.origin + t.pathname + (n ? `?${n}` : "");
}
const cb = {
  l: 64,
  w: 64,
  t: 52,
  q: 44,
  material: 44,
  name: 96
}, ub = 64, kl = /^\d+(?:\.\d+)?px$/, db = /^minmax\(\s*([^,]+?)\s*,\s*(.+?)\s*\)$/;
function fb(e, t) {
  const n = (t ?? "").trim() || "1fr";
  if (kl.test(n)) return n;
  const a = cb[e] ?? ub, i = n.match(db);
  if (i) {
    const [, s, r] = i;
    return kl.test(s) && parseFloat(s) >= a ? n : `minmax(${a}px, ${r})`;
  }
  return `minmax(${a}px, ${n})`;
}
const _i = /* @__PURE__ */ new WeakMap(), Di = 1;
function pb(e) {
  const t = e.scrollWidth - e.clientWidth;
  e.classList.toggle("scroll-hint--left", t > Di && e.scrollLeft > Di), e.classList.toggle("scroll-hint--right", t > Di && e.scrollLeft < t - Di);
}
const mb = {
  mounted(e) {
    const t = () => pb(e);
    e.addEventListener("scroll", t, { passive: !0 });
    let n = null;
    typeof ResizeObserver < "u" && (n = new ResizeObserver(t), n.observe(e), e.firstElementChild && n.observe(e.firstElementChild)), _i.set(e, { update: t, observer: n }), t();
  },
  updated(e) {
    _i.get(e)?.update();
  },
  unmounted(e) {
    const t = _i.get(e);
    t && (e.removeEventListener("scroll", t.update), t.observer?.disconnect(), _i.delete(e));
  }
};
function on(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : "";
}
function hb(e) {
  const n = (Array.isArray(e.availableThicknesses) && e.availableThicknesses.length > 0 ? e.availableThicknesses : Array.isArray(e.t) ? e.t : e.t != null ? [e.t] : []).map((a) => typeof a == "number" ? a : Number(a)).filter((a) => Number.isFinite(a));
  return [...new Set(n)].sort((a, i) => a - i);
}
function Ec(e, t, n, a, i) {
  const s = [], f = (!!i && !!e && e.toUpperCase() === i.toUpperCase() ? "" : e) || (t && !!i ? "" : a);
  if (t && s.push(t), f) {
    const h = t.toLowerCase(), b = f.toLowerCase();
    t && h.includes(b) || (t && b.startsWith(h + " ") ? s.push(f.slice(t.length).trimStart()) : s.push(f));
  }
  if (n) {
    const h = n.toLowerCase(), b = h.split(/\s+/)[0] ?? "", P = `${t} ${f}`.toLowerCase();
    !(P.includes(h) || b && P.split(/\s+/).includes(b)) && (f || t) && s.push(n);
  }
  return s;
}
function gb(e, t, n, a, i, s, r, c) {
  const d = [];
  t && d.push(t);
  const f = Ec(e, n, a, i, s);
  for (const h of f)
    (!t || !t.toLowerCase().includes(h.toLowerCase())) && d.push(h);
  return d.length > 0 ? d.join(" ") : r || c;
}
function bb(e, t, n, a, i, s, r) {
  const c = Ec(e, t, n, a, i);
  return c.length > 0 ? c.join(" ") : s || r;
}
function ui(e) {
  return e ? {
    // The shared rule (own name, else customData.stockName) — the stock matcher uses it too.
    name: mf(e),
    brand: e.brand,
    variant: e.variant,
    material: e.material,
    finish: e.finish,
    code: e.code,
    displayName: e.displayName,
    imageUrl: e.imageUrl
  } : {};
}
function _a(e, t = {}) {
  const n = t.fallback ?? "(unnamed)";
  if (!e)
    return {
      name: n,
      fullLabel: n,
      productLabel: n,
      groupKey: "",
      thicknesses: []
    };
  const a = on(e.name), i = on(e.brand) || on(t.inheritFrom?.brand), s = on(e.material) || on(t.inheritFrom?.material), r = on(e.variant) || on(t.inheritFrom?.variant), c = on(e.finish), d = on(e.code), f = on(e.displayName), h = [i, s].filter(Boolean).join(" · ");
  let b;
  h && r ? b = `${h} → ${r}` : h ? b = h : r && (b = r);
  let P;
  a ? P = a : d ? P = d : r && !s && !i ? P = r : s && !r ? P = s : i && !r && !s ? P = i : P = n;
  const v = gb(
    a,
    i,
    r,
    c,
    s,
    d,
    f,
    n
  ), R = bb(
    a,
    r,
    c,
    s,
    d,
    f,
    n
  ), G = (() => {
    if (d && !(!a && d.toUpperCase() === P.toUpperCase()) && d.toUpperCase() !== R.toUpperCase())
      return d;
  })(), le = `${i.toUpperCase()}|${r.toUpperCase()}|${(a || s).toUpperCase()}`, M = on(e.shortDescription) || on(e.description) || void 0, U = on(e.imageUrl) || void 0;
  return {
    hierarchy: b,
    name: P,
    code: G,
    fullLabel: v,
    productLabel: R,
    groupKey: le,
    brand: i || void 0,
    material: s || void 0,
    variant: r || void 0,
    finish: c || void 0,
    description: M,
    imageUrl: U,
    thicknesses: hb(e)
  };
}
let ln = null;
function vb(e, t) {
  return ln = wb(e, t), ln;
}
function yb(e) {
  if (!ln) throw new Error("Pagination not initialized");
  return {
    items: F(() => ln.getItems(e)),
    currentPage: F(() => ln.getCurrentPage(e)),
    currentIndex: F(() => ln.getCurrentIndex(e)),
    totalPages: F(() => ln.paginatedArrays.value.get(e)?.totalPages || 0),
    itemsPerPage: F(() => ln.getItemsPerPage(e)),
    resetPagination: () => ln.resetPagination(e),
    nextPage: () => ln.nextPage(e),
    previousPage: () => ln.previousPage(e),
    goToPage: (t) => ln.goToPage(e, t),
    setItemsPerPage: (t) => ln.setItemsPerPage(e, t)
  };
}
function eS(e, t) {
  const n = yb(e);
  return n.setItemsPerPage(t), n;
}
function wb(e, t) {
  const n = /* @__PURE__ */ new Map(), a = ee({}), i = (I, C) => {
    if ("value" in C) {
      const S = t[I]?.alwaysInclude;
      let B = C.value;
      Ge(
        () => {
          const q = C.value;
          return S ? q.filter((E) => !S(E)).length : q.length;
        },
        (q, E) => {
          const W = a.value[I], ce = C.value, De = ce !== B;
          if (B = ce, !W) return;
          const je = Math.ceil(q / W.itemsPerPage);
          if (De)
            W.currentPage = 1;
          else if (q > E) {
            const pt = Math.ceil(q / W.itemsPerPage), gt = W.currentPage * W.itemsPerPage;
            q > gt && W.currentPage < pt && (W.currentPage = pt);
          } else q < E && W.currentPage > je && (W.currentPage = Math.max(1, je));
        },
        { immediate: !1 }
      );
    }
  };
  Object.entries(e).forEach(([I, C]) => {
    const S = t[I];
    if (!S)
      throw new Error(`Missing pagination options for array: ${I}`);
    n.set(I, C), a.value[I] = {
      currentPage: S.initialPage || 1,
      itemsPerPage: S.itemsPerPage
    }, i(I, C);
  });
  const s = (I, C) => {
    const S = a.value[I];
    if (!S) return;
    const B = r(I);
    S.currentPage = Math.max(1, Math.min(C, B));
  }, r = (I) => {
    const C = n.get(I);
    if (!C) return 0;
    const S = _(C), B = a.value[I];
    if (!B) return 0;
    const q = t[I], E = q?.alwaysInclude ? S.filter((W) => !q.alwaysInclude(W)) : S;
    return Math.max(1, Math.ceil(E.length / B.itemsPerPage));
  }, c = F(() => {
    const I = /* @__PURE__ */ new Map();
    return n.forEach((C, S) => {
      const B = _(C), q = Array.isArray(B) ? B : [], E = a.value[S], W = t[S], ce = W?.alwaysInclude ? q.filter(W.alwaysInclude) : [], De = W?.alwaysInclude ? q.filter((Je) => !W.alwaysInclude(Je)) : q, je = Math.ceil(De.length / E.itemsPerPage), pt = (E.currentPage - 1) * E.itemsPerPage, gt = pt + E.itemsPerPage, Ze = [
        ...ce,
        ...De.slice(pt, gt)
      ];
      I.set(S, {
        items: Ze,
        currentPage: E.currentPage,
        totalPages: je,
        isLastPage: E.currentPage >= je,
        hasNextPage: E.currentPage < je,
        hasPreviousPage: E.currentPage > 1
      });
    }), I;
  });
  return {
    paginatedArrays: c,
    addArray: (I, C, S) => {
      n.set(I, C), a.value[I] = {
        currentPage: S.initialPage || 1,
        itemsPerPage: S.itemsPerPage
      }, t[I] = S, i(I, C);
    },
    removeArray: (I) => {
      n.delete(I);
      const C = { ...a.value };
      delete C[I], a.value = C;
    },
    hasArray: (I) => n.has(I),
    clearArrays: () => {
      n.clear(), a.value = {};
    },
    goToPage: s,
    nextPage: (I) => {
      const C = a.value[I];
      C && s(I, C.currentPage + 1);
    },
    previousPage: (I) => {
      const C = a.value[I];
      C && s(I, C.currentPage - 1);
    },
    resetPagination: (I) => {
      if (I) {
        const C = a.value[I];
        C && (C.currentPage = 1);
      } else
        Object.values(a.value).forEach((C) => {
          C.currentPage = 1;
        });
    },
    getCurrentPage: (I) => a.value[I]?.currentPage || 1,
    getCurrentIndex: (I) => {
      const C = a.value[I];
      return C ? (C.currentPage - 1) * C.itemsPerPage : 0;
    },
    getItemsPerPage: (I) => {
      const C = a.value[I];
      if (!C) throw new Error(`No pagination state found for key: ${I}`);
      return C.itemsPerPage;
    },
    setItemsPerPage: (I, C) => {
      const S = a.value[I];
      S && (S.itemsPerPage = C, s(I, S.currentPage));
    },
    getStartIndex: (I) => {
      const C = a.value[I];
      return C ? (C.currentPage - 1) * C.itemsPerPage : 0;
    },
    getItems: (I) => c.value.get(I)?.items || []
  };
}
const Sl = ee({
  queued: !1,
  started: !1,
  stockCount: 0,
  shapeCount: 0,
  resultCount: 0,
  complete: !1
});
function Ac() {
  return {
    progress: Sl,
    reset: () => {
      Sl.value = {
        queued: !1,
        started: !1,
        stockCount: 0,
        shapeCount: 0,
        resultCount: 0,
        complete: !1
      };
    }
  };
}
function kb(e) {
  return Ql(e);
}
function Sb(e, t = null) {
  const n = e.filter((s) => !s?.unusable && (t === null || s.used === t)), a = /* @__PURE__ */ new Map();
  for (const s of n) {
    const r = kb(s);
    a.has(r) || a.set(r, s);
  }
  return Array.from(a.values());
}
const xb = ["guillotine", "beam", "efficiency", "nesting"], Ib = ["linear", "roll"];
function Pb(e) {
  const t = e?.cutType;
  if (t && xb.includes(t)) return t;
  const n = e?.stockType;
  return n && Ib.includes(n) ? n : "unknown";
}
function Cb(e) {
  return Array.isArray(e?.outline) && e.outline.length >= 3;
}
function Lb(e, t) {
  const n = t.parts.some(Cb);
  let a = Pb(e);
  a === "unknown" && n && (a = "nesting");
  const i = t.hasToolpath, s = a === "nesting" || a === "efficiency" || i ? "router" : "saw", r = a === "nesting" ? "nesting" : n ? "polygon" : null;
  return {
    algorithm: a,
    cutBy: s,
    hasToolpath: i,
    hasPolygonParts: n,
    moveMode: r ? { allowed: !1, blocker: r } : { allowed: !0, blocker: null }
  };
}
let Ri = null;
function Tb() {
  const e = ee(null), t = ee(null), n = ee(null), a = Qn([]), i = Qn([]), s = Qn([]), r = Qn([]), c = ee([]), d = ee(null), f = Qn([]), h = ee(null), b = ee(null), P = ee({}), v = Qn([]), R = Qn({});
  return {
    // All state
    jobId: e,
    saw: t,
    activeStockAutoId: n,
    shapeList: a,
    stockList: i,
    cutList: s,
    segmentList: r,
    offcuts: c,
    metadata: d,
    unusableShapes: f,
    currentCutIndex: h,
    activeShape: b,
    cuttingPlans: P,
    stackedShapes: v,
    stackSheets: R,
    r: {
      saw: t,
      activeStockAutoId: n,
      jobId: e,
      shapeList: a,
      stockList: i,
      cutList: s,
      segmentList: r,
      offcuts: c,
      unusableShapes: f,
      metadata: d,
      currentCutIndex: h,
      cuttingPlans: P,
      stackedShapes: v,
      stackSheets: R
    }
  };
}
function Eb() {
  if (Ri) return Ri;
  const e = Tb(), t = F(() => e.activeStockAutoId.value ? ke(e.activeStockAutoId.value) : []), n = F(() => !e.activeStockAutoId.value || !e.stockList.value?.length ? null : ge(e.activeStockAutoId.value)), a = F(() => !n.value || !e.cutList.value?.length ? [] : We(n.value.autoId)), i = F(() => !n.value || !e.segmentList.value?.length ? [] : it(e.activeStockAutoId.value)), s = F(() => e.stockList.value?.length ? fe(e.stockList.value) : []), r = F(() => e.shapeList.value.filter((oe) => oe.added)), c = F(() => e.shapeList.value?.length ? e.shapeList.value.filter((oe) => !oe.added) : []), d = F(() => {
    if (!e.shapeList.value?.length) return [];
    const oe = cp(e.shapeList.value), be = new Map((e.metadata.value?.unplacedParts ?? []).filter((Ue) => Ue.reason).map((Ue) => [String(Ue.id), Ue.reason]));
    return be.size ? oe.map((Ue) => be.has(String(Ue.id)) ? { ...Ue, reason: be.get(String(Ue.id)) } : Ue) : oe;
  }), f = F(() => e.shapeList.value?.length ? e.shapeList.value.filter((oe) => !oe.duplicate) : []), h = F(() => {
    const oe = f.value.filter((Ue) => Ue.added), be = new Set(oe.map(rs));
    for (const Ue of e.stackedShapes.value) {
      if (!Ue?.added) continue;
      const ze = rs(Ue);
      be.has(ze) || (be.add(ze), oe.push(Ue));
    }
    return oe;
  }), b = F(() => e.stockList.value?.length ? Sb(e.stockList.value, !0) : []), P = b, v = F(() => e.cutList.value?.length ? a.value.reduce((oe, be) => oe + be.area, 0) : 0), R = F(() => !e.stockList.value?.length || !n.value ? 0 : n.value ? n.value.area : 0), G = F(() => !e.shapeList.value?.length || !t.value ? 0 : t.value ? t.value.reduce((oe, be) => oe + be.area, 0) : 0), le = F(() => !e.cutList.value?.length || !n.value ? null : n.value.cutType), M = F(() => e.stockList.value?.length ? e.stockList.value.filter((be) => be.used && !be.isStacked) : []), U = F(() => e.stockList.value?.length ? ec(n.value, e.stockList.value) : 0), Y = F(() => {
    if (!e.stockList.value?.length) return 0;
    let oe = R.value ? (v.value + G.value) / R.value : null;
    return oe > 1 && (oe = 1), oe;
  }), X = F(() => e.activeStockAutoId.value && e.cuttingPlans.value?.[e.activeStockAutoId.value] || null), I = (oe) => oe?.saw ?? e.saw.value, C = (oe) => I(oe)?.cutType === "nesting", S = F(() => {
    const oe = s.value, be = oe.some((xe) => C(xe)), Ue = oe.length > 0 && oe.every((xe) => C(xe)), ze = oe.length > 0 && !Ue, Rt = oe.some((xe) => I(xe)?.cutType === "beam"), $t = oe.some((xe) => {
      const Oe = I(xe);
      return Oe?.cutType !== "nesting" && (Oe?.stockType ?? "sheet") === "sheet";
    });
    return { someNesting: be, everyNesting: Ue, someRect: ze, someBeam: Rt, someSheetRect: $t, isMixed: be && ze };
  }), B = (oe) => Lb(I(oe), {
    hasToolpath: !!(oe?.autoId && e.cuttingPlans.value?.[oe.autoId]),
    parts: oe?.autoId ? e.shapeList.value.filter((be) => be.added && be.stock?.autoId === oe.autoId) : []
  }), q = F(() => B(n.value)), E = F(() => q.value.algorithm === "nesting"), W = F(() => I(n.value)?.stockType ?? "sheet"), ce = F(() => {
    const oe = {};
    for (const Ue of s.value) {
      const ze = I(Ue)?.stockType ?? "sheet";
      oe[ze] = (oe[ze] ?? 0) + 1;
    }
    return Object.entries(oe).sort((Ue, ze) => ze[1] - Ue[1])[0]?.[0] ?? "sheet";
  }), De = () => {
    e.saw.value = null, e.shapeList.value.length = 0, e.stockList.value.length = 0, e.cutList.value.length = 0, e.segmentList.value.length = 0, e.offcuts.value.length = 0, e.unusableShapes.value.length = 0, e.stackedShapes.value = [], e.stackSheets.value = {}, e.currentCutIndex.value = null;
  }, je = () => {
    e.saw.value = null, e.activeStockAutoId.value = null, e.activeShape.value = null, e.metadata.value = null, e.shapeList.value = [], e.stockList.value = [], e.cutList.value = [], e.segmentList.value = [], e.offcuts.value = [], e.currentCutIndex.value = null, e.unusableShapes.value = [], e.stackedShapes.value = [], e.stackSheets.value = {}, e.cuttingPlans.value = {};
  }, pt = (oe, be) => {
    oe in this && this[oe]?.sort(gf[be]);
  }, gt = (oe) => {
    ot(oe);
  }, Ze = () => {
    ot(e.shapeList);
  }, Je = () => {
    ot(e.stockList);
  }, xt = (oe) => {
    if (!oe?.shapeList?.some((be) => be.added)) {
      je();
      return;
    }
    e.metadata.value = oe.metadata, e.unusableShapes.value = oe.unusableShapes || [];
    try {
      oe?.saw && (e.saw.value = new La(oe.saw));
      const be = yp(oe, {
        preventAutoRotation: !0
      });
      e.stockList.value = be.stockList, e.shapeList.value = be.shapeList, e.cutList.value = be.cutList, e.segmentList.value = be.segmentList, e.offcuts.value = be.offcuts, e.stackedShapes.value = [...be.stackedShapes ?? []], e.stackSheets.value = { ...be.stackSheets ?? {} }, e.cuttingPlans.value = oe.cuttingPlans || {}, ["saw", "stockList", "shapeList", "cutList", "segmentList"].forEach((ze) => ot(e[ze])), e.activeStockAutoId.value = fe(e.stockList.value)?.[0]?.autoId || null;
    } catch (be) {
      console.error("Error updating from result", be);
    }
  }, ge = (oe) => e.stockList.value?.length ? e.stockList.value.find((be) => be.autoId === oe) : null, ke = (oe) => e.shapeList.value?.length ? e.shapeList.value.filter((be) => be.added && be?.stock?.autoId === oe) : [], it = (oe) => e.segmentList.value?.length ? e.segmentList.value.filter((Ue) => Ue?.stock?.autoId === oe) : [], We = (oe) => {
    const be = e?.cutList?.value;
    return !be && !be.length ? [] : be.filter((Ue) => Ue?.stock?.autoId === oe).sort((Ue, ze) => Ue?.guillotineState?.order - ze?.guillotineState?.order);
  }, fe = (oe) => oe?.length ? oe.filter((be) => be.used === !0) : [], se = (oe) => {
    e.activeStockAutoId.value !== oe && (e.activeShape.value = null, e.activeStockAutoId.value = oe);
  }, te = (oe) => {
    if (oe.id.endsWith(".0")) return oe.autoId;
    const be = oe.parentId || hf(oe.id);
    return e.shapeList.value.find((ze) => ze.parentId === be && ze.id.endsWith(".0"))?.autoId || oe.autoId;
  }, Ie = () => {
    e.saw.value = new La({
      bladeWidth: 3,
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l"
    });
    const oe = {
      autoId: "1.0",
      l: 2440,
      w: 1220,
      t: 18,
      q: 1,
      used: !0
    }, be = new Ti(oe), Ue = new ei({
      l: 500,
      w: 500,
      t: 18,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "1.0"
    });
    Ue.addToStock(be);
    const ze = new ei({
      l: 400,
      w: 400,
      t: 18,
      q: 1,
      x: 500,
      y: 0,
      added: !0,
      id: "2.0"
    });
    ze.addToStock(be);
    const Rt = (Oe) => ({
      ptxData: {
        function: 1,
        order: Oe,
        isDummy: !1,
        isFirst: Oe === 0,
        isLast: !1,
        technologyTable: "01"
      }
    }), pe = [
      { x: 0, y: 0, l: 500, vertical: !0, stock: be, ...Rt(0) },
      { x: 500, y: 0, l: 500, vertical: !1, stock: be, ...Rt(1) },
      { x: 500, y: 500, l: 400, vertical: !0, stock: be, ...Rt(2) },
      { x: 900, y: 500, l: 400, vertical: !1, stock: be, ...Rt(3) }
    ].map((Oe) => new Kr(Oe)), xe = new vf({
      l: 1500,
      w: 720,
      t: 18,
      x: 940,
      y: 0
    });
    try {
      xe.addToStock?.(be);
    } catch {
    }
    e.stockList.value = [be], e.shapeList.value = [Ue, ze], e.cutList.value = pe, e.offcuts.value = [xe], e.activeStockAutoId.value = be.autoId;
  }, qe = () => {
    const oe = new La({
      bladeWidth: 3,
      stockType: "sheet",
      cutType: "guillotine",
      cutPreference: "l"
    }), be = new La({
      bladeWidth: 4,
      stockType: "roll",
      cutType: "nesting"
    }), Ue = new La({
      bladeWidth: 3,
      stockType: "linear",
      cutType: "efficiency"
    });
    e.saw.value = oe;
    const ze = new Ti({
      autoId: "1.0",
      l: 2440,
      w: 1220,
      t: 18,
      q: 1,
      used: !0,
      saw: oe
    }), Rt = new ei({
      l: 500,
      w: 500,
      t: 18,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "1.0"
    });
    Rt.addToStock(ze);
    const $t = new ei({
      l: 400,
      w: 400,
      t: 18,
      q: 1,
      x: 500,
      y: 0,
      added: !0,
      id: "2.0"
    });
    $t.addToStock(ze);
    const pe = (Vt) => ({
      ptxData: {
        function: 1,
        order: Vt,
        isDummy: !1,
        isFirst: Vt === 0,
        isLast: !1,
        technologyTable: "01"
      }
    }), Oe = [
      { x: 0, y: 0, l: 500, vertical: !0, stock: ze, ...pe(0) },
      { x: 500, y: 0, l: 500, vertical: !1, stock: ze, ...pe(1) }
    ].map((Vt) => new Kr(Vt)), Ne = new Ti({
      autoId: "2.0",
      l: 1e4,
      w: 1500,
      t: 10,
      q: 1,
      used: !0,
      saw: be
    }), Ye = [
      { x: 0, y: 0 },
      { x: 600, y: 0 },
      { x: 600, y: 300 },
      { x: 300, y: 400 },
      { x: 0, y: 300 }
    ], lt = [
      { x: 100, y: 100 },
      { x: 100, y: 200 },
      { x: 250, y: 200 },
      { x: 250, y: 100 }
    ], Ee = new bf({
      l: 600,
      w: 400,
      t: 10,
      q: 1,
      x: 50,
      y: 50,
      added: !0,
      id: "3.0",
      outline: Ye,
      holes: [lt]
    });
    Ee.addToStock(Ne);
    const Ae = new Ti({
      autoId: "3.0",
      l: 3e3,
      w: 90,
      t: 45,
      q: 1,
      used: !0,
      saw: Ue
    }), At = new ei({
      l: 800,
      w: 90,
      t: 45,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "4.0"
    });
    At.addToStock(Ae), e.stockList.value = [ze, Ne, Ae], e.shapeList.value = [Rt, $t, Ee, At], e.cutList.value = Oe, e.offcuts.value = [], e.cuttingPlans.value = {
      [Ne.autoId]: {
        contours: [
          {
            shapeId: Ee.id,
            label: Ee.id,
            isHole: !1,
            leadIn: [],
            contour: Ee.getPositionedOutline().map((Vt) => ({ ...Vt, type: "cut" })),
            leadOut: []
          }
        ],
        totalCutDistance: 0,
        totalRapidDistance: 0,
        commonLineSaved: 0,
        config: {}
      }
    }, e.activeStockAutoId.value = ze.autoId;
  };
  return Ri = {
    // all result items for convenience
    r: e.r,
    // state
    activeStockAutoId: e.activeStockAutoId,
    saw: e.saw,
    shapeList: e.shapeList,
    stockList: e.stockList,
    cutList: e.cutList,
    segmentList: e.segmentList,
    offcuts: e.offcuts,
    unusableShapes: e.unusableShapes,
    currentCutIndex: e.currentCutIndex,
    activeShape: e.activeShape,
    cuttingPlans: e.cuttingPlans,
    stackedShapes: e.stackedShapes,
    stackSheets: e.stackSheets,
    // computed
    addedShapes: r,
    activeShapes: t,
    unplacedShapes: c,
    uniqueShapes: f,
    uniqueAddedShapes: h,
    unplacedShapeTally: d,
    uniqueStock: b,
    uniqueUsedStock: P,
    activeStock: n,
    activeCuts: a,
    activeCutsArea: v,
    activeCutType: le,
    usedStock: s,
    stackedStock: M,
    activeStockArea: R,
    activeShapeArea: G,
    activeStockStackCount: U,
    activeTotalArea: Y,
    activeSegments: i,
    cuttingPlan: X,
    resultComposition: S,
    activeStockLayout: q,
    activeStockIsNesting: E,
    activeStockType: W,
    majorityStockType: ce,
    // methods
    getStockSaw: I,
    getStockLayout: B,
    reset: De,
    clear: je,
    createTestData: Ie,
    createMixedTestData: qe,
    sortItems: pt,
    update: gt,
    updateShapes: Ze,
    updateStock: Je,
    updateFromResult: xt,
    getStock: ge,
    getShapes: ke,
    getSegments: it,
    getCuts: We,
    setActiveStockAutoId: se,
    getInputAutoId: te
  }, Ri;
}
const Ab = Yf(() => T({
  // Full stock - purchase entire sheet without cutting (first field after ID)
  fullStock: A(
    Q().default(!1),
    {
      label: "fields.fullStock",
      propertyPath: "fullStock",
      group: "properties",
      order: -1
    }
  ),
  // Material field
  material: A(
    l().optional(),
    {
      label: "fields.material",
      placeholder: "fields.material",
      propertyPath: "material",
      output: "string",
      group: "properties",
      order: 0
    }
  ),
  // Thickness field
  t: A(
    Xe([p(), l()]).optional(),
    {
      label: "fields.t",
      propertyPath: "t",
      group: "dimensions",
      order: 0,
      allowZero: !1
    }
  ),
  // Length field
  l: zr({
    label: "fields.l",
    placeholder: "fields.l",
    allowZero: !1
  }),
  // Width field
  w: zr({
    label: "fields.w",
    placeholder: "fields.w",
    allowZero: !1
  }),
  // Quantity field
  q: A(
    p().int().positive().default(1),
    {
      label: "fields.q",
      placeholder: "fields.q",
      propertyPath: "q",
      group: "general",
      order: 1,
      step: 1
    }
  ),
  // Name field
  name: yf({
    placeholder: "fields.name"
  }),
  // Orientation lock field
  orientationLock: A(
    _e(["n", "l", "w"]).default("n").optional(),
    {
      label: "fields.orientationLock",
      propertyPath: "orientationLock",
      group: "properties",
      order: 3,
      options: [
        { value: "n", label: "fields.orientationLock.free" },
        { value: "l", label: "fields.orientationLock.length" },
        { value: "w", label: "fields.orientationLock.width" }
      ]
    }
  ),
  // Banding button
  banding: A(
    Q().default(!1),
    {
      label: "fields.banding",
      propertyPath: "banding",
      group: "extras",
      order: 0
    }
  ),
  // Finish options
  finish: A(
    T({
      enabled: Q().default(!1),
      type: l().optional(),
      sides: p().optional()
    }).optional(),
    {
      label: "fields.finish",
      propertyPath: "finish",
      group: "extras",
      order: 2
    }
  ),
  // Machining options
  machining: A(
    T({
      enabled: Q().default(!1),
      operations: K(Pe()).optional()
    }).optional(),
    {
      label: "fields.machining",
      propertyPath: "machining",
      group: "extras",
      order: 3
    }
  ),
  // Planing button
  planing: A(
    Q().default(!1),
    {
      label: "fields.planing",
      propertyPath: "planing",
      group: "extras",
      order: 4
    }
  )
  // Image upload
  /* imageUpload: field(
  	z.object( {
  		enabled: z.boolean().default( false ),
  		url: z.string().optional(),
  		file: z.any().optional()
  	} ).optional(),
  	{
  		label: 'image_upload',
  		propertyPath: 'imageUpload',
  		group: 'extras',
  		order: 4
  	}
  ) */
}));
function Ob(e) {
  const t = Ab._def.getter();
  return e === "linear" ? t.omit({
    orientationLock: !0,
    banding: !0,
    machining: !0,
    planing: !0
  }) : e === "roll" ? t.omit({
    banding: !0,
    machining: !0,
    planing: !0
  }) : t;
}
class Mb {
  /**
   * Generate field metadata from a Zod schema
   * @param schema - The Zod schema to extract fields from
   * @param options - Options for field generation
   */
  generateFields(t, n) {
    const a = [], i = this.unwrapSchema(t);
    if (!this.isZodObject(i))
      return console.warn("Schema is not a ZodObject:", i), a;
    const s = i.shape;
    for (const [r, c] of Object.entries(s)) {
      if (r.startsWith("_") || this.isComputedField(c))
        continue;
      if (r === "trim" && this.isTrimField(c)) {
        const f = this.generateTrimFields(c);
        a.push(...f);
        continue;
      }
      const d = this.extractFieldMetadata(r, c);
      d && a.push(d);
    }
    return n?.sortByOrder ? a.sort((r, c) => (r.order || 999) - (c.order || 999)) : a;
  }
  /**
   * Extract metadata from a single field
   */
  extractFieldMetadata(t, n) {
    let a = n._metadata;
    const i = this.unwrapField(n);
    if (a || (a = i._metadata), a) {
      if (a.hidden)
        return null;
      const d = {
        name: t,
        type: a.type || this.getFieldType(i),
        label: a.label || this.formatLabel(t),
        description: a.description,
        required: !this.isOptional(n),
        defaultValue: a.defaultValue ?? this.getDefaultValue(n),
        ...a
      };
      return this.extractTypeSpecificMetadata(d, i), d;
    }
    const s = i._def?.description, r = this.parseFieldDescription(s), c = {
      name: t,
      type: this.getFieldType(i),
      label: r.label || this.formatLabel(t),
      description: r.description,
      required: !this.isOptional(n),
      defaultValue: this.getDefaultValue(n),
      ...r
    };
    return this.extractTypeSpecificMetadata(c, i), c;
  }
  /**
   * Get the field type from a Zod schema
   */
  getFieldType(t) {
    const n = this.unwrapField(t);
    if (n instanceof Qr) {
      const a = n._def?.options || [];
      for (const i of a)
        if (i instanceof Fa)
          return this.isIntegerNumber(i) ? "integer" : "number";
    }
    return n instanceof Fa ? this.isIntegerNumber(n) ? "integer" : "number" : n instanceof Qf ? "string" : n instanceof ep ? "boolean" : n instanceof el || n._def?.typeName === "ZodNativeEnum" ? "enum" : n instanceof tp ? "array" : n instanceof Ai ? "object" : "string";
  }
  /**
   * Extract constraints from a ZodNumber schema
   */
  extractNumberConstraints(t, n) {
    const a = n, i = (r) => r === Number.MAX_SAFE_INTEGER || r === Number.MIN_SAFE_INTEGER;
    if (a.minValue !== void 0 && a.minValue !== -1 / 0 && !i(a.minValue)) {
      t.min = a.minValue;
      const r = n._def?.checks?.find(
        (c) => c.constructor?.name === "$ZodCheckGreaterThan"
      );
      if (r && a.minValue === 0) {
        const c = r._zod?.def?.inclusive ?? r.inclusive;
        t.allowZero = c === !0;
      } else
        t.allowZero = a.minValue === 0;
    }
    a.maxValue !== void 0 && a.maxValue !== 1 / 0 && !i(a.maxValue) && (t.max = a.maxValue);
    const s = n._def?.checks || [];
    for (const r of s) {
      let c, d, f = !0;
      if (r.kind)
        c = r.kind, d = r.value, f = r.inclusive !== void 0 ? r.inclusive : !0;
      else if (r?._zod?.def) {
        const h = r._zod.def;
        c = h.check, d = h.value, f = h.inclusive !== void 0 ? h.inclusive : !0;
      } else
        continue;
      if (c === "min" || c === "greater_than")
        t.min === void 0 && (t.min = c === "greater_than" && !f ? d + 1e-6 : d, t.allowZero = t.min === 0);
      else if (c === "max" || c === "less_than")
        t.max === void 0 && (t.max = c === "less_than" && !f ? d - 1e-6 : d);
      else if (c === "int")
        t.step = 1;
      else if (c === "number_format") {
        const h = r?._zod?.def?.format ?? r?.format;
        (h === "safeint" || h === "int") && (t.step = 1);
      }
    }
  }
  /**
   * Extract type-specific metadata
   */
  extractTypeSpecificMetadata(t, n) {
    if (n instanceof Qr) {
      const a = n._def?.options || [];
      for (const i of a)
        if (i instanceof Fa) {
          this.extractNumberConstraints(t, i), t.type = "number";
          break;
        }
    } else n instanceof Fa && this.extractNumberConstraints(t, n);
    if (!t.options) {
      if (n instanceof el) {
        const a = n._def || {}, i = a.entries ?? a.values ?? n.options;
        Array.isArray(i) ? t.options = i.map((s) => ({
          value: s,
          label: this.formatLabel(String(s))
        })) : i && typeof i == "object" ? t.options = Object.values(i).map((s) => ({
          value: s,
          label: this.formatLabel(String(s))
        })) : t.options = [];
      }
      if (n._def?.typeName === "ZodNativeEnum") {
        const a = n._def?.values || {};
        t.options = Object.entries(a).filter(([i]) => isNaN(Number(i))).map(([i, s]) => ({
          value: s,
          label: this.formatLabel(i)
        }));
      }
    }
  }
  /**
   * Parse field description for metadata
   */
  parseFieldDescription(t) {
    if (!t) return {};
    const n = {}, a = t.match(/^(.+?)\s*\[(.+?)\]\s*$/);
    if (a) {
      n.description = a[1].trim();
      const i = a[2].split(",");
      for (const s of i) {
        const [r, c] = s.split(":").map((d) => d.trim());
        r === "group" && (n.group = c), r === "order" && (n.order = parseInt(c)), r === "units" && (n.units = c), r === "hidden" && (n.hidden = c === "true"), r === "readonly" && (n.readonly = c === "true"), r === "placeholder" && (n.placeholder = c);
      }
    } else
      n.description = t;
    return n;
  }
  /**
   * Format a field name as a label
   */
  formatLabel(t) {
    return t.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase()).replace(/_/g, " ").trim();
  }
  /**
   * Check if a field is optional
   */
  isOptional(t) {
    if (t instanceof Hs || t instanceof Gs)
      return !0;
    if (t.constructor?.name === "ZodPipe" || t._def?.type === "pipe") {
      const n = t._def?.out, a = t._def?.in;
      if (n) {
        const i = this.isOptional(n);
        if (i) return i;
      }
      if (a) {
        const i = this.isOptional(a);
        if (i) return i;
      }
    }
    return t._def?.typeName === "ZodEffects" ? this.isOptional(t._def?.schema) : t instanceof Ks ? this.isOptional(t._def?.innerType) : !1;
  }
  /**
   * Check if a field is computed
   */
  isComputedField(t) {
    return t?._def?.typeName === "ZodComputed" || t?._def?.isComputed === !0;
  }
  /**
   * Unwrap schema from effects/transforms
   */
  unwrapSchema(t) {
    if (t._def?.typeName === "ZodEffects")
      return this.unwrapSchema(t._def?.schema);
    if (t._def?.typeName === "ZodLazy" || t._def?.type === "lazy") {
      const n = t._def?.getter;
      if (typeof n == "function")
        return this.unwrapSchema(n());
    }
    return t;
  }
  /**
   * Unwrap a field schema
   */
  unwrapField(t) {
    const n = t._def?.typeName, a = t.constructor.name;
    if (t instanceof Hs || t instanceof Gs)
      return this.unwrapField(t._def?.innerType);
    if (t instanceof Ks || a === "ZodDefault")
      return this.unwrapField(t._def?.innerType);
    if (n === "ZodEffects")
      return this.unwrapField(t._def?.schema);
    if (a === "ZodPipe" || t._def?.type === "pipe") {
      const i = t._def?.out;
      if (i)
        return this.unwrapField(i);
    }
    return t;
  }
  /**
   * Get default value from schema
   */
  getDefaultValue(t) {
    if (t instanceof Ks) {
      const n = t._def?.defaultValue;
      return typeof n == "function" ? n() : n;
    }
    if (t.constructor?.name === "ZodPipe" || t._def?.type === "pipe") {
      const n = t._def?.in;
      if (n)
        return this.getDefaultValue(n);
    }
    if (t instanceof Hs || t instanceof Gs) {
      const n = t._def?.innerType;
      if (n)
        return this.getDefaultValue(n);
    }
    if (t._def?.typeName === "ZodEffects") {
      const n = t._def?.schema;
      if (n)
        return this.getDefaultValue(n);
    }
    if ("_def" in t && "defaultValue" in t._def) {
      const n = t._def?.defaultValue;
      return typeof n == "function" ? n() : n;
    }
  }
  /**
   * Check if a ZodNumber schema has integer constraints
   */
  isIntegerNumber(t) {
    return t.isInt === !0 ? !0 : (t._def?.checks || []).some((a) => a.kind === "int");
  }
  /**
   * Check if schema is a ZodObject
   */
  isZodObject(t) {
    return t instanceof Ai;
  }
  /**
   * Group fields by their group metadata
   */
  groupFields(t) {
    const n = /* @__PURE__ */ new Map(), a = [];
    for (const s of t)
      s.group ? (n.has(s.group) || n.set(s.group, []), n.get(s.group).push(s)) : a.push(s);
    const i = [];
    return n.forEach((s, r) => {
      i.push({
        name: r,
        label: this.formatLabel(r),
        fields: s.sort((c, d) => (c.order || 999) - (d.order || 999))
      });
    }), a.length > 0 && i.push({
      name: "general",
      label: "General",
      fields: a.sort((s, r) => (s.order || 999) - (r.order || 999))
    }), i.sort((s, r) => (s.order || 999) - (r.order || 999));
  }
  /**
   * Check if a field is a trim object (has l1, l2, w1, w2 properties)
   */
  isTrimField(t) {
    const n = this.unwrapField(t);
    if (n instanceof Ai) {
      const a = n.shape;
      return "l1" in a && "l2" in a && "w1" in a && "w2" in a;
    }
    return !1;
  }
  /**
   * Generate individual field metadata for trim sides (l1, l2, w1, w2)
   */
  generateTrimFields(t) {
    const n = [], a = this.unwrapField(t);
    if (!(a instanceof Ai))
      return n;
    const i = a.shape, s = ["l1", "l2", "w1", "w2"];
    for (const r of s)
      if (r in i) {
        const c = i[r], d = this.extractFieldMetadata(`trim.${r}`, c);
        d && (d.propertyPath = `trim.${r}`, d.name = `trim.${r}`, d.group || (d.group = "trim"), n.push(d));
      }
    return n;
  }
}
const xl = new Mb();
function Oc(e, t = {}) {
  const n = ee([]), a = ee([]), i = ee(/* @__PURE__ */ new Map()), s = ee(/* @__PURE__ */ new Map()), r = (v) => {
    let R = xl.generateFields(e);
    t.overrides && (R = R.map((le) => {
      const M = t.overrides[le.name];
      if (M) {
        const U = { ...le, ...M };
        return M.min === void 0 && le.min !== void 0 && (U.min = le.min), M.max === void 0 && le.max !== void 0 && (U.max = le.max), U;
      }
      return le;
    })), s.value.clear();
    for (const le of R)
      s.value.set(le.name, le);
    const G = v || t.allowedFieldIds;
    if (G && G.length > 0) {
      const le = G, M = /* @__PURE__ */ new Map();
      for (const Y of R)
        M.set(Y.name, Y);
      const U = [];
      for (const Y of le) {
        const X = M.get(Y);
        X && U.push(X);
      }
      R = U;
    }
    t.filter && (R = R.filter(t.filter)), n.value = R, i.value.clear();
    for (const le of R)
      i.value.set(le.name, le);
    t.grouped && (a.value = xl.groupFields(R));
  };
  r();
  const c = (v) => i.value.get(v), d = (v) => s.value.get(v), f = () => s.value, h = (v, R) => {
    const G = i.value.get(v);
    G && Object.assign(G, R);
  }, b = (v) => {
    const R = c(v);
    return !(!R || R.hidden);
  }, P = (v) => {
    const R = c(v);
    if (!R) return {};
    const G = {};
    return R.required && (G.required = !0), R.type === "number" && (R.min !== void 0 && (G.min = R.min), R.max !== void 0 && (G.max = R.max)), G;
  };
  return {
    fields: F(() => n.value),
    groups: F(() => a.value),
    fieldMap: F(() => i.value),
    allFieldsMap: F(() => s.value),
    getField: c,
    getFieldMetadata: d,
    getAllFieldMetadata: f,
    updateField: h,
    isFieldVisible: b,
    getFieldValidation: P,
    regenerateFields: r
  };
}
function tS(e) {
  const n = Oc(Yt, {
    ...e,
    overrides: { ...{
      stockType: {
        w: "120px"
      },
      cutType: {
        w: "150px"
        // Don't override type, options, or other metadata - let schema metadata take precedence
      },
      cutPreference: {
        w: "150px"
        // Don't override type, options, or other metadata - let schema metadata take precedence
      },
      bladeWidth: {
        w: "100px"
      }
    }, ...e?.overrides }
  }), a = (c) => c._def?.type === "default" && c._def?.innerType ? a(c._def.innerType) : c._def?.typeName === "ZodEffects" && c._def?.schema ? a(c._def.schema) : c, i = () => {
    const c = {}, d = Yt.shape.guillotineOptions, f = a(d);
    if (f?.shape)
      for (const [P, v] of Object.entries(f.shape)) {
        const R = v?._metadata;
        R && (c[`guillotine${P.charAt(0).toUpperCase()}${P.slice(1)}`] = {
          name: `guillotine${P.charAt(0).toUpperCase()}${P.slice(1)}`,
          ...R,
          propertyPath: `guillotineOptions.${P}`,
          required: !1
        });
      }
    const h = Yt.shape.efficiencyOptions, b = a(h);
    if (b?.shape)
      for (const [P, v] of Object.entries(b.shape)) {
        const R = v?._metadata;
        R && (c[`efficiency${P.charAt(0).toUpperCase()}${P.slice(1)}`] = {
          name: `efficiency${P.charAt(0).toUpperCase()}${P.slice(1)}`,
          ...R,
          propertyPath: `efficiencyOptions.${P}`,
          required: !1
        });
      }
    return c;
  }, s = F(() => {
    const c = n.fields.value || [], d = Object.entries(Xr).map(([h, b]) => ({
      name: h,
      ...b,
      required: !1
    })), f = Object.values(i());
    return [...c, ...d, ...f];
  });
  return {
    ...n,
    fields: s,
    getFieldMetadata: (c) => {
      const d = n.getFieldMetadata(c);
      if (d) return d;
      const f = Xr[c];
      if (f)
        return {
          name: c,
          ...f,
          required: !1
        };
      const b = i()[c];
      return b || null;
    }
  };
}
function Fb(e) {
  const { stockType: t, materials: n = [], minDimension: a = 0 } = e, i = Ob(t), s = {
    // Add minimum dimensions for length/width
    l: {
      min: a,
      w: "1fr"
      // Full width for length field
    },
    w: {
      min: a,
      w: "1fr"
      // Full width for width field
    },
    // Specific widths for compact fields
    material: {
      w: "minmax(20px, max-content)"
    },
    t: {
      w: "minmax(20px, max-content)"
    },
    q: {
      w: "80px"
    },
    name: {
      w: "1fr"
    },
    // Icon-sized fields for special components
    orientationLock: {
      w: "36px"
    },
    banding: {
      w: "32px"
    },
    finish: {
      w: "32px"
    },
    planing: {
      w: "32px"
    },
    machining: {
      w: "32px"
    },
    imageUpload: {
      w: "32px"
    },
    fullStock: {
      w: "32px"
    }
  };
  return n.length > 0 && (s.material = {
    ...s.material,
    type: "enum",
    options: n.map((r) => ({ value: r.name, label: r.name })),
    defaultValue: n[0]?.name
  }), e.orientationModel === 0 && (s.l = { ...s.l, label: "fields.long", placeholder: "fields.long" }, s.w = { ...s.w, label: "fields.short", placeholder: "fields.short" }), Oc(i, {
    ...e,
    overrides: { ...s, ...e.overrides }
  });
}
const { progress: mt, reset: $i } = Ac(), Zo = "sc:inflight-job", Nb = 2 * 3600 * 1e3;
function Il(e, t) {
  try {
    localStorage.setItem(Zo, JSON.stringify({ jobId: e, socketId: t, queuedAt: Date.now() }));
  } catch {
  }
}
function Ea() {
  try {
    localStorage.removeItem(Zo);
  } catch {
  }
}
function ha() {
  try {
    const e = localStorage.getItem(Zo);
    if (!e) return null;
    const t = JSON.parse(e);
    return !t?.jobId || Date.now() - t.queuedAt > Nb ? (Ea(), null) : t;
  } catch {
    return null;
  }
}
const _b = 300 * 1e3;
function Db(e) {
  const t = "https://api.cutlistevo.com/", n = "https://api.cutlistevo.com/";
  let a, i = null;
  const s = /* @__PURE__ */ new Set([
    "xhr poll error",
    "xhr post error",
    "websocket error",
    "transport error",
    "transport close",
    "timeout",
    "parse error"
  ]), r = (M) => {
    const U = s.has(M?.message) ? "unreachable" : "rejected";
    M && typeof M == "object" && (M.endpoint = t, M.kind = U), console.error(
      U === "unreachable" ? `SmartCut: calculation server unreachable at ${t} — verify VITE_WS_SERVER targets the live API (not localhost) and the server is online` : `SmartCut: calculation server at ${t} rejected the connection (authentication / authorisation)`,
      {
        endpoint: t,
        kind: U,
        message: M?.message,
        description: M?.description,
        context: M?.context,
        data: M?.data
      }
    );
  }, c = () => {
    a.sendBuffer = [], a.disconnect();
  };
  let d = null;
  const f = () => {
    d && clearTimeout(d), d = null;
  }, h = () => {
    f(), a?.connected && !ha() && a.disconnect();
  }, b = () => {
    f(), d = setTimeout(h, _b);
  }, P = () => {
    if (a = np(t, {
      withCredentials: !0,
      autoConnect: !1,
      // RM-516 — straight to a websocket. The default opens HTTP long-polling first and upgrades,
      // which costs extra round trips before the first emit and needs sticky sessions behind more
      // than one API instance; polling stays as the fallback for networks that block websockets.
      transports: ["websocket", "polling"],
      tryAllTransports: !0,
      perMessageDeflate: {
        threshold: 1024
      }
    }), a.onAnyOutgoing(f), e.sessionKey) {
      let M = e.sessionKey() ?? null;
      Ge(() => e.sessionKey?.() ?? null, (U) => {
        U !== M && (M = U, h());
      });
    }
    a.on("connect", () => {
      e.refs?.connected && (e.refs.connected.value = !0);
      const M = ha();
      M && !mt.value.complete && (i = M.jobId, mt.value.reattaching = !0, a.emit("reattach", M.jobId)), e.callbacks?.onConnect?.();
    }), a.on("connect_error", (M) => {
      r(M), e.refs?.connected && (e.refs.connected.value = !1), !mt.value.complete && ha() ? mt.value.reattaching = !0 : (c(), e.refs?.thinking && (e.refs.thinking.value = !1)), e.callbacks?.onConnectError?.(M);
    }), a.on("connect_timeout", (M) => {
      r(M), e.refs?.connected && (e.refs.connected.value = !1), !mt.value.complete && ha() ? mt.value.reattaching = !0 : (c(), e.refs?.thinking && (e.refs.thinking.value = !1)), e.callbacks?.onConnectError?.(M);
    }), a.on("disconnect", () => {
      e.refs?.connected && (e.refs.connected.value = !1), !mt.value.complete && ha() && (mt.value.reattaching = !0), e.callbacks?.onDisconnect?.();
    }), a.on("result", (M) => {
      mt.value.complete = !0, mt.value.reattaching = !1, Ea(), i = null, e.callbacks?.onResult?.(M), b();
    }), a.on("queued", (M) => {
      $i(), mt.value.queued = !0, M && (i = M, Il(M, a.id ?? null));
    }), a.on("jobInProgess", (M) => {
      M && (i = M, Il(M, a.id ?? null), mt.value.queued = !0, mt.value.reattaching = !0, a.emit("reattach", M));
    }), a.on("reattached", () => {
      mt.value.reattaching = !1, mt.value.queued = !0;
    }), a.on("reattach-stale", (M) => {
      mt.value.reattaching = !1, Ea(), i = null, $i(), e.callbacks?.onStale?.(M?.jobId);
    }), a.on("cancelled", () => {
      mt.value.reattaching = !1, Ea(), i = null, $i();
    }), a.on("started", () => {
      mt.value.started = !0, mt.value.reattaching = !1;
    }), a.on("progress", (M) => {
      mt.value.reattaching = !1, M?.data?.message === "result" ? mt.value.resultCount++ : (mt.value.stockCount = M.data.stockCount, mt.value.shapeCount = M.data.shapeCount), M?.data?.phase && (mt.value.phase = M.data.phase), M?.data?.placed !== void 0 && (mt.value.placed = M.data.placed, mt.value.total = M.data.total);
    }), a.on("user", (M) => {
      e.callbacks?.onUser?.(M);
    }), a.on("error", (M) => {
      e.refs?.thinking && (e.refs.thinking.value = !1), Ea(), i = null, $i(), e.callbacks?.onError?.(M);
    });
  }, v = () => {
    f(), a?.disconnect();
  }, R = () => a?.connect(), G = (M) => {
    const U = M ?? i ?? ha()?.jobId;
    U && (i = U, a?.connected ? a.emit("reattach", U) : a?.connect());
  }, le = () => {
    const M = ha(), U = i ?? M?.jobId;
    if (U) {
      try {
        const Y = M?.socketId ?? a?.id ?? "", X = Y ? `?socketId=${encodeURIComponent(Y)}` : "";
        navigator.sendBeacon?.(`${n}v3/job/${U}/cancel${X}`);
      } catch {
      }
      Ea(), i = null;
    }
  };
  return P(), {
    socket: a,
    connect: R,
    disconnect: v,
    reattach: G,
    cancel: le
  };
}
const Rb = new Ho({});
function ga(e) {
  return e != null && e !== !1 && e !== "";
}
function $b(e, t) {
  if (e.grain) return String(e.grain);
  if (!t) return "";
  const n = e.orientationLock;
  return n !== "l" && n !== "w" ? "" : n === t ? t : t === "l" ? "w" : "l";
}
function Jo(e, t) {
  const n = Number(e.l) || 0, a = Number(e.w) || 0, i = Number(e.longSide) || Math.max(n, a), s = Number(e.shortSide) || Math.min(n, a), r = e.extras?.banding?.sides ?? {}, c = (ga(r.l1) ? 1 : 0) + (ga(r.l2) ? 1 : 0), d = (ga(r.w1) ? 1 : 0) + (ga(r.w2) ? 1 : 0), f = {
    // Core dimensions
    l: n,
    w: a,
    t: Number(e.t) || 0,
    q: Number(e.q) || 1,
    longSide: i,
    shortSide: s,
    // Basic properties
    material: e.material || e.selectedMaterial?.name || "",
    name: e.name || "",
    grain: $b(e, t?.stockGrain),
    fullStock: !!e.fullStock,
    // Banded-side counts (the feasibility surface)
    bandedLongSides: c,
    bandedShortSides: d,
    // Nested extras object for dot-notation access
    extras: {
      banding: {
        sides: {
          l1: e.extras?.banding?.sides?.l1 || "",
          l2: e.extras?.banding?.sides?.l2 || "",
          w1: e.extras?.banding?.sides?.w1 || "",
          w2: e.extras?.banding?.sides?.w2 || ""
        }
      },
      finish: {
        faces: {
          a: e.extras?.finish?.faces?.a || "",
          b: e.extras?.finish?.faces?.b || ""
        }
      },
      planing: {
        faces: {
          a: e.extras?.planing?.faces?.a || "",
          b: e.extras?.planing?.faces?.b || ""
        }
      }
    },
    // Convenience boolean flags
    hasBanding: !!(e.extras?.banding?.sides && Object.values(e.extras.banding.sides).some((h) => ga(h))),
    hasFinish: !!(e.extras?.finish?.faces && Object.values(e.extras.finish.faces).some((h) => ga(h))),
    hasPlaning: !!(e.extras?.planing?.faces && Object.values(e.extras.planing.faces).some((h) => ga(h))),
    hasMachining: !!e.machining,
    // Nested machining object for dot-notation access
    machining: {
      holes: e.machining?.holes?.length || 0,
      corners: e.machining?.corners?.length || 0
    }
  };
  return f["extras.banding.sides.l1"] = f.extras.banding.sides.l1, f["extras.banding.sides.l2"] = f.extras.banding.sides.l2, f["extras.banding.sides.w1"] = f.extras.banding.sides.w1, f["extras.banding.sides.w2"] = f.extras.banding.sides.w2, f["extras.finish.faces.a"] = f.extras.finish.faces.a, f["extras.finish.faces.b"] = f.extras.finish.faces.b, f["extras.planing.faces.a"] = f.extras.planing.faces.a, f["extras.planing.faces.b"] = f.extras.planing.faces.b, f["machining.holes"] = f.machining.holes, f["machining.corners"] = f.machining.corners, f;
}
function Yo(e, t) {
  const n = (e ?? "").trim();
  if (!n) return !0;
  const a = n.startsWith("=") ? n.substring(1).trim() : n;
  if (!a) return !0;
  try {
    return !!Rb.evaluateExpression(a, t);
  } catch (i) {
    return console.warn("[part-predicate] formula evaluation failed (passing fail-open):", { formula: e, err: i }), !0;
  }
}
const Gn = T({
  min: p().min(0).optional(),
  max: p().min(0).optional()
}).optional(), Vb = T({
  // Location identifier (e.g., 'side.l1', 'face.a')
  location: l().min(1),
  // Dimension constraints for this location
  longSide: Gn,
  shortSide: Gn,
  t: Gn,
  // Formula-based validation
  formula: l().optional(),
  // Custom message for this location
  message: l().optional()
}), to = T({
  // Shape dimension constraints (type-level, apply to all locations by default)
  longSide: Gn,
  shortSide: Gn,
  t: Gn,
  // thickness
  // Formula-based validation using JavaScript expression
  // Formula can reference: longSide, shortSide, t
  // Examples: "(longSide * shortSide) > 100000", "t >= 12 && longSide < 2400"
  formula: l().optional(),
  // Custom validation message (optional)
  message: l().optional(),
  // Location-specific rules (override type-level rules for specific locations)
  locations: K(Vb).optional()
}), Bb = T({
  banding: to.optional(),
  finish: to.optional(),
  planing: to.optional()
}).optional();
function qb(e) {
  return e.formula ? "" : Mo({
    dimensionName: Fo(e.dimension),
    constraint: e.constraint,
    limit: e.limit,
    value: e.value
  });
}
function Ub(e, t, n) {
  const a = t.charAt(0).toUpperCase() + t.slice(1);
  return e.formula ? `${a} does not meet the validation requirements` : Mo({
    dimensionName: Fo(e.dimension),
    constraint: e.constraint,
    limit: e.limit,
    value: e.value,
    subject: a,
    location: e.location
  });
}
function jb(e, t, n) {
  if (e?.locations?.length) {
    const a = e.locations.find((i) => i.location === t);
    if (a)
      return { rule: a, message: a.message, source: "location" };
  }
  if (n?.length) {
    for (const a of n)
      if (a.rules && a.locations.includes(t))
        return { rule: a.rules, message: a.rules.message, source: "group" };
  }
  return { rule: e || {}, message: e?.message, source: "type" };
}
function Wb(e, t, n, a, i) {
  const { rule: s, message: r, source: c } = jb(t, n, a), d = [], f = (b, P, v) => {
    P == null || v === void 0 || (v.min !== void 0 && P < v.min && d.push({
      valid: !1,
      dimension: b,
      value: P,
      constraint: "min",
      limit: v.min,
      location: n
    }), v.max !== void 0 && P > v.max && d.push({
      valid: !1,
      dimension: b,
      value: P,
      constraint: "max",
      limit: v.max,
      location: n
    }));
  };
  f("longSide", e.longSide, s.longSide), f("shortSide", e.shortSide, s.shortSide);
  const h = typeof e.t == "string" ? parseFloat(e.t) : e.t;
  return isNaN(h) || f("t", h, s.t), s.formula && (Yo(s.formula, Jo(e, { stockGrain: i?.stockGrain })) || d.push({
    valid: !1,
    dimension: "longSide",
    // placeholder; `formula` is the real signal
    value: e.longSide || 0,
    constraint: "min",
    limit: 0,
    location: n,
    formula: !0
  })), {
    valid: d.length === 0,
    violations: d,
    message: r,
    source: c
  };
}
const { addNotice: Pa } = ms();
let no = null;
function Hb() {
  return no || (no = oc()), no;
}
function Pl(e) {
  return e.filter((t) => t?.l || t?.w);
}
function Gb(e) {
  return !!e && "locations" in e && Array.isArray(e.locations);
}
async function Kb(e) {
  const t = e.t, n = [];
  try {
    const { inputs: a, validateInputShapes: i, validateInputStock: s } = Hb(), r = e.inputShapes ?? a.inputShapes.value, c = e.inputStock ?? a.inputStock.value, d = e.inputUserGroups ?? a.inputUserGroups?.value ?? [], f = Pl(r), h = Pl(c);
    f.forEach((C) => C.isNew = !1), h.forEach((C) => C.isNew = !1);
    let b;
    if (e.useInventory && e.selectedSaw)
      b = e.selectedSaw;
    else if (e.inputSaw instanceof An) {
      const C = e.inputSaw.validate();
      n.push(...C), b = e.inputSaw.toData();
    } else {
      b = e.inputSaw;
      const C = new La(b);
      n.push(...C.issues);
    }
    const P = "__default", v = new Map((e.materials ?? []).map((C) => [C.id, C])), R = (C) => e.sawFor?.(C) ?? (C.materialId ? v.get(C.materialId)?.saw : void 0) ?? b, G = (C) => R(C)?.cutType === "nesting", le = (C) => C.materialId && v.get(C.materialId)?.saw ? C.materialId : P, M = [...f, ...h].some((C) => le(C) !== P);
    if (!e.isAdmin && !e.shared) {
      const C = as(f.filter((ce) => !G(ce))), S = as(f.filter((ce) => G(ce))), B = e.maxRect ?? e.maxShapes ?? 1 / 0, q = e.maxNesting ?? e.maxShapes ?? 1 / 0, E = B !== 1 / 0 && C > B, W = q !== 1 / 0 && S > q;
      if (E || W)
        return Pa({
          type: "error",
          message: t("errors.validation.above_max_parts"),
          // Name the bucket(s) that tripped so a mixed job isn't left
          // guessing which count to reduce.
          additional: [
            ...E ? [`Parts: ${C} / ${B}`] : [],
            ...W ? [`Nesting parts: ${S} / ${q}`] : []
          ]
        }), e.onLimit?.(), { valid: !1, issues: n };
    }
    if (!f.length)
      return Pa({
        type: "error",
        message: t("errors.validation.no_parts_list")
      }), { valid: !1, issues: n };
    if (!e.useInventory && !h.length)
      return Pa({
        type: "error",
        message: t("errors.validation.no_stock")
      }), { valid: !1, issues: n };
    if (e.materials?.length) {
      const C = new Set(
        [...f, ...h].map((S) => S.materialId).filter((S) => !!S)
      );
      for (const S of e.materials) {
        if (!S.saw || !C.has(S.id)) continue;
        const B = S.name || S.id;
        try {
          const q = new An(S.saw), E = [...q.validate(), ...q.warnings ?? []];
          for (const W of E)
            n.push(new kt({
              category: ["saw"],
              type: W.type,
              // The wrapper is copy too — "Material" was the one English word left in an
              // otherwise translated sentence. The inner message is translated first
              // (it may carry its own params) and passed in as the second placeholder.
              message: t("errors.validation.attributed_to_material", {
                0: B,
                1: t(W.message)
              }),
              shouldTranslate: !1
            }));
        } catch (q) {
          n.push(new kt({
            category: ["saw"],
            message: `Material "${B}": invalid saw configuration — ${q?.message ?? "could not be parsed"}`,
            shouldTranslate: !1
          }));
        }
      }
    }
    const U = (C) => C.outline;
    for (const C of f) {
      const S = U(C);
      if (!(Array.isArray(S) && S.length >= 3)) continue;
      const q = R(C)?.cutType;
      if (!q || q === "nesting") continue;
      const E = C.materialId ? v.get(C.materialId) : void 0;
      n.push(new kt({
        item: C,
        category: ["part"],
        message: E ? `This part has a shaped outline but its material ("${E.name || E.id}") is set to rectangular cutting — switch the material to nesting, or square the part off.` : "This part has a shaped outline but the job is set to rectangular cutting — switch the cutting style to nesting in Options, or square the part off.",
        shouldTranslate: !1
      }));
    }
    if (!e.useInventory && e.materials) {
      const C = new Set(
        h.map((E) => E.materialId).filter((E) => !!E)
      ), S = new Set(
        h.map((E) => String(E.material ?? "").trim().toLowerCase()).filter((E) => !!E)
      ), B = h.some((E) => !E.materialId || !v.get(E.materialId)?.saw), q = /* @__PURE__ */ new Set();
      for (const E of f) {
        const W = E.materialId || null;
        if (!W) {
          B || q.add(null);
          continue;
        }
        if (C.has(W)) continue;
        const ce = (v.get(W)?.name || String(E.material ?? "")).trim().toLowerCase();
        ce && S.has(ce) || q.add(W);
      }
      for (const E of q) {
        const W = E ? v.get(E)?.name || "this material" : null;
        n.push(new kt({
          category: ["stock"],
          message: E ? `No stock for material "${W}" — parts use it, so add at least one stock row on that material.` : "Some parts have no material — add at least one stock row without a material for them.",
          shouldTranslate: !1
        }));
      }
    }
    if (M) {
      r.forEach((B) => {
        B.issues.length = 0;
      }), c.forEach((B) => {
        B.issues = [];
      });
      const C = /* @__PURE__ */ new Map(), S = (B) => {
        const q = le(B);
        let E = C.get(q);
        if (!E) {
          const W = q === P ? b : R(B);
          E = { saw: W, inputSaw: new An(W), shapes: [], stock: [] }, C.set(q, E);
        }
        return E;
      };
      f.forEach((B) => S(B).shapes.push(B)), h.forEach((B) => S(B).stock.push(B));
      for (const B of C.values()) {
        for (const E of B.shapes)
          E.validate({
            inputStockList: B.stock,
            index: f.indexOf(E),
            stockType: B.saw.stockType ?? null,
            partTrim: 0,
            useInventory: e.useInventory ?? !1,
            saw: B.inputSaw
          });
        if (B.shapes.length && zl(B.shapes, B.stock, B.inputSaw), !e.useInventory)
          for (const E of B.stock)
            E.validate({ saw: B.saw }, h.indexOf(E));
        const q = Number(B.saw?.bladeWidth);
        if (Number.isFinite(q) && q > 0 && B.shapes.length) {
          const E = B.shapes.map((W) => Math.min(Number(W.l), Number(W.w))).filter((W) => Number.isFinite(W) && W > 0).sort((W, ce) => W - ce);
          if (E.length) {
            const W = E[Math.floor(E.length / 2)];
            q / W > sc && n.push(new kt({
              category: ["saw"],
              type: "warning",
              message: "errors.validation.blade_width_units",
              params: { blade: q }
            }));
          }
        }
      }
      n.push(...f.flatMap((B) => B.issues)), n.push(...h.flatMap((B) => B.issues)), !e.useInventory && !h.some((B) => Number(B.q) > 0 || B.autoAdd) && n.push(new kt({
        category: ["stock"],
        message: "errors.validation.no_stock"
      }));
    } else {
      const C = i({
        saw: b,
        partTrim: he({ v: e.partTrim }),
        useInventory: e.useInventory,
        inputShapesOverride: f
      });
      if (n.push(...C), !e.useInventory) {
        const S = s(b);
        n.push(...S);
      }
    }
    if (e.useInventory && e.materialStore)
      for (const C of f)
        C.material || n.push(new kt({
          item: C,
          category: ["part"],
          message: "errors.validation.business.no_material"
        }));
    if (d.length > 0) {
      d.forEach((S) => S.populateParentID(f));
      const C = Sp(d, f);
      n.push(...C);
    }
    await Xb(f, e, n);
    const Y = uo(n);
    if (Y.length > 0) {
      const C = {
        saw: Y.filter((S) => S.category?.includes("saw")),
        stock: Y.filter((S) => S.category?.includes("stock")),
        part: Y.filter((S) => S.category?.includes("part") && !S.category?.includes("extras")),
        extras: Y.filter((S) => S.category?.includes("extras")),
        group: Y.filter((S) => S.category?.includes("group"))
      };
      for (const [S, B] of Object.entries(C))
        B.length > 0 && Pa({
          type: "error",
          message: t("errors.validation.inputs_issue", { 0: S }),
          additional: B.map((q) => t(q.message))
        });
      return { valid: !1, issues: n };
    }
    const X = {
      inputSaw: b,
      inputShapes: f.map((C) => C.toData()),
      inputStock: h.map((C) => C.toData()),
      inputGroups: d.map((C) => C.toData()),
      enableEvo: !0,
      useInventory: e.useInventory || !1
    }, I = hc.safeParse(X);
    return I.success ? {
      valid: !0,
      issues: n,
      sawData: b,
      cleanedShapes: f,
      cleanedStock: h
    } : (console.error("[Validation] Zod validation failed:", I.error.issues), Pa({
      type: "error",
      message: t("errors.validation.invalid_data_structure"),
      additional: I.error.issues.map((C) => `${C.path.join(".")}: ${C.message}`)
    }), { valid: !1, issues: n });
  } catch (a) {
    return console.error("[Validation] error:", a), Pa({
      type: "error",
      message: t("errors.general.unexpected"),
      additional: [a?.message ?? ""]
    }), { valid: !1, issues: n };
  }
}
function zb(e, t) {
  const n = [], a = e.extras;
  if (!a) return n;
  if (t === "banding" && a.banding?.sides)
    for (const [i, s] of Object.entries(a.banding.sides))
      s !== void 0 && s !== !1 && s !== "" && n.push(`side.${i}`);
  else if (t === "finish" && a.finish?.faces)
    for (const [i, s] of Object.entries(a.finish.faces))
      s !== void 0 && s !== !1 && s !== "" && n.push(`face.${i}`);
  else if (t === "planing") {
    if (a.planing?.faces)
      for (const [i, s] of Object.entries(a.planing.faces))
        s !== void 0 && s !== !1 && s !== "" && n.push(`face.${i}`);
    if (a.planing?.sides)
      for (const [i, s] of Object.entries(a.planing.sides))
        s !== void 0 && s !== !1 && s !== "" && n.push(`side.${i}`);
  }
  return n;
}
async function Xb(e, t, n) {
  if (!t.findExtrasPrice)
    return;
  const a = [
    { type: "banding", pricing: t.bandingPricing },
    { type: "finish", pricing: t.finishPricing },
    { type: "planing", pricing: t.planingPricing }
  ];
  for (const i of e)
    for (const { type: s, pricing: r } of a) {
      const c = t.getShapeExtrasPricing?.(i, s) ?? r;
      if (t.extrasValidationRules && wf.hasExtras(i, s)) {
        const b = t.extrasValidationRules?.[s], P = t.extrasLocationGroups?.[s], v = Gb(b) && b.locations.length > 0, R = P?.some((G) => G.rules);
        if (v || R) {
          const G = zb(i, s), le = (P || []).map((Y) => ({
            id: Y.id,
            locations: Y.locations,
            rules: Y.rules
          })), M = b || {}, U = /* @__PURE__ */ new Set();
          for (const Y of G) {
            const X = Wb(
              i,
              M,
              Y,
              le,
              { stockGrain: t.stockGrainFor?.(i) ?? "" }
            );
            if (!X.valid) {
              if (X.source === "group") {
                const I = le.find(
                  (C) => C.rules && C.locations.includes(Y)
                );
                if (I && U.has(I.id))
                  continue;
                I && U.add(I.id);
              }
              if (X.message) {
                const I = new kt({
                  item: i,
                  category: ["part", "extras"],
                  message: Zr(X.violations.map(qb), X.message),
                  field: [["extras", s, Y]],
                  shouldTranslate: !1
                });
                n.push(I);
              } else
                X.violations.forEach((I) => {
                  const C = Ub(I, s), S = new kt({
                    item: i,
                    category: ["part", "extras"],
                    message: C,
                    field: [["extras", s, Y]],
                    shouldTranslate: !1
                  });
                  n.push(S);
                });
            }
          }
        } else {
          const G = kf(i, s, t.extrasValidationRules);
          if (!G.valid) {
            const le = (M) => n.push(new kt({
              item: i,
              category: ["part", "extras"],
              message: M,
              field: [["extras", s]],
              shouldTranslate: !1
            }));
            G.message ? le(Zr(
              G.violations.map(Sf),
              G.message
            )) : G.violations.forEach((M) => le(xf(s, M)));
          }
        }
      }
      if (!c || !Object.keys(c).length)
        continue;
      const d = t.getShapeExtrasCodes?.(i, s), f = If(i, s, c, t.findExtrasPrice, d);
      f.valid || f.incompleteLocations.forEach((h) => {
        n.push(new kt({
          item: i,
          category: ["part", "extras"],
          message: "errors.extras.selection_incomplete",
          params: {
            extraType: `extras.${s}`,
            // Translation key for extra type (banding, finish, planing)
            location: Pf(h, { returnKey: !0 })
            // Translation key for location
          },
          field: [["extras", s, h]]
        }));
      });
    }
}
const Zb = ["decor", "width", "thickness", "boardThickness"];
new Set(Zb);
const Jb = ["banding", "finish", "planing", "machining"], Yb = "none", Qb = /* @__PURE__ */ new Set(["st", "p", "mm", "mb", "tm", "sm", "pm", "pa", "li", "ro", "r2"]), ev = 15;
function xo(e) {
  return e.trim().toLowerCase().split(/[\s_-]+/).filter(Boolean);
}
function Mc(e) {
  return /[a-z]/.test(e) && /\d/.test(e);
}
function Cl(e) {
  return e.split(/[\s_\-.,/]+/).filter(
    (t) => /^[A-Z]{2}$/.test(t) || /^(ST|TM)\d{1,3}$/i.test(t)
  ).map((t) => t.toLowerCase());
}
const tv = /* @__PURE__ */ new Set(["mdf", "mfc", "chipboard", "plywood", "ply", "hpl", "pb"]);
function Ll(e) {
  return e.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !tv.has(t)).join(" ");
}
function Tl(e) {
  return Mc(e) || /^\d{3,}$/.test(e);
}
function ao(e) {
  return xo(e).filter((t) => !Qb.has(t) && t.length > 1);
}
function nv(e, t) {
  let n = 0;
  const a = Math.min(e.length, t.length);
  for (; n < a && e[n] === t[n]; ) n++;
  return n;
}
function av(e) {
  return e ? typeof e == "string" ? { name: e } : e : {};
}
function nS(e, t) {
  const n = av(t);
  if (e.decors.length === 0) return null;
  const a = n.decorOverride?.trim();
  if (a) {
    if (a.toLowerCase() === Yb) return null;
    const b = e.decors.find((P) => P.value.toLowerCase() === a.toLowerCase());
    if (b) return { value: b.value, score: 2e3, matchedOn: ["override"] };
  }
  if (!n.name && !n.code && !n.material && !n.description) return null;
  if (n.name) {
    const b = n.name.trim().toLowerCase();
    if (b) {
      const P = e.decors.find((v) => v.value.toLowerCase() === b);
      if (P) return { value: P.value, score: 1e3, matchedOn: ["name"] };
    }
  }
  const i = /* @__PURE__ */ new Set();
  for (const b of [n.name, n.material, n.description, n.code])
    if (b)
      for (const P of ao(b)) i.add(P);
  const s = n.code || n.material ? xo(n.code || n.material || "") : [], r = new Set([n.name, n.code].flatMap((b) => b ? Cl(b) : [])), c = new Set([n.name, n.material, n.description].flatMap((b) => b ? ao(b) : []).filter((b) => Tl(b) && !r.has(b)));
  let d = null, f = 0, h = [];
  for (const b of e.decors) {
    if (!b.value.trim()) continue;
    const P = ao(b.value);
    let v = 0;
    const R = [];
    if (n.name) {
      const X = Ll(n.name), I = Ll(b.value);
      X && I && (X.includes(I) || I.includes(X)) && (v += 200, R.push("name-substring"));
    }
    let G = 0;
    for (const X of P)
      i.has(X) && (v += Mc(X) ? 20 : 5, G++);
    G > 0 && R.push("tokens");
    const le = Cl(b.value);
    if (le.length > 0 && r.size > 0 && (le.some((X) => r.has(X)) ? (v += 8, R.push("finish")) : v -= 15), n.color && b.color && n.color.trim().toLowerCase() === b.color.trim().toLowerCase() && (v += 30, R.push("color")), s.length > 0) {
      let X = 0;
      for (const I of e.rows) {
        if ((I.decor?.name ?? "") !== b.value) continue;
        const C = nv(s, xo(I.code));
        C > X && (X = C);
      }
      X >= 2 && (v += X * 15, R.push("code-prefix"));
    }
    const M = P.filter((X) => Tl(X) && !le.includes(X)), U = M.some((X) => c.has(X));
    M.length > 0 && c.size > 0 && !U || !(U || R.includes("name-substring") || R.includes("code-prefix") || R.includes("color")) || v > f && (f = v, d = b, h = R);
  }
  return !d || f < ev ? null : { value: d.value, score: f, matchedOn: h };
}
const qa = {
  // ============================================================
  // CSV TEMPLATE FIELDS (order determines CSV column order)
  // ============================================================
  code: {
    label: "Code",
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    // Code lives on the material only at the storage level — stock items
    // inherit at display/calc time via the read-time resolver, but don't
    // carry their own value and can't override. `scope: 'shared'` keeps the
    // runtime stock view exposing the inherited code (PDF, OrderSummary,
    // the calc round-trip), while `materialRequired` + the unique
    // `{ organisation, code }` index pin uniqueness on the material side.
    scope: "shared",
    inheritable: !0,
    queryable: { search: !0, sort: !0 },
    importable: !0,
    materialRequired: !0,
    csvAliases: ["material_code", "sku"],
    csvDescription: "Unique identifier (manufacturer SKU) for the material — required on every row, must be unique within your shop. Rows sharing a code are merged into one material; if you really have two materials, give them distinct codes. Stock items inherit this from their parent material; you can't set a stock-level code separately.",
    // Example rows tell three coherent stories:
    //  Row 1: catalogue-style (variant IS the per-decor identity)
    //  Row 2: family-decor (variant = finish family, name = decor) — ✓ supported
    //  Row 3: another decor in the same family — shows auto keeps them apart
    //  Row 4: generic / no variant — legacy pattern
    csvExamples: ["F037-ST76", "CG18-AG", "CG29-AG", "PLY-BIRCH-18"]
  },
  supplierCode: {
    label: "Supplier Code",
    // Material-level identity, separate from the shop's own `code`. Not
    // inherited onto stock and never shown to customers — its only job is to
    // carry the manufacturer's decor code so the decor-image matcher can
    // find a library picture even when the shop's own SKU doesn't resemble
    // one. See shared/decor/matchDecorImage.ts (it is scanned FIRST there).
    inputType: "string",
    scope: "material",
    importable: !0,
    csvColumn: "supplier_code",
    csvAliases: ["suppliercode", "supplier_sku", "manufacturer_code", "mfr_code", "decor_code", "decorcode"],
    csvDescription: 'Optional supplier / manufacturer code (e.g. the decor code "F037 ST76"), which may differ from your own Code. Used to match the material to an image in the decor library — when present it takes priority over Code for image matching. Not shown to customers.',
    // One value per template row. Only the catalogue-branded first row has a
    // real manufacturer decor code; own-brand rows leave it blank.
    csvExamples: ["F037 ST76", "", "", ""]
  },
  brand: {
    label: "Brand",
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0, search: !0, sort: !0 },
    libraryOverridable: !1,
    // identity field — curator-owned on library entries
    importable: !0,
    csvAliases: ["manufacturer"],
    csvDescription: "Manufacturer / brand name. Distinct from Variant — Brand is the company that made the material; Variant is a sub-grouping within that brand.",
    csvExamples: ["Egger", "Senoplast", "Senoplast", ""]
  },
  material: {
    label: "Material",
    kindLabels: { banding: "Banding material" },
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "stock",
    importable: !0,
    csvAliases: ["mat", "material_name"],
    stockRequired: !0,
    csvDescription: "Material group name. Rows with the same material value are grouped into one material item. Required.",
    csvExamples: ["MDF", "MDF", "MDF", "Plywood"]
  },
  variant: {
    label: "Variant",
    kindLabels: { banding: "Banding type" },
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0, search: !0, sort: !0 },
    importable: !0,
    csvAliases: ["var"],
    csvDescription: 'Sub-grouping within a brand or material (product line, range, sub-collection). Free-form. Two valid patterns: (a) per-decor identity ("F037 ST76 Taormina Travertine") where variant ≈ name; (b) finish family ("Acrylic Gloss", "Super Matt") shared across many decors, with name carrying the per-decor identity. Auto import preserves both correctly.',
    csvExamples: [
      "F037 ST76 Taormina Travertine",
      // catalogue-style (variant = decor identity)
      "Acrylic Gloss",
      // family-decor pattern (variant = family)
      "Acrylic Gloss",
      //   another decor under the same family
      ""
      // generic / no variant
    ]
  },
  name: {
    label: "Name",
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "material",
    importable: !0,
    csvAliases: ["stock_name", "display_name"],
    materialRequired: !0,
    csvDescription: 'Display name for the material item shown to customers. Required. When using a finish-family variant, put the per-decor identity here ("Dust Grey", "Taupe") — auto import keeps each decor as a separate material.',
    csvExamples: [
      "F037 ST76 Taormina Travertine",
      // matches variant — catalogue pattern
      "Frost White",
      // decor name under family variant
      "Almond",
      //   another decor name
      "Marine Birch 18mm"
      // descriptive name when no variant
    ]
  },
  description: {
    label: "Description",
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "textarea",
    // `shared` + `inheritable` so the description reaches the STOCK row the
    // storefront card renders. It was `scope: 'material'`, and since
    // `inheritable` is shared-scope-only it never propagated — so a shop
    // that wrote a description on its material got no "Details" button on
    // the card (CatalogueCard reads `stock.description`), while
    // library-sourced rows, which are projected WITH their description, did.
    // That made Details look library-only when nothing intended it to be.
    scope: "shared",
    inheritable: !0,
    queryable: { search: !0 },
    importable: !0,
    csvAliases: ["desc"],
    csvDescription: "Detailed description of the material item.",
    csvExamples: [
      "Egger Eurodekor Melamine MDF",
      "Senoplast Acrylic Faced MDF — Frost White",
      "Senoplast Acrylic Faced MDF — Almond",
      "Marine Grade Baltic Birch Plywood"
    ]
  },
  type: {
    label: "Stock Type",
    // `fields.stockType` is the existing i18n label; the default `fields.type` would be a new key.
    display: { group: "identity", order: 10, labelKey: "fields.stockType" },
    // Banding catalogues are always 'roll' — surface this on rule editors
    // would invite a no-op axis.
    productKinds: ["material"],
    inputType: "select",
    scope: "material",
    importable: !0,
    defaultValue: "sheet",
    csvAliases: ["stock_type", "material_type"],
    options: [
      { value: "sheet", label: "Sheet" },
      { value: "linear", label: "Linear" },
      { value: "roll", label: "Roll" }
    ],
    csvDescription: "Type of stock. Must be one of: sheet, linear, roll. Defaults to sheet.",
    csvExamples: ["sheet", "sheet", "sheet", "sheet"]
  },
  l: {
    label: "Length",
    kindLabels: { banding: "Roll length (m)" },
    display: { group: "dimensions", order: 10, unit: "length" },
    inputType: "float",
    scope: "stock",
    queryable: { range: !0 },
    importable: !0,
    min: 0,
    csvAliases: ["length", "len"],
    csvParse: "number",
    stockRequired: !0,
    csvDescription: "Stock length in mm. Required.",
    csvExamples: ["2800", "3050", "3050", "2440"]
  },
  w: {
    label: "Width",
    kindLabels: { banding: "Banding width (mm)" },
    display: { group: "dimensions", order: 20, unit: "length" },
    inputType: "float",
    scope: "stock",
    queryable: { range: !0 },
    importable: !0,
    min: 0,
    csvAliases: ["width", "wid"],
    csvParse: "number",
    stockRequired: !0,
    csvDescription: "Stock width in mm. Required.",
    csvExamples: ["2070", "1220", "1220", "1220"]
  },
  t: {
    label: "Thickness",
    kindLabels: { banding: "Banding thickness (mm)" },
    display: { group: "dimensions", order: 30, unit: "length" },
    inputType: "float",
    scope: "stock",
    queryable: { facet: !0, range: !0 },
    importable: !0,
    csvAliases: ["thickness", "thick", "depth"],
    csvParse: "thickness",
    stockRequired: !0,
    csvDescription: 'Stock thickness in mm. Required. For bonded boards use comma-separated values in quotes, e.g. "18,36".',
    csvExamples: ["18", "19", "19", "18"]
  },
  availableThicknesses: {
    label: "Available thicknesses",
    kindLabels: { banding: "Available roll lengths" },
    display: { group: "dimensions", order: 40, unit: "length" },
    inputType: "array",
    scope: "shared",
    inheritable: !0,
    importable: !0,
    // Catalogue-only: declared on MaterialCatalogueEntry, and on NEITHER
    // Material nor StockItem — a shop CSV filling this column had it dropped
    // by strict mode. Shops express thicknesses through `t` instead.
    csvTargets: ["catalogue"],
    csvAliases: ["thicknesses_available", "thicknesses", "avail_thicknesses"],
    csvDescription: 'Pipe-separated list of every thickness this entry is stocked in. Library catalogues from sources that consolidate per-decor sizes (e.g. Egger) populate this so the LibraryTab card lists "8 / 15 / 18 / 22 mm" instead of one card per thickness. Optional — falls back to the single `t` value when absent.',
    csvExamples: ["18|25", "19|38", "19|38", "12|18"]
  },
  q: {
    label: "Quantity",
    display: { group: "availability", order: 10 },
    // Banding is sold by the metre against an unlimited-stock model — per-row quantity isn't meaningful.
    productKinds: ["material"],
    inputType: "integer",
    scope: "stock",
    libraryOverridable: !0,
    importable: !0,
    defaultValue: 1,
    min: 0,
    csvAliases: ["qty", "quantity"],
    csvParse: "integer",
    csvDescription: "Number of sheets in stock. Ignored if unlimited is Y. Defaults to 1.",
    csvExamples: ["10", "5", "5", "20"]
  },
  cost: {
    label: "Cost",
    display: { group: "pricing", hideOnDetail: !0, unit: "currency" },
    // Banding pricing is owned by the per-extra BandingPricingRulesEditor;
    // two competing pricing systems on the same SKU set is a footgun.
    productKinds: ["material"],
    inputType: "float",
    scope: "shared",
    inheritable: !0,
    queryable: { range: !0, sort: !0 },
    libraryOverridable: !0,
    importable: !0,
    defaultValue: 0,
    min: 0,
    csvAliases: ["price", "unit_price", "unitprice"],
    csvParse: "number",
    // One example carries a decimal so the downloadable template itself
    // demonstrates "." as the separator — every example was a whole number,
    // which taught the convention to nobody.
    csvDescription: 'Unit price per sheet. Use "." for decimals (45.50).',
    csvExamples: ["45.50", "90", "90", "32"]
  },
  discount: {
    label: "Discount",
    display: { group: "pricing", hideOnDetail: !0, unit: "percent" },
    productKinds: ["material"],
    inputType: "float",
    scope: "shared",
    inheritable: !0,
    queryable: { sort: !0 },
    libraryOverridable: !0,
    importable: !0,
    defaultValue: 0,
    min: 0,
    max: 100,
    csvAliases: ["disc", "sale", "sale_percent", "salepercent"],
    csvParse: "number",
    csvDescription: "Discount percentage (0-100). e.g. 15 means 15% off.",
    csvExamples: ["0", "0", "0", "0"]
  },
  pricingFormula: {
    label: "Pricing Formula",
    // Rendered as presence ("priced by formula"), never the formula text itself.
    display: { group: "pricing", order: 10 },
    // Banding pricing is owned by the per-extra BandingPricingRulesEditor.
    productKinds: ["material"],
    inputType: "formula",
    scope: "shared",
    inheritable: !0,
    // An empty formula on a row under a material that HAS one means "price this size by the
    // global strategy instead" — a statement, not an omission.
    blankIsValue: !0,
    libraryOverridable: !0,
    importable: !1
  },
  unlimitedQuantity: {
    label: "Unlimited",
    display: { group: "availability", order: 20 },
    productKinds: ["material"],
    inputType: "boolean",
    scope: "stock",
    libraryOverridable: !0,
    importable: !0,
    csvColumn: "unlimited",
    csvAliases: ["unlimitedquantity", "infinite", "infinitestock"],
    csvParse: "boolean-yn",
    csvDescription: "Whether stock is unlimited. Use y or n. When y, the quantity value is ignored.",
    csvExamples: ["n", "n", "n", "y"]
  },
  ecommerce: {
    label: "Available",
    productKinds: ["material"],
    inputType: "boolean",
    // Shared + inheritable so the storefront gate can be answered by ONE
    // stored value. `stock.ecommerce` is what every storefront query filters
    // on (see server/api/ecommerce.ts); declaring it on the material too
    // makes "hide this whole material" a single write that
    // `propagateMaterialToStocks` fans out to every non-overriding stock
    // row — which keeps the stored stock flag the resolved view, so no
    // storefront query needs a join to honour it. A stock row that sets its
    // own value pins `ecommerce` in `overrides[]` and stops following the
    // material, which is how "hide this one size" survives a later
    // material-level republish.
    scope: "shared",
    inheritable: !0,
    // Deliberately NOT libraryOverridable. Hiding a catalogue-backed entry
    // already has a purpose-built mechanism — the `exclude`/`include`
    // visibility actions, which are library-only (see
    // `sanitiseAction` in server/services/ecommerce/rule-sanitise.ts).
    // Letting a rule also set `ecommerce` would be a second way to express
    // the same intent, and `projectLibraryEntryAsStock` would then have to
    // arbitrate between them — it currently hard-codes `ecommerce: true`
    // on the row it projects, so a rule-set `false` would be silently
    // ignored. Two encodings of one rule drift; use exclude/include.
    libraryOverridable: !1,
    // Not a CSV column: the import paths set publication explicitly per
    // target, and adding a column here would change every existing
    // template. Publish after import via the editor, a rule, or the API.
    importable: !1
  },
  fullSizeOnly: {
    label: "Full size only",
    display: { group: "availability", order: 30 },
    productKinds: ["material"],
    inputType: "boolean",
    scope: "shared",
    inheritable: !0,
    // Bottom rung of the ladder — every inheritable boolean needs one so the resolved value is
    // always a real boolean. Never written to a row (see `defaultValue` on the interface).
    defaultValue: !1,
    libraryOverridable: !0,
    importable: !0,
    csvAliases: ["full_size", "fullsize", "wholesheet", "whole_sheet"],
    csvParse: "boolean-yn",
    csvDescription: "Disable cut-to-size. When y, customers must purchase whole sheets only.",
    csvExamples: ["n", "n", "y", "n"]
  },
  allowExactFitShapes: {
    label: "Allow Exact Fit Shapes",
    // The per-row half of the full-stock feature. Two STORE-level switches
    // turn the feature on (`stockFilter.config.allowFullStockPurchase` for
    // the catalogue card, `options.enable.fullStock` for the cutlist column),
    // but the cutlist's full-stock toggle is gated per stock row by THIS
    // flag (isShapeFullStockAllowed in EcommerceCalculator). It was absent
    // here, so every CSV import landed `false` and each row had to be
    // toggled by hand in the inventory editor — unworkable for a real
    // catalogue, and it reads as "the full stock button is greyed out".
    inputType: "boolean",
    scope: "shared",
    inheritable: !0,
    // The store rung: a row / material with no opinion defers to the shop-wide switch. This one
    // declaration is what the catalogue card, the cutlist gate and the `resolved` cache all read.
    storeDefault: "stockFilter.config.allowFullStockPurchase",
    libraryOverridable: !0,
    importable: !0,
    csvAliases: ["allow_exact_fit", "exact_fit", "exactfit", "full_stock", "fullstock"],
    csvParse: "boolean-yn",
    csvDescription: "Allow this material to be bought as a whole sheet from the cutlist. When y, the customer can flip a part to full stock. Blank leaves the existing value.",
    csvExamples: ["y", "y", "n", "y"]
  },
  weight: {
    label: "Weight",
    display: { group: "physical", order: 30, unit: "weight" },
    // Sheets carry per-piece weight; banding rolls don't have a comparable per-row weight axis.
    // Optional manual override — if `density` is set on the entry/material,
    // the cart/offcut weight is derived as `density × l × w × t` so it scales
    // correctly with the customer's selected thickness. Set `weight`
    // explicitly only when you need to pin a specific per-row number that
    // the density compute can't express (e.g. a packed bundle).
    productKinds: ["material"],
    inputType: "float",
    scope: "shared",
    inheritable: !0,
    queryable: { range: !0, sort: !0 },
    importable: !0,
    min: 0,
    csvAliases: ["wt"],
    csvParse: "number",
    csvDescription: "Weight per unit. Optional — when density is set, weight is computed from `density × l × w × t`. Override here only when the compute can't express the per-row weight (packed bundles, mixed materials).",
    csvExamples: ["", "", "", ""]
  },
  density: {
    label: "Density (kg/m³)",
    display: { group: "physical", order: 40, unit: "density" },
    // Per-substrate density — the customer cart, offcut weight, and
    // shipping calculation all derive weight as `density × volume`.
    // Storing density on the material instead of per-row weight means
    // weight stays correct across every available thickness and cut
    // dimension. Library entries set it from the supplier's substrate
    // (e.g. Egger Eurodekor chipboard ~640 kg/m³); shops can override
    // per material if they buy a denser / lighter grade.
    productKinds: ["material"],
    inputType: "float",
    scope: "shared",
    inheritable: !0,
    libraryOverridable: !0,
    importable: !0,
    min: 0,
    csvAliases: ["rho", "kg_per_m3", "kgm3"],
    csvParse: "number",
    csvDescription: "Density in kg/m³. Drives the computed weight (`density × l × w × t`) shown in the cart, on offcuts, and used by shipping. Typical: chipboard ~640, MDF ~720, plywood ~600, HPL ~1400, honeycomb-core lightweight ~340.",
    csvExamples: ["720", "720", "720", "680"]
  },
  finish: {
    label: "Finish",
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0, sort: !0 },
    importable: !0,
    csvAliases: ["surface", "surface_finish"],
    csvDescription: "Surface finish description, e.g. Natural, High Gloss, Sanded.",
    csvExamples: ["ST76 Mineral Rough Matt", "High Gloss", "High Gloss", "Sanded"]
  },
  color: {
    label: "Colour",
    display: { group: "physical", order: 20 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0, sort: !0 },
    importable: !0,
    csvAliases: ["colour", "colorname", "color_name", "colour_name"],
    csvDescription: "Colour name, e.g. White, Natural, Oak Brown.",
    csvExamples: ["Brown", "Frost White", "Almond", "Natural"]
  },
  colorHex: {
    label: "Colour Hex",
    display: { group: "physical", hideOnDetail: !0 },
    inputType: "color",
    scope: "shared",
    inheritable: !0,
    importable: !0,
    csvAliases: ["color_hex", "hex", "hexcolor", "hex_color", "colourhex", "colour_hex"],
    csvDescription: "Hex colour code, e.g. #8B4513, #FFFFFF.",
    csvExamples: ["#8B6F47", "#FAFAFA", "#EBD5B3", "#D2B48C"]
  },
  bandingDecor: {
    label: "Banding decor",
    // The banding decor the storefront pre-selects for parts in this board, overriding the
    // automatic matcher (`resolveDecorFromStock`). Absent = automatic; a decor value pins
    // it; BANDING_DECOR_NONE turns pre-selection off. Set by the banding import's link
    // column and the admin MCP; the customer can still pick another decor.
    display: { group: "identity", hideOnDetail: !0 },
    inputType: "string",
    scope: "shared",
    inheritable: !0
  },
  // ============================================================
  // ADDITIONAL IMPORTABLE FIELDS
  // ============================================================
  grain: {
    label: "Grain",
    display: { group: "physical", order: 10 },
    // Banding rolls have no grain direction — running a banding tape one
    // way vs the other doesn't change the visible decor.
    productKinds: ["material"],
    inputType: "select",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0 },
    // `''` is the declared "None" option below — a row saying "no grain" under a grained
    // material is a real override, so a blank here is never normalised to inherit.
    blankIsValue: !0,
    importable: !0,
    defaultValue: "",
    csvAliases: ["orientation", "dir", "direction"],
    options: [
      { value: "", label: "None" },
      { value: "l", label: "Along Length" },
      { value: "w", label: "Along Width" }
    ],
    csvDescription: "Grain direction. Use l (along length), w (along width), or leave empty for none.",
    csvExamples: ["", "", "", "l"]
  },
  category: {
    label: "Category",
    display: { group: "identity", order: 20 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    queryable: { facet: !0, search: !0, sort: !0 },
    importable: !0,
    csvAliases: ["cat", "group"],
    csvDescription: "Category for grouping in the store, e.g. Water Resistant, Fire Rated, Exterior.",
    csvExamples: ["Catalogue", "Decorative", "Decorative", "Marine"]
  },
  imageUrl: {
    label: "Image URL",
    display: { group: "physical", hideOnDetail: !0 },
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    importable: !0,
    csvColumn: "image",
    csvAliases: ["img", "imageurl", "image_url", "picture", "photo"],
    csvDescription: "Full URL to a product image. Must be a valid URL, e.g. https://example.com/image.jpg.",
    csvExamples: [
      "https://example.com/images/mdf-egger.jpg",
      "https://example.com/images/mdf-senoplast.jpg",
      "https://example.com/images/plywood-marine.jpg",
      "https://example.com/images/plywood-birch.jpg"
    ]
  },
  // The image the 3D product preview textures a panel with, when the main image (a product photo,
  // a swatch with a border) is unsuitable. The preview uses it first, then `imageUrl`, then the
  // colour — `textureOf` (ecommerce/src/composables/visualiserMaterials.ts) is the rule.
  textureImageUrl: {
    label: "Texture image URL",
    display: { group: "physical", hideOnDetail: !0 },
    productKinds: ["material"],
    inputType: "string",
    scope: "shared",
    inheritable: !0,
    importable: !0,
    csvColumn: "texture_image",
    csvAliases: ["textureimage", "texture_image_url", "textureimageurl", "texture"],
    csvDescription: "Full URL to a seamless decor image for the 3D preview. Leave empty to use the main image.",
    csvExamples: ["", "", "https://example.com/textures/plywood-marine.jpg", ""]
  },
  textureGrain: {
    label: "Texture grain",
    display: { group: "physical", hideOnDetail: !0 },
    productKinds: ["material"],
    inputType: "select",
    scope: "shared",
    inheritable: !0,
    importable: !0,
    csvColumn: "texture_grain",
    csvAliases: ["texturegrain", "image_grain", "imagegrain"],
    options: [
      { value: "horizontal", label: "Horizontal (left to right)" },
      { value: "vertical", label: "Vertical (top to bottom)" }
    ],
    csvDescription: "Which way the grain runs in the image the 3D preview uses: horizontal or vertical. Leave empty for horizontal.",
    csvExamples: ["", "vertical", "", ""]
  },
  tags: {
    label: "Tags",
    display: { group: "identity", order: 30 },
    inputType: "array",
    scope: "shared",
    inheritable: !0,
    queryable: { search: !0 },
    // `[]` on a row under a tagged material is "this size carries no tags" — an override.
    blankIsValue: !0,
    importable: !0,
    defaultValue: [],
    csvAliases: ["tag", "keywords"],
    csvParse: "pipe-array",
    csvDescription: "Searchable tags. Pipe-separated, e.g. plywood|birch|hardwood.",
    csvExamples: ["egger|melamine|decorative", "senoplast|acrylic|gloss", "senoplast|acrylic|gloss", "plywood|birch|marine"]
  },
  // ============================================================
  // NON-IMPORTABLE FIELDS
  // ============================================================
  trim: {
    label: "Trim",
    display: { group: "dimensions", order: 50, unit: "length" },
    // Sheet-only field (per-edge cut allowance). Stored as
    // `{ l1, l2, w1, w2 }`; rule editors target each edge separately via
    // the dotted sub-paths declared in `subFields` so the picker, value
    // input, and engine can treat each side as a real numeric target.
    productKinds: ["material"],
    inputType: "trim",
    scope: "shared",
    inheritable: !0,
    libraryOverridable: !0,
    importable: !1,
    subFields: {
      l1: { label: "L1", inputType: "float", min: 0 },
      l2: { label: "L2", inputType: "float", min: 0 },
      w1: { label: "W1", inputType: "float", min: 0 },
      w2: { label: "W2", inputType: "float", min: 0 }
    }
  },
  extras: {
    label: "Extras",
    display: { group: "options", hideOnDetail: !0 },
    inputType: "extras",
    scope: "shared",
    inheritable: !0,
    // Leaf-granular in the ladder (`extras.banding` can be overridden while `extras.finish`
    // inherits); an explicit `null` leaf is an owned "none" — see resolveExtras in
    // shared/types/inheritance-ladder.ts.
    blankIsValue: !0,
    libraryOverridable: !0,
    importable: !1
  },
  // Relation field: stores the saw's ObjectId.
  //   • libraryOverridable — different shops on the same library entry use
  //     different saws.
  //   • inheritable — stock auto-inherits its parent material's saw at read
  //     time (Stage D inheritance model). A shop can still override per-stock
  //     by setting `db_sawId` on the stock and adding `'db_sawId'` to its
  //     overrides[] array.
  db_sawId: {
    label: "Saw",
    // Saws cut sheet/linear stock, not banding rolls.
    productKinds: ["material"],
    inputType: "relation",
    relationTarget: "saw",
    scope: "shared",
    inheritable: !0,
    libraryOverridable: !0,
    importable: !1
  }
}, Fc = Object.entries(qa).filter(([, e]) => e.inheritable).map(([e]) => e), iv = Fc.filter((e) => qa[e].storeDefault), sv = Object.fromEntries(
  iv.map((e) => [e, qa[e].storeDefault])
);
new Set(
  Object.values(sv).map((e) => e.split(".")[0])
);
new Set(
  Fc.filter((e) => qa[e].blankIsValue)
);
Object.entries(qa).filter(([, e]) => e.queryable && Object.values(e.queryable).some(Boolean)).map(([e]) => e);
const ov = Object.entries(qa).filter(([, e]) => e.libraryOverridable).map(([e]) => e);
new Set(ov);
const rv = [
  "name",
  "code",
  "material",
  "brand",
  "variant",
  "category",
  "finish",
  "color",
  "type",
  "t",
  "l",
  "w",
  "cost",
  "discount",
  "weight"
];
new Set(rv);
const lv = Jb, cv = (e) => e.charAt(0).toUpperCase() + e.slice(1), uv = lv.map((e) => ({
  key: `extras.${e}`,
  label: cv(e),
  extrasType: e
}));
new Set(uv.map((e) => e.key));
const dv = 4;
Array.from(
  { length: dv },
  (e, t) => t + 1
);
function Nc(e) {
  return typeof e == "string" && e.includes(",");
}
function Io(e) {
  if (!Nc(e)) return null;
  const t = e.split(",").map((i) => parseFloat(i.trim()));
  if (t.length !== 2) return null;
  const [n, a] = t;
  return !Number.isFinite(n) || !Number.isFinite(a) || n <= 0 || a <= 0 ? null : { base: n, double: a };
}
const fv = "bondedLayers";
function Aa(e) {
  const t = e?.customData?.bondedThickness;
  return Io(t) ? t : Nc(e?.t) && Io(e?.t) ? e.t : null;
}
function pv(e) {
  const t = Io(Aa(e));
  return t ? t.base : null;
}
function mv(e, t, n, a = (i) => Number(i)) {
  if (!(!t.length || !n.length))
    for (const i of e) {
      if (i.t === void 0 || i.t === null || i.t === "") continue;
      const s = a(i.t), r = t.findIndex((f) => a(f) === s);
      if (r === -1) continue;
      const c = n.find((f) => f.includes(r));
      if (!c) continue;
      const d = Math.min(...c.map((f) => a(t[f])));
      if (s > d) {
        const f = s / d;
        i.q = a(i.q) * f, i.notes = `Bond to form ${s}`, i.t = d, i.customData = { ...i.customData ?? {}, [fv]: f };
      }
    }
}
new Ho({});
function El(e, t, n) {
  const a = [], i = e.filter((s) => s.enabled !== !1);
  for (let s = 0; s < t.length; s++) {
    const r = t[s], c = Jo(r, { stockGrain: n?.stockGrains?.[s] });
    for (const d of i)
      Yo(d.formula, c) || a.push({
        partIndex: s,
        partName: r.name || void 0,
        ruleName: d.name || void 0,
        message: d.message
      });
  }
  return {
    valid: a.length === 0,
    errors: a
  };
}
const _c = {
  // part-level — PTX named columns; Mayer .MAY MA010 text slots 1..9 (see MAYER_LABEL_TEXT_ORDER).
  barcode1: ["ptx", "mayer-may"],
  barcode2: ["ptx", "mayer-may"],
  room: ["ptx", "mayer-may"],
  pallet: ["ptx", "mayer-may"],
  drawing: ["ptx", "mayer-may"],
  order: ["ptx", "mayer-may"],
  colour: ["ptx", "mayer-may"],
  productInfo: ["ptx", "mayer-may"],
  productNumber: ["ptx", "mayer-may"],
  // job-level — PTX JOBS.CUSTOMER; no Mayer MA-record home yet.
  customer: ["ptx"]
}, hv = [
  "barcode1",
  "barcode2",
  "order",
  "room",
  "drawing",
  "pallet",
  "colour",
  "productInfo",
  "productNumber"
], Po = [
  "barcode1",
  "barcode2",
  "room",
  "pallet",
  "drawing",
  "order",
  "colour",
  "productInfo",
  "productNumber"
], Dc = [
  "customer"
], gv = "label", Qo = [
  {
    id: "zipcodebase",
    label: "Zipcodebase (worldwide, your own API key)",
    info: "Paid, per-request, on your own zipcodebase.com account.",
    needsApiKey: !0,
    countries: null
  },
  {
    id: "gratis-postcodedata",
    label: "Gratis Postcodedata (free, Netherlands + Belgium)",
    info: "Free and open data from gratis-postcodedata.nl, no key. Netherlands and Belgium only.",
    needsApiKey: !1,
    countries: ["NL", "BE"]
  }
], bv = Qo.map((e) => e.id), vv = Qo.map((e) => ({ value: e.id, label: e.label })), Rc = _e([
  "full_stock",
  "part_area",
  "cut_length",
  "full_stock_plus_cut_length",
  "full_stock_plus_num_parts",
  "full_stock_plus_part_perimeter",
  "roll_length"
]), Me = (e) => Q().nullish().default(e);
T({
  // `required: true` is the FORM hint; the write accepts '' (new orgs are seeded with '' and the
  // save is debounced mid-typing). The `settings` validator reports a missing name / email.
  name: A(l().nullish(), {
    label: "Company Name",
    placeholder: "Enter your company name",
    info: "This will be displayed on your checkout page",
    required: !0,
    order: 1
  }),
  contactEmail: A(l().email().or(ut("")).nullish(), {
    label: "Contact Email",
    placeholder: "support@yourcompany.com",
    info: "Customer inquiries will be sent to this email",
    required: !0,
    order: 2
  }),
  phone: A(l().nullish(), {
    label: "Phone Number",
    placeholder: "+1 (555) 123-4567",
    info: "Optional phone number for customer contact",
    order: 3
  }),
  address: A(l().nullish(), {
    label: "Business Address",
    placeholder: "123 Main St, City, State ZIP",
    info: "Your business address (optional)",
    type: "textarea",
    order: 4
  }),
  // Shown with the VAT number (Pricing → Tax) in the storefront footer — the details a
  // Dutch or UK trader is obliged to show on a shop.
  companyNumber: A(l().nullish(), {
    label: "Company Registration Number",
    placeholder: "KvK 12345678 / Companies House 01234567",
    info: "Your KvK, Companies House or equivalent registration number. Shown in the storefront footer with your address, email, phone and VAT number.",
    order: 5
  }),
  // A VAT registration is public information and most traders want it on the shop, but a shop
  // that is not VAT registered — or that would rather not show the number — can turn it off. The
  // number itself lives in Pricing → Tax; this only decides whether the footer prints it.
  showVatNumber: A(Me(!0), {
    label: "Show VAT Number In Footer",
    info: "Print your VAT registration number in the storefront footer, alongside your address and company number.",
    order: 6
  }),
  // What the shop is called in a search result and a shared link.
  //
  // Without these the storefront fell back to a platform i18n string — literally
  // "e-commerce / SmartCut" — so a merchant's own domain advertised OUR brand in Google, and
  // Beau Lenselink reported exactly that. Empty means "use the company name", which is a better
  // default than anything generic and needs no decision from a merchant who does not want one.
  pageTitle: A(l().nullish(), {
    label: "Page Title",
    placeholder: "Lenselink Zaaglijst — panelen op maat",
    info: "Shown as the headline in Google and on shared links. Leave blank to use your company name.",
    order: 7
  }),
  metaDescription: A(l().nullish(), {
    label: "Meta Description",
    placeholder: "Order sheet materials cut to your exact sizes, delivered across the Netherlands and Belgium.",
    info: "The sentence under the headline in a search result. Around 150 characters reads best.",
    type: "textarea",
    order: 8
  })
});
const yv = T({
  button: A(l().nullish().default("#0e7fa6"), {
    label: "Button Color",
    info: "Primary button background color",
    type: "color",
    order: 1
  }),
  buttonText: A(l().nullish().default("#ffffff"), {
    label: "Button Text Color",
    info: "Text color on buttons",
    type: "color",
    order: 2
  }),
  headerBackground: A(l().nullish(), {
    label: "Header Background",
    info: "Background color for the header",
    type: "color",
    order: 3
  }),
  headerText: A(l().nullish(), {
    label: "Header Text Color",
    info: "Text color in the header",
    type: "color",
    order: 4
  }),
  partA: A(l().nullish(), {
    label: "Part Color A",
    info: "Primary color for parts",
    type: "color",
    order: 5
  }),
  partB: A(l().nullish(), {
    label: "Part Color B",
    info: "Secondary color for parts",
    type: "color",
    order: 6
  }),
  stock: A(l().nullish(), {
    label: "Stock Color",
    info: "Color for stock items",
    type: "color",
    order: 7
  })
});
T({
  logo: A(l().nullish(), {
    label: "Logo URL",
    placeholder: "https://yoursite.com/logo.png",
    info: "URL to your company logo image",
    order: 1
  }),
  // Live stores hold .png and .ico favicons; the write accepts any string. Whether a non-SVG
  // favicon renders is a coherence question for the `settings` validator, not a write gate.
  favicon: A(l().nullish(), {
    label: "Favicon URL",
    placeholder: "https://yoursite.com/favicon.svg",
    info: "URL to an SVG favicon.",
    order: 2
  }),
  // The picture a link to this shop previews with on social media and in chat apps. Distinct
  // from `logo`: a logo is usually square or transparent, and every unfurler crops to a wide
  // rectangle over its own background, so a logo alone previews letterboxed or invisible.
  // Falls back to `logo` when unset, which is the behaviour every store had before this field.
  shareImage: A(l().nullish(), {
    label: "Social sharing image URL",
    placeholder: "https://yoursite.com/share.png",
    info: "Shown when someone shares a link to your shop. Use 1200 × 630 pixels.",
    order: 3
  }),
  // An optional way back to the merchant's own site from the catalogue — shown above the
  // "Select your materials" heading, where the checkout's "Back to materials" button sits.
  // Hidden unless a URL is set; the label falls back to a translated "Back".
  backLinkUrl: A(l().nullish(), {
    label: "Back button link",
    placeholder: "https://yoursite.com",
    info: "Shows a back button above the catalogue that goes to this page. Leave blank to hide it.",
    order: 4
  }),
  backLinkLabel: A(l().nullish(), {
    label: "Back button text",
    placeholder: "Back to our website",
    info: 'The words on the back button. Leave blank for "Back".',
    order: 5
  }),
  colors: yv.nullish(),
  // Stored on every live store; no admin form control here.
  showCredit: Q().nullish()
});
const wv = _e(["none", "flat", "per_sheet"]), er = _e(["metric", "imperial"]), kv = _e(["percentage", "free", "fixed"]), Sv = _e(["vat", "gst", "sales_tax", "none"]), xv = _e(["exclusive", "inclusive"]), Iv = T({
  enabled: A(Me(!1), {
    label: "Enable Tax",
    info: "Apply tax to orders",
    order: 1
  }),
  type: A(Sv.default("vat"), {
    label: "Tax Type",
    info: "Type of tax to apply",
    options: [
      { value: "vat", label: "VAT (Value Added Tax)" },
      { value: "gst", label: "GST (Goods & Services Tax)" },
      { value: "sales_tax", label: "Sales Tax" },
      { value: "none", label: "None" }
    ],
    order: 2
  }),
  rate: A(p().min(0).max(100).default(0), {
    label: "Tax Rate (%)",
    info: "Tax percentage to apply (e.g., 20 for 20%)",
    placeholder: "0",
    min: 0,
    max: 100,
    order: 3
  }),
  // This says what the MERCHANT TYPED into their inventory, not merely which figure to lead with.
  // Read the wrong way round it misprices every price in the shop by the tax rate, and the
  // resulting number looks perfectly plausible — so the wording names the act of entering.
  display: A(xv.default("exclusive"), {
    label: "Your prices are entered",
    info: "Whether the prices you enter on your materials already include tax. Everything shown to customers is derived from this.",
    options: [
      { value: "exclusive", label: "Excluding tax (tax added at checkout)" },
      { value: "inclusive", label: "Including tax" }
    ],
    order: 4
  }),
  // The counterpart is always the opposite of `display`, so this is one checkbox rather than a
  // second choice that could contradict the first.
  showBothPrices: A(Me(!1), {
    label: "Also show the other price",
    info: 'Shows both figures on the storefront — for example "£150.04 incl VAT" with "£124.00 excl VAT" beneath it.',
    order: 5
  }),
  number: A(l().nullish(), {
    label: "Tax Registration Number",
    placeholder: "e.g., GB123456789",
    info: "Your VAT/GST/Tax ID (shown on invoices)",
    order: 5
  }),
  label: A(l().nullish(), {
    label: "Tax Label",
    placeholder: "e.g., VAT, GST, Tax",
    info: "Custom label for tax (defaults to tax type)",
    order: 6
  }),
  // Nullish rather than `flag( false )`: an absent switch is the same as off everywhere it is
  // read (`=== true`), and a required-with-default output type would make every existing
  // `TaxConfig` literal in the codebase fail to compile for a feature it does not use.
  // Verifying IS the reverse-charge opt-in — there is no second switch. A verified number from
  // another EU country is not charged VAT; a domestic one still is (the customer reclaims it).
  vatValidation: A(Q().nullish(), {
    label: "Verify customer VAT numbers",
    info: "Let business customers enter an EU VAT number at checkout and verify it against VIES. A number verified valid in a different EU country from your own registration is not charged VAT (reverse charge); a domestic business is still charged. The result and the VIES consultation number are recorded on the order. Applies to VAT stores only, and needs your VAT registration number above.",
    order: 7
  }),
  // Evaluated by `resolveTaxRate` (shared/pricing-tax.ts) with the destination variables the
  // pricing formulas also see, plus `vatValid` and `subtotal`. Returns the rate in percent.
  rateFormula: A(l().nullish(), {
    label: "Tax Rate Formula",
    info: "Optional. A formula returning the tax rate (%) for an order, for stores that tax by destination. Variables: country, storeCountry, isHome, isEU, vatValid, subtotal. Example: isHome ? 21 : (isEU ? 21 : 0). Compare countries with single quotes: country == 'DE' ? 19 : 21. Put a combined condition in parentheses: (isEU && !isHome) ? 21 : 0. Leave empty to use the rate above.",
    placeholder: "e.g. isEU ? 21 : 0",
    order: 9
  })
});
T({
  strategy: A(Rc.default("full_stock"), {
    label: "Pricing Strategy",
    info: "How to calculate prices for customer orders",
    options: [
      { value: "full_stock", label: "Full Stock Price", info: "Charge for entire stock sheets used" },
      { value: "part_area", label: "Part Area", info: "Charge based on area of parts cut" },
      { value: "cut_length", label: "Cut Length", info: "Charge based on total length of cuts" },
      { value: "full_stock_plus_cut_length", label: "Full Stock + Cut Length", info: "Combined stock and cutting charges" },
      { value: "full_stock_plus_num_parts", label: "Full Stock + Per Part", info: "Stock price plus per-part fee" },
      { value: "full_stock_plus_part_perimeter", label: "Full Stock + Part Perimeter", info: "Stock price plus a charge on the true perimeter of each part" },
      { value: "roll_length", label: "Roll Length", info: "For linear/roll stock materials" }
    ],
    order: 1
  }),
  cutLengthPrice: A(p().min(0).nullish(), {
    label: "Cut Length Price",
    info: "Price per unit of cut length",
    placeholder: "0.00",
    order: 3
  }),
  perPartPrice: A(p().min(0).nullish(), {
    label: "Per Part Price",
    info: "Additional price charged per part",
    placeholder: "0.00",
    order: 4
  }),
  // Product-level pricing formula override. Evaluated per stock at checkout
  // against the calculation result; when set, replaces the configured
  // strategy's per-stock STOCK-COST contribution only. Other strategy legs
  // (cut length, per part, perimeter) and extras (banding, finish,
  // surcharges, tax) still apply on top. Stocks with their own per-stock
  // pricingFormula (via rules / EntityEditor) take precedence. See
  // shared/formula/pricing-variables.ts for the available variable surface.
  pricingFormula: A(l().nullish(), {
    label: "Stock Pricing Formula",
    info: "Optional stock-cost override. Replaces the per-sheet stock cost only — cut-length / per-part / surcharge legs and extras still apply on top. Returns the price for ONE sheet (multiplied by quantity automatically). Example: usedFraction > 0.5 ? 150 : (usedFraction > 0.25 ? 120 : 100). Leave empty to use the strategy.",
    placeholder: "e.g. usedFraction > 0.5 ? 150 : 100",
    order: 4.5
  }),
  // What the formula means, in words a customer understands. Shown under the price on the
  // cut-list page, in the basket and at checkout whenever the formula priced a line.
  pricingFormulaDescription: A(l().nullish(), {
    label: "Formula description",
    info: 'Shown to customers under the price whenever the formula is used — explain the rule in plain words, e.g. "Orders over 25 parts are charged £3.50 per cut."',
    placeholder: "e.g. Orders over 25 parts are charged £3.50 per cut.",
    order: 4.6
  }),
  surchargeType: A(wv.default("none"), {
    label: "Surcharge Type",
    info: "Type of additional surcharge to apply",
    options: [
      { value: "none", label: "None" },
      { value: "flat", label: "Flat Rate" },
      { value: "per_sheet", label: "Per Sheet" }
    ],
    order: 5
  }),
  surcharge: A(p().min(0).nullish(), {
    label: "Surcharge Amount",
    info: "Amount to add as surcharge",
    placeholder: "0.00",
    order: 6
  }),
  enableOffcutPricing: A(Q().nullish(), {
    label: "Enable Offcut Pricing",
    info: "Allow selling usable offcuts at a discount",
    order: 7
  }),
  offcutMinLength: A(p().min(0).nullish(), {
    label: "Min Offcut Length",
    info: "Minimum length for sellable offcuts",
    order: 8
  }),
  offcutMinWidth: A(p().min(0).nullish(), {
    label: "Min Offcut Width",
    info: "Minimum width for sellable offcuts",
    order: 9
  }),
  offcutPricingMode: A(kv.default("percentage"), {
    label: "Offcut Pricing Mode",
    info: "How to calculate the price for sellable offcuts",
    options: [
      { value: "percentage", label: "Percentage of Stock Cost" },
      { value: "free", label: "Free" },
      { value: "fixed", label: "Fixed Price" }
    ],
    order: 10
  }),
  offcutPricingPercentage: A(p().min(0).max(100).default(100), {
    label: "Offcut Percentage",
    info: "Percentage of proportional stock cost to charge (0-100)",
    placeholder: "100",
    min: 0,
    max: 100,
    order: 11
  }),
  offcutFixedPrice: A(p().min(0).nullish(), {
    label: "Fixed Offcut Price",
    info: "Fixed price for all sellable offcuts",
    placeholder: "0.00",
    order: 12
  }),
  minBandingCharge: A(p().min(0).nullish(), {
    label: "Min Banding Charge",
    info: "Minimum charge for banding services",
    order: 13
  }),
  minFinishCharge: A(p().min(0).nullish(), {
    label: "Min Finish Charge",
    info: "Minimum charge for finishing services",
    order: 14
  }),
  minPlaningCharge: A(p().min(0).nullish(), {
    label: "Min Planing Charge",
    info: "Minimum charge for planing services",
    order: 15
  }),
  minMachiningCharge: A(p().min(0).nullish(), {
    label: "Min Machining Charge",
    info: "Minimum charge for machining services",
    order: 16
  }),
  minOrderAmount: A(p().min(0).nullish(), {
    label: "Minimum Order Amount",
    info: "Minimum order subtotal required to proceed to checkout",
    placeholder: "0.00",
    order: 17
  }),
  minOrderBehavior: A(_e(["block", "charge"]).default("block"), {
    label: "Minimum Order Behaviour",
    info: "What happens when the order is below the minimum amount",
    options: [
      { value: "block", label: "Block checkout", info: "Prevent checkout until the minimum is reached" },
      { value: "charge", label: "Charge minimum", info: "Top up the order to the minimum amount automatically" }
    ],
    order: 18
  }),
  tax: Iv.nullish(),
  // Legacy key still present on three live stores (the unit system now lives in options).
  unitSystem: er.nullish()
});
const Pv = _e(["km", "miles"]), Cv = _e(["kg", "lbs"]), Lv = [
  { value: "", label: "Select region..." },
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "GB", label: "United Kingdom" },
  { value: "GB-ENG", label: "England" },
  { value: "GB-SCT", label: "Scotland" },
  { value: "GB-WLS", label: "Wales" },
  { value: "GB-NIR", label: "Northern Ireland" },
  { value: "IM", label: "Isle of Man" },
  { value: "JE", label: "Jersey" },
  { value: "GG", label: "Guernsey" },
  { value: "GI", label: "Gibraltar" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "IT", label: "Italy" },
  { value: "ES", label: "Spain" },
  { value: "NL", label: "Netherlands" },
  { value: "BE", label: "Belgium" },
  { value: "AT", label: "Austria" },
  { value: "CH", label: "Switzerland" },
  { value: "SE", label: "Sweden" },
  { value: "NO", label: "Norway" },
  { value: "DK", label: "Denmark" },
  { value: "FI", label: "Finland" },
  { value: "IE", label: "Ireland" },
  { value: "NZ", label: "New Zealand" },
  { value: "PL", label: "Poland" },
  { value: "PT", label: "Portugal" },
  { value: "CZ", label: "Czech Republic" },
  { value: "JP", label: "Japan" },
  { value: "BR", label: "Brazil" },
  { value: "MX", label: "Mexico" },
  { value: "ZA", label: "South Africa" },
  { value: "IN", label: "India" }
], Tv = _e(bv);
T({
  enabled: A(Me(!1), {
    label: "Enable Shipping",
    info: "Allow shipping options for orders",
    order: 1
  }),
  originPostalCode: A(l().nullish(), {
    label: "Origin Postal Code",
    placeholder: "12345",
    info: "Your shipping origin postal/zip code",
    order: 2
  }),
  originCountry: A(l().nullish(), {
    label: "Origin Country",
    info: "Your shipping origin country",
    options: Lv,
    order: 3
  }),
  distanceUnit: A(Pv.default("km"), {
    label: "Distance Unit",
    info: "Unit for distance calculations",
    options: [
      { value: "km", label: "Kilometers (km)" },
      { value: "miles", label: "Miles" }
    ],
    order: 4
  }),
  weightUnit: A(Cv.default("kg"), {
    label: "Weight Unit",
    info: "Unit for weight calculations",
    options: [
      { value: "kg", label: "Kilograms (kg)" },
      { value: "lbs", label: "Pounds (lbs)" }
    ],
    order: 5
  }),
  requireAddress: A(Q().nullish(), {
    label: "Require Full Address",
    info: "Require complete address instead of just postal code",
    order: 6
  }),
  allowedCountries: A(K(l()).nullish(), {
    label: "Allowed Regions",
    info: "Regions you ship to (leave empty to allow all)",
    order: 7
  }),
  restrictionMessage: A(l().nullish(), {
    label: "Region Restriction Message",
    placeholder: "We do not currently ship to your region",
    info: "Message shown when shipping is not available for a region",
    order: 8
  }),
  // Absent = the manifest's default (what every store had before the choice existed).
  distanceProvider: A(Tv.nullish(), {
    label: "Distance Lookup",
    info: "Which service turns postcodes into distances for distance-priced shipping. " + Qo.map((e) => `${e.label.split(" (")[0]}: ${e.info}`).join(" "),
    options: vv,
    order: 9
  }),
  // Server-managed (stored encrypted by the shipping route); no admin form control.
  zipcodebaseApiKey: l().nullish()
});
const Ev = _e(["fixed", "formula"]), Av = [
  { value: "fixed", label: "Fixed Price" },
  { value: "formula", label: "Formula" }
], Ov = "Offer this option only for these delivery countries. Leave empty to offer it everywhere you ship.";
T({
  // Server-managed identity. No `field()` metadata, so the schema-driven forms never render them
  // — but they must be DECLARED or `collectUnknownKeys` reports the admin's own round-tripped
  // option as carrying unknown settings.
  // As the ADMIN sees them — strings. The update route re-validates the merged mongoose
  // subdocument, where `_id` is still an ObjectId, so it drops both keys before calling in.
  _id: l().nullish(),
  organisation: l().nullish(),
  name: A(l().min(1), {
    label: "Name",
    placeholder: "e.g., Standard Shipping",
    required: !0,
    order: 1
  }),
  description: A(l().nullish(), {
    label: "Description",
    placeholder: "Optional description",
    order: 2
  }),
  enabled: A(Me(!0), {
    label: "Enabled",
    info: "Offer this option at checkout",
    order: 3
  }),
  mode: A(Ev.default("fixed"), {
    label: "Mode",
    info: "A flat price, or a formula over the order",
    options: Av,
    order: 4
  }),
  fixedPrice: A(p().min(0).nullish(), {
    label: "Fixed Price",
    placeholder: "0.00",
    min: 0,
    order: 5
  }),
  formula: A(l().nullish(), {
    label: "Formula",
    placeholder: "e.g., = weight * 2.5 + distance * 0.05",
    order: 6
  }),
  carrier: A(l().nullish(), {
    label: "Carrier (optional)",
    placeholder: "e.g., Royal Mail, DPD, FedEx",
    order: 7
  }),
  estimatedDays: A(l().nullish(), {
    label: "Estimated Days",
    placeholder: "e.g., 3-5 business days",
    info: 'Shown to the customer beside this option at checkout. Free text — "3-5 business days" or "Made to order, ships in 2 weeks".',
    order: 8
  }),
  minOrderValue: A(p().min(0).nullish(), {
    label: "Free Shipping Threshold",
    placeholder: "Order total for free shipping",
    min: 0,
    order: 9
  }),
  maxWeight: A(p().min(0).nullish(), {
    label: "Max Weight",
    placeholder: "Weight limit",
    min: 0,
    order: 10
  }),
  maxDistance: A(p().min(0).nullish(), {
    label: "Max Distance",
    placeholder: "Distance limit",
    min: 0,
    order: 11
  }),
  // No absolute unit here: the limit is compared against the job's own dimensions, in whatever
  // unit the store works in. See `.claude/rules` on unit-agnostic thresholds.
  maxLongSide: A(p().min(0).nullish(), {
    label: "Max Long Side",
    placeholder: "Long side limit",
    min: 0,
    order: 12
  }),
  maxShortSide: A(p().min(0).nullish(), {
    label: "Max Short Side",
    placeholder: "Short side limit",
    min: 0,
    order: 13
  }),
  countries: A(K(l()).nullish(), {
    label: "Countries",
    info: Ov,
    order: 14
  })
});
const $c = _e(["decimal", "fraction"]), Al = Xe([
  ut(0),
  ut(1),
  ut(2)
]), Mv = T({
  currency: A(l().default("USD"), {
    label: "Currency",
    info: "Currency for pricing display",
    options: [
      { value: "USD", label: "USD - US Dollar" },
      { value: "EUR", label: "EUR - Euro" },
      { value: "GBP", label: "GBP - British Pound" },
      { value: "CAD", label: "CAD - Canadian Dollar" },
      { value: "AUD", label: "AUD - Australian Dollar" },
      { value: "NZD", label: "NZD - New Zealand Dollar" },
      { value: "CHF", label: "CHF - Swiss Franc" },
      { value: "SEK", label: "SEK - Swedish Krona" },
      { value: "NOK", label: "NOK - Norwegian Krone" },
      { value: "DKK", label: "DKK - Danish Krone" },
      { value: "PLN", label: "PLN - Polish Zloty" },
      { value: "JPY", label: "JPY - Japanese Yen" }
    ],
    order: 2
  }),
  // Unlike the `locale` field removed above, this is NOT a formatting locale — it never touches
  // number/date/currency display, which stays inferred from the visitor's browser everywhere. It
  // is a floor under UI-LANGUAGE detection: `front-end/i18n-detection.ts` picks the customer's
  // language from the browser (navigator.language, then <html lang>), and that is right far more
  // often than it's wrong — but iOS Safari has a known WebKit quirk where `navigator.language`
  // can reflect the device's Region setting rather than the visitor's actual preferred language
  // (a Dutch speaker whose phone Region is misconfigured to Poland reads `navigator.language` as
  // Polish, indistinguishable client-side from an actual Polish visitor). Nullish and OFF by
  // default — a single-market store sets its own language once; a store that genuinely serves
  // multiple language markets leaves this unset and keeps pure browser detection. Applied by
  // `applyStoreDefaultLanguage` (front-end/i18n.ts) ONLY when nothing explicit (a URL `lng=`
  // param, a saved cookie/localStorage choice) is already driving the language, so a visitor who
  // deliberately switched language is never overridden back to the store's default.
  defaultLanguage: A(l().nullish(), {
    label: "Default language",
    info: "Language shown to visitors whose browser language can't be reliably detected (a known issue on iOS Safari). Leave unset to keep detecting purely from the browser.",
    options: [
      { value: "", label: "Detect from browser (default)" },
      { value: "ca", label: "Català" },
      { value: "cs", label: "Čeština" },
      { value: "da", label: "Dansk" },
      { value: "de", label: "Deutsch" },
      { value: "el", label: "Ελληνικά" },
      { value: "en", label: "English" },
      { value: "es", label: "Español" },
      { value: "fi", label: "Suomi" },
      { value: "fr", label: "Français" },
      { value: "hi", label: "हिन्दी" },
      { value: "hr", label: "Hrvatski" },
      { value: "hu", label: "Magyar" },
      { value: "id", label: "Bahasa Indonesia" },
      { value: "it", label: "Italiano" },
      { value: "ja", label: "日本語" },
      { value: "ko", label: "한국어" },
      { value: "ms", label: "Bahasa Melayu" },
      { value: "nl", label: "Nederlands" },
      { value: "no", label: "Norsk" },
      { value: "pl", label: "Polski" },
      { value: "pt", label: "Português" },
      { value: "ro", label: "Română" },
      { value: "ru", label: "Русский" },
      { value: "sk", label: "Slovenčina" },
      { value: "sv", label: "Svenska" },
      { value: "th", label: "ไทย" },
      { value: "tr", label: "Türkçe" },
      { value: "uk", label: "Українська" },
      { value: "vi", label: "Tiếng Việt" },
      { value: "zh", label: "中文" }
    ],
    order: 2.5
  }),
  unitSystem: A(er.default("metric"), {
    label: "Unit System",
    info: "Measurement units for display and pricing",
    options: [
      { value: "metric", label: "Metric (mm)" },
      { value: "imperial", label: "Imperial (inches)" }
    ],
    order: 3
  }),
  numberFormat: A($c.default("decimal"), {
    label: "Number Format",
    info: "How to display measurements",
    options: [
      { value: "decimal", label: "Decimal (e.g., 25.4)" },
      { value: "fraction", label: 'Fraction (e.g., 1")' }
    ],
    order: 3
  }),
  decimalPlaces: A(p().int().min(0).max(10).nullish().default(2), {
    label: "Decimal Places",
    info: "Number of decimal places for measurements",
    min: 0,
    max: 10,
    order: 4
  }),
  fractionRoundTo: A(p().int().nullish().default(0), {
    label: "Fraction Round To",
    info: "Denominator for fraction rounding (e.g., 16 for 1/16)",
    order: 5
  }),
  orientationModel: A(Al.nullish().default(0), {
    label: "Orientation Model",
    info: "How parts are oriented relative to grain",
    options: [
      { value: 0, label: "0 - Default", info: "Used by the API. Part orientation is defined by the orientationLock property; the l and w values do not affect rotation. orientationLock = 'l' aligns the longer side of the part with the longer side of the stock." },
      { value: 1, label: "1 - Orientation controlled by L/W", info: "Orientation is driven by the part's l and w properties — the part is rotated so the side defined by l is aligned with the longer side of the stock. The rotation button allows free rotation, overriding the l/w-defined orientation. Sides are not mapped in outputs." },
      { value: 2, label: "2 - Grain controlled by L/W", info: "The l property determines the grain dimension. The rotation button allows free rotation, overriding the l/w-defined orientation. Banding L values match the L column values, and L/W columns are updated in exports (e.g. CSV) to match local expectations. Sides are not mapped in outputs." }
    ],
    order: 6
  }),
  maxParts: A(p().int().min(0).nullish().default(0), {
    label: "Max Parts",
    info: "Maximum number of parts per order (0 = unlimited)",
    min: 0,
    order: 7
  }),
  minDimension: A(p().min(0).nullish().default(0), {
    label: "Min Dimension",
    info: "Minimum allowed part dimension",
    min: 0,
    order: 8
  }),
  partsPerPage: A(He((e) => e ?? void 0, p().int().min(1).default(10)), {
    label: "Parts Per Page",
    info: "Number of parts to show per page",
    min: 1,
    order: 9
  }),
  resultOrientationModel: A(Al.nullish().default(0), {
    label: "Result Orientation Model",
    info: "Orientation model used for result display",
    options: [
      { value: 0, label: "0 - Default" },
      { value: 1, label: "1 - Orientation controlled by L/W" },
      { value: 2, label: "2 - Grain controlled by L/W" }
    ],
    order: 10
  }),
  partTrim: A(p().min(0).nullish().default(0), {
    label: "Part Trim",
    info: "Amount to trim from parts (mm)",
    min: 0,
    order: 11
  }),
  // Stored as an ARRAY on live stores (the admin writes one); the comma-separated string is the
  // embed-attribute form. Both are accepted.
  fieldOrder: A(Xe([l(), K(l())]).nullish(), {
    label: "Field Order",
    placeholder: "material, t, l, w, q, name",
    info: "Comma-separated list of field IDs to control display order",
    order: 12
  })
}), Vc = T({
  banding: A(Me(!1), {
    label: "Enable Banding",
    info: "Allow edge banding options",
    order: 1
  }),
  finish: A(Me(!1), {
    label: "Enable Finish",
    info: "Allow finishing options",
    order: 2
  }),
  planing: A(Me(!1), {
    label: "Enable Planing",
    info: "Allow planing options",
    order: 3
  }),
  machining: A(Me(!1), {
    label: "Enable Machining",
    info: "Allow machining operations (holes, corners)",
    order: 4
  }),
  orientation: A(Me(!0), {
    label: "Enable Orientation",
    info: "Allow part orientation control",
    order: 5
  }),
  diagram: A(Me(!0), {
    label: "Show Diagram",
    info: "Display cutting diagram",
    order: 6
  }),
  partName: A(Me(!0), {
    label: "Enable Part Names",
    info: "Allow naming individual parts",
    order: 7
  }),
  csvImport: A(Me(!1), {
    label: "Enable CSV Import",
    info: "Allow importing parts from CSV",
    order: 8
  }),
  csvTemplate: A(Me(!1), {
    label: "Show CSV Template Link",
    info: 'Show a "Download CSV template" link next to the parts CSV import. Requires CSV Import to be enabled.',
    order: 8.5
  }),
  duplicate: A(Me(!1), {
    label: "Enable Duplicate Part",
    info: "Show a duplicate button on each part row, copying it into the list below the original",
    order: 8.7
  }),
  groups: A(Me(!1), {
    label: "Enable Part Groups",
    info: "Let customers define groups of parts that should be cut together from the same stock piece",
    order: 8.6
  }),
  instantCalculate: A(Me(!1), {
    label: "Instant Calculation",
    info: "Hide the Calculate button and recalculate automatically a moment after the customer changes their parts or materials. Each recalculation uses compute time.",
    order: 8.8
  }),
  pagination: A(Me(!1), {
    label: "Enable Pagination",
    info: "Paginate parts list",
    order: 9
  }),
  progressNumber: A(Me(!0), {
    label: "Show Progress Numbers",
    info: "Display progress/step numbers in the UI",
    order: 10
  }),
  debug: A(Me(!1), {
    label: "Debug Mode",
    info: "Enable debug output for troubleshooting (not recommended for production)",
    order: 11
  }),
  fullStock: A(Me(!1), {
    label: "Enable Full Stock",
    info: "Allow customers to purchase entire stock sheets without cutting",
    order: 12
  }),
  offcuts: A(Me(!1), {
    label: "Enable Offcuts",
    info: "Allow offcuts to be used in checkout calculations",
    order: 14
  }),
  projectReference: A(Me(!1), {
    label: "Enable Project Reference",
    info: "Let customers label each basket item with their own project or job name. The reference follows the item into the order, the PDF and any order webhook.",
    order: 15
  }),
  // RM-505 — `textureOf` (ecommerce/src/composables/visualiserMaterials.ts) reads it.
  materialTextures: A(Me(!0), {
    label: "Material Images in 3D Preview",
    info: "Texture the 3D product preview with each material's texture image (else its main image). Turn off to show materials in their colour only.",
    order: 16
  }),
  // Storefront-only (embed attributes / WordPress settings); no admin control.
  focus: Me(!0),
  click: Me(!0),
  imageUpload: Me(!1),
  diagramNav: Me(!1)
});
Mv.extend({
  enable: Vc.nullish()
});
T({
  enabled: A(Me(!1), {
    label: "Enable Stripe",
    info: "Enable Stripe payment processing",
    order: 1
  }),
  publishableKey: A(l().nullish(), {
    label: "Publishable Key",
    placeholder: "pk_live_...",
    info: "Your Stripe publishable key",
    order: 2
  }),
  secretKey: A(l().nullish(), {
    label: "Secret Key",
    placeholder: "sk_live_...",
    info: "Your Stripe secret key (stored encrypted)",
    order: 3
  })
});
T({
  // Ids are tested TRIMMED: one live store holds "       GTM-…" and a rejected save would lock
  // the admin out of the very tab that fixes it. The validator reports the whitespace.
  gaMeasurementId: A(l().nullish().refine(
    (e) => !e || /^G-[A-Z0-9]+$/.test(e.trim()),
    { message: "GA Measurement ID must be in format G-XXXXXXXX" }
  ), {
    label: "GA Measurement ID",
    placeholder: "G-XXXXXXXX",
    info: "Google Analytics 4 Measurement ID. With this set, the storefront reports page views, add to basket, begin checkout and purchase to GA4 directly. Leave it blank if your Tag Manager container sends to GA4, or events are counted twice.",
    order: 1
  }),
  enabled: A(Me(!0), {
    label: "Enable Tracking",
    info: "Enable or disable analytics tracking",
    order: 2
  }),
  gtmContainerId: A(l().nullish().refine(
    (e) => !e || /^GTM-[A-Z0-9]+$/.test(e.trim()),
    { message: "GTM Container ID must be in format GTM-XXXXXXX" }
  ), {
    label: "GTM Container ID",
    placeholder: "GTM-XXXXXXX",
    info: "Google Tag Manager Container ID. The storefront pushes page_view, view_item, add_to_cart, begin_checkout and purchase to the dataLayer for the tags in your container. The container must be published with tags for anything to be recorded.",
    order: 3
  }),
  gtmEnabled: A(Me(!1), {
    label: "Enable Google Tag Manager",
    info: "Enable or disable Google Tag Manager",
    order: 4
  })
});
const Fv = _e(["postmark", "gmail"]), Nv = T({
  pending: A(Me(!1), {
    label: "Status: Pending",
    info: 'Notify the customer when the order is set to "pending"',
    order: 1
  }),
  cut: A(Me(!1), {
    label: "Status: Cut",
    info: "Notify the customer when their parts have been cut",
    order: 2
  }),
  complete: A(Me(!0), {
    label: "Status: Complete",
    info: "Notify the customer when the order is marked complete",
    order: 3
  }),
  dispatched: A(Me(!0), {
    label: "Status: Dispatched",
    info: "Notify the customer when the order has been dispatched/shipped",
    order: 4
  }),
  cancelled: A(Me(!0), {
    label: "Status: Cancelled",
    info: "Notify the customer when the order is cancelled",
    order: 5
  })
}), _v = T({
  orderPlaced: A(Me(!0), {
    label: "Order Placed",
    info: "Send the customer a confirmation when an order is placed (recommended)",
    order: 1
  }),
  companyOrderNotification: A(Me(!0), {
    label: "Internal Order Notification",
    info: "Send your company a notification when an order is placed",
    order: 2
  }),
  quoteSent: A(Me(!0), {
    label: "Quote Sent",
    info: "Send the customer their quote when generated",
    order: 3
  }),
  refundIssued: A(Me(!0), {
    label: "Refund Issued",
    info: "Notify the customer when a refund is issued",
    order: 4
  }),
  statusChanges: Nv.default({
    pending: !1,
    cut: !1,
    complete: !0,
    dispatched: !0,
    cancelled: !0
  })
});
T({
  enabled: A(Me(!1), {
    label: "Enable Email",
    info: "Enable email notifications for orders",
    order: 1
  }),
  provider: A(Fv.default("postmark"), {
    label: "Email Provider",
    info: "Select your email service provider",
    options: [
      { value: "postmark", label: "Postmark" },
      { value: "gmail", label: "Gmail (Google Workspace)" }
    ],
    order: 2
  }),
  // Postmark-specific fields
  apiKey: A(l().nullish(), {
    label: "Server Token",
    placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    info: "Your Postmark Server Token (stored encrypted)",
    type: "password",
    order: 3
  }),
  // Gmail-specific fields (OAuth2)
  clientId: A(l().nullish(), {
    label: "Client ID",
    placeholder: "xxxxxxxxxxxx.apps.googleusercontent.com",
    info: "Google OAuth2 Client ID from your Cloud Console",
    order: 4
  }),
  clientSecret: A(l().nullish(), {
    label: "Client Secret",
    placeholder: "GOCSPX-xxxxxxxxxxxxxxxxxx",
    info: "Google OAuth2 Client Secret (stored encrypted)",
    type: "password",
    order: 5
  }),
  refreshToken: A(l().nullish(), {
    label: "Refresh Token",
    placeholder: "1//xxxxxxxxxxxxxxxxxxxxxxxxxx",
    info: "OAuth2 Refresh Token from OAuth Playground",
    type: "password",
    order: 6
  }),
  // Common fields
  fromEmail: A(l().email().or(ut("")).nullish(), {
    label: "From Email",
    placeholder: "orders@yourcompany.com",
    info: "Sender email address",
    order: 7
  }),
  fromName: A(l().nullish(), {
    label: "From Name",
    placeholder: "Your Company",
    info: "Display name for the sender",
    order: 8
  }),
  notifications: _v.default({
    orderPlaced: !0,
    companyOrderNotification: !0,
    quoteSent: !0,
    refundIssued: !0,
    statusChanges: {
      pending: !1,
      cut: !1,
      complete: !0,
      dispatched: !0,
      cancelled: !0
    }
  })
});
const Bc = _e(["select", "multiselect", "range", "boolean", "search"]), qc = _e(["grid", "list"]), Uc = _e(["asc", "desc"]), Dv = T({
  field: A(l(), {
    label: "Field",
    info: "Property name to filter on (e.g., material, t, cost, color)",
    placeholder: "material",
    required: !0,
    order: 1
  }),
  type: A(Bc, {
    label: "Filter Type",
    info: "Type of filter control",
    options: [
      { value: "select", label: "Single Select" },
      { value: "multiselect", label: "Multi Select" },
      { value: "range", label: "Range Slider" },
      { value: "boolean", label: "Checkbox" },
      { value: "search", label: "Search" }
    ],
    order: 2
  }),
  label: A(l(), {
    label: "Label",
    info: "Display label for the filter",
    placeholder: "Material",
    required: !0,
    order: 3
  }),
  custom: A(Me(!1), {
    label: "Custom Property",
    info: "Whether this is a custom property (not standard stock field)",
    order: 4
  }),
  min: A(p().nullish(), {
    label: "Min Value",
    info: "Minimum value for range filter",
    order: 5
  }),
  max: A(p().nullish(), {
    label: "Max Value",
    info: "Maximum value for range filter",
    order: 6
  }),
  step: A(p().nullish(), {
    label: "Step",
    info: "Step size for range filter",
    order: 7
  }),
  visible: A(Me(!0), {
    label: "Visible",
    info: "Whether filter is visible to customers",
    order: 8
  }),
  order: A(p().int().nullish(), {
    label: "Display Order",
    info: "Order in which filter appears",
    order: 9
  }),
  // Storefront-side controls with no admin form control (excluded there).
  options: K(T({
    label: l(),
    value: un().optional()
    // a bare z.unknown() key is REQUIRED since Zod 4.4
  })).nullish(),
  collapsible: Me(!0)
}), Rv = T({
  field: A(l().default("cost"), {
    label: "Sort Field",
    info: "Default field to sort by",
    order: 1
  }),
  order: A(Uc.default("asc"), {
    label: "Sort Order",
    info: "Default sort direction",
    options: [
      { value: "asc", label: "Ascending" },
      { value: "desc", label: "Descending" }
    ],
    order: 2
  }),
  label: l().nullish()
}), pi = T({
  availableFilters: K(Dv).default([]),
  sortOptions: K(l()).default(["cost", "material", "t"]),
  defaultSort: Rv.default({ field: "cost", order: "asc" }),
  displayMode: A(qc.default("grid"), {
    label: "Display Mode",
    info: "Default display mode for stock items",
    options: [
      { value: "grid", label: "Grid View" },
      { value: "list", label: "List View" }
    ],
    order: 1
  }),
  itemsPerPage: A(p().int().positive().default(20), {
    label: "Items Per Page",
    info: "Number of stock items to show per page",
    min: 1,
    max: 100,
    order: 2
  }),
  enableSearch: A(Me(!0), {
    label: "Enable Search",
    info: "Allow customers to search stock items",
    order: 3
  }),
  allowMultipleSelection: A(Me(!0), {
    label: "Allow Multiple Selection",
    info: "Allow selecting multiple stock items",
    order: 4
  }),
  maxSelection: A(p().int().positive().nullish(), {
    label: "Max Selection",
    info: "Maximum number of stock items that can be selected",
    order: 5
  }),
  // Full-stock purchase: when enabled, catalogue cards show an "Add sheet" button + quantity
  // stepper to buy whole/uncut sheets straight to the basket, skipping the cut-list step. This
  // is the store rung of the `allowExactFitShapes` inheritance ladder (see ecommerce-fields.ts
  // `storeDefault`) — off by default so cut-to-size-only stores are unaffected.
  allowFullStockPurchase: A(Me(!1), {
    label: "Allow Full Stock Purchase",
    info: "Let customers buy whole, uncut sheets straight from the catalogue",
    order: 6
  }),
  // Public material detail pages always SERVE for a published store — a customer following a
  // shared link must land on the material, whatever the merchant has decided about search
  // engines. This toggles only discovery: the injected head's `robots` tag and whether the pages
  // appear in the store's sitemap.
  //
  // OPT-IN, not opt-out. One subscribed library alone yields ~5,000 card pages (measured on live:
  // 4,994 for the largest store, ~4,900 for the next), and they are thin, near-duplicate decor
  // pages by nature. Defaulting this on would publish ~10,000 such pages the moment the feature
  // deployed, which is the standard way to earn a site-wide quality judgement — and un-indexing is
  // far slower than never indexing. A merchant turns it on when their catalogue is worth finding.
  materialPagesIndexable: A(Me(!1), {
    label: "Index Material Pages",
    info: "Let search engines index the public material pages and list them in the store sitemap. The pages work either way — this only controls whether they are advertised.",
    order: 7
  }),
  // Present on live stores; the storefront reads it. No admin control.
  mode: l().nullish()
}), $v = () => pi.parse({});
T({
  // The default IS the section's own defaults — a hand-written literal drifts the moment a key
  // gains a default (zod v4 types `.default()` against the OUTPUT, so it also stopped compiling).
  config: pi.default($v),
  // Present on live stores alongside `config`.
  enabled: Q().nullish(),
  serverMode: Q().nullish()
});
T({
  enabled: A(Me(!1), {
    label: "Enable Configurator",
    info: "When enabled, customers enter parameters and the configurator builds panels/hardware from a spec",
    order: 1
  }),
  source: A(_e(["url", "inline"]).default("inline"), {
    label: "Configurator Source",
    info: "Where the configurator specification is stored",
    options: [
      { value: "inline", label: "Inline (stored in settings)" },
      { value: "url", label: "External URL" }
    ],
    order: 2
  }),
  url: A(l().url().or(ut("")).nullish(), {
    label: "Configurator URL",
    placeholder: "https://example.com/spec.json",
    info: "URL to external configurator specification JSON file",
    order: 3
  }),
  spec: un().nullish()
});
const Ol = T({
  min: A(p().min(0).nullish(), {
    label: "Min",
    info: "Minimum value",
    min: 0,
    order: 1
  }),
  max: A(p().min(0).nullish(), {
    label: "Max",
    info: "Maximum value",
    min: 0,
    order: 2
  })
}).nullish(), Vv = T({
  primaryMin: A(p().min(0).nullish(), {
    label: "Primary Min",
    info: "At least one side must be ≥ this value",
    min: 0,
    order: 1
  }),
  secondaryMin: A(p().min(0).nullish(), {
    label: "Secondary Min",
    info: "The other side must be ≥ this value",
    min: 0,
    order: 2
  })
});
T({
  enabled: A(Me(!1), {
    label: "Enable Part Rules",
    info: "Apply dimension constraints to customer parts",
    order: 0
  }),
  longSide: Ol,
  shortSide: Ol,
  crossDimensionalRule: Vv.nullish(),
  formula: A(l().nullish(), {
    label: "Validation Formula",
    placeholder: "(l * w) > 100",
    info: "JavaScript expression using l, w, longSide, shortSide. Must evaluate to true to pass.",
    order: 1
  }),
  message: A(l().nullish(), {
    label: "Custom Error Message",
    placeholder: "Part dimensions do not meet requirements",
    info: "Custom message shown when validation fails",
    order: 2
  })
});
const Bv = _e(["string", "float", "integer", "select", "checkbox"]);
T({
  // `required: true` is the form hint; a freshly added row autosaves with '' before it is typed.
  id: A(l(), {
    label: "Field ID",
    placeholder: "custom_field_1",
    info: "Unique identifier for this field (no spaces)",
    required: !0,
    order: 1
  }),
  label: A(l(), {
    label: "Display Label",
    placeholder: "My Custom Field",
    info: "Label shown to customers",
    required: !0,
    order: 2
  }),
  type: A(Bv.default("string"), {
    label: "Field Type",
    info: "Type of input control",
    options: [
      { value: "string", label: "Text" },
      { value: "float", label: "Decimal Number" },
      { value: "integer", label: "Whole Number" },
      { value: "select", label: "Dropdown" },
      { value: "checkbox", label: "Checkbox" }
    ],
    order: 3
  }),
  placeholder: A(l().nullish(), {
    label: "Placeholder",
    placeholder: "Enter value...",
    info: "Hint text shown in empty field",
    order: 4
  }),
  defaultValue: A(Xe([l(), p(), Q()]).nullish(), {
    label: "Default Value",
    info: "Initial value for the field",
    order: 5
  }),
  required: A(Me(!1), {
    label: "Required",
    info: "Whether this field must be filled",
    order: 6
  }),
  min: A(p().nullish(), {
    label: "Min Value",
    info: "Minimum value (for numeric fields)",
    order: 7
  }),
  max: A(p().nullish(), {
    label: "Max Value",
    info: "Maximum value (for numeric fields)",
    order: 8
  }),
  options: A(K(T({
    value: l(),
    label: l()
  })).nullish(), {
    label: "Options",
    info: "Choices for dropdown fields",
    order: 9
  })
});
T({
  enabled: A(Me(!1), {
    label: "Enable Inventory Management",
    info: "When enabled, you can optionally deduct stock quantities when marking orders as cut",
    order: 1
  })
});
const qv = T({
  id: A(l(), {
    label: "Rule ID",
    info: "Unique identifier for this rule",
    required: !0,
    order: 1
  }),
  enabled: A(Me(!0), {
    label: "Enabled",
    info: "Whether this rule is active",
    order: 2
  }),
  name: A(l().nullish(), {
    label: "Rule Name",
    placeholder: "Minimum Part Size",
    info: "User-friendly name for this rule",
    order: 3
  }),
  formula: A(l(), {
    label: "Formula",
    placeholder: "l > 100 && w > 50",
    info: "Condition that must evaluate to true for part to be valid",
    required: !0,
    order: 4
  }),
  message: A(l(), {
    label: "Error Message",
    placeholder: "Parts must be at least 100mm x 50mm",
    info: "Message shown when validation fails",
    required: !0,
    order: 5
  })
});
T({
  enabled: A(Me(!1), {
    label: "Enable Custom Validation",
    info: "Enable formula-based validation rules for parts",
    order: 1
  }),
  rules: K(qv).default([])
});
T({
  enabled: A(Me(!1), {
    label: "Show an About page",
    info: "Adds an About button to your storefront header.",
    order: 1
  }),
  heading: A(l().nullish(), {
    label: "Heading",
    placeholder: "About us",
    info: "Shown at the top. Leave blank to use your company name.",
    order: 2
  }),
  body: A(l().nullish(), {
    label: "About text",
    type: "textarea",
    placeholder: "Who you are, how long you have been cutting, what customers can expect.",
    info: "Separate paragraphs with a blank line.",
    order: 3
  }),
  heroImage: A(l().nullish(), {
    label: "Hero image URL",
    placeholder: "https://yoursite.com/workshop.jpg",
    info: "A wide photo shown above the text. Your workshop or team works better than a stock photo.",
    order: 4
  })
});
T({
  enabled: A(Me(!1), {
    label: "Show a guided tour",
    info: "Walks a first-time customer through picking a material and entering their sizes. Runs once per customer, and stays available from a button in your storefront header.",
    order: 1
  })
});
const Uv = 30;
T({
  expiryDays: A(p().int().min(1).max(365).nullish(), {
    label: "Quote validity (days)",
    info: `How long a new quote stays open. Staff can still choose another length when they send one. An expired quote is deleted. Default ${Uv}.`,
    order: 1
  }),
  // Quote markups (percent) pre-filled into the staff basket — staff press Apply, so a quote
  // never carries a markup nobody saw. Staff only: never in the public storefront config.
  markupMaterials: A(p().min(0).max(1e3).nullish(), {
    label: "Materials markup (%)",
    info: "Pre-filled when staff build a quote: added to cut lists and whole sheets. Staff can change it per quote.",
    order: 2
  }),
  markupBanding: A(p().min(0).max(1e3).nullish(), {
    label: "Banding markup (%)",
    info: "Pre-filled when staff build a quote: added to lengths of banding. Staff can change it per quote.",
    order: 3
  })
});
T({
  enabled: A(Me(!1), {
    label: "Ask for cookie consent",
    info: "Shows the visitor a consent dialog before any analytics cookie is set, and holds analytics back until they answer. Required for stores trading in the EEA, the UK or Switzerland — and it is also what lets session recordings follow a visitor across a whole visit instead of restarting on every click.",
    order: 1
  }),
  policyUrl: A(l().nullish(), {
    label: "Cookie policy link",
    placeholder: "https://example.com/cookies",
    info: "Optional. Linked from the consent dialog so the visitor can read what is collected before deciding.",
    order: 2
  }),
  // Google Consent Mode "advanced". Off ("basic"): Google's tags are not loaded at all until the
  // visitor accepts, so a visitor who declines or ignores the dialog is invisible. On: the tags load
  // at once with every consent signal DENIED, send cookieless pings, and Google models the visitors
  // who did not accept (Lenselink, 2026-10-01). Whether cookieless pings before consent are
  // acceptable is the merchant's legal call, hence a setting rather than a default.
  advancedConsentMode: A(Me(!1), {
    label: "Google Consent Mode: advanced",
    info: "Loads Google Analytics straight away with all consent DENIED, so it can send cookieless signals and estimate visitors who do not accept cookies. Off, analytics stays fully off until a visitor accepts. Check this is acceptable under your privacy policy before turning it on.",
    order: 3
  })
});
T({
  googleSiteVerification: A(l().nullish(), {
    label: "Google Search Console token",
    placeholder: "abc123…",
    info: "From Search Console's HTML tag method — paste just the content value, not the whole tag.",
    order: 1
  }),
  // Not offered in the merchant's own form: it is OUR token for THEIR property, set by support
  // when a merchant asks us to look after their search presence. Writable through the settings
  // API like any other key, just not rendered next to the merchant's own.
  platformGoogleSiteVerification: l().nullish()
});
l().nullish(), l().nullish(), p().nonnegative().nullish(), p().nonnegative().nullish();
const jv = T({
  longSide: Gn,
  shortSide: Gn,
  t: Gn,
  formula: l().optional(),
  message: l().optional()
}).optional(), Ji = T({
  // Unique identifier for this group (used internally)
  id: l().min(1),
  // Display label for the group (shown in UI)
  label: l().min(1),
  // Array of location strings in this group
  // Examples: ['side.l1', 'side.l2'], ['face.a', 'face.b']
  locations: K(l().min(1)).min(1),
  // Optional price override for this group
  // When set, this price will be used instead of calculating from individual locations
  price: p().optional(),
  // Hide individual location inputs when this group is enabled
  // When true, only shows the group control, hiding the individual face/side inputs
  hideIndividualLocations: Q().optional().default(!1),
  // Validation rules that apply when using this group
  // These rules apply when any location in the group is selected
  rules: jv
}), Wv = T({
  banding: K(Ji).optional(),
  finish: K(Ji).optional(),
  planing: K(Ji).optional()
}).optional(), Hv = _e(["decimal", "fraction"]), Gv = _e(["metric", "imperial"]), nt = (e) => e ?? void 0, na = (e) => {
  if (e == null) return;
  if (typeof e != "string" || e.trim() === "") return e;
  const t = Number(e);
  return Number.isFinite(t) ? t : e;
}, Kv = (e) => {
  if (e != null)
    return typeof e == "string" ? e.split(",").map((t) => t.trim()).filter(Boolean) : e;
}, Ml = 50, zv = He(
  // A bare string is the common case — `labelFields: [ 'room', 'order' ]`.
  (e) => typeof e == "string" ? { id: e } : e,
  T({
    id: l().refine(
      (e) => Po.includes(e),
      { message: `Unknown label field — expected one of: ${Po.join(", ")}` }
    ),
    label: He(nt, l().optional())
  })
), Xv = _e(Cf), Fl = He(na, Xe([
  ut(0),
  ut(1),
  ut(2)
]).catch(0)), Zv = T({
  // Base diagram colors (these would come from @FE/diagram/main).
  // Stored nulls clear to "unset" — see the read-side leniency note above.
  partA: He(nt, l().optional()),
  partB: He(nt, l().optional()),
  partSelected: He(nt, l().optional()),
  stock: He(nt, l().optional()),
  text: He(nt, l().optional()),
  // Checkout-specific colors. The write contract's `brandingColorsSchema`
  // leaves are `.nullish()` (clearing a colour stores `null`; a never-set
  // store omits the key) and `Ecommerce.vue`'s initCheckout copies
  // `branding.colors` onto `options.colors` verbatim — so a bare `z.string()`
  // here threw the whole storefront init for a contract-legal store.
  // Defaulting (rather than `.optional()`) because the consumer does NOT
  // handle undefined: EcommerceCalculator.vue's containerStyles calls
  // `adjustColor( options.colors.button, -8 )`, which does `.replace` on the
  // value. The pair matches the write gate's defaults and EcommerceAdmin.vue's
  // wholly-falsy-colors backfill exactly.
  button: He(nt, l().default("#0e7fa6")),
  buttonText: He(nt, l().default("#ffffff"))
}), Jv = T({
  // Localization. There is no `locale` here on purpose: number/date formatting is
  // inferred from the visitor's browser (front-end/i18n-detection.ts). `currency` is
  // NOT inferred — what a store charges in is a commerce fact, not a display choice.
  currency: He(nt, l().default("USD")),
  // UI-language floor under browser detection — see the matching field's doc comment in
  // shared/types/store-settings.zod.ts (the admin's write-side schema this mirrors). Applied by
  // `applyStoreDefaultLanguage` once this config has loaded.
  defaultLanguage: He(nt, l().optional()),
  apiVersion: He(na, p().min(2).default(3)),
  // Unit system (metric or imperial)
  unitSystem: He(nt, Gv.default("metric")),
  // Number formatting
  numberFormat: He(nt, Hv.default("decimal")),
  decimalPlaces: He(na, p().min(0).max(10).default(2)),
  fractionRoundTo: He(na, p().default(0)),
  // Stock configuration
  stockSelection: He(nt, Xv.optional()),
  stockGrain: He(nt, ps.optional()),
  // Part configuration
  minSpacing: He(nt, Jl.optional()),
  maxParts: He(na, p().min(0).default(0)),
  orientationModel: Fl.default(0),
  resultOrientationModel: Fl.default(0),
  minDimension: He(na, p().min(0).default(0)),
  partTrim: He(na, p().min(0).optional()),
  partsPerPage: He(na, p().min(1).default(10)),
  // UI configuration
  debug: He(nt, Q().default(!1)),
  enable: He(nt, Vc.default({
    banding: !1,
    finish: !1,
    planing: !1,
    orientation: !0,
    diagram: !0,
    focus: !0,
    machining: !1,
    csvImport: !1,
    csvTemplate: !1,
    duplicate: !1,
    instantCalculate: !1,
    groups: !1,
    click: !0,
    partName: !0,
    progressNumber: !0,
    pagination: !1,
    fullStock: !1,
    imageUpload: !1,
    diagramNav: !1,
    offcuts: !1,
    projectReference: !1,
    materialTextures: !0,
    debug: !1
  })),
  colors: He(nt, Zv.default({
    button: "#0e7fa6",
    buttonText: "#ffffff"
  })),
  // Custom fields
  customFields: He(nt, K(Pe()).optional()),
  fieldOrder: He(Kv, K(l()).optional()),
  // Saw label-printer fields offered as per-part columns
  labelFields: He(nt, K(zv).optional()),
  /**
   * JOB-level saw label-printer fields — the host sets these, the customer
   * never types them, so they belong here rather than in `labelFields` (which
   * is only the per-part column config). Same shape as the V3 request's
   * top-level `labels`; sent verbatim with the calculation, so a storefront
   * order and an API job produce the same PTX JOBS.CUSTOMER.
   */
  labels: He(nt, Ao.optional()),
  // Extras location filtering
  bandingLocations: He(nt, K(Us).optional()),
  finishLocations: He(nt, K(Us).optional()),
  planingLocations: He(nt, K(Us).optional()),
  // Extras location groups
  extrasLocationGroups: He(nt, Wv),
  // Extras validation rules
  extrasValidationRules: He(nt, Bb),
  /**
   * Store-wide "customers may buy whole/uncut sheets"
   * (`stockFilter.config.allowFullStockPurchase`), shipped to the calculator
   * so the cutlist's full-stock toggle can default from it. A stock row's
   * tri-state `allowExactFitShapes` overrides it in either direction.
   */
  allowFullStockPurchase: He(nt, Q().optional())
}), ni = T({
  min: p().min(0).nullable().optional(),
  max: p().min(0).nullable().optional()
}).nullable().optional(), Yv = T({
  // Master toggle for the feature. Server gates on this; consumers don't need to.
  // The write contract stores `flag( false )` = `boolean().nullish()` — a cleared
  // admin toggle is `null` and must read as unset (consumers use `=== true` /
  // truthy semantics), not throw the storefront init.
  enabled: He(nt, Q().optional()),
  // Orientation-independent dimension constraints
  // longSide = the larger of l/w, shortSide = the smaller of l/w
  longSide: ni,
  shortSide: ni,
  // Direct dimension constraints (as stored by admin panel)
  l: ni,
  w: ni,
  t: ni,
  // Cross-dimensional rules
  // For complex scenarios like "one side must be >= 100mm, the other >= 50mm"
  crossDimensionalRule: T({
    // At least one side must be >= primaryMin
    primaryMin: p().min(0).nullable().optional(),
    // The other side must be >= secondaryMin
    secondaryMin: p().min(0).nullable().optional()
  }).nullable().optional(),
  // Formula-based validation using JavaScript expression
  // Formula can reference: l, w, longSide, shortSide
  // Examples: "(l * w) > 100", "longSide >= 50"
  formula: l().nullable().optional(),
  // Custom validation message (optional)
  message: l().nullable().optional()
});
function Qv(e, t, n) {
  const a = [], i = e.l || 0, s = e.w || 0, r = e.longSide ?? Math.max(i, s), c = e.shortSide ?? Math.min(i, s), d = (f, h, b) => {
    b != null && (b.min !== void 0 && b.min !== null && h < b.min && a.push({
      valid: !1,
      dimension: f,
      value: h,
      constraint: "min",
      limit: b.min
    }), b.max !== void 0 && b.max !== null && h > b.max && a.push({
      valid: !1,
      dimension: f,
      value: h,
      constraint: "max",
      limit: b.max
    }));
  };
  if (d("longSide", r, t.longSide), d("shortSide", c, t.shortSide), d("longSide", i, t.l), d("shortSide", s, t.w), d("t", Number(e.t) || 0, t.t), t.crossDimensionalRule) {
    const { primaryMin: f, secondaryMin: h } = t.crossDimensionalRule, b = e.l || 0, P = e.w || 0;
    if (f != null && h != null) {
      const v = b >= f && P >= h, R = P >= f && b >= h;
      !v && !R && a.push({
        valid: !1,
        dimension: "crossDimensional",
        constraint: "crossDimensional",
        message: t.message || `At least one side must be ≥ ${f} mm and the other side must be ≥ ${h} mm`
      });
    }
  }
  return t.formula && (Yo(t.formula, Jo(e, { stockGrain: n?.stockGrain })) || a.push({
    valid: !1,
    dimension: "longSide",
    value: e.longSide || 0,
    constraint: "min",
    limit: 0,
    message: t.message || "Part does not meet validation requirements"
  })), {
    valid: a.length === 0,
    violations: a
  };
}
function ey(e) {
  if (e.message)
    return e.message;
  if (e.constraint === "crossDimensional")
    return "Part dimensions do not meet requirements";
  const t = Fo(String(e.dimension));
  return Mo({
    dimensionName: t,
    constraint: e.constraint === "max" ? "max" : "min",
    limit: e.limit ?? 0,
    value: e.value ?? 0,
    subject: "Part"
  });
}
const ty = Se(
  l(),
  p().min(0)
).default({}), ny = T({
  banding: l().optional(),
  finish: l().optional(),
  planing: l().optional(),
  machining: l().optional()
}).optional(), ay = T({
  name: l().trim().min(1),
  db_id: l().optional(),
  code: l().optional(),
  brand: l().optional(),
  variant: l().optional(),
  finish: l().optional(),
  // Raw `material` label from source stock — preserved when the source
  // data uses it as the friendly product name (typical WordPress / widget
  // shape: `material: "Birch Plywood", name: "SKU-123"`). The catalogue
  // flow doesn't set this; it carries identity on `name` + `code` instead.
  material: l().optional(),
  displayName: l().optional(),
  imageUrl: l().optional(),
  color: l().optional(),
  colorHex: l().optional(),
  thicknesses: K(
    Xe([
      l().transform((e) => {
        const t = parseFloat(e);
        return isNaN(t) ? e : t;
      }),
      p()
    ])
  ).min(1),
  widths: K(
    Xe([
      l().transform((e) => {
        const t = parseFloat(e);
        return isNaN(t) ? e : t;
      }),
      p()
    ])
  ).optional(),
  // Unique (l, w) sheet sizes available for this material across all
  // thicknesses. Populated for panel stock only — linear stock uses `widths`
  // above for its single-dimension variant axis. The full-stock dialog uses
  // this list to let the customer pick which sheet size they're buying when
  // more than one is available for the chosen material + thickness.
  dimensions: K(T({
    l: p(),
    w: p()
  })).optional(),
  extras: ny,
  fullSizeOnly: Q().optional()
}), io = T({
  labels: K(l()).default([]),
  pricing: Se(l(), p().min(0)).default({}),
  options: Pe().optional(),
  keys: K(l()).optional(),
  // if not all the default keys should be set
  locations: K(l()).optional(),
  // available locations for this extras type
  groups: K(Ji).optional(),
  // custom location groups
  rules: Pe().optional(),
  // validation rules for this extras type
  displayNames: Se(l(), l()).optional(),
  // slug key → product name for dropdown display
  codes: Se(l(), l()).optional(),
  // tuple key → SKU (WC flow: built from variation SKUs for the cutlist CSV)
  maxGap: p().optional(),
  // banding-only: max gap (mm) between part thickness and strip width (catalogue picker)
  perSide: Q().optional(),
  // banding-only: catalogue picker renders one decor cascade per edge instead of one shared SKU
  // banding-only, per-org opt-in: oversize-and-recut for parts too small to band
  // directly. When enabled, the storefront blocks only the hard blocks (spec §3
  // A/B/C) and silently feeds an oversized BLANK to the optimiser + tags the cut
  // file for recoverable parts (data/utils/extras/edge-banding-recut.ts). Limits
  // default to the machine's 140mm edge / 70mm depth.
  recut: T({
    enabled: Q().optional(),
    minEdgeLength: p().optional(),
    minPanelDepth: p().optional()
  }).optional(),
  defaultPrice: p().optional(),
  // fallback per-metre rate for catalogue-linked banding SKUs not in `pricing`
  // True when the server included any catalogue-linked extra (sourceCatalogueKey set) of this type.
  // Drives the storefront calculator out of legacy-global fallback mode so the org's full catalogue
  // (e.g. ~1,700 Egger SKUs in `pricing`, kept for cart-side lookup) doesn't leak onto materials
  // that never linked it. See `getShapeExtrasConfig` in EcommerceCalculator.vue.
  containsCatalogueLinked: Q().optional(),
  // Compound-key pricing for group-mode extras, keyed `<extraKey>|<groupId>`.
  // Kept in a sibling field (not merged into `pricing`) so `validateExtrasCompleteness`
  // doesn't see the `|` and mis-derive `maxPricingLevels` — see the EcommerceCalculator
  // `initExtra` comment. Consumed at the cart-total site, not by the widget itself.
  groupPricing: Se(l(), p()).optional(),
  // Per-code pricing formulas. When a formula exists for a code, both the
  // inline per-feature preview AND the cart total evaluate the formula
  // instead of multiplying the flat rate. Fanned out per-code by the
  // server's `buildExtrasConfig` so one Extra → many code entries.
  formulas: Se(l(), l()).optional()
});
T({
  success: Q(),
  price: p().optional(),
  error: l().optional(),
  cacheHit: Q().optional()
});
T({
  valid: Q(),
  errors: K(l()),
  warnings: K(l())
});
T({
  pricing: ty,
  labels: K(l()),
  options: K(K(l())),
  // Simplified to string arrays only
  keys: K(l()),
  maxLevels: p().min(1)
});
T({
  enableCaching: Q().default(!0),
  enableLogging: Q().default(!1),
  maxCacheSize: p().min(1).default(1e3)
});
const Vi = T({
  _id: l(),
  name: l(),
  code: l().optional(),
  labels: K(l()).optional(),
  pricing: Se(l(), p()).optional(),
  price: p().optional(),
  // Catalogue link — when set, the customer renders a Decor × Type ×
  // Width × Thickness picker against /catalogues/<key>/banding-axes.
  sourceCatalogueKey: l().optional(),
  // Per-axis pricing rules — preserved so per-shape inline price hints
  // can compute against the rule that matches.
  pricingRules: K(T({
    materials: K(l()).optional(),
    widths: K(p()).optional(),
    thicknesses: K(p()).optional(),
    price: p()
  })).optional()
}), iy = T({
  banding: Vi.optional(),
  finish: Vi.optional(),
  planing: Vi.optional(),
  machining: Vi.optional()
}).optional(), sy = T({
  enabled: Q(),
  price: p(),
  description: l().optional(),
  maxQuantity: p().optional()
}).optional(), jc = T({
  id: l(),
  label: l(),
  price: p()
}), Wc = T({
  label: l(),
  url: l().url()
}), oy = _e(["row", "material", "entry", "category"]);
Wc.extend({
  origin: oy
});
T({
  name: l(),
  logoUrl: l().nullish(),
  websiteUrl: l().nullish(),
  description: l().nullish(),
  categoryDescription: l().nullish()
}).strict();
const ry = _e(["own", "library"]);
T({
  source: ry,
  catalogue: T({
    key: l(),
    displayName: l()
  }).strict().nullish(),
  updatedAt: l()
}).strict();
T({
  currency: l(),
  unitSystem: er,
  numberFormat: $c,
  decimalPlaces: p().int().nonnegative(),
  pricingStrategy: Rc,
  allowFullStockPurchase: Q(),
  materialPagesIndexable: Q()
}).strict();
const ly = _e(["unlimited", "in_stock", "out_of_stock"]);
T({
  status: ly,
  totalQuantity: p().int().nonnegative().nullish(),
  offcutCount: p().int().nonnegative().nullish()
}).strict();
T({
  key: l(),
  /** Present when the neighbour is a library product, whose URL carries its catalogue. */
  catalogueKey: l().optional(),
  name: l(),
  imageUrl: l().optional(),
  brand: l().optional(),
  /** Already discounted, through `discountedUnitPrice` — the same number the card shows. */
  price: p().optional()
}).strict();
jc.extend({
  quantity: p().int().min(1).default(1)
});
const cy = T({
  // Visual (Note: color, weight, imageUrl, tags, available are now in InputStock base schema)
  colorHex: Lf,
  // The 3D preview's texture and its grain (RM-505) — display only, like colorHex.
  textureImageUrl: l().nullish().describe("Image for the 3D preview texture (preferred over imageUrl)"),
  textureGrain: _e(["horizontal", "vertical"]).nullish().describe("Which way the grain runs in the texture image"),
  bandingDecor: l().nullish().describe('Banding decor to pre-select for this board; "none" turns the automatic match off'),
  name: l().optional().describe("User-friendly display name"),
  description: l().optional().describe("Detailed description"),
  code: l().optional().describe("Internal material/product code"),
  // Categorization
  category: l().optional().describe("Stock category"),
  // Surface finish (e.g., "High Gloss", "Matt", "Satin")
  finish: l().optional().describe("Surface finish"),
  // Available extras from material (resolved from material.extras)
  extras: iy.describe("Available extras for this stock"),
  // Sample ordering configuration (from material)
  sample: sy.describe("Sample ordering configuration"),
  // External links — supplier-supplied datasheets, asset bundles, 3D viewer
  // URLs etc. surfaced in the customer-side Details dialog. Populated for
  // library-sourced rows from the catalogue entry's `urls` field; absent
  // or empty for shop-owned stock until the editor populates it.
  urls: K(Wc).optional().describe("Supplier external links (datasheets, asset bundle, …)"),
  // UI metadata
  minQuantity: p().int().positive().nullable().optional().describe("Minimum order quantity"),
  // Priced add-on options (e.g. "CNC", "Spray") offered when this stock is
  // bought as a full/uncut sheet. Configured at the material/stock level and
  // surfaced on the catalogue card's full-stock buy flow; also the options a
  // store admin can toggle + price-override when building a quote.
  fullStockOptions: K(jc).optional().describe("Priced options (cnc, spray, …) for full-sheet ordering")
});
Hn.merge(cy).describe("Stock option with filtering and display metadata");
const uy = T({
  field: l(),
  value: Pe(),
  type: Bc
});
T({
  // Active filters
  activeFilters: K(uy).default([]).describe("Currently active filters"),
  // Search
  searchQuery: l().default("").describe("Current search query"),
  // Sort
  sortBy: l().default("cost").describe("Current sort field"),
  sortOrder: Uc.default("asc").describe("Current sort order"),
  // Display
  displayMode: qc.default("grid").describe("Current display mode"),
  currentPage: p().int().positive().default(1).describe("Current page number"),
  // Selection
  selectedStockIds: K(l()).default([]).describe("IDs of selected stock items")
});
function aS() {
  return pi.parse({});
}
const Hc = T({}).passthrough(), Gc = T({
  l: p(),
  w: p(),
  t: p().nullable(),
  q: p(),
  stockId: l()
}), tr = Tf.partial(), Kc = T({
  q: p().optional(),
  analysis: tr.nullable().optional()
}), zc = T({
  holes: K(T({
    x: p(),
    y: p(),
    diameter: p(),
    depth: p().optional(),
    face: p().optional(),
    type: l().optional()
  })).optional(),
  hingeHoles: K(T({
    position: p(),
    side: l(),
    face: p().optional(),
    numHoles: p().optional(),
    diameter: p().optional(),
    depth: p().optional(),
    hingeLength: p().optional(),
    distanceFromEdge: p().optional(),
    outerSpacing: p().optional()
  })).optional(),
  corners: K(T({
    index: p(),
    type: l().nullable().optional(),
    size: p().nullable().optional()
  })).optional()
}), Xc = T({
  bladeWidth: p().optional(),
  cutType: l().optional(),
  cutPreference: l().optional(),
  stackHeight: p().optional()
}), dy = T({
  l: p(),
  w: p(),
  t: p().nullable(),
  material: l().nullable(),
  orientationLock: Yl.nullable(),
  q: p(),
  name: l().nullable(),
  // V2 format: flat banding/finish (x1/x2/y1/y2 for banding, a/b for finish)
  banding: Se(l(), Xe([l(), Q()])).nullable().optional(),
  finish: Se(l(), Xe([l(), Q()])).nullable().optional(),
  planing: Se(l(), Xe([l(), Q()])).nullable().optional(),
  customData: Se(l(), Pe()).nullable().optional()
}), fy = T({
  id: l(),
  name: l().nullable(),
  l: p(),
  w: p(),
  t: p().nullable(),
  material: l().nullable(),
  q: p(),
  trim: T({
    x1: p(),
    x2: p(),
    y1: p(),
    y2: p()
  }).nullable().optional(),
  cost: p().nullable().optional(),
  /** Configured percentage discount (0–100) — surfaced to pricing formulas. */
  discount: p().nullable().optional(),
  /** Per-stock pricing override evaluated at checkout — see
   *  shared/formula/pricing-variables.ts for the available variable surface. */
  pricingFormula: l().nullable().optional(),
  db_id: l().nullable().optional(),
  code: l().nullable().optional(),
  analysis: tr.nullable().optional(),
  /** Per-sheet analysis — present when the cut server emits per-sheet data.
   *  Pricing formulas iterate these when set so usedFraction reflects each
   *  physical sheet, not the order-wide average. */
  sheets: K(Kc).nullable().optional(),
  customData: Se(l(), Pe()).nullable().optional()
}), py = T({
  id: l().optional(),
  name: l().optional(),
  l: p(),
  w: p(),
  t: p().nullable().optional(),
  material: l().optional(),
  q: p().optional(),
  orientationLock: Xe([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // V2 format: flat banding/finish
  banding: Se(l(), Xe([l(), Q()])).nullable().optional(),
  finish: Se(l(), Xe([l(), Q()])).nullable().optional(),
  planing: Se(l(), Xe([l(), Q()])).nullable().optional(),
  // V3 nested extras also stored on inputs even for V2 results (see mapToCheckoutResultV2)
  extras: T({
    banding: T({
      sides: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    finish: T({
      faces: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    planing: T({
      sides: Se(l(), Xe([l(), Q()])).optional(),
      faces: Se(l(), Xe([l(), Q()])).optional()
    }).nullable().optional()
  }).optional(),
  machining: zc.optional(),
  stock: T({
    db_id: l().optional(),
    code: l().optional(),
    material: l().optional(),
    thickness: p().optional()
  }).nullable().optional(),
  customData: Se(l(), Pe()).nullable().optional()
});
T({
  jobId: p(),
  metadata: fi.optional(),
  parts: K(dy),
  stock: K(fy),
  offcuts: K(Gc),
  inputs: T({
    parts: K(py),
    saw: Xc.optional()
  }),
  apiResultV3: Hc.optional()
});
const my = T({
  l: p(),
  w: p(),
  t: p().nullable(),
  material: l().nullable(),
  orientationLock: Yl.nullable(),
  q: p(),
  name: l().nullable(),
  // V3 format: nested extras structure
  extras: T({
    banding: T({
      sides: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    finish: T({
      faces: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    planing: T({
      sides: Se(l(), Xe([l(), Q()])).optional(),
      faces: Se(l(), Xe([l(), Q()])).optional()
    }).nullable().optional()
  }).optional(),
  customData: Se(l(), Pe()).nullable().optional()
}), hy = T({
  id: l(),
  name: l().nullable(),
  l: p(),
  w: p(),
  t: p().nullable(),
  material: l().nullable(),
  q: p(),
  trim: T({
    l1: p().optional(),
    l2: p().optional(),
    w1: p().optional(),
    w2: p().optional()
  }).nullable().optional(),
  cost: p().nullable().optional(),
  /** Configured percentage discount (0–100) — surfaced to pricing formulas. */
  discount: p().nullable().optional(),
  /** Per-stock pricing override evaluated at checkout — see
   *  shared/formula/pricing-variables.ts for the available variable surface. */
  pricingFormula: l().nullable().optional(),
  db_id: l().nullable().optional(),
  code: l().nullable().optional(),
  analysis: tr.nullable().optional(),
  /** Per-sheet analysis — present when the cut server emits per-sheet data.
   *  Pricing formulas iterate these when set so usedFraction reflects each
   *  physical sheet, not the order-wide average. */
  sheets: K(Kc).nullable().optional(),
  // New stock fields
  color: Ef.nullable(),
  weight: p().positive().nullable().optional(),
  imageUrl: l().nullable().optional(),
  tags: K(l()).nullable().optional(),
  available: Q().nullable().optional(),
  customData: Se(l(), Pe()).nullable().optional()
}), gy = T({
  id: l().optional(),
  name: l().optional(),
  l: p(),
  w: p(),
  t: p().nullable().optional(),
  material: l().optional(),
  q: p().optional(),
  orientationLock: Xe([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // V3 format: nested extras structure
  extras: T({
    banding: T({
      sides: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    finish: T({
      faces: Se(l(), Xe([l(), Q()]))
    }).nullable().optional(),
    planing: T({
      sides: Se(l(), Xe([l(), Q()])).optional(),
      faces: Se(l(), Xe([l(), Q()])).optional()
    }).nullable().optional()
  }).optional(),
  machining: zc.optional(),
  stock: T({
    db_id: l().optional(),
    code: l().optional(),
    material: l().optional(),
    thickness: p().optional()
  }).nullable().optional(),
  customData: Se(l(), Pe()).nullable().optional()
});
T({
  jobId: p(),
  metadata: fi.optional(),
  parts: K(my),
  stock: K(hy),
  offcuts: K(Gc),
  inputs: T({
    parts: K(gy),
    saw: Xc.optional()
  }),
  apiResultV3: Hc.optional()
});
function Zc(e) {
  return {
    l: e.l,
    w: e.w,
    t: e.t ?? null,
    q: e.q,
    // Use stock.id to match the id property in the result's stock array
    stockId: e?.stock?.id || e?.stock?.parentId || ""
  };
}
function Jc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n?.parentId && (t.has(n.parentId) || t.set(n.parentId, []), t.get(n.parentId).push({
      q: n.q ?? 1,
      analysis: n.analysis ?? null
    }));
  return t;
}
function Yc(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const a of e) {
    if (!a?.analysis || !a?.parentId) continue;
    const i = a.parentId, s = a.analysis;
    if (!t.has(i))
      t.set(i, {
        areaEfficiency: s.areaEfficiency ?? 0,
        finishArea: s.finishArea ?? 0,
        bandingLength: s.bandingLength ?? 0,
        partArea: s.partArea ?? 0,
        totalParts: s.totalParts ?? 0,
        stackedNumberOfCuts: s.stackedNumberOfCuts ?? 0,
        numberOfCuts: s.numberOfCuts ?? 0,
        stackedCutLength: s.stackedCutLength ?? 0,
        cutLength: s.cutLength ?? 0,
        rollLength: s.rollLength ?? 0
      }), n.set(i, 1);
    else {
      const r = t.get(i), c = n.get(i) + 1;
      n.set(i, c), t.set(i, {
        // Sum for areaEfficiency (we'll average it at the end)
        areaEfficiency: r.areaEfficiency + (s.areaEfficiency ?? 0),
        // Sum all other fields
        finishArea: r.finishArea + (s.finishArea ?? 0),
        bandingLength: r.bandingLength + (s.bandingLength ?? 0),
        partArea: r.partArea + (s.partArea ?? 0),
        totalParts: r.totalParts + (s.totalParts ?? 0),
        stackedNumberOfCuts: r.stackedNumberOfCuts + (s.stackedNumberOfCuts ?? 0),
        numberOfCuts: r.numberOfCuts + (s.numberOfCuts ?? 0),
        stackedCutLength: r.stackedCutLength + (s.stackedCutLength ?? 0),
        cutLength: r.cutLength + (s.cutLength ?? 0),
        rollLength: r.rollLength + (s.rollLength ?? 0)
      });
    }
  }
  for (const [a, i] of t) {
    const s = n.get(a) ?? 1;
    i.areaEfficiency = Math.round(i.areaEfficiency / s * 100) / 100;
  }
  return t;
}
const by = T({
  stockSelection: Uf.optional(),
  offcutPriority: qf.optional(),
  stackingMode: Bf.optional(),
  maxStackSheets: Vf,
  minSpacing: Jl.optional(),
  minSpacingDimension: T({
    dimension: p().min(0).nullable().optional(),
    minSpacing: p().min(0).nullable().optional()
  }).optional()
}).optional(), vy = T({
  // The saw's own id. It was NOT declared here, so Zod stripped it off the page-load saw
  // and `applySawConfig`'s `if ( sawConfig.db_id )` never fired — `currentSawId` stayed
  // null and the first per-pick swap always re-applied a saw that was already loaded.
  // (`sawsById`'s values keep theirs only because that map is `z.any()`.)
  db_id: l().optional(),
  // Saw IDENTITY, shipped by `sawDocToConfig`. Declared here or Zod strips it and the
  // calculator can resolve no profile — no constraints, and no way to know which label
  // fields this saw's formats actually print. `SawProperties` carries the same three, so
  // they survive into `new InputSaw( sawData )` and reach the calculate request.
  vendor: l().optional(),
  model: l().optional(),
  softwareVersion: l().optional(),
  stockType: _e([...fo]).optional(),
  bladeWidth: Xe([
    $f,
    l()
  ]).optional(),
  // The saw editor's remaining API options, shipped by `sawDocToConfig` — declared here or Zod
  // strips them and they never reach `inputSaw`.
  bladeWidthCross: Rf.unwrap().nullish(),
  minOffcut: _f,
  emitterDefaults: Nf,
  cutType: Ff,
  cutPreference: Mf,
  stackHeight: Of,
  guillotineOptions: Af,
  efficiencyOptions: Df.optional(),
  options: by
}).optional(), yy = T({
  holes: p().min(0).nullable().optional(),
  corners: p().min(0).nullable().optional()
}).optional(), wy = Na.pick({
  l: !0,
  w: !0,
  t: !0,
  q: !0,
  name: !0,
  material: !0,
  orientationLock: !0,
  customData: !0,
  // Typed saw label-printer fields, the same per-part `labels` object the V3
  // API's Part model documents. Picked so a host integration can supply them
  // on `init` exactly as it would on an API job — without this the key is
  // stripped here and the values never reach the emitter. `options.labelFields`
  // is only the column config for values the CUSTOMER types; these are the
  // values the HOST already knows.
  labels: !0,
  stock: !0
}).extend({
  // Checkout-specific: flattened extras (not in extras container)
  banding: Hf.nullable().optional(),
  finish: Wf.nullable().optional(),
  planing: jf.nullable().optional(),
  stockId: l().nullable().optional()
}), ky = T({
  stock: K(Hn).default([]),
  parts: K(wy).optional(),
  options: Jv,
  type: l().optional(),
  // variable | simple
  materials: K(ay).optional(),
  banding: io.nullable().optional(),
  finish: io.nullable().optional(),
  planing: io.nullable().optional(),
  machining: Pe().optional(),
  machiningPricing: yy,
  // DEPRECATED: bandingPricing, finishPricing, planingPricing are now in banding.pricing, finish.pricing, planing.pricing
  variations: Pe().optional(),
  partRules: Yv.optional(),
  // Read-forgiving (read-forgiving, write-strict — see options.zod.ts): the
  // write contract's `customValidationSchema` is `enabled: flag( false )` +
  // `rules` defaulted to `[]`, so stored `enabled: null` and an absent `rules`
  // are contract-legal shapes that must read as the write defaults instead of
  // throwing the whole storefront init.
  customValidation: He(nt, T({
    enabled: He(nt, Q().default(!1)),
    rules: He(nt, K(Pe()).default([]))
  }).optional()),
  saw: vy,
  // Map of saw_id → SawConfig for every saw any pickable stock /
  // material / library override might route to. Used by the calculator
  // to swap `sawData` when the customer picks a material whose
  // `db_sawId` differs from the page-load saw — keeps the storefront
  // UI (stockType-driven fields, bladeWidth, validation) consistent
  // with what the server-side resolve will actually apply at calc
  // time. Loose value schema (`z.any()`) because the shape mirrors the
  // `saw` field above — the source of truth lives server-side in
  // `sawDocToConfig`, and we don't want to maintain a redundant
  // client-side schema.
  sawsById: Se(l(), Pe()).optional(),
  stockFilter: T({
    enabled: Q().optional(),
    serverMode: Q().optional(),
    config: pi.optional()
  }).optional(),
  // Product catalog configuration
  products: T({
    enabled: Q().optional(),
    showCategories: Q().optional()
  }).optional(),
  // API configuration (for order lookup and other API features)
  api: T({
    baseUrl: l(),
    orgSlug: l(),
    isCustomDomain: Q().optional(),
    // WebSocket origin + org id for the storefront's inventory-change watcher
    // (Vanilla.vue startInventoryWatch). Host integrations inject these from
    // the /config response wrapper (`orgId`) and their deploy env.
    wsServer: l().optional(),
    orgId: l().optional()
  }).optional(),
  // Admin configuration (configurator, etc.)
  config: T({
    configurator: T({
      enabled: Q(),
      url: l().nullable().optional(),
      spec: Pe().nullable().optional()
    }).optional()
  }).optional()
});
T({
  slug: l().optional(),
  company: T({
    name: l(),
    contactEmail: l(),
    phone: l().optional(),
    address: l().optional(),
    /** Merchant-set <title> and meta description for the storefront; blank falls back to the name. */
    pageTitle: l().optional(),
    metaDescription: l().optional()
  }),
  branding: T({
    logo: l().optional(),
    favicon: l().optional(),
    /** The merchant's social-sharing picture; unset falls back to `logo`, as it always did. */
    shareImage: l().optional(),
    /** Optional back button above the catalogue; hidden when the URL is unset. */
    backLinkUrl: l().nullish(),
    backLinkLabel: l().nullish(),
    colors: T({
      button: l(),
      buttonText: l(),
      headerBackground: l().optional(),
      headerText: l().optional(),
      partA: l().optional(),
      partB: l().optional(),
      partSelected: l().optional(),
      stock: l().optional(),
      text: l().optional()
    }),
    showCredit: Q().optional()
  }),
  config: T({
    stockCount: p().optional(),
    /** Sent by the server only when the store has published products (`getPublicConfig`). */
    products: T({
      enabled: Q().optional(),
      showCategories: Q().optional()
    }).optional(),
    stock: K(Pe()).optional(),
    materials: K(Pe()).optional(),
    /** The merchant's About content, when they have written one. Drives the header button. */
    about: T({
      enabled: Q().nullish(),
      heading: l().nullish(),
      body: l().nullish(),
      heroImage: l().nullish()
    }).nullish(),
    options: Pe().optional(),
    pricing: Pe().optional(),
    banding: Pe().optional(),
    finish: Pe().optional(),
    planing: Pe().optional(),
    machining: Pe().optional(),
    bandingPricing: Se(l(), p()).optional(),
    finishPricing: Se(l(), p()).optional(),
    planingPricing: Se(l(), p()).optional(),
    machiningPricing: Se(l(), p()).optional(),
    saw: Pe().optional(),
    shipping: T({
      enabled: Q(),
      originCountry: l().optional(),
      // Where the store ships; empty or absent means anywhere. The checkout's country
      // select reads this — it used to offer the origin alone.
      allowedCountries: K(l()).optional()
    }).optional(),
    stockFilter: T({
      config: pi.optional()
    }).optional(),
    partRules: Pe().optional(),
    customFields: K(Pe()).optional(),
    termsUrl: l().optional(),
    termsContent: l().optional(),
    /** How long a new quote stays open — prefills the staff quote dialog (RM-513). */
    quotes: T({ expiryDays: p().optional() }).optional(),
    tracking: T({
      gaMeasurementId: l().optional(),
      gtmContainerId: l().optional()
    }).optional(),
    /**
     * Cookie consent. Present only when the merchant has switched it on, so an absent section
     * means "do not ask" — the storefront never has to tell "off" from "not configured".
     */
    consent: T({
      enabled: Q(),
      policyUrl: l().optional(),
      /** Google Consent Mode "advanced": load the tags at once with consent denied. */
      advancedConsentMode: Q().optional()
    }).optional(),
    customValidation: T({
      enabled: Q(),
      rules: K(Pe())
    }).optional(),
    importSettings: T({
      grouping: _e(["material", "material-variant", "auto"]).optional(),
      codeRegex: l().optional()
    }).optional()
  }),
  stripe: T({
    enabled: Q(),
    publishableKey: l().optional(),
    currency: l().optional()
  }).optional(),
  invoice: T({
    enabled: Q(),
    terms: l().optional()
  }).optional(),
  customerAccounts: T({
    enabled: Q(),
    requireForCheckout: Q().optional()
  }).optional()
});
function Sy(e) {
  const t = ky.safeParse(e);
  return {
    success: t.success,
    data: t.success ? t.data : void 0,
    error: t.success ? void 0 : t.error
  };
}
function xy(e) {
  const t = Sy(e);
  if (!t.success) {
    const n = t.error?.issues.map((a) => `${a.path.join(".")}: ${a.message}`).join(", ") || "Unknown validation error";
    throw console.error("Invalid checkout data:", JSON.stringify(e, null, 2)), console.error("Validation errors:", n), new Error(`Invalid checkout data: ${n}`);
  }
  return t.data;
}
const Iy = T({
  name: l().trim(),
  price: l().trim().default("0"),
  sku: l().trim().optional(),
  options: Se(l(), K(l()))
}), Py = Se(l(), Iy), Cy = T({
  name: l().trim(),
  // Simple-product SKU, sent alongside `options` (whose key is SKU-or-slug).
  // Lets getExtrasData build a tuple→SKU `codes` entry so the cutlist CSV
  // shows the SKU first — mirroring the per-variation `sku` above. Variable
  // products carry their SKUs on each variation instead.
  sku: l().trim().optional(),
  options: Se(
    l(),
    Xe([l(), K(l())])
  ).optional(),
  variations: Py.optional(),
  price: l().trim().default("0"),
  type: _e(["simple", "variable"]).optional()
}), Nl = Se(l(), Cy);
T({
  env: l().default("production"),
  showDevInfo: Q().default(!1),
  debug: Q().default(!1),
  el: Se(l(), un()).default({}),
  inputType: _e(["manual", "formula"]).default("manual"),
  settings: Se(l(), un()).default({}),
  // Note: HTMLInputElement cannot be validated with Zod, using unknown
  inputs: Se(l(), un()).default({}),
  formatting: Se(l(), un()).default({}),
  product: Se(l(), un()).default({}),
  stock: K(Hn).default([]),
  variations: K(un()).default([]),
  selectedVariation: Se(l(), un()).default({}),
  machiningPricing: Pe().optional(),
  quantityPricing: Q().default(!1),
  extrasData: T({
    banding: Nl,
    finish: Nl
  }).default({
    banding: {},
    finish: {}
  }),
  formulaURL: l().url().optional().or(l().default("")),
  formulaSpec: l().default(""),
  hardwareResult: Se(l(), Pe()).default({}),
  // HardwareResult type from formula.ts
  metadata: Pe().optional()
  // Metadata from optimize/main
});
const Qc = T({
  source: A(_e(["inline", "url"]), {
    label: "Source Type",
    info: "Choose whether to enter the formula specification inline or load it from an external URL",
    order: 1
  }),
  url: A(l().url().optional(), {
    label: "Formula Specification URL",
    placeholder: "https://example.com/formula.json",
    info: "URL to a JSON file containing the formula specification",
    order: 2
  }),
  spec: Pe().optional(),
  // The formula specification object
  // Optional linkage back to a Model Library template. Set when the
  // admin loads a template via "Browse model templates…". Combined with
  // `sourceClean`, this lets the server overlay the LIVE template spec
  // at fetch-time so curator improvements automatically flow into
  // products that haven't been edited since load (snapshot defaults to
  // frozen; live-inheritance is opt-in via `sourceClean`).
  sourceKey: l().optional(),
  // Template version captured at load time. Used by the editor to
  // detect drift ("template advanced to vN, you're on vM").
  sourceVersion: p().int().optional(),
  // True when the spec hasn't been edited since the template was loaded
  // — the server overlay swaps in `template.formula` / `template.assembly`
  // at fetch time. Any explicit spec edit flips this to false so the
  // admin's local changes aren't silently stomped by a curator update.
  sourceClean: Q().optional()
}), eu = T({
  source: A(_e(["inline", "url"]).default("inline"), {
    label: "Source Type",
    info: "Inline JSON or load from a URL",
    order: 1
  }),
  url: A(l().url().optional(), {
    label: "Assembly Specification URL",
    placeholder: "https://example.com/assembly.json",
    info: "URL to a JSON assembly spec",
    order: 2
  }),
  spec: Pe().optional(),
  // The AssemblySpec object (validated at use time)
  // See formulaSpecSchema for the rationale on these three.
  // `sourceKey`/`sourceVersion` link the assembly back to a Model Library
  // template; `sourceClean` flips to false the first time the admin edits
  // the assembly so curator updates stop overlaying.
  sourceKey: l().optional(),
  sourceVersion: p().int().optional(),
  sourceClean: Q().optional()
}), tu = T({
  price: A(p().min(0), {
    label: "Price",
    info: "Fixed price for this product",
    type: "float",
    required: !0,
    order: 1
  }),
  discount: A(p().min(0).max(100).default(0), {
    label: "Discount %",
    info: "Discount percentage (0-100)",
    type: "float",
    order: 2
  }),
  code: A(l().optional(), {
    label: "Code",
    placeholder: "PROD-001",
    info: "Internal material or product code",
    order: 3
  }),
  trackInventory: A(Q().default(!1), {
    label: "Track Inventory",
    info: "Whether to track stock levels",
    type: "checkbox",
    order: 4
  }),
  quantity: A(p().int().min(0).default(0), {
    label: "Quantity",
    info: "Available quantity (if tracking)",
    type: "integer",
    order: 5
  }),
  unlimitedQuantity: A(Q().default(!0), {
    label: "Unlimited Quantity",
    info: "Never runs out of stock",
    type: "checkbox",
    order: 6
  }),
  weight: A(p().min(0).optional(), {
    label: "Weight",
    info: "Weight for shipping calculations (in kg)",
    type: "float",
    order: 7
  }),
  requiresShipping: A(Q().default(!0), {
    label: "Requires Shipping",
    info: "Physical product that needs shipping",
    type: "checkbox",
    order: 8
  })
}), nu = _e(["formula", "simple", "bundle"]), au = T({
  _id: l().optional(),
  // Basic info
  name: A(l().min(1), {
    label: "Product Name",
    placeholder: "Enter product name",
    info: "Name displayed to customers",
    required: !0,
    order: 1
  }),
  slug: A(l().optional(), {
    label: "URL Slug",
    placeholder: "product-name",
    info: "URL-friendly identifier (auto-generated from name if empty)",
    order: 2
  }),
  description: A(l().optional(), {
    label: "Description",
    placeholder: "Full product description...",
    info: "Detailed product description",
    type: "textarea",
    order: 3
  }),
  shortDescription: A(l().optional(), {
    label: "Short Description",
    placeholder: "Brief summary...",
    info: "Short summary shown in product cards",
    order: 4
  }),
  // Categorization
  category: A(l().optional(), {
    label: "Category",
    info: "Product category for filtering",
    type: "select",
    order: 5
  }),
  tags: A(K(l()).default([]), {
    label: "Tags",
    info: "Tags for search and filtering",
    order: 6
  }),
  // Media
  imageUrl: A(l().url().optional(), {
    label: "Product Image",
    placeholder: "https://example.com/image.jpg",
    info: "Main product image URL",
    order: 7
  }),
  images: A(K(l()).default([]), {
    label: "Gallery Images",
    info: "Additional product images",
    order: 8
  }),
  // Pricing (applies to all product types as base/display price)
  cost: A(p().min(0).default(0), {
    label: "Base Price",
    info: "Base price for this product (used for display and catalog)",
    type: "float",
    order: 9
  }),
  discount: A(p().min(0).max(100).default(0), {
    label: "Discount %",
    info: "Discount percentage (0-100)",
    type: "float",
    order: 10
  }),
  // Product type
  type: A(nu, {
    label: "Product Type",
    info: "Type of product: formula (calculated), simple (fixed price), or bundle",
    type: "select",
    required: !0,
    order: 11
  }),
  // Type-specific config
  formulaSpec: Qc.optional(),
  // Optional 3D layout — paired with formula products to drive the
  // ProductVisualiser preview on the storefront.
  assemblySpec: eu.optional(),
  simpleConfig: tu.optional(),
  // Visibility & Status
  published: A(Q().default(!1), {
    label: "Published",
    info: "Whether this product is visible",
    type: "checkbox",
    order: 12
  }),
  featured: A(Q().default(!1), {
    label: "Featured",
    info: "Highlight in catalog",
    type: "checkbox",
    order: 14
  }),
  displayOrder: A(p().int().default(0), {
    label: "Display Order",
    info: "Manual ordering (lower numbers appear first)",
    type: "integer",
    order: 15
  }),
  // Top-level material groups — lifted out of formulaSpec.spec so URL-
  // based formulas (which can't carry our extension on the remote JSON)
  // can still have customer-pickable materials. Inline-spec products may
  // also use this location (preferred); legacy data nested under
  // formulaSpec.spec.materialGroups continues to be readable client-side.
  // Shape mirrors the `MaterialGroup` interface from FormulaCalculator.
  materialGroups: Se(l(), Pe()).optional(),
  // Timestamps (read-only)
  createdAt: es().optional(),
  updatedAt: es().optional()
}), iu = T({
  _id: l().optional(),
  name: A(l().min(1), {
    label: "Category Name",
    placeholder: "Enter category name",
    info: "Name displayed to customers",
    required: !0,
    order: 1
  }),
  slug: A(l().optional(), {
    label: "URL Slug",
    placeholder: "category-name",
    info: "URL-friendly identifier (auto-generated from name if empty)",
    order: 2
  }),
  description: A(l().optional(), {
    label: "Description",
    placeholder: "Category description...",
    info: "Brief description of this category",
    type: "textarea",
    order: 3
  }),
  imageUrl: A(l().url().optional(), {
    label: "Category Image",
    placeholder: "https://example.com/image.jpg",
    info: "Image representing this category",
    order: 4
  }),
  displayOrder: A(p().int().default(0), {
    label: "Display Order",
    info: "Manual ordering (lower numbers appear first)",
    type: "integer",
    order: 5
  }),
  published: A(Q().default(!0), {
    label: "Published",
    info: "Whether this category is visible",
    type: "checkbox",
    order: 6
  }),
  // Timestamps (read-only)
  createdAt: es().optional(),
  updatedAt: es().optional()
});
au.omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
au.partial().omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
T({
  name: l().min(1, "Name is required").optional(),
  slug: l().optional(),
  description: l().optional(),
  shortDescription: l().optional(),
  category: l().optional(),
  tags: K(l()).optional(),
  imageUrl: l().optional(),
  cost: p().min(0, "Cost cannot be negative").optional(),
  discount: p().min(0).max(100).optional(),
  type: nu.optional(),
  formulaSpec: Qc.partial().optional(),
  assemblySpec: eu.partial().optional(),
  simpleConfig: tu.partial().optional(),
  published: Q().optional(),
  featured: Q().optional(),
  displayOrder: p().int().optional()
});
iu.omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
iu.partial().omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
const Ly = uc("saw-constraint");
function Ty(e) {
  return e && lm(e, Ly);
}
const Ey = ["L", "S"], Ay = {
  // Biesse Str emitter — `server/api/machines/biesse/emitter.ts`
  // (`generatePatternString`). NESTED COLUMN SUBDIVISION is emitted now:
  // `generatePatternString` became a recursive guillotine-tree emit (X-Y-X-Y-…
  // arbitrary depth) and the emit→parse round-trip is exact (ROUNDTRIP-HANDOFF.md
  // ✅ RESOLVED 2026-06-02; LJ-4929d190 223/223 parts + positions, emitter.test
  // invariant #11) — so `nestedColumnSubdivision` is no longer declared a limitation.
  //
  // HEAD CUTS: H(X) emitted; enabled. The big-job regression was head cuts CHAINING
  // down the far-side unbounded — createSegment RESETS phase to 0 on head-cut parents
  // (guillotine.ts ~2046), so the phase never grows and no maxPhase cap ever fired →
  // runaway recursion / stack-overflow risk on big jobs. Fixed by restricting head
  // cuts to PHASE 0 only (isHeadCutCandidate): one board-level split, body guillotined
  // normally, matching the reference corpus (788 single H(X) per pattern).
  "biesse-xml": {},
  // Mayer .may emitter — `server/api/machines/mayer/emitter.ts`. BOTH frames since RM-293:
  // MA300 declares a strip HEIGHT with piece records laid along X inside it (MA310 / MA320
  // column / MA330 level / MA360 sub-piece, per the decompiled PC7000 ladder — memory
  // `mayer-may-nesting-spec-recovered`), and MA400 is the same ladder as a CROSS strip — the
  // board transposed (`QuerstreifenHauptPlan`), written by `createMayerMay` when rows would
  // exceed the saw's turn cap (`mayerBoardTurnsBestFrame`). Until 2026-09-16 this entry
  // declared `stripFrames: ['L']` (checked 2026-09-05 against the row-only emitter); it is
  // dropped because the frame is now free AND because the nested-column heuristic that read
  // it is not this format's column rule at all — see `formatsJudgeTheirOwnColumns`.
  //
  // COLUMN OVERHANG: the file carries no coordinates — the PC7000 advances the strip cursor by
  // the MA320 column opener's width only, so any piece stacked in that column wider than its
  // opener lands over the next column (`mayerColumnWidthViolations`, the layout-side twin of
  // the parser's `findColumnWidthViolations`). Model: `FORMAT_COLUMN_MODELS['mayer-may']`.
  "mayer-may": { columnOverhang: !1 }
};
function Oy(e) {
  let t;
  for (const n of e.formats ?? []) {
    const a = Ay[n];
    if (a) {
      for (const i of Object.keys(a))
        i !== "stripFrames" && a[i] === !1 && ((t ??= {})[i] = !1);
      if (a.stripFrames) {
        const i = t?.stripFrames ?? Ey;
        (t ??= {}).stripFrames = i.filter((s) => a.stripFrames.includes(s));
      }
    }
  }
  return e.emitterDefaults?.["homag-cadmatic"]?.dialect === "cad5" && ((t ??= {}).headCuts = !1), t;
}
function su(e) {
  const t = Ty(e.constraints), n = Oy(e);
  if (!n) return t;
  const a = { ...t ?? {} };
  return n.headCuts === !1 && (a.supportsHeadCuts = !1), n.nestedColumnSubdivision === !1 && (a.supportsNestedColumnSubdivision = !1), n.columnOverhang === !1 && (a.supportsColumnOverhang = !1), n.stripGap === !1 && (a.maxStripGap = Math.min(a.maxStripGap ?? 1 / 0, 0)), n.partGap === !1 && (a.maxPartGap = Math.min(a.maxPartGap ?? 1 / 0, 0)), a;
}
const Bi = _e(["up", "floor", "nearest"]), My = T({
  /** `measured` = read off the control (simulator + decompile); `unknown` = never measured. */
  status: _e(["measured", "unknown"]),
  /** The control and machine the measurement applies to. */
  control: l().optional(),
  /** Decimal places the control honours EXACTLY in a file in its native unit; absent when unknown. */
  writtenDecimals: p().int().min(0).max(6).optional(),
  /** How each written field rounds to that precision. */
  rounding: T({
    stripWidth: Bi,
    levelExtent: Bi,
    part: Bi,
    rest: Bi
  }).optional(),
  /**
   * Below this, two written sizes are the same size to the control — the tolerance every comparison
   * of written sizes uses (the control's own cut-chain eps).
   */
  comparisonTolerance: p().positive().optional(),
  /** What changes with the file's unit flag (never with the job, which has no unit). */
  unitFlag: l().optional(),
  /** The control's own internal tolerances, which no written precision can beat. */
  internalTolerances: K(T({
    name: l(),
    value: p(),
    effect: l(),
    dependsOn: l().optional(),
    evidence: l()
  })).default([]),
  /** Where every value above came from. */
  evidence: K(l()).default([]),
  notes: l().optional()
}), Fy = {
  "mayer-may": {
    status: "measured",
    control: "Erler PC7000 (Otto Mayer PS80P)",
    // mm plans: every size is a full double from parse to the PLC; the PLC holds a measure as a
    // float32, which keeps 3 decimals on a board up to 4096 and loses the 4th (2790.1234 → 2790.12329).
    writtenDecimals: 3,
    rounding: { stripWidth: "up", levelExtent: "up", part: "nearest", rest: "floor" },
    comparisonTolerance: 0.05,
    unitFlag: "An inch-flagged file (MA000 unit `I`) is converted on READ: every size × 25.4, formatted to 2 decimals and re-parsed (Erler.Shared.Common ConversionExtensionMethods.ToMM; FileDataService.cs:104-111 for MA010) — exact only where the inch value is a whole hundredth of a mm, else rounded to the nearest 0.01 mm, possibly down. SmartCut writes the job's own numbers (MA000 `MM` by default) and converts nothing.",
    internalTolerances: [
      { name: "CanStack", value: 0.1, effect: "two turned plans stack (are cut together) when their plates differ by ≤ 0.1 and their parts by < 0.1 — sub-0.1 differences between otherwise identical plans are not honoured (simulator: 440.7 and 440.75 merged, both cut at 440.75)", dependsOn: "StripeStacking (true on the PS80P)", evidence: "PlanProcessModelService.cs:2031-2079, :880; precision probe stack-0.05" },
      { name: "full-length strip", value: 0.1, effect: "a single-part strip within 0.1 of the plate length counts as full length", evidence: "PlanProcessWorkflow.cs:701, :819" },
      { name: "Checkmeasures", value: 0.01, effect: "rounds the first cut to 2 decimals and compares with −kerf + 0.05; not on the PS80P's path (normalRestHinten)", evidence: "PlanProcessWorkflow.cs:1600, :1630" }
    ],
    evidence: [
      "ParseParts.cs:3025-3034 (Parsedouble: double.TryParse InvariantCulture; inch plans Convert(2))",
      "PlanProcessCuttingWorkflow.cs:264-279 (DoCutItem sends the double measure unrounded)",
      "svc-PC7000.exe-2024-04-04.log:1648 (PLC readback 1210.574951171875 = float32(1210.575))",
      "RM-482 precision probe, 2026-10-01: 11 files at 1/2/3/4/6 decimals + inch, PS80P Settings.xml + MachineConfig, kerf 4.4 — every parsed size and cut measure equals the written value (scratchpad rm482/precision)"
    ],
    notes: "Ardis writes one decimal (DecDimension = 1) — its driver setting, not a limit of the control."
  },
  "biesse-xml": { status: "unknown", notes: "Our emitter writes kerfs with 2 decimals; what OSI / the Selco control honours has not been measured." },
  ptx: { status: "unknown", notes: "Our emitter writes sizes with 1 decimal; what MagiCut / the Homag control honours has not been measured." },
  "homag-cadmatic": { status: "unknown", notes: "Our emitter writes minimal decimals (≤ 2); what CADmatic honours has not been measured." }
}, Ny = Object.fromEntries(
  Object.entries(Fy).map(([e, t]) => [e, My.parse(t)])
);
function _y(e) {
  const t = Ny[e];
  if (!t || t.status !== "measured" || t.writtenDecimals === void 0 || t.comparisonTolerance === void 0)
    throw new Error(`saw spec: format '${e}' has no measured written precision`);
  return t;
}
const ft = 1, Dy = 0.5;
function In(e) {
  return e.l;
}
function Pt(e) {
  return e.w;
}
function hn(e) {
  return Math.round(e * ls) / ls;
}
const ou = _y("mayer-may"), ls = 10 ** ou.writtenDecimals, ru = ou.comparisonTolerance;
function nr(e) {
  return Math.ceil(e * ls - 1e-6) / ls;
}
function ar(e) {
  const t = Math.max(...e.map((n) => (n.y || 0) + Pt(n))) - Math.min(...e.map((n) => n.y || 0));
  return nr(t);
}
function Yi(e, t) {
  if (!t.length) return [];
  const n = (r) => r.y || 0, a = (r) => (r.y || 0) + Pt(r), i = (r, c) => n(r) < c - ft && a(r) > c + ft, s = e.filter(
    (r) => r.dimension === "l" && !r.isTrim && !t.some((c) => i(c, r.y1))
  );
  return lu([...s.map((r) => r.y1), ...t.map(n)], t);
}
function lu(e, t) {
  if (!t.length) return [];
  const n = (b) => b.y || 0, a = (b) => (b.y || 0) + Pt(b), i = (b, P) => n(b) < P - ft && a(b) > P + ft, s = Math.min(...t.map(n)), r = Math.max(...t.map(a)), c = [...new Set(e)].filter((b) => b > s + ft && b < r - ft && !t.some((P) => i(P, b))).sort((b, P) => b - P), d = (b, P) => t.some((v) => n(v) >= b - ft && a(v) <= P + ft), f = [];
  let h = s;
  for (const b of c)
    b > h + ft && d(h, b) && (f.push({ yBottom: h, yTop: b }), h = b);
  return r > h + ft && f.push({ yBottom: h, yTop: r }), f.length ? f : [{ yBottom: s, yTop: r }];
}
function ir(e, t) {
  return t.filter((n) => {
    const a = n.y || 0, i = a + Pt(n);
    return a >= e.yBottom - ft && i <= e.yTop + ft;
  });
}
function Ra(e, t) {
  return Vy(e, t === "x" ? Ry : $y);
}
const Ry = {
  along: (e) => e.x || 0,
  alongExtent: In,
  cross: (e) => e.y || 0,
  crossExtent: Pt,
  tolerance: ft
}, $y = {
  along: (e) => e.y || 0,
  alongExtent: Pt,
  cross: (e) => e.x || 0,
  crossExtent: In,
  tolerance: ft
};
function Vy(e, t) {
  const n = [...e].sort((r, c) => t.along(r) - t.along(c)), a = [];
  let i = [], s = -1 / 0;
  for (const r of n)
    i.length && t.along(r) >= s - t.tolerance && (a.push(i), i = []), i.push(r), s = Math.max(s, t.along(r) + t.alongExtent(r));
  return i.length && a.push(i), a;
}
function di(e) {
  return e.length === 1 || Ra(e, "x").every((t) => t.length === 1);
}
function $a(e, t = 0) {
  return e.reduce((n, a) => n + hn(In(a)), 0) + t * Math.max(0, e.length - 1);
}
const By = (e) => Math.max(...e.map((t) => (t.x || 0) + In(t))) - Math.min(...e.map((t) => t.x || 0)), qy = (e) => Math.max(...e.map((t) => (t.y || 0) + Pt(t))) - Math.min(...e.map((t) => t.y || 0));
function Uy(e, t, n) {
  const a = nr(By(e)), i = [...e].sort((c, d) => Pt(d) - Pt(c) || In(d) - In(c)), s = [];
  for (const c of i) {
    const d = hn(In(c)), f = s.find((h) => h.width + t + d <= a + ft);
    f ? (f.pieces.push(c), f.width += t + d) : s.push({ pieces: [c], width: d });
  }
  return s.reduce((c, d) => c + hn(Pt(d.pieces[0])), 0) + t * (s.length - 1) > n + ft ? null : s.map((c) => c.pieces);
}
function jy(e, t) {
  const n = Ra(e, "x"), a = n.filter((b) => b.length > 1);
  if (a.length > 1) return null;
  const i = n.filter((b) => b.length === 1).map((b) => b[0]);
  if (!a.length) return { row: i, stack: [], unsafe: !1 };
  const s = Ra(a[0], "y");
  if (!s.every(di)) return null;
  const r = s.map(cu).sort((b, P) => $a(P, t) - $a(b, t)), [c, ...d] = r, f = (b) => hn(Pt(b[0])), h = Math.max(0, ...i.map((b) => hn(Pt(b))));
  return { row: [...c, ...i], stack: d, unsafe: h > f(c) + Dy };
}
const cu = (e) => [...e].sort((t, n) => Pt(n) - Pt(t)), qi = (e) => ({ row: di(e) ? cu(e) : e, stack: [], unsafe: !1 });
function Wy(e, t = 0, n = 1 / 0) {
  const a = [];
  for (const h of e) {
    if (di(h)) {
      a.push(qi(h));
      continue;
    }
    const b = jy(h, t);
    if (b) {
      a.push(b);
      continue;
    }
    const P = e.filter((G) => G !== h), v = n - P.reduce((G, le) => G + nr(qy(le)) + t, 0), R = Uy(h, t, v);
    a.push(...R ? R.map(qi) : [qi(h)]);
  }
  const i = (h) => h.stack.length ? 1 : di(h.row) ? 0 : 2;
  let s = -1;
  for (let h = 0; h < a.length; h++) {
    const b = a[h];
    if (s < 0) {
      s = h;
      continue;
    }
    const P = a[s], v = i(b) - i(P);
    if (v > 0) continue;
    const R = $a(b.row, t) - $a(P.row, t);
    (v < 0 || R > 0 || R === 0 && b.row.length === 1 && P.row.length > 1) && (s = h);
  }
  s < 0 && (s = 0);
  const r = a[s], c = r.row, d = a.filter((h, b) => b !== s), f = [
    ...r.stack.map(qi),
    ...d.filter((h) => !h.unsafe),
    ...d.filter((h) => h.unsafe)
  ];
  return { opener: c[0], openerLevel: c, rest: f, openerUnsafe: r.unsafe, kerf: t };
}
function uu(e) {
  const { kerf: t } = e, n = $a(e.openerLevel, t), a = (r) => !r.stack.length && !di(r.row), i = (r) => {
    const c = Ra(r.row, "x").filter((f) => f.length > 1);
    return { piece: c[1]?.[0] ?? c[0][0], openerWidth: n, levelWidth: $a(r.row, t), reason: `level has ${c.length} stacked sub-columns side by side — the .may ladder (MA340/MA330 + MA360) can write at most one` };
  };
  if (a({ row: e.openerLevel, stack: [] })) return i({ row: e.openerLevel });
  const s = e.rest.find(a);
  if (s) return i(s);
  if (e.openerUnsafe && e.rest.length) {
    const r = e.openerLevel.slice(1).reduce((c, d) => Pt(d) > Pt(c) ? d : c, e.openerLevel[0]);
    return { piece: r, openerWidth: n, levelWidth: hn(In(r)), reason: `'${r.name || r.id}' is deeper than the opener of its level and a level is written after it — the saw cuts it short at the opener's depth` };
  }
  for (const [r, c] of e.rest.entries())
    if (c.unsafe && (c.stack.length > 0 || r < e.rest.length - 1)) {
      const d = c.row.slice(1).reduce((f, h) => Pt(h) > Pt(f) ? h : f);
      return { piece: d, openerWidth: n, levelWidth: hn(In(d)), reason: `'${d.name || d.id}' is deeper than the opener of its level and a level is written after it — the saw cuts it short at the opener's depth` };
    }
  for (const r of e.rest) {
    let c = 0;
    for (const [d, f] of r.row.entries())
      if (c += (d > 0 ? t : 0) + hn(In(f)), c > n + ru) return { piece: f, openerWidth: n, levelWidth: c };
  }
  return null;
}
function du(e, t, n = 0) {
  return Ra(e, "x").map((a) => {
    const i = Ra(a, "y"), s = i[0], r = i.length === 1 && s.length === 1 && Math.abs(Pt(s[0]) - t) <= ft, c = Wy(i, n, t);
    return { levels: i, fullHeight: r, order: c, overWide: !r && uu(c) !== null };
  });
}
function Hy(e) {
  return [...e.filter((t) => !t.overWide), ...e.filter((t) => t.overWide)];
}
function cs(e, t, n, a) {
  const i = Hy(du(e, t, n));
  if (!i.length) return 0;
  const s = (f) => hn(In(f)), r = (f) => hn(Pt(f));
  if (i.length === 1 && i[0].fullHeight && s(i[0].levels[0][0]) === hn(a)) return 0;
  let c = 0;
  for (const f of i) {
    if (c = Math.max(c, 1), f.fullHeight) {
      r(f.levels[0][0]) < t && (c = Math.max(c, 2));
      continue;
    }
    const { openerLevel: h, rest: b } = f.order, P = h[0];
    r(P) < t && (c = Math.max(c, 2)), h.length > 1 && (c = Math.max(c, 3)), d(h) && (c = Math.max(c, 4));
    const v = s(P);
    for (const R of b)
      for (const G of [R.row, ...R.stack])
        c = Math.max(c, 2), (G.length > 1 || s(G[0]) < v) && (c = Math.max(c, 3)), d(G) && (c = Math.max(c, 4));
  }
  return c;
  function d(f) {
    return f.length > 1 && f.slice(1).some((h) => Ky(h, f[0]));
  }
}
const Gy = ru;
function Ky(e, t) {
  return hn(Pt(e)) < hn(Pt(t)) - Gy;
}
function fu(e, t, n, a) {
  let i = 0;
  for (const { shapes: s, stripHeight: r } of Co(e, t))
    i = Math.max(i, cs(s, r, n, a));
  return i;
}
function Co(e, t) {
  const n = [];
  for (const a of Yi(t, e)) {
    const i = ir(a, e);
    if (!i.length) continue;
    const s = ar(i);
    s <= 0 || n.push({ strip: a, shapes: i, stripHeight: s });
  }
  return n;
}
function us(e) {
  return e.map((t) => ({ id: t.id, name: t.name, x: t.y || 0, y: t.x || 0, l: t.w, w: t.l, added: !0 }));
}
function zy(e, t, n, a, i, s) {
  const r = (h, b) => ({
    turns: b,
    frame: h,
    strips: h === "cross" ? Yi([], us(e)) : Yi(t, e)
  }), c = us(e), d = Zy(e, t, n, a, i, s), f = Xy(e, t);
  if (f) {
    const h = lu(f, c);
    let b = 0;
    for (const R of h) {
      const G = ir(R, c);
      b = Math.max(b, cs(G, ar(G), n, i));
    }
    const P = !s || s <= 0 || b <= s, v = b <= d.turns || b <= sr;
    if (P && v && _l(h, c, n)) return { turns: b, frame: "cross", strips: h };
  }
  return d.frame === "cross" && !_l(Yi([], c), c, n) ? r("rows", fu(e, t, n, a)) : r(d.frame, d.turns);
}
const sr = 4, pu = 3;
function _l(e, t, n) {
  for (const a of e) {
    const i = ir(a, t);
    if (!i.length) continue;
    if (du(i, ar(i), n).some((r) => !r.fullHeight && (r.order.openerLevel.length > 1 || uu(r.order)?.reason !== void 0))) return !1;
  }
  return !0;
}
function Xy(e, t) {
  if (!e.length) return null;
  const n = Math.min(...e.map((c) => c.y || 0)), a = Math.max(...e.map((c) => (c.y || 0) + Pt(c))), i = t.filter((c) => !c.isTrim), s = i.filter((c) => Math.abs(c.y1 - c.y2) <= ft && Math.abs(c.x1 - c.x2) > ft), r = i.filter((c) => Math.abs(c.x1 - c.x2) <= ft && Math.abs(c.y1 - c.y2) > ft).filter((c) => Math.min(c.y1, c.y2) <= n + ft && Math.max(c.y1, c.y2) >= a - ft).filter((c) => !e.some((d) => (d.x || 0) < c.x1 - ft && (d.x || 0) + In(d) > c.x1 + ft)).filter((c) => !s.some((d) => Math.min(d.x1, d.x2) < c.x1 - ft && Math.max(d.x1, d.x2) > c.x1 + ft)).map((c) => c.x1);
  return r.length ? r : null;
}
function Zy(e, t, n, a, i, s) {
  const r = Co(e, t);
  let c = 0;
  for (const { shapes: h, stripHeight: b } of r)
    c = Math.max(c, cs(h, b, n, a));
  const d = c;
  if (r.length > 1) {
    const h = us(e), b = Co(h, []);
    if (b.length < r.length) {
      let P = 0;
      for (const { shapes: v, stripHeight: R } of b)
        P = Math.max(P, cs(v, R, n, i));
      if (P === d) return { turns: d, frame: "cross" };
    }
  }
  if (!s || s <= 0 || d <= s) return { turns: d, frame: "rows" };
  const f = fu(us(e), [], n, i);
  return f < d ? { turns: f, frame: "cross" } : { turns: d, frame: "rows" };
}
function Jy(e) {
  return Yy(e?.saw?.guillotineOptions?.maxPhase);
}
function Yy(e) {
  return typeof e == "number" && e > 0 ? Math.min(e, sr) : pu;
}
const Qy = {
  // The count of the file the emitter writes: rows (MA300) or, when strictly cheaper, cross
  // strips (MA400) — `createMayerMay` makes the same choice from the same function.
  "mayer-may": { name: "mayer", boardTurns: (e, t, n, a, i, s) => zy(e, t, n, a, i, s).turns, turnCapOf: Jy }
};
function ew(e) {
  for (const t of e ?? []) {
    const n = Qy[t];
    if (n) return n;
  }
  return null;
}
function tw(e) {
  const t = su(e);
  if (!t) return;
  const n = {}, a = {};
  t.supportsHeadCuts === !1 && (a.allowHeadCuts = !1, n.plugins = { ...n.plugins ?? {}, headcuts: { enabled: !1 } }), t.supportsNestedColumnSubdivision === !1 && (a.stripShapes = { ...a.stripShapes ?? {}, allocation: !1 }, a.allowHeadCuts = !1, n.plugins = { ...n.plugins ?? {}, headcuts: { enabled: !1 } }), typeof t.maxPiecesPerStrip == "number" && (a.maxPiecesPerStrip = t.maxPiecesPerStrip), t.supportsSkippingCuts === !1 && (a.allowSkippingCuts = !1), t.supportsMixedRotationInStrip === !1 && (a.allowMixedRotationInStrip = !1), t.supportsColumnOverhang === !1 && (a.allowColumnOverhang = !1), t.exactColumnMembers === !0 && (a.columnMembersExactWidth = !0);
  const i = ew(e.formats);
  return i && (a.controlTurnModel = i.name), typeof t.minLastCutDimension == "number" && t.minLastCutDimension > 0 && (a.minLastCutRemainder = t.minLastCutDimension), typeof t.minLastStripWidth == "number" && t.minLastStripWidth > 0 && (a.minLastStripWidth = t.minLastStripWidth), typeof t.maxStripWidth == "number" && (a.verticalErgonomics = !0), Object.keys(a).length && (n.guillotine = a), Object.keys(n).length ? n : void 0;
}
const nw = {
  selco: "biesse",
  // Selco is Biesse's beam-saw brand; the profiles are registered under Biesse
  // Felder Group owns Otto Mayer, and the PC7000 control itself is dual-badged: its
  // BrandingType enum is exactly { Mayer, Felder } (extracted from the decompiled
  // Erler.Shared.Common on the rig, 2026-09-07). A Felder-badged machine running the same
  // control must resolve the same profile.
  felder: "mayer"
};
function aw(e) {
  const t = e.trim().toLowerCase();
  return nw[t] ?? t;
}
const Lo = {
  "homag-ptx": {
    // PTX (Homag) is the most refined post-processor in the codebase
    // — it has external validation against MagiCut (Homag's own software)
    // via `utilities/saw-reference/validate-ptx.ts` and the optibox
    // bridge, so we know the format round-trips cleanly across the
    // full PatternSpec corpus. Use this profile as the reference
    // shape for new saw profiles.
    //
    // Emitter: `server/api/machines/ptx/emitter.ts` `createPtx`.
    // Conditional emission: only fires when `saw.cutType === 'beam'`.
    id: "homag-ptx",
    name: "Homag (PTX)",
    vendor: "Homag",
    formats: ["ptx"],
    productionSaw: !0,
    // offered on /v3/saws when ptx is in-production
    // The MagiCut parameter sets a PTX job is cut under. These are LIBRARY
    // LOOKUPS: MagiCut resolves each name against its own installed `.prm` /
    // `.spm`, and an unrecognised name is not rejected — it CREATES the set,
    // named after the job's batch code, so every import of an unknown name
    // leaves a new pair behind (34 `.prm` + 30 `.spm` accumulated on the rig
    // that way). `Basic` + `01 Homag` are the sets our reference MagiCut V12
    // install ships, which is what makes this profile the reference shape.
    //
    // ⚠ A CUSTOMER'S library will differ. Declare their own set names on their
    // profile — leaving these inherited means their MagiCut grows a parameter
    // set per import, exactly as ours did.
    emitterDefaults: { ptx: { optParam: "Basic", sawParam: "01 Homag" } },
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      // PTX emitter requires beam — see exports.ts:204 gate
      cutPreference: "l",
      // SOURCE: `SPMAXBOOK,60.0` in a customer's own `HPP300.spm`
      // (docs/post-processors/magicut/test-files/HPP300.spm:14) — the only real Homag saw file the
      // repo holds, and the key `server/api/machines/ptx/machine-settings.ts` already reads onto
      // `saw.stackHeight`; `_infra/vendor-settings-map.ts` records "The shipped profile guesses 100."
      // Was 100 (an estimate). ⚠ This TIGHTENS the book for every Homag PTX customer — three 18mm
      // sheets rather than five (`stackDepthCapFor` = ⌊60 ÷ t⌋). A customer whose machine books higher
      // should carry their own figure, derived from their `.spm` with `machine-settings.ts`.
      stackHeight: 60,
      bladeWidth: 4,
      guillotineOptions: void 0,
      // use shared defaults
      efficiencyOptions: void 0,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    // PTX round-trips the full corpus via MagiCut. The one real machine
    // limit we model is the Homag Sawteq bed envelope — a non-`max*` machine
    // fact consumed by `saws/is-layout-safe.ts` + the geometry oracle (NOT a
    // matcher veto). PTX itself accepts head-cuts + mixed-rotation
    // (corpus-validated), so no `supports*` limits are declared.
    constraints: {
      // ⚠ ESTIMATE, and MEASURED WRONG on the first real machine we saw. A customer's
      // `HPP300.spm` declares `SPSAWWIDTH,3800` + `SPBEDDEPTH,3750.0` — 3800×3750, not
      // 4300×2250, and its `SPMAXBOOK,60.0` contradicts this profile's stackHeight of
      // 100 as well. Left as-is because this profile is generic "Homag (PTX)" and
      // changing it would move every Homag customer's envelope; a per-machine profile
      // is the fix. `server/api/machines/ptx/machine-settings.ts` reads all of this
      // out of a customer's own `.prm`/`.spm` pair — use it rather than estimating again.
      bedSize: { l: 4300, w: 2250 },
      // [] documented Homag Sawteq default — verify l×w against the deployed model
      notes: "Homag Sawteq bed envelope; the only known hard limit. PTX otherwise round-trips the full corpus via MagiCut (head-cuts + mixed-rotation included). Bed + book height are ESTIMATES — a real HPP300 declares 3800×3750 and a 60 book; derive per-machine values with server/api/machines/ptx/machine-settings.ts."
    }
  },
  "biesse-optiplanner": {
    id: "biesse-optiplanner",
    name: "Biesse (Optiplanner XML)",
    vendor: "Biesse",
    formats: ["biesse-xml"],
    productionSaw: !0,
    // offered on /v3/saws when biesse-xml is in-production
    emitterDefaults: { "biesse-xml": { precision: 2 } },
    // decimal places in the CutList XML
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      // `flex` lets the optimiser pick the long-/short-cut-first direction
      // per board (Biesse itself uses a mix: ~43% mixed, 9% short-first on
      // the 2083-job corpus, so pure `l` mis-serves over half of jobs).
      // Measured on the 202 TimberCity underperformers (preset max): flex
      // 2616 boards vs `l` 2665 (−49) at no calc-time penalty. The S-pattern
      // emitter now serialises short-cut-first layouts faithfully, so these
      // w-direction wins are deliverable. flex still loses a handful of big
      // jobs to pure-`l` (per-board-greedy direction selection isn't globally
      // optimal); that residual is being addressed at the optimiser level
      // (whole-job direction comparison) rather than reverted here.
      cutPreference: "flex",
      // SOURCE: `MaxBook='60.00'` on the `SimulParam` row of a real Optiplanning machine export —
      // `docs/post-processors/optiplanning/test-files/machine-params-sektor450.xml:31`
      // (`ModelName='SEKTOR 450'`). Two decimals, like every other dimension on that row, so it is
      // a HEIGHT; the count on the same file is `NumBook`. Was 100 (an estimate).
      stackHeight: 60,
      // Optimik host's TCut parameter set ships at 4.8mm kerf; this
      // is the panel-saw default that matches our reference rig.
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    // Soft default: run Biesse jobs at thoroughness 1 ("balanced"). The retry
    // pipeline's packing passes (multi-strip fill/aspect) close a MEASURED −29
    // boards (14% of the gap to Biesse Optiplanner) on the 202-job TimberCity
    // corpus with ZERO regressions — 50/202 jobs reach Biesse's board count (up
    // from 32) — at ~1.5× calc time. The knee is here: thoroughness 2/3 used
    // MORE boards (and head cuts were net-negative), so 1 is optimal. Soft — an
    // explicit user/org `experimental.thoroughness` still wins (merged on top in
    // getConfig, Layer 2 over this Layer-1 preference).
    preferences: {
      experimental: {
        thoroughness: 1
      }
    },
    constraints: {
      // NO turn cap (Jon, 2026-10-06: "1 - do it"). The 3 this profile carried was a guess, never a
      // machine limit: the Str emitter writes any depth (EMITTER_CAPABILITIES 'biesse-xml'), and
      // OptiPlanning's own TimberCity plans reach 4 turns on 113 of 2083 jobs (corpus
      // optiplanning-timbercity-2083 meta.jsonl; its MaxStages→turns mapping is unproven). A cap a
      // customer or request states still binds; with none the job is uncapped, so MAX runs (RM-458).
      // SAW / FORMAT truth: the Biesse machine cuts head cuts AND the Str
      // format encodes H + nested column subdivisions — so both are `true`
      // here. The limitation is in OUR emitter, not the saw: the current Str
      // emitter (server/api/machines/biesse/emitter.ts generatePatternString)
      // downgrades H→L and flattens nested subdivisions (the
      // `prod-cabinet-run` case). That emitter limit is declared once in
      // saws/emitter-capabilities.ts (biesse-xml) and folded in by
      // effectiveConstraints(), which the optimiser, matcher and pre-emit
      // validators all enforce — so head cuts + nested subdivisions stay
      // disabled in practice until the emitter gains them, at which point
      // flipping ONE emitter-capabilities entry re-enables both coherently.
      supportsNestedColumnSubdivision: !0,
      supportsHeadCuts: !0,
      notes: "Saw + Str format support H + nested cuts; the limit is our emitter, which does not serialise them yet. Emitter capability is declared in saws/emitter-capabilities.ts (biesse-xml); see also server/api/machines/biesse/emitter.ts generatePatternString."
    },
    // `guillotine.allowHeadCuts: false` is still derived automatically — but
    // from the EFFECTIVE head-cut constraint (saw `true` AND emitter `false`
    // → effective `false`) inside applySawProfileConstraints, not from a raw
    // saw `false`. No separate `preferences` entry needed.
    // Selco saw models whose OSI 3.05 saw-config accepted our emitted XML
    // during the 2026-05-27 auto-import oracle verification (Pattern Chk
    // gate). These are the WN*.XML config slots on `windows-re-11`.
    // Model codes match the on-disk filenames at
    // C:\Biesse\Osi\Export\WN*.XML; bed-size suffix indicates the saw
    // bed dimensions in mm.
    testedModels: [
      { code: "WN6XX_3200", name: "Selco WN6XX, 3200mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX_3800X3200", name: "Selco WN6XX, 3800×3200mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX_3800X3800", name: "Selco WN6XX, 3800×3800mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX_4500", name: "Selco WN6XX, 4500mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX_5900", name: "Selco WN6XX, 5900mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX7XX_3800", name: "Selco WN6XX/WN7XX, 3800mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX7XX_4500", name: "Selco WN6XX/WN7XX, 4500mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XX7XX_5900", name: "Selco WN6XX/WN7XX, 5900mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XXTP_3200", name: "Selco WN6XX TP, 3200mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XXTP_3800X3200", name: "Selco WN6XX TP, 3800×3200mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XXTP_3800X3800", name: "Selco WN6XX TP, 3800×3800mm bed", lastVerified: "2026-05-27" },
      { code: "WN6XXTP_4500", name: "Selco WN6XX TP, 4500mm bed", lastVerified: "2026-05-27" },
      { code: "WN7XX_3800", name: "Selco WN7XX, 3800mm bed", lastVerified: "2026-05-27" },
      { code: "WN7XX_4500", name: "Selco WN7XX, 4500mm bed", lastVerified: "2026-05-27" },
      { code: "WN7XX_5900", name: "Selco WN7XX, 5900mm bed", lastVerified: "2026-05-27" }
    ]
  },
  "mayer-may": {
    id: "mayer-may",
    name: "Mayer (.may)",
    vendor: "Mayer",
    formats: ["mayer-may"],
    productionSaw: !0,
    // offered on /v3/saws when mayer-may is in-production
    // The PC7000 (Erler GmbH) is the control software on Otto Mayer beam saws and the
    // machine-side READER of .may files; `mayer-parser` — this format's validation oracle —
    // is a clean-room reimplementation of that reader (Erler.PC7000.Service.FileDataService),
    // so "accepted by the oracle" and "readable by a PC7000" are the same claim.
    //
    // PC7000 is also the ONLY machine identity the software has. Extracted from the rig's
    // decompiled control (2026-09-07): `MachineConfig.Type` is a FREE STRING with no default —
    // there is no model-code vocabulary to enumerate — and the branding enum is just
    // Mayer | Felder (Felder Group owns Otto Mayer; same control, two badges). So clients
    // identify the saw as (vendor: Mayer, model: PC7000) rather than leaning on the profile
    // id's "-may" tail, which is the file extension, not a machine.
    testedModels: [
      { code: "PC7000", name: "Otto Mayer beam saw, PC7000 control (Erler)", lastVerified: "2026-05-27" }
    ],
    // MA000 header fields [5] and [6]. These are the values `createMayerMay` already
    // falls back to internally, so declaring them is BYTE-PRESERVING — what changes is
    // that they become settable per saw through the profile (the SSoT the export
    // producers read) instead of being unreachable emitter internals. NB the Ardis
    // reference producer wrote 'M' / 'GBP'; ours has always emitted 'MM' / 'EUR' and
    // the corpus is filed against that, so the default stays as-is.
    emitterDefaults: { "mayer-may": { units: "MM", currency: "EUR" } },
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // SOURCE: Jon, 2026-09-17 — 80 is the PS80 P's cutting height. It sits inside the physical
      // limit the schematics give: the pack clamp opens 95 (p38, drawing 1121-13-0010,
      // utilities/saw-reference/machine-docs/mayer-ps80p/), so the old 100 named a book the machine
      // cannot clamp; job 1364362 was planned at that 100 (RM-293). ⚠ Do NOT re-derive this from
      // `NumberPlatesOverEachOther: 80` in the PC7000 Settings.xml — that key is a feeder pallet
      // plate COUNT, not a height (machine-docs README, 2026-09-15), and the agreement is coincidence.
      stackHeight: 80,
      // PC7000 Settings.xml `SawbladeWidth` = 4.4, corroborated by the PLC writing `[P1]=4.4` on
      // every cut of the day the control froze (RM-293). The plan that froze was emitted at 3, so
      // every position the saw cut was off by the difference. Parsed from a customer export by
      // server/api/machines/mayer/machine-settings.ts; this is the profile default for a Mayer saw
      // whose file we have not seen.
      bladeWidth: 4.4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      supportsNestedColumnSubdivision: !1,
      supportsHeadCuts: !1,
      // The control's turn ceiling (`PC7000_TURN_CEILING`: 4 since RM-462, 2026-09-30 — the deepest
      // plan the .may ladder can write, which the PC7000 simulator cuts part for part; 3 from
      // 2026-09-29, 2 before). Layer 3.5 (server/optimiser/main.ts) copies
      // this into `guillotineOptions.maxPhase` when the request sets none, lowers a request above
      // it, and maxPhase is a TURN budget. Evidence for 2 (RM-299 / RM-293, 2026-09-15): every one of the 906
      // patterns Ardis produced for the customer's Mayer PS80 P needs at most 2 turns (364 at 1,
      // 864 at 2, none deeper), while the SmartCut plan that froze the control (job 1364362) ran
      // uncapped and expanded to ten workflows for one sheet (depth 4 by the census reconstruction;
      // its stall was the kerf-3 over-full, RM-367, not the depth). The PC7000
      // cuts a plan as one workflow per strip, so every extra turn is another handled piece, not
      // just another cut. A tighter user-set cap still wins; a looser one is lowered to this.
      maxNestedCutDepth: sr,
      // …but a job that asks for no cap gets 3: cap 4 is OPT-IN (Jon, 2026-09-30, RM-462) — each
      // phase-4 plate is one more workflow the operator feeds by hand on the PS80P.
      defaultNestedCutDepth: pu,
      // The PC7000 turns a column's stack once more for a piece narrower than its opener (an
      // MA330 shorter than its MA320 is cut off, turned and trimmed): measured 2026-09-16 on
      // the control's own expansion — 135 of 1119 SmartCut boards needed that third turn,
      // none of Ardis's 906. With the two-turn cap above, every stacked piece must be
      // exactly the opener's width (rule R11); see `saws/format-turn-model.ts`.
      exactColumnMembers: !0,
      // MA310/MA320/MA330 records carry no explicit gap — only the saw's
      // runtime blade kerf separates pieces. Reject layouts with intentional
      // `partGap` / `stripGap` > 0 at the matcher stage.
      maxStripGap: 0,
      maxPartGap: 0,
      // PC7000-class bed envelope (approximate). The real PC7000 GUI rejects
      // stock larger than the machine bed; the structural mayer-parser oracle
      // can't (it has no machine config), so model the limit here as the
      // single source of truth. Refine from the Erler machine-config decompile
      // if the bed-capacity port lands — see
      // docs/post-processors/oracle-wiring-backlog.md (Mayer Bug 2, option a).
      bedSize: { l: 4500, w: 2200 },
      // Offcut-keeping thresholds, from Ardis's Mayer PC5100 driver config
      // (utilities/saw-reference/ardis-extract/specs/PC5100.json:
      // MinRestL=150, MinRestW=100). Optimisation-quality hints (not output
      // validity); PC5100 vs PC7000 may differ — refine from the real Mayer
      // machine-config if it lands.
      minOffcut: { l: 150, w: 100 },
      // NO last-cut floor and NO last-strip floor — deliberately, until the PC7000's own
      // rule is read off its control (RM-367). A provisional `minLastCutDimension: 50` was
      // carried here from 2026-09-10 to 2026-09-21 after a PS80 P stalled on a 10.6 rest
      // (job 1364362) and refused an 18.2 rest (job 1385675); it was MEASURED wrong:
      //   - the machine's Settings.xml carries no such key (server/api/machines/mayer/
      //     machine-settings.ts), and its service logs hold 76,026 executed remainder cuts
      //     with p5 = 4.0 and p25 = 10.6 (utilities/saw-reference/machine-docs/mayer-ps80p/
      //     README.md) — a 10.6 rest is this saw's 25th percentile, not a clamp floor;
      //   - Ardis's 151 plans for the same saw end their rip sequence with a PHYSICAL rest
      //     under 20 on 234 of 906 boards (75 in 5–10) and are cut daily (scratch census
      //     2026-09-21, utilities/saw-testing/dead-band-census.ts when promoted);
      //   - on the Ardis-151 corpus the 50 floor flagged two thirds of every board, cost
      //     0.92 pt of yield and removed 11 % of the flagged cuts;
      //   - the two failing files share what no Ardis file has: MA200 kerf 3 where the saw
      //     cuts 4.4 (the account is now pinned to 4.4 — user.config.saw.bladeWidth).
      // The mechanism (hard, per-level, in the kernel) is generic and lands regardless; this
      // profile takes a value only from a decompiled citation or a documented machine fact.
      // NB `minOffcut` above screens offcuts for REUSABILITY reporting only — never cuttability.
      // What the CONTROL cuts off every edge of a plan that declares NO trim: the PC7000's
      // `TrimAfterCut` (true on the PS80 P, `PlanProcessSettings`) opens such a plan with a
      // half-trim after-cut of `TrimMeasure / 2` — 10 / 2 = 5 on this machine. MEASURED
      // 2026-09-21 on job 1385675 through the control's own BuildingWorkflow (the customer's
      // live Settings.xml): cut 2435 on the 2440 board, 1215 on every 1220 strip. The zero-trim
      // stock that job ran on was therefore cut 5 short on every edge, and the 841 × 594 strip's
      // final rest went from the planned 27.6 to 18, which the saw refused. Zero-trim stock is
      // floored to this at ingress (saws/stock-trim-floor.ts); a stock declaring any trim is
      // untouched, as the control leaves it. Parsed from a customer export by
      // server/api/machines/mayer/machine-settings.ts (`trimAfterCut` × `trimMeasure / 2`).
      // OFF since 2026-09-28 (RM-438): the customer says a plan with trim 0 cuts fine on their
      // saw, and the floor refused live job 1398575 outright (a 2440 part on a 2440 zero-trim
      // board: "will not fit"). The 5 was the SIMULATED control, never a physical cut; the
      // simulation also showed 5 per AXIS (2440 → 2435) where the floor reserved 5 per EDGE, and
      // "Nachschnitte besäumen" may trim the follow-on cuts rather than the board edges. The
      // ingress mechanism stays (generic); re-set a value only from a physical measurement.
      zeroTrimAfterCut: void 0,
      notes: "Mayer .may format limitation, not emitter limitation: MA310/MA320/MA330 records have no explicit X coordinate per piece — the parser infers X from cursor + column-width. So a strip with two pieces at different X within the same Y-band cannot be expressed. See server/api/machines/mayer/parser.ts. Provenance: the same PC5100 driver config declares RestAsPart=1 (offcuts re-enter the stock list as defined parts). SmartCut carried that as constraints.restAsPart until 2026-08-18, where it bound nothing — our emitter and parser write and read no rest record (the grammar HAS one: MA319/MA419 `Rest`, which Ardis writes — utilities/saw-testing/ardis-may.ts), so there was nothing for it to change. Kept here as provenance only; do not re-add the field without a reader."
    }
    // `guillotine.allowHeadCuts: false` is derived from `supportsHeadCuts: false`.
  },
  "homag-magicut": {
    id: "homag-magicut",
    name: "MagiCut (CPOUT)",
    vendor: "Homag",
    formats: ["homag-cpout"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // SOURCE: the same `HPP300.spm` `SPMAXBOOK,60.0` as `homag-ptx` — CPOUT is MagiCut's own
      // output and a MagiCut job is cut under a `.spm`, so it is this profile's configuration file
      // too. Was 100 (an estimate). Per-machine figures: `server/api/machines/ptx/machine-settings.ts`.
      stackHeight: 60,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    }
    // CPOUT carries cut sequences, not piece (x, y); no geometric
    // emitter constraints to surface yet. The
    // `utilities/saw-testing/homag-cpout-validator.ts` already enforces
    // schema integrity per homag-cpout/schema.ts.
  },
  "scm-pratika": {
    id: "scm-pratika",
    name: "SCM (Pratika)",
    vendor: "SCM",
    // Reuses the Biesse XML emitter — Optimik 4 ships an SCM XML CNC
    // template that mirrors Optiplanner field layout. Once we have an
    // SCM-specific emitter (.001/.xprg/.ptx variants in Optimik's CNC
    // dir), update this entry and add the format tag.
    formats: ["biesse-xml"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE — we hold no SCM Pratika machine file. Deliberately NOT given the SEKTOR 450's 60
      // that `biesse-optiplanner` cites: that is a BIESSE machine, and sharing the biesse-xml format
      // is not sharing a bed. Left undeclared rather than carrying a number nobody measured — the
      // schema's own 100 (`stackHeightSchema`) then applies, exactly as before, and `stackDepthCapFor`
      // reads that. Fill it in from a customer's own machine export.
      stackHeight: void 0,
      bladeWidth: 4.8,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // Inherits the Biesse-emitter limitation until we have an
      // SCM-specific emitter.
      supportsNestedColumnSubdivision: !1,
      notes: "Currently routed through the Biesse-XML emitter pending an SCM-specific format."
    }
  },
  "selco-beam": {
    id: "selco-beam",
    name: "Biesse Selco (Beam)",
    vendor: "Biesse",
    formats: ["biesse-xml"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // SOURCE: `MaxBook='132.00'` on the `SimulParam` row of two real Biesse OSI machine configs for
      // exactly the models this profile lists in `testedModels` —
      // `utilities/post-processor-tracker/data/oracle-fixtures/biesse-xml/should-pass/osi-xmltodat/wn6xx-3200.xml:38`
      // (and the WN7 twin at RipSize 4500). Replaces the inherited estimate 200 ("Selco's pusher
      // generally lifts more"), which was a guess in the direction of MORE book than the machine takes.
      stackHeight: 132,
      bladeWidth: 4.8,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      supportsNestedColumnSubdivision: !1,
      supportsHeadCuts: !1,
      maxPiecesPerStrip: 50,
      // typical industrial limit; refine per Selco model
      notes: "Same Biesse-XML emitter as Optiplanner; differs only in defaults."
    }
    // `guillotine.allowHeadCuts: false` is derived from `supportsHeadCuts: false`.
  },
  jingwei: {
    id: "jingwei",
    name: "Jingwei (CNC XML)",
    vendor: "Jingwei",
    // Continuous-roll contour cutter, not a panel saw. `defaults.stockType`
    // below is the discriminator that says so — there is no `family` field.
    formats: ["jingwei-xml"],
    defaults: {
      // Continuous-roll machine. `stockType: 'roll'` is what separates
      // this from the panel saws. Matched against the spec's stockType tag in
      // `matchesSaw` (peer to the cutType axis); a sheet-source spec
      // against jingwei now fast-rejects on the stockType axis.
      stockType: "roll",
      cutType: "guillotine",
      cutPreference: "w",
      // DECLARED, not estimated: a roll-fed CNC cuts one web, so there is no book to stack at all.
      // `stackDepthCapFor` reads ⌊1 ÷ t⌋ floored at 1, i.e. exactly one sheet, which is the intent.
      stackHeight: 1,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        stackingMode: "none",
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      notes: "Active customer use. Emitter has known overlap issues on multi-stock + clone-duplicate inputs (see post-processor-integration.test.ts JINGWEI_KNOWN_FAILING). Customer scenarios do not currently hit these."
    }
  },
  // ─── MagiCut-derived post-processors (2026-05-28) ───────────────────────
  // Each profile below registers the format in SAW_PROFILES so the
  // tracker's saw-profile-registered gate advances to passed. Constraints
  // are deliberately empty — emitters today handle single-part-type cases
  // cleanly and throw on the unsupported cases; there's no soft-quality
  // optimisation knob to declare yet. Add specific saw models (CADmatic
  // 4/5, Schelling Commander 4, SCM Pratika, Giben G-Drive) to
  // testedModels[] when end-to-end validation lands per model.
  "homag-cadmatic": {
    id: "homag-cadmatic",
    name: "Homag CADmatic",
    vendor: "Homag",
    formats: ["homag-cadmatic"],
    productionSaw: !0,
    // offered on /v3/saws when homag-cadmatic is in-production (Jon, 2026-09-25)
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE. Deliberately NOT given the HPP300's 60: that figure comes from a MagiCut `.spm`,
      // and a CADmatic saw is a different control with no `.spm` of its own here — borrowing it
      // would be a citation to a file that does not describe this machine. See `biesse-optiplanner`.
      stackHeight: void 0,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // The .saw writes nested subdivisions: when the flat PTN3 cannot spell a pattern the
      // emitter writes a recursive PTNR cut tree (since 2026-08-26, either dialect). The old
      // `false` here was the Biesse-shaped proxy (`nestedColumnOverlaps`) standing in for that
      // capability: it refused 90 of 568 beam-corpus jobs, 89 of which emit a file that decodes
      // to the job's parts and passes the export self-check, and CADmatic's reader accepted
      // every one sampled (11/11, 2026-09-27, RM-435). What the emitter really cannot write is
      // refused by the emitter itself — at acceptance by the CADmatic board check
      // (`registerHomagCadmaticBoardCheck`) and at export by `homagCadmaticExportProblems`.
      supportsNestedColumnSubdivision: !0,
      // Head cuts stay OFF, now said directly: the PTNR tree encoder writes only the strip
      // form and REFUSES head-cut / band layouts. Until RM-435 this rode on the nested gate
      // above (apply-config derives allowHeadCuts:false from either flag).
      supportsHeadCuts: !1,
      // PTN3 carries no explicit gap field — only the implicit blade kerf
      // between adjacent pieces. Layouts with intentional `partGap` or
      // `stripGap` > 0 can't round-trip through the emitter, so reject early.
      maxStripGap: 0,
      maxPartGap: 0,
      notes: ".saw file consumed by CADmatic 3/4/5 controllers. Patterns are written as flat PTN3 (Cases A/B/C) where it describes the layout, else as a recursive PTNR cut tree; head-cut / band layouts and offcut references the tree cannot spell are refused by the emitter. CHK1 algorithm shipped 2026-05-28."
    }
  },
  "scm-link": {
    id: "scm-link",
    name: "SCM Link (.900)",
    vendor: "SCM",
    formats: ["scm-link"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE. The Ardis manual extract names `Bookheight` as a machine parameter for 25 of its
      // 26 drivers (`utilities/saw-reference/ardis-extract/specs/manual-constraints.json`) and not
      // one carries a value; every checked-in `.MCH` reads the unset sentinel `MAXSTKINLAY = 9999`.
      // See `biesse-optiplanner` for why this is left undeclared rather than guessed.
      stackHeight: void 0,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      notes: `.900 SCM saw-link format. Multi-part-type emits empty cut section (matches MagiCut reference behaviour). Real-saw acceptance of the minimal form is unverified. Ardis reference (utilities/saw-reference/ardis-extract): SCMCST driver = angular-axis config (TrimHigherLevels=0, Par/AngleAxis offsets) — machine setup, not cut-list content. CUT LEVELS: Ardis's own manual documents the SCM Sigma Master 124-S as "Maximum 3. On most machines only 2." (specs/manual-constraints.json, SIGMA124) — a DIRECT statement about SCM, which supersedes the sister-brand Gabbiani.MCH max_cut_levels=4 previously cross-attributed here. Still NOT enforced: a level cap has no binding constraint field (see the maxRestLevel / maxNestedCutDepth notes in saws/types.ts — MAXNIV counts LEVELS, maxPhase counts TURNS, and that conversion is deferred). Verify vs a real SCM .900. Head cuts: the manual says MachL "can not be used, because no known information about cutting head cuts".`
    }
  },
  "schelling-commander-4": {
    id: "schelling-commander-4",
    name: "Schelling Commander 4",
    vendor: "Schelling",
    formats: ["schelling-commander-4"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE — no Schelling machine file. Its `Books = 2` is an emitted OUTPUT field and the
      // `FStHoehe*` keys are field-width placeholders, not heights. See `scm-link`.
      stackHeight: void 0,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // `maxRestLevel: 9` was declared here until 2026-08-18 and bound nothing (it
      // was an alias of maxNestedCutDepth). The Ardis provenance stays in `notes`.
      notes: `.nc file for Commander 4 MCS panel saws. Single-part-type cases fully emittable; multi-part-type throws until K01 trim-total computation is reversed. Ardis reference (utilities/saw-reference/ardis-extract): MaxLayInFile=999 (enforced in validateSchellingCommander4Inputs), Books=2. CUT LEVELS: the matching Ardis driver is SCHLLN41 ("Schelling NT MCS 4.1"), whose manual says "All (8) levels allowed, but be aware of the cutting complexity when using more than 3 levels" (specs/manual-constraints.json). That is the LOOSEST limit in the Schelling family and is why this profile must not inherit commander-2's cap of 3 — the two controllers genuinely differ. Head cuts: transversal preferred, but the 4.1 manual explicitly permits longitudinal strips in the head-cut section. Not enforced (no binding level field — see the maxNestedCutDepth note in saws/types.ts).`
    }
  },
  "schelling-commander-2": {
    id: "schelling-commander-2",
    name: "Schelling Commander 2",
    vendor: "Schelling",
    formats: ["schelling-commander-2"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE — as `schelling-commander-4`.
      stackHeight: void 0,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // `maxRestLevel: 9` was declared here until 2026-08-18 and bound nothing (it
      // was an alias of maxNestedCutDepth). The Ardis provenance stays in `notes`.
      notes: '.002 file for older Commander 2 panel saws. Hyphen-prefixed ASCII records. Multi-part-type throws (extra -C2,4 trim-total record). Ardis reference (utilities/saw-reference/ardis-extract): MaxLayInFile=999 (enforced in validateSchellingCommander2Inputs), Books=2. CUT LEVELS: the matching Ardis driver is SCHELLNG ("Schelling Commander NC controller", machines built 1993-2000), whose manual states "The maximum number of cutting levels must not exceed 3" and "Only transversal head cuts are allowed" (specs/manual-constraints.json). The sibling AW driver SCHELLA caps at 2, so 3 is the ceiling for this family, not a floor. Not enforced (no binding level field — see the maxNestedCutDepth note in saws/types.ts); verify vs a real .002 sample before treating either as a hard limit.'
    }
  },
  "giben-link": {
    id: "giben-link",
    name: "Giben (.ac)",
    vendor: "Giben",
    formats: ["giben-link"],
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      // NO SOURCE — no Giben machine file. Its `STKTYPE` / `STKNR` are emitted output fields, not a
      // declared height. See `scm-link`.
      stackHeight: void 0,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        offcutPriority: 0.5,
        // stackingMode unset: a beam saw stacks by 'dimensions' (saw rule `stacking-mode.default`, Jon 2026-10-01)
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // `maxRestLevel: 2` was declared here until 2026-08-18 and bound nothing.
      // It is NOT re-expressed as `maxNestedCutDepth: 2` yet: main.ts Layer 3.5
      // copies maxNestedCutDepth into `maxPhase`, and maxPhase counts TURNS where
      // MAXNIV counts LEVELS — so a straight rename is an off-by-one and a real
      // production change. That conversion waits on the maxPhase turns/levels
      // ruling (hand-off KD5). Provenance kept in `notes` meanwhile.
      notes: `.ac material-prefixed positional records. Multi-part-type emits per-part 012+013 pairs (idx = part-type id); byte-exact vs MagiCut samples — see docs/post-processors/ardis-giben.md. Constraints from Ardis giben_headcut.MCH (utilities/saw-reference/ardis-extract): MAXNIV=2 guillotine LEVELS, kerf 4.8mm (SNDD1L), 80 strokes/hr. ⚠ That .MCH is ONE sample machine file: Ardis's manual documents the Giben driver itself as allowing "Third phase cuts (Max. levels=3)" (specs/manual-constraints.json, GIBEN), so 2 is that file's setting, not the format's ceiling. The manual adds two CONTROLLER-SPECIFIC rules worth knowing before any Giben enforcement lands: "For Alpha-N, MCL, MCX only 1 part at re-cut level (strip level 3) is allowed", and only a VERTICAL head cut (horizontal strips in the body, vertical in the head-cut section) is accepted on most Giben saws — G-Drive is the only controller supporting horizontal strips in the head-cut section. MAXNIV is not yet expressed as a constraint: maxNestedCutDepth feeds maxPhase, which counts turns, not levels (KD5).`
    }
  },
  striebig: {
    id: "striebig",
    name: "Striebig (vertical panel saw / IST PIOS)",
    vendor: "Striebig",
    formats: ["striebig-csv"],
    defaults: {
      stockType: "sheet",
      // vertical panel saw — sheet stock
      cutType: "beam",
      // NO SOURCE for a rated book height. The nearest figure in the notes below is the
      // DEPTH-OF-CUT ladder (6/12/35/65/95mm) — the blade's projection, which is a physical ceiling
      // on total material through the blade rather than a declared book, so it is an upper bound to
      // start a refinement from and not a value to ship. Declared explicitly so the profile test can
      // tell "we looked and found nothing" from "nobody looked"; the schema's 100 applies as before.
      stackHeight: void 0,
      bladeWidth: 4.4,
      // Vertical-saw ergonomics: cut strips are supported only on their bottom edge and the top
      // strips sit ~2m up, so the layout is arranged narrow-strips-up / waste-down and grouped
      // (over-large) strips are discouraged. `maxStripWidth` (a hard mm handling cap) is left
      // unset — it's operator/material specific, so the user enters it per-saw when known.
      guillotineOptions: { strategy: "efficiency", maxPhase: 0, headCuts: !1, limitStripDimensions: !0, verticalPanelSaw: !0, maxStripWidth: null }
    },
    constraints: {
      notes: 'Vertical panel saw (IST PIOS "ZuschnittOpti"). Imports the IST CSV (parts + material). Machine envelope: cut length <=9800mm, board height <=2100mm, miter <=47deg, depth-of-cut steps 6/12/35/65/95mm. Vertical-saw HANDLING ergonomics (narrow strips at the top, residual waste at the bottom, grouped-strip discouragement) are now modelled via guillotineOptions verticalPanelSaw + limitStripDimensions; set guillotineOptions.maxStripWidth (or SawAlgorithmConstraints.maxStripWidth) to hard-cap handleable strip width. Still unmodelled: min strip width (~150-208mm), aspect-ratio / tip-over, bed envelope (bedSize) — keep emitted layouts conservative for those.'
    }
  }
};
function iw(e) {
  const t = Lo[e];
  if (!t) throw new Error(`Unknown saw profile '${e}'. Known: ${Object.keys(Lo).join(", ")}`);
  return t;
}
function mu(e, t) {
  if (!e || !t) return null;
  const n = aw(e), a = t.trim().toLowerCase();
  if (!n || !a) return null;
  for (const i of Object.values(Lo)) {
    if (i.vendor.toLowerCase() !== n) continue;
    const s = i.id.toLowerCase();
    if (s === a || s === `${n}-${a}` || s.endsWith(`-${a}`) || i.testedModels?.some(
      (r) => r.code.toLowerCase() === a || r.name.toLowerCase() === a
    )) return i;
  }
  return null;
}
function sw(e) {
  if (typeof e == "number") return Dl(e);
  if (typeof e != "string") return;
  const t = /^\s*(?:cadmatic|cad|v)?[\s._-]*(\d+)/i.exec(e);
  if (t)
    return Dl(Number(t[1]));
}
function Dl(e) {
  if (Number.isFinite(e)) {
    if (e === 5) return "cad5";
    if (e === 3 || e === 4) return "cad4";
  }
}
function ow(e, t) {
  if (!e || !t || !e.formats?.includes("homag-cadmatic") || e.emitterDefaults?.["homag-cadmatic"]?.dialect) return e;
  const n = sw(t.softwareVersion);
  return n ? {
    ...e,
    emitterDefaults: {
      ...e.emitterDefaults,
      "homag-cadmatic": { ...e.emitterDefaults?.["homag-cadmatic"], dialect: n }
    }
  } : e;
}
function rw(e) {
  const t = [];
  for (const [n, a] of Object.entries(_c)) {
    const i = e.formats.filter((r) => a.includes(r));
    if (!i.length) continue;
    const s = hv.indexOf(n);
    t.push({
      field: n,
      level: Dc.includes(n) ? "job" : "part",
      formats: i,
      ...i.includes("mayer-may") && s >= 0 ? { mayerSlot: s + 1 } : {}
    });
  }
  return t.sort((n, a) => (n.mayerSlot ?? Number.MAX_SAFE_INTEGER) - (a.mayerSlot ?? Number.MAX_SAFE_INTEGER));
}
function lw(e, t) {
  if (!t) return [];
  const n = [];
  for (const a of Object.keys(t))
    JSON.stringify(e?.[a]) !== JSON.stringify(t[a]) && n.push(a);
  return n;
}
function cw(e) {
  const t = /* @__PURE__ */ new Set(), n = e.vendor.trim().toLowerCase().replace(/\s+/g, "-");
  e.id.startsWith(`${n}-`) && t.add(e.id.slice(n.length + 1));
  for (const a of e.testedModels ?? [])
    t.add(a.code), t.add(a.name);
  return [...t];
}
function uw(e) {
  const t = su(e);
  return {
    id: e.id,
    name: e.name,
    vendor: e.vendor,
    formats: e.formats,
    productionSaw: e.productionSaw === !0,
    defaults: e.defaults,
    constraints: e.constraints,
    effectiveConstraints: t,
    narrowedByEmitter: lw(e.constraints, t),
    derivedConfig: tw(e),
    preferences: e.preferences,
    emitterDefaults: e.emitterDefaults,
    labelFields: rw(e),
    testedModels: e.testedModels ?? [],
    modelAliases: cw(e),
    notes: e.constraints?.notes
  };
}
function dw(e) {
  if (!e) return null;
  const t = ow(mu(e.vendor ?? void 0, e.model ?? void 0), { softwareVersion: e.softwareVersion ?? void 0 });
  return t ? uw(t) : null;
}
function fw(e) {
  if (e.sawProfileId)
    try {
      return iw(e.sawProfileId);
    } catch {
      return null;
    }
  return mu(e.saw?.vendor, e.saw?.model);
}
function Rl(e) {
  return typeof e == "string" && e.length > 0;
}
function $l(e, t, n, a) {
  const i = _c[e];
  return !i || i.some((r) => t.includes(r)) ? null : {
    category: gv,
    field: e,
    partIndex: n,
    partId: a,
    supportedFormats: i,
    sawFormats: t,
    message: t.length ? `Label field '${e}' is not surfaced by this saw's format(s) [${t.join(", ")}]; supported by [${i.join(", ")}].` : `Label field '${e}' was set but no saw profile resolved — the value will be ignored at emit time.`
  };
}
function pw(e) {
  const t = [], a = fw(e)?.formats ?? [], i = e.parts ?? [];
  for (let r = 0; r < i.length; r++) {
    const c = i[r], d = c?.labels;
    if (d)
      for (const f of Object.keys(d)) {
        if (!Rl(d[f])) continue;
        const h = $l(f, a, r, c.id);
        h && t.push(h);
      }
  }
  const s = e.labels;
  if (s)
    for (const r of Object.keys(s)) {
      if (!Rl(s[r])) continue;
      const c = $l(r, a, null, void 0);
      c && t.push(c);
    }
  return t;
}
const mw = "configured";
function hw(e, t = []) {
  const n = dw(e), a = n?.labelFields ?? [], i = new Set(a.map((P) => P.field)), s = (P) => !n || i.has(P), r = Po.filter(s), c = Dc.filter(s), d = [...new Set(t)], f = d.filter(s), h = d.filter((P) => !s(P)), b = d.length ? pw({
    saw: { vendor: e?.vendor ?? void 0, model: e?.model ?? void 0 },
    labels: Object.fromEntries(d.map((P) => [P, mw]))
  }) : [];
  return { profile: n, resolved: !!n, part: r, job: c, support: a, supported: f, unsupported: h, warnings: b };
}
function Rn(e) {
  return e == null ? !1 : typeof e == "object" && e.value !== void 0 ? e.value : e;
}
function gw(e) {
  if (e.extras?.banding?.sides) {
    const t = e.extras.banding.sides, n = {};
    if (yt(t.a) || yt(t.b) || yt(t.c) || yt(t.d))
      n.x1 = yt(t.a) ? Rn(t.a) : !1, n.y1 = yt(t.b) ? Rn(t.b) : !1, n.x2 = yt(t.c) ? Rn(t.c) : !1, n.y2 = yt(t.d) ? Rn(t.d) : !1;
    else {
      const i = vo(t);
      n.x1 = yt(i.x1) ? Rn(i.x1) : !1, n.x2 = yt(i.x2) ? Rn(i.x2) : !1, n.y1 = yt(i.y1) ? Rn(i.y1) : !1, n.y2 = yt(i.y2) ? Rn(i.y2) : !1;
    }
    e.banding = n;
  }
  if (e.extras?.finish?.faces) {
    const t = e.extras.finish.faces, n = {};
    n.a = yt(t.a) ? Rn(t.a) : !1, n.b = yt(t.b) ? Rn(t.b) : !1, e.finish = n;
  }
  if (e.extras?.planing) {
    const t = e.extras.planing, n = {}, a = vo(t.sides || {});
    t.sides && (yt(a.x1) && (n.x1 = a.x1), yt(a.x2) && (n.x2 = a.x2), yt(a.y1) && (n.y1 = a.y1), yt(a.y2) && (n.y2 = a.y2)), t.faces && (yt(t.faces.a) && (n.a = t.faces.a), yt(t.faces.b) && (n.b = t.faces.b)), Object.keys(n).length > 0 && (e.planing = n);
  }
  (e.extras?.banding || e.extras?.finish || e.extras?.planing) && delete e.extras;
}
function bw(e, t = 0) {
  if (t === 0)
    return e;
  if (t === 1 || t === 2) {
    const n = Math.max(e.l, e.w), a = Math.min(e.l, e.w);
    e.w > e.l && (e.l = n, e.w = a);
  }
  return e;
}
function hu(e, t = 0) {
  return t === 0 || e.forEach((n) => bw(n, t)), e;
}
function vw(e) {
  const t = typeof e.weight == "number" && Number.isFinite(e.weight) && e.weight > 0 ? e.weight : null;
  if (t !== null) return t;
  const n = typeof e.density == "number" && Number.isFinite(e.density) && e.density > 0 ? e.density : null, a = typeof e.l == "number" ? e.l : null, i = typeof e.w == "number" ? e.w : null, s = typeof e.t == "number" ? e.t : null;
  if (!n || !a || !i || !s) return null;
  const r = a / 1e3 * (i / 1e3) * (s / 1e3);
  return Math.round(n * r * 100) / 100;
}
function gu(e) {
  const t = e.machining;
  if (!t) return;
  const n = {};
  return t.holes?.length && (n.holes = t.holes.map((a) => ({
    x: a.x,
    y: a.y,
    diameter: a.diameter,
    ...a.depth != null && { depth: a.depth },
    face: a.face ?? 0,
    type: a.type ?? "regular"
  }))), t.hingeHoles?.length && (n.hingeHoles = t.hingeHoles.map((a) => ({
    position: a.position,
    side: a.side,
    face: a.face ?? 0,
    numHoles: a.numHoles,
    diameter: a.diameter,
    depth: a.depth,
    hingeLength: a.hingeLength,
    distanceFromEdge: a.distanceFromEdge,
    outerSpacing: a.outerSpacing
  }))), t.corners?.length && (n.corners = t.corners.map((a) => ({
    index: a.index,
    type: a.type ?? null,
    size: a.size ?? null
  }))), Object.keys(n).length > 0 ? n : void 0;
}
function yw(e, t, n, a, i, s, r, c) {
  const d = Yc(a), f = Jc(a), h = t.map((v) => {
    const R = {
      l: v.l,
      w: v.w,
      t: v?.t ?? null,
      material: v.material ?? null,
      orientationLock: v.orientationLock ?? null,
      q: r?.addedPartTally?.[v.parentId] || v.q,
      name: v.name ?? null,
      customData: v.customData ?? null,
      // Always include extras properties even if not set (using API format)
      banding: $p(),
      finish: is(),
      planing: Bp()
    }, G = { ...v };
    return gw(G), G.banding && (R.banding = G.banding), G.finish && (R.finish = G.finish), G.planing && (R.planing = G.planing), R;
  }), b = n.map((v) => {
    const R = {
      id: v.id,
      name: v?.name ?? null,
      l: v.l,
      w: v.w,
      t: v?.t ?? null,
      material: v.material ?? null,
      code: v?.code ?? null,
      q: r?.usedStockTally?.[v.parentId] || v.q,
      cost: v?.cost ?? null,
      discount: v?.discount ?? null,
      pricingFormula: v?.pricingFormula ?? null,
      analysis: d.get(v.parentId) ?? null,
      sheets: f.get(v.parentId) ?? null,
      customData: v?.customData ?? null
    };
    return v?.trim && (R.trim = vo(v.trim)), R;
  }), P = {
    parts: s.map((v) => {
      const R = {
        id: v.id ? String(v.id).split(".")[0] : v.id,
        name: v.name,
        l: v.l,
        w: v.w,
        t: v.t ?? null,
        material: v.material,
        q: v.q,
        orientationLock: v.orientationLock ?? null,
        stock: v.stock ?? null,
        customData: v.customData ?? null
      };
      v.extras && (R.extras = {}, v.extras.banding?.sides && (R.extras.banding = { sides: v.extras.banding.sides }), v.extras.finish?.faces && (R.extras.finish = { faces: v.extras.finish.faces }), v.extras.planing && (R.extras.planing = {
        ...v.extras.planing.sides && { sides: v.extras.planing.sides },
        ...v.extras.planing.faces && { faces: v.extras.planing.faces }
      }));
      const G = gu(v);
      return G && (R.machining = G), R;
    })
  };
  return c && hu(h, c), {
    jobId: e,
    metadata: r,
    parts: h,
    stock: b,
    offcuts: i?.map(Zc) || [],
    inputs: P
  };
}
function ww(e, t, n, a, i, s, r, c) {
  const d = Yc(a), f = Jc(a), h = t.map((v) => {
    const R = {
      l: v.l,
      w: v.w,
      t: v?.t ?? null,
      material: v.material ?? null,
      orientationLock: v.orientationLock ?? null,
      q: r?.addedPartTally?.[v.parentId] || v.q,
      name: v.name ?? null,
      customData: v.customData ?? null,
      // Always include extras structure even if not set (using internal format)
      extras: {
        banding: { sides: bo() },
        finish: { faces: is() },
        planing: Vp()
      }
    };
    return v.extras && (v.extras.banding?.sides && (R.extras.banding = { sides: v.extras.banding.sides }), v.extras.finish?.faces && (R.extras.finish = { faces: v.extras.finish.faces }), v.extras.planing && (R.extras.planing = {
      sides: v.extras.planing.sides || bo(),
      faces: v.extras.planing.faces || is()
    })), R;
  }), b = n.map((v) => ({
    id: v.id,
    name: v?.name ?? null,
    l: v.l,
    w: v.w,
    t: v?.t ?? null,
    material: v.material ?? null,
    code: v?.code ?? null,
    q: r?.usedStockTally?.[v.parentId] || v.q,
    trim: v?.trim ?? null,
    // Keep internal format (l1/l2/w1/w2)
    cost: v?.cost ?? null,
    discount: v?.discount ?? null,
    pricingFormula: v?.pricingFormula ?? null,
    analysis: d.get(v.parentId) ?? null,
    sheets: f.get(v.parentId) ?? null,
    // New stock fields
    color: v?.color ?? null,
    density: v?.density ?? null,
    weight: vw(v),
    imageUrl: v?.imageUrl ?? null,
    tags: v?.tags ?? null,
    available: v?.available ?? null,
    customData: v?.customData ?? null
  })), P = {
    parts: s.map((v) => {
      const R = {
        id: v.id ? String(v.id).split(".")[0] : v.id,
        name: v.name,
        l: v.l,
        w: v.w,
        t: v.t ?? null,
        material: v.material,
        q: v.q,
        orientationLock: v.orientationLock ?? null,
        stock: v.stock ?? null,
        customData: v.customData ?? null
      };
      v.extras && (R.extras = {}, v.extras.banding?.sides && (R.extras.banding = { sides: v.extras.banding.sides }), v.extras.finish?.faces && (R.extras.finish = { faces: v.extras.finish.faces }), v.extras.planing && (R.extras.planing = {
        ...v.extras.planing.sides && { sides: v.extras.planing.sides },
        ...v.extras.planing.faces && { faces: v.extras.planing.faces }
      }));
      const G = gu(v);
      return G && (R.machining = G), R;
    })
  };
  return c && hu(h, c), {
    jobId: e,
    metadata: r,
    parts: h,
    stock: b,
    offcuts: i?.map(Zc) || [],
    inputs: P
  };
}
function kw(e) {
  return e ? !!e.code || !!e.name || !!e.sourceCatalogueKey || Array.isArray(e.groups) && e.groups.length > 0 || Array.isArray(e.labels) && e.labels.length > 0 || !!e.pricing && typeof e.pricing == "object" && Object.keys(e.pricing).length > 0 : !1;
}
function Sw(e, t, n) {
  const a = e.sourceCatalogueKey ? t?.pricing || {} : {};
  return e.pricing && typeof e.pricing == "object" ? { ...a, ...e.pricing } : n ? { ...a, [n]: e.price ?? 0 } : { ...a };
}
const xw = "stockExtras";
function iS(e, t) {
  !t || typeof t != "object" || (e.resolvedExtras = t);
}
function To(e) {
  const t = e?.resolvedExtras;
  if (t && typeof t == "object") return t;
  const n = e?.customData?.[xw];
  if (n && typeof n == "object") return n;
}
function bu(e, t) {
  return To(e)?.[t];
}
function Iw(e) {
  const n = bu(e, "banding")?.sourceCatalogueKey;
  return typeof n == "string" && n ? n : null;
}
function Pw(e, t) {
  if (t !== "banding") return !1;
  const n = e?.sourceCatalogueKey;
  return typeof n == "string" && n.length > 0;
}
function Cw(e) {
  return ui(e);
}
function Lw(e, t) {
  return _a(Cw(e), t);
}
function Tw(e) {
  return {
    materialKey: e.name,
    ...ui({
      name: e.displayName || e.name,
      material: e.material || void 0,
      brand: e.brand,
      variant: e.variant,
      finish: e.finish,
      code: e.code || void 0,
      displayName: e.displayName,
      imageUrl: e.imageUrl
    }),
    color: e.color,
    colorHex: e.colorHex
  };
}
function sS(e) {
  const t = typeof e?.colorHex == "string" && /^#[0-9a-f]{3,8}$/i.test(e.colorHex.trim()) ? e.colorHex.trim() : void 0, n = typeof e?.bandingDecor == "string" ? e.bandingDecor.trim() : "";
  return {
    ...e?.name ? { stockName: e.name } : {},
    ...e?.material ? { materialLabel: e.material } : {},
    ...t ? { colorHex: t } : {},
    ...n ? { bandingDecor: n } : {}
  };
}
function vu(e) {
  const t = e?.customData?.colorHex;
  return typeof t == "string" && t !== "" ? t : void 0;
}
function Vl(e, t) {
  const n = e.customData ?? {}, a = typeof n.stockName == "string" ? n.stockName : void 0, i = typeof n.materialLabel == "string" ? n.materialLabel : void 0;
  return {
    displayName: a || e.name || e.material || t,
    material: i || e.material,
    colorHex: vu(e)
  };
}
function so(e) {
  const t = (e.variant || "").trim(), n = (e.material || "").trim(), a = (ui(e).name || "").trim();
  if (t && a && n && t.toUpperCase() !== a.toUpperCase())
    return `${t} ${a}`.toUpperCase();
  if (t && n) return t.toUpperCase();
  const i = (e.code || "").trim();
  return a && n && i && a.toUpperCase() !== i.toUpperCase() ? a.toUpperCase() : n ? n.toUpperCase() : i ? i.toUpperCase() : (Lw(e, { fallback: "" }).fullLabel || "").toUpperCase();
}
function Ew(e) {
  if (e && typeof e == "object" && "resolvedExtras" in e) {
    const { resolvedExtras: t, ...n } = e;
    return n;
  }
  return e;
}
const Aw = "smartcut.debug.materials";
function Ow() {
  try {
    return typeof localStorage < "u" && localStorage.getItem(Aw) === "1";
  } catch {
    return !1;
  }
}
function Ui(e, t) {
  if (!Ow()) return;
  const n = typeof performance < "u" ? `${Math.round(performance.now())}ms` : "";
  console.debug(`[material-flow ${n}] ${e}`, t ?? "");
}
const Mw = ["id", "data-index"], Fw = /* @__PURE__ */ St({
  __name: "BandingButton",
  props: {
    inputShape: { default: null },
    open: { type: Boolean, default: !1 },
    id: { default: "" },
    orientationModel: { default: 0 },
    stockGrain: { default: "n" },
    disabled: { type: Boolean, default: !1 },
    index: { default: 0 }
  },
  emits: ["clicked"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee({
      l1: !1,
      l2: !1,
      w1: !1,
      w2: !1
    }), s = () => {
      if (!n.inputShape) return;
      let d = {
        l1: Ma(n.inputShape, "banding", "side.l1"),
        l2: Ma(n.inputShape, "banding", "side.l2"),
        w1: Ma(n.inputShape, "banding", "side.w1"),
        w2: Ma(n.inputShape, "banding", "side.w2")
      };
      const f = pp(
        n.orientationModel,
        n.stockGrain,
        n.inputShape
      );
      f && (d = hp(d, f)), i.value = d;
    };
    Ge([
      () => n.inputShape,
      // Watching the entire inputShape for deep changes
      () => n.orientationModel,
      () => n.stockGrain,
      () => n.inputShape?.orientationLock
      // Still watch orientationLock explicitly if it triggers a re-evaluation
    ], () => {
      s();
    }, { deep: !0, immediate: !0 });
    const r = (d) => {
      (d.key === "Enter" || d.key === " ") && c();
    }, c = () => {
      n.disabled || a("clicked");
    };
    return Jt(() => {
      n.id && document.getElementById(n.id)?.addEventListener("keydown", r);
    }), ia(() => {
      n.id && document.getElementById(n.id)?.removeEventListener("keydown", r);
    }), (d, f) => ($(), J("div", {
      id: e.id,
      class: ht(["banding-button", { open: e.open, disabled: e.disabled }]),
      "data-field": "banding",
      "data-index": e.index,
      tabindex: "0",
      onClick: c
    }, [
      we("div", {
        class: ht(["outer", {
          l1: i.value.l1,
          l2: i.value.l2,
          w1: i.value.w1,
          w2: i.value.w2
        }])
      }, [...f[0] || (f[0] = [
        we("div", { class: "inner" }, null, -1)
      ])], 2)
    ], 10, Mw));
  }
}), Nw = /* @__PURE__ */ On(Fw, [["__scopeId", "data-v-4aec8c0f"]]), _w = /^[\d.,]+(mm|cm|m|in|ft)?$/i;
function Dw(e) {
  return String(e || "").split(/[\s\-_/|·—–]+/).map((t) => t.trim()).filter((t) => t.length > 0 && !_w.test(t));
}
function Rw(e) {
  const t = Dw(e ?? "");
  return t.length === 0 ? "" : t.length === 1 ? [...t[0]].slice(0, 2).join("").toUpperCase() : ([...t[0]][0] + [...t[1]][0]).toUpperCase();
}
const $w = {
  key: 0,
  class: "material-picker__selected"
}, Vw = ["src", "alt"], Bw = ["title"], qw = ["title"], Uw = { class: "material-picker__selected-stack" }, jw = { class: "material-picker__selected-name" }, Ww = {
  key: 0,
  class: "material-picker__selected-code"
}, Hw = {
  key: 3,
  class: "c-badge c-badge--light c-badge--sm material-picker__brand"
}, Gw = {
  key: 4,
  class: "c-badge c-badge--light c-badge--sm material-picker__saw-badge"
}, Kw = ["title"], zw = {
  key: 1,
  class: "material-picker__placeholder"
}, Xw = ["aria-label"], Zw = { class: "material-picker__search-wrap" }, Jw = ["placeholder"], Yw = {
  key: 0,
  class: "material-picker__search-spinner",
  "aria-hidden": "true"
}, Qw = {
  class: "material-picker__list",
  role: "listbox"
}, e0 = {
  key: 0,
  class: "material-picker__empty"
}, t0 = ["aria-selected", "onMousedown", "onMouseenter"], n0 = ["src", "alt"], a0 = ["title"], i0 = { class: "material-picker__selected-stack" }, s0 = { class: "material-picker__selected-name" }, o0 = {
  key: 0,
  class: "material-picker__selected-code"
}, r0 = {
  key: 2,
  class: "c-badge c-badge--light c-badge--sm material-picker__brand"
}, l0 = /* @__PURE__ */ St({
  __name: "MaterialPicker",
  props: {
    modelValue: { default: null },
    value: { default: void 0 },
    valueKey: { default: "name" },
    options: { default: void 0 },
    searchFn: { type: Function, default: void 0 },
    loadFn: { type: Function, default: void 0 },
    minQueryLength: { default: 2 },
    debounceMs: { default: 300 },
    id: { default: "" },
    label: { default: "" },
    placeholder: { default: "" },
    searchPlaceholder: { default: "" },
    emptyMessage: { default: "" },
    enableLabel: { type: Boolean, default: !0 },
    required: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    issue: { type: Boolean, default: !1 },
    allowClear: { type: Boolean, default: !0 },
    nestingBadge: { default: "" },
    typeBadge: { default: "" }
  },
  emits: ["update:modelValue", "update:value", "select", "loaded", "clear"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee(), s = ee(), r = ee(), c = ee(!1), d = ee(""), f = ee(0), h = ee(!1);
    let b = null, P = null;
    const v = ee([]), R = /* @__PURE__ */ new Map(), G = ee(null), le = F(() => n.id || `material-picker-${Math.random().toString(36).slice(2, 8)}`), M = F(() => n.searchPlaceholder || ie("general.search_materials_placeholder")), U = F(() => n.emptyMessage || ie("general.no_matching_materials")), Y = F(() => n.modelValue !== void 0 && n.modelValue !== null ? n.modelValue : n.value !== void 0 && n.value !== null ? n.value : null), { floatingStyles: X, teleportTarget: I, syncFloatingFont: C } = Lc(
      i,
      s,
      {
        sizeApply({ rects: fe, availableWidth: se, availableHeight: te, elements: Ie }) {
          const qe = fe.reference.width, oe = Math.min(se, Math.max(qe, 360));
          Object.assign(Ie.floating.style, {
            maxHeight: `${Math.max(200, te)}px`,
            minWidth: `${qe}px`,
            width: `${oe}px`,
            maxWidth: `${se}px`
          });
        }
      },
      c
    ), S = F(() => Array.isArray(n.options));
    function B(fe) {
      return fe.map((se, te) => {
        const Ie = _a(ui(se), { fallback: se.name }), qe = [Ie.fullLabel, se.code, se.displayName].filter(Boolean).join(" ").toLowerCase(), oe = se._id || `idx-${te}`;
        return { ...se, _key: `${Ie.groupKey}|${oe}`, _summary: Ie, _haystack: qe };
      });
    }
    const q = F(() => S.value ? B(n.options ?? []) : []), E = F(() => S.value ? [] : B(v.value)), W = F(() => {
      if (S.value) {
        const fe = d.value.trim().toLowerCase();
        return fe ? q.value.filter((se) => se._haystack.includes(fe)) : q.value;
      }
      return E.value;
    }), ce = F(() => {
      const fe = Y.value;
      if (!fe) return null;
      if (S.value) {
        const Ie = fe.toUpperCase(), oe = q.value.find(
          (be) => typeof be.code == "string" && be.code.toUpperCase() === Ie
        ) || q.value.find((be) => je(be) === fe);
        if (oe) return oe;
      } else if (G.value && je(G.value) === fe)
        return B([G.value])[0];
      const se = { name: fe }, te = _a(ui(se), { fallback: fe });
      return { ...se, _key: `${te.groupKey}|stub`, _summary: te, _haystack: "" };
    }), De = F(() => Rw(ce.value?._summary?.productLabel));
    function je(fe) {
      const se = fe[n.valueKey];
      return se != null ? String(se) : null;
    }
    function pt(fe) {
      return je(fe) === Y.value;
    }
    const gt = F(() => !S.value || q.value.filter((fe) => !pt(fe)).length > 0);
    function Ze() {
      n.disabled || n.readonly || !c.value && !gt.value || (c.value = !c.value, c.value && (d.value = "", f.value = 0, _t(() => {
        C(), r.value?.focus(), !S.value && v.value.length === 0 && ge("");
      })));
    }
    function Je(fe) {
      G.value = fe;
      const se = je(fe);
      a("update:modelValue", se), a("update:value", se), a("select", fe), c.value = !1, d.value = "";
    }
    function xt() {
      G.value = null, a("update:modelValue", null), a("update:value", null), a("clear");
    }
    async function ge(fe) {
      if (!n.searchFn) return;
      const se = fe.toLowerCase(), te = R.get(se);
      if (te) {
        v.value = te;
        return;
      }
      if (fe.length > 0 && fe.length < n.minQueryLength) {
        v.value = [];
        return;
      }
      P && P.abort(), P = new AbortController(), h.value = !0;
      try {
        const Ie = await n.searchFn(fe);
        R.set(se, Ie), v.value = Ie;
      } catch (Ie) {
        if (Ie?.name === "CanceledError" || Ie?.code === "ERR_CANCELED") return;
        v.value = [];
      } finally {
        h.value = !1;
      }
    }
    function ke() {
      S.value || (b && clearTimeout(b), b = setTimeout(
        () => ge(d.value),
        n.debounceMs
      ));
    }
    Ge(Y, async (fe) => {
      if (!S.value) {
        if (!fe || !n.loadFn) {
          G.value = null;
          return;
        }
        if (je(G.value ?? {}) !== fe)
          try {
            const se = await n.loadFn(fe);
            se && (G.value = se, a("loaded", se));
          } catch {
          }
      }
    }, { immediate: !0 }), Jt(() => {
      if (S.value && Y.value) {
        const fe = q.value.find((se) => je(se) === Y.value);
        fe && a("loaded", fe);
      }
    });
    function it(fe) {
      switch (fe.key) {
        case "ArrowDown":
          fe.preventDefault(), f.value < W.value.length - 1 && f.value++;
          break;
        case "ArrowUp":
          fe.preventDefault(), f.value > 0 && f.value--;
          break;
        case "Enter":
          fe.preventDefault(), W.value[f.value] && Je(W.value[f.value]);
          break;
        case "Escape":
          fe.preventDefault(), c.value = !1;
          break;
      }
    }
    function We(fe) {
      if (!c.value) return;
      const se = fe.target;
      i.value?.contains(se) || s.value?.contains(se) || (c.value = !1);
    }
    return Ge(c, (fe) => {
      fe ? document.addEventListener("mousedown", We) : document.removeEventListener("mousedown", We);
    }), fs(() => {
      document.removeEventListener("mousedown", We), b && clearTimeout(b), P && P.abort();
    }), Ge(W, () => {
      f.value = 0;
    }), (fe, se) => ($(), J("div", {
      class: ht(["input-wrapper material-picker", { issue: e.issue, required: e.required, disabled: e.disabled, focused: c.value }])
    }, [
      e.label && e.enableLabel ? ($(), $e(si, {
        key: 0,
        id: le.value,
        label: e.label,
        required: e.required
      }, {
        default: pn(() => [
          mn(fe.$slots, "label", {}, () => [
            xn(ye(e.label), 1)
          ], !0)
        ]),
        _: 3
      }, 8, ["id", "label", "required"])) : ue("", !0),
      we("div", {
        ref_key: "triggerRef",
        ref: i,
        class: ht(["material-picker__wrapper", { focused: c.value, empty: !ce.value, "no-choice": !gt.value && !c.value }]),
        onClick: Ze
      }, [
        ce.value ? ($(), J("div", $w, [
          ce.value._summary.imageUrl ? ($(), J("img", {
            key: 0,
            src: ce.value._summary.imageUrl,
            class: "material-picker__thumb material-picker__thumb--lazy",
            loading: "lazy",
            alt: ce.value._summary.productLabel,
            onLoad: se[0] || (se[0] = (te) => te.target.classList.add("material-picker__thumb--loaded"))
          }, null, 40, Vw)) : ce.value.colorHex ? ($(), J("span", {
            key: 1,
            class: "material-picker__swatch",
            style: Wt({ background: ce.value.colorHex }),
            title: ce.value.color || "",
            "aria-hidden": "true"
          }, null, 12, Bw)) : De.value ? ($(), J("span", {
            key: 2,
            class: "material-picker__initials",
            title: ce.value._summary.productLabel,
            "aria-hidden": "true"
          }, ye(De.value), 9, qw)) : ue("", !0),
          we("span", Uw, [
            we("span", jw, ye(ce.value._summary.productLabel), 1),
            ce.value._summary.code ? ($(), J("span", Ww, ye(ce.value._summary.code), 1)) : ue("", !0)
          ]),
          ce.value._summary.brand ? ($(), J("span", Hw, ye(ce.value._summary.brand), 1)) : ue("", !0),
          e.typeBadge ? ($(), J("span", Gw, ye(e.typeBadge), 1)) : ue("", !0),
          e.nestingBadge ? ($(), J("span", {
            key: 5,
            class: "c-badge c-badge--light c-badge--sm material-picker__saw-badge",
            title: e.nestingBadge
          }, ye(e.nestingBadge), 9, Kw)) : ue("", !0)
        ])) : ($(), J("span", zw, ye(e.placeholder || _(ie)("general.select_placeholder")), 1)),
        ce.value && !e.disabled && e.allowClear ? ($(), J("button", {
          key: 2,
          type: "button",
          class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn material-picker__clear",
          "aria-label": _(ie)("stockFilter.clear_selection"),
          onClick: va(xt, ["stop"])
        }, "×", 8, Xw)) : ue("", !0)
      ], 2),
      ($(), $e(Va, {
        to: _(I),
        disabled: !_(I)
      }, [
        c.value ? ($(), J("div", {
          key: 0,
          ref_key: "floatingRef",
          ref: s,
          class: "material-picker__dropdown",
          style: Wt(_(X)),
          onMousedown: se[4] || (se[4] = va(() => {
          }, ["prevent"]))
        }, [
          we("div", Zw, [
            se[5] || (se[5] = we("span", {
              class: "material-picker__search-icon",
              "aria-hidden": "true"
            }, "⌕", -1)),
            Qi(we("input", {
              ref_key: "searchRef",
              ref: r,
              "onUpdate:modelValue": se[1] || (se[1] = (te) => d.value = te),
              type: "text",
              class: "material-picker__search",
              placeholder: M.value,
              onMousedown: se[2] || (se[2] = va(() => {
              }, ["stop"])),
              onInput: ke,
              onKeydown: it
            }, null, 40, Jw), [
              [Ul, d.value]
            ]),
            h.value ? ($(), J("span", Yw, "…")) : ue("", !0)
          ]),
          we("div", Qw, [
            W.value.length === 0 ? ($(), J("div", e0, ye(U.value), 1)) : ue("", !0),
            ($(!0), J(Dt, null, fn(W.value, (te, Ie) => ($(), J("div", {
              key: te._key,
              class: ht(["material-picker__option", {
                highlighted: Ie === f.value,
                selected: pt(te)
              }]),
              role: "option",
              "aria-selected": pt(te),
              onMousedown: va((qe) => Je(te), ["prevent"]),
              onMouseenter: (qe) => f.value = Ie
            }, [
              te._summary.imageUrl ? ($(), J("img", {
                key: 0,
                src: te._summary.imageUrl,
                class: "material-picker__thumb material-picker__thumb--lazy",
                loading: "lazy",
                alt: te._summary.productLabel,
                onLoad: se[3] || (se[3] = (qe) => qe.target.classList.add("material-picker__thumb--loaded"))
              }, null, 40, n0)) : te.colorHex ? ($(), J("span", {
                key: 1,
                class: "material-picker__swatch",
                style: Wt({ background: te.colorHex }),
                title: te.color || "",
                "aria-hidden": "true"
              }, null, 12, a0)) : ue("", !0),
              we("span", i0, [
                we("span", s0, ye(te._summary.productLabel), 1),
                te._summary.code ? ($(), J("span", o0, ye(te._summary.code), 1)) : ue("", !0)
              ]),
              te._summary.brand ? ($(), J("span", r0, ye(te._summary.brand), 1)) : ue("", !0)
            ], 42, t0))), 128))
          ])
        ], 36)) : ue("", !0)
      ], 8, ["to", "disabled"]))
    ], 2));
  }
}), c0 = /* @__PURE__ */ On(l0, [["__scopeId", "data-v-33730b12"]]), u0 = ["id", "data-field", "data-index", "disabled"], yu = /* @__PURE__ */ St({
  __name: "FaceExtraButton",
  props: {
    type: {},
    inputShape: { default: null },
    open: { type: Boolean, default: !1 },
    id: { default: "" },
    disabled: { type: Boolean, default: !1 },
    index: { default: 0 }
  },
  emits: ["clicked"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = F(() => n.type === "finish" ? ["fass", "spray-can"] : ["fass", "planing"]), s = F(() => !!n.inputShape && Ma(n.inputShape, n.type, "face.a")), r = F(() => !!n.inputShape && Ma(n.inputShape, n.type, "face.b")), c = () => {
      n.disabled || a("clicked");
    };
    return (d, f) => {
      const h = Ba("Icon");
      return $(), J("button", {
        id: e.id,
        class: ht(["c-btn", [`${e.type}-button`, {
          "face-a": s.value,
          "face-b": r.value,
          selected: e.open
        }]]),
        "data-field": e.type,
        "data-index": e.index,
        type: "button",
        tabindex: "0",
        disabled: e.disabled,
        onClick: c
      }, [
        ct(h, { icon: i.value }, null, 8, ["icon"])
      ], 10, u0);
    };
  }
}), d0 = { inheritAttrs: !1 }, f0 = /* @__PURE__ */ St({
  ...d0,
  __name: "FinishButton",
  setup(e) {
    return (t, n) => ($(), $e(yu, Sn({ type: "finish" }, t.$attrs), null, 16));
  }
});
function p0(e) {
  return e.machining ? "toData" in e.machining ? e.machining.toData() : e.machining : { holes: [], hingeHoles: [], corners: {} };
}
function m0(e) {
  const t = p0(e);
  return t ? !!(t.holes && t.holes.length > 0 || t.hingeHoles && t.hingeHoles.length > 0 || t.corners && Object.values(t.corners).some((n) => n && n.type && n.size > 0)) : !1;
}
const h0 = St({
  name: "MachiningButton",
  props: {
    inputShape: {
      type: Object,
      default: null
    },
    id: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["open"],
  computed: {
    hasMachining() {
      return m0(this.inputShape);
    },
    disabledOrReadonly() {
      return this.disabled || !!this.inputShape?.readonly;
    }
  },
  methods: {
    openMachining() {
      this.disabled || this.$emit("open");
    }
  }
}), g0 = ["id", "disabled"];
function b0(e, t, n, a, i, s) {
  const r = Ba("Icon");
  return $(), J("button", {
    id: e.id,
    class: ht(["c-btn machining-button", { selected: e.hasMachining }]),
    type: "button",
    disabled: e.disabled,
    onClick: t[0] || (t[0] = (...c) => e.openMachining && e.openMachining(...c))
  }, [
    ct(r, { icon: ["fass", "machining"] })
  ], 10, g0);
}
const v0 = /* @__PURE__ */ On(h0, [["render", b0]]), y0 = St({
  name: "CustomProductsButton",
  props: {
    inputShape: {
      type: Object,
      default: null
    },
    id: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["open"],
  computed: {
    hasSelections() {
      const e = this.inputShape?.extras?.machining ?? null, t = this.inputShape?.extras?.addon?.[""] ?? null;
      return !!(e && Object.keys(e).length || t && Object.values(t).some((n) => n !== !1 && n !== "" && n !== 0 && n !== void 0 && n !== null));
    }
  },
  methods: {
    open() {
      this.disabled || this.$emit("open");
    }
  }
}), w0 = ["id", "disabled"];
function k0(e, t, n, a, i, s) {
  const r = Ba("Icon");
  return $(), J("button", {
    id: e.id,
    class: ht(["c-btn custom-products-button", { selected: e.hasSelections }]),
    type: "button",
    disabled: e.disabled,
    onClick: t[0] || (t[0] = (...c) => e.open && e.open(...c))
  }, [
    ct(r, { icon: ["fass", "box"] })
  ], 10, w0);
}
const S0 = /* @__PURE__ */ On(y0, [["render", k0]]), x0 = ["id", "aria-label"], I0 = /* @__PURE__ */ St({
  __name: "OrientationButton",
  props: {
    id: { default: "" },
    orientationModel: { default: 0 },
    rectangleType: { default: null },
    rectangle: { default: () => null },
    shapeOrientation: { default: "" },
    stockGrain: { default: "n" },
    disabled: { type: Boolean, default: !1 },
    debug: { type: Boolean, default: !1 }
  },
  emits: ["updateOrientation"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = ee(0), s = ee(!1), r = (q, E, W, ce) => {
      if (!rt(W) || E === 0)
        return q;
      const De = c();
      return E === 1 || E === 2 && ce !== "n" && q ? De : q;
    }, c = (q) => {
      const E = { ...n, ...q };
      return !E.rectangle || !rt(E.rectangle) ? "" : E.orientationModel === 0 ? Y.value : mp(
        E.orientationModel,
        E.stockGrain,
        E.rectangle.l,
        E.rectangle.w
      );
    }, d = () => {
      if (n.disabled || M.value.length <= 1)
        return;
      const q = f(Y.value);
      "multiEdit" in n.rectangle && n.rectangle.multiEdit && Y.value === "" && i.value !== q && i.value === 0 && (i.value = q);
      let W = null;
      [1, 2].includes(n.orientationModel) ? W = b() : W = h(), i.value = W;
    }, f = (q) => {
      const E = M.value.findIndex((W) => W === q);
      return E === -1 ? 0 : E;
    }, h = () => {
      let q = i.value + 1;
      return q > M.value.length - 1 && (q = 0), q;
    }, b = () => {
      let q = 0;
      if (Y.value === "") {
        const E = c();
        q = M.value.findIndex((W) => W === E);
      } else
        q = M.value.findIndex((E) => E === "");
      return q;
    }, P = (q) => {
      a("updateOrientation", q);
    }, v = () => {
      const q = Y.value;
      if ("multiEdit" in n.rectangle && n.rectangle.multiEdit)
        return q === " " ? " " : q === "" ? "" : q === "l" ? "l" : q === "w" ? "w" : "default";
      switch (n.orientationModel) {
        case 0:
          return q === " " ? " " : q ? n.stockGrain === "n" ? q || n.shapeOrientation || "default" : n.stockGrain === "w" ? q === "w" ? "w" : "l" : q === "l" ? "l" : "w" : "default";
        case 1:
          return q === " " ? " " : q ? n.stockGrain === "n" ? q || n.shapeOrientation || "default" : n.stockGrain === "w" ? q === "w" ? "w" : "l" : q === "l" ? "l" : "w" : "default";
        case 2:
          return q === " " ? " " : q ? n.stockGrain === "n" ? q || n.shapeOrientation || "default" : n.stockGrain === "w" ? q === "w" ? "w" : "l" : q === "l" ? "l" : "w" : "default";
        default:
          return "default";
      }
    }, R = () => {
      if (!n.rectangle)
        return;
      if ("multiEdit" in n.rectangle && n.rectangle.multiEdit && !Y.value) {
        le("");
        return;
      }
      const q = r(
        Y.value,
        n.orientationModel,
        n.rectangle,
        n.stockGrain
      );
      if (q !== Y.value) {
        le(q);
        return;
      }
      if (!s.value || i.value === -1) {
        const E = f(Y.value);
        i.value = E;
      }
      if (rt(n.rectangle)) {
        if (n.orientationModel === 1) {
          const E = I.value ? c() : Y.value;
          le(E);
          return;
        }
        if (n.orientationModel === 2) {
          let E;
          I.value ? E = n.stockGrain !== "n" ? c() : "" : E = Y.value, le(E);
        }
      }
    }, G = ee(!1), le = (q) => {
      const E = f(q);
      G.value = !0, i.value = E, G.value = !1, P(q);
    }, M = F(() => {
      if (!n.rectangle) return ["l", "w"];
      if (aa(n.rectangle)) return ["l", "w"];
      let q = ["", "l", "w"];
      return n.rectangle.multiEdit ? [" ", "", "l", "w"] : (U.value && (q = q.filter((E) => E !== "w")), q);
    }), U = F(() => rt(n.rectangle) || js(n.rectangle) ? n.rectangle.isSquare : n.rectangleType && n.rectangle?.l && n.rectangle?.w ? n.rectangle?.l === n.rectangle?.w : !1), Y = F(() => {
      let q = "";
      if (aa(n.rectangle))
        q = n.rectangle.direction === "horizontal" ? "l" : "w";
      else if (rt(n.rectangle)) {
        const E = n.rectangle.orientationLock;
        q = E === null ? "" : E;
      } else if (js(n.rectangle)) {
        const W = n.rectangle.grain ?? "";
        W === "l" || W === "w" || W === "" || W === " " ? q = W : q = "";
      }
      return q;
    }), X = F(() => aa(n.rectangle) || !n.rectangle ? {
      l: null,
      w: null
    } : {
      l: n.rectangle.l,
      w: n.rectangle.w
    }), I = F(() => !X.value.l && !X.value.w), C = F(() => aa(n.rectangle) ? !1 : Hi(
      n.orientationModel,
      n.stockGrain,
      n.rectangle,
      n.rectangleType,
      n.shapeOrientation
    )), S = F(() => {
      if (!n.rectangle)
        return n.shapeOrientation ? "noGrain" : "freeRotation";
      if (js(n.rectangle) || n.rectangleType === "stock") {
        const De = n.rectangle.grain;
        return "multiEdit" in n.rectangle && n.rectangle.multiEdit ? {
          " ": "noGrain",
          // Clear to no grain
          "": "noChange",
          // No change
          l: "grainLeftRight",
          // Grain along length
          w: "grainTopBottom"
          // Grain along width
        }[De] || "noGrain" : {
          "": "noGrain",
          // No grain
          l: "grainLeftRight",
          // Grain along length
          w: "grainTopBottom"
          // Grain along width
        }[De] || "noGrain";
      }
      const q = {
        n: { " ": "freeRotation", "": "noChange", l: "leftRight", w: "leftRight", default: "freeRotation" },
        y: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        l: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        w: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        default: { " ": "freeRotation", "": "noChange", l: "leftRight", w: "topBottom", default: "freeRotation" }
      }, E = n.stockGrain || "default";
      let W = "default";
      rt(n.rectangle) || n.rectangleType === "shape" ? W = v() : aa(n.rectangle) && (W = n.rectangle.direction || "default");
      const ce = q[E]?.[W];
      return ce || q[E]?.default || "freeRotation";
    }), B = F(() => ({
      delete: "trash",
      noChange: "no-change",
      freeRotation: "arrows-rotate",
      leftRight: "arrows-left-right",
      topBottom: "arrows-up-down",
      grainLeftRight: "grain-h",
      grainTopBottom: "grain-v",
      noGrain: "no-grain"
    })[S.value]);
    return Ge(i, (q, E) => {
      s.value && E !== void 0 && (G.value || P(M.value[q]));
    }, { immediate: !1 }), Ge(X, (q, E) => {
      if (!n.rectangle || n.orientationModel === 0 || !rt(n.rectangle) || rt(n.rectangle) && (n.orientationModel === 2 && E.l && E.w && !Y.value || n.stockGrain === "n" && !Y.value))
        return;
      const W = c();
      Y.value !== W && P(W);
    }, { immediate: !1 }), Ge(() => n.stockGrain, (q, E) => {
      q !== E && R();
    }, { immediate: !0 }), Jt(() => {
      R(), _t(() => s.value = !0);
    }), (q, E) => {
      const W = Ba("Icon");
      return $(), J("button", {
        type: "button",
        id: e.id,
        class: ht(["c-btn orientation-button", { rot: C.value, square: U.value, disabled: e.disabled, [S.value]: !0 }]),
        tabindex: "0",
        "aria-label": _(ie)("general.part_orientation"),
        onClick: d
      }, [
        ct(W, { name: B.value }, null, 8, ["name"])
      ], 10, x0);
    };
  }
}), P0 = { inheritAttrs: !1 }, C0 = /* @__PURE__ */ St({
  ...P0,
  __name: "PlaningButton",
  setup(e) {
    return (t, n) => ($(), $e(yu, Sn({ type: "planing" }, t.$attrs), null, 16));
  }
});
function L0(e, t, n) {
  let a = null;
  Ge(
    () => e.value ? { l: e.value.l, w: e.value.w } : null,
    (i) => {
      const s = typeof t == "number" ? t : t.value;
      if (!dp(s) || !i || !e.value) return;
      const r = i.w > i.l;
      if (a === null) {
        a = r;
        return;
      }
      if (a !== r) {
        const c = fp(s);
        for (const d of c)
          Gf(e.value, d);
        a = r;
      }
    },
    { immediate: !0 }
  );
}
const T0 = {
  key: 0,
  class: "info"
}, E0 = ["disabled"], A0 = /* @__PURE__ */ St({
  __name: "CheckoutField",
  props: {
    field: {
      type: Object,
      required: !0
    },
    item: {
      type: Object,
      required: !0
    },
    index: {
      type: Number,
      required: !0
    },
    typePrefix: {
      type: String,
      required: !0
    },
    numberFormat: {
      type: String,
      default: "decimal"
    },
    multiEdit: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    enableLabel: {
      type: Boolean,
      default: !1
    },
    stockGrain: {
      type: String,
      default: "n"
    },
    orientationModel: {
      type: Number,
      default: 0
    },
    bandingEnabled: {
      type: Object,
      default: null
    },
    materialOptions: {
      type: Array,
      default: () => []
    },
    // Optional rich material items used by the searchable MaterialPicker.
    // When omitted, the field falls back to the legacy <select> driven by
    // `materialOptions` so older callers keep working.
    materialItems: {
      type: Array,
      default: () => []
    },
    thicknessOptions: {
      type: Array,
      default: () => []
    },
    widthOptions: {
      type: Array,
      default: () => []
    },
    issue: {
      type: Boolean,
      default: !1
    },
    warning: {
      type: Boolean,
      default: !1
    },
    fullStockDisabled: {
      type: Boolean,
      default: !1
    },
    materialExtrasDisabled: {
      type: Object,
      default: () => ({ banding: !1, finish: !1, planing: !1, machining: !1 })
    }
  },
  emits: ["update", "validation", "blur", "open-banding", "open-machining", "open-custom-products", "open-finish", "open-planing", "open-image-upload"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = F(() => n.field.name === "banding" && rt(n.item) ? n.item : null);
    L0(i, yn(n, "orientationModel"));
    const s = ["orientationLock", "banding", "bandingOptions", "machining", "finish", "planing", "imageUpload"], r = F(() => s.includes(n.field.name) || n.field.name === "material" && n.typePrefix === "part" || n.field.name === "t" && n.thicknessOptions?.length > 0 || n.field.name === "w" && n.widthOptions?.length > 0), c = F(() => {
      try {
        const I = n.field.propertyPath || n.field.name;
        return I.includes(".") ? Zt(n.item, I) ?? null : n.item[I] ?? null;
      } catch (I) {
        return console.error("[CheckoutField] Error getting field value:", I), null;
      }
    }), d = F(() => {
      if (n.field.custom && n.field.type) {
        const S = n.field.type;
        if (["checkbox", "select", "string", "integer", "unitDependent"].includes(S))
          return S;
      }
      const I = {
        number: "unitDependent",
        integer: "integer",
        string: "string",
        boolean: "checkbox",
        enum: "select"
      };
      if (n.field.name === "q") return "integer";
      if (n.field.name === "cost") return "string";
      if (n.field.name === "autoAdd") return "checkbox";
      if (n.field.name === "material" && n.typePrefix === "stock") return "string";
      if (["l", "w", "t", "trim"].includes(n.field.name)) return "unitDependent";
      const C = I[n.field.type];
      return C || "string";
    }), f = F(() => n.field.output ? n.field.output : null), h = F(() => n.field.options || []), b = F(() => !!(n.readonly || n.item?.readonly || n.fullStockDisabled)), P = F(() => n.item.isNew ? !1 : Jr(n.item, [n.field.name])), v = F(() => n.item.isNew ? !1 : Jr(n.item, [n.field.name], !0)), R = F(() => n.multiEdit || n.item.isNew || !1), G = F(() => n.materialOptions?.length > 0 && rt(n.item) ? !n.item.material : !1), le = F(() => n.widthOptions?.length === 1), M = F(() => n.field.info ? typeof n.field.info == "string" ? n.field.info : typeof n.field.info == "object" && c.value !== null && n.field.info[c.value] || null : null), U = (I) => {
      a("update", I);
    }, Y = (I, C) => {
      a("validation", I, C);
    }, X = () => {
      a("blur");
    };
    return (I, C) => r.value ? ($(), J(Dt, { key: 1 }, [
      e.field.name === "orientationLock" ? ($(), $e(I0, {
        key: 0,
        rectangle: e.item,
        "stock-grain": e.stockGrain,
        "orientation-model": e.orientationModel,
        "button-background": "#2c8d8f",
        disabled: b.value,
        onUpdateOrientation: U
      }, null, 8, ["rectangle", "stock-grain", "orientation-model", "disabled"])) : e.field.name === "banding" ? ($(), $e(Nw, {
        key: 1,
        "input-shape": _(rt)(e.item) ? e.item : null,
        open: e.bandingEnabled?.autoId === e.item.autoId,
        "stock-grain": e.stockGrain,
        "orientation-model": e.orientationModel,
        index: e.index,
        disabled: b.value || e.materialExtrasDisabled?.banding,
        onClicked: C[0] || (C[0] = (S) => I.$emit("open-banding"))
      }, null, 8, ["input-shape", "open", "stock-grain", "orientation-model", "index", "disabled"])) : e.field.name === "finish" ? ($(), $e(f0, {
        key: 2,
        "input-shape": _(rt)(e.item) ? e.item : null,
        open: !1,
        index: e.index,
        disabled: b.value || e.materialExtrasDisabled?.finish,
        onClicked: C[1] || (C[1] = (S) => I.$emit("open-finish"))
      }, null, 8, ["input-shape", "index", "disabled"])) : e.field.name === "planing" ? ($(), $e(C0, {
        key: 3,
        "input-shape": _(rt)(e.item) ? e.item : null,
        open: !1,
        index: e.index,
        disabled: b.value || e.materialExtrasDisabled?.planing,
        onClicked: C[2] || (C[2] = (S) => I.$emit("open-planing"))
      }, null, 8, ["input-shape", "index", "disabled"])) : e.field.name === "machining" ? ($(), $e(v0, {
        key: 4,
        "input-shape": _(rt)(e.item) ? e.item : null,
        disabled: b.value || e.materialExtrasDisabled?.machining,
        onOpen: C[3] || (C[3] = (S) => I.$emit("open-machining"))
      }, null, 8, ["input-shape", "disabled"])) : e.field.name === "customProducts" ? ($(), $e(S0, {
        key: 5,
        "input-shape": _(rt)(e.item) ? e.item : null,
        disabled: b.value,
        onOpen: C[4] || (C[4] = (S) => I.$emit("open-custom-products"))
      }, null, 8, ["input-shape", "disabled"])) : e.field.name === "material" && e.typePrefix === "part" && e.materialItems && e.materialItems.length > 0 ? ($(), $e(c0, {
        key: 6,
        id: `${e.typePrefix}-material-${e.index}`,
        value: c.value,
        options: e.materialItems,
        "value-key": "materialKey",
        label: _(ie)(e.field.label || "fields.material"),
        placeholder: _(ie)(e.field.placeholder || "fields.material"),
        "enable-label": !1,
        disabled: e.field.disabled || b.value || e.readonly,
        required: e.field.required || !1,
        issue: P.value,
        "allow-clear": !1,
        "onUpdate:value": U
      }, null, 8, ["id", "value", "options", "label", "placeholder", "disabled", "required", "issue"])) : e.field.name === "material" && e.typePrefix === "part" ? ($(), $e(oi, {
        key: 7,
        id: `${e.typePrefix}-material-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: _(ie)(e.field.label || "fields.material"),
        placeholder: _(ie)(e.field.placeholder || "fields.material"),
        "enable-label": !1,
        output: "string",
        options: e.materialOptions,
        "select-first-option-disabled": !0,
        disabled: !e.materialOptions?.length,
        required: !1,
        text: {
          select: _(ie)("actions.select"),
          delete: _(ie)("actions.delete")
        },
        "onUpdate:value": U,
        onValidation: Y
      }, {
        default: pn(() => [
          mn(I.$slots, "default")
        ]),
        _: 3
      }, 8, ["id", "data-field", "data-index", "value", "label", "placeholder", "options", "disabled", "text"])) : e.field.name === "t" && e.thicknessOptions?.length > 0 ? ($(), $e(oi, {
        key: 8,
        id: `${e.typePrefix}-${e.field.name}-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: _(ie)(e.field.label || "fields.t"),
        "enable-label": !1,
        options: e.thicknessOptions,
        readonly: e.readonly,
        disabled: G.value,
        required: e.field.required || !1,
        "number-format": e.numberFormat,
        text: {
          select: _(ie)("actions.select"),
          delete: _(ie)("actions.delete")
        },
        output: "number",
        "onUpdate:value": U,
        onValidation: Y
      }, null, 8, ["id", "data-field", "data-index", "value", "label", "options", "readonly", "disabled", "required", "number-format", "text"])) : e.field.name === "w" && e.widthOptions?.length > 0 ? ($(), $e(oi, {
        key: 9,
        id: `${e.typePrefix}-${e.field.name}-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: _(ie)(e.field.label || "fields.w"),
        "enable-label": !1,
        options: e.widthOptions,
        readonly: e.readonly,
        disabled: le.value,
        required: e.field.required || !1,
        "number-format": e.numberFormat,
        text: {
          select: _(ie)("actions.select"),
          delete: _(ie)("actions.delete")
        },
        output: "number",
        "onUpdate:value": U,
        onValidation: Y
      }, null, 8, ["id", "data-field", "data-index", "value", "label", "options", "readonly", "disabled", "required", "number-format", "text"])) : e.field.name === "imageUpload" ? ($(), J("button", {
        key: 10,
        type: "button",
        disabled: e.readonly,
        onClick: C[5] || (C[5] = (S) => I.$emit("open-image-upload"))
      }, [
        ct(_(ns), { icon: ["fass", "image"] })
      ], 8, E0)) : ue("", !0)
    ], 64)) : ($(), $e(oi, {
      key: 0,
      id: `${e.typePrefix}-${e.field.name}-${e.index}`,
      "data-field": e.field.name,
      "data-index": e.index,
      type: d.value,
      value: c.value,
      label: _(ie)(e.field.label || e.field.name),
      placeholder: _(ie)(e.field.placeholder || e.field.name),
      "enable-label": e.enableLabel,
      output: f.value,
      options: h.value,
      "select-first-option-disabled": e.field.selectFirstOptionDisabled ?? !0,
      disabled: e.field.disabled || b.value,
      readonly: e.readonly || e.field.readonly,
      required: e.field.required || !1,
      "allow-zero": e.field.allowZero ?? !1,
      "true-value": e.field.trueValue ?? !0,
      "false-value": e.field.falseValue ?? !1,
      default: e.field.defaultValue,
      "number-format": e.numberFormat,
      min: e.field.min || null,
      max: e.field.max || null,
      "multi-edit": e.multiEdit,
      text: e.field.text,
      issue: P.value,
      warning: v.value,
      "disable-required-validation": R.value,
      "onUpdate:value": U,
      onValidation: Y,
      onBlur: X
    }, {
      default: pn(() => [
        M.value ? ($(), J("p", T0, [
          ct(_(ns), { icon: ["fass", "info-circle"] }),
          xn(" " + ye(M.value), 1)
        ])) : ue("", !0),
        mn(I.$slots, "default")
      ]),
      _: 3
    }, 8, ["id", "data-field", "data-index", "type", "value", "label", "placeholder", "enable-label", "output", "options", "select-first-option-disabled", "disabled", "readonly", "required", "allow-zero", "true-value", "false-value", "default", "number-format", "min", "max", "multi-edit", "text", "issue", "warning", "disable-required-validation"]));
  }
}), jn = window.__topLayerDialogStack ?? (window.__topLayerDialogStack = ee([]));
function ji(e) {
  return !!e && (e.matches?.(":popover-open") || e.open);
}
const ds = /* @__PURE__ */ new Set();
function Bl(e, t) {
  e.inert = t, t ? ds.add(e) : ds.delete(e);
}
function O0(e) {
  const t = [];
  let n = e.parentElement;
  for (; n && n !== document.body; )
    t.push(n), n = n.parentElement;
  return t;
}
function oo() {
  for (const r of ds) r.inert = !1;
  ds.clear();
  const e = jn.value, t = e[e.length - 1], n = t?.el ?? null, a = !!t?.modal, i = n ? new Set(O0(n)) : /* @__PURE__ */ new Set(), s = (r) => {
    for (const c of Array.from(r.children)) {
      const d = c;
      if (d === n) {
        d.inert = !1;
        continue;
      }
      if (i.has(d)) {
        d.inert = !1, s(d);
        continue;
      }
      if (d.matches?.(":popover-open")) {
        d.inert = !1;
        continue;
      }
      Bl(d, a);
    }
  };
  s(document.body);
  for (const r of e)
    r.el && r !== t && Bl(r.el, !0);
  M0();
}
const ro = window;
function M0() {
  const e = document.documentElement, t = jn.value.some((a) => a.modal), n = ro.__topLayerScrollLock ?? null;
  if (t && !n) {
    const a = window.innerWidth - e.clientWidth;
    if (ro.__topLayerScrollLock = { overflow: e.style.overflow, paddingRight: e.style.paddingRight }, a > 0) {
      const i = parseFloat(getComputedStyle(e).paddingRight) || 0;
      e.style.paddingRight = `${i + a}px`;
    }
    e.style.overflow = "hidden";
  } else !t && n && (e.style.overflow = n.overflow, e.style.paddingRight = n.paddingRight, ro.__topLayerScrollLock = null);
}
function F0() {
  const e = document.getElementById("smartcut-notices");
  e?.matches(":popover-open") && (e.hidePopover(), e.showPopover());
}
function N0(e, t = {}) {
  const n = /* @__PURE__ */ Symbol("top-layer-dialog"), a = F(() => jn.value.findIndex((f) => f.token === n));
  function i() {
    const f = e.value;
    if (!f || ji(f)) return;
    typeof f.showPopover == "function" ? f.showPopover() : typeof f.showModal == "function" ? f.showModal() : f.setAttribute("open", "");
    const h = t.modal ? t.modal() : !0;
    jn.value.some((b) => b.token === n) || jn.value.push({ token: n, el: f, modal: h }), oo(), F0();
  }
  function s() {
    const f = e.value;
    !f || !ji(f) || (f.matches?.(":popover-open") && typeof f.hidePopover == "function" ? f.hidePopover() : f.open ? f.close() : f.removeAttribute("open"));
  }
  function r() {
    const f = jn.value.findIndex((b) => b.token === n);
    if (f < 0) return !1;
    const [h] = jn.value.splice(f, 1);
    return h?.el && (h.el.inert = !1), oo(), !0;
  }
  function c(f) {
    return f.newState === "closed" ? r() : !1;
  }
  function d() {
    const f = e.value;
    f && ji(f) && s();
    const h = jn.value.findIndex((b) => b.token === n);
    h >= 0 && jn.value.splice(h, 1), f && (f.inert = !1), oo();
  }
  return { show: i, close: s, onClosed: r, onToggle: c, cleanup: d, isShown: ji, stackIndex: a };
}
const _0 = {
  key: 0,
  class: "base-dialog__header"
}, D0 = ["aria-label"], R0 = {
  key: 1,
  class: "base-dialog__footer"
}, $0 = /* @__PURE__ */ St({
  __name: "BaseDialog",
  props: {
    open: { type: Boolean, default: void 0 },
    title: {},
    size: { default: "md" },
    closeOnBackdrop: { type: Boolean, default: !0 },
    compact: { type: Boolean, default: !0 },
    bodyForm: { type: Boolean, default: !1 },
    modal: { type: Boolean, default: !0 },
    teleport: { type: Boolean, default: !0 }
  },
  emits: ["update:open", "opened", "closed"],
  setup(e, { expose: t, emit: n }) {
    const a = e, i = n, s = ee(null), r = ee(null), c = ee(null), d = ee({});
    function f() {
      const S = c.value;
      if (!S) return;
      const B = getComputedStyle(S);
      d.value = {
        "font-family": B.fontFamily,
        "font-size": B.fontSize,
        "line-height": B.lineHeight,
        color: B.color
      };
    }
    const {
      show: h,
      close: b,
      onClosed: P,
      cleanup: v,
      isShown: R,
      stackIndex: G
    } = N0(s, { modal: () => a.modal }), le = F(() => ({
      "base-dialog__body--form": a.bodyForm,
      "smartcut-content": a.compact
    })), M = F(() => ({ ...d.value }));
    function U() {
      const S = s.value;
      !S || R(S) || (f(), h(), i("opened"));
    }
    function Y() {
      P() && (i("update:open", !1), i("closed"));
    }
    function X(S) {
      S.newState === "closed" && Y();
    }
    function I() {
      b();
    }
    function C(S) {
      a.closeOnBackdrop && S.target === s.value && b();
    }
    return Ge(() => a.open, (S, B) => {
      S !== void 0 && (S && !B ? U() : !S && B && b());
    }), Jt(() => {
      a.open === !0 && U();
    }), fs(() => {
      v();
    }), t({
      show: U,
      close: b,
      dialogRef: s,
      bodyRef: r
    }), (S, B) => ($(), J(Dt, null, [
      we("span", {
        ref_key: "anchorRef",
        ref: c,
        class: "base-dialog__anchor",
        "aria-hidden": "true"
      }, null, 512),
      ($(), $e(Va, {
        to: "body",
        disabled: !e.teleport
      }, [
        we("dialog", {
          ref_key: "dialogRef",
          ref: s,
          popover: "manual",
          class: ht(["base-dialog", [`base-dialog--${e.size}`, { "base-dialog--compact": e.compact, "base-dialog--stacked": _(G) > 0 }]]),
          style: Wt(M.value),
          onClick: C,
          onToggle: X,
          onClose: Y,
          onKeydown: jl(I, ["esc"])
        }, [
          S.$slots.header || e.title ? ($(), J("header", _0, [
            mn(S.$slots, "header", {}, () => [
              we("h3", null, ye(e.title), 1),
              we("button", {
                type: "button",
                class: "base-dialog__close",
                "aria-label": _(ie)("actions.close"),
                onClick: B[0] || (B[0] = //@ts-ignore
                (...q) => _(b) && _(b)(...q))
              }, "×", 8, D0)
            ])
          ])) : ue("", !0),
          we("div", {
            ref_key: "bodyRef",
            ref: r,
            class: ht(["base-dialog__body", le.value])
          }, [
            mn(S.$slots, "default")
          ], 2),
          S.$slots.footer ? ($(), J("footer", R0, [
            mn(S.$slots, "footer", { close: _(b) })
          ])) : ue("", !0)
        ], 38)
      ], 8, ["disabled"]))
    ], 64));
  }
}), V0 = { class: "full-stock-dialog__intro" }, B0 = { class: "full-stock-dialog__options" }, q0 = ["onClick"], U0 = { class: "full-stock-dialog__dim" }, j0 = {
  key: 0,
  class: "full-stock-dialog__price"
}, W0 = ["onClick"], H0 = /* @__PURE__ */ St({
  __name: "FullStockDialog",
  props: {
    open: { type: Boolean },
    options: {},
    materialLabel: {},
    thickness: {},
    formatPrice: { type: Function }
  },
  emits: ["update:open", "pick", "cancel"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = F({
      get: () => n.open,
      set: (h) => a("update:open", h)
    }), s = F(() => ie("ecommerce.fullStock.title")), r = F(() => {
      const h = [];
      n.materialLabel && h.push(n.materialLabel), n.thickness != null && n.thickness !== "" && h.push(`${n.thickness}mm`);
      const b = h.join(" · ");
      return b ? dn("ecommerce.fullStock.hint_for", { context: b }) : ie("ecommerce.fullStock.hint");
    });
    let c = !1;
    function d(h) {
      c = !0, a("pick", h), a("update:open", !1);
    }
    function f() {
      c || a("cancel"), c = !1;
    }
    return (h, b) => ($(), $e($0, {
      open: i.value,
      "onUpdate:open": b[0] || (b[0] = (P) => i.value = P),
      title: s.value,
      size: "sm",
      onClosed: f
    }, {
      footer: pn(({ close: P }) => [
        we("button", {
          type: "button",
          class: "c-btn c-btn--ghost",
          onClick: P
        }, ye(_(ie)("actions.cancel")), 9, W0)
      ]),
      default: pn(() => [
        we("div", V0, ye(r.value), 1),
        we("ul", B0, [
          ($(!0), J(Dt, null, fn(e.options, (P) => ($(), J("li", {
            key: `${P.l}x${P.w}`,
            class: "full-stock-dialog__option"
          }, [
            we("button", {
              type: "button",
              class: "full-stock-dialog__option-btn",
              onClick: (v) => d(P)
            }, [
              we("span", U0, ye(P.l) + " × " + ye(P.w), 1),
              P.cost != null && e.formatPrice ? ($(), J("span", j0, ye(e.formatPrice(P.cost)), 1)) : ue("", !0)
            ], 8, q0)
          ]))), 128))
        ])
      ]),
      _: 1
    }, 8, ["open", "title"]));
  }
}), G0 = /* @__PURE__ */ On(H0, [["__scopeId", "data-v-8ee0122e"]]), K0 = { class: "checkout-calculator-wrapper" }, z0 = { class: "credit__label" }, X0 = ["innerHTML"], Z0 = {
  key: 0,
  class: "row table-heading"
}, J0 = ["data-tour"], Y0 = {
  key: 0,
  class: "cell center"
}, Q0 = {
  key: 1,
  class: "cell del"
}, ek = ["id"], tk = ["onClick"], nk = ["data-tour"], ak = {
  key: 0,
  class: "cell"
}, ik = ["onClick"], sk = {
  key: 1,
  class: "cell"
}, ok = ["disabled", "aria-label", "title", "onClick"], rk = { class: "cell" }, lk = ["disabled", "aria-label", "onClick"], ck = {
  key: 4,
  class: "pagination-controls"
}, uk = { class: "c-btn-group" }, dk = ["disabled"], fk = ["disabled"], pk = { class: "pagination-info" }, mk = ["disabled"], hk = ["disabled"], gk = { class: "button-wrapper main" }, bk = ["aria-label"], vk = ["aria-label", "title", "disabled"], yk = ["aria-label"], wk = { id: "part-count" }, kk = {
  key: 5,
  class: "calculate-disabled-reason",
  role: "status"
}, Sk = {
  key: 8,
  id: "messages"
}, xk = {
  key: 0,
  class: "heading"
}, Ik = { class: "content" }, Pk = {
  key: 0,
  id: "progress"
}, Ck = { class: "calc-progress" }, Lk = {
  class: "calc-progress__status",
  role: "status",
  "aria-live": "polite"
}, Tk = ["aria-valuemax", "aria-valuenow", "aria-label"], Ek = { id: "diagram-wrapper" }, Ak = {
  key: 0,
  id: "stack"
}, Ok = {
  key: 3,
  class: "debug"
}, Mk = 0.55, ql = "orientationLock", Fk = 1e3, Nk = /* @__PURE__ */ St({
  __name: "EcommerceCalculator",
  props: {
    inputStock: {
      type: Array,
      default: () => []
    },
    findExtrasPrice: {
      type: Function,
      required: !0
    },
    formatPrice: {
      type: Function,
      required: !0
    },
    inputType: {
      type: String,
      default: "manual"
    },
    // This shop's `ecommerce.slug`, sent with the calculation so the server can
    // bind the job to the account behind the shop. Only a PLATFORM-hosted shop
    // needs it — a custom-domain shop is resolved from the request host — so it
    // is empty on the WordPress shell and harmless when absent.
    orgSlug: {
      type: String,
      default: ""
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    showCredit: {
      type: Boolean,
      default: void 0
    },
    diagramNav: {
      type: Boolean,
      default: !1
    },
    debug: {
      type: Boolean,
      default: !1
    },
    // When true, the Calculate button is disabled even if stock is
    // loaded — used by the Products tab to block calculation until
    // every required material-group pick is made. The button still
    // honours the stock-and-thinking checks below; this is an
    // additional gate, not a replacement. Optional tooltip describes
    // what's missing.
    calculateDisabled: {
      type: Boolean,
      default: !1
    },
    calculateDisabledReason: {
      type: String,
      default: ""
    },
    /** A selector the layout visual (diagram + navigation) renders into instead of in place — the host's sidebar. */
    sidebarTarget: {
      type: String,
      default: ""
    },
    /** Paginate the cut list once it has more rows than this, whatever the store setting says. */
    autoPaginateFrom: {
      type: Number,
      default: void 0
    },
    /** Show only the parts of these materials (a part's `material` code) — the cut list filtered
     *  by the material summary chip the customer expanded. Null/empty = every part. */
    materialFilter: {
      type: Array,
      default: null
    }
  },
  emits: ["inputs-changed", "material-filter-escaped", "calculating", "validation-error", "before-calculate", "result", "no-result", "log", "error"],
  setup(e, { expose: t, emit: n }) {
    const a = rn(() => import("./InputIssues-BzfGLhdM.js")), i = rn(() => import("./Machining-C77GX7Rh.js")), s = rn(() => import("./CustomProducts-33HyKw4i.js")), r = rn(() => import("./ImportCSV-BzxJ0BJY.js")), c = rn(() => import("./ObjectViewer-CooeDF0S.js")), d = rn(() => import("./ImageUpload-vxMFOZWe.js")), f = rn(() => import("./EcommerceGroups-BOJSwqOh.js")), h = () => import("./Diagram-Blmeoe8b.js"), b = () => import("./Navigation-BjeYTa8n.js"), P = () => import("./StockNavigation-BAu0b-WC.js"), v = () => import("./CalculationSpinner-BDpVezdW.js"), R = rn(h), G = ee(null);
    function le() {
      G.value = typeof window < "u" ? Math.round(window.innerHeight * Mk) : null;
    }
    le(), Jt(() => window.addEventListener("resize", le, { passive: !0 })), ia(() => window.removeEventListener("resize", le));
    const M = rn(b), U = rn(P), Y = rn(v);
    let X = !1;
    const I = ee(!1);
    function C() {
      X || (X = !0, h().then(() => {
        I.value = !0;
      }), b(), P(), v());
    }
    const {
      inputs: S,
      totalInputShapes: B,
      getShapeGrainSummary: q,
      updateNumberFormat: E,
      validateInputStock: W,
      // validateInputShapeField,
      // validateInputStockField,
      removeInputShape: ce,
      addInputShape: De,
      duplicateInputShape: je,
      addInputStock: pt,
      cloneInputShape: gt,
      updateInputShape: Ze,
      linkRowMaterialByName: Je,
      validationIssues: xt,
      setExtrasOptionsFromPricing: ge,
      getCentralizedOptions: ke,
      registerShowPart: it
    } = oc(), { r: We, updateFromResult: fe, stackedStock: se, uniqueAddedShapes: te, uniqueUsedStock: Ie, usedStock: qe, activeStockAutoId: oe, activeStock: be, setActiveStockAutoId: Ue, activeShapes: ze, shapeList: Rt, getInputAutoId: $t } = Eb();
    vb({
      stockList: We.stockList
    }, {
      stockList: { itemsPerPage: 10 }
    });
    const { progress: pe, reset: xe } = Ac(), { addNotice: Oe } = ms();
    Ge(() => S.inputStock.value?.length ?? 0, (o) => {
      o > 0 && C();
    }, { immediate: !0 }), Ge(
      () => S.inputStock.value?.[0]?.db_sawId ?? null,
      (o) => {
        if (!o || String(o) === Ua.value) return;
        const u = ja.value?.[String(o)];
        u && L(u);
      }
    );
    const Ne = ee(!1);
    Ge(() => pe.value.complete, (o) => {
      o && (Ne.value = !0);
    }, { immediate: !0 });
    const Ye = F(() => S.inputShapes.value.filter(rt)), lt = (o) => !o || !Array.isArray(o) ? [] : o.map((u) => Xp({ parts: [u] }).parts?.[0] || u), Ee = e, Ae = n, At = ee(!1);
    rp();
    const Vt = Qn(null), Ot = window.location.hostname, Vn = ee(!1), sa = ee(!0), Kn = Ud("Checkout/currentURL", window.location.href), bt = ee([]), Bn = ee(null), Qt = ee(null), qn = ee(!1), Mn = ee(!1), Ct = ee(!1), bn = ee(!1), oa = ee(!1), Pn = ee(!1), ya = F(() => {
      const o = pe.value;
      return o.complete ? ie("ecommerce.calculator.progress_preparing") : o.reattaching ? ie("ecommerce.calculator.progress_reconnecting") : o.started || (o.shapeCount ?? 0) > 0 ? ie("ecommerce.calculator.progress_optimising") : o.queued ? ie("ecommerce.calculator.progress_queued") : ie("ecommerce.calculator.progress_sending");
    }), qt = ee(0), ra = F(() => {
      if (pe.value.complete) return 1;
      const o = (S.inputShapes.value ?? []).reduce((y, g) => y + (Number(g.q) > 0 ? Number(g.q) : 0), 0), u = pe.value.shapeCount || 0;
      return !o || !u ? qt.value > 0 ? qt.value : null : Math.max(qt.value, Math.min(1, u / o));
    });
    Ge(ra, (o) => {
      o !== null && o > qt.value && (qt.value = o);
    }), Ge(Ct, (o) => {
      o && (qt.value = 0);
    });
    const la = F(() => {
      const o = pe.value, u = o.complete ? 2 : o.started || (o.shapeCount ?? 0) > 0 ? 1 : 0, y = (O) => O < u ? "done" : O === u ? "active" : "todo", g = u === 1 && ra.value !== null ? ra.value : void 0;
      return [
        { key: "sending", state: y(0) },
        { key: "optimising", state: y(1), ...g !== void 0 ? { fill: g } : {} }
      ];
    }), ca = ee(up()), Cn = ee(!1), Bt = ee(1), Fn = ee(10), { socket: en } = Db({
      refs: {
        connected: Vn,
        thinking: Ct
      },
      callbacks: {
        onResult(o) {
          _s = !0;
          const u = o.optimisation;
          if (fe(u), !u.shapeList?.length || !u.stockList?.length) {
            xe(), Oe({
              type: "error",
              message: ie("errors.calculation.no_result"),
              additional: [ie("errors.validation.check_inputs")]
            }), Ct.value = !1;
            return;
          }
          if ((ve.apiVersion || 3) === 2 ? Qt.value = yw(
            o.jobId,
            te.value,
            Ie.value,
            qe.value,
            We.offcuts?.value || [],
            S.inputShapes.value,
            We.metadata.value,
            ve.resultOrientationModel
          ) : Qt.value = ww(
            o.jobId,
            te.value,
            Ie.value,
            qe.value,
            We.offcuts?.value || [],
            S.inputShapes.value,
            We.metadata.value,
            ve.resultOrientationModel
          ), We?.metadata?.value?.unplacedParts?.length) {
            const g = We.metadata.value.unplacedParts.map((O) => O.id).join();
            Oe({
              type: "warning",
              message: ie("errors.validation.parts_not_fit", { count: We.metadata.value.unplacedParts.length }) + ": " + g
            });
          }
          Qt.value && (Qt.value.apiResultV3 = zm({
            jobId: o.jobId,
            saw: u.saw,
            stockList: u.stockList,
            shapeList: u.shapeList,
            cutList: u.cutList,
            offcuts: We.offcuts?.value || [],
            unusableShapes: u.unusableShapes,
            metadata: We.metadata.value
          }), Ae("result", Qt.value)), Ct.value = !1;
        },
        onUser(o) {
          Vt.value = o;
        },
        onConnectError(o) {
          const u = o?.kind === "rejected", y = o?.endpoint;
          Oe({
            type: "error",
            message: u ? ie("errors.general.server") : ie("errors.network.cannot_connect"),
            additional: y ? [y, o] : [o]
          });
        },
        onError(o) {
          Oe({
            type: "error",
            message: ie("errors.general.error_occurred"),
            additional: [o]
          });
        }
      }
    }), tn = {
      enable: {
        diagram: !0,
        focus: !0,
        click: !0,
        partName: !0,
        progressNumber: !0,
        orientation: !0,
        banding: !1,
        finish: !1,
        planing: !1,
        machining: !1,
        csvImport: !1,
        duplicate: !1,
        instantCalculate: !1,
        pagination: !1,
        fullStock: !1,
        imageUpload: !1,
        diagramNav: !1,
        debug: !1
      },
      colors: {
        partA: "#118ab2",
        partB: void 0,
        partSelected: void 0,
        stock: "#ffd166",
        button: "#0e7fa6",
        buttonText: "#ffffff",
        text: "#ffffff"
      },
      apiVersion: 3,
      unitSystem: "metric",
      numberFormat: "decimal",
      decimalPlaces: 2,
      fractionRoundTo: 0,
      maxParts: 10,
      partsPerPage: 10,
      orientationModel: 0,
      resultOrientationModel: 2,
      customFields: [],
      fieldOrder: [],
      minDimension: 0,
      stockSelection: void 0,
      stockGrain: void 0,
      partTrim: 0,
      currency: "USD",
      debug: !1
    }, ve = _n(tn), Fe = _n({
      issues: [],
      warnings: [],
      // Saw identity — declared (not added on first write) so the profile-derived computeds
      // track it from the first render. Filled by `applySawConfig` from the checkout config.
      vendor: void 0,
      model: void 0,
      softwareVersion: void 0,
      bladeWidth: 1,
      // Saw-doc-owned options, filled (or cleared) by `applySawConfig`.
      bladeWidthCross: void 0,
      minOffcut: void 0,
      emitterDefaults: void 0,
      cutPreference: "l",
      cutType: "guillotine",
      stockType: "sheet",
      stackHeight: 0,
      guillotineOptions: {
        headCuts: !1,
        strategy: "efficiency",
        maxPhase: 3,
        limitStripDimensions: !1
      },
      efficiencyOptions: {
        primaryCompression: "w"
      },
      options: {
        stockSelection: "efficiency",
        minSpacing: 0,
        stackingMode: "identical",
        minSpacingDimension: {
          dimension: 0,
          minSpacing: 0
        }
      }
    }), Ua = ee(null), ja = ee({});
    function L(o) {
      if (o) {
        if (Fe.vendor = o.vendor || void 0, Fe.model = o.model || void 0, Fe.softwareVersion = o.softwareVersion || void 0, o.stockType !== void 0 && (fo.includes(o.stockType) || console.warn(`${o.stockType} is not a valid stockType, expected ${fo.join("|")}`), Fe.stockType = o.stockType), o.bladeWidth !== void 0) {
          const u = typeof o.bladeWidth == "string" ? parseFloat(o.bladeWidth) : o.bladeWidth;
          u >= 0 ? Fe.bladeWidth = u : console.warn(`SmartCut - you provided an incorrect blade width of: ${o.bladeWidth}`);
        }
        if (o.cutType !== void 0 && (Fe.cutType = o.cutType), o.cutPreference !== void 0 && (Yr.includes(o.cutPreference) ? Fe.cutPreference = o.cutPreference : console.warn(`SmartCut - cut preference ${o.cutPreference || "N/A"} is not valid. Expected: ${Yr.join("|")}`)), o.guillotineOptions !== void 0 && typeof o.guillotineOptions == "object" && Object.assign(Fe.guillotineOptions, o.guillotineOptions), o.stackHeight !== void 0) {
          const u = typeof o.stackHeight == "string" ? parseFloat(o.stackHeight) : o.stackHeight;
          Fe.stackHeight = u;
        }
        o.efficiencyOptions !== void 0 && typeof o.efficiencyOptions == "object" && Object.assign(Fe.efficiencyOptions, o.efficiencyOptions), Fe.bladeWidthCross = typeof o.bladeWidthCross == "number" ? o.bladeWidthCross : void 0, Fe.minOffcut = o.minOffcut && typeof o.minOffcut == "object" ? { ...o.minOffcut } : void 0, Fe.emitterDefaults = o.emitterDefaults && typeof o.emitterDefaults == "object" ? { ...o.emitterDefaults } : void 0, o.options !== void 0 && typeof o.options == "object" && (o.options.stockSelection !== void 0 && (Fe.options.stockSelection = o.options.stockSelection), o.options.stackingMode !== void 0 && (Fe.options.stackingMode = o.options.stackingMode), o.options.minSpacing !== void 0 && (Fe.options.minSpacing = o.options.minSpacing), o.options.offcutPriority !== void 0 && (Fe.options.offcutPriority = o.options.offcutPriority), o.options.maxStackSheets !== void 0 && (Fe.options.maxStackSheets = o.options.maxStackSheets), o.options.minSpacingDimension && typeof o.options.minSpacingDimension == "object" && (Fe.options.minSpacingDimension = { ...Fe.options.minSpacingDimension, ...o.options.minSpacingDimension })), o.db_id && (Ua.value = String(o.db_id)), Kf(Fe, { door: "input", source: "EcommerceCalculator" });
      }
    }
    const x = ee(null), k = F(() => !!ve.enable?.groups && !Ee.readonly), D = ee(null), m = ee(0), w = ee(null), V = F(() => {
      const o = S.inputStock.value.map((u) => u.grain).filter((u) => !!u);
      return o.length ? o.every((u) => u === "l") ? "l" : o.every((u) => u === "w") ? "w" : o.some((u) => u === "l" || u === "w") ? "y" : "n" : "n";
    }), z = F(() => ({
      numberFormat: ve.numberFormat,
      decimalPlaces: ve.decimalPlaces ?? 2,
      fractionRoundTo: ve.fractionRoundTo ?? 0
    })), Z = (o) => {
      w.value?.currentGroup && (D.value = o, m.value++);
    }, ae = (o) => {
      x.value = S.inputShapes.value.find((u) => u.autoId === o) ?? null;
    }, me = () => {
    }, Ve = ee(!1), Ce = ee(""), dt = ee(""), Ke = ee(!1), Qe = ee(null);
    function It(o) {
      const u = Qe.value;
      if (Ke.value = !1, Qe.value = null, !u) return;
      const y = { fullStock: !0, l: o.l, w: o.w };
      if (Ze(u.shape.autoId, y) || (u.shape.fullStock = !0, u.shape.l = o.l, u.shape.w = o.w, u.shape.isNew || u.shape.validate({ fields: ["fullStock", "l", "w"] })), o.db_id || o.code) {
        const O = u.shape.stock || {};
        u.shape.stock = {
          ...O,
          ...o.db_id ? { db_id: o.db_id } : {},
          ...o.code ? { code: o.code } : {}
        };
      }
    }
    function nn() {
      Ke.value = !1, Qe.value = null;
    }
    const Lt = (o, u) => o ? dn("ecommerce.calculator.part_named", { name: o }) : dn("woodwork.part_with_id", { 0: u + 1 });
    Ge(xt, (o) => {
      o?.length > 0 ? (Ee.materialFilter?.length && Ae("material-filter-escaped"), Ve.value = !0, Ce.value = ie("ecommerce.validation.errors_heading"), dt.value = o.map((u) => `${Wi(u.message, u.context || u.params)} (${u.category.map((y) => ie(`ecommerce.validation.category_${y}`)).join(", ")})`).join(`

`)) : Ce.value === ie("ecommerce.validation.errors_heading") && (Ve.value = !1, Ce.value = "", dt.value = "");
    }, { deep: !0 });
    const Mt = _n({
      banding: null,
      finish: null,
      info: null,
      planing: null,
      machining: null,
      addon: null
      // imageUpload: null
    }), Le = ee([]), at = ee([]), Ln = ee([]), vt = ee([]);
    function mi(o) {
      if (o.length > 1) return !0;
      if (o.length === 0) return !1;
      const u = o[0];
      return !!(u.brand || u.variant || u.displayName && u.displayName !== u.name);
    }
    const vn = _n({
      numberFormat: "decimal",
      decimalPlaces: 2,
      fractionRoundTo: 0,
      faces: { enabled: !0 },
      holes: { enabled: !1 },
      corners: {
        enabled: !1,
        types: []
      },
      banding: { enabled: !1 },
      hingeHoles: { enabled: !1 },
      shelfHoles: { enabled: !1 }
    }), st = _n({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["l1", "l2", "w1", "w2"]
    }), Tt = _n({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["a", "b"]
    }), Be = _n({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["l1", "l2", "w1", "w2", "a", "b", "c", "d"]
      // All sides and faces by default
    }), Ht = ee(null), Ut = _n({}), ua = _n({}), da = _n({}), hi = ee(null), Wa = ee(null), wu = F(() => ({
      banding: Ut.rules,
      finish: ua.rules,
      planing: da.rules
    })), Ha = F(() => {
      const o = Ut.recut;
      return o?.enabled ? { limits: Qm(o) } : null;
    }), or = F(() => Fb({
      stockType: Fe.stockType || "sheet",
      materials: Le.value,
      minDimension: ve.minDimension,
      orientationModel: ve.orientationModel,
      ...ve.fieldOrder && ve.fieldOrder.length > 0 ? { allowedFieldIds: ve.fieldOrder } : {}
    })), hs = ee([]), rr = F(() => hw(
      { vendor: Fe.vendor, model: Fe.model, softwareVersion: Fe.softwareVersion },
      (ve.labelFields || []).map((o) => o.id)
    ));
    Ge(rr, (o) => {
      if (o.warnings.length) {
        if (o.resolved) {
          for (const u of o.warnings) console.warn(`SmartCut - ${u.message}`);
          return;
        }
        console.warn(
          `SmartCut - no saw profile resolved for this saw, so the label field(s) [${o.warnings.map((u) => u.field).join(", ")}] cannot be checked against what it prints. Set the saw's vendor and model to check them.`
        );
      }
    }, { immediate: !0 });
    const ku = F(
      () => (ve.labelFields || []).filter((o) => rr.value.supported.includes(o.id)).map((o) => ({
        custom: !0,
        id: `labels.${o.id}`,
        name: `labels.${o.id}`,
        // No invented gloss — the raw field id unless the merchant names it.
        label: o.label || o.id,
        type: "string",
        output: "string",
        maxlength: Ml,
        propertyPath: `labels.${o.id}`,
        fieldMap: `labels.${o.id}`
      }))
    ), gs = ee({
      material: !1,
      l: !0,
      w: !0,
      t: !1,
      q: !0,
      name: !0,
      orientationLock: !0,
      machining: !1,
      imageUpload: !1,
      fullStock: !1
    }), gi = (o, u) => u ? Ju(u, o).length > 0 ? !0 : o === "banding" ? !!Ls(u) : !!zt(u, o)?.sourceCatalogueKey : !1, Su = ["banding", "finish", "planing"], xu = (o) => ve.enable?.[o] ? S.inputShapes.value.some((u) => gi(o, u)) : !1, lr = (o) => Su.includes(o) ? xu(o) : gs.value[o] ?? !0, Ga = F(() => {
      const o = or.value.fields.value, u = or.value.allFieldsMap.value, y = o.filter((j) => lr(j.name)), g = ["orientationLock", "banding", "finish", "planing", "machining", "imageUpload"], O = [];
      let N = null;
      const H = y.filter((j) => j.name !== "fullStock");
      gs.value.fullStock && (N = y.find((j) => j.name === "fullStock") || u.get("fullStock"));
      for (const j of g) {
        const re = lr(j), Te = H.find((Re) => Re.name === j);
        if (re && !Te) {
          const Re = u.get(j);
          Re && O.push(Re);
        }
      }
      const ne = Ee.inputType === "formula" ? [] : hs.value || [];
      return [
        ...N ? [N] : [],
        ...H,
        ...O,
        ...ku.value,
        ...ne
      ];
    }), cr = F(() => {
      const o = ["bandingOptions", "banding", "finish", "planing", "machining"];
      return Ga.value.find((u) => o.includes(u.name))?.name ?? null;
    }), bi = F(() => !!ve.enable?.duplicate && !Ee.readonly), vi = F(() => {
      let o = Ga.value.length + 2;
      return Et.value && o++, bi.value && o++, o;
    }), Iu = jd("(width <= 600px)"), Pu = {
      material: "44px",
      t: "52px",
      // A quantity is one or two digits. 52px was sized for the word "Quantity" in the heading,
      // not for what anyone types into it.
      q: "40px",
      // The customer's own reference, and the only free-text field in the row — it earns more of
      // the leftover space than the two dimension columns, which hold four digits at most.
      name: "1.6fr"
    }, Cu = F(() => {
      const o = {
        id: 34,
        del: 32,
        info: 32
      }, u = {
        id: `${o.id}px`,
        del: `${o.del}px`,
        info: `${o.info}px`
      }, y = [];
      for (const g of Ga.value) {
        if (g.name === "trim") continue;
        const O = Iu.value ? Pu[g.name] : void 0;
        y.push(fb(g.name, O ?? g.w));
      }
      return y.unshift(u.id), Et.value && y.push(u.info), bi.value && y.push(u.del), y.push(u.del), y.join(" ");
    }), wa = F(() => !!ve.enable?.pagination || Ee.autoPaginateFrom !== void 0 && Ye.value.length > Ee.autoPaginateFrom), ur = F(() => Ee.diagramNav || ve.enable?.diagramNav), zn = F(() => {
      const o = Ee.materialFilter?.length ? new Set(Ee.materialFilter.map((u) => u.toUpperCase())) : null;
      return o ? Ye.value.filter((u) => !u.material || o.has(String(u.material).toUpperCase())) : Ye.value;
    }), Lu = (o) => Ye.value.indexOf(o) + 1, Tn = F(() => wa.value ? Math.ceil(zn.value.length / Fn.value) : 1), Tu = F(() => {
      if (!wa.value) return zn.value;
      const o = (Bt.value - 1) * Fn.value, u = o + Fn.value;
      return zn.value.slice(o, u);
    });
    Ge(() => Ee.materialFilter, () => {
      Bt.value = 1;
      for (const o of Object.keys(Mt)) Mt[o] = null;
      Bn.value = null;
    });
    const Ka = (o) => {
      o < 1 && (o = 1), o > Tn.value && (o = Tn.value), Bt.value = o;
    }, bs = /* @__PURE__ */ new Map(), vs = ee(null), ka = ee(null), ys = F(() => ze.value?.find((o) => o.autoId === vs.value) ?? null), dr = (o) => {
      const u = bs.get(o), y = Ye.value.find((H) => H.autoId === (u ?? o));
      if (y) return y;
      const g = Rt.value?.find((H) => H.autoId === o) ?? ze.value?.find((H) => H.autoId === o);
      if (!g) return null;
      const O = (H, ne) => Number(H) === Number(ne), N = Ye.value.filter((H) => H.material === g.material && (O(H.l, g.l) && O(H.w, g.w) || O(H.l, g.w) && O(H.w, g.l)));
      return N.length === 1 ? N[0] : null;
    }, Eu = F(() => {
      const o = ys.value;
      if (!o) return null;
      const y = dr($t(o))?.material || o.material, g = Le.value?.find((O) => O.name === y);
      return {
        id: o.id,
        name: o.name,
        material: g?.displayName || g?.name || y,
        x: o.x,
        y: o.y,
        l: o.l,
        w: o.w,
        t: o.t
      };
    }), Au = (o, u) => {
      vs.value = o || null, ka.value = u ?? null;
    }, yi = () => {
      vs.value = null, ka.value = null;
    };
    Ge(oe, yi);
    const fr = (o) => {
      if (!ka.value) return;
      const u = o.target;
      u?.closest(".part-info-tip") || ka.value.contains(u) || u?.closest("#diagram") && u.closest("g") || yi();
    }, pr = (o) => {
      o.key === "Escape" && ka.value && yi();
    }, ws = ee(null);
    let ks;
    const mr = (o) => {
      const u = dr(o);
      if (yi(), !u) {
        Oe({ message: ie("workbench.part_not_found"), type: "warning" });
        return;
      }
      const y = u.autoId, g = !zn.value.includes(u);
      g && Ae("material-filter-escaped");
      const O = () => {
        const H = g ? Ye.value : zn.value;
        wa.value && Ka(Math.floor(H.indexOf(u) / Fn.value) + 1);
      };
      g ? _t(O) : O(), ws.value = y, clearTimeout(ks), ks = setTimeout(() => ws.value = null, 2400);
      const N = () => {
        const H = document.getElementById(`part-row-${y}`);
        (H?.firstElementChild ?? H)?.scrollIntoView({ behavior: "smooth", block: "center" });
      };
      _t(() => g ? _t(N) : N());
    };
    it(mr), Jt(() => {
      document.addEventListener("pointerdown", fr, !0), document.addEventListener("keydown", pr);
    }), ia(() => {
      document.removeEventListener("pointerdown", fr, !0), document.removeEventListener("keydown", pr), clearTimeout(ks);
    });
    const Ou = () => Ka(1), Mu = () => Ka(Bt.value - 1), Fu = () => Ka(Bt.value + 1), Nu = () => Ka(Tn.value), Et = F(() => Ee.debug || ve.debug || ve.enable?.debug), _u = F(() => {
      try {
        const o = localStorage.getItem("inputs/inputStock");
        if (!o) return "(empty)";
        const u = JSON.parse(o);
        return JSON.stringify(u.map((y) => ({ material: y.material, db_id: y.db_id, l: y.l, w: y.w, t: y.t })), null, 2);
      } catch {
        return "(parse error)";
      }
    }), Du = F(() => {
      try {
        const o = localStorage.getItem("stock-filter-selections");
        return o || "(empty)";
      } catch {
        return "(read error)";
      }
    }), Ru = F(() => ({
      "--btn-color": ve.colors.buttonText,
      "--btn-bg": ve.colors.button,
      "--btn-hover-bg": $u(ve.colors.button, -8),
      "--btn-focus-ring": ve.colors.button
    }));
    function $u(o, u) {
      const y = o.replace("#", ""), g = parseInt(y, 16), O = Math.round(2.55 * u), N = (g >> 16) + O, H = (g >> 8 & 255) + O, ne = (g & 255) + O;
      return `#${(16777216 + (N < 255 ? N < 1 ? 0 : N : 255) * 65536 + (H < 255 ? H < 1 ? 0 : H : 255) * 256 + (ne < 255 ? ne < 1 ? 0 : ne : 255)).toString(16).slice(1)}`;
    }
    const Vu = {
      position: "absolute",
      display: "inline-block",
      left: "auto",
      right: "0px",
      top: "0px",
      bottom: "auto",
      margin: "0px",
      padding: "0px",
      visibility: "visible",
      opacity: "1",
      height: "auto",
      width: "auto",
      color: "#4e4e4e",
      border: "none",
      fontSize: "12px"
    }, hr = F(() => Ee.showCredit !== void 0 ? Ee.showCredit : Vt.value ? !(Vt.value && Vt.value?.api?.whiteLabel) : !0), wi = {
      // @deprecated Use saw.options.stockSelection instead
      stockSelection: (o) => {
        const u = ["efficiency", "smallest"];
        o && !u.includes(o) ? console.warn(`${o} is not a valid stockSelection, expected ${u.join("|")}`) : Fe.options.stockSelection = o;
      },
      // @deprecated Use saw.options.minSpacing instead
      minSpacing: (o) => {
        Fe.options.minSpacing = o;
      },
      maxParts: (o) => {
        ve.maxParts = o;
      },
      partsPerPage: (o) => {
        o && o > 0 && (Fn.value = o, ve.partsPerPage = o);
      },
      enable: (o) => {
        const u = {
          name: "partName",
          orientationLock: "orientation",
          machining: "machining",
          imageUpload: "imageUpload",
          fullStock: "fullStock"
        };
        if (o) {
          for (const y in tn.enable)
            y in o && (ve.enable[y] = o[y]);
          for (const y in u) {
            const g = u[y], O = Zt(o, [g]), N = tn.enable[g];
            Gt(y, O !== void 0 ? O : N);
          }
          oa.value = Zt(o, ["csvImport"]) ?? tn.enable?.csvImport, Pn.value = Zt(o, ["instantCalculate"]) === !0;
        }
      },
      colors: (o) => {
        if (o)
          for (const u in tn.colors)
            u in o && (ve.colors[u] = o[u]);
      },
      orientationModel: (o) => {
        if (![0, 1, 2].includes(o)) {
          ve.orientationModel = 0;
          return;
        }
        ve.orientationModel = o;
      },
      numberFormat: (o) => {
        if (!["decimal", "fraction"].includes(o)) {
          ve.numberFormat = "decimal";
          return;
        }
        ve.numberFormat = o;
      },
      customFields: (o) => {
        if (!Array.isArray(o) || !o?.length)
          return;
        const u = [];
        o.forEach((y) => {
          const g = gr(y.id), O = {
            ...y,
            custom: !0,
            id: g,
            name: g,
            // CheckoutField expects 'name' property
            propertyPath: "customData." + g,
            fieldMap: "customData." + g
          };
          y.type === "checkbox" && (O.w = "32px"), y.type === "integer" || y.type === "float" ? O.output = y.output ?? "number" : y.type === "select" && (O.output = y.output ?? "string", O.options = y.options), u.push(O);
        }), hs.value = u, _t(() => {
          for (const y of S.inputShapes.value)
            y.customData = o.reduce((g, O) => {
              const N = gr(O.id);
              return g[N] = y.customData?.[N] || O.default || "", g;
            }, {});
        });
      }
    }, Bu = (o) => {
      Et.value && Ae("log", ["checkout init...", o]), o?.stockFilterEnabled && localStorage.removeItem("inputs/inputStock"), o?.parts && (o.parts = lt(o.parts));
      let u;
      try {
        u = xy(o);
      } catch (g) {
        console.error("[init] validation FAILED:", g.message), Ae("error", g.message || ie("ecommerce.calculator.invalid_init_data"));
        return;
      }
      if (u.saw && L(u.saw), u.sawsById && (ja.value = u.sawsById), u?.options) {
        const g = u.options;
        lc(g);
        const O = ["stockType", "bladeWidth"];
        if (!u.saw && !o?.stockFilterEnabled)
          Ae("error", dn("ecommerce.calculator.saw_config_required", { properties: O.join(", ") }));
        else if (u.saw) {
          const H = O.filter((ne) => !(ne in u.saw));
          H.length > 0 && Ae("error", dn("ecommerce.calculator.saw_props_missing", { properties: H.join(", ") }));
        }
        const N = ["enable", "colors"];
        for (const H in g)
          N.includes(H) || (ve[H] = g[H]), H in wi && wi[H]?.(g[H]);
      }
      if (u.options.colors && "colors" in wi && wi.colors(u.options.colors), u.banding) {
        const g = u.banding;
        "locations" in g && g.locations && (Ut.locations = g.locations), "groups" in g && g.groups && (Ut.groups = g.groups), "rules" in g && g.rules && (Ut.rules = g.rules), "maxGap" in g && typeof g.maxGap == "number" && (Ut.maxGap = g.maxGap), "perSide" in g && typeof g.perSide == "boolean" && (Ut.perSide = g.perSide), "recut" in g && g.recut && (Ut.recut = g.recut);
      }
      if (u.finish) {
        const g = u.finish;
        "locations" in g && g.locations && (ua.locations = g.locations), "groups" in g && g.groups && (ua.groups = g.groups), "rules" in g && g.rules && (ua.rules = g.rules);
      }
      if (u.planing) {
        const g = u.planing;
        "locations" in g && g.locations && (da.locations = g.locations), "groups" in g && g.groups && (da.groups = g.groups), "rules" in g && g.rules && (da.rules = g.rules);
      }
      u.partRules && (hi.value = u.partRules), u.customValidation && (Wa.value = u.customValidation), Rs("banding", u), Rs("finish", u), Rs("planing", u);
      for (const g of ["banding", "finish", "planing"]) {
        const O = !!Zt(u, ["options", "enable", g]), N = !!Zt(u, [g, "containsCatalogueLinked"]), H = Object.keys(Zt(u, [g, "pricing"]) || {}), ne = (Cs(g)?.labels?.length ?? 0) > 0;
        O && !N && H.length > 0 && !ne && Oe({
          type: "error",
          message: dn("ecommerce.calculator.extras_load_failed", { type: Kl(g) }),
          additional: [ie("ecommerce.calculator.extras_load_failed_hint")]
        });
      }
      Hu(u), Pr(u), S.inputShapes.value.length && Ms(), Mn.value = !0, Et.value && Ae("log", ["init complete"]);
      const y = new CustomEvent("smartcut/initComplete");
      window.dispatchEvent(y), _t(() => {
        hr.value && !cd() && alert(ie("ecommerce.calculator.credit_tampered"));
      }), u.parts?.length && _t(() => {
        Et.value && Ae("log", ["loading parts via init..."]), S.inputShapes.value.length = 0;
        let g = 0;
        for (const N of u.parts) {
          const H = Si(N);
          H ? H.issues?.length && Et.value && Ae("log", [`SmartCut - issues found while importing part at index ${g}`, H.issues]) : Et.value && Ae("log", [`SmartCut - error loading part at index ${g}`, N]), g++;
        }
        S.inputShapes.value.flatMap((N) => uo(N.issues)).length && Oe({
          type: "error",
          message: ie("errors.general.issues_found")
        }), Et.value && Ae("log", [`loaded ${S.inputShapes.value.length} parts via init`]);
      });
    }, Gt = (o, u = !1) => {
      gs.value[o] = u;
    }, gr = (o) => o ? ap(o)?.toLowerCase() : null, qu = (o, u, y) => {
      Uu(o, u, y), Nn(), !(!Ee.materialFilter?.length || !o) && _t(() => {
        const g = new Set((Ee.materialFilter ?? []).map((O) => O.toUpperCase()));
        g.size && o.material && !g.has(String(o.material).toUpperCase()) && Ae("material-filter-escaped");
      });
    }, Uu = (o, u, y) => {
      try {
        if (!o || !u) return;
        u.startsWith("labels.") && typeof y == "string" && (y = y.slice(0, Ml));
        const O = y !== null && y !== "" && y !== void 0 && !["orientationLock"].includes(u), N = (j, re) => {
          if (!Ze(j.autoId, re)) {
            for (const [Re, et] of Object.entries(re))
              Xs(j, Re, et);
            j.isNew || j.validate({ fields: Object.keys(re) });
          }
          "material" in re && Je(j.autoId, re.material);
        }, H = (j, re, Te) => {
          const Re = re ?? j.material, et = Te ?? j.t, Ft = Re ? String(Re).toUpperCase() : null, tt = S.inputStock.value.find((Nt) => {
            const an = !Ft || Un(Nt) === Ft, ma = et == null || he({ v: Nt.t }) === he({ v: et });
            return an && ma;
          });
          return tt ? { l: he({ v: tt.l }), w: he({ v: tt.w }) } : null;
        }, ne = (j, re) => {
          if (!j) return [];
          const Te = String(j).toUpperCase(), Re = re != null ? he({ v: re }) : null, et = /* @__PURE__ */ new Set(), Ft = [];
          for (const tt of S.inputStock.value) {
            if (Un(tt) !== Te || Re != null && he({ v: tt.t }) !== Re) continue;
            const Nt = he({ v: tt.l }), an = he({ v: tt.w });
            if (typeof Nt != "number" || typeof an != "number") continue;
            const ma = `${Nt}x${an}`;
            et.has(ma) || (et.add(ma), Ft.push({
              l: Nt,
              w: an,
              db_id: tt.db_id,
              code: tt.code,
              cost: typeof tt.cost == "number" ? tt.cost : null
            }));
          }
          return Ft;
        };
        if (u === "material" && (!y || y === "")) {
          const j = { material: null, t: null };
          Fe.stockType === "linear" && (j.w = null), N(o, j);
          return;
        }
        if (u === "material" && y && Le.value?.length) {
          const j = Le.value.find((re) => re.name === y);
          if (j) {
            const re = { material: y }, Te = kr(y), Re = o.t != null ? he({ v: o.t }) : null;
            if (!(Re != null && Te.includes(Re)) && Te.length > 0 && (Te.length === 1 || Re != null) && (re.t = Te[0]), Fe.stockType === "linear" && o.w != null && j.widths) {
              const tt = he({ v: o.w });
              !j.widths.some((Nt) => he({ v: Nt }) === tt) && j.widths.length > 0 && (re.w = he({ v: j.widths[0] }));
            }
            if (j.fullSizeOnly) {
              const tt = H(
                o,
                y,
                re.t != null ? re.t : o.t
              );
              re.fullStock = !0, tt && (re.l = tt.l, re.w = tt.w);
            } else o.fullStock && (re.fullStock = !1);
            N(o, re), Xn(o, j), Sa(o);
            const Ft = S.inputShapes.value.indexOf(o);
            for (const tt of ["banding", "finish", "planing"]) {
              if (Mt[tt] !== Ft) continue;
              const Nt = fa(o, tt), an = tt === "banding" && !!Ls(o);
              if (!Nt.options.length && !an) {
                Mt[tt] = null;
                continue;
              }
              ge(tt, Nt.options, Nt.labels, Nt.pricing);
            }
            return;
          }
        }
        if (u === "fullStock") {
          if (y !== !0 && Ir(o) || y === !0 && !Ts(o))
            return;
          if (y === !0) {
            const j = ne(o.material, o.t);
            if (j.length > 1) {
              Qe.value = { shape: o, options: j }, Ke.value = !0;
              return;
            }
            const re = H(o);
            if (re) {
              N(o, { fullStock: !0, l: re.l, w: re.w });
              return;
            }
          } else {
            N(o, { fullStock: !1, l: null, w: null });
            return;
          }
        }
        if ((u === "material" || u === "t") && o.fullStock) {
          const j = {
            ...o,
            material: u === "material" ? y : o.material,
            t: u === "t" ? y : o.t
          };
          if (!Ts(j)) {
            N(o, { [u]: y, fullStock: !1, l: null, w: null });
            return;
          }
          const re = H(
            o,
            u === "material" ? y : void 0,
            u === "t" ? y : void 0
          );
          if (re) {
            N(o, { [u]: y, l: re.l, w: re.w });
            return;
          }
        }
        if (o.isNew)
          if (O)
            o.isNew = !1;
          else {
            Xs(o, u, y);
            return;
          }
        let de;
        if (u.includes(".")) {
          const j = u.split("."), re = j[0], Te = j.slice(1).join("."), et = { ...o[re] || {} };
          Xs(et, Te, y), de = { [re]: et };
        } else
          de = { [u]: y };
        if (N(o, de), u === "t" && Le.value?.length && o.material) {
          const j = Le.value.find((re) => re.name === o.material);
          j && Xn(o, j);
        }
        u === "t" && Fe.stockType === "linear" && Le.value?.length && o.material && _t(() => {
          const j = Sr(o);
          if (j.length > 0 && o.w != null) {
            const re = he({ v: o.w });
            j.some((Te) => he({ v: Te }) === re) || N(o, { w: he({ v: j[0] }) });
          }
        });
      } catch (g) {
        console.error("[CHECKOUT] Error updating field:", g);
      }
    }, ju = () => {
    }, Wu = (o, u) => {
      o?.isNew && (o.isNew = !1), o.validate({ fields: [u] }), ["l", "w", "t"].includes(u.split(".")[0]) && br(o), xs(o);
    }, Ss = (o) => {
      const u = q(o);
      return u === "l" || u === "w" ? u : "";
    }, xs = (o) => {
      if (!o || o.isNew) return;
      const u = Wa.value, y = Ha.value, g = !!(u?.enabled && u.rules?.length);
      if (!(!g && !y)) {
        o.issues && (o.issues = o.issues.filter((O) => !O.category?.includes("custom")));
        try {
          if (g) {
            const O = El(u.rules, [o.toData()], { stockGrains: [Ss(o)] });
            for (const N of O.errors)
              new kt({
                item: o,
                type: "error",
                category: ["custom"],
                field: [["banding"]],
                message: N.message,
                shouldTranslate: !1
              });
          }
          if (y) {
            const O = ko(o.toData(), y.limits);
            !O.allowed && O.reason && new kt({
              item: o,
              type: "error",
              category: ["custom"],
              field: [["banding"]],
              message: O.reason,
              shouldTranslate: !1
            });
          }
        } catch (O) {
          console.error("[CHECKOUT] Error validating custom rules:", O);
        }
      }
    };
    Ge(
      () => S.inputShapes.value.map(
        (o) => JSON.stringify(o.extras?.banding?.sides ?? {})
      ).join("|"),
      () => {
        for (const o of S.inputShapes.value) xs(o);
      }
    );
    const br = (o) => {
      if (hi.value && o && !o.isNew && !(!o.l && !o.w))
        try {
          const u = Qv(o, hi.value, { stockGrain: Ss(o) });
          if (o.issues && (o.issues = o.issues.filter((y) => !y.category?.includes("part"))), !u.valid && u.violations.length > 0)
            for (const y of u.violations) {
              const g = ey(y), O = y.dimension === "longSide" ? "l" : y.dimension === "shortSide" ? "w" : y.dimension === "t" ? "t" : null;
              new kt({
                item: o,
                type: "error",
                category: ["part"],
                field: O ? [[O]] : [],
                message: g,
                shouldTranslate: !1
              });
            }
        } catch (u) {
          console.error("[CHECKOUT] Error validating part:", u);
        }
    }, Hu = (o) => {
      if (Zt(ve, ["enable", "machining"]) && o?.machining) {
        for (const u in vn)
          o.machining[u] && (vn[u] = o.machining[u]);
        if (["holes", "hingeHoles"].forEach((u) => {
          o?.machining?.[u] && (vn[u].enabled = o?.machining?.[u].enabled);
        }), o?.machining?.corners?.types?.length && (vn.corners.enabled = !0, vn.corners.types = o.machining.corners.types), o.banding && o?.options?.enable?.banding) {
          if (!st) return;
          vn.banding = {
            enabled: !0
          }, st.options.length && (vn.banding.options = st.options), st.labels.length && (vn.banding.labels = st.labels), nl(st.pricing) && (vn.banding.pricing = st.pricing);
        }
      }
    }, Gu = (o = null) => {
      x.value = o, o && rt(o) && o.l && o.w ? At.value = !0 : alert(ie("machining.enter_dimensions_first"));
    }, Ku = () => {
      At.value = !1, Nn();
    }, Is = ee(!1), zu = (o = null) => {
      x.value = o, o && (Is.value = !0);
    }, Xu = () => {
      Is.value = !1, Nn();
    }, vr = (o) => {
      if (!o) return [];
      const u = o.stockId ?? o.stock?.id, y = u ? S.inputStock.value?.find((O) => String(O.id) === String(u)) : null;
      return (y?.extras?.customProducts ?? y?.material?.extras?.customProducts ?? []).length ? [] : [];
    }, Zu = (o) => vr(o).filter((u) => u.type === "machining"), yr = (o = []) => {
      if (at.value = [], Ln.value = [], Gt("t", !1), !!o.length) {
        for (const u of o) {
          if (!u?.t) continue;
          const y = Aa(u);
          if (y) {
            const g = ki(y, !0);
            g.length === 2 ? (ed(g), Gt("t", !0), u.t = at.value[0]) : Ae("error", ie("ecommerce.calculator.bonded_thickness_needs_two"));
          } else at.value.includes(u.t) || at.value.push(u.t);
        }
        at.value.length > 1 && Gt("t", !0);
      }
    }, Ps = (o = []) => {
      if (vt.value = [], !o.length) {
        Gt("w", !1);
        return;
      }
      for (const u of o) {
        if (!u?.w) continue;
        const y = he({ v: u.w });
        vt.value.includes(y) || vt.value.push(y);
      }
      vt.value.length >= 1 ? Gt("w", !0) : Gt("w", !1);
    }, wr = (o) => {
      if (!o) return { thicknesses: [], bondedThicknesses: [] };
      if (!Le.value?.length)
        return {
          thicknesses: at.value,
          bondedThicknesses: []
        };
      if (!o.material)
        return {
          thicknesses: at.value,
          bondedThicknesses: []
        };
      const u = Le.value.find((j) => j.name === o.material);
      let y;
      if (u)
        y = [...u.thicknesses];
      else {
        const j = String(o.material).trim().toUpperCase(), re = /* @__PURE__ */ new Set();
        for (const Te of S.inputStock.value) {
          if (so(Te) !== j || Te.t == null) continue;
          const Re = Aa(Te);
          re.add(Re || he({ v: Te.t }));
        }
        y = Array.from(re).sort((Te, Re) => he({ v: Te }) - he({ v: Re }));
      }
      const g = [...y], O = [];
      for (let j = 0; j < g.length; j++) {
        const re = g[j], Te = ki(re), Re = [];
        if (Te.length) {
          for (const et of Te)
            g[j] = et, Re.push(j);
          j++;
        }
        Re.length && O.push(Re);
      }
      const N = String(o.material).trim().toUpperCase(), H = /* @__PURE__ */ new Set();
      for (const j of S.inputStock.value)
        so(j) === N && j.t != null && (Aa(j) || H.add(he({ v: j.t })));
      const ne = g.map((j) => he({ v: j }));
      return {
        thicknesses: g.filter((j) => {
          const re = he({ v: j });
          return H.has(re) ? !0 : !Ln.value.some((Re) => {
            if (Re.length !== 2) return !1;
            const et = he({ v: at.value[Re[0]] }), Ft = he({ v: at.value[Re[1]] }), tt = Math.min(et, Ft), Nt = Math.max(et, Ft);
            return tt === Nt ? !1 : re === tt && ne.includes(Nt);
          });
        }),
        bondedThicknesses: O
      };
    }, kr = (o) => o ? wr({ material: o }).thicknesses.map((u) => he({ v: u })).filter((u) => typeof u == "number" && Number.isFinite(u)) : [], Sr = (o) => {
      if (!o) return [];
      if (!Le.value?.length || !o.material)
        return vt.value;
      const u = Le.value.find((y) => y.name === o.material);
      if (!u)
        return vt.value;
      if (o.t != null && S.inputStock?.value?.length) {
        const y = he({ v: o.t }), g = /* @__PURE__ */ new Set();
        for (const O of S.inputStock.value)
          Un(O) === String(o.material).toUpperCase() && he({ v: O.t }) === y && O.w != null && g.add(he({ v: O.w }));
        if (g.size > 0)
          return Array.from(g).sort((O, N) => O - N);
      }
      return u.widths || vt.value;
    }, Cs = (o) => o === "banding" ? st : o === "finish" ? Tt : o === "planing" ? Be : null, zt = (o, u) => bu(xi(o?.stock?.db_id) || null, u), Ls = (o) => Iw(xi(o?.stock?.db_id) || null), xr = (o) => {
      switch (o) {
        case "banding":
          return Ut.groups;
        case "finish":
          return ua.groups;
        case "planing":
          return da.groups;
        default:
          return;
      }
    }, fa = (o, u) => {
      const y = Cs(u), g = xr(u), O = y?.formulas, N = {
        options: y?.options ?? [],
        labels: y?.labels ?? [],
        pricing: y?.pricing ?? {},
        ...O && { formulas: O },
        displayNames: y?.displayNames ?? {},
        ...g?.length && { locationGroups: g }
      }, H = { options: [], labels: [], pricing: {}, displayNames: {} };
      if (!o?.material) return N;
      const ne = zt(o, u);
      if (!kw(ne))
        return y?.containsCatalogueLinked ? H : N;
      const de = ne.code || ne.name, j = ne.groups;
      if (j && j.length > 0) {
        const Nt = xr(u) || [], an = {};
        for (const sn of j)
          typeof sn.price == "number" && (an[sn.id] = sn.price);
        const ma = Nt.filter((sn) => an[sn.id] !== void 0).map((sn) => ({ ...sn, price: an[sn.id] })), _r = {}, Dr = [], Rr = {}, $s = {}, Vs = ne.pricingFormula;
        for (const sn of ma) {
          const Pi = `${de}|${sn.id}`;
          _r[Pi] = sn.price, Dr.push(Pi), sn.label && (Rr[Pi] = sn.label), typeof Vs == "string" && Vs.trim() && ($s[Pi] = Vs.trim());
        }
        const _d = [li(u)];
        return {
          options: [Dr],
          labels: _d,
          pricing: _r,
          ...Object.keys($s).length && { formulas: $s },
          displayNames: Rr,
          locations: [],
          // empty so render path applies hideIndividualLocations filter
          locationGroups: ma
        };
      }
      const re = Sw(ne, y, de), Te = ne.labels?.length ? ne.labels : [li(u)], Re = Pw(ne, u) ? [] : Fr(re, Te), et = ne.displayNames && typeof ne.displayNames == "object" ? { ...ne.displayNames } : { ...y?.displayNames ?? {} };
      ne.code && ne.name && ne.code !== ne.name && (et[ne.code] = ne.name);
      const Ft = { ...O || {} }, tt = ne.pricingFormula;
      if (typeof tt == "string" && tt.trim()) {
        const Nt = tt.trim();
        for (const an of Object.keys(re)) Ft[an] = Nt;
      }
      return {
        options: Re,
        labels: Te,
        pricing: re,
        ...Object.keys(Ft).length && { formulas: Ft },
        displayNames: et,
        locations: ne.locations?.length ? ne.locations : void 0
      };
    }, Ju = (o, u) => fa(o, u).options, Ir = (o) => !o?.material || !Le.value?.length ? !1 : !!Le.value.find((y) => y.name === o.material)?.fullSizeOnly, Ts = (o) => {
      if (!o?.material) return !1;
      const u = String(o.material).toUpperCase(), y = o.t != null ? he({ v: o.t }) : null, g = ve.allowFullStockPurchase === !0;
      return S.inputStock.value.some((O) => Un(O) !== u || y != null && he({ v: O.t }) !== y ? !1 : ih(O, g));
    }, za = (o, u) => {
      if (!u.fullSizeOnly) return;
      const y = o.t, g = S.inputStock.value.find((O) => Un(O) === u.name.toUpperCase() && (y == null || he({ v: O.t }) === he({ v: y })));
      o.fullStock = !0, g && (o.l = he({ v: g.l }), o.w = he({ v: g.w }));
    }, Yu = (o) => {
      const u = { banding: !1, finish: !1, planing: !1, machining: !1 };
      if (!o?.material || !(st?.containsCatalogueLinked || Tt?.containsCatalogueLinked || Be?.containsCatalogueLinked)) return u;
      const g = xi(o?.stock?.db_id), O = To(g || null) || {};
      return {
        banding: !O.banding,
        finish: !O.finish,
        planing: !O.planing,
        machining: !O.machining
      };
    }, Pr = (o) => {
      if (o?.stock?.some((u) => u?.material)) {
        Le.value = [], at.value = [], Ln.value = [];
        const u = /* @__PURE__ */ new Map();
        for (const O of o.stock) {
          if (!O.material) continue;
          const N = Un(O), H = (O.code || O.name || "").toString().trim(), ne = Vl(O, N);
          if (u.has(N) ? O.fullSizeOnly && (u.get(N).fullSizeOnly = !0) : u.set(N, {
            displayName: ne.displayName,
            material: ne.material,
            colorHex: ne.colorHex,
            db_id: O.db_id,
            codes: /* @__PURE__ */ new Set(),
            brand: O.brand,
            variant: O.variant,
            finish: O.finish,
            imageUrl: O.imageUrl,
            color: typeof O.color == "string" ? O.color : void 0,
            fullSizeOnly: !!O.fullSizeOnly,
            thicknesses: /* @__PURE__ */ new Set(),
            widths: /* @__PURE__ */ new Set(),
            dimensions: /* @__PURE__ */ new Set()
          }), H && u.get(N).codes.add(H), O.t != null) {
            const de = Aa(O);
            de ? u.get(N)?.thicknesses.add(de) : u.get(N)?.thicknesses.add(he({ v: O.t }));
          }
          if (Fe.stockType === "linear" && O.w != null && u.get(N)?.widths.add(he({ v: O.w })), Fe.stockType !== "linear" && O.l != null && O.w != null) {
            const de = he({ v: O.l }), j = he({ v: O.w });
            u.get(N)?.dimensions.add(`${de}x${j}`);
          }
        }
        const y = Array.from(u.entries()).map(([O, N]) => {
          const H = [], ne = [];
          for (const de of N.thicknesses)
            typeof de == "string" && de.includes(",") ? ne.push(de) : H.push(he({ v: de }));
          return { name: O, sets: N, regularThicknesses: H, bondedStrings: ne };
        });
        Le.value = y.map(({ name: O, sets: N, regularThicknesses: H }) => {
          const ne = N.codes.size === 1 ? [...N.codes][0] : void 0, de = {
            name: O,
            displayName: N.displayName,
            material: N.material,
            db_id: N.db_id,
            code: ne,
            brand: N.brand,
            variant: N.variant,
            finish: N.finish,
            imageUrl: N.imageUrl,
            color: N.color,
            colorHex: N.colorHex,
            fullSizeOnly: N.fullSizeOnly,
            thicknesses: H.sort((j, re) => j - re)
          };
          return Fe.stockType === "linear" && N.widths.size > 0 && (de.widths = Array.from(N.widths).sort((j, re) => j - re)), Fe.stockType !== "linear" && N.dimensions.size > 0 && (de.dimensions = Array.from(N.dimensions).map((j) => {
            const [re, Te] = j.split("x").map((Re) => Number(Re));
            return { l: re, w: Te };
          })), de;
        });
        const g = /* @__PURE__ */ new Set();
        for (const O of Le.value)
          for (const N of O.thicknesses)
            g.add(he({ v: N }));
        at.value = Array.from(g).sort((O, N) => O - N);
        for (let O = 0; O < y.length; O++) {
          const { bondedStrings: N } = y[O], H = Le.value[O];
          for (const ne of N) {
            const de = ki(ne, !0);
            if (de.length !== 2) continue;
            const j = [];
            for (const re of de) {
              const Te = he({ v: re });
              let Re = at.value.findIndex((et) => he({ v: et }) === Te);
              Re === -1 ? (at.value.push(Te), H.thicknesses.push(Te), Re = at.value.length - 1) : H.thicknesses.some((et) => he({ v: et }) === Te) || H.thicknesses.push(Te), j.push(Re);
            }
            Ln.value.push(j);
          }
        }
        if (Fe.stockType === "linear") {
          const O = /* @__PURE__ */ new Set();
          for (const N of Le.value)
            if (N.widths)
              for (const H of N.widths)
                O.add(he({ v: H }));
          vt.value = Array.from(O).sort((N, H) => N - H);
        }
        Gt("material", mi(Le.value)), at.value.length > 1 ? Gt("t", !0) : Gt("t", !1), Fe.stockType === "linear" && vt.value.length > 1 ? Gt("w", !0) : Fe.stockType === "linear" && Gt("w", !1);
      } else
        yr(o.stock);
      Fe.stockType === "linear" && !Le.value?.length && Ps(o.stock);
    }, Qu = (o) => {
      if (!o?.length) {
        Le.value = [], at.value = [], vt.value = [];
        return;
      }
      if (o.some((y) => y?.material)) {
        const y = /* @__PURE__ */ new Map();
        Ln.value = [];
        for (const N of o) {
          if (!N.material) continue;
          const H = Un(N), ne = (N.code || N.name || "").toString().trim(), de = Vl(N, H);
          if (y.has(H) ? N.fullSizeOnly && (y.get(H).fullSizeOnly = !0) : y.set(H, {
            displayName: de.displayName,
            material: de.material,
            colorHex: de.colorHex,
            db_id: N.db_id,
            codes: /* @__PURE__ */ new Set(),
            brand: N.brand,
            variant: N.variant,
            finish: N.finish,
            imageUrl: N.imageUrl,
            color: typeof N.color == "string" ? N.color : void 0,
            fullSizeOnly: !!N.fullSizeOnly,
            thicknesses: /* @__PURE__ */ new Set(),
            widths: /* @__PURE__ */ new Set(),
            dimensions: /* @__PURE__ */ new Set()
          }), ne && y.get(H).codes.add(ne), N.t != null) {
            const j = Aa(N);
            j ? y.get(H)?.thicknesses.add(j) : y.get(H)?.thicknesses.add(he({ v: N.t }));
          }
          if (Fe.stockType === "linear" && N.w != null && y.get(H)?.widths.add(he({ v: N.w })), Fe.stockType !== "linear" && N.l != null && N.w != null) {
            const j = he({ v: N.l }), re = he({ v: N.w });
            y.get(H)?.dimensions.add(`${j}x${re}`);
          }
        }
        const g = Array.from(y.entries()).map(([N, H]) => {
          const ne = [], de = [];
          for (const j of H.thicknesses)
            typeof j == "string" && j.includes(",") ? de.push(j) : ne.push(he({ v: j }));
          return { name: N, sets: H, regularThicknesses: ne, bondedStrings: de };
        });
        Le.value = g.map(({ name: N, sets: H, regularThicknesses: ne }) => {
          const de = H.codes.size === 1 ? [...H.codes][0] : void 0, j = {
            name: N,
            displayName: H.displayName,
            material: H.material,
            db_id: H.db_id,
            code: de,
            brand: H.brand,
            variant: H.variant,
            finish: H.finish,
            imageUrl: H.imageUrl,
            color: H.color,
            colorHex: H.colorHex,
            fullSizeOnly: H.fullSizeOnly,
            thicknesses: ne.sort((re, Te) => re - Te)
          };
          return Fe.stockType === "linear" && H.widths.size > 0 && (j.widths = Array.from(H.widths).sort((re, Te) => re - Te)), Fe.stockType !== "linear" && H.dimensions.size > 0 && (j.dimensions = Array.from(H.dimensions).map((re) => {
            const [Te, Re] = re.split("x").map((et) => Number(et));
            return { l: Te, w: Re };
          })), j;
        });
        const O = /* @__PURE__ */ new Set();
        for (const N of Le.value)
          for (const H of N.thicknesses)
            O.add(he({ v: H }));
        at.value = Array.from(O).sort((N, H) => N - H);
        for (let N = 0; N < g.length; N++) {
          const { bondedStrings: H } = g[N], ne = Le.value[N];
          for (const de of H) {
            const j = ki(de, !0);
            if (j.length !== 2) continue;
            const re = [];
            for (const Te of j) {
              const Re = he({ v: Te });
              let et = at.value.findIndex((Ft) => he({ v: Ft }) === Re);
              et === -1 ? (at.value.push(Re), ne.thicknesses.push(Re), et = at.value.length - 1) : ne.thicknesses.some((Ft) => he({ v: Ft }) === Re) || ne.thicknesses.push(Re), re.push(et);
            }
            Ln.value.push(re);
          }
        }
        if (Fe.stockType === "linear") {
          const N = /* @__PURE__ */ new Set();
          for (const H of Le.value)
            if (H.widths)
              for (const ne of H.widths)
                N.add(he({ v: ne }));
          vt.value = Array.from(N).sort((H, ne) => H - ne);
        }
        Gt("material", mi(Le.value)), Gt("t", at.value.length > 1), Fe.stockType === "linear" && Gt("w", vt.value.length > 1);
      } else
        yr(o), Fe.stockType === "linear" && Ps(o);
    }, ed = (o, u = null) => {
      if (!Array.isArray(o)) {
        Ae("error", ie("ecommerce.calculator.bonded_thickness_invalid_data"));
        return;
      }
      const y = [];
      for (let g of o)
        ve.numberFormat === "decimal" && (g = parseFloat(g)), at.value.push(g), u && u.thicknesses.push(g), y.push(at.value.length - 1);
      Ln.value.push(y);
    }, td = (o) => {
      const { thicknesses: u } = wr(o);
      return u?.length ? u.map((y) => ({
        label: y?.toString(),
        value: y
      })) : [];
    };
    function nd(o) {
      return o?.length ? o.map((u) => Tw(u)) : [];
    }
    const ad = F(() => nd(Le.value)), id = F(() => Le.value?.map((o) => ({ label: o.displayName || o.name, value: o.name })) || []), sd = (o) => {
      const u = Sr(o);
      return u?.length ? u.map((y) => ({
        label: y?.toString(),
        value: y
      })) : [];
    }, ki = (o, u = !1) => {
      if (typeof o == "string" && o.includes(",")) {
        const y = o.split(",");
        if (y.length === 2) {
          const g = parseFloat(y[0]), O = parseFloat(y[1]);
          !isNaN(g) && !isNaN(O) && O !== g * 2 && Oe({
            type: "warning",
            message: dn("ecommerce.calculator.bonded_thickness_pattern", { value: o })
          });
        }
        return u ? y.map((g) => he({ v: g })) : y;
      }
      return [];
    }, od = () => {
      Cn.value ? ld() : rd();
    }, rd = () => {
      document.getElementById("smartcut-checkout").requestFullscreen(), Cn.value = !0;
    }, ld = () => {
      document.exitFullscreen && document.exitFullscreen(), Cn.value = !1;
    }, cd = () => {
      if (Vt.value?.api?.whiteLabel) return !0;
      let o = !0;
      const u = document.querySelector("#smartcut-checkout a#credit");
      if (!u) return o = !1;
      const y = window.getComputedStyle(u);
      return y.display === "none" || y.display === "hidden" || y.opacity === "0" || y.color === "transparent" || y.position !== "absolute" || y.color !== "#4e4e4e" && y.color !== "rgb(78, 78, 78)" ? o = !1 : (sa.value = o, o);
    }, ud = F(() => typeof Ee.findExtrasPrice == "function"), dd = F(() => ve.unitSystem === "imperial" ? "/ square ft" : "/ square m"), fd = F(() => ve.unitSystem === "imperial" ? "/ ft" : "/ m"), pd = F(() => [
      {
        type: "banding",
        keys: st.keys,
        fallbackLocations: Ut.locations,
        show: (o) => gi("banding", o),
        extraProps: (o) => ({
          priceLabel: fd.value,
          catalogueKey: Ls(o) || "",
          // The resolved extra's id drives the picker's on-demand
          // `/extras/:id/levels` fetch. Present whenever the catalogue picker
          // renders (catalogue-linked stock carries a resolved extra with _id).
          catalogueExtraId: String(zt(o, "banding")?._id || ""),
          catalogueMaxGap: Ut.maxGap,
          cataloguePerSide: Ut.perSide,
          extraName: zt(o, "banding")?.name,
          pricePerLength: zt(o, "banding")?.price
        })
      },
      {
        type: "finish",
        keys: Tt.keys,
        fallbackLocations: ua.locations,
        show: (o) => gi("finish", o),
        extraProps: (o) => ({
          priceLabel: dd.value,
          catalogueKey: zt(o, "finish")?.sourceCatalogueKey || "",
          catalogueExtraId: String(zt(o, "finish")?._id || ""),
          extraName: zt(o, "finish")?.name,
          pricePerLength: zt(o, "finish")?.price
        })
      },
      {
        type: "planing",
        keys: Be.keys,
        fallbackLocations: da.locations,
        show: (o) => gi("planing", o),
        extraProps: (o) => ({
          catalogueKey: zt(o, "planing")?.sourceCatalogueKey || "",
          catalogueExtraId: String(zt(o, "planing")?._id || ""),
          extraName: zt(o, "planing")?.name,
          pricePerLength: zt(o, "planing")?.price
        })
      }
    ]), md = (o, u) => {
      const y = fa(o, u.type);
      return {
        allOptions: y.options,
        pricing: y.pricing,
        formulas: y.formulas,
        displayNames: y.displayNames,
        labels: y.labels,
        locations: y.locations || u.fallbackLocations,
        locationGroups: y.locationGroups || []
      };
    }, Cr = (o, u) => {
      let y, g;
      switch (u) {
        case "banding":
          y = st.options, g = st.labels;
          break;
        case "finish":
          y = Tt.options, g = Tt.labels;
          break;
        case "planing":
          y = Be.options, g = Be.labels;
          break;
        default:
          y = [], g = [];
      }
      ea(o, u, y, g);
    }, Lr = (o) => {
      const u = Object.keys(o);
      return u.length ? Math.max(...u.map((y) => y.split("|").length)) : 0;
    }, Es = (o, u, y) => o ? nh(
      Object.keys(o).map((g) => g.split("|")),
      y,
      u
    ) : [], hd = (o, u, y, g) => {
      const O = fa(o, u);
      return Ws(o, u, y, (H, ne) => {
        const de = ne.filter((j) => j?.trim()).join("|");
        return de && O.pricing[de] !== void 0 ? O.pricing[de] : g ? g(H, ne) : null;
      }, O.options, O.labels);
    }, gd = (o, u, y) => {
      let g, O;
      switch (u) {
        case "banding":
          g = st.options, O = st.labels;
          break;
        case "finish":
          g = Tt.options, O = Tt.labels;
          break;
        case "planing":
          g = Be.options, O = Be.labels;
          break;
        default:
          g = [], O = [];
      }
      return Ws(o, u, y, Ee.findExtrasPrice, g, O);
    }, bd = ee({}), vd = (o) => {
      const u = bt.value.findIndex((y) => y.shapeId === o.shapeId);
      u !== -1 ? bt.value[u] = o : bt.value.push(o), window.smartcutImages = bt.value;
    }, yd = (o) => {
      bt.value = bt.value.filter((u) => u.shapeId !== o), window.smartcutImages = bt.value;
    }, wd = (o) => {
      Bn.value = Bn.value === o ? null : o;
    }, kd = (o) => {
      ve.maxParts > 0 && B.value >= ve.maxParts || je(o);
    }, As = (o = 1) => {
      for (let u = o; u--; ) {
        let y = {
          l: null,
          w: Fe.stockType === "linear" && vt.value.length === 1 ? vt.value[0] : null,
          t: at.value.length ? at.value[0] : null,
          q: 1,
          material: Le.value?.length === 1 ? Le.value[0].name : "",
          name: null,
          orientationLock: null
        };
        const g = !!Ee.materialFilter?.length, O = g ? zn.value[zn.value.length - 1] : void 0;
        if (g && !O) {
          const H = Ee.materialFilter[0].toUpperCase();
          y.material = Le.value?.find((ne) => String(ne.name).toUpperCase() === H)?.name ?? Ee.materialFilter[0];
        }
        if (g ? O : S.inputShapes.value.length > 0) {
          const H = O ?? S.inputShapes.value[S.inputShapes.value.length - 1];
          y.material = H.material, y.materialId = H.materialId, y.t = H.t, H.stock && (y.stock = { ...H.stock }), Fe.stockType === "linear" && H.w && (y.w = H.w);
        }
        const N = De(y);
        N && (st?.labels?.length && ea(N, "banding", st.options, st.labels), Tt?.labels?.length && ea(N, "finish", Tt.options, Tt.labels), Be?.labels?.length && ea(N, "planing", Be.options, Be.labels));
      }
    }, Sd = (o) => {
      const u = o.db_id ? S.inputStock.value.find((O) => O.db_id === o.db_id) : void 0, y = vu(u);
      if (y) return y;
      const g = o.material?.toUpperCase();
      return g && Le.value?.find((O) => O.name === g)?.colorHex || void 0;
    }, pa = (o) => o.readonly === !0, Tr = () => Le.value?.length ? S.inputShapes.value.filter((o) => pa(o) && Number(o.q) > 0).filter((o) => !o.material || !o.stock || xd(o)).map((o) => o.name || o.autoId) : [], xd = (o) => o.t != null && o.stock?.thickness != null && he({ v: o.stock.thickness }) !== he({ v: o.t }), Si = (o = {}) => {
      const u = {
        q: 1,
        // Always set quantity to 1
        ...o
      }, y = De(u);
      return y && (Fe.stockType === "linear" && vt.value.length === 1 && !y.w && (y.w = vt.value[0]), at.value.length && !y.t && (y.t = at.value[0]), Le.value?.length === 1 && !y.material && !pa(y) && Je(y.autoId, Le.value[0].name), st?.labels?.length && ea(y, "banding", st.options, st.labels), Tt?.labels?.length && ea(y, "finish", Tt.options, Tt.labels), Be?.labels?.length && ea(y, "planing", Be.options, Be.labels)), y;
    }, Id = (o) => {
      mv(
        o,
        at.value,
        Ln.value,
        (u) => he({ v: u })
      );
    }, Er = () => {
      xe(), Ue(null), We.stockList.value = [], We.shapeList.value = [], We.cutList.value = [];
    }, Os = () => {
      S.inputShapes.value.length = 0, Ee.inputType !== "formula" && _t(() => As());
    }, xi = (o) => {
      if (o)
        return S.inputStock.value.find((u) => u.db_id === o);
    }, Sa = (o) => {
      o.extras && (o.extras.banding = null, o.extras.finish = null, o.extras.planing = null);
    }, Pd = (o, u) => {
      const y = fa(o, u);
      return zf(y.pricing);
    }, Cd = (o) => {
      const u = { pruned: !1, types: /* @__PURE__ */ new Set() };
      if (!o?.extras) return u;
      const y = ["banding", "finish", "planing"];
      for (const g of y) {
        const O = o.extras[g];
        if (!O || zt(o, g)?.sourceCatalogueKey) continue;
        const H = Pd(o, g);
        if (O.faces)
          for (const ne of ["a", "b"]) {
            const de = O.faces[ne];
            typeof de == "string" && de !== "" && !H.has(de) && (O.faces[ne] = "", u.pruned = !0, u.types.add(g));
          }
        if (O.sides)
          for (const ne of ["l1", "l2", "w1", "w2", "a", "b", "c", "d"]) {
            const de = O.sides[ne];
            typeof de == "string" && de !== "" && !H.has(de) && (O.sides[ne] = "", u.pruned = !0, u.types.add(g));
          }
      }
      return u;
    }, Un = (o) => so(o), Ld = (o, u) => {
      const y = o.toUpperCase();
      return S.inputStock.value.find((g) => Un(g) === y && he({ v: g.t }) === u);
    }, Xn = (o, u) => {
      const y = he({ v: o.t }), g = Ld(u.name, y), O = {
        db_id: g?.db_id || u.db_id,
        code: g?.code || u.code,
        material: u.displayName || u.name
      }, N = g?.customData?.bandingDecor;
      typeof N == "string" && N && (O.bandingDecor = N), typeof y == "number" && Number.isFinite(y) && (O.thickness = y), o.stock = O;
    }, Td = F(() => Ee.inputType === "formula" ? `${S.inputShapes.value.map((o) => `${o.autoId}:${o.material}:${o.t}`).join(",")}|${Le.value.map((o) => `${o.name}@${o.thicknesses.join("/")}`).join(",")}` : "");
    Ge(Td, (o) => {
      o && Mn.value && Ms(), Nn();
    });
    const Ms = () => {
      const o = /* @__PURE__ */ new Set();
      for (const u of S.inputShapes.value) {
        const y = u.stock, g = u.material?.toUpperCase();
        let O = g ? Le.value.find((ne) => ne.name === g) : null;
        if (!O && pa(u) && g) {
          Ui("sync: waiting for the picked board to load", { row: u.name, material: g }), u.stock && (u.stock = null);
          continue;
        }
        if (!O && y?.db_id) {
          const ne = xi(y.db_id);
          ne && (O = Le.value.find((de) => de.name === Un(ne))), O || (O = Le.value.find((de) => de.db_id && de.db_id === y.db_id));
        }
        if (!O && y?.code && (O = Le.value.find((ne) => ne.code && ne.code === y.code)), O) {
          if (pa(u) && u.t != null && !O.thicknesses.includes(he({ v: u.t }))) {
            Ui("sync: waiting for the picked thickness to load", { row: u.name, material: O.name, t: u.t, loaded: O.thicknesses }), u.stock && (u.stock = null);
            continue;
          }
          (u.material !== O.name || u.stock?.db_id !== O.db_id) && Ui("sync: link row", { row: u.name, from: u.material, to: O.name, t: u.t }), u.material = O.name, Xn(u, O), u.t != null && !O.thicknesses.includes(he({ v: u.t })) && (u.t = null, u.stock = null, Sa(u)), za(u, O);
        } else {
          if (pa(u))
            continue;
          if ((y?.db_id || y?.code) && !Le.value?.length)
            continue;
          if (Le.value?.length === 1) {
            const ne = Le.value[0], de = u.material !== ne.name;
            u.material = ne.name, ne.thicknesses.includes(he({ v: u.t })) || (u.t = he({ v: ne.thicknesses[0] })), Xn(u, ne), de && Sa(u), za(u, ne);
          } else if (Le.value?.length > 1 && u.t) {
            const ne = Le.value.find((de) => de.thicknesses.some((j) => he({ v: j }) === he({ v: u.t })));
            ne ? (u.material !== ne.name && Sa(u), u.material = ne.name, Xn(u, ne), za(u, ne)) : (Sa(u), u.material = Le.value[0].name, u.t = he({ v: Le.value[0].thicknesses[0] }), Xn(u, Le.value[0]), za(u, Le.value[0]));
          } else Le.value?.length > 1 ? (Sa(u), u.material = Le.value[0].name, u.t = he({ v: Le.value[0].thicknesses[0] }), Xn(u, Le.value[0]), za(u, Le.value[0])) : !u.t && S.inputStock.value[0]?.t && (u.t = he({ v: S.inputStock.value[0].t }));
        }
        Je(u.autoId, u.material);
        const { pruned: N, types: H } = Cd(u);
        N && H.forEach((ne) => o.add(ne));
      }
      if (o.size > 0) {
        const u = [...o].join(", ");
        Oe({
          type: "warning",
          message: dn("ecommerce.calculator.extras_cleared", { types: u })
        });
      }
    }, Fs = F(() => Pn.value), Ed = () => {
      try {
        const o = (g) => g && typeof g.toData == "function" ? g.toData() : g, u = (S.inputShapes.value ?? []).filter((g) => Number(g.l) > 0 && Number(g.w) > 0 && Number(g.q) > 0).map((g) => [
          g.l,
          g.w,
          g.q,
          g.t,
          g.material,
          g.orientationLock,
          g.name,
          o(g.extras),
          o(g.machining),
          g.fullStock
        ]), y = (S.inputStock.value ?? []).map((g) => [g.material, g.l, g.w, g.t]);
        return JSON.stringify([u, y]);
      } catch {
        return "";
      }
    }, Ad = () => {
      const o = (S.inputShapes.value ?? []).filter((u) => u.l || u.w);
      return o.length > 0 && o.every((u) => Number(u.l) > 0 && Number(u.w) > 0 && Number(u.q) > 0) && !!S.inputStock.value?.length && !Ee.calculateDisabled && !Tr().length;
    };
    let Xa = "", Ar = "", Ns = !1, _s = !1, Ds;
    function Or() {
      clearTimeout(Ds), Fs.value && (Ds = setTimeout(() => {
        if (Ct.value) return;
        const o = Ed();
        !o || o === Xa || !Ad() || (Xa = o, _s = !1, Ns = !0, Mr());
      }, Fk));
    }
    function Nn() {
      Or();
    }
    Ge(() => S.inputShapes.value?.length, Nn), Ge(() => S.inputShapes.value, Nn), Ge(() => S.inputStock.value?.length, Nn), Ge(Ct, (o) => {
      o || (Ns && !_s && Ar !== Xa && (Ar = Xa, Xa = ""), Ns = !1, Or());
    }), Jt(() => _t(Nn)), Ge(Fs, (o) => {
      o && Nn();
    }), ia(() => clearTimeout(Ds));
    const Mr = async () => {
      if (C(), Ae("calculating"), Ct.value) return !1;
      Ct.value = !0, bn.value = !1, Ms();
      const o = Tr();
      if (o.length) {
        Ui("calculate: parts without a board", { parts: o }), Oe({ type: "error", message: ie("ecommerce.calculator.parts_need_material", { parts: o.join(", ") }) }), Ae("validation-error"), Ct.value = !1;
        return;
      }
      const u = await Kb({
        t: ie,
        partTrim: ve.partTrim,
        maxShapes: ve.maxParts || 1e3,
        inputSaw: S.inputSaw.value,
        // Extras validation data
        bandingPricing: st.pricing,
        finishPricing: Tt.pricing,
        planingPricing: Be.pricing,
        findExtrasPrice: Ee.findExtrasPrice,
        getShapeExtrasPricing: (j, re) => fa(j, re).pricing,
        // Banding is tuple-canonical on the client: the shape stores the axis
        // tuple, so completeness validates against the tuple-keyed pricing alone —
        // no per-shape SKU codes needed (the SKU is a server-side lookup).
        extrasValidationRules: wu.value,
        extrasLocationGroups: {
          banding: Ut.groups,
          finish: ua.groups,
          planing: da.groups
        },
        onLimit: () => {
          Oe({
            type: "error",
            // The key has always lived under `errors.` — the bare `limits.` form rendered as
            // "Limits.max_parts 200" until the i18n scan gate caught it.
            message: ie("errors.limits.max_parts") + " " + ve.maxParts
          });
        }
      }), y = u.cleanedShapes ?? S.inputShapes.value, g = u.cleanedStock ?? S.inputStock.value;
      if (hi.value)
        for (const j of y)
          br(j);
      for (const j of y)
        xs(j);
      const O = new Set(
        (u.issues ?? []).map((j) => `${j.message}|${j.field?.map((re) => re.join(".")).join(",")}|${j.id}`)
      ), N = y.flatMap((j) => j.issues || []).filter((j) => j.type === "error" && j.category?.includes("part") && !j.category?.includes("extras")).filter((j) => !O.has(`${j.message}|${j.field?.map((re) => re.join(".")).join(",")}|${j.id}`));
      if (N.length > 0) {
        Oe({
          type: "error",
          message: ie("errors.validation.inputs_issue", { 0: ie("ecommerce.validation.category_part") }),
          additional: N.map((j) => Wi(j.message, j.context || j.params))
        }), Ae("validation-error"), Ct.value = !1;
        return;
      }
      if (!u.valid) {
        Ae("validation-error"), Ct.value = !1;
        return;
      }
      Er(), y.forEach((j, re) => {
        j.createId(re);
      }), g.forEach((j, re) => {
        j.createId(re);
      });
      const H = y.map((j) => gt(j)).filter(Boolean);
      if (bs.clear(), H.forEach((j, re) => {
        const Te = y[re];
        j?.autoId && Te?.autoId && bs.set(String(j.autoId), String(Te.autoId));
      }), H.length !== y.length)
        return Oe({
          type: "error",
          message: ie("ecommerce.calculator.parts_invalid"),
          additional: [ie("ecommerce.calculator.parts_invalid_hint")]
        }), Ct.value = !1, !1;
      if (Id(H), Ha.value)
        for (const j of H) th(j, Ha.value.limits);
      Et.value && Ae("log", [
        "SmartCut - calculating",
        "stock",
        g.map((j) => ({ l: j.l, w: j.w })),
        "parts",
        H.map((j) => ({ l: j.l, w: j.w }))
      ]);
      const ne = {
        inputSaw: S.inputSaw.value.toData(),
        inputShapes: H.map((j) => j.toData()),
        inputStock: g.map((j) => {
          const re = Ew(j.toData()), Te = pv(j);
          return Te != null && (re.t = Te), re;
        }),
        inputUserGroups: k.value ? S.inputUserGroups.value.map((j) => j.toData()) : [],
        enableEvo: !0,
        useInventory: !1,
        domain: Ot,
        // Identifies WHICH shop this is when `domain` can't — a platform-hosted
        // storefront shares the platform's hostname. Server-side the slug is only
        // consulted when the host lookup finds no account.
        ...Ee.orgSlug ? { orgSlug: Ee.orgSlug } : {},
        // Job-level saw label fields (host-supplied via `options.labels`).
        // Added conditionally so a shop that sets none sends a payload
        // byte-identical to before — the worker's cache hash depends on it.
        ...ve.labels?.customer ? { labels: { customer: ve.labels.customer } } : {},
        extrasOptions: ke(),
        // SKU/name maps for the cutlist CSV's operator-meaningful labels
        // (internal-only; resolved server-side as SKU → name → tuple). WC
        // ships sku (variation SKUs) + name; DB-flow ships name only (its
        // codes are resolved from Extra docs at export, never shipped here).
        extrasResolution: {
          banding: { sku: st.codes, name: st.displayNames },
          finish: { sku: Tt.codes, name: Tt.displayNames },
          planing: { sku: Be.codes, name: Be.displayNames }
        },
        source: "checkout",
        sourceVersion: "4.6.7"
      };
      if (Wa.value?.enabled && Wa.value?.rules?.length > 0) {
        const j = El(
          Wa.value.rules,
          y.map((re) => re.toData()),
          { stockGrains: y.map((re) => Ss(re)) }
        );
        if (!j.valid) {
          for (const re of j.errors) {
            const Te = Lt(re.partName, re.partIndex);
            Oe({
              type: "error",
              message: `${Te}: ${re.message}`
            });
          }
          Ae("validation-error"), Ct.value = !1;
          return;
        }
      }
      if (Ha.value) {
        const j = Ha.value.limits, re = y.map((Te, Re) => ({ shape: Te, index: Re, plan: ko(Te.toData(), j) })).filter((Te) => !Te.plan.allowed);
        if (re.length > 0) {
          for (const { shape: Te, index: Re, plan: et } of re) {
            const Ft = Lt(Te.name, Re);
            Oe({ type: "error", message: `${Ft}: ${et.reason}` });
          }
          Ae("validation-error"), Ct.value = !1;
          return;
        }
      }
      Ae("before-calculate", ne);
      const de = new CustomEvent("smartcut/beforeCalculate", {
        cancelable: !0,
        detail: {
          data: ne,
          error: null
        }
      });
      if (window.dispatchEvent(de), de.defaultPrevented) {
        de.detail.error && Oe({
          type: "error",
          message: de.detail.error
        }), Ct.value = !1;
        return;
      }
      await en.connect(), en.emit("calculate", ne);
    }, Od = (o, u) => {
      const y = [o, "pricing"];
      if (!tl(u, y))
        return Ae("error", `${y.join(".")} not found in sent data`), null;
      const g = Zt(u, y);
      if (typeof g != "object")
        return Ae("error", `${y.join(".")} data must be an object`), null;
      if (!nl(g))
        return Ae("error", `if provided, ${y.join(".")} data must contain some values`), null;
      const O = Object.keys(g);
      if (!O.length)
        return Ae("error", `no ${y.join(".")} pricing found`), null;
      if (O.some((de) => /,/.test(de)))
        return Ae("error", `${y.join(".")} keys must not contain commas and should only be separated by a pipe (|)`), null;
      if (Object.values(g).some((de) => isNaN(de)))
        return Ae("error", `${y.join(".")} values must be a number`), null;
      const N = [o, "labels"];
      if (!tl(u, N))
        return Ae("error", `${N.join(".")} not found`), null;
      const H = Zt(u, N);
      if (!H)
        return Ae("error", `${N.join(".")} data not provided`), null;
      if (!Array.isArray(H))
        return Ae("error", `${N.join(".")} data must be an array`), null;
      if (!H.length)
        return Ae("error", `if provided, ${N.join(".")} data must contain values`), null;
      const ne = Lr(g);
      return H.length !== ne ? (Ae("error", `${N.join(".")} length (${H.length}) must match the number of levels in ${y.join(".")} (${ne})`), null) : { pricing: g, labels: H };
    }, Rs = (o, u) => {
      const y = u?.[o], g = !!y?.containsCatalogueLinked;
      if (!o || !y || !Zt(ve, ["enable", o])) return;
      let O = y.pricing ?? {}, N = y.labels ?? [];
      if (!g) {
        const de = Od(o, u);
        if (!de) return;
        O = de.pricing, N = de.labels;
      }
      const H = Zt(u, [o, "displayNames"]) || void 0, ne = Zt(u, [o, "formulas"]);
      if (o === "banding" || o === "finish" || o === "planing") {
        const de = Cs(o);
        de.labels = N, de.pricing = O, de.displayNames = H || {}, de.codes = Zt(u, [o, "codes"]) || {}, de.containsCatalogueLinked = g, de.formulas = ne;
        const j = Fr(O, N);
        de.options = j, ge(o, j, N, O, H);
      }
      if (Ht.value = ke(), !!S.inputShapes.value?.length)
        for (const de of S.inputShapes.value) Cr(de, o);
    }, Fr = (o, u) => {
      const y = Object.keys(o);
      if (!y.length) return [];
      const g = u?.length || Lr(o);
      if (g <= 1) return [[...y]];
      const O = [];
      for (let N = g; N--; ) O.push(/* @__PURE__ */ new Set());
      for (const N of y)
        N.split("|").forEach((ne, de) => {
          de < g && O[de].add(ne);
        });
      return O.map((N) => Array.from(N));
    }, Ii = (o, u) => {
      if (!u) return;
      o !== "info" && Object.keys(Mt).forEach((g) => {
        g !== o && g !== "info" && (Mt[g] = null);
      });
      const y = S.inputShapes.value.indexOf(u);
      if (Mt[o] === y)
        x.value = null, Mt[o] = null, bd.value[o] = void 0;
      else if (x.value = u, Mt[o] = y, o !== "info") {
        const g = fa(u, o);
        g.options.length && ge(
          o,
          g.options,
          g.labels,
          g.pricing
        );
      }
    }, Nr = (o) => {
      Et.value && Ae("log", ["load event received"]), Mn.value && Md(o.detail);
    }, Md = (o) => {
      if (Et.value && Ae("log", ["loading parts..."]), !o || !o?.inputs?.parts?.length) {
        Et.value && Ae("log", ["could not find any parts to import"]);
        return;
      }
      S.inputShapes.value.length = 0;
      let u = 0;
      for (const g of o.inputs.parts) {
        const O = Si(g);
        O ? O.issues?.length && Et.value && Ae("log", [`SmartCut - issues found while importing part at index ${u}`, O.issues]) : Et.value && Ae("log", [`SmartCut - error loading part at index ${u}`, g]), u++;
      }
      S.inputShapes.value.flatMap((g) => uo(g.issues)).length && Oe({
        type: "error",
        message: ie("errors.general.issues_found")
      }), Et.value && Ae("log", [`loaded ${S.inputShapes.value.length} parts`]);
    }, Fd = (o) => {
      S.inputShapes.value.length = 0, _t(() => {
        for (const u of o)
          u.t = S.inputStock.value?.[0]?.t ?? null, Fe.stockType === "linear" && vt.value.length === 1 && !u.w && (u.w = vt.value[0]), Si(u);
      });
    };
    Ge(() => Ee.inputStock, (o) => {
      if (Er(), Array.isArray(o) || console.warn("SmartCut - stock must be passed as an array"), !o?.length) return;
      S.inputStock.value.length = 0;
      const u = o.map((y) => y.toData());
      Qu(u);
      for (const y of o)
        pt({
          ...y.toData(),
          autoAdd: !0,
          q: 1
        }) || (console.error("Failed to add stock item:", y), Oe({
          type: "error",
          message: ie("ecommerce.calculator.stock_add_failed")
        }));
      if (S.inputStock.value.length) {
        if (!S.inputShapes.value.length)
          Ee.inputType !== "formula" && _t(() => {
            S.inputShapes.value.length || As();
          });
        else if (Le.value.length === 1) {
          const g = Le.value[0];
          for (const O of S.inputShapes.value)
            O.material || pa(O) || (Je(O.autoId, g.name), (O.t == null || !g.thicknesses.includes(he({ v: O.t }))) && (O.t = he({ v: g.thicknesses[0] })), Xn(O, g));
        }
        const y = W(S.inputSaw.value);
        y.length && (console.warn("inputStock issues", JSON.parse(JSON.stringify(y))), Oe({
          type: "error",
          message: ie("errors.validation.stock_issue"),
          additional: y.map((g) => Wi(g.message, g.context || g.params))
        }));
      }
    }, { immediate: !0 }), Ge(S.inputShapes, (o) => {
      Ae("inputs-changed"), o.forEach((u) => {
        if (Fe.stockType === "linear" && vt.value.length && (!u.w || !vt.value.includes(he({ v: u.w }))) && (u.w = vt.value[0]), u.material && !pa(u)) {
          const y = kr(u.material);
          y.length && !y.includes(he({ v: u.t })) && (u.t = y[0]);
        }
      });
    }, { deep: !0 }), Ge(() => Ye.value.length, (o, u) => {
      !wa.value || o <= u || _t(() => {
        Bt.value < Tn.value && (Bt.value = Tn.value);
      });
    }), Ge(() => zn.value.length, () => {
      wa.value && Bt.value > Tn.value && (Bt.value = Math.max(1, Tn.value));
    }), Ge(() => ve.numberFormat, (o) => {
      E(o);
    }), Ge(S.inputStock, (o) => {
      Fe.stockType === "linear" && Ps(o.map((u) => u.toData()));
    }, { deep: !0 }), Ge(() => Fe, (o) => {
      S.inputSaw.value = new An(o);
    }, { deep: !0 }), Jt(async () => {
      if (qn.value) return;
      qn.value = !0;
      const o = lb(window.location.href);
      Kn.value !== o && Os(), Kn.value = o, await en.connect(), en.emit("getUserFromDomain"), window.addEventListener("smartcut/load", Nr);
    });
    const Nd = () => {
      en && en.disconnect();
    };
    return ia(() => {
      window.removeEventListener("smartcut/load", Nr), Nd(), delete window.smartcutCheckout;
    }), t({
      init: Bu,
      clear: Os,
      getAvailablePricingOptions: Es,
      getExtrasPrice: gd,
      formatPrice: Ee.formatPrice,
      findExtrasPrice: Ee.findExtrasPrice,
      inputShapes: S.inputShapes,
      initExtrasOptions: Cr,
      createAndAddInputShape: Si,
      initMaterialsThicknesses: Pr,
      linkRowMaterialByName: Je
    }), (o, u) => {
      const y = Ba("Icon");
      return $(), J("div", K0, [
        Et.value ? ($(), $e(_(c), {
          key: 0,
          title: "Ecommerce Calculator Debug",
          data: [{
            inputStock: _(S).inputStock.value.map((g) => ({ name: _(_a)(g).fullLabel, materialKey: g.material, db_id: g.db_id || null, code: g.code || null, l: g.l, w: g.w, t: g.t, db_sawId: g.db_sawId || null, stockExtras: _(To)(g) })),
            materials: Le.value.map((g) => ({ name: _(_a)(g).fullLabel, materialKey: g.name, thicknesses: g.thicknesses, db_id: g.db_id, code: g.code })),
            inputShapesStockRefs: _(S).inputShapes.value.map((g) => ({ material: g.material || "?", t: g.t, stock: g.stock || null })),
            saw: {
              inputSaw: _(S).inputSaw.value ? {
                name: _(S).inputSaw.value.name || null,
                db_id: _(S).inputSaw.value.db_id || null,
                stockType: _(S).inputSaw.value.stockType || null,
                bladeWidth: _(S).inputSaw.value.bladeWidth ?? null,
                bladeWidthEnd: _(S).inputSaw.value.bladeWidthEnd ?? null,
                cutPreference: _(S).inputSaw.value.cutPreference || null
              } : null,
              stockSawIds: _(S).inputStock.value.map((g) => ({ name: _(_a)(g).fullLabel, db_sawId: g.db_sawId || null })),
              resultSaw: _(We).saw ? { name: _(We).saw.name || null, db_id: _(We).saw.db_id || null } : null
            },
            localStorage: { inputStock: _u.value, stockFilterSelections: Du.value }
          }],
          paths: ["ecommerce-calculator"],
          root: !1
        }, null, 8, ["data"])) : ue("", !0),
        Mn.value ? ue("", !0) : ($(), $e(Tc, {
          key: 1,
          size: "large",
          label: _(ie)("ecommerce.common.loading"),
          block: ""
        }, null, 8, ["label"])),
        Mn.value ? ($(), J("section", {
          key: 2,
          id: "smartcut-checkout",
          class: ht(["smartcut-content", { fullscreen: Cn.value }]),
          style: Wt(Ru.value)
        }, [
          x.value?.machining && At.value ? ($(), $e(_(i), {
            key: 0,
            "input-shape": x.value,
            "onUpdate:inputShape": u[0] || (u[0] = (g) => x.value = g),
            translate: !0,
            options: vn,
            "find-extras-price": e.findExtrasPrice,
            "get-extras-price": _(Ws),
            "get-available-pricing-options": Es,
            "format-price": e.formatPrice,
            "custom-machining-products": Zu(x.value),
            onClose: Ku
          }, null, 8, ["input-shape", "options", "find-extras-price", "get-extras-price", "format-price", "custom-machining-products"])) : ue("", !0),
          x.value && Is.value ? ($(), $e(_(s), {
            key: 1,
            "input-shape": x.value,
            "onUpdate:inputShape": u[1] || (u[1] = (g) => x.value = g),
            products: vr(x.value),
            "find-extras-price": e.findExtrasPrice,
            "format-price": e.formatPrice,
            onClose: Xu
          }, null, 8, ["input-shape", "products", "find-extras-price", "format-price"])) : ue("", !0),
          ca.value && !e.readonly ? ($(), J("button", {
            key: 2,
            id: "smartcut-full-screen",
            class: "c-btn",
            type: "button",
            onClick: u[2] || (u[2] = (g) => od())
          }, [
            ct(y, { icon: ["fass", "expand"] }),
            xn(" " + ye(_(ie)("general.full_screen")), 1)
          ])) : ue("", !0),
          hr.value ? ($(), J("a", {
            key: 3,
            id: "credit",
            style: Vu,
            title: "Cutlist optimization API / SmartCut",
            tabindex: "-1",
            target: "_blank",
            href: "https://smartcut.dev"
          }, [
            we("span", z0, ye(_(ie)("general.powered_by_label")), 1),
            we("span", {
              class: "credit__logo",
              innerHTML: _(sh).smartcut
            }, null, 8, X0)
          ])) : ue("", !0),
          Qi(($(), J("div", {
            id: "part-input",
            class: "inputs no-margin-top grid-table",
            "data-tour": "cutlist-parts",
            style: Wt({ "grid-template-columns": Cu.value })
          }, [
            _(S).inputShapes.value.length ? ($(), J("div", Z0, [
              u[9] || (u[9] = we("div", { class: "cell id" }, null, -1)),
              ($(!0), J(Dt, null, fn(Ga.value, (g) => ($(), J("div", {
                key: g.name,
                class: ht(["cell", { center: ["orientationLock", "bandingOptions", "finish", "machining", "imageUpload"].includes(g.name) || g.type === "boolean" }]),
                "data-tour": g.name === cr.value ? "cutlist-extras-heading" : g.name === ql ? "cutlist-rotation-heading" : void 0
              }, ye(_(ie)(g.label)), 11, J0))), 128)),
              Et.value ? ($(), J("div", Y0, " Info ")) : ue("", !0),
              bi.value ? ($(), J("div", Q0)) : ue("", !0),
              u[10] || (u[10] = we("div", { class: "cell del" }, null, -1))
            ])) : ue("", !0),
            ($(!0), J(Dt, null, fn(Tu.value, (g, O) => ($(), J("div", {
              id: `part-row-${g.autoId}`,
              key: g.autoId,
              class: ht(["row inputs", { "group-pickable": k.value, "row--readonly": !!g.readonly, "row--located": ws.value === g.autoId }])
            }, [
              we("div", {
                class: ht(["cell", { clickable: k.value }]),
                onClick: (N) => k.value && Z(g)
              }, [
                we("div", {
                  class: "id",
                  style: Wt({
                    background: ve.colors.partA,
                    color: ve.colors.text
                  })
                }, ye(Lu(g)), 5)
              ], 10, tk),
              ($(!0), J(Dt, null, fn(Ga.value, (N) => ($(), J("div", {
                key: N.name,
                class: "cell",
                "data-tour": O !== 0 ? void 0 : N.name === cr.value ? "cutlist-extras" : N.name === ql ? "cutlist-rotation" : void 0
              }, [
                g ? ($(), $e(A0, {
                  key: 0,
                  field: N,
                  item: g,
                  index: O,
                  "type-prefix": "part",
                  readonly: e.readonly || !!g.readonly,
                  "number-format": ve.numberFormat,
                  "orientation-model": ve.orientationModel,
                  "stock-grain": _(q)(g),
                  "material-options": id.value,
                  "material-items": ad.value,
                  "thickness-options": N.name === "t" ? td(g) : [],
                  "width-options": N.name === "w" && Fe.stockType === "linear" ? sd(g) : [],
                  "banding-enabled": Mt.banding === O ? g : null,
                  "full-stock-disabled": g.fullStock && !["material", "t", "q", "fullStock"].includes(N.name) || N.name === "fullStock" && (Ir(g) || !g.fullStock && !Ts(g)),
                  "material-extras-disabled": Yu(g),
                  onUpdate: (H) => qu(g, N.propertyPath || N.fieldMap || N.name, H),
                  onValidation: u[3] || (u[3] = (H, ne) => ju()),
                  onBlur: () => Wu(g, N.propertyPath || N.fieldMap || N.name),
                  onOpenBanding: (H) => Ii("banding", g),
                  onOpenMachining: (H) => Gu(g),
                  onOpenCustomProducts: (H) => zu(g),
                  onOpenFinish: (H) => Ii("finish", g),
                  onOpenPlaning: (H) => Ii("planing", g),
                  onOpenImageUpload: (H) => wd(O)
                }, null, 8, ["field", "item", "index", "readonly", "number-format", "orientation-model", "stock-grain", "material-options", "material-items", "thickness-options", "width-options", "banding-enabled", "full-stock-disabled", "material-extras-disabled", "onUpdate", "onBlur", "onOpenBanding", "onOpenMachining", "onOpenCustomProducts", "onOpenFinish", "onOpenPlaning", "onOpenImageUpload"])) : ue("", !0)
              ], 8, nk))), 128)),
              Et.value ? ($(), J("div", ak, [
                we("button", {
                  class: ht(["c-btn", { selected: Mt.info === O }]),
                  type: "button",
                  onClick: (N) => Ii("info", g)
                }, " i ", 10, ik)
              ])) : ue("", !0),
              bi.value ? ($(), J("div", sk, [
                we("button", {
                  disabled: !!g.readonly || ve.maxParts > 0 && _(B) >= ve.maxParts,
                  type: "button",
                  class: "c-btn duplicate",
                  "aria-label": `${_(ie)("actions.duplicate")} ${_(Oi)(_(ie)("woodwork.part"))}`,
                  title: _(ie)("actions.duplicate"),
                  onClick: (N) => kd(g.autoId)
                }, [
                  ct(y, { icon: ["fass", "copy"] })
                ], 8, ok)
              ])) : ue("", !0),
              we("div", rk, [
                we("button", {
                  disabled: _(S).inputShapes.value.length <= 1 || e.readonly || !!g.readonly,
                  type: "button",
                  class: "c-btn delete",
                  "aria-label": `${_(ie)("actions.remove")} ${_(Oi)(_(ie)("woodwork.part"))}`,
                  onClick: (N) => _(ce)(g.autoId)
                }, [
                  ct(y, { icon: ["fass", "trash"] })
                ], 8, lk)
              ]),
              ct(_(a), {
                item: g,
                "num-columns": vi.value
              }, null, 8, ["item", "num-columns"]),
              ($(!0), J(Dt, null, fn(pd.value, (N) => ($(), J(Dt, {
                key: N.type + "-" + (g?.material || "")
              }, [
                Mt[N.type] === O && ud.value && N.show(g) ? ($(), $e(Zg, Sn({
                  key: 0,
                  shape: g,
                  "shape-index": O,
                  "extra-type": N.type,
                  "extra-label": N.type,
                  "extra-keys": N.keys,
                  "user-friendly-field-map": _(Xf),
                  "part-columns": vi.value,
                  "format-price": e.formatPrice,
                  "find-extras-price": Ee.findExtrasPrice,
                  "get-price": hd,
                  "orientation-model": ve.orientationModel,
                  "stock-grain": _(q)(g),
                  "get-available-pricing-options": Es,
                  "allow-custom-names": !1,
                  debug: Et.value
                }, { ref_for: !0 }, { ...md(g, N), ...N.extraProps(g) }, { onChanged: Nn }), null, 16, ["shape", "shape-index", "extra-type", "extra-label", "extra-keys", "user-friendly-field-map", "part-columns", "format-price", "find-extras-price", "orientation-model", "stock-grain", "debug"])) : ue("", !0)
              ], 64))), 128)),
              Mt.info === O ? ($(), J("div", {
                key: 2,
                id: "shape-info",
                style: Wt({ "grid-column-end": "span " + vi.value })
              }, [
                we("div", null, ye(g?.banding), 1),
                we("div", null, ye(Ht.value?.banding?.options || "No options"), 1)
              ], 4)) : ue("", !0),
              Bn.value === O ? ($(), $e(_(d), {
                key: 3,
                prefix: (O + 1).toString(),
                "unique-id": g.autoId,
                "shape-id": g.autoId,
                style: Wt({ "grid-column-end": "span " + vi.value }),
                images: bt.value,
                debug: Et.value,
                onUpdate: vd,
                onRemove: yd
              }, null, 8, ["prefix", "unique-id", "shape-id", "style", "images", "debug"])) : ue("", !0)
            ], 10, ek))), 128))
          ], 4)), [
            [_(mb)]
          ]),
          wa.value && Tn.value > 1 ? ($(), J("div", ck, [
            we("div", uk, [
              we("button", {
                type: "button",
                class: "c-btn",
                disabled: Bt.value === 1,
                onClick: Ou
              }, [
                ct(y, { icon: ["fass", "chevrons-left"] })
              ], 8, dk),
              we("button", {
                type: "button",
                class: "c-btn",
                disabled: Bt.value === 1,
                onClick: Mu
              }, [
                ct(y, { icon: ["fass", "chevron-left"] })
              ], 8, fk),
              we("span", pk, ye(Bt.value) + " / " + ye(Tn.value), 1),
              we("button", {
                type: "button",
                class: "c-btn",
                disabled: Bt.value >= Tn.value,
                onClick: Fu
              }, [
                ct(y, { icon: ["fass", "chevron-right"] })
              ], 8, mk),
              we("button", {
                type: "button",
                class: "c-btn",
                disabled: Bt.value >= Tn.value,
                onClick: Nu
              }, [
                ct(y, { icon: ["fass", "chevrons-right"] })
              ], 8, hk)
            ])
          ])) : ue("", !0),
          we("div", gk, [
            e.readonly ? ue("", !0) : ($(), J("button", {
              key: 0,
              class: "add c-btn",
              type: "button",
              "data-tour": "cutlist-add-part",
              "aria-label": `${_(ie)("actions.add")} ${_(Oi)(_(ie)("woodwork.part"))}`,
              onClick: u[4] || (u[4] = (g) => As())
            }, [
              ct(y, { icon: ["fass", "plus-large"] }),
              xn(" " + ye(`${_(ie)("actions.add")} ${_(Oi)(_(ie)("woodwork.part"))}`), 1)
            ], 8, bk)),
            Fs.value ? ue("", !0) : ($(), J("button", {
              key: 1,
              id: "calculate-button",
              class: "c-btn c-btn--lg calculate",
              type: "button",
              "data-tour": "cutlist-calculate",
              "aria-label": _(ie)("actions.calculate"),
              title: e.calculateDisabled && e.calculateDisabledReason ? e.calculateDisabledReason : void 0,
              disabled: !_(S).inputStock.value?.length || Ct.value || e.calculateDisabled,
              onClick: u[5] || (u[5] = (g) => Mr())
            }, [
              ct(y, { icon: ["fass", "calculator"] }),
              xn(ye(_(ie)("actions.calculate")), 1)
            ], 8, vk)),
            e.readonly ? ue("", !0) : ($(), J("button", {
              key: 2,
              class: "c-btn c-btn--delete",
              type: "button",
              "data-tour": "cutlist-clear",
              "aria-label": _(ie)("actions.clear"),
              onClick: u[6] || (u[6] = (g) => Os())
            }, [
              ct(y, { icon: ["fass", "trash"] })
            ], 8, yk)),
            we("div", wk, ye(_(B)) + ye(ve?.maxParts ? "/" + ve.maxParts : ""), 1)
          ]),
          e.calculateDisabled && e.calculateDisabledReason ? ($(), J("p", kk, ye(e.calculateDisabledReason), 1)) : ue("", !0),
          k.value && !e.readonly ? ($(), $e(_(f), {
            key: 6,
            ref_key: "groupsRef",
            ref: w,
            "selected-shape": D.value,
            "selected-shape-counter": m.value,
            "stock-grain": V.value,
            "format-options": z.value,
            onHighlightShape: ae,
            onClearHighlight: me
          }, null, 8, ["selected-shape", "selected-shape-counter", "stock-grain", "format-options"])) : ue("", !0),
          oa.value && !e.readonly ? ($(), $e(_(r), {
            key: 7,
            ref: "import",
            "number-format": ve.numberFormat,
            "custom-fields": hs.value,
            "banding-options": st.options,
            "banding-labels": st.labels,
            "finish-options": Tt.options,
            "finish-labels": Tt.labels,
            "show-template": ve.enable?.csvTemplate !== !1,
            onImport: Fd
          }, null, 8, ["number-format", "custom-fields", "banding-options", "banding-labels", "finish-options", "finish-labels", "show-template"])) : ue("", !0),
          Ve.value ? ($(), J("div", Sk, [
            Ce.value ? ($(), J("div", xk, ye(Ce.value), 1)) : ue("", !0),
            we("pre", Ik, ye(dt.value), 1)
          ])) : ue("", !0),
          ($(), $e(Va, {
            to: e.sidebarTarget || "body",
            disabled: !e.sidebarTarget,
            defer: ""
          }, [
            (ve.enable?.diagram ? Ct.value && !_(pe).complete || _(pe).complete && !I.value : Ct.value || _(pe).complete) ? ($(), J("div", Pk, [
              ct(_(Y), {
                size: 50,
                complete: _(pe).complete,
                "show-number": !1
              }, null, 8, ["complete"]),
              we("div", Ck, [
                we("p", Lk, ye(ya.value), 1),
                we("div", {
                  class: "calc-progress__steps",
                  role: "progressbar",
                  "aria-valuemin": "0",
                  "aria-valuemax": la.value.length,
                  "aria-valuenow": la.value.filter((g) => g.state === "done").length,
                  "aria-label": ya.value
                }, [
                  ($(!0), J(Dt, null, fn(la.value, (g) => ($(), J("span", {
                    key: g.key,
                    class: ht(["calc-progress__step", `is-${g.state}`])
                  }, [
                    we("span", {
                      class: "calc-progress__fill",
                      style: Wt(g.fill === void 0 ? void 0 : { width: `${Math.round(g.fill * 100)}%` })
                    }, null, 4)
                  ], 2))), 128))
                ], 8, Tk)
              ])
            ])) : ue("", !0),
            Qi(we("div", Ek, [
              _(be)?.saw?.stockType !== "roll" ? ($(), J("div", Ak, ye(_(be)?.stack?.number ? _(be).stack.number : 1), 1)) : ue("", !0),
              Ne.value ? ($(), $e(_(R), {
                key: 1,
                "element-id": "diagram",
                "max-height": G.value,
                "number-format": ve.numberFormat,
                "decimal-places": ve.decimalPlaces,
                colors: ve.colors,
                onShapeSelect: Au
              }, null, 8, ["max-height", "number-format", "decimal-places", "colors"])) : ue("", !0)
            ], 512), [
              [Wd, ve.enable?.diagram && _(pe).complete && I.value]
            ]),
            ct(ob, {
              shape: Eu.value,
              "reference-el": ka.value,
              "number-format": ve.numberFormat,
              "decimal-places": ve.decimalPlaces,
              "fraction-round-to": ve.fractionRoundTo,
              "show-position": !1,
              onShowInInputs: u[7] || (u[7] = (g) => ys.value && mr(_($t)(ys.value)))
            }, null, 8, ["shape", "reference-el", "number-format", "decimal-places", "fraction-round-to"]),
            ur.value && ve.enable?.diagram && _(se).length > 1 && _(pe).complete ? ($(), $e(_(M), {
              key: 1,
              display: !0,
              "use-stack": !0,
              "show-sorting": !1,
              onShow: _(Ue)
            }, null, 8, ["onShow"])) : ue("", !0),
            !ur.value && ve.enable?.diagram && _(se).length > 1 && _(pe).complete ? ($(), $e(_(U), {
              key: 2,
              ref: "stockNavigation",
              "active-stock-id": _(oe),
              "stock-list": _(se),
              "primary-color": ve.colors.stock?.replace("#", ""),
              "secondary-color": ve.colors.partA?.replace("#", ""),
              "color-for": Sd,
              onShowStock: _(Ue)
            }, null, 8, ["active-stock-id", "stock-list", "primary-color", "secondary-color", "onShowStock"])) : ue("", !0)
          ], 8, ["to", "disabled"]))
        ], 6)) : ue("", !0),
        Et.value ? ($(), J("div", Ok, [
          ct(_(c), {
            data: [_(S)?.inputShapes?.value?.[0]],
            paths: ["inputShapes"]
          }, null, 8, ["data"]),
          u[11] || (u[11] = we("div", null, "Result data", -1)),
          ct(_(c), {
            data: [Qt.value],
            paths: ["checkoutResult"]
          }, null, 8, ["data"])
        ])) : ue("", !0),
        ct(G0, {
          open: Ke.value,
          "onUpdate:open": u[8] || (u[8] = (g) => Ke.value = g),
          options: Qe.value?.options || [],
          "material-label": Qe.value?.shape?.material || "",
          thickness: Qe.value?.shape?.t,
          "format-price": Ee.formatPrice,
          onPick: It,
          onCancel: nn
        }, null, 8, ["open", "options", "material-label", "thickness", "format-price"])
      ]);
    };
  }
}), oS = /* @__PURE__ */ On(Nk, [["__scopeId", "data-v-6bb270b9"]]);
export {
  rh as A,
  eS as B,
  tS as C,
  Zk as D,
  Gh as E,
  Ho as F,
  Ip as G,
  Eb as H,
  oi as I,
  yb as J,
  Qk as K,
  Tc as L,
  hp as M,
  ih as N,
  _a as O,
  Aa as P,
  Lw as Q,
  fg as R,
  Jb as S,
  sS as T,
  iS as U,
  $0 as _,
  N0 as a,
  oc as b,
  Yk as c,
  Zg as d,
  aS as e,
  oS as f,
  Zt as g,
  m0 as h,
  tl as i,
  Xk as j,
  gh as k,
  fi as l,
  Jk as m,
  yl as n,
  nl as o,
  zk as p,
  vw as q,
  ic as r,
  Xs as s,
  li as t,
  ms as u,
  Sp as v,
  nh as w,
  Lc as x,
  nS as y,
  Ui as z
};
