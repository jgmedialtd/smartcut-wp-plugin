import { s as Q, k as tt, $ as tn, x as M, Q as lt, Z as bs, I as jt, j as xt, a0 as il, l as yn, M as Ci, o as D, c as ee, d as Pe, f as bt, u as A, i as _e, b as ge, t as Ce, q as Li, w as Jn, n as Yt, F as Ot, e as on, H as Pu, a1 as nn, p as cn, R as an, h as dn, z as Ti, g as Eo, E as ol, m as ft, r as wa, A as sl, C as Ht, D as Cu, a2 as en, O as ua, Y as Lu, a3 as Tu, v as Eu, K as hn } from "./vendor-vue-DgWtLhNd.js";
import { Z as gt, a9 as rt, aa as Un, ab as Ei, ac as fn, n as ht, ad as Ou, E as _n, ae as Au, I as fo, Q as ca, af as Fu, ag as Nu, ah as ga, ai as ll, aj as rl, ak as ul, al as Mu, am as _u, an as cl, ao as Vn, ap as Ut, aq as Du, ar as $u, as as Ru, at as po, au as Ma, av as Vu, aw as Ki, ax as qu, ay as Dn, az as vs, aA as ti, N as oa, M as un, aB as Yn, aC as En, T as Bu, K as Uu, aD as dl, aE as ys, aF as ws, X as be, a7 as ni, t as fi, B as Ia, aG as Pa, F as Ca, a2 as La, aH as ks, aI as Ss, aJ as Oo, aK as fl, aL as ju, h as St, aM as Hi, z as Ao, aN as Gu, aO as Wu, aP as xs, aQ as Ku, aR as Hu, aS as zu, aT as Xu, aU as pl, a as Is, aV as Zu, W as da, a0 as Ju, w as ai, u as Ta, y as Ps, U as Yu, O as Qu, aW as T, aX as ec, aY as Cs, aZ as Fo, a_ as No, a$ as mo, A as tc, c as Ls, b0 as nc, d as ac, f as ic, b1 as oc, b2 as sc, b3 as ml, b4 as lc, b5 as zi, b6 as rc, a3 as uc, b7 as gl, b8 as cc, b9 as dc, ba as fc, bb as pc, bc as mc, bd as gc, be as hc, bf as go, bg as bc, bh as vc, bi as yc, bj as wc, bk as kc, bl as ha, bm as Xi, bn as Sc, bo as Ts, bp as Es, bq as xc, br as Zi, bs as Ic, _ as Pc } from "./NestingShape-DaCRF7Yh.js";
import { o as E, n as m, q as K, h as l, C as Re, H as ii, i as xe, F as Zt, l as Le, j as Y, u as je, k as Ge, O as Cc, x as ut, y as Lc, J as ba, v as Tc, I as Os, K as Ec, Q as Oc, S as As, T as Ac, B as oi, L as Ji, M as Yi, N as Qi, t as Fc, U as yi } from "./vendor-wzjw4SH3.js";
import { s as eo, t as wi, u as Nc, l as si, d as Mc } from "./i18n-tp40YXJo.js";
import { g as _c, h as Dc, s as $c } from "./vendor-lodash-wbyiOdVF.js";
import { Icon as ki } from "./index-Duz5V00l.js";
import { t as le, tData as Jt } from "./i18n-CfU4hyQn.js";
import { o as hl, f as bl, s as vl, a as yl, d as Rc } from "./vendor-floating-ui-CCq0hEoe.js";
import { _ as pn } from "./Launch-7xpxi1jD.js";
import { b as ho } from "./environment-BCYVY3oS.js";
import "./vendor-i18next-uO-ujSfZ.js";
function Fs(e, n) {
  return Dc(e, n);
}
function Kt(e, n) {
  return _c(e, n);
}
function to(e, n, t) {
  $c(e, n, t);
}
function Ns(e, n = !1) {
  if (!gt(e) || typeof e != "object") return !1;
  const t = Object.values(e);
  return t.length === 0 ? !1 : n ? t.some((a) => gt(a) && a) : t.some((a) => gt(a));
}
function Vc(e) {
  if (!e?.length) return [];
  const n = e.filter((a) => !a.added), t = {};
  return n.forEach((a) => {
    const i = wl(a.stock) || 1;
    t[a.parentId] ? t[a.parentId].count += i : (t[a.parentId] = {}, t[a.parentId].count = i, t[a.parentId].id = a.parentId, t[a.parentId].autoId = a.autoId || "", t[a.parentId].name = a?.name ? a.name : a.id, t[a.parentId].l = a.l, t[a.parentId].w = a.w, t[a.parentId].t = a.t, t[a.parentId].material = a.material, t[a.parentId].rot = a.rot, t[a.parentId].orientationLock = a.orientationLock);
  }), Object.values(t);
}
function wl(e, n = []) {
  if (!e) return 1;
  if (e?.stack?.number) return e.stack.number;
  if (e?.stack?.stock) {
    const t = typeof e.stack.stock == "string" ? e.stack.stock : e.stack.stock?.id;
    if (t && n.length > 0)
      return n.find((i) => i.id === t)?.stack?.number || 1;
  }
  return typeof e?.stack == "string" && n.find((a) => a.id === e.stack)?.stack?.number || 1;
}
function qc() {
  const e = document.documentElement;
  return "requestFullscreen" in e || "webkitRequestFullscreen" in e || "mozRequestFullScreen" in e || "msRequestFullscreen" in e;
}
const kl = {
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
    calculateOrientationLock: (e, n, t) => n >= t ? e === "n" ? "l" : e === "y" ? "" : e : e === "n" ? "w" : e === "y" ? "" : e === "l" ? "w" : "l",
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
    calculateOrientationLock: (e, n, t) => e === "n" || e === "y" ? "" : n >= t ? e : e === "l" ? "w" : "l",
    defaultOrientationLock: (e) => e === "n" || e === "y" ? "" : "l"
  }
};
function Bc(e) {
  return e !== 0 && e !== 1 && e !== 2 ? !1 : kl[e].sidesLMatchShapeL;
}
function Uc(e) {
  return e !== 0 && e !== 1 && e !== 2 ? [] : kl[e].affectedExtraTypes;
}
function pi(e = 0, n, t = null, a = null, i = null) {
  if (!rt(t) && !Un || a === "stock") return !1;
  let o, u;
  if (rt(t) ? o = t.orientationLock : Un(t) ? o = "l" : a === "shape" && (o = i), e === 0 || Un(t))
    switch (n) {
      case "n":
        u = o === "w" || i === "w";
        break;
      case "l":
      case "y":
        u = o === "w" || i === "w";
        break;
      case "w":
        u = o === "l" || i === "l";
        break;
      default:
        u = i === "w";
    }
  else if (e === 1)
    if (t) u = t.w > t.l;
    else return !1;
  else if (e === 2) {
    if (!t) return !1;
    switch (n) {
      case "n":
        u = t.w > t.l;
        break;
      case "y":
      case "l":
        u = t.w > t.l;
        break;
      case "w":
        u = t.l >= t.w;
        break;
      default:
        u = !1;
    }
  }
  return u;
}
function jc(e, n, t = null, a = null, i = null) {
  if (!rt(t) || a === "shape") return !1;
  let o;
  return e === 0 || e === 1 || e === 2 ? pi(e, n, t, a, i) ? "cc" : !1 : o;
}
function Gc(e, n, t, a) {
  switch (e) {
    case 0:
      return "";
    // Model 0 uses current orientation from shape
    case 1:
      return n === "y" || n === "n" ? t >= a ? "l" : "w" : t >= a ? n : n === "l" ? "w" : "l";
    case 2:
      return t >= a ? "l" : "w";
    default:
      return "";
  }
}
function Wc(e, n = "cc") {
  if (!e) return e;
  const t = {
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
  }, o = {}, c = Object.keys(e).some((p) => ["x1", "x2", "y1", "y2"].includes(p)) ? a : t;
  if (n === "cc") {
    for (const [p, f] of Object.entries(c))
      p in e && (o[f] = e[p]);
    for (const [p, f] of Object.entries(i))
      p in e && (o[f] = e[p]);
  } else {
    for (const [p, f] of Object.entries(c))
      f in e && (o[p] = e[f]);
    for (const [p, f] of Object.entries(i))
      f in e && (o[p] = e[f]);
  }
  return o;
}
function Mv(e, n, t = "metric") {
  return n / (t === "imperial" ? 12 : 1e3) * e;
}
function _v(e, n) {
  return n / 1e6 * e;
}
const Aa = [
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
function Kc(e) {
  const n = (Math.trunc(e) % Aa.length + Aa.length) % Aa.length;
  return Aa[n];
}
const fa = E({
  id: l(),
  name: l().max(200).default(""),
  colorIndex: m().int().min(0).default(0),
  grain: Ei,
  thicknesses: K(m().positive()).default([]),
  cost: m().nonnegative().optional(),
  saw: fn.optional()
});
function Sl(e) {
  return {
    entities: /* @__PURE__ */ new Map(),
    stockList: [],
    shapeList: [],
    ...e
  };
}
function mi(e, n) {
  if (Array.isArray(n))
    for (const t of n)
      t && typeof t == "object" && (t.autoId && e.entities.set(t.autoId, t), t.id && t.id !== t.autoId && e.entities.set(t.id, t));
}
function Hc(e, n) {
  if (n) {
    if (n && typeof n == "object" && typeof n.getType == "function")
      return n;
    if (typeof n == "string")
      return e.entities.get(n);
    if (n && typeof n == "object" && n.autoId)
      return e.entities.get(n.autoId);
  }
}
function bo(e, n) {
  if (!e || typeof e != "object") return e;
  if (Array.isArray(e))
    return e.map((a) => bo(a, n));
  if (typeof e.getType == "function")
    return e;
  if (e.__ref && (e.id || e.autoId)) {
    const a = e.autoId || e.id;
    return Hc(n, a) || e;
  }
  const t = { ...e };
  for (const a in t)
    Object.prototype.hasOwnProperty.call(t, a) && (t[a] = bo(t[a], n));
  return t;
}
function Mo(e, n, t) {
  if (e == null || e && typeof e == "object" && typeof e.getType == "function")
    return e;
  if (Array.isArray(e))
    return e.every((c) => c && typeof c == "object" && typeof c.getType == "function") ? e : e.map((c) => Mo(c, n));
  if (!e || typeof e != "object" || !e.__entityType && !e.__ref && !e.type)
    return e;
  const a = e.__entityType;
  n?.preventAutoRotation && a && (a === _n.Rectangle || a === _n.Placeable || a === _n.Container || a === _n.Shape || a === _n.Group || a === _n.Offcut || a === _n.Stock || a === _n.Segment) && (e.preventAutoRotation = !0), n && (e.__context = n);
  const i = e.__ref || a, o = Ou();
  if (i && o.has(i)) {
    const u = o.get(i), { __ref: c, __entityType: p, __context: f, ...v } = e, I = new u(v);
    return I.issues && Array.isArray(I.issues) && (I.issues = I.issues.map((k) => k instanceof ht ? k : ht.fromData(k, I))), I.warnings && Array.isArray(I.warnings) && (I.warnings = I.warnings.map((k) => k instanceof ht ? k : ht.fromData(k, I))), I;
  }
  return delete e.__context, e;
}
function Xn(e, n) {
  if (n || (n = Sl()), Array.isArray(e)) {
    const i = [];
    for (const o of e) {
      const u = Xn(o, n);
      i.push(u), u && typeof u == "object" && (u.autoId || u.id) && mi(n, [u]);
    }
    return i;
  }
  if (e && typeof e == "object" && typeof e.getType == "function")
    return (e.autoId || e.id) && mi(n, [e]), e;
  const t = bo(e, n), a = Mo(t, n);
  return a && typeof a == "object" && (a.autoId || a.id) && mi(n, [a]), a;
}
function zc(e, n) {
  const t = Sl(n), a = e?.saw ? Xn(e.saw, t) : void 0;
  a && mi(t, [a]);
  const i = e?.stockList ? Xn(e.stockList, t) : [];
  i.length > 0 && (t.stockList = i);
  const o = Array.isArray(e?.shapeList) ? e.shapeList.map((v) => !v || typeof v != "object" ? v : (v.added === !0 || typeof v.x == "number" && typeof v.y == "number") && v.preventAutoRotation !== !0 ? { ...v, preventAutoRotation: !0 } : v) : e?.shapeList, u = o ? Xn(o, t) : [];
  u.length > 0 && (t.shapeList = u);
  const c = e?.cutList ? Xn(e.cutList, t) : [], p = e?.segmentList ? Xn(e.segmentList, t) : [];
  p.length > 0 && (t.segmentList = p);
  const f = e?.offcuts ? Xn(e.offcuts, t) : [];
  return {
    saw: a,
    stockList: i,
    shapeList: u,
    cutList: c,
    segmentList: p,
    offcuts: f,
    context: t
  };
}
function Xc(e, n = []) {
  if (!e?.length) return [];
  const t = e.map((a) => a && typeof a.getType == "function" ? a : Mo(a)).filter((a) => a instanceof fo);
  return n.length && xl(t, n), t;
}
function xl(e = [], n = []) {
  if (!e.length) return;
  const t = (a) => n.some((i) => i.autoId === a);
  e.forEach((a) => {
    a.shapeIds = (a.shapeIds ?? []).filter((i) => t(i)), a.positions?.length && (a.positions = a.positions.filter((i) => t(i.autoId)));
  });
}
function Zc(e) {
  const n = {};
  return e.forEach((t) => {
    t.shapeIds.forEach((a) => {
      const i = t.q || 1;
      n[a] ? n[a] += i : n[a] = i;
    });
  }), n;
}
function Jc(e, n, t = !0) {
  const a = Zc(e), i = [];
  for (const o in a) {
    const u = a[o], c = n.findIndex((v) => v.autoId === o), p = n[c], f = Au({
      item: null,
      // No specific item context for this validation
      index: c >= 0 ? c : 0,
      shapeId: o,
      requiredQuantity: u,
      availableQuantity: Number(p?.q ?? 0),
      shapeName: p?.name,
      shapeIndex: c >= 0 ? c : void 0
    });
    i.push(...f);
  }
  return t && e.forEach((o) => {
    const u = o.validateWithShapes(n);
    u?.length && i.push(...u);
  }), i;
}
function Yc(e, n) {
  return e.map((t) => {
    const { grain: a, ...i } = t, o = new ca(i, n);
    return a && (o.grain = a), o;
  });
}
const Il = 0.08;
function Qc(e) {
  return Fu(e);
}
let gi = null;
if (ho())
  try {
    gi = require("~/helpers/applicationSettings").applicationSettings;
  } catch (e) {
    console.error("[useCrossPlatformStorage] Failed to load ApplicationSettings:", e);
  }
function Zn(e, n, t = {}) {
  const {
    serializer: a = {
      read: (o) => {
        try {
          return JSON.parse(o);
        } catch {
          return o;
        }
      },
      write: (o) => JSON.stringify(o)
    }
  } = t;
  if (!ho()) {
    const u = Q((() => {
      try {
        if (typeof window < "u" && window.localStorage) {
          const c = localStorage.getItem(e);
          if (c)
            return a.read(c);
        }
      } catch (c) {
        console.error("[useCrossPlatformStorage] Failed to load", e, "from localStorage:", c);
      }
      return n;
    })());
    return tt(u, (c) => {
      try {
        if (typeof window < "u" && window.localStorage) {
          const p = a.write(c);
          localStorage.setItem(e, p);
        }
      } catch (p) {
        console.error("[useCrossPlatformStorage] Failed to save", e, "to localStorage:", p);
      }
    }, { deep: !0 }), u;
  }
  if (ho()) {
    if (!gi)
      return console.error("[useCrossPlatformStorage] ApplicationSettings not available! Using in-memory fallback."), Q(n);
    const u = Q((() => {
      try {
        const c = gi.getString(e);
        if (c)
          return a.read(c);
      } catch (c) {
        console.error("[useCrossPlatformStorage] Failed to load", e, "from ApplicationSettings:", c);
      }
      return n;
    })());
    return tt(u, (c) => {
      try {
        const p = a.write(c);
        gi.setString(e, p);
      } catch (p) {
        console.error("[useCrossPlatformStorage] Failed to save", e, "to ApplicationSettings:", p);
      }
    }, { deep: !0 }), u;
  }
  return console.warn("[useCrossPlatformStorage] No storage available for key", e, "- using in-memory fallback"), Q(n);
}
function no(e) {
  if (typeof e != "string" || !e || !(e.startsWith("errors.") || e.startsWith("fields.") || e.startsWith("extras.") || e.startsWith("woodwork.") || e.startsWith("validation."))) return e;
  const t = wi(e);
  return t && t !== e ? t : e;
}
function ed() {
  const e = Date.now(), n = Math.random().toString(36).substring(2, 15), t = Math.random().toString(36).substring(2, 15);
  return `${e.toString(36)}-${n}-${t}`;
}
const $n = Q([]), td = 6;
function Oi() {
  const e = ({
    message: t,
    type: a = "info",
    additional: i = [],
    options: o = {},
    action: u = () => {
    }
  }) => {
    Array.isArray(i) || (console.warn("addNotice - additional must be an array"), i = []);
    const c = {
      id: ed(),
      message: eo(no(t)),
      additional: i.length > 5 ? i.slice(0, 5).map((f) => eo(no(f))).join("<br>") + "<br>..." : i.slice(0, 5).map((f) => eo(no(f))).join("<br>"),
      type: a,
      persistent: o.persistent || !1,
      timestamp: /* @__PURE__ */ new Date(),
      action: u
    }, p = o.maxNotices ?? td;
    if ($n.value.length >= p) {
      const f = $n.value.findIndex((v) => !v.persistent);
      if (f !== -1)
        $n.value.splice(f, 1);
      else if (!c.persistent)
        return console.warn("Cannot add new notice: maximum limit reached and all existing notices are persistent"), c.id;
    }
    return $n.value.push(c), !c.persistent && o.timeout !== 0 && setTimeout(() => n(c.id), o.timeout || 6e3), c.id;
  }, n = (t) => {
    $n.value.findIndex((i) => i.id === t) !== -1 && ($n.value = $n.value.filter((i) => i.id !== t));
  };
  return {
    notices: $n,
    addNotice: e,
    dismissNotice: n
  };
}
const _o = Zn("cle-extras-config", {}), vo = (e, n) => {
  _o.value[e] = n;
}, vn = (e) => _o.value[e] || null, nd = () => _o.value;
let Ms = !1;
const ad = () => {
  Ms || (Nu({
    getExtrasConfig: vn,
    getAllExtrasConfigs: nd,
    setExtrasConfig: vo
  }), Ms = !0);
}, id = (e, n) => {
  const t = vn(e);
  if (!t || !t.options || t.options.length === 0)
    return { cleanedCount: 0, invalidOptions: [] };
  const a = t.options[0], i = Array.isArray(a) && typeof a[0] == "string" ? a : [];
  if (i.length === 0)
    return { cleanedCount: 0, invalidOptions: [] };
  const o = (p) => t.options.length > 1 ? p.includes("|") ? t.pricing && Object.keys(t.pricing).length > 0 ? Object.prototype.hasOwnProperty.call(t.pricing, p) ? !0 : Object.keys(t.pricing).some((I) => I.startsWith(p + "|") || I === p) : p.split("|").every((v, I) => {
    if (I >= t.options.length) return !1;
    const k = t.options[I];
    return Array.isArray(k) && typeof k[0] == "string" && k.includes(v);
  }) : t.options.some((f) => Array.isArray(f) && typeof f[0] == "string" && f.includes(p)) : i.includes(p), u = /* @__PURE__ */ new Set();
  let c = 0;
  return n.forEach((p) => {
    if (!p.extras?.[e]) return;
    const f = p.extras[e].sides || {};
    Object.entries(f).forEach(([I, k]) => {
      typeof k == "string" && k && !o(k) && (u.add(k), f[I] = "", c++);
    });
    const v = p.extras[e].faces || {};
    Object.entries(v).forEach(([I, k]) => {
      typeof k == "string" && k && !o(k) && (u.add(k), v[I] = "", c++);
    });
  }), {
    cleanedCount: c,
    invalidOptions: Array.from(u)
  };
}, od = (e) => {
  const {
    customNames: n,
    usedNames: t,
    allowCustomNames: a,
    getSelectOptions: i,
    onCustomNameAdded: o,
    onCustomNameDeleted: u
  } = e, c = Q(""), p = M(() => a && c.value?.trim()), f = M(() => !a || !n.value || n.value.length === 0 || n.value.length === 1 && n.value[0] === !0 ? !0 : n.value.filter((U) => typeof U == "string").every((U) => t.value.includes(U))), v = M(() => {
    const y = [];
    if (a && n.value && n.value.length > 0) {
      if (n.value.length === 1 && n.value[0] === !0)
        return y;
      const z = [...n.value.filter((ne) => typeof ne == "string")].sort(), ye = new Set(t.value ?? []), pe = z.filter((ne) => !ye.has(ne));
      y.push({
        id: "delete-header",
        type: "group",
        label: le("ecommerce.extras.delete_type")
      }), pe.length > 1 && y.push({
        id: "delete-all-custom-names",
        label: le("actions.delete_all"),
        icon: ["fass", "trash"],
        class: "del"
      }), z.forEach((ne) => {
        const he = ye.has(ne);
        y.push({
          id: `delete-${ne}`,
          // tData, not t: `name` is user-authored and must not be HTML-escaped.
          label: he ? Jt("ecommerce.extras.type_in_use", { name: ne }) : Jt("ecommerce.extras.delete_named", { name: ne }),
          icon: ["fass", "trash"],
          class: "del",
          disabled: he
        });
      });
    }
    return y;
  }), I = () => {
    const y = c.value?.trim();
    if (!y) return;
    if (i("", 0).map((z) => z.value).includes(y)) {
      c.value = "";
      return;
    }
    o(y), c.value = "";
  }, k = (y) => {
    const U = y.item || y;
    if (U.id === "delete-all-custom-names") {
      n.value.filter((z) => typeof z == "string").filter((z) => !(t.value?.includes(z) ?? !1)).forEach((z) => u(z));
      return;
    }
    if (U.id?.startsWith("delete-")) {
      const z = U.id.replace("delete-", "");
      if (t.value?.includes(z)) {
        console.warn(`Cannot delete ${e.extraType} type "${z}" - it is currently in use`);
        return;
      }
      u(z);
    }
  };
  return {
    newCustomName: c,
    canAddCustomName: tn(p),
    isActionMenuDisabled: tn(f),
    customNameActions: v,
    handleAddCustomName: I,
    handleCustomNameAction: k
  };
}, sd = (e) => {
  const {
    extraType: n,
    labels: t,
    shapeIndex: a,
    enablePricing: i,
    shouldShowAll: o,
    locations: u,
    locationGroups: c = Q([]),
    shape: p = Q(null),
    orientationModel: f = 0,
    getInputType: v,
    getInputConfig: I,
    getAllInputConfig: k,
    getInputConfigForLocation: y,
    canDelete: U,
    getLocationLabel: z,
    shouldShowDeleteButton: ye
  } = e, pe = M(() => {
    const G = [], B = c.value && c.value.length > 0, $ = /* @__PURE__ */ new Set();
    if (B && c.value.forEach((R) => {
      R.hideIndividualLocations && R.locations.forEach((ie) => $.add(ie));
    }), B && c.value.forEach((R) => G.push(R.id)), !B && o.value && G.push("all"), u.value && u.value.length > 0)
      G.push(...u.value.filter((R) => R !== "all" && !$.has(R)));
    else {
      const R = ga(n), ie = ll(n), Fe = rl(n), Ve = ul(n);
      !B && (ie && Fe && Ve) && (Mu(n).length > 0 && G.push("faces"), _u(n).length > 0 && G.push("sides")), G.push(...R.filter((mt) => !$.has(mt)));
    }
    let P = Array.from(new Set(G));
    if ((f === 1 || f === 2) && p.value && p.value.w > p.value.l) {
      const R = ["side.l1", "side.l2", "side.w1", "side.w2"], ie = P.map((Fe, Ve) => ({ loc: Fe, i: Ve })).filter((Fe) => R.includes(Fe.loc));
      if (ie.length > 0) {
        const Fe = ie[0].i, Ve = ie.filter((ze) => ze.loc.includes(".w")).sort((ze, Ye) => ze.loc.localeCompare(Ye.loc)), vt = ie.filter((ze) => ze.loc.includes(".l")).sort((ze, Ye) => ze.loc.localeCompare(Ye.loc)), mt = [...Ve.map((ze) => ze.loc), ...vt.map((ze) => ze.loc)];
        P = P.filter((ze) => !R.includes(ze)), P.splice(Fe, 0, ...mt);
      }
    }
    return P;
  }), ne = M(() => `1fr${i ? " max-content" : ""}`), he = (G, B) => `${n}-${G}-${t[B]}-${B}-${a}`, Ie = (G) => {
    const B = z(G);
    return `Delete ${n} for ${B}`;
  }, C = (G) => ({
    show: ye(G),
    enabled: U(G),
    ariaLabel: Ie(G)
  }), O = (G, B) => v(G, B);
  return {
    renderLocations: tn(pe),
    gridStyle: tn(ne),
    getInputId: he,
    getDeleteAriaLabel: Ie,
    getInputConfigForLocation: y,
    getDeleteConfig: C,
    getInputTypeForLocation: O,
    // Re-export the passed functions for consistency
    getInputType: v,
    getInputConfig: I,
    getAllInputConfig: k,
    canDelete: U,
    shouldShowDeleteButton: ye,
    getLocationLabel: z
  };
}, _s = /* @__PURE__ */ new Set(), ld = {
  banding: "stockFilter.banding",
  finish: "stockFilter.finishOption",
  planing: "stockFilter.planing",
  machining: "stockFilter.machining"
}, _a = (e) => {
  const n = ld[e];
  return n ? le(n) : cl(e);
}, rd = (e) => {
  ad();
  const {
    shape: n,
    extraType: t,
    allOptions: a,
    labels: i,
    userFriendlyFieldMap: o,
    allowCustomNames: u,
    customNames: c = Q([]),
    enablePricing: p = !1,
    pricing: f,
    displayNames: v,
    locations: I = Q([]),
    locationGroups: k = Q([]),
    orientationModel: y = 0,
    getAvailablePricingOptions: U,
    getPrice: z,
    findExtrasPrice: ye,
    formatPrice: pe
  } = e, ne = M(() => bs(a) ? a.value : a), he = M(() => bs(v) ? v.value : v), Ie = () => {
    const d = vn(t), b = ne.value?.length ? ne.value : d?.options || [], _ = d?.labels || i;
    Vn(n.value, t, b, _, c.value);
  };
  Ie(), tt(
    () => n.value?.extras?.[t],
    (d) => {
      if (d) {
        const b = d?.sides || {}, _ = d?.options?.sides || {};
        let q = !1;
        for (const [Z, ae] of Object.entries(b))
          if (typeof ae == "string" && ae !== "" && !_[Z]) {
            q = !0;
            break;
          }
        q && Ie();
      }
    },
    { immediate: !1 }
  );
  const C = M(() => vn(t)), O = M(() => {
    const d = ne.value?.length ? ne.value : C.value?.options || [];
    if (d.length > 1)
      return "multiple";
    const _ = (d[0] || []).filter((X) => typeof X == "string"), q = (c.value || []).filter((X) => typeof X == "string"), ae = Array.from(/* @__PURE__ */ new Set([..._, ...q])).length;
    return ae === 0 ? "boolean" : ae === 1 ? "single" : "multiple";
  }), G = M(() => ga(t)), B = M(() => I.value && I.value.length > 0 ? I.value.filter((d) => d !== "all" && d !== "faces" && d !== "sides") : G.value), $ = M(() => B.value.filter((d) => Ma(d) === "face")), P = M(() => B.value.filter((d) => Ma(d) === "side")), R = M(() => rl(t)), ie = M(() => ul(t)), Fe = M(() => ll(t)), Ve = () => {
    const d = ne.value?.length ? ne.value : C.value?.options;
    return !!d && d.length > 1;
  }, vt = (d, b, _) => {
    const { singleOption: q = qt(), operation: Z } = _;
    switch (b) {
      case "boolean":
        return !!d;
      case "single":
        return q ? Z === "process" || Z === "set" ? d && q ? q : "" : d === q ? q : "" : !!d;
      case "multiple":
        return d || "";
      default:
        return d;
    }
  }, mt = (d, b, _) => vt(b, _, { operation: "process" }), ze = (d, b, _, q, Z, ae) => {
    switch (ae) {
      case "boolean":
        ti(d, b, _, q, !!Z);
        break;
      case "single": {
        const X = qt();
        ti(d, b, _, q, Z ? X : "");
        break;
      }
      case "multiple":
        ti(d, b, _, q, Z || "");
        break;
    }
  }, Ye = (d, b, _ = {}) => {
    const q = _.singleOption || qt();
    return _.allowCustomNames, vt(d, b, {
      operation: "get",
      singleOption: q
    });
  }, ct = (d, b, _, q) => {
    switch (q) {
      case "boolean":
        return !!d;
      case "single": {
        const Z = qt();
        if (Z) {
          const ae = b.map((Ee) => Dn(n.value, t, Ee, _)), X = ae.every((Ee) => Ee === Z || Ee === !0), fe = ae.every((Ee) => !Ee || Ee === "");
          return X ? Z : fe ? "" : null;
        }
        return !!d;
      }
      case "multiple":
        return typeof d == "string" ? d : d || "";
      default:
        return d;
    }
  }, ce = (d, b, _, q = !1) => {
    if (q)
      d.forEach((Z) => me(Z, b, _));
    else {
      const Z = i[b] || "", ae = mt(Z, _, O.value);
      d.forEach((X) => {
        ze(n.value, t, X, Z, ae, O.value);
      });
    }
  }, ke = (d, b) => {
    if (Ve()) {
      const _ = i[b] || "", q = d.map((fe) => {
        const Ee = Dn(n.value, t, fe, _);
        return Ee === !0 ? Te(b)[0] || "" : String(Ee || "");
      }), Z = q[0] || "";
      return q.every((fe) => fe === Z) ? Z : null;
    } else {
      const _ = i[b] || "";
      if (O.value === "single") {
        const Z = qt();
        if (Z) {
          const ae = d.map((Ee) => Dn(n.value, t, Ee, _)), X = ae.every((Ee) => Ee === Z || Ee === !0), fe = ae.every((Ee) => !Ee || Ee === "");
          return X ? Z : fe ? "" : null;
        }
      }
      const q = vs(n.value, t, d, _, O.value);
      return O.value === "multiple" && q === !1 && d.every((ae) => {
        const X = Dn(n.value, t, ae, _, O.value);
        return X === "" || X === !1 || X === null || X === void 0;
      }) ? "" : q;
    }
  }, Je = (d) => {
    const { location: b, locationType: _ = "single", optionIndex: q, stateValue: Z, isAggregate: ae = !1 } = d, X = Te(q), fe = ae && b !== void 0 && Ut(b), Ee = fe && X.some((He) => typeof He == "string" && He.endsWith(`|${b}`)), Be = fe && (X.length <= 1 || Ee), qe = ae ? Tt(q, b && Ut(b) ? b : _) : Tt(q, b), at = p && X.length > 1 && qe.length === 0, De = (() => {
      if (!at || q === 0 || !b) return !1;
      for (let He = 0; He < q; He++) {
        let _t = null;
        if (fe && typeof b == "string" ? _t = Nt(b, He) : ae ? b === "all" ? _t = W(He) : b === "faces" ? _t = se(He) : b === "sides" && (_t = Ze(He)) : _t = de(b, He), !_t) return !0;
      }
      return !1;
    })(), it = !Be && X.length > 1 ? "select" : "checkbox";
    if (at && b && !De) {
      const He = `${t}:${b}:${q}`;
      _s.has(He) || (_s.add(He), Oi().addNotice({
        type: "warning",
        message: Jt("ecommerce.extras.no_price_notice", {
          type: _a(t),
          location: b
        })
      }));
    }
    const Ue = O.value === "multiple" && qe.length === 1 && p && q > 0;
    if (Ue && qe[0]) {
      if (ae) {
        let He = [];
        _ === "all" ? He = B.value : _ === "faces" ? He = $.value : _ === "sides" ? He = P.value : b && Ut(b) && (He = pt(b)), He.forEach((_t) => {
          const ja = de(_t, q);
          (!ja || ja !== qe[0]) && me(_t, q, qe[0]);
        });
      } else if (b) {
        const He = de(b, q);
        (!He || He !== qe[0]) && me(b, q, qe[0]);
      }
    }
    let In = !1;
    const Ft = vn(t);
    if (Ft?.optionLocations && b && b !== "all" && it === "checkbox" && X.length === 1) {
      const He = Ft.optionLocations[X[0]];
      He && !He.includes(b) && (In = !0);
    }
    const Pn = at || O.value === "multiple" && (qe.length === 0 || Ue), gn = Z !== void 0 ? Z : b ? de(b, q) : null, na = it === "select" ? sn(b || _, q) : void 0, Gn = (He) => (he.value ?? C.value?.displayNames)?.[He] || He, Ai = it === "checkbox" ? Be ? d.customLabel : X.length === 1 ? Gn(X[0]) : void 0 : void 0;
    let Cn, aa;
    if (it === "checkbox")
      if (Be && X.length > 1) {
        const He = X.find((_t) => _t.endsWith(`|${b}`));
        He && (Cn = He, aa = "");
      } else X.length === 1 && (Cn = X[0], aa = "");
    return {
      inputType: it,
      // Alias for backward compatibility
      type: it,
      value: gn,
      options: na,
      disabled: Pn,
      hidden: In,
      label: Ai,
      indeterminate: gn === null && it === "checkbox",
      trueValue: Cn,
      falseValue: aa
    };
  }, Se = (d, b, _) => Je({
    locationType: d,
    optionIndex: b,
    stateValue: _,
    isAggregate: !0
  }), me = (d, b, _) => {
    const q = i[b] || "";
    if (Ve()) {
      const Z = nt(d, b);
      let ae;
      if (Z === "checkbox") {
        const fe = Te(b)[0];
        ae = _ ? fe : "";
      } else
        ae = _ || "";
      ti(n.value, t, d, q, ae);
    } else
      ze(n.value, t, d, q, _, O.value);
  }, de = (d, b) => {
    const _ = i[b] || "";
    if (Ve()) {
      const q = Dn(n.value, t, d, _);
      if (nt(d, b) === "checkbox") {
        const X = Te(b)[0];
        return q === !0 || q === X ? X : "";
      } else
        return q || "";
    } else {
      const q = Dn(n.value, t, d, _, O.value);
      return Ye(q, O.value);
    }
  }, te = (d, b) => {
    ce(B.value, d, b, Ve());
  }, W = (d) => {
    if (Ve()) {
      const b = i[d] || "", _ = B.value.map((ae) => {
        const X = Dn(n.value, t, ae, b);
        return X === !0 ? Te(d)[0] || "" : String(X || "");
      }), q = _[0] || "";
      return _.every((ae) => ae === q) ? q : null;
    } else {
      const b = i[d] || "", _ = vs(n.value, t, B.value, b, O.value);
      return ct(_, B.value, b, O.value);
    }
  }, re = () => {
    Ki(n.value, t, B.value, O.value), lt(n);
  }, $e = (d) => d === "faces" ? {
    locations: $.value,
    isSupported: R.value
  } : {
    locations: P.value,
    isSupported: ie.value
  }, Xe = (d, b, _) => {
    const { locations: q, isSupported: Z } = $e(d);
    Z && ce(q, b, _, Ve());
  }, We = (d, b) => {
    const { locations: _, isSupported: q } = $e(d);
    return q ? ke(_, b) : null;
  }, Mt = (d) => {
    const { locations: b, isSupported: _ } = $e(d);
    _ && (Ki(n.value, t, b, O.value), lt(n));
  }, At = (d, b) => {
    const { isSupported: _ } = $e(d);
    if (!_) return { type: "checkbox", value: !1 };
    const q = We(d, b);
    return Se(d, b, q);
  }, yt = (d, b) => {
    Xe("faces", d, b);
  }, ue = (d, b) => {
    Xe("sides", d, b);
  }, se = (d) => We("faces", d), Ze = (d) => We("sides", d), Ae = () => {
    Mt("faces");
  }, Ke = () => {
    Mt("sides");
  }, ot = (d) => k.value.find((b) => b.id === d), pt = (d) => {
    const b = ot(d);
    return b ? b.locations.filter((_) => B.value.includes(_)) : [];
  }, wt = (d, b, _) => {
    const q = pt(d);
    q.length !== 0 && (q.forEach((Z) => me(Z, b, _)), lt(n));
  }, Nt = (d, b) => {
    const _ = pt(d);
    if (_.length === 0) return null;
    if (!Ve()) {
      const ae = Te(b).find((X) => X.endsWith(`|${d}`));
      if (ae) {
        const X = i[b] || "", fe = _.map((qe) => Dn(n.value, t, qe, X)), Ee = fe.every((qe) => qe === ae), Be = fe.some((qe) => qe === ae);
        return Ee ? ae : Be ? null : "";
      }
    }
    const q = ke(_, b);
    return !Ve() && (q === null || q === !1 || q === "") ? "" : q;
  }, Rt = (d) => {
    const b = pt(d);
    b.length !== 0 && (Ki(n.value, t, b, O.value), lt(n));
  }, kt = (d, b) => {
    const _ = Nt(d, b), q = ot(d);
    return Je({
      location: d,
      optionIndex: b,
      stateValue: _,
      isAggregate: !0,
      customLabel: q?.label
    });
  }, Vt = (d) => {
    qu(n.value, t, d, O.value), lt(n);
  }, An = (d) => d === "all" ? B.value.some((b) => !!de(b, 0)) : d === "faces" && R.value ? $.value.some((b) => !!de(b, 0)) : d === "sides" && ie.value ? P.value.some((b) => !!de(b, 0)) : Ut(d) ? pt(d).some((_) => !!de(_, 0)) : B.value.includes(d) ? !!de(d, 0) : !1, mn = (d) => {
    if (d === "all") return le("general.all");
    if (d === "faces") return `${le("general.all")} ${le("machining.face_other")}`;
    if (d === "sides") return `${le("general.all")} ${le("woodwork.edge_other")}`;
    if (Ut(d)) {
      const q = ot(d);
      if (q) return q.label;
    }
    if (d.startsWith("face.")) {
      const Z = `faces.${d.replace("face.", "")}`;
      return le(Z);
    }
    if (d.startsWith("side.")) {
      const q = !!(n.value && n.value.w > n.value.l);
      return le(Vu(d, y, q));
    }
    const b = `fields.${d}`, _ = le(b);
    return _ !== b ? _ : o?.[d] ? o[d] : d;
  }, nt = (d, b) => O.value === "boolean" ? "checkbox" : Te(b).length > 1 ? "select" : "checkbox", Qn = (d, b) => Je({
    location: d,
    optionIndex: b,
    isAggregate: !1
  }), wn = (d) => {
    const b = W(d);
    return Se("all", d, b);
  }, Fn = (d) => At("faces", d), kn = (d) => At("sides", d), Lt = (d, b) => d === "all" ? wn(b) : d === "faces" ? Fn(b) : d === "sides" ? kn(b) : Ut(d) ? kt(d, b) : Qn(d, b), Tt = (d, b) => {
    const _ = vn(t), Z = (ne.value?.length ? ne.value : _?.options || [])[d];
    if (!Z || Z[0] === !0)
      return [];
    const ae = b && typeof b == "string" && (b.startsWith("face.") || b.startsWith("side.")), X = b && typeof b == "string" && Ut(b), fe = !ae && (b === "all" || b === "faces" || b === "sides" || X);
    if (Array.isArray(Z) && Z.length === 1 && typeof Z[0] == "string" && !(p && U && (ae || fe) && d > 0))
      return Z;
    if (p && U && ae) {
      const qe = [];
      if (d > 0)
        for (let at = 0; at < d; at++) {
          const De = de(b, at);
          if (typeof De == "string" && De)
            qe.push(De);
          else if (typeof De == "boolean")
            qe.push(De);
          else {
            const it = vn(t), Ue = po(n.value, t, b);
            return Ue && typeof Ue == "object" && !Array.isArray(Ue) && Object.keys(Ue).length > 1 && it?.options[d] ? it.options[d] : [];
          }
        }
      return U(f, qe, d);
    }
    if (p && U && fe) {
      const qe = [];
      if (d > 0)
        for (let at = 0; at < d; at++) {
          let De;
          if (b === "all" ? De = W(at) : b === "faces" ? De = se(at) : b === "sides" ? De = Ze(at) : X && typeof b == "string" && (De = Nt(b, at)), typeof De == "string" && De)
            qe.push(De);
          else if (typeof De == "boolean")
            qe.push(De);
          else
            return [];
        }
      return U(f, qe, d);
    }
    const Ee = Z, Be = u ? (c.value || []).filter((qe) => typeof qe == "string") : [];
    return [.../* @__PURE__ */ new Set([...Ee, ...Be])];
  }, sn = (d, b) => {
    const _ = vn(t), Z = (ne.value?.length ? ne.value : _?.options)?.[b] || [], ae = u && c.value ? c.value.filter((Ue) => typeof Ue == "string") : [];
    let X = [.../* @__PURE__ */ new Set([...Z, ...ae])];
    _?.optionLocations && d && d !== "all" && (X = X.filter((Ue) => {
      const In = _.optionLocations[Ue];
      return In ? In.includes(d) : !0;
    }));
    const fe = Tt(b, d), Ee = new Set(fe), Be = he.value ?? _?.displayNames, at = typeof d == "string" && (d.startsWith("face.") || d.startsWith("side.")) ? de(d, b) : null, De = typeof at == "string" ? at : null;
    return X.filter((Ue) => Ee.has(Ue) || Ue === De).map((Ue) => ({
      value: Ue,
      label: Be?.[Ue] || Ue,
      disabled: !Ee.has(Ue)
    }));
  }, qt = () => {
    const d = Tt(0);
    return d.length === 1 ? d[0] : void 0;
  }, we = (d) => {
    const b = Tt(d);
    return b.length === 1 ? b[0] : void 0;
  }, Te = (d) => {
    const b = vn(t), _ = ne.value?.length ? ne.value : b?.options;
    let q = [];
    if (_ && _[d] && Array.isArray(_[d])) {
      const ae = _[d];
      Array.isArray(ae) && ae.every((X) => typeof X == "string") && (q = ae);
    }
    const Z = u && c.value ? c.value.filter((ae) => typeof ae == "string") : [];
    return [.../* @__PURE__ */ new Set([...q, ...Z])];
  }, ea = (d, b = 0) => {
    if (d === "all" || d === "faces" || d === "sides")
      return "";
    if (Ut(d)) {
      const q = ot(d);
      return q?.price !== void 0 && Nt(d, b) ? pe ? pe(q.price) : q.price.toString() : "";
    }
    if (!p || !z)
      return "";
    if (!B.value.includes(d))
      return "N/A";
    const _ = z(n.value, t, d, ye);
    return _ ? pe ? pe(_) : _.toString() : "N/A";
  }, ta = (d) => {
    if (!p || !z) return !1;
    if (typeof d == "string" && Ut(d)) {
      const b = ot(d);
      return typeof b?.price == "number" ? b.price : !1;
    }
    return z(n.value, t, d, ye);
  }, Nn = M(() => B.value.length > 1), Pt = M(() => G.value.length > 1), Sn = () => O.value === "multiple", jn = () => {
    const d = 1 + ne.value.length, b = O.value === "multiple", _ = p, q = d + (b ? 1 : 0) + (_ ? 1 : 0);
    return {
      columns: q,
      style: `repeat(${q}, max-content)`
    };
  }, ln = (d) => d === "all" ? "all" : d === "faces" ? "faces" : d === "sides" ? "sides" : "individual", xn = (d) => Ma(d), qa = (d) => {
    if (d === "all")
      return Nn.value;
    if (Ut(d))
      return ot(d) ? pt(d).length > 0 : !1;
    if (I.value && I.value.length > 0)
      return I.value.includes(d);
    const b = ln(d);
    return b === "all" ? Nn.value : b === "faces" || b === "sides" ? b === "faces" && R.value && $.value.length > 0 || b === "sides" && ie.value && P.value.length > 0 ? Pt.value : !1 : G.value.includes(d);
  }, Ba = (d) => {
    Ru(d, t, c);
  }, Ua = (d) => {
    $u([n.value], t, d, i);
  }, x = (d) => {
    Du([n.value], t, d);
  }, S = (d, b, _) => {
    if (d === "all")
      te(b, _);
    else if (d === "faces")
      yt(b, _);
    else if (d === "sides")
      ue(b, _);
    else if (Ut(d)) {
      let Z = _;
      if (!Ve() && typeof _ == "boolean") {
        const ae = Te(b), X = ae.find((fe) => fe.endsWith(`|${d}`));
        X ? Z = _ ? X : "" : ae.length === 1 && (Z = _ ? ae[0] : "");
      }
      if (!Ve() && Z) {
        const ae = pt(d), X = new Set(ae);
        k.value && (k.value.forEach((fe) => {
          fe.id !== d && pt(fe.id).filter((qe) => !X.has(qe)).forEach((qe) => {
            me(qe, b, "");
          });
        }), lt(n));
      }
      wt(d, b, Z);
    } else
      me(d, b, _), Ve() || lt(n);
    const q = i.length;
    for (let Z = b + 1; Z < q; Z++) {
      let ae;
      if (d === "all" ? ae = W(Z) : d === "faces" ? ae = se(Z) : d === "sides" ? ae = Ze(Z) : Ut(d) ? ae = Nt(d, Z) : ae = de(d, Z), !ae)
        continue;
      const X = Tt(Z, d);
      let fe = !1;
      if (typeof ae == "string" ? fe = X.includes(ae) : typeof ae == "boolean" && ae === !0 && (fe = X.length > 0), !fe) {
        const Ee = nt(d, Z) === "checkbox" ? !1 : "";
        d === "all" ? te(Z, Ee) : d === "faces" ? yt(Z, Ee) : d === "sides" ? ue(Z, Ee) : Ut(d) ? wt(d, Z, Ee) : me(d, Z, Ee);
      }
    }
  }, w = (d, b = !0) => b && !confirm(Jt("ecommerce.extras.delete_confirm", {
    type: _a(t),
    location: mn(d)
  })) ? !1 : (d === "all" ? re() : d === "faces" ? Ae() : d === "sides" ? Ke() : Ut(d) ? Rt(d) : Vt(d), !0), F = () => {
    const d = n.value[t], b = n.value[`${t}Options`];
    return !(!d || typeof d != "object" || !b || typeof b != "object" || R.value && (!("faces" in d) || !("faces" in b)) || ie.value && (!("sides" in d) || !("sides" in b)));
  }, j = () => {
    const d = [], b = n.value[t], _ = n.value[`${t}Options`];
    return !b || typeof b != "object" ? d.push(`Missing or invalid ${t} property in shape`) : (R.value && !("faces" in b) && d.push(`Missing faces property in ${t}`), ie.value && !("sides" in b) && d.push(`Missing sides property in ${t}`)), !_ || typeof _ != "object" ? d.push(`Missing or invalid ${t}Options property in shape`) : (R.value && !("faces" in _) && d.push(`Missing faces property in ${t}Options`), ie.value && !("sides" in _) && d.push(`Missing sides property in ${t}Options`)), d;
  };
  return {
    // State - provide raw computed refs for other composables
    mode: O,
    // Raw computed ref (not readonly wrapped)
    allLocations: tn(B),
    faceLocations: tn($),
    sideLocations: tn(P),
    shouldShowAll: Nn,
    // Raw computed ref (not readonly wrapped)
    shouldShowGroupControls: tn(Pt),
    // Support flags
    supportsFaces: tn(R),
    supportsSides: tn(ie),
    supportsBoth: tn(Fe),
    // Core operations
    setValue: me,
    getValue: de,
    setAll: te,
    getAll: W,
    getAllState: W,
    // Alias for backward compatibility
    deleteSingle: Vt,
    deleteAll: re,
    canDelete: An,
    // Group-specific operations
    setAllFaces: yt,
    setAllSides: ue,
    getAllFaces: se,
    getAllSides: Ze,
    deleteAllFaces: Ae,
    deleteAllSides: Ke,
    // UI helpers
    getLocationLabel: mn,
    getInputType: nt,
    getInputConfig: Qn,
    getAllInputConfig: wn,
    getAllFacesInputConfig: Fn,
    getAllSidesInputConfig: kn,
    getInputConfigForLocation: Lt,
    getSelectOptions: sn,
    getSingleOptionLabel: we,
    // Pricing
    getPriceDisplay: ea,
    getCalculatedPrice: ta,
    // Layout & rendering
    shouldShowDeleteButton: Sn,
    getGridConfig: jn,
    getLocationGroup: ln,
    getLocationScope: xn,
    isLocationVisible: qa,
    // Options management
    getAvailableOptions: Tt,
    getSingleAvailableOption: qt,
    // Initialization & migration
    initialize: Ie,
    initializeExtra: Ie,
    // Alias for backward compatibility
    initializeCustomNames: Ba,
    migrateToSingle: Ua,
    migrateToBoolean: x,
    // Event handlers
    handleInputChange: S,
    handleDelete: w,
    // Validation
    validateShape: F,
    getValidationErrors: j,
    // Debug helpers (development only)
    getDebugInfo: (d, b) => ({
      mode: O.value,
      location: d,
      optionIndex: b,
      value: B.value.includes(d) ? de(d, b) : "N/A",
      inputType: nt(d, b),
      canDelete: An(d),
      allState: W(b),
      availableOptions: Tt(b),
      locationGroup: ln(d),
      config: C.value,
      supportsFaces: R.value,
      supportsSides: ie.value,
      supportsBoth: Fe.value,
      ...R.value && {
        allFacesState: se(b)
      },
      ...ie.value && {
        allSidesState: Ze(b)
      },
      ...B.value.includes(d) && {
        locationScope: xn(d)
      }
    })
  };
};
function Si(e) {
  return e.reduce((n, t) => {
    if (!t || t.multiEdit) return n;
    const a = Number(t.q);
    return !a || a <= 0 ? n : n + a;
  }, 0);
}
function yo(e) {
  const n = {}, t = e, a = t.code;
  if (a === "invalid_type") {
    let i = "unknown";
    if ("input" in t)
      i = typeof t.input;
    else if ("received" in t) {
      const o = t.received;
      i = typeof o == "string" ? o : typeof o;
    }
    n.expected = t.expected, n.received = i;
  } else a === "too_small" ? (n.minimum = t.minimum, n.min = t.minimum, n.inclusive = t.inclusive) : a === "too_big" ? (n.maximum = t.maximum, n.max = t.maximum, n.inclusive = t.inclusive) : a === "invalid_string" && (n.validation = t.validation);
  if (a === "too_small" || a === "too_big" || a === "invalid_type") {
    const i = t.path, o = Array.isArray(i) && i.length > 0 ? String(i[i.length - 1]) : "field";
    n.field = `fields.${o}`;
  }
  return n;
}
function Ds(e) {
  return e.map((n) => {
    const t = n.path.length > 0 ? n.path.join(".") : "root", a = yo(n), i = fi(n.message, a);
    return `[${t}] ${i}`;
  });
}
function Ea(e, n) {
  const t = e.safeParse(n);
  return {
    success: t.success,
    data: t.success ? t.data : void 0,
    errors: t.success ? void 0 : t.error.issues
  };
}
function ud(e = {}) {
  try {
    let n = function(x) {
      if (!x || typeof x != "object") return x;
      const S = { ...x };
      if (delete S.issues, delete S.warnings, S.trim && typeof S.trim == "object") {
        const w = S.trim;
        ("x1" in w || "x2" in w || "y1" in w || "y2" in w) && (S.trim = {
          l1: w.y1 ?? w.l1 ?? 0,
          l2: w.y2 ?? w.l2 ?? 0,
          w1: w.x1 ?? w.w1 ?? 0,
          w2: w.x2 ?? w.w2 ?? 0
        });
      }
      if (S.extras?.banding?.sides && typeof S.extras.banding.sides == "object") {
        const w = S.extras.banding.sides;
        ("x1" in w || "x2" in w || "y1" in w || "y2" in w) && (S.extras.banding.sides = {
          l1: w.y1 ?? w.l1,
          l2: w.y2 ?? w.l2,
          w1: w.x1 ?? w.w1,
          w2: w.x2 ?? w.w2
        });
      }
      if (S.extras?.finish?.sides && typeof S.extras.finish.sides == "object") {
        const w = S.extras.finish.sides;
        ("x1" in w || "x2" in w || "y1" in w || "y2" in w) && (S.extras.finish.sides = {
          l1: w.y1 ?? w.l1,
          l2: w.y2 ?? w.l2,
          w1: w.x1 ?? w.w1,
          w2: w.x2 ?? w.w2
        });
      }
      if (S.extras?.planing?.sides && typeof S.extras.planing.sides == "object") {
        const w = S.extras.planing.sides;
        ("x1" in w || "x2" in w || "y1" in w || "y2" in w) && (S.extras.planing.sides = {
          l1: w.y1 ?? w.l1,
          l2: w.y2 ?? w.l2,
          w1: w.x1 ?? w.w1,
          w2: w.x2 ?? w.w2
        });
      }
      if (S.efficiencyOptions?.primaryCompression) {
        const w = S.efficiencyOptions.primaryCompression;
        w === "x" ? S.efficiencyOptions = {
          ...S.efficiencyOptions,
          primaryCompression: "l"
        } : w === "y" && (S.efficiencyOptions = {
          ...S.efficiencyOptions,
          primaryCompression: "w"
        });
      }
      for (const w in S)
        S[w] === null && delete S[w];
      return S;
    }, t = function(x, S) {
      if (!Array.isArray(x))
        return [];
      const w = [];
      for (let F = 0; F < x.length; F++) {
        const j = x[F], d = n(j);
        try {
          const b = {
            ...d,
            skipSchemaValidation: !0,
            // Skip Zod validation during construction
            isNew: !0
            // Treat restored shapes as new to avoid showing validation errors immediately
          };
          j.autoId && (b.autoId = j.autoId), delete b.issues, delete b.warnings;
          const _ = new oa(b, S);
          w.push(_);
        } catch (b) {
          console.error(`Failed to create InputShape at index ${F}:`, b);
        }
      }
      return w;
    }, a = function(x, S) {
      if (!Array.isArray(x)) return [];
      const w = [];
      for (let F = 0; F < x.length; F++) {
        const j = x[F], d = n(j);
        try {
          const b = {
            ...d,
            skipSchemaValidation: !0,
            // Skip Zod validation during construction
            isNew: !0
            // Treat restored stock as new to avoid showing validation errors immediately
          };
          j.autoId && (b.autoId = j.autoId);
          const _ = new ca(b, S);
          w.push(_);
        } catch (b) {
          console.error(`Failed to create InputStock at index ${F}:`, b);
        }
      }
      return w;
    }, i = function(x) {
      const S = n(x), w = Ea(fn, S);
      if (w.success && w.data) {
        const F = {
          ...w.data,
          issues: [],
          warnings: []
        };
        return x?.autoId && (F.autoId = x.autoId), new un(F);
      } else
        return console.error("Failed to parse input saw:", w.errors), new un({});
    }, o = function(x, S) {
      return Array.isArray(x) ? S && S.length ? Xc(x, S) : x.map((w) => new fo(w)).filter(Boolean) : [];
    }, u = function(x = {}) {
      try {
        const F = { ...Re(
          (d) => {
            if (typeof d != "object" || d === null) return d;
            const b = { ...d };
            for (const _ in b)
              b[_] === null && delete b[_];
            return b;
          },
          Yn
        ).parse(x), isNew: !0 }, j = new oa(F, ct);
        return j.createId(ce.value.length), ce.value.push(j), j;
      } catch (S) {
        return S instanceof ii && (console.error("Shape validation failed:", S.issues), C("part", "validation.invalid_shape_data", S.issues)), null;
      }
    }, c = function(x = {}) {
      try {
        const w = { ...En.parse(x), isNew: !0 }, F = new ca(w, ct);
        return F.createId(ke.value.length), ke.value.push(F), F;
      } catch (S) {
        return S instanceof ii && (console.error("Stock validation failed:", S.issues), C("stock", "validation.invalid_stock_data", S.issues)), null;
      }
    }, p = function(x) {
      try {
        const S = x.toData(), w = Yn.parse(S);
        return new oa(w, ct);
      } catch (S) {
        return S instanceof ii && (console.error("Shape clone validation failed:", S.issues), C("part", "validation.invalid_shape_clone", S.issues)), null;
      }
    }, f = function(x) {
      try {
        const S = x.toData(), w = En.parse(S);
        return new ca(w, ct);
      } catch (S) {
        return S instanceof ii && (console.error("Stock clone validation failed:", S.issues), C("stock", "validation.invalid_stock_clone", S.issues)), null;
      }
    }, v = function(x) {
      const S = ce.value.findIndex((F) => F.autoId === x);
      if (S === -1) return null;
      const w = p(ce.value[S]);
      return w ? (ce.value.splice(S + 1, 0, w), ce.value.forEach((F, j) => F.createId(j)), w) : null;
    }, I = function(x) {
      const S = ke.value.findIndex((F) => F.autoId === x);
      if (S === -1) return null;
      const w = f(ke.value[S]);
      return w ? (ke.value.splice(S + 1, 0, w), ke.value.forEach((F, j) => F.createId(j)), w) : null;
    }, k = function(x, S) {
      const w = ce.value.findIndex((b) => b.autoId === x);
      if (w === -1) return !1;
      const F = ce.value[w], j = { ...F.toData(), ...S }, d = Ea(Yn, j);
      if (d.success && d.data) {
        if (F.update(d.data), !F.isNew) {
          const b = Object.keys(S);
          F.validate({ fields: b, index: w });
        }
        return !0;
      } else {
        const b = d.errors ? Ds(d.errors) : [];
        console.error("Shape update validation failed:", b);
        const _ = d.errors || [], q = Object.keys(S);
        for (let Z = F.issues.length - 1; Z >= 0; Z--)
          F.issues[Z].field.some((ae) => q.includes(ae[0])) && F.issues.splice(Z, 1);
        for (const Z of _) {
          const ae = yo(Z), X = Array.isArray(Z.path) ? Z.path.map((fe) => String(fe)) : [];
          new ht({
            item: F,
            category: ["part"],
            message: Z.message,
            params: ae,
            field: X.length > 0 ? [X] : []
          });
        }
        return !1;
      }
    }, y = function(x, S) {
      const w = ce.value.findIndex((j) => j.autoId === x);
      if (w === -1) return !1;
      const F = ce.value[w];
      return F.validate({ fields: [S], index: w }), F.issues.length === 0;
    }, U = function(x, S) {
      const w = ke.value.find((d) => d.autoId === x);
      if (!w) return !1;
      const F = { ...w.toData(), ...S }, j = Ea(En, F);
      if (j.success && j.data)
        return w.update(j.data), w.isNew || Ie(), !0;
      {
        const d = j.errors ? Ds(j.errors) : [];
        console.error("Stock update validation failed:", d);
        const b = j.errors || [], _ = Object.keys(S);
        for (let q = w.issues.length - 1; q >= 0; q--)
          w.issues[q].field.some((Z) => _.includes(Z[0])) && w.issues.splice(q, 1);
        for (const q of b) {
          const Z = yo(q), ae = Array.isArray(q.path) ? q.path.map((X) => String(X)) : [];
          new ht({
            item: w,
            category: ["stock"],
            message: q.message,
            params: Z,
            field: ae.length > 0 ? [ae] : []
          });
        }
        return lt(ke), !1;
      }
    }, z = function(x, S) {
      const w = ke.value.findIndex((j) => j.autoId === x);
      if (w === -1) return !1;
      const F = ke.value[w];
      return F.validate({ fields: [S], index: w }), lt(ke), F.issues.length === 0;
    }, ye = function() {
      if (!Se.value?.length) return !1;
      const x = Se.value.reduce(
        (w, F) => w + (F.shapeIds?.length ?? 0),
        0
      );
      return xl(Se.value, ce.value), Se.value.reduce(
        (w, F) => w + (F.shapeIds?.length ?? 0),
        0
      ) < x;
    }, pe = function(x) {
      if (ce.value.length === 1) return !1;
      const S = ce.value.findIndex((w) => w.autoId === x);
      return S === -1 ? !1 : (ce.value.splice(S, 1), ye() && Oi().addNotice({
        type: "info",
        message: wi("inputs.messages.part_removed_from_groups")
      }), !0);
    }, ne = function(x) {
      if (ke.value.length === 1) return !1;
      const S = ke.value.findIndex((w) => w.autoId === x);
      return S === -1 ? !1 : (ke.value.splice(S, 1), !0);
    }, he = function(x) {
      W.value = !0;
      const S = [];
      try {
        ce.value.forEach((F) => F.issues.length = 0);
        for (let F = 0; F < ce.value.length; F++) {
          const j = ce.value[F];
          if (j.isNew || j.multiEdit)
            continue;
          const d = j.validate({
            inputStockList: ke.value,
            index: F,
            stockType: x?.stockType ?? null,
            partTrim: 0,
            useInventory: !1,
            saw: x
          });
          S.push(...d);
        }
        ce.value.some((F) => Number(F.q) > 0) || new ht({
          category: ["part"],
          message: "errors.validation.no_parts",
          issues: S
        });
        const w = Number(x?.bladeWidth);
        if (Number.isFinite(w) && w > 0) {
          const F = ce.value.filter((j) => !j.multiEdit).map((j) => Math.min(Number(j.l), Number(j.w))).filter((j) => Number.isFinite(j) && j > 0).sort((j, d) => j - d);
          if (F.length) {
            const j = F[Math.floor(F.length / 2)];
            w / j > Il && new ht({
              category: ["saw"],
              type: "warning",
              message: "errors.validation.blade_width_units",
              params: { blade: w },
              issues: S
            });
          }
        }
      } finally {
        W.value = !1;
      }
      return te.value = S, S;
    }, Ie = function(x) {
      W.value = !0;
      const S = [];
      try {
        ke.value.forEach((w) => w.issues.length = 0);
        for (let w = 0; w < ke.value.length; w++) {
          const F = ke.value[w];
          if (F.multiEdit)
            continue;
          const j = F.validate({ saw: x }, w);
          S.push(...j);
        }
        ke.value.some((w) => Number(w.q) > 0 || w.autoAdd) || new ht({
          category: ["stock"],
          message: "errors.validation.no_stock",
          issues: S
        });
      } finally {
        W.value = !1;
      }
      return te.value = S, S;
    }, C = function(x, S, w) {
      new ht({
        category: [x],
        message: S,
        issues: te.value
      }), w && console.log("Validation details:", w);
    }, O = function() {
      te.value = [], ce.value.forEach((x) => x.issues.length = 0), ke.value.forEach((x) => x.issues.length = 0);
    }, G = function(x = {}) {
      const S = [], w = [], F = x.inputShapesOverride ?? ce.value;
      if (!F.length)
        return { shapeList: [], issues: [] };
      for (let j = 0; j < F.length; j++) {
        const d = F[j];
        if (!d.q) continue;
        d.createId(j), d.applyPartTrim(x.trim, x.stockType);
        const b = d.toShape();
        S.push(b), w.push(...b.issues);
      }
      return { shapeList: S, issues: w };
    }, B = function(x) {
      if (!ke.value.length)
        return { stockList: [], issues: [] };
      const S = [], w = [];
      for (let F = 0; F < ke.value.length; F++) {
        const j = ke.value[F];
        if (!j.q && !j.autoAdd) continue;
        j.createId(F), j.saw = x;
        const d = j.toStock();
        S.push(d), w.push(...d.issues);
      }
      return { stockList: S, issues: w };
    }, $ = function(x, S = ct) {
      const w = {
        saw: { success: !1, failed: !1 },
        shapes: { success: 0, failed: 0 },
        stock: { success: 0, failed: 0 },
        groups: { success: 0, failed: 0 }
      };
      if (de.value = [], x.saw) {
        const F = Ea(fn, n(x.saw));
        if (F.success && F.data) {
          const j = { ...F.data };
          x.saw?.autoId && (j.autoId = x.saw.autoId), Je.value = new un(j), w.saw.success = !0;
        } else
          console.error("Failed to parse input saw:", F.errors), w.saw.failed = !0;
      }
      if (x.shapes) {
        const F = t(x.shapes, S);
        w.shapes.success = F.length, w.shapes.failed = x.shapes.length - F.length, ce.value = F, te.value = te.value.filter(
          (j) => !j.category.includes("part")
        );
      }
      if (x.stock) {
        const F = a(x.stock, S);
        w.stock.success = F.length, w.stock.failed = x.stock.length - F.length, ke.value = F, te.value = te.value.filter(
          (j) => !j.category.includes("stock")
        );
      }
      if (x.groups) {
        const F = o(x.groups);
        w.groups.success = F.length, w.groups.failed = x.groups.length - F.length, Se.value = F;
      }
      return x.extrasOptions && (me.value = { ...x.extrasOptions }), x.materials && (de.value = x.materials.map((F) => fa.safeParse(F)).filter((F) => F.success).map((F) => F.data)), w;
    }, P = function() {
      return {
        shapes: ce.value.map((x) => x.toData()),
        stock: ke.value.map((x) => x.toData()),
        inputUserGroups: Se.value.map((x) => x.toData()),
        extrasOptions: me.value,
        materials: de.value
      };
    }, R = function() {
      ce.value = [], ke.value = [], Se.value = [], O();
    }, ie = function(x, S = {}) {
      const w = S.numberFormat ?? ct, F = (b, _) => (ce.value.forEach((q, Z) => q.createId(Z)), { created: b, failed: _ });
      if (S.replace) {
        const b = $({ shapes: x }, w);
        return F([...ce.value], b.shapes.failed);
      }
      const j = [];
      let d = 0;
      for (const b of x) {
        const _ = u(b);
        _ ? j.push(_) : d++;
      }
      return F(j, d);
    }, Fe = function(x) {
      try {
        const S = (x.shapeIds ?? []).filter(Boolean);
        if (S.length < 2)
          return C("group", "validation.group_min_parts"), null;
        const w = new fo({
          q: x.q ?? 1,
          shapeIds: S,
          positions: x.positions ?? [],
          ...x.name ? { name: x.name } : {}
        }), F = w.validateWithShapes(ce.value).filter((j) => j.type === "error");
        return F.length ? (C("group", F[0].message), null) : (Se.value = [...Se.value, w], w);
      } catch (S) {
        return console.error("Group creation failed:", S), C("group", "validation.invalid_group_data"), null;
      }
    }, Ve = function(x, S) {
      if (!(!x || !S?.length)) {
        x.machining || (x.machining = new Bu());
        for (const w of S)
          x.machining.addHole(new Uu({
            x: w.x,
            y: w.y,
            diameter: w.diameter,
            depth: void 0,
            face: 0,
            type: "regular",
            edge: null
          }));
      }
    }, vt = function(x, S = {}) {
      const w = S.replace ?? !1, F = S.numberFormat ?? ct, j = [...x.warnings];
      w || (ce.value = ce.value.filter((fe) => fe.l && fe.w && fe.q));
      let d = 0;
      for (const fe of x.merges) {
        const Ee = fe.autoId ? ce.value.find((Be) => Be.autoId === fe.autoId) : ce.value[fe.index];
        if (!Ee) {
          j.push("A matching part could not be found to merge into, so its quantity was not added.");
          continue;
        }
        Ee.q = (Number(Ee.q) || 0) + fe.addQuantity, d++;
      }
      const b = x.shapes.map(({ machiningHoles: fe, ...Ee }) => Ee), { created: _, failed: q } = ie(b, { replace: w, numberFormat: F }), Z = _.length === x.shapes.length;
      Z ? x.shapes.forEach((fe, Ee) => Ve(_[Ee], fe.machiningHoles)) : x.shapes.some((fe) => fe.machiningHoles?.length) && j.push("Some parts could not be created, so their drilling was left off.");
      let ae = [];
      x.stock.length && (ae = Yc(x.stock, F), w && (ke.value.length = 0), ke.value.push(...ae));
      const X = [];
      if (Z)
        for (const fe of x.groups) {
          const Ee = fe.members.map((qe) => _[qe.rowIndex]);
          if (Ee.some((qe) => !qe)) continue;
          const Be = Fe({
            name: fe.name,
            q: fe.q,
            shapeIds: Ee.map((qe) => qe.autoId),
            positions: fe.members.map((qe, at) => ({
              autoId: Ee[at].autoId,
              x: qe.x,
              y: qe.y
            }))
          });
          Be ? X.push(Be) : j.push(`Group "${fe.name ?? ""}" could not be created, so its parts were imported ungrouped.`);
        }
      return lt(ce), lt(ke), { shapes: _, failed: q, merged: d, stock: ae, groups: X, warnings: j };
    }, mt = function(x) {
      const S = { ...Je.value.toData(), ...x }, w = Ea(fn, S);
      return w.success && w.data ? (Je.value.update(w.data), !0) : (console.error("InputSaw update validation failed:", w.errors), C("saw", "validation.invalid_saw_update", w.errors), !1);
    }, ze = function() {
      Je.value = new un({});
    }, Ye = function() {
      const x = Je.value.validate();
      return te.value = [...te.value.filter((S) => S.category?.[0] !== "saw"), ...x], x;
    };
    const { numberFormat: ct = "decimal" } = e, ce = Zn("inputs/inputShapes", [], {
      serializer: {
        read: (x) => {
          if (!x) return [];
          let S;
          try {
            S = JSON.parse(x);
          } catch (w) {
            return console.error("Failed to parse input shapes JSON:", w), [];
          }
          return t(S, ct);
        },
        write: (x) => {
          const w = x.filter((j) => !j?.multiEdit).map((j) => j.toData());
          return JSON.stringify(w);
        }
      },
      listenToStorageChanges: !1
    }), ke = Zn("inputs/inputStock", [], {
      serializer: {
        read: (x) => {
          if (!x) return [];
          let S;
          try {
            S = JSON.parse(x);
          } catch (F) {
            return console.error("  Failed to parse stock JSON:", F), [];
          }
          return a(S, ct);
        },
        write: (x) => {
          const w = x.filter((j) => !j?.multiEdit).map((j) => j.toData());
          return JSON.stringify(w);
        }
      },
      listenToStorageChanges: !1
    }), Je = Zn("inputs/inputSaw", new un({}), {
      serializer: {
        read: (x) => {
          if (!x) return new un({});
          try {
            const S = JSON.parse(x);
            return i(S);
          } catch (S) {
            return console.error("  Failed to parse saw JSON:", S), new un({});
          }
        },
        write: (x) => {
          if (!x)
            return JSON.stringify({});
          const S = x.toData();
          return JSON.stringify(S);
        }
      },
      listenToStorageChanges: !1
    }), Se = Zn("inputs/inputUserGroups", [], {
      serializer: {
        read: (x) => o(x ? JSON.parse(x) : []),
        write: (x) => JSON.stringify(x.map((S) => S.toData()))
      }
    }), me = Zn("inputs/extrasOptions", {
      banding: { options: [] },
      finish: { options: [] },
      planing: { options: [] }
    }, {
      serializer: {
        read: (x) => {
          if (!x) return { banding: { options: [] }, finish: { options: [] }, planing: { options: [] } };
          try {
            return JSON.parse(x);
          } catch {
            return { banding: { options: [] }, finish: { options: [] }, planing: { options: [] } };
          }
        },
        write: (x) => JSON.stringify(x)
      }
    }), de = Zn("inputs/materials", [], {
      serializer: {
        read: (x) => {
          if (!x) return [];
          try {
            const S = JSON.parse(x);
            return Array.isArray(S) ? S.map((w) => fa.safeParse(w)).filter((w) => w.success).map((w) => w.data) : [];
          } catch (S) {
            return console.error("Failed to parse materials JSON:", S), [];
          }
        },
        write: (x) => JSON.stringify(x)
      },
      listenToStorageChanges: !1
    }), te = Q([]), W = Q(!1);
    ce.value.length === 0 && (ce.value = [new oa({ isNew: !0 })]), ke.value.length === 0 && (ke.value = [new ca({ isNew: !0 })]);
    const re = M(() => Si(ce.value)), $e = M(() => Si(ke.value)), Xe = M(() => ce.value.reduce((x, S) => S?.multiEdit ? x : x + 1, 0)), We = M(() => ke.value.reduce((x, S) => S?.multiEdit ? x : x + 1, 0)), Mt = M(() => te.value.length > 0), At = () => [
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
    ], yt = Q(null), ue = Q(null), se = () => {
      yt.value = null;
    }, Ze = O, Ae = (x = null) => {
      const S = (x?.inputShapesOverride ?? ce.value).filter((F) => !F.multiEdit), w = he(x?.saw || void 0);
      if (S.length) {
        dl(S, ke.value, x?.saw || Je.value);
        const F = S.flatMap((j) => j.issues);
        return [...w, ...F];
      }
      return w;
    }, Ke = async (x, S = "decimal") => {
      const w = x?.inputSaw, F = x?.inputShapes, j = x?.inputStock, d = x?.inputUserGroups, b = $({
        saw: w,
        shapes: F,
        stock: j,
        groups: d,
        materials: x?.materials
      }, S);
      return lt(ce), lt(ke), await jt(), b;
    }, ot = (x, S = "decimal") => $({ shapes: x }, S).shapes.success > 0, pt = (x, S = "decimal") => $({ stock: x }, S).stock.success > 0, wt = (x, S, w, F, j) => {
      S[0]?.length > 0 && (me.value[x] || (me.value[x] = { options: [] }), me.value[x].options = [...S[0]]), w && F && S.length > 0 ? vo(x, {
        options: S,
        // Use all columns extracted from pricing
        labels: w,
        pricing: F,
        displayNames: j
      }) : S.length > 0 && console.warn("[setExtrasOptionsFromPricing] Missing data for centralized config:", { labels: w, pricingData: F, pricingOptionsLength: S.length });
    }, Nt = () => {
      if (!Object.values(me.value).some(
        (w) => w.options.length > 0
      )) return;
      const S = (w, F) => {
        const j = {};
        for (const d of F)
          j[d] = [...w];
        return j;
      };
      return {
        banding: me.value.banding.options.length > 0 ? {
          options: {
            sides: S(me.value.banding.options, ["l1", "l2", "w1", "w2"])
          }
        } : void 0,
        finish: me.value.finish.options.length > 0 ? {
          options: {
            faces: S(me.value.finish.options, ["a", "b"])
          }
        } : void 0,
        planing: me.value.planing.options.length > 0 ? {
          options: {
            sides: S(me.value.planing.options, ["l1", "l2", "w1", "w2"]),
            faces: S(me.value.planing.options, ["a", "b"])
          }
        } : void 0
      };
    }, Rt = (x) => {
      if (!ke.value.length) return "n";
      const S = x.material, w = x.t, F = ke.value.filter((_) => _.material === S && _.t === w);
      if (!F.length)
        return "n";
      let j = !1, d = !1, b = !1;
      for (const _ of F)
        _.grain === "l" ? (j = !0, d = !0) : _.grain === "w" && (j = !0, b = !0);
      return j ? d && b ? "y" : d ? "l" : b ? "w" : "n" : "n";
    }, kt = ({ stock: x = !0, shapes: S = !0 } = {}) => {
      x && (ke.value = [new ca({ l: 2440, w: 1220, q: 1 })]), S && (ce.value = [
        new oa({ l: 500, w: 500, q: 1 }),
        new oa({ l: 400, w: 400, q: 1 })
      ]);
    }, Vt = (x) => {
      for (const S of ce.value)
        ys(S, x);
      for (const S of ke.value)
        ys(S, x);
    };
    let An = !1;
    tt(ce, (x) => {
      An || !x.length || jt(() => {
        const S = ["banding", "finish", "planing"], w = [];
        S.forEach((F) => {
          const j = /* @__PURE__ */ new Set();
          if (x.forEach((d) => {
            const b = d.extras?.[F];
            b && (b.faces && Object.values(b.faces).forEach((_) => {
              typeof _ == "string" && _.trim() && _ !== "Y" && j.add(_);
            }), b.sides && Object.values(b.sides).forEach((_) => {
              typeof _ == "string" && _.trim() && _ !== "Y" && j.add(_);
            }));
          }), j.size > 0) {
            const d = vn(F);
            if (d) {
              const b = d.options[0];
              if (Array.isArray(b) && (b.length === 0 || typeof b[0] == "string")) {
                const _ = new Set(b), q = Array.from(j).filter((Z) => !_.has(Z));
                if (q.length > 0) {
                  const Z = [...b, ...q];
                  vo(F, {
                    ...d,
                    options: [Z, ...d.options.slice(1)]
                  });
                }
              }
            }
          }
        }), S.forEach((F) => {
          const j = id(F, x);
          j.cleanedCount > 0 && w.push(
            `${F}: ${j.invalidOptions.join(", ")}`
          );
        }), w.length > 0 && (console.warn(
          `Some extras options no longer exist and have been reset:
` + w.join(`
`)
        ), typeof window < "u" && window.alert && setTimeout(() => {
          alert(
            wi("ecommerce.calculator.extras_reset_alert") + `
` + w.join(`
`)
          );
        }, 500)), An = !0;
      });
    }, { immediate: !0 });
    const mn = Aa.length, nt = (x) => (x ?? "").trim().toUpperCase(), Qn = (x) => {
      const S = (x ?? "").trim(), w = S.match(/^ID:[0-9a-fA-F]+\s*:\s*(.+?)(?:\s*\|\s*([\d.]+))?\s*$/i);
      if (!w) return { name: S, thickness: null };
      const F = w[2] != null ? Number(w[2]) : null;
      return {
        name: w[1].trim() || S,
        thickness: F != null && Number.isFinite(F) && F > 0 ? F : null
      };
    }, wn = (x) => {
      if (x?.materialId) {
        const w = de.value.find((F) => F.id === x.materialId);
        if (w) return w;
      }
      const S = nt(x?.material);
      if (S)
        return de.value.find((w) => nt(w.name) === S);
    }, Fn = (x) => wn(x)?.saw ?? Je.value.toData(), kn = (x) => Fn(x).stockType, Lt = (x) => Fn(x).cutType === "nesting", Tt = M(() => {
      const x = [...ce.value, ...ke.value].filter((d) => !d.multiEdit), S = /* @__PURE__ */ new Set();
      let w = 0, F = 0;
      const j = (d) => {
        S.add(d.stockType ?? "sheet"), d.cutType === "nesting" ? w++ : F++;
      };
      if (!x.length)
        j(Je.value);
      else
        for (const d of x)
          j(wn(d)?.saw ?? Je.value);
      return {
        hasNesting: w > 0,
        allNesting: w > 0 && F === 0,
        hasRect: F > 0,
        typesInPlay: S
      };
    }), sn = M(() => Je.value?.cutType === "nesting" ? "nesting" : "rectangular"), qt = (x = {}) => {
      const S = fa.parse({
        id: ws(),
        colorIndex: de.value.length % mn,
        ...x
      });
      return de.value = [...de.value, S], S;
    }, we = (x, S) => {
      for (const w of [...ke.value, ...ce.value]) {
        if (w.materialId !== x) continue;
        const F = w.t;
        if (F == null || F === "") continue;
        const j = be({ v: F });
        j != null && S.some((d) => ni.equalTo(d, j)) && (w.t = null);
      }
    }, Te = (x, S) => {
      for (const w of ke.value)
        w.materialId === x && (w.grain = S);
    }, ea = (x, S) => {
      const w = de.value.findIndex((Z) => Z.id === x);
      if (w === -1) return;
      const F = de.value[w];
      let j = S;
      if ("saw" in S && S.saw !== void 0) {
        const Z = F.saw ?? Je.value.toData();
        j = { ...S, saw: Qc({ ...Z, ...S.saw }) };
      }
      const d = fa.parse({ ...F, ...j, id: x }), b = F.thicknesses.filter(
        (Z) => !d.thicknesses.some((ae) => ni.equalTo(ae, Z))
      ), _ = F.grain !== d.grain, q = [...de.value];
      q[w] = d, de.value = q, b.length && we(x, b), _ && Te(x, d.grain), lt(ke), lt(ce);
    }, ta = (x) => {
      de.value = de.value.filter((S) => S.id !== x);
      for (const S of [...ke.value, ...ce.value])
        S.materialId === x && (S.materialId = void 0, S.material = "", S.t = null);
      lt(ke), lt(ce);
    }, Nn = (x, S, w = {}) => {
      const F = new Set(w.stock ?? []), j = new Set(w.shapes ?? []), d = x ? de.value.find((q) => q.id === x) : void 0, b = (q) => {
        if (!d) return null;
        if (S != null) return S;
        if (d.thicknesses.length === 1) return d.thicknesses[0];
        const Z = q.t == null || q.t === "" ? null : be({ v: q.t });
        return Z != null && d.thicknesses.some((ae) => ni.equalTo(ae, Z)) ? Z : null;
      }, _ = (q, Z) => {
        d ? (q.materialId = d.id, q.material = nt(d.name), q.t = b(q), Z && (q.grain = d.grain), q.isNew = !1) : (q.materialId = void 0, q.material = "", q.t = null);
      };
      for (const q of ke.value) F.has(q.autoId) && _(q, !0);
      for (const q of ce.value) j.has(q.autoId) && _(q, !1);
      lt(ke), lt(ce);
    }, Pt = (x) => {
      const S = nt(x), w = de.value.find((j) => nt(j.name) === S);
      if (w) return w;
      const F = fa.parse({
        id: ws(),
        name: S,
        colorIndex: de.value.length % mn
      });
      return de.value = [...de.value, F], F;
    }, Sn = (x, S, w = !1) => {
      const F = w ? ke : ce, j = F.value.find((d) => d.autoId === x);
      if (j) {
        if (!nt(S))
          j.materialId = void 0, j.material = "";
        else {
          const d = Pt(S);
          j.materialId = d.id, j.material = d.name;
        }
        lt(F);
      }
    }, jn = () => {
      const x = [...ke.value, ...ce.value].filter((F) => !F.multiEdit);
      let S = 0, w = 0;
      for (const F of x) {
        const j = Qn(F.material), d = nt(j.name);
        if (!d) continue;
        const b = de.value.length, _ = Pt(d);
        de.value.length !== b && S++;
        const q = F.t, Z = q == null || q === "" ? j.thickness : be({ v: q });
        Z != null && Z > 0 && Number.isFinite(Z) && !_.thicknesses.some((ae) => ni.equalTo(ae, Z)) && (_.thicknesses = [..._.thicknesses, Z].sort((ae, X) => ae - X)), F.materialId !== _.id && (F.materialId = _.id, w++), F.material = _.name;
      }
      return lt(de), lt(ke), lt(ce), { created: S, mapped: w };
    };
    let ln = !1;
    tt(
      [de, ke, ce],
      () => {
        if (!ln) {
          ln = !0;
          try {
            const x = new Map(de.value.map((w) => [w.id, w]));
            let S = !1;
            for (const w of [...ke.value, ...ce.value]) {
              if (!w.materialId) continue;
              const F = x.get(w.materialId);
              if (!F) {
                w.materialId = void 0, S = !0;
                continue;
              }
              const j = nt(F.name);
              w.material !== j && (w.material = j, S = !0);
            }
            S && (lt(ke), lt(ce));
          } finally {
            ln = !1;
          }
        }
      },
      { deep: !0 }
    ), tt(
      [ke, ce],
      () => {
        if (ln) return;
        [...ke.value, ...ce.value].some(
          (S) => !S.multiEdit && nt(S.material) && !S.materialId
        ) && jn();
      },
      { deep: !0, immediate: !0 }
    );
    let xn = null;
    return {
      // Bundled object
      inputs: {
        inputStock: ke,
        inputShapes: ce,
        inputUserGroups: Se,
        currentInputShape: yt,
        selectedSaw: ue,
        inputSaw: Je,
        materials: de
      },
      // State
      inputShapes: ce,
      inputStock: ke,
      inputUserGroups: Se,
      inputSaw: Je,
      currentInputShape: yt,
      selectedSaw: ue,
      validationIssues: te,
      isValidating: W,
      // Computed
      totalInputShapes: re,
      totalInputStock: $e,
      totalInputShapeLines: Xe,
      totalInputStockLines: We,
      hasValidationIssues: Mt,
      // Actions
      addInputShape: u,
      addInputShapes: ie,
      addInputStock: c,
      addInputUserGroup: Fe,
      executeCommit: vt,
      cloneInputShape: p,
      cloneInputStock: f,
      duplicateInputShape: v,
      duplicateInputStock: I,
      updateInputShape: k,
      updateInputStock: U,
      updateInputSaw: mt,
      removeInputShape: pe,
      removeInputStock: ne,
      reset: se,
      resetInputSaw: ze,
      clear: R,
      clearIssues: Ze,
      // Validation
      validateInputShapes: Ae,
      validateInputShapeField: y,
      validateInputStock: Ie,
      validateInputStockField: z,
      validateInputSaw: Ye,
      clearValidationIssues: O,
      // Conversion
      createShapeList: G,
      createStockList: B,
      // Import/Export/Update
      importData: $,
      exportData: P,
      updateInputs: Ke,
      importInputShapes: ot,
      importInputStock: pt,
      // Additional functions
      getShapeGrainSummary: Rt,
      updateNumberFormat: Vt,
      createTestData: kt,
      getSpecialShapeFields: At,
      // Extras Options Management
      extrasOptions: me,
      setExtrasOptionsFromPricing: wt,
      getCentralizedOptions: Nt,
      // Materials list (CLE)
      materials: de,
      addMaterial: qt,
      updateMaterial: ea,
      removeMaterial: ta,
      assignMaterialToRows: Nn,
      linkRowMaterialByName: Sn,
      generateMaterialsFromInputs: jn,
      materialFor: wn,
      materialColorHex: Kc,
      // Per-row saw resolution + job composition
      resolveSawForRow: Fn,
      rowStockType: kn,
      rowIsNesting: Lt,
      jobComposition: Tt,
      defaultImportMode: sn,
      // Show part
      showPart: (x) => {
        xn && xn(x);
      },
      registerShowPart: (x) => {
        xn = x;
      }
    };
  } catch (n) {
    throw console.error("[createInputs] Fatal error during initialization:", n), n;
  }
}
let ao = null;
function Pl(e = { numberFormat: "decimal" }) {
  try {
    return ao || (ao = ud(e)), ao;
  } catch (n) {
    throw console.error("[useInputs] FATAL ERROR in useInputs:", n), console.error("[useInputs] Error stack:", n?.stack), n;
  }
}
const Cl = {
  y1: "l1",
  y2: "l2",
  x1: "w1",
  x2: "w2"
}, cd = {
  l1: "y1",
  l2: "y2",
  w1: "x1",
  w2: "x2"
};
function wo(e = !1) {
  return {
    l1: e,
    l2: e,
    w1: e,
    w2: e
  };
}
function dd(e = !1) {
  return {
    x1: e,
    x2: e,
    y1: e,
    y2: e
  };
}
function xi(e = !1) {
  return {
    a: e,
    b: e
  };
}
function fd(e = !1) {
  return {
    sides: wo(e),
    faces: xi(e)
  };
}
function pd(e = !1) {
  return {
    x1: e,
    x2: e,
    y1: e,
    y2: e,
    a: e,
    b: e
  };
}
function md(e) {
  const n = {};
  for (const [t, a] of Object.entries(Cl))
    t in e && (n[a] = e[t]);
  return n;
}
function gd(e) {
  const n = {};
  for (const [t, a] of Object.entries(cd))
    t in e && (n[a] = e[t]);
  return n;
}
class $s {
  /**
   * Migrate a single shape from old structure to new structure
   */
  static migrateShape(n) {
    this.migrateBanding(n), this.migrateFinish(n), this.migrateStorageFormat(n);
  }
  /**
   * Migrate multiple shapes at once
   */
  static migrateShapes(n) {
    n.forEach((t) => {
      const a = Object.keys(t);
      this.migrateShape(t);
      const i = Object.keys(t);
      a.length, i.length;
    });
  }
  /**
   * Migrate old side format (x1/x2/y1/y2) to new format (l1/l2/w1/w2).
   * Direction is the canonical SideMapper map (x1→w1, y1→l1) — the legacy
   * API x-axis is the WIDTH side. (This previously inverted it to x1→l1,
   * putting banding on the wrong edge — a real bug, not just duplication.)
   */
  static migrateSideNames(n) {
    const t = {};
    for (const [a, i] of Object.entries(n)) {
      const o = Cl[a] ?? a;
      t[o] = i;
    }
    return t;
  }
  /**
   * Migrate banding from flat to nested structure
   * Also handles migration from old side names (x1/x2/y1/y2) to new names (l1/l2/w1/w2)
   */
  static migrateBanding(n) {
    const t = n.banding, a = "_banding" in n ? n._banding : void 0, i = rt(n) ? n.bandingOptions : void 0;
    if (!t && !a && !i) return !1;
    if (t && t instanceof Ia) {
      const v = t.sides;
      if (v && typeof v == "object" && ("x1" in v || "x2" in v || "y1" in v || "y2" in v)) {
        const k = this.migrateSideNames(v);
        return t.sides = k, !0;
      }
      return !1;
    }
    const o = {}, u = {}, c = { sides: {} };
    if (t && typeof t == "object") {
      const v = this.migrateSideNames(t);
      for (const [I, k] of Object.entries(v))
        Pa.includes(I) && (o[I] = k);
    }
    if (a && typeof a == "object") {
      const v = this.migrateSideNames(a);
      for (const [I, k] of Object.entries(v))
        Pa.includes(I) && (u[I] = k);
    }
    if (i && typeof i == "object") {
      i.all && (c.sides.all = i.all);
      for (const [v, I] of Object.entries(i))
        v !== "all" && Pa.includes(v) && I && (c.sides[v] = I);
    }
    const p = new Ia(Object.keys(o).length > 0 ? { sides: o } : {}), f = Object.keys(u).length > 0 ? new Ia({ sides: u }) : void 0;
    return "extras" in n && n.extras ? n.extras.banding = p : rt(n) && (n.banding = p), f && "_banding" in n && (n._banding = f), rt(n) && i && (n.bandingOptions = c), !0;
  }
  /**
   * Migrate finish from flat to nested structure
   */
  static migrateFinish(n) {
    const t = n.finish, a = "_finish" in n ? n._finish : void 0, i = rt(n) ? n.finishOptions : void 0;
    if (!t && !a && !i || t && t instanceof Ca)
      return !1;
    const o = {}, u = {}, c = { faces: {} };
    if (t && typeof t == "object")
      for (const [v, I] of Object.entries(t))
        La.includes(v) && (o[v] = I);
    if (a && typeof a == "object")
      for (const [v, I] of Object.entries(a))
        La.includes(v) && (u[v] = I);
    if (i && typeof i == "object") {
      i.all && (c.faces.all = i.all);
      for (const [v, I] of Object.entries(i))
        v !== "all" && La.includes(v) && I && (c.faces[v] = I);
    }
    const p = new Ca(Object.keys(o).length > 0 ? { faces: o } : {}), f = Object.keys(u).length > 0 ? new Ca({ faces: u }) : void 0;
    return "extras" in n && n.extras ? n.extras.finish = p : rt(n) && (n.finish = p), f && "_finish" in n && (n._finish = f), rt(n) && i && (n.finishOptions = c), !0;
  }
  /**
   * Migrate storage format: Convert boolean true to option name strings in multi-column configs
   * This handles legacy data where single-option checkboxes stored boolean true instead of the option name
   */
  static migrateStorageFormat(n) {
    let t = !1;
    const a = "extras" in n && n.extras ? n.extras : n;
    if (a.banding) {
      const i = ks("banding");
      if (i && i.labels && i.labels.length > 1)
        for (const o of Pa) {
          const u = `side.${o}`, c = po(n, "banding", u);
          if (c && typeof c == "object" && !Array.isArray(c)) {
            let p = !1;
            const f = { ...c };
            for (const v of i.labels)
              if (f[v] === !0) {
                const k = i.labels.indexOf(v);
                if (k !== -1 && i.options[k] && Array.isArray(i.options[k])) {
                  const y = i.options[k];
                  y.length === 1 && (f[v] = y[0], p = !0);
                }
              }
            p && (Ss(n, "banding", u, f), t = !0);
          }
        }
    }
    if (a.finish) {
      const i = ks("finish");
      if (i && i.labels && i.labels.length > 1)
        for (const o of La) {
          const u = `face.${o}`, c = po(n, "finish", u);
          if (c && typeof c == "object" && !Array.isArray(c)) {
            let p = !1;
            const f = { ...c };
            for (const v of i.labels)
              if (f[v] === !0) {
                const k = i.labels.indexOf(v);
                if (k !== -1 && i.options[k] && Array.isArray(i.options[k])) {
                  const y = i.options[k];
                  y.length === 1 && (f[v] = y[0], p = !0);
                }
              }
            p && (Ss(n, "finish", u, f), t = !0);
          }
        }
    }
    return t;
  }
  /**
   * Check if shape needs migration (has old structure)
   */
  static needsMigration(n) {
    const t = n.banding;
    if (t && typeof t == "object" && !(t instanceof Ia) && !("sides" in t) && !("faces" in t))
      return !0;
    if ("_banding" in n) {
      const i = n._banding;
      if (i && typeof i == "object" && !(i instanceof Ia) && !("sides" in i) && !("faces" in i))
        return !0;
    }
    const a = n.finish;
    if (a && typeof a == "object" && !(a instanceof Ca) && !("sides" in a) && !("faces" in a))
      return !0;
    if ("_finish" in n) {
      const i = n._finish;
      if (i && typeof i == "object" && !(i instanceof Ca) && !("sides" in i) && !("faces" in i))
        return !0;
    }
    return !1;
  }
  /**
   * Validate that migrated data is in correct new format
   */
  static validateMigratedShape(n) {
    try {
      const t = n.banding;
      if (t) {
        if ("faces" in t && t.faces)
          throw new Error("Banding should not have faces property");
        if ("sides" in t && t.sides) {
          const i = Object.keys(t.sides).filter((o) => !Pa.includes(o));
          if (i.length > 0)
            throw new Error(`Invalid side keys in banding: ${i.join(", ")}`);
        }
      }
      const a = n.finish;
      if (a) {
        if ("sides" in a && a.sides)
          throw new Error("Finish should not have sides property");
        if ("faces" in a && a.faces) {
          const i = Object.keys(a.faces).filter((o) => !La.includes(o));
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
  static getMigrationSummary(n) {
    const t = {
      totalShapes: n.length,
      shapesNeedingMigration: 0,
      shapesWithBanding: 0,
      shapesWithFinish: 0,
      shapesAlreadyMigrated: 0
    };
    return n.forEach((a) => {
      this.needsMigration(a) ? t.shapesNeedingMigration++ : (a.banding || a.finish) && t.shapesAlreadyMigrated++, a.banding && t.shapesWithBanding++, a.finish && t.shapesWithFinish++;
    }), t;
  }
  /**
   * Create backup of shape before migration
   */
  static createBackup(n) {
    const t = {
      banding: n.banding ? JSON.parse(JSON.stringify(n.banding)) : void 0,
      finish: n.finish ? JSON.parse(JSON.stringify(n.finish)) : void 0
    };
    return "_banding" in n && n._banding && (t._banding = JSON.parse(JSON.stringify(n._banding))), "_finish" in n && n._finish && (t._finish = JSON.parse(JSON.stringify(n._finish))), rt(n) && (n.bandingOptions && (t.bandingOptions = JSON.parse(JSON.stringify(n.bandingOptions))), n.finishOptions && (t.finishOptions = JSON.parse(JSON.stringify(n.finishOptions)))), t;
  }
  /**
   * Restore shape from backup
   */
  static restoreFromBackup(n, t) {
    "extras" in n && n.extras ? (t.banding && (n.extras.banding = t.banding), t.finish && (n.extras.finish = t.finish)) : rt(n) && (t.banding && (n.banding = t.banding), t.finish && (n.finish = t.finish)), t._banding && "_banding" in n && (n._banding = t._banding), t._finish && "_finish" in n && (n._finish = t._finish), rt(n) && (t.bandingOptions && (n.bandingOptions = t.bandingOptions), t.finishOptions && (n.finishOptions = t.finishOptions));
  }
}
function Xt(e) {
  return e === 1 ? !0 : e === 0 ? !1 : e;
}
function Tn(e) {
  if (!e) return e;
  const n = "x1" in e || "x2" in e || "y1" in e || "y2" in e, t = "l1" in e || "l2" in e || "w1" in e || "w2" in e;
  if (n && t && console.warn("Mixed side format detected in data - using old format (x/y) and ignoring new format (l/w)", e), n) {
    const i = md(e), o = {};
    return "l1" in i && (o.l1 = Xt(i.l1)), "l2" in i && (o.l2 = Xt(i.l2)), "w1" in i && (o.w1 = Xt(i.w1)), "w2" in i && (o.w2 = Xt(i.w2)), o;
  }
  const a = {};
  return "l1" in e && (a.l1 = Xt(e.l1)), "l2" in e && (a.l2 = Xt(e.l2)), "w1" in e && (a.w1 = Xt(e.w1)), "w2" in e && (a.w2 = Xt(e.w2)), Object.keys(a).length > 0 ? a : e;
}
function hd(e) {
  return !e || typeof e != "string" ? e : {
    "side.x1": "side.w1",
    "side.x2": "side.w2",
    "side.y1": "side.l1",
    "side.y2": "side.l2"
  }[e] || e;
}
function sa(e) {
  return !e || !Array.isArray(e) ? e : e.map(hd);
}
function bd(e) {
  const n = {};
  if (e.banding && typeof e.banding == "object")
    for (const [t, a] of Object.entries(e.banding))
      a === !0 || a === !1 ? n[t] = a : typeof a == "number" ? n[t] = Xt(a) : typeof a == "string" && a.length > 0 && (n[t] = a);
  if (e.bandingType && typeof e.bandingType == "object")
    for (const [t, a] of Object.entries(e.bandingType))
      if (e.banding) {
        const i = n[t];
        (i === !0 || typeof i == "string" && i.length > 0) && (typeof a == "string" && a.length > 0 ? n[t] = a : typeof a == "number" && a !== 0 && (n[t] = String(a)));
      } else
        typeof a == "string" && a.length > 0 ? n[t] = a : typeof a == "number" && a !== 0 && (n[t] = String(a));
  return Object.keys(n).length > 0 ? n : void 0;
}
function ko(e) {
  return e && gd(e);
}
function vd(e) {
  e?.type && delete e.type, yd.call(this, e), wd.call(this, e), kd.call(this, e), e.shapes && Array.isArray(e.shapes) && e.shapes.forEach((n) => So(n));
}
function yd(e) {
  if (!e?.banding || typeof e.banding != "object") return;
  const n = Object.keys(e.banding);
  if (!n.length) return;
  const t = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  n.every((a) => t.includes(a)) || (e.banding = {
    labels: Object.keys(e.banding),
    pricing: e.bandingPricing || {}
  }, e.bandingPricing && delete e.bandingPricing);
}
function wd(e) {
  if (!e?.finish || typeof e.finish != "object") return;
  const n = Object.keys(e.finish);
  if (!n.length) return;
  const t = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  n.every((a) => t.includes(a)) || (e.finish = {
    labels: Object.keys(e.finish),
    pricing: e.finishPricing || {}
  }, e.finishPricing && delete e.finishPricing);
}
function kd(e) {
  if (!e?.planing || typeof e.planing != "object") return;
  const n = Object.keys(e.planing);
  if (!n.length) return;
  const t = ["labels", "pricing", "options", "keys", "locations", "groups", "rules"];
  n.every((a) => t.includes(a)) || (e.planing = {
    labels: Object.keys(e.planing),
    pricing: e.planingPricing || {}
  }, e.planingPricing && delete e.planingPricing);
}
function So(e) {
  !e || typeof e != "object" || ($s.needsMigration(e) && $s.migrateShape(e), e._banding && delete e._banding, e._finish && delete e._finish, e._bandingType && delete e._bandingType);
}
function Ll(e) {
  if (e?.enable) return;
  e.enable = {};
  const n = {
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
  for (const t of Object.keys(n))
    if (t in e) {
      const a = n[t];
      e.enable[a.new] = a.map === "reverse" ? !e[t] : e[t], delete e[t];
    }
}
function Dv(e) {
  if (!(!e || typeof e != "object")) {
    if (vd(e), e.parts && Array.isArray(e.parts) && (e.parts = e.parts.map((n) => (n.extras?.banding?.sides && (n.extras.banding.sides = Tn(n.extras.banding.sides)), n.extras?.finish?.sides && (n.extras.finish.sides = Tn(n.extras.finish.sides)), n.extras?.planing?.sides && (n.extras.planing.sides = Tn(n.extras.planing.sides)), n))), e.stock && Array.isArray(e.stock) && (e.stock = e.stock.map((n) => n?.trim ? {
      ...n,
      trim: Tn(n.trim)
    } : n)), e.options) {
      if (Ll(e.options), e.options.bandingLocations && (e.options.bandingLocations = sa(e.options.bandingLocations)), e.options.finishLocations && (e.options.finishLocations = sa(e.options.finishLocations)), e.options.planingLocations && (e.options.planingLocations = sa(e.options.planingLocations)), e.options.extrasLocationGroups)
        for (const n of ["banding", "finish", "planing"]) {
          const t = e.options.extrasLocationGroups[n];
          t && Array.isArray(t) && t.forEach((a) => {
            a.locations && (a.locations = sa(a.locations));
          });
        }
      if (!e.saw) {
        const n = {}, t = ["bladeWidth", "cutType", "cutPreference", "guillotineOptions", "stackHeight", "stockType"];
        for (const a of t)
          a in e.options && (n[a] = e.options[a], delete e.options[a]);
        Object.keys(n).length > 0 && (console.log("[migrateLegacyData] Migrating saw properties from options to saw:", n), e.saw = n);
      }
    }
    for (const n of ["banding", "finish", "planing"])
      if (e[n]) {
        const t = e[n];
        t.locations && Array.isArray(t.locations) && (t.locations = sa(t.locations)), t.groups && Array.isArray(t.groups) && t.groups.forEach((a) => {
          a.locations && (a.locations = sa(a.locations));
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
    e.shapes && Array.isArray(e.shapes) && e.shapes.forEach((n) => So(n)), (e.l !== void 0 || e.w !== void 0 || e.banding !== void 0) && So(e);
  }
}
function Sd(e) {
  if (!e || typeof e != "object")
    return e;
  const n = { ...e };
  return n.saw && (n.saw = xd(n.saw)), Array.isArray(n.stock) && (n.stock = n.stock.map(Id)), Array.isArray(n.parts) && (n.parts = n.parts.map(Pd)), n;
}
function xd(e) {
  const n = { ...e };
  if (n.guillotineOptions && (n.guillotineOptions = { ...n.guillotineOptions }, n.guillotineOptions.strategy === "stock" && (n.guillotineOptions.strategy = "efficiency")), n.efficiencyOptions) {
    n.efficiencyOptions = { ...n.efficiencyOptions };
    const t = n.efficiencyOptions.primaryCompression;
    t === "x" ? n.efficiencyOptions.primaryCompression = "l" : t === "y" && (n.efficiencyOptions.primaryCompression = "w");
  }
  return n.bladeWidth !== void 0 && (n.bladeWidth = Number(n.bladeWidth)), n.stackHeight !== void 0 && (n.stackHeight = Number(n.stackHeight)), n.cutPreference === "" && (n.cutPreference = void 0), (n.cutPreference === null || n.cutPreference === void 0) && (n.cutType === "guillotine" || n.cutType === "beam") && (n.cutPreference = "l"), n;
}
function Id(e) {
  const n = { ...e };
  return delete n.numberFormatKeys, delete n.issues, delete n.warnings, n.trim && (n.trim = Tn(n.trim)), n.l !== void 0 && (n.l = Number(n.l)), n.w !== void 0 && (n.w = Number(n.w)), n.t !== void 0 && (n.t = Number(n.t)), n.q !== void 0 && (n.q = Number(n.q)), n.cost !== void 0 && (n.cost = Number(n.cost)), n;
}
function Pd(e) {
  const n = { ...e };
  if (delete n.numberFormatKeys, delete n.issues, delete n.warnings, n.banding || n.bandingType) {
    const t = bd(n);
    t && Object.keys(t).length > 0 && (n.extras || (n.extras = {}), n.extras.banding || (n.extras.banding = {}), n.extras.banding.sides = Tn(t)), delete n.banding, delete n.bandingType;
  }
  if (n.extras?.banding?.sides && (n.extras = { ...n.extras }, n.extras.banding = { ...n.extras.banding }, n.extras.banding.sides = Tn(n.extras.banding.sides)), n.finish && !n.extras?.finish) {
    if (n.extras || (n.extras = {}), n.extras.finish || (n.extras.finish = {}), n.finish.a !== void 0 || n.finish.b !== void 0) {
      const t = {};
      "a" in n.finish && (t.a = Xt(n.finish.a)), "b" in n.finish && (t.b = Xt(n.finish.b)), n.extras.finish.faces = t;
    } else
      n.extras.finish.sides = Tn(n.finish);
    delete n.finish;
  }
  if (n.extras?.finish?.sides && (n.extras = { ...n.extras }, n.extras.finish = { ...n.extras.finish }, n.extras.finish.sides = Tn(n.extras.finish.sides)), n.extras?.finish?.faces) {
    n.extras = { ...n.extras }, n.extras.finish = { ...n.extras.finish };
    const t = n.extras.finish.faces;
    "a" in t && (t.a = Xt(t.a)), "b" in t && (t.b = Xt(t.b));
  }
  return n.l !== void 0 && (n.l = Number(n.l)), n.w !== void 0 && (n.w = Number(n.w)), n.t !== void 0 && (n.t = Number(n.t)), n.q !== void 0 && (n.q = Number(n.q)), n;
}
function Qt(e) {
  if (!e || typeof e != "object") return e;
  if (Array.isArray(e)) return e.map(Qt);
  const n = {};
  for (const [t, a] of Object.entries(e))
    t === "__entityType" || t === "autoId" || (n[t] = Qt(a));
  return n;
}
function Ii(e) {
  if (!e || typeof e != "object") return null;
  if (Array.isArray(e)) return e.map(Ii);
  const n = {};
  for (const [t, a] of Object.entries(e))
    t === "__entityType" || t === "autoId" || t === "enabled" || t === "type" || t === "issues" || t === "warnings" || (n[t] = a && typeof a == "object" ? Ii(a) : a);
  return Object.keys(n).length > 0 ? n : null;
}
function Tl(e) {
  if (!e) return null;
  const {
    enabled: n,
    __entityType: t,
    autoId: a,
    issues: i,
    warnings: o,
    ...u
  } = e;
  return Qt(u);
}
function Cd(e) {
  return e ? typeof e == "string" ? e : e.id ? e.id : e.autoId ? e.autoId : "" : "";
}
function Ld(e) {
  return e.rot !== void 0 ? e.rot ? 1 : 0 : e.rotated !== void 0 ? e.rotated ? 1 : 0 : e.isRotated !== void 0 ? e.isRotated ? 1 : 0 : e.w > e.l ? 1 : 0;
}
const Td = {
  successMetric: "efficiency"
}, Ed = {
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
function El(e) {
  const n = {};
  for (const [t, a] of Object.entries(Ed))
    (a.surface ?? "config") === e && (n[t] = a);
  return n;
}
const Od = El("config");
function Ol(e, n) {
  const t = n.split(".");
  let a = e;
  for (const i of t) {
    if (!ya(a) || !(i in a)) return;
    a = a[i];
  }
  return a;
}
function io(e, n) {
  const t = n.split(".");
  let a = e;
  for (const i of t) {
    if (!ya(a) || !(i in a)) return !1;
    a = a[i];
  }
  return !0;
}
function Ad(e, n, t) {
  const a = n.split(".");
  let i = e;
  for (let o = 0; o < a.length - 1; o++) {
    const u = a[o];
    ya(i[u]) || (i[u] = {}), i = i[u];
  }
  i[a[a.length - 1]] = t;
}
function Al(e, n) {
  const t = n.split(".");
  let a = e;
  for (let i = 0; i < t.length - 1; i++) {
    const o = t[i];
    if (!ya(a[o])) return;
    a = a[o];
  }
  delete a[t[t.length - 1]];
  for (let i = t.length - 2; i >= 0; i--) {
    const o = t.slice(0, i + 1).join("."), u = Ol(e, o);
    ya(u) && Object.keys(u).length === 0 && Al(e, o);
  }
}
function Fd(e, n = Od) {
  if (!ya(e)) return e;
  const t = Object.keys(n);
  if (t.length === 0 || !t.some((i) => io(e, i))) return e;
  const a = structuredClone(e);
  for (const i of t) {
    if (!io(a, i)) continue;
    const { to: o, transform: u } = n[i], c = Ol(a, i);
    Al(a, i), io(a, o) || Ad(a, o, u ? u(c) : c);
  }
  return a;
}
function ya(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
E({
  // Context - using z.any() for complex external types
  job: Le().nullable().default(null).describe("BullMQ Job instance"),
  // Type: Job<any, any, string> | null
  socketId: l().nullable().default(null).describe("Socket.io connection ID"),
  user: Le().nullable().default(null).describe("User instance"),
  // Type: IUser | null
  config: Le().optional().describe("Configuration object"),
  // Type: Config (optional: a bare z.any() key is REQUIRED since Zod 4.4)
  api: Y().nullable().default(null).describe("API mode flag"),
  app: Y().nullable().default(null).describe("App mode flag"),
  // Core data lists
  saw: Ao("Saw").describe("Saw configuration"),
  stockList: St("Stock").default([]).describe("List of stock materials"),
  shapeList: Hi(["Shape", "Group"]).default([]).describe("List of shapes and groups"),
  groupList: St("Group").default([]).describe("Temporary groups (strip/segment) created during optimization"),
  userGroups: St("Group").default([]).describe("User-defined groups"),
  // Derived lists
  uniqueStock: St("Stock").default([]).describe("Unique stock by parent"),
  uniqueShapes: Hi(["Shape", "Group"]).default([]).describe("Unique shapes without duplicates"),
  unusableShapes: Hi(["Shape", "Group"]).default([]).describe("Shapes that cannot be placed"),
  // Stock type
  stockType: ju,
  // Results storage
  cutList: St("Cut").default([]).describe("List of cuts to make"),
  segmentList: St("Segment").default([]).describe("List of segments"),
  offcuts: St("Offcut").default([]).describe("Offcut pieces"),
  placementPositions: St("Point").default([]).describe("Placement positions"),
  // Configuration
  useInventory: Y().default(!1).describe("Use inventory system"),
  successMetric: l().default(Td.successMetric).describe("Metric for optimization success"),
  enableEvo: Y().default(!0).describe("Enable evolutionary algorithm"),
  weighting: xe(l(), Le()).default({}).describe("Weighting configuration"),
  // Results
  bestResult: Le().nullable().default(null).describe("Best optimization result"),
  bestPartialResult: Le().nullable().default(null).describe("Best partial result"),
  // Counters
  counters: E({
    placement: m().default(0),
    group: m().default(0)
  }).default({ placement: 0, group: 0 }).describe("Operation counters"),
  // Flags
  runningEvo: Y().default(!1).describe("Currently running evolution"),
  evolutionVisData: K(xe(l(), Cc())).default([]).describe("Evolution visualization data"),
  final: Y().default(!1).describe("Final run flag"),
  // Spacing flags
  hasMinSpacing: Y().default(!1).describe("Has minimum spacing requirement")
});
const Nd = Ge(["decimal", "fraction"]), oo = E({
  sku: xe(l(), l()).optional(),
  name: xe(l(), l()).optional()
}), Do = E({
  banding: oo.optional(),
  finish: oo.optional(),
  planing: oo.optional()
}), Fl = fn.extend({
  autoId: l().optional(),
  __entityType: l().optional()
}), Nl = Fl.extend({ id: l().min(1) }), Md = je([
  Fl,
  K(Nl).min(1)
]), _d = E({
  id: l().optional(),
  // defaults to `name`
  name: l().min(1),
  type: Ge(["sheet", "linear", "roll"]).default("sheet"),
  sawId: l().optional(),
  saw: fn.optional(),
  thicknesses: K(m().positive()).optional(),
  grain: Ei.optional()
}), Dd = E({
  job: Le().optional(),
  // Type: Job from BullMQ
  // Input data (will be converted to runtime classes in worker)
  // Extend with autoId/entityType so they survive Zod validation for worker reconstruction
  inputSaw: Md,
  inputShapes: K(Yn.extend({ autoId: l().optional(), __entityType: l().optional() })),
  inputStock: K(En.extend({ autoId: l().optional(), __entityType: l().optional() })),
  inputUserGroups: K(fl.extend({ autoId: l().optional(), __entityType: l().optional() })).optional(),
  /**
   * Canonical identified-saw array (post-normalisation). Callers may send it explicitly
   * alongside a single `inputSaw`, or send `inputSaw` AS an array and let
   * `normaliseSawInput` populate this. Absent on single-saw jobs — never added for them,
   * so legacy payloads stay byte-identical (the worker's cache hash depends on this).
   */
  inputSaws: K(Nl).optional(),
  /** Materials with saw associations — the grouping the worker partitions a mixed job by. */
  inputMaterials: K(_d).optional(),
  // Number format for conversion
  numberFormat: Nd.optional(),
  // Algorithm configuration
  enableEvo: Y().default(!0),
  weighting: Le().optional(),
  successMetric: l().optional(),
  useInventory: Y().default(!1),
  // Context
  socketId: l().optional(),
  user: Le().optional(),
  // IUser type
  // Application flags
  widget: Y().optional(),
  api: Y().optional(),
  app: Y().optional(),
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
  extrasOptions: E({
    banding: E({
      options: E({
        sides: xe(l(), K(l())).optional()
      }).optional()
    }).optional(),
    finish: E({
      options: E({
        faces: xe(l(), K(l())).optional()
      }).optional()
    }).optional(),
    planing: E({
      options: E({
        sides: xe(l(), K(l())).optional(),
        faces: xe(l(), K(l())).optional()
      }).optional()
    }).optional()
  }).optional(),
  // Extras display-value resolution for the cutlist CSV (internal-only;
  // SKU → name → tuple). Storefront-supplied; never on the public /v3 API.
  extrasResolution: Do.optional(),
  // API specific
  config: Le().optional(),
  v: m().optional(),
  // API version
  webhook: l().optional(),
  /**
   * Job-level label-printer fields — the socket wire's equivalent of the V3
   * request's top-level `labels` (the embedded calculator sends it from
   * `options.labels`). Part-level labels travel inside `inputShapes`; this
   * carries the job-level ones (today `customer` → PTX JOBS.CUSTOMER) to the
   * worker, which reads `data.labels` onto the job result. Without the
   * declaration zod strips the key and a storefront job could never set it.
   */
  labels: Oo.optional(),
  // Named optimisation MODEL (the solver approach). One naming convention — only the canonical ids
  // below are accepted (no aliases); the server maps the value to a config bundle. Canonical ids:
  // 'rectangle-guillotine-fast' (default) and the Max tiers 'rectangle-guillotine-max-1|2|3'.
  // NOTE: the Max tiers are currently BEAM-ONLY — a Max request on a non-beam saw (or a beam saw
  // without a recognised profile) is downgraded to Fast (see server/optimiser/models.ts
  // selectAlgorithm / maxModelBlockReason).
  model: l().optional().describe(
    "Optimisation model. Canonical ids only (no aliases): 'rectangle-guillotine-fast' (default) | 'rectangle-guillotine-max-1' | 'rectangle-guillotine-max-2' | 'rectangle-guillotine-max-3'. The Max tiers are currently BEAM-only and require a recognised beam saw profile; otherwise the job runs Fast. Unknown/absent → Fast."
  ),
  // Admin-only per-request config override (algolab smoke-testing from the UI). Carries experimental
  // flags / guillotine overrides for ONE calc; the server applies it ONLY when the requesting user is
  // an admin (server/workers/bull-process.ts), so a non-admin payload is ignored. Mirrors the
  // __configOverrides the batch-run/run-single tools use.
  __configOverrides: E({
    experimental: xe(l(), Zt()).optional(),
    guillotine: xe(l(), Zt()).optional()
  }).passthrough().optional(),
  //source
  sourceVersion: l().nullish(),
  source: l().optional()
});
E({
  job: Le().optional(),
  // Type: Job from BullMQ
  saw: Le().optional(),
  // Runtime Saw instance (optional: a bare z.any() key is REQUIRED since Zod 4.4)
  shapeList: K(Le()),
  // Runtime Shape instances
  stockList: K(Le()),
  // Runtime Stock instances
  userGroups: K(Le()).optional(),
  // Runtime Group instances
  enableEvo: Y(),
  weighting: Le().optional(),
  successMetric: l().optional(),
  useInventory: Y(),
  socketId: l().optional(),
  user: Le().optional(),
  widget: Y().optional(),
  api: Y().optional(),
  app: Y().optional(),
  domain: l().optional(),
  config: Le().optional(),
  v: m().optional(),
  webhook: l().optional()
});
const $d = E({
  id: l(),
  count: m(),
  name: l(),
  l: m(),
  w: m(),
  t: m(),
  material: l()
}), $o = E({
  inputStock: K(En),
  inputShapes: K(Yn),
  inputSaw: fn,
  inputUserGroups: K(fl),
  // CLE materials list (project-scoped). Optional for back-compat with projects saved
  // before the materials feature — reverse-engineered from stock/parts on load if absent.
  materials: K(fa).optional(),
  // Centralized extras options for UI dropdowns
  extrasOptions: E({
    banding: E({
      options: K(l())
    }).optional(),
    finish: E({
      options: K(l())
    }).optional(),
    planing: E({
      options: K(l())
    }).optional()
  }).optional()
}).optional(), Ml = E({
  // Banding metrics
  bandingLengthByType: xe(l(), m()).default({}),
  // Finish metrics (by face)
  finishAreaByType: xe(l(), m()).default({}),
  // Planing metrics (by type)
  planingAreaByType: xe(l(), m()).default({}),
  // Material summary with nested structure
  materialSummary: xe(
    l(),
    // material name
    xe(
      l(),
      // thickness
      E({
        used: m(),
        stacks: m(),
        bandingLengthByType: xe(l(), m())
      })
    )
  ).default({}),
  // Tallies
  usedStockTally: xe(l(), m()).default({}),
  addedPartTally: xe(l(), m()).default({}),
  // Cost metrics
  stockAreaCost: m().default(0),
  totalStockCost: m().default(0),
  // Machining metrics
  hasMachining: Y().default(!1),
  numHoles: m().default(0),
  numCorners: m().default(0),
  // Efficiency metrics
  totalBandingLength: m().default(0),
  totalFinishArea: m().default(0),
  totalPlaningArea: m().default(0),
  totalEfficiency: m().default(0),
  // Cutting metrics
  totalCutLength: m().default(0),
  totalStackedCutLength: m().default(0),
  totalCuts: m().default(0),
  totalStackedCuts: m().default(0),
  // Area metrics
  totalStockArea: m().default(0),
  totalStockUsedArea: m().default(0),
  totalStockUnusedArea: m().default(0),
  totalPartArea: m().optional(),
  // Legacy name
  totalPartsArea: m().default(0),
  totalUnusedPartsArea: m().default(0),
  totalOffcutsArea: m().default(0),
  totalOffcuts: m().default(0),
  totalBladeArea: m().default(0),
  totalTrimArea: m().default(0),
  // Additional metrics
  totalPartsProduced: m().optional(),
  totalUsedStock: m().optional(),
  totalRollLength: m().optional(),
  totalStockWeight: m().optional(),
  totalPartWeight: m().optional()
}), Ra = Ml.extend({
  bandingLengthByType: xe(l(), m()).default({}),
  // Authoritative "parts left out of the layout" list (superset of the top-level
  // unusableParts). Empty ⇒ every requested part placed. See unplacedShapeTallySchema.
  unplacedParts: K($d).default([]).describe('Every part not placed in the returned layout (attempted-but-unfitted PLUS the up-front-unusable parts). Authoritative completeness list — empty means all parts placed. Do not use the top-level unusableParts alone for completeness; it is only the "can never fit" subset.'),
  // Ecommerce pricing - calculated client-side
  offcutCost: m().optional()
}), Rd = E({
  // Core optimization results
  stockList: St("Stock"),
  shapeList: St("Shape"),
  cutList: St("Cut").optional(),
  segmentList: St("Segment").optional(),
  offcuts: St("Offcut").optional(),
  saw: Ao("Saw"),
  unusableShapes: St("Shape").optional(),
  unavailableStock: St("Stock").optional(),
  evolutionVisData: K(E({})).optional(),
  performance: l().optional(),
  algoMs: m().optional(),
  /** Named optimisation MODEL that actually produced this result (canonical id from
   *  composeModelSelection, e.g. `rectangle-guillotine-fast` / `…-max-1`). Recorded for
   *  telemetry — "which algorithm ran" + its speed (algoMs) on real jobs. */
  model: l().optional(),
  /** The model the CALLER asked for, before any gate downgraded it (`model` above is the
   *  post-downgrade id). Null when nothing was requested. */
  modelRequested: l().nullable().optional(),
  /** Set only when a requested model was NOT honoured — e.g. a Max tier refused because the saw
   *  carries no recognised beam profile. Without this a downgraded job is indistinguishable from
   *  one that never asked for Max, and the customer is never told they got Fast. */
  modelDowngrade: E({
    from: l(),
    to: l(),
    reason: l()
  }).optional(),
  /** Deterministic, machine-independent work count (placement-scoring evals) — the
   *  algorithm-lab gates regressions on this instead of wall-clock `algoMs`. */
  algoComplexity: m().optional(),
  // Per-stage timings for benchmark/debugging. Populated by the optimiser pipeline
  // and surfaced in the benchmark report as a stacked bar chart next to layouts.
  phaseTimings: K(E({ phase: l(), ms: m() })).optional(),
  /** One record per GDRR search this job ran (flex runs the pipeline per cut direction, so a
   *  job can have several). `stopReason` is the load-invariance observable: anything other
   *  than `deadline` means an iteration/state bound fixed the answer, so the same inputs
   *  reproduce it on any machine. `deadline` means the wall clock truncated the search and
   *  this board count depends on how busy the box was. */
  gdrrRuns: K(E({
    parts: m(),
    seedBoards: m(),
    planBoards: m().nullable().optional(),
    iterations: m(),
    ms: m(),
    stopReason: l().optional(),
    budgetMs: m().optional(),
    iterCap: m().optional(),
    oracleCalls: m().optional(),
    oracleMs: m().optional(),
    /** RM-268 — served runs with the rescue futility cap armed: refused rescue calls, and
     *  whether the streak cap stopped the rescues for the rest of the run. */
    oracleRefusals: m().optional(),
    oracleFutile: Y().optional()
  })).optional(),
  apiVersion: m().optional(),
  // Renamed from 'v'
  metadata: Ra.optional(),
  time: m().optional(),
  // billedMs — what the customer is charged for
  // CNC cutting plans per stock (keyed by stock autoId)
  cuttingPlans: xe(l(), Le()).optional(),
  // Saw-profile constraint violations — populated when the caller passes
  // `sawProfileId` in RuntimeCalculationData. Each entry describes a way
  // the produced layout cannot be faithfully emitted to the declared saw.
  // REPORT-ONLY today; downstream code can choose to refuse emission or
  // fall back to a different saw / format.
  sawViolations: K(E({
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
  mixed: Y().optional(),
  groups: K(E({
    key: l(),
    label: l(),
    materialId: l().optional(),
    sawId: l().optional(),
    taxonomy: l(),
    model: l().optional(),
    algoMs: m().optional(),
    stockAutoIds: K(l()).optional()
  })).optional(),
  // Optional input data for debugging/API reporting
  inputs: $o
});
E({
  // Job execution metadata
  success: Y(),
  socketId: l().nullable().default(null),
  userId: l(),
  api: Y(),
  app: Y(),
  widget: Y().optional(),
  // Billed per compute-millisecond (a CLE calc by an API subscriber). Distinct from `api`
  // and `widget`, which carry their own semantics — see Optimiser.zod.ts::calculationDataSchema.
  metered: Y().optional(),
  // Raw request origin ('web' | 'checkout' | 'app' | …) — kept so telemetry can
  // distinguish web-app calcs from external-API calls (both have api=true).
  source: l().optional(),
  cached: Y().optional(),
  hash: l().optional(),
  webhook: l().optional(),
  config: Le().optional(),
  error: l().optional(),
  jobId: m().optional(),
  // Job-level label-printer fields (mirrors V3 request top-level `labels`).
  // Persisted so the export step (post-processor emit) can thread values
  // like JOBS.CUSTOMER into the PTX output without re-loading the request.
  labels: E({
    customer: l().max(100).optional()
  }).optional(),
  // Per-type SKU/name maps to resolve operator-meaningful cutlist labels at
  // export (internal-only; see optimiser.zod extrasResolutionSchema).
  extrasResolution: Do.optional(),
  // Input data
  inputs: $o,
  // The actual optimization results
  optimisation: Rd
});
E({
  // Database metadata
  jobId: m().optional(),
  // Job execution data
  success: Y(),
  socketId: l().nullable().default(null),
  userId: l(),
  api: Y(),
  app: Y(),
  widget: Y().optional(),
  // Billed per compute-millisecond (a CLE calc by an API subscriber). Distinct from `api`
  // and `widget`, which carry their own semantics — see Optimiser.zod.ts::calculationDataSchema.
  metered: Y().optional(),
  // Raw request origin (see `jobResultSchema.source`).
  source: l().optional(),
  cached: Y().optional(),
  hash: l().optional(),
  webhook: l().optional(),
  config: Le().optional(),
  error: l().optional(),
  // Job-level label-printer fields (see `jobResultSchema.labels`).
  labels: E({
    customer: l().max(100).optional()
  }).optional(),
  // Extras display-value resolution maps (see `jobResultSchema.extrasResolution`).
  extrasResolution: Do.optional(),
  // Optimization results (flattened from optimization object)
  stockList: St("Stock"),
  shapeList: St("Shape"),
  cutList: St("Cut").optional(),
  segmentList: St("Segment").optional(),
  offcuts: St("Offcut").optional(),
  saw: Ao("Saw"),
  unusableShapes: St("Shape").optional(),
  unavailableStock: St("Stock").optional(),
  performance: l().optional(),
  algoMs: m().optional(),
  /** Named optimisation MODEL that produced this result (see optimisationOutputSchema.model) —
   *  flattened here so the telemetry performance query can group jobs by algorithm. */
  model: l().optional(),
  /** Deterministic, machine-independent work count (placement-scoring evals) — the
   *  algorithm-lab gates regressions on this instead of wall-clock `algoMs`. */
  algoComplexity: m().optional(),
  metadata: Ra.optional(),
  apiVersion: m().optional(),
  time: m().optional(),
  // billedMs — what the customer is charged for
  // CNC cutting plans per stock (keyed by stock autoId)
  cuttingPlans: xe(l(), Le()).optional(),
  /** Mixed-job markers (see optimisationOutputSchema) — absent on single-group jobs. */
  mixed: Y().optional(),
  groups: K(Le()).optional(),
  // Input data
  inputs: $o,
  // Computed fields for easier querying/display
  numParts: m().optional(),
  numStock: m().optional(),
  workerName: l().optional(),
  queueName: l().optional()
});
E({
  id: l().optional(),
  name: l().optional(),
  l: m(),
  w: m(),
  t: m().nullable().optional(),
  material: l().optional(),
  q: m().optional(),
  orientationLock: je([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // Basic extras for display
  banding: Le().optional(),
  finish: Le().optional(),
  planing: Le().optional()
});
const Vd = E({
  issues: K(l()),
  id: l(),
  duplicate: Y(),
  name: l(),
  added: Y(),
  x: m(),
  y: m(),
  l: m(),
  w: m(),
  t: m(),
  q: m().optional(),
  // Add quantity for checkout compatibility
  orientationLock: je([
    ut(""),
    ut("l"),
    ut("w")
  ]),
  trim: E({
    l1: m(),
    l2: m(),
    w1: m(),
    w2: m()
  }),
  material: l(),
  // `.optional()`: a bare z.any() key is REQUIRED since Zod 4.4; these may be absent.
  banding: Le().optional(),
  // Using any for now, could use bandingPropertiesSchema
  bandingType: Le().optional(),
  // Legacy field
  finish: Le().optional(),
  // Using any for now, could use finishPropertiesSchema
  stock: E({ id: l() }),
  rot: Y(),
  notes: l(),
  customData: xe(l(), je([l(), m(), Y()]))
});
E({
  issues: K(l()),
  id: l(),
  duplicate: Y().optional(),
  name: l(),
  l: m(),
  w: m(),
  t: m().nullable(),
  material: l(),
  cost: m(),
  used: Y(),
  grain: je([
    ut(""),
    ut("l"),
    ut("w"),
    Lc()
  ]).nullable(),
  trim: E({
    l1: m(),
    l2: m(),
    w1: m(),
    w2: m()
  }),
  parts: K(Vd),
  efficiency: m(),
  notes: l().optional(),
  // Legacy V1 fields
  blade: E({
    width: m()
  }).optional(),
  cutPreference: je([
    ut("l"),
    ut("w")
  ]).optional(),
  // Analysis data
  analysis: E({
    partArea: m(),
    totalParts: m(),
    areaEfficiency: m(),
    cutLength: m(),
    bandingLength: m(),
    numberOfCuts: m(),
    rollLength: m().optional()
  }).optional(),
  // Stack info
  stack: Le().optional(),
  // Stock quantity for checkout compatibility
  q: m().optional()
});
const _l = fn.extend({
  id: l().min(1).describe("Identifier materials reference via sawId. The FIRST element of the saw array is the job's default saw")
}), qd = je([
  fn,
  K(_l).min(1)
]), Dl = E({
  id: l().optional().describe("Material identifier stock/parts reference via their materialId. Defaults to `name`"),
  name: l().min(1).describe("Material name. Stock/parts without a materialId attach by matching their `material` (and thickness, when `thicknesses` is set)"),
  type: Ge(["sheet", "linear", "roll"]).default("sheet").describe("Stock type of this material — must equal the associated saw's stockType"),
  sawId: l().optional().describe("Reference to an identified saw in the `saw` array. Mutually exclusive with inline `saw`; when neither is set the material runs on the job's default saw"),
  saw: fn.optional().describe("Inline saw for this material (hoisted to an identified saw with id = material id). Mutually exclusive with `sawId`"),
  thicknesses: K(m().positive()).optional().describe("Thicknesses this material is available in — used for name-based association"),
  grain: Ei.optional().describe("Grain direction of the material")
});
E({
  // Job metadata
  jobId: m().describe("Job identifier"),
  calcTime: m().optional().describe("Calculation time in milliseconds"),
  // Input configuration (preserved)
  saw: fn.describe("Saw configuration used. On a mixed (multi-saw) job this is the job's DEFAULT saw — attribute each stock via its sawId and the `saws` echo"),
  // Mixed-job echoes — present ONLY on mixed jobs (single-saw responses are byte-identical)
  saws: K(_l).optional().describe("The identified saws a mixed job ran with (the request's saw array plus any hoisted inline material saws). Present only on mixed jobs"),
  materials: K(Dl).optional().describe("The materials a mixed job was partitioned by. Present only on mixed jobs"),
  // Result data (internal format - l1/l2/w1/w2)
  // Using actual schemas to strip internal-only fields
  stock: K(Gu.extend({
    sawId: l().optional().describe("Id of the saw this stock was optimised on (mixed jobs only — see `saws`)"),
    materialId: l().optional().describe("Id of the material this stock belongs to (mixed jobs only — see `materials`)")
  })).describe("Stock items"),
  parts: K(xs).describe("Parts with coordinates and properties"),
  cuts: K(Hu).optional().describe("Cut instructions"),
  offcuts: K(Ku).optional().describe("Remaining offcut pieces"),
  unusableParts: K(xs).optional().describe('Parts rejected before optimisation because no available stock can ever hold them (too large for every stock size, or no matching material/thickness). The "can never fit" subset only — NOT a completeness signal. For "did every part place?" use metadata.unplacedParts (which also contains these) or compare placed vs. requested counts.'),
  // Complete metadata (ALL internal analysis fields)
  metadata: Ml.describe("Complete analysis and metrics")
});
E({
  saw: qd.describe("Saw configuration — a single saw (every stock cut on it; today's behaviour, unchanged) OR a non-empty ARRAY of identified saws for a mixed job. Array form: the FIRST element is the job's default saw; materials bind stock/parts to the others via sawId"),
  stock: K(En).describe("Stock items"),
  parts: K(Yn).describe("Parts to cut"),
  // Mixed jobs: materials with saw associations. Stock/parts attach to a material via
  // their existing `materialId` (or by material name + thickness); each material's group
  // is optimised on its associated saw. Absent → the whole job runs on `saw` (legacy).
  materials: K(Dl).optional().describe("Materials with saw associations — the groups a MIXED job is partitioned and optimised by. Stock/parts attach to a material via their materialId (or by material name + thickness). Each material runs on its sawId / inline saw, or on the job's default saw when neither is set"),
  groups: K(zu).optional().describe("User-defined part groups with XY positions"),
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
  labels: Oo.describe("Job-level fields fed to the saw label printer. `customer` is printed as PTX JOBS.CUSTOMER.").optional()
});
E({
  error: l().describe("Error message"),
  details: Zt().optional().describe("Detailed error information (Zod validation errors, etc.)"),
  version: ut("V3").describe("API version"),
  help: l().optional().describe("Helpful migration guidance"),
  example: Zt().optional().describe("Example of correct format"),
  docs: l().url().optional().describe("Link to V3 documentation")
});
function Bd(e) {
  if (!e) return null;
  const {
    fitsAll: n,
    fitsAny: t,
    largestShape: a,
    smallestShape: i,
    ...o
  } = e;
  return Qt(o);
}
function Ud(e, n) {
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
    trim: Qt(e.trim),
    cost: e.cost ?? 0,
    notes: e.notes ?? "",
    code: e.code,
    analysis: Bd(e.analysis),
    stack: e.stack?.number ?? 1,
    customData: Qt(e.customData),
    // Mixed-job attribution — see the `saws` / `materials` echoes on the response
    ...n?.sawId ? { sawId: n.sawId } : {},
    ...n?.materialId ? { materialId: n.materialId } : {}
  } : null;
}
function jd(e, n) {
  if (!e) return null;
  let t = null;
  const a = Cd(e.stock);
  if (a && n) {
    const o = n.get(a);
    o && (t = { ...o });
  } else a && (t = { id: a });
  const i = {
    id: e.id,
    name: e.name,
    l: e.l,
    w: e.w,
    t: e.t,
    material: e.material ?? "",
    x: e.x,
    y: e.y,
    rot: Ld(e),
    added: e.added ?? !1,
    notes: e.notes ?? "",
    code: e.code,
    stock: t,
    trim: Qt(e.trim),
    extras: Ii(e.extras),
    customData: Qt(e.customData)
  };
  return e.machining && (i.machining = Tl(e.machining)), i;
}
function Gd(e) {
  if (!e) return null;
  const n = {
    id: e.id,
    name: e.name,
    l: e.l,
    w: e.w,
    t: e.t,
    material: e.material ?? "",
    notes: e.notes ?? "",
    trim: Qt(e.trim),
    extras: Ii(e.extras),
    customData: Qt(e.customData)
  };
  return e.machining && (n.machining = Tl(e.machining)), e.issues && Array.isArray(e.issues) && e.issues.length > 0 ? n.issues = e.issues.map((t) => ({
    message: wi(t.message) || t.message,
    type: t.type,
    category: t.category,
    field: t.field
  })) : n.issues = [], n;
}
function Wd(e) {
  return e ? {
    x1: e.x1,
    x2: e.x2,
    y1: e.y1,
    y2: e.y2,
    dimension: e.dimension,
    position: e.position,
    isTrim: e.isTrim ?? !1,
    order: e.order ?? null,
    stock: e.stock ? { id: e.stock.id || e.stock.autoId } : null
  } : null;
}
function Kd(e) {
  return e ? {
    id: e.id,
    l: e.l,
    w: e.w,
    t: e.t,
    x: e.x,
    y: e.y,
    q: e.q ?? 1,
    material: e.material,
    grain: e.grain ?? null,
    stock: e.stock ? { id: e.stock.id || e.stock.autoId } : null
  } : null;
}
function $l(e, n) {
  const t = new Set(e.stockAutoIds ?? []);
  return n.find((i) => i.saw && (t.has(i.autoId) || t.has(i.id)))?.saw;
}
function Hd(e, n) {
  const t = [], a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (!i.sawId || a.has(i.sawId)) continue;
    const o = $l(i, n);
    o && (a.add(i.sawId), t.push({ ...Qt(o), id: i.sawId }));
  }
  return t;
}
function zd(e, n) {
  const t = [], a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (!i.materialId || a.has(i.materialId)) continue;
    a.add(i.materialId);
    const o = $l(i, n);
    t.push({
      id: i.materialId,
      name: i.label || i.materialId,
      type: o?.stockType ?? "sheet",
      ...i.sawId ? { sawId: i.sawId } : {}
    });
  }
  return t;
}
function Xd(e) {
  const n = e.stockList || e.stock || [], t = /* @__PURE__ */ new Map();
  for (const I of n) {
    const k = { id: I.id || "" };
    I.code && (k.code = I.code), I.id && t.set(I.id, k), I.autoId && I.autoId !== I.id && t.set(I.autoId, k);
  }
  const a = e.mixed && Array.isArray(e.groups) ? e.groups : [], i = /* @__PURE__ */ new Map();
  for (const I of a)
    for (const k of I.stockAutoIds ?? []) i.set(k, I);
  const o = n.map((I) => Ud(I, i.get(I.autoId) ?? i.get(I.id))), u = (e.shapeList || e.parts || []).map((I) => jd(I, t)), c = (e.unusableShapes || []).map(Gd), p = (e.cutList || e.cuts || []).map(Wd), f = (e.offcuts || []).map(Kd), v = {
    jobId: e.jobId,
    // Billed compute ms (`time` on the stored result); raw algorithm ms covers
    // results saved before a billed value was recorded.
    calcTime: e.time ?? e.algoMs,
    saw: Qt(e.saw),
    stock: o,
    parts: u,
    cuts: p,
    offcuts: f,
    unusableParts: c,
    metadata: Qt(e.metadata)
  };
  if (a.length) {
    const I = Hd(a, n);
    I.length && (v.saws = I);
    const k = zd(a, n);
    k.length && (v.materials = k);
  }
  return v;
}
const Zd = Wu.pick({ x: !0, y: !0, diameter: !0, depth: !0, face: !0, type: !0 }).describe("A hole to drill. Every measurement is in the response's `units`, not necessarily mm"), Jd = E({
  name: l().describe("Part name, from the model where it had one"),
  l: m().describe("Length — the long side"),
  w: m().describe("Width — the short side"),
  t: m().describe("Thickness"),
  q: m().int().describe("Quantity. Above 1 when identical copies were merged into one row"),
  material: l().describe("Material name read from the model, or empty when the file carried none"),
  outline: K(E({ x: m(), y: m() })).optional().describe("Closed polygon outline. Present for shaped parts; feed it to a nesting model"),
  holes: K(K(E({ x: m(), y: m() }))).optional().describe("Inner rings that are SHAPE — slots, cut-outs — in the outline's own frame. Round ones are drilling and come back in `machining.holes` instead, never in both"),
  machining: E({
    holes: K(Zd).describe("Array of holes")
  }).optional().describe("Machining read off the model, in `/v3/calculate`'s `machining` shape"),
  role: Ge(["rect", "nesting", "fixture"]).describe("What the part is FOR: a plain rectangle, a shape worth nesting, or a fitting that was never cut from sheet. Ignored by /v3/calculate")
}), Yd = E({
  code: l().describe("Stable machine-readable code, e.g. `open-mesh`, `fixture-detected`, `parts-overlap`"),
  severity: Ge(["info", "warning", "error"]).describe("How much it matters. `error` means the part cannot be cut as measured"),
  message: l().describe("Human-readable explanation"),
  partIndex: m().int().optional().describe("Index into `parts`. Absent for advice about the file as a whole"),
  otherPartIndex: m().int().optional().describe("The second part, for advice about a PAIR (overlaps)"),
  penetrationFraction: m().optional().describe("How deeply two parts overlap, as a fraction of the smaller part's smallest dimension"),
  wastePct: m().optional().describe("Fraction of the bounding rectangle that is waste, 0..1 — what nesting this part would save"),
  confidence: m().optional().describe("How sure the role verdict was, 0..1")
});
E({
  version: ut("3"),
  model: E({
    format: l().nullable().describe("Detected format: obj, stl, ply, gltf, 3mf, dae or step"),
    units: l().describe("The unit every number in this response is in"),
    sourceUnits: l().describe("The unit the geometry was read as — the `sourceUnits` you sent, else the unit the file declared, else `units`"),
    declaredUnits: l().nullable().describe("The unit the FILE itself declared, where the format carries one (3MF, Collada, STEP). Null otherwise"),
    suggestedUnits: l().optional().describe("A different `sourceUnits` that would make the model plausible against the `bladeWidth` you supplied. Only ever present when you supplied one"),
    stats: E({
      parts: m().int().describe("Rows in `parts`"),
      rectangular: m().int(),
      irregular: m().int(),
      unrecognised: m().int(),
      fixtures: m().int().describe("Parts judged to be fittings rather than sheet goods"),
      merged: m().int().describe("Identical parts collapsed into a quantity"),
      triangles: m().int(),
      components: m().int().describe("Separate solids found in the file"),
      debris: m().int().describe("Fragments too small to be parts, ignored"),
      modelDiagonal: m().describe("Bounding-box diagonal of the whole model, in `units`"),
      modelSize: E({ x: m(), y: m(), z: m() })
    })
  }),
  parts: K(Jd),
  advice: K(Yd),
  warnings: K(l()).describe("Notes from the file reader itself, e.g. that an STL carries no part names")
});
const Da = { minEdgeLength: 140, minPanelDepth: 70 };
function Qd(e, n, t, a, i = Da) {
  const { minEdgeLength: o, minPanelDepth: u } = i, c = (he) => ({ allowed: !1, reason: he, recut: !1, cutLength: e, cutWidth: n, finalLength: e, finalWidth: n, sequence: [] });
  if (t === 2 && n < u)
    return c(`Both long sides requested but the short side is permanently under ${u}mm.`);
  if (a === 2 && e < u)
    return c(`Both short sides requested but the long side is permanently under ${u}mm.`);
  if (t === 2 && a === 2 && e < o && n < o)
    return c(`All four sides requested but both dimensions are under ${o}mm — no valid cutting order exists.`);
  const p = t > 0 ? o : a > 0 ? u : 0, f = a > 0 ? o : t > 0 ? u : 0, v = e < p, I = n < f;
  if (!v && !I)
    return { allowed: !0, recut: !1, cutLength: e, cutWidth: n, finalLength: e, finalWidth: n, sequence: [{ step: "band", edges: "all" }] };
  const k = v ? p : e, y = I ? f : n, U = [];
  v && U.push(`L${e}`), I && U.push(`W${n}`);
  const z = `**RC ${U.join(" ")}**`, ye = t === 2 && I, pe = a === 2 && v, ne = [{ step: "cutBlank", length: k, width: y }];
  return a > 0 && !pe && ne.push({ step: "band", edges: "width" }), t > 0 && !ye && ne.push({ step: "band", edges: "length" }), ye ? (ne.push({ step: "recut", dimension: "width", to: n }), ne.push({ step: "band", edges: "length" }), v && ne.push({ step: "recut", dimension: "length", to: e })) : pe ? (ne.push({ step: "recut", dimension: "length", to: e }), ne.push({ step: "band", edges: "width" }), I && ne.push({ step: "recut", dimension: "width", to: n })) : (I && ne.push({ step: "recut", dimension: "width", to: n }), v && ne.push({ step: "recut", dimension: "length", to: e })), { allowed: !0, recut: !0, cutLength: k, cutWidth: y, finalLength: e, finalWidth: n, tag: z, sequence: ne };
}
const li = (e) => e != null && e !== !1 && e !== "";
function xo(e, n = Da) {
  const t = Number(e.l) || 0, a = Number(e.w) || 0, i = e.extras?.banding?.sides ?? {}, o = (li(i.l1) ? 1 : 0) + (li(i.l2) ? 1 : 0), u = (li(i.w1) ? 1 : 0) + (li(i.w2) ? 1 : 0);
  return Qd(t, a, o, u, n);
}
function ef(e) {
  const n = Number(e?.minEdgeLength), t = Number(e?.minPanelDepth);
  return {
    minEdgeLength: Number.isFinite(n) && n > 0 ? n : Da.minEdgeLength,
    minPanelDepth: Number.isFinite(t) && t > 0 ? t : Da.minPanelDepth
  };
}
function tf(e, n) {
  const t = (n ?? "").trim();
  return t ? t.startsWith(e) ? t : `${e} ${t}` : e;
}
function nf(e, n = Da) {
  const t = xo(e, n);
  if (!t.allowed || !t.recut) return t;
  e.l = t.cutLength, e.w = t.cutWidth, e.name = tf(t.tag, e.name);
  const a = {
    finalLength: t.finalLength,
    finalWidth: t.finalWidth,
    tag: t.tag,
    sequence: t.sequence
  };
  return e.customData = { ...e.customData ?? {}, edgeBandingRecut: a }, t;
}
const Rs = (e) => e == null || e === !1;
function af(e, n, t) {
  if (n > 0 && Rs(t[n - 1])) return [];
  const a = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (i.length <= n) continue;
    let o = !0;
    for (let u = 0; u < n; u++) {
      const c = t[u];
      if (!Rs(c) && i[u] !== c) {
        o = !1;
        break;
      }
    }
    o && a.add(i[n]);
  }
  return [...a];
}
function of(e, n) {
  return e === !0 ? !0 : e === !1 ? !1 : n === !0;
}
function sf(e, n) {
  return e ? of(e.allowExactFitShapes, n) : !1;
}
class Rn extends Error {
  constructor(n, t) {
    super(n), this.code = t, this.name = "FormulaError";
  }
}
class Ro {
  url;
  spec;
  // private formulaCache: FormulaCache = new Map();
  // Update the evaluate method to use the type guard
  evaluate(n, t = {}) {
    if (typeof n == "number" || typeof n == "boolean") return n;
    if (typeof n == "string") {
      if (this.isStringLiteral(n))
        return n.slice(1, -1);
      if (n.includes("."))
        return this.resolveNestedVariable(n, t);
      if (!(n in t))
        throw new Error(`Undefined variable: ${n}`);
      return t[n];
    }
    const { operation: a, operands: i } = n;
    if (!a)
      throw new Error("Invalid formula structure");
    if (!this.isFormulaOperation(a))
      throw new Error(`Invalid operation: ${a}`);
    if (a === "ternary")
      return this.evaluate(n.condition, t) ? this.evaluate(n.trueExpr, t) : this.evaluate(n.falseExpr, t);
    if (a === "!") {
      if (!i || !Array.isArray(i) || i.length !== 1)
        throw new Error("Invalid unary NOT expression");
      return !this.evaluate(i[0], t);
    }
    if (!i || !Array.isArray(i) || i.length !== 2)
      throw new Error("Invalid formula structure");
    if (a === "&&") {
      const c = this.evaluate(i[0], t);
      return c && this.evaluate(i[1], t);
    }
    if (a === "||") {
      const c = this.evaluate(i[0], t);
      return c || this.evaluate(i[1], t);
    }
    const [o, u] = i.map((c) => this.evaluate(c, t));
    return [">", "<", ">=", "<=", "==", "!="].includes(a) ? this.evaluateComparison(a, o, u) : this.operations[a](o, u);
  }
  /**
   * Resolve nested variable access via dot-notation
   * e.g., "extras.banding.sides.l1" -> variables.extras.banding.sides.l1
   */
  resolveNestedVariable(n, t) {
    const a = n.split(".");
    let i = t;
    for (const o of a) {
      if (i == null)
        return;
      if (typeof i != "object" || !(o in i)) {
        if (n in t)
          return t[n];
        throw new Error(`Undefined variable: ${n}`);
      }
      i = i[o];
    }
    return i;
  }
  // Update the operations object to use the FormulaOperation type
  operations = {
    add: (n, t) => n + t,
    subtract: (n, t) => n - t,
    multiply: (n, t) => n * t,
    divide: (n, t) => {
      if (t === 0) throw new Rn("Division by zero", "DIVISION_BY_ZERO");
      return n / t;
    },
    ">": (n, t) => n > t,
    "<": (n, t) => n < t,
    ">=": (n, t) => n >= t,
    "<=": (n, t) => n <= t,
    "==": (n, t) => n === t,
    "!=": (n, t) => n !== t,
    "&&": (n, t) => n && t,
    "||": (n, t) => n || t
  };
  // Update getOperation to use the type guard
  getOperation(n) {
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
    }[n];
    if (!this.isFormulaOperation(a))
      throw new Error(`Unsupported operator: ${n}`);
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
  constructor({ url: n = null, spec: t = null }) {
    n && (this.url = n), t && (this.spec = t);
  }
  isFormulaOperation(n) {
    return ["add", "subtract", "multiply", "divide", ">", "<", ">=", "<=", "==", "!=", "&&", "||", "!", "ternary"].includes(n);
  }
  isFormula(n) {
    return typeof n == "string" && n.startsWith("=");
  }
  stripFormulaPrefix(n) {
    return n.substring(1);
  }
  evaluateValue(n, t, a = {}) {
    return typeof n == "number" || !this.isFormula(n) ? n : this.evaluateFormula(this.stripFormulaPrefix(n), t, a);
  }
  extractDependencies(n) {
    const t = /* @__PURE__ */ new Set();
    if (typeof n == "string") {
      const a = Array.from(n.matchAll(/panels\.(\w+)\.([lwt])/g));
      for (const u of a)
        t.add(`${u[1]}.${u[2]}`);
      const i = Array.from(n.matchAll(/inputs\.(\w+)/g));
      for (const u of i)
        t.add(`input.${u[1]}`);
      const o = /* @__PURE__ */ new Set(["width", "depth", "height", "quantity"]);
      for (const u of o)
        n.includes(u) && t.add(`input.${u}`);
    }
    return t;
  }
  buildFormulaGraph(n, t) {
    const a = {
      nodes: /* @__PURE__ */ new Map(),
      edges: /* @__PURE__ */ new Map()
    }, i = (o, u) => {
      const c = `${n}.${o}`;
      a.nodes.set(c, {
        panelKey: n,
        attribute: o,
        formula: u
      }), a.edges.set(c, this.isFormula(u) ? this.extractDependencies(this.stripFormulaPrefix(u.toString())) : /* @__PURE__ */ new Set());
    };
    return i("l", t.l), i("w", t.w), i("t", t.t), i("q", t.q), a;
  }
  resolveFormulas(n, t, a, i = {}) {
    const o = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), c = (p) => {
      if (o.has(p))
        return o.get(p);
      const [f, v] = p.split(".");
      if (!n.nodes.has(p)) {
        const z = i[f];
        if (z)
          return v === "q" ? z.q : z[v];
        throw new Error(`Node not found: ${p}`);
      }
      if (u.has(p))
        throw new Error(`Circular dependency detected at ${p}`);
      const I = n.nodes.get(p);
      if (typeof I.formula == "number")
        return o.set(p, I.formula), I.formula;
      u.add(p);
      const k = n.edges.get(p) || /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
      for (const z of k)
        if (z.startsWith("input.")) {
          const ye = z.split(".")[1];
          y.set(z, a[ye]);
        } else
          y.set(z, c(z));
      const U = this.evaluateFormulaWithDeps(I.formula, y, a);
      return o.set(p, U), u.delete(p), U;
    };
    for (const p of n.nodes.keys())
      c(p);
    return Object.fromEntries(o);
  }
  evaluateFormulaWithDeps(n, t, a, i) {
    if (!this.isFormula(n)) return n;
    let o = this.stripFormulaPrefix(n.toString());
    return o = o.replace(
      /inputs\.(\w+)/g,
      (u, c) => a[c]?.toString() || "0"
    ), o = o.replace(
      /panels\.(\w+)\.(\w+)/g,
      (u, c, p) => {
        if (c === i?.panelKey && i[p] !== void 0)
          return i[p].toString();
        if (t.has(`${c}.${p}`))
          return t.get(`${c}.${p}`).toString();
        throw new Error(`Undefined variable in formula: ${u}`);
      }
    ), this.evaluate(this.parse(o), a);
  }
  calculatePanels(n) {
    if (!this.spec?.panels) return {};
    const t = {};
    for (const [a, i] of Object.entries(this.spec.panels)) {
      const o = this.buildFormulaGraph(a, i), u = this.resolveFormulas(o, i, n, t), c = {
        panelKey: a,
        l: u[`${a}.l`],
        w: u[`${a}.w`],
        t: u[`${a}.t`],
        // Use `??` so a deliberately-zero q (e.g. `inputs.hasDoor` when
        // the customer turned the door off) survives instead of being
        // coerced back to 1. Only undefined falls through to the
        // default — the panel-not-defined case.
        q: u[`${a}.q`] ?? 1
      };
      t[a] = {
        name: i.name,
        material: i.material,
        bandingOptions: i.bandingOptions ?? {},
        finishOptions: i.finishOptions ?? {},
        ...i.planingOptions !== void 0 ? { planingOptions: i.planingOptions } : {},
        orientationLock: i.orientationLock !== void 0 ? this.evaluateFormulaWithDeps(i.orientationLock, /* @__PURE__ */ new Map(), n, c) : void 0,
        ...c
      };
    }
    return t;
  }
  evaluateFormula(n, t, a = {}) {
    if (typeof n == "number") return n;
    if (typeof n == "string") {
      const i = n.replace(/inputs\.(\w+)/g, (u, c) => {
        if (!(c in t))
          throw new Error(`Input not found: ${c}`);
        return t[c].toString();
      }), o = i.match(/panels\.(\w+)\.(l|w|t|q)/);
      if (o) {
        const [, u, c] = o;
        if (!a[u])
          throw new Error(`Panel not found: ${u}`);
        return c === "q" ? a[u].q ?? 1 : a[u].dimensions[c];
      }
      return this.evaluate(this.parse(i), t);
    }
    throw new Error("Invalid formula type");
  }
  tokenize(n) {
    const t = /('(?:\\'|[^'])*'|[0-9.]+|>=|<=|==|!=|&&|\|\||\+|-|\*|\/|>|<|\?|:|\(|\)|!|[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*)/g;
    return n.match(t) || [];
  }
  isValidToken(n) {
    return this.isNumber(n) || this.isVariable(n) || n in this.precedence || n === "(" || n === ")" || this.isIdentifier(n);
  }
  isIdentifier(n) {
    return /^[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*$/.test(n);
  }
  evaluateComparison(n, t, a) {
    switch (n) {
      case ">":
        return t > a;
      case "<":
        return t < a;
      case ">=":
        return t >= a;
      case "<=":
        return t <= a;
      case "==":
        return t === a;
      case "!=":
        return t !== a;
      default:
        throw new Error(`Unsupported comparison operator: ${n}`);
    }
  }
  isNumber(n) {
    return !isNaN(Number(n));
  }
  isVariable(n) {
    return /^[a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)*$/.test(n);
  }
  toPostfix(n) {
    const t = [], a = [];
    let i = !1;
    for (let o = 0; o < n.length; o++) {
      const u = n[o];
      if (this.isNumber(u) || this.isStringLiteral(u) || this.isIdentifier(u))
        t.push(this.isNumber(u) ? Number(u) : u), i = !0;
      else if (u === "(")
        a.push(u), i = !1;
      else if (u === ")") {
        for (; a.length && a[a.length - 1] !== "("; )
          t.push(a.pop());
        if (a.length === 0)
          throw new Error("Mismatched parentheses");
        a.pop(), i = !0;
      } else if (u === "!") {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] > this.precedence[u]; )
          t.push(a.pop());
        a.push("UNARY_NOT"), i = !1;
      } else if (u === "?") {
        for (; a.length && this.precedence[a[a.length - 1]] > this.precedence[u]; )
          t.push(a.pop());
        a.push(u), i = !1;
      } else if (u === ":") {
        for (; a.length && a[a.length - 1] !== "?"; )
          t.push(a.pop());
        if (a.length === 0)
          throw new Error("Mismatched ternary operator");
        a.pop(), a.push("?:"), i = !1;
      } else if (u === "-" && !i) {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] > this.precedence["!"]; )
          t.push(a.pop());
        a.push("UNARY_MINUS"), i = !1;
      } else if (u in this.precedence) {
        for (; a.length && a[a.length - 1] !== "(" && this.precedence[a[a.length - 1]] >= this.precedence[u]; )
          t.push(a.pop());
        a.push(u), i = !1;
      } else
        throw new Error(`Invalid token: ${u}`);
    }
    for (; a.length; ) {
      const o = a.pop();
      if (o === "(" || o === ")")
        throw new Error("Mismatched parentheses");
      t.push(o);
    }
    return t;
  }
  parse(n) {
    if (typeof n != "string")
      throw new Error("Parse input must be a string");
    if (!n.trim())
      throw new Error("Empty input");
    const t = this.tokenize(n), a = this.toPostfix(t);
    return this.toFormulaJSON(a);
  }
  isStringLiteral(n) {
    return /^'.*'$/.test(n);
  }
  toFormulaJSON(n) {
    const t = [];
    for (const a of n) {
      if (!(a === "UNARY_MINUS" || a === "UNARY_NOT" || a === "?:")) {
        if (typeof a == "number" || this.isStringLiteral(a.toString()) || this.isVariable(a.toString())) {
          t.push(a);
          continue;
        }
      }
      if (a === "?:") {
        if (t.length < 3)
          throw new Error("Invalid ternary expression");
        const i = t.pop(), o = t.pop(), u = t.pop();
        t.push({
          operation: "ternary",
          condition: u,
          trueExpr: o,
          falseExpr: i
        });
      } else if (a === "UNARY_NOT") {
        if (t.length < 1)
          throw new Error("Invalid expression: insufficient operands for NOT");
        const i = t.pop();
        t.push({
          operation: "!",
          operands: [i]
        });
      } else if (a === "UNARY_MINUS") {
        if (t.length < 1)
          throw new Error("Invalid expression: insufficient operands for negation");
        const i = t.pop();
        t.push({
          operation: "subtract",
          operands: [0, i]
        });
      } else {
        if (t.length < 2)
          throw new Error("Invalid expression: insufficient operands");
        const i = t.pop(), o = t.pop();
        t.push({
          operation: this.getOperation(a.toString()),
          operands: [o, i]
        });
      }
    }
    if (t.length !== 1)
      throw new Error("Invalid expression: too many operands");
    return t[0];
  }
  calculateHardware(n) {
    return this.spec?.hardware ? Object.entries(this.spec.hardware).reduce((t, [a, i]) => {
      const o = this.evaluateValue(i.q, n), u = this.evaluateValue(i.cost, n);
      return t[a] = {
        name: i.name,
        q: Math.ceil(o),
        totalCost: Math.ceil(o) * u
      }, t;
    }, {}) : {};
  }
  calculateAll(n) {
    this.validateInputs(n);
    const t = this.calculatePanels(n), a = this.calculateHardware(n);
    return {
      inputs: n,
      panels: t,
      hardware: a
    };
  }
  validateInputs(n) {
    if (!this.spec?.inputs) throw new Rn("No input specifications defined", "NO_INPUTS");
    for (const [t, a] of Object.entries(this.spec.inputs)) {
      const i = n[t];
      if (i === void 0)
        throw new Rn(`Missing required input: ${t}`, "MISSING_INPUT");
      if (i < a.min || i > a.max)
        throw new Rn(`Input ${t} value ${i} out of range [min: ${a.min}, max: ${a.max}]`, "INPUT_OUT_OF_RANGE");
    }
  }
  async getSpec() {
    if (this.spec)
      return this.validateSpec(), this.spec;
    if (!this.url) return null;
    try {
      const n = await fetch(this.url);
      if (!n.ok)
        throw new Error(`HTTP error! status: ${n.status}`);
      const t = await n.json();
      return this.spec = t, this.validateSpec(), t;
    } catch (n) {
      return console.error("Error fetching or parsing JSON file:", n), null;
    }
  }
  validateSpec() {
    const n = [];
    return this.spec ? ((!this.spec.inputs || Object.keys(this.spec.inputs).length === 0) && n.push("Specification must contain inputs"), { isValid: n.length === 0, errors: n }) : (n.push("Specification is required"), { isValid: !1, errors: n });
  }
  validateFields(n) {
    if (!this.spec?.inputs)
      throw new Rn("No input specifications defined", "NO_INPUTS");
    const t = Object.keys(this.spec.inputs);
    if (n.length !== t.length)
      throw new Rn(`Expected ${t.length} fields, got ${n.length}`, "INVALID_FIELD_COUNT");
    let a = 0;
    for (const i of n) {
      const o = t[a], u = this.spec.inputs[o];
      if (i.value === null || i.value === void 0)
        throw new Rn(`Missing value for field ${a}`, "MISSING_FIELD_VALUE");
      if (!!!u.optionsFrom && typeof u.min == "number" && typeof u.max == "number" && (i.value < u.min || i.value > u.max))
        throw new Rn(`Field ${a} value ${i.value} out of range [min: ${u.min}, max: ${u.max}]`, "FIELD_OUT_OF_RANGE");
      a++;
    }
  }
  fieldsToInputs(n) {
    const t = Object.keys(this.spec?.inputs || {});
    return n.reduce((a, i, o) => {
      const u = t[o];
      return u && (a[u] = i.value), a;
    }, {});
  }
  getEmptyFields() {
    const n = {};
    return this.spec?.inputs && Object.keys(this.spec.inputs).forEach((t, a) => {
      n[a] = { value: 0 };
    }), n;
  }
  getDefaultFields() {
    const n = {};
    return this.spec?.inputs && Object.values(this.spec.inputs).forEach((t, a) => {
      const i = t.default;
      let o;
      typeof i == "number" ? o = i : typeof i == "boolean" ? o = i ? 1 : 0 : o = 0, n[a] = { value: o };
    }), n;
  }
  calculatePanelsFromFields(n) {
    this.validateFields(n);
    const t = this.fieldsToInputs(n);
    return this.calculatePanels(t);
  }
  calculateHardwareFromFields(n) {
    this.validateFields(n);
    const t = this.fieldsToInputs(n);
    return this.calculateHardware(t);
  }
  calculateAllFromFields(n) {
    this.validateFields(n);
    const t = this.fieldsToInputs(n);
    return this.calculateAll(t);
  }
  getFieldMetadata() {
    const n = [];
    return this.spec?.inputs && Object.entries(this.spec.inputs).forEach(([t, a], i) => {
      n.push({
        index: i,
        name: t,
        label: a.label,
        type: a.type,
        min: a.min,
        max: a.max,
        default: a.default
      });
    }), n;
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
  evaluateExpression(n, t = {}) {
    const a = this.parse(n);
    return this.evaluate(a, t);
  }
  /**
   * Validate formula syntax without evaluating
   * Returns validation result with any syntax errors
   *
   * @param formula - Formula string to validate
   * @returns Object with isValid flag and error message if invalid
   */
  validateFormula(n) {
    try {
      return this.parse(n), { isValid: !0 };
    } catch (t) {
      return {
        isValid: !1,
        error: t instanceof Error ? t.message : "Invalid formula"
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
  getReferencedIdentifiers(n) {
    const t = /* @__PURE__ */ new Set();
    try {
      const a = this.parse(this.stripFormulaPrefixSafely(n));
      this.collectIdentifiers(a, t);
    } catch {
    }
    return Array.from(t);
  }
  collectIdentifiers(n, t) {
    if (n != null) {
      if (typeof n == "string") {
        this.isStringLiteral(n) || t.add(n);
        return;
      }
      if (typeof n == "object") {
        if (n.operation === "ternary") {
          this.collectIdentifiers(n.condition, t), this.collectIdentifiers(n.trueExpr, t), this.collectIdentifiers(n.falseExpr, t);
          return;
        }
        if (Array.isArray(n.operands))
          for (const a of n.operands) this.collectIdentifiers(a, t);
      }
    }
  }
  /**
   * Mirror of `stripFormulaPrefix` that tolerates non-`=`-prefixed input.
   * Public-method-facing only — internal evaluation paths still use
   * `stripFormulaPrefix` directly after their own `isFormula` check.
   */
  stripFormulaPrefixSafely(n) {
    const t = n.trim();
    return t.startsWith("=") ? t.substring(1).trim() : t;
  }
}
const lf = new Ro({});
function rf(e) {
  const n = e.trim();
  return n.startsWith("=") ? n.substring(1).trim() : n;
}
function Vo(e, n) {
  const t = rf(e);
  if (!t) return null;
  try {
    const a = lf.evaluateExpression(t, n), i = Number(a);
    return !Number.isFinite(i) || i < 0 ? null : i;
  } catch (a) {
    return console.error("[extras-formula] evaluation failed", { formula: e, err: a }), null;
  }
}
function uf(e, n) {
  return Vo(n, e);
}
function cf(e, n) {
  return Vo(n, e);
}
function Vs(e, n) {
  return Vo(n, e);
}
const qo = {
  stockL: 0,
  stockW: 0,
  stockCost: 0,
  stockDiscount: 0,
  stockDiscountedCost: 0
};
function df(e, n, t, a) {
  return {
    length: n,
    edge: e,
    isLongEdge: e === "l1" || e === "l2" ? 1 : 0,
    partL: t.partL,
    partW: t.partW,
    partT: t.partT,
    partQuantity: t.partQuantity,
    ...qo,
    ...a
  };
}
function ff(e, n, t, a) {
  return {
    area: n,
    face: e,
    partL: t.partL,
    partW: t.partW,
    partT: t.partT,
    partQuantity: t.partQuantity,
    ...qo,
    ...a
  };
}
function qs(e, n, t, a, i, o) {
  return {
    area: n,
    length: t,
    target: e,
    isFace: a,
    partL: i.partL,
    partW: i.partW,
    partT: i.partT,
    partQuantity: i.partQuantity,
    ...qo,
    ...o
  };
}
function pf(e) {
  let n = e;
  for (let t = 0; t < 16 && n; t++) {
    if (n instanceof ba) return n;
    if (typeof n.unwrap == "function") {
      const i = n.unwrap();
      if (i === n) break;
      n = i;
      continue;
    }
    const a = n._def?.innerType ?? n._zod?.def?.innerType;
    if (a && a !== n) {
      n = a;
      continue;
    }
    break;
  }
  return n;
}
function mf(e) {
  const n = e.shape ?? {};
  return Object.entries(n).filter(([, t]) => pf(t) instanceof ba).map(([t]) => t);
}
function Bs(e) {
  const t = (e.split(".").pop() ?? e).replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
}
mf(Ra);
function Bo(e) {
  const n = (o) => {
    const u = e.meta[o];
    return {
      name: o,
      label: u?.label ?? Bs(o),
      description: u?.description,
      group: u?.group ?? e.defaultGroup
    };
  }, t = e.handCuratedNames.map(n), a = e.relevantOrderKeys.map((o) => ({
    name: `order.${o}`,
    label: Bs(o),
    group: "Order"
  })), i = [...t, ...a];
  return { variables: i, variableNames: i.map((o) => o.name) };
}
const gf = {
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
}, hf = [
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
], bf = [
  "totalBandingLength",
  // the headline one for banding tiering
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: vf } = Bo({
  handCuratedNames: hf,
  meta: gf,
  relevantOrderKeys: bf,
  defaultGroup: "Edge"
}), yf = vf, wf = {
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
}, kf = [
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
], Sf = [
  "totalFinishArea",
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: xf } = Bo({
  handCuratedNames: kf,
  meta: wf,
  relevantOrderKeys: Sf,
  defaultGroup: "Face"
}), If = xf, Pf = {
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
}, Cf = [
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
], Lf = [
  "totalPlaningArea",
  "totalPartsProduced",
  "totalStockCost",
  "totalStockArea",
  "totalPartArea"
], { variableNames: Tf } = Bo({
  handCuratedNames: Cf,
  meta: Pf,
  relevantOrderKeys: Lf,
  defaultGroup: "Feature"
}), Ef = Tf, rn = Q(null);
let Of = 0;
function Af(e) {
  const n = e || `action-menu-${++Of}-${Date.now()}`, t = M({
    get: () => rn.value === n,
    set: (v) => {
      v ? rn.value = n : rn.value === n && (rn.value = null);
    }
  }), a = () => {
    rn.value = n;
  }, i = () => {
    rn.value === n && (rn.value = null);
  }, o = () => {
    rn.value = null;
  }, u = () => {
    t.value = !t.value;
  }, c = M(() => rn.value !== null), p = M(() => rn.value), f = M(() => rn.value === n);
  return {
    // Instance-specific
    id: tn(Q(n)),
    isOpen: t,
    open: a,
    close: i,
    toggle: u,
    isThisMenuOpen: f,
    // Global singleton state (shared across all instances)
    closeAll: o,
    isAnyMenuOpen: c,
    currentOpenMenuId: p
  };
}
const Ff = { class: "action-menu" }, Nf = ["textContent"], Mf = {
  key: 0,
  class: "menu-divider"
}, _f = {
  key: 1,
  class: "group-label"
}, Df = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, { isOpen: i, close: o, toggle: u } = Af(t.menuId), c = Q(), p = Q(), f = M(() => t.disabled), v = M(() => t.label || le("general.actions")), I = M(() => t.showLabel), k = M(() => t.icon), { floatingStyles: y } = il(c, p, {
      placement: t.placement,
      whileElementsMounted: yl,
      middleware: [
        hl(t.offset),
        bl(),
        vl({ padding: 8 })
      ]
    }), U = (P) => {
      if (!P) return ["fas", "question"];
      if (typeof P == "function" && (P = P(t)), Array.isArray(P))
        return P;
      if (typeof P == "string") {
        const R = P.split(" ");
        if (R.length >= 2) {
          const ie = R[0], Fe = R.slice(1).join("-").replace("fa-", "");
          return [ie, Fe];
        }
        return ["fas", P.replace("fa-", "")];
      }
      return ["fas", "question"];
    }, z = M(() => U(k.value)), ye = (P) => typeof P.active == "function" ? P.active(t) : typeof P.active == "boolean" ? P.active : !1, pe = (P) => {
      if (!P.href) return !1;
      try {
        const R = typeof P.href == "function" ? P.href(t) : P.href;
        return new URL(R, window.location.origin).origin !== window.location.origin;
      } catch {
        return !1;
      }
    }, ne = (P) => P.href ? "a" : "div", he = (P) => {
      const R = {};
      if (P.href) {
        const ie = typeof P.href == "function" ? P.href(t) : P.href;
        if (R.href = ie, pe(P)) {
          const Fe = typeof P.target == "function" ? P.target(t) : P.target;
          R.target = Fe || "_blank", R.rel = P.rel || "noopener noreferrer";
        } else if (P.target) {
          const Fe = typeof P.target == "function" ? P.target(t) : P.target;
          R.target = Fe;
        }
        P.rel && (R.rel = P.rel);
      }
      return P.attrs && Object.assign(R, P.attrs), R;
    }, Ie = M(() => t.menuItems.map((P) => {
      const R = { ...P };
      return typeof P.href == "function" && (R.href = P.href(t)), typeof P.icon == "function" && (R.icon = P.icon(t)), typeof P.disabled == "function" && (R.disabled = P.disabled(t)), typeof P.label == "function" && (R.label = P.label(t)), typeof P.variant == "function" && (R.variant = P.variant(t)), typeof P.active == "function" && (R.active = P.active(t)), typeof P.target == "function" && (R.target = P.target(t)), typeof P.show == "function" && (R.show = P.show(t)), R;
    })), C = (P) => {
      P.stopPropagation(), P.preventDefault(), !f.value && u();
    }, O = (P, R) => {
      if (R.stopPropagation(), P.disabled && !P.href) {
        R.preventDefault();
        return;
      }
      if (typeof P.action == "function" && P.action(P) === !1 && P.href) {
        R.preventDefault();
        return;
      }
      a("action", {
        id: P.id,
        item: P
      }), P.href && t.closeOnLinkClick ? o() : P.href || o();
    }, G = (P) => {
      const R = [];
      if (P.variant) {
        const Fe = typeof P.variant == "function" ? P.variant(t) : P.variant;
        R.push(`variant-${Fe}`);
      }
      if ((typeof P.disabled == "function" ? P.disabled(t) : P.disabled) && !P.href && R.push("disabled"), ye(P) && R.push("active"), P.href && R.push("menu-link"), pe(P) && R.push("external-link"), P.class) {
        const Fe = typeof P.class == "function" ? P.class(t) : P.class;
        R.push(Fe);
      }
      return R.join(" ");
    }, B = (P) => {
      const R = P.target;
      i.value && c.value && p.value && !c.value.contains(R) && !p.value.contains(R) && o();
    }, $ = (P) => {
      P.key === "Escape" && i.value && o();
    };
    return yn(() => {
      document.addEventListener("click", B), document.addEventListener("keydown", $);
    }), Ci(() => {
      document.removeEventListener("click", B), document.removeEventListener("keydown", $);
    }), (P, R) => (D(), ee("div", Ff, [
      Pe("div", {
        ref_key: "trigger",
        ref: c,
        onClick: C,
        class: bt(["actions-btn", { active: A(i), disabled: f.value }])
      }, [
        k.value ? (D(), _e(A(ki), {
          key: 0,
          icon: z.value,
          class: "icon"
        }, null, 8, ["icon"])) : ge("", !0),
        I.value ? (D(), ee("span", {
          key: 1,
          class: "label",
          textContent: Ce(v.value)
        }, null, 8, Nf)) : ge("", !0)
      ], 2),
      (D(), _e(Li, { to: "body" }, [
        A(i) && !f.value ? (D(), ee("div", {
          key: 0,
          ref_key: "floating",
          ref: p,
          style: Yt(A(y)),
          class: "smartcut-dropdown-menu",
          "data-app": "smartcut",
          onClick: R[0] || (R[0] = Jn(() => {
          }, ["stop"]))
        }, [
          (D(!0), ee(Ot, null, on(Ie.value, (ie, Fe) => (D(), ee(Ot, { key: Fe }, [
            ie.type === "divider" ? (D(), ee("div", Mf)) : ie.type === "group" ? (D(), ee("div", _f, Ce(ie.label), 1)) : ie.show !== !1 ? (D(), _e(Pu(ne(ie)), nn({
              key: 2,
              ref_for: !0
            }, he(ie), {
              onClick: (Ve) => O(ie, Ve),
              id: ie.id,
              class: ["menu-item", G(ie)],
              disabled: ie.disabled && !ie.href
            }), {
              default: cn(() => [
                ie.icon || ye(ie) ? (D(), _e(A(ki), {
                  key: 0,
                  icon: ye(ie) ? ["fass", "check"] : U(ie.icon)
                }, null, 8, ["icon"])) : ge("", !0),
                Pe("span", null, Ce(ie.label), 1)
              ]),
              _: 2
            }, 1040, ["onClick", "id", "class", "disabled"])) : ge("", !0)
          ], 64))), 128))
        ], 4)) : ge("", !0),
        A(i) && !f.value ? (D(), ee("div", {
          key: 1,
          class: "backdrop",
          onClick: R[1] || (R[1] = //@ts-ignore
          (...ie) => A(o) && A(o)(...ie))
        })) : ge("", !0)
      ]))
    ]));
  }
}), $f = {
  key: 0,
  class: "extras-price-display"
}, Rf = { class: "extras-price-breakdown" }, Vf = { class: "extras-price-rate" }, qf = {
  key: 0,
  class: "extras-price-label"
}, Bf = {
  key: 1,
  class: "extras-price-op"
}, Uf = {
  key: 0,
  class: "extras-price-total"
}, jf = /* @__PURE__ */ xt({
  __name: "ExtrasPriceDisplay",
  props: {
    pricePerUnit: { default: void 0 },
    quantity: { default: void 0 },
    quantityUnit: { default: "m" },
    priceLabel: { default: "" },
    formatPrice: { type: Function, default: void 0 }
  },
  setup(e) {
    const n = e, t = M(() => n.quantity !== void 0 && n.quantity > 0), a = (i) => n.formatPrice ? n.formatPrice(i) : i.toFixed(2);
    return (i, o) => e.pricePerUnit !== void 0 ? (D(), ee("span", $f, [
      Pe("span", Rf, [
        Pe("strong", Vf, Ce(a(e.pricePerUnit)), 1),
        e.priceLabel ? (D(), ee("span", qf, Ce(e.priceLabel), 1)) : ge("", !0),
        t.value ? (D(), ee("span", Bf, " × " + Ce(e.quantity.toFixed(2)) + Ce(e.quantityUnit ? " " + e.quantityUnit : "") + " = ", 1)) : ge("", !0)
      ]),
      t.value ? (D(), ee("strong", Uf, Ce(a(e.pricePerUnit * e.quantity)), 1)) : ge("", !0)
    ])) : ge("", !0);
  }
}), Gf = /* @__PURE__ */ pn(jf, [["__scopeId", "data-v-2e4e7ac7"]]);
function Uo(e) {
  const n = e.trim();
  if (n.startsWith("#")) {
    const t = n.slice(1);
    if (t.length === 3)
      return {
        r: parseInt(t[0] + t[0], 16),
        g: parseInt(t[1] + t[1], 16),
        b: parseInt(t[2] + t[2], 16)
      };
    if (t.length >= 6)
      return {
        r: parseInt(t.slice(0, 2), 16),
        g: parseInt(t.slice(2, 4), 16),
        b: parseInt(t.slice(4, 6), 16)
      };
  }
  if (n.startsWith("rgb")) {
    const t = n.match(/\d+/g);
    if (t && t.length >= 3)
      return { r: +t[0], g: +t[1], b: +t[2] };
  }
  return null;
}
function $v(e, n) {
  const t = Uo(e);
  return t ? (0.299 * t.r + 0.587 * t.g + 0.114 * t.b) / 255 > 0.55 ? "#000000" : "#ffffff" : "#000000";
}
function Wf(e, n = 30, t = 75) {
  const a = Uo(e);
  if (!a) return e;
  const i = Hf(a.r, a.g, a.b);
  if (i.l >= n && i.l <= t && i.s >= 25) return e;
  const u = Math.min(t, Math.max(n, i.l)), c = i.s < 25 ? 60 : i.s, [p, f, v] = zf(i.h, c, u);
  return "#" + [p, f, v].map((I) => I.toString(16).padStart(2, "0")).join("");
}
function Rv(e) {
  const n = Kf(e);
  return n === null ? "white" : n > 0.55 ? "#cc1f8c" : "white";
}
function Kf(e) {
  const n = Uo(e);
  return n ? (0.299 * n.r + 0.587 * n.g + 0.114 * n.b) / 255 : null;
}
function Hf(e, n, t) {
  const a = e / 255, i = n / 255, o = t / 255, u = Math.max(a, i, o), c = Math.min(a, i, o), p = (u + c) / 2;
  let f = 0, v = 0;
  if (u !== c) {
    const I = u - c;
    switch (v = p > 0.5 ? I / (2 - u - c) : I / (u + c), u) {
      case a:
        f = (i - o) / I + (i < o ? 6 : 0);
        break;
      case i:
        f = (o - a) / I + 2;
        break;
      case o:
        f = (a - i) / I + 4;
        break;
    }
    f *= 60;
  }
  return { h: f, s: v * 100, l: p * 100 };
}
function zf(e, n, t) {
  n /= 100, t /= 100;
  const a = (1 - Math.abs(2 * t - 1)) * n, i = a * (1 - Math.abs(e / 60 % 2 - 1)), o = t - a / 2;
  let u = 0, c = 0, p = 0;
  return e >= 0 && e < 60 ? (u = a, c = i, p = 0) : e >= 60 && e < 120 ? (u = i, c = a, p = 0) : e >= 120 && e < 180 ? (u = 0, c = a, p = i) : e >= 180 && e < 240 ? (u = 0, c = i, p = a) : e >= 240 && e < 300 ? (u = i, c = 0, p = a) : e >= 300 && e < 360 && (u = a, c = 0, p = i), [
    Math.round((u + o) * 255),
    Math.round((c + o) * 255),
    Math.round((p + o) * 255)
  ];
}
const Us = (e, n, t) => {
  if (n === "unitDependent")
    if (t === "fraction") {
      if (/\/0$/.test(e))
        return {
          value: e,
          valid: !1,
          message: "division_by_zero"
        };
      const a = /^-?\d*(\s+\d*)?(\/\d*)?$/.test(e), i = pl(e);
      return {
        value: e,
        valid: a || i
      };
    } else {
      const i = /^-?\d*\.?\d*$/.test(e);
      if (i && e !== "" && e !== "-" && e !== "." && !e.endsWith(".")) {
        const o = parseFloat(e);
        if (!isNaN(o))
          return {
            value: o,
            valid: !0
          };
      }
      return {
        value: e,
        // Keep as string for partial inputs
        valid: i
      };
    }
  if (n === "integer") {
    const i = /^-?\d*$/.test(e);
    if (i && e !== "" && e !== "-") {
      const o = parseInt(e, 10);
      if (!isNaN(o))
        return {
          value: o,
          valid: !0
        };
    }
    return {
      value: e,
      // Keep as string for partial inputs
      valid: i
    };
  }
  if (n === "float") {
    const i = /^-?\d*\.?\d*$/.test(e);
    if (i && e !== "" && e !== "-" && e !== "." && !e.endsWith(".")) {
      const o = parseFloat(e);
      if (!isNaN(o))
        return {
          value: o,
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
function Xf({
  props: e,
  emit: n,
  isMounted: t
}) {
  const a = Q({
    isTyping: !1,
    isMouseDown: !1,
    isComposing: !1,
    lastValidValue: String(e.value ?? "")
  }), i = (c, p = !1) => {
    if (c == null || c === "") {
      const v = e.required && !e.disableRequiredValidation;
      return e.type === "string" ? v ? { value: null, valid: !1, message: "field_required" } : { value: c === null ? null : "", valid: !0 } : Xu(c, "decimal", v);
    }
    const f = String(c);
    switch (e.type) {
      case "string":
        return { value: f, valid: !0 };
      case "unitDependent":
        if (p)
          return Us(f, e.type, e.numberFormat);
        try {
          const v = be({
            v: c,
            nf: e.numberFormat,
            dp: e.decimalPlaces,
            fr: e.fractionRoundTo
          });
          if (typeof v == "number") {
            let I = v, k = !0, y;
            return typeof e.min == "number" && I < e.min && (I = e.min, k = !1, y = "below_min"), typeof e.max == "number" && I > e.max && (I = e.max, k = !1, y = "above_max"), { value: I, valid: k, message: y };
          }
          return { value: v, valid: !0 };
        } catch (v) {
          return console.warn("Error converting value:", v), {
            value: null,
            valid: !1,
            message: "invalid_number"
          };
        }
      case "integer":
      case "float":
        if (p)
          return Us(f, e.type);
        try {
          const I = be({
            v: c,
            nf: "decimal"
          });
          if (I === null)
            return e.required && !e.disableRequiredValidation ? { value: null, valid: !1, message: "errors.validation.field.required" } : { value: null, valid: !0 };
          let k = I;
          if (e.type === "integer" && (k = Math.round(k)), e.allowZero === !1 && k === 0)
            return {
              value: k,
              valid: !1,
              message: "zero_not_allowed"
            };
          let y = !0, U;
          return typeof e.min == "number" && k < e.min && (k = e.min, y = !1, U = "below_min"), typeof e.max == "number" && k > e.max && (k = e.max, y = !1, U = "above_max"), { value: k, valid: y, message: U };
        } catch {
          return {
            value: null,
            valid: !1,
            message: "invalid_number"
          };
        }
      default:
        return { value: c, valid: !0 };
    }
  }, o = (c, p = !1) => p && e.type === "unitDependent" && e.numberFormat === "fraction" ? !1 : p && (e.type === "integer" || e.type === "float" || e.type === "unitDependent" && e.numberFormat === "decimal") ? typeof c.value == "number" && c.valid : !!(c.valid || c.message === "zero_not_allowed" || c.message === "below_min" || c.message === "above_max" || c.message === "errors.validation.field.required" && !e.disableRequiredValidation);
  return {
    state: a,
    ...{
      //Handler to set the flag on mouse down
      handleMouseDown: () => {
        t.value && (a.value.isMouseDown = !0);
      },
      //Handler to reset the flag on mouse up
      handleMouseUp: () => {
        t.value && (a.value.isMouseDown = !1);
      },
      handleInput: (c) => {
        if (!t.value) return;
        const p = c.target;
        if (a.value.isMouseDown) {
          const v = i(p.value, !1);
          o(v, !1) && (n("update:value", v.value), n("validation", v, e.id)), a.value.isMouseDown = !1;
          return;
        }
        a.value.isTyping = !0;
        const f = i(p.value, !0);
        n("validation", f, e.id), n("input", p.value), o(f, !0) && n("update:value", f.value);
      },
      handleBlur: (c) => {
        if (!t.value) return;
        a.value.isTyping = !1;
        const p = c.target, f = i(p.value, !1);
        n("validation", f, e.id), o(f) && (n("update:value", f.value), a.value.lastValidValue = String(f.value ?? "")), n("blur", c);
      },
      handleFocus: (c) => {
        t.value && (a.value.isTyping = !0, n("focus", c));
      },
      handleKeydown: (c) => {
        if (t.value && !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(c.key)) {
          if (!["Backspace", "Delete", "Tab", "Enter", "Escape"].includes(c.key))
            if (e.type === "unitDependent" && e.numberFormat === "fraction") {
              const p = c.target, f = p.value, v = p.selectionStart || 0, I = f.substring(0, v);
              if (c.key === "/" && f.includes("/")) {
                c.preventDefault();
                return;
              }
              if (c.key === " " && /\s$/.test(I)) {
                c.preventDefault();
                return;
              }
              /^[-0-9\s/]$/.test(c.key) || c.preventDefault();
            } else (e.type === "integer" || e.type === "float") && ((e.type === "integer" ? /^[-0-9]$/.test(c.key) : /^[-0-9.]$/.test(c.key)) || c.preventDefault());
          if (c.key === "Enter") {
            a.value.isTyping = !1;
            const p = c.target, f = i(p.value, !1);
            n("validation", f, e.id), o(f) && (n("update:value", f.value), a.value.lastValidValue = String(f.value ?? "")), n("enter", f);
          }
          c.key === "Escape" && (a.value.isTyping = !1, n("escape"));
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
      handleCompositionEnd: (c) => {
        a.value.isComposing = !1, a.value.isTyping = !1;
        const p = c.target, f = i(p.value, !1);
        n("validation", f, e.id), o(f) && (n("update:value", f.value), a.value.lastValidValue = String(f.value ?? ""));
      },
      handlePaste: (c) => {
        if (!t.value) return;
        const p = c.clipboardData?.getData("text")?.trim() || "";
        if (e.type === "unitDependent" && e.numberFormat === "fraction") {
          const f = p.replace(/[""'']/g, "").replace(/\s+/g, " ");
          if (!pl(f)) {
            c.preventDefault(), n("validation", {
              value: f,
              valid: !1,
              message: `Pasted text "${p}" is not a valid fraction format`
            }, e.id);
            return;
          }
          if (f !== p) {
            c.preventDefault();
            const v = c.target;
            v.value = f;
            const I = i(f, !0);
            n("validation", I, e.id), n("input", f);
          }
        }
        n("paste", c);
      }
    },
    processValue: i
  };
}
function Zf({
  props: e,
  emit: n,
  isMounted: t
}) {
  const a = Q({
    isTyping: !1,
    isComposing: !1,
    lastValidValue: String(e.value ?? "")
  }), i = (o) => {
    if (!e?.output || e.output === "string")
      return {
        value: o,
        valid: !0
      };
    if (e.options && e.options.length > 0) {
      let u = o;
      return e.numberFormat && (e.numberFormat === "fraction" ? u = String(o) : u = Number(o)), e.options.some((p) => p.value === u) ? {
        value: u,
        valid: !0
      } : {
        value: u,
        valid: !1,
        message: "invalid_option"
      };
    }
    return {
      value: o,
      valid: !0
    };
  };
  return {
    state: a,
    processValue: i,
    handleSelectChange: (o) => {
      if (!t.value) return;
      const u = o.target;
      if (e.multiEdit && u.value === " ") {
        n("update:value", null);
        return;
      }
      const c = i(u.value);
      n("validation", c, e.id), c.valid && n("update:value", c.value);
    }
  };
}
function Jf({
  props: e,
  emit: n,
  isMounted: t
}) {
  return {
    handleCheckboxChange: (a) => {
      if (!t.value) return;
      const o = a.target.checked ? e.trueValue : e.falseValue;
      if (o === void 0) {
        console.warn("Checkbox true/false values not properly configured");
        return;
      }
      n("update:value", o);
    },
    handleFocus: (a) => {
      t.value && n("focus", a);
    },
    handleBlur: (a) => {
      t.value && n("blur", a);
    }
  };
}
const Yf = ["id", "name", "checked", "disabled", "required", "aria-label", "aria-invalid", "aria-describedby"], Qf = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(!0), o = Q(null), u = M(() => t.value === t.trueValue), {
      handleCheckboxChange: c,
      handleFocus: p,
      handleBlur: f
    } = Jf({
      props: t,
      emit: a,
      isMounted: i
    });
    return (v, I) => (D(), ee("input", {
      id: t.id,
      name: t.name || t.id,
      ref_key: "inputRef",
      ref: o,
      type: "checkbox",
      checked: u.value,
      disabled: t.readonly || t.disabled,
      required: t.required,
      "aria-label": t.ariaLabel,
      "aria-invalid": !!t.issue,
      "aria-describedby": t.errorId,
      onChange: I[0] || (I[0] = //@ts-ignore
      (...k) => A(c) && A(c)(...k)),
      onFocus: I[1] || (I[1] = //@ts-ignore
      (...k) => A(p) && A(p)(...k)),
      onBlur: I[2] || (I[2] = //@ts-ignore
      (...k) => A(f) && A(f)(...k))
    }, null, 40, Yf));
  }
}), ep = ["for"], Fa = /* @__PURE__ */ xt({
  __name: "InputLabel",
  props: {
    id: {},
    label: {},
    required: { type: Boolean }
  },
  setup(e) {
    return (n, t) => (D(), ee("label", {
      for: e.id,
      class: "input-label"
    }, [
      an(n.$slots, "default", {}, () => [
        dn(Ce(e.label), 1)
      ])
    ], 8, ep));
  }
}), hi = /* @__PURE__ */ new Set();
function tp(e) {
  for (const n of hi)
    n !== e && n();
}
function Rl(e, n, t = {}, a) {
  const i = Q(null);
  if (a) {
    const v = () => {
      a.value && (a.value = !1);
    };
    tt(a, (I) => {
      I ? (tp(v), hi.add(v)) : hi.delete(v);
    }, { flush: "sync" }), Ti(() => {
      hi.delete(v);
    });
  }
  yn(() => {
    const v = e.value;
    i.value = v?.closest("dialog") ?? v?.closest(".smartcut-content") ?? document.body;
  });
  const o = [
    hl(t.offsetPx ?? 4),
    bl({ padding: t.padding ?? 8 }),
    vl({ padding: t.padding ?? 8 })
  ];
  t.sizeApply && o.push(Rc({
    padding: t.padding ?? 8,
    apply: t.sizeApply
  })), t.extraMiddleware && o.push(...t.extraMiddleware);
  const { floatingStyles: u, isPositioned: c } = il(e, n, {
    placement: t.placement ?? "bottom-start",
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
    whileElementsMounted: (v, I, k) => yl(v, I, k, { animationFrame: !0 }),
    // `transform: true` (the default) places the dropdown via
    // `transform: translate()`. We pair it with a short CSS transition
    // on transform in `useFloatingDropdownStyle` below so per-frame
    // position updates ease across small jumps instead of stuttering.
    transform: !0,
    middleware: o
  }), p = M(() => ({
    ...u.value,
    visibility: c.value ? "visible" : "hidden",
    opacity: c.value ? 1 : 0,
    transition: "opacity 80ms ease-out"
  }));
  function f() {
    if (!e.value || !n.value) return;
    const v = getComputedStyle(e.value), I = n.value;
    I.style.font = v.font, I.style.color = v.color;
  }
  return {
    floatingStyles: p,
    teleportTarget: i,
    syncFloatingFont: f
  };
}
const np = ["id", "disabled", "aria-label"], ap = { class: "multiselect__text" }, ip = ["placeholder"], op = { class: "multiselect__list" }, sp = ["checked", "disabled", "onChange"], lp = { class: "multiselect__option-label" }, rp = {
  key: 0,
  class: "multiselect__no-results"
}, up = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(!1), o = Q(null), u = Q(), c = Q(), p = Q(null), f = Q(""), { floatingStyles: v, teleportTarget: I, syncFloatingFont: k } = Rl(
      u,
      c,
      {
        sizeApply({ rects: Ie, availableWidth: C, availableHeight: O, elements: G }) {
          const B = Ie.reference.width, $ = Math.min(C, Math.max(B, 400));
          Object.assign(G.floating.style, {
            maxHeight: `${Math.max(200, O)}px`,
            minWidth: `${B}px`,
            maxWidth: `${$}px`
          });
        }
      },
      i
    ), y = M(() => {
      const Ie = t.value;
      return Ie ? Array.isArray(Ie) ? new Set(Ie.map(String)) : new Set(String(Ie).split(",").filter(Boolean)) : /* @__PURE__ */ new Set();
    }), U = M(() => t.options.map((Ie) => ({
      value: Ie.value,
      label: Ie.label ?? String(Ie.value),
      hidden: Ie.hidden ?? !1,
      disabled: Ie.disabled ?? !1
    }))), z = M(() => {
      if (!f.value) return U.value;
      const Ie = f.value.toLowerCase();
      return U.value.filter(
        (C) => (C.label ?? String(C.value)).toLowerCase().includes(Ie)
      );
    }), ye = M(() => {
      const Ie = y.value.size;
      if (Ie === 0) return t.placeholder || le("general.all");
      if (Ie === 1) {
        const C = [...y.value][0];
        return U.value.find((G) => String(G.value) === C)?.label || C;
      }
      return le("general.selected_count", { count: Ie });
    });
    function pe() {
      t.disabled || (i.value = !i.value, i.value && (f.value = "", jt(() => {
        k(), t.searchable && p.value?.focus();
      })));
    }
    function ne(Ie) {
      const C = String(Ie), O = new Set(y.value);
      O.has(C) ? O.delete(C) : O.add(C), a("update:value", [...O]);
    }
    function he(Ie) {
      const C = Ie.target;
      o.value?.contains(C) || c.value?.contains(C) || (i.value = !1);
    }
    return yn(() => document.addEventListener("click", he)), Ti(() => document.removeEventListener("click", he)), (Ie, C) => (D(), ee("div", {
      class: "multiselect",
      ref_key: "rootRef",
      ref: o
    }, [
      Pe("button", {
        ref_key: "triggerRef",
        ref: u,
        type: "button",
        class: "multiselect__trigger",
        id: t.id,
        disabled: t.disabled,
        "aria-label": t.ariaLabel,
        onClick: pe
      }, [
        Pe("span", ap, Ce(ye.value), 1)
      ], 8, np),
      (D(), _e(Li, {
        to: A(I),
        disabled: !A(I)
      }, [
        i.value ? (D(), ee("div", {
          key: 0,
          ref_key: "floatingRef",
          ref: c,
          class: "multiselect__dropdown",
          style: Yt(A(v))
        }, [
          t.searchable ? Eo((D(), ee("input", {
            key: 0,
            ref_key: "searchRef",
            ref: p,
            "onUpdate:modelValue": C[0] || (C[0] = (O) => f.value = O),
            type: "text",
            class: "multiselect__search",
            placeholder: A(le)("general.search_placeholder"),
            onClick: C[1] || (C[1] = Jn(() => {
            }, ["stop"]))
          }, null, 8, ip)), [
            [ol, f.value]
          ]) : ge("", !0),
          Pe("div", op, [
            (D(!0), ee(Ot, null, on(z.value, (O) => (D(), ee("label", {
              key: O.value,
              class: bt(["multiselect__option", { "multiselect__option--zero": O.hidden }])
            }, [
              Pe("input", {
                type: "checkbox",
                checked: y.value.has(String(O.value)),
                disabled: O.disabled,
                onChange: (G) => ne(O.value)
              }, null, 40, sp),
              Pe("span", lp, Ce(O.label), 1)
            ], 2))), 128)),
            t.searchable && z.value.length === 0 ? (D(), ee("div", rp, Ce(A(le)("general.no_matches")), 1)) : ge("", !0)
          ])
        ], 4)) : ge("", !0)
      ], 8, ["to", "disabled"]))
    ], 512));
  }
}), cp = /* @__PURE__ */ pn(up, [["__scopeId", "data-v-d0d42510"]]), dp = ["id", "name", "value", "disabled", "required", "aria-label", "aria-invalid", "aria-describedby"], fp = ["disabled", "selected"], pp = {
  key: 0,
  value: " "
}, mp = ["hidden", "value", "disabled"], gp = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(!0), o = Q(null), u = M(() => t.options.map((p) => ({
      value: p.value,
      label: p.label?.toUpperCase() ?? p.value?.toString()?.toUpperCase(),
      hidden: p.hidden ?? !1,
      disabled: p.disabled ?? !1
    }))), {
      handleSelectChange: c
    } = Zf({
      props: t,
      emit: a,
      isMounted: i
    });
    return (p, f) => (D(), ee("select", nn(p.$attrs, {
      id: t.id,
      name: t.name || t.id,
      ref_key: "inputRef",
      ref: o,
      value: t.value,
      disabled: t.readonly || t.disabled,
      required: t.required,
      "aria-label": t.ariaLabel,
      "aria-invalid": !!t.issue,
      "aria-describedby": t.errorId,
      onChange: f[0] || (f[0] = //@ts-ignore
      (...v) => A(c) && A(c)(...v))
    }), [
      Pe("option", {
        value: "",
        disabled: t.selectFirstOptionDisabled,
        selected: !t.value
      }, Ce(t.text?.select?.toUpperCase() ?? "SELECT"), 9, fp),
      t.multiEdit ? (D(), ee("option", pp, Ce(t.text?.delete?.toUpperCase() ?? "DELETE"), 1)) : ge("", !0),
      (D(!0), ee(Ot, null, on(u.value, (v) => (D(), ee("option", {
        key: v.value,
        hidden: v.hidden,
        value: v.value,
        disabled: v.disabled
      }, Ce(v.label), 9, mp))), 128))
    ], 16, dp));
  }
}), hp = ["id", "name", "value", "inputmode", "type", "placeholder", "disabled", "default", "readonly", "min", "max", "step", "autocomplete", "aria-label", "aria-invalid", "aria-describedby"], bi = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(!0), o = Q(null), {
      handleInput: u,
      handleMouseDown: c,
      handleMouseUp: p,
      handleFocus: f,
      handleBlur: v,
      handleKeydown: I,
      handleCompositionStart: k,
      handleCompositionEnd: y,
      handlePaste: U
    } = Xf({
      props: t,
      emit: a,
      isMounted: i
    }), z = (ye) => {
      const pe = ye.getBoundingClientRect(), ne = window.getComputedStyle(ye);
      return pe.width > 0 && pe.height > 0 && ne.display !== "none" && ne.visibility !== "hidden";
    };
    return yn(() => {
      gt(t.default) && (t.value === void 0 || t.value === null) && a("update:value", t.default), t.focus && o.value && z(o.value) && jt(() => o.value.focus());
    }), Ci(() => {
      i.value = !1;
    }), (ye, pe) => (D(), ee("input", nn(ye.$attrs, {
      id: t.id,
      name: t.name || t.id,
      ref_key: "inputRef",
      ref: o,
      value: t.value,
      inputmode: t.inputMode,
      type: t.inputType,
      placeholder: t.placeholder,
      disabled: t.disabled,
      default: t.default,
      readonly: t.readonly,
      min: t.min,
      max: t.max,
      step: t.inputType === "number" ? t.type === "integer" ? "1" : "any" : void 0,
      autocomplete: t.autocomplete,
      "aria-label": t.ariaLabel,
      "aria-invalid": !!t.issue,
      "aria-describedby": t.errorId,
      onInput: pe[0] || (pe[0] = //@ts-ignore
      (...ne) => A(u) && A(u)(...ne)),
      onFocus: pe[1] || (pe[1] = //@ts-ignore
      (...ne) => A(f) && A(f)(...ne)),
      onBlur: pe[2] || (pe[2] = //@ts-ignore
      (...ne) => A(v) && A(v)(...ne)),
      onKeydown: pe[3] || (pe[3] = //@ts-ignore
      (...ne) => A(I) && A(I)(...ne)),
      onCompositionstart: pe[4] || (pe[4] = //@ts-ignore
      (...ne) => A(k) && A(k)(...ne)),
      onCompositionend: pe[5] || (pe[5] = //@ts-ignore
      (...ne) => A(y) && A(y)(...ne)),
      onPaste: pe[6] || (pe[6] = //@ts-ignore
      (...ne) => A(U) && A(U)(...ne)),
      onMousedown: pe[7] || (pe[7] = //@ts-ignore
      (...ne) => A(c) && A(c)(...ne)),
      onMouseup: pe[8] || (pe[8] = //@ts-ignore
      (...ne) => A(p) && A(p)(...ne))
    }), null, 16, hp));
  }
}), bp = ["data-field-id"], vp = {
  key: 0,
  class: "input-label-group"
}, yp = {
  key: 1,
  class: "password-input-wrapper"
}, wp = ["aria-label"], kp = {
  key: 2,
  class: "clearable-input-wrapper"
}, Sp = ["aria-label", "title"], xp = ["disabled", "selected"], Ip = {
  key: 0,
  value: " "
}, Pp = ["hidden", "value", "disabled"], Cp = ["id", "name", "value", "disabled"], Lp = {
  key: 7,
  class: "slider-wrapper"
}, Tp = ["id", "name", "value", "min", "max", "step", "disabled", "readonly"], Ep = ["for"], Op = {
  key: 8,
  class: "clearable-input-wrapper clearable-input-wrapper--textarea"
}, Ap = ["id", "name", "value", "placeholder", "disabled", "readonly", "required", "rows", "autocomplete"], Fp = ["aria-label", "title"], Np = ["id", "name", "value", "placeholder", "disabled", "readonly", "required", "rows", "autocomplete"], Mp = {
  key: 2,
  class: "help-text"
}, _p = /* @__PURE__ */ xt({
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
    text: { default: () => ({ select: le("actions.select"), delete: le("actions.delete") }) },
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
  setup(e, { emit: n }) {
    const t = n, a = e, i = Q(null), o = Q(null), u = Q(!0), c = Q(a.numberFormat), p = Q(!1), f = M(() => a.custom ? "custom-" + a.id : a.id), v = M(() => `${f.value}-error`), I = M(() => a.label || a.placeholder), k = M(() => ke(a.type, a.numberFormat, p.value)), y = M(() => Je(a.type, a.numberFormat)), U = M(() => typeof a.value == "string" && a.value.length > 0), z = (te) => a.clampColor ? Wf(te) : te, ye = M(() => U.value ? z(a.value) : "#ffffff"), pe = (te) => {
      const W = te.target.value;
      t("update:value", z(W));
    }, ne = () => {
      t("update:value", null);
    }, he = M(() => {
      const te = a.value;
      if (typeof te == "number" && Number.isFinite(te)) return te;
      const W = parseFloat(te);
      return Number.isFinite(W) ? W : typeof a.min == "number" ? a.min : 0;
    }), Ie = (te) => {
      const W = te.target.value, re = parseFloat(W);
      t("update:value", Number.isFinite(re) ? re : null);
    }, C = M(() => ["string", "integer", "float", "unitDependent", "password", "email", "tel"].includes(a.type)), O = M(() => a.value !== null && a.value !== void 0 && a.value !== "");
    function G() {
      const te = C.value && ["integer", "float", "unitDependent"].includes(a.type) ? null : "";
      t("update:value", te);
    }
    const B = M(() => {
      let te = a.value;
      if (a.multiEdit && (te === 0 || te === 1)) return null;
      if (a.type !== "unitDependent" || !te) return te;
      try {
        return be({ v: te, nf: a.numberFormat });
      } catch {
        return a.numberFormat === "decimal" ? 0 : "0";
      }
    }), $ = M(() => a.options.map((te) => ({
      value: te.value,
      label: te.label || te.value?.toString(),
      hidden: te.hidden || !1,
      disabled: te.disabled || !1
    }))), P = M(() => $.value.map((te) => {
      const W = te.label ? le(te.label) : te.value?.toString();
      return {
        ...te,
        // Translate the label key first, then uppercase the translated result
        label: W?.toUpperCase() || te.value?.toString().toUpperCase()
      };
    })), R = M(() => ({
      input: !0,
      issue: a.issue || !u.value,
      warning: a.warning,
      required: a.required,
      disabled: a.disabled,
      // See the `spacing` prop. `field-spaced` predates it and is still set
      // directly by some callers, so the class is the contract, not the prop.
      "field-spaced": a.spacing === "spaced",
      "field-flush": a.spacing === "none"
    })), ie = M(() => ({
      id: f.value,
      name: a.name,
      value: a.value,
      disabled: a.disabled,
      readonly: a.readonly,
      required: a.required,
      "aria-label": I.value,
      "aria-invalid": !!a.issue,
      "aria-describedby": a.issue ? v.value : void 0
    })), Fe = M(() => ({
      ...ie.value,
      type: a.type,
      inputMode: y.value,
      inputType: k.value,
      placeholder: a.placeholder,
      allowZero: a.allowZero,
      min: a.min,
      max: a.max,
      focus: a.focus,
      numberFormat: a.numberFormat,
      default: a.default,
      disableRequiredValidation: a.disableRequiredValidation,
      autocomplete: a.autocomplete
    })), Ve = M(() => ({
      ...ie.value,
      trueValue: a.trueValue,
      falseValue: a.falseValue
    })), vt = M(() => ({
      ...ie.value,
      options: P.value,
      selectFirstOptionDisabled: a.selectFirstOptionDisabled,
      multiEdit: a.multiEdit,
      numberFormat: a.numberFormat,
      text: a.text,
      output: a.output
    })), mt = M(() => (a.text?.select || le("actions.select")).toUpperCase()), ze = M(() => (a.text?.delete || le("actions.delete")).toUpperCase()), Ye = (te) => {
      o.value = te;
    }, ct = M(() => a.labelPosition ?? (a.type === "checkbox" ? "last" : "first")), ce = (te) => a.label && a.enableLabel && ct.value === te, ke = (te, W, re) => {
      switch (te) {
        case "integer":
        case "float":
          return "number";
        case "unitDependent":
          return W === "fraction" ? "text" : "number";
        case "password":
          return re ? "text" : "password";
        case "email":
          return "email";
        case "tel":
          return "tel";
        default:
          return "text";
      }
    }, Je = (te, W) => {
      if (te === "unitDependent")
        return W === "fraction" ? "text" : "decimal";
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
    }, Se = (te) => {
      t("update:value", te);
    }, me = (te, W) => {
      te.valid === void 0 || te.valid === !0 ? (u.value = !0, t("validation", i.value, te)) : te.valid === !1 && te.message && (u.value = !1, console.warn(`Field validation error for field ${W} - ${te.message}`), t("validation", i.value, te));
    }, de = () => {
      t("blur");
    };
    return tt(() => a.numberFormat, (te, W) => {
      if (a.shouldConvertNumberFormat !== !1) {
        if (a.type === "unitDependent" && te !== W && a.value !== null && a.value !== void 0 && a.value !== "")
          try {
            const re = be({ v: a.value, nf: te });
            t("update:value", re);
          } catch {
            t("update:value", te === "decimal" ? 0 : "0");
          }
        c.value = te;
      }
    }), (te, W) => (D(), ee("div", {
      ref_key: "fieldRef",
      ref: i,
      class: bt(["input-wrapper", [R.value, te.$attrs.class]]),
      "data-field-id": f.value
    }, [
      e.type === "checkbox" ? (D(), ee("div", vp, [
        ce("first") ? (D(), _e(Fa, {
          key: 0,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: cn(() => [
            an(te.$slots, "label", {}, () => [
              dn(Ce(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ge("", !0),
        e.type === "checkbox" ? (D(), _e(Qf, nn({
          key: 1,
          ref: Ye,
          type: "checkbox"
        }, Ve.value, {
          value: e.value,
          "onUpdate:value": W[0] || (W[0] = (re) => t("update:value", re))
        }), null, 16, ["value"])) : ge("", !0),
        ce("last") ? (D(), _e(Fa, {
          key: 2,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: cn(() => [
            an(te.$slots, "label", {}, () => [
              dn(Ce(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ge("", !0)
      ])) : (D(), ee(Ot, { key: 1 }, [
        ce("first") ? (D(), _e(Fa, {
          key: 0,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: cn(() => [
            an(te.$slots, "label", {}, () => [
              dn(Ce(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ge("", !0),
        e.type === "password" ? (D(), ee("div", yp, [
          ft(bi, nn({ ref: Ye }, Fe.value, {
            name: a.name,
            "input-type": k.value,
            "input-mode": y.value,
            value: B.value,
            "disable-required-validation": e.disableRequiredValidation,
            onValidation: me,
            "onUpdate:value": Se,
            onBlur: de
          }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"]),
          Pe("button", {
            type: "button",
            class: "password-toggle c-btn--unstyled",
            "aria-label": p.value ? A(le)("general.hide_password") : A(le)("general.show_password"),
            onClick: W[1] || (W[1] = (re) => p.value = !p.value)
          }, Ce(p.value ? "🙈" : "👁"), 9, wp)
        ])) : C.value && e.clearable ? (D(), ee("div", kp, [
          ft(bi, nn({ ref: Ye }, Fe.value, {
            name: a.name,
            "input-type": k.value,
            "input-mode": y.value,
            value: B.value,
            "disable-required-validation": e.disableRequiredValidation,
            onValidation: me,
            "onUpdate:value": Se,
            onBlur: de
          }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"]),
          O.value && !e.disabled && !e.readonly ? (D(), ee("button", {
            key: 0,
            type: "button",
            class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn clearable-input__clear",
            "aria-label": A(le)("actions.clear"),
            title: A(le)("actions.clear"),
            onClick: G
          }, "×", 8, Sp)) : ge("", !0)
        ])) : C.value ? (D(), _e(bi, nn({
          key: 3,
          ref: Ye
        }, Fe.value, {
          name: a.name,
          "input-type": k.value,
          "input-mode": y.value,
          value: B.value,
          "disable-required-validation": e.disableRequiredValidation,
          onValidation: me,
          "onUpdate:value": Se,
          onBlur: de
        }), null, 16, ["name", "input-type", "input-mode", "value", "disable-required-validation"])) : e.type === "select" ? (D(), _e(gp, nn({
          key: 4,
          ref: Ye
        }, vt.value, {
          name: a.name,
          "onUpdate:value": W[2] || (W[2] = (re) => t("update:value", re))
        }), {
          default: cn(() => [
            Pe("option", {
              value: "",
              disabled: e.selectFirstOptionDisabled,
              selected: !e.value
            }, Ce(mt.value), 9, xp),
            e.multiEdit ? (D(), ee("option", Ip, Ce(ze.value), 1)) : ge("", !0),
            (D(!0), ee(Ot, null, on(P.value, (re) => (D(), ee("option", {
              key: re.value,
              hidden: re.hidden,
              value: re.value,
              disabled: re.disabled
            }, Ce(re.label), 9, Pp))), 128))
          ]),
          _: 1
        }, 16, ["name"])) : e.type === "multiselect" ? (D(), _e(cp, {
          key: 5,
          ref: Ye,
          id: f.value,
          name: a.name,
          value: e.value,
          options: $.value,
          disabled: e.disabled,
          readonly: e.readonly,
          "aria-label": I.value,
          placeholder: e.placeholder,
          searchable: a.searchable,
          "onUpdate:value": W[3] || (W[3] = (re) => t("update:value", re))
        }, null, 8, ["id", "name", "value", "options", "disabled", "readonly", "aria-label", "placeholder", "searchable"])) : e.type === "color" ? (D(), ee("input", {
          key: 6,
          id: f.value,
          name: a.name || f.value,
          ref: Ye,
          type: "color",
          value: ye.value,
          class: bt({ "color-input--empty": !U.value }),
          disabled: e.disabled,
          onChange: pe,
          onContextmenu: Jn(ne, ["prevent"])
        }, null, 42, Cp)) : e.type === "slider" ? (D(), ee("div", Lp, [
          Pe("input", {
            id: f.value,
            name: a.name || f.value,
            ref: Ye,
            type: "range",
            class: "slider-input",
            value: he.value,
            min: a.min ?? 0,
            max: a.max ?? 100,
            step: a.step ?? 1,
            disabled: e.disabled,
            readonly: e.readonly,
            onInput: Ie
          }, null, 40, Tp),
          Pe("output", {
            class: "slider-output",
            for: f.value
          }, Ce(he.value), 9, Ep)
        ])) : e.type === "textarea" && e.clearable ? (D(), ee("div", Op, [
          Pe("textarea", {
            id: f.value,
            name: a.name || f.value,
            ref: Ye,
            value: e.value,
            placeholder: e.placeholder,
            disabled: e.disabled,
            readonly: e.readonly,
            required: e.required,
            rows: e.rows,
            autocomplete: e.autocomplete,
            onInput: W[4] || (W[4] = (re) => t("update:value", re.target.value)),
            onBlur: de
          }, null, 40, Ap),
          O.value && !e.disabled && !e.readonly ? (D(), ee("button", {
            key: 0,
            type: "button",
            class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn clearable-input__clear",
            "aria-label": A(le)("actions.clear"),
            title: A(le)("actions.clear"),
            onClick: G
          }, "×", 8, Fp)) : ge("", !0)
        ])) : e.type === "textarea" ? (D(), ee("textarea", {
          key: 9,
          id: f.value,
          name: a.name || f.value,
          ref: Ye,
          value: e.value,
          placeholder: e.placeholder,
          disabled: e.disabled,
          readonly: e.readonly,
          required: e.required,
          rows: e.rows,
          autocomplete: e.autocomplete,
          onInput: W[5] || (W[5] = (re) => t("update:value", re.target.value)),
          onBlur: de
        }, null, 40, Np)) : ge("", !0),
        ce("last") ? (D(), _e(Fa, {
          key: 10,
          id: f.value,
          label: e.label,
          required: e.required
        }, {
          default: cn(() => [
            an(te.$slots, "label", {}, () => [
              dn(Ce(e.label), 1)
            ], !0)
          ]),
          _: 3
        }, 8, ["id", "label", "required"])) : ge("", !0)
      ], 64)),
      e.info ? (D(), ee("small", Mp, Ce(e.info), 1)) : ge("", !0),
      an(te.$slots, "default", {}, void 0, !0)
    ], 10, bp));
  }
}), Na = /* @__PURE__ */ pn(_p, [["__scopeId", "data-v-cb200259"]]), Dp = {
  key: 0,
  class: "loading-spinner__label"
}, $p = /* @__PURE__ */ xt({
  __name: "LoadingSpinner",
  props: {
    size: { default: "medium" },
    label: { default: "" },
    block: { type: Boolean, default: !1 },
    fullPage: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (n, t) => (D(), ee("div", {
      class: bt(["loading-spinner", [
        `loading-spinner--${e.size}`,
        {
          "loading-spinner--block": e.block || e.fullPage,
          "loading-spinner--full-page": e.fullPage
        }
      ]]),
      role: "status",
      "aria-live": "polite"
    }, [
      t[0] || (t[0] = Pe("span", {
        class: "loading-spinner__circle",
        "aria-hidden": "true"
      }, null, -1)),
      e.label ? (D(), ee("span", Dp, Ce(e.label), 1)) : ge("", !0)
    ], 2));
  }
}), Vl = /* @__PURE__ */ pn($p, [["__scopeId", "data-v-ef6d8370"]]), Rp = {
  key: 0,
  class: "action-bar"
}, Vp = { class: "add-custom" }, qp = ["disabled"], Bp = {
  key: 0,
  class: "extras-row"
}, Up = { class: "c-field-action extras-field-group" }, jp = ["disabled", "title", "onClick"], Gp = {
  key: 0,
  class: "price"
}, Wp = {
  key: 0,
  class: "formula-price"
}, Kp = {
  key: 0,
  class: "price-label"
}, Hp = /* @__PURE__ */ xt({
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
  emits: ["update-all", "set", "custom-name-added", "custom-name-deleted"],
  setup(e, { emit: n }) {
    const t = Ht({
      loader: () => import("./CatalogueBandingExtra-DAOduTTJ.js"),
      loadingComponent: () => Cu(Vl, { size: "small", label: le("ecommerce.extras.loading_banding") }),
      delay: 200
    }), a = Ht(() => import("./ObjectViewer-Bb35l8LH.js")), i = !1, o = e, u = M(() => (o.extraType === "banding" || o.extraType === "finish" || o.extraType === "planing") && !!o.catalogueKey), c = n, {
      mode: p,
      shouldShowAll: f,
      supportsFaces: v,
      supportsSides: I,
      canDelete: k,
      getLocationLabel: y,
      getInputType: U,
      getInputConfigForLocation: z,
      getSelectOptions: ye,
      getPriceDisplay: pe,
      getCalculatedPrice: ne,
      shouldShowDeleteButton: he,
      getLocationGroup: Ie,
      isLocationVisible: C,
      handleInputChange: O,
      handleDelete: G
    } = rd({
      shape: en(o, "shape"),
      extraType: o.extraType,
      allOptions: en(o, "allOptions"),
      labels: o.labels,
      userFriendlyFieldMap: o.userFriendlyFieldMap,
      allowCustomNames: o.allowCustomNames,
      customNames: en(o, "customNames"),
      enablePricing: o.enablePricing,
      pricing: o.pricing,
      displayNames: en(o, "displayNames"),
      orientationModel: o.orientationModel,
      stockGrain: o.stockGrain,
      getAvailablePricingOptions: o.getAvailablePricingOptions,
      getPrice: o.getPrice,
      formatPrice: o.formatPrice,
      findExtrasPrice: o.findExtrasPrice,
      locations: en(o, "locations"),
      locationGroups: en(o, "locationGroups")
    }), {
      newCustomName: B,
      canAddCustomName: $,
      isActionMenuDisabled: P,
      customNameActions: R,
      handleAddCustomName: ie,
      handleCustomNameAction: Fe
    } = od({
      extraType: o.extraType,
      customNames: en(o, "customNames"),
      usedNames: en(o, "usedNames"),
      allowCustomNames: o.allowCustomNames,
      getSelectOptions: ye,
      onCustomNameAdded: (ue) => c("custom-name-added", o.extraType, ue),
      onCustomNameDeleted: (ue) => c("custom-name-deleted", o.extraType, ue)
    }), {
      renderLocations: Ve,
      getInputId: vt,
      getDeleteConfig: mt
    } = sd({
      extraType: o.extraType,
      allOptions: o.allOptions,
      labels: o.labels,
      shapeIndex: o.shapeIndex || 0,
      enablePricing: o.enablePricing,
      shouldShowAll: f,
      getInputType: U,
      getInputConfig: (ue, se) => z(ue, se),
      getAllInputConfig: (ue) => z("all", ue),
      getInputConfigForLocation: z,
      canDelete: k,
      getLocationLabel: y,
      shouldShowDeleteButton: he,
      locations: en(o, "locations"),
      locationGroups: en(o, "locationGroups"),
      shape: en(o, "shape"),
      orientationModel: o.orientationModel
    }), ze = Q(!1), Ye = Q(null), ct = Q("auto"), ce = M(() => `${Ve.value.filter((se) => C(se)).map((se) => y(se)).join("|")}::${JSON.stringify(o.allOptions)}`), ke = (ue) => [...ue.querySelectorAll(":scope > .c-field-action > .input-wrapper")], Je = async () => {
      const ue = Ye.value;
      if (!ue) return;
      const se = [...ue.querySelectorAll(".extras-row")];
      ct.value = "auto", se.forEach((ot) => ke(ot).forEach((pt) => pt.style.removeProperty("--col-w"))), await jt();
      let Ze = 0;
      ue.querySelectorAll(".extras-location-label").forEach((ot) => {
        Ze = Math.max(Ze, ot.offsetWidth);
      }), Ze > 0 && (ct.value = `${Math.ceil(Ze)}px`);
      const Ae = [], Ke = se.map(ke);
      Ke.forEach((ot) => ot.forEach((pt, wt) => {
        Ae[wt] = Math.max(Ae[wt] ?? 0, pt.offsetWidth);
      })), Ke.forEach((ot) => ot.forEach((pt, wt) => {
        pt.style.setProperty("--col-w", `${Math.ceil(Ae[wt])}px`);
      }));
    };
    tt(ce, () => {
      Je();
    }, { flush: "post" });
    const Se = M(() => (ue) => {
      const se = Ie(ue);
      return se === "all" || se === "faces" || se === "sides";
    }), me = M(() => (ue) => ga(o.extraType).includes(ue) ? Ma(ue) === "face" : !1), de = M(() => (ue) => ga(o.extraType).includes(ue) ? Ma(ue) === "side" : !1), te = (ue) => {
      const se = pe(ue);
      return !!se && se !== "N/A";
    };
    function W(ue) {
      const Ze = o.shape?.extras?.[o.extraType];
      if (!Ze) return null;
      if (ue.startsWith("side.")) {
        const Ae = ue.replace(/^side\./, ""), Ke = Ze.sides?.[Ae];
        return typeof Ke == "string" && Ke ? Ke : null;
      }
      if (ue.startsWith("face.")) {
        const Ae = ue.replace(/^face\./, ""), Ke = Ze.faces?.[Ae];
        return typeof Ke == "string" && Ke ? Ke : null;
      }
      return null;
    }
    const re = (ue) => {
      const se = W(ue);
      if (!se) return null;
      const Ze = o.formulas?.[se];
      if (!Ze) return null;
      const Ae = Number(o.shape?.l) || 0, Ke = Number(o.shape?.w) || 0, ot = Number(o.shape?.t) || 0, pt = Number(o.shape?.q) || 1, wt = { partL: Ae, partW: Ke, partT: ot, partQuantity: pt }, Nt = {}, Rt = o.extraType === "banding" ? yf : o.extraType === "finish" ? If : o.extraType === "planing" ? Ef : [];
      for (const kt of Rt)
        kt.startsWith("order.") && (Nt[kt] = 0);
      if (o.extraType === "banding" && ue.startsWith("side.")) {
        const kt = ue.replace(/^side\./, "");
        return uf(df(kt, kt === "l1" || kt === "l2" ? Ae : Ke, wt, Nt), Ze);
      }
      if (o.extraType === "finish" && ue.startsWith("face.")) {
        const kt = ue.replace(/^face\./, "");
        return cf(ff(kt, Ae * Ke, wt, Nt), Ze);
      }
      if (o.extraType === "planing") {
        if (ue.startsWith("face.")) {
          const kt = ue.replace(/^face\./, "");
          return Vs(qs(`face.${kt}`, Ae * Ke, 0, 1, wt, Nt), Ze);
        }
        if (ue.startsWith("side.")) {
          const kt = ue.replace(/^side\./, ""), Vt = kt === "l1" || kt === "l2" ? Ae : Ke;
          return Vs(qs(`side.${kt}`, 0, Vt, 0, wt, Nt), Ze);
        }
      }
      return null;
    }, $e = (ue) => {
      const se = re(ue);
      return typeof se == "number" && Number.isFinite(se);
    }, Xe = (ue) => o.formatPrice ? o.formatPrice(ue) : ue.toFixed(2), We = (ue) => {
      const se = ne(ue);
      return typeof se == "number" && Number.isFinite(se) ? se : void 0;
    }, Mt = (ue) => {
      if (ga(o.extraType).includes(ue))
        return Is(o.shape, ue).quantity;
    }, At = (ue) => ga(o.extraType).includes(ue) ? Is(o.shape, ue).unit : "m", yt = M(() => (ue) => o.shape.issues?.some((se) => se.category?.includes("extras") && se.field?.some((Ze) => Ze[0] === "extras" && Ze[1] === o.extraType && Ze[2] === ue)) ?? !1);
    return yn(() => {
      const se = o.shape.extras?.[o.extraType];
      if (!se || typeof se != "object") {
        ze.value = !0, console.error(`Missing or invalid ${o.extraType} in shape`);
        return;
      }
      if (v.value && !("faces" in se)) {
        ze.value = !0, console.error(`Missing faces property in ${o.extraType}`);
        return;
      }
      if (I.value && !("sides" in se)) {
        ze.value = !0, console.error(`Missing sides property in ${o.extraType}`);
        return;
      }
      Je();
    }), (ue, se) => {
      const Ze = wa("Icon");
      return ze.value ? ge("", !0) : (D(), ee("div", {
        key: 0,
        class: bt(["extras group", [e.extraType]]),
        style: Yt({ "grid-column-end": "span " + e.partColumns })
      }, [
        e.allowCustomNames ? (D(), ee("div", Rp, [
          Pe("div", Vp, [
            ft(bi, {
              id: `${e.extraType}-custom-input-${e.shapeIndex}`,
              type: "string",
              "input-type": "text",
              value: A(B),
              placeholder: A(Jt)("ecommerce.extras.add_type", { type: A(_a)(e.extraType) }),
              style: { flex: "1" },
              "onUpdate:value": se[0] || (se[0] = (Ae) => B.value = Ae || ""),
              onKeydown: sl(A(ie), ["enter"])
            }, null, 8, ["id", "value", "placeholder", "onKeydown"]),
            Pe("button", {
              type: "button",
              class: "c-btn c-btn--primary c-btn--sm",
              disabled: !A($),
              onClick: se[1] || (se[1] = //@ts-ignore
              (...Ae) => A(ie) && A(ie)(...Ae))
            }, Ce(A(le)("actions.add")), 9, qp)
          ]),
          ft(Df, {
            "menu-items": A(R),
            icon: ["fass", "bars"],
            "show-label": !1,
            "show-chevron": !1,
            disabled: A(P),
            onAction: A(Fe)
          }, null, 8, ["menu-items", "disabled", "onAction"])
        ])) : ge("", !0),
        u.value ? (D(), _e(A(t), {
          key: 1,
          shape: o.shape,
          "shape-index": o.shapeIndex,
          "extra-type": o.extraType,
          "catalogue-key": o.catalogueKey,
          "extra-id": o.catalogueExtraId,
          "extra-name": o.extraName,
          locations: o.locations,
          "price-per-length": o.pricePerLength,
          pricing: o.pricing,
          "price-label": o.priceLabel,
          "format-price": o.formatPrice,
          "max-gap": o.catalogueMaxGap,
          "per-side": o.cataloguePerSide,
          "orientation-model": o.orientationModel,
          debug: o.debug || i
        }, null, 8, ["shape", "shape-index", "extra-type", "catalogue-key", "extra-id", "extra-name", "locations", "price-per-length", "pricing", "price-label", "format-price", "max-gap", "per-side", "orientation-model", "debug"])) : (D(), ee("div", {
          key: 2,
          ref_key: "gridRef",
          ref: Ye,
          class: bt(["inputs extras-grid grid-layout", { "has-pricing": e.enablePricing }]),
          style: Yt({ "--extras-label-w": ct.value })
        }, [
          (D(!0), ee(Ot, null, on(A(Ve), (Ae) => (D(), ee(Ot, { key: Ae }, [
            A(C)(Ae) ? (D(), ee("div", Bp, [
              Pe("div", Up, [
                Pe("label", {
                  class: bt(["extras-location-label", {
                    "group-label": Se.value(Ae),
                    "face-label": me.value(Ae),
                    "side-label": de.value(Ae),
                    "has-validation-issue": yt.value(Ae)
                  }])
                }, Ce(A(y)(Ae)), 3),
                (D(!0), ee(Ot, null, on(e.allOptions, (Ke, ot) => (D(), _e(Na, nn({
                  key: `${Ae}-${ot}`,
                  id: A(vt)(Ae, ot),
                  "data-field": `${e.extraType}-${Ae}`,
                  "data-index": e.shapeIndex,
                  "data-option-index": ot
                }, { ref_for: !0 }, A(z)(Ae, ot), {
                  "onUpdate:value": (pt) => A(O)(Ae, ot, pt)
                }), null, 16, ["id", "data-field", "data-index", "data-option-index", "onUpdate:value"]))), 128)),
                A(mt)(Ae).show ? (D(), ee("button", {
                  key: 0,
                  type: "button",
                  class: "c-btn c-btn--delete",
                  disabled: !A(mt)(Ae).enabled,
                  title: A(mt)(Ae).ariaLabel,
                  onClick: (Ke) => A(G)(Ae)
                }, [
                  ft(Ze, { icon: ["fass", "trash"] })
                ], 8, jp)) : ge("", !0)
              ]),
              e.enablePricing ? (D(), ee("div", Gp, [
                $e(Ae) ? (D(), ee("span", Wp, [
                  dn(Ce(Xe(re(Ae))), 1),
                  e.priceLabel ? (D(), ee("span", Kp, Ce(e.priceLabel), 1)) : ge("", !0)
                ])) : te(Ae) ? (D(), _e(Gf, {
                  key: 1,
                  "price-per-unit": We(Ae),
                  quantity: Mt(Ae),
                  "quantity-unit": At(Ae),
                  "price-label": e.priceLabel,
                  "format-price": o.formatPrice
                }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])) : ge("", !0)
              ])) : ge("", !0)
            ])) : ge("", !0)
          ], 64))), 128))
        ], 6)),
        o.debug || i ? (D(), _e(A(a), {
          key: 3,
          title: `${e.extraType} debug`,
          data: [{
            extraType: e.extraType,
            mode: A(p),
            catalogueKey: o.catalogueKey,
            useCataloguePicker: u.value,
            allOptions: o.allOptions,
            labels: o.labels,
            pricing: o.pricing,
            displayNames: o.displayNames,
            enablePricing: o.enablePricing,
            shapeMaterial: o.shape?.material,
            shapeStockDbId: o.shape?.stock?.db_id,
            stockExtras: o.shape?.stock?.customData?.stockExtras,
            hasGetPrice: !!o.getPrice,
            hasFindExtrasPrice: !!o.findExtrasPrice,
            locationsProp: o.locations,
            locationGroupsProp: o.locationGroups
          }],
          paths: [`${e.extraType}`],
          root: !1
        }, null, 8, ["title", "data", "paths"])) : ge("", !0)
      ], 6));
    };
  }
}), zp = /* @__PURE__ */ pn(Hp, [["__scopeId", "data-v-6320452e"]]);
function $t(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : "";
}
function Xp(e) {
  const t = (Array.isArray(e.availableThicknesses) && e.availableThicknesses.length > 0 ? e.availableThicknesses : Array.isArray(e.t) ? e.t : e.t != null ? [e.t] : []).map((a) => typeof a == "number" ? a : Number(a)).filter((a) => Number.isFinite(a));
  return [...new Set(t)].sort((a, i) => a - i);
}
function ql(e, n, t, a, i) {
  const o = [], f = (!!i && !!e && e.toUpperCase() === i.toUpperCase() ? "" : e) || (n && !!i ? "" : a);
  if (n && o.push(n), f) {
    const v = n.toLowerCase(), I = f.toLowerCase();
    n && v.includes(I) || (n && I.startsWith(v + " ") ? o.push(f.slice(n.length).trimStart()) : o.push(f));
  }
  if (t) {
    const v = t.toLowerCase(), I = v.split(/\s+/)[0] ?? "", k = `${n} ${f}`.toLowerCase();
    !(k.includes(v) || I && k.split(/\s+/).includes(I)) && (f || n) && o.push(t);
  }
  return o;
}
function Zp(e, n, t, a, i, o, u, c) {
  const p = [];
  n && p.push(n);
  const f = ql(e, t, a, i, o);
  for (const v of f)
    (!n || !n.toLowerCase().includes(v.toLowerCase())) && p.push(v);
  return p.length > 0 ? p.join(" ") : u || c;
}
function Jp(e, n, t, a, i, o, u) {
  const c = ql(e, n, t, a, i);
  return c.length > 0 ? c.join(" ") : o || u;
}
function $a(e) {
  if (!e) return {};
  const n = $t(e.customData?.stockName);
  return {
    name: $t(e.name) || n || void 0,
    brand: e.brand,
    variant: e.variant,
    material: e.material,
    finish: e.finish,
    code: e.code,
    displayName: e.displayName,
    imageUrl: e.imageUrl
  };
}
function va(e, n = {}) {
  const t = n.fallback ?? "(unnamed)";
  if (!e)
    return {
      name: t,
      fullLabel: t,
      productLabel: t,
      groupKey: "",
      thicknesses: []
    };
  const a = $t(e.name), i = $t(e.brand) || $t(n.inheritFrom?.brand), o = $t(e.material) || $t(n.inheritFrom?.material), u = $t(e.variant) || $t(n.inheritFrom?.variant), c = $t(e.finish), p = $t(e.code), f = $t(e.displayName), v = [i, o].filter(Boolean).join(" · ");
  let I;
  v && u ? I = `${v} → ${u}` : v ? I = v : u && (I = u);
  let k;
  a ? k = a : p ? k = p : u && !o && !i ? k = u : o && !u ? k = o : i && !u && !o ? k = i : k = t;
  const y = Zp(
    a,
    i,
    u,
    c,
    o,
    p,
    f,
    t
  ), U = Jp(
    a,
    u,
    c,
    o,
    p,
    f,
    t
  ), z = (() => {
    if (p && !(!a && p.toUpperCase() === k.toUpperCase()) && p.toUpperCase() !== U.toUpperCase())
      return p;
  })(), ye = `${i.toUpperCase()}|${u.toUpperCase()}|${(a || o).toUpperCase()}`, pe = $t(e.shortDescription) || $t(e.description) || void 0, ne = $t(e.imageUrl) || void 0;
  return {
    hierarchy: I,
    name: k,
    code: z,
    fullLabel: y,
    productLabel: U,
    groupKey: ye,
    brand: i || void 0,
    material: o || void 0,
    variant: u || void 0,
    finish: c || void 0,
    description: pe,
    imageUrl: ne,
    thicknesses: Xp(e)
  };
}
let zt = null;
function Yp(e, n) {
  return zt = em(e, n), zt;
}
function Qp(e) {
  if (!zt) throw new Error("Pagination not initialized");
  return {
    items: M(() => zt.getItems(e)),
    currentPage: M(() => zt.getCurrentPage(e)),
    currentIndex: M(() => zt.getCurrentIndex(e)),
    totalPages: M(() => zt.paginatedArrays.value.get(e)?.totalPages || 0),
    itemsPerPage: M(() => zt.getItemsPerPage(e)),
    resetPagination: () => zt.resetPagination(e),
    nextPage: () => zt.nextPage(e),
    previousPage: () => zt.previousPage(e),
    goToPage: (n) => zt.goToPage(e, n),
    setItemsPerPage: (n) => zt.setItemsPerPage(e, n)
  };
}
function Vv(e, n) {
  const t = Qp(e);
  return t.setItemsPerPage(n), t;
}
function em(e, n) {
  const t = /* @__PURE__ */ new Map(), a = Q({}), i = (C, O) => {
    if ("value" in O) {
      const G = n[C]?.alwaysInclude;
      tt(
        () => {
          const B = O.value;
          return G ? B.filter(($) => !G($)).length : B.length;
        },
        (B, $) => {
          const P = a.value[C];
          if (!P) return;
          const R = Math.ceil(B / P.itemsPerPage);
          if (B > $) {
            const ie = Math.ceil(B / P.itemsPerPage), Fe = P.currentPage * P.itemsPerPage;
            B > Fe && P.currentPage < ie && (P.currentPage = ie);
          } else B < $ && P.currentPage > R && (P.currentPage = Math.max(1, R));
        },
        { immediate: !1 }
      );
    }
  };
  Object.entries(e).forEach(([C, O]) => {
    const G = n[C];
    if (!G)
      throw new Error(`Missing pagination options for array: ${C}`);
    t.set(C, O), a.value[C] = {
      currentPage: G.initialPage || 1,
      itemsPerPage: G.itemsPerPage
    }, i(C, O);
  });
  const o = (C, O) => {
    const G = a.value[C];
    if (!G) return;
    const B = u(C);
    G.currentPage = Math.max(1, Math.min(O, B));
  }, u = (C) => {
    const O = t.get(C);
    if (!O) return 0;
    const G = A(O), B = a.value[C];
    if (!B) return 0;
    const $ = n[C], P = $?.alwaysInclude ? G.filter((R) => !$.alwaysInclude(R)) : G;
    return Math.max(1, Math.ceil(P.length / B.itemsPerPage));
  }, c = M(() => {
    const C = /* @__PURE__ */ new Map();
    return t.forEach((O, G) => {
      const B = A(O), $ = Array.isArray(B) ? B : [], P = a.value[G], R = n[G], ie = R?.alwaysInclude ? $.filter(R.alwaysInclude) : [], Fe = R?.alwaysInclude ? $.filter((Ye) => !R.alwaysInclude(Ye)) : $, Ve = Math.ceil(Fe.length / P.itemsPerPage), vt = (P.currentPage - 1) * P.itemsPerPage, mt = vt + P.itemsPerPage, ze = [
        ...ie,
        ...Fe.slice(vt, mt)
      ];
      C.set(G, {
        items: ze,
        currentPage: P.currentPage,
        totalPages: Ve,
        isLastPage: P.currentPage >= Ve,
        hasNextPage: P.currentPage < Ve,
        hasPreviousPage: P.currentPage > 1
      });
    }), C;
  });
  return {
    paginatedArrays: c,
    addArray: (C, O, G) => {
      t.set(C, O), a.value[C] = {
        currentPage: G.initialPage || 1,
        itemsPerPage: G.itemsPerPage
      }, n[C] = G, i(C, O);
    },
    removeArray: (C) => {
      t.delete(C);
      const O = { ...a.value };
      delete O[C], a.value = O;
    },
    hasArray: (C) => t.has(C),
    clearArrays: () => {
      t.clear(), a.value = {};
    },
    goToPage: o,
    nextPage: (C) => {
      const O = a.value[C];
      O && o(C, O.currentPage + 1);
    },
    previousPage: (C) => {
      const O = a.value[C];
      O && o(C, O.currentPage - 1);
    },
    resetPagination: (C) => {
      if (C) {
        const O = a.value[C];
        O && (O.currentPage = 1);
      } else
        Object.values(a.value).forEach((O) => {
          O.currentPage = 1;
        });
    },
    getCurrentPage: (C) => a.value[C]?.currentPage || 1,
    getCurrentIndex: (C) => {
      const O = a.value[C];
      return O ? (O.currentPage - 1) * O.itemsPerPage : 0;
    },
    getItemsPerPage: (C) => {
      const O = a.value[C];
      if (!O) throw new Error(`No pagination state found for key: ${C}`);
      return O.itemsPerPage;
    },
    setItemsPerPage: (C, O) => {
      const G = a.value[C];
      G && (G.itemsPerPage = O, o(C, G.currentPage));
    },
    getStartIndex: (C) => {
      const O = a.value[C];
      return O ? (O.currentPage - 1) * O.itemsPerPage : 0;
    },
    getItems: (C) => c.value.get(C)?.items || []
  };
}
const js = Q({
  queued: !1,
  started: !1,
  stockCount: 0,
  shapeCount: 0,
  resultCount: 0,
  complete: !1
});
function Bl() {
  return {
    progress: js,
    reset: () => {
      js.value = {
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
function tm(e) {
  const n = e.parentId;
  if (n && n !== "clone" && !n.startsWith("clone.")) return n;
  const t = e.autoId ?? "", a = t.indexOf(".");
  return `auto:${a === -1 ? t : t.slice(0, a)}`;
}
function nm(e, n = null) {
  const t = e.filter((o) => !o?.unusable && (n === null || o.used === n)), a = /* @__PURE__ */ new Map();
  for (const o of t) {
    const u = tm(o);
    a.has(u) || a.set(u, o);
  }
  return Array.from(a.values());
}
let ri = null;
function am() {
  const e = Q(null), n = Q(null), t = Q(null), a = ua([]), i = ua([]), o = ua([]), u = ua([]), c = Q([]), p = Q(null), f = ua([]), v = Q(null), I = Q(null), k = Q({});
  return {
    // All state
    jobId: e,
    saw: n,
    activeStockAutoId: t,
    shapeList: a,
    stockList: i,
    cutList: o,
    segmentList: u,
    offcuts: c,
    metadata: p,
    unusableShapes: f,
    currentCutIndex: v,
    activeShape: I,
    cuttingPlans: k,
    r: {
      saw: n,
      activeStockAutoId: t,
      jobId: e,
      shapeList: a,
      stockList: i,
      cutList: o,
      segmentList: u,
      offcuts: c,
      unusableShapes: f,
      metadata: p,
      currentCutIndex: v,
      cuttingPlans: k
    }
  };
}
function im() {
  if (ri) return ri;
  const e = am(), n = M(() => e.activeStockAutoId.value ? ct(e.activeStockAutoId.value) : []), t = M(() => !e.activeStockAutoId.value || !e.stockList.value?.length ? null : Ye(e.activeStockAutoId.value)), a = M(() => !t.value || !e.cutList.value?.length ? [] : ke(t.value.autoId)), i = M(() => !t.value || !e.segmentList.value?.length ? [] : ce(e.activeStockAutoId.value)), o = M(() => e.stockList.value?.length ? Je(e.stockList.value) : []), u = M(() => e.shapeList.value.filter((W) => W.added)), c = M(() => e.shapeList.value?.length ? e.shapeList.value.filter((W) => !W.added) : []), p = M(() => e.shapeList.value?.length ? Vc(e.shapeList.value) : []), f = M(() => e.shapeList.value?.length ? e.shapeList.value.filter((W) => !W.duplicate) : []), v = M(() => f.value.filter((W) => W.added)), I = M(() => e.stockList.value?.length ? nm(e.stockList.value, !0) : []), k = I, y = M(() => e.cutList.value?.length ? a.value.reduce((W, re) => W + re.area, 0) : 0), U = M(() => !e.stockList.value?.length || !t.value ? 0 : t.value ? t.value.area : 0), z = M(() => !e.shapeList.value?.length || !n.value ? 0 : n.value ? n.value.reduce((W, re) => W + re.area, 0) : 0), ye = M(() => !e.cutList.value?.length || !t.value ? null : t.value.cutType), pe = M(() => e.stockList.value?.length ? e.stockList.value.filter((re) => re.used && !re.isStacked) : []), ne = M(() => e.stockList.value?.length ? wl(t.value, e.stockList.value) : 0), he = M(() => {
    if (!e.stockList.value?.length) return 0;
    let W = U.value ? (y.value + z.value) / U.value : null;
    return W > 1 && (W = 1), W;
  }), Ie = M(() => e.activeStockAutoId.value && e.cuttingPlans.value?.[e.activeStockAutoId.value] || null), C = (W) => W?.saw ?? e.saw.value, O = (W) => C(W)?.cutType === "nesting", G = M(() => {
    const W = o.value, re = W.some((yt) => O(yt)), $e = W.length > 0 && W.every((yt) => O(yt)), Xe = W.length > 0 && !$e, We = W.some((yt) => C(yt)?.cutType === "beam"), Mt = W.some((yt) => {
      const ue = C(yt);
      return ue?.cutType !== "nesting" && (ue?.stockType ?? "sheet") === "sheet";
    });
    return { someNesting: re, everyNesting: $e, someRect: Xe, someBeam: We, someSheetRect: Mt, isMixed: re && Xe };
  }), B = M(() => C(t.value)?.cutType === "nesting"), $ = M(() => C(t.value)?.stockType ?? "sheet"), P = M(() => {
    const W = {};
    for (const $e of o.value) {
      const Xe = C($e)?.stockType ?? "sheet";
      W[Xe] = (W[Xe] ?? 0) + 1;
    }
    return Object.entries(W).sort(($e, Xe) => Xe[1] - $e[1])[0]?.[0] ?? "sheet";
  }), R = () => {
    e.saw.value = null, e.shapeList.value.length = 0, e.stockList.value.length = 0, e.cutList.value.length = 0, e.segmentList.value.length = 0, e.offcuts.value.length = 0, e.unusableShapes.value.length = 0, e.currentCutIndex.value = null;
  }, ie = () => {
    e.saw.value = null, e.activeStockAutoId.value = null, e.activeShape.value = null, e.metadata.value = null, e.shapeList.value = [], e.stockList.value = [], e.cutList.value = [], e.segmentList.value = [], e.offcuts.value = [], e.currentCutIndex.value = null, e.unusableShapes.value = [], e.cuttingPlans.value = {};
  }, Fe = (W, re) => {
    W in this && this[W]?.sort(Ju[re]);
  }, Ve = (W) => {
    lt(W);
  }, vt = () => {
    lt(e.shapeList);
  }, mt = () => {
    lt(e.stockList);
  }, ze = (W) => {
    if (!W?.shapeList?.some((re) => re.added)) {
      ie();
      return;
    }
    e.metadata.value = W.metadata, e.unusableShapes.value = W.unusableShapes || [];
    try {
      W?.saw && (e.saw.value = new da(W.saw));
      const re = zc(W, {
        preventAutoRotation: !0
      });
      e.stockList.value = re.stockList, e.shapeList.value = re.shapeList, e.cutList.value = re.cutList, e.segmentList.value = re.segmentList, e.offcuts.value = re.offcuts, e.cuttingPlans.value = W.cuttingPlans || {}, ["saw", "stockList", "shapeList", "cutList", "segmentList"].forEach((Xe) => lt(e[Xe])), e.activeStockAutoId.value = Je(e.stockList.value)?.[0]?.autoId || null;
    } catch (re) {
      console.error("Error updating from result", re);
    }
  }, Ye = (W) => e.stockList.value?.length ? e.stockList.value.find((re) => re.autoId === W) : null, ct = (W) => e.shapeList.value?.length ? e.shapeList.value.filter((re) => re.added && re?.stock?.autoId === W) : [], ce = (W) => e.segmentList.value?.length ? e.segmentList.value.filter(($e) => $e?.stock?.autoId === W) : [], ke = (W) => {
    const re = e?.cutList?.value;
    return !re && !re.length ? [] : re.filter(($e) => $e?.stock?.autoId === W).sort(($e, Xe) => $e?.guillotineState?.order - Xe?.guillotineState?.order);
  }, Je = (W) => W?.length ? W.filter((re) => re.used === !0) : [], Se = (W) => {
    e.activeStockAutoId.value !== W && (e.activeShape.value = null, e.activeStockAutoId.value = W);
  }, me = (W) => {
    if (W.id.endsWith(".0")) return W.autoId;
    const re = W.parentId || Zu(W.id);
    return e.shapeList.value.find((Xe) => Xe.parentId === re && Xe.id.endsWith(".0"))?.autoId || W.autoId;
  }, de = () => {
    e.saw.value = new da({
      bladeWidth: 3,
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l"
    });
    const W = {
      autoId: "1.0",
      l: 2440,
      w: 1220,
      t: 18,
      q: 1,
      used: !0
    }, re = new ai(W), $e = new Ta({
      l: 500,
      w: 500,
      t: 18,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "1.0"
    });
    $e.addToStock(re);
    const Xe = new Ta({
      l: 400,
      w: 400,
      t: 18,
      q: 1,
      x: 500,
      y: 0,
      added: !0,
      id: "2.0"
    });
    Xe.addToStock(re);
    const We = (ue) => ({
      ptxData: {
        function: 1,
        order: ue,
        isDummy: !1,
        isFirst: ue === 0,
        isLast: !1,
        technologyTable: "01"
      }
    }), At = [
      { x: 0, y: 0, l: 500, vertical: !0, stock: re, ...We(0) },
      { x: 500, y: 0, l: 500, vertical: !1, stock: re, ...We(1) },
      { x: 500, y: 500, l: 400, vertical: !0, stock: re, ...We(2) },
      { x: 900, y: 500, l: 400, vertical: !1, stock: re, ...We(3) }
    ].map((ue) => new Ps(ue)), yt = new Qu({
      l: 1500,
      w: 720,
      t: 18,
      x: 940,
      y: 0
    });
    try {
      yt.addToStock?.(re);
    } catch {
    }
    e.stockList.value = [re], e.shapeList.value = [$e, Xe], e.cutList.value = At, e.offcuts.value = [yt], e.activeStockAutoId.value = re.autoId;
  }, te = () => {
    const W = new da({
      bladeWidth: 3,
      stockType: "sheet",
      cutType: "guillotine",
      cutPreference: "l"
    }), re = new da({
      bladeWidth: 4,
      stockType: "roll",
      cutType: "nesting"
    }), $e = new da({
      bladeWidth: 3,
      stockType: "linear",
      cutType: "efficiency"
    });
    e.saw.value = W;
    const Xe = new ai({
      autoId: "1.0",
      l: 2440,
      w: 1220,
      t: 18,
      q: 1,
      used: !0,
      saw: W
    }), We = new Ta({
      l: 500,
      w: 500,
      t: 18,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "1.0"
    });
    We.addToStock(Xe);
    const Mt = new Ta({
      l: 400,
      w: 400,
      t: 18,
      q: 1,
      x: 500,
      y: 0,
      added: !0,
      id: "2.0"
    });
    Mt.addToStock(Xe);
    const At = (wt) => ({
      ptxData: {
        function: 1,
        order: wt,
        isDummy: !1,
        isFirst: wt === 0,
        isLast: !1,
        technologyTable: "01"
      }
    }), ue = [
      { x: 0, y: 0, l: 500, vertical: !0, stock: Xe, ...At(0) },
      { x: 500, y: 0, l: 500, vertical: !1, stock: Xe, ...At(1) }
    ].map((wt) => new Ps(wt)), se = new ai({
      autoId: "2.0",
      l: 1e4,
      w: 1500,
      t: 10,
      q: 1,
      used: !0,
      saw: re
    }), Ze = [
      { x: 0, y: 0 },
      { x: 600, y: 0 },
      { x: 600, y: 300 },
      { x: 300, y: 400 },
      { x: 0, y: 300 }
    ], Ae = [
      { x: 100, y: 100 },
      { x: 100, y: 200 },
      { x: 250, y: 200 },
      { x: 250, y: 100 }
    ], Ke = new Yu({
      l: 600,
      w: 400,
      t: 10,
      q: 1,
      x: 50,
      y: 50,
      added: !0,
      id: "3.0",
      outline: Ze,
      holes: [Ae]
    });
    Ke.addToStock(se);
    const ot = new ai({
      autoId: "3.0",
      l: 3e3,
      w: 90,
      t: 45,
      q: 1,
      used: !0,
      saw: $e
    }), pt = new Ta({
      l: 800,
      w: 90,
      t: 45,
      q: 1,
      x: 0,
      y: 0,
      added: !0,
      id: "4.0"
    });
    pt.addToStock(ot), e.stockList.value = [Xe, se, ot], e.shapeList.value = [We, Mt, Ke, pt], e.cutList.value = ue, e.offcuts.value = [], e.cuttingPlans.value = {
      [se.autoId]: {
        contours: [
          {
            shapeId: Ke.id,
            label: Ke.id,
            isHole: !1,
            leadIn: [],
            contour: Ke.getPositionedOutline().map((wt) => ({ ...wt, type: "cut" })),
            leadOut: []
          }
        ],
        totalCutDistance: 0,
        totalRapidDistance: 0,
        commonLineSaved: 0,
        config: {}
      }
    }, e.activeStockAutoId.value = Xe.autoId;
  };
  return ri = {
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
    // computed
    addedShapes: u,
    activeShapes: n,
    unplacedShapes: c,
    uniqueShapes: f,
    uniqueAddedShapes: v,
    unplacedShapeTally: p,
    uniqueStock: I,
    uniqueUsedStock: k,
    activeStock: t,
    activeCuts: a,
    activeCutsArea: y,
    activeCutType: ye,
    usedStock: o,
    stackedStock: pe,
    activeStockArea: U,
    activeShapeArea: z,
    activeStockStackCount: ne,
    activeTotalArea: he,
    activeSegments: i,
    cuttingPlan: Ie,
    resultComposition: G,
    activeStockIsNesting: B,
    activeStockType: $,
    majorityStockType: P,
    // methods
    getStockSaw: C,
    reset: R,
    clear: ie,
    createTestData: de,
    createMixedTestData: te,
    sortItems: Fe,
    update: Ve,
    updateShapes: vt,
    updateStock: mt,
    updateFromResult: ze,
    getStock: Ye,
    getShapes: ct,
    getSegments: ce,
    getCuts: ke,
    setActiveStockAutoId: Se,
    getInputAutoId: me
  }, ri;
}
const om = Tc(() => E({
  // Full stock - purchase entire sheet without cutting (first field after ID)
  fullStock: T(
    Y().default(!1),
    {
      label: "fields.fullStock",
      propertyPath: "fullStock",
      group: "properties",
      order: -1
    }
  ),
  // Material field
  material: T(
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
  t: T(
    je([m(), l()]).optional(),
    {
      label: "fields.t",
      propertyPath: "t",
      group: "dimensions",
      order: 0,
      allowZero: !1
    }
  ),
  // Length field
  l: Cs({
    label: "fields.l",
    placeholder: "fields.l",
    allowZero: !1
  }),
  // Width field
  w: Cs({
    label: "fields.w",
    placeholder: "fields.w",
    allowZero: !1
  }),
  // Quantity field
  q: T(
    m().int().positive().default(1),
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
  name: ec({
    placeholder: "fields.name"
  }),
  // Orientation lock field
  orientationLock: T(
    Ge(["n", "l", "w"]).default("n").optional(),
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
  banding: T(
    Y().default(!1),
    {
      label: "fields.banding",
      propertyPath: "banding",
      group: "extras",
      order: 0
    }
  ),
  // Finish options
  finish: T(
    E({
      enabled: Y().default(!1),
      type: l().optional(),
      sides: m().optional()
    }).optional(),
    {
      label: "fields.finish",
      propertyPath: "finish",
      group: "extras",
      order: 2
    }
  ),
  // Machining options
  machining: T(
    E({
      enabled: Y().default(!1),
      operations: K(Le()).optional()
    }).optional(),
    {
      label: "fields.machining",
      propertyPath: "machining",
      group: "extras",
      order: 3
    }
  ),
  // Planing button
  planing: T(
    Y().default(!1),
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
function sm(e) {
  const n = om._def.getter();
  return e === "linear" ? n.omit({
    orientationLock: !0,
    banding: !0,
    machining: !0,
    planing: !0
  }) : e === "roll" ? n.omit({
    banding: !0,
    machining: !0,
    planing: !0
  }) : n;
}
class lm {
  /**
   * Generate field metadata from a Zod schema
   * @param schema - The Zod schema to extract fields from
   * @param options - Options for field generation
   */
  generateFields(n, t) {
    const a = [], i = this.unwrapSchema(n);
    if (!this.isZodObject(i))
      return console.warn("Schema is not a ZodObject:", i), a;
    const o = i.shape;
    for (const [u, c] of Object.entries(o)) {
      if (u.startsWith("_") || this.isComputedField(c))
        continue;
      if (u === "trim" && this.isTrimField(c)) {
        const f = this.generateTrimFields(c);
        a.push(...f);
        continue;
      }
      const p = this.extractFieldMetadata(u, c);
      p && a.push(p);
    }
    return t?.sortByOrder ? a.sort((u, c) => (u.order || 999) - (c.order || 999)) : a;
  }
  /**
   * Extract metadata from a single field
   */
  extractFieldMetadata(n, t) {
    let a = t._metadata;
    const i = this.unwrapField(t);
    if (a || (a = i._metadata), a) {
      if (a.hidden)
        return null;
      const p = {
        name: n,
        type: a.type || this.getFieldType(i),
        label: a.label || this.formatLabel(n),
        description: a.description,
        required: !this.isOptional(t),
        defaultValue: a.defaultValue ?? this.getDefaultValue(t),
        ...a
      };
      return this.extractTypeSpecificMetadata(p, i), p;
    }
    const o = i._def?.description, u = this.parseFieldDescription(o), c = {
      name: n,
      type: this.getFieldType(i),
      label: u.label || this.formatLabel(n),
      description: u.description,
      required: !this.isOptional(t),
      defaultValue: this.getDefaultValue(t),
      ...u
    };
    return this.extractTypeSpecificMetadata(c, i), c;
  }
  /**
   * Get the field type from a Zod schema
   */
  getFieldType(n) {
    const t = this.unwrapField(n);
    if (t instanceof Os) {
      const a = t._def?.options || [];
      for (const i of a)
        if (i instanceof ba)
          return this.isIntegerNumber(i) ? "integer" : "number";
    }
    return t instanceof ba ? this.isIntegerNumber(t) ? "integer" : "number" : t instanceof Ec ? "string" : t instanceof Oc ? "boolean" : t instanceof As || t._def?.typeName === "ZodNativeEnum" ? "enum" : t instanceof Ac ? "array" : t instanceof oi ? "object" : "string";
  }
  /**
   * Extract constraints from a ZodNumber schema
   */
  extractNumberConstraints(n, t) {
    const a = t, i = (u) => u === Number.MAX_SAFE_INTEGER || u === Number.MIN_SAFE_INTEGER;
    if (a.minValue !== void 0 && a.minValue !== -1 / 0 && !i(a.minValue)) {
      n.min = a.minValue;
      const u = t._def?.checks?.find(
        (c) => c.constructor?.name === "$ZodCheckGreaterThan"
      );
      if (u && a.minValue === 0) {
        const c = u._zod?.def?.inclusive ?? u.inclusive;
        n.allowZero = c === !0;
      } else
        n.allowZero = a.minValue === 0;
    }
    a.maxValue !== void 0 && a.maxValue !== 1 / 0 && !i(a.maxValue) && (n.max = a.maxValue);
    const o = t._def?.checks || [];
    for (const u of o) {
      let c, p, f = !0;
      if (u.kind)
        c = u.kind, p = u.value, f = u.inclusive !== void 0 ? u.inclusive : !0;
      else if (u?._zod?.def) {
        const v = u._zod.def;
        c = v.check, p = v.value, f = v.inclusive !== void 0 ? v.inclusive : !0;
      } else
        continue;
      if (c === "min" || c === "greater_than")
        n.min === void 0 && (n.min = c === "greater_than" && !f ? p + 1e-6 : p, n.allowZero = n.min === 0);
      else if (c === "max" || c === "less_than")
        n.max === void 0 && (n.max = c === "less_than" && !f ? p - 1e-6 : p);
      else if (c === "int")
        n.step = 1;
      else if (c === "number_format") {
        const v = u?._zod?.def?.format ?? u?.format;
        (v === "safeint" || v === "int") && (n.step = 1);
      }
    }
  }
  /**
   * Extract type-specific metadata
   */
  extractTypeSpecificMetadata(n, t) {
    if (t instanceof Os) {
      const a = t._def?.options || [];
      for (const i of a)
        if (i instanceof ba) {
          this.extractNumberConstraints(n, i), n.type = "number";
          break;
        }
    } else t instanceof ba && this.extractNumberConstraints(n, t);
    if (!n.options) {
      if (t instanceof As) {
        const a = t._def || {}, i = a.entries ?? a.values ?? t.options;
        Array.isArray(i) ? n.options = i.map((o) => ({
          value: o,
          label: this.formatLabel(String(o))
        })) : i && typeof i == "object" ? n.options = Object.values(i).map((o) => ({
          value: o,
          label: this.formatLabel(String(o))
        })) : n.options = [];
      }
      if (t._def?.typeName === "ZodNativeEnum") {
        const a = t._def?.values || {};
        n.options = Object.entries(a).filter(([i]) => isNaN(Number(i))).map(([i, o]) => ({
          value: o,
          label: this.formatLabel(i)
        }));
      }
    }
  }
  /**
   * Parse field description for metadata
   */
  parseFieldDescription(n) {
    if (!n) return {};
    const t = {}, a = n.match(/^(.+?)\s*\[(.+?)\]\s*$/);
    if (a) {
      t.description = a[1].trim();
      const i = a[2].split(",");
      for (const o of i) {
        const [u, c] = o.split(":").map((p) => p.trim());
        u === "group" && (t.group = c), u === "order" && (t.order = parseInt(c)), u === "units" && (t.units = c), u === "hidden" && (t.hidden = c === "true"), u === "readonly" && (t.readonly = c === "true"), u === "placeholder" && (t.placeholder = c);
      }
    } else
      t.description = n;
    return t;
  }
  /**
   * Format a field name as a label
   */
  formatLabel(n) {
    return n.replace(/([A-Z])/g, " $1").replace(/^./, (t) => t.toUpperCase()).replace(/_/g, " ").trim();
  }
  /**
   * Check if a field is optional
   */
  isOptional(n) {
    if (n instanceof Ji || n instanceof Yi)
      return !0;
    if (n.constructor?.name === "ZodPipe" || n._def?.type === "pipe") {
      const t = n._def?.out, a = n._def?.in;
      if (t) {
        const i = this.isOptional(t);
        if (i) return i;
      }
      if (a) {
        const i = this.isOptional(a);
        if (i) return i;
      }
    }
    return n._def?.typeName === "ZodEffects" ? this.isOptional(n._def?.schema) : n instanceof Qi ? this.isOptional(n._def?.innerType) : !1;
  }
  /**
   * Check if a field is computed
   */
  isComputedField(n) {
    return n?._def?.typeName === "ZodComputed" || n?._def?.isComputed === !0;
  }
  /**
   * Unwrap schema from effects/transforms
   */
  unwrapSchema(n) {
    if (n._def?.typeName === "ZodEffects")
      return this.unwrapSchema(n._def?.schema);
    if (n._def?.typeName === "ZodLazy" || n._def?.type === "lazy") {
      const t = n._def?.getter;
      if (typeof t == "function")
        return this.unwrapSchema(t());
    }
    return n;
  }
  /**
   * Unwrap a field schema
   */
  unwrapField(n) {
    const t = n._def?.typeName, a = n.constructor.name;
    if (n instanceof Ji || n instanceof Yi)
      return this.unwrapField(n._def?.innerType);
    if (n instanceof Qi || a === "ZodDefault")
      return this.unwrapField(n._def?.innerType);
    if (t === "ZodEffects")
      return this.unwrapField(n._def?.schema);
    if (a === "ZodPipe" || n._def?.type === "pipe") {
      const i = n._def?.out;
      if (i)
        return this.unwrapField(i);
    }
    return n;
  }
  /**
   * Get default value from schema
   */
  getDefaultValue(n) {
    if (n instanceof Qi) {
      const t = n._def?.defaultValue;
      return typeof t == "function" ? t() : t;
    }
    if (n.constructor?.name === "ZodPipe" || n._def?.type === "pipe") {
      const t = n._def?.in;
      if (t)
        return this.getDefaultValue(t);
    }
    if (n instanceof Ji || n instanceof Yi) {
      const t = n._def?.innerType;
      if (t)
        return this.getDefaultValue(t);
    }
    if (n._def?.typeName === "ZodEffects") {
      const t = n._def?.schema;
      if (t)
        return this.getDefaultValue(t);
    }
    if ("_def" in n && "defaultValue" in n._def) {
      const t = n._def?.defaultValue;
      return typeof t == "function" ? t() : t;
    }
  }
  /**
   * Check if a ZodNumber schema has integer constraints
   */
  isIntegerNumber(n) {
    return n.isInt === !0 ? !0 : (n._def?.checks || []).some((a) => a.kind === "int");
  }
  /**
   * Check if schema is a ZodObject
   */
  isZodObject(n) {
    return n instanceof oi;
  }
  /**
   * Group fields by their group metadata
   */
  groupFields(n) {
    const t = /* @__PURE__ */ new Map(), a = [];
    for (const o of n)
      o.group ? (t.has(o.group) || t.set(o.group, []), t.get(o.group).push(o)) : a.push(o);
    const i = [];
    return t.forEach((o, u) => {
      i.push({
        name: u,
        label: this.formatLabel(u),
        fields: o.sort((c, p) => (c.order || 999) - (p.order || 999))
      });
    }), a.length > 0 && i.push({
      name: "general",
      label: "General",
      fields: a.sort((o, u) => (o.order || 999) - (u.order || 999))
    }), i.sort((o, u) => (o.order || 999) - (u.order || 999));
  }
  /**
   * Check if a field is a trim object (has l1, l2, w1, w2 properties)
   */
  isTrimField(n) {
    const t = this.unwrapField(n);
    if (t instanceof oi) {
      const a = t.shape;
      return "l1" in a && "l2" in a && "w1" in a && "w2" in a;
    }
    return !1;
  }
  /**
   * Generate individual field metadata for trim sides (l1, l2, w1, w2)
   */
  generateTrimFields(n) {
    const t = [], a = this.unwrapField(n);
    if (!(a instanceof oi))
      return t;
    const i = a.shape, o = ["l1", "l2", "w1", "w2"];
    for (const u of o)
      if (u in i) {
        const c = i[u], p = this.extractFieldMetadata(`trim.${u}`, c);
        p && (p.propertyPath = `trim.${u}`, p.name = `trim.${u}`, p.group || (p.group = "trim"), t.push(p));
      }
    return t;
  }
}
const Gs = new lm();
function rm(e, n = {}) {
  const t = Q([]), a = Q([]), i = Q(/* @__PURE__ */ new Map()), o = Q(/* @__PURE__ */ new Map()), u = (y) => {
    let U = Gs.generateFields(e);
    n.overrides && (U = U.map((ye) => {
      const pe = n.overrides[ye.name];
      if (pe) {
        const ne = { ...ye, ...pe };
        return pe.min === void 0 && ye.min !== void 0 && (ne.min = ye.min), pe.max === void 0 && ye.max !== void 0 && (ne.max = ye.max), ne;
      }
      return ye;
    })), o.value.clear();
    for (const ye of U)
      o.value.set(ye.name, ye);
    const z = y || n.allowedFieldIds;
    if (z && z.length > 0) {
      const ye = z, pe = /* @__PURE__ */ new Map();
      for (const he of U)
        pe.set(he.name, he);
      const ne = [];
      for (const he of ye) {
        const Ie = pe.get(he);
        Ie && ne.push(Ie);
      }
      U = ne;
    }
    n.filter && (U = U.filter(n.filter)), t.value = U, i.value.clear();
    for (const ye of U)
      i.value.set(ye.name, ye);
    n.grouped && (a.value = Gs.groupFields(U));
  };
  u();
  const c = (y) => i.value.get(y), p = (y) => o.value.get(y), f = () => o.value, v = (y, U) => {
    const z = i.value.get(y);
    z && Object.assign(z, U);
  }, I = (y) => {
    const U = c(y);
    return !(!U || U.hidden);
  }, k = (y) => {
    const U = c(y);
    if (!U) return {};
    const z = {};
    return U.required && (z.required = !0), U.type === "number" && (U.min !== void 0 && (z.min = U.min), U.max !== void 0 && (z.max = U.max)), z;
  };
  return {
    fields: M(() => t.value),
    groups: M(() => a.value),
    fieldMap: M(() => i.value),
    allFieldsMap: M(() => o.value),
    getField: c,
    getFieldMetadata: p,
    getAllFieldMetadata: f,
    updateField: v,
    isFieldVisible: I,
    getFieldValidation: k,
    regenerateFields: u
  };
}
function um(e) {
  const { stockType: n, materials: t = [], minDimension: a = 0 } = e, i = sm(n), o = {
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
  return t.length > 0 && (o.material = {
    ...o.material,
    type: "enum",
    options: t.map((u) => ({ value: u.name, label: u.name })),
    defaultValue: t[0]?.name
  }), e.orientationModel === 0 && (o.l = { ...o.l, label: "fields.long", placeholder: "fields.long" }, o.w = { ...o.w, label: "fields.short", placeholder: "fields.short" }), rm(i, {
    ...e,
    overrides: { ...o, ...e.overrides }
  });
}
const { progress: dt, reset: ui } = Bl(), jo = "sc:inflight-job", cm = 2 * 3600 * 1e3;
function Ws(e, n) {
  try {
    localStorage.setItem(jo, JSON.stringify({ jobId: e, socketId: n, queuedAt: Date.now() }));
  } catch {
  }
}
function pa() {
  try {
    localStorage.removeItem(jo);
  } catch {
  }
}
function la() {
  try {
    const e = localStorage.getItem(jo);
    if (!e) return null;
    const n = JSON.parse(e);
    return !n?.jobId || Date.now() - n.queuedAt > cm ? (pa(), null) : n;
  } catch {
    return null;
  }
}
function dm(e) {
  const n = "https://api.cutlistevo.com/", t = "https://api.cutlistevo.com/";
  let a, i = null;
  const o = /* @__PURE__ */ new Set([
    "xhr poll error",
    "xhr post error",
    "websocket error",
    "transport error",
    "transport close",
    "timeout",
    "parse error"
  ]), u = (k) => {
    const y = o.has(k?.message) ? "unreachable" : "rejected";
    k && typeof k == "object" && (k.endpoint = n, k.kind = y), console.error(
      y === "unreachable" ? `SmartCut: calculation server unreachable at ${n} — verify VITE_WS_SERVER targets the live API (not localhost) and the server is online` : `SmartCut: calculation server at ${n} rejected the connection (authentication / authorisation)`,
      {
        endpoint: n,
        kind: y,
        message: k?.message,
        description: k?.description,
        context: k?.context,
        data: k?.data
      }
    );
  }, c = () => {
    a = Fc(n, {
      withCredentials: !0,
      autoConnect: !1,
      perMessageDeflate: {
        threshold: 1024
      }
    }), a.on("connect", () => {
      e.refs?.connected && (e.refs.connected.value = !0);
      const k = la();
      k && !dt.value.complete && (i = k.jobId, dt.value.reattaching = !0, a.emit("reattach", k.jobId)), e.callbacks?.onConnect?.();
    }), a.on("connect_error", (k) => {
      u(k), e.refs?.connected && (e.refs.connected.value = !1), !dt.value.complete && la() ? dt.value.reattaching = !0 : e.refs?.thinking && (e.refs.thinking.value = !1), e.callbacks?.onConnectError?.(k);
    }), a.on("connect_timeout", (k) => {
      u(k), e.refs?.connected && (e.refs.connected.value = !1), !dt.value.complete && la() ? dt.value.reattaching = !0 : e.refs?.thinking && (e.refs.thinking.value = !1), e.callbacks?.onConnectError?.(k);
    }), a.on("disconnect", () => {
      e.refs?.connected && (e.refs.connected.value = !1), !dt.value.complete && la() && (dt.value.reattaching = !0), e.callbacks?.onDisconnect?.();
    }), a.on("result", (k) => {
      dt.value.complete = !0, dt.value.reattaching = !1, pa(), i = null, e.callbacks?.onResult?.(k), a.disconnect();
    }), a.on("queued", (k) => {
      ui(), dt.value.queued = !0, k && (i = k, Ws(k, a.id ?? null));
    }), a.on("jobInProgess", (k) => {
      k && (i = k, Ws(k, a.id ?? null), dt.value.queued = !0, dt.value.reattaching = !0, a.emit("reattach", k));
    }), a.on("reattached", () => {
      dt.value.reattaching = !1, dt.value.queued = !0;
    }), a.on("reattach-stale", (k) => {
      dt.value.reattaching = !1, pa(), i = null, ui(), e.callbacks?.onStale?.(k?.jobId);
    }), a.on("cancelled", () => {
      dt.value.reattaching = !1, pa(), i = null, ui();
    }), a.on("started", () => {
      dt.value.started = !0, dt.value.reattaching = !1;
    }), a.on("progress", (k) => {
      dt.value.reattaching = !1, k?.data?.message === "result" ? dt.value.resultCount++ : (dt.value.stockCount = k.data.stockCount, dt.value.shapeCount = k.data.shapeCount), k?.data?.phase && (dt.value.phase = k.data.phase), k?.data?.placed !== void 0 && (dt.value.placed = k.data.placed, dt.value.total = k.data.total);
    }), a.on("user", (k) => {
      e.callbacks?.onUser?.(k);
    }), a.on("error", (k) => {
      e.refs?.thinking && (e.refs.thinking.value = !1), pa(), i = null, ui(), e.callbacks?.onError?.(k);
    });
  }, p = () => a?.disconnect(), f = () => a?.connect(), v = (k) => {
    const y = k ?? i ?? la()?.jobId;
    y && (i = y, a?.connected ? a.emit("reattach", y) : a?.connect());
  }, I = () => {
    const k = la(), y = i ?? k?.jobId;
    if (y) {
      try {
        const U = k?.socketId ?? a?.id ?? "", z = U ? `?socketId=${encodeURIComponent(U)}` : "";
        navigator.sendBeacon?.(`${t}v3/job/${y}/cancel${z}`);
      } catch {
      }
      pa(), i = null;
    }
  };
  return c(), {
    socket: a,
    connect: f,
    disconnect: p,
    reattach: v,
    cancel: I
  };
}
const fm = new Ro({});
function zn(e) {
  return e != null && e !== !1 && e !== "";
}
function pm(e, n) {
  if (e.grain) return String(e.grain);
  if (!n) return "";
  const t = e.orientationLock;
  return t !== "l" && t !== "w" ? "" : t === n ? n : n === "l" ? "w" : "l";
}
function Go(e, n) {
  const t = Number(e.l) || 0, a = Number(e.w) || 0, i = Number(e.longSide) || Math.max(t, a), o = Number(e.shortSide) || Math.min(t, a), u = e.extras?.banding?.sides ?? {}, c = (zn(u.l1) ? 1 : 0) + (zn(u.l2) ? 1 : 0), p = (zn(u.w1) ? 1 : 0) + (zn(u.w2) ? 1 : 0), f = {
    // Core dimensions
    l: t,
    w: a,
    t: Number(e.t) || 0,
    q: Number(e.q) || 1,
    longSide: i,
    shortSide: o,
    // Basic properties
    material: e.material || e.selectedMaterial?.name || "",
    name: e.name || "",
    grain: pm(e, n?.stockGrain),
    fullStock: !!e.fullStock,
    // Banded-side counts (the feasibility surface)
    bandedLongSides: c,
    bandedShortSides: p,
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
    hasBanding: !!(e.extras?.banding?.sides && Object.values(e.extras.banding.sides).some((v) => zn(v))),
    hasFinish: !!(e.extras?.finish?.faces && Object.values(e.extras.finish.faces).some((v) => zn(v))),
    hasPlaning: !!(e.extras?.planing?.faces && Object.values(e.extras.planing.faces).some((v) => zn(v))),
    hasMachining: !!e.machining,
    // Nested machining object for dot-notation access
    machining: {
      holes: e.machining?.holes?.length || 0,
      corners: e.machining?.corners?.length || 0
    }
  };
  return f["extras.banding.sides.l1"] = f.extras.banding.sides.l1, f["extras.banding.sides.l2"] = f.extras.banding.sides.l2, f["extras.banding.sides.w1"] = f.extras.banding.sides.w1, f["extras.banding.sides.w2"] = f.extras.banding.sides.w2, f["extras.finish.faces.a"] = f.extras.finish.faces.a, f["extras.finish.faces.b"] = f.extras.finish.faces.b, f["extras.planing.faces.a"] = f.extras.planing.faces.a, f["extras.planing.faces.b"] = f.extras.planing.faces.b, f["machining.holes"] = f.machining.holes, f["machining.corners"] = f.machining.corners, f;
}
function Wo(e, n) {
  const t = (e ?? "").trim();
  if (!t) return !0;
  const a = t.startsWith("=") ? t.substring(1).trim() : t;
  if (!a) return !0;
  try {
    return !!fm.evaluateExpression(a, n);
  } catch (i) {
    return console.warn("[part-predicate] formula evaluation failed (passing fail-open):", { formula: e, err: i }), !0;
  }
}
const On = E({
  min: m().min(0).optional(),
  max: m().min(0).optional()
}).optional(), mm = E({
  // Location identifier (e.g., 'side.l1', 'face.a')
  location: l().min(1),
  // Dimension constraints for this location
  longSide: On,
  shortSide: On,
  t: On,
  // Formula-based validation
  formula: l().optional(),
  // Custom message for this location
  message: l().optional()
}), so = E({
  // Shape dimension constraints (type-level, apply to all locations by default)
  longSide: On,
  shortSide: On,
  t: On,
  // thickness
  // Formula-based validation using JavaScript expression
  // Formula can reference: longSide, shortSide, t
  // Examples: "(longSide * shortSide) > 100000", "t >= 12 && longSide < 2400"
  formula: l().optional(),
  // Custom validation message (optional)
  message: l().optional(),
  // Location-specific rules (override type-level rules for specific locations)
  locations: K(mm).optional()
}), gm = E({
  banding: so.optional(),
  finish: so.optional(),
  planing: so.optional()
}).optional();
function hm(e) {
  return e.formula ? "" : Fo({
    dimensionName: No(e.dimension),
    constraint: e.constraint,
    limit: e.limit,
    value: e.value
  });
}
function bm(e, n, t) {
  const a = n.charAt(0).toUpperCase() + n.slice(1);
  return e.formula ? `${a} does not meet the validation requirements` : Fo({
    dimensionName: No(e.dimension),
    constraint: e.constraint,
    limit: e.limit,
    value: e.value,
    subject: a,
    location: e.location
  });
}
function vm(e, n, t) {
  if (e?.locations?.length) {
    const a = e.locations.find((i) => i.location === n);
    if (a)
      return { rule: a, message: a.message, source: "location" };
  }
  if (t?.length) {
    for (const a of t)
      if (a.rules && a.locations.includes(n))
        return { rule: a.rules, message: a.rules.message, source: "group" };
  }
  return { rule: e || {}, message: e?.message, source: "type" };
}
function ym(e, n, t, a, i) {
  const { rule: o, message: u, source: c } = vm(n, t, a), p = [], f = (I, k, y) => {
    k == null || y === void 0 || (y.min !== void 0 && k < y.min && p.push({
      valid: !1,
      dimension: I,
      value: k,
      constraint: "min",
      limit: y.min,
      location: t
    }), y.max !== void 0 && k > y.max && p.push({
      valid: !1,
      dimension: I,
      value: k,
      constraint: "max",
      limit: y.max,
      location: t
    }));
  };
  f("longSide", e.longSide, o.longSide), f("shortSide", e.shortSide, o.shortSide);
  const v = typeof e.t == "string" ? parseFloat(e.t) : e.t;
  return isNaN(v) || f("t", v, o.t), o.formula && (Wo(o.formula, Go(e, { stockGrain: i?.stockGrain })) || p.push({
    valid: !1,
    dimension: "longSide",
    // placeholder; `formula` is the real signal
    value: e.longSide || 0,
    constraint: "min",
    limit: 0,
    location: t,
    formula: !0
  })), {
    valid: p.length === 0,
    violations: p,
    message: u,
    source: c
  };
}
const { addNotice: ra } = Oi();
let lo = null;
function wm() {
  return lo || (lo = Pl()), lo;
}
function Ks(e) {
  return e.filter((n) => n?.l || n?.w);
}
function km(e) {
  return !!e && "locations" in e && Array.isArray(e.locations);
}
async function Sm(e) {
  const n = e.t, t = [];
  try {
    const { inputs: a, validateInputShapes: i, validateInputStock: o } = wm(), u = e.inputShapes ?? a.inputShapes.value, c = e.inputStock ?? a.inputStock.value, p = e.inputUserGroups ?? a.inputUserGroups?.value ?? [], f = Ks(u), v = Ks(c);
    f.forEach((O) => O.isNew = !1), v.forEach((O) => O.isNew = !1);
    let I;
    if (e.useInventory && e.selectedSaw)
      I = e.selectedSaw;
    else if (e.inputSaw instanceof un) {
      const O = e.inputSaw.validate();
      t.push(...O), I = e.inputSaw.toData();
    } else {
      I = e.inputSaw;
      const O = new da(I);
      t.push(...O.issues);
    }
    const k = "__default", y = new Map((e.materials ?? []).map((O) => [O.id, O])), U = (O) => e.sawFor?.(O) ?? (O.materialId ? y.get(O.materialId)?.saw : void 0) ?? I, z = (O) => U(O)?.cutType === "nesting", ye = (O) => O.materialId && y.get(O.materialId)?.saw ? O.materialId : k, pe = [...f, ...v].some((O) => ye(O) !== k);
    if (!e.isAdmin && !e.shared) {
      const O = Si(f.filter((ie) => !z(ie))), G = Si(f.filter((ie) => z(ie))), B = e.maxRect ?? e.maxShapes ?? 1 / 0, $ = e.maxNesting ?? e.maxShapes ?? 1 / 0, P = B !== 1 / 0 && O > B, R = $ !== 1 / 0 && G > $;
      if (P || R)
        return ra({
          type: "error",
          message: n("errors.validation.above_max_parts"),
          // Name the bucket(s) that tripped so a mixed job isn't left
          // guessing which count to reduce.
          additional: [
            ...P ? [`Parts: ${O} / ${B}`] : [],
            ...R ? [`Nesting parts: ${G} / ${$}`] : []
          ]
        }), e.onLimit?.(), { valid: !1, issues: t };
    }
    if (!f.length)
      return ra({
        type: "error",
        message: n("errors.validation.no_parts_list")
      }), { valid: !1, issues: t };
    if (!e.useInventory && !v.length)
      return ra({
        type: "error",
        message: n("errors.validation.no_stock")
      }), { valid: !1, issues: t };
    if (e.materials?.length) {
      const O = new Set(
        [...f, ...v].map((G) => G.materialId).filter((G) => !!G)
      );
      for (const G of e.materials) {
        if (!G.saw || !O.has(G.id)) continue;
        const B = G.name || G.id;
        try {
          const $ = new un(G.saw), P = [...$.validate(), ...$.warnings ?? []];
          for (const R of P)
            t.push(new ht({
              category: ["saw"],
              type: R.type,
              message: `Material "${B}": ${n(R.message)}`,
              shouldTranslate: !1
            }));
        } catch ($) {
          t.push(new ht({
            category: ["saw"],
            message: `Material "${B}": invalid saw configuration — ${$?.message ?? "could not be parsed"}`,
            shouldTranslate: !1
          }));
        }
      }
    }
    const ne = (O) => O.outline;
    for (const O of f) {
      const G = ne(O);
      if (!(Array.isArray(G) && G.length >= 3)) continue;
      const $ = U(O)?.cutType;
      if (!$ || $ === "nesting") continue;
      const P = O.materialId ? y.get(O.materialId) : void 0;
      t.push(new ht({
        item: O,
        category: ["part"],
        message: P ? `This part has a shaped outline but its material ("${P.name || P.id}") is set to rectangular cutting — switch the material to nesting, or square the part off.` : "This part has a shaped outline but the job is set to rectangular cutting — switch the cutting style to nesting in Options, or square the part off.",
        shouldTranslate: !1
      }));
    }
    if (!e.useInventory && e.materials) {
      const O = new Set(
        v.map((P) => P.materialId).filter((P) => !!P)
      ), G = new Set(
        v.map((P) => String(P.material ?? "").trim().toLowerCase()).filter((P) => !!P)
      ), B = v.some((P) => !P.materialId || !y.get(P.materialId)?.saw), $ = /* @__PURE__ */ new Set();
      for (const P of f) {
        const R = P.materialId || null;
        if (!R) {
          B || $.add(null);
          continue;
        }
        if (O.has(R)) continue;
        const ie = (y.get(R)?.name || String(P.material ?? "")).trim().toLowerCase();
        ie && G.has(ie) || $.add(R);
      }
      for (const P of $) {
        const R = P ? y.get(P)?.name || "this material" : null;
        t.push(new ht({
          category: ["stock"],
          message: P ? `No stock for material "${R}" — parts use it, so add at least one stock row on that material.` : "Some parts have no material — add at least one stock row without a material for them.",
          shouldTranslate: !1
        }));
      }
    }
    if (pe) {
      u.forEach((B) => {
        B.issues.length = 0;
      }), c.forEach((B) => {
        B.issues = [];
      });
      const O = /* @__PURE__ */ new Map(), G = (B) => {
        const $ = ye(B);
        let P = O.get($);
        if (!P) {
          const R = $ === k ? I : U(B);
          P = { saw: R, inputSaw: new un(R), shapes: [], stock: [] }, O.set($, P);
        }
        return P;
      };
      f.forEach((B) => G(B).shapes.push(B)), v.forEach((B) => G(B).stock.push(B));
      for (const B of O.values()) {
        for (const P of B.shapes)
          P.validate({
            inputStockList: B.stock,
            index: f.indexOf(P),
            stockType: B.saw.stockType ?? null,
            partTrim: 0,
            useInventory: e.useInventory ?? !1,
            saw: B.inputSaw
          });
        if (B.shapes.length && dl(B.shapes, B.stock, B.inputSaw), !e.useInventory)
          for (const P of B.stock)
            P.validate({ saw: B.saw }, v.indexOf(P));
        const $ = Number(B.saw?.bladeWidth);
        if (Number.isFinite($) && $ > 0 && B.shapes.length) {
          const P = B.shapes.map((R) => Math.min(Number(R.l), Number(R.w))).filter((R) => Number.isFinite(R) && R > 0).sort((R, ie) => R - ie);
          if (P.length) {
            const R = P[Math.floor(P.length / 2)];
            $ / R > Il && t.push(new ht({
              category: ["saw"],
              type: "warning",
              message: "errors.validation.blade_width_units",
              params: { blade: $ }
            }));
          }
        }
      }
      t.push(...f.flatMap((B) => B.issues)), t.push(...v.flatMap((B) => B.issues)), !e.useInventory && !v.some((B) => Number(B.q) > 0 || B.autoAdd) && t.push(new ht({
        category: ["stock"],
        message: "errors.validation.no_stock"
      }));
    } else {
      const O = i({
        saw: I,
        partTrim: be({ v: e.partTrim }),
        useInventory: e.useInventory,
        inputShapesOverride: f
      });
      if (t.push(...O), !e.useInventory) {
        const G = o(I);
        t.push(...G);
      }
    }
    if (e.useInventory && e.materialStore)
      for (const O of f)
        O.material || t.push(new ht({
          item: O,
          category: ["part"],
          message: "errors.validation.business.no_material"
        }));
    if (p.length > 0) {
      p.forEach((G) => G.populateParentID(f));
      const O = Jc(p, f);
      t.push(...O);
    }
    await Im(f, e, t);
    const he = mo(t);
    if (he.length > 0) {
      const O = {
        saw: he.filter((G) => G.category?.includes("saw")),
        stock: he.filter((G) => G.category?.includes("stock")),
        part: he.filter((G) => G.category?.includes("part") && !G.category?.includes("extras")),
        extras: he.filter((G) => G.category?.includes("extras")),
        group: he.filter((G) => G.category?.includes("group"))
      };
      for (const [G, B] of Object.entries(O))
        B.length > 0 && ra({
          type: "error",
          message: n("errors.validation.inputs_issue", { 0: G }),
          additional: B.map(($) => n($.message))
        });
      return { valid: !1, issues: t };
    }
    const Ie = {
      inputSaw: I,
      inputShapes: f.map((O) => O.toData()),
      inputStock: v.map((O) => O.toData()),
      inputGroups: p.map((O) => O.toData()),
      enableEvo: !0,
      useInventory: e.useInventory || !1
    }, C = Dd.safeParse(Ie);
    return C.success ? {
      valid: !0,
      issues: t,
      sawData: I,
      cleanedShapes: f,
      cleanedStock: v
    } : (console.error("[Validation] Zod validation failed:", C.error.issues), ra({
      type: "error",
      message: n("errors.validation.invalid_data_structure"),
      additional: C.error.issues.map((O) => `${O.path.join(".")}: ${O.message}`)
    }), { valid: !1, issues: t });
  } catch (a) {
    return console.error("[Validation] error:", a), ra({
      type: "error",
      message: n("errors.general.unexpected"),
      additional: [a?.message ?? ""]
    }), { valid: !1, issues: t };
  }
}
function xm(e, n) {
  const t = [], a = e.extras;
  if (!a) return t;
  if (n === "banding" && a.banding?.sides)
    for (const [i, o] of Object.entries(a.banding.sides))
      o !== void 0 && o !== !1 && o !== "" && t.push(`side.${i}`);
  else if (n === "finish" && a.finish?.faces)
    for (const [i, o] of Object.entries(a.finish.faces))
      o !== void 0 && o !== !1 && o !== "" && t.push(`face.${i}`);
  else if (n === "planing") {
    if (a.planing?.faces)
      for (const [i, o] of Object.entries(a.planing.faces))
        o !== void 0 && o !== !1 && o !== "" && t.push(`face.${i}`);
    if (a.planing?.sides)
      for (const [i, o] of Object.entries(a.planing.sides))
        o !== void 0 && o !== !1 && o !== "" && t.push(`side.${i}`);
  }
  return t;
}
async function Im(e, n, t) {
  if (!n.findExtrasPrice)
    return;
  const a = [
    { type: "banding", pricing: n.bandingPricing },
    { type: "finish", pricing: n.finishPricing },
    { type: "planing", pricing: n.planingPricing }
  ];
  for (const i of e)
    for (const { type: o, pricing: u } of a) {
      const c = n.getShapeExtrasPricing?.(i, o) ?? u;
      if (n.extrasValidationRules && tc.hasExtras(i, o)) {
        const I = n.extrasValidationRules?.[o], k = n.extrasLocationGroups?.[o], y = km(I) && I.locations.length > 0, U = k?.some((z) => z.rules);
        if (y || U) {
          const z = xm(i, o), ye = (k || []).map((he) => ({
            id: he.id,
            locations: he.locations,
            rules: he.rules
          })), pe = I || {}, ne = /* @__PURE__ */ new Set();
          for (const he of z) {
            const Ie = ym(
              i,
              pe,
              he,
              ye,
              { stockGrain: n.stockGrainFor?.(i) ?? "" }
            );
            if (!Ie.valid) {
              if (Ie.source === "group") {
                const C = ye.find(
                  (O) => O.rules && O.locations.includes(he)
                );
                if (C && ne.has(C.id))
                  continue;
                C && ne.add(C.id);
              }
              if (Ie.message) {
                const C = new ht({
                  item: i,
                  category: ["part", "extras"],
                  message: Ls(Ie.violations.map(hm), Ie.message),
                  field: [["extras", o, he]],
                  shouldTranslate: !1
                });
                t.push(C);
              } else
                Ie.violations.forEach((C) => {
                  const O = bm(C, o), G = new ht({
                    item: i,
                    category: ["part", "extras"],
                    message: O,
                    field: [["extras", o, he]],
                    shouldTranslate: !1
                  });
                  t.push(G);
                });
            }
          }
        } else {
          const z = nc(i, o, n.extrasValidationRules);
          if (!z.valid) {
            const ye = (pe) => t.push(new ht({
              item: i,
              category: ["part", "extras"],
              message: pe,
              field: [["extras", o]],
              shouldTranslate: !1
            }));
            z.message ? ye(Ls(
              z.violations.map(ac),
              z.message
            )) : z.violations.forEach((pe) => ye(ic(o, pe)));
          }
        }
      }
      if (!c || !Object.keys(c).length)
        continue;
      const p = n.getShapeExtrasCodes?.(i, o), f = oc(i, o, c, n.findExtrasPrice, p);
      f.valid || f.incompleteLocations.forEach((v) => {
        t.push(new ht({
          item: i,
          category: ["part", "extras"],
          message: "errors.extras.selection_incomplete",
          params: {
            extraType: `extras.${o}`,
            // Translation key for extra type (banding, finish, planing)
            location: sc(v, { returnKey: !0 })
            // Translation key for location
          },
          field: [["extras", o, v]]
        }));
      });
    }
}
const Pm = ["decor", "width", "thickness", "boardThickness"];
new Set(Pm);
const Cm = ["banding", "finish", "planing", "machining"], Lm = /* @__PURE__ */ new Set(["st", "p", "mm", "mb", "tm", "sm", "pm", "pa", "li", "ro", "r2"]), Tm = 15;
function Io(e) {
  return e.trim().toLowerCase().split(/[\s_-]+/).filter(Boolean);
}
function Em(e) {
  return /[a-z]/.test(e) && /\d/.test(e);
}
function Hs(e) {
  return Io(e).filter((n) => !Lm.has(n) && n.length > 1);
}
function Om(e, n) {
  let t = 0;
  const a = Math.min(e.length, n.length);
  for (; t < a && e[t] === n[t]; ) t++;
  return t;
}
function Am(e) {
  return e ? typeof e == "string" ? { name: e } : e : {};
}
function qv(e, n) {
  const t = Am(n);
  if (!t.name && !t.code && !t.material && !t.description || e.decors.length === 0) return null;
  if (t.name) {
    const p = t.name.trim().toLowerCase();
    if (p) {
      const f = e.decors.find((v) => v.value.toLowerCase() === p);
      if (f) return { value: f.value, score: 1e3, matchedOn: ["name"] };
    }
  }
  const a = /* @__PURE__ */ new Set();
  for (const p of [t.name, t.material, t.description, t.code])
    if (p)
      for (const f of Hs(p)) a.add(f);
  const i = t.code || t.material ? Io(t.code || t.material || "") : [];
  let o = null, u = 0, c = [];
  for (const p of e.decors) {
    const f = Hs(p.value);
    let v = 0;
    const I = [];
    if (t.name) {
      const y = t.name.trim().toLowerCase(), U = p.value.toLowerCase();
      y && (y.includes(U) || U.includes(y)) && (v += 200, I.push("name-substring"));
    }
    let k = 0;
    for (const y of f)
      a.has(y) && (v += Em(y) ? 20 : 5, k++);
    if (k > 0 && I.push("tokens"), t.color && p.color && t.color.trim().toLowerCase() === p.color.trim().toLowerCase() && (v += 30, I.push("color")), i.length > 0) {
      let y = 0;
      for (const U of e.rows) {
        if ((U.decor?.name ?? "") !== p.value) continue;
        const z = Om(i, Io(U.code));
        z > y && (y = z);
      }
      y >= 2 && (v += y * 15, I.push("code-prefix"));
    }
    v > u && (u = v, o = p, c = I);
  }
  return !o || u < Tm ? null : { value: o.value, score: u, matchedOn: c };
}
const ka = {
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
}, Ul = Object.entries(ka).filter(([, e]) => e.inheritable).map(([e]) => e), Fm = Ul.filter((e) => ka[e].storeDefault), Nm = Object.fromEntries(
  Fm.map((e) => [e, ka[e].storeDefault])
);
new Set(
  Object.values(Nm).map((e) => e.split(".")[0])
);
new Set(
  Ul.filter((e) => ka[e].blankIsValue)
);
Object.entries(ka).filter(([, e]) => e.queryable && Object.values(e.queryable).some(Boolean)).map(([e]) => e);
const Mm = Object.entries(ka).filter(([, e]) => e.libraryOverridable).map(([e]) => e);
new Set(Mm);
const _m = [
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
new Set(_m);
const Dm = Cm, $m = (e) => e.charAt(0).toUpperCase() + e.slice(1), Rm = Dm.map((e) => ({
  key: `extras.${e}`,
  label: $m(e),
  extrasType: e
}));
new Set(Rm.map((e) => e.key));
const Vm = 4;
Array.from(
  { length: Vm },
  (e, n) => n + 1
);
function jl(e) {
  return typeof e == "string" && e.includes(",");
}
function Po(e) {
  if (!jl(e)) return null;
  const n = e.split(",").map((i) => parseFloat(i.trim()));
  if (n.length !== 2) return null;
  const [t, a] = n;
  return !Number.isFinite(t) || !Number.isFinite(a) || t <= 0 || a <= 0 ? null : { base: t, double: a };
}
const qm = "bondedLayers";
function ma(e) {
  const n = e?.customData?.bondedThickness;
  return Po(n) ? n : jl(e?.t) && Po(e?.t) ? e.t : null;
}
function Bm(e) {
  const n = Po(ma(e));
  return n ? n.base : null;
}
function Um(e, n, t, a = (i) => Number(i)) {
  if (!(!n.length || !t.length))
    for (const i of e) {
      if (i.t === void 0 || i.t === null || i.t === "") continue;
      const o = a(i.t), u = n.findIndex((f) => a(f) === o);
      if (u === -1) continue;
      const c = t.find((f) => f.includes(u));
      if (!c) continue;
      const p = Math.min(...c.map((f) => a(n[f])));
      if (o > p) {
        const f = o / p;
        i.q = a(i.q) * f, i.notes = `Bond to form ${o}`, i.t = p, i.customData = { ...i.customData ?? {}, [qm]: f };
      }
    }
}
new Ro({});
function zs(e, n, t) {
  const a = [], i = e.filter((o) => o.enabled !== !1);
  for (let o = 0; o < n.length; o++) {
    const u = n[o], c = Go(u, { stockGrain: t?.stockGrains?.[o] });
    for (const p of i)
      Wo(p.formula, c) || a.push({
        partIndex: o,
        partName: u.name || void 0,
        ruleName: p.name || void 0,
        message: p.message
      });
  }
  return {
    valid: a.length === 0,
    errors: a
  };
}
const Gl = {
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
}, jm = [
  "barcode1",
  "barcode2",
  "order",
  "room",
  "drawing",
  "pallet",
  "colour",
  "productInfo",
  "productNumber"
], Co = [
  "barcode1",
  "barcode2",
  "room",
  "pallet",
  "drawing",
  "order",
  "colour",
  "productInfo",
  "productNumber"
], Wl = [
  "customer"
], Gm = "label", Ko = [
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
], Wm = Ko.map((e) => e.id), Km = Ko.map((e) => ({ value: e.id, label: e.label })), Kl = Ge([
  "full_stock",
  "part_area",
  "cut_length",
  "full_stock_plus_cut_length",
  "full_stock_plus_num_parts",
  "full_stock_plus_part_perimeter",
  "roll_length"
]), Oe = (e) => Y().nullish().default(e);
E({
  // `required: true` is the FORM hint; the write accepts '' (new orgs are seeded with '' and the
  // save is debounced mid-typing). The `settings` validator reports a missing name / email.
  name: T(l().nullish(), {
    label: "Company Name",
    placeholder: "Enter your company name",
    info: "This will be displayed on your checkout page",
    required: !0,
    order: 1
  }),
  contactEmail: T(l().email().or(ut("")).nullish(), {
    label: "Contact Email",
    placeholder: "support@yourcompany.com",
    info: "Customer inquiries will be sent to this email",
    required: !0,
    order: 2
  }),
  phone: T(l().nullish(), {
    label: "Phone Number",
    placeholder: "+1 (555) 123-4567",
    info: "Optional phone number for customer contact",
    order: 3
  }),
  address: T(l().nullish(), {
    label: "Business Address",
    placeholder: "123 Main St, City, State ZIP",
    info: "Your business address (optional)",
    type: "textarea",
    order: 4
  }),
  // Shown with the VAT number (Pricing → Tax) in the storefront footer — the details a
  // Dutch or UK trader is obliged to show on a shop.
  companyNumber: T(l().nullish(), {
    label: "Company Registration Number",
    placeholder: "KvK 12345678 / Companies House 01234567",
    info: "Your KvK, Companies House or equivalent registration number. Shown in the storefront footer with your address, email, phone and VAT number.",
    order: 5
  }),
  // A VAT registration is public information and most traders want it on the shop, but a shop
  // that is not VAT registered — or that would rather not show the number — can turn it off. The
  // number itself lives in Pricing → Tax; this only decides whether the footer prints it.
  showVatNumber: T(Oe(!0), {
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
  pageTitle: T(l().nullish(), {
    label: "Page Title",
    placeholder: "Lenselink Zaaglijst — panelen op maat",
    info: "Shown as the headline in Google and on shared links. Leave blank to use your company name.",
    order: 7
  }),
  metaDescription: T(l().nullish(), {
    label: "Meta Description",
    placeholder: "Order sheet materials cut to your exact sizes, delivered across the Netherlands and Belgium.",
    info: "The sentence under the headline in a search result. Around 150 characters reads best.",
    type: "textarea",
    order: 8
  })
});
const Hm = E({
  button: T(l().nullish().default("#0e7fa6"), {
    label: "Button Color",
    info: "Primary button background color",
    type: "color",
    order: 1
  }),
  buttonText: T(l().nullish().default("#ffffff"), {
    label: "Button Text Color",
    info: "Text color on buttons",
    type: "color",
    order: 2
  }),
  headerBackground: T(l().nullish(), {
    label: "Header Background",
    info: "Background color for the header",
    type: "color",
    order: 3
  }),
  headerText: T(l().nullish(), {
    label: "Header Text Color",
    info: "Text color in the header",
    type: "color",
    order: 4
  }),
  partA: T(l().nullish(), {
    label: "Part Color A",
    info: "Primary color for parts",
    type: "color",
    order: 5
  }),
  partB: T(l().nullish(), {
    label: "Part Color B",
    info: "Secondary color for parts",
    type: "color",
    order: 6
  }),
  stock: T(l().nullish(), {
    label: "Stock Color",
    info: "Color for stock items",
    type: "color",
    order: 7
  })
});
E({
  logo: T(l().nullish(), {
    label: "Logo URL",
    placeholder: "https://yoursite.com/logo.png",
    info: "URL to your company logo image",
    order: 1
  }),
  // Live stores hold .png and .ico favicons; the write accepts any string. Whether a non-SVG
  // favicon renders is a coherence question for the `settings` validator, not a write gate.
  favicon: T(l().nullish(), {
    label: "Favicon URL",
    placeholder: "https://yoursite.com/favicon.svg",
    info: "URL to an SVG favicon.",
    order: 2
  }),
  // The picture a link to this shop previews with on social media and in chat apps. Distinct
  // from `logo`: a logo is usually square or transparent, and every unfurler crops to a wide
  // rectangle over its own background, so a logo alone previews letterboxed or invisible.
  // Falls back to `logo` when unset, which is the behaviour every store had before this field.
  shareImage: T(l().nullish(), {
    label: "Social sharing image URL",
    placeholder: "https://yoursite.com/share.png",
    info: "Shown when someone shares a link to your shop. Use 1200 × 630 pixels.",
    order: 3
  }),
  colors: Hm.nullish(),
  // Stored on every live store; no admin form control here.
  showCredit: Y().nullish()
});
const zm = Ge(["none", "flat", "per_sheet"]), Ho = Ge(["metric", "imperial"]), Xm = Ge(["percentage", "free", "fixed"]), Zm = Ge(["vat", "gst", "sales_tax", "none"]), Jm = Ge(["exclusive", "inclusive"]), Ym = E({
  enabled: T(Oe(!1), {
    label: "Enable Tax",
    info: "Apply tax to orders",
    order: 1
  }),
  type: T(Zm.default("vat"), {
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
  rate: T(m().min(0).max(100).default(0), {
    label: "Tax Rate (%)",
    info: "Tax percentage to apply (e.g., 20 for 20%)",
    placeholder: "0",
    min: 0,
    max: 100,
    order: 3
  }),
  display: T(Jm.default("exclusive"), {
    label: "Price Display",
    info: "How prices are displayed to customers",
    options: [
      { value: "exclusive", label: "Prices exclude tax (tax added at checkout)" },
      { value: "inclusive", label: "Prices include tax (tax shown in breakdown)" }
    ],
    order: 4
  }),
  number: T(l().nullish(), {
    label: "Tax Registration Number",
    placeholder: "e.g., GB123456789",
    info: "Your VAT/GST/Tax ID (shown on invoices)",
    order: 5
  }),
  label: T(l().nullish(), {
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
  vatValidation: T(Y().nullish(), {
    label: "Verify customer VAT numbers",
    info: "Let business customers enter an EU VAT number at checkout and verify it against VIES. A number verified valid in a different EU country from your own registration is not charged VAT (reverse charge); a domestic business is still charged. The result and the VIES consultation number are recorded on the order. Applies to VAT stores only, and needs your VAT registration number above.",
    order: 7
  }),
  // Evaluated by `resolveTaxRate` (shared/pricing-tax.ts) with the destination variables the
  // pricing formulas also see, plus `vatValid` and `subtotal`. Returns the rate in percent.
  rateFormula: T(l().nullish(), {
    label: "Tax Rate Formula",
    info: "Optional. A formula returning the tax rate (%) for an order, for stores that tax by destination. Variables: country, storeCountry, isHome, isEU, vatValid, subtotal. Example: isHome ? 21 : (isEU ? 21 : 0). Compare countries with single quotes: country == 'DE' ? 19 : 21. Put a combined condition in parentheses: (isEU && !isHome) ? 21 : 0. Leave empty to use the rate above.",
    placeholder: "e.g. isEU ? 21 : 0",
    order: 9
  })
});
E({
  strategy: T(Kl.default("full_stock"), {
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
  cutLengthPrice: T(m().min(0).nullish(), {
    label: "Cut Length Price",
    info: "Price per unit of cut length",
    placeholder: "0.00",
    order: 3
  }),
  perPartPrice: T(m().min(0).nullish(), {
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
  pricingFormula: T(l().nullish(), {
    label: "Stock Pricing Formula",
    info: "Optional stock-cost override. Replaces the per-sheet stock cost only — cut-length / per-part / surcharge legs and extras still apply on top. Returns the price for ONE sheet (multiplied by quantity automatically). Example: usedFraction > 0.5 ? 150 : (usedFraction > 0.25 ? 120 : 100). Leave empty to use the strategy.",
    placeholder: "e.g. usedFraction > 0.5 ? 150 : 100",
    order: 4.5
  }),
  surchargeType: T(zm.default("none"), {
    label: "Surcharge Type",
    info: "Type of additional surcharge to apply",
    options: [
      { value: "none", label: "None" },
      { value: "flat", label: "Flat Rate" },
      { value: "per_sheet", label: "Per Sheet" }
    ],
    order: 5
  }),
  surcharge: T(m().min(0).nullish(), {
    label: "Surcharge Amount",
    info: "Amount to add as surcharge",
    placeholder: "0.00",
    order: 6
  }),
  enableOffcutPricing: T(Y().nullish(), {
    label: "Enable Offcut Pricing",
    info: "Allow selling usable offcuts at a discount",
    order: 7
  }),
  offcutMinLength: T(m().min(0).nullish(), {
    label: "Min Offcut Length",
    info: "Minimum length for sellable offcuts",
    order: 8
  }),
  offcutMinWidth: T(m().min(0).nullish(), {
    label: "Min Offcut Width",
    info: "Minimum width for sellable offcuts",
    order: 9
  }),
  offcutPricingMode: T(Xm.default("percentage"), {
    label: "Offcut Pricing Mode",
    info: "How to calculate the price for sellable offcuts",
    options: [
      { value: "percentage", label: "Percentage of Stock Cost" },
      { value: "free", label: "Free" },
      { value: "fixed", label: "Fixed Price" }
    ],
    order: 10
  }),
  offcutPricingPercentage: T(m().min(0).max(100).default(100), {
    label: "Offcut Percentage",
    info: "Percentage of proportional stock cost to charge (0-100)",
    placeholder: "100",
    min: 0,
    max: 100,
    order: 11
  }),
  offcutFixedPrice: T(m().min(0).nullish(), {
    label: "Fixed Offcut Price",
    info: "Fixed price for all sellable offcuts",
    placeholder: "0.00",
    order: 12
  }),
  minBandingCharge: T(m().min(0).nullish(), {
    label: "Min Banding Charge",
    info: "Minimum charge for banding services",
    order: 13
  }),
  minFinishCharge: T(m().min(0).nullish(), {
    label: "Min Finish Charge",
    info: "Minimum charge for finishing services",
    order: 14
  }),
  minPlaningCharge: T(m().min(0).nullish(), {
    label: "Min Planing Charge",
    info: "Minimum charge for planing services",
    order: 15
  }),
  minMachiningCharge: T(m().min(0).nullish(), {
    label: "Min Machining Charge",
    info: "Minimum charge for machining services",
    order: 16
  }),
  minOrderAmount: T(m().min(0).nullish(), {
    label: "Minimum Order Amount",
    info: "Minimum order subtotal required to proceed to checkout",
    placeholder: "0.00",
    order: 17
  }),
  minOrderBehavior: T(Ge(["block", "charge"]).default("block"), {
    label: "Minimum Order Behaviour",
    info: "What happens when the order is below the minimum amount",
    options: [
      { value: "block", label: "Block checkout", info: "Prevent checkout until the minimum is reached" },
      { value: "charge", label: "Charge minimum", info: "Top up the order to the minimum amount automatically" }
    ],
    order: 18
  }),
  tax: Ym.nullish(),
  // Legacy key still present on three live stores (the unit system now lives in options).
  unitSystem: Ho.nullish()
});
const Qm = Ge(["km", "miles"]), eg = Ge(["kg", "lbs"]), tg = [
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
], ng = Ge(Wm);
E({
  enabled: T(Oe(!1), {
    label: "Enable Shipping",
    info: "Allow shipping options for orders",
    order: 1
  }),
  originPostalCode: T(l().nullish(), {
    label: "Origin Postal Code",
    placeholder: "12345",
    info: "Your shipping origin postal/zip code",
    order: 2
  }),
  originCountry: T(l().nullish(), {
    label: "Origin Country",
    info: "Your shipping origin country",
    options: tg,
    order: 3
  }),
  distanceUnit: T(Qm.default("km"), {
    label: "Distance Unit",
    info: "Unit for distance calculations",
    options: [
      { value: "km", label: "Kilometers (km)" },
      { value: "miles", label: "Miles" }
    ],
    order: 4
  }),
  weightUnit: T(eg.default("kg"), {
    label: "Weight Unit",
    info: "Unit for weight calculations",
    options: [
      { value: "kg", label: "Kilograms (kg)" },
      { value: "lbs", label: "Pounds (lbs)" }
    ],
    order: 5
  }),
  requireAddress: T(Y().nullish(), {
    label: "Require Full Address",
    info: "Require complete address instead of just postal code",
    order: 6
  }),
  allowedCountries: T(K(l()).nullish(), {
    label: "Allowed Regions",
    info: "Regions you ship to (leave empty to allow all)",
    order: 7
  }),
  restrictionMessage: T(l().nullish(), {
    label: "Region Restriction Message",
    placeholder: "We do not currently ship to your region",
    info: "Message shown when shipping is not available for a region",
    order: 8
  }),
  // Absent = the manifest's default (what every store had before the choice existed).
  distanceProvider: T(ng.nullish(), {
    label: "Distance Lookup",
    info: "Which service turns postcodes into distances for distance-priced shipping. " + Ko.map((e) => `${e.label.split(" (")[0]}: ${e.info}`).join(" "),
    options: Km,
    order: 9
  }),
  // Server-managed (stored encrypted by the shipping route); no admin form control.
  zipcodebaseApiKey: l().nullish()
});
const Hl = Ge(["decimal", "fraction"]), Xs = je([
  ut(0),
  ut(1),
  ut(2)
]), ag = E({
  locale: T(l().default("en-US"), {
    label: "Locale",
    info: "Language and region for formatting",
    options: [
      { value: "en-US", label: "English (US)" },
      { value: "en-GB", label: "English (UK)" },
      { value: "en-AU", label: "English (Australia)" },
      { value: "de-DE", label: "Deutsch (Germany)" },
      { value: "fr-FR", label: "Français (France)" },
      { value: "es-ES", label: "Español (Spain)" },
      { value: "it-IT", label: "Italiano (Italy)" },
      { value: "nl-NL", label: "Nederlands (Netherlands)" },
      { value: "pt-BR", label: "Português (Brazil)" },
      { value: "pl-PL", label: "Polski (Poland)" },
      { value: "sv-SE", label: "Svenska (Sweden)" },
      { value: "da-DK", label: "Dansk (Denmark)" },
      { value: "nb-NO", label: "Norsk (Norway)" },
      { value: "fi-FI", label: "Suomi (Finland)" }
    ],
    order: 1
  }),
  currency: T(l().default("USD"), {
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
  unitSystem: T(Ho.default("metric"), {
    label: "Unit System",
    info: "Measurement units for display and pricing",
    options: [
      { value: "metric", label: "Metric (mm)" },
      { value: "imperial", label: "Imperial (inches)" }
    ],
    order: 3
  }),
  numberFormat: T(Hl.default("decimal"), {
    label: "Number Format",
    info: "How to display measurements",
    options: [
      { value: "decimal", label: "Decimal (e.g., 25.4)" },
      { value: "fraction", label: 'Fraction (e.g., 1")' }
    ],
    order: 3
  }),
  decimalPlaces: T(m().int().min(0).max(10).nullish().default(2), {
    label: "Decimal Places",
    info: "Number of decimal places for measurements",
    min: 0,
    max: 10,
    order: 4
  }),
  fractionRoundTo: T(m().int().nullish().default(0), {
    label: "Fraction Round To",
    info: "Denominator for fraction rounding (e.g., 16 for 1/16)",
    order: 5
  }),
  orientationModel: T(Xs.nullish().default(0), {
    label: "Orientation Model",
    info: "How parts are oriented relative to grain",
    options: [
      { value: 0, label: "0 - Default", info: "Used by the API. Part orientation is defined by the orientationLock property; the l and w values do not affect rotation. orientationLock = 'l' aligns the longer side of the part with the longer side of the stock." },
      { value: 1, label: "1 - Orientation controlled by L/W", info: "Orientation is driven by the part's l and w properties — the part is rotated so the side defined by l is aligned with the longer side of the stock. The rotation button allows free rotation, overriding the l/w-defined orientation. Sides are not mapped in outputs." },
      { value: 2, label: "2 - Grain controlled by L/W", info: "The l property determines the grain dimension. The rotation button allows free rotation, overriding the l/w-defined orientation. Banding L values match the L column values, and L/W columns are updated in exports (e.g. CSV) to match local expectations. Sides are not mapped in outputs." }
    ],
    order: 6
  }),
  maxParts: T(m().int().min(0).nullish().default(0), {
    label: "Max Parts",
    info: "Maximum number of parts per order (0 = unlimited)",
    min: 0,
    order: 7
  }),
  minDimension: T(m().min(0).nullish().default(0), {
    label: "Min Dimension",
    info: "Minimum allowed part dimension",
    min: 0,
    order: 8
  }),
  partsPerPage: T(Re((e) => e ?? void 0, m().int().min(1).default(10)), {
    label: "Parts Per Page",
    info: "Number of parts to show per page",
    min: 1,
    order: 9
  }),
  resultOrientationModel: T(Xs.nullish().default(0), {
    label: "Result Orientation Model",
    info: "Orientation model used for result display",
    options: [
      { value: 0, label: "0 - Default" },
      { value: 1, label: "1 - Orientation controlled by L/W" },
      { value: 2, label: "2 - Grain controlled by L/W" }
    ],
    order: 10
  }),
  partTrim: T(m().min(0).nullish().default(0), {
    label: "Part Trim",
    info: "Amount to trim from parts (mm)",
    min: 0,
    order: 11
  }),
  // Stored as an ARRAY on live stores (the admin writes one); the comma-separated string is the
  // embed-attribute form. Both are accepted.
  fieldOrder: T(je([l(), K(l())]).nullish(), {
    label: "Field Order",
    placeholder: "material, t, l, w, q, name",
    info: "Comma-separated list of field IDs to control display order",
    order: 12
  })
}), zl = E({
  banding: T(Oe(!1), {
    label: "Enable Banding",
    info: "Allow edge banding options",
    order: 1
  }),
  finish: T(Oe(!1), {
    label: "Enable Finish",
    info: "Allow finishing options",
    order: 2
  }),
  planing: T(Oe(!1), {
    label: "Enable Planing",
    info: "Allow planing options",
    order: 3
  }),
  machining: T(Oe(!1), {
    label: "Enable Machining",
    info: "Allow machining operations (holes, corners)",
    order: 4
  }),
  orientation: T(Oe(!0), {
    label: "Enable Orientation",
    info: "Allow part orientation control",
    order: 5
  }),
  diagram: T(Oe(!0), {
    label: "Show Diagram",
    info: "Display cutting diagram",
    order: 6
  }),
  partName: T(Oe(!0), {
    label: "Enable Part Names",
    info: "Allow naming individual parts",
    order: 7
  }),
  csvImport: T(Oe(!1), {
    label: "Enable CSV Import",
    info: "Allow importing parts from CSV",
    order: 8
  }),
  csvTemplate: T(Oe(!1), {
    label: "Show CSV Template Link",
    info: 'Show a "Download CSV template" link next to the parts CSV import. Requires CSV Import to be enabled.',
    order: 8.5
  }),
  duplicate: T(Oe(!1), {
    label: "Enable Duplicate Part",
    info: "Show a duplicate button on each part row, copying it into the list below the original",
    order: 8.7
  }),
  groups: T(Oe(!1), {
    label: "Enable Part Groups",
    info: "Let customers define groups of parts that should be cut together from the same stock piece",
    order: 8.6
  }),
  pagination: T(Oe(!1), {
    label: "Enable Pagination",
    info: "Paginate parts list",
    order: 9
  }),
  progressNumber: T(Oe(!0), {
    label: "Show Progress Numbers",
    info: "Display progress/step numbers in the UI",
    order: 10
  }),
  debug: T(Oe(!1), {
    label: "Debug Mode",
    info: "Enable debug output for troubleshooting (not recommended for production)",
    order: 11
  }),
  fullStock: T(Oe(!1), {
    label: "Enable Full Stock",
    info: "Allow customers to purchase entire stock sheets without cutting",
    order: 12
  }),
  offcuts: T(Oe(!1), {
    label: "Enable Offcuts",
    info: "Allow offcuts to be used in checkout calculations",
    order: 14
  }),
  projectReference: T(Oe(!1), {
    label: "Enable Project Reference",
    info: "Let customers label each basket item with their own project or job name. The reference follows the item into the order, the PDF and any order webhook.",
    order: 15
  }),
  // Storefront-only (embed attributes / WordPress settings); no admin control.
  focus: Oe(!0),
  click: Oe(!0),
  imageUpload: Oe(!1),
  diagramNav: Oe(!1)
});
ag.extend({
  enable: zl.nullish()
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Stripe",
    info: "Enable Stripe payment processing",
    order: 1
  }),
  publishableKey: T(l().nullish(), {
    label: "Publishable Key",
    placeholder: "pk_live_...",
    info: "Your Stripe publishable key",
    order: 2
  }),
  secretKey: T(l().nullish(), {
    label: "Secret Key",
    placeholder: "sk_live_...",
    info: "Your Stripe secret key (stored encrypted)",
    order: 3
  })
});
E({
  // Ids are tested TRIMMED: one live store holds "       GTM-…" and a rejected save would lock
  // the admin out of the very tab that fixes it. The validator reports the whitespace.
  gaMeasurementId: T(l().nullish().refine(
    (e) => !e || /^G-[A-Z0-9]+$/.test(e.trim()),
    { message: "GA Measurement ID must be in format G-XXXXXXXX" }
  ), {
    label: "GA Measurement ID",
    placeholder: "G-XXXXXXXX",
    info: "Google Analytics 4 Measurement ID. With this set, the storefront reports page views, add to basket, begin checkout and purchase to GA4 directly. Leave it blank if your Tag Manager container sends to GA4, or events are counted twice.",
    order: 1
  }),
  enabled: T(Oe(!0), {
    label: "Enable Tracking",
    info: "Enable or disable analytics tracking",
    order: 2
  }),
  gtmContainerId: T(l().nullish().refine(
    (e) => !e || /^GTM-[A-Z0-9]+$/.test(e.trim()),
    { message: "GTM Container ID must be in format GTM-XXXXXXX" }
  ), {
    label: "GTM Container ID",
    placeholder: "GTM-XXXXXXX",
    info: "Google Tag Manager Container ID. The storefront pushes page_view, view_item, add_to_cart, begin_checkout and purchase to the dataLayer for the tags in your container. The container must be published with tags for anything to be recorded.",
    order: 3
  }),
  gtmEnabled: T(Oe(!1), {
    label: "Enable Google Tag Manager",
    info: "Enable or disable Google Tag Manager",
    order: 4
  })
});
const ig = Ge(["postmark", "gmail"]), og = E({
  pending: T(Oe(!1), {
    label: "Status: Pending",
    info: 'Notify the customer when the order is set to "pending"',
    order: 1
  }),
  cut: T(Oe(!1), {
    label: "Status: Cut",
    info: "Notify the customer when their parts have been cut",
    order: 2
  }),
  complete: T(Oe(!0), {
    label: "Status: Complete",
    info: "Notify the customer when the order is marked complete",
    order: 3
  }),
  dispatched: T(Oe(!0), {
    label: "Status: Dispatched",
    info: "Notify the customer when the order has been dispatched/shipped",
    order: 4
  }),
  cancelled: T(Oe(!0), {
    label: "Status: Cancelled",
    info: "Notify the customer when the order is cancelled",
    order: 5
  })
}), sg = E({
  orderPlaced: T(Oe(!0), {
    label: "Order Placed",
    info: "Send the customer a confirmation when an order is placed (recommended)",
    order: 1
  }),
  companyOrderNotification: T(Oe(!0), {
    label: "Internal Order Notification",
    info: "Send your company a notification when an order is placed",
    order: 2
  }),
  quoteSent: T(Oe(!0), {
    label: "Quote Sent",
    info: "Send the customer their quote when generated",
    order: 3
  }),
  refundIssued: T(Oe(!0), {
    label: "Refund Issued",
    info: "Notify the customer when a refund is issued",
    order: 4
  }),
  statusChanges: og.default({
    pending: !1,
    cut: !1,
    complete: !0,
    dispatched: !0,
    cancelled: !0
  })
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Email",
    info: "Enable email notifications for orders",
    order: 1
  }),
  provider: T(ig.default("postmark"), {
    label: "Email Provider",
    info: "Select your email service provider",
    options: [
      { value: "postmark", label: "Postmark" },
      { value: "gmail", label: "Gmail (Google Workspace)" }
    ],
    order: 2
  }),
  // Postmark-specific fields
  apiKey: T(l().nullish(), {
    label: "Server Token",
    placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    info: "Your Postmark Server Token (stored encrypted)",
    type: "password",
    order: 3
  }),
  // Gmail-specific fields (OAuth2)
  clientId: T(l().nullish(), {
    label: "Client ID",
    placeholder: "xxxxxxxxxxxx.apps.googleusercontent.com",
    info: "Google OAuth2 Client ID from your Cloud Console",
    order: 4
  }),
  clientSecret: T(l().nullish(), {
    label: "Client Secret",
    placeholder: "GOCSPX-xxxxxxxxxxxxxxxxxx",
    info: "Google OAuth2 Client Secret (stored encrypted)",
    type: "password",
    order: 5
  }),
  refreshToken: T(l().nullish(), {
    label: "Refresh Token",
    placeholder: "1//xxxxxxxxxxxxxxxxxxxxxxxxxx",
    info: "OAuth2 Refresh Token from OAuth Playground",
    type: "password",
    order: 6
  }),
  // Common fields
  fromEmail: T(l().email().or(ut("")).nullish(), {
    label: "From Email",
    placeholder: "orders@yourcompany.com",
    info: "Sender email address",
    order: 7
  }),
  fromName: T(l().nullish(), {
    label: "From Name",
    placeholder: "Your Company",
    info: "Display name for the sender",
    order: 8
  }),
  notifications: sg.default({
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
const Xl = Ge(["select", "multiselect", "range", "boolean", "search"]), Zl = Ge(["grid", "list"]), Jl = Ge(["asc", "desc"]), lg = E({
  field: T(l(), {
    label: "Field",
    info: "Property name to filter on (e.g., material, t, cost, color)",
    placeholder: "material",
    required: !0,
    order: 1
  }),
  type: T(Xl, {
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
  label: T(l(), {
    label: "Label",
    info: "Display label for the filter",
    placeholder: "Material",
    required: !0,
    order: 3
  }),
  custom: T(Oe(!1), {
    label: "Custom Property",
    info: "Whether this is a custom property (not standard stock field)",
    order: 4
  }),
  min: T(m().nullish(), {
    label: "Min Value",
    info: "Minimum value for range filter",
    order: 5
  }),
  max: T(m().nullish(), {
    label: "Max Value",
    info: "Maximum value for range filter",
    order: 6
  }),
  step: T(m().nullish(), {
    label: "Step",
    info: "Step size for range filter",
    order: 7
  }),
  visible: T(Oe(!0), {
    label: "Visible",
    info: "Whether filter is visible to customers",
    order: 8
  }),
  order: T(m().int().nullish(), {
    label: "Display Order",
    info: "Order in which filter appears",
    order: 9
  }),
  // Storefront-side controls with no admin form control (excluded there).
  options: K(E({
    label: l(),
    value: Zt().optional()
    // a bare z.unknown() key is REQUIRED since Zod 4.4
  })).nullish(),
  collapsible: Oe(!0)
}), rg = E({
  field: T(l().default("cost"), {
    label: "Sort Field",
    info: "Default field to sort by",
    order: 1
  }),
  order: T(Jl.default("asc"), {
    label: "Sort Order",
    info: "Default sort direction",
    options: [
      { value: "asc", label: "Ascending" },
      { value: "desc", label: "Descending" }
    ],
    order: 2
  }),
  label: l().nullish()
}), Va = E({
  availableFilters: K(lg).default([]),
  sortOptions: K(l()).default(["cost", "material", "t"]),
  defaultSort: rg.default({ field: "cost", order: "asc" }),
  displayMode: T(Zl.default("grid"), {
    label: "Display Mode",
    info: "Default display mode for stock items",
    options: [
      { value: "grid", label: "Grid View" },
      { value: "list", label: "List View" }
    ],
    order: 1
  }),
  itemsPerPage: T(m().int().positive().default(20), {
    label: "Items Per Page",
    info: "Number of stock items to show per page",
    min: 1,
    max: 100,
    order: 2
  }),
  enableSearch: T(Oe(!0), {
    label: "Enable Search",
    info: "Allow customers to search stock items",
    order: 3
  }),
  allowMultipleSelection: T(Oe(!0), {
    label: "Allow Multiple Selection",
    info: "Allow selecting multiple stock items",
    order: 4
  }),
  maxSelection: T(m().int().positive().nullish(), {
    label: "Max Selection",
    info: "Maximum number of stock items that can be selected",
    order: 5
  }),
  // Full-stock purchase: when enabled, catalogue cards show an "Add sheet" button + quantity
  // stepper to buy whole/uncut sheets straight to the basket, skipping the cut-list step. This
  // is the store rung of the `allowExactFitShapes` inheritance ladder (see ecommerce-fields.ts
  // `storeDefault`) — off by default so cut-to-size-only stores are unaffected.
  allowFullStockPurchase: T(Oe(!1), {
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
  materialPagesIndexable: T(Oe(!1), {
    label: "Index Material Pages",
    info: "Let search engines index the public material pages and list them in the store sitemap. The pages work either way — this only controls whether they are advertised.",
    order: 7
  }),
  // Present on live stores; the storefront reads it. No admin control.
  mode: l().nullish()
}), ug = () => Va.parse({});
E({
  // The default IS the section's own defaults — a hand-written literal drifts the moment a key
  // gains a default (zod v4 types `.default()` against the OUTPUT, so it also stopped compiling).
  config: Va.default(ug),
  // Present on live stores alongside `config`.
  enabled: Y().nullish(),
  serverMode: Y().nullish()
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Configurator",
    info: "When enabled, customers enter parameters and the configurator builds panels/hardware from a spec",
    order: 1
  }),
  source: T(Ge(["url", "inline"]).default("inline"), {
    label: "Configurator Source",
    info: "Where the configurator specification is stored",
    options: [
      { value: "inline", label: "Inline (stored in settings)" },
      { value: "url", label: "External URL" }
    ],
    order: 2
  }),
  url: T(l().url().or(ut("")).nullish(), {
    label: "Configurator URL",
    placeholder: "https://example.com/spec.json",
    info: "URL to external configurator specification JSON file",
    order: 3
  }),
  spec: Zt().nullish()
});
const Zs = E({
  min: T(m().min(0).nullish(), {
    label: "Min",
    info: "Minimum value",
    min: 0,
    order: 1
  }),
  max: T(m().min(0).nullish(), {
    label: "Max",
    info: "Maximum value",
    min: 0,
    order: 2
  })
}).nullish(), cg = E({
  primaryMin: T(m().min(0).nullish(), {
    label: "Primary Min",
    info: "At least one side must be ≥ this value",
    min: 0,
    order: 1
  }),
  secondaryMin: T(m().min(0).nullish(), {
    label: "Secondary Min",
    info: "The other side must be ≥ this value",
    min: 0,
    order: 2
  })
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Part Rules",
    info: "Apply dimension constraints to customer parts",
    order: 0
  }),
  longSide: Zs,
  shortSide: Zs,
  crossDimensionalRule: cg.nullish(),
  formula: T(l().nullish(), {
    label: "Validation Formula",
    placeholder: "(l * w) > 100",
    info: "JavaScript expression using l, w, longSide, shortSide. Must evaluate to true to pass.",
    order: 1
  }),
  message: T(l().nullish(), {
    label: "Custom Error Message",
    placeholder: "Part dimensions do not meet requirements",
    info: "Custom message shown when validation fails",
    order: 2
  })
});
const dg = Ge(["string", "float", "integer", "select", "checkbox"]);
E({
  // `required: true` is the form hint; a freshly added row autosaves with '' before it is typed.
  id: T(l(), {
    label: "Field ID",
    placeholder: "custom_field_1",
    info: "Unique identifier for this field (no spaces)",
    required: !0,
    order: 1
  }),
  label: T(l(), {
    label: "Display Label",
    placeholder: "My Custom Field",
    info: "Label shown to customers",
    required: !0,
    order: 2
  }),
  type: T(dg.default("string"), {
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
  placeholder: T(l().nullish(), {
    label: "Placeholder",
    placeholder: "Enter value...",
    info: "Hint text shown in empty field",
    order: 4
  }),
  defaultValue: T(je([l(), m(), Y()]).nullish(), {
    label: "Default Value",
    info: "Initial value for the field",
    order: 5
  }),
  required: T(Oe(!1), {
    label: "Required",
    info: "Whether this field must be filled",
    order: 6
  }),
  min: T(m().nullish(), {
    label: "Min Value",
    info: "Minimum value (for numeric fields)",
    order: 7
  }),
  max: T(m().nullish(), {
    label: "Max Value",
    info: "Maximum value (for numeric fields)",
    order: 8
  }),
  options: T(K(E({
    value: l(),
    label: l()
  })).nullish(), {
    label: "Options",
    info: "Choices for dropdown fields",
    order: 9
  })
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Inventory Management",
    info: "When enabled, you can optionally deduct stock quantities when marking orders as cut",
    order: 1
  })
});
const fg = E({
  id: T(l(), {
    label: "Rule ID",
    info: "Unique identifier for this rule",
    required: !0,
    order: 1
  }),
  enabled: T(Oe(!0), {
    label: "Enabled",
    info: "Whether this rule is active",
    order: 2
  }),
  name: T(l().nullish(), {
    label: "Rule Name",
    placeholder: "Minimum Part Size",
    info: "User-friendly name for this rule",
    order: 3
  }),
  formula: T(l(), {
    label: "Formula",
    placeholder: "l > 100 && w > 50",
    info: "Condition that must evaluate to true for part to be valid",
    required: !0,
    order: 4
  }),
  message: T(l(), {
    label: "Error Message",
    placeholder: "Parts must be at least 100mm x 50mm",
    info: "Message shown when validation fails",
    required: !0,
    order: 5
  })
});
E({
  enabled: T(Oe(!1), {
    label: "Enable Custom Validation",
    info: "Enable formula-based validation rules for parts",
    order: 1
  }),
  rules: K(fg).default([])
});
E({
  enabled: T(Oe(!1), {
    label: "Show an About page",
    info: "Adds an About button to your storefront header.",
    order: 1
  }),
  heading: T(l().nullish(), {
    label: "Heading",
    placeholder: "About us",
    info: "Shown at the top. Leave blank to use your company name.",
    order: 2
  }),
  body: T(l().nullish(), {
    label: "About text",
    type: "textarea",
    placeholder: "Who you are, how long you have been cutting, what customers can expect.",
    info: "Separate paragraphs with a blank line.",
    order: 3
  }),
  heroImage: T(l().nullish(), {
    label: "Hero image URL",
    placeholder: "https://yoursite.com/workshop.jpg",
    info: "A wide photo shown above the text. Your workshop or team works better than a stock photo.",
    order: 4
  })
});
E({
  googleSiteVerification: T(l().nullish(), {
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
l().nullish(), l().nullish(), m().nonnegative().nullish(), m().nonnegative().nullish();
const pg = E({
  longSide: On,
  shortSide: On,
  t: On,
  formula: l().optional(),
  message: l().optional()
}).optional(), vi = E({
  // Unique identifier for this group (used internally)
  id: l().min(1),
  // Display label for the group (shown in UI)
  label: l().min(1),
  // Array of location strings in this group
  // Examples: ['side.l1', 'side.l2'], ['face.a', 'face.b']
  locations: K(l().min(1)).min(1),
  // Optional price override for this group
  // When set, this price will be used instead of calculating from individual locations
  price: m().optional(),
  // Hide individual location inputs when this group is enabled
  // When true, only shows the group control, hiding the individual face/side inputs
  hideIndividualLocations: Y().optional().default(!1),
  // Validation rules that apply when using this group
  // These rules apply when any location in the group is selected
  rules: pg
}), mg = E({
  banding: K(vi).optional(),
  finish: K(vi).optional(),
  planing: K(vi).optional()
}).optional(), gg = Ge(["decimal", "fraction"]), hg = Ge(["metric", "imperial"]), et = (e) => e ?? void 0, qn = (e) => {
  if (e == null) return;
  if (typeof e != "string" || e.trim() === "") return e;
  const n = Number(e);
  return Number.isFinite(n) ? n : e;
}, bg = (e) => {
  if (e != null)
    return typeof e == "string" ? e.split(",").map((n) => n.trim()).filter(Boolean) : e;
}, Js = 50, vg = Re(
  // A bare string is the common case — `labelFields: [ 'room', 'order' ]`.
  (e) => typeof e == "string" ? { id: e } : e,
  E({
    id: l().refine(
      (e) => Co.includes(e),
      { message: `Unknown label field — expected one of: ${Co.join(", ")}` }
    ),
    label: Re(et, l().optional())
  })
), yg = Ge(lc), Ys = Re(qn, je([
  ut(0),
  ut(1),
  ut(2)
]).catch(0)), wg = E({
  // Base diagram colors (these would come from @FE/diagram/main).
  // Stored nulls clear to "unset" — see the read-side leniency note above.
  partA: Re(et, l().optional()),
  partB: Re(et, l().optional()),
  partSelected: Re(et, l().optional()),
  stock: Re(et, l().optional()),
  text: Re(et, l().optional()),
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
  button: Re(et, l().default("#0e7fa6")),
  buttonText: Re(et, l().default("#ffffff"))
}), kg = E({
  // Localization
  locale: Re(et, l().default("en-US")),
  currency: Re(et, l().default("USD")),
  apiVersion: Re(qn, m().min(2).default(3)),
  // Unit system (metric or imperial)
  unitSystem: Re(et, hg.default("metric")),
  // Number formatting
  numberFormat: Re(et, gg.default("decimal")),
  decimalPlaces: Re(qn, m().min(0).max(10).default(2)),
  fractionRoundTo: Re(qn, m().default(0)),
  // Stock configuration
  stockSelection: Re(et, yg.optional()),
  stockGrain: Re(et, Ei.optional()),
  // Part configuration
  minSpacing: Re(et, ml.optional()),
  maxParts: Re(qn, m().min(0).default(0)),
  orientationModel: Ys.default(0),
  resultOrientationModel: Ys.default(0),
  minDimension: Re(qn, m().min(0).default(0)),
  partTrim: Re(qn, m().min(0).optional()),
  partsPerPage: Re(qn, m().min(1).default(10)),
  // UI configuration
  debug: Re(et, Y().default(!1)),
  enable: Re(et, zl.default({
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
    debug: !1
  })),
  colors: Re(et, wg.default({
    button: "#0e7fa6",
    buttonText: "#ffffff"
  })),
  // Custom fields
  customFields: Re(et, K(Le()).optional()),
  fieldOrder: Re(bg, K(l()).optional()),
  // Saw label-printer fields offered as per-part columns
  labelFields: Re(et, K(vg).optional()),
  /**
   * JOB-level saw label-printer fields — the host sets these, the customer
   * never types them, so they belong here rather than in `labelFields` (which
   * is only the per-part column config). Same shape as the V3 request's
   * top-level `labels`; sent verbatim with the calculation, so a storefront
   * order and an API job produce the same PTX JOBS.CUSTOMER.
   */
  labels: Re(et, Oo.optional()),
  // Extras location filtering
  bandingLocations: Re(et, K(zi).optional()),
  finishLocations: Re(et, K(zi).optional()),
  planingLocations: Re(et, K(zi).optional()),
  // Extras location groups
  extrasLocationGroups: Re(et, mg),
  // Extras validation rules
  extrasValidationRules: Re(et, gm),
  /**
   * Store-wide "customers may buy whole/uncut sheets"
   * (`stockFilter.config.allowFullStockPurchase`), shipped to the calculator
   * so the cutlist's full-stock toggle can default from it. A stock row's
   * tri-state `allowExactFitShapes` overrides it in either direction.
   */
  allowFullStockPurchase: Re(et, Y().optional())
}), Oa = E({
  min: m().min(0).nullable().optional(),
  max: m().min(0).nullable().optional()
}).nullable().optional(), Sg = E({
  // Master toggle for the feature. Server gates on this; consumers don't need to.
  // The write contract stores `flag( false )` = `boolean().nullish()` — a cleared
  // admin toggle is `null` and must read as unset (consumers use `=== true` /
  // truthy semantics), not throw the storefront init.
  enabled: Re(et, Y().optional()),
  // Orientation-independent dimension constraints
  // longSide = the larger of l/w, shortSide = the smaller of l/w
  longSide: Oa,
  shortSide: Oa,
  // Direct dimension constraints (as stored by admin panel)
  l: Oa,
  w: Oa,
  t: Oa,
  // Cross-dimensional rules
  // For complex scenarios like "one side must be >= 100mm, the other >= 50mm"
  crossDimensionalRule: E({
    // At least one side must be >= primaryMin
    primaryMin: m().min(0).nullable().optional(),
    // The other side must be >= secondaryMin
    secondaryMin: m().min(0).nullable().optional()
  }).nullable().optional(),
  // Formula-based validation using JavaScript expression
  // Formula can reference: l, w, longSide, shortSide
  // Examples: "(l * w) > 100", "longSide >= 50"
  formula: l().nullable().optional(),
  // Custom validation message (optional)
  message: l().nullable().optional()
});
function xg(e, n, t) {
  const a = [], i = e.l || 0, o = e.w || 0, u = e.longSide ?? Math.max(i, o), c = e.shortSide ?? Math.min(i, o), p = (f, v, I) => {
    I != null && (I.min !== void 0 && I.min !== null && v < I.min && a.push({
      valid: !1,
      dimension: f,
      value: v,
      constraint: "min",
      limit: I.min
    }), I.max !== void 0 && I.max !== null && v > I.max && a.push({
      valid: !1,
      dimension: f,
      value: v,
      constraint: "max",
      limit: I.max
    }));
  };
  if (p("longSide", u, n.longSide), p("shortSide", c, n.shortSide), p("longSide", i, n.l), p("shortSide", o, n.w), p("t", Number(e.t) || 0, n.t), n.crossDimensionalRule) {
    const { primaryMin: f, secondaryMin: v } = n.crossDimensionalRule, I = e.l || 0, k = e.w || 0;
    if (f != null && v != null) {
      const y = I >= f && k >= v, U = k >= f && I >= v;
      !y && !U && a.push({
        valid: !1,
        dimension: "crossDimensional",
        constraint: "crossDimensional",
        message: n.message || `At least one side must be ≥ ${f} mm and the other side must be ≥ ${v} mm`
      });
    }
  }
  return n.formula && (Wo(n.formula, Go(e, { stockGrain: t?.stockGrain })) || a.push({
    valid: !1,
    dimension: "longSide",
    value: e.longSide || 0,
    constraint: "min",
    limit: 0,
    message: n.message || "Part does not meet validation requirements"
  })), {
    valid: a.length === 0,
    violations: a
  };
}
function Ig(e) {
  if (e.message)
    return e.message;
  if (e.constraint === "crossDimensional")
    return "Part dimensions do not meet requirements";
  const n = No(String(e.dimension));
  return Fo({
    dimensionName: n,
    constraint: e.constraint === "max" ? "max" : "min",
    limit: e.limit ?? 0,
    value: e.value ?? 0,
    subject: "Part"
  });
}
const Pg = xe(
  l(),
  m().min(0)
).default({}), Cg = E({
  banding: l().optional(),
  finish: l().optional(),
  planing: l().optional(),
  machining: l().optional()
}).optional(), Lg = E({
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
    je([
      l().transform((e) => {
        const n = parseFloat(e);
        return isNaN(n) ? e : n;
      }),
      m()
    ])
  ).min(1),
  widths: K(
    je([
      l().transform((e) => {
        const n = parseFloat(e);
        return isNaN(n) ? e : n;
      }),
      m()
    ])
  ).optional(),
  // Unique (l, w) sheet sizes available for this material across all
  // thicknesses. Populated for panel stock only — linear stock uses `widths`
  // above for its single-dimension variant axis. The full-stock dialog uses
  // this list to let the customer pick which sheet size they're buying when
  // more than one is available for the chosen material + thickness.
  dimensions: K(E({
    l: m(),
    w: m()
  })).optional(),
  extras: Cg,
  fullSizeOnly: Y().optional()
}), ro = E({
  labels: K(l()).default([]),
  pricing: xe(l(), m().min(0)).default({}),
  options: Le().optional(),
  keys: K(l()).optional(),
  // if not all the default keys should be set
  locations: K(l()).optional(),
  // available locations for this extras type
  groups: K(vi).optional(),
  // custom location groups
  rules: Le().optional(),
  // validation rules for this extras type
  displayNames: xe(l(), l()).optional(),
  // slug key → product name for dropdown display
  codes: xe(l(), l()).optional(),
  // tuple key → SKU (WC flow: built from variation SKUs for the cutlist CSV)
  maxGap: m().optional(),
  // banding-only: max gap (mm) between part thickness and strip width (catalogue picker)
  perSide: Y().optional(),
  // banding-only: catalogue picker renders one decor cascade per edge instead of one shared SKU
  // banding-only, per-org opt-in: oversize-and-recut for parts too small to band
  // directly. When enabled, the storefront blocks only the hard blocks (spec §3
  // A/B/C) and silently feeds an oversized BLANK to the optimiser + tags the cut
  // file for recoverable parts (data/utils/extras/edge-banding-recut.ts). Limits
  // default to the machine's 140mm edge / 70mm depth.
  recut: E({
    enabled: Y().optional(),
    minEdgeLength: m().optional(),
    minPanelDepth: m().optional()
  }).optional(),
  defaultPrice: m().optional(),
  // fallback per-metre rate for catalogue-linked banding SKUs not in `pricing`
  // True when the server included any catalogue-linked extra (sourceCatalogueKey set) of this type.
  // Drives the storefront calculator out of legacy-global fallback mode so the org's full catalogue
  // (e.g. ~1,700 Egger SKUs in `pricing`, kept for cart-side lookup) doesn't leak onto materials
  // that never linked it. See `getShapeExtrasConfig` in EcommerceCalculator.vue.
  containsCatalogueLinked: Y().optional(),
  // Compound-key pricing for group-mode extras, keyed `<extraKey>|<groupId>`.
  // Kept in a sibling field (not merged into `pricing`) so `validateExtrasCompleteness`
  // doesn't see the `|` and mis-derive `maxPricingLevels` — see the EcommerceCalculator
  // `initExtra` comment. Consumed at the cart-total site, not by the widget itself.
  groupPricing: xe(l(), m()).optional(),
  // Per-code pricing formulas. When a formula exists for a code, both the
  // inline per-feature preview AND the cart total evaluate the formula
  // instead of multiplying the flat rate. Fanned out per-code by the
  // server's `buildExtrasConfig` so one Extra → many code entries.
  formulas: xe(l(), l()).optional()
});
E({
  success: Y(),
  price: m().optional(),
  error: l().optional(),
  cacheHit: Y().optional()
});
E({
  valid: Y(),
  errors: K(l()),
  warnings: K(l())
});
E({
  pricing: Pg,
  labels: K(l()),
  options: K(K(l())),
  // Simplified to string arrays only
  keys: K(l()),
  maxLevels: m().min(1)
});
E({
  enableCaching: Y().default(!0),
  enableLogging: Y().default(!1),
  maxCacheSize: m().min(1).default(1e3)
});
const ci = E({
  _id: l(),
  name: l(),
  code: l().optional(),
  labels: K(l()).optional(),
  pricing: xe(l(), m()).optional(),
  price: m().optional(),
  // Catalogue link — when set, the customer renders a Decor × Type ×
  // Width × Thickness picker against /catalogues/<key>/banding-axes.
  sourceCatalogueKey: l().optional(),
  // Per-axis pricing rules — preserved so per-shape inline price hints
  // can compute against the rule that matches.
  pricingRules: K(E({
    materials: K(l()).optional(),
    widths: K(m()).optional(),
    thicknesses: K(m()).optional(),
    price: m()
  })).optional()
}), Tg = E({
  banding: ci.optional(),
  finish: ci.optional(),
  planing: ci.optional(),
  machining: ci.optional()
}).optional(), Eg = E({
  enabled: Y(),
  price: m(),
  description: l().optional(),
  maxQuantity: m().optional()
}).optional(), Yl = E({
  id: l(),
  label: l(),
  price: m()
}), Ql = E({
  label: l(),
  url: l().url()
}), Og = Ge(["row", "material", "entry", "category"]);
Ql.extend({
  origin: Og
});
E({
  name: l(),
  logoUrl: l().nullish(),
  websiteUrl: l().nullish(),
  description: l().nullish(),
  categoryDescription: l().nullish()
}).strict();
const Ag = Ge(["own", "library"]);
E({
  source: Ag,
  catalogue: E({
    key: l(),
    displayName: l()
  }).strict().nullish(),
  updatedAt: l()
}).strict();
E({
  currency: l(),
  unitSystem: Ho,
  numberFormat: Hl,
  decimalPlaces: m().int().nonnegative(),
  pricingStrategy: Kl,
  allowFullStockPurchase: Y(),
  materialPagesIndexable: Y()
}).strict();
const Fg = Ge(["unlimited", "in_stock", "out_of_stock"]);
E({
  status: Fg,
  totalQuantity: m().int().nonnegative().nullish(),
  offcutCount: m().int().nonnegative().nullish()
}).strict();
E({
  key: l(),
  /** Present when the neighbour is a library product, whose URL carries its catalogue. */
  catalogueKey: l().optional(),
  name: l(),
  imageUrl: l().optional(),
  brand: l().optional(),
  /** Already discounted, through `discountedUnitPrice` — the same number the card shows. */
  price: m().optional()
}).strict();
Yl.extend({
  quantity: m().int().min(1).default(1)
});
const Ng = E({
  // Visual (Note: color, weight, imageUrl, tags, available are now in InputStock base schema)
  colorHex: rc,
  name: l().optional().describe("User-friendly display name"),
  description: l().optional().describe("Detailed description"),
  code: l().optional().describe("Internal material/product code"),
  // Categorization
  category: l().optional().describe("Stock category"),
  // Surface finish (e.g., "High Gloss", "Matt", "Satin")
  finish: l().optional().describe("Surface finish"),
  // Available extras from material (resolved from material.extras)
  extras: Tg.describe("Available extras for this stock"),
  // Sample ordering configuration (from material)
  sample: Eg.describe("Sample ordering configuration"),
  // External links — supplier-supplied datasheets, asset bundles, 3D viewer
  // URLs etc. surfaced in the customer-side Details dialog. Populated for
  // library-sourced rows from the catalogue entry's `urls` field; absent
  // or empty for shop-owned stock until the editor populates it.
  urls: K(Ql).optional().describe("Supplier external links (datasheets, asset bundle, …)"),
  // UI metadata
  minQuantity: m().int().positive().nullable().optional().describe("Minimum order quantity"),
  // Priced add-on options (e.g. "CNC", "Spray") offered when this stock is
  // bought as a full/uncut sheet. Configured at the material/stock level and
  // surfaced on the catalogue card's full-stock buy flow; also the options a
  // store admin can toggle + price-override when building a quote.
  fullStockOptions: K(Yl).optional().describe("Priced options (cnc, spray, …) for full-sheet ordering")
});
En.merge(Ng).describe("Stock option with filtering and display metadata");
const Mg = E({
  field: l(),
  value: Le(),
  type: Xl
});
E({
  // Active filters
  activeFilters: K(Mg).default([]).describe("Currently active filters"),
  // Search
  searchQuery: l().default("").describe("Current search query"),
  // Sort
  sortBy: l().default("cost").describe("Current sort field"),
  sortOrder: Jl.default("asc").describe("Current sort order"),
  // Display
  displayMode: Zl.default("grid").describe("Current display mode"),
  currentPage: m().int().positive().default(1).describe("Current page number"),
  // Selection
  selectedStockIds: K(l()).default([]).describe("IDs of selected stock items")
});
function Bv() {
  return Va.parse({});
}
const er = E({}).passthrough(), tr = E({
  l: m(),
  w: m(),
  t: m().nullable(),
  q: m(),
  stockId: l()
}), zo = uc.partial(), nr = E({
  q: m().optional(),
  analysis: zo.nullable().optional()
}), ar = E({
  holes: K(E({
    x: m(),
    y: m(),
    diameter: m(),
    depth: m().optional(),
    face: m().optional(),
    type: l().optional()
  })).optional(),
  hingeHoles: K(E({
    position: m(),
    side: l(),
    face: m().optional(),
    numHoles: m().optional(),
    diameter: m().optional(),
    depth: m().optional(),
    hingeLength: m().optional(),
    distanceFromEdge: m().optional(),
    outerSpacing: m().optional()
  })).optional(),
  corners: K(E({
    index: m(),
    type: l().nullable().optional(),
    size: m().nullable().optional()
  })).optional()
}), ir = E({
  bladeWidth: m().optional(),
  cutType: l().optional(),
  cutPreference: l().optional(),
  stackHeight: m().optional()
}), _g = E({
  l: m(),
  w: m(),
  t: m().nullable(),
  material: l().nullable(),
  orientationLock: gl.nullable(),
  q: m(),
  name: l().nullable(),
  // V2 format: flat banding/finish (x1/x2/y1/y2 for banding, a/b for finish)
  banding: xe(l(), je([l(), Y()])).nullable().optional(),
  finish: xe(l(), je([l(), Y()])).nullable().optional(),
  planing: xe(l(), je([l(), Y()])).nullable().optional(),
  customData: xe(l(), Le()).nullable().optional()
}), Dg = E({
  id: l(),
  name: l().nullable(),
  l: m(),
  w: m(),
  t: m().nullable(),
  material: l().nullable(),
  q: m(),
  trim: E({
    x1: m(),
    x2: m(),
    y1: m(),
    y2: m()
  }).nullable().optional(),
  cost: m().nullable().optional(),
  /** Configured percentage discount (0–100) — surfaced to pricing formulas. */
  discount: m().nullable().optional(),
  /** Per-stock pricing override evaluated at checkout — see
   *  shared/formula/pricing-variables.ts for the available variable surface. */
  pricingFormula: l().nullable().optional(),
  db_id: l().nullable().optional(),
  code: l().nullable().optional(),
  analysis: zo.nullable().optional(),
  /** Per-sheet analysis — present when the cut server emits per-sheet data.
   *  Pricing formulas iterate these when set so usedFraction reflects each
   *  physical sheet, not the order-wide average. */
  sheets: K(nr).nullable().optional(),
  customData: xe(l(), Le()).nullable().optional()
}), $g = E({
  id: l().optional(),
  name: l().optional(),
  l: m(),
  w: m(),
  t: m().nullable().optional(),
  material: l().optional(),
  q: m().optional(),
  orientationLock: je([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // V2 format: flat banding/finish
  banding: xe(l(), je([l(), Y()])).nullable().optional(),
  finish: xe(l(), je([l(), Y()])).nullable().optional(),
  planing: xe(l(), je([l(), Y()])).nullable().optional(),
  // V3 nested extras also stored on inputs even for V2 results (see mapToCheckoutResultV2)
  extras: E({
    banding: E({
      sides: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    finish: E({
      faces: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    planing: E({
      sides: xe(l(), je([l(), Y()])).optional(),
      faces: xe(l(), je([l(), Y()])).optional()
    }).nullable().optional()
  }).optional(),
  machining: ar.optional(),
  stock: E({
    db_id: l().optional(),
    code: l().optional(),
    material: l().optional(),
    thickness: m().optional()
  }).nullable().optional(),
  customData: xe(l(), Le()).nullable().optional()
});
E({
  jobId: m(),
  metadata: Ra.optional(),
  parts: K(_g),
  stock: K(Dg),
  offcuts: K(tr),
  inputs: E({
    parts: K($g),
    saw: ir.optional()
  }),
  apiResultV3: er.optional()
});
const Rg = E({
  l: m(),
  w: m(),
  t: m().nullable(),
  material: l().nullable(),
  orientationLock: gl.nullable(),
  q: m(),
  name: l().nullable(),
  // V3 format: nested extras structure
  extras: E({
    banding: E({
      sides: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    finish: E({
      faces: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    planing: E({
      sides: xe(l(), je([l(), Y()])).optional(),
      faces: xe(l(), je([l(), Y()])).optional()
    }).nullable().optional()
  }).optional(),
  customData: xe(l(), Le()).nullable().optional()
}), Vg = E({
  id: l(),
  name: l().nullable(),
  l: m(),
  w: m(),
  t: m().nullable(),
  material: l().nullable(),
  q: m(),
  trim: E({
    l1: m().optional(),
    l2: m().optional(),
    w1: m().optional(),
    w2: m().optional()
  }).nullable().optional(),
  cost: m().nullable().optional(),
  /** Configured percentage discount (0–100) — surfaced to pricing formulas. */
  discount: m().nullable().optional(),
  /** Per-stock pricing override evaluated at checkout — see
   *  shared/formula/pricing-variables.ts for the available variable surface. */
  pricingFormula: l().nullable().optional(),
  db_id: l().nullable().optional(),
  code: l().nullable().optional(),
  analysis: zo.nullable().optional(),
  /** Per-sheet analysis — present when the cut server emits per-sheet data.
   *  Pricing formulas iterate these when set so usedFraction reflects each
   *  physical sheet, not the order-wide average. */
  sheets: K(nr).nullable().optional(),
  // New stock fields
  color: cc.nullable(),
  weight: m().positive().nullable().optional(),
  imageUrl: l().nullable().optional(),
  tags: K(l()).nullable().optional(),
  available: Y().nullable().optional(),
  customData: xe(l(), Le()).nullable().optional()
}), qg = E({
  id: l().optional(),
  name: l().optional(),
  l: m(),
  w: m(),
  t: m().nullable().optional(),
  material: l().optional(),
  q: m().optional(),
  orientationLock: je([
    ut(""),
    ut("l"),
    ut("w")
  ]).nullable().optional(),
  // V3 format: nested extras structure
  extras: E({
    banding: E({
      sides: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    finish: E({
      faces: xe(l(), je([l(), Y()]))
    }).nullable().optional(),
    planing: E({
      sides: xe(l(), je([l(), Y()])).optional(),
      faces: xe(l(), je([l(), Y()])).optional()
    }).nullable().optional()
  }).optional(),
  machining: ar.optional(),
  stock: E({
    db_id: l().optional(),
    code: l().optional(),
    material: l().optional(),
    thickness: m().optional()
  }).nullable().optional(),
  customData: xe(l(), Le()).nullable().optional()
});
E({
  jobId: m(),
  metadata: Ra.optional(),
  parts: K(Rg),
  stock: K(Vg),
  offcuts: K(tr),
  inputs: E({
    parts: K(qg),
    saw: ir.optional()
  }),
  apiResultV3: er.optional()
});
function or(e) {
  return {
    l: e.l,
    w: e.w,
    t: e.t ?? null,
    q: e.q,
    // Use stock.id to match the id property in the result's stock array
    stockId: e?.stock?.id || e?.stock?.parentId || ""
  };
}
function sr(e) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e)
    t?.parentId && (n.has(t.parentId) || n.set(t.parentId, []), n.get(t.parentId).push({
      q: t.q ?? 1,
      analysis: t.analysis ?? null
    }));
  return n;
}
function lr(e) {
  const n = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const a of e) {
    if (!a?.analysis || !a?.parentId) continue;
    const i = a.parentId, o = a.analysis;
    if (!n.has(i))
      n.set(i, {
        areaEfficiency: o.areaEfficiency ?? 0,
        finishArea: o.finishArea ?? 0,
        bandingLength: o.bandingLength ?? 0,
        partArea: o.partArea ?? 0,
        totalParts: o.totalParts ?? 0,
        stackedNumberOfCuts: o.stackedNumberOfCuts ?? 0,
        numberOfCuts: o.numberOfCuts ?? 0,
        stackedCutLength: o.stackedCutLength ?? 0,
        cutLength: o.cutLength ?? 0,
        rollLength: o.rollLength ?? 0
      }), t.set(i, 1);
    else {
      const u = n.get(i), c = t.get(i) + 1;
      t.set(i, c), n.set(i, {
        // Sum for areaEfficiency (we'll average it at the end)
        areaEfficiency: u.areaEfficiency + (o.areaEfficiency ?? 0),
        // Sum all other fields
        finishArea: u.finishArea + (o.finishArea ?? 0),
        bandingLength: u.bandingLength + (o.bandingLength ?? 0),
        partArea: u.partArea + (o.partArea ?? 0),
        totalParts: u.totalParts + (o.totalParts ?? 0),
        stackedNumberOfCuts: u.stackedNumberOfCuts + (o.stackedNumberOfCuts ?? 0),
        numberOfCuts: u.numberOfCuts + (o.numberOfCuts ?? 0),
        stackedCutLength: u.stackedCutLength + (o.stackedCutLength ?? 0),
        cutLength: u.cutLength + (o.cutLength ?? 0),
        rollLength: u.rollLength + (o.rollLength ?? 0)
      });
    }
  }
  for (const [a, i] of n) {
    const o = t.get(a) ?? 1;
    i.areaEfficiency = Math.round(i.areaEfficiency / o * 100) / 100;
  }
  return n;
}
const Bg = E({
  stockSelection: vc.optional(),
  stackingMode: bc.optional(),
  minSpacing: ml.optional()
}).optional(), Ug = E({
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
  stockType: Ge([...go]).optional(),
  bladeWidth: je([
    hc,
    l()
  ]).optional(),
  cutType: mc,
  cutPreference: pc,
  stackHeight: fc,
  guillotineOptions: dc,
  efficiencyOptions: gc.optional(),
  options: Bg
}).optional(), jg = E({
  holes: m().min(0).nullable().optional(),
  corners: m().min(0).nullable().optional()
}).optional(), Gg = Yn.pick({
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
  banding: kc.nullable().optional(),
  finish: wc.nullable().optional(),
  planing: yc.nullable().optional(),
  stockId: l().nullable().optional()
}), Wg = E({
  stock: K(En).default([]),
  parts: K(Gg).optional(),
  options: kg,
  type: l().optional(),
  // variable | simple
  materials: K(Lg).optional(),
  banding: ro.nullable().optional(),
  finish: ro.nullable().optional(),
  planing: ro.nullable().optional(),
  machining: Le().optional(),
  machiningPricing: jg,
  // DEPRECATED: bandingPricing, finishPricing, planingPricing are now in banding.pricing, finish.pricing, planing.pricing
  variations: Le().optional(),
  partRules: Sg.optional(),
  // Read-forgiving (read-forgiving, write-strict — see options.zod.ts): the
  // write contract's `customValidationSchema` is `enabled: flag( false )` +
  // `rules` defaulted to `[]`, so stored `enabled: null` and an absent `rules`
  // are contract-legal shapes that must read as the write defaults instead of
  // throwing the whole storefront init.
  customValidation: Re(et, E({
    enabled: Re(et, Y().default(!1)),
    rules: Re(et, K(Le()).default([]))
  }).optional()),
  saw: Ug,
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
  sawsById: xe(l(), Le()).optional(),
  stockFilter: E({
    enabled: Y().optional(),
    serverMode: Y().optional(),
    config: Va.optional()
  }).optional(),
  // Product catalog configuration
  products: E({
    enabled: Y().optional(),
    showCategories: Y().optional()
  }).optional(),
  // API configuration (for order lookup and other API features)
  api: E({
    baseUrl: l(),
    orgSlug: l(),
    isCustomDomain: Y().optional(),
    // WebSocket origin + org id for the storefront's inventory-change watcher
    // (Vanilla.vue startInventoryWatch). Host integrations inject these from
    // the /config response wrapper (`orgId`) and their deploy env.
    wsServer: l().optional(),
    orgId: l().optional()
  }).optional(),
  // Admin configuration (configurator, etc.)
  config: E({
    configurator: E({
      enabled: Y(),
      url: l().nullable().optional(),
      spec: Le().nullable().optional()
    }).optional()
  }).optional()
});
E({
  slug: l().optional(),
  company: E({
    name: l(),
    contactEmail: l(),
    phone: l().optional(),
    address: l().optional(),
    /** Merchant-set <title> and meta description for the storefront; blank falls back to the name. */
    pageTitle: l().optional(),
    metaDescription: l().optional()
  }),
  branding: E({
    logo: l().optional(),
    favicon: l().optional(),
    /** The merchant's social-sharing picture; unset falls back to `logo`, as it always did. */
    shareImage: l().optional(),
    colors: E({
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
    showCredit: Y().optional()
  }),
  config: E({
    stockCount: m().optional(),
    /** Sent by the server only when the store has published products (`getPublicConfig`). */
    products: E({
      enabled: Y().optional(),
      showCategories: Y().optional()
    }).optional(),
    stock: K(Le()).optional(),
    materials: K(Le()).optional(),
    /** The merchant's About content, when they have written one. Drives the header button. */
    about: E({
      enabled: Y().nullish(),
      heading: l().nullish(),
      body: l().nullish(),
      heroImage: l().nullish()
    }).nullish(),
    options: Le().optional(),
    pricing: Le().optional(),
    banding: Le().optional(),
    finish: Le().optional(),
    planing: Le().optional(),
    machining: Le().optional(),
    bandingPricing: xe(l(), m()).optional(),
    finishPricing: xe(l(), m()).optional(),
    planingPricing: xe(l(), m()).optional(),
    machiningPricing: xe(l(), m()).optional(),
    saw: Le().optional(),
    shipping: E({
      enabled: Y(),
      originCountry: l().optional(),
      // Where the store ships; empty or absent means anywhere. The checkout's country
      // select reads this — it used to offer the origin alone.
      allowedCountries: K(l()).optional()
    }).optional(),
    stockFilter: E({
      config: Va.optional()
    }).optional(),
    partRules: Le().optional(),
    customFields: K(Le()).optional(),
    termsUrl: l().optional(),
    termsContent: l().optional(),
    tracking: E({
      gaMeasurementId: l().optional(),
      gtmContainerId: l().optional()
    }).optional(),
    customValidation: E({
      enabled: Y(),
      rules: K(Le())
    }).optional(),
    importSettings: E({
      grouping: Ge(["material", "material-variant", "auto"]).optional(),
      codeRegex: l().optional()
    }).optional()
  }),
  stripe: E({
    enabled: Y(),
    publishableKey: l().optional(),
    currency: l().optional()
  }).optional(),
  invoice: E({
    enabled: Y(),
    terms: l().optional()
  }).optional(),
  customerAccounts: E({
    enabled: Y(),
    requireForCheckout: Y().optional()
  }).optional()
});
function Kg(e) {
  const n = Wg.safeParse(e);
  return {
    success: n.success,
    data: n.success ? n.data : void 0,
    error: n.success ? void 0 : n.error
  };
}
function Hg(e) {
  const n = Kg(e);
  if (!n.success) {
    const t = n.error?.issues.map((a) => `${a.path.join(".")}: ${a.message}`).join(", ") || "Unknown validation error";
    throw console.error("Invalid checkout data:", JSON.stringify(e, null, 2)), console.error("Validation errors:", t), new Error(`Invalid checkout data: ${t}`);
  }
  return n.data;
}
const zg = E({
  name: l().trim(),
  price: l().trim().default("0"),
  sku: l().trim().optional(),
  options: xe(l(), K(l()))
}), Xg = xe(l(), zg), Zg = E({
  name: l().trim(),
  // Simple-product SKU, sent alongside `options` (whose key is SKU-or-slug).
  // Lets getExtrasData build a tuple→SKU `codes` entry so the cutlist CSV
  // shows the SKU first — mirroring the per-variation `sku` above. Variable
  // products carry their SKUs on each variation instead.
  sku: l().trim().optional(),
  options: xe(
    l(),
    je([l(), K(l())])
  ).optional(),
  variations: Xg.optional(),
  price: l().trim().default("0"),
  type: Ge(["simple", "variable"]).optional()
}), Qs = xe(l(), Zg);
E({
  env: l().default("production"),
  showDevInfo: Y().default(!1),
  debug: Y().default(!1),
  el: xe(l(), Zt()).default({}),
  inputType: Ge(["manual", "formula"]).default("manual"),
  settings: xe(l(), Zt()).default({}),
  // Note: HTMLInputElement cannot be validated with Zod, using unknown
  inputs: xe(l(), Zt()).default({}),
  formatting: xe(l(), Zt()).default({}),
  product: xe(l(), Zt()).default({}),
  stock: K(En).default([]),
  variations: K(Zt()).default([]),
  selectedVariation: xe(l(), Zt()).default({}),
  machiningPricing: Le().optional(),
  quantityPricing: Y().default(!1),
  extrasData: E({
    banding: Qs,
    finish: Qs
  }).default({
    banding: {},
    finish: {}
  }),
  formulaURL: l().url().optional().or(l().default("")),
  formulaSpec: l().default(""),
  hardwareResult: xe(l(), Le()).default({}),
  // HardwareResult type from formula.ts
  metadata: Le().optional()
  // Metadata from optimize/main
});
const rr = E({
  source: T(Ge(["inline", "url"]), {
    label: "Source Type",
    info: "Choose whether to enter the formula specification inline or load it from an external URL",
    order: 1
  }),
  url: T(l().url().optional(), {
    label: "Formula Specification URL",
    placeholder: "https://example.com/formula.json",
    info: "URL to a JSON file containing the formula specification",
    order: 2
  }),
  spec: Le().optional(),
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
  sourceVersion: m().int().optional(),
  // True when the spec hasn't been edited since the template was loaded
  // — the server overlay swaps in `template.formula` / `template.assembly`
  // at fetch time. Any explicit spec edit flips this to false so the
  // admin's local changes aren't silently stomped by a curator update.
  sourceClean: Y().optional()
}), ur = E({
  source: T(Ge(["inline", "url"]).default("inline"), {
    label: "Source Type",
    info: "Inline JSON or load from a URL",
    order: 1
  }),
  url: T(l().url().optional(), {
    label: "Assembly Specification URL",
    placeholder: "https://example.com/assembly.json",
    info: "URL to a JSON assembly spec",
    order: 2
  }),
  spec: Le().optional(),
  // The AssemblySpec object (validated at use time)
  // See formulaSpecSchema for the rationale on these three.
  // `sourceKey`/`sourceVersion` link the assembly back to a Model Library
  // template; `sourceClean` flips to false the first time the admin edits
  // the assembly so curator updates stop overlaying.
  sourceKey: l().optional(),
  sourceVersion: m().int().optional(),
  sourceClean: Y().optional()
}), cr = E({
  price: T(m().min(0), {
    label: "Price",
    info: "Fixed price for this product",
    type: "float",
    required: !0,
    order: 1
  }),
  discount: T(m().min(0).max(100).default(0), {
    label: "Discount %",
    info: "Discount percentage (0-100)",
    type: "float",
    order: 2
  }),
  code: T(l().optional(), {
    label: "Code/SKU",
    placeholder: "PROD-001",
    info: "Internal material or product code",
    order: 3
  }),
  trackInventory: T(Y().default(!1), {
    label: "Track Inventory",
    info: "Whether to track stock levels",
    type: "checkbox",
    order: 4
  }),
  quantity: T(m().int().min(0).default(0), {
    label: "Quantity",
    info: "Available quantity (if tracking)",
    type: "integer",
    order: 5
  }),
  unlimitedQuantity: T(Y().default(!0), {
    label: "Unlimited Quantity",
    info: "Never runs out of stock",
    type: "checkbox",
    order: 6
  }),
  weight: T(m().min(0).optional(), {
    label: "Weight",
    info: "Weight for shipping calculations (in kg)",
    type: "float",
    order: 7
  }),
  requiresShipping: T(Y().default(!0), {
    label: "Requires Shipping",
    info: "Physical product that needs shipping",
    type: "checkbox",
    order: 8
  })
}), dr = Ge(["formula", "simple", "bundle"]), fr = E({
  _id: l().optional(),
  // Basic info
  name: T(l().min(1), {
    label: "Product Name",
    placeholder: "Enter product name",
    info: "Name displayed to customers",
    required: !0,
    order: 1
  }),
  slug: T(l().optional(), {
    label: "URL Slug",
    placeholder: "product-name",
    info: "URL-friendly identifier (auto-generated from name if empty)",
    order: 2
  }),
  description: T(l().optional(), {
    label: "Description",
    placeholder: "Full product description...",
    info: "Detailed product description",
    type: "textarea",
    order: 3
  }),
  shortDescription: T(l().optional(), {
    label: "Short Description",
    placeholder: "Brief summary...",
    info: "Short summary shown in product cards",
    order: 4
  }),
  // Categorization
  category: T(l().optional(), {
    label: "Category",
    info: "Product category for filtering",
    type: "select",
    order: 5
  }),
  tags: T(K(l()).default([]), {
    label: "Tags",
    info: "Tags for search and filtering",
    order: 6
  }),
  // Media
  imageUrl: T(l().url().optional(), {
    label: "Product Image",
    placeholder: "https://example.com/image.jpg",
    info: "Main product image URL",
    order: 7
  }),
  images: T(K(l()).default([]), {
    label: "Gallery Images",
    info: "Additional product images",
    order: 8
  }),
  // Pricing (applies to all product types as base/display price)
  cost: T(m().min(0).default(0), {
    label: "Base Price",
    info: "Base price for this product (used for display and catalog)",
    type: "float",
    order: 9
  }),
  discount: T(m().min(0).max(100).default(0), {
    label: "Discount %",
    info: "Discount percentage (0-100)",
    type: "float",
    order: 10
  }),
  // Product type
  type: T(dr, {
    label: "Product Type",
    info: "Type of product: formula (calculated), simple (fixed price), or bundle",
    type: "select",
    required: !0,
    order: 11
  }),
  // Type-specific config
  formulaSpec: rr.optional(),
  // Optional 3D layout — paired with formula products to drive the
  // ProductVisualiser preview on the storefront.
  assemblySpec: ur.optional(),
  simpleConfig: cr.optional(),
  // Visibility & Status
  published: T(Y().default(!1), {
    label: "Published",
    info: "Whether this product is visible",
    type: "checkbox",
    order: 12
  }),
  featured: T(Y().default(!1), {
    label: "Featured",
    info: "Highlight in catalog",
    type: "checkbox",
    order: 14
  }),
  displayOrder: T(m().int().default(0), {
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
  materialGroups: xe(l(), Le()).optional(),
  // Timestamps (read-only)
  createdAt: yi().optional(),
  updatedAt: yi().optional()
}), pr = E({
  _id: l().optional(),
  name: T(l().min(1), {
    label: "Category Name",
    placeholder: "Enter category name",
    info: "Name displayed to customers",
    required: !0,
    order: 1
  }),
  slug: T(l().optional(), {
    label: "URL Slug",
    placeholder: "category-name",
    info: "URL-friendly identifier (auto-generated from name if empty)",
    order: 2
  }),
  description: T(l().optional(), {
    label: "Description",
    placeholder: "Category description...",
    info: "Brief description of this category",
    type: "textarea",
    order: 3
  }),
  imageUrl: T(l().url().optional(), {
    label: "Category Image",
    placeholder: "https://example.com/image.jpg",
    info: "Image representing this category",
    order: 4
  }),
  displayOrder: T(m().int().default(0), {
    label: "Display Order",
    info: "Manual ordering (lower numbers appear first)",
    type: "integer",
    order: 5
  }),
  published: T(Y().default(!0), {
    label: "Published",
    info: "Whether this category is visible",
    type: "checkbox",
    order: 6
  }),
  // Timestamps (read-only)
  createdAt: yi().optional(),
  updatedAt: yi().optional()
});
fr.omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
fr.partial().omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
E({
  name: l().min(1, "Name is required").optional(),
  slug: l().optional(),
  description: l().optional(),
  shortDescription: l().optional(),
  category: l().optional(),
  tags: K(l()).optional(),
  imageUrl: l().optional(),
  cost: m().min(0, "Cost cannot be negative").optional(),
  discount: m().min(0).max(100).optional(),
  type: dr.optional(),
  formulaSpec: rr.partial().optional(),
  assemblySpec: ur.partial().optional(),
  simpleConfig: cr.partial().optional(),
  published: Y().optional(),
  featured: Y().optional(),
  displayOrder: m().int().optional()
});
pr.omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
pr.partial().omit({
  _id: !0,
  createdAt: !0,
  updatedAt: !0
});
const Jg = El("saw-constraint");
function Yg(e) {
  return e && Fd(e, Jg);
}
const Qg = ["L", "S"], eh = {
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
  // Mayer .may emitter — `server/api/machines/mayer/emitter.ts`. ONE frame only: MA300
  // declares a strip HEIGHT and every piece record lays along X inside it (MA310 / MA320
  // column / MA330 level / MA360 sub-piece, per the decompiled PC7000 ladder — memory
  // `mayer-may-nesting-spec-recovered`). There is no vertical-strip form, so a layout
  // that only decomposes as S(X,…) is NOT emittable to .may even though Biesse's Str
  // would take it. Checked 2026-09-05 against the emitter's strip loop (`getStripBoundaries`
  // → `splitByAxis( …, 'x' )` columns → `'y'` levels).
  //
  // COLUMN OVERHANG: the file carries no coordinates — the PC7000 advances the strip cursor by
  // the MA320 column opener's width only, so any piece stacked in that column wider than its
  // opener lands over the next column (`mayerColumnWidthViolations`, the layout-side twin of
  // the parser's `findColumnWidthViolations`). Model: `FORMAT_COLUMN_MODELS['mayer-may']`.
  "mayer-may": { stripFrames: ["L"], columnOverhang: !1 }
};
function th(e) {
  let n;
  for (const t of e.formats ?? []) {
    const a = eh[t];
    if (a) {
      for (const i of Object.keys(a))
        i !== "stripFrames" && a[i] === !1 && ((n ??= {})[i] = !1);
      if (a.stripFrames) {
        const i = n?.stripFrames ?? Qg;
        (n ??= {}).stripFrames = i.filter((o) => a.stripFrames.includes(o));
      }
    }
  }
  return e.emitterDefaults?.["homag-cadmatic"]?.dialect === "cad5" && ((n ??= {}).headCuts = !1), n;
}
function mr(e) {
  const n = Yg(e.constraints), t = th(e);
  if (!t) return n;
  const a = { ...n ?? {} };
  return t.headCuts === !1 && (a.supportsHeadCuts = !1), t.nestedColumnSubdivision === !1 && (a.supportsNestedColumnSubdivision = !1), t.columnOverhang === !1 && (a.supportsColumnOverhang = !1), t.stripGap === !1 && (a.maxStripGap = Math.min(a.maxStripGap ?? 1 / 0, 0)), t.partGap === !1 && (a.maxPartGap = Math.min(a.maxPartGap ?? 1 / 0, 0)), a;
}
function nh(e) {
  const n = mr(e);
  if (!n) return;
  const t = {}, a = {};
  return n.supportsHeadCuts === !1 && (a.allowHeadCuts = !1, t.experimental = { ...t.experimental ?? {}, headCutsRetry: !1 }), n.supportsNestedColumnSubdivision === !1 && (a.stripShapes = { ...a.stripShapes ?? {}, allocation: !1 }, a.allowHeadCuts = !1, t.experimental = { ...t.experimental ?? {}, headCutsRetry: !1 }), typeof n.maxPiecesPerStrip == "number" && (a.maxPiecesPerStrip = n.maxPiecesPerStrip), n.supportsSkippingCuts === !1 && (a.allowSkippingCuts = !1), n.supportsMixedRotationInStrip === !1 && (a.allowMixedRotationInStrip = !1), n.supportsColumnOverhang === !1 && (a.allowColumnOverhang = !1), typeof n.maxStripWidth == "number" && (a.verticalErgonomics = !0), Object.keys(a).length && (t.guillotine = a), Object.keys(t).length ? t : void 0;
}
const ah = {
  selco: "biesse",
  // Selco is Biesse's beam-saw brand; the profiles are registered under Biesse
  // Felder Group owns Otto Mayer, and the PC7000 control itself is dual-badged: its
  // BrandingType enum is exactly { Mayer, Felder } (extracted from the decompiled
  // Erler.Shared.Common on the rig, 2026-09-07). A Felder-badged machine running the same
  // control must resolve the same profile.
  felder: "mayer"
};
function ih(e) {
  const n = e.trim().toLowerCase();
  return ah[n] ?? n;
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
      stackHeight: 100,
      bladeWidth: 4,
      guillotineOptions: void 0,
      // use shared defaults
      efficiencyOptions: void 0,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 100,
      // Optimik host's TCut parameter set ships at 4.8mm kerf; this
      // is the panel-saw default that matches our reference rig.
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      maxNestedCutDepth: 3,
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      supportsNestedColumnSubdivision: !1,
      supportsHeadCuts: !1,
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
      notes: "Mayer .may format limitation, not emitter limitation: MA310/MA320/MA330 records have no explicit X coordinate per piece — the parser infers X from cursor + column-width. So a strip with two pieces at different X within the same Y-band cannot be expressed. See server/api/machines/mayer/parser.ts. Provenance: the same PC5100 driver config declares RestAsPart=1 (offcuts re-enter the stock list as defined parts). SmartCut carried that as constraints.restAsPart until 2026-08-18, where it bound nothing — the .may format has no rest record, so there is nothing for it to change. Kept here as provenance only; do not re-add the field without a reader."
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 100,
      bladeWidth: 4.8,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 200,
      // Selco's pusher generally lifts more
      bladeWidth: 4.8,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 1,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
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
    defaults: {
      stockType: "sheet",
      cutType: "beam",
      cutPreference: "l",
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
        minSpacing: 0,
        minSpacingDimension: { dimension: 0, minSpacing: 0 }
      }
    },
    constraints: {
      // PTN3 encoder is flat (Case A: single-type; Case B: multi-type same-width).
      // Case C (multi-type mixed widths) throws; nested subdivisions can't be
      // expressed faithfully. Gate at the matcher so phase-3 deep nests don't
      // reach emit and silently collapse / throw — see Item 2 of
      // docs/post-processors/corpus-review-rungs-handoff.md and the in-flight
      // docs/post-processors/cadmatic-case-c-samples-handoff.md.
      supportsNestedColumnSubdivision: !1,
      // PTN3 carries no explicit gap field — only the implicit blade kerf
      // between adjacent pieces. Layouts with intentional `partGap` or
      // `stripGap` > 0 can't round-trip through the emitter, so reject early.
      maxStripGap: 0,
      maxPartGap: 0,
      notes: ".saw file consumed by CADmatic 3/4/5 controllers. PTN3 emitter handles single-part-type and same-width multi-type; mixed-width multi-type and the `!` modifier throw with clear reasons until grammar is fully reversed. CHK1 algorithm shipped 2026-05-28."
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
      stackHeight: 100,
      bladeWidth: 4,
      options: {
        stockSelection: "efficiency",
        stackingMode: "identical",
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
function oh(e) {
  const n = Lo[e];
  if (!n) throw new Error(`Unknown saw profile '${e}'. Known: ${Object.keys(Lo).join(", ")}`);
  return n;
}
function gr(e, n) {
  if (!e || !n) return null;
  const t = ih(e), a = n.trim().toLowerCase();
  if (!t || !a) return null;
  for (const i of Object.values(Lo)) {
    if (i.vendor.toLowerCase() !== t) continue;
    const o = i.id.toLowerCase();
    if (o === a || o === `${t}-${a}` || o.endsWith(`-${a}`) || i.testedModels?.some(
      (u) => u.code.toLowerCase() === a || u.name.toLowerCase() === a
    )) return i;
  }
  return null;
}
function sh(e) {
  if (typeof e == "number") return el(e);
  if (typeof e != "string") return;
  const n = /^\s*(?:cadmatic|cad|v)?[\s._-]*(\d+)/i.exec(e);
  if (n)
    return el(Number(n[1]));
}
function el(e) {
  if (Number.isFinite(e)) {
    if (e === 5) return "cad5";
    if (e === 3 || e === 4) return "cad4";
  }
}
function lh(e, n) {
  if (!e || !n || !e.formats?.includes("homag-cadmatic") || e.emitterDefaults?.["homag-cadmatic"]?.dialect) return e;
  const t = sh(n.softwareVersion);
  return t ? {
    ...e,
    emitterDefaults: {
      ...e.emitterDefaults,
      "homag-cadmatic": { ...e.emitterDefaults?.["homag-cadmatic"], dialect: t }
    }
  } : e;
}
function rh(e) {
  const n = [];
  for (const [t, a] of Object.entries(Gl)) {
    const i = e.formats.filter((u) => a.includes(u));
    if (!i.length) continue;
    const o = jm.indexOf(t);
    n.push({
      field: t,
      level: Wl.includes(t) ? "job" : "part",
      formats: i,
      ...i.includes("mayer-may") && o >= 0 ? { mayerSlot: o + 1 } : {}
    });
  }
  return n.sort((t, a) => (t.mayerSlot ?? Number.MAX_SAFE_INTEGER) - (a.mayerSlot ?? Number.MAX_SAFE_INTEGER));
}
function uh(e, n) {
  if (!n) return [];
  const t = [];
  for (const a of Object.keys(n))
    JSON.stringify(e?.[a]) !== JSON.stringify(n[a]) && t.push(a);
  return t;
}
function ch(e) {
  const n = /* @__PURE__ */ new Set(), t = e.vendor.trim().toLowerCase().replace(/\s+/g, "-");
  e.id.startsWith(`${t}-`) && n.add(e.id.slice(t.length + 1));
  for (const a of e.testedModels ?? [])
    n.add(a.code), n.add(a.name);
  return [...n];
}
function dh(e) {
  const n = mr(e);
  return {
    id: e.id,
    name: e.name,
    vendor: e.vendor,
    formats: e.formats,
    productionSaw: e.productionSaw === !0,
    defaults: e.defaults,
    constraints: e.constraints,
    effectiveConstraints: n,
    narrowedByEmitter: uh(e.constraints, n),
    derivedConfig: nh(e),
    preferences: e.preferences,
    emitterDefaults: e.emitterDefaults,
    labelFields: rh(e),
    testedModels: e.testedModels ?? [],
    modelAliases: ch(e),
    notes: e.constraints?.notes
  };
}
function fh(e) {
  if (!e) return null;
  const n = lh(gr(e.vendor ?? void 0, e.model ?? void 0), { softwareVersion: e.softwareVersion ?? void 0 });
  return n ? dh(n) : null;
}
function ph(e) {
  if (e.sawProfileId)
    try {
      return oh(e.sawProfileId);
    } catch {
      return null;
    }
  return gr(e.saw?.vendor, e.saw?.model);
}
function tl(e) {
  return typeof e == "string" && e.length > 0;
}
function nl(e, n, t, a) {
  const i = Gl[e];
  return !i || i.some((u) => n.includes(u)) ? null : {
    category: Gm,
    field: e,
    partIndex: t,
    partId: a,
    supportedFormats: i,
    sawFormats: n,
    message: n.length ? `Label field '${e}' is not surfaced by this saw's format(s) [${n.join(", ")}]; supported by [${i.join(", ")}].` : `Label field '${e}' was set but no saw profile resolved — the value will be ignored at emit time.`
  };
}
function mh(e) {
  const n = [], a = ph(e)?.formats ?? [], i = e.parts ?? [];
  for (let u = 0; u < i.length; u++) {
    const c = i[u], p = c?.labels;
    if (p)
      for (const f of Object.keys(p)) {
        if (!tl(p[f])) continue;
        const v = nl(f, a, u, c.id);
        v && n.push(v);
      }
  }
  const o = e.labels;
  if (o)
    for (const u of Object.keys(o)) {
      if (!tl(o[u])) continue;
      const c = nl(u, a, null, void 0);
      c && n.push(c);
    }
  return n;
}
const gh = "configured";
function hh(e, n = []) {
  const t = fh(e), a = t?.labelFields ?? [], i = new Set(a.map((k) => k.field)), o = (k) => !t || i.has(k), u = Co.filter(o), c = Wl.filter(o), p = [...new Set(n)], f = p.filter(o), v = p.filter((k) => !o(k)), I = p.length ? mh({
    saw: { vendor: e?.vendor ?? void 0, model: e?.model ?? void 0 },
    labels: Object.fromEntries(p.map((k) => [k, gh]))
  }) : [];
  return { profile: t, resolved: !!t, part: u, job: c, support: a, supported: f, unsupported: v, warnings: I };
}
function bn(e) {
  return e == null ? !1 : typeof e == "object" && e.value !== void 0 ? e.value : e;
}
function bh(e) {
  if (e.extras?.banding?.sides) {
    const n = e.extras.banding.sides, t = {};
    if (gt(n.a) || gt(n.b) || gt(n.c) || gt(n.d))
      t.x1 = gt(n.a) ? bn(n.a) : !1, t.y1 = gt(n.b) ? bn(n.b) : !1, t.x2 = gt(n.c) ? bn(n.c) : !1, t.y2 = gt(n.d) ? bn(n.d) : !1;
    else {
      const i = ko(n);
      t.x1 = gt(i.x1) ? bn(i.x1) : !1, t.x2 = gt(i.x2) ? bn(i.x2) : !1, t.y1 = gt(i.y1) ? bn(i.y1) : !1, t.y2 = gt(i.y2) ? bn(i.y2) : !1;
    }
    e.banding = t;
  }
  if (e.extras?.finish?.faces) {
    const n = e.extras.finish.faces, t = {};
    t.a = gt(n.a) ? bn(n.a) : !1, t.b = gt(n.b) ? bn(n.b) : !1, e.finish = t;
  }
  if (e.extras?.planing) {
    const n = e.extras.planing, t = {}, a = ko(n.sides || {});
    n.sides && (gt(a.x1) && (t.x1 = a.x1), gt(a.x2) && (t.x2 = a.x2), gt(a.y1) && (t.y1 = a.y1), gt(a.y2) && (t.y2 = a.y2)), n.faces && (gt(n.faces.a) && (t.a = n.faces.a), gt(n.faces.b) && (t.b = n.faces.b)), Object.keys(t).length > 0 && (e.planing = t);
  }
  (e.extras?.banding || e.extras?.finish || e.extras?.planing) && delete e.extras;
}
function vh(e, n = 0) {
  if (n === 0)
    return e;
  if (n === 1 || n === 2) {
    const t = Math.max(e.l, e.w), a = Math.min(e.l, e.w);
    e.w > e.l && (e.l = t, e.w = a);
  }
  return e;
}
function hr(e, n = 0) {
  return n === 0 || e.forEach((t) => vh(t, n)), e;
}
function yh(e) {
  const n = typeof e.weight == "number" && Number.isFinite(e.weight) && e.weight > 0 ? e.weight : null;
  if (n !== null) return n;
  const t = typeof e.density == "number" && Number.isFinite(e.density) && e.density > 0 ? e.density : null, a = typeof e.l == "number" ? e.l : null, i = typeof e.w == "number" ? e.w : null, o = typeof e.t == "number" ? e.t : null;
  if (!t || !a || !i || !o) return null;
  const u = a / 1e3 * (i / 1e3) * (o / 1e3);
  return Math.round(t * u * 100) / 100;
}
function br(e) {
  const n = e.machining;
  if (!n) return;
  const t = {};
  return n.holes?.length && (t.holes = n.holes.map((a) => ({
    x: a.x,
    y: a.y,
    diameter: a.diameter,
    ...a.depth != null && { depth: a.depth },
    face: a.face ?? 0,
    type: a.type ?? "regular"
  }))), n.hingeHoles?.length && (t.hingeHoles = n.hingeHoles.map((a) => ({
    position: a.position,
    side: a.side,
    face: a.face ?? 0,
    numHoles: a.numHoles,
    diameter: a.diameter,
    depth: a.depth,
    hingeLength: a.hingeLength,
    distanceFromEdge: a.distanceFromEdge,
    outerSpacing: a.outerSpacing
  }))), n.corners?.length && (t.corners = n.corners.map((a) => ({
    index: a.index,
    type: a.type ?? null,
    size: a.size ?? null
  }))), Object.keys(t).length > 0 ? t : void 0;
}
function wh(e, n, t, a, i, o, u, c) {
  const p = lr(a), f = sr(a), v = n.map((y) => {
    const U = {
      l: y.l,
      w: y.w,
      t: y?.t ?? null,
      material: y.material ?? null,
      orientationLock: y.orientationLock ?? null,
      q: u?.addedPartTally?.[y.parentId] || y.q,
      name: y.name ?? null,
      customData: y.customData ?? null,
      // Always include extras properties even if not set (using API format)
      banding: dd(),
      finish: xi(),
      planing: pd()
    }, z = { ...y };
    return bh(z), z.banding && (U.banding = z.banding), z.finish && (U.finish = z.finish), z.planing && (U.planing = z.planing), U;
  }), I = t.map((y) => {
    const U = {
      id: y.id,
      name: y?.name ?? null,
      l: y.l,
      w: y.w,
      t: y?.t ?? null,
      material: y.material ?? null,
      code: y?.code ?? null,
      q: u?.usedStockTally?.[y.parentId] || y.q,
      cost: y?.cost ?? null,
      discount: y?.discount ?? null,
      pricingFormula: y?.pricingFormula ?? null,
      analysis: p.get(y.parentId) ?? null,
      sheets: f.get(y.parentId) ?? null,
      customData: y?.customData ?? null
    };
    return y?.trim && (U.trim = ko(y.trim)), U;
  }), k = {
    parts: o.map((y) => {
      const U = {
        id: y.id ? String(y.id).split(".")[0] : y.id,
        name: y.name,
        l: y.l,
        w: y.w,
        t: y.t ?? null,
        material: y.material,
        q: y.q,
        orientationLock: y.orientationLock ?? null,
        stock: y.stock ?? null,
        customData: y.customData ?? null
      };
      y.extras && (U.extras = {}, y.extras.banding?.sides && (U.extras.banding = { sides: y.extras.banding.sides }), y.extras.finish?.faces && (U.extras.finish = { faces: y.extras.finish.faces }), y.extras.planing && (U.extras.planing = {
        ...y.extras.planing.sides && { sides: y.extras.planing.sides },
        ...y.extras.planing.faces && { faces: y.extras.planing.faces }
      }));
      const z = br(y);
      return z && (U.machining = z), U;
    })
  };
  return c && hr(v, c), {
    jobId: e,
    metadata: u,
    parts: v,
    stock: I,
    offcuts: i?.map(or) || [],
    inputs: k
  };
}
function kh(e, n, t, a, i, o, u, c) {
  const p = lr(a), f = sr(a), v = n.map((y) => {
    const U = {
      l: y.l,
      w: y.w,
      t: y?.t ?? null,
      material: y.material ?? null,
      orientationLock: y.orientationLock ?? null,
      q: u?.addedPartTally?.[y.parentId] || y.q,
      name: y.name ?? null,
      customData: y.customData ?? null,
      // Always include extras structure even if not set (using internal format)
      extras: {
        banding: { sides: wo() },
        finish: { faces: xi() },
        planing: fd()
      }
    };
    return y.extras && (y.extras.banding?.sides && (U.extras.banding = { sides: y.extras.banding.sides }), y.extras.finish?.faces && (U.extras.finish = { faces: y.extras.finish.faces }), y.extras.planing && (U.extras.planing = {
      sides: y.extras.planing.sides || wo(),
      faces: y.extras.planing.faces || xi()
    })), U;
  }), I = t.map((y) => ({
    id: y.id,
    name: y?.name ?? null,
    l: y.l,
    w: y.w,
    t: y?.t ?? null,
    material: y.material ?? null,
    code: y?.code ?? null,
    q: u?.usedStockTally?.[y.parentId] || y.q,
    trim: y?.trim ?? null,
    // Keep internal format (l1/l2/w1/w2)
    cost: y?.cost ?? null,
    discount: y?.discount ?? null,
    pricingFormula: y?.pricingFormula ?? null,
    analysis: p.get(y.parentId) ?? null,
    sheets: f.get(y.parentId) ?? null,
    // New stock fields
    color: y?.color ?? null,
    density: y?.density ?? null,
    weight: yh(y),
    imageUrl: y?.imageUrl ?? null,
    tags: y?.tags ?? null,
    available: y?.available ?? null,
    customData: y?.customData ?? null
  })), k = {
    parts: o.map((y) => {
      const U = {
        id: y.id ? String(y.id).split(".")[0] : y.id,
        name: y.name,
        l: y.l,
        w: y.w,
        t: y.t ?? null,
        material: y.material,
        q: y.q,
        orientationLock: y.orientationLock ?? null,
        stock: y.stock ?? null,
        customData: y.customData ?? null
      };
      y.extras && (U.extras = {}, y.extras.banding?.sides && (U.extras.banding = { sides: y.extras.banding.sides }), y.extras.finish?.faces && (U.extras.finish = { faces: y.extras.finish.faces }), y.extras.planing && (U.extras.planing = {
        ...y.extras.planing.sides && { sides: y.extras.planing.sides },
        ...y.extras.planing.faces && { faces: y.extras.planing.faces }
      }));
      const z = br(y);
      return z && (U.machining = z), U;
    })
  };
  return c && hr(v, c), {
    jobId: e,
    metadata: u,
    parts: v,
    stock: I,
    offcuts: i?.map(or) || [],
    inputs: k
  };
}
function Sh(e) {
  return e ? !!e.code || !!e.name || !!e.sourceCatalogueKey || Array.isArray(e.groups) && e.groups.length > 0 || Array.isArray(e.labels) && e.labels.length > 0 || !!e.pricing && typeof e.pricing == "object" && Object.keys(e.pricing).length > 0 : !1;
}
function xh(e, n, t) {
  const a = e.sourceCatalogueKey ? n?.pricing || {} : {};
  return e.pricing && typeof e.pricing == "object" ? { ...a, ...e.pricing } : t ? { ...a, [t]: e.price ?? 0 } : { ...a };
}
const Ih = "stockExtras";
function Uv(e, n) {
  !n || typeof n != "object" || (e.resolvedExtras = n);
}
function To(e) {
  const n = e?.resolvedExtras;
  if (n && typeof n == "object") return n;
  const t = e?.customData?.[Ih];
  if (t && typeof t == "object") return t;
}
function vr(e, n) {
  return To(e)?.[n];
}
function Ph(e) {
  const t = vr(e, "banding")?.sourceCatalogueKey;
  return typeof t == "string" && t ? t : null;
}
function Ch(e, n) {
  if (n !== "banding") return !1;
  const t = e?.sourceCatalogueKey;
  return typeof t == "string" && t.length > 0;
}
function Lh(e) {
  return $a(e);
}
function Th(e, n) {
  return va(Lh(e), n);
}
function Eh(e) {
  return {
    materialKey: e.name,
    ...$a({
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
function uo(e) {
  const n = (e.variant || "").trim(), t = (e.material || "").trim(), a = ($a(e).name || "").trim();
  if (n && a && t && n.toUpperCase() !== a.toUpperCase())
    return `${n} ${a}`.toUpperCase();
  if (n && t) return n.toUpperCase();
  const i = (e.code || "").trim();
  return a && t && i && a.toUpperCase() !== i.toUpperCase() ? a.toUpperCase() : t ? t.toUpperCase() : i ? i.toUpperCase() : (Th(e, { fallback: "" }).fullLabel || "").toUpperCase();
}
function Oh(e) {
  if (e && typeof e == "object" && "resolvedExtras" in e) {
    const { resolvedExtras: n, ...t } = e;
    return t;
  }
  return e;
}
const Ah = ["id", "data-index"], Fh = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q({
      l1: !1,
      l2: !1,
      w1: !1,
      w2: !1
    }), o = () => {
      if (!t.inputShape) return;
      let p = {
        l1: ha(t.inputShape, "banding", "side.l1"),
        l2: ha(t.inputShape, "banding", "side.l2"),
        w1: ha(t.inputShape, "banding", "side.w1"),
        w2: ha(t.inputShape, "banding", "side.w2")
      };
      const f = jc(
        t.orientationModel,
        t.stockGrain,
        t.inputShape
      );
      f && (p = Wc(p, f)), i.value = p;
    };
    tt([
      () => t.inputShape,
      // Watching the entire inputShape for deep changes
      () => t.orientationModel,
      () => t.stockGrain,
      () => t.inputShape?.orientationLock
      // Still watch orientationLock explicitly if it triggers a re-evaluation
    ], () => {
      o();
    }, { deep: !0, immediate: !0 });
    const u = (p) => {
      (p.key === "Enter" || p.key === " ") && c();
    }, c = () => {
      t.disabled || a("clicked");
    };
    return yn(() => {
      t.id && document.getElementById(t.id)?.addEventListener("keydown", u);
    }), Ci(() => {
      t.id && document.getElementById(t.id)?.removeEventListener("keydown", u);
    }), (p, f) => (D(), ee("div", {
      id: e.id,
      class: bt(["banding-button", { open: e.open, disabled: e.disabled }]),
      "data-field": "banding",
      "data-index": e.index,
      tabindex: "0",
      onClick: c
    }, [
      Pe("div", {
        class: bt(["outer", {
          l1: i.value.l1,
          l2: i.value.l2,
          w1: i.value.w1,
          w2: i.value.w2
        }])
      }, [...f[0] || (f[0] = [
        Pe("div", { class: "inner" }, null, -1)
      ])], 2)
    ], 10, Ah));
  }
}), Nh = /* @__PURE__ */ pn(Fh, [["__scopeId", "data-v-4aec8c0f"]]), Mh = /^[\d.,]+(mm|cm|m|in|ft)?$/i;
function _h(e) {
  return String(e || "").split(/[\s\-_/|·—–]+/).map((n) => n.trim()).filter((n) => n.length > 0 && !Mh.test(n));
}
function Dh(e) {
  const n = _h(e ?? "");
  return n.length === 0 ? "" : n.length === 1 ? [...n[0]].slice(0, 2).join("").toUpperCase() : ([...n[0]][0] + [...n[1]][0]).toUpperCase();
}
const $h = {
  key: 0,
  class: "material-picker__selected"
}, Rh = ["src", "alt"], Vh = ["title"], qh = ["title"], Bh = { class: "material-picker__selected-stack" }, Uh = { class: "material-picker__selected-name" }, jh = {
  key: 0,
  class: "material-picker__selected-code"
}, Gh = {
  key: 3,
  class: "c-badge c-badge--light c-badge--sm material-picker__brand"
}, Wh = {
  key: 4,
  class: "c-badge c-badge--light c-badge--sm material-picker__saw-badge"
}, Kh = ["title"], Hh = {
  key: 1,
  class: "material-picker__placeholder"
}, zh = ["aria-label"], Xh = { class: "material-picker__search-wrap" }, Zh = ["placeholder"], Jh = {
  key: 0,
  class: "material-picker__search-spinner",
  "aria-hidden": "true"
}, Yh = {
  class: "material-picker__list",
  role: "listbox"
}, Qh = {
  key: 0,
  class: "material-picker__empty"
}, eb = ["aria-selected", "onMousedown", "onMouseenter"], tb = ["src", "alt"], nb = ["title"], ab = { class: "material-picker__selected-stack" }, ib = { class: "material-picker__selected-name" }, ob = {
  key: 0,
  class: "material-picker__selected-code"
}, sb = {
  key: 2,
  class: "c-badge c-badge--light c-badge--sm material-picker__brand"
}, lb = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(), o = Q(), u = Q(), c = Q(!1), p = Q(""), f = Q(0), v = Q(!1);
    let I = null, k = null;
    const y = Q([]), U = /* @__PURE__ */ new Map(), z = Q(null), ye = M(() => t.id || `material-picker-${Math.random().toString(36).slice(2, 8)}`), pe = M(() => t.searchPlaceholder || le("general.search_materials_placeholder")), ne = M(() => t.emptyMessage || le("general.no_matching_materials")), he = M(() => t.modelValue !== void 0 && t.modelValue !== null ? t.modelValue : t.value !== void 0 && t.value !== null ? t.value : null), { floatingStyles: Ie, teleportTarget: C, syncFloatingFont: O } = Rl(
      i,
      o,
      {
        sizeApply({ rects: Se, availableWidth: me, availableHeight: de, elements: te }) {
          const W = Se.reference.width, re = Math.min(me, Math.max(W, 360));
          Object.assign(te.floating.style, {
            maxHeight: `${Math.max(200, de)}px`,
            minWidth: `${W}px`,
            width: `${re}px`,
            maxWidth: `${me}px`
          });
        }
      },
      c
    ), G = M(() => Array.isArray(t.options));
    function B(Se) {
      return Se.map((me, de) => {
        const te = va($a(me), { fallback: me.name }), W = [te.fullLabel, me.code, me.displayName].filter(Boolean).join(" ").toLowerCase(), re = me._id || `idx-${de}`;
        return { ...me, _key: `${te.groupKey}|${re}`, _summary: te, _haystack: W };
      });
    }
    const $ = M(() => G.value ? B(t.options ?? []) : []), P = M(() => G.value ? [] : B(y.value)), R = M(() => {
      if (G.value) {
        const Se = p.value.trim().toLowerCase();
        return Se ? $.value.filter((me) => me._haystack.includes(Se)) : $.value;
      }
      return P.value;
    }), ie = M(() => {
      const Se = he.value;
      if (!Se) return null;
      if (G.value) {
        const te = Se.toUpperCase(), re = $.value.find(
          ($e) => typeof $e.code == "string" && $e.code.toUpperCase() === te
        ) || $.value.find(($e) => Ve($e) === Se);
        if (re) return re;
      } else if (z.value && Ve(z.value) === Se)
        return B([z.value])[0];
      const me = { name: Se }, de = va($a(me), { fallback: Se });
      return { ...me, _key: `${de.groupKey}|stub`, _summary: de, _haystack: "" };
    }), Fe = M(() => Dh(ie.value?._summary?.productLabel));
    function Ve(Se) {
      const me = Se[t.valueKey];
      return me != null ? String(me) : null;
    }
    function vt(Se) {
      return Ve(Se) === he.value;
    }
    function mt() {
      t.disabled || t.readonly || (c.value = !c.value, c.value && (p.value = "", f.value = 0, jt(() => {
        O(), u.value?.focus(), !G.value && y.value.length === 0 && ct("");
      })));
    }
    function ze(Se) {
      z.value = Se;
      const me = Ve(Se);
      a("update:modelValue", me), a("update:value", me), a("select", Se), c.value = !1, p.value = "";
    }
    function Ye() {
      z.value = null, a("update:modelValue", null), a("update:value", null), a("clear");
    }
    async function ct(Se) {
      if (!t.searchFn) return;
      const me = Se.toLowerCase(), de = U.get(me);
      if (de) {
        y.value = de;
        return;
      }
      if (Se.length > 0 && Se.length < t.minQueryLength) {
        y.value = [];
        return;
      }
      k && k.abort(), k = new AbortController(), v.value = !0;
      try {
        const te = await t.searchFn(Se);
        U.set(me, te), y.value = te;
      } catch (te) {
        if (te?.name === "CanceledError" || te?.code === "ERR_CANCELED") return;
        y.value = [];
      } finally {
        v.value = !1;
      }
    }
    function ce() {
      G.value || (I && clearTimeout(I), I = setTimeout(
        () => ct(p.value),
        t.debounceMs
      ));
    }
    tt(he, async (Se) => {
      if (!G.value) {
        if (!Se || !t.loadFn) {
          z.value = null;
          return;
        }
        if (Ve(z.value ?? {}) !== Se)
          try {
            const me = await t.loadFn(Se);
            me && (z.value = me, a("loaded", me));
          } catch {
          }
      }
    }, { immediate: !0 }), yn(() => {
      if (G.value && he.value) {
        const Se = $.value.find((me) => Ve(me) === he.value);
        Se && a("loaded", Se);
      }
    });
    function ke(Se) {
      switch (Se.key) {
        case "ArrowDown":
          Se.preventDefault(), f.value < R.value.length - 1 && f.value++;
          break;
        case "ArrowUp":
          Se.preventDefault(), f.value > 0 && f.value--;
          break;
        case "Enter":
          Se.preventDefault(), R.value[f.value] && ze(R.value[f.value]);
          break;
        case "Escape":
          Se.preventDefault(), c.value = !1;
          break;
      }
    }
    function Je(Se) {
      if (!c.value) return;
      const me = Se.target;
      i.value?.contains(me) || o.value?.contains(me) || (c.value = !1);
    }
    return tt(c, (Se) => {
      Se ? document.addEventListener("mousedown", Je) : document.removeEventListener("mousedown", Je);
    }), Ti(() => {
      document.removeEventListener("mousedown", Je), I && clearTimeout(I), k && k.abort();
    }), tt(R, () => {
      f.value = 0;
    }), (Se, me) => (D(), ee("div", {
      class: bt(["input-wrapper material-picker", { issue: e.issue, required: e.required, disabled: e.disabled, focused: c.value }])
    }, [
      e.label && e.enableLabel ? (D(), _e(Fa, {
        key: 0,
        id: ye.value,
        label: e.label,
        required: e.required
      }, {
        default: cn(() => [
          an(Se.$slots, "label", {}, () => [
            dn(Ce(e.label), 1)
          ], !0)
        ]),
        _: 3
      }, 8, ["id", "label", "required"])) : ge("", !0),
      Pe("div", {
        ref_key: "triggerRef",
        ref: i,
        class: bt(["material-picker__wrapper", { focused: c.value, empty: !ie.value }]),
        onClick: mt
      }, [
        ie.value ? (D(), ee("div", $h, [
          ie.value._summary.imageUrl ? (D(), ee("img", {
            key: 0,
            src: ie.value._summary.imageUrl,
            class: "material-picker__thumb material-picker__thumb--lazy",
            loading: "lazy",
            alt: ie.value._summary.productLabel,
            onLoad: me[0] || (me[0] = (de) => de.target.classList.add("material-picker__thumb--loaded"))
          }, null, 40, Rh)) : ie.value.colorHex ? (D(), ee("span", {
            key: 1,
            class: "material-picker__swatch",
            style: Yt({ background: ie.value.colorHex }),
            title: ie.value.color || "",
            "aria-hidden": "true"
          }, null, 12, Vh)) : Fe.value ? (D(), ee("span", {
            key: 2,
            class: "material-picker__initials",
            title: ie.value._summary.productLabel,
            "aria-hidden": "true"
          }, Ce(Fe.value), 9, qh)) : ge("", !0),
          Pe("span", Bh, [
            Pe("span", Uh, Ce(ie.value._summary.productLabel), 1),
            ie.value._summary.code ? (D(), ee("span", jh, Ce(ie.value._summary.code), 1)) : ge("", !0)
          ]),
          ie.value._summary.brand ? (D(), ee("span", Gh, Ce(ie.value._summary.brand), 1)) : ge("", !0),
          e.typeBadge ? (D(), ee("span", Wh, Ce(e.typeBadge), 1)) : ge("", !0),
          e.nestingBadge ? (D(), ee("span", {
            key: 5,
            class: "c-badge c-badge--light c-badge--sm material-picker__saw-badge",
            title: e.nestingBadge
          }, Ce(e.nestingBadge), 9, Kh)) : ge("", !0)
        ])) : (D(), ee("span", Hh, Ce(e.placeholder || A(le)("general.select_placeholder")), 1)),
        ie.value && !e.disabled && e.allowClear ? (D(), ee("button", {
          key: 2,
          type: "button",
          class: "c-btn c-btn--xs c-btn--unstyled field-clear-btn material-picker__clear",
          "aria-label": A(le)("stockFilter.clear_selection"),
          onClick: Jn(Ye, ["stop"])
        }, "×", 8, zh)) : ge("", !0)
      ], 2),
      (D(), _e(Li, {
        to: A(C),
        disabled: !A(C)
      }, [
        c.value ? (D(), ee("div", {
          key: 0,
          ref_key: "floatingRef",
          ref: o,
          class: "material-picker__dropdown",
          style: Yt(A(Ie)),
          onMousedown: me[4] || (me[4] = Jn(() => {
          }, ["prevent"]))
        }, [
          Pe("div", Xh, [
            me[5] || (me[5] = Pe("span", {
              class: "material-picker__search-icon",
              "aria-hidden": "true"
            }, "⌕", -1)),
            Eo(Pe("input", {
              ref_key: "searchRef",
              ref: u,
              "onUpdate:modelValue": me[1] || (me[1] = (de) => p.value = de),
              type: "text",
              class: "material-picker__search",
              placeholder: pe.value,
              onMousedown: me[2] || (me[2] = Jn(() => {
              }, ["stop"])),
              onInput: ce,
              onKeydown: ke
            }, null, 40, Zh), [
              [ol, p.value]
            ]),
            v.value ? (D(), ee("span", Jh, "…")) : ge("", !0)
          ]),
          Pe("div", Yh, [
            R.value.length === 0 ? (D(), ee("div", Qh, Ce(ne.value), 1)) : ge("", !0),
            (D(!0), ee(Ot, null, on(R.value, (de, te) => (D(), ee("div", {
              key: de._key,
              class: bt(["material-picker__option", {
                highlighted: te === f.value,
                selected: vt(de)
              }]),
              role: "option",
              "aria-selected": vt(de),
              onMousedown: Jn((W) => ze(de), ["prevent"]),
              onMouseenter: (W) => f.value = te
            }, [
              de._summary.imageUrl ? (D(), ee("img", {
                key: 0,
                src: de._summary.imageUrl,
                class: "material-picker__thumb material-picker__thumb--lazy",
                loading: "lazy",
                alt: de._summary.productLabel,
                onLoad: me[3] || (me[3] = (W) => W.target.classList.add("material-picker__thumb--loaded"))
              }, null, 40, tb)) : de.colorHex ? (D(), ee("span", {
                key: 1,
                class: "material-picker__swatch",
                style: Yt({ background: de.colorHex }),
                title: de.color || "",
                "aria-hidden": "true"
              }, null, 12, nb)) : ge("", !0),
              Pe("span", ab, [
                Pe("span", ib, Ce(de._summary.productLabel), 1),
                de._summary.code ? (D(), ee("span", ob, Ce(de._summary.code), 1)) : ge("", !0)
              ]),
              de._summary.brand ? (D(), ee("span", sb, Ce(de._summary.brand), 1)) : ge("", !0)
            ], 42, eb))), 128))
          ])
        ], 36)) : ge("", !0)
      ], 8, ["to", "disabled"]))
    ], 2));
  }
}), rb = /* @__PURE__ */ pn(lb, [["__scopeId", "data-v-e1c52769"]]), ub = ["id", "data-field", "data-index", "disabled"], yr = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = M(() => t.type === "finish" ? ["fass", "spray-can"] : ["fass", "planing"]), o = M(() => !!t.inputShape && ha(t.inputShape, t.type, "face.a")), u = M(() => !!t.inputShape && ha(t.inputShape, t.type, "face.b")), c = () => {
      t.disabled || a("clicked");
    };
    return (p, f) => {
      const v = wa("Icon");
      return D(), ee("button", {
        id: e.id,
        class: bt(["c-btn", [`${e.type}-button`, {
          "face-a": o.value,
          "face-b": u.value,
          selected: e.open
        }]]),
        "data-field": e.type,
        "data-index": e.index,
        type: "button",
        tabindex: "0",
        disabled: e.disabled,
        onClick: c
      }, [
        ft(v, { icon: i.value }, null, 8, ["icon"])
      ], 10, ub);
    };
  }
}), cb = { inheritAttrs: !1 }, db = /* @__PURE__ */ xt({
  ...cb,
  __name: "FinishButton",
  setup(e) {
    return (n, t) => (D(), _e(yr, nn({ type: "finish" }, n.$attrs), null, 16));
  }
});
function fb(e) {
  return e.machining ? "toData" in e.machining ? e.machining.toData() : e.machining : { holes: [], hingeHoles: [], corners: {} };
}
function pb(e) {
  const n = fb(e);
  return n ? !!(n.holes && n.holes.length > 0 || n.hingeHoles && n.hingeHoles.length > 0 || n.corners && Object.values(n.corners).some((t) => t && t.type && t.size > 0)) : !1;
}
const mb = xt({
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
      return pb(this.inputShape);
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
}), gb = ["id", "disabled"];
function hb(e, n, t, a, i, o) {
  const u = wa("Icon");
  return D(), ee("button", {
    id: e.id,
    class: bt(["c-btn machining-button", { selected: e.hasMachining }]),
    type: "button",
    disabled: e.disabled,
    onClick: n[0] || (n[0] = (...c) => e.openMachining && e.openMachining(...c))
  }, [
    ft(u, { icon: ["fass", "machining"] })
  ], 10, gb);
}
const bb = /* @__PURE__ */ pn(mb, [["render", hb]]), vb = xt({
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
      const e = this.inputShape?.extras?.machining ?? null, n = this.inputShape?.extras?.addon?.[""] ?? null;
      return !!(e && Object.keys(e).length || n && Object.values(n).some((t) => t !== !1 && t !== "" && t !== 0 && t !== void 0 && t !== null));
    }
  },
  methods: {
    open() {
      this.disabled || this.$emit("open");
    }
  }
}), yb = ["id", "disabled"];
function wb(e, n, t, a, i, o) {
  const u = wa("Icon");
  return D(), ee("button", {
    id: e.id,
    class: bt(["c-btn custom-products-button", { selected: e.hasSelections }]),
    type: "button",
    disabled: e.disabled,
    onClick: n[0] || (n[0] = (...c) => e.open && e.open(...c))
  }, [
    ft(u, { icon: ["fass", "box"] })
  ], 10, yb);
}
const kb = /* @__PURE__ */ pn(vb, [["render", wb]]), Sb = ["id", "aria-label"], xb = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = Q(0), o = Q(!1), u = ($, P, R, ie) => {
      if (!rt(R) || P === 0)
        return $;
      const Fe = c();
      return P === 1 || P === 2 && ie !== "n" && $ ? Fe : $;
    }, c = ($) => {
      const P = { ...t, ...$ };
      return !P.rectangle || !rt(P.rectangle) ? "" : P.orientationModel === 0 ? he.value : Gc(
        P.orientationModel,
        P.stockGrain,
        P.rectangle.l,
        P.rectangle.w
      );
    }, p = () => {
      if (t.disabled || pe.value.length <= 1)
        return;
      const $ = f(he.value);
      "multiEdit" in t.rectangle && t.rectangle.multiEdit && he.value === "" && i.value !== $ && i.value === 0 && (i.value = $);
      let R = null;
      [1, 2].includes(t.orientationModel) ? R = I() : R = v(), i.value = R;
    }, f = ($) => {
      const P = pe.value.findIndex((R) => R === $);
      return P === -1 ? 0 : P;
    }, v = () => {
      let $ = i.value + 1;
      return $ > pe.value.length - 1 && ($ = 0), $;
    }, I = () => {
      let $ = 0;
      if (he.value === "") {
        const P = c();
        $ = pe.value.findIndex((R) => R === P);
      } else
        $ = pe.value.findIndex((P) => P === "");
      return $;
    }, k = ($) => {
      a("updateOrientation", $);
    }, y = () => {
      const $ = he.value;
      if ("multiEdit" in t.rectangle && t.rectangle.multiEdit)
        return $ === " " ? " " : $ === "" ? "" : $ === "l" ? "l" : $ === "w" ? "w" : "default";
      switch (t.orientationModel) {
        case 0:
          return $ === " " ? " " : $ ? t.stockGrain === "n" ? $ || t.shapeOrientation || "default" : t.stockGrain === "w" ? $ === "w" ? "w" : "l" : $ === "l" ? "l" : "w" : "default";
        case 1:
          return $ === " " ? " " : $ ? t.stockGrain === "n" ? $ || t.shapeOrientation || "default" : t.stockGrain === "w" ? $ === "w" ? "w" : "l" : $ === "l" ? "l" : "w" : "default";
        case 2:
          return $ === " " ? " " : $ ? t.stockGrain === "n" ? $ || t.shapeOrientation || "default" : t.stockGrain === "w" ? $ === "w" ? "w" : "l" : $ === "l" ? "l" : "w" : "default";
        default:
          return "default";
      }
    }, U = () => {
      if (!t.rectangle)
        return;
      if ("multiEdit" in t.rectangle && t.rectangle.multiEdit && !he.value) {
        ye("");
        return;
      }
      const $ = u(
        he.value,
        t.orientationModel,
        t.rectangle,
        t.stockGrain
      );
      if ($ !== he.value) {
        ye($);
        return;
      }
      if (!o.value || i.value === -1) {
        const P = f(he.value);
        i.value = P;
      }
      if (rt(t.rectangle)) {
        if (t.orientationModel === 1) {
          const P = C.value ? c() : he.value;
          ye(P);
          return;
        }
        if (t.orientationModel === 2) {
          let P;
          C.value ? P = t.stockGrain !== "n" ? c() : "" : P = he.value, ye(P);
        }
      }
    }, z = Q(!1), ye = ($) => {
      const P = f($);
      z.value = !0, i.value = P, z.value = !1, k($);
    }, pe = M(() => {
      if (!t.rectangle) return ["l", "w"];
      if (Un(t.rectangle)) return ["l", "w"];
      let $ = ["", "l", "w"];
      return t.rectangle.multiEdit ? [" ", "", "l", "w"] : (ne.value && ($ = $.filter((P) => P !== "w")), $);
    }), ne = M(() => rt(t.rectangle) || Xi(t.rectangle) ? t.rectangle.isSquare : t.rectangleType && t.rectangle?.l && t.rectangle?.w ? t.rectangle?.l === t.rectangle?.w : !1), he = M(() => {
      let $ = "";
      if (Un(t.rectangle))
        $ = t.rectangle.direction === "horizontal" ? "l" : "w";
      else if (rt(t.rectangle)) {
        const P = t.rectangle.orientationLock;
        $ = P === null ? "" : P;
      } else if (Xi(t.rectangle)) {
        const R = t.rectangle.grain ?? "";
        R === "l" || R === "w" || R === "" || R === " " ? $ = R : $ = "";
      }
      return $;
    }), Ie = M(() => Un(t.rectangle) || !t.rectangle ? {
      l: null,
      w: null
    } : {
      l: t.rectangle.l,
      w: t.rectangle.w
    }), C = M(() => !Ie.value.l && !Ie.value.w), O = M(() => Un(t.rectangle) ? !1 : pi(
      t.orientationModel,
      t.stockGrain,
      t.rectangle,
      t.rectangleType,
      t.shapeOrientation
    )), G = M(() => {
      if (!t.rectangle)
        return t.shapeOrientation ? "noGrain" : "freeRotation";
      if (Xi(t.rectangle) || t.rectangleType === "stock") {
        const Fe = t.rectangle.grain;
        return "multiEdit" in t.rectangle && t.rectangle.multiEdit ? {
          " ": "noGrain",
          // Clear to no grain
          "": "noChange",
          // No change
          l: "grainLeftRight",
          // Grain along length
          w: "grainTopBottom"
          // Grain along width
        }[Fe] || "noGrain" : {
          "": "noGrain",
          // No grain
          l: "grainLeftRight",
          // Grain along length
          w: "grainTopBottom"
          // Grain along width
        }[Fe] || "noGrain";
      }
      const $ = {
        n: { " ": "freeRotation", "": "noChange", l: "leftRight", w: "leftRight", default: "freeRotation" },
        y: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        l: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        w: { " ": "freeRotation", "": "noChange", l: "grainLeftRight", w: "grainTopBottom", default: "freeRotation" },
        default: { " ": "freeRotation", "": "noChange", l: "leftRight", w: "topBottom", default: "freeRotation" }
      }, P = t.stockGrain || "default";
      let R = "default";
      rt(t.rectangle) || t.rectangleType === "shape" ? R = y() : Un(t.rectangle) && (R = t.rectangle.direction || "default");
      const ie = $[P]?.[R];
      return ie || $[P]?.default || "freeRotation";
    }), B = M(() => ({
      delete: "trash",
      noChange: "no-change",
      freeRotation: "arrows-rotate",
      leftRight: "arrows-left-right",
      topBottom: "arrows-up-down",
      grainLeftRight: "grain-h",
      grainTopBottom: "grain-v",
      noGrain: "no-grain"
    })[G.value]);
    return tt(i, ($, P) => {
      o.value && P !== void 0 && (z.value || k(pe.value[$]));
    }, { immediate: !1 }), tt(Ie, ($, P) => {
      if (!t.rectangle || t.orientationModel === 0 || !rt(t.rectangle) || rt(t.rectangle) && (t.orientationModel === 2 && P.l && P.w && !he.value || t.stockGrain === "n" && !he.value))
        return;
      const R = c();
      he.value !== R && k(R);
    }, { immediate: !1 }), tt(() => t.stockGrain, ($, P) => {
      $ !== P && U();
    }, { immediate: !0 }), yn(() => {
      U(), jt(() => o.value = !0);
    }), ($, P) => {
      const R = wa("Icon");
      return D(), ee("button", {
        type: "button",
        id: e.id,
        class: bt(["c-btn orientation-button", { rot: O.value, square: ne.value, disabled: e.disabled, [G.value]: !0 }]),
        tabindex: "0",
        "aria-label": A(le)("general.part_orientation"),
        onClick: p
      }, [
        ft(R, { name: B.value }, null, 8, ["name"])
      ], 10, Sb);
    };
  }
}), Ib = { inheritAttrs: !1 }, Pb = /* @__PURE__ */ xt({
  ...Ib,
  __name: "PlaningButton",
  setup(e) {
    return (n, t) => (D(), _e(yr, nn({ type: "planing" }, n.$attrs), null, 16));
  }
});
function Cb(e, n, t) {
  let a = null;
  tt(
    () => e.value ? { l: e.value.l, w: e.value.w } : null,
    (i) => {
      const o = typeof n == "number" ? n : n.value;
      if (!Bc(o) || !i || !e.value) return;
      const u = i.w > i.l;
      if (a === null) {
        a = u;
        return;
      }
      if (a !== u) {
        const c = Uc(o);
        for (const p of c)
          Sc(e.value, p);
        a = u;
      }
    },
    { immediate: !0 }
  );
}
const Lb = {
  key: 0,
  class: "info"
}, Tb = ["disabled"], Eb = /* @__PURE__ */ xt({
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
  setup(e, { emit: n }) {
    const t = e, a = n, i = M(() => t.field.name === "banding" && rt(t.item) ? t.item : null);
    Cb(i, en(t, "orientationModel"));
    const o = ["orientationLock", "banding", "bandingOptions", "machining", "finish", "planing", "imageUpload"], u = M(() => o.includes(t.field.name) || t.field.name === "material" && t.typePrefix === "part" || t.field.name === "t" && t.thicknessOptions?.length > 0 || t.field.name === "w" && t.widthOptions?.length > 0), c = M(() => {
      try {
        const C = t.field.propertyPath || t.field.name;
        return C.includes(".") ? Kt(t.item, C) ?? null : t.item[C] ?? null;
      } catch (C) {
        return console.error("[CheckoutField] Error getting field value:", C), null;
      }
    }), p = M(() => {
      if (t.field.custom && t.field.type) {
        const G = t.field.type;
        if (["checkbox", "select", "string", "integer", "unitDependent"].includes(G))
          return G;
      }
      const C = {
        number: "unitDependent",
        integer: "integer",
        string: "string",
        boolean: "checkbox",
        enum: "select"
      };
      if (t.field.name === "q") return "integer";
      if (t.field.name === "cost") return "string";
      if (t.field.name === "autoAdd") return "checkbox";
      if (t.field.name === "material" && t.typePrefix === "stock") return "string";
      if (["l", "w", "t", "trim"].includes(t.field.name)) return "unitDependent";
      const O = C[t.field.type];
      return O || "string";
    }), f = M(() => t.field.output ? t.field.output : null), v = M(() => t.field.options || []), I = M(() => !!(t.readonly || t.item?.readonly || t.fullStockDisabled)), k = M(() => t.item.isNew ? !1 : Ts(t.item, [t.field.name])), y = M(() => t.item.isNew ? !1 : Ts(t.item, [t.field.name], !0)), U = M(() => t.multiEdit || t.item.isNew || !1), z = M(() => t.materialOptions?.length > 0 && rt(t.item) ? !t.item.material : !1), ye = M(() => t.widthOptions?.length === 1), pe = M(() => t.field.info ? typeof t.field.info == "string" ? t.field.info : typeof t.field.info == "object" && c.value !== null && t.field.info[c.value] || null : null), ne = (C) => {
      a("update", C);
    }, he = (C, O) => {
      a("validation", C, O);
    }, Ie = () => {
      a("blur");
    };
    return (C, O) => u.value ? (D(), ee(Ot, { key: 1 }, [
      e.field.name === "orientationLock" ? (D(), _e(xb, {
        key: 0,
        rectangle: e.item,
        "stock-grain": e.stockGrain,
        "orientation-model": e.orientationModel,
        "button-background": "#2c8d8f",
        disabled: I.value,
        onUpdateOrientation: ne
      }, null, 8, ["rectangle", "stock-grain", "orientation-model", "disabled"])) : e.field.name === "banding" ? (D(), _e(Nh, {
        key: 1,
        "input-shape": A(rt)(e.item) ? e.item : null,
        open: e.bandingEnabled?.autoId === e.item.autoId,
        "stock-grain": e.stockGrain,
        "orientation-model": e.orientationModel,
        index: e.index,
        disabled: I.value || e.materialExtrasDisabled?.banding,
        onClicked: O[0] || (O[0] = (G) => C.$emit("open-banding"))
      }, null, 8, ["input-shape", "open", "stock-grain", "orientation-model", "index", "disabled"])) : e.field.name === "finish" ? (D(), _e(db, {
        key: 2,
        "input-shape": A(rt)(e.item) ? e.item : null,
        open: !1,
        index: e.index,
        disabled: I.value || e.materialExtrasDisabled?.finish,
        onClicked: O[1] || (O[1] = (G) => C.$emit("open-finish"))
      }, null, 8, ["input-shape", "index", "disabled"])) : e.field.name === "planing" ? (D(), _e(Pb, {
        key: 3,
        "input-shape": A(rt)(e.item) ? e.item : null,
        open: !1,
        index: e.index,
        disabled: I.value || e.materialExtrasDisabled?.planing,
        onClicked: O[2] || (O[2] = (G) => C.$emit("open-planing"))
      }, null, 8, ["input-shape", "index", "disabled"])) : e.field.name === "machining" ? (D(), _e(bb, {
        key: 4,
        "input-shape": A(rt)(e.item) ? e.item : null,
        disabled: I.value || e.materialExtrasDisabled?.machining,
        onOpen: O[3] || (O[3] = (G) => C.$emit("open-machining"))
      }, null, 8, ["input-shape", "disabled"])) : e.field.name === "customProducts" ? (D(), _e(kb, {
        key: 5,
        "input-shape": A(rt)(e.item) ? e.item : null,
        disabled: I.value,
        onOpen: O[4] || (O[4] = (G) => C.$emit("open-custom-products"))
      }, null, 8, ["input-shape", "disabled"])) : e.field.name === "material" && e.typePrefix === "part" && e.materialItems && e.materialItems.length > 0 ? (D(), _e(rb, {
        key: 6,
        id: `${e.typePrefix}-material-${e.index}`,
        value: c.value,
        options: e.materialItems,
        "value-key": "materialKey",
        label: A(le)(e.field.label || "fields.material"),
        placeholder: A(le)(e.field.placeholder || "fields.material"),
        "enable-label": !1,
        disabled: e.field.disabled || I.value || e.readonly,
        required: e.field.required || !1,
        issue: k.value,
        "allow-clear": !1,
        "onUpdate:value": ne
      }, null, 8, ["id", "value", "options", "label", "placeholder", "disabled", "required", "issue"])) : e.field.name === "material" && e.typePrefix === "part" ? (D(), _e(Na, {
        key: 7,
        id: `${e.typePrefix}-material-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: A(le)(e.field.label || "fields.material"),
        placeholder: A(le)(e.field.placeholder || "fields.material"),
        "enable-label": !1,
        output: "string",
        options: e.materialOptions,
        "select-first-option-disabled": !0,
        disabled: !e.materialOptions?.length,
        required: !1,
        text: {
          select: A(le)("actions.select"),
          delete: A(le)("actions.delete")
        },
        "onUpdate:value": ne,
        onValidation: he
      }, {
        default: cn(() => [
          an(C.$slots, "default")
        ]),
        _: 3
      }, 8, ["id", "data-field", "data-index", "value", "label", "placeholder", "options", "disabled", "text"])) : e.field.name === "t" && e.thicknessOptions?.length > 0 ? (D(), _e(Na, {
        key: 8,
        id: `${e.typePrefix}-${e.field.name}-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: A(le)(e.field.label || "fields.t"),
        "enable-label": !1,
        options: e.thicknessOptions,
        readonly: e.readonly,
        disabled: z.value,
        required: e.field.required || !1,
        "number-format": e.numberFormat,
        text: {
          select: A(le)("actions.select"),
          delete: A(le)("actions.delete")
        },
        output: "number",
        "onUpdate:value": ne,
        onValidation: he
      }, null, 8, ["id", "data-field", "data-index", "value", "label", "options", "readonly", "disabled", "required", "number-format", "text"])) : e.field.name === "w" && e.widthOptions?.length > 0 ? (D(), _e(Na, {
        key: 9,
        id: `${e.typePrefix}-${e.field.name}-${e.index}`,
        "data-field": e.field.name,
        "data-index": e.index,
        type: "select",
        value: c.value,
        label: A(le)(e.field.label || "fields.w"),
        "enable-label": !1,
        options: e.widthOptions,
        readonly: e.readonly,
        disabled: ye.value,
        required: e.field.required || !1,
        "number-format": e.numberFormat,
        text: {
          select: A(le)("actions.select"),
          delete: A(le)("actions.delete")
        },
        output: "number",
        "onUpdate:value": ne,
        onValidation: he
      }, null, 8, ["id", "data-field", "data-index", "value", "label", "options", "readonly", "disabled", "required", "number-format", "text"])) : e.field.name === "imageUpload" ? (D(), ee("button", {
        key: 10,
        type: "button",
        disabled: e.readonly,
        onClick: O[5] || (O[5] = (G) => C.$emit("open-image-upload"))
      }, [
        ft(A(ki), { icon: ["fass", "image"] })
      ], 8, Tb)) : ge("", !0)
    ], 64)) : (D(), _e(Na, {
      key: 0,
      id: `${e.typePrefix}-${e.field.name}-${e.index}`,
      "data-field": e.field.name,
      "data-index": e.index,
      type: p.value,
      value: c.value,
      label: A(le)(e.field.label || e.field.name),
      placeholder: A(le)(e.field.placeholder || e.field.name),
      "enable-label": e.enableLabel,
      output: f.value,
      options: v.value,
      "select-first-option-disabled": e.field.selectFirstOptionDisabled ?? !0,
      disabled: e.field.disabled || I.value,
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
      issue: k.value,
      warning: y.value,
      "disable-required-validation": U.value,
      "onUpdate:value": ne,
      onValidation: he,
      onBlur: Ie
    }, {
      default: cn(() => [
        pe.value ? (D(), ee("p", Lb, [
          ft(A(ki), { icon: ["fass", "info-circle"] }),
          dn(" " + Ce(pe.value), 1)
        ])) : ge("", !0),
        an(C.$slots, "default")
      ]),
      _: 3
    }, 8, ["id", "data-field", "data-index", "type", "value", "label", "placeholder", "enable-label", "output", "options", "select-first-option-disabled", "disabled", "readonly", "required", "allow-zero", "true-value", "false-value", "default", "number-format", "min", "max", "multi-edit", "text", "issue", "warning", "disable-required-validation"]));
  }
}), Bn = window.__topLayerDialogStack ?? (window.__topLayerDialogStack = Q([]));
function di(e) {
  return !!e && (e.matches?.(":popover-open") || e.open);
}
const Pi = /* @__PURE__ */ new Set();
function al(e, n) {
  e.inert = n, n ? Pi.add(e) : Pi.delete(e);
}
function Ob(e) {
  const n = [];
  let t = e.parentElement;
  for (; t && t !== document.body; )
    n.push(t), t = t.parentElement;
  return n;
}
function co() {
  for (const u of Pi) u.inert = !1;
  Pi.clear();
  const e = Bn.value, n = e[e.length - 1], t = n?.el ?? null, a = !!n?.modal, i = t ? new Set(Ob(t)) : /* @__PURE__ */ new Set(), o = (u) => {
    for (const c of Array.from(u.children)) {
      const p = c;
      if (p === t) {
        p.inert = !1;
        continue;
      }
      if (i.has(p)) {
        p.inert = !1, o(p);
        continue;
      }
      if (p.matches?.(":popover-open")) {
        p.inert = !1;
        continue;
      }
      al(p, a);
    }
  };
  o(document.body);
  for (const u of e)
    u.el && u !== n && al(u.el, !0);
}
function Ab() {
  const e = document.getElementById("smartcut-notices");
  e?.matches(":popover-open") && (e.hidePopover(), e.showPopover());
}
function Fb(e, n = {}) {
  const t = /* @__PURE__ */ Symbol("top-layer-dialog"), a = M(() => Bn.value.findIndex((f) => f.token === t));
  function i() {
    const f = e.value;
    if (!f || di(f)) return;
    typeof f.showPopover == "function" ? f.showPopover() : typeof f.showModal == "function" ? f.showModal() : f.setAttribute("open", "");
    const v = n.modal ? n.modal() : !0;
    Bn.value.some((I) => I.token === t) || Bn.value.push({ token: t, el: f, modal: v }), co(), Ab();
  }
  function o() {
    const f = e.value;
    !f || !di(f) || (f.matches?.(":popover-open") && typeof f.hidePopover == "function" ? f.hidePopover() : f.open ? f.close() : f.removeAttribute("open"));
  }
  function u() {
    const f = Bn.value.findIndex((I) => I.token === t);
    if (f < 0) return !1;
    const [v] = Bn.value.splice(f, 1);
    return v?.el && (v.el.inert = !1), co(), !0;
  }
  function c(f) {
    return f.newState === "closed" ? u() : !1;
  }
  function p() {
    const f = e.value;
    f && di(f) && o();
    const v = Bn.value.findIndex((I) => I.token === t);
    v >= 0 && Bn.value.splice(v, 1), f && (f.inert = !1), co();
  }
  return { show: i, close: o, onClosed: u, onToggle: c, cleanup: p, isShown: di, stackIndex: a };
}
const Nb = {
  key: 0,
  class: "base-dialog__header"
}, Mb = ["aria-label"], _b = {
  key: 1,
  class: "base-dialog__footer"
}, Db = /* @__PURE__ */ xt({
  __name: "BaseDialog",
  props: {
    open: { type: Boolean, default: void 0 },
    title: {},
    size: { default: "md" },
    closeOnBackdrop: { type: Boolean, default: !0 },
    compact: { type: Boolean, default: !0 },
    bodyForm: { type: Boolean, default: !1 },
    modal: { type: Boolean, default: !0 }
  },
  emits: ["update:open", "opened", "closed"],
  setup(e, { expose: n, emit: t }) {
    const a = e, i = t, o = Q(null), u = Q(null), c = Q(null), p = Q({}), f = !1;
    function v() {
      const B = c.value;
      if (!B) return;
      const $ = getComputedStyle(B);
      p.value = {
        "font-family": $.fontFamily,
        "font-size": $.fontSize,
        "line-height": $.lineHeight,
        color: $.color
      };
    }
    const {
      show: I,
      close: k,
      onClosed: y,
      cleanup: U,
      isShown: z,
      stackIndex: ye
    } = Fb(o, { modal: () => a.modal }), pe = M(() => ({
      "base-dialog__body--form": a.bodyForm,
      "smartcut-content": a.compact
    })), ne = M(() => ({ ...p.value }));
    function he() {
      const B = o.value;
      !B || z(B) || (v(), I(), i("opened"));
    }
    function Ie() {
      y() && (i("update:open", !1), i("closed"));
    }
    function C(B) {
      B.newState === "closed" && Ie();
    }
    function O() {
      k();
    }
    function G(B) {
      a.closeOnBackdrop && B.target === o.value && k();
    }
    return tt(() => a.open, (B, $) => {
      B !== void 0 && (B && !$ ? he() : !B && $ && k());
    }), yn(() => {
      a.open === !0 && he();
    }), Ti(() => {
      U();
    }), n({
      show: he,
      close: k,
      dialogRef: o,
      bodyRef: u
    }), (B, $) => (D(), ee(Ot, null, [
      Pe("span", {
        ref_key: "anchorRef",
        ref: c,
        class: "base-dialog__anchor",
        "aria-hidden": "true"
      }, null, 512),
      (D(), _e(Li, {
        to: "body",
        disabled: f
      }, [
        Pe("dialog", {
          ref_key: "dialogRef",
          ref: o,
          popover: "manual",
          class: bt(["base-dialog", [`base-dialog--${e.size}`, { "base-dialog--compact": e.compact, "base-dialog--stacked": A(ye) > 0 }]]),
          style: Yt(ne.value),
          onClick: G,
          onToggle: C,
          onClose: Ie,
          onKeydown: sl(O, ["esc"])
        }, [
          B.$slots.header || e.title ? (D(), ee("header", Nb, [
            an(B.$slots, "header", {}, () => [
              Pe("h3", null, Ce(e.title), 1),
              Pe("button", {
                type: "button",
                class: "base-dialog__close",
                "aria-label": A(le)("actions.close"),
                onClick: $[0] || ($[0] = //@ts-ignore
                (...P) => A(k) && A(k)(...P))
              }, "×", 8, Mb)
            ])
          ])) : ge("", !0),
          Pe("div", {
            ref_key: "bodyRef",
            ref: u,
            class: bt(["base-dialog__body", pe.value])
          }, [
            an(B.$slots, "default")
          ], 2),
          B.$slots.footer ? (D(), ee("footer", _b, [
            an(B.$slots, "footer", { close: A(k) })
          ])) : ge("", !0)
        ], 38)
      ]))
    ], 64));
  }
}), $b = { class: "full-stock-dialog__intro" }, Rb = { class: "full-stock-dialog__options" }, Vb = ["onClick"], qb = { class: "full-stock-dialog__dim" }, Bb = {
  key: 0,
  class: "full-stock-dialog__price"
}, Ub = ["onClick"], jb = /* @__PURE__ */ xt({
  __name: "FullStockDialog",
  props: {
    open: { type: Boolean },
    options: {},
    materialLabel: {},
    thickness: {},
    formatPrice: { type: Function }
  },
  emits: ["update:open", "pick", "cancel"],
  setup(e, { emit: n }) {
    const t = e, a = n, i = M({
      get: () => t.open,
      set: (v) => a("update:open", v)
    }), o = M(() => le("ecommerce.fullStock.title")), u = M(() => {
      const v = [];
      t.materialLabel && v.push(t.materialLabel), t.thickness != null && t.thickness !== "" && v.push(`${t.thickness}mm`);
      const I = v.join(" · ");
      return I ? Jt("ecommerce.fullStock.hint_for", { context: I }) : le("ecommerce.fullStock.hint");
    });
    let c = !1;
    function p(v) {
      c = !0, a("pick", v), a("update:open", !1);
    }
    function f() {
      c || a("cancel"), c = !1;
    }
    return (v, I) => (D(), _e(Db, {
      open: i.value,
      "onUpdate:open": I[0] || (I[0] = (k) => i.value = k),
      title: o.value,
      size: "sm",
      onClosed: f
    }, {
      footer: cn(({ close: k }) => [
        Pe("button", {
          type: "button",
          class: "c-btn c-btn--ghost",
          onClick: k
        }, Ce(A(le)("actions.cancel")), 9, Ub)
      ]),
      default: cn(() => [
        Pe("div", $b, Ce(u.value), 1),
        Pe("ul", Rb, [
          (D(!0), ee(Ot, null, on(e.options, (k) => (D(), ee("li", {
            key: `${k.l}x${k.w}`,
            class: "full-stock-dialog__option"
          }, [
            Pe("button", {
              type: "button",
              class: "full-stock-dialog__option-btn",
              onClick: (y) => p(k)
            }, [
              Pe("span", qb, Ce(k.l) + " × " + Ce(k.w), 1),
              k.cost != null && e.formatPrice ? (D(), ee("span", Bb, Ce(e.formatPrice(k.cost)), 1)) : ge("", !0)
            ], 8, Vb)
          ]))), 128))
        ])
      ]),
      _: 1
    }, 8, ["open", "title"]));
  }
}), Gb = /* @__PURE__ */ pn(jb, [["__scopeId", "data-v-2dbce177"]]), Wb = { class: "checkout-calculator-wrapper" }, Kb = {
  key: 0,
  class: "row table-heading"
}, Hb = {
  key: 0,
  class: "cell center"
}, zb = {
  key: 1,
  class: "cell del"
}, Xb = ["onClick"], Zb = {
  key: 0,
  class: "cell"
}, Jb = ["onClick"], Yb = {
  key: 1,
  class: "cell"
}, Qb = ["disabled", "aria-label", "title", "onClick"], ev = { class: "cell" }, tv = ["disabled", "aria-label", "onClick"], nv = { class: "button-wrapper main" }, av = ["aria-label"], iv = ["aria-label", "title", "disabled"], ov = ["aria-label"], sv = { id: "part-count" }, lv = {
  key: 5,
  class: "pagination-controls"
}, rv = { class: "c-btn-group" }, uv = ["disabled"], cv = ["disabled"], dv = { class: "pagination-info" }, fv = ["disabled"], pv = ["disabled"], mv = {
  key: 7,
  id: "messages"
}, gv = {
  key: 0,
  class: "heading"
}, hv = { class: "content" }, bv = {
  key: 8,
  id: "progress"
}, vv = { id: "diagram-wrapper" }, yv = {
  key: 0,
  id: "stack"
}, wv = {
  key: 3,
  class: "debug"
}, kv = /* @__PURE__ */ xt({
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
    }
  },
  emits: ["inputs-changed", "calculating", "validation-error", "before-calculate", "result", "no-result", "log", "error"],
  setup(e, { expose: n, emit: t }) {
    const a = Ht(() => import("./InputIssues-BaKWl0fn.js")), i = Ht(() => import("./Machining-DL838a8e.js")), o = Ht(() => import("./CustomProducts-D86zQn1f.js")), u = Ht(() => import("./ImportCSV-BfEz-Mas.js")), c = Ht(() => import("./ObjectViewer-Bb35l8LH.js")), p = Ht(() => import("./ImageUpload-ESVwuNNt.js")), f = Ht(() => import("./EcommerceGroups-DYTYOorZ.js")), v = () => import("./Diagram-Bi8VM_Fk.js"), I = () => import("./Navigation-BloMp1hA.js"), k = () => import("./StockNavigation-CXBxbpkg.js"), y = () => import("./CalculationSpinner-BTT55H8Z.js"), U = Ht(v), z = Ht(I), ye = Ht(k), pe = Ht(y);
    let ne = !1;
    const he = Q(!1);
    function Ie() {
      ne || (ne = !0, v().then(() => {
        he.value = !0;
      }), I(), k(), y());
    }
    const {
      inputs: C,
      totalInputShapes: O,
      getShapeGrainSummary: G,
      updateNumberFormat: B,
      validateInputStock: $,
      // validateInputShapeField,
      // validateInputStockField,
      removeInputShape: P,
      addInputShape: R,
      duplicateInputShape: ie,
      addInputStock: Fe,
      cloneInputShape: Ve,
      updateInputShape: vt,
      linkRowMaterialByName: mt,
      validationIssues: ze,
      setExtrasOptionsFromPricing: Ye,
      getCentralizedOptions: ct
    } = Pl(), { r: ce, updateFromResult: ke, stackedStock: Je, uniqueAddedShapes: Se, uniqueUsedStock: me, usedStock: de, activeStockAutoId: te, activeStock: W, setActiveStockAutoId: re } = im();
    Yp({
      stockList: ce.stockList
    }, {
      stockList: { itemsPerPage: 10 }
    });
    const { progress: $e, reset: Xe } = Bl(), { addNotice: We } = Oi();
    tt(() => C.inputStock.value?.length ?? 0, (s) => {
      s > 0 && Ie();
    }, { immediate: !0 }), tt(
      () => C.inputStock.value?.[0]?.db_sawId ?? null,
      (s) => {
        if (!s || String(s) === ea.value) return;
        const r = ta.value?.[String(s)];
        r && Nn(r);
      }
    );
    const Mt = Q(!1);
    tt(() => $e.value.complete, (s) => {
      s && (Mt.value = !0);
    }, { immediate: !0 });
    const At = M(() => C.inputShapes.value.filter(rt)), yt = (s) => !s || !Array.isArray(s) ? [] : s.map((r) => Sd({ parts: [r] }).parts?.[0] || r), ue = e, se = t, Ze = Q(!1), Ae = Q(navigator?.language || "en-US"), Ke = ua(null), ot = window.location.hostname, pt = Q(!1), wt = Q(!0), Nt = Lu("Checkout/currentURL", window.location.href), Rt = Q([]), kt = Q(null), Vt = Q(null), An = Q(!1), mn = Q(!1), nt = Q(!1), Qn = Q(!1), wn = Q(!1), Fn = Q(qc()), kn = Q(!1), Lt = Q(1), Tt = Q(10), { socket: sn } = dm({
      refs: {
        connected: pt,
        thinking: nt
      },
      callbacks: {
        onResult(s) {
          const r = s.optimisation;
          if (ke(r), !r.shapeList?.length || !r.stockList?.length) {
            Xe(), We({
              type: "error",
              message: le("errors.calculation.no_result"),
              additional: [le("errors.validation.check_inputs")]
            }), nt.value = !1;
            return;
          }
          if ((we.apiVersion || 3) === 2 ? Vt.value = wh(
            s.jobId,
            Se.value,
            me.value,
            de.value,
            ce.offcuts?.value || [],
            C.inputShapes.value,
            ce.metadata.value,
            we.resultOrientationModel
          ) : Vt.value = kh(
            s.jobId,
            Se.value,
            me.value,
            de.value,
            ce.offcuts?.value || [],
            C.inputShapes.value,
            ce.metadata.value,
            we.resultOrientationModel
          ), ce?.metadata?.value?.unplacedParts?.length) {
            const g = ce.metadata.value.unplacedParts.map((L) => L.id).join();
            We({
              type: "warning",
              message: le("errors.validation.parts_not_fit", { count: ce.metadata.value.unplacedParts.length }) + ": " + g
            });
          }
          Vt.value && (Vt.value.apiResultV3 = Xd({
            jobId: s.jobId,
            saw: r.saw,
            stockList: r.stockList,
            shapeList: r.shapeList,
            cutList: r.cutList,
            offcuts: ce.offcuts?.value || [],
            unusableShapes: r.unusableShapes,
            metadata: ce.metadata.value
          }), se("result", Vt.value)), nt.value = !1;
        },
        onUser(s) {
          Ke.value = s;
        },
        onConnectError(s) {
          const r = s?.kind === "rejected", h = s?.endpoint;
          We({
            type: "error",
            message: r ? le("errors.general.server") : le("errors.network.cannot_connect"),
            additional: h ? [h, s] : [s]
          });
        },
        onError(s) {
          We({
            type: "error",
            message: le("errors.general.error_occurred"),
            additional: [s]
          });
        }
      }
    }), qt = {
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
      locale: navigator?.language || "en-US",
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
    }, we = hn(qt), Te = hn({
      issues: [],
      warnings: [],
      // Saw identity — declared (not added on first write) so the profile-derived computeds
      // track it from the first render. Filled by `applySawConfig` from the checkout config.
      vendor: void 0,
      model: void 0,
      softwareVersion: void 0,
      bladeWidth: 1,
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
    }), ea = Q(null), ta = Q({});
    function Nn(s) {
      if (s) {
        if (Te.vendor = s.vendor || void 0, Te.model = s.model || void 0, Te.softwareVersion = s.softwareVersion || void 0, s.stockType !== void 0 && (go.includes(s.stockType) || console.warn(`${s.stockType} is not a valid stockType, expected ${go.join("|")}`), Te.stockType = s.stockType), s.bladeWidth !== void 0) {
          const r = typeof s.bladeWidth == "string" ? parseFloat(s.bladeWidth) : s.bladeWidth;
          r >= 0 ? Te.bladeWidth = r : console.warn(`SmartCut - you provided an incorrect blade width of: ${s.bladeWidth}`);
        }
        if (s.cutType !== void 0 && (Te.cutType = s.cutType), s.cutPreference !== void 0 && (Es.includes(s.cutPreference) ? Te.cutPreference = s.cutPreference : console.warn(`SmartCut - cut preference ${s.cutPreference || "N/A"} is not valid. Expected: ${Es.join("|")}`)), s.guillotineOptions !== void 0 && typeof s.guillotineOptions == "object" && Object.assign(Te.guillotineOptions, s.guillotineOptions), s.stackHeight !== void 0) {
          const r = typeof s.stackHeight == "string" ? parseFloat(s.stackHeight) : s.stackHeight;
          Te.stackHeight = r;
        }
        s.efficiencyOptions !== void 0 && typeof s.efficiencyOptions == "object" && Object.assign(Te.efficiencyOptions, s.efficiencyOptions), s.options !== void 0 && typeof s.options == "object" && (s.options.stockSelection !== void 0 && (Te.options.stockSelection = s.options.stockSelection), s.options.stackingMode !== void 0 && (Te.options.stackingMode = s.options.stackingMode), s.options.minSpacing !== void 0 && (Te.options.minSpacing = s.options.minSpacing)), s.db_id && (ea.value = String(s.db_id)), xc(Te, { door: "input", source: "EcommerceCalculator" });
      }
    }
    const Pt = Q(null), Sn = M(() => !!we.enable?.groups && !ue.readonly), jn = Q(null), ln = Q(0), xn = Q(null), qa = M(() => {
      const s = C.inputStock.value.map((r) => r.grain).filter((r) => !!r);
      return s.length ? s.every((r) => r === "l") ? "l" : s.every((r) => r === "w") ? "w" : s.some((r) => r === "l" || r === "w") ? "y" : "n" : "n";
    }), Ba = M(() => ({
      numberFormat: we.numberFormat,
      decimalPlaces: we.decimalPlaces ?? 2,
      fractionRoundTo: we.fractionRoundTo ?? 0
    })), Ua = (s) => {
      xn.value?.currentGroup && (jn.value = s, ln.value++);
    }, x = (s) => {
      Pt.value = C.inputShapes.value.find((r) => r.autoId === s) ?? null;
    }, S = () => {
    }, w = Q(!1), F = Q(""), j = Q(""), d = Q(!1), b = Q(null);
    function _(s) {
      const r = b.value;
      if (d.value = !1, b.value = null, !r) return;
      const h = { fullStock: !0, l: s.l, w: s.w };
      if (vt(r.shape.autoId, h) || (r.shape.fullStock = !0, r.shape.l = s.l, r.shape.w = s.w, r.shape.isNew || r.shape.validate({ fields: ["fullStock", "l", "w"] })), s.db_id || s.code) {
        const L = r.shape.stock || {};
        r.shape.stock = {
          ...L,
          ...s.db_id ? { db_id: s.db_id } : {},
          ...s.code ? { code: s.code } : {}
        };
      }
    }
    function q() {
      d.value = !1, b.value = null;
    }
    const Z = (s, r) => s ? Jt("ecommerce.calculator.part_named", { name: s }) : Jt("woodwork.part_with_id", { 0: r + 1 });
    tt(ze, (s) => {
      s?.length > 0 ? (w.value = !0, F.value = le("ecommerce.validation.errors_heading"), j.value = s.map((r) => `${fi(r.message, r.context || r.params)} (${r.category.map((h) => le(`ecommerce.validation.category_${h}`)).join(", ")})`).join(`

`)) : F.value === le("ecommerce.validation.errors_heading") && (w.value = !1, F.value = "", j.value = "");
    }, { deep: !0 });
    const ae = hn({
      banding: null,
      finish: null,
      info: null,
      planing: null,
      machining: null,
      addon: null
      // imageUpload: null
    }), X = Q([]), fe = Q([]), Ee = Q([]), Be = Q([]);
    function qe(s) {
      if (s.length > 1) return !0;
      if (s.length === 0) return !1;
      const r = s[0];
      return !!(r.brand || r.variant || r.displayName && r.displayName !== r.name);
    }
    const at = hn({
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
    }), De = hn({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["l1", "l2", "w1", "w2"]
    }), it = hn({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["a", "b"]
    }), Ue = hn({
      labels: [],
      pricing: {},
      options: [],
      // Will be replaced by computed property
      displayNames: {},
      keys: ["l1", "l2", "w1", "w2", "a", "b", "c", "d"]
      // All sides and faces by default
    }), In = Q(null), Ft = hn({}), Pn = hn({}), gn = hn({}), na = Q(null), Gn = Q(null), Ai = M(() => ({
      banding: Ft.rules,
      finish: Pn.rules,
      planing: gn.rules
    })), Cn = M(() => {
      const s = Ft.recut;
      return s?.enabled ? { limits: ef(s) } : null;
    }), aa = M(() => um({
      stockType: Te.stockType || "sheet",
      materials: X.value,
      minDimension: we.minDimension,
      orientationModel: we.orientationModel,
      ...we.fieldOrder && we.fieldOrder.length > 0 ? { allowedFieldIds: we.fieldOrder } : {}
    })), He = Q([]), _t = M(() => hh(
      { vendor: Te.vendor, model: Te.model, softwareVersion: Te.softwareVersion },
      (we.labelFields || []).map((s) => s.id)
    ));
    tt(_t, (s) => {
      if (s.warnings.length) {
        if (s.resolved) {
          for (const r of s.warnings) console.warn(`SmartCut - ${r.message}`);
          return;
        }
        console.warn(
          `SmartCut - no saw profile resolved for this saw, so the label field(s) [${s.warnings.map((r) => r.field).join(", ")}] cannot be checked against what it prints. Set the saw's vendor and model to check them.`
        );
      }
    }, { immediate: !0 });
    const ja = M(
      () => (we.labelFields || []).filter((s) => _t.value.supported.includes(s.id)).map((s) => ({
        custom: !0,
        id: `labels.${s.id}`,
        name: `labels.${s.id}`,
        // No invented gloss — the raw field id unless the merchant names it.
        label: s.label || s.id,
        type: "string",
        output: "string",
        maxlength: Js,
        propertyPath: `labels.${s.id}`,
        fieldMap: `labels.${s.id}`
      }))
    ), Fi = Q({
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
    }), Ga = (s, r) => r ? Kr(r, s).length > 0 ? !0 : s === "banding" ? !!Ri(r) : !!Bt(r, s)?.sourceCatalogueKey : !1, wr = ["banding", "finish", "planing"], kr = (s) => we.enable?.[s] ? C.inputShapes.value.some((r) => Ga(s, r)) : !1, Xo = (s) => wr.includes(s) ? kr(s) : Fi.value[s] ?? !0, Wa = M(() => {
      const s = aa.value.fields.value, r = aa.value.allFieldsMap.value, h = s.filter((J) => Xo(J.name)), g = ["orientationLock", "banding", "finish", "planing", "machining", "imageUpload"], L = [];
      let N = null;
      const H = h.filter((J) => J.name !== "fullStock");
      Fi.value.fullStock && (N = h.find((J) => J.name === "fullStock") || r.get("fullStock"));
      for (const J of g) {
        const ve = Xo(J), Me = H.find((Ne) => Ne.name === J);
        if (ve && !Me) {
          const Ne = r.get(J);
          Ne && L.push(Ne);
        }
      }
      const V = He.value || [];
      return [
        ...N ? [N] : [],
        ...H,
        ...L,
        ...ja.value,
        ...V
      ];
    }), Ka = M(() => !!we.enable?.duplicate && !ue.readonly), Ha = M(() => {
      let s = Wa.value.length + 2;
      return It.value && s++, Ka.value && s++, s;
    }), Sr = Tu("(width <= 600px)"), xr = {
      material: "44px",
      t: "52px",
      // A quantity is one or two digits. 52px was sized for the word "Quantity" in the heading,
      // not for what anyone types into it.
      q: "40px",
      // The customer's own reference, and the only free-text field in the row — it earns more of
      // the leftover space than the two dimension columns, which hold four digits at most.
      name: "1.6fr"
    }, Ir = M(() => {
      const s = {
        id: 34,
        del: 32,
        info: 32
      }, r = {
        id: `${s.id}px`,
        del: `${s.del}px`,
        info: `${s.info}px`
      }, h = [];
      for (const g of Wa.value) {
        if (g.name === "trim") continue;
        const N = (Sr.value ? xr[g.name] : void 0) ?? g.w ?? "minmax(20px, 1fr)";
        h.push(N);
      }
      return h.unshift(r.id), It.value && h.push(r.info), Ka.value && h.push(r.del), h.push(r.del), h.join(" ");
    }), Sa = M(() => we.enable?.pagination), Zo = M(() => ue.diagramNav || we.enable?.diagramNav), Wn = M(() => Sa.value ? Math.ceil(At.value.length / Tt.value) : 1), Pr = M(() => {
      if (!Sa.value) return At.value;
      const s = (Lt.value - 1) * Tt.value, r = s + Tt.value;
      return At.value.slice(s, r);
    }), Cr = M(() => Sa.value ? (Lt.value - 1) * Tt.value : 0), za = (s) => {
      s < 1 && (s = 1), s > Wn.value && (s = Wn.value), Lt.value = s;
    }, Lr = () => za(1), Tr = () => za(Lt.value - 1), Er = () => za(Lt.value + 1), Or = () => za(Wn.value), It = M(() => ue.debug || we.debug || we.enable?.debug), Ar = M(() => {
      try {
        const s = localStorage.getItem("inputs/inputStock");
        if (!s) return "(empty)";
        const r = JSON.parse(s);
        return JSON.stringify(r.map((h) => ({ material: h.material, db_id: h.db_id, l: h.l, w: h.w, t: h.t })), null, 2);
      } catch {
        return "(parse error)";
      }
    }), Fr = M(() => {
      try {
        const s = localStorage.getItem("stock-filter-selections");
        return s || "(empty)";
      } catch {
        return "(read error)";
      }
    }), Nr = M(() => ({
      "--btn-color": we.colors.buttonText,
      "--btn-bg": we.colors.button,
      "--btn-hover-bg": Mr(we.colors.button, -8),
      "--btn-focus-ring": we.colors.button
    }));
    function Mr(s, r) {
      const h = s.replace("#", ""), g = parseInt(h, 16), L = Math.round(2.55 * r), N = (g >> 16) + L, H = (g >> 8 & 255) + L, V = (g & 255) + L;
      return `#${(16777216 + (N < 255 ? N < 1 ? 0 : N : 255) * 65536 + (H < 255 ? H < 1 ? 0 : H : 255) * 256 + (V < 255 ? V < 1 ? 0 : V : 255)).toString(16).slice(1)}`;
    }
    const _r = {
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
    }, Jo = M(() => ue.showCredit !== void 0 ? ue.showCredit : Ke.value ? !(Ke.value && Ke.value?.api?.whiteLabel) : !0), Xa = {
      // @deprecated Use saw.options.stockSelection instead
      stockSelection: (s) => {
        const r = ["efficiency", "smallest"];
        s && !r.includes(s) ? console.warn(`${s} is not a valid stockSelection, expected ${r.join("|")}`) : Te.options.stockSelection = s;
      },
      // @deprecated Use saw.options.minSpacing instead
      minSpacing: (s) => {
        Te.options.minSpacing = s;
      },
      maxParts: (s) => {
        we.maxParts = s;
      },
      partsPerPage: (s) => {
        s && s > 0 && (Tt.value = s, we.partsPerPage = s);
      },
      locale: (s) => {
        Ae.value = s.replace(/_/g, "-");
      },
      enable: (s) => {
        const r = {
          name: "partName",
          orientationLock: "orientation",
          machining: "machining",
          imageUpload: "imageUpload",
          fullStock: "fullStock"
        };
        if (s) {
          for (const h in qt.enable)
            h in s && (we.enable[h] = s[h]);
          for (const h in r) {
            const g = r[h], L = Kt(s, [g]), N = qt.enable[g];
            Dt(h, L !== void 0 ? L : N);
          }
          wn.value = Kt(s, ["csvImport"]) ?? qt.enable?.csvImport;
        }
      },
      colors: (s) => {
        if (s)
          for (const r in qt.colors)
            r in s && (we.colors[r] = s[r]);
      },
      orientationModel: (s) => {
        if (![0, 1, 2].includes(s)) {
          we.orientationModel = 0;
          return;
        }
        we.orientationModel = s;
      },
      numberFormat: (s) => {
        if (!["decimal", "fraction"].includes(s)) {
          we.numberFormat = "decimal";
          return;
        }
        we.numberFormat = s;
      },
      customFields: (s) => {
        if (!Array.isArray(s) || !s?.length)
          return;
        const r = [];
        s.forEach((h) => {
          const g = Yo(h.id), L = {
            ...h,
            custom: !0,
            id: g,
            name: g,
            // CheckoutField expects 'name' property
            propertyPath: "customData." + g,
            fieldMap: "customData." + g
          };
          h.type === "checkbox" && (L.w = "32px"), h.type === "integer" || h.type === "float" ? L.output = h.output ?? "number" : h.type === "select" && (L.output = h.output ?? "string", L.options = h.options), r.push(L);
        }), He.value = r, jt(() => {
          for (const h of C.inputShapes.value)
            h.customData = s.reduce((g, L) => {
              const N = Yo(L.id);
              return g[N] = h.customData?.[N] || L.default || "", g;
            }, {});
        });
      }
    }, Dr = (s) => {
      It.value && se("log", ["checkout init...", s]), s?.stockFilterEnabled && localStorage.removeItem("inputs/inputStock"), s?.parts && (s.parts = yt(s.parts));
      let r;
      try {
        r = Hg(s);
      } catch (g) {
        console.error("[init] validation FAILED:", g.message), se("error", g.message || le("ecommerce.calculator.invalid_init_data"));
        return;
      }
      if (r.saw && Nn(r.saw), r.sawsById && (ta.value = r.sawsById), r?.options) {
        const g = r.options;
        Ll(g);
        const L = ["stockType", "bladeWidth"];
        if (!r.saw && !s?.stockFilterEnabled)
          se("error", Jt("ecommerce.calculator.saw_config_required", { properties: L.join(", ") }));
        else if (r.saw) {
          const H = L.filter((V) => !(V in r.saw));
          H.length > 0 && se("error", Jt("ecommerce.calculator.saw_props_missing", { properties: H.join(", ") }));
        }
        const N = ["enable", "colors"];
        for (const H in g)
          N.includes(H) || (we[H] = g[H]), H in Xa && Xa[H]?.(g[H]);
      }
      if (r.options.colors && "colors" in Xa && Xa.colors(r.options.colors), r.banding) {
        const g = r.banding;
        "locations" in g && g.locations && (Ft.locations = g.locations), "groups" in g && g.groups && (Ft.groups = g.groups), "rules" in g && g.rules && (Ft.rules = g.rules), "maxGap" in g && typeof g.maxGap == "number" && (Ft.maxGap = g.maxGap), "perSide" in g && typeof g.perSide == "boolean" && (Ft.perSide = g.perSide), "recut" in g && g.recut && (Ft.recut = g.recut);
      }
      if (r.finish) {
        const g = r.finish;
        "locations" in g && g.locations && (Pn.locations = g.locations), "groups" in g && g.groups && (Pn.groups = g.groups), "rules" in g && g.rules && (Pn.rules = g.rules);
      }
      if (r.planing) {
        const g = r.planing;
        "locations" in g && g.locations && (gn.locations = g.locations), "groups" in g && g.groups && (gn.groups = g.groups), "rules" in g && g.rules && (gn.rules = g.rules);
      }
      r.partRules && (na.value = r.partRules), r.customValidation && (Gn.value = r.customValidation), ji("banding", r), ji("finish", r), ji("planing", r);
      for (const g of ["banding", "finish", "planing"]) {
        const L = !!Kt(r, ["options", "enable", g]), N = !!Kt(r, [g, "containsCatalogueLinked"]), H = Object.keys(Kt(r, [g, "pricing"]) || {}), V = ($i(g)?.labels?.length ?? 0) > 0;
        L && !N && H.length > 0 && !V && We({
          type: "error",
          message: Jt("ecommerce.calculator.extras_load_failed", { type: cl(g) }),
          additional: [le("ecommerce.calculator.extras_load_failed_hint")]
        });
      }
      qr(r), ls(r), C.inputShapes.value.length && ds(), mn.value = !0, It.value && se("log", ["init complete"]);
      const h = new CustomEvent("smartcut/initComplete");
      window.dispatchEvent(h), jt(() => {
        Jo.value && !nu() && alert(le("ecommerce.calculator.credit_tampered"));
      }), r.parts?.length && jt(() => {
        It.value && se("log", ["loading parts via init..."]), C.inputShapes.value.length = 0;
        let g = 0;
        for (const N of r.parts) {
          const H = Ja(N);
          H ? H.issues?.length && It.value && se("log", [`SmartCut - issues found while importing part at index ${g}`, H.issues]) : It.value && se("log", [`SmartCut - error loading part at index ${g}`, N]), g++;
        }
        C.inputShapes.value.flatMap((N) => mo(N.issues)).length && We({
          type: "error",
          message: le("errors.general.issues_found")
        }), It.value && se("log", [`loaded ${C.inputShapes.value.length} parts via init`]);
      });
    }, Dt = (s, r = !1) => {
      Fi.value[s] = r;
    }, Yo = (s) => s ? Mc(s)?.toLowerCase() : null, $r = (s, r, h) => {
      try {
        if (!s || !r) return;
        r.startsWith("labels.") && typeof h == "string" && (h = h.slice(0, Js));
        const L = h !== null && h !== "" && h !== void 0 && !["orientationLock"].includes(r), N = (J, ve) => {
          if (!vt(J.autoId, ve)) {
            for (const [Ne, st] of Object.entries(ve))
              to(J, Ne, st);
            J.isNew || J.validate({ fields: Object.keys(ve) });
          }
          "material" in ve && mt(J.autoId, ve.material);
        }, H = (J, ve, Me) => {
          const Ne = ve ?? J.material, st = Me ?? J.t, Et = Ne ? String(Ne).toUpperCase() : null, Qe = C.inputStock.value.find((Ct) => {
            const Gt = !Et || Ln(Ct) === Et, Hn = st == null || be({ v: Ct.t }) === be({ v: st });
            return Gt && Hn;
          });
          return Qe ? { l: be({ v: Qe.l }), w: be({ v: Qe.w }) } : null;
        }, V = (J, ve) => {
          if (!J) return [];
          const Me = String(J).toUpperCase(), Ne = ve != null ? be({ v: ve }) : null, st = /* @__PURE__ */ new Set(), Et = [];
          for (const Qe of C.inputStock.value) {
            if (Ln(Qe) !== Me || Ne != null && be({ v: Qe.t }) !== Ne) continue;
            const Ct = be({ v: Qe.l }), Gt = be({ v: Qe.w });
            if (typeof Ct != "number" || typeof Gt != "number") continue;
            const Hn = `${Ct}x${Gt}`;
            st.has(Hn) || (st.add(Hn), Et.push({
              l: Ct,
              w: Gt,
              db_id: Qe.db_id,
              code: Qe.code,
              cost: typeof Qe.cost == "number" ? Qe.cost : null
            }));
          }
          return Et;
        };
        if (r === "material" && (!h || h === "")) {
          const J = { material: null, t: null };
          Te.stockType === "linear" && (J.w = null), N(s, J);
          return;
        }
        if (r === "material" && h && X.value?.length) {
          const J = X.value.find((ve) => ve.name === h);
          if (J) {
            const ve = { material: h }, Me = as(h), Ne = s.t != null ? be({ v: s.t }) : null;
            if (!(Ne != null && Me.includes(Ne)) && Me.length > 0 && (Me.length === 1 || Ne != null) && (ve.t = Me[0]), Te.stockType === "linear" && s.w != null && J.widths) {
              const Qe = be({ v: s.w });
              !J.widths.some((Ct) => be({ v: Ct }) === Qe) && J.widths.length > 0 && (ve.w = be({ v: J.widths[0] }));
            }
            if (J.fullSizeOnly) {
              const Qe = H(
                s,
                h,
                ve.t != null ? ve.t : s.t
              );
              ve.fullStock = !0, Qe && (ve.l = Qe.l, ve.w = Qe.w);
            } else s.fullStock && (ve.fullStock = !1);
            N(s, ve), Mn(s, J), ia(s);
            const Et = C.inputShapes.value.indexOf(s);
            for (const Qe of ["banding", "finish", "planing"]) {
              if (ae[Qe] !== Et) continue;
              const Ct = Kn(s, Qe), Gt = Qe === "banding" && !!Ri(s);
              if (!Ct.options.length && !Gt) {
                ae[Qe] = null;
                continue;
              }
              Ye(Qe, Ct.options, Ct.labels, Ct.pricing);
            }
            return;
          }
        }
        if (r === "fullStock") {
          if (h !== !0 && ss(s) || h === !0 && !Vi(s))
            return;
          if (h === !0) {
            const J = V(s.material, s.t);
            if (J.length > 1) {
              b.value = { shape: s, options: J }, d.value = !0;
              return;
            }
            const ve = H(s);
            if (ve) {
              N(s, { fullStock: !0, l: ve.l, w: ve.w });
              return;
            }
          } else {
            N(s, { fullStock: !1, l: null, w: null });
            return;
          }
        }
        if ((r === "material" || r === "t") && s.fullStock) {
          const J = {
            ...s,
            material: r === "material" ? h : s.material,
            t: r === "t" ? h : s.t
          };
          if (!Vi(J)) {
            N(s, { [r]: h, fullStock: !1, l: null, w: null });
            return;
          }
          const ve = H(
            s,
            r === "material" ? h : void 0,
            r === "t" ? h : void 0
          );
          if (ve) {
            N(s, { [r]: h, l: ve.l, w: ve.w });
            return;
          }
        }
        if (s.isNew)
          if (L)
            s.isNew = !1;
          else {
            to(s, r, h);
            return;
          }
        let oe;
        if (r.includes(".")) {
          const J = r.split("."), ve = J[0], Me = J.slice(1).join("."), st = { ...s[ve] || {} };
          to(st, Me, h), oe = { [ve]: st };
        } else
          oe = { [r]: h };
        if (N(s, oe), r === "t" && X.value?.length && s.material) {
          const J = X.value.find((ve) => ve.name === s.material);
          J && Mn(s, J);
        }
        r === "t" && Te.stockType === "linear" && X.value?.length && s.material && jt(() => {
          const J = is(s);
          if (J.length > 0 && s.w != null) {
            const ve = be({ v: s.w });
            J.some((Me) => be({ v: Me }) === ve) || N(s, { w: be({ v: J[0] }) });
          }
        });
      } catch (g) {
        console.error("[CHECKOUT] Error updating field:", g);
      }
    }, Rr = () => {
    }, Vr = (s, r) => {
      s?.isNew && (s.isNew = !1), s.validate({ fields: [r] }), ["l", "w", "t"].includes(r) && Qo(s), Mi(s);
    }, Ni = (s) => {
      const r = G(s);
      return r === "l" || r === "w" ? r : "";
    }, Mi = (s) => {
      if (!s || s.isNew) return;
      const r = Gn.value, h = Cn.value, g = !!(r?.enabled && r.rules?.length);
      if (!(!g && !h)) {
        s.issues && (s.issues = s.issues.filter((L) => !L.category?.includes("custom")));
        try {
          if (g) {
            const L = zs(r.rules, [s.toData()], { stockGrains: [Ni(s)] });
            for (const N of L.errors)
              new ht({
                item: s,
                type: "error",
                category: ["custom"],
                field: [["banding"]],
                message: N.message,
                shouldTranslate: !1
              });
          }
          if (h) {
            const L = xo(s.toData(), h.limits);
            !L.allowed && L.reason && new ht({
              item: s,
              type: "error",
              category: ["custom"],
              field: [["banding"]],
              message: L.reason,
              shouldTranslate: !1
            });
          }
        } catch (L) {
          console.error("[CHECKOUT] Error validating custom rules:", L);
        }
      }
    };
    tt(
      () => C.inputShapes.value.map(
        (s) => JSON.stringify(s.extras?.banding?.sides ?? {})
      ).join("|"),
      () => {
        for (const s of C.inputShapes.value) Mi(s);
      }
    );
    const Qo = (s) => {
      if (na.value && s && !s.isNew && !(!s.l && !s.w))
        try {
          const r = xg(s, na.value, { stockGrain: Ni(s) });
          if (s.issues && (s.issues = s.issues.filter((h) => !h.category?.includes("part"))), !r.valid && r.violations.length > 0)
            for (const h of r.violations) {
              const g = Ig(h), L = h.dimension === "longSide" ? "l" : h.dimension === "shortSide" ? "w" : h.dimension === "t" ? "t" : null;
              new ht({
                item: s,
                type: "error",
                category: ["part"],
                field: L ? [[L]] : [],
                message: g,
                shouldTranslate: !1
              });
            }
        } catch (r) {
          console.error("[CHECKOUT] Error validating part:", r);
        }
    }, qr = (s) => {
      if (Kt(we, ["enable", "machining"]) && s?.machining) {
        for (const r in at)
          s.machining[r] && (at[r] = s.machining[r]);
        if (["holes", "hingeHoles"].forEach((r) => {
          s?.machining?.[r] && (at[r].enabled = s?.machining?.[r].enabled);
        }), s?.machining?.corners?.types?.length && (at.corners.enabled = !0, at.corners.types = s.machining.corners.types), s.banding && s?.options?.enable?.banding) {
          if (!De) return;
          at.banding = {
            enabled: !0
          }, De.options.length && (at.banding.options = De.options), De.labels.length && (at.banding.labels = De.labels), Ns(De.pricing) && (at.banding.pricing = De.pricing);
        }
      }
    }, Br = (s = null) => {
      Pt.value = s, s && rt(s) && s.l && s.w ? Ze.value = !0 : alert(le("machining.enter_dimensions_first"));
    }, Ur = () => {
      Ze.value = !1;
    }, _i = Q(!1), jr = (s = null) => {
      Pt.value = s, s && (_i.value = !0);
    }, Gr = () => {
      _i.value = !1;
    }, es = (s) => {
      if (!s) return [];
      const r = s.stockId ?? s.stock?.id, h = r ? C.inputStock.value?.find((L) => String(L.id) === String(r)) : null;
      return (h?.extras?.customProducts ?? h?.material?.extras?.customProducts ?? []).length ? [] : [];
    }, Wr = (s) => es(s).filter((r) => r.type === "machining"), ts = (s = []) => {
      if (fe.value = [], Ee.value = [], Dt("t", !1), !!s.length) {
        for (const r of s) {
          if (!r?.t) continue;
          const h = ma(r);
          if (h) {
            const g = Za(h, !0);
            g.length === 2 ? (Xr(g), Dt("t", !0), r.t = fe.value[0]) : se("error", le("ecommerce.calculator.bonded_thickness_needs_two"));
          } else fe.value.includes(r.t) || fe.value.push(r.t);
        }
        fe.value.length > 1 && Dt("t", !0);
      }
    }, Di = (s = []) => {
      if (Be.value = [], !s.length) {
        Dt("w", !1);
        return;
      }
      for (const r of s) {
        if (!r?.w) continue;
        const h = be({ v: r.w });
        Be.value.includes(h) || Be.value.push(h);
      }
      Be.value.length >= 1 ? Dt("w", !0) : Dt("w", !1);
    }, ns = (s) => {
      if (!s) return { thicknesses: [], bondedThicknesses: [] };
      if (!X.value?.length)
        return {
          thicknesses: fe.value,
          bondedThicknesses: []
        };
      if (!s.material)
        return {
          thicknesses: fe.value,
          bondedThicknesses: []
        };
      const r = X.value.find((J) => J.name === s.material);
      let h;
      if (r)
        h = [...r.thicknesses];
      else {
        const J = String(s.material).trim().toUpperCase(), ve = /* @__PURE__ */ new Set();
        for (const Me of C.inputStock.value) {
          if (uo(Me) !== J || Me.t == null) continue;
          const Ne = ma(Me);
          ve.add(Ne || be({ v: Me.t }));
        }
        h = Array.from(ve).sort((Me, Ne) => be({ v: Me }) - be({ v: Ne }));
      }
      const g = [...h], L = [];
      for (let J = 0; J < g.length; J++) {
        const ve = g[J], Me = Za(ve), Ne = [];
        if (Me.length) {
          for (const st of Me)
            g[J] = st, Ne.push(J);
          J++;
        }
        Ne.length && L.push(Ne);
      }
      const N = String(s.material).trim().toUpperCase(), H = /* @__PURE__ */ new Set();
      for (const J of C.inputStock.value)
        uo(J) === N && J.t != null && (ma(J) || H.add(be({ v: J.t })));
      const V = g.map((J) => be({ v: J }));
      return {
        thicknesses: g.filter((J) => {
          const ve = be({ v: J });
          return H.has(ve) ? !0 : !Ee.value.some((Ne) => {
            if (Ne.length !== 2) return !1;
            const st = be({ v: fe.value[Ne[0]] }), Et = be({ v: fe.value[Ne[1]] }), Qe = Math.min(st, Et), Ct = Math.max(st, Et);
            return Qe === Ct ? !1 : ve === Qe && V.includes(Ct);
          });
        }),
        bondedThicknesses: L
      };
    }, as = (s) => s ? ns({ material: s }).thicknesses.map((r) => be({ v: r })).filter((r) => typeof r == "number" && Number.isFinite(r)) : [], is = (s) => {
      if (!s) return [];
      if (!X.value?.length || !s.material)
        return Be.value;
      const r = X.value.find((h) => h.name === s.material);
      if (!r)
        return Be.value;
      if (s.t != null && C.inputStock?.value?.length) {
        const h = be({ v: s.t }), g = /* @__PURE__ */ new Set();
        for (const L of C.inputStock.value)
          Ln(L) === String(s.material).toUpperCase() && be({ v: L.t }) === h && L.w != null && g.add(be({ v: L.w }));
        if (g.size > 0)
          return Array.from(g).sort((L, N) => L - N);
      }
      return r.widths || Be.value;
    }, $i = (s) => s === "banding" ? De : s === "finish" ? it : s === "planing" ? Ue : null, Bt = (s, r) => vr(Ya(s?.stock?.db_id) || null, r), Ri = (s) => Ph(Ya(s?.stock?.db_id) || null), os = (s) => {
      switch (s) {
        case "banding":
          return Ft.groups;
        case "finish":
          return Pn.groups;
        case "planing":
          return gn.groups;
        default:
          return;
      }
    }, Kn = (s, r) => {
      const h = $i(r), g = os(r), L = h?.formulas, N = {
        options: h?.options ?? [],
        labels: h?.labels ?? [],
        pricing: h?.pricing ?? {},
        ...L && { formulas: L },
        displayNames: h?.displayNames ?? {},
        ...g?.length && { locationGroups: g }
      }, H = { options: [], labels: [], pricing: {}, displayNames: {} };
      if (!s?.material) return N;
      const V = Bt(s, r);
      if (!Sh(V))
        return h?.containsCatalogueLinked ? H : N;
      const oe = V.code || V.name, J = V.groups;
      if (J && J.length > 0) {
        const Ct = os(r) || [], Gt = {};
        for (const Wt of J)
          typeof Wt.price == "number" && (Gt[Wt.id] = Wt.price);
        const Hn = Ct.filter((Wt) => Gt[Wt.id] !== void 0).map((Wt) => ({ ...Wt, price: Gt[Wt.id] })), ms = {}, gs = [], hs = {}, Gi = {}, Wi = V.pricingFormula;
        for (const Wt of Hn) {
          const ei = `${oe}|${Wt.id}`;
          ms[ei] = Wt.price, gs.push(ei), Wt.label && (hs[ei] = Wt.label), typeof Wi == "string" && Wi.trim() && (Gi[ei] = Wi.trim());
        }
        const Iu = [_a(r)];
        return {
          options: [gs],
          labels: Iu,
          pricing: ms,
          ...Object.keys(Gi).length && { formulas: Gi },
          displayNames: hs,
          locations: [],
          // empty so render path applies hideIndividualLocations filter
          locationGroups: Hn
        };
      }
      const ve = xh(V, h, oe), Me = V.labels?.length ? V.labels : [_a(r)], Ne = Ch(V, r) ? [] : fs(ve, Me), st = V.displayNames && typeof V.displayNames == "object" ? { ...V.displayNames } : { ...h?.displayNames ?? {} };
      V.code && V.name && V.code !== V.name && (st[V.code] = V.name);
      const Et = { ...L || {} }, Qe = V.pricingFormula;
      if (typeof Qe == "string" && Qe.trim()) {
        const Ct = Qe.trim();
        for (const Gt of Object.keys(ve)) Et[Gt] = Ct;
      }
      return {
        options: Ne,
        labels: Me,
        pricing: ve,
        ...Object.keys(Et).length && { formulas: Et },
        displayNames: st,
        locations: V.locations?.length ? V.locations : void 0
      };
    }, Kr = (s, r) => Kn(s, r).options, ss = (s) => !s?.material || !X.value?.length ? !1 : !!X.value.find((h) => h.name === s.material)?.fullSizeOnly, Vi = (s) => {
      if (!s?.material) return !1;
      const r = String(s.material).toUpperCase(), h = s.t != null ? be({ v: s.t }) : null, g = we.allowFullStockPurchase === !0;
      return C.inputStock.value.some((L) => Ln(L) !== r || h != null && be({ v: L.t }) !== h ? !1 : sf(L, g));
    }, xa = (s, r) => {
      if (!r.fullSizeOnly) return;
      const h = s.t, g = C.inputStock.value.find((L) => Ln(L) === r.name.toUpperCase() && (h == null || be({ v: L.t }) === be({ v: h })));
      s.fullStock = !0, g && (s.l = be({ v: g.l }), s.w = be({ v: g.w }));
    }, Hr = (s) => {
      const r = { banding: !1, finish: !1, planing: !1, machining: !1 };
      if (!s?.material || !(De?.containsCatalogueLinked || it?.containsCatalogueLinked || Ue?.containsCatalogueLinked)) return r;
      const g = Ya(s?.stock?.db_id), L = To(g || null) || {};
      return {
        banding: !L.banding,
        finish: !L.finish,
        planing: !L.planing,
        machining: !L.machining
      };
    }, ls = (s) => {
      if (s?.stock?.some((r) => r?.material)) {
        X.value = [], fe.value = [], Ee.value = [];
        const r = /* @__PURE__ */ new Map();
        for (const L of s.stock) {
          if (!L.material) continue;
          const N = Ln(L), H = (L.code || L.name || "").toString().trim(), V = L.name || L.customData?.stockName || L.material || N;
          if (r.has(N) ? L.fullSizeOnly && (r.get(N).fullSizeOnly = !0) : r.set(N, {
            displayName: V,
            material: L.customData?.materialLabel || L.material,
            db_id: L.db_id,
            codes: /* @__PURE__ */ new Set(),
            brand: L.brand,
            variant: L.variant,
            finish: L.finish,
            imageUrl: L.imageUrl,
            color: typeof L.color == "string" ? L.color : void 0,
            fullSizeOnly: !!L.fullSizeOnly,
            thicknesses: /* @__PURE__ */ new Set(),
            widths: /* @__PURE__ */ new Set(),
            dimensions: /* @__PURE__ */ new Set()
          }), H && r.get(N).codes.add(H), L.t != null) {
            const oe = ma(L);
            oe ? r.get(N)?.thicknesses.add(oe) : r.get(N)?.thicknesses.add(be({ v: L.t }));
          }
          if (Te.stockType === "linear" && L.w != null && r.get(N)?.widths.add(be({ v: L.w })), Te.stockType !== "linear" && L.l != null && L.w != null) {
            const oe = be({ v: L.l }), J = be({ v: L.w });
            r.get(N)?.dimensions.add(`${oe}x${J}`);
          }
        }
        const h = Array.from(r.entries()).map(([L, N]) => {
          const H = [], V = [];
          for (const oe of N.thicknesses)
            typeof oe == "string" && oe.includes(",") ? V.push(oe) : H.push(be({ v: oe }));
          return { name: L, sets: N, regularThicknesses: H, bondedStrings: V };
        });
        X.value = h.map(({ name: L, sets: N, regularThicknesses: H }) => {
          const V = N.codes.size === 1 ? [...N.codes][0] : void 0, oe = {
            name: L,
            displayName: N.displayName,
            material: N.material,
            db_id: N.db_id,
            code: V,
            brand: N.brand,
            variant: N.variant,
            finish: N.finish,
            imageUrl: N.imageUrl,
            color: N.color,
            fullSizeOnly: N.fullSizeOnly,
            thicknesses: H.sort((J, ve) => J - ve)
          };
          return Te.stockType === "linear" && N.widths.size > 0 && (oe.widths = Array.from(N.widths).sort((J, ve) => J - ve)), Te.stockType !== "linear" && N.dimensions.size > 0 && (oe.dimensions = Array.from(N.dimensions).map((J) => {
            const [ve, Me] = J.split("x").map((Ne) => Number(Ne));
            return { l: ve, w: Me };
          })), oe;
        });
        const g = /* @__PURE__ */ new Set();
        for (const L of X.value)
          for (const N of L.thicknesses)
            g.add(be({ v: N }));
        fe.value = Array.from(g).sort((L, N) => L - N);
        for (let L = 0; L < h.length; L++) {
          const { bondedStrings: N } = h[L], H = X.value[L];
          for (const V of N) {
            const oe = Za(V, !0);
            if (oe.length !== 2) continue;
            const J = [];
            for (const ve of oe) {
              const Me = be({ v: ve });
              let Ne = fe.value.findIndex((st) => be({ v: st }) === Me);
              Ne === -1 ? (fe.value.push(Me), H.thicknesses.push(Me), Ne = fe.value.length - 1) : H.thicknesses.some((st) => be({ v: st }) === Me) || H.thicknesses.push(Me), J.push(Ne);
            }
            Ee.value.push(J);
          }
        }
        if (Te.stockType === "linear") {
          const L = /* @__PURE__ */ new Set();
          for (const N of X.value)
            if (N.widths)
              for (const H of N.widths)
                L.add(be({ v: H }));
          Be.value = Array.from(L).sort((N, H) => N - H);
        }
        Dt("material", qe(X.value)), fe.value.length > 1 ? Dt("t", !0) : Dt("t", !1), Te.stockType === "linear" && Be.value.length > 1 ? Dt("w", !0) : Te.stockType === "linear" && Dt("w", !1);
      } else
        ts(s.stock);
      Te.stockType === "linear" && !X.value?.length && Di(s.stock);
    }, zr = (s) => {
      if (!s?.length) {
        X.value = [], fe.value = [], Be.value = [];
        return;
      }
      if (s.some((h) => h?.material)) {
        const h = /* @__PURE__ */ new Map();
        Ee.value = [];
        for (const N of s) {
          if (!N.material) continue;
          const H = Ln(N), V = (N.code || N.name || "").toString().trim(), oe = N.name || N.customData?.stockName || N.material || H;
          if (h.has(H) ? N.fullSizeOnly && (h.get(H).fullSizeOnly = !0) : h.set(H, {
            displayName: oe,
            material: N.customData?.materialLabel || N.material,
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
          }), V && h.get(H).codes.add(V), N.t != null) {
            const J = ma(N);
            J ? h.get(H)?.thicknesses.add(J) : h.get(H)?.thicknesses.add(be({ v: N.t }));
          }
          if (Te.stockType === "linear" && N.w != null && h.get(H)?.widths.add(be({ v: N.w })), Te.stockType !== "linear" && N.l != null && N.w != null) {
            const J = be({ v: N.l }), ve = be({ v: N.w });
            h.get(H)?.dimensions.add(`${J}x${ve}`);
          }
        }
        const g = Array.from(h.entries()).map(([N, H]) => {
          const V = [], oe = [];
          for (const J of H.thicknesses)
            typeof J == "string" && J.includes(",") ? oe.push(J) : V.push(be({ v: J }));
          return { name: N, sets: H, regularThicknesses: V, bondedStrings: oe };
        });
        X.value = g.map(({ name: N, sets: H, regularThicknesses: V }) => {
          const oe = H.codes.size === 1 ? [...H.codes][0] : void 0, J = {
            name: N,
            displayName: H.displayName,
            material: H.material,
            db_id: H.db_id,
            code: oe,
            brand: H.brand,
            variant: H.variant,
            finish: H.finish,
            imageUrl: H.imageUrl,
            color: H.color,
            fullSizeOnly: H.fullSizeOnly,
            thicknesses: V.sort((ve, Me) => ve - Me)
          };
          return Te.stockType === "linear" && H.widths.size > 0 && (J.widths = Array.from(H.widths).sort((ve, Me) => ve - Me)), Te.stockType !== "linear" && H.dimensions.size > 0 && (J.dimensions = Array.from(H.dimensions).map((ve) => {
            const [Me, Ne] = ve.split("x").map((st) => Number(st));
            return { l: Me, w: Ne };
          })), J;
        });
        const L = /* @__PURE__ */ new Set();
        for (const N of X.value)
          for (const H of N.thicknesses)
            L.add(be({ v: H }));
        fe.value = Array.from(L).sort((N, H) => N - H);
        for (let N = 0; N < g.length; N++) {
          const { bondedStrings: H } = g[N], V = X.value[N];
          for (const oe of H) {
            const J = Za(oe, !0);
            if (J.length !== 2) continue;
            const ve = [];
            for (const Me of J) {
              const Ne = be({ v: Me });
              let st = fe.value.findIndex((Et) => be({ v: Et }) === Ne);
              st === -1 ? (fe.value.push(Ne), V.thicknesses.push(Ne), st = fe.value.length - 1) : V.thicknesses.some((Et) => be({ v: Et }) === Ne) || V.thicknesses.push(Ne), ve.push(st);
            }
            Ee.value.push(ve);
          }
        }
        if (Te.stockType === "linear") {
          const N = /* @__PURE__ */ new Set();
          for (const H of X.value)
            if (H.widths)
              for (const V of H.widths)
                N.add(be({ v: V }));
          Be.value = Array.from(N).sort((H, V) => H - V);
        }
        Dt("material", qe(X.value)), Dt("t", fe.value.length > 1), Te.stockType === "linear" && Dt("w", Be.value.length > 1);
      } else
        ts(s), Te.stockType === "linear" && Di(s);
    }, Xr = (s, r = null) => {
      if (!Array.isArray(s)) {
        se("error", le("ecommerce.calculator.bonded_thickness_invalid_data"));
        return;
      }
      const h = [];
      for (let g of s)
        we.numberFormat === "decimal" && (g = parseFloat(g)), fe.value.push(g), r && r.thicknesses.push(g), h.push(fe.value.length - 1);
      Ee.value.push(h);
    }, Zr = (s) => {
      const { thicknesses: r } = ns(s);
      return r?.length ? r.map((h) => ({
        label: h?.toString(),
        value: h
      })) : [];
    };
    function Jr(s) {
      return s?.length ? s.map((r) => Eh(r)) : [];
    }
    const Yr = (s) => {
      const r = is(s);
      return r?.length ? r.map((h) => ({
        label: h?.toString(),
        value: h
      })) : [];
    }, Za = (s, r = !1) => {
      if (typeof s == "string" && s.includes(",")) {
        const h = s.split(",");
        if (h.length === 2) {
          const g = parseFloat(h[0]), L = parseFloat(h[1]);
          !isNaN(g) && !isNaN(L) && L !== g * 2 && We({
            type: "warning",
            message: Jt("ecommerce.calculator.bonded_thickness_pattern", { value: s })
          });
        }
        return r ? h.map((g) => be({ v: g })) : h;
      }
      return [];
    }, Qr = () => {
      kn.value ? tu() : eu();
    }, eu = () => {
      document.getElementById("smartcut-checkout").requestFullscreen(), kn.value = !0;
    }, tu = () => {
      document.exitFullscreen && document.exitFullscreen(), kn.value = !1;
    }, nu = () => {
      if (Ke.value?.api?.whiteLabel) return !0;
      let s = !0;
      const r = document.querySelector("#smartcut-checkout a#credit");
      if (!r) return s = !1;
      const h = window.getComputedStyle(r);
      return h.display === "none" || h.display === "hidden" || h.opacity === "0" || h.color === "transparent" || h.position !== "absolute" || h.color !== "#4e4e4e" && h.color !== "rgb(78, 78, 78)" ? s = !1 : (wt.value = s, s);
    }, au = M(() => typeof ue.findExtrasPrice == "function"), iu = M(() => we.unitSystem === "imperial" ? "/ square ft" : "/ square m"), ou = M(() => we.unitSystem === "imperial" ? "/ ft" : "/ m"), su = M(() => [
      {
        type: "banding",
        keys: De.keys,
        fallbackLocations: Ft.locations,
        show: (s) => Ga("banding", s),
        extraProps: (s) => ({
          priceLabel: ou.value,
          catalogueKey: Ri(s) || "",
          // The resolved extra's id drives the picker's on-demand
          // `/extras/:id/levels` fetch. Present whenever the catalogue picker
          // renders (catalogue-linked stock carries a resolved extra with _id).
          catalogueExtraId: String(Bt(s, "banding")?._id || ""),
          catalogueMaxGap: Ft.maxGap,
          cataloguePerSide: Ft.perSide,
          extraName: Bt(s, "banding")?.name,
          pricePerLength: Bt(s, "banding")?.price
        })
      },
      {
        type: "finish",
        keys: it.keys,
        fallbackLocations: Pn.locations,
        show: (s) => Ga("finish", s),
        extraProps: (s) => ({
          priceLabel: iu.value,
          catalogueKey: Bt(s, "finish")?.sourceCatalogueKey || "",
          catalogueExtraId: String(Bt(s, "finish")?._id || ""),
          extraName: Bt(s, "finish")?.name,
          pricePerLength: Bt(s, "finish")?.price
        })
      },
      {
        type: "planing",
        keys: Ue.keys,
        fallbackLocations: gn.locations,
        show: (s) => Ga("planing", s),
        extraProps: (s) => ({
          catalogueKey: Bt(s, "planing")?.sourceCatalogueKey || "",
          catalogueExtraId: String(Bt(s, "planing")?._id || ""),
          extraName: Bt(s, "planing")?.name,
          pricePerLength: Bt(s, "planing")?.price
        })
      }
    ]), lu = (s, r) => {
      const h = Kn(s, r.type);
      return {
        allOptions: h.options,
        pricing: h.pricing,
        formulas: h.formulas,
        displayNames: h.displayNames,
        labels: h.labels,
        locations: h.locations || r.fallbackLocations,
        locationGroups: h.locationGroups || []
      };
    }, rs = (s, r) => {
      let h, g;
      switch (r) {
        case "banding":
          h = De.options, g = De.labels;
          break;
        case "finish":
          h = it.options, g = it.labels;
          break;
        case "planing":
          h = Ue.options, g = Ue.labels;
          break;
        default:
          h = [], g = [];
      }
      Vn(s, r, h, g);
    }, us = (s) => {
      const r = Object.keys(s);
      return r.length ? Math.max(...r.map((h) => h.split("|").length)) : 0;
    }, qi = (s, r, h) => s ? af(
      Object.keys(s).map((g) => g.split("|")),
      h,
      r
    ) : [], ru = (s, r, h, g) => {
      const L = Kn(s, r);
      return Zi(s, r, h, (H, V) => {
        const oe = V.filter((J) => J?.trim()).join("|");
        return oe && L.pricing[oe] !== void 0 ? L.pricing[oe] : g ? g(H, V) : null;
      }, L.options, L.labels);
    }, uu = (s, r, h) => {
      let g, L;
      switch (r) {
        case "banding":
          g = De.options, L = De.labels;
          break;
        case "finish":
          g = it.options, L = it.labels;
          break;
        case "planing":
          g = Ue.options, L = Ue.labels;
          break;
        default:
          g = [], L = [];
      }
      return Zi(s, r, h, ue.findExtrasPrice, g, L);
    }, cu = Q({}), du = (s) => {
      const r = Rt.value.findIndex((h) => h.shapeId === s.shapeId);
      r !== -1 ? Rt.value[r] = s : Rt.value.push(s), window.smartcutImages = Rt.value;
    }, fu = (s) => {
      Rt.value = Rt.value.filter((r) => r.shapeId !== s), window.smartcutImages = Rt.value;
    }, pu = (s) => {
      kt.value = kt.value === s ? null : s;
    }, mu = (s) => {
      we.maxParts > 0 && O.value >= we.maxParts || ie(s);
    }, Bi = (s = 1) => {
      for (let r = s; r--; ) {
        let h = {
          l: null,
          w: Te.stockType === "linear" && Be.value.length === 1 ? Be.value[0] : null,
          t: fe.value.length ? fe.value[0] : null,
          q: 1,
          material: X.value?.length === 1 ? X.value[0].name : "",
          name: null,
          orientationLock: null
        };
        if (C.inputShapes.value.length > 0) {
          const L = C.inputShapes.value[C.inputShapes.value.length - 1];
          h.material = L.material, h.materialId = L.materialId, h.t = L.t, L.stock && (h.stock = { ...L.stock }), Te.stockType === "linear" && L.w && (h.w = L.w);
        }
        const g = R(h);
        g && (De?.labels?.length && Vn(g, "banding", De.options, De.labels), it?.labels?.length && Vn(g, "finish", it.options, it.labels), Ue?.labels?.length && Vn(g, "planing", Ue.options, Ue.labels));
      }
    }, Ja = (s = {}) => {
      const r = {
        q: 1,
        // Always set quantity to 1
        ...s
      }, h = R(r);
      return h && (Te.stockType === "linear" && Be.value.length === 1 && !h.w && (h.w = Be.value[0]), fe.value.length && !h.t && (h.t = fe.value[0]), X.value?.length === 1 && !h.material && mt(h.autoId, X.value[0].name), De?.labels?.length && Vn(h, "banding", De.options, De.labels), it?.labels?.length && Vn(h, "finish", it.options, it.labels), Ue?.labels?.length && Vn(h, "planing", Ue.options, Ue.labels)), h;
    }, gu = (s) => {
      Um(
        s,
        fe.value,
        Ee.value,
        (r) => be({ v: r })
      );
    }, cs = () => {
      Xe(), re(null), ce.stockList.value = [], ce.shapeList.value = [], ce.cutList.value = [];
    }, Ui = () => {
      C.inputShapes.value.length = 0, ue.inputType !== "formula" && jt(() => Bi());
    }, Ya = (s) => {
      if (s)
        return C.inputStock.value.find((r) => r.db_id === s);
    }, ia = (s) => {
      s.extras && (s.extras.banding = null, s.extras.finish = null, s.extras.planing = null);
    }, hu = (s, r) => {
      const h = Kn(s, r);
      return Ic(h.pricing);
    }, bu = (s) => {
      const r = { pruned: !1, types: /* @__PURE__ */ new Set() };
      if (!s?.extras) return r;
      const h = ["banding", "finish", "planing"];
      for (const g of h) {
        const L = s.extras[g];
        if (!L || Bt(s, g)?.sourceCatalogueKey) continue;
        const H = hu(s, g);
        if (L.faces)
          for (const V of ["a", "b"]) {
            const oe = L.faces[V];
            typeof oe == "string" && oe !== "" && !H.has(oe) && (L.faces[V] = "", r.pruned = !0, r.types.add(g));
          }
        if (L.sides)
          for (const V of ["l1", "l2", "w1", "w2", "a", "b", "c", "d"]) {
            const oe = L.sides[V];
            typeof oe == "string" && oe !== "" && !H.has(oe) && (L.sides[V] = "", r.pruned = !0, r.types.add(g));
          }
      }
      return r;
    }, Ln = (s) => uo(s), vu = (s, r) => {
      const h = s.toUpperCase();
      return C.inputStock.value.find((g) => Ln(g) === h && be({ v: g.t }) === r);
    }, Mn = (s, r) => {
      const h = be({ v: s.t }), g = vu(r.name, h), L = {
        db_id: g?.db_id || r.db_id,
        code: g?.code || r.code,
        material: r.displayName || r.name
      };
      typeof h == "number" && Number.isFinite(h) && (L.thickness = h), s.stock = L;
    }, ds = () => {
      const s = /* @__PURE__ */ new Set();
      for (const r of C.inputShapes.value) {
        const h = r.stock, g = r.material?.toUpperCase();
        let L = null;
        if (h?.db_id) {
          const V = Ya(h.db_id);
          V && (L = X.value.find((oe) => oe.name === Ln(V))), L || (L = X.value.find((oe) => oe.db_id && oe.db_id === h.db_id));
        }
        if (!L && h?.code && (L = X.value.find((V) => V.code && V.code === h.code)), !L && g && (L = X.value.find((V) => V.name === g)), L)
          r.material = L.name, Mn(r, L), r.t != null && !L.thicknesses.includes(be({ v: r.t })) && (r.t = null, r.stock = null, ia(r)), xa(r, L);
        else {
          if ((h?.db_id || h?.code) && !X.value?.length)
            continue;
          if (X.value?.length === 1) {
            const V = X.value[0], oe = r.material !== V.name;
            r.material = V.name, V.thicknesses.includes(be({ v: r.t })) || (r.t = be({ v: V.thicknesses[0] })), Mn(r, V), oe && ia(r), xa(r, V);
          } else if (X.value?.length > 1 && r.t) {
            const V = X.value.find((oe) => oe.thicknesses.some((J) => be({ v: J }) === be({ v: r.t })));
            V ? (r.material !== V.name && ia(r), r.material = V.name, Mn(r, V), xa(r, V)) : (ia(r), r.material = X.value[0].name, r.t = be({ v: X.value[0].thicknesses[0] }), Mn(r, X.value[0]), xa(r, X.value[0]));
          } else X.value?.length > 1 ? (ia(r), r.material = X.value[0].name, r.t = be({ v: X.value[0].thicknesses[0] }), Mn(r, X.value[0]), xa(r, X.value[0])) : !r.t && C.inputStock.value[0]?.t && (r.t = be({ v: C.inputStock.value[0].t }));
        }
        mt(r.autoId, r.material);
        const { pruned: N, types: H } = bu(r);
        N && H.forEach((V) => s.add(V));
      }
      if (s.size > 0) {
        const r = [...s].join(", ");
        We({
          type: "warning",
          message: Jt("ecommerce.calculator.extras_cleared", { types: r })
        });
      }
    }, yu = async () => {
      if (Ie(), se("calculating"), nt.value) return !1;
      nt.value = !0, Qn.value = !1, ds();
      const s = await Sm({
        t: le,
        partTrim: we.partTrim,
        maxShapes: we.maxParts || 1e3,
        inputSaw: C.inputSaw.value,
        // Extras validation data
        bandingPricing: De.pricing,
        finishPricing: it.pricing,
        planingPricing: Ue.pricing,
        findExtrasPrice: ue.findExtrasPrice,
        getShapeExtrasPricing: (V, oe) => Kn(V, oe).pricing,
        // Banding is tuple-canonical on the client: the shape stores the axis
        // tuple, so completeness validates against the tuple-keyed pricing alone —
        // no per-shape SKU codes needed (the SKU is a server-side lookup).
        extrasValidationRules: Ai.value,
        extrasLocationGroups: {
          banding: Ft.groups,
          finish: Pn.groups,
          planing: gn.groups
        },
        onLimit: () => {
          We({
            type: "error",
            // The key has always lived under `errors.` — the bare `limits.` form rendered as
            // "Limits.max_parts 200" until the i18n scan gate caught it.
            message: le("errors.limits.max_parts") + " " + we.maxParts
          });
        }
      }), r = s.cleanedShapes ?? C.inputShapes.value, h = s.cleanedStock ?? C.inputStock.value;
      if (na.value)
        for (const V of r)
          Qo(V);
      for (const V of r)
        Mi(V);
      const g = r.flatMap((V) => V.issues || []).filter((V) => V.type === "error" && V.category?.includes("part") && !V.category?.includes("extras"));
      if (g.length > 0) {
        We({
          type: "error",
          message: le("errors.validation.inputs_issue", { 0: le("ecommerce.validation.category_part") }),
          additional: g.map((V) => fi(V.message, V.context || V.params))
        }), se("validation-error"), nt.value = !1;
        return;
      }
      if (!s.valid) {
        se("validation-error"), nt.value = !1;
        return;
      }
      cs(), r.forEach((V, oe) => {
        V.createId(oe);
      }), h.forEach((V, oe) => {
        V.createId(oe);
      });
      const L = r.map((V) => Ve(V)).filter(Boolean);
      if (L.length !== r.length)
        return We({
          type: "error",
          message: le("ecommerce.calculator.parts_invalid"),
          additional: [le("ecommerce.calculator.parts_invalid_hint")]
        }), nt.value = !1, !1;
      if (gu(L), Cn.value)
        for (const V of L) nf(V, Cn.value.limits);
      It.value && se("log", [
        "SmartCut - calculating",
        "stock",
        h.map((V) => ({ l: V.l, w: V.w })),
        "parts",
        L.map((V) => ({ l: V.l, w: V.w }))
      ]);
      const N = {
        inputSaw: C.inputSaw.value.toData(),
        inputShapes: L.map((V) => V.toData()),
        inputStock: h.map((V) => {
          const oe = Oh(V.toData()), J = Bm(V);
          return J != null && (oe.t = J), oe;
        }),
        inputUserGroups: Sn.value ? C.inputUserGroups.value.map((V) => V.toData()) : [],
        enableEvo: !0,
        useInventory: !1,
        domain: ot,
        // Identifies WHICH shop this is when `domain` can't — a platform-hosted
        // storefront shares the platform's hostname. Server-side the slug is only
        // consulted when the host lookup finds no account.
        ...ue.orgSlug ? { orgSlug: ue.orgSlug } : {},
        // Job-level saw label fields (host-supplied via `options.labels`).
        // Added conditionally so a shop that sets none sends a payload
        // byte-identical to before — the worker's cache hash depends on it.
        ...we.labels?.customer ? { labels: { customer: we.labels.customer } } : {},
        extrasOptions: ct(),
        // SKU/name maps for the cutlist CSV's operator-meaningful labels
        // (internal-only; resolved server-side as SKU → name → tuple). WC
        // ships sku (variation SKUs) + name; DB-flow ships name only (its
        // codes are resolved from Extra docs at export, never shipped here).
        extrasResolution: {
          banding: { sku: De.codes, name: De.displayNames },
          finish: { sku: it.codes, name: it.displayNames },
          planing: { sku: Ue.codes, name: Ue.displayNames }
        },
        source: "checkout",
        sourceVersion: "4.6.6"
      };
      if (Gn.value?.enabled && Gn.value?.rules?.length > 0) {
        const V = zs(
          Gn.value.rules,
          r.map((oe) => oe.toData()),
          { stockGrains: r.map((oe) => Ni(oe)) }
        );
        if (!V.valid) {
          for (const oe of V.errors) {
            const J = Z(oe.partName, oe.partIndex);
            We({
              type: "error",
              message: `${J}: ${oe.message}`
            });
          }
          se("validation-error"), nt.value = !1;
          return;
        }
      }
      if (Cn.value) {
        const V = Cn.value.limits, oe = r.map((J, ve) => ({ shape: J, index: ve, plan: xo(J.toData(), V) })).filter((J) => !J.plan.allowed);
        if (oe.length > 0) {
          for (const { shape: J, index: ve, plan: Me } of oe) {
            const Ne = Z(J.name, ve);
            We({ type: "error", message: `${Ne}: ${Me.reason}` });
          }
          se("validation-error"), nt.value = !1;
          return;
        }
      }
      se("before-calculate", N);
      const H = new CustomEvent("smartcut/beforeCalculate", {
        cancelable: !0,
        detail: {
          data: N,
          error: null
        }
      });
      if (window.dispatchEvent(H), H.defaultPrevented) {
        H.detail.error && We({
          type: "error",
          message: H.detail.error
        }), nt.value = !1;
        return;
      }
      await sn.connect(), sn.emit("calculate", N);
    }, wu = (s, r) => {
      const h = [s, "pricing"];
      if (!Fs(r, h))
        return se("error", `${h.join(".")} not found in sent data`), null;
      const g = Kt(r, h);
      if (typeof g != "object")
        return se("error", `${h.join(".")} data must be an object`), null;
      if (!Ns(g))
        return se("error", `if provided, ${h.join(".")} data must contain some values`), null;
      const L = Object.keys(g);
      if (!L.length)
        return se("error", `no ${h.join(".")} pricing found`), null;
      if (L.some((oe) => /,/.test(oe)))
        return se("error", `${h.join(".")} keys must not contain commas and should only be separated by a pipe (|)`), null;
      if (Object.values(g).some((oe) => isNaN(oe)))
        return se("error", `${h.join(".")} values must be a number`), null;
      const N = [s, "labels"];
      if (!Fs(r, N))
        return se("error", `${N.join(".")} not found`), null;
      const H = Kt(r, N);
      if (!H)
        return se("error", `${N.join(".")} data not provided`), null;
      if (!Array.isArray(H))
        return se("error", `${N.join(".")} data must be an array`), null;
      if (!H.length)
        return se("error", `if provided, ${N.join(".")} data must contain values`), null;
      const V = us(g);
      return H.length !== V ? (se("error", `${N.join(".")} length (${H.length}) must match the number of levels in ${h.join(".")} (${V})`), null) : { pricing: g, labels: H };
    }, ji = (s, r) => {
      const h = r?.[s], g = !!h?.containsCatalogueLinked;
      if (!s || !h || !Kt(we, ["enable", s])) return;
      let L = h.pricing ?? {}, N = h.labels ?? [];
      if (!g) {
        const oe = wu(s, r);
        if (!oe) return;
        L = oe.pricing, N = oe.labels;
      }
      const H = Kt(r, [s, "displayNames"]) || void 0, V = Kt(r, [s, "formulas"]);
      if (s === "banding" || s === "finish" || s === "planing") {
        const oe = $i(s);
        oe.labels = N, oe.pricing = L, oe.displayNames = H || {}, oe.codes = Kt(r, [s, "codes"]) || {}, oe.containsCatalogueLinked = g, oe.formulas = V;
        const J = fs(L, N);
        oe.options = J, Ye(s, J, N, L, H);
      }
      if (In.value = ct(), !!C.inputShapes.value?.length)
        for (const oe of C.inputShapes.value) rs(oe, s);
    }, fs = (s, r) => {
      const h = Object.keys(s);
      if (!h.length) return [];
      const g = r?.length || us(s);
      if (g <= 1) return [[...h]];
      const L = [];
      for (let N = g; N--; ) L.push(/* @__PURE__ */ new Set());
      for (const N of h)
        N.split("|").forEach((V, oe) => {
          oe < g && L[oe].add(V);
        });
      return L.map((N) => Array.from(N));
    }, Qa = (s, r) => {
      if (!r) return;
      s !== "info" && Object.keys(ae).forEach((g) => {
        g !== s && g !== "info" && (ae[g] = null);
      });
      const h = C.inputShapes.value.indexOf(r);
      if (ae[s] === h)
        Pt.value = null, ae[s] = null, cu.value[s] = void 0;
      else if (Pt.value = r, ae[s] = h, s !== "info") {
        const g = Kn(r, s);
        g.options.length && Ye(
          s,
          g.options,
          g.labels,
          g.pricing
        );
      }
    }, ps = (s) => {
      It.value && se("log", ["load event received"]), mn.value && ku(s.detail);
    }, ku = (s) => {
      if (It.value && se("log", ["loading parts..."]), !s || !s?.inputs?.parts?.length) {
        It.value && se("log", ["could not find any parts to import"]);
        return;
      }
      C.inputShapes.value.length = 0;
      let r = 0;
      for (const g of s.inputs.parts) {
        const L = Ja(g);
        L ? L.issues?.length && It.value && se("log", [`SmartCut - issues found while importing part at index ${r}`, L.issues]) : It.value && se("log", [`SmartCut - error loading part at index ${r}`, g]), r++;
      }
      C.inputShapes.value.flatMap((g) => mo(g.issues)).length && We({
        type: "error",
        message: le("errors.general.issues_found")
      }), It.value && se("log", [`loaded ${C.inputShapes.value.length} parts`]);
    }, Su = (s) => {
      C.inputShapes.value.length = 0, jt(() => {
        for (const r of s)
          r.t = C.inputStock.value?.[0]?.t ?? null, Te.stockType === "linear" && Be.value.length === 1 && !r.w && (r.w = Be.value[0]), Ja(r);
      });
    };
    tt(() => ue.inputStock, (s) => {
      if (cs(), Array.isArray(s) || console.warn("SmartCut - stock must be passed as an array"), !s?.length) return;
      C.inputStock.value.length = 0;
      const r = s.map((h) => h.toData());
      zr(r);
      for (const h of s)
        Fe({
          ...h.toData(),
          autoAdd: !0,
          q: 1
        }) || (console.error("Failed to add stock item:", h), We({
          type: "error",
          message: le("ecommerce.calculator.stock_add_failed")
        }));
      if (C.inputStock.value.length) {
        if (!C.inputShapes.value.length)
          ue.inputType !== "formula" && jt(() => {
            C.inputShapes.value.length || Bi();
          });
        else if (X.value.length === 1) {
          const g = X.value[0];
          for (const L of C.inputShapes.value)
            L.material || (mt(L.autoId, g.name), (L.t == null || !g.thicknesses.includes(be({ v: L.t }))) && (L.t = be({ v: g.thicknesses[0] })), Mn(L, g));
        }
        const h = $(C.inputSaw.value);
        h.length && (console.warn("inputStock issues", JSON.parse(JSON.stringify(h))), We({
          type: "error",
          message: le("errors.validation.stock_issue"),
          additional: h.map((g) => fi(g.message, g.context || g.params))
        }));
      }
    }, { immediate: !0 }), tt(C.inputShapes, (s) => {
      se("inputs-changed"), s.forEach((r) => {
        if (Te.stockType === "linear" && Be.value.length && (!r.w || !Be.value.includes(be({ v: r.w }))) && (r.w = Be.value[0]), r.material) {
          const h = as(r.material);
          h.length && !h.includes(be({ v: r.t })) && (r.t = h[0]);
        }
      });
    }, { deep: !0 }), tt(() => At.value.length, (s, r) => {
      if (Sa.value) {
        if (s > r) {
          const h = Math.ceil(s / Tt.value);
          Lt.value < h && (Lt.value = h);
        } else if (s < r) {
          const h = Math.ceil(s / Tt.value);
          Lt.value > h && (Lt.value = Math.max(1, h));
        }
      }
    }), tt(() => we.numberFormat, (s) => {
      B(s);
    }), tt(C.inputStock, (s) => {
      Te.stockType === "linear" && Di(s.map((r) => r.toData()));
    }, { deep: !0 }), tt(() => Te, (s) => {
      C.inputSaw.value = new un(s);
    }, { deep: !0 }), yn(async () => {
      if (An.value) return;
      An.value = !0;
      const s = new URL(window.location.href), r = s.searchParams.toString(), h = s.origin + s.pathname + (r ? `?${r}` : "");
      Nt.value !== h && Ui(), Nt.value = h, Ae.value = we.locale, await sn.connect(), sn.emit("getUserFromDomain"), window.addEventListener("smartcut/load", ps);
    });
    const xu = () => {
      sn && sn.disconnect();
    };
    return Ci(() => {
      window.removeEventListener("smartcut/load", ps), xu(), delete window.smartcutCheckout;
    }), n({
      init: Dr,
      clear: Ui,
      getAvailablePricingOptions: qi,
      getExtrasPrice: uu,
      formatPrice: ue.formatPrice,
      findExtrasPrice: ue.findExtrasPrice,
      inputShapes: C.inputShapes,
      initExtrasOptions: rs,
      createAndAddInputShape: Ja,
      initMaterialsThicknesses: ls
    }), (s, r) => {
      const h = wa("Icon");
      return D(), ee("div", Wb, [
        It.value ? (D(), _e(A(c), {
          key: 0,
          title: "Ecommerce Calculator Debug",
          data: [{
            inputStock: A(C).inputStock.value.map((g) => ({ name: A(va)(g).fullLabel, materialKey: g.material, db_id: g.db_id || null, code: g.code || null, l: g.l, w: g.w, t: g.t, db_sawId: g.db_sawId || null, stockExtras: A(To)(g) })),
            materials: X.value.map((g) => ({ name: A(va)(g).fullLabel, materialKey: g.name, thicknesses: g.thicknesses, db_id: g.db_id, code: g.code })),
            inputShapesStockRefs: A(C).inputShapes.value.map((g) => ({ material: g.material || "?", t: g.t, stock: g.stock || null })),
            saw: {
              inputSaw: A(C).inputSaw.value ? {
                name: A(C).inputSaw.value.name || null,
                db_id: A(C).inputSaw.value.db_id || null,
                stockType: A(C).inputSaw.value.stockType || null,
                bladeWidth: A(C).inputSaw.value.bladeWidth ?? null,
                bladeWidthEnd: A(C).inputSaw.value.bladeWidthEnd ?? null,
                cutPreference: A(C).inputSaw.value.cutPreference || null
              } : null,
              stockSawIds: A(C).inputStock.value.map((g) => ({ name: A(va)(g).fullLabel, db_sawId: g.db_sawId || null })),
              resultSaw: A(ce).saw ? { name: A(ce).saw.name || null, db_id: A(ce).saw.db_id || null } : null
            },
            localStorage: { inputStock: Ar.value, stockFilterSelections: Fr.value }
          }],
          paths: ["ecommerce-calculator"],
          root: !1
        }, null, 8, ["data"])) : ge("", !0),
        mn.value ? ge("", !0) : (D(), _e(Vl, {
          key: 1,
          size: "large",
          label: A(le)("ecommerce.common.loading"),
          block: ""
        }, null, 8, ["label"])),
        mn.value ? (D(), ee("section", {
          key: 2,
          id: "smartcut-checkout",
          class: bt(["smartcut-content", { fullscreen: kn.value }]),
          style: Yt(Nr.value)
        }, [
          Pt.value?.machining && Ze.value ? (D(), _e(A(i), {
            key: 0,
            "input-shape": Pt.value,
            "onUpdate:inputShape": r[0] || (r[0] = (g) => Pt.value = g),
            translate: !0,
            options: at,
            "find-extras-price": e.findExtrasPrice,
            "get-extras-price": A(Zi),
            "get-available-pricing-options": qi,
            "format-price": e.formatPrice,
            "custom-machining-products": Wr(Pt.value),
            onClose: Ur
          }, null, 8, ["input-shape", "options", "find-extras-price", "get-extras-price", "format-price", "custom-machining-products"])) : ge("", !0),
          Pt.value && _i.value ? (D(), _e(A(o), {
            key: 1,
            "input-shape": Pt.value,
            "onUpdate:inputShape": r[1] || (r[1] = (g) => Pt.value = g),
            products: es(Pt.value),
            "find-extras-price": e.findExtrasPrice,
            "format-price": e.formatPrice,
            onClose: Gr
          }, null, 8, ["input-shape", "products", "find-extras-price", "format-price"])) : ge("", !0),
          Fn.value && !e.readonly ? (D(), ee("button", {
            key: 2,
            id: "smartcut-full-screen",
            class: "c-btn",
            type: "button",
            onClick: r[2] || (r[2] = (g) => Qr())
          }, [
            ft(h, { icon: ["fass", "expand"] }),
            dn(" " + Ce(A(le)("general.full_screen")), 1)
          ])) : ge("", !0),
          Jo.value ? (D(), ee("a", {
            key: 3,
            id: "credit",
            style: _r,
            title: "Cutlist optimization API / SmartCut",
            tabindex: "-1",
            target: "_blank",
            href: "https://smartcut.dev"
          }, Ce(A(Nc)(A(le)("general.powered_by"))), 1)) : ge("", !0),
          Pe("div", {
            id: "part-input",
            class: "inputs no-margin-top grid-table",
            style: Yt({ "grid-template-columns": Ir.value })
          }, [
            A(C).inputShapes.value.length ? (D(), ee("div", Kb, [
              r[8] || (r[8] = Pe("div", { class: "cell id" }, null, -1)),
              (D(!0), ee(Ot, null, on(Wa.value, (g) => (D(), ee("div", {
                key: g.name,
                class: bt(["cell", { center: ["orientationLock", "bandingOptions", "finish", "machining", "imageUpload"].includes(g.name) || g.type === "boolean" }])
              }, Ce(A(le)(g.label)), 3))), 128)),
              It.value ? (D(), ee("div", Hb, " Info ")) : ge("", !0),
              Ka.value ? (D(), ee("div", zb)) : ge("", !0),
              r[9] || (r[9] = Pe("div", { class: "cell del" }, null, -1))
            ])) : ge("", !0),
            (D(!0), ee(Ot, null, on(Pr.value, (g, L) => (D(), ee("div", {
              key: g.autoId,
              class: bt(["row inputs", { "group-pickable": Sn.value, "row--readonly": !!g.readonly }])
            }, [
              Pe("div", {
                class: bt(["cell", { clickable: Sn.value }]),
                onClick: (N) => Sn.value && Ua(g)
              }, [
                Pe("div", {
                  class: "id",
                  style: Yt({
                    background: we.colors.partA,
                    color: we.colors.text
                  })
                }, Ce(Cr.value + L + 1), 5)
              ], 10, Xb),
              (D(!0), ee(Ot, null, on(Wa.value, (N) => (D(), ee("div", {
                key: N.name,
                class: "cell"
              }, [
                g ? (D(), _e(Eb, {
                  key: 0,
                  field: N,
                  item: g,
                  index: L,
                  "type-prefix": "part",
                  readonly: e.readonly || !!g.readonly,
                  "number-format": we.numberFormat,
                  "orientation-model": we.orientationModel,
                  "stock-grain": A(G)(g),
                  "material-options": X.value?.map((H) => ({ label: H.displayName || H.name, value: H.name })) || [],
                  "material-items": Jr(X.value),
                  "thickness-options": N.name === "t" ? Zr(g) : [],
                  "width-options": N.name === "w" && Te.stockType === "linear" ? Yr(g) : [],
                  "banding-enabled": ae.banding === L ? g : null,
                  "full-stock-disabled": g.fullStock && !["material", "t", "q", "fullStock"].includes(N.name) || N.name === "fullStock" && (ss(g) || !g.fullStock && !Vi(g)),
                  "material-extras-disabled": Hr(g),
                  onUpdate: (H) => $r(g, N.propertyPath || N.fieldMap || N.name, H),
                  onValidation: r[3] || (r[3] = (H, V) => Rr()),
                  onBlur: () => Vr(g, N.name),
                  onOpenBanding: (H) => Qa("banding", g),
                  onOpenMachining: (H) => Br(g),
                  onOpenCustomProducts: (H) => jr(g),
                  onOpenFinish: (H) => Qa("finish", g),
                  onOpenPlaning: (H) => Qa("planing", g),
                  onOpenImageUpload: (H) => pu(L)
                }, null, 8, ["field", "item", "index", "readonly", "number-format", "orientation-model", "stock-grain", "material-options", "material-items", "thickness-options", "width-options", "banding-enabled", "full-stock-disabled", "material-extras-disabled", "onUpdate", "onBlur", "onOpenBanding", "onOpenMachining", "onOpenCustomProducts", "onOpenFinish", "onOpenPlaning", "onOpenImageUpload"])) : ge("", !0)
              ]))), 128)),
              It.value ? (D(), ee("div", Zb, [
                Pe("button", {
                  class: bt(["c-btn", { selected: ae.info === L }]),
                  type: "button",
                  onClick: (N) => Qa("info", g)
                }, " i ", 10, Jb)
              ])) : ge("", !0),
              Ka.value ? (D(), ee("div", Yb, [
                Pe("button", {
                  disabled: !!g.readonly || we.maxParts > 0 && A(O) >= we.maxParts,
                  type: "button",
                  class: "c-btn duplicate",
                  "aria-label": `${A(le)("actions.duplicate")} ${A(si)(A(le)("woodwork.part"))}`,
                  title: A(le)("actions.duplicate"),
                  onClick: (N) => mu(g.autoId)
                }, [
                  ft(h, { icon: ["fass", "copy"] })
                ], 8, Qb)
              ])) : ge("", !0),
              Pe("div", ev, [
                Pe("button", {
                  disabled: A(C).inputShapes.value.length <= 1 || e.readonly || !!g.readonly,
                  type: "button",
                  class: "c-btn delete",
                  "aria-label": `${A(le)("actions.remove")} ${A(si)(A(le)("woodwork.part"))}`,
                  onClick: (N) => A(P)(g.autoId)
                }, [
                  ft(h, { icon: ["fass", "trash"] })
                ], 8, tv)
              ]),
              ft(A(a), {
                item: g,
                "num-columns": Ha.value
              }, null, 8, ["item", "num-columns"]),
              (D(!0), ee(Ot, null, on(su.value, (N) => (D(), ee(Ot, {
                key: N.type + "-" + (g?.material || "")
              }, [
                ae[N.type] === L && au.value && N.show(g) ? (D(), _e(zp, nn({
                  key: 0,
                  shape: g,
                  "shape-index": L,
                  "extra-type": N.type,
                  "extra-label": N.type,
                  "extra-keys": N.keys,
                  "user-friendly-field-map": A(Pc),
                  "part-columns": Ha.value,
                  "format-price": e.formatPrice,
                  "find-extras-price": ue.findExtrasPrice,
                  "get-price": ru,
                  "orientation-model": we.orientationModel,
                  "stock-grain": A(G)(g),
                  "get-available-pricing-options": qi,
                  "allow-custom-names": !1,
                  debug: It.value
                }, { ref_for: !0 }, { ...lu(g, N), ...N.extraProps(g) }), null, 16, ["shape", "shape-index", "extra-type", "extra-label", "extra-keys", "user-friendly-field-map", "part-columns", "format-price", "find-extras-price", "orientation-model", "stock-grain", "debug"])) : ge("", !0)
              ], 64))), 128)),
              ae.info === L ? (D(), ee("div", {
                key: 2,
                id: "shape-info",
                style: Yt({ "grid-column-end": "span " + Ha.value })
              }, [
                Pe("div", null, Ce(g?.banding), 1),
                Pe("div", null, Ce(In.value?.banding?.options || "No options"), 1)
              ], 4)) : ge("", !0),
              kt.value === L ? (D(), _e(A(p), {
                key: 3,
                prefix: (L + 1).toString(),
                "unique-id": g.autoId,
                "shape-id": g.autoId,
                style: Yt({ "grid-column-end": "span " + Ha.value }),
                images: Rt.value,
                debug: It.value,
                onUpdate: du,
                onRemove: fu
              }, null, 8, ["prefix", "unique-id", "shape-id", "style", "images", "debug"])) : ge("", !0)
            ], 2))), 128))
          ], 4),
          Pe("div", nv, [
            e.readonly ? ge("", !0) : (D(), ee("button", {
              key: 0,
              class: "add c-btn",
              type: "button",
              "aria-label": `${A(le)("actions.add")} ${A(si)(A(le)("woodwork.part"))}`,
              onClick: r[4] || (r[4] = (g) => Bi())
            }, [
              ft(h, { icon: ["fass", "plus-large"] }),
              dn(" " + Ce(`${A(le)("actions.add")} ${A(si)(A(le)("woodwork.part"))}`), 1)
            ], 8, av)),
            Pe("button", {
              id: "calculate-button",
              class: "c-btn calculate",
              type: "button",
              "aria-label": A(le)("actions.calculate"),
              title: e.calculateDisabled && e.calculateDisabledReason ? e.calculateDisabledReason : void 0,
              disabled: !A(C).inputStock.value?.length || nt.value || e.calculateDisabled,
              onClick: r[5] || (r[5] = (g) => yu())
            }, [
              ft(h, { icon: ["fass", "calculator"] }),
              dn(Ce(A(le)("actions.calculate")), 1)
            ], 8, iv),
            e.readonly ? ge("", !0) : (D(), ee("button", {
              key: 1,
              class: "c-btn c-btn--delete",
              type: "button",
              "aria-label": A(le)("actions.clear"),
              onClick: r[6] || (r[6] = (g) => Ui())
            }, [
              ft(h, { icon: ["fass", "trash"] })
            ], 8, ov)),
            Pe("div", sv, Ce(A(O)) + Ce(we?.maxParts ? "/" + we.maxParts : ""), 1)
          ]),
          Sn.value && !e.readonly ? (D(), _e(A(f), {
            key: 4,
            ref_key: "groupsRef",
            ref: xn,
            "selected-shape": jn.value,
            "selected-shape-counter": ln.value,
            "stock-grain": qa.value,
            "format-options": Ba.value,
            onHighlightShape: x,
            onClearHighlight: S
          }, null, 8, ["selected-shape", "selected-shape-counter", "stock-grain", "format-options"])) : ge("", !0),
          Sa.value && Wn.value > 1 ? (D(), ee("div", lv, [
            Pe("div", rv, [
              Pe("button", {
                type: "button",
                class: "c-btn",
                disabled: Lt.value === 1,
                onClick: Lr
              }, [
                ft(h, { icon: ["fass", "chevrons-left"] })
              ], 8, uv),
              Pe("button", {
                type: "button",
                class: "c-btn",
                disabled: Lt.value === 1,
                onClick: Tr
              }, [
                ft(h, { icon: ["fass", "chevron-left"] })
              ], 8, cv),
              Pe("span", dv, Ce(Lt.value) + " / " + Ce(Wn.value), 1),
              Pe("button", {
                type: "button",
                class: "c-btn",
                disabled: Lt.value >= Wn.value,
                onClick: Er
              }, [
                ft(h, { icon: ["fass", "chevron-right"] })
              ], 8, fv),
              Pe("button", {
                type: "button",
                class: "c-btn",
                disabled: Lt.value >= Wn.value,
                onClick: Or
              }, [
                ft(h, { icon: ["fass", "chevrons-right"] })
              ], 8, pv)
            ])
          ])) : ge("", !0),
          wn.value && !e.readonly ? (D(), _e(A(u), {
            key: 6,
            ref: "import",
            "number-format": we.numberFormat,
            "custom-fields": He.value,
            "banding-options": De.options,
            "banding-labels": De.labels,
            "finish-options": it.options,
            "finish-labels": it.labels,
            "show-template": we.enable?.csvTemplate !== !1,
            onImport: Su
          }, null, 8, ["number-format", "custom-fields", "banding-options", "banding-labels", "finish-options", "finish-labels", "show-template"])) : ge("", !0),
          w.value ? (D(), ee("div", mv, [
            F.value ? (D(), ee("div", gv, Ce(F.value), 1)) : ge("", !0),
            Pe("pre", hv, Ce(j.value), 1)
          ])) : ge("", !0),
          (we.enable?.diagram ? nt.value && !A($e).complete || A($e).complete && !he.value : nt.value || A($e).complete) ? (D(), ee("div", bv, [
            ft(A(pe), {
              size: 50,
              number: A($e).shapeCount,
              complete: A($e).complete,
              "show-number": we.enable?.progressNumber
            }, null, 8, ["number", "complete", "show-number"])
          ])) : ge("", !0),
          Eo(Pe("div", vv, [
            A(W)?.saw?.stockType !== "roll" ? (D(), ee("div", yv, Ce(A(W)?.stack?.number ? A(W).stack.number : 1), 1)) : ge("", !0),
            Mt.value ? (D(), _e(A(U), {
              key: 1,
              "element-id": "diagram",
              "number-format": we.numberFormat,
              "decimal-places": we.decimalPlaces,
              colors: we.colors
            }, null, 8, ["number-format", "decimal-places", "colors"])) : ge("", !0)
          ], 512), [
            [Eu, we.enable?.diagram && A($e).complete && he.value]
          ]),
          Zo.value && we.enable?.diagram && A(Je).length > 1 && A($e).complete ? (D(), _e(A(z), {
            key: 9,
            display: !0,
            "use-stack": !0,
            "show-sorting": !1,
            onShow: A(re)
          }, null, 8, ["onShow"])) : ge("", !0),
          !Zo.value && we.enable?.diagram && A(Je).length > 1 && A($e).complete ? (D(), _e(A(ye), {
            key: 10,
            ref: "stockNavigation",
            "active-stock-id": A(te),
            "stock-list": A(Je),
            "primary-color": we.colors.stock?.replace("#", ""),
            "secondary-color": we.colors.partA?.replace("#", ""),
            onShowStock: A(re)
          }, null, 8, ["active-stock-id", "stock-list", "primary-color", "secondary-color", "onShowStock"])) : ge("", !0)
        ], 6)) : ge("", !0),
        It.value ? (D(), ee("div", wv, [
          ft(A(c), {
            data: [A(C)?.inputShapes?.value?.[0]],
            paths: ["inputShapes"]
          }, null, 8, ["data"]),
          r[10] || (r[10] = Pe("div", null, "Result data", -1)),
          ft(A(c), {
            data: [Vt.value],
            paths: ["checkoutResult"]
          }, null, 8, ["data"])
        ])) : ge("", !0),
        ft(Gb, {
          open: d.value,
          "onUpdate:open": r[7] || (r[7] = (g) => d.value = g),
          options: b.value?.options || [],
          "material-label": b.value?.shape?.material || "",
          thickness: b.value?.shape?.t,
          "format-price": ue.formatPrice,
          onPick: _,
          onCancel: q
        }, null, 8, ["open", "options", "material-label", "thickness", "format-price"])
      ]);
    };
  }
}), jv = /* @__PURE__ */ pn(kv, [["__scopeId", "data-v-58a09502"]]);
export {
  qv as A,
  $v as B,
  Rv as C,
  Wc as D,
  Gf as E,
  Ro as F,
  sf as G,
  va as H,
  Na as I,
  ma as J,
  Uv as K,
  Vl as L,
  cp as M,
  Cm as S,
  Db as _,
  Fb as a,
  Pl as b,
  zp as c,
  Bv as d,
  jv as e,
  Fs as f,
  Kt as g,
  pb as h,
  _v as i,
  Vv as j,
  im as k,
  Qp as l,
  Dv as m,
  mf as n,
  Ns as o,
  Mv as p,
  Ra as q,
  xl as r,
  to as s,
  _a as t,
  Oi as u,
  Jc as v,
  Bs as w,
  yh as x,
  af as y,
  Rl as z
};
