/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { I as Mr, i as Fa } from "./vendor-pako-Bv9j8L58.js";
function Hs(t) {
  const e = Object.values(t).filter((r) => typeof r == "number");
  return Object.entries(t).filter(([r, s]) => e.indexOf(+r) === -1).map(([r, s]) => s);
}
function Dr(t, e = "|") {
  return t.map((n) => Ys(n)).join(e);
}
function zn(t, e) {
  return typeof e == "bigint" ? e.toString() : e;
}
function sr(t) {
  return {
    get value() {
      {
        const e = t();
        return Object.defineProperty(this, "value", { value: e }), e;
      }
    }
  };
}
function Ws(t) {
  return t == null;
}
function ir(t) {
  const e = t.startsWith("^") ? 1 : 0, n = t.endsWith("$") ? t.length - 1 : t.length;
  return t.slice(e, n);
}
function Za(t, e) {
  const n = t / e, r = Math.round(n), s = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < s ? 0 : n - r;
}
const Fr = /* @__PURE__ */ Symbol("evaluating");
function La(t, e, n) {
  let r;
  Object.defineProperty(t, e, {
    get() {
      if (r !== Fr)
        return r === void 0 && (r = Fr, r = n()), r;
    },
    set(s) {
      Object.defineProperty(t, e, {
        value: s
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function Ae(t, e, n) {
  Object.defineProperty(t, e, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function et(...t) {
  const e = {};
  for (const n of t) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(e, r);
  }
  return Object.defineProperties({}, e);
}
function Ba(t) {
  return JSON.stringify(t);
}
function ja(t) {
  return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Ks = "captureStackTrace" in Error ? Error.captureStackTrace : (...t) => {
};
function qt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
const Va = /* @__PURE__ */ sr(() => {
  if (Re.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const t = Function;
    return new t(""), !0;
  } catch {
    return !1;
  }
});
function ct(t) {
  if (qt(t) === !1)
    return !1;
  const e = t.constructor;
  if (e === void 0 || typeof e != "function")
    return !0;
  const n = e.prototype;
  return !(qt(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Js(t) {
  return ct(t) ? { ...t } : Array.isArray(t) ? [...t] : t instanceof Map ? new Map(t) : t instanceof Set ? new Set(t) : t;
}
const xn = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function ut(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function We(t, e, n) {
  const r = new t._zod.constr(e ?? t._zod.def);
  return (!e || n?.parent) && (r._zod.parent = t), r;
}
function R(t) {
  const e = t;
  if (!e)
    return {};
  if (typeof e == "string")
    return { error: () => e };
  if (e?.message !== void 0) {
    if (e?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return delete e.message, typeof e.error == "string" ? { ...e, error: () => e.error } : e;
}
function Ys(t) {
  return typeof t == "bigint" ? t.toString() + "n" : typeof t == "string" ? `"${t}"` : `${t}`;
}
function qa(t) {
  return Object.keys(t).filter((e) => t[e]._zod.optin !== void 0 && t[e]._zod.optout === "optional");
}
const Ha = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function Wa(t, e) {
  const n = t._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = et(t._zod.def, {
    get shape() {
      const o = {};
      for (const a of Reflect.ownKeys(e)) {
        if (!Object.prototype.hasOwnProperty.call(n.shape, a))
          throw new Error(`Unrecognized key: "${String(a)}"`);
        e[a] && Ae(o, a, n.shape[a]);
      }
      return Ae(this, "shape", o), o;
    },
    checks: []
  });
  return We(t, i);
}
function Ka(t, e) {
  const n = t._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = et(t._zod.def, {
    get shape() {
      const o = { ...t._zod.def.shape };
      for (const a of Reflect.ownKeys(e)) {
        if (!Object.prototype.hasOwnProperty.call(n.shape, a))
          throw new Error(`Unrecognized key: "${String(a)}"`);
        e[a] && delete o[a];
      }
      return Ae(this, "shape", o), o;
    },
    checks: []
  });
  return We(t, i);
}
function Ja(t, e) {
  if (!ct(e))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = t._zod.def.checks;
  if (n && n.length > 0) {
    const i = t._zod.def.shape;
    for (const o of Reflect.ownKeys(e))
      if (Object.getOwnPropertyDescriptor(i, o) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const s = et(t._zod.def, {
    get shape() {
      const i = { ...t._zod.def.shape, ...e };
      return Ae(this, "shape", i), i;
    }
  });
  return We(t, s);
}
function Ya(t, e) {
  if (!ct(e))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = et(t._zod.def, {
    get shape() {
      const r = { ...t._zod.def.shape, ...e };
      return Ae(this, "shape", r), r;
    }
  });
  return We(t, n);
}
function Xa(t, e) {
  if (!e?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (t._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = et(t._zod.def, {
    get shape() {
      const r = { ...t._zod.def.shape, ...e._zod.def.shape };
      return Ae(this, "shape", r), r;
    },
    get catchall() {
      return e._zod.def.catchall;
    },
    checks: e._zod.def.checks ?? []
  });
  return We(t, n);
}
function Zr(t, e, n, r = "partial") {
  const i = e._zod.def.checks;
  if (i && i.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  const a = et(e._zod.def, {
    get shape() {
      const u = e._zod.def.shape, c = { ...u };
      if (n)
        for (const f of Reflect.ownKeys(n)) {
          if (!Object.prototype.hasOwnProperty.call(u, f))
            throw new Error(`Unrecognized key: "${String(f)}"`);
          n[f] && (c[f] = t ? new t({
            type: "optional",
            innerType: u[f]
          }) : u[f]);
        }
      else
        for (const f of Reflect.ownKeys(u))
          c[f] = t ? new t({
            type: "optional",
            innerType: u[f]
          }) : u[f];
      return Ae(this, "shape", c), c;
    },
    checks: []
  });
  return We(e, a);
}
function Ga(t, e, n) {
  const r = et(e._zod.def, {
    get shape() {
      const s = e._zod.def.shape, i = { ...s };
      if (n)
        for (const o of Reflect.ownKeys(n)) {
          if (!Object.prototype.hasOwnProperty.call(i, o))
            throw new Error(`Unrecognized key: "${String(o)}"`);
          n[o] && (i[o] = new t({
            type: "nonoptional",
            innerType: s[o]
          }));
        }
      else
        for (const o of Reflect.ownKeys(s))
          i[o] = new t({
            type: "nonoptional",
            innerType: s[o]
          });
      return Ae(this, "shape", i), i;
    }
  });
  return We(e, r);
}
function it(t, e = 0) {
  if (t.aborted === !0)
    return !0;
  for (let n = e; n < t.issues.length; n++)
    if (t.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function Qa(t, e = 0) {
  if (t.aborted === !0)
    return !0;
  for (let n = e; n < t.issues.length; n++)
    if (t.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function Ze(t, e) {
  return e.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(t), n;
  });
}
function pt(t) {
  return typeof t == "string" ? t : t?.message;
}
function Lr(t, e, n) {
  var r;
  for (let s = e; s < t.length; s++)
    (r = t[s]).schema ?? (r.schema = n);
}
function Be(t, e, n) {
  var r;
  const s = t.inst?._zod?.traits;
  s?.has("$ZodType") && (s.has("$ZodCheck") ? (r = t).schema ?? (r.schema = t.inst) : t.schema = t.inst);
  const i = t.schema !== t.inst ? t.schema?._zod.def?.error : void 0, o = t.message ? t.message : pt(t.inst?._zod.def?.error?.(t)) ?? pt(i?.(t)) ?? pt(e?.error?.(t)) ?? pt(n.customError?.(t)) ?? pt(n.localeError?.(t)) ?? "Invalid input", { inst: a, schema: u, continue: c, input: f, ...h } = t;
  return h.path ?? (h.path = []), h.message = o, e?.reportInput && (h.input = f), h;
}
function or(t) {
  return t instanceof Set ? "set" : t instanceof Map ? "map" : t instanceof File ? "file" : "unknown";
}
const ec = /[\uD800-\uDBFF]/;
function ar(t) {
  const e = t.length;
  if (!ec.test(t))
    return e;
  let n = e;
  for (let r = 0; r < e - 1; r++)
    (t.charCodeAt(r) & 64512) === 55296 && (t.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function cr(t) {
  return Array.isArray(t) ? "array" : typeof t == "string" ? "string" : "unknown";
}
function tc(t) {
  const e = typeof t;
  switch (e) {
    case "number":
      return Number.isNaN(t) ? "nan" : "number";
    case "object": {
      if (t === null)
        return "null";
      if (Array.isArray(t))
        return "array";
      const n = t;
      if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
        return n.constructor.name;
    }
  }
  return e;
}
function Tt(...t) {
  const [e, n, r] = t;
  return typeof e == "string" ? {
    message: e,
    code: "custom",
    input: n,
    inst: r
  } : { ...e };
}
function nc(t, e) {
  for (const n in e) {
    const r = Object.getOwnPropertyDescriptor(e, n);
    r.get ? Object.defineProperty(t, n, { ...r, enumerable: !1 }) : rc(t, n, r.value);
  }
}
function ft(t, e, n, r = !0) {
  return Object.defineProperty(t, e, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function Xs(t, e, n) {
  return ft(t, e, n, !1);
}
function rc(t, e, n) {
  Object.defineProperty(t, e, {
    configurable: !0,
    get() {
      return this == null ? n : ft(this, e, n.bind(this));
    },
    set(r) {
      ft(this, e, r);
    }
  });
}
function sc(t, e) {
  const n = Object.getPrototypeOf(t);
  return e in n ? void 0 : n;
}
let ln, Xe = !1;
const ic = {
  configurable: !0,
  get() {
    Xe = !0;
  }
};
function G(t, e, n) {
  const r = Object.getPrototypeOf(t._zod);
  if (e in r && ln !== t._zod) {
    ln = void 0;
    return;
  }
  ln = t._zod, Object.defineProperty(r, e, {
    configurable: !0,
    get() {
      Object.defineProperty(this, e, ic);
      const s = Xe;
      Xe = !1;
      try {
        const i = n(this);
        return Xe ? delete this[e] : Object.defineProperty(this, e, { configurable: !0, writable: !0, value: i }), Xe = Xe || s, i;
      } catch (i) {
        throw delete this[e], Xe = Xe || s, i;
      }
    },
    set(s) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, value: s });
    }
  });
}
function oc(t, e, n, r) {
  const s = sc(t, e);
  s && Object.defineProperty(s, e, {
    configurable: !0,
    get() {
      const i = { configurable: !0, writable: !0, enumerable: r, value: void 0 };
      return Object.defineProperty(this, e, i), i.value = n(this), Object.defineProperty(this, e, i), i.value;
    },
    set(i) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, enumerable: r, value: i });
    }
  });
}
const ac = "~constantCatch";
function cc(t) {
  const e = () => t;
  return e[ac] = !0, e;
}
var Br;
const dn = { value: void 0, enumerable: !1 };
let jr = "captureStackTrace" in Error ? Error : null;
function uc(t) {
  const e = jr;
  if (e) {
    const n = e.stackTraceLimit;
    if (typeof n == "number") {
      try {
        e.stackTraceLimit = 0;
      } catch {
        return jr = null, new t();
      }
      try {
        return new t();
      } finally {
        e.stackTraceLimit = n;
      }
    }
  }
  return new t();
}
function _(t, e, n, r) {
  const s = {};
  function i(l) {
    this.def = l, this.constr = h, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = s;
  const o = n, a = o && /* @__PURE__ */ new WeakSet();
  function u(l, d) {
    if (!l._zod) {
      dn.value = new i(d);
      try {
        Object.defineProperty(l, "_zod", dn);
      } finally {
        dn.value = void 0;
      }
    }
    if (l._zod.traits.has(t))
      return;
    if (l._zod.traits.add(t), e(l, d), a) {
      const y = Object.getPrototypeOf(l), b = l._zod.constr.prototype;
      let T = y;
      for (; T && T !== b; )
        T = Object.getPrototypeOf(T);
      const D = T ?? y;
      a.has(D) || (a.add(D), nc(D, o));
    }
    const g = h.prototype;
    for (const y in g)
      Object.prototype.hasOwnProperty.call(g, y) && (y in l || (l[y] = g[y].bind(l)));
  }
  const c = r?.Parent ?? Object;
  class f extends c {
  }
  Object.defineProperty(f, "name", { value: t });
  function h(l) {
    const d = r?.Parent ? uc(f) : this;
    u(d, l);
    const g = d._zod.deferred;
    if (g) {
      for (const b of g)
        b();
      d._zod.deferred = void 0;
    }
    const y = globalThis.__zod_globalConfig?.postProcessor;
    return y && y(d), d;
  }
  return Object.defineProperty(h, "init", { value: u }), Object.defineProperty(h, Symbol.hasInstance, {
    value: (l) => r?.Parent && l instanceof r.Parent ? !0 : l?._zod?.traits?.has(t)
  }), Object.defineProperty(h, "name", { value: t }), h;
}
class at extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Gs extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
}
(Br = globalThis).__zod_globalConfig ?? (Br.__zod_globalConfig = {});
const Re = globalThis.__zod_globalConfig;
function Ce(t) {
  return t && Object.assign(Re, t), Re;
}
function fc() {
  const t = this._zod;
  return t.message ?? (t.message = JSON.stringify(t.def, zn, 2)), t.message;
}
function hc(t) {
  this._zod.message = t;
}
const lc = {
  get: fc,
  set: hc,
  enumerable: !0,
  configurable: !0
}, pn = { value: void 0, enumerable: !1 }, mn = { value: void 0, enumerable: !1 }, Vr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Qs = (t, e) => {
  t.name = "$ZodError", pn.value = t._zod, Object.defineProperty(t, "_zod", pn), mn.value = e, Object.defineProperty(t, "issues", mn), pn.value = void 0, mn.value = void 0, Object.defineProperty(t, "message", lc);
  const n = Object.getPrototypeOf(t);
  Vr.has(n) || (Vr.add(n), Object.defineProperty(n, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = () => this.message;
      return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 });
    }
  }));
}, ei = _("$ZodError", Qs), ti = _("$ZodError", Qs, void 0, {
  Parent: Error
});
function dc(t, e, n) {
  return Object.prototype.hasOwnProperty.call(t, e) || (e === "__proto__" ? Object.defineProperty(t, e, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : t[e] = n()), t[e];
}
function ni(t, e = (n) => n.message) {
  const n = {}, r = [];
  for (const s of t.issues)
    s.path.length > 0 ? dc(n, s.path[0], () => []).push(e(s)) : r.push(e(s));
  return { formErrors: r, fieldErrors: n };
}
function ri(t, e = (n) => n.message) {
  const n = { _errors: [] }, r = (s, i = []) => {
    for (const o of s.issues)
      if (o.code === "invalid_union" && o.errors.length)
        o.errors.map((a) => r({ issues: a }, [...i, ...o.path]));
      else if (o.code === "invalid_key")
        r({ issues: o.issues }, [...i, ...o.path]);
      else if (o.code === "invalid_element")
        r({ issues: o.issues }, [...i, ...o.path]);
      else {
        const a = [...i, ...o.path];
        if (a.length === 0)
          n._errors.push(e(o));
        else {
          let u = n, c = 0;
          for (; c < a.length; ) {
            const f = a[c], h = c === a.length - 1;
            if (f === "_errors") {
              h && u._errors.push(e(o)), c++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(u, f) || Object.defineProperty(u, f, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            const l = u[f];
            h && l._errors.push(e(o)), u = l, c++;
          }
        }
      }
  };
  return r(t), n;
}
function Gt(t, e) {
  return { callee: e?.callee ?? t, Err: e?.Err };
}
const ur = (t) => {
  const e = (n, r, s, i) => {
    const o = s ? { ...s, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, o);
    if (a instanceof Promise)
      throw new at();
    if (a.issues.length) {
      const u = new (i?.Err ?? t)(a.issues.map((c) => Be(c, o, Ce())));
      throw Ks(u, i?.callee ?? e), u;
    }
    return a.value;
  };
  return e;
}, fr = (t) => {
  const e = async (n, r, s, i) => {
    const o = s ? { ...s, async: !0 } : { async: !0 };
    let a = n._zod.run({ value: r, issues: [] }, o);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const u = new (i?.Err ?? t)(a.issues.map((c) => Be(c, o, Ce())));
      throw Ks(u, i?.callee ?? e), u;
    }
    return a.value;
  };
  return e;
}, Qt = (t) => (e, n, r) => {
  const s = r ? { ...r, async: !1 } : { async: !1 }, i = e._zod.run({ value: n, issues: [] }, s);
  if (i instanceof Promise)
    throw new at();
  return i.issues.length ? {
    success: !1,
    error: new (t ?? ei)(i.issues.map((o) => Be(o, s, Ce())))
  } : { success: !0, data: i.value };
}, pc = /* @__PURE__ */ Qt(ti), en = (t) => async (e, n, r) => {
  const s = r ? { ...r, async: !0 } : { async: !0 };
  let i = e._zod.run({ value: n, issues: [] }, s);
  return i instanceof Promise && (i = await i), i.issues.length ? {
    success: !1,
    error: new t(i.issues.map((o) => Be(o, s, Ce())))
  } : { success: !0, data: i.value };
}, mc = /* @__PURE__ */ en(ti), gc = (t) => {
  const e = ur(t), n = (r, s, i, o) => {
    const a = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return e(r, s, a, Gt(n, o));
  };
  return n;
}, yc = (t) => {
  const e = ur(t), n = (r, s, i, o) => e(r, s, i, Gt(n, o));
  return n;
}, _c = (t) => {
  const e = fr(t), n = async (r, s, i, o) => {
    const a = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return await e(r, s, a, Gt(n, o));
  };
  return n;
}, vc = (t) => {
  const e = fr(t), n = async (r, s, i, o) => await e(r, s, i, Gt(n, o));
  return n;
}, bc = (t) => (e, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Qt(t)(e, n, s);
}, wc = (t) => (e, n, r) => Qt(t)(e, n, r), kc = (t) => async (e, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return en(t)(e, n, s);
}, Ec = (t) => async (e, n, r) => en(t)(e, n, r), Oc = /^[cC][0-9a-z]{6,}$/, Tc = /^[0-9a-z]+$/, Ac = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Cc = /^[0-9a-vA-V]{20}$/, Nc = /^[A-Za-z0-9]{27}$/, Sc = /^[a-zA-Z0-9_-]{21}$/;
function zc(t) {
  return new RegExp(`^[a-zA-Z0-9_-]{${t}}$`);
}
const xc = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Rc = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, qr = (t) => t ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ic = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, $c = "^[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Pc() {
  return new RegExp($c, "u");
}
const Uc = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Mc = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Dc = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Fc = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Zc = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, si = /^[A-Za-z0-9_-]*$/, Lc = /^https?$/, Bc = /^\+[1-9]\d{6,14}$/, ii = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function jc(t) {
  return new RegExp(`^${t}$`);
}
const Vc = /* @__PURE__ */ jc(ii);
function Rn(t) {
  const e = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof t.precision == "number" ? t.precision === -1 ? `${e}` : t.precision === 0 ? `${e}:[0-5]\\d` : `${e}:[0-5]\\d\\.\\d{${t.precision}}` : t.seconds ? `${e}:[0-5]\\d(?:\\.\\d+)?` : `${e}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function qc(t) {
  return new RegExp(`^${Rn(t)}$`);
}
function Hc(t) {
  const e = ["Z"];
  t.offset && e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${Rn({ precision: t.precision, seconds: !0 })}(?:${e.join("|")})`, r = t.local ? `${n}|${Rn({ precision: t.precision })}` : n;
  return new RegExp(`^${ii}T(?:${r})$`);
}
const Wc = (t) => {
  const e = t ? `[\\s\\S]{${t?.minimum ?? 0},${t?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${e}$`);
}, oi = /^-?\d+$/, hr = /^-?\d+(?:\.\d+)?$/, Kc = /^(?:true|false)$/i, Jc = /^null$/i, Yc = /^[^A-Z]*$/, Xc = /^[^a-z]*$/, _e = /* @__PURE__ */ _("$ZodCheck", (t, e) => {
  var n;
  t._zod ?? (t._zod = {}), t._zod.def = e, (n = t._zod).onattach ?? (n.onattach = []);
}), lr = (t) => {
  const e = t.value;
  return !Ws(e) && e.size !== void 0;
}, dr = (t) => {
  const e = t.value;
  return !Ws(e) && e.length !== void 0;
}, Ht = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, ai = /* @__PURE__ */ _("$ZodCheckLessThan", (t, e) => {
  _e.init(t, e);
  const n = Ht[typeof e.value];
  t._zod.onattach.push((r) => {
    const s = r._zod.bag, i = (e.inclusive ? s.maximum : s.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    e.value < i && (e.inclusive ? s.maximum = e.value : s.exclusiveMaximum = e.value);
  }), t._zod.check = (r) => {
    (e.inclusive ? r.value <= e.value : r.value < e.value) || r.issues.push({
      origin: Ht[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof e.value == "object" ? e.value.getTime() : e.value,
      input: r.value,
      inclusive: e.inclusive,
      inst: t,
      continue: !e.abort
    });
  };
}), ci = /* @__PURE__ */ _("$ZodCheckGreaterThan", (t, e) => {
  _e.init(t, e);
  const n = Ht[typeof e.value];
  t._zod.onattach.push((r) => {
    const s = r._zod.bag, i = (e.inclusive ? s.minimum : s.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    e.value > i && (e.inclusive ? s.minimum = e.value : s.exclusiveMinimum = e.value);
  }), t._zod.check = (r) => {
    (e.inclusive ? r.value >= e.value : r.value > e.value) || r.issues.push({
      origin: Ht[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof e.value == "object" ? e.value.getTime() : e.value,
      input: r.value,
      inclusive: e.inclusive,
      inst: t,
      continue: !e.abort
    });
  };
}), Gc = /* @__PURE__ */ _("$ZodCheckMultipleOf", (t, e) => {
  _e.init(t, e), t._zod.onattach.push((n) => {
    var r;
    (r = n._zod.bag).multipleOf ?? (r.multipleOf = e.value);
  }), t._zod.check = (n) => {
    if (typeof n.value != typeof e.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      e.value !== BigInt(0) && n.value % e.value === BigInt(0)
    ) : Za(n.value, e.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: e.value,
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
}), Qc = /* @__PURE__ */ _("$ZodCheckNumberFormat", (t, e) => {
  _e.init(t, e), e.format = e.format || "float64";
  const n = e.format?.includes("int"), r = n ? "int" : "number", [s, i] = Ha[e.format];
  t._zod.onattach.push((o) => {
    const a = o._zod.bag;
    a.format = e.format, a.minimum = s, a.maximum = i, n && (a.pattern = oi);
  }), t._zod.check = (o) => {
    const a = o.value;
    if (n) {
      if (!Number.isInteger(a)) {
        o.issues.push({
          expected: r,
          format: e.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: t
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? o.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: t,
          origin: r,
          inclusive: !0,
          continue: !e.abort
        }) : o.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: t,
          origin: r,
          inclusive: !0,
          continue: !e.abort
        });
        return;
      }
    }
    a < s && o.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: t,
      continue: !e.abort
    }), a > i && o.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: t,
      continue: !e.abort
    });
  };
}), eu = /* @__PURE__ */ _("$ZodCheckMaxSize", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = lr), t._zod.onattach.push((r) => {
    const s = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    e.maximum < s && (r._zod.bag.maximum = e.maximum);
  }), t._zod.check = (r) => {
    const s = r.value;
    s.size <= e.maximum || r.issues.push({
      origin: or(s),
      code: "too_big",
      maximum: e.maximum,
      inclusive: !0,
      input: s,
      inst: t,
      continue: !e.abort
    });
  };
}), tu = /* @__PURE__ */ _("$ZodCheckMinSize", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = lr), t._zod.onattach.push((r) => {
    const s = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    e.minimum > s && (r._zod.bag.minimum = e.minimum);
  }), t._zod.check = (r) => {
    const s = r.value;
    s.size >= e.minimum || r.issues.push({
      origin: or(s),
      code: "too_small",
      minimum: e.minimum,
      inclusive: !0,
      input: s,
      inst: t,
      continue: !e.abort
    });
  };
}), nu = /* @__PURE__ */ _("$ZodCheckSizeEquals", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = lr), t._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.minimum = e.size, s.maximum = e.size, s.size = e.size;
  }), t._zod.check = (r) => {
    const s = r.value, i = s.size;
    if (i === e.size)
      return;
    const o = i > e.size;
    r.issues.push({
      origin: or(s),
      ...o ? { code: "too_big", maximum: e.size } : { code: "too_small", minimum: e.size },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: t,
      continue: !e.abort
    });
  };
}), ru = /* @__PURE__ */ _("$ZodCheckMaxLength", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = dr), t._zod.onattach.push((r) => {
    const s = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    e.maximum < s && (r._zod.bag.maximum = e.maximum);
  }), t._zod.check = (r) => {
    const s = r.value, i = s.length;
    if ((typeof s == "string" && i > e.maximum ? ar(s) : i) <= e.maximum)
      return;
    const a = cr(s);
    r.issues.push({
      origin: a,
      code: "too_big",
      maximum: e.maximum,
      inclusive: !0,
      input: s,
      inst: t,
      continue: !e.abort
    });
  };
}), su = /* @__PURE__ */ _("$ZodCheckMinLength", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = dr), t._zod.onattach.push((r) => {
    const s = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    e.minimum > s && (r._zod.bag.minimum = e.minimum);
  }), t._zod.check = (r) => {
    const s = r.value, i = s.length;
    if ((typeof s == "string" && i >= e.minimum && i < e.minimum * 2 ? ar(s) : i) >= e.minimum)
      return;
    const a = cr(s);
    r.issues.push({
      origin: a,
      code: "too_small",
      minimum: e.minimum,
      inclusive: !0,
      input: s,
      inst: t,
      continue: !e.abort
    });
  };
}), iu = /* @__PURE__ */ _("$ZodCheckLengthEquals", (t, e) => {
  var n;
  _e.init(t, e), (n = t._zod.def).when ?? (n.when = dr), t._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.minimum = e.length, s.maximum = e.length, s.length = e.length;
  }), t._zod.check = (r) => {
    const s = r.value, i = s.length, o = typeof s == "string" && i >= e.length && i <= e.length * 2 ? ar(s) : i;
    if (o === e.length)
      return;
    const a = cr(s), u = o > e.length;
    r.issues.push({
      origin: a,
      ...u ? { code: "too_big", maximum: e.length } : { code: "too_small", minimum: e.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: t,
      continue: !e.abort
    });
  };
}), tn = /* @__PURE__ */ _("$ZodCheckStringFormat", (t, e) => {
  var n, r;
  _e.init(t, e), t._zod.onattach.push((s) => {
    const i = s._zod.bag;
    i.format = e.format, e.pattern && (i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(e.pattern));
  }), e.pattern ? (n = t._zod).check ?? (n.check = (s) => {
    e.pattern.lastIndex = 0, !e.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: e.format,
      input: s.value,
      ...e.pattern ? { pattern: e.pattern.toString() } : {},
      inst: t,
      continue: !e.abort
    });
  }) : (r = t._zod).check ?? (r.check = () => {
  });
}), ou = /* @__PURE__ */ _("$ZodCheckRegex", (t, e) => {
  tn.init(t, e), t._zod.check = (n) => {
    e.pattern.lastIndex = 0, !e.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: e.pattern.toString(),
      inst: t,
      continue: !e.abort
    });
  };
}), au = /* @__PURE__ */ _("$ZodCheckLowerCase", (t, e) => {
  e.pattern ?? (e.pattern = Yc), tn.init(t, e);
}), cu = /* @__PURE__ */ _("$ZodCheckUpperCase", (t, e) => {
  e.pattern ?? (e.pattern = Xc), tn.init(t, e);
}), uu = /* @__PURE__ */ _("$ZodCheckIncludes", (t, e) => {
  _e.init(t, e);
  const n = ut(e.includes), r = new RegExp(typeof e.position == "number" ? `^.{${e.position},}${n}` : n);
  e.pattern = r, t._zod.onattach.push((s) => {
    const i = s._zod.bag;
    i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(r);
  }), t._zod.check = (s) => {
    s.value.includes(e.includes, e.position) || s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: e.includes,
      input: s.value,
      inst: t,
      continue: !e.abort
    });
  };
}), fu = /* @__PURE__ */ _("$ZodCheckStartsWith", (t, e) => {
  _e.init(t, e);
  const n = new RegExp(`^${ut(e.prefix)}.*`);
  e.pattern ?? (e.pattern = n), t._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(n);
  }), t._zod.check = (r) => {
    r.value.startsWith(e.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: e.prefix,
      input: r.value,
      inst: t,
      continue: !e.abort
    });
  };
}), hu = /* @__PURE__ */ _("$ZodCheckEndsWith", (t, e) => {
  _e.init(t, e);
  const n = new RegExp(`.*${ut(e.suffix)}$`);
  e.pattern ?? (e.pattern = n), t._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(n);
  }), t._zod.check = (r) => {
    r.value.endsWith(e.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: e.suffix,
      input: r.value,
      inst: t,
      continue: !e.abort
    });
  };
}), lu = /* @__PURE__ */ _("$ZodCheckOverwrite", (t, e) => {
  _e.init(t, e), t._zod.check = (n) => {
    n.value = e.tx(n.value);
  };
});
class du {
  constructor(e = [], n = {}) {
    this.content = [], this.indent = 0, this.args = e, this.closed = n;
  }
  indented(e) {
    this.indent += 1, e(this), this.indent -= 1;
  }
  write(e) {
    if (typeof e == "function") {
      e(this, { execution: "sync" }), e(this, { execution: "async" });
      return;
    }
    const r = e.split(`
`).filter((o) => o), s = Math.min(...r.map((o) => o.length - o.trimStart().length)), i = r.map((o) => o.slice(s)).map((o) => " ".repeat(this.indent * 2) + o);
    for (const o of i)
      this.content.push(o);
  }
  compile() {
    const e = Function, n = this?.content ?? [""];
    return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
  }
}
const pu = {
  major: 4,
  minor: 5,
  patch: 4
}, ne = /* @__PURE__ */ _("$ZodType", (t, e) => {
  var n;
  t ?? (t = {}), t._zod.def = e, t._zod.bag = t._zod.bag || {}, t._zod.version = pu;
  const r = t._zod.def.checks, s = t._zod.traits.has("$ZodCheck") ? [t, ...r ?? []] : r?.length ? [...r] : [];
  for (const i of s)
    for (const o of i._zod.onattach)
      o(t);
  if (s.length === 0)
    (n = t._zod).deferred ?? (n.deferred = []), t._zod.deferred?.push(() => {
      t._zod.run = t._zod.parse;
    });
  else {
    const i = (a, u, c) => {
      if (a.memo)
        return a;
      let f = it(a), h;
      for (const l of u) {
        if (l._zod.def.when) {
          if (Qa(a) || !l._zod.def.when(a))
            continue;
        } else if (f)
          continue;
        const d = a.issues.length, g = l._zod.check(a);
        if (g instanceof Promise && c?.async === !1)
          throw new at();
        if (h || g instanceof Promise)
          h = (h ?? Promise.resolve()).then(async () => {
            await g, a.issues.length !== d && (Lr(a.issues, d, t), f || (f = it(a, d)));
          });
        else {
          if (a.issues.length === d)
            continue;
          Lr(a.issues, d, t), f || (f = it(a, d));
        }
      }
      return h ? h.then(() => a) : a;
    }, o = (a, u, c) => {
      if (it(a))
        return a.aborted = !0, a;
      const f = i(u, s, c);
      if (f instanceof Promise) {
        if (c.async === !1)
          throw new at();
        return f.then((h) => t._zod.parse(h, c));
      }
      return t._zod.parse(f, c);
    };
    t._zod.run = (a, u) => {
      if (u.skipChecks)
        return t._zod.parse(a, u);
      if (u.direction === "backward") {
        const f = t._zod.parse({ value: a.value, issues: [] }, { ...u, skipChecks: !0 });
        return f instanceof Promise ? f.then((h) => o(h, a, u)) : o(f, a, u);
      }
      const c = t._zod.parse(a, u);
      if (c instanceof Promise) {
        if (u.async === !1)
          throw new at();
        return c.then((f) => i(f, s, u));
      }
      return i(c, s, u);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return Xs(this, "~standard", ui(this));
  },
  set "~standard"(t) {
    ft(this, "~standard", t);
  }
}), Hr = (t) => t.success ? { value: t.data } : { issues: t.error?.issues };
function ui(t) {
  return {
    validate: (e) => {
      try {
        return Hr(pc(t, e));
      } catch {
        return mc(t, e).then(Hr);
      }
    },
    vendor: "zod",
    version: 1
  };
}
const pr = /* @__PURE__ */ _("$ZodString", (t, e) => {
  ne.init(t, e), t._zod.pattern = [...t?._zod.bag?.patterns ?? []].pop() ?? Wc(t._zod.bag), t._zod.parse = (n, r) => {
    if (e.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: t
    }), n;
  };
}), ue = /* @__PURE__ */ _("$ZodStringFormat", (t, e) => {
  tn.init(t, e), pr.init(t, e);
}), mu = /* @__PURE__ */ _("$ZodGUID", (t, e) => {
  e.pattern ?? (e.pattern = Rc), ue.init(t, e);
}), gu = /* @__PURE__ */ _("$ZodUUID", (t, e) => {
  if (e.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[e.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${e.version}"`);
    e.pattern ?? (e.pattern = qr(r));
  } else
    e.pattern ?? (e.pattern = qr());
  ue.init(t, e);
}), yu = /* @__PURE__ */ _("$ZodEmail", (t, e) => {
  e.pattern ?? (e.pattern = Ic), ue.init(t, e);
}), fi = 1, hi = 2;
function _u(t, e) {
  if (!e.normalize && e.protocol?.source === Lc.source && !/^https?:\/\//i.test(t))
    return fi;
  try {
    return new URL(t);
  } catch {
    return hi;
  }
}
const vu = /[\t\n\r]/g;
function bu(t) {
  return t.replace(vu, "");
}
function wu(t, e) {
  return e.lastIndex = 0, e.test(t.hostname);
}
function ku(t, e) {
  return e.lastIndex = 0, e.test(t.protocol.endsWith(":") ? t.protocol.slice(0, -1) : t.protocol);
}
const Eu = /* @__PURE__ */ _("$ZodURL", (t, e) => {
  ue.init(t, e), t._zod.check = (n) => {
    try {
      const r = n.value.trim(), s = _u(r, e);
      if (s === fi) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: t,
          continue: !e.abort
        });
        return;
      }
      if (s === hi) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: t,
          continue: !e.abort
        });
        return;
      }
      e.hostname && !wu(s, e.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: e.hostname.source,
        input: n.value,
        inst: t,
        continue: !e.abort
      }), e.protocol && !ku(s, e.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: e.protocol.source,
        input: n.value,
        inst: t,
        continue: !e.abort
      }), n.value = e.normalize ? s.href : bu(r);
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: t,
        continue: !e.abort
      });
    }
  };
}), Ou = /* @__PURE__ */ _("$ZodEmoji", (t, e) => {
  e.pattern ?? (e.pattern = Pc()), ue.init(t, e);
}), Tu = /* @__PURE__ */ _("$ZodNanoID", (t, e) => {
  if (e.length !== void 0 && (!Number.isInteger(e.length) || e.length < 1))
    throw new Error(`Invalid nanoid length: ${e.length}`);
  e.pattern ?? (e.pattern = e.length === void 0 ? Sc : zc(e.length)), ue.init(t, e);
}), Au = /* @__PURE__ */ _("$ZodCUID", (t, e) => {
  e.pattern ?? (e.pattern = Oc), ue.init(t, e);
}), Cu = /* @__PURE__ */ _("$ZodCUID2", (t, e) => {
  e.pattern ?? (e.pattern = Tc), ue.init(t, e);
}), Nu = /* @__PURE__ */ _("$ZodULID", (t, e) => {
  e.pattern ?? (e.pattern = Ac), ue.init(t, e);
}), Su = /* @__PURE__ */ _("$ZodXID", (t, e) => {
  e.pattern ?? (e.pattern = Cc), ue.init(t, e);
}), zu = /* @__PURE__ */ _("$ZodKSUID", (t, e) => {
  e.pattern ?? (e.pattern = Nc), ue.init(t, e);
}), xu = /* @__PURE__ */ _("$ZodISODateTime", (t, e) => {
  e.pattern ?? (e.pattern = Hc(e)), ue.init(t, e), (e.local || e.precision === -1) && (t._zod.bag.laxFormat = !0, t._zod.onattach.push((n) => {
    n._zod.bag.laxFormat = !0;
  }));
}), Ru = /* @__PURE__ */ _("$ZodISODate", (t, e) => {
  e.pattern ?? (e.pattern = Vc), ue.init(t, e);
}), Iu = /* @__PURE__ */ _("$ZodISOTime", (t, e) => {
  e.pattern ?? (e.pattern = qc(e)), ue.init(t, e);
}), $u = /* @__PURE__ */ _("$ZodISODuration", (t, e) => {
  e.pattern ?? (e.pattern = xc), ue.init(t, e);
}), Pu = /* @__PURE__ */ _("$ZodIPv4", (t, e) => {
  e.pattern ?? (e.pattern = Uc), ue.init(t, e), t._zod.bag.format = "ipv4";
}), Uu = /^[0-9a-fA-F:.]+$/;
function li(t) {
  if (!Uu.test(t))
    return !1;
  try {
    return new URL(`http://[${t}]`), !0;
  } catch {
    return !1;
  }
}
const Mu = /* @__PURE__ */ _("$ZodIPv6", (t, e) => {
  e.pattern ?? (e.pattern = Mc), ue.init(t, e), t._zod.bag.format = "ipv6", t._zod.check = (n) => {
    li(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
}), Du = /* @__PURE__ */ _("$ZodCIDRv4", (t, e) => {
  e.pattern ?? (e.pattern = Dc), ue.init(t, e);
});
function Fu(t) {
  const e = t.split("/");
  if (e.length !== 2)
    return !1;
  const [n, r] = e;
  if (!r)
    return !1;
  const s = Number(r);
  return `${s}` !== r || s < 0 || s > 128 ? !1 : li(n);
}
const Zu = /* @__PURE__ */ _("$ZodCIDRv6", (t, e) => {
  e.pattern ?? (e.pattern = Fc), ue.init(t, e), t._zod.check = (n) => {
    Fu(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
});
function di(t) {
  if (t === "")
    return !0;
  if (/\s/.test(t) || t.length % 4 !== 0)
    return !1;
  try {
    return atob(t), !0;
  } catch {
    return !1;
  }
}
const Lu = /* @__PURE__ */ _("$ZodBase64", (t, e) => {
  e.pattern ?? (e.pattern = Zc), ue.init(t, e), t._zod.bag.contentEncoding = "base64", t._zod.check = (n) => {
    di(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
});
function Bu(t) {
  if (!si.test(t))
    return !1;
  const e = t.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = e.padEnd(Math.ceil(e.length / 4) * 4, "=");
  return di(n);
}
const ju = /* @__PURE__ */ _("$ZodBase64URL", (t, e) => {
  e.pattern ?? (e.pattern = si), ue.init(t, e), t._zod.bag.contentEncoding = "base64url", t._zod.check = (n) => {
    Bu(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
}), Vu = /* @__PURE__ */ _("$ZodE164", (t, e) => {
  e.pattern ?? (e.pattern = Bc), ue.init(t, e);
});
function qu(t, e = null) {
  try {
    const n = t.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const s = JSON.parse(atob(r));
    return !("typ" in s && s?.typ !== "JWT" || !s.alg || e && (!("alg" in s) || s.alg !== e));
  } catch {
    return !1;
  }
}
const Hu = /* @__PURE__ */ _("$ZodJWT", (t, e) => {
  ue.init(t, e), t._zod.check = (n) => {
    qu(n.value, e.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: t,
      continue: !e.abort
    });
  };
}), pi = /* @__PURE__ */ _("$ZodNumber", (t, e) => {
  ne.init(t, e), t._zod.pattern = t._zod.bag.pattern ?? hr, t._zod.parse = (n, r) => {
    if (e.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const s = n.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s))
      return n;
    const i = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : String(s) : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: t,
      ...i ? { received: i } : {}
    }), n;
  };
}), Wu = /* @__PURE__ */ _("$ZodNumberFormat", (t, e) => {
  Qc.init(t, e), pi.init(t, e);
}), Ku = /* @__PURE__ */ _("$ZodBoolean", (t, e) => {
  ne.init(t, e), t._zod.pattern = Kc, t._zod.parse = (n, r) => {
    if (e.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const s = n.value;
    return typeof s == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: s,
      inst: t
    }), n;
  };
}), Ju = /* @__PURE__ */ _("$ZodNull", (t, e) => {
  ne.init(t, e), t._zod.pattern = Jc, t._zod.values = /* @__PURE__ */ new Set([null]), t._zod.parse = (n, r) => {
    const s = n.value;
    return s === null || n.issues.push({
      expected: "null",
      code: "invalid_type",
      input: s,
      inst: t
    }), n;
  };
}), Yu = /* @__PURE__ */ _("$ZodAny", (t, e) => {
  ne.init(t, e), t._zod.parse = (n) => n;
}), Xu = /* @__PURE__ */ _("$ZodUnknown", (t, e) => {
  ne.init(t, e), t._zod.parse = (n) => n;
}), Gu = /* @__PURE__ */ _("$ZodNever", (t, e) => {
  ne.init(t, e), t._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: t
  }), n);
}), Qu = /* @__PURE__ */ _("$ZodDate", (t, e) => {
  ne.init(t, e), t._zod.parse = (n, r) => {
    if (e.coerce)
      try {
        n.value = new Date(n.value);
      } catch {
      }
    const s = n.value, i = s instanceof Date;
    return i && !Number.isNaN(s.getTime()) || n.issues.push({
      expected: "date",
      code: "invalid_type",
      input: s,
      ...i ? { received: "Invalid Date" } : {},
      inst: t
    }), n;
  };
});
function Wr(t, e, n) {
  t.issues.length && e.issues.push(...Ze(n, t.issues)), e.value[n] = t.value;
}
const ef = /* @__PURE__ */ _("$ZodArray", (t, e) => {
  ne.init(t, e);
  const n = Re.memoizer;
  n?.attach(t), t._zod.parse = (r, s) => {
    const i = r.value;
    if (!Array.isArray(i))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: t
      }), r;
    r.value = n ? n.alloc(t, r, Array(i.length), s) : Array(i.length);
    const o = [];
    for (let a = 0; a < i.length; a++) {
      const u = i[a], c = e.element._zod.run({
        value: u,
        issues: []
      }, s);
      c instanceof Promise ? o.push(c.then((f) => Wr(f, r, a))) : Wr(c, r, a);
    }
    return o.length ? Promise.all(o).then(() => r) : r;
  };
});
function Wt(t, e, n, r, s, i) {
  const o = n in r, a = i === "optional";
  if (!(!o && a && s === "optional")) {
    if (t.issues.length) {
      if (s !== void 0 && a && !o)
        return;
      e.issues.push(...Ze(n, t.issues));
    }
    if (!o && s === void 0) {
      t.issues.length || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n]
      });
      return;
    }
    t.value === void 0 ? o && (e.value[n] = void 0) : e.value[n] = t.value;
  }
}
const tf = [];
function mi(t) {
  const e = Object.keys(t.shape), n = Object.getOwnPropertySymbols(t.shape), r = n.length ? n : tf, s = r.length ? [...e, ...r] : e;
  for (const o of s)
    if (!t.shape?.[o]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);
  const i = qa(t.shape);
  return {
    ...t,
    allKeys: s,
    symbolKeys: r,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(e),
    numKeys: e.length,
    optionalKeys: new Set(i)
  };
}
function gi(t, e, n, r, s, i) {
  const o = [], a = s.keySet, u = s.catchall._zod, c = u.def.type, f = u.optin, h = u.optout;
  for (const l in e) {
    if (a.has(l))
      continue;
    if (l === "__proto__") {
      c === "never" && o.push(l);
      continue;
    }
    if (c === "never") {
      o.push(l);
      continue;
    }
    const d = u.run({ value: e[l], issues: [] }, r);
    d instanceof Promise ? t.push(d.then((g) => Wt(g, n, l, e, f, h))) : Wt(d, n, l, e, f, h);
  }
  return o.length && n.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: e,
    inst: i,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), t.length ? Promise.all(t).then(() => n) : n;
}
const Kr = /* @__PURE__ */ new WeakMap(), nf = /* @__PURE__ */ _("$ZodObject", (t, e) => {
  if (ne.init(t, e), !Object.getOwnPropertyDescriptor(e, "shape")?.get) {
    const u = e.shape;
    Kr.set(e, u), Object.defineProperty(e, "shape", {
      get: () => {
        const c = { ...u };
        return Object.defineProperty(e, "shape", {
          value: c
        }), Kr.set(e, c), c;
      }
    });
  }
  const r = sr(() => mi(e));
  G(t, "propValues", (u) => {
    const c = u.def.shape, f = {};
    for (const h in c) {
      const l = c[h]._zod;
      if (l.values) {
        Object.prototype.hasOwnProperty.call(f, h) || Ae(f, h, /* @__PURE__ */ new Set());
        for (const d of l.values)
          f[h].add(d);
        l.optin !== void 0 && f[h].add(void 0);
      }
    }
    return f;
  });
  const s = qt, i = e.catchall;
  let o;
  const a = Re.memoizer;
  a?.attach(t), t._zod.parse = (u, c) => {
    o ?? (o = r.value);
    const f = u.value;
    if (!s(f))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: f,
        inst: t
      }), u;
    u.value = a ? a.alloc(t, u, {}, c) : {};
    const h = [], l = o.shape;
    for (const d of o.allKeys) {
      if (d === "__proto__")
        continue;
      const g = l[d], y = g._zod.optin, b = g._zod.optout, T = g._zod.run({ value: f[d], issues: [] }, c);
      T instanceof Promise ? h.push(T.then((D) => Wt(D, u, d, f, y, b))) : Wt(T, u, d, f, y, b);
    }
    return i ? gi(h, f, u, c, r.value, t) : h.length ? Promise.all(h).then(() => u) : u;
  };
}), rf = /* @__PURE__ */ _("$ZodObjectJIT", (t, e) => {
  nf.init(t, e);
  const n = t._zod.parse, r = sr(() => mi(e)), s = Re.memoizer, i = (d) => {
    const g = r.value, y = g.symbolKeys, b = new du(["payload", "ctx"], { shape: d, inst: t, memo: s, syms: y }), T = ($) => `shape[${$}]._zod.run({ value: input[${$}], issues: [] }, ctx)`, D = ($, C) => `
          for (let i = 0; i < ${$}.issues.length; i++) {
            const iss = ${$}.issues[i];
            iss.path = iss.path ? [${C}, ...iss.path] : [${C}];
            payload.issues.push(iss);
          }`;
    b.write("const input = payload.value;");
    const N = /* @__PURE__ */ Object.create(null);
    let I = 0;
    for (const $ of g.allKeys)
      N[$] = `key_${I++}`;
    b.write(s ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const $ of g.allKeys) {
      if ($ === "__proto__")
        continue;
      const C = N[$], k = typeof $ == "symbol" ? `syms[${y.indexOf($)}]` : Ba($), m = `${k} in input`, p = d[$], v = p?._zod?.optin, O = v !== void 0, E = p?._zod?.optout === "optional";
      if (b.write(`const ${C} = ${T(k)};`), O && E) {
        const P = v === "optional" ? `${C}_present` : `${C}.value !== undefined || ${C}_present`;
        b.write(`
        const ${C}_present = ${m};
        if (!${C}.issues.length || ${C}_present) {
          if (${C}.issues.length) {${D(C, k)}
          }

          if (${P}) {
            newResult[${k}] = ${C}.value;
          }
        }

      `);
      } else O ? b.write(`
        if (${C}.issues.length) {${D(C, k)}
        }
        
        if (${C}.value === undefined) {
          if (${m}) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${C}.value;
        }

      `) : b.write(`
        const ${C}_present = ${m};
        if (${C}.issues.length) {${D(C, k)}
        }
        if (!${C}_present && !${C}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${C}_present) {
          newResult[${k}] = ${C}.value;
        }

      `);
    }
    return b.write("payload.value = newResult;"), b.write("return payload;"), b.compile();
  };
  let o;
  const a = qt, u = !Re.jitless, f = u && Va.value, h = e.catchall;
  let l;
  t._zod.parse = (d, g) => {
    l ?? (l = r.value);
    const y = d.value;
    return a(y) ? u && f && g?.async === !1 && g.jitless !== !0 ? (o || (o = i(e.shape)), d = o(d, g), h ? gi([], y, d, g, l, t) : d) : n(d, g) : (d.issues.push({
      expected: "object",
      code: "invalid_type",
      input: y,
      inst: t
    }), d);
  };
});
function Jr(t, e, n, r) {
  for (const i of t)
    if (i.issues.length === 0)
      return e.value = i.value, e;
  const s = t.filter((i) => !it(i));
  return s.length === 1 ? (e.value = s[0].value, s[0]) : (e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: t.map((i) => i.issues.map((o) => Be(o, r, Ce())))
  }), e);
}
const sf = /* @__PURE__ */ _("$ZodUnion", (t, e) => {
  ne.init(t, e), G(t, "optin", (r) => r.def.options.some((s) => s._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((s) => s._zod.optin !== void 0) ? "optional" : void 0), G(t, "optout", (r) => r.def.options.some((s) => s._zod.optout === "optional") ? "optional" : void 0), G(t, "values", (r) => {
    if (r.def.options.every((s) => s._zod.values))
      return new Set(r.def.options.flatMap((s) => Array.from(s._zod.values)));
  }), G(t, "pattern", (r) => {
    if (r.def.options.every((s) => s._zod.pattern)) {
      const s = r.def.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${s.map((i) => ir(i.source)).join("|")})$`);
    }
  });
  const n = e.options.length === 1 ? e.options[0]._zod.run : null;
  t._zod.parse = (r, s) => {
    if (n)
      return n(r, s);
    let i = !1;
    const o = [];
    for (const a of e.options) {
      const u = a._zod.run({
        value: r.value,
        issues: []
      }, s);
      if (u instanceof Promise)
        o.push(u), i = !0;
      else {
        if (u.issues.length === 0)
          return u;
        o.push(u);
      }
    }
    return i ? Promise.all(o).then((a) => Jr(a, r, t, s)) : Jr(o, r, t, s);
  };
}), of = /* @__PURE__ */ _("$ZodIntersection", (t, e) => {
  ne.init(t, e), t._zod.parse = (n, r) => {
    const s = n.value, i = e.left._zod.run({ value: s, issues: [] }, r), o = e.right._zod.run({ value: s, issues: [] }, r);
    return i instanceof Promise || o instanceof Promise ? Promise.all([i, o]).then(([u, c]) => Yr(n, u, c)) : Yr(n, i, o);
  };
});
function In(t, e) {
  if (t === e)
    return { valid: !0, data: t };
  if (t instanceof Date && e instanceof Date && +t == +e)
    return { valid: !0, data: t };
  if (ct(t) && ct(e)) {
    const n = Object.keys(e), r = Object.keys(t).filter((i) => n.indexOf(i) !== -1), s = { ...t, ...e };
    Object.prototype.hasOwnProperty.call(s, "__proto__") && delete s.__proto__;
    for (const i of r) {
      if (i === "__proto__")
        continue;
      const o = In(t[i], e[i]);
      if (!o.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...o.mergeErrorPath]
        };
      s[i] = o.data;
    }
    return { valid: !0, data: s };
  }
  if (Array.isArray(t) && Array.isArray(e)) {
    if (t.length !== e.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < t.length; r++) {
      const s = t[r], i = e[r], o = In(s, i);
      if (!o.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...o.mergeErrorPath]
        };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Yr(t, e, n) {
  const r = /* @__PURE__ */ new Map();
  let s;
  const i = /* @__PURE__ */ new Map(), o = (c, f) => {
    let h;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      s ?? (s = c), h = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const l = String(c.path[0]);
      i.has(l) || i.set(l, c), h = [l];
    } else
      return !1;
    for (const l of h)
      r.has(l) || r.set(l, {}), r.get(l)[f] = !0;
    return !0;
  };
  for (const c of e.issues)
    o(c, "l") || t.issues.push(c);
  for (const c of n.issues)
    o(c, "r") || t.issues.push(c);
  const a = [...r].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (a.length) {
    const c = s ? a.filter((f) => s.keys.includes(f)) : [];
    c.length && t.issues.push({ ...s, keys: c });
    for (const f of a)
      !c.includes(f) && i.has(f) && t.issues.push(i.get(f));
  }
  const u = In(e.value, n.value);
  if (!u.valid) {
    if (it(t))
      return t;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`);
  }
  return t.value = u.data, t;
}
const af = /* @__PURE__ */ _("$ZodTuple", (t, e) => {
  ne.init(t, e);
  const n = e.items, r = Re.memoizer;
  r?.attach(t), t._zod.parse = (s, i) => {
    const o = s.value;
    if (!Array.isArray(o))
      return s.issues.push({
        input: o,
        inst: t,
        expected: "tuple",
        code: "invalid_type"
      }), s;
    s.value = r ? r.alloc(t, s, [], i) : [];
    const a = [], u = Xr(n, "optin"), c = Xr(n, "optout");
    if (!e.rest) {
      if (o.length < u)
        return s.issues.push({
          code: "too_small",
          minimum: u,
          inclusive: !0,
          input: o,
          inst: t,
          origin: "array"
        }), s;
      o.length > n.length && s.issues.push({
        code: "too_big",
        maximum: n.length,
        inclusive: !0,
        input: o,
        inst: t,
        origin: "array"
      });
    }
    const f = new Array(n.length);
    for (let h = 0; h < n.length; h++) {
      const l = n[h]._zod.run({ value: o[h], issues: [] }, i);
      l instanceof Promise ? a.push(l.then((d) => {
        f[h] = d;
      })) : f[h] = l;
    }
    if (e.rest) {
      let h = n.length - 1;
      const l = o.slice(n.length);
      for (const d of l) {
        h++;
        const g = e.rest._zod.run({ value: d, issues: [] }, i);
        g instanceof Promise ? a.push(g.then((y) => Gr(y, s, h))) : Gr(g, s, h);
      }
    }
    return a.length ? Promise.all(a).then(() => Qr(f, s, n, o, c)) : Qr(f, s, n, o, c);
  };
});
function Xr(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    if (!(e === "optin" ? t[n]._zod.optin !== void 0 : t[n]._zod.optout === "optional"))
      return n + 1;
  return 0;
}
function Gr(t, e, n) {
  t.issues.length && e.issues.push(...Ze(n, t.issues)), e.value[n] = t.value;
}
function Qr(t, e, n, r, s) {
  for (let i = 0; i < n.length; i++) {
    const o = t[i], a = i < r.length;
    if (!a && i >= s && n[i]._zod.optin === "optional") {
      e.value.length = i;
      break;
    }
    if (o.issues.length) {
      if (!a && i >= s) {
        e.value.length = i;
        break;
      }
      e.issues.push(...Ze(i, o.issues));
    }
    e.value[i] = o.value;
  }
  for (let i = e.value.length - 1; i >= r.length && (n[i]._zod.optout === "optional" && e.value[i] === void 0); i--)
    e.value.length = i;
  return e;
}
const cf = /* @__PURE__ */ _("$ZodRecord", (t, e) => {
  ne.init(t, e);
  const n = Re.memoizer;
  n?.attach(t), t._zod.parse = (r, s) => {
    const i = r.value;
    if (!ct(i))
      return r.issues.push({
        expected: "record",
        code: "invalid_type",
        input: i,
        inst: t
      }), r;
    const o = [], a = e.keyType._zod.values;
    if (a && !e.partial) {
      r.value = n ? n.alloc(t, r, {}, s) : {};
      const u = /* @__PURE__ */ new Set();
      for (const f of a)
        if (typeof f == "string" || typeof f == "number" || typeof f == "symbol") {
          if (u.add(typeof f == "number" ? f.toString() : f), f === "__proto__")
            continue;
          const h = e.keyType._zod.run({ value: f, issues: [] }, s);
          if (h instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (h.issues.length) {
            r.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: h.issues.map((g) => Be(g, s, Ce())),
              input: f,
              path: [f],
              inst: t
            });
            continue;
          }
          const l = h.value;
          if (l === "__proto__")
            continue;
          const d = e.valueType._zod.run({ value: i[f], issues: [] }, s);
          d instanceof Promise ? o.push(d.then((g) => {
            g.issues.length && r.issues.push(...Ze(f, g.issues)), r.value[l] = g.value;
          })) : (d.issues.length && r.issues.push(...Ze(f, d.issues)), r.value[l] = d.value);
        }
      let c;
      for (const f in i)
        if (!u.has(f))
          if (e.mode === "loose") {
            if (f === "__proto__")
              continue;
            r.value[f] = i[f];
          } else
            c = c ?? [], c.push(f);
      c && c.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: t,
        keys: c,
        continue: !0
      });
    } else {
      r.value = n ? n.alloc(t, r, {}, s) : {};
      let u;
      for (const c of Reflect.ownKeys(i)) {
        if (c === "__proto__" || !Object.prototype.propertyIsEnumerable.call(i, c))
          continue;
        let f = e.keyType._zod.run({ value: c, issues: [] }, s);
        if (f instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof c == "string" && hr.test(c) && f.issues.length) {
          const g = e.keyType._zod.run({ value: Number(c), issues: [] }, s);
          if (g instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          g.issues.length === 0 && (f = g);
        }
        if (f.issues.length) {
          e.mode === "loose" ? r.value[c] = i[c] : a ? (u = u ?? [], u.push(c)) : r.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: f.issues.map((g) => Be(g, s, Ce())),
            input: c,
            path: [c],
            inst: t
          });
          continue;
        }
        const l = f.value;
        if (l === "__proto__")
          continue;
        const d = e.valueType._zod.run({ value: i[c], issues: [] }, s);
        d instanceof Promise ? o.push(d.then((g) => {
          g.issues.length && r.issues.push(...Ze(c, g.issues)), r.value[l] = g.value;
        })) : (d.issues.length && r.issues.push(...Ze(c, d.issues)), r.value[l] = d.value);
      }
      u && u.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: t,
        keys: u,
        continue: !0
      });
    }
    return o.length ? Promise.all(o).then(() => r) : r;
  };
}), uf = /* @__PURE__ */ _("$ZodMap", (t, e) => {
  ne.init(t, e);
  const n = Re.memoizer;
  n?.attach(t), t._zod.parse = (r, s) => {
    const i = r.value;
    if (!(i instanceof Map))
      return r.issues.push({
        expected: "map",
        code: "invalid_type",
        input: i,
        inst: t
      }), r;
    const o = [];
    r.value = n ? n.alloc(t, r, /* @__PURE__ */ new Map(), s) : /* @__PURE__ */ new Map();
    for (const [a, u] of i) {
      const c = e.keyType._zod.run({ value: a, issues: [] }, s), f = e.valueType._zod.run({ value: u, issues: [] }, s);
      c instanceof Promise || f instanceof Promise ? o.push(Promise.all([c, f]).then(([h, l]) => {
        es(h, l, r, a, i, t, s);
      })) : es(c, f, r, a, i, t, s);
    }
    return o.length ? Promise.all(o).then(() => r) : r;
  };
});
function es(t, e, n, r, s, i, o) {
  t.issues.length && (xn.has(typeof r) ? n.issues.push(...Ze(r, t.issues)) : n.issues.push({
    code: "invalid_key",
    origin: "map",
    input: s,
    inst: i,
    issues: t.issues.map((a) => Be(a, o, Ce()))
  })), e.issues.length && (xn.has(typeof r) ? n.issues.push(...Ze(r, e.issues)) : n.issues.push({
    origin: "map",
    code: "invalid_element",
    input: s,
    inst: i,
    key: r,
    issues: e.issues.map((a) => Be(a, o, Ce()))
  })), n.value.set(t.value, e.value);
}
const ff = /* @__PURE__ */ _("$ZodEnum", (t, e) => {
  ne.init(t, e);
  const n = Hs(e.entries), r = new Set(n);
  t._zod.values = r;
  const s = n.filter((i) => xn.has(typeof i));
  t._zod.pattern = new RegExp(s.length ? `^(${s.map((i) => ut(i.toString())).join("|")})$` : "^[^\\s\\S]$"), t._zod.parse = (i, o) => {
    const a = i.value;
    return r.has(a) || i.issues.push({
      code: "invalid_value",
      values: n,
      input: a,
      inst: t
    }), i;
  };
}), hf = /* @__PURE__ */ _("$ZodLiteral", (t, e) => {
  ne.init(t, e);
  const n = new Set(e.values);
  t._zod.values = n, t._zod.pattern = new RegExp(e.values.length ? `^(${e.values.map((r) => typeof r == "string" ? ut(r) : r ? ut(r.toString()) : String(r)).join("|")})$` : "^[^\\s\\S]$"), t._zod.parse = (r, s) => {
    const i = r.value;
    return n.has(i) || r.issues.push({
      code: "invalid_value",
      values: e.values,
      input: i,
      inst: t
    }), r;
  };
}), lf = /* @__PURE__ */ _("$ZodTransform", (t, e) => {
  ne.init(t, e), t._zod.optin = "optional", Re.memoizer?.guard(t), t._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Gs(t.constructor.name);
    const s = e.transform(n.value, n);
    if (r.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((o) => (n.value = o, n));
    if (s instanceof Promise)
      throw new at();
    return n.value = s, n;
  };
});
function ts(t, e) {
  return t.value = e.issues.length ? void 0 : e.value, t;
}
const yi = /* @__PURE__ */ _("$ZodOptional", (t, e) => {
  ne.init(t, e), G(t, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), t._zod.optout = "optional", G(t, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), G(t, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${ir(r.source)})?$`) : void 0;
  }), t._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (e.innerType._zod.optin !== "defaulted")
        return n;
      const s = e.innerType._zod.run({ value: n.value, issues: [] }, r);
      return s instanceof Promise ? s.then((i) => ts(n, i)) : ts(n, s);
    }
    return e.innerType._zod.run(n, r);
  };
}), df = /* @__PURE__ */ _("$ZodExactOptional", (t, e) => {
  yi.init(t, e), G(t, "values", (n) => n.def.innerType._zod.values), G(t, "pattern", (n) => n.def.innerType._zod.pattern), t._zod.parse = (n, r) => e.innerType._zod.run(n, r);
}), pf = /* @__PURE__ */ _("$ZodNullable", (t, e) => {
  ne.init(t, e), G(t, "optin", (n) => n.def.innerType._zod.optin), G(t, "optout", (n) => n.def.innerType._zod.optout), G(t, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${ir(r.source)}|null)$`) : void 0;
  }), G(t, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), t._zod.parse = (n, r) => n.value === null ? n : e.innerType._zod.run(n, r);
}), mf = /* @__PURE__ */ _("$ZodDefault", (t, e) => {
  ne.init(t, e), t._zod.optin = "defaulted", G(t, "values", (n) => n.def.innerType._zod.values), t._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return e.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = e.defaultValue, n;
    const s = e.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then((i) => ns(i, e)) : ns(s, e);
  };
});
function ns(t, e) {
  return t.value === void 0 && (t.value = e.defaultValue), t;
}
const gf = /* @__PURE__ */ _("$ZodPrefault", (t, e) => {
  ne.init(t, e), t._zod.optin = "defaulted", G(t, "values", (n) => n.def.innerType._zod.values), t._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = e.defaultValue), e.innerType._zod.run(n, r));
}), yf = /* @__PURE__ */ _("$ZodNonOptional", (t, e) => {
  ne.init(t, e), G(t, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((s) => s !== void 0)) : void 0;
  }), t._zod.parse = (n, r) => {
    const s = e.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then((i) => rs(i, t)) : rs(s, t);
  };
});
function rs(t, e) {
  return !t.issues.length && t.value === void 0 && t.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: t.value,
    inst: e
  }), t;
}
function ss(t, e, n, r) {
  return e.issues.length ? (t.value = n.catchValue({
    ...e,
    value: t.value,
    error: {
      issues: e.issues.map((s) => Be(s, r, Ce()))
    },
    input: t.value
  }), t) : (t.value = e.value, e.memo && (t.memo = !0), t);
}
const _f = /* @__PURE__ */ _("$ZodCatch", (t, e) => {
  ne.init(t, e), G(t, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), G(t, "optout", (n) => n.def.innerType._zod.optout), G(t, "values", (n) => n.def.innerType._zod.values), t._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return e.innerType._zod.run(n, r);
    const s = e.innerType._zod.run({ value: n.value, issues: [] }, r);
    return s instanceof Promise ? s.then((i) => ss(n, i, e, r)) : ss(n, s, e, r);
  };
}), _i = /* @__PURE__ */ _("$ZodPipe", (t, e) => {
  ne.init(t, e), G(t, "values", (n) => n.def.in._zod.values), G(t, "optin", (n) => n.def.in._zod.optin), G(t, "optout", (n) => n.def.out._zod.optout), G(t, "propValues", (n) => n.def.in._zod.propValues), t._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const i = e.out._zod.run(n, r);
      return i instanceof Promise ? i.then((o) => xt(o, e.in, r)) : xt(i, e.in, r);
    }
    const s = e.in._zod.run(n, r);
    return s instanceof Promise ? s.then((i) => xt(i, e.out, r)) : xt(s, e.out, r);
  };
});
function xt(t, e, n) {
  return t.issues.some((r) => r.code !== "unrecognized_keys") ? (t.aborted = !0, t) : e._zod.run({ value: t.value, issues: t.issues }, n);
}
const vf = /* @__PURE__ */ _("$ZodPreprocess", (t, e) => {
  _i.init(t, e);
}), bf = /* @__PURE__ */ _("$ZodReadonly", (t, e) => {
  ne.init(t, e), G(t, "propValues", (n) => n.def.innerType._zod.propValues), G(t, "values", (n) => n.def.innerType._zod.values), G(t, "optin", (n) => n.def.innerType?._zod?.optin), G(t, "optout", (n) => n.def.innerType?._zod?.optout), t._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return e.innerType._zod.run(n, r);
    const s = e.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then(is) : is(s);
  };
});
function is(t) {
  return t.memo || (t.value = Object.freeze(t.value)), t;
}
const wf = /* @__PURE__ */ _("$ZodLazy", (t, e) => {
  ne.init(t, e), La(t._zod, "innerType", () => {
    const n = e;
    return n._cachedInner || (n._cachedInner = e.getter()), n._cachedInner;
  }), G(t, "pattern", (n) => n.innerType?._zod?.pattern), G(t, "propValues", (n) => n.innerType?._zod?.propValues), G(t, "optin", (n) => n.innerType?._zod?.optin ?? void 0), G(t, "optout", (n) => n.innerType?._zod?.optout ?? void 0), t._zod.parse = (n, r) => t._zod.innerType._zod.run(n, r);
}), kf = /* @__PURE__ */ _("$ZodCustom", (t, e) => {
  _e.init(t, e), ne.init(t, e), t._zod.parse = (n, r) => n, t._zod.check = (n) => {
    const r = n.value, s = e.fn(r);
    if (s instanceof Promise)
      return s.then((i) => os(i, n, r, t));
    os(s, n, r, t);
  };
});
function os(t, e, n, r) {
  if (!t) {
    const s = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (s.params = r._zod.def.params), e.issues.push(Tt(s));
  }
}
class Ef extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const $n = "~memo", as = [];
function gn(t) {
  return t.map((e) => e.path ? { ...e, path: e.path.slice() } : { ...e });
}
const cs = /* @__PURE__ */ new WeakMap();
function vi(t, e) {
  const n = cs.get(t);
  if (n !== void 0)
    return n;
  if (e.has(t))
    return !0;
  e.add(t);
  let r = !1;
  const s = (a) => {
    !r && a?._zod && vi(a, e) && (r = !0);
  }, i = t._zod.def;
  switch (i.type) {
    case "object": {
      for (const a of Reflect.ownKeys(i.shape))
        s(i.shape[a]);
      s(i.catchall);
      break;
    }
    case "array":
      s(i.element);
      break;
    case "tuple":
      for (const a of i.items)
        s(a);
      s(i.rest);
      break;
    case "record":
    case "map":
      s(i.keyType), s(i.valueType);
      break;
    case "set":
      s(i.valueType);
      break;
    case "union":
      for (const a of i.options)
        s(a);
      break;
    case "intersection":
      s(i.left), s(i.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      s(i.innerType);
      break;
    case "pipe":
      s(i.in), s(i.out);
      break;
    case "function":
      s(i.input), s(i.output);
      break;
    // reading `_zod.innerType` resolves the getter once and caches it
    case "lazy":
      s(t._zod.innerType);
      break;
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const a in i) {
        const u = Object.getOwnPropertyDescriptor(i, a);
        if (!u || u.get)
          continue;
        const c = u.value;
        if (!(!c || typeof c != "object")) {
          if (c._zod)
            s(c);
          else if (Array.isArray(c))
            for (const f of c)
              s(f);
        }
      }
  }
  return e.delete(t), cs.set(t, r), r;
}
function Of(t, e) {
  let n = t.buckets.get(e);
  return n || (n = /* @__PURE__ */ new Map(), t.buckets.set(e, n)), n;
}
let Rt;
const It = [], Tf = {
  alloc(t, e, n) {
    const r = Rt;
    if (!r)
      return n;
    Rt = void 0;
    const s = { value: n, issues: null };
    return r.set(e.value, s), It.push(s), n;
  },
  guard(t) {
    var e;
    (e = t._zod).deferred ?? (e.deferred = []), t._zod.deferred.push(() => {
      const n = t._zod.parse, r = (s, i) => {
        if (i.direction !== "backward" && Af(i, s.value))
          throw new Ef();
        return n(s, i);
      };
      t._zod.parse = r, t._zod.run === n && (t._zod.run = r);
    });
  },
  attach(t) {
    var e;
    let n, r, s;
    (e = t._zod).deferred ?? (e.deferred = []), t._zod.deferred.push(() => {
      const i = t._zod.parse, o = (a, u) => {
        if (n === void 0 && (n = vi(t, /* @__PURE__ */ new Set()), !n))
          return t._zod.parse = i, t._zod.run === o && (t._zod.run = i), i(a, u);
        const c = a.value;
        if (c === null || typeof c != "object")
          return i(a, u);
        let f = u[$n];
        f || (f = { buckets: /* @__PURE__ */ new Map(), backEdges: void 0 }, u[$n] = f);
        let h;
        r === u ? h = s : (h = Of(f, t), r = u, s = h);
        const l = h.get(c);
        if (l)
          return a.value = l.value, l.issues ? l.issues.length && a.issues.push(...gn(l.issues)) : (a.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new Set()), f.backEdges.add(l.value)), a;
        Rt = h;
        const d = It.length, g = i(a, u);
        Rt = void 0;
        const y = It.length > d ? It.pop() : void 0;
        return g instanceof Promise ? g.then((b) => (y && (y.issues = b.issues.length ? gn(b.issues) : as), b)) : (y && (y.issues = g.issues.length ? gn(g.issues) : as), g);
      };
      t._zod.parse = o, t._zod.run === i && (t._zod.run = o);
    });
  }
};
function bi() {
  return Tf;
}
function Af(t, e) {
  const n = t[$n]?.backEdges;
  return n !== void 0 && e !== null && typeof e == "object" && n.has(e);
}
const Cf = () => {
  const t = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function e(i) {
    return t[i] ?? null;
  }
  const n = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    credit_card: "credit card number",
    jwt: "JWT",
    template_literal: "input"
  }, r = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function s(i, o) {
    return i === "number" && typeof o == "number" && !Number.isFinite(o) ? String(o) : r[i] ?? i;
  }
  return (i) => {
    switch (i.code) {
      case "invalid_type": {
        const o = s(i.expected), a = tc(i.input), u = s(a, i.input);
        return `Invalid input: expected ${o}, received ${u}`;
      }
      case "invalid_value":
        return i.values.length === 1 ? `Invalid input: expected ${Ys(i.values[0])}` : `Invalid option: expected one of ${Dr(i.values, "|")}`;
      case "too_big": {
        const o = i.exact ? "exactly " : i.inclusive ? "<=" : "<", a = e(i.origin);
        return a ? `Too big: expected ${i.origin ?? "value"} to have ${o}${i.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${i.origin ?? "value"} to be ${o}${i.maximum.toString()}`;
      }
      case "too_small": {
        const o = i.exact ? "exactly " : i.inclusive ? ">=" : ">", a = e(i.origin);
        return a ? `Too small: expected ${i.origin} to have ${o}${i.minimum.toString()} ${a.unit}` : `Too small: expected ${i.origin} to be ${o}${i.minimum.toString()}`;
      }
      case "invalid_format": {
        const o = i;
        return o.format === "starts_with" ? `Invalid string: must start with "${o.prefix}"` : o.format === "ends_with" ? `Invalid string: must end with "${o.suffix}"` : o.format === "includes" ? `Invalid string: must include "${o.includes}"` : o.format === "regex" ? `Invalid string: must match pattern ${o.pattern}` : `Invalid ${n[o.format] ?? i.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${i.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${Dr(i.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${i.origin}`;
      case "invalid_union":
        return i.options && Array.isArray(i.options) && i.options.length > 0 ? `Invalid discriminator value. Expected ${i.options.map((a) => `'${a}'`).join(" | ")}` : i.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${i.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Nf() {
  return {
    localeError: Cf()
  };
}
var us;
class Sf {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(e, ...n) {
    const r = n[0];
    return this._map.set(e, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, e), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(e) {
    const n = this._map.get(e);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(e), this;
  }
  get(e) {
    const n = e._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      delete r.id;
      const s = { ...r, ...this._map.get(e) };
      return Object.keys(s).length ? s : void 0;
    }
    return this._map.get(e);
  }
  has(e) {
    return this._map.has(e);
  }
}
function wi() {
  return new Sf();
}
(us = globalThis).__zod_globalRegistry ?? (us.__zod_globalRegistry = wi());
const ot = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function zf(t, e) {
  return new t({
    type: "string",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function xf(t, e) {
  return new t({
    type: "string",
    coerce: !0,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Rf(t, e) {
  return new t({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function If(t, e) {
  return new t({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function $f(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Pf(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Uf(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Mf(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Df(t, e) {
  return new t({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Ff(t, e) {
  return new t({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Zf(t, e) {
  return new t({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Lf(t, e) {
  return new t({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Bf(t, e) {
  return new t({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function jf(t, e) {
  return new t({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Vf(t, e) {
  return new t({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function qf(t, e) {
  return new t({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Hf(t, e) {
  return new t({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Wf(t, e) {
  return new t({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Kf(t, e) {
  return new t({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Jf(t, e) {
  return new t({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Yf(t, e) {
  return new t({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Xf(t, e) {
  return new t({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Gf(t, e) {
  return new t({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Qf(t, e) {
  return new t({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function eh(t, e) {
  return new t({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function th(t, e) {
  return new t({
    type: "string",
    format: "date",
    check: "string_format",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function nh(t, e) {
  return new t({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function rh(t, e) {
  return new t({
    type: "string",
    format: "duration",
    check: "string_format",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function sh(t, e) {
  return new t({
    type: "number",
    checks: [],
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ih(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function oh(t, e) {
  return new t({
    type: "boolean",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ah(t, e) {
  return new t({
    type: "null",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ch(t) {
  return new t({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function uh(t) {
  return new t({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function fh(t, e) {
  return new t({
    type: "never",
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function hh(t, e) {
  return new t({
    type: "date",
    coerce: !0,
    ...R(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Pn(t, e) {
  return new ai({
    check: "less_than",
    ...R(e),
    value: t,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function wt(t, e) {
  return new ai({
    check: "less_than",
    ...R(e),
    value: t,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Un(t, e) {
  return new ci({
    check: "greater_than",
    ...R(e),
    value: t,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function kt(t, e) {
  return new ci({
    check: "greater_than",
    ...R(e),
    value: t,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Mn(t, e) {
  return new Gc({
    check: "multiple_of",
    ...R(e),
    value: t
  });
}
// @__NO_SIDE_EFFECTS__
function ki(t, e) {
  return new eu({
    check: "max_size",
    ...R(e),
    maximum: t
  });
}
// @__NO_SIDE_EFFECTS__
function Dn(t, e) {
  return new tu({
    check: "min_size",
    ...R(e),
    minimum: t
  });
}
// @__NO_SIDE_EFFECTS__
function Ei(t, e) {
  return new nu({
    check: "size_equals",
    ...R(e),
    size: t
  });
}
// @__NO_SIDE_EFFECTS__
function mr(t, e) {
  return new ru({
    check: "max_length",
    ...R(e),
    maximum: t
  });
}
// @__NO_SIDE_EFFECTS__
function At(t, e) {
  return new su({
    check: "min_length",
    ...R(e),
    minimum: t
  });
}
// @__NO_SIDE_EFFECTS__
function gr(t, e) {
  return new iu({
    check: "length_equals",
    ...R(e),
    length: t
  });
}
// @__NO_SIDE_EFFECTS__
function Oi(t, e) {
  return new ou({
    check: "string_format",
    format: "regex",
    ...R(e),
    pattern: t
  });
}
// @__NO_SIDE_EFFECTS__
function Ti(t) {
  return new au({
    check: "string_format",
    format: "lowercase",
    ...R(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ai(t) {
  return new cu({
    check: "string_format",
    format: "uppercase",
    ...R(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ci(t, e) {
  return new uu({
    check: "string_format",
    format: "includes",
    ...R(e),
    includes: t
  });
}
// @__NO_SIDE_EFFECTS__
function Ni(t, e) {
  return new fu({
    check: "string_format",
    format: "starts_with",
    ...R(e),
    prefix: t
  });
}
// @__NO_SIDE_EFFECTS__
function Si(t, e) {
  return new hu({
    check: "string_format",
    format: "ends_with",
    ...R(e),
    suffix: t
  });
}
// @__NO_SIDE_EFFECTS__
function st(t) {
  return new lu({
    check: "overwrite",
    tx: t
  });
}
// @__NO_SIDE_EFFECTS__
function zi(t) {
  return /* @__PURE__ */ st((e) => e.normalize(t));
}
// @__NO_SIDE_EFFECTS__
function xi() {
  return /* @__PURE__ */ st((t) => t.trim());
}
// @__NO_SIDE_EFFECTS__
function Ri() {
  return /* @__PURE__ */ st((t) => t.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ii() {
  return /* @__PURE__ */ st((t) => t.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function $i() {
  return /* @__PURE__ */ st((t) => ja(t));
}
// @__NO_SIDE_EFFECTS__
function lh(t, e, n) {
  return new t({
    type: "array",
    element: e,
    // get element() {
    //   return element;
    // },
    ...R(n)
  });
}
// @__NO_SIDE_EFFECTS__
function dh(t, e, n) {
  const r = R(n);
  return r.abort ?? (r.abort = !0), new t({
    type: "custom",
    check: "custom",
    fn: e,
    ...r
  });
}
// @__NO_SIDE_EFFECTS__
function ph(t, e, n) {
  return new t({
    type: "custom",
    check: "custom",
    fn: e,
    ...R(n)
  });
}
// @__NO_SIDE_EFFECTS__
function mh(t, e) {
  const n = /* @__PURE__ */ gh((r) => (r.addIssue = (s) => {
    if (typeof s == "string")
      r.issues.push(Tt(s, r.value, n._zod.def));
    else {
      const i = s;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = r.value), i.inst ?? (i.inst = n), i.continue ?? (i.continue = !n._zod.def.abort), r.issues.push(Tt(i));
    }
  }, t(r.value, r)), e);
  return n;
}
// @__NO_SIDE_EFFECTS__
function gh(t, e) {
  const n = new _e({
    check: "custom",
    ...R(e)
  });
  return n._zod.check = t, n;
}
function Et(t, ...e) {
  for (const n of e)
    for (const r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && Ae(t, r, n[r]);
  return t;
}
function Pi(t) {
  let e = t?.target ?? "draft-2020-12";
  return e === "draft-4" && (e = "draft-04"), e === "draft-7" && (e = "draft-07"), {
    processors: t.processors ?? {},
    metadataRegistry: t?.metadata ?? ot,
    target: e,
    unrepresentable: t?.unrepresentable ?? "throw",
    override: t?.override ?? (() => {
    }),
    io: t?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: t?.cycles ?? "ref",
    reused: t?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: t?.external ?? void 0
  };
}
function je(t, e, n, r, s) {
  const i = typeof e.unrepresentable == "function" ? e.unrepresentable({ zodSchema: t, path: r.path, message: s }) : e.unrepresentable;
  if (i === "any")
    return !1;
  if (i === void 0 || i === "throw")
    throw new Error(s);
  return Object.assign(n, i), !0;
}
function he(t, e, n = { path: [], schemaPath: [] }) {
  var r;
  const s = t._zod.def, i = e.seen.get(t);
  if (i)
    return i.count++, n.schemaPath.includes(t) && (i.cycle = n.path), i.schema;
  const o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  e.seen.set(t, o), e.sharedDefsExtractedFor = void 0, e.sharedEmitDoneFor = void 0;
  const a = t._zod.toJSONSchema?.();
  if (a)
    o.schema = a;
  else {
    const f = {
      ...n,
      schemaPath: [...n.schemaPath, t],
      path: n.path
    };
    if (t._zod.processJSONSchema)
      t._zod.processJSONSchema(e, o.schema, f);
    else {
      const l = o.schema, d = e.processors[s.type];
      if (!d)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
      d(t, e, l, f);
    }
    const h = t._zod.parent;
    h && (o.ref || (o.ref = h), he(h, e, f), e.seen.get(h).isParent = !0);
  }
  const u = e.metadataRegistry.get(t);
  return u && Et(o.schema, u), e.io === "input" && we(t) && (delete o.schema.examples, delete o.schema.default), e.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, e.seen.get(t).schema;
}
function fs(t) {
  return t.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Ui(t, e) {
  const n = t.seen.get(e);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (t.external && t.sharedDefsExtractedFor === t.external)
    return;
  const r = /* @__PURE__ */ new Map();
  for (const o of t.seen.entries()) {
    const a = t.metadataRegistry.get(o[0])?.id;
    if (a) {
      const u = r.get(a);
      if (u && u !== o[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, o[0]);
    }
  }
  const s = (o) => {
    const a = t.target === "draft-2020-12" ? "$defs" : "definitions";
    if (t.external) {
      const h = t.external.registry.get(o[0])?.id, l = t.external.uri ?? ((g) => g);
      if (h)
        return { ref: l(h) };
      const d = o[1].defId ?? o[1].schema.id ?? `schema${t.counter++}`;
      return o[1].defId = d, { defId: d, ref: `${l("__shared")}#/${a}/${fs(d)}` };
    }
    const u = "#", c = `${u}/${a}/`;
    if (o[1] === n && !o[1].schema.id)
      return { ref: u };
    const f = o[1].schema.id ?? `__schema${t.counter++}`;
    return { defId: f, ref: c + fs(f) };
  }, i = (o) => {
    if (o[1].schema.$ref)
      return;
    const a = o[1], { ref: u, defId: c } = s(o);
    a.def = { ...a.schema }, c && (a.defId = c);
    const f = a.schema;
    for (const h in f)
      delete f[h];
    f.$ref = u;
  };
  if (t.cycles === "throw")
    for (const o of t.seen.entries()) {
      const a = o[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const o of t.seen.entries()) {
    const a = o[1];
    if (e === o[0]) {
      i(o);
      continue;
    }
    if (t.external) {
      const c = t.external.registry.get(o[0])?.id;
      if (e !== o[0] && c) {
        i(o);
        continue;
      }
    }
    if (t.metadataRegistry.get(o[0])?.id) {
      i(o);
      continue;
    }
    if (a.cycle) {
      i(o);
      continue;
    }
    if (a.count > 1 && t.reused === "ref") {
      i(o);
      continue;
    }
  }
  t.external && (t.sharedDefsExtractedFor = t.external);
}
function Mi(t) {
  const e = t.anyOf;
  if (!Array.isArray(e) || e.length === 0 || t.type !== void 0)
    return;
  const n = [];
  for (const r of e) {
    if (!r || typeof r != "object")
      return;
    Mi(r);
    const s = Object.keys(r);
    if (s.length !== 1 || s[0] !== "type")
      return;
    const i = r.type;
    for (const o of Array.isArray(i) ? i : [i]) {
      if (typeof o != "string")
        return;
      n.includes(o) || n.push(o);
    }
  }
  delete t.anyOf, t.type = n.length === 1 ? n[0] : n;
}
const Di = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), hs = ["oneOf", "anyOf"];
function ls(t) {
  const e = t.additionalProperties;
  return e === void 0 || e === !1 || typeof e != "object" || e === null ? null : Object.keys(e).length ? e : null;
}
function Fn(t) {
  const e = [];
  for (const i of t) {
    if (typeof i != "object" || i.type !== "object")
      return null;
    for (const o in i)
      if (!Di.has(o))
        return null;
    e.push(i);
  }
  const n = {}, r = /* @__PURE__ */ new Set();
  for (const i of e) {
    for (const o in i.properties) {
      if (Object.prototype.hasOwnProperty.call(n, o))
        continue;
      const a = [];
      for (const c of e) {
        const f = c.properties?.[o] ?? ls(c);
        f != null && (a.some((h) => JSON.stringify(h) === JSON.stringify(f)) || a.push(f));
      }
      const u = a.length === 1 ? a[0] : Fn(a) ?? { allOf: a };
      Ae(n, o, u);
    }
    for (const o of i.required ?? [])
      r.add(o);
  }
  const s = { type: "object", properties: n };
  if (r.size && (s.required = [...r]), e.every((i) => i.additionalProperties === !1))
    s.additionalProperties = !1;
  else {
    const i = [];
    for (const o of e) {
      const a = ls(o);
      a && !i.some((u) => JSON.stringify(u) === JSON.stringify(a)) && i.push(a);
    }
    i.length === 1 ? s.additionalProperties = i[0] : i.length > 1 && (s.additionalProperties = { allOf: i });
  }
  return s;
}
function yh(t) {
  const e = t.allOf;
  if (!Array.isArray(e) || e.length < 2)
    return;
  for (const s of Di)
    if (s in t)
      return;
  const n = e.filter((s) => hs.some((i) => Array.isArray(s[i])));
  let r = null;
  if (!n.length)
    r = Fn(e);
  else {
    const s = n[0], i = hs.find((u) => Array.isArray(s[u]));
    if (Object.keys(s).length !== 1)
      return;
    const o = e.filter((u) => u !== s), a = s[i].map((u) => Fn([...o, u]));
    if (a.some((u) => !u))
      return;
    r = { [i]: a };
  }
  r && (delete t.allOf, Et(t, r));
}
function Fi(t, e) {
  const n = t.seen.get(e);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (a) => {
    const u = t.seen.get(a);
    if (u.ref === null)
      return;
    const c = u.def ?? u.schema, f = { ...c }, h = u.ref;
    if (u.ref = null, h) {
      r(h);
      const d = t.seen.get(h), g = d.schema;
      if (g.$ref && (t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(g)) : Et(c, g), Et(c, f), a._zod.parent === h)
        for (const b in c)
          b === "$ref" || b === "allOf" || b in f || delete c[b];
      if (g.$ref && d.def)
        for (const b in c)
          b === "$ref" || b === "allOf" || b in d.def && JSON.stringify(c[b]) === JSON.stringify(d.def[b]) && delete c[b];
    }
    const l = a._zod.parent;
    if (l && l !== h) {
      r(l);
      const d = t.seen.get(l);
      if (d?.schema.$ref && (c.$ref = d.schema.$ref, d.def))
        for (const g in c)
          g === "$ref" || g === "allOf" || g in d.def && JSON.stringify(c[g]) === JSON.stringify(d.def[g]) && delete c[g];
    }
    t.override({
      zodSchema: a,
      jsonSchema: c,
      path: u.path ?? []
    });
  };
  if (!t.external || t.sharedEmitDoneFor !== t.external) {
    for (const a of [...t.seen.entries()].reverse())
      r(a[0]);
    if (t.target !== "openapi-3.0")
      for (const a of t.seen.entries())
        Mi(a[1].def ?? a[1].schema);
    for (const a of t.deferred)
      a();
    if (t.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const u of t.seen.values())
        for (const c of [u.schema, u.def]) {
          const f = c?.allOf;
          if (!Array.isArray(f))
            continue;
          const h = a.get(f);
          h ? h.push(c) : a.set(f, [c]);
        }
      for (const u of t.intersections)
        for (const c of a.get(u) ?? [])
          yh(c);
    }
  }
  const s = {};
  if (t.target === "draft-2020-12" ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : t.target === "draft-07" ? s.$schema = "http://json-schema.org/draft-07/schema#" : t.target === "draft-04" ? s.$schema = "http://json-schema.org/draft-04/schema#" : t.target, t.external?.uri) {
    const a = t.external.registry.get(e)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    s.$id = t.external.uri(a);
  }
  Et(s, n.defId ? n.schema : n.def ?? n.schema);
  const i = t.metadataRegistry.get(e)?.id;
  i !== void 0 && s.id === i && delete s.id;
  const o = t.external?.defs ?? {};
  if (!t.external || t.sharedEmitDoneFor !== t.external)
    for (const a of t.seen.entries()) {
      const u = a[1];
      u.def && u.defId && (u.def.id === u.defId && delete u.def.id, Ae(o, u.defId, u.def));
    }
  t.external && (t.sharedEmitDoneFor = t.external), t.external || Object.keys(o).length > 0 && (t.target === "draft-2020-12" ? s.$defs = o : s.definitions = o);
  try {
    const a = JSON.parse(JSON.stringify(s));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...e["~standard"],
        jsonSchema: {
          input: Kt(e, "input", t.processors),
          output: Kt(e, "output", t.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function we(t, e) {
  const n = e ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(t))
    return !1;
  n.seen.add(t);
  const r = t._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return we(r.element, n);
  if (r.type === "set")
    return we(r.valueType, n);
  if (r.type === "lazy")
    return we(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return we(r.innerType, n);
  if (r.type === "intersection")
    return we(r.left, n) || we(r.right, n);
  if (r.type === "record" || r.type === "map")
    return we(r.keyType, n) || we(r.valueType, n);
  if (r.type === "pipe")
    return t._zod.traits.has("$ZodCodec") ? !0 : we(r.in, n) || we(r.out, n);
  if (r.type === "object") {
    for (const s in r.shape)
      if (we(r.shape[s], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const s of r.options)
      if (we(s, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const s of r.items)
      if (we(s, n))
        return !0;
    return !!(r.rest && we(r.rest, n));
  }
  return !1;
}
const _h = (t, e = {}) => (n) => {
  const r = Pi({ ...n, processors: e });
  return he(t, r), Ui(r, t), Fi(r, t);
}, Kt = (t, e, n = {}) => (r) => {
  const { libraryOptions: s, target: i } = r ?? {}, o = Pi({ ...s ?? {}, target: i, io: e, processors: n });
  return he(t, o), Ui(o, t), Fi(o, t);
}, vh = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, bh = (t, e, n, r) => {
  const s = n;
  s.type = "string";
  const { minimum: i, maximum: o, format: a, patterns: u, contentEncoding: c, laxFormat: f } = t._zod.bag;
  if (typeof i == "number" && (s.minLength = i), typeof o == "number" && (s.maxLength = o), a && (s.format = vh[a] ?? a, s.format === "" && delete s.format, (a === "time" || f) && delete s.format), c && (s.contentEncoding = c), u && u.size > 0) {
    const h = [...u];
    h.length === 1 ? s.pattern = h[0].source : h.length > 1 && (s.allOf = [
      ...h.map((l) => ({
        ...e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: l.source
      }))
    ]);
  }
}, wh = (t, e, n, r) => {
  const s = n, { minimum: i, maximum: o, format: a, multipleOf: u, exclusiveMaximum: c, exclusiveMinimum: f } = t._zod.bag;
  typeof a == "string" && a.includes("int") ? s.type = "integer" : s.type = "number";
  const h = typeof f == "number" && f >= (i ?? Number.NEGATIVE_INFINITY), l = typeof c == "number" && c <= (o ?? Number.POSITIVE_INFINITY), d = e.target === "draft-04" || e.target === "openapi-3.0";
  h ? d ? (s.minimum = f, s.exclusiveMinimum = !0) : s.exclusiveMinimum = f : typeof i == "number" && (s.minimum = i), l ? d ? (s.maximum = c, s.exclusiveMaximum = !0) : s.exclusiveMaximum = c : typeof o == "number" && (s.maximum = o), typeof u == "number" && (Number.isFinite(u) && u !== 0 ? s.multipleOf = Math.abs(u) : je(t, e, s, r, `A multipleOf divisor of ${u} cannot be represented in JSON Schema`));
}, kh = (t, e, n, r) => {
  n.type = "boolean";
}, Eh = (t, e, n, r) => {
  e.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, Oh = (t, e, n, r) => {
  n.not = {};
}, Th = (t, e, n, r) => {
}, Ah = (t, e, n, r) => {
}, Ch = (t, e, n, r) => {
  je(t, e, n, r, "Date cannot be represented in JSON Schema");
}, Nh = (t, e, n, r) => {
  const s = t._zod.def, i = Hs(s.entries);
  if (i.length === 0) {
    n.not = {};
    return;
  }
  i.every((o) => typeof o == "number") && (n.type = "number"), i.every((o) => typeof o == "string") && (n.type = "string"), n.enum = i;
}, Sh = (t, e, n, r) => {
  const s = t._zod.def;
  if (s.values.length === 0) {
    n.not = {};
    return;
  }
  const i = [];
  for (const o of s.values)
    if (o === void 0) {
      if (je(t, e, n, r, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof o == "bigint") {
      if (je(t, e, n, r, "BigInt literals cannot be represented in JSON Schema"))
        return;
      i.push(Number(o));
    } else
      i.push(o);
  if (i.length !== 0) if (i.length === 1) {
    const o = i[0];
    n.type = o === null ? "null" : typeof o, e.target === "draft-04" || e.target === "openapi-3.0" ? n.enum = [o] : n.const = o;
  } else
    i.every((o) => typeof o == "number") && (n.type = "number"), i.every((o) => typeof o == "string") && (n.type = "string"), i.every((o) => typeof o == "boolean") && (n.type = "boolean"), i.every((o) => o === null) && (n.type = "null"), n.enum = i;
}, zh = (t, e, n, r) => {
  je(t, e, n, r, "Custom types cannot be represented in JSON Schema");
}, xh = (t, e, n, r) => {
  je(t, e, n, r, "Transforms cannot be represented in JSON Schema");
}, Rh = (t, e, n, r) => {
  je(t, e, n, r, "Map cannot be represented in JSON Schema");
}, Ih = (t, e, n, r) => {
  const s = n, i = t._zod.def, { minimum: o, maximum: a } = t._zod.bag;
  typeof o == "number" && (s.minItems = o), typeof a == "number" && (s.maxItems = a), s.type = "array", s.items = he(i.element, e, {
    ...r,
    path: [...r.path, "items"]
  });
};
function Ct(t) {
  const e = t._zod.def;
  return e.type === "pipe" && e.in._zod.traits.has("$ZodTransform") ? Ct(e.out) : e.type === "catch" ? Ct(e.innerType) : t._zod.optin;
}
const $h = (t, e, n, r) => {
  const s = n, i = t._zod.def, o = i.shape;
  if (Object.getOwnPropertySymbols(o).length && je(t, e, s, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  s.type = "object", s.properties = {};
  for (const f in o)
    Ae(s.properties, f, he(o[f], e, {
      ...r,
      path: [...r.path, "properties", f]
    }));
  const u = new Set(Object.keys(o)), c = new Set([...u].filter((f) => {
    const h = i.shape[f];
    return e.io === "input" ? Ct(h) === void 0 : h._zod.optout === void 0;
  }));
  c.size > 0 && (s.required = Array.from(c)), i.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : i.catchall ? i.catchall && (s.additionalProperties = he(i.catchall, e, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : e.io === "output" && (s.additionalProperties = !1);
}, Ph = (t, e, n, r) => {
  const s = t._zod.def, i = s.inclusive === !1, o = s.options.map((a, u) => he(a, e, {
    ...r,
    path: [...r.path, i ? "oneOf" : "anyOf", u]
  }));
  i ? n.oneOf = o : n.anyOf = o;
}, Uh = (t, e, n, r) => {
  const s = t._zod.def, i = he(s.left, e, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), o = he(s.right, e, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, u = [
    ...a(i) ? i.allOf : [i],
    ...a(o) ? o.allOf : [o]
  ];
  n.allOf = u, e.intersections.push(u);
}, Mh = (t, e, n, r) => {
  const s = n, i = t._zod.def;
  s.type = "array";
  const o = e.target === "draft-2020-12" ? "prefixItems" : "items", a = e.target === "draft-2020-12" || e.target === "openapi-3.0" ? "items" : "additionalItems", u = i.items.map((y, b) => he(y, e, {
    ...r,
    path: [...r.path, o, b]
  })), c = i.rest ? he(i.rest, e, {
    ...r,
    path: [...r.path, a, ...e.target === "openapi-3.0" ? [i.items.length] : []]
  }) : null;
  let f = i.items.length;
  for (; f > 0; ) {
    const y = i.items[f - 1];
    if (!(e.io === "input" ? Ct(y) !== void 0 : y._zod.optout === "optional"))
      break;
    f--;
  }
  const h = i.items.length, l = !i.rest;
  e.target === "draft-2020-12" ? (s.prefixItems = u, l ? s.items = !1 : c && (s.items = c), f > 0 && (s.minItems = f), l && (s.maxItems = h)) : e.target === "openapi-3.0" ? (s.items = {
    anyOf: u
  }, c && s.items.anyOf.push(c), f > 0 && (s.minItems = f), l && (s.maxItems = h)) : (s.items = u, l ? s.additionalItems = !1 : c && (s.additionalItems = c), f > 0 && (s.minItems = f), l && (s.maxItems = h));
  const { minimum: d, maximum: g } = t._zod.bag;
  typeof d == "number" && (s.minItems = d), typeof g == "number" && (s.maxItems = g);
};
function Zn(t, e, n) {
  if (e.$ref) {
    if (n.has(e))
      return e;
    n.add(e);
    const g = t.get(e)?.def;
    if (!g)
      return e;
    const y = Zn(t, g, n);
    return y === g ? e : y;
  }
  for (const g of ["anyOf", "oneOf"]) {
    const y = e[g];
    if (!Array.isArray(y))
      continue;
    const b = y.map((T) => Zn(t, T, n));
    b.some((T, D) => T !== y[D]) && (e = { ...e, [g]: b });
  }
  const r = Array.isArray(e.type) ? e.type : [e.type], s = !r.includes("string") && r.some((g) => g === "number" || g === "integer"), i = e.enum ?? (e.const !== void 0 ? [e.const] : void 0);
  if (!s && !i?.some((g) => typeof g == "number"))
    return e;
  const { minimum: o, maximum: a, exclusiveMinimum: u, exclusiveMaximum: c, multipleOf: f, format: h, id: l, ...d } = e;
  return d.enum ? d.enum = d.enum.map((g) => typeof g == "number" ? String(g) : g) : typeof d.const == "number" && (d.const = String(d.const)), s && (d.type = "string", i || (d.pattern = (r.includes("number") ? hr : oi).source)), d;
}
const Ln = /* @__PURE__ */ new WeakMap();
function Dh(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t.seen.values())
    r.def && !e.has(r.schema) && e.set(r.schema, r);
  const n = /* @__PURE__ */ new Map();
  for (const r of Ln.get(t) ?? []) {
    const s = t.seen.get(r), i = (s?.def ?? s?.schema)?.propertyNames;
    if (!i || i === !0 || n.has(i))
      continue;
    const o = Zn(e, i, /* @__PURE__ */ new Set());
    o !== i && n.set(i, o);
  }
  if (n.size)
    for (const r of t.seen.values())
      for (const s of [r.schema, r.def]) {
        const i = s && n.get(s.propertyNames);
        i && (s.propertyNames = i);
      }
}
const Fh = (t, e, n, r) => {
  const s = n, i = t._zod.def;
  s.type = "object";
  const o = i.keyType, u = o._zod.bag?.patterns;
  if (i.mode === "loose" && u && u.size > 0) {
    const h = he(i.valueType, e, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    s.patternProperties = {};
    for (const l of u)
      Ae(s.patternProperties, l.source, h);
  } else {
    if (e.target === "draft-07" || e.target === "draft-2020-12") {
      s.propertyNames = he(i.keyType, e, {
        ...r,
        path: [...r.path, "propertyNames"]
      });
      let h = Ln.get(e);
      h || (h = [], Ln.set(e, h), e.deferred.push(() => Dh(e))), h.push(t);
    }
    s.additionalProperties = he(i.valueType, e, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  }
  const c = o._zod.values, f = e.io === "input" && Ct(i.valueType) !== void 0;
  if (c && !i.partial && !f) {
    const h = [...c].filter((l) => typeof l == "string" || typeof l == "number");
    h.length > 0 && (s.required = h.map(String));
  }
}, Zh = (t, e, n, r) => {
  const s = t._zod.def, i = he(s.innerType, e, r), o = e.seen.get(t);
  e.target === "openapi-3.0" ? (o.ref = s.innerType, n.nullable = !0) : n.anyOf = [i, { type: "null" }];
}, Lh = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  i.ref = s.innerType;
}, yr = /* @__PURE__ */ Symbol();
function Zi(t, e, n, r, s) {
  let i = !1;
  const o = JSON.stringify(t, (a, u) => typeof u != "bigint" ? u : (i = !0, null));
  return i ? (je(e, n, r, s, "BigInt defaults cannot be represented in JSON Schema"), yr) : JSON.parse(o);
}
const Bh = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  i.ref = s.innerType;
  const o = Zi(s.defaultValue, t, e, n, r);
  o !== yr && (n.default = o);
}, jh = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  if (i.ref = s.innerType, e.io !== "input")
    return;
  const o = Zi(s.defaultValue, t, e, n, r);
  o !== yr && (n._prefault = o);
}, Vh = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  i.ref = s.innerType;
  let o;
  try {
    o = s.catchValue(void 0);
  } catch {
    je(t, e, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = o;
}, qh = (t, e, n, r) => {
  const s = t._zod.def, i = s.in._zod.traits.has("$ZodTransform"), o = e.io === "input" ? i ? s.out : s.in : s.out;
  he(o, e, r);
  const a = e.seen.get(t);
  a.ref = o;
}, Hh = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  i.ref = s.innerType, n.readOnly = !0;
}, Li = (t, e, n, r) => {
  const s = t._zod.def;
  he(s.innerType, e, r);
  const i = e.seen.get(t);
  i.ref = s.innerType;
}, Wh = (t, e, n, r) => {
  const s = t._zod.innerType;
  he(s, e, r);
  const i = e.seen.get(t);
  i.ref = s;
}, ds = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function $t(t, e, n) {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = n(this);
      return Object.defineProperty(this, e, { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, e, { value: r, configurable: !0, writable: !0 });
    }
  });
}
const Bi = (t, e) => {
  ei.init(t, e), t.name = "ZodError";
  const n = Object.getPrototypeOf(t);
  ds.has(n) || (ds.add(n), $t(n, "format", (r) => (s) => ri(r, s)), $t(n, "flatten", (r) => (s) => ni(r, s)), $t(n, "addIssue", (r) => (s) => {
    r.issues.push(s), r.message = JSON.stringify(r.issues, zn, 2);
  }), $t(n, "addIssues", (r) => (s) => {
    r.issues.push(...s), r.message = JSON.stringify(r.issues, zn, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Kh = /* @__PURE__ */ _("ZodError", Bi), Ie = /* @__PURE__ */ _("ZodError", Bi, void 0, {
  Parent: Error
}), ji = /* @__PURE__ */ ur(Ie), Vi = /* @__PURE__ */ fr(Ie), qi = /* @__PURE__ */ Qt(Ie), Hi = /* @__PURE__ */ en(Ie), Wi = /* @__PURE__ */ gc(Ie), Ki = /* @__PURE__ */ yc(Ie), Ji = /* @__PURE__ */ _c(Ie), Yi = /* @__PURE__ */ vc(Ie), Xi = /* @__PURE__ */ bc(Ie), Gi = /* @__PURE__ */ wc(Ie), Qi = /* @__PURE__ */ kc(Ie), eo = /* @__PURE__ */ Ec(Ie);
function Jh() {
  Re.localeError || Ce(Nf());
}
function ht() {
  Re.memoizer || Ce({ memoizer: bi() });
}
const re = /* @__PURE__ */ _("ZodType", (t, e) => (Jh(), ne.init(t, e), t.def = e, t.type = e.type, t), {
  check(...t) {
    const e = this.def;
    return this.clone(et(e, {
      checks: [
        ...e.checks ?? [],
        ...t.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }), { parent: !0 });
  },
  with(...t) {
    return this.check(...t);
  },
  clone(t, e) {
    return We(this, t, e);
  },
  brand() {
    return this;
  },
  register(t, e) {
    return t.add(this, e), this;
  },
  refine(t, e) {
    return this.check(oa(t, e));
  },
  superRefine(t, e) {
    return this.check(aa(t, e));
  },
  overwrite(t) {
    return this.check(/* @__PURE__ */ st(t));
  },
  optional() {
    return qn(this);
  },
  exactOptional() {
    return Ho(this);
  },
  nullable() {
    return Hn(this);
  },
  nullish() {
    return qn(Hn(this));
  },
  nonoptional(t) {
    return Go(this, t);
  },
  array() {
    return wr(this);
  },
  or(t) {
    return kr([this, t]);
  },
  and(t) {
    return Fo(this, t);
  },
  transform(t) {
    return Wn(this, Er(t));
  },
  default(t) {
    return Jo(this, t);
  },
  prefault(t) {
    return Xo(this, t);
  },
  catch(t) {
    return ea(this, t);
  },
  pipe(t) {
    return Wn(this, t);
  },
  readonly() {
    return ra(this);
  },
  describe(t) {
    const e = this.clone();
    return ot.add(e, { description: t }), e;
  },
  meta(...t) {
    if (t.length === 0)
      return ot.get(this);
    const e = this.clone();
    return ot.add(e, t[0]), e;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(t, ...e) {
    return e.length === 0 ? t(this) : t(this, ...e);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return Xs(this, "~standard", {
      ...ui(this),
      jsonSchema: {
        input: Kt(this, "input"),
        output: Kt(this, "output")
      }
    });
  },
  set "~standard"(t) {
    ft(this, "~standard", t);
  },
  parse: function t(e, n) {
    return ji(this, e, n, { callee: t });
  },
  parseAsync: async function t(e, n) {
    return await Vi(this, e, n, { callee: t });
  },
  safeParse(t, e) {
    return qi(this, t, e);
  },
  async safeParseAsync(t, e) {
    return Hi(this, t, e);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(t) {
    ft(this, "spa", t);
  },
  encode: function t(e, n) {
    return Wi(this, e, n, { callee: t });
  },
  decode: function t(e, n) {
    return Ki(this, e, n, { callee: t });
  },
  encodeAsync: async function t(e, n) {
    return await Ji(this, e, n, { callee: t });
  },
  decodeAsync: async function t(e, n) {
    return await Yi(this, e, n, { callee: t });
  },
  safeEncode(t, e) {
    return Xi(this, t, e);
  },
  safeDecode(t, e) {
    return Gi(this, t, e);
  },
  async safeEncodeAsync(t, e) {
    return Qi(this, t, e);
  },
  async safeDecodeAsync(t, e) {
    return eo(this, t, e);
  },
  toJSONSchema(t) {
    return _h(this, {})(t);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return ot.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), _r = /* @__PURE__ */ _("_ZodString", (t, e) => {
  pr.init(t, e), re.init(t, e), t._zod.processJSONSchema = (r, s, i) => bh(t, r, s);
  const n = t._zod.bag;
  t.format = n.format ?? null, t.minLength = n.minimum ?? null, t.maxLength = n.maximum ?? null;
}, {
  regex(...t) {
    return this.check(/* @__PURE__ */ Oi(...t));
  },
  includes(...t) {
    return this.check(/* @__PURE__ */ Ci(...t));
  },
  startsWith(...t) {
    return this.check(/* @__PURE__ */ Ni(...t));
  },
  endsWith(...t) {
    return this.check(/* @__PURE__ */ Si(...t));
  },
  min(...t) {
    return this.check(/* @__PURE__ */ At(...t));
  },
  max(...t) {
    return this.check(/* @__PURE__ */ mr(...t));
  },
  length(...t) {
    return this.check(/* @__PURE__ */ gr(...t));
  },
  nonempty(...t) {
    return this.check(/* @__PURE__ */ At(1, ...t));
  },
  lowercase(t) {
    return this.check(/* @__PURE__ */ Ti(t));
  },
  uppercase(t) {
    return this.check(/* @__PURE__ */ Ai(t));
  },
  trim() {
    return this.check(/* @__PURE__ */ xi());
  },
  normalize(...t) {
    return this.check(/* @__PURE__ */ zi(...t));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ Ri());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ Ii());
  },
  slugify() {
    return this.check(/* @__PURE__ */ $i());
  }
}), vr = /* @__PURE__ */ _("ZodString", (t, e) => {
  pr.init(t, e), _r.init(t, e);
}, {
  email(t) {
    return this.check(/* @__PURE__ */ Rf(io, t));
  },
  url(t) {
    return this.check(/* @__PURE__ */ Df(ao, t));
  },
  jwt(t) {
    return this.check(/* @__PURE__ */ Qf(Eo, t));
  },
  emoji(t) {
    return this.check(/* @__PURE__ */ Ff(co, t));
  },
  guid(t) {
    return this.check(/* @__PURE__ */ If(oo, t));
  },
  uuid(t) {
    return this.check(/* @__PURE__ */ $f(vt, t));
  },
  uuidv4(t) {
    return this.check(/* @__PURE__ */ Pf(vt, t));
  },
  uuidv6(t) {
    return this.check(/* @__PURE__ */ Uf(vt, t));
  },
  uuidv7(t) {
    return this.check(/* @__PURE__ */ Mf(vt, t));
  },
  nanoid(t) {
    return this.check(/* @__PURE__ */ Zf(uo, t));
  },
  cuid(t) {
    return this.check(/* @__PURE__ */ Lf(fo, t));
  },
  cuid2(t) {
    return this.check(/* @__PURE__ */ Bf(ho, t));
  },
  ulid(t) {
    return this.check(/* @__PURE__ */ jf(lo, t));
  },
  base64(t) {
    return this.check(/* @__PURE__ */ Yf(bo, t));
  },
  base64url(t) {
    return this.check(/* @__PURE__ */ Xf(wo, t));
  },
  xid(t) {
    return this.check(/* @__PURE__ */ Vf(po, t));
  },
  ksuid(t) {
    return this.check(/* @__PURE__ */ qf(mo, t));
  },
  ipv4(t) {
    return this.check(/* @__PURE__ */ Hf(go, t));
  },
  ipv6(t) {
    return this.check(/* @__PURE__ */ Wf(yo, t));
  },
  cidrv4(t) {
    return this.check(/* @__PURE__ */ Kf(_o, t));
  },
  cidrv6(t) {
    return this.check(/* @__PURE__ */ Jf(vo, t));
  },
  e164(t) {
    return this.check(/* @__PURE__ */ Gf(ko, t));
  },
  datetime(t) {
    return this.check(/* @__PURE__ */ eh(to, t));
  },
  date(t) {
    return this.check(/* @__PURE__ */ th(no, t));
  },
  time(t) {
    return this.check(/* @__PURE__ */ nh(ro, t));
  },
  duration(t) {
    return this.check(/* @__PURE__ */ rh(so, t));
  }
});
function Jt(t) {
  return /* @__PURE__ */ zf(vr, t);
}
const fe = /* @__PURE__ */ _("ZodStringFormat", (t, e) => {
  ue.init(t, e), _r.init(t, e);
}), to = /* @__PURE__ */ _("ZodISODateTime", (t, e) => {
  xu.init(t, e), fe.init(t, e);
}), no = /* @__PURE__ */ _("ZodISODate", (t, e) => {
  Ru.init(t, e), fe.init(t, e);
}), ro = /* @__PURE__ */ _("ZodISOTime", (t, e) => {
  Iu.init(t, e), fe.init(t, e);
}), so = /* @__PURE__ */ _("ZodISODuration", (t, e) => {
  $u.init(t, e), fe.init(t, e);
}), io = /* @__PURE__ */ _("ZodEmail", (t, e) => {
  yu.init(t, e), fe.init(t, e);
}), oo = /* @__PURE__ */ _("ZodGUID", (t, e) => {
  mu.init(t, e), fe.init(t, e);
}), vt = /* @__PURE__ */ _("ZodUUID", (t, e) => {
  gu.init(t, e), fe.init(t, e);
}), ao = /* @__PURE__ */ _("ZodURL", (t, e) => {
  Eu.init(t, e), fe.init(t, e);
}), co = /* @__PURE__ */ _("ZodEmoji", (t, e) => {
  Ou.init(t, e), fe.init(t, e);
}), uo = /* @__PURE__ */ _("ZodNanoID", (t, e) => {
  Tu.init(t, e), fe.init(t, e);
}), fo = /* @__PURE__ */ _("ZodCUID", (t, e) => {
  Au.init(t, e), fe.init(t, e);
}), ho = /* @__PURE__ */ _("ZodCUID2", (t, e) => {
  Cu.init(t, e), fe.init(t, e);
}), lo = /* @__PURE__ */ _("ZodULID", (t, e) => {
  Nu.init(t, e), fe.init(t, e);
}), po = /* @__PURE__ */ _("ZodXID", (t, e) => {
  Su.init(t, e), fe.init(t, e);
}), mo = /* @__PURE__ */ _("ZodKSUID", (t, e) => {
  zu.init(t, e), fe.init(t, e);
}), go = /* @__PURE__ */ _("ZodIPv4", (t, e) => {
  Pu.init(t, e), fe.init(t, e);
}), yo = /* @__PURE__ */ _("ZodIPv6", (t, e) => {
  Mu.init(t, e), fe.init(t, e);
}), _o = /* @__PURE__ */ _("ZodCIDRv4", (t, e) => {
  Du.init(t, e), fe.init(t, e);
}), vo = /* @__PURE__ */ _("ZodCIDRv6", (t, e) => {
  Zu.init(t, e), fe.init(t, e);
}), bo = /* @__PURE__ */ _("ZodBase64", (t, e) => {
  Lu.init(t, e), fe.init(t, e);
}), wo = /* @__PURE__ */ _("ZodBase64URL", (t, e) => {
  ju.init(t, e), fe.init(t, e);
}), ko = /* @__PURE__ */ _("ZodE164", (t, e) => {
  Vu.init(t, e), fe.init(t, e);
}), Eo = /* @__PURE__ */ _("ZodJWT", (t, e) => {
  Hu.init(t, e), fe.init(t, e);
}), br = /* @__PURE__ */ _("ZodNumber", (t, e) => {
  pi.init(t, e), re.init(t, e), t._zod.processJSONSchema = (r, s, i) => wh(t, r, s, i);
  const n = t._zod.bag;
  t.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, t.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, t.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), t.isFinite = !0, t.format = n.format ?? null;
}, {
  gt(t, e) {
    return this.check(/* @__PURE__ */ Un(t, e));
  },
  gte(t, e) {
    return this.check(/* @__PURE__ */ kt(t, e));
  },
  min(t, e) {
    return this.check(/* @__PURE__ */ kt(t, e));
  },
  lt(t, e) {
    return this.check(/* @__PURE__ */ Pn(t, e));
  },
  lte(t, e) {
    return this.check(/* @__PURE__ */ wt(t, e));
  },
  max(t, e) {
    return this.check(/* @__PURE__ */ wt(t, e));
  },
  int(t) {
    return this.check(Bn(t));
  },
  safe(t) {
    return this.check(Bn(t));
  },
  positive(t) {
    return this.check(/* @__PURE__ */ Un(0, t));
  },
  nonnegative(t) {
    return this.check(/* @__PURE__ */ kt(0, t));
  },
  negative(t) {
    return this.check(/* @__PURE__ */ Pn(0, t));
  },
  nonpositive(t) {
    return this.check(/* @__PURE__ */ wt(0, t));
  },
  multipleOf(t, e) {
    return this.check(/* @__PURE__ */ Mn(t, e));
  },
  step(t, e) {
    return this.check(/* @__PURE__ */ Mn(t, e));
  },
  finite() {
    return this;
  }
});
function Oo(t) {
  return /* @__PURE__ */ sh(br, t);
}
const To = /* @__PURE__ */ _("ZodNumberFormat", (t, e) => {
  Wu.init(t, e), br.init(t, e);
});
function Bn(t) {
  return /* @__PURE__ */ ih(To, t);
}
const Ao = /* @__PURE__ */ _("ZodBoolean", (t, e) => {
  Ku.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => kh(t, n, r);
});
function Co(t) {
  return /* @__PURE__ */ oh(Ao, t);
}
const No = /* @__PURE__ */ _("ZodNull", (t, e) => {
  Ju.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Eh(t, n, r);
});
function So(t) {
  return /* @__PURE__ */ ah(No, t);
}
const zo = /* @__PURE__ */ _("ZodAny", (t, e) => {
  Yu.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Th();
});
function Yh() {
  return /* @__PURE__ */ ch(zo);
}
const xo = /* @__PURE__ */ _("ZodUnknown", (t, e) => {
  Xu.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Ah();
});
function jn() {
  return /* @__PURE__ */ uh(xo);
}
const Ro = /* @__PURE__ */ _("ZodNever", (t, e) => {
  Gu.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Oh(t, n, r);
});
function Io(t) {
  return /* @__PURE__ */ fh(Ro, t);
}
const $o = /* @__PURE__ */ _("ZodDate", (t, e) => {
  Qu.init(t, e), re.init(t, e), t._zod.processJSONSchema = (r, s, i) => Ch(t, r, s, i), t.min = (r, s) => t.check(/* @__PURE__ */ kt(r, s)), t.max = (r, s) => t.check(/* @__PURE__ */ wt(r, s));
  const n = t._zod.bag;
  t.minDate = n.minimum ? new Date(n.minimum) : null, t.maxDate = n.maximum ? new Date(n.maximum) : null;
}), Po = /* @__PURE__ */ _("ZodArray", (t, e) => {
  ht(), ef.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Ih(t, n, r, s), t.element = e.element;
}, {
  min(t, e) {
    return this.check(/* @__PURE__ */ At(t, e));
  },
  nonempty(t) {
    return this.check(/* @__PURE__ */ At(1, t));
  },
  max(t, e) {
    return this.check(/* @__PURE__ */ mr(t, e));
  },
  length(t, e) {
    return this.check(/* @__PURE__ */ gr(t, e));
  },
  unwrap() {
    return this.element;
  }
});
function wr(t, e) {
  return /* @__PURE__ */ lh(Po, t, e);
}
const Uo = /* @__PURE__ */ _("ZodObject", (t, e) => {
  ht(), rf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => $h(t, n, r, s), oc(t, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return jo(Object.keys(this._zod.def.shape));
  },
  catchall(t) {
    return this.clone({ ...this._zod.def, catchall: t });
  },
  passthrough() {
    return this.clone({ ...this._zod.def, catchall: jn() });
  },
  loose() {
    return this.clone({ ...this._zod.def, catchall: jn() });
  },
  strict() {
    return this.clone({ ...this._zod.def, catchall: Io() });
  },
  strip() {
    return this.clone({ ...this._zod.def, catchall: void 0 });
  },
  extend(t) {
    return Ja(this, t);
  },
  safeExtend(t) {
    return Ya(this, t);
  },
  merge(t) {
    return Xa(this, t);
  },
  pick(t) {
    return Wa(this, t);
  },
  omit(t) {
    return Ka(this, t);
  },
  partial(...t) {
    return Zr(nn, this, t[0]);
  },
  exactPartial(...t) {
    return Zr(Or, this, t[0], "exactPartial");
  },
  required(...t) {
    return Ga(Tr, this, t[0]);
  }
});
function Xh(t, e) {
  const n = {
    type: "object",
    shape: t ?? {},
    ...R(e)
  };
  return new Uo(n);
}
const Mo = /* @__PURE__ */ _("ZodUnion", (t, e) => {
  sf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Ph(t, n, r, s), t.options = e.options;
});
function kr(t, e) {
  return new Mo({
    type: "union",
    options: t,
    ...R(e)
  });
}
const Do = /* @__PURE__ */ _("ZodIntersection", (t, e) => {
  of.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Uh(t, n, r, s);
});
function Fo(t, e) {
  return new Do({
    type: "intersection",
    left: t,
    right: e
  });
}
const Zo = /* @__PURE__ */ _("ZodTuple", (t, e) => {
  ht(), af.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Mh(t, n, r, s);
}, {
  rest(t) {
    return this.clone({
      ...this._zod.def,
      rest: t
    });
  },
  partial() {
    const t = this._zod.def;
    if (t.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...t,
      items: t.items.map((e) => new nn({ type: "optional", innerType: e }))
    });
  }
});
function Gh(t, e, n) {
  const r = e instanceof ne, s = r ? n : e, i = r ? e : null;
  return new Zo({
    type: "tuple",
    items: t,
    rest: i,
    ...R(s)
  });
}
const Vn = /* @__PURE__ */ _("ZodRecord", (t, e) => {
  ht(), cf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Fh(t, n, r, s), t.keyType = e.keyType, t.valueType = e.valueType;
});
function Lo(t, e, n) {
  return !e || !e._zod ? new Vn({
    type: "record",
    keyType: Jt(),
    valueType: t,
    ...R(e)
  }) : new Vn({
    type: "record",
    keyType: t,
    valueType: e,
    ...R(n)
  });
}
const Bo = /* @__PURE__ */ _("ZodMap", (t, e) => {
  ht(), uf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Rh(t, n, r, s), t.keyType = e.keyType, t.valueType = e.valueType, t.min = (...n) => t.check(/* @__PURE__ */ Dn(...n)), t.nonempty = (n) => t.check(/* @__PURE__ */ Dn(1, n)), t.max = (...n) => t.check(/* @__PURE__ */ ki(...n)), t.size = (...n) => t.check(/* @__PURE__ */ Ei(...n));
});
function Qh(t, e, n) {
  return new Bo({
    type: "map",
    keyType: t,
    valueType: e,
    ...R(n)
  });
}
const Yt = /* @__PURE__ */ _("ZodEnum", (t, e) => {
  ff.init(t, e), re.init(t, e), t._zod.processJSONSchema = (r, s, i) => Nh(t, r, s), t.enum = e.entries, t.options = Object.values(e.entries);
  const n = new Set(Object.keys(e.entries));
  t.extract = (r, s) => {
    const i = {};
    for (const o of r)
      if (n.has(o))
        i[o] = e.entries[o];
      else
        throw new Error(`Key ${o} not found in enum`);
    return new Yt({
      ...e,
      checks: [],
      ...R(s),
      entries: i
    });
  }, t.exclude = (r, s) => {
    const i = { ...e.entries };
    for (const o of r)
      if (n.has(o))
        delete i[o];
      else
        throw new Error(`Key ${o} not found in enum`);
    return new Yt({
      ...e,
      checks: [],
      ...R(s),
      entries: i
    });
  };
});
function jo(t, e) {
  const n = Array.isArray(t) ? Object.fromEntries(t.map((r) => [r, r])) : t;
  return new Yt({
    type: "enum",
    entries: n,
    ...R(e)
  });
}
const Vo = /* @__PURE__ */ _("ZodLiteral", (t, e) => {
  hf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Sh(t, n, r, s), t.values = new Set(e.values), Object.defineProperty(t, "value", {
    get() {
      if (e.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return e.values[0];
    }
  });
});
function el(t, e) {
  return new Vo({
    type: "literal",
    values: Array.isArray(t) ? t : [t],
    ...R(e)
  });
}
const qo = /* @__PURE__ */ _("ZodTransform", (t, e) => {
  ht(), lf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => xh(t, n, r, s), t._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Gs(t.constructor.name);
    n.addIssue = (i) => {
      if (typeof i == "string")
        n.issues.push(Tt(i, n.value, e));
      else {
        const o = i;
        o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), "input" in o || (o.input = n.value), o.inst ?? (o.inst = t), n.issues.push(Tt(o));
      }
    };
    const s = e.transform(n.value, n);
    return s instanceof Promise ? s.then((i) => (n.value = i, n)) : (n.value = s, n);
  };
});
function Er(t) {
  return new qo({
    type: "transform",
    transform: t
  });
}
const nn = /* @__PURE__ */ _("ZodOptional", (t, e) => {
  yi.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Li(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function qn(t) {
  return new nn({
    type: "optional",
    innerType: t
  });
}
const Or = /* @__PURE__ */ _("ZodExactOptional", (t, e) => {
  df.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Li(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function Ho(t) {
  return new Or({
    type: "optional",
    innerType: t
  });
}
const Wo = /* @__PURE__ */ _("ZodNullable", (t, e) => {
  pf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Zh(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function Hn(t) {
  return new Wo({
    type: "nullable",
    innerType: t
  });
}
const Ko = /* @__PURE__ */ _("ZodDefault", (t, e) => {
  mf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Bh(t, n, r, s), t.unwrap = () => t._zod.def.innerType, t.removeDefault = t.unwrap;
});
function Jo(t, e) {
  return new Ko({
    type: "default",
    innerType: t,
    get defaultValue() {
      return typeof e == "function" ? e() : Js(e);
    }
  });
}
const Yo = /* @__PURE__ */ _("ZodPrefault", (t, e) => {
  gf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => jh(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function Xo(t, e) {
  return new Yo({
    type: "prefault",
    innerType: t,
    get defaultValue() {
      return typeof e == "function" ? e() : Js(e);
    }
  });
}
const Tr = /* @__PURE__ */ _("ZodNonOptional", (t, e) => {
  yf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Lh(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function Go(t, e) {
  return new Tr({
    type: "nonoptional",
    innerType: t,
    ...R(e)
  });
}
const Qo = /* @__PURE__ */ _("ZodCatch", (t, e) => {
  _f.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Vh(t, n, r, s), t.unwrap = () => t._zod.def.innerType, t.removeCatch = t.unwrap;
});
function ea(t, e) {
  return new Qo({
    type: "catch",
    innerType: t,
    catchValue: typeof e == "function" ? e : cc(e)
  });
}
const Ar = /* @__PURE__ */ _("ZodPipe", (t, e) => {
  _i.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => qh(t, n, r, s), t.in = e.in, t.out = e.out;
});
function Wn(t, e) {
  return new Ar({
    type: "pipe",
    in: t,
    out: e
    // ...util.normalizeParams(params),
  });
}
const ta = /* @__PURE__ */ _("ZodPreprocess", (t, e) => {
  Ar.init(t, e), vf.init(t, e);
}), na = /* @__PURE__ */ _("ZodReadonly", (t, e) => {
  bf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Hh(t, n, r, s), t.unwrap = () => t._zod.def.innerType;
});
function ra(t) {
  return new na({
    type: "readonly",
    innerType: t
  });
}
const sa = /* @__PURE__ */ _("ZodLazy", (t, e) => {
  wf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => Wh(t, n, r, s), t.unwrap = () => t._zod.def.getter();
});
function ia(t) {
  return new sa({
    type: "lazy",
    getter: t
  });
}
const Cr = /* @__PURE__ */ _("ZodCustom", (t, e) => {
  kf.init(t, e), re.init(t, e), t._zod.processJSONSchema = (n, r, s) => zh(t, n, r, s);
});
function tl(t, e) {
  return /* @__PURE__ */ dh(Cr, t ?? (() => !0), e);
}
function oa(t, e = {}) {
  return /* @__PURE__ */ ph(Cr, t, e);
}
function aa(t, e) {
  return /* @__PURE__ */ mh(t, e);
}
function nl(t) {
  const e = ia(() => kr([Jt(t), Oo(), Co(), So(), wr(e), Lo(Jt(), e)]));
  return e;
}
function rl(t, e) {
  return new ta({
    type: "pipe",
    in: Er(t),
    out: e
  });
}
function sl(t) {
  Ce({
    customError: t
  });
}
function dp(t) {
  return /* @__PURE__ */ xf(vr, t);
}
function pp(t) {
  return /* @__PURE__ */ hh($o, t);
}
const mp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, ZodAny: zo, ZodArray: Po, ZodBase64: bo, ZodBase64URL: wo, ZodBoolean: Ao, ZodCIDRv4: _o, ZodCIDRv6: vo, ZodCUID: fo, ZodCUID2: ho, ZodCatch: Qo, ZodCustom: Cr, ZodDate: $o, ZodDefault: Ko, ZodE164: ko, ZodEmail: io, ZodEmoji: co, ZodEnum: Yt, ZodError: Kh, ZodExactOptional: Or, ZodGUID: oo, ZodIPv4: go, ZodIPv6: yo, ZodISODate: no, ZodISODateTime: to, ZodISODuration: so, ZodISOTime: ro, ZodIntersection: Do, ZodJWT: Eo, ZodKSUID: mo, ZodLazy: sa, ZodLiteral: Vo, ZodMap: Bo, ZodNanoID: uo, ZodNever: Ro, ZodNonOptional: Tr, ZodNull: No, ZodNullable: Wo, ZodNumber: br, ZodNumberFormat: To, ZodObject: Uo, ZodOptional: nn, ZodPipe: Ar, ZodPrefault: Yo, ZodPreprocess: ta, ZodReadonly: na, ZodRealError: Ie, ZodRecord: Vn, ZodString: vr, ZodStringFormat: fe, ZodTransform: qo, ZodTuple: Zo, ZodType: re, ZodULID: lo, ZodURL: ao, ZodUUID: vt, ZodUnion: Mo, ZodUnknown: xo, ZodXID: po, _ZodString: _r, _default: Jo, any: Yh, array: wr, boolean: Co, catch: ea, clone: We, config: Ce, custom: tl, decode: Ki, decodeAsync: Yi, encode: Wi, encodeAsync: Ji, endsWith: Si, enum: jo, exactOptional: Ho, flattenError: ni, formatError: ri, globalRegistry: ot, gt: Un, gte: kt, includes: Ci, int: Bn, intersection: Fo, json: nl, lazy: ia, length: gr, literal: el, lowercase: Ti, lt: Pn, lte: wt, map: Qh, maxLength: mr, maxSize: ki, memoizer: bi, minLength: At, minSize: Dn, multipleOf: Mn, never: Io, nonoptional: Go, normalize: zi, null: So, nullable: Hn, number: Oo, object: Xh, optional: qn, overwrite: st, parse: ji, parseAsync: Vi, pipe: Wn, prefault: Xo, preprocess: rl, readonly: ra, record: Lo, refine: oa, regex: Oi, registry: wi, safeDecode: Gi, safeDecodeAsync: eo, safeEncode: Xi, safeEncodeAsync: Qi, safeParse: qi, safeParseAsync: Hi, setErrorMap: sl, size: Ei, slugify: $i, startsWith: Ni, string: Jt, superRefine: aa, toLowerCase: Ri, toUpperCase: Ii, transform: Er, trim: xi, tuple: Gh, union: kr, unknown: jn, uppercase: Ai }, Symbol.toStringTag, { value: "Module" }));
var il = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function rn(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Pt = { exports: {} }, yn, ps;
function ol() {
  if (ps) return yn;
  ps = 1;
  var t = 1e3, e = t * 60, n = e * 60, r = n * 24, s = r * 7, i = r * 365.25;
  yn = function(f, h) {
    h = h || {};
    var l = typeof f;
    if (l === "string" && f.length > 0)
      return o(f);
    if (l === "number" && isFinite(f))
      return h.long ? u(f) : a(f);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(f)
    );
  };
  function o(f) {
    if (f = String(f), !(f.length > 100)) {
      var h = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        f
      );
      if (h) {
        var l = parseFloat(h[1]), d = (h[2] || "ms").toLowerCase();
        switch (d) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return l * i;
          case "weeks":
          case "week":
          case "w":
            return l * s;
          case "days":
          case "day":
          case "d":
            return l * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return l * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return l * e;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return l * t;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return l;
          default:
            return;
        }
      }
    }
  }
  function a(f) {
    var h = Math.abs(f);
    return h >= r ? Math.round(f / r) + "d" : h >= n ? Math.round(f / n) + "h" : h >= e ? Math.round(f / e) + "m" : h >= t ? Math.round(f / t) + "s" : f + "ms";
  }
  function u(f) {
    var h = Math.abs(f);
    return h >= r ? c(f, h, r, "day") : h >= n ? c(f, h, n, "hour") : h >= e ? c(f, h, e, "minute") : h >= t ? c(f, h, t, "second") : f + " ms";
  }
  function c(f, h, l, d) {
    var g = h >= l * 1.5;
    return Math.round(f / l) + " " + d + (g ? "s" : "");
  }
  return yn;
}
var _n, ms;
function al() {
  if (ms) return _n;
  ms = 1;
  function t(e) {
    r.debug = r, r.default = r, r.coerce = c, r.disable = a, r.enable = i, r.enabled = u, r.humanize = ol(), r.destroy = f, Object.keys(e).forEach((h) => {
      r[h] = e[h];
    }), r.names = [], r.skips = [], r.formatters = {};
    function n(h) {
      let l = 0;
      for (let d = 0; d < h.length; d++)
        l = (l << 5) - l + h.charCodeAt(d), l |= 0;
      return r.colors[Math.abs(l) % r.colors.length];
    }
    r.selectColor = n;
    function r(h) {
      let l, d = null, g, y;
      function b(...T) {
        if (!b.enabled)
          return;
        const D = b, N = Number(/* @__PURE__ */ new Date()), I = N - (l || N);
        D.diff = I, D.prev = l, D.curr = N, l = N, T[0] = r.coerce(T[0]), typeof T[0] != "string" && T.unshift("%O");
        let $ = 0;
        T[0] = T[0].replace(/%([a-zA-Z%])/g, (k, m) => {
          if (k === "%%")
            return "%";
          $++;
          const p = r.formatters[m];
          if (typeof p == "function") {
            const v = T[$];
            k = p.call(D, v), T.splice($, 1), $--;
          }
          return k;
        }), r.formatArgs.call(D, T), (D.log || r.log).apply(D, T);
      }
      return b.namespace = h, b.useColors = r.useColors(), b.color = r.selectColor(h), b.extend = s, b.destroy = r.destroy, Object.defineProperty(b, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => d !== null ? d : (g !== r.namespaces && (g = r.namespaces, y = r.enabled(h)), y),
        set: (T) => {
          d = T;
        }
      }), typeof r.init == "function" && r.init(b), b;
    }
    function s(h, l) {
      const d = r(this.namespace + (typeof l > "u" ? ":" : l) + h);
      return d.log = this.log, d;
    }
    function i(h) {
      r.save(h), r.namespaces = h, r.names = [], r.skips = [];
      const l = (typeof h == "string" ? h : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const d of l)
        d[0] === "-" ? r.skips.push(d.slice(1)) : r.names.push(d);
    }
    function o(h, l) {
      let d = 0, g = 0, y = -1, b = 0;
      for (; d < h.length; )
        if (g < l.length && (l[g] === h[d] || l[g] === "*"))
          l[g] === "*" ? (y = g, b = d, g++) : (d++, g++);
        else if (y !== -1)
          g = y + 1, b++, d = b;
        else
          return !1;
      for (; g < l.length && l[g] === "*"; )
        g++;
      return g === l.length;
    }
    function a() {
      const h = [
        ...r.names,
        ...r.skips.map((l) => "-" + l)
      ].join(",");
      return r.enable(""), h;
    }
    function u(h) {
      for (const l of r.skips)
        if (o(h, l))
          return !1;
      for (const l of r.names)
        if (o(h, l))
          return !0;
      return !1;
    }
    function c(h) {
      return h instanceof Error ? h.stack || h.message : h;
    }
    function f() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return r.enable(r.load()), r;
  }
  return _n = t, _n;
}
var gs;
function cl() {
  return gs || (gs = 1, (function(t, e) {
    e.formatArgs = r, e.save = s, e.load = i, e.useColors = n, e.storage = o(), e.destroy = /* @__PURE__ */ (() => {
      let u = !1;
      return () => {
        u || (u = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), e.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function n() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let u;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (u = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(u[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function r(u) {
      if (u[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + u[0] + (this.useColors ? "%c " : " ") + "+" + t.exports.humanize(this.diff), !this.useColors)
        return;
      const c = "color: " + this.color;
      u.splice(1, 0, c, "color: inherit");
      let f = 0, h = 0;
      u[0].replace(/%[a-zA-Z%]/g, (l) => {
        l !== "%%" && (f++, l === "%c" && (h = f));
      }), u.splice(h, 0, c);
    }
    e.log = console.debug || console.log || (() => {
    });
    function s(u) {
      try {
        u ? e.storage.setItem("debug", u) : e.storage.removeItem("debug");
      } catch {
      }
    }
    function i() {
      let u;
      try {
        u = e.storage.getItem("debug") || e.storage.getItem("DEBUG");
      } catch {
      }
      return !u && typeof process < "u" && "env" in process && (u = void 0), u;
    }
    function o() {
      try {
        return localStorage;
      } catch {
      }
    }
    t.exports = al()(e);
    const { formatters: a } = t.exports;
    a.j = function(u) {
      try {
        return JSON.stringify(u);
      } catch (c) {
        return "[UnexpectedJSONParseError]: " + c.message;
      }
    };
  })(Pt, Pt.exports)), Pt.exports;
}
var ul = cl();
const gp = /* @__PURE__ */ rn(ul), Ve = /* @__PURE__ */ Object.create(null);
Ve.open = "0";
Ve.close = "1";
Ve.ping = "2";
Ve.pong = "3";
Ve.message = "4";
Ve.upgrade = "5";
Ve.noop = "6";
const Ft = /* @__PURE__ */ Object.create(null);
Object.keys(Ve).forEach((t) => {
  Ft[Ve[t]] = t;
});
const Kn = { type: "error", data: "parser error" }, ca = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", ua = typeof ArrayBuffer == "function", fa = (t) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t && t.buffer instanceof ArrayBuffer, Nr = ({ type: t, data: e }, n, r) => ca && e instanceof Blob ? n ? r(e) : ys(e, r) : ua && (e instanceof ArrayBuffer || fa(e)) ? n ? r(e) : ys(new Blob([e]), r) : r(Ve[t] + (e || "")), ys = (t, e) => {
  const n = new FileReader();
  return n.onload = function() {
    const r = n.result.split(",")[1];
    e("b" + (r || ""));
  }, n.readAsDataURL(t);
};
function _s(t) {
  return t instanceof Uint8Array ? t : t instanceof ArrayBuffer ? new Uint8Array(t) : new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
}
let vn;
function fl(t, e) {
  if (ca && t.data instanceof Blob)
    return t.data.arrayBuffer().then(_s).then(e);
  if (ua && (t.data instanceof ArrayBuffer || fa(t.data)))
    return e(_s(t.data));
  Nr(t, !1, (n) => {
    vn || (vn = new TextEncoder()), e(vn.encode(n));
  });
}
const vs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bt = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let t = 0; t < vs.length; t++)
  bt[vs.charCodeAt(t)] = t;
const hl = (t) => {
  let e = t.length * 0.75, n = t.length, r, s = 0, i, o, a, u;
  t[t.length - 1] === "=" && (e--, t[t.length - 2] === "=" && e--);
  const c = new ArrayBuffer(e), f = new Uint8Array(c);
  for (r = 0; r < n; r += 4)
    i = bt[t.charCodeAt(r)], o = bt[t.charCodeAt(r + 1)], a = bt[t.charCodeAt(r + 2)], u = bt[t.charCodeAt(r + 3)], f[s++] = i << 2 | o >> 4, f[s++] = (o & 15) << 4 | a >> 2, f[s++] = (a & 3) << 6 | u & 63;
  return c;
}, ll = typeof ArrayBuffer == "function", Sr = (t, e) => {
  if (typeof t != "string")
    return {
      type: "message",
      data: ha(t, e)
    };
  const n = t.charAt(0);
  return n === "b" ? {
    type: "message",
    data: dl(t.substring(1), e)
  } : Ft[n] ? t.length > 1 ? {
    type: Ft[n],
    data: t.substring(1)
  } : {
    type: Ft[n]
  } : Kn;
}, dl = (t, e) => {
  if (ll) {
    const n = hl(t);
    return ha(n, e);
  } else
    return { base64: !0, data: t };
}, ha = (t, e) => e === "blob" ? t instanceof Blob ? t : new Blob([t]) : t instanceof ArrayBuffer ? t : t.buffer, la = "", pl = (t, e) => {
  const n = t.length, r = new Array(n);
  let s = 0;
  t.forEach((i, o) => {
    Nr(i, !1, (a) => {
      r[o] = a, ++s === n && e(r.join(la));
    });
  });
}, ml = (t, e) => {
  const n = t.split(la), r = [];
  for (let s = 0; s < n.length; s++) {
    const i = Sr(n[s], e);
    if (r.push(i), i.type === "error")
      break;
  }
  return r;
};
function gl() {
  return new TransformStream({
    transform(t, e) {
      fl(t, (n) => {
        const r = n.length;
        let s;
        if (r < 126)
          s = new Uint8Array(1), new DataView(s.buffer).setUint8(0, r);
        else if (r < 65536) {
          s = new Uint8Array(3);
          const i = new DataView(s.buffer);
          i.setUint8(0, 126), i.setUint16(1, r);
        } else {
          s = new Uint8Array(9);
          const i = new DataView(s.buffer);
          i.setUint8(0, 127), i.setBigUint64(1, BigInt(r));
        }
        t.data && typeof t.data != "string" && (s[0] |= 128), e.enqueue(s), e.enqueue(n);
      });
    }
  });
}
let bn;
function Ut(t) {
  return t.reduce((e, n) => e + n.length, 0);
}
function Mt(t, e) {
  if (t[0].length === e)
    return t.shift();
  const n = new Uint8Array(e);
  let r = 0;
  for (let s = 0; s < e; s++)
    n[s] = t[0][r++], r === t[0].length && (t.shift(), r = 0);
  return t.length && r < t[0].length && (t[0] = t[0].slice(r)), n;
}
function yl(t, e) {
  bn || (bn = new TextDecoder());
  const n = [];
  let r = 0, s = -1, i = !1;
  return new TransformStream({
    transform(o, a) {
      for (n.push(o); ; ) {
        if (r === 0) {
          if (Ut(n) < 1)
            break;
          const u = Mt(n, 1);
          i = (u[0] & 128) === 128, s = u[0] & 127, s < 126 ? r = 3 : s === 126 ? r = 1 : r = 2;
        } else if (r === 1) {
          if (Ut(n) < 2)
            break;
          const u = Mt(n, 2);
          s = new DataView(u.buffer, u.byteOffset, u.length).getUint16(0), r = 3;
        } else if (r === 2) {
          if (Ut(n) < 8)
            break;
          const u = Mt(n, 8), c = new DataView(u.buffer, u.byteOffset, u.length), f = c.getUint32(0);
          if (f > Math.pow(2, 21) - 1) {
            a.enqueue(Kn);
            break;
          }
          s = f * Math.pow(2, 32) + c.getUint32(4), r = 3;
        } else {
          if (Ut(n) < s)
            break;
          const u = Mt(n, s);
          a.enqueue(Sr(i ? u : bn.decode(u), e)), r = 0;
        }
        if (s === 0 || s > t) {
          a.enqueue(Kn);
          break;
        }
      }
    }
  });
}
const da = 4;
function pe(t) {
  if (t) return _l(t);
}
function _l(t) {
  for (var e in pe.prototype)
    t[e] = pe.prototype[e];
  return t;
}
pe.prototype.on = pe.prototype.addEventListener = function(t, e) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + t] = this._callbacks["$" + t] || []).push(e), this;
};
pe.prototype.once = function(t, e) {
  function n() {
    this.off(t, n), e.apply(this, arguments);
  }
  return n.fn = e, this.on(t, n), this;
};
pe.prototype.off = pe.prototype.removeListener = pe.prototype.removeAllListeners = pe.prototype.removeEventListener = function(t, e) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var n = this._callbacks["$" + t];
  if (!n) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + t], this;
  for (var r, s = 0; s < n.length; s++)
    if (r = n[s], r === e || r.fn === e) {
      n.splice(s, 1);
      break;
    }
  return n.length === 0 && delete this._callbacks["$" + t], this;
};
pe.prototype.emit = function(t) {
  this._callbacks = this._callbacks || {};
  for (var e = new Array(arguments.length - 1), n = this._callbacks["$" + t], r = 1; r < arguments.length; r++)
    e[r - 1] = arguments[r];
  if (n) {
    n = n.slice(0);
    for (var r = 0, s = n.length; r < s; ++r)
      n[r].apply(this, e);
  }
  return this;
};
pe.prototype.emitReserved = pe.prototype.emit;
pe.prototype.listeners = function(t) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + t] || [];
};
pe.prototype.hasListeners = function(t) {
  return !!this.listeners(t).length;
};
const sn = typeof Promise == "function" && typeof Promise.resolve == "function" ? (e) => Promise.resolve().then(e) : (e, n) => n(e, 0), $e = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), vl = "arraybuffer";
function pa(t, ...e) {
  return e.reduce((n, r) => (t.hasOwnProperty(r) && (n[r] = t[r]), n), {});
}
const bl = $e.setTimeout, wl = $e.clearTimeout;
function on(t, e) {
  e.useNativeTimers ? (t.setTimeoutFn = bl.bind($e), t.clearTimeoutFn = wl.bind($e)) : (t.setTimeoutFn = $e.setTimeout.bind($e), t.clearTimeoutFn = $e.clearTimeout.bind($e));
}
const kl = 1.33;
function El(t) {
  return typeof t == "string" ? Ol(t) : Math.ceil((t.byteLength || t.size) * kl);
}
function Ol(t) {
  let e = 0, n = 0;
  for (let r = 0, s = t.length; r < s; r++)
    e = t.charCodeAt(r), e < 128 ? n += 1 : e < 2048 ? n += 2 : e < 55296 || e >= 57344 ? n += 3 : (r++, n += 4);
  return n;
}
function ma() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function Tl(t) {
  let e = "";
  for (let n in t)
    t.hasOwnProperty(n) && (e.length && (e += "&"), e += encodeURIComponent(n) + "=" + encodeURIComponent(t[n]));
  return e;
}
function Al(t) {
  let e = {}, n = t.split("&");
  for (let r = 0, s = n.length; r < s; r++) {
    let i = n[r].split("=");
    e[decodeURIComponent(i[0])] = decodeURIComponent(i[1]);
  }
  return e;
}
class Cl extends Error {
  constructor(e, n, r) {
    super(e), this.description = n, this.context = r, this.type = "TransportError";
  }
}
class zr extends pe {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(e) {
    super(), this.writable = !1, on(this, e), this.opts = e, this.query = e.query, this.socket = e.socket, this.supportsBinary = !e.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(e, n, r) {
    return super.emitReserved("error", new Cl(e, n, r)), this;
  }
  /**
   * Opens the transport.
   */
  open() {
    return this.readyState = "opening", this.doOpen(), this;
  }
  /**
   * Closes the transport.
   */
  close() {
    return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(), this.onClose()), this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(e) {
    this.readyState === "open" && this.write(e);
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open", this.writable = !0, super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(e) {
    const n = Sr(e, this.socket.binaryType);
    this.onPacket(n);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(e) {
    super.emitReserved("packet", e);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(e) {
    this.readyState = "closed", super.emitReserved("close", e);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(e) {
  }
  createUri(e, n = {}) {
    return e + "://" + this._hostname() + this._port() + this.opts.path + this._query(n);
  }
  _hostname() {
    const e = this.opts.hostname;
    return e.indexOf(":") === -1 ? e : "[" + e + "]";
  }
  _port() {
    return this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : "";
  }
  _query(e) {
    const n = Tl(e);
    return n.length ? "?" + n : "";
  }
}
class Nl extends zr {
  constructor() {
    super(...arguments), this._polling = !1;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(e) {
    this.readyState = "pausing";
    const n = () => {
      this.readyState = "paused", e();
    };
    if (this._polling || !this.writable) {
      let r = 0;
      this._polling && (r++, this.once("pollComplete", function() {
        --r || n();
      })), this.writable || (r++, this.once("drain", function() {
        --r || n();
      }));
    } else
      n();
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = !0, this.doPoll(), this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(e) {
    const n = (r) => {
      if (this.readyState === "opening" && r.type === "open" && this.onOpen(), r.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(r);
    };
    ml(e, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const e = () => {
      this.write([{ type: "close" }]);
    };
    this.readyState === "open" ? e() : this.once("open", e);
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(e) {
    this.writable = !1, pl(e, (n) => {
      this.doWrite(n, () => {
        this.writable = !0, this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const e = this.opts.secure ? "https" : "http", n = this.query || {};
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = ma()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(e, n);
  }
}
let ga = !1;
try {
  ga = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const Sl = ga;
function zl() {
}
class xl extends Nl {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(e) {
    if (super(e), typeof location < "u") {
      const n = location.protocol === "https:";
      let r = location.port;
      r || (r = n ? "443" : "80"), this.xd = typeof location < "u" && e.hostname !== location.hostname || r !== e.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data - data to send.
   * @param {Function} fn - called upon flush.
   * @private
   */
  doWrite(e, n) {
    const r = this.request({
      method: "POST",
      data: e
    });
    r.on("success", n), r.on("error", (s, i) => {
      this.onError("xhr post error", s, i);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const e = this.request();
    e.on("data", this.onData.bind(this)), e.on("error", (n, r) => {
      this.onError("xhr poll error", n, r);
    }), this.pollXhr = e;
  }
}
class Le extends pe {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(e, n, r) {
    super(), this.createRequest = e, on(this, r), this._opts = r, this._method = r.method || "GET", this._uri = n, this._data = r.data !== void 0 ? r.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var e;
    const n = pa(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    n.xdomain = !!this._opts.xd;
    const r = this._xhr = this.createRequest(n);
    try {
      r.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          r.setDisableHeaderCheck && r.setDisableHeaderCheck(!0);
          for (let s in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(s) && r.setRequestHeader(s, this._opts.extraHeaders[s]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          r.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        r.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (e = this._opts.cookieJar) === null || e === void 0 || e.addCookies(r), "withCredentials" in r && (r.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (r.timeout = this._opts.requestTimeout), r.onreadystatechange = () => {
        var s;
        r.readyState === 3 && ((s = this._opts.cookieJar) === null || s === void 0 || s.parseCookies(
          // @ts-ignore
          r.getResponseHeader("set-cookie")
        )), r.readyState === 4 && (r.status === 200 || r.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof r.status == "number" ? r.status : 0);
        }, 0));
      }, r.send(this._data);
    } catch (s) {
      this.setTimeoutFn(() => {
        this._onError(s);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = Le.requestsCount++, Le.requests[this._index] = this);
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(e) {
    this.emitReserved("error", e, this._xhr), this._cleanup(!0);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(e) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = zl, e)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete Le.requests[this._index], this._xhr = null;
    }
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const e = this._xhr.responseText;
    e !== null && (this.emitReserved("data", e), this.emitReserved("success"), this._cleanup());
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
Le.requestsCount = 0;
Le.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", bs);
  else if (typeof addEventListener == "function") {
    const t = "onpagehide" in $e ? "pagehide" : "unload";
    addEventListener(t, bs, !1);
  }
}
function bs() {
  for (let t in Le.requests)
    Le.requests.hasOwnProperty(t) && Le.requests[t].abort();
}
const Rl = (function() {
  const t = ya({
    xdomain: !1
  });
  return t && t.responseType !== null;
})();
class Il extends xl {
  constructor(e) {
    super(e);
    const n = e && e.forceBase64;
    this.supportsBinary = Rl && !n;
  }
  request(e = {}) {
    return Object.assign(e, { xd: this.xd }, this.opts), new Le(ya, this.uri(), e);
  }
}
function ya(t) {
  const e = t.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!e || Sl))
      return new XMLHttpRequest();
  } catch {
  }
  if (!e)
    try {
      return new $e[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const _a = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class $l extends zr {
  get name() {
    return "websocket";
  }
  doOpen() {
    const e = this.uri(), n = this.opts.protocols, r = _a ? {} : pa(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (r.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(e, n, r);
    } catch (s) {
      return this.emitReserved("error", s);
    }
    this.ws.binaryType = this.socket.binaryType, this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
    }, this.ws.onclose = (e) => this.onClose({
      description: "websocket connection closed",
      context: e
    }), this.ws.onmessage = (e) => this.onData(e.data), this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(e) {
    this.writable = !1;
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = n === e.length - 1;
      Nr(r, this.supportsBinary, (i) => {
        try {
          this.doWrite(r, i);
        } catch {
        }
        s && sn(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    typeof this.ws < "u" && (this.ws.onerror = () => {
    }, this.ws.close(), this.ws = null);
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const e = this.opts.secure ? "wss" : "ws", n = this.query || {};
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = ma()), this.supportsBinary || (n.b64 = 1), this.createUri(e, n);
  }
}
const wn = $e.WebSocket || $e.MozWebSocket;
class Pl extends $l {
  createSocket(e, n, r) {
    return _a ? new wn(e, n, r) : n ? new wn(e, n) : new wn(e);
  }
  doWrite(e, n) {
    this.ws.send(n);
  }
}
class Ul extends zr {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (e) {
      return this.emitReserved("error", e);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((e) => {
      this.onError("webtransport error", e);
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((e) => {
        const n = yl(Number.MAX_SAFE_INTEGER, this.socket.binaryType), r = e.readable.pipeThrough(n).getReader(), s = gl();
        s.readable.pipeTo(e.writable), this._writer = s.writable.getWriter();
        const i = () => {
          r.read().then(({ done: a, value: u }) => {
            a || (this.onPacket(u), i());
          }).catch((a) => {
          });
        };
        i();
        const o = { type: "open" };
        this.query.sid && (o.data = `{"sid":"${this.query.sid}"}`), this._writer.write(o).then(() => this.onOpen());
      });
    });
  }
  write(e) {
    this.writable = !1;
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = n === e.length - 1;
      this._writer.write(r).then(() => {
        s && sn(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    var e;
    (e = this._transport) === null || e === void 0 || e.close();
  }
}
const Ml = {
  websocket: Pl,
  webtransport: Ul,
  polling: Il
}, Dl = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Fl = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function Jn(t) {
  if (t.length > 8e3)
    throw "URI too long";
  const e = t, n = t.indexOf("["), r = t.indexOf("]");
  n != -1 && r != -1 && (t = t.substring(0, n) + t.substring(n, r).replace(/:/g, ";") + t.substring(r, t.length));
  let s = Dl.exec(t || ""), i = {}, o = 14;
  for (; o--; )
    i[Fl[o]] = s[o] || "";
  return n != -1 && r != -1 && (i.source = e, i.host = i.host.substring(1, i.host.length - 1).replace(/;/g, ":"), i.authority = i.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), i.ipv6uri = !0), i.pathNames = Zl(i, i.path), i.queryKey = Ll(i, i.query), i;
}
function Zl(t, e) {
  const n = /\/{2,9}/g, r = e.replace(n, "/").split("/");
  return (e.slice(0, 1) == "/" || e.length === 0) && r.splice(0, 1), e.slice(-1) == "/" && r.splice(r.length - 1, 1), r;
}
function Ll(t, e) {
  const n = {};
  return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(r, s, i) {
    s && (n[s] = i);
  }), n;
}
const Yn = typeof addEventListener == "function" && typeof removeEventListener == "function", Zt = [];
Yn && addEventListener("offline", () => {
  Zt.forEach((t) => t());
}, !1);
class Qe extends pe {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(e, n) {
    if (super(), this.binaryType = vl, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e && typeof e == "object" && (n = e, e = null), e) {
      const r = Jn(e);
      n.hostname = r.host, n.secure = r.protocol === "https" || r.protocol === "wss", n.port = r.port, r.query && (n.query = r.query);
    } else n.host && (n.hostname = Jn(n.host).host);
    on(this, n), this.secure = n.secure != null ? n.secure : typeof location < "u" && location.protocol === "https:", n.hostname && !n.port && (n.port = this.secure ? "443" : "80"), this.hostname = n.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = n.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, n.transports.forEach((r) => {
      const s = r.prototype.name;
      this.transports.push(s), this._transportsByName[s] = r;
    }), this.opts = Object.assign({
      path: "/engine.io",
      agent: !1,
      withCredentials: !1,
      upgrade: !0,
      timestampParam: "t",
      rememberUpgrade: !1,
      addTrailingSlash: !0,
      rejectUnauthorized: !0,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: !1
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = Al(this.opts.query)), Yn && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Zt.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(e) {
    const n = Object.assign({}, this.opts.query);
    n.EIO = da, n.transport = e, this.id && (n.sid = this.id);
    const r = Object.assign({}, this.opts, {
      query: n,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[e]);
    return new this._transportsByName[e](r);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const e = this.opts.rememberUpgrade && Qe.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const n = this.createTransport(e);
    n.open(), this.setTransport(n);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(e) {
    this.transport && this.transport.removeAllListeners(), this.transport = e, e.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (n) => this._onClose("transport close", n));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open", Qe.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(e) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
      switch (this.emitReserved("packet", e), this.emitReserved("heartbeat"), e.type) {
        case "open":
          this.onHandshake(JSON.parse(e.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          const n = new Error("server error");
          n.code = e.data, this._onError(n);
          break;
        case "message":
          this.emitReserved("data", e.data), this.emitReserved("message", e.data);
          break;
      }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(e) {
    this.emitReserved("handshake", e), this.id = e.sid, this.transport.query.sid = e.sid, this._pingInterval = e.pingInterval, this._pingTimeout = e.pingTimeout, this._maxPayload = e.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const e = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + e, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, e), this.opts.autoUnref && this._pingTimeoutTimer.unref();
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush();
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const e = this._getWritablePackets();
      this.transport.send(e), this._prevBufferLen = e.length, this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1))
      return this.writeBuffer;
    let n = 1;
    for (let r = 0; r < this.writeBuffer.length; r++) {
      const s = this.writeBuffer[r].data;
      if (s && (n += El(s)), r > 0 && n > this._maxPayload)
        return this.writeBuffer.slice(0, r);
      n += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return !0;
    const e = Date.now() > this._pingTimeoutTime;
    return e && (this._pingTimeoutTime = 0, sn(() => {
      this._onClose("ping timeout");
    }, this.setTimeoutFn)), e;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(e, n, r) {
    return this._sendPacket("message", e, n, r), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(e, n, r) {
    return this._sendPacket("message", e, n, r), this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type - packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(e, n, r, s) {
    if (typeof n == "function" && (s = n, n = void 0), typeof r == "function" && (s = r, r = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    r = r || {}, r.compress = r.compress !== !1;
    const i = {
      type: e,
      data: n,
      options: r
    };
    this.emitReserved("packetCreate", i), this.writeBuffer.push(i), s && this.once("flush", s), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const e = () => {
      this._onClose("forced close"), this.transport.close();
    }, n = () => {
      this.off("upgrade", n), this.off("upgradeError", n), e();
    }, r = () => {
      this.once("upgrade", n), this.once("upgradeError", n);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? r() : e();
    }) : this.upgrading ? r() : e()), this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(e) {
    if (Qe.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
      return this.transports.shift(), this._open();
    this.emitReserved("error", e), this._onClose("transport error", e);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(e, n) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), Yn && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const r = Zt.indexOf(this._offlineEventListener);
        r !== -1 && Zt.splice(r, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", e, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Qe.protocol = da;
class Bl extends Qe {
  constructor() {
    super(...arguments), this._upgrades = [];
  }
  onOpen() {
    if (super.onOpen(), this.readyState === "open" && this.opts.upgrade)
      for (let e = 0; e < this._upgrades.length; e++)
        this._probe(this._upgrades[e]);
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(e) {
    let n = this.createTransport(e), r = !1;
    Qe.priorWebsocketSuccess = !1;
    const s = () => {
      r || (n.send([{ type: "ping", data: "probe" }]), n.once("packet", (h) => {
        if (!r)
          if (h.type === "pong" && h.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n)
              return;
            Qe.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
              r || this.readyState !== "closed" && (f(), this.setTransport(n), n.send([{ type: "upgrade" }]), this.emitReserved("upgrade", n), n = null, this.upgrading = !1, this.flush());
            });
          } else {
            const l = new Error("probe error");
            l.transport = n.name, this.emitReserved("upgradeError", l);
          }
      }));
    };
    function i() {
      r || (r = !0, f(), n.close(), n = null);
    }
    const o = (h) => {
      const l = new Error("probe error: " + h);
      l.transport = n.name, i(), this.emitReserved("upgradeError", l);
    };
    function a() {
      o("transport closed");
    }
    function u() {
      o("socket closed");
    }
    function c(h) {
      n && h.name !== n.name && i();
    }
    const f = () => {
      n.removeListener("open", s), n.removeListener("error", o), n.removeListener("close", a), this.off("close", u), this.off("upgrading", c);
    };
    n.once("open", s), n.once("error", o), n.once("close", a), this.once("close", u), this.once("upgrading", c), this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn(() => {
      r || n.open();
    }, 200) : n.open();
  }
  onHandshake(e) {
    this._upgrades = this._filterUpgrades(e.upgrades), super.onHandshake(e);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(e) {
    const n = [];
    for (let r = 0; r < e.length; r++)
      ~this.transports.indexOf(e[r]) && n.push(e[r]);
    return n;
  }
}
let jl = class extends Bl {
  constructor(e, n = {}) {
    const r = typeof e == "object" ? e : n;
    (!r.transports || r.transports && typeof r.transports[0] == "string") && (r.transports = (r.transports || ["polling", "websocket", "webtransport"]).map((s) => Ml[s]).filter((s) => !!s)), super(e, r);
  }
};
function Vl(t, e = "", n) {
  let r = t;
  n = n || typeof location < "u" && location, t == null && (t = n.protocol + "//" + n.host), typeof t == "string" && (t.charAt(0) === "/" && (t.charAt(1) === "/" ? t = n.protocol + t : t = n.host + t), /^(https?|wss?):\/\//.test(t) || (typeof n < "u" ? t = n.protocol + "//" + t : t = "https://" + t), r = Jn(t)), r.port || (/^(http|ws)$/.test(r.protocol) ? r.port = "80" : /^(http|ws)s$/.test(r.protocol) && (r.port = "443")), r.path = r.path || "/";
  const i = r.host.indexOf(":") !== -1 ? "[" + r.host + "]" : r.host;
  return r.id = r.protocol + "://" + i + ":" + r.port + e, r.href = r.protocol + "://" + i + (n && n.port === r.port ? "" : ":" + r.port), r;
}
const ql = typeof ArrayBuffer == "function", Hl = (t) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t.buffer instanceof ArrayBuffer, va = Object.prototype.toString, Wl = typeof Blob == "function" || typeof Blob < "u" && va.call(Blob) === "[object BlobConstructor]", Kl = typeof File == "function" || typeof File < "u" && va.call(File) === "[object FileConstructor]";
function xr(t) {
  return ql && (t instanceof ArrayBuffer || Hl(t)) || Wl && t instanceof Blob || Kl && t instanceof File;
}
function Lt(t, e) {
  if (!t || typeof t != "object")
    return !1;
  if (Array.isArray(t)) {
    for (let n = 0, r = t.length; n < r; n++)
      if (Lt(t[n]))
        return !0;
    return !1;
  }
  if (xr(t))
    return !0;
  if (t.toJSON && typeof t.toJSON == "function" && arguments.length === 1)
    return Lt(t.toJSON(), !0);
  for (const n in t)
    if (Object.prototype.hasOwnProperty.call(t, n) && Lt(t[n]))
      return !0;
  return !1;
}
function Jl(t) {
  const e = [], n = t.data, r = t;
  return r.data = Xn(n, e), r.attachments = e.length, { packet: r, buffers: e };
}
function Xn(t, e) {
  if (!t)
    return t;
  if (xr(t)) {
    const n = { _placeholder: !0, num: e.length };
    return e.push(t), n;
  } else if (Array.isArray(t)) {
    const n = new Array(t.length);
    for (let r = 0; r < t.length; r++)
      n[r] = Xn(t[r], e);
    return n;
  } else if (typeof t == "object" && !(t instanceof Date)) {
    const n = {};
    for (const r in t)
      Object.prototype.hasOwnProperty.call(t, r) && (n[r] = Xn(t[r], e));
    return n;
  }
  return t;
}
function Yl(t, e) {
  return t.data = Gn(t.data, e), delete t.attachments, t;
}
function Gn(t, e) {
  if (!t)
    return t;
  if (t && t._placeholder === !0) {
    if (typeof t.num == "number" && t.num >= 0 && t.num < e.length)
      return e[t.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(t))
    for (let n = 0; n < t.length; n++)
      t[n] = Gn(t[n], e);
  else if (typeof t == "object")
    for (const n in t)
      Object.prototype.hasOwnProperty.call(t, n) && (t[n] = Gn(t[n], e));
  return t;
}
const Xl = [
  "connect",
  // used on the client side
  "connect_error",
  // used on the client side
  "disconnect",
  // used on both sides
  "disconnecting",
  // used on the server side
  "newListener",
  // used by the Node.js EventEmitter
  "removeListener"
  // used by the Node.js EventEmitter
];
var X;
(function(t) {
  t[t.CONNECT = 0] = "CONNECT", t[t.DISCONNECT = 1] = "DISCONNECT", t[t.EVENT = 2] = "EVENT", t[t.ACK = 3] = "ACK", t[t.CONNECT_ERROR = 4] = "CONNECT_ERROR", t[t.BINARY_EVENT = 5] = "BINARY_EVENT", t[t.BINARY_ACK = 6] = "BINARY_ACK";
})(X || (X = {}));
class Gl {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(e) {
    this.replacer = e;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(e) {
    return (e.type === X.EVENT || e.type === X.ACK) && Lt(e) ? this.encodeAsBinary({
      type: e.type === X.EVENT ? X.BINARY_EVENT : X.BINARY_ACK,
      nsp: e.nsp,
      data: e.data,
      id: e.id
    }) : [this.encodeAsString(e)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(e) {
    let n = "" + e.type;
    return (e.type === X.BINARY_EVENT || e.type === X.BINARY_ACK) && (n += e.attachments + "-"), e.nsp && e.nsp !== "/" && (n += e.nsp + ","), e.id != null && (n += e.id), e.data != null && (n += JSON.stringify(e.data, this.replacer)), n;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(e) {
    const n = Jl(e), r = this.encodeAsString(n.packet), s = n.buffers;
    return s.unshift(r), s;
  }
}
class Rr extends pe {
  /**
   * Decoder constructor
   */
  constructor(e) {
    super(), this.opts = Object.assign({
      reviver: void 0,
      maxAttachments: 10
    }, typeof e == "function" ? { reviver: e } : e);
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(e) {
    let n;
    if (typeof e == "string") {
      if (this.reconstructor)
        throw new Error("got plaintext data when reconstructing a packet");
      n = this.decodeString(e);
      const r = n.type === X.BINARY_EVENT;
      r || n.type === X.BINARY_ACK ? (n.type = r ? X.EVENT : X.ACK, this.reconstructor = new Ql(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
    } else if (xr(e) || e.base64)
      if (this.reconstructor)
        n = this.reconstructor.takeBinaryData(e), n && (this.reconstructor = null, super.emitReserved("decoded", n));
      else
        throw new Error("got binary data when not reconstructing a packet");
    else
      throw new Error("Unknown type: " + e);
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(e) {
    let n = 0;
    const r = {
      type: Number(e.charAt(0))
    };
    if (X[r.type] === void 0)
      throw new Error("unknown packet type " + r.type);
    if (r.type === X.BINARY_EVENT || r.type === X.BINARY_ACK) {
      const i = n + 1;
      for (; e.charAt(++n) !== "-" && n != e.length; )
        ;
      const o = e.substring(i, n);
      if (o != Number(o) || e.charAt(n) !== "-")
        throw new Error("Illegal attachments");
      const a = Number(o);
      if (!ed(a) || a < 0)
        throw new Error("Illegal attachments");
      if (a > this.opts.maxAttachments)
        throw new Error("too many attachments");
      r.attachments = a;
    }
    if (e.charAt(n + 1) === "/") {
      const i = n + 1;
      for (; ++n && !(e.charAt(n) === "," || n === e.length); )
        ;
      r.nsp = e.substring(i, n);
    } else
      r.nsp = "/";
    const s = e.charAt(n + 1);
    if (s !== "" && Number(s) == s) {
      const i = n + 1;
      for (; ++n; ) {
        const o = e.charAt(n);
        if (o == null || Number(o) != o) {
          --n;
          break;
        }
        if (n === e.length)
          break;
      }
      r.id = Number(e.substring(i, n + 1));
    }
    if (e.charAt(++n)) {
      const i = this.tryParse(e.substr(n));
      if (Rr.isPayloadValid(r.type, i))
        r.data = i;
      else
        throw new Error("invalid payload");
    }
    return r;
  }
  tryParse(e) {
    try {
      return JSON.parse(e, this.opts.reviver);
    } catch {
      return !1;
    }
  }
  static isPayloadValid(e, n) {
    switch (e) {
      case X.CONNECT:
        return ws(n);
      case X.DISCONNECT:
        return n === void 0;
      case X.CONNECT_ERROR:
        return typeof n == "string" || ws(n);
      case X.EVENT:
      case X.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Xl.indexOf(n[0]) === -1);
      case X.ACK:
      case X.BINARY_ACK:
        return Array.isArray(n);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
  }
}
class Ql {
  constructor(e) {
    this.packet = e, this.buffers = [], this.reconPack = e;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(e) {
    if (this.buffers.push(e), this.buffers.length === this.reconPack.attachments) {
      const n = Yl(this.reconPack, this.buffers);
      return this.finishedReconstruction(), n;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null, this.buffers = [];
  }
}
const ed = Number.isInteger || function(t) {
  return typeof t == "number" && isFinite(t) && Math.floor(t) === t;
};
function ws(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
const td = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, Decoder: Rr, Encoder: Gl, get PacketType() {
  return X;
} }, Symbol.toStringTag, { value: "Module" }));
function De(t, e, n) {
  return t.on(e, n), function() {
    t.off(e, n);
  };
}
const nd = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class ba extends pe {
  /**
   * `Socket` constructor.
   */
  constructor(e, n, r) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = e, this.nsp = n, r && r.auth && (this.auth = r.auth), this._opts = Object.assign({}, r), this.io._autoConnect && this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const e = this.io;
    this.subs = [
      De(e, "open", this.onopen.bind(this)),
      De(e, "packet", this.onpacket.bind(this)),
      De(e, "error", this.onerror.bind(this)),
      De(e, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    return this.connected ? this : (this.subEvents(), this.io._reconnecting || this.io.open(), this.io._readyState === "open" && this.onopen(), this);
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...e) {
    return e.unshift("message"), this.emit.apply(this, e), this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(e, ...n) {
    var r, s, i;
    if (nd.hasOwnProperty(e))
      throw new Error('"' + e.toString() + '" is a reserved event name');
    if (n.unshift(e), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(n), this;
    const o = {
      type: X.EVENT,
      data: n
    };
    if (o.options = {}, o.options.compress = this.flags.compress !== !1, typeof n[n.length - 1] == "function") {
      const f = this.ids++, h = n.pop();
      this._registerAckCallback(f, h), o.id = f;
    }
    const a = (s = (r = this.io.engine) === null || r === void 0 ? void 0 : r.transport) === null || s === void 0 ? void 0 : s.writable, u = this.connected && !(!((i = this.io.engine) === null || i === void 0) && i._hasPingExpired());
    return this.flags.volatile && !a || (u ? (this.notifyOutgoingListeners(o), this.packet(o)) : this.sendBuffer.push(o)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(e, n) {
    var r;
    const s = (r = this.flags.timeout) !== null && r !== void 0 ? r : this._opts.ackTimeout;
    if (s === void 0) {
      this.acks[e] = n;
      return;
    }
    const i = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let a = 0; a < this.sendBuffer.length; a++)
        this.sendBuffer[a].id === e && this.sendBuffer.splice(a, 1);
      n.call(this, new Error("operation has timed out"));
    }, s), o = (...a) => {
      this.io.clearTimeoutFn(i), n.apply(this, a);
    };
    o.withError = !0, this.acks[e] = o;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(e, ...n) {
    return new Promise((r, s) => {
      const i = (o, a) => o ? s(o) : r(a);
      i.withError = !0, n.push(i), this.emit(e, ...n);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(e) {
    let n;
    typeof e[e.length - 1] == "function" && (n = e.pop());
    const r = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: e,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    e.push((s, ...i) => (this._queue[0], s !== null ? r.tryCount > this._opts.retries && (this._queue.shift(), n && n(s)) : (this._queue.shift(), n && n(null, ...i)), r.pending = !1, this._drainQueue())), this._queue.push(r), this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(e = !1) {
    if (!this.connected || this._queue.length === 0)
      return;
    const n = this._queue[0];
    n.pending && !e || (n.pending = !0, n.tryCount++, this.flags = n.flags, this.emit.apply(this, n.args));
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(e) {
    e.nsp = this.nsp, this.io._packet(e);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    typeof this.auth == "function" ? this.auth((e) => {
      this._sendConnectPacket(e);
    }) : this._sendConnectPacket(this.auth);
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(e) {
    this.packet({
      type: X.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, e) : e
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(e) {
    this.connected || this.emitReserved("connect_error", e);
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(e, n) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", e, n), this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((e) => {
      if (!this.sendBuffer.some((r) => String(r.id) === e)) {
        const r = this.acks[e];
        delete this.acks[e], r.withError && r.call(this, new Error("socket has been disconnected"));
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(e) {
    if (e.nsp === this.nsp)
      switch (e.type) {
        case X.CONNECT:
          e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case X.EVENT:
        case X.BINARY_EVENT:
          this.onevent(e);
          break;
        case X.ACK:
        case X.BINARY_ACK:
          this.onack(e);
          break;
        case X.DISCONNECT:
          this.ondisconnect();
          break;
        case X.CONNECT_ERROR:
          this.destroy();
          const r = new Error(e.data.message);
          r.data = e.data.data, this.emitReserved("connect_error", r);
          break;
      }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(e) {
    const n = e.data || [];
    e.id != null && n.push(this.ack(e.id)), this.connected ? this.emitEvent(n) : this.receiveBuffer.push(Object.freeze(n));
  }
  emitEvent(e) {
    if (this._anyListeners && this._anyListeners.length) {
      const n = this._anyListeners.slice();
      for (const r of n)
        r.apply(this, e);
    }
    super.emit.apply(this, e), this._pid && e.length && typeof e[e.length - 1] == "string" && (this._lastOffset = e[e.length - 1]);
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(e) {
    const n = this;
    let r = !1;
    return function(...s) {
      r || (r = !0, n.packet({
        type: X.ACK,
        id: e,
        data: s
      }));
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(e) {
    const n = this.acks[e.id];
    typeof n == "function" && (delete this.acks[e.id], n.withError && e.data.unshift(null), n.apply(this, e.data));
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(e, n) {
    this.id = e, this.recovered = n && this._pid === n, this._pid = n, this.connected = !0, this.emitBuffered(), this._drainQueue(!0), this.emitReserved("connect");
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((e) => this.emitEvent(e)), this.receiveBuffer = [], this.sendBuffer.forEach((e) => {
      this.notifyOutgoingListeners(e), this.packet(e);
    }), this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy(), this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    this.subs && (this.subs.forEach((e) => e()), this.subs = void 0), this.io._destroy(this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    return this.connected && this.packet({ type: X.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(e) {
    return this.flags.compress = e, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    return this.flags.volatile = !0, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(e) {
    return this.flags.timeout = e, this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(e), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(e), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(e) {
    if (!this._anyListeners)
      return this;
    if (e) {
      const n = this._anyListeners;
      for (let r = 0; r < n.length; r++)
        if (e === n[r])
          return n.splice(r, 1), this;
    } else
      this._anyListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(e), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(e), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(e) {
    if (!this._anyOutgoingListeners)
      return this;
    if (e) {
      const n = this._anyOutgoingListeners;
      for (let r = 0; r < n.length; r++)
        if (e === n[r])
          return n.splice(r, 1), this;
    } else
      this._anyOutgoingListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(e) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const n = this._anyOutgoingListeners.slice();
      for (const r of n)
        r.apply(this, e.data);
    }
  }
}
function lt(t) {
  t = t || {}, this.ms = t.min || 100, this.max = t.max || 1e4, this.factor = t.factor || 2, this.jitter = t.jitter > 0 && t.jitter <= 1 ? t.jitter : 0, this.attempts = 0;
}
lt.prototype.duration = function() {
  var t = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var e = Math.random(), n = Math.floor(e * this.jitter * t);
    t = (Math.floor(e * 10) & 1) == 0 ? t - n : t + n;
  }
  return Math.min(t, this.max) | 0;
};
lt.prototype.reset = function() {
  this.attempts = 0;
};
lt.prototype.setMin = function(t) {
  this.ms = t;
};
lt.prototype.setMax = function(t) {
  this.max = t;
};
lt.prototype.setJitter = function(t) {
  this.jitter = t;
};
class Qn extends pe {
  constructor(e, n) {
    var r;
    super(), this.nsps = {}, this.subs = [], e && typeof e == "object" && (n = e, e = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, on(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((r = n.randomizationFactor) !== null && r !== void 0 ? r : 0.5), this.backoff = new lt({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = e;
    const s = n.parser || td;
    this.encoder = new s.Encoder(), this.decoder = new s.Decoder(), this._autoConnect = n.autoConnect !== !1, this._autoConnect && this.open();
  }
  reconnection(e) {
    return arguments.length ? (this._reconnection = !!e, e || (this.skipReconnect = !0), this) : this._reconnection;
  }
  reconnectionAttempts(e) {
    return e === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = e, this);
  }
  reconnectionDelay(e) {
    var n;
    return e === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = e, (n = this.backoff) === null || n === void 0 || n.setMin(e), this);
  }
  randomizationFactor(e) {
    var n;
    return e === void 0 ? this._randomizationFactor : (this._randomizationFactor = e, (n = this.backoff) === null || n === void 0 || n.setJitter(e), this);
  }
  reconnectionDelayMax(e) {
    var n;
    return e === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e, (n = this.backoff) === null || n === void 0 || n.setMax(e), this);
  }
  timeout(e) {
    return arguments.length ? (this._timeout = e, this) : this._timeout;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect();
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(e) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new jl(this.uri, this.opts);
    const n = this.engine, r = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const s = De(n, "open", function() {
      r.onopen(), e && e();
    }), i = (a) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", a), e ? e(a) : this.maybeReconnectOnOpen();
    }, o = De(n, "error", i);
    if (this._timeout !== !1) {
      const a = this._timeout, u = this.setTimeoutFn(() => {
        s(), i(new Error("timeout")), n.close();
      }, a);
      this.opts.autoUnref && u.unref(), this.subs.push(() => {
        this.clearTimeoutFn(u);
      });
    }
    return this.subs.push(s), this.subs.push(o), this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(e) {
    return this.open(e);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const e = this.engine;
    this.subs.push(
      De(e, "ping", this.onping.bind(this)),
      De(e, "data", this.ondata.bind(this)),
      De(e, "error", this.onerror.bind(this)),
      De(e, "close", this.onclose.bind(this)),
      // @ts-ignore
      De(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(e) {
    try {
      this.decoder.add(e);
    } catch (n) {
      this.onclose("parse error", n);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(e) {
    sn(() => {
      this.emitReserved("packet", e);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(e) {
    this.emitReserved("error", e);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(e, n) {
    let r = this.nsps[e];
    return r ? this._autoConnect && !r.active && r.connect() : (r = new ba(this, e, n), this.nsps[e] = r), r;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(e) {
    const n = Object.keys(this.nsps);
    for (const r of n)
      if (this.nsps[r].active)
        return;
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(e) {
    const n = this.encoder.encode(e);
    for (let r = 0; r < n.length; r++)
      this.engine.write(n[r], e.options);
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((e) => e()), this.subs.length = 0, this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = !0, this._reconnecting = !1, this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(e, n) {
    var r;
    this.cleanup(), (r = this.engine) === null || r === void 0 || r.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", e, n), this._reconnection && !this.skipReconnect && this.reconnect();
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const e = this;
    if (this.backoff.attempts >= this._reconnectionAttempts)
      this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const n = this.backoff.duration();
      this._reconnecting = !0;
      const r = this.setTimeoutFn(() => {
        e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts), !e.skipReconnect && e.open((s) => {
          s ? (e._reconnecting = !1, e.reconnect(), this.emitReserved("reconnect_error", s)) : e.onreconnect();
        }));
      }, n);
      this.opts.autoUnref && r.unref(), this.subs.push(() => {
        this.clearTimeoutFn(r);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const e = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", e);
  }
}
const mt = {};
function kn(t, e) {
  typeof t == "object" && (e = t, t = void 0), e = e || {};
  const n = Vl(t, e.path || "/socket.io"), r = n.source, s = n.id, i = n.path, o = mt[s] && i in mt[s].nsps, a = e.forceNew || e["force new connection"] || e.multiplex === !1 || o;
  let u;
  return a ? u = new Qn(r, e) : (mt[s] || (mt[s] = new Qn(r, e)), u = mt[s]), n.query && !e.query && (e.query = n.queryKey), u.socket(n.path, e);
}
Object.assign(kn, {
  Manager: Qn,
  Socket: ba,
  io: kn,
  connect: kn
});
function Nt(t) {
  "@babel/helpers - typeof";
  return Nt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Nt(t);
}
var Fe = Uint8Array, xe = Uint16Array, Ir = Int32Array, $r = new Fe([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), Pr = new Fe([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), ks = new Fe([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), wa = function(t, e) {
  for (var n = new xe(31), r = 0; r < 31; ++r)
    n[r] = e += 1 << t[r - 1];
  for (var s = new Ir(n[30]), r = 1; r < 30; ++r)
    for (var i = n[r]; i < n[r + 1]; ++i)
      s[i] = i - n[r] << 5 | r;
  return { b: n, r: s };
}, ka = wa($r, 2), rd = ka.b, er = ka.r;
rd[28] = 258, er[258] = 28;
var sd = wa(Pr, 0), Es = sd.r, tr = new xe(32768);
for (var ce = 0; ce < 32768; ++ce) {
  var Ye = (ce & 43690) >> 1 | (ce & 21845) << 1;
  Ye = (Ye & 52428) >> 2 | (Ye & 13107) << 2, Ye = (Ye & 61680) >> 4 | (Ye & 3855) << 4, tr[ce] = ((Ye & 65280) >> 8 | (Ye & 255) << 8) >> 1;
}
var Ot = (function(t, e, n) {
  for (var r = t.length, s = 0, i = new xe(e); s < r; ++s)
    t[s] && ++i[t[s] - 1];
  var o = new xe(e);
  for (s = 1; s < e; ++s)
    o[s] = o[s - 1] + i[s - 1] << 1;
  var a;
  if (n) {
    a = new xe(1 << e);
    var u = 15 - e;
    for (s = 0; s < r; ++s)
      if (t[s])
        for (var c = s << 4 | t[s], f = e - t[s], h = o[t[s] - 1]++ << f, l = h | (1 << f) - 1; h <= l; ++h)
          a[tr[h] >> u] = c;
  } else
    for (a = new xe(r), s = 0; s < r; ++s)
      t[s] && (a[s] = tr[o[t[s] - 1]++] >> 15 - t[s]);
  return a;
}), rt = new Fe(288);
for (var ce = 0; ce < 144; ++ce)
  rt[ce] = 8;
for (var ce = 144; ce < 256; ++ce)
  rt[ce] = 9;
for (var ce = 256; ce < 280; ++ce)
  rt[ce] = 7;
for (var ce = 280; ce < 288; ++ce)
  rt[ce] = 8;
var Xt = new Fe(32);
for (var ce = 0; ce < 32; ++ce)
  Xt[ce] = 5;
var id = /* @__PURE__ */ Ot(rt, 9, 0), od = /* @__PURE__ */ Ot(Xt, 5, 0), Ea = function(t) {
  return (t + 7) / 8 | 0;
}, ad = function(t, e, n) {
  return (n == null || n > t.length) && (n = t.length), new Fe(t.subarray(e, n));
}, qe = function(t, e, n) {
  n <<= e & 7;
  var r = e / 8 | 0;
  t[r] |= n, t[r + 1] |= n >> 8;
}, gt = function(t, e, n) {
  n <<= e & 7;
  var r = e / 8 | 0;
  t[r] |= n, t[r + 1] |= n >> 8, t[r + 2] |= n >> 16;
}, En = function(t, e) {
  for (var n = [], r = 0; r < t.length; ++r)
    t[r] && n.push({ s: r, f: t[r] });
  var s = n.length, i = n.slice();
  if (!s)
    return { t: Ta, l: 0 };
  if (s == 1) {
    var o = new Fe(n[0].s + 1);
    return o[n[0].s] = 1, { t: o, l: 1 };
  }
  n.sort(function($, C) {
    return $.f - C.f;
  }), n.push({ s: -1, f: 25001 });
  var a = n[0], u = n[1], c = 0, f = 1, h = 2;
  for (n[0] = { s: -1, f: a.f + u.f, l: a, r: u }; f != s - 1; )
    a = n[n[c].f < n[h].f ? c++ : h++], u = n[c != f && n[c].f < n[h].f ? c++ : h++], n[f++] = { s: -1, f: a.f + u.f, l: a, r: u };
  for (var l = i[0].s, r = 1; r < s; ++r)
    i[r].s > l && (l = i[r].s);
  var d = new xe(l + 1), g = nr(n[f - 1], d, 0);
  if (g > e) {
    var r = 0, y = 0, b = g - e, T = 1 << b;
    for (i.sort(function(C, k) {
      return d[k.s] - d[C.s] || C.f - k.f;
    }); r < s; ++r) {
      var D = i[r].s;
      if (d[D] > e)
        y += T - (1 << g - d[D]), d[D] = e;
      else
        break;
    }
    for (y >>= b; y > 0; ) {
      var N = i[r].s;
      d[N] < e ? y -= 1 << e - d[N]++ - 1 : ++r;
    }
    for (; r >= 0 && y; --r) {
      var I = i[r].s;
      d[I] == e && (--d[I], ++y);
    }
    g = e;
  }
  return { t: new Fe(d), l: g };
}, nr = function(t, e, n) {
  return t.s == -1 ? Math.max(nr(t.l, e, n + 1), nr(t.r, e, n + 1)) : e[t.s] = n;
}, Os = function(t) {
  for (var e = t.length; e && !t[--e]; )
    ;
  for (var n = new xe(++e), r = 0, s = t[0], i = 1, o = function(u) {
    n[r++] = u;
  }, a = 1; a <= e; ++a)
    if (t[a] == s && a != e)
      ++i;
    else {
      if (!s && i > 2) {
        for (; i > 138; i -= 138)
          o(32754);
        i > 2 && (o(i > 10 ? i - 11 << 5 | 28690 : i - 3 << 5 | 12305), i = 0);
      } else if (i > 3) {
        for (o(s), --i; i > 6; i -= 6)
          o(8304);
        i > 2 && (o(i - 3 << 5 | 8208), i = 0);
      }
      for (; i--; )
        o(s);
      i = 1, s = t[a];
    }
  return { c: n.subarray(0, r), n: e };
}, yt = function(t, e) {
  for (var n = 0, r = 0; r < e.length; ++r)
    n += t[r] * e[r];
  return n;
}, Oa = function(t, e, n) {
  var r = n.length, s = Ea(e + 2);
  t[s] = r & 255, t[s + 1] = r >> 8, t[s + 2] = t[s] ^ 255, t[s + 3] = t[s + 1] ^ 255;
  for (var i = 0; i < r; ++i)
    t[s + i + 4] = n[i];
  return (s + 4 + r) * 8;
}, Ts = function(t, e, n, r, s, i, o, a, u, c, f) {
  qe(e, f++, n), ++s[256];
  for (var h = En(s, 15), l = h.t, d = h.l, g = En(i, 15), y = g.t, b = g.l, T = Os(l), D = T.c, N = T.n, I = Os(y), $ = I.c, C = I.n, k = new xe(19), m = 0; m < D.length; ++m)
    ++k[D[m] & 31];
  for (var m = 0; m < $.length; ++m)
    ++k[$[m] & 31];
  for (var p = En(k, 7), v = p.t, O = p.l, E = 19; E > 4 && !v[ks[E - 1]]; --E)
    ;
  var P = c + 5 << 3, Z = yt(s, rt) + yt(i, Xt) + o, q = yt(s, l) + yt(i, y) + o + 14 + 3 * E + yt(k, v) + 2 * k[16] + 3 * k[17] + 7 * k[18];
  if (u >= 0 && P <= Z && P <= q)
    return Oa(e, f, t.subarray(u, u + c));
  var J, z, F, A;
  if (qe(e, f, 1 + (q < Z)), f += 2, q < Z) {
    J = Ot(l, d, 0), z = l, F = Ot(y, b, 0), A = y;
    var L = Ot(v, O, 0);
    qe(e, f, N - 257), qe(e, f + 5, C - 1), qe(e, f + 10, E - 4), f += 14;
    for (var m = 0; m < E; ++m)
      qe(e, f + 3 * m, v[ks[m]]);
    f += 3 * E;
    for (var x = [D, $], U = 0; U < 2; ++U)
      for (var S = x[U], m = 0; m < S.length; ++m) {
        var H = S[m] & 31;
        qe(e, f, L[H]), f += v[H], H > 15 && (qe(e, f, S[m] >> 5 & 127), f += S[m] >> 12);
      }
  } else
    J = id, z = rt, F = od, A = Xt;
  for (var m = 0; m < a; ++m) {
    var B = r[m];
    if (B > 255) {
      var H = B >> 18 & 31;
      gt(e, f, J[H + 257]), f += z[H + 257], H > 7 && (qe(e, f, B >> 23 & 31), f += $r[H]);
      var se = B & 31;
      gt(e, f, F[se]), f += A[se], se > 3 && (gt(e, f, B >> 5 & 8191), f += Pr[se]);
    } else
      gt(e, f, J[B]), f += z[B];
  }
  return gt(e, f, J[256]), f + z[256];
}, cd = /* @__PURE__ */ new Ir([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), Ta = /* @__PURE__ */ new Fe(0), ud = function(t, e, n, r, s, i) {
  var o = i.z || t.length, a = new Fe(r + o + 5 * (1 + Math.ceil(o / 7e3)) + s), u = a.subarray(r, a.length - s), c = i.l, f = (i.r || 0) & 7;
  if (e) {
    f && (u[0] = i.r >> 3);
    for (var h = cd[e - 1], l = h >> 13, d = h & 8191, g = (1 << n) - 1, y = i.p || new xe(32768), b = i.h || new xe(g + 1), T = Math.ceil(n / 3), D = 2 * T, N = function(W) {
      return (t[W] ^ t[W + 1] << T ^ t[W + 2] << D) & g;
    }, I = new Ir(25e3), $ = new xe(288), C = new xe(32), k = 0, m = 0, p = i.i || 0, v = 0, O = i.w || 0, E = 0; p + 2 < o; ++p) {
      var P = N(p), Z = p & 32767, q = b[P];
      if (y[Z] = q, b[P] = Z, O <= p) {
        var J = o - p;
        if ((k > 7e3 || v > 24576) && (J > 423 || !c)) {
          f = Ts(t, u, 0, I, $, C, m, v, E, p - E, f), v = k = m = 0, E = p;
          for (var z = 0; z < 286; ++z)
            $[z] = 0;
          for (var z = 0; z < 30; ++z)
            C[z] = 0;
        }
        var F = 2, A = 0, L = d, x = Z - q & 32767;
        if (J > 2 && P == N(p - x))
          for (var U = Math.min(l, J) - 1, S = Math.min(32767, p), H = Math.min(258, J); x <= S && --L && Z != q; ) {
            if (t[p + F] == t[p + F - x]) {
              for (var B = 0; B < H && t[p + B] == t[p + B - x]; ++B)
                ;
              if (B > F) {
                if (F = B, A = x, B > U)
                  break;
                for (var se = Math.min(x, B - 2), me = 0, z = 0; z < se; ++z) {
                  var V = p - x + z & 32767, Y = y[V], te = V - Y & 32767;
                  te > me && (me = te, q = V);
                }
              }
            }
            Z = q, q = y[Z], x += Z - q & 32767;
          }
        if (A) {
          I[v++] = 268435456 | er[F] << 18 | Es[A];
          var M = er[F] & 31, ie = Es[A] & 31;
          m += $r[M] + Pr[ie], ++$[257 + M], ++C[ie], O = p + F, ++k;
        } else
          I[v++] = t[p], ++$[t[p]];
      }
    }
    for (p = Math.max(p, O); p < o; ++p)
      I[v++] = t[p], ++$[t[p]];
    f = Ts(t, u, c, I, $, C, m, v, E, p - E, f), c || (i.r = f & 7 | u[f / 8 | 0] << 3, f -= 7, i.h = b, i.p = y, i.i = p, i.w = O);
  } else {
    for (var p = i.w || 0; p < o + c; p += 65535) {
      var oe = p + 65535;
      oe >= o && (u[f / 8 | 0] = c, oe = o), f = Oa(u, f + 1, t.subarray(p, oe));
    }
    i.i = o;
  }
  return ad(a, 0, r + Ea(f) + s);
}, Aa = function() {
  var t = 1, e = 0;
  return {
    p: function(n) {
      for (var r = t, s = e, i = n.length | 0, o = 0; o != i; ) {
        for (var a = Math.min(o + 2655, i); o < a; ++o)
          s += r += n[o];
        r = (r & 65535) + 15 * (r >> 16), s = (s & 65535) + 15 * (s >> 16);
      }
      t = r, e = s;
    },
    d: function() {
      return t %= 65521, e %= 65521, (t & 255) << 24 | (t & 65280) << 8 | (e & 255) << 8 | e >> 8;
    }
  };
}, fd = function(t, e, n, r, s) {
  if (!s && (s = { l: 1 }, e.dictionary)) {
    var i = e.dictionary.subarray(-32768), o = new Fe(i.length + t.length);
    o.set(i), o.set(t, i.length), t = o, s.w = i.length;
  }
  return ud(t, e.level == null ? 6 : e.level, e.mem == null ? s.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(t.length))) * 1.5) : 20 : 12 + e.mem, n, r, s);
}, Ca = function(t, e, n) {
  for (; n; ++e)
    t[e] = n, n >>>= 8;
}, hd = function(t, e) {
  var n = e.level, r = n == 0 ? 0 : n < 6 ? 1 : n == 9 ? 3 : 2;
  if (t[0] = 120, t[1] = r << 6 | (e.dictionary && 32), t[1] |= 31 - (t[0] << 8 | t[1]) % 31, e.dictionary) {
    var s = Aa();
    s.p(e.dictionary), Ca(t, 2, s.d());
  }
};
function _p(t, e) {
  e || (e = {});
  var n = Aa();
  n.p(t);
  var r = fd(t, e, e.dictionary ? 6 : 2, 4);
  return hd(r, e), Ca(r, r.length - 4, n.d()), r;
}
var ld = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), dd = 0;
try {
  ld.decode(Ta, { stream: !0 }), dd = 1;
} catch {
}
function pd(t) {
  if (Array.isArray(t)) return t;
}
function md(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var r, s, i, o, a = [], u = !0, c = !1;
    try {
      if (i = (n = n.call(t)).next, e !== 0) for (; !(u = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); u = !0) ;
    } catch (f) {
      c = !0, s = f;
    } finally {
      try {
        if (!u && n.return != null && (o = n.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw s;
      }
    }
    return a;
  }
}
function As(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
  return r;
}
function gd(t, e) {
  if (t) {
    if (typeof t == "string") return As(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? As(t, e) : void 0;
  }
}
function yd() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vp(t, e) {
  return pd(t) || md(t, e) || gd(t, e) || yd();
}
function Cs(t, e = "utf8") {
  return new TextDecoder(e).decode(t);
}
const _d = new TextEncoder();
function vd(t) {
  return _d.encode(t);
}
const bd = 1024 * 8, wd = (() => {
  const t = new Uint8Array(4), e = new Uint32Array(t.buffer);
  return !((e[0] = 1) & t[0]);
})(), On = {
  int8: globalThis.Int8Array,
  uint8: globalThis.Uint8Array,
  int16: globalThis.Int16Array,
  uint16: globalThis.Uint16Array,
  int32: globalThis.Int32Array,
  uint32: globalThis.Uint32Array,
  uint64: globalThis.BigUint64Array,
  int64: globalThis.BigInt64Array,
  float32: globalThis.Float32Array,
  float64: globalThis.Float64Array
};
class Ur {
  /**
   * Reference to the internal ArrayBuffer object.
   */
  buffer;
  /**
   * Byte length of the internal ArrayBuffer.
   */
  byteLength;
  /**
   * Byte offset of the internal ArrayBuffer.
   */
  byteOffset;
  /**
   * Byte length of the internal ArrayBuffer.
   */
  length;
  /**
   * The current offset of the buffer's pointer.
   */
  offset;
  lastWrittenByte;
  littleEndian;
  _data;
  _mark;
  _marks;
  /**
   * Create a new IOBuffer.
   * @param data - The data to construct the IOBuffer with.
   * If data is a number, it will be the new buffer's length<br>
   * If data is `undefined`, the buffer will be initialized with a default length of 8Kb<br>
   * If data is an ArrayBuffer, SharedArrayBuffer, an ArrayBufferView (Typed Array), an IOBuffer instance,
   * or a Node.js Buffer, a view will be created over the underlying ArrayBuffer.
   * @param options - An object for the options.
   * @returns A new IOBuffer instance.
   */
  constructor(e = bd, n = {}) {
    let r = !1;
    typeof e == "number" ? e = new ArrayBuffer(e) : (r = !0, this.lastWrittenByte = e.byteLength);
    const s = n.offset ? n.offset >>> 0 : 0, i = e.byteLength - s;
    let o = s;
    (ArrayBuffer.isView(e) || e instanceof Ur) && (e.byteLength !== e.buffer.byteLength && (o = e.byteOffset + s), e = e.buffer), r ? this.lastWrittenByte = i : this.lastWrittenByte = 0, this.buffer = e, this.length = i, this.byteLength = i, this.byteOffset = o, this.offset = 0, this.littleEndian = !0, this._data = new DataView(this.buffer, o, i), this._mark = 0, this._marks = [];
  }
  /**
   * Checks if the memory allocated to the buffer is sufficient to store more
   * bytes after the offset.
   * @param byteLength - The needed memory in bytes.
   * @returns `true` if there is sufficient space and `false` otherwise.
   */
  available(e = 1) {
    return this.offset + e <= this.length;
  }
  /**
   * Check if little-endian mode is used for reading and writing multi-byte
   * values.
   * @returns `true` if little-endian mode is used, `false` otherwise.
   */
  isLittleEndian() {
    return this.littleEndian;
  }
  /**
   * Set little-endian mode for reading and writing multi-byte values.
   * @returns This.
   */
  setLittleEndian() {
    return this.littleEndian = !0, this;
  }
  /**
   * Check if big-endian mode is used for reading and writing multi-byte values.
   * @returns `true` if big-endian mode is used, `false` otherwise.
   */
  isBigEndian() {
    return !this.littleEndian;
  }
  /**
   * Switches to big-endian mode for reading and writing multi-byte values.
   * @returns This.
   */
  setBigEndian() {
    return this.littleEndian = !1, this;
  }
  /**
   * Move the pointer n bytes forward.
   * @param n - Number of bytes to skip.
   * @returns This.
   */
  skip(e = 1) {
    return this.offset += e, this;
  }
  /**
   * Move the pointer n bytes backward.
   * @param n - Number of bytes to move back.
   * @returns This.
   */
  back(e = 1) {
    return this.offset -= e, this;
  }
  /**
   * Move the pointer to the given offset.
   * @param offset - The offset to move to.
   * @returns This.
   */
  seek(e) {
    return this.offset = e, this;
  }
  /**
   * Store the current pointer offset.
   * @see {@link IOBuffer#reset}
   * @returns This.
   */
  mark() {
    return this._mark = this.offset, this;
  }
  /**
   * Move the pointer back to the last pointer offset set by mark.
   * @see {@link IOBuffer#mark}
   * @returns This.
   */
  reset() {
    return this.offset = this._mark, this;
  }
  /**
   * Push the current pointer offset to the mark stack.
   * @see {@link IOBuffer#popMark}
   * @returns This.
   */
  pushMark() {
    return this._marks.push(this.offset), this;
  }
  /**
   * Pop the last pointer offset from the mark stack, and set the current
   * pointer offset to the popped value.
   * @see {@link IOBuffer#pushMark}
   * @returns This.
   */
  popMark() {
    const e = this._marks.pop();
    if (e === void 0)
      throw new Error("Mark stack empty");
    return this.seek(e), this;
  }
  /**
   * Move the pointer offset back to 0.
   * @returns This.
   */
  rewind() {
    return this.offset = 0, this;
  }
  /**
   * Make sure the buffer has sufficient memory to write a given byteLength at
   * the current pointer offset.
   * If the buffer's memory is insufficient, this method will create a new
   * buffer (a copy) with a length that is twice (byteLength + current offset).
   * @param byteLength - The needed memory in bytes.
   * @returns This.
   */
  ensureAvailable(e = 1) {
    if (!this.available(e)) {
      const r = (this.offset + e) * 2, s = new Uint8Array(r);
      s.set(new Uint8Array(this.buffer)), this.buffer = s.buffer, this.length = r, this.byteLength = r, this._data = new DataView(this.buffer);
    }
    return this;
  }
  /**
   * Read a byte and return false if the byte's value is 0, or true otherwise.
   * Moves pointer forward by one byte.
   * @returns The read boolean.
   */
  readBoolean() {
    return this.readUint8() !== 0;
  }
  /**
   * Read a signed 8-bit integer and move pointer forward by 1 byte.
   * @returns The read byte.
   */
  readInt8() {
    return this._data.getInt8(this.offset++);
  }
  /**
   * Read an unsigned 8-bit integer and move pointer forward by 1 byte.
   * @returns The read byte.
   */
  readUint8() {
    return this._data.getUint8(this.offset++);
  }
  /**
   * Alias for {@link IOBuffer#readUint8}.
   * @returns The read byte.
   */
  readByte() {
    return this.readUint8();
  }
  /**
   * Read `n` bytes and move pointer forward by `n` bytes.
   * @param n - Number of bytes to read.
   * @returns The read bytes.
   */
  readBytes(e = 1) {
    return this.readArray(e, "uint8");
  }
  /**
   * Creates an array of corresponding to the type `type` and size `size`.
   * For example type `uint8` will create a `Uint8Array`.
   * @param size - size of the resulting array
   * @param type - number type of elements to read
   * @returns The read array.
   */
  readArray(e, n) {
    const r = On[n].BYTES_PER_ELEMENT * e, s = this.byteOffset + this.offset, i = this.buffer.slice(s, s + r);
    if (this.littleEndian === wd && n !== "uint8" && n !== "int8") {
      const a = new Uint8Array(this.buffer.slice(s, s + r));
      a.reverse();
      const u = new On[n](a.buffer);
      return this.offset += r, u.reverse(), u;
    }
    const o = new On[n](i);
    return this.offset += r, o;
  }
  /**
   * Read a 16-bit signed integer and move pointer forward by 2 bytes.
   * @returns The read value.
   */
  readInt16() {
    const e = this._data.getInt16(this.offset, this.littleEndian);
    return this.offset += 2, e;
  }
  /**
   * Read a 16-bit unsigned integer and move pointer forward by 2 bytes.
   * @returns The read value.
   */
  readUint16() {
    const e = this._data.getUint16(this.offset, this.littleEndian);
    return this.offset += 2, e;
  }
  /**
   * Read a 32-bit signed integer and move pointer forward by 4 bytes.
   * @returns The read value.
   */
  readInt32() {
    const e = this._data.getInt32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  /**
   * Read a 32-bit unsigned integer and move pointer forward by 4 bytes.
   * @returns The read value.
   */
  readUint32() {
    const e = this._data.getUint32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  /**
   * Read a 32-bit floating number and move pointer forward by 4 bytes.
   * @returns The read value.
   */
  readFloat32() {
    const e = this._data.getFloat32(this.offset, this.littleEndian);
    return this.offset += 4, e;
  }
  /**
   * Read a 64-bit floating number and move pointer forward by 8 bytes.
   * @returns The read value.
   */
  readFloat64() {
    const e = this._data.getFloat64(this.offset, this.littleEndian);
    return this.offset += 8, e;
  }
  /**
   * Read a 64-bit signed integer number and move pointer forward by 8 bytes.
   * @returns The read value.
   */
  readBigInt64() {
    const e = this._data.getBigInt64(this.offset, this.littleEndian);
    return this.offset += 8, e;
  }
  /**
   * Read a 64-bit unsigned integer number and move pointer forward by 8 bytes.
   * @returns The read value.
   */
  readBigUint64() {
    const e = this._data.getBigUint64(this.offset, this.littleEndian);
    return this.offset += 8, e;
  }
  /**
   * Read a 1-byte ASCII character and move pointer forward by 1 byte.
   * @returns The read character.
   */
  readChar() {
    return String.fromCharCode(this.readInt8());
  }
  /**
   * Read `n` 1-byte ASCII characters and move pointer forward by `n` bytes.
   * @param n - Number of characters to read.
   * @returns The read characters.
   */
  readChars(e = 1) {
    let n = "";
    for (let r = 0; r < e; r++)
      n += this.readChar();
    return n;
  }
  /**
   * Read the next `n` bytes, return a UTF-8 decoded string and move pointer
   * forward by `n` bytes.
   * @param n - Number of bytes to read.
   * @returns The decoded string.
   */
  readUtf8(e = 1) {
    return Cs(this.readBytes(e));
  }
  /**
   * Read the next `n` bytes, return a string decoded with `encoding` and move pointer
   * forward by `n` bytes.
   * If no encoding is passed, the function is equivalent to @see {@link IOBuffer#readUtf8}
   * @param n - Number of bytes to read.
   * @param encoding - The encoding to use. Default is 'utf8'.
   * @returns The decoded string.
   */
  decodeText(e = 1, n = "utf8") {
    return Cs(this.readBytes(e), n);
  }
  /**
   * Write 0xff if the passed value is truthy, 0x00 otherwise and move pointer
   * forward by 1 byte.
   * @param value - The value to write.
   * @returns This.
   */
  writeBoolean(e) {
    return this.writeUint8(e ? 255 : 0), this;
  }
  /**
   * Write `value` as an 8-bit signed integer and move pointer forward by 1 byte.
   * @param value - The value to write.
   * @returns This.
   */
  writeInt8(e) {
    return this.ensureAvailable(1), this._data.setInt8(this.offset++, e), this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as an 8-bit unsigned integer and move pointer forward by 1
   * byte.
   * @param value - The value to write.
   * @returns This.
   */
  writeUint8(e) {
    return this.ensureAvailable(1), this._data.setUint8(this.offset++, e), this._updateLastWrittenByte(), this;
  }
  /**
   * An alias for {@link IOBuffer#writeUint8}.
   * @param value - The value to write.
   * @returns This.
   */
  writeByte(e) {
    return this.writeUint8(e);
  }
  /**
   * Write all elements of `bytes` as uint8 values and move pointer forward by
   * `bytes.length` bytes.
   * @param bytes - The array of bytes to write.
   * @returns This.
   */
  writeBytes(e) {
    this.ensureAvailable(e.length);
    for (let n = 0; n < e.length; n++)
      this._data.setUint8(this.offset++, e[n]);
    return this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 16-bit signed integer and move pointer forward by 2
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeInt16(e) {
    return this.ensureAvailable(2), this._data.setInt16(this.offset, e, this.littleEndian), this.offset += 2, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 16-bit unsigned integer and move pointer forward by 2
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeUint16(e) {
    return this.ensureAvailable(2), this._data.setUint16(this.offset, e, this.littleEndian), this.offset += 2, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 32-bit signed integer and move pointer forward by 4
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeInt32(e) {
    return this.ensureAvailable(4), this._data.setInt32(this.offset, e, this.littleEndian), this.offset += 4, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 32-bit unsigned integer and move pointer forward by 4
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeUint32(e) {
    return this.ensureAvailable(4), this._data.setUint32(this.offset, e, this.littleEndian), this.offset += 4, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 32-bit floating number and move pointer forward by 4
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeFloat32(e) {
    return this.ensureAvailable(4), this._data.setFloat32(this.offset, e, this.littleEndian), this.offset += 4, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 64-bit floating number and move pointer forward by 8
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeFloat64(e) {
    return this.ensureAvailable(8), this._data.setFloat64(this.offset, e, this.littleEndian), this.offset += 8, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 64-bit signed bigint and move pointer forward by 8
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeBigInt64(e) {
    return this.ensureAvailable(8), this._data.setBigInt64(this.offset, e, this.littleEndian), this.offset += 8, this._updateLastWrittenByte(), this;
  }
  /**
   * Write `value` as a 64-bit unsigned bigint and move pointer forward by 8
   * bytes.
   * @param value - The value to write.
   * @returns This.
   */
  writeBigUint64(e) {
    return this.ensureAvailable(8), this._data.setBigUint64(this.offset, e, this.littleEndian), this.offset += 8, this._updateLastWrittenByte(), this;
  }
  /**
   * Write the charCode of `str`'s first character as an 8-bit unsigned integer
   * and move pointer forward by 1 byte.
   * @param str - The character to write.
   * @returns This.
   */
  writeChar(e) {
    return this.writeUint8(e.charCodeAt(0));
  }
  /**
   * Write the charCodes of all `str`'s characters as 8-bit unsigned integers
   * and move pointer forward by `str.length` bytes.
   * @param str - The characters to write.
   * @returns This.
   */
  writeChars(e) {
    for (let n = 0; n < e.length; n++)
      this.writeUint8(e.charCodeAt(n));
    return this;
  }
  /**
   * UTF-8 encode and write `str` to the current pointer offset and move pointer
   * forward according to the encoded length.
   * @param str - The string to write.
   * @returns This.
   */
  writeUtf8(e) {
    return this.writeBytes(vd(e));
  }
  /**
   * Export a Uint8Array view of the internal buffer.
   * The view starts at the byte offset and its length
   * is calculated to stop at the last written byte or the original length.
   * @returns A new Uint8Array view.
   */
  toArray() {
    return new Uint8Array(this.buffer, this.byteOffset, this.lastWrittenByte);
  }
  /**
   *  Get the total number of bytes written so far, regardless of the current offset.
   * @returns - Total number of bytes.
   */
  getWrittenByteLength() {
    return this.lastWrittenByte - this.byteOffset;
  }
  /**
   * Update the last written byte offset
   * @private
   */
  _updateLastWrittenByte() {
    this.offset > this.lastWrittenByte && (this.lastWrittenByte = this.offset);
  }
}
const Na = [];
for (let t = 0; t < 256; t++) {
  let e = t;
  for (let n = 0; n < 8; n++)
    e & 1 ? e = 3988292384 ^ e >>> 1 : e = e >>> 1;
  Na[t] = e;
}
const Ns = 4294967295;
function kd(t, e, n) {
  let r = t;
  for (let s = 0; s < n; s++)
    r = Na[(r ^ e[s]) & 255] ^ r >>> 8;
  return r;
}
function Ed(t, e) {
  return (kd(Ns, t, e) ^ Ns) >>> 0;
}
function Ss(t, e, n) {
  const r = t.readUint32(), s = Ed(new Uint8Array(t.buffer, t.byteOffset + t.offset - e - 4, e), e);
  if (s !== r)
    throw new Error(`CRC mismatch for chunk ${n}. Expected ${r}, found ${s}`);
}
function Sa(t, e, n) {
  for (let r = 0; r < n; r++)
    e[r] = t[r];
}
function za(t, e, n, r) {
  let s = 0;
  for (; s < r; s++)
    e[s] = t[s];
  for (; s < n; s++)
    e[s] = t[s] + e[s - r] & 255;
}
function xa(t, e, n, r) {
  let s = 0;
  if (n.length === 0)
    for (; s < r; s++)
      e[s] = t[s];
  else
    for (; s < r; s++)
      e[s] = t[s] + n[s] & 255;
}
function Ra(t, e, n, r, s) {
  let i = 0;
  if (n.length === 0) {
    for (; i < s; i++)
      e[i] = t[i];
    for (; i < r; i++)
      e[i] = t[i] + (e[i - s] >> 1) & 255;
  } else {
    for (; i < s; i++)
      e[i] = t[i] + (n[i] >> 1) & 255;
    for (; i < r; i++)
      e[i] = t[i] + (e[i - s] + n[i] >> 1) & 255;
  }
}
function Ia(t, e, n, r, s) {
  let i = 0;
  if (n.length === 0) {
    for (; i < s; i++)
      e[i] = t[i];
    for (; i < r; i++)
      e[i] = t[i] + e[i - s] & 255;
  } else {
    for (; i < s; i++)
      e[i] = t[i] + n[i] & 255;
    for (; i < r; i++)
      e[i] = t[i] + Od(e[i - s], n[i], n[i - s]) & 255;
  }
}
function Od(t, e, n) {
  const r = t + e - n, s = Math.abs(r - t), i = Math.abs(r - e), o = Math.abs(r - n);
  return s <= i && s <= o ? t : i <= o ? e : n;
}
function Td(t, e, n, r, s, i) {
  switch (t) {
    case 0:
      Sa(e, n, s);
      break;
    case 1:
      za(e, n, s, i);
      break;
    case 2:
      xa(e, n, r, s);
      break;
    case 3:
      Ra(e, n, r, s, i);
      break;
    case 4:
      Ia(e, n, r, s, i);
      break;
    default:
      throw new Error(`Unsupported filter: ${t}`);
  }
}
const Ad = new Uint16Array([255]), Cd = new Uint8Array(Ad.buffer), Nd = Cd[0] === 255;
function Sd(t) {
  const { data: e, width: n, height: r, channels: s, depth: i } = t, o = [
    { x: 0, y: 0, xStep: 8, yStep: 8 },
    // Pass 1
    { x: 4, y: 0, xStep: 8, yStep: 8 },
    // Pass 2
    { x: 0, y: 4, xStep: 4, yStep: 8 },
    // Pass 3
    { x: 2, y: 0, xStep: 4, yStep: 4 },
    // Pass 4
    { x: 0, y: 2, xStep: 2, yStep: 4 },
    // Pass 5
    { x: 1, y: 0, xStep: 2, yStep: 2 },
    // Pass 6
    { x: 0, y: 1, xStep: 1, yStep: 2 }
    // Pass 7
  ], a = Math.ceil(i / 8) * s, u = new Uint8Array(r * n * a);
  let c = 0;
  for (let f = 0; f < 7; f++) {
    const h = o[f], l = Math.ceil((n - h.x) / h.xStep), d = Math.ceil((r - h.y) / h.yStep);
    if (l <= 0 || d <= 0)
      continue;
    const g = l * a, y = new Uint8Array(g);
    for (let b = 0; b < d; b++) {
      const T = e[c++], D = e.subarray(c, c + g);
      c += g;
      const N = new Uint8Array(g);
      Td(T, D, N, y, g, a), y.set(N);
      for (let I = 0; I < l; I++) {
        const $ = h.x + I * h.xStep, C = h.y + b * h.yStep;
        if (!($ >= n || C >= r))
          for (let k = 0; k < a; k++)
            u[(C * n + $) * a + k] = N[I * a + k];
      }
    }
  }
  if (i === 16) {
    const f = new Uint16Array(u.buffer);
    if (Nd)
      for (let h = 0; h < f.length; h++)
        f[h] = zd(f[h]);
    return f;
  } else
    return u;
}
function zd(t) {
  return (t & 255) << 8 | t >> 8 & 255;
}
const xd = new Uint16Array([255]), Rd = new Uint8Array(xd.buffer), Id = Rd[0] === 255, $d = new Uint8Array(0);
function zs(t) {
  const { data: e, width: n, height: r, channels: s, depth: i } = t, o = Math.ceil(i / 8) * s, a = Math.ceil(i / 8 * s * n), u = new Uint8Array(r * a);
  let c = $d, f = 0, h, l;
  for (let d = 0; d < r; d++) {
    switch (h = e.subarray(f + 1, f + 1 + a), l = u.subarray(d * a, (d + 1) * a), e[f]) {
      case 0:
        Sa(h, l, a);
        break;
      case 1:
        za(h, l, a, o);
        break;
      case 2:
        xa(h, l, c, a);
        break;
      case 3:
        Ra(h, l, c, a, o);
        break;
      case 4:
        Ia(h, l, c, a, o);
        break;
      default:
        throw new Error(`Unsupported filter: ${e[f]}`);
    }
    c = l, f += a + 1;
  }
  if (i === 16) {
    const d = new Uint16Array(u.buffer);
    if (Id)
      for (let g = 0; g < d.length; g++)
        d[g] = Pd(d[g]);
    return d;
  } else
    return u;
}
function Pd(t) {
  return (t & 255) << 8 | t >> 8 & 255;
}
const Bt = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
function xs(t) {
  if (!Ud(t.readBytes(Bt.length)))
    throw new Error("wrong PNG signature");
}
function Ud(t) {
  if (t.length < Bt.length)
    return !1;
  for (let e = 0; e < Bt.length; e++)
    if (t[e] !== Bt[e])
      return !1;
  return !0;
}
const Md = "tEXt", Dd = 0, $a = new TextDecoder("latin1");
function Fd(t) {
  if (Ld(t), t.length === 0 || t.length > 79)
    throw new Error("keyword length must be between 1 and 79");
}
const Zd = /^[\u0000-\u00FF]*$/;
function Ld(t) {
  if (!Zd.test(t))
    throw new Error("invalid latin1 text");
}
function Bd(t, e, n) {
  const r = Pa(e);
  t[r] = jd(e, n - r.length - 1);
}
function Pa(t) {
  for (t.mark(); t.readByte() !== Dd; )
    ;
  const e = t.offset;
  t.reset();
  const n = $a.decode(t.readBytes(e - t.offset - 1));
  return t.skip(1), Fd(n), n;
}
function jd(t, e) {
  return $a.decode(t.readBytes(e));
}
const ze = {
  UNKNOWN: -1,
  GREYSCALE: 0,
  TRUECOLOUR: 2,
  INDEXED_COLOUR: 3,
  GREYSCALE_ALPHA: 4,
  TRUECOLOUR_ALPHA: 6
}, Tn = {
  UNKNOWN: -1,
  DEFLATE: 0
}, Rs = {
  UNKNOWN: -1,
  ADAPTIVE: 0
}, An = {
  UNKNOWN: -1,
  NO_INTERLACE: 0,
  ADAM7: 1
}, Dt = {
  NONE: 0,
  BACKGROUND: 1,
  PREVIOUS: 2
}, Cn = {
  SOURCE: 0,
  OVER: 1
};
class Vd extends Ur {
  _checkCrc;
  _inflator;
  _png;
  _apng;
  _end;
  _hasPalette;
  _palette;
  _hasTransparency;
  _transparency;
  _compressionMethod;
  _filterMethod;
  _interlaceMethod;
  _colorType;
  _isAnimated;
  _numberOfFrames;
  _numberOfPlays;
  _frames;
  _writingDataChunks;
  constructor(e, n = {}) {
    super(e);
    const { checkCrc: r = !1 } = n;
    this._checkCrc = r, this._inflator = new Mr(), this._png = {
      width: -1,
      height: -1,
      channels: -1,
      data: new Uint8Array(0),
      depth: 1,
      text: {}
    }, this._apng = {
      width: -1,
      height: -1,
      channels: -1,
      depth: 1,
      numberOfFrames: 1,
      numberOfPlays: 0,
      text: {},
      frames: []
    }, this._end = !1, this._hasPalette = !1, this._palette = [], this._hasTransparency = !1, this._transparency = new Uint16Array(0), this._compressionMethod = Tn.UNKNOWN, this._filterMethod = Rs.UNKNOWN, this._interlaceMethod = An.UNKNOWN, this._colorType = ze.UNKNOWN, this._isAnimated = !1, this._numberOfFrames = 1, this._numberOfPlays = 0, this._frames = [], this._writingDataChunks = !1, this.setBigEndian();
  }
  decode() {
    for (xs(this); !this._end; ) {
      const e = this.readUint32(), n = this.readChars(4);
      this.decodeChunk(e, n);
    }
    return this.decodeImage(), this._png;
  }
  decodeApng() {
    for (xs(this); !this._end; ) {
      const e = this.readUint32(), n = this.readChars(4);
      this.decodeApngChunk(e, n);
    }
    return this.decodeApngImage(), this._apng;
  }
  // https://www.w3.org/TR/PNG/#5Chunk-layout
  decodeChunk(e, n) {
    const r = this.offset;
    switch (n) {
      // 11.2 Critical chunks
      case "IHDR":
        this.decodeIHDR();
        break;
      case "PLTE":
        this.decodePLTE(e);
        break;
      case "IDAT":
        this.decodeIDAT(e);
        break;
      case "IEND":
        this._end = !0;
        break;
      // 11.3 Ancillary chunks
      case "tRNS":
        this.decodetRNS(e);
        break;
      case "iCCP":
        this.decodeiCCP(e);
        break;
      case Md:
        Bd(this._png.text, this, e);
        break;
      case "pHYs":
        this.decodepHYs();
        break;
      default:
        this.skip(e);
        break;
    }
    if (this.offset - r !== e)
      throw new Error(`Length mismatch while decoding chunk ${n}`);
    this._checkCrc ? Ss(this, e + 4, n) : this.skip(4);
  }
  decodeApngChunk(e, n) {
    const r = this.offset;
    switch (n !== "fdAT" && n !== "IDAT" && this._writingDataChunks && this.pushDataToFrame(), n) {
      case "acTL":
        this.decodeACTL();
        break;
      case "fcTL":
        this.decodeFCTL();
        break;
      case "fdAT":
        this.decodeFDAT(e);
        break;
      default:
        this.decodeChunk(e, n), this.offset = r + e;
        break;
    }
    if (this.offset - r !== e)
      throw new Error(`Length mismatch while decoding chunk ${n}`);
    this._checkCrc ? Ss(this, e + 4, n) : this.skip(4);
  }
  // https://www.w3.org/TR/PNG/#11IHDR
  decodeIHDR() {
    const e = this._png;
    e.width = this.readUint32(), e.height = this.readUint32(), e.depth = qd(this.readUint8());
    const n = this.readUint8();
    this._colorType = n;
    let r;
    switch (n) {
      case ze.GREYSCALE:
        r = 1;
        break;
      case ze.TRUECOLOUR:
        r = 3;
        break;
      case ze.INDEXED_COLOUR:
        r = 1;
        break;
      case ze.GREYSCALE_ALPHA:
        r = 2;
        break;
      case ze.TRUECOLOUR_ALPHA:
        r = 4;
        break;
      // Kept for exhaustiveness.
      // eslint-disable-next-line unicorn/no-useless-switch-case
      case ze.UNKNOWN:
      default:
        throw new Error(`Unknown color type: ${n}`);
    }
    if (this._png.channels = r, this._compressionMethod = this.readUint8(), this._compressionMethod !== Tn.DEFLATE)
      throw new Error(`Unsupported compression method: ${this._compressionMethod}`);
    this._filterMethod = this.readUint8(), this._interlaceMethod = this.readUint8();
  }
  decodeACTL() {
    this._numberOfFrames = this.readUint32(), this._numberOfPlays = this.readUint32(), this._isAnimated = !0;
  }
  decodeFCTL() {
    const e = {
      sequenceNumber: this.readUint32(),
      width: this.readUint32(),
      height: this.readUint32(),
      xOffset: this.readUint32(),
      yOffset: this.readUint32(),
      delayNumber: this.readUint16(),
      delayDenominator: this.readUint16(),
      disposeOp: this.readUint8(),
      blendOp: this.readUint8(),
      data: new Uint8Array(0)
    };
    this._frames.push(e);
  }
  // https://www.w3.org/TR/PNG/#11PLTE
  decodePLTE(e) {
    if (e % 3 !== 0)
      throw new RangeError(`PLTE field length must be a multiple of 3. Got ${e}`);
    const n = e / 3;
    this._hasPalette = !0;
    const r = [];
    this._palette = r;
    for (let s = 0; s < n; s++)
      r.push([this.readUint8(), this.readUint8(), this.readUint8()]);
  }
  // https://www.w3.org/TR/PNG/#11IDAT
  decodeIDAT(e) {
    this._writingDataChunks = !0;
    const n = e, r = this.offset + this.byteOffset;
    if (this._inflator.push(new Uint8Array(this.buffer, r, n)), this._inflator.err)
      throw new Error(`Error while decompressing the data: ${this._inflator.err}`);
    this.skip(e);
  }
  decodeFDAT(e) {
    this._writingDataChunks = !0;
    let n = e, r = this.offset + this.byteOffset;
    if (r += 4, n -= 4, this._inflator.push(new Uint8Array(this.buffer, r, n)), this._inflator.err)
      throw new Error(`Error while decompressing the data: ${this._inflator.err}`);
    this.skip(e);
  }
  // https://www.w3.org/TR/PNG/#11tRNS
  decodetRNS(e) {
    switch (this._colorType) {
      case ze.GREYSCALE:
      case ze.TRUECOLOUR: {
        if (e % 2 !== 0)
          throw new RangeError(`tRNS chunk length must be a multiple of 2. Got ${e}`);
        if (e / 2 > this._png.width * this._png.height)
          throw new Error(`tRNS chunk contains more alpha values than there are pixels (${e / 2} vs ${this._png.width * this._png.height})`);
        this._hasTransparency = !0, this._transparency = new Uint16Array(e / 2);
        for (let n = 0; n < e / 2; n++)
          this._transparency[n] = this.readUint16();
        break;
      }
      case ze.INDEXED_COLOUR: {
        if (e > this._palette.length)
          throw new Error(`tRNS chunk contains more alpha values than there are palette colors (${e} vs ${this._palette.length})`);
        let n = 0;
        for (; n < e; n++) {
          const r = this.readByte();
          this._palette[n].push(r);
        }
        for (; n < this._palette.length; n++)
          this._palette[n].push(255);
        break;
      }
      // Kept for exhaustiveness.
      /* eslint-disable unicorn/no-useless-switch-case */
      case ze.UNKNOWN:
      case ze.GREYSCALE_ALPHA:
      case ze.TRUECOLOUR_ALPHA:
      default:
        throw new Error(`tRNS chunk is not supported for color type ${this._colorType}`);
    }
  }
  // https://www.w3.org/TR/PNG/#11iCCP
  decodeiCCP(e) {
    const n = Pa(this), r = this.readUint8();
    if (r !== Tn.DEFLATE)
      throw new Error(`Unsupported iCCP compression method: ${r}`);
    const s = this.readBytes(e - n.length - 2);
    this._png.iccEmbeddedProfile = {
      name: n,
      profile: Fa(s)
    };
  }
  // https://www.w3.org/TR/PNG/#11pHYs
  decodepHYs() {
    const e = this.readUint32(), n = this.readUint32(), r = this.readByte();
    this._png.resolution = { x: e, y: n, unit: r };
  }
  decodeApngImage() {
    this._apng.width = this._png.width, this._apng.height = this._png.height, this._apng.channels = this._png.channels, this._apng.depth = this._png.depth, this._apng.numberOfFrames = this._numberOfFrames, this._apng.numberOfPlays = this._numberOfPlays, this._apng.text = this._png.text, this._apng.resolution = this._png.resolution;
    for (let e = 0; e < this._numberOfFrames; e++) {
      const n = {
        sequenceNumber: this._frames[e].sequenceNumber,
        delayNumber: this._frames[e].delayNumber,
        delayDenominator: this._frames[e].delayDenominator,
        data: this._apng.depth === 8 ? new Uint8Array(this._apng.width * this._apng.height * this._apng.channels) : new Uint16Array(this._apng.width * this._apng.height * this._apng.channels)
      }, r = this._frames.at(e);
      if (r) {
        if (r.data = zs({
          data: r.data,
          width: r.width,
          height: r.height,
          channels: this._apng.channels,
          depth: this._apng.depth
        }), this._hasPalette && (this._apng.palette = this._palette), this._hasTransparency && (this._apng.transparency = this._transparency), e === 0 || r.xOffset === 0 && r.yOffset === 0 && r.width === this._png.width && r.height === this._png.height)
          n.data = r.data;
        else {
          const s = this._apng.frames.at(e - 1);
          this.disposeFrame(r, s, n), this.addFrameDataToCanvas(n, r);
        }
        this._apng.frames.push(n);
      }
    }
    return this._apng;
  }
  disposeFrame(e, n, r) {
    switch (e.disposeOp) {
      case Dt.NONE:
        break;
      case Dt.BACKGROUND:
        for (let s = 0; s < this._png.height; s++)
          for (let i = 0; i < this._png.width; i++) {
            const o = (s * e.width + i) * this._png.channels;
            for (let a = 0; a < this._png.channels; a++)
              r.data[o + a] = 0;
          }
        break;
      case Dt.PREVIOUS:
        r.data.set(n.data);
        break;
      default:
        throw new Error("Unknown disposeOp");
    }
  }
  addFrameDataToCanvas(e, n) {
    const r = 1 << this._png.depth, s = (i, o) => {
      const a = ((i + n.yOffset) * this._png.width + n.xOffset + o) * this._png.channels, u = (i * n.width + o) * this._png.channels;
      return { index: a, frameIndex: u };
    };
    switch (n.blendOp) {
      case Cn.SOURCE:
        for (let i = 0; i < n.height; i++)
          for (let o = 0; o < n.width; o++) {
            const { index: a, frameIndex: u } = s(i, o);
            for (let c = 0; c < this._png.channels; c++)
              e.data[a + c] = n.data[u + c];
          }
        break;
      // https://www.w3.org/TR/png-3/#13Alpha-channel-processing
      case Cn.OVER:
        for (let i = 0; i < n.height; i++)
          for (let o = 0; o < n.width; o++) {
            const { index: a, frameIndex: u } = s(i, o);
            for (let c = 0; c < this._png.channels; c++) {
              const f = n.data[u + this._png.channels - 1] / r, h = c % (this._png.channels - 1) === 0 ? 1 : n.data[u + c], l = Math.floor(f * h + (1 - f) * e.data[a + c]);
              e.data[a + c] += l;
            }
          }
        break;
      default:
        throw new Error("Unknown blendOp");
    }
  }
  decodeImage() {
    if (this._inflator.err)
      throw new Error(`Error while decompressing the data: ${this._inflator.err}`);
    const e = this._isAnimated ? (this._frames?.at(0)).data : this._inflator.result;
    if (this._filterMethod !== Rs.ADAPTIVE)
      throw new Error(`Filter method ${this._filterMethod} not supported`);
    if (this._interlaceMethod === An.NO_INTERLACE)
      this._png.data = zs({
        data: e,
        width: this._png.width,
        height: this._png.height,
        channels: this._png.channels,
        depth: this._png.depth
      });
    else if (this._interlaceMethod === An.ADAM7)
      this._png.data = Sd({
        data: e,
        width: this._png.width,
        height: this._png.height,
        channels: this._png.channels,
        depth: this._png.depth
      });
    else
      throw new Error(`Interlace method ${this._interlaceMethod} not supported`);
    this._hasPalette && (this._png.palette = this._palette), this._hasTransparency && (this._png.transparency = this._transparency);
  }
  pushDataToFrame() {
    const e = this._inflator.result, n = this._frames.at(-1);
    n ? n.data = e : this._frames.push({
      sequenceNumber: 0,
      width: this._png.width,
      height: this._png.height,
      xOffset: 0,
      yOffset: 0,
      delayNumber: 0,
      delayDenominator: 0,
      disposeOp: Dt.NONE,
      blendOp: Cn.SOURCE,
      data: e
    }), this._inflator = new Mr(), this._writingDataChunks = !1;
  }
}
function qd(t) {
  if (t !== 1 && t !== 2 && t !== 4 && t !== 8 && t !== 16)
    throw new Error(`invalid bit depth: ${t}`);
  return t;
}
var Is;
(function(t) {
  t[t.UNKNOWN = 0] = "UNKNOWN", t[t.METRE = 1] = "METRE";
})(Is || (Is = {}));
function bp(t, e) {
  return new Vd(t, e).decode();
}
var jt = { exports: {} };
var Hd = jt.exports, $s;
function Wd() {
  return $s || ($s = 1, (function(t, e) {
    ((n, r) => {
      t.exports = r();
    })(Hd, function n() {
      var r = typeof self < "u" ? self : typeof window < "u" ? window : r !== void 0 ? r : {}, s, i = !r.document && !!r.postMessage, o = r.IS_PAPA_WORKER || !1, a = {}, u = 0, c = {};
      function f(m) {
        this._handle = null, this._finished = !1, this._completed = !1, this._halted = !1, this._input = null, this._baseIndex = 0, this._partialLine = "", this._rowCount = 0, this._start = 0, this._nextChunk = null, this.isFirstChunk = !0, this._completeResults = { data: [], errors: [], meta: {} }, function(p) {
          var v = $(p);
          v.chunkSize = parseInt(v.chunkSize), p.step || p.chunk || (v.chunkSize = null), this._handle = new y(v), (this._handle.streamer = this)._config = v;
        }.call(this, m), this.parseChunk = function(p, v) {
          var O = parseInt(this._config.skipFirstNLines) || 0;
          if (this.isFirstChunk && 0 < O) {
            let P = this._config.newline;
            P || (E = this._config.quoteChar || '"', P = this._handle.guessLineEndings(p, E)), p = [...p.split(P).slice(O)].join(P);
          }
          this.isFirstChunk && k(this._config.beforeFirstChunk) && (E = this._config.beforeFirstChunk(p)) !== void 0 && (p = E), this.isFirstChunk = !1, this._halted = !1;
          var O = this._partialLine + p, E = (this._partialLine = "", this._handle.parse(O, this._baseIndex, !this._finished));
          if (!this._handle.paused() && !this._handle.aborted()) {
            if (p = E.meta.cursor, O = (this._finished || (this._partialLine = O.substring(p - this._baseIndex), this._baseIndex = p), E && E.data && (this._rowCount += E.data.length), this._finished || this._config.preview && this._rowCount >= this._config.preview), o) r.postMessage({ results: E, workerId: c.WORKER_ID, finished: O });
            else if (k(this._config.chunk) && !v) {
              if (this._config.chunk(E, this._handle), this._handle.paused() || this._handle.aborted()) return void (this._halted = !0);
              this._completeResults = E = void 0;
            }
            return this._config.step || this._config.chunk || (this._completeResults.data = this._completeResults.data.concat(E.data), this._completeResults.errors = this._completeResults.errors.concat(E.errors), this._completeResults.meta = E.meta), this._completed || !O || !k(this._config.complete) || E && E.meta.aborted || (this._config.complete(this._completeResults, this._input), this._completed = !0), O || E && E.meta.paused || this._nextChunk(), E;
          }
          this._halted = !0;
        }, this._sendError = function(p) {
          k(this._config.error) ? this._config.error(p) : o && this._config.error && r.postMessage({ workerId: c.WORKER_ID, error: p, finished: !1 });
        };
      }
      function h(m) {
        var p;
        (m = m || {}).chunkSize || (m.chunkSize = c.RemoteChunkSize), f.call(this, m), this._nextChunk = i ? function() {
          this._readChunk(), this._chunkLoaded();
        } : function() {
          this._readChunk();
        }, this.stream = function(v) {
          this._input = v, this._nextChunk();
        }, this._readChunk = function() {
          if (this._finished) this._chunkLoaded();
          else {
            if (p = new XMLHttpRequest(), this._config.withCredentials && (p.withCredentials = this._config.withCredentials), i || (p.onload = C(this._chunkLoaded, this), p.onerror = C(this._chunkError, this)), p.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !i), this._config.downloadRequestHeaders) {
              var v, O = this._config.downloadRequestHeaders;
              for (v in O) p.setRequestHeader(v, O[v]);
            }
            var E;
            this._config.chunkSize && (E = this._start + this._config.chunkSize - 1, p.setRequestHeader("Range", "bytes=" + this._start + "-" + E));
            try {
              p.send(this._config.downloadRequestBody);
            } catch (P) {
              this._chunkError(P.message);
            }
            i && p.status === 0 && this._chunkError();
          }
        }, this._chunkLoaded = function() {
          p.readyState === 4 && (p.status < 200 || 400 <= p.status ? this._chunkError() : (this._start += this._config.chunkSize || p.responseText.length, this._finished = !this._config.chunkSize || this._start >= ((v) => (v = v.getResponseHeader("Content-Range")) !== null ? parseInt(v.substring(v.lastIndexOf("/") + 1)) : -1)(p), this.parseChunk(p.responseText)));
        }, this._chunkError = function(v) {
          v = p.statusText || v, this._sendError(new Error(v));
        };
      }
      function l(m) {
        (m = m || {}).chunkSize || (m.chunkSize = c.LocalChunkSize), f.call(this, m);
        var p, v, O = typeof FileReader < "u";
        this.stream = function(E) {
          this._input = E, v = E.slice || E.webkitSlice || E.mozSlice, O ? ((p = new FileReader()).onload = C(this._chunkLoaded, this), p.onerror = C(this._chunkError, this)) : p = new FileReaderSync(), this._nextChunk();
        }, this._nextChunk = function() {
          this._finished || this._config.preview && !(this._rowCount < this._config.preview) || this._readChunk();
        }, this._readChunk = function() {
          var E = this._input, P = (this._config.chunkSize && (P = Math.min(this._start + this._config.chunkSize, this._input.size), E = v.call(E, this._start, P)), p.readAsText(E, this._config.encoding));
          O || this._chunkLoaded({ target: { result: P } });
        }, this._chunkLoaded = function(E) {
          this._start += this._config.chunkSize, this._finished = !this._config.chunkSize || this._start >= this._input.size, this.parseChunk(E.target.result);
        }, this._chunkError = function() {
          this._sendError(p.error);
        };
      }
      function d(m) {
        var p;
        f.call(this, m = m || {}), this.stream = function(v) {
          return p = v, this._nextChunk();
        }, this._nextChunk = function() {
          var v, O;
          if (!this._finished) return v = this._config.chunkSize, p = v ? (O = p.substring(0, v), p.substring(v)) : (O = p, ""), this._finished = !p, this.parseChunk(O);
        };
      }
      function g(m) {
        f.call(this, m = m || {});
        var p = [], v = !0, O = !1;
        this.pause = function() {
          f.prototype.pause.apply(this, arguments), this._input.pause();
        }, this.resume = function() {
          f.prototype.resume.apply(this, arguments), this._input.resume();
        }, this.stream = function(E) {
          this._input = E, this._input.on("data", this._streamData), this._input.on("end", this._streamEnd), this._input.on("error", this._streamError);
        }, this._checkIsFinished = function() {
          O && p.length === 1 && (this._finished = !0);
        }, this._nextChunk = function() {
          this._checkIsFinished(), p.length ? this.parseChunk(p.shift()) : v = !0;
        }, this._streamData = C(function(E) {
          try {
            p.push(typeof E == "string" ? E : E.toString(this._config.encoding)), v && (v = !1, this._checkIsFinished(), this.parseChunk(p.shift()));
          } catch (P) {
            this._streamError(P);
          }
        }, this), this._streamError = C(function(E) {
          this._streamCleanUp(), this._sendError(E);
        }, this), this._streamEnd = C(function() {
          this._streamCleanUp(), O = !0, this._streamData("");
        }, this), this._streamCleanUp = C(function() {
          this._input.removeListener("data", this._streamData), this._input.removeListener("end", this._streamEnd), this._input.removeListener("error", this._streamError);
        }, this);
      }
      function y(m) {
        var p, v, O, E, P = Math.pow(2, 53), Z = -P, q = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, J = /^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/, z = this, F = 0, A = 0, L = !1, x = !1, U = [], S = { data: [], errors: [], meta: {} };
        function H(V) {
          return m.skipEmptyLines === "greedy" ? V.join("").trim() === "" : V.length === 1 && V[0].length === 0;
        }
        function B() {
          if (S && O && (me("Delimiter", "UndetectableDelimiter", "Unable to auto-detect delimiting character; defaulted to '" + c.DefaultDelimiter + "'"), O = !1), m.skipEmptyLines && (S.data = S.data.filter(function(M) {
            return !H(M);
          })), se()) {
            let M = function(ie, oe) {
              k(m.transformHeader) && (ie = m.transformHeader(ie, oe)), U.push(ie);
            };
            if (S) if (Array.isArray(S.data[0])) {
              for (var V = 0; se() && V < S.data.length; V++) S.data[V].forEach(M);
              S.data.splice(0, 1);
            } else S.data.forEach(M);
          }
          function Y(M, ie) {
            for (var oe = m.header ? {} : [], W = 0; W < M.length; W++) {
              var Q = W, K = M[W], K = ((ke, j) => ((ae) => (m.dynamicTypingFunction && m.dynamicTyping[ae] === void 0 && (m.dynamicTyping[ae] = m.dynamicTypingFunction(ae)), (m.dynamicTyping[ae] || m.dynamicTyping) === !0))(ke) ? j === "true" || j === "TRUE" || j !== "false" && j !== "FALSE" && (((ae) => {
                if (q.test(ae) && (ae = parseFloat(ae), Z < ae && ae < P))
                  return 1;
              })(j) ? parseFloat(j) : J.test(j) ? new Date(j) : j === "" ? null : j) : j)(Q = m.header ? W >= U.length ? "__parsed_extra" : U[W] : Q, K = m.transform ? m.transform(K, Q) : K);
              Q === "__parsed_extra" ? (oe[Q] = oe[Q] || [], oe[Q].push(K)) : oe[Q] = K;
            }
            return m.header && (W > U.length ? me("FieldMismatch", "TooManyFields", "Too many fields: expected " + U.length + " fields but parsed " + W, A + ie) : W < U.length && me("FieldMismatch", "TooFewFields", "Too few fields: expected " + U.length + " fields but parsed " + W, A + ie)), oe;
          }
          var te;
          S && (m.header || m.dynamicTyping || m.transform) && (te = 1, !S.data.length || Array.isArray(S.data[0]) ? (S.data = S.data.map(Y), te = S.data.length) : S.data = Y(S.data, 0), m.header && S.meta && (S.meta.fields = U), A += te);
        }
        function se() {
          return m.header && U.length === 0;
        }
        function me(V, Y, te, M) {
          V = { type: V, code: Y, message: te }, M !== void 0 && (V.row = M), S.errors.push(V);
        }
        k(m.step) && (E = m.step, m.step = function(V) {
          S = V, se() ? B() : (B(), S.data.length !== 0 && (F += V.data.length, m.preview && F > m.preview ? v.abort() : (S.data = S.data[0], E(S, z))));
        }), this.parse = function(V, Y, te) {
          var M = m.quoteChar || '"', M = (m.newline || (m.newline = this.guessLineEndings(V, M)), O = !1, m.delimiter ? k(m.delimiter) && (m.delimiter = m.delimiter(V), S.meta.delimiter = m.delimiter) : ((M = ((ie, oe, W, Q, K) => {
            var ke, j, ae, ve;
            K = K || [",", "	", "|", ";", c.RECORD_SEP, c.UNIT_SEP];
            for (var Ee = 0; Ee < K.length; Ee++) {
              for (var ge, Ne = K[Ee], ee = 0, Oe = 0, le = 0, ye = (ae = void 0, new T({ comments: Q, delimiter: Ne, newline: oe, preview: 10 }).parse(ie)), Se = 0; Se < ye.data.length; Se++) W && H(ye.data[Se]) ? le++ : (ge = ye.data[Se].length, Oe += ge, ae === void 0 ? ae = ge : 0 < ge && (ee += Math.abs(ge - ae), ae = ge));
              0 < ye.data.length && (Oe /= ye.data.length - le), (j === void 0 || ee <= j) && (ve === void 0 || ve < Oe) && 1.99 < Oe && (j = ee, ke = Ne, ve = Oe);
            }
            return { successful: !!(m.delimiter = ke), bestDelimiter: ke };
          })(V, m.newline, m.skipEmptyLines, m.comments, m.delimitersToGuess)).successful ? m.delimiter = M.bestDelimiter : (O = !0, m.delimiter = c.DefaultDelimiter), S.meta.delimiter = m.delimiter), $(m));
          return m.preview && m.header && M.preview++, p = V, v = new T(M), S = v.parse(p, Y, te), B(), L ? { meta: { paused: !0 } } : S || { meta: { paused: !1 } };
        }, this.paused = function() {
          return L;
        }, this.pause = function() {
          L = !0, v.abort(), p = k(m.chunk) ? "" : p.substring(v.getCharIndex());
        }, this.resume = function() {
          z.streamer._halted ? (L = !1, z.streamer.parseChunk(p, !0)) : setTimeout(z.resume, 3);
        }, this.aborted = function() {
          return x;
        }, this.abort = function() {
          x = !0, v.abort(), S.meta.aborted = !0, k(m.complete) && m.complete(S), p = "";
        }, this.guessLineEndings = function(ie, M) {
          ie = ie.substring(0, 1048576);
          var M = new RegExp(b(M) + "([^]*?)" + b(M), "gm"), te = (ie = ie.replace(M, "")).split("\r"), M = ie.split(`
`), ie = 1 < M.length && M[0].length < te[0].length;
          if (te.length === 1 || ie) return `
`;
          for (var oe = 0, W = 0; W < te.length; W++) te[W][0] === `
` && oe++;
          return oe >= te.length / 2 ? `\r
` : "\r";
        };
      }
      function b(m) {
        return m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      function T(m) {
        var p = (m = m || {}).delimiter, v = m.newline, O = m.comments, E = m.step, P = m.preview, Z = m.fastMode, q = null, J = !1, z = m.quoteChar == null ? '"' : m.quoteChar, F = z;
        if (m.escapeChar !== void 0 && (F = m.escapeChar), (typeof p != "string" || -1 < c.BAD_DELIMITERS.indexOf(p)) && (p = ","), O === p) throw new Error("Comment character same as delimiter");
        O === !0 ? O = "#" : (typeof O != "string" || -1 < c.BAD_DELIMITERS.indexOf(O)) && (O = !1), v !== `
` && v !== "\r" && v !== `\r
` && (v = `
`);
        var A = 0, L = !1;
        this.parse = function(x, U, S) {
          if (typeof x != "string") throw new Error("Input must be a string");
          var H = x.length, B = p.length, se = v.length, me = O.length, V = k(E), Y = [], te = [], M = [], ie = A = 0;
          if (!x) return ee();
          if (Z || Z !== !1 && x.indexOf(z) === -1) {
            for (var oe = x.split(v), W = 0; W < oe.length; W++) {
              if (M = oe[W], A += M.length, W !== oe.length - 1) A += v.length;
              else if (S) return ee();
              if (!O || M.substring(0, me) !== O) {
                if (V) {
                  if (Y = [], ve(M.split(p)), Oe(), L) return ee();
                } else ve(M.split(p));
                if (P && P <= W) return Y = Y.slice(0, P), ee(!0);
              }
            }
            return ee();
          }
          for (var Q = x.indexOf(p, A), K = x.indexOf(v, A), ke = new RegExp(b(F) + b(z), "g"), j = x.indexOf(z, A); ; ) if (x[A] === z) for (j = A, A++; ; ) {
            if ((j = x.indexOf(z, j + 1)) === -1) return S || te.push({ type: "Quotes", code: "MissingQuotes", message: "Quoted field unterminated", row: Y.length, index: A }), ge();
            if (j === H - 1) return ge(x.substring(A, j).replace(ke, z));
            if (z === F && x[j + 1] === F) j++;
            else if (z === F || j === 0 || x[j - 1] !== F) {
              Q !== -1 && Q < j + 1 && (Q = x.indexOf(p, j + 1));
              var ae = Ee((K = K !== -1 && K < j + 1 ? x.indexOf(v, j + 1) : K) === -1 ? Q : Math.min(Q, K));
              if (x.substr(j + 1 + ae, B) === p) {
                M.push(x.substring(A, j).replace(ke, z)), x[A = j + 1 + ae + B] !== z && (j = x.indexOf(z, A)), Q = x.indexOf(p, A), K = x.indexOf(v, A);
                break;
              }
              if (ae = Ee(K), x.substring(j + 1 + ae, j + 1 + ae + se) === v) {
                if (M.push(x.substring(A, j).replace(ke, z)), Ne(j + 1 + ae + se), Q = x.indexOf(p, A), j = x.indexOf(z, A), V && (Oe(), L)) return ee();
                if (P && Y.length >= P) return ee(!0);
                break;
              }
              te.push({ type: "Quotes", code: "InvalidQuotes", message: "Trailing quote on quoted field is malformed", row: Y.length, index: A }), j++;
            }
          }
          else if (O && M.length === 0 && x.substring(A, A + me) === O) {
            if (K === -1) return ee();
            A = K + se, K = x.indexOf(v, A), Q = x.indexOf(p, A);
          } else if (Q !== -1 && (Q < K || K === -1)) M.push(x.substring(A, Q)), A = Q + B, Q = x.indexOf(p, A);
          else {
            if (K === -1) break;
            if (M.push(x.substring(A, K)), Ne(K + se), V && (Oe(), L)) return ee();
            if (P && Y.length >= P) return ee(!0);
          }
          return ge();
          function ve(le) {
            Y.push(le), ie = A;
          }
          function Ee(le) {
            var ye = 0;
            return ye = le !== -1 && (le = x.substring(j + 1, le)) && le.trim() === "" ? le.length : ye;
          }
          function ge(le) {
            return S || (le === void 0 && (le = x.substring(A)), M.push(le), A = H, ve(M), V && Oe()), ee();
          }
          function Ne(le) {
            A = le, ve(M), M = [], K = x.indexOf(v, A);
          }
          function ee(le) {
            if (m.header && !U && Y.length && !J) {
              var ye = Y[0], Se = /* @__PURE__ */ Object.create(null), Ke = new Set(ye);
              let tt = !1;
              for (let Pe = 0; Pe < ye.length; Pe++) {
                let be = ye[Pe];
                if (Se[be = k(m.transformHeader) ? m.transformHeader(be, Pe) : be]) {
                  let Je, dt = Se[be];
                  for (; Je = be + "_" + dt, dt++, Ke.has(Je); ) ;
                  Ke.add(Je), ye[Pe] = Je, Se[be]++, tt = !0, (q = q === null ? {} : q)[Je] = be;
                } else Se[be] = 1, ye[Pe] = be;
                Ke.add(be);
              }
              tt && console.warn("Duplicate headers found and renamed."), J = !0;
            }
            return { data: Y, errors: te, meta: { delimiter: p, linebreak: v, aborted: L, truncated: !!le, cursor: ie + (U || 0), renamedHeaders: q } };
          }
          function Oe() {
            E(ee()), Y = [], te = [];
          }
        }, this.abort = function() {
          L = !0;
        }, this.getCharIndex = function() {
          return A;
        };
      }
      function D(m) {
        var p = m.data, v = a[p.workerId], O = !1;
        if (p.error) v.userError(p.error, p.file);
        else if (p.results && p.results.data) {
          var E = { abort: function() {
            O = !0, N(p.workerId, { data: [], errors: [], meta: { aborted: !0 } });
          }, pause: I, resume: I };
          if (k(v.userStep)) {
            for (var P = 0; P < p.results.data.length && (v.userStep({ data: p.results.data[P], errors: p.results.errors, meta: p.results.meta }, E), !O); P++) ;
            delete p.results;
          } else k(v.userChunk) && (v.userChunk(p.results, E, p.file), delete p.results);
        }
        p.finished && !O && N(p.workerId, p.results);
      }
      function N(m, p) {
        var v = a[m];
        k(v.userComplete) && v.userComplete(p), v.terminate(), delete a[m];
      }
      function I() {
        throw new Error("Not implemented.");
      }
      function $(m) {
        if (typeof m != "object" || m === null) return m;
        var p, v = Array.isArray(m) ? [] : {};
        for (p in m) v[p] = $(m[p]);
        return v;
      }
      function C(m, p) {
        return function() {
          m.apply(p, arguments);
        };
      }
      function k(m) {
        return typeof m == "function";
      }
      return c.parse = function(m, p) {
        var v = (p = p || {}).dynamicTyping || !1;
        if (k(v) && (p.dynamicTypingFunction = v, v = {}), p.dynamicTyping = v, p.transform = !!k(p.transform) && p.transform, !p.worker || !c.WORKERS_SUPPORTED) return v = null, c.NODE_STREAM_INPUT, typeof m == "string" ? (m = ((O) => O.charCodeAt(0) !== 65279 ? O : O.slice(1))(m), v = new (p.download ? h : d)(p)) : m.readable === !0 && k(m.read) && k(m.on) ? v = new g(p) : (r.File && m instanceof File || m instanceof Object) && (v = new l(p)), v.stream(m);
        (v = (() => {
          var O;
          return !!c.WORKERS_SUPPORTED && (O = (() => {
            var E = r.URL || r.webkitURL || null, P = n.toString();
            return c.BLOB_URL || (c.BLOB_URL = E.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ", "(", P, ")();"], { type: "text/javascript" })));
          })(), (O = new r.Worker(O)).onmessage = D, O.id = u++, a[O.id] = O);
        })()).userStep = p.step, v.userChunk = p.chunk, v.userComplete = p.complete, v.userError = p.error, p.step = k(p.step), p.chunk = k(p.chunk), p.complete = k(p.complete), p.error = k(p.error), delete p.worker, v.postMessage({ input: m, config: p, workerId: v.id });
      }, c.unparse = function(m, p) {
        var v = !1, O = !0, E = ",", P = `\r
`, Z = '"', q = Z + Z, J = !1, z = null, F = !1, A = ((() => {
          if (typeof p == "object") {
            if (typeof p.delimiter != "string" || c.BAD_DELIMITERS.filter(function(U) {
              return p.delimiter.indexOf(U) !== -1;
            }).length || (E = p.delimiter), typeof p.quotes != "boolean" && typeof p.quotes != "function" && !Array.isArray(p.quotes) || (v = p.quotes), typeof p.skipEmptyLines != "boolean" && typeof p.skipEmptyLines != "string" || (J = p.skipEmptyLines), typeof p.newline == "string" && (P = p.newline), typeof p.quoteChar == "string" && (Z = p.quoteChar), typeof p.header == "boolean" && (O = p.header), Array.isArray(p.columns)) {
              if (p.columns.length === 0) throw new Error("Option columns is empty");
              z = p.columns;
            }
            p.escapeChar !== void 0 && (q = p.escapeChar + Z), p.escapeFormulae instanceof RegExp ? F = p.escapeFormulae : typeof p.escapeFormulae == "boolean" && p.escapeFormulae && (F = /^[=+\-@\t\r].*$/);
          }
        })(), new RegExp(b(Z), "g"));
        if (typeof m == "string" && (m = JSON.parse(m)), Array.isArray(m)) {
          if (!m.length || Array.isArray(m[0])) return L(null, m, J);
          if (typeof m[0] == "object") return L(z || Object.keys(m[0]), m, J);
        } else if (typeof m == "object") return typeof m.data == "string" && (m.data = JSON.parse(m.data)), Array.isArray(m.data) && (m.fields || (m.fields = m.meta && m.meta.fields || z), m.fields || (m.fields = Array.isArray(m.data[0]) ? m.fields : typeof m.data[0] == "object" ? Object.keys(m.data[0]) : []), Array.isArray(m.data[0]) || typeof m.data[0] == "object" || (m.data = [m.data])), L(m.fields || [], m.data || [], J);
        throw new Error("Unable to serialize unrecognized input");
        function L(U, S, H) {
          var B = "", se = (typeof U == "string" && (U = JSON.parse(U)), typeof S == "string" && (S = JSON.parse(S)), Array.isArray(U) && 0 < U.length), me = !Array.isArray(S[0]);
          if (se && O) {
            for (var V = 0; V < U.length; V++) 0 < V && (B += E), B += x(U[V], V);
            0 < S.length && (B += P);
          }
          for (var Y = 0; Y < S.length; Y++) {
            var te = (se ? U : S[Y]).length, M = !1, ie = se ? Object.keys(S[Y]).length === 0 : S[Y].length === 0;
            if (H && !se && (M = H === "greedy" ? S[Y].join("").trim() === "" : S[Y].length === 1 && S[Y][0].length === 0), H === "greedy" && se) {
              for (var oe = [], W = 0; W < te; W++) {
                var Q = me ? U[W] : W;
                oe.push(S[Y][Q]);
              }
              M = oe.join("").trim() === "";
            }
            if (!M) {
              for (var K = 0; K < te; K++) {
                0 < K && !ie && (B += E);
                var ke = se && me ? U[K] : K;
                B += x(S[Y][ke], K);
              }
              Y < S.length - 1 && (!H || 0 < te && !ie) && (B += P);
            }
          }
          return B;
        }
        function x(U, S) {
          var H, B;
          return U == null ? "" : U.constructor === Date ? JSON.stringify(U).slice(1, 25) : (B = !1, F && typeof U == "string" && F.test(U) && (U = "'" + U, B = !0), H = U.toString().replace(A, q), (B = B || v === !0 || typeof v == "function" && v(U, S) || Array.isArray(v) && v[S] || ((se, me) => {
            for (var V = 0; V < me.length; V++) if (-1 < se.indexOf(me[V])) return !0;
            return !1;
          })(H, c.BAD_DELIMITERS) || -1 < H.indexOf(E) || H.charAt(0) === " " || H.charAt(H.length - 1) === " ") ? Z + H + Z : H);
        }
      }, c.RECORD_SEP = "", c.UNIT_SEP = "", c.BYTE_ORDER_MARK = "\uFEFF", c.BAD_DELIMITERS = ["\r", `
`, '"', c.BYTE_ORDER_MARK], c.WORKERS_SUPPORTED = !i && !!r.Worker, c.NODE_STREAM_INPUT = 1, c.LocalChunkSize = 10485760, c.RemoteChunkSize = 5242880, c.DefaultDelimiter = ",", c.Parser = T, c.ParserHandle = y, c.NetworkStreamer = h, c.FileStreamer = l, c.StringStreamer = d, c.ReadableStreamStreamer = g, r.jQuery && ((s = r.jQuery).fn.parse = function(m) {
        var p = m.config || {}, v = [];
        return this.each(function(P) {
          if (!(s(this).prop("tagName").toUpperCase() === "INPUT" && s(this).attr("type").toLowerCase() === "file" && r.FileReader) || !this.files || this.files.length === 0) return !0;
          for (var Z = 0; Z < this.files.length; Z++) v.push({ file: this.files[Z], inputElem: this, instanceConfig: s.extend({}, p) });
        }), O(), this;
        function O() {
          if (v.length === 0) k(m.complete) && m.complete();
          else {
            var P, Z, q, J, z = v[0];
            if (k(m.before)) {
              var F = m.before(z.file, z.inputElem);
              if (typeof F == "object") {
                if (F.action === "abort") return P = "AbortError", Z = z.file, q = z.inputElem, J = F.reason, void (k(m.error) && m.error({ name: P }, Z, q, J));
                if (F.action === "skip") return void E();
                typeof F.config == "object" && (z.instanceConfig = s.extend(z.instanceConfig, F.config));
              } else if (F === "skip") return void E();
            }
            var A = z.instanceConfig.complete;
            z.instanceConfig.complete = function(L) {
              k(A) && A(L, z.file, z.inputElem), E();
            }, c.parse(z.file, z.instanceConfig);
          }
        }
        function E() {
          v.splice(0, 1), O();
        }
      }), o && (r.onmessage = function(m) {
        m = m.data, c.WORKER_ID === void 0 && m && (c.WORKER_ID = m.workerId), typeof m.input == "string" ? r.postMessage({ workerId: c.WORKER_ID, results: c.parse(m.input, m.config), finished: !0 }) : (r.File && m.input instanceof File || m.input instanceof Object) && (m = c.parse(m.input, m.config)) && r.postMessage({ workerId: c.WORKER_ID, results: m, finished: !0 });
      }), (h.prototype = Object.create(f.prototype)).constructor = h, (l.prototype = Object.create(f.prototype)).constructor = l, (d.prototype = Object.create(d.prototype)).constructor = d, (g.prototype = Object.create(f.prototype)).constructor = g, c;
    });
  })(jt)), jt.exports;
}
var Kd = Wd();
const wp = /* @__PURE__ */ rn(Kd);
function Ps(t, e, n, r, s, i, o) {
  try {
    var a = t[i](o), u = a.value;
  } catch (c) {
    return void n(c);
  }
  a.done ? e(u) : Promise.resolve(u).then(r, s);
}
function kp(t) {
  return function() {
    var e = this, n = arguments;
    return new Promise(function(r, s) {
      var i = t.apply(e, n);
      function o(u) {
        Ps(i, r, s, o, a, "next", u);
      }
      function a(u) {
        Ps(i, r, s, o, a, "throw", u);
      }
      o(void 0);
    });
  };
}
function Jd(t, e) {
  if (Nt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(t, e);
    if (Nt(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Yd(t) {
  var e = Jd(t, "string");
  return Nt(e) == "symbol" ? e : e + "";
}
function Ep(t, e, n) {
  return (e = Yd(e)) in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t;
}
var _t = { exports: {} }, nt = { exports: {} }, Xd = nt.exports, Us;
function Gd() {
  return Us || (Us = 1, (function() {
    var t, e, n, r, s, i;
    typeof performance < "u" && performance !== null && performance.now ? nt.exports = function() {
      return performance.now();
    } : typeof process < "u" && process !== null && process.hrtime ? (nt.exports = function() {
      return (t() - s) / 1e6;
    }, e = process.hrtime, t = function() {
      var o;
      return o = e(), o[0] * 1e9 + o[1];
    }, r = t(), i = process.uptime() * 1e9, s = r - i) : Date.now ? (nt.exports = function() {
      return Date.now() - n;
    }, n = Date.now()) : (nt.exports = function() {
      return (/* @__PURE__ */ new Date()).getTime() - n;
    }, n = (/* @__PURE__ */ new Date()).getTime());
  }).call(Xd)), nt.exports;
}
var Ms;
function Qd() {
  if (Ms) return _t.exports;
  Ms = 1;
  for (var t = Gd(), e = typeof window > "u" ? il : window, n = ["moz", "webkit"], r = "AnimationFrame", s = e["request" + r], i = e["cancel" + r] || e["cancelRequest" + r], o = 0; !s && o < n.length; o++)
    s = e[n[o] + "Request" + r], i = e[n[o] + "Cancel" + r] || e[n[o] + "CancelRequest" + r];
  if (!s || !i) {
    var a = 0, u = 0, c = [], f = 1e3 / 60;
    s = function(h) {
      if (c.length === 0) {
        var l = t(), d = Math.max(0, f - (l - a));
        a = d + l, setTimeout(function() {
          var g = c.slice(0);
          c.length = 0;
          for (var y = 0; y < g.length; y++)
            if (!g[y].cancelled)
              try {
                g[y].callback(a);
              } catch (b) {
                setTimeout(function() {
                  throw b;
                }, 0);
              }
        }, Math.round(d));
      }
      return c.push({
        handle: ++u,
        callback: h,
        cancelled: !1
      }), u;
    }, i = function(h) {
      for (var l = 0; l < c.length; l++)
        c[l].handle === h && (c[l].cancelled = !0);
    };
  }
  return _t.exports = function(h) {
    return s.call(e, h);
  }, _t.exports.cancel = function() {
    i.apply(e, arguments);
  }, _t.exports.polyfill = function(h) {
    h || (h = e), h.requestAnimationFrame = s, h.cancelAnimationFrame = i;
  }, _t.exports;
}
var ep = Qd();
const Op = /* @__PURE__ */ rn(ep);
var Nn, Ds;
function tp() {
  return Ds || (Ds = 1, Nn = function(t) {
    this.ok = !1, this.alpha = 1, t.charAt(0) == "#" && (t = t.substr(1, 6)), t = t.replace(/ /g, ""), t = t.toLowerCase();
    var e = {
      aliceblue: "f0f8ff",
      antiquewhite: "faebd7",
      aqua: "00ffff",
      aquamarine: "7fffd4",
      azure: "f0ffff",
      beige: "f5f5dc",
      bisque: "ffe4c4",
      black: "000000",
      blanchedalmond: "ffebcd",
      blue: "0000ff",
      blueviolet: "8a2be2",
      brown: "a52a2a",
      burlywood: "deb887",
      cadetblue: "5f9ea0",
      chartreuse: "7fff00",
      chocolate: "d2691e",
      coral: "ff7f50",
      cornflowerblue: "6495ed",
      cornsilk: "fff8dc",
      crimson: "dc143c",
      cyan: "00ffff",
      darkblue: "00008b",
      darkcyan: "008b8b",
      darkgoldenrod: "b8860b",
      darkgray: "a9a9a9",
      darkgreen: "006400",
      darkkhaki: "bdb76b",
      darkmagenta: "8b008b",
      darkolivegreen: "556b2f",
      darkorange: "ff8c00",
      darkorchid: "9932cc",
      darkred: "8b0000",
      darksalmon: "e9967a",
      darkseagreen: "8fbc8f",
      darkslateblue: "483d8b",
      darkslategray: "2f4f4f",
      darkturquoise: "00ced1",
      darkviolet: "9400d3",
      deeppink: "ff1493",
      deepskyblue: "00bfff",
      dimgray: "696969",
      dodgerblue: "1e90ff",
      feldspar: "d19275",
      firebrick: "b22222",
      floralwhite: "fffaf0",
      forestgreen: "228b22",
      fuchsia: "ff00ff",
      gainsboro: "dcdcdc",
      ghostwhite: "f8f8ff",
      gold: "ffd700",
      goldenrod: "daa520",
      gray: "808080",
      green: "008000",
      greenyellow: "adff2f",
      honeydew: "f0fff0",
      hotpink: "ff69b4",
      indianred: "cd5c5c",
      indigo: "4b0082",
      ivory: "fffff0",
      khaki: "f0e68c",
      lavender: "e6e6fa",
      lavenderblush: "fff0f5",
      lawngreen: "7cfc00",
      lemonchiffon: "fffacd",
      lightblue: "add8e6",
      lightcoral: "f08080",
      lightcyan: "e0ffff",
      lightgoldenrodyellow: "fafad2",
      lightgrey: "d3d3d3",
      lightgreen: "90ee90",
      lightpink: "ffb6c1",
      lightsalmon: "ffa07a",
      lightseagreen: "20b2aa",
      lightskyblue: "87cefa",
      lightslateblue: "8470ff",
      lightslategray: "778899",
      lightsteelblue: "b0c4de",
      lightyellow: "ffffe0",
      lime: "00ff00",
      limegreen: "32cd32",
      linen: "faf0e6",
      magenta: "ff00ff",
      maroon: "800000",
      mediumaquamarine: "66cdaa",
      mediumblue: "0000cd",
      mediumorchid: "ba55d3",
      mediumpurple: "9370d8",
      mediumseagreen: "3cb371",
      mediumslateblue: "7b68ee",
      mediumspringgreen: "00fa9a",
      mediumturquoise: "48d1cc",
      mediumvioletred: "c71585",
      midnightblue: "191970",
      mintcream: "f5fffa",
      mistyrose: "ffe4e1",
      moccasin: "ffe4b5",
      navajowhite: "ffdead",
      navy: "000080",
      oldlace: "fdf5e6",
      olive: "808000",
      olivedrab: "6b8e23",
      orange: "ffa500",
      orangered: "ff4500",
      orchid: "da70d6",
      palegoldenrod: "eee8aa",
      palegreen: "98fb98",
      paleturquoise: "afeeee",
      palevioletred: "d87093",
      papayawhip: "ffefd5",
      peachpuff: "ffdab9",
      peru: "cd853f",
      pink: "ffc0cb",
      plum: "dda0dd",
      powderblue: "b0e0e6",
      purple: "800080",
      rebeccapurple: "663399",
      red: "ff0000",
      rosybrown: "bc8f8f",
      royalblue: "4169e1",
      saddlebrown: "8b4513",
      salmon: "fa8072",
      sandybrown: "f4a460",
      seagreen: "2e8b57",
      seashell: "fff5ee",
      sienna: "a0522d",
      silver: "c0c0c0",
      skyblue: "87ceeb",
      slateblue: "6a5acd",
      slategray: "708090",
      snow: "fffafa",
      springgreen: "00ff7f",
      steelblue: "4682b4",
      tan: "d2b48c",
      teal: "008080",
      thistle: "d8bfd8",
      tomato: "ff6347",
      turquoise: "40e0d0",
      violet: "ee82ee",
      violetred: "d02090",
      wheat: "f5deb3",
      white: "ffffff",
      whitesmoke: "f5f5f5",
      yellow: "ffff00",
      yellowgreen: "9acd32"
    };
    t = e[t] || t;
    for (var n = [
      {
        re: /^rgba\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3}),\s*((?:\d?\.)?\d)\)$/,
        example: ["rgba(123, 234, 45, 0.8)", "rgba(255,234,245,1.0)"],
        process: function(u) {
          return [
            parseInt(u[1]),
            parseInt(u[2]),
            parseInt(u[3]),
            parseFloat(u[4])
          ];
        }
      },
      {
        re: /^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/,
        example: ["rgb(123, 234, 45)", "rgb(255,234,245)"],
        process: function(u) {
          return [
            parseInt(u[1]),
            parseInt(u[2]),
            parseInt(u[3])
          ];
        }
      },
      {
        re: /^([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
        example: ["#00ff00", "336699"],
        process: function(u) {
          return [
            parseInt(u[1], 16),
            parseInt(u[2], 16),
            parseInt(u[3], 16)
          ];
        }
      },
      {
        re: /^([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
        example: ["#fb0", "f0f"],
        process: function(u) {
          return [
            parseInt(u[1] + u[1], 16),
            parseInt(u[2] + u[2], 16),
            parseInt(u[3] + u[3], 16)
          ];
        }
      }
    ], r = 0; r < n.length; r++) {
      var s = n[r].re, i = n[r].process, o = s.exec(t);
      if (o) {
        var a = i(o);
        this.r = a[0], this.g = a[1], this.b = a[2], a.length > 3 && (this.alpha = a[3]), this.ok = !0;
      }
    }
    this.r = this.r < 0 || isNaN(this.r) ? 0 : this.r > 255 ? 255 : this.r, this.g = this.g < 0 || isNaN(this.g) ? 0 : this.g > 255 ? 255 : this.g, this.b = this.b < 0 || isNaN(this.b) ? 0 : this.b > 255 ? 255 : this.b, this.alpha = this.alpha < 0 ? 0 : this.alpha > 1 || isNaN(this.alpha) ? 1 : this.alpha, this.toRGB = function() {
      return "rgb(" + this.r + ", " + this.g + ", " + this.b + ")";
    }, this.toRGBA = function() {
      return "rgba(" + this.r + ", " + this.g + ", " + this.b + ", " + this.alpha + ")";
    }, this.toHex = function() {
      var u = this.r.toString(16), c = this.g.toString(16), f = this.b.toString(16);
      return u.length == 1 && (u = "0" + u), c.length == 1 && (c = "0" + c), f.length == 1 && (f = "0" + f), "#" + u + c + f;
    }, this.getHelpXML = function() {
      for (var u = new Array(), c = 0; c < n.length; c++)
        for (var f = n[c].example, h = 0; h < f.length; h++)
          u[u.length] = f[h];
      for (var l in e)
        u[u.length] = l;
      var d = document.createElement("ul");
      d.setAttribute("id", "rgbcolor-examples");
      for (var c = 0; c < u.length; c++)
        try {
          var g = document.createElement("li"), y = new RGBColor(u[c]), b = document.createElement("div");
          b.style.cssText = "margin: 3px; border: 1px solid black; background:" + y.toHex() + "; color:" + y.toHex(), b.appendChild(document.createTextNode("test"));
          var T = document.createTextNode(
            " " + u[c] + " -> " + y.toRGB() + " -> " + y.toHex()
          );
          g.appendChild(b), g.appendChild(T), d.appendChild(g);
        } catch {
        }
      return d;
    };
  }), Nn;
}
var np = tp();
const Tp = /* @__PURE__ */ rn(np);
var Ua = function(t, e) {
  return (Ua = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var s in r) Object.prototype.hasOwnProperty.call(r, s) && (n[s] = r[s]);
  })(t, e);
};
function Ma(t, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
  function n() {
    this.constructor = t;
  }
  Ua(t, e), t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
function rp(t) {
  var e = "";
  Array.isArray(t) || (t = [t]);
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    if (r.type === w.CLOSE_PATH) e += "z";
    else if (r.type === w.HORIZ_LINE_TO) e += (r.relative ? "h" : "H") + r.x;
    else if (r.type === w.VERT_LINE_TO) e += (r.relative ? "v" : "V") + r.y;
    else if (r.type === w.MOVE_TO) e += (r.relative ? "m" : "M") + r.x + " " + r.y;
    else if (r.type === w.LINE_TO) e += (r.relative ? "l" : "L") + r.x + " " + r.y;
    else if (r.type === w.CURVE_TO) e += (r.relative ? "c" : "C") + r.x1 + " " + r.y1 + " " + r.x2 + " " + r.y2 + " " + r.x + " " + r.y;
    else if (r.type === w.SMOOTH_CURVE_TO) e += (r.relative ? "s" : "S") + r.x2 + " " + r.y2 + " " + r.x + " " + r.y;
    else if (r.type === w.QUAD_TO) e += (r.relative ? "q" : "Q") + r.x1 + " " + r.y1 + " " + r.x + " " + r.y;
    else if (r.type === w.SMOOTH_QUAD_TO) e += (r.relative ? "t" : "T") + r.x + " " + r.y;
    else {
      if (r.type !== w.ARC) throw new Error('Unexpected command type "' + r.type + '" at index ' + n + ".");
      e += (r.relative ? "a" : "A") + r.rX + " " + r.rY + " " + r.xRot + " " + +r.lArcFlag + " " + +r.sweepFlag + " " + r.x + " " + r.y;
    }
  }
  return e;
}
function rr(t, e) {
  var n = t[0], r = t[1];
  return [n * Math.cos(e) - r * Math.sin(e), n * Math.sin(e) + r * Math.cos(e)];
}
function Me() {
  for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
  for (var n = 0; n < t.length; n++) if (typeof t[n] != "number") throw new Error("assertNumbers arguments[" + n + "] is not a number. " + typeof t[n] + " == typeof " + t[n]);
  return !0;
}
var Ge = Math.PI;
function Sn(t, e, n) {
  t.lArcFlag = t.lArcFlag === 0 ? 0 : 1, t.sweepFlag = t.sweepFlag === 0 ? 0 : 1;
  var r = t.rX, s = t.rY, i = t.x, o = t.y;
  r = Math.abs(t.rX), s = Math.abs(t.rY);
  var a = rr([(e - i) / 2, (n - o) / 2], -t.xRot / 180 * Ge), u = a[0], c = a[1], f = Math.pow(u, 2) / Math.pow(r, 2) + Math.pow(c, 2) / Math.pow(s, 2);
  1 < f && (r *= Math.sqrt(f), s *= Math.sqrt(f)), t.rX = r, t.rY = s;
  var h = Math.pow(r, 2) * Math.pow(c, 2) + Math.pow(s, 2) * Math.pow(u, 2), l = (t.lArcFlag !== t.sweepFlag ? 1 : -1) * Math.sqrt(Math.max(0, (Math.pow(r, 2) * Math.pow(s, 2) - h) / h)), d = r * c / s * l, g = -s * u / r * l, y = rr([d, g], t.xRot / 180 * Ge);
  t.cX = y[0] + (e + i) / 2, t.cY = y[1] + (n + o) / 2, t.phi1 = Math.atan2((c - g) / s, (u - d) / r), t.phi2 = Math.atan2((-c - g) / s, (-u - d) / r), t.sweepFlag === 0 && t.phi2 > t.phi1 && (t.phi2 -= 2 * Ge), t.sweepFlag === 1 && t.phi2 < t.phi1 && (t.phi2 += 2 * Ge), t.phi1 *= 180 / Ge, t.phi2 *= 180 / Ge;
}
function Fs(t, e, n) {
  Me(t, e, n);
  var r = t * t + e * e - n * n;
  if (0 > r) return [];
  if (r === 0) return [[t * n / (t * t + e * e), e * n / (t * t + e * e)]];
  var s = Math.sqrt(r);
  return [[(t * n + e * s) / (t * t + e * e), (e * n - t * s) / (t * t + e * e)], [(t * n - e * s) / (t * t + e * e), (e * n + t * s) / (t * t + e * e)]];
}
var de, He = Math.PI / 180;
function Zs(t, e, n) {
  return (1 - n) * t + n * e;
}
function Ls(t, e, n, r) {
  return t + Math.cos(r / 180 * Ge) * e + Math.sin(r / 180 * Ge) * n;
}
function Bs(t, e, n, r) {
  var s = 1e-6, i = e - t, o = n - e, a = 3 * i + 3 * (r - n) - 6 * o, u = 6 * (o - i), c = 3 * i;
  return Math.abs(a) < s ? [-c / u] : (function(f, h, l) {
    var d = f * f / 4 - h;
    if (d < -l) return [];
    if (d <= l) return [-f / 2];
    var g = Math.sqrt(d);
    return [-f / 2 - g, -f / 2 + g];
  })(u / a, c / a, s);
}
function js(t, e, n, r, s) {
  var i = 1 - s;
  return t * (i * i * i) + e * (3 * i * i * s) + n * (3 * i * s * s) + r * (s * s * s);
}
(function(t) {
  function e() {
    return s((function(a, u, c) {
      return a.relative && (a.x1 !== void 0 && (a.x1 += u), a.y1 !== void 0 && (a.y1 += c), a.x2 !== void 0 && (a.x2 += u), a.y2 !== void 0 && (a.y2 += c), a.x !== void 0 && (a.x += u), a.y !== void 0 && (a.y += c), a.relative = !1), a;
    }));
  }
  function n() {
    var a = NaN, u = NaN, c = NaN, f = NaN;
    return s((function(h, l, d) {
      return h.type & w.SMOOTH_CURVE_TO && (h.type = w.CURVE_TO, a = isNaN(a) ? l : a, u = isNaN(u) ? d : u, h.x1 = h.relative ? l - a : 2 * l - a, h.y1 = h.relative ? d - u : 2 * d - u), h.type & w.CURVE_TO ? (a = h.relative ? l + h.x2 : h.x2, u = h.relative ? d + h.y2 : h.y2) : (a = NaN, u = NaN), h.type & w.SMOOTH_QUAD_TO && (h.type = w.QUAD_TO, c = isNaN(c) ? l : c, f = isNaN(f) ? d : f, h.x1 = h.relative ? l - c : 2 * l - c, h.y1 = h.relative ? d - f : 2 * d - f), h.type & w.QUAD_TO ? (c = h.relative ? l + h.x1 : h.x1, f = h.relative ? d + h.y1 : h.y1) : (c = NaN, f = NaN), h;
    }));
  }
  function r() {
    var a = NaN, u = NaN;
    return s((function(c, f, h) {
      if (c.type & w.SMOOTH_QUAD_TO && (c.type = w.QUAD_TO, a = isNaN(a) ? f : a, u = isNaN(u) ? h : u, c.x1 = c.relative ? f - a : 2 * f - a, c.y1 = c.relative ? h - u : 2 * h - u), c.type & w.QUAD_TO) {
        a = c.relative ? f + c.x1 : c.x1, u = c.relative ? h + c.y1 : c.y1;
        var l = c.x1, d = c.y1;
        c.type = w.CURVE_TO, c.x1 = ((c.relative ? 0 : f) + 2 * l) / 3, c.y1 = ((c.relative ? 0 : h) + 2 * d) / 3, c.x2 = (c.x + 2 * l) / 3, c.y2 = (c.y + 2 * d) / 3;
      } else a = NaN, u = NaN;
      return c;
    }));
  }
  function s(a) {
    var u = 0, c = 0, f = NaN, h = NaN;
    return function(l) {
      if (isNaN(f) && !(l.type & w.MOVE_TO)) throw new Error("path must start with moveto");
      var d = a(l, u, c, f, h);
      return l.type & w.CLOSE_PATH && (u = f, c = h), l.x !== void 0 && (u = l.relative ? u + l.x : l.x), l.y !== void 0 && (c = l.relative ? c + l.y : l.y), l.type & w.MOVE_TO && (f = u, h = c), d;
    };
  }
  function i(a, u, c, f, h, l) {
    return Me(a, u, c, f, h, l), s((function(d, g, y, b) {
      var T = d.x1, D = d.x2, N = d.relative && !isNaN(b), I = d.x !== void 0 ? d.x : N ? 0 : g, $ = d.y !== void 0 ? d.y : N ? 0 : y;
      function C(U) {
        return U * U;
      }
      d.type & w.HORIZ_LINE_TO && u !== 0 && (d.type = w.LINE_TO, d.y = d.relative ? 0 : y), d.type & w.VERT_LINE_TO && c !== 0 && (d.type = w.LINE_TO, d.x = d.relative ? 0 : g), d.x !== void 0 && (d.x = d.x * a + $ * c + (N ? 0 : h)), d.y !== void 0 && (d.y = I * u + d.y * f + (N ? 0 : l)), d.x1 !== void 0 && (d.x1 = d.x1 * a + d.y1 * c + (N ? 0 : h)), d.y1 !== void 0 && (d.y1 = T * u + d.y1 * f + (N ? 0 : l)), d.x2 !== void 0 && (d.x2 = d.x2 * a + d.y2 * c + (N ? 0 : h)), d.y2 !== void 0 && (d.y2 = D * u + d.y2 * f + (N ? 0 : l));
      var k = a * f - u * c;
      if (d.xRot !== void 0 && (a !== 1 || u !== 0 || c !== 0 || f !== 1)) if (k === 0) delete d.rX, delete d.rY, delete d.xRot, delete d.lArcFlag, delete d.sweepFlag, d.type = w.LINE_TO;
      else {
        var m = d.xRot * Math.PI / 180, p = Math.sin(m), v = Math.cos(m), O = 1 / C(d.rX), E = 1 / C(d.rY), P = C(v) * O + C(p) * E, Z = 2 * p * v * (O - E), q = C(p) * O + C(v) * E, J = P * f * f - Z * u * f + q * u * u, z = Z * (a * f + u * c) - 2 * (P * c * f + q * a * u), F = P * c * c - Z * a * c + q * a * a, A = (Math.atan2(z, J - F) + Math.PI) % Math.PI / 2, L = Math.sin(A), x = Math.cos(A);
        d.rX = Math.abs(k) / Math.sqrt(J * C(x) + z * L * x + F * C(L)), d.rY = Math.abs(k) / Math.sqrt(J * C(L) - z * L * x + F * C(x)), d.xRot = 180 * A / Math.PI;
      }
      return d.sweepFlag !== void 0 && 0 > k && (d.sweepFlag = +!d.sweepFlag), d;
    }));
  }
  function o() {
    return function(a) {
      var u = {};
      for (var c in a) u[c] = a[c];
      return u;
    };
  }
  t.ROUND = function(a) {
    function u(c) {
      return Math.round(c * a) / a;
    }
    return a === void 0 && (a = 1e13), Me(a), function(c) {
      return c.x1 !== void 0 && (c.x1 = u(c.x1)), c.y1 !== void 0 && (c.y1 = u(c.y1)), c.x2 !== void 0 && (c.x2 = u(c.x2)), c.y2 !== void 0 && (c.y2 = u(c.y2)), c.x !== void 0 && (c.x = u(c.x)), c.y !== void 0 && (c.y = u(c.y)), c.rX !== void 0 && (c.rX = u(c.rX)), c.rY !== void 0 && (c.rY = u(c.rY)), c;
    };
  }, t.TO_ABS = e, t.TO_REL = function() {
    return s((function(a, u, c) {
      return a.relative || (a.x1 !== void 0 && (a.x1 -= u), a.y1 !== void 0 && (a.y1 -= c), a.x2 !== void 0 && (a.x2 -= u), a.y2 !== void 0 && (a.y2 -= c), a.x !== void 0 && (a.x -= u), a.y !== void 0 && (a.y -= c), a.relative = !0), a;
    }));
  }, t.NORMALIZE_HVZ = function(a, u, c) {
    return a === void 0 && (a = !0), u === void 0 && (u = !0), c === void 0 && (c = !0), s((function(f, h, l, d, g) {
      if (isNaN(d) && !(f.type & w.MOVE_TO)) throw new Error("path must start with moveto");
      return u && f.type & w.HORIZ_LINE_TO && (f.type = w.LINE_TO, f.y = f.relative ? 0 : l), c && f.type & w.VERT_LINE_TO && (f.type = w.LINE_TO, f.x = f.relative ? 0 : h), a && f.type & w.CLOSE_PATH && (f.type = w.LINE_TO, f.x = f.relative ? d - h : d, f.y = f.relative ? g - l : g), f.type & w.ARC && (f.rX === 0 || f.rY === 0) && (f.type = w.LINE_TO, delete f.rX, delete f.rY, delete f.xRot, delete f.lArcFlag, delete f.sweepFlag), f;
    }));
  }, t.NORMALIZE_ST = n, t.QT_TO_C = r, t.INFO = s, t.SANITIZE = function(a) {
    a === void 0 && (a = 0), Me(a);
    var u = NaN, c = NaN, f = NaN, h = NaN;
    return s((function(l, d, g, y, b) {
      var T = Math.abs, D = !1, N = 0, I = 0;
      if (l.type & w.SMOOTH_CURVE_TO && (N = isNaN(u) ? 0 : d - u, I = isNaN(c) ? 0 : g - c), l.type & (w.CURVE_TO | w.SMOOTH_CURVE_TO) ? (u = l.relative ? d + l.x2 : l.x2, c = l.relative ? g + l.y2 : l.y2) : (u = NaN, c = NaN), l.type & w.SMOOTH_QUAD_TO ? (f = isNaN(f) ? d : 2 * d - f, h = isNaN(h) ? g : 2 * g - h) : l.type & w.QUAD_TO ? (f = l.relative ? d + l.x1 : l.x1, h = l.relative ? g + l.y1 : l.y2) : (f = NaN, h = NaN), l.type & w.LINE_COMMANDS || l.type & w.ARC && (l.rX === 0 || l.rY === 0 || !l.lArcFlag) || l.type & w.CURVE_TO || l.type & w.SMOOTH_CURVE_TO || l.type & w.QUAD_TO || l.type & w.SMOOTH_QUAD_TO) {
        var $ = l.x === void 0 ? 0 : l.relative ? l.x : l.x - d, C = l.y === void 0 ? 0 : l.relative ? l.y : l.y - g;
        N = isNaN(f) ? l.x1 === void 0 ? N : l.relative ? l.x : l.x1 - d : f - d, I = isNaN(h) ? l.y1 === void 0 ? I : l.relative ? l.y : l.y1 - g : h - g;
        var k = l.x2 === void 0 ? 0 : l.relative ? l.x : l.x2 - d, m = l.y2 === void 0 ? 0 : l.relative ? l.y : l.y2 - g;
        T($) <= a && T(C) <= a && T(N) <= a && T(I) <= a && T(k) <= a && T(m) <= a && (D = !0);
      }
      return l.type & w.CLOSE_PATH && T(d - y) <= a && T(g - b) <= a && (D = !0), D ? [] : l;
    }));
  }, t.MATRIX = i, t.ROTATE = function(a, u, c) {
    u === void 0 && (u = 0), c === void 0 && (c = 0), Me(a, u, c);
    var f = Math.sin(a), h = Math.cos(a);
    return i(h, f, -f, h, u - u * h + c * f, c - u * f - c * h);
  }, t.TRANSLATE = function(a, u) {
    return u === void 0 && (u = 0), Me(a, u), i(1, 0, 0, 1, a, u);
  }, t.SCALE = function(a, u) {
    return u === void 0 && (u = a), Me(a, u), i(a, 0, 0, u, 0, 0);
  }, t.SKEW_X = function(a) {
    return Me(a), i(1, 0, Math.atan(a), 1, 0, 0);
  }, t.SKEW_Y = function(a) {
    return Me(a), i(1, Math.atan(a), 0, 1, 0, 0);
  }, t.X_AXIS_SYMMETRY = function(a) {
    return a === void 0 && (a = 0), Me(a), i(-1, 0, 0, 1, a, 0);
  }, t.Y_AXIS_SYMMETRY = function(a) {
    return a === void 0 && (a = 0), Me(a), i(1, 0, 0, -1, 0, a);
  }, t.A_TO_C = function() {
    return s((function(a, u, c) {
      return w.ARC === a.type ? (function(f, h, l) {
        var d, g, y, b;
        f.cX || Sn(f, h, l);
        for (var T = Math.min(f.phi1, f.phi2), D = Math.max(f.phi1, f.phi2) - T, N = Math.ceil(D / 90), I = new Array(N), $ = h, C = l, k = 0; k < N; k++) {
          var m = Zs(f.phi1, f.phi2, k / N), p = Zs(f.phi1, f.phi2, (k + 1) / N), v = p - m, O = 4 / 3 * Math.tan(v * He / 4), E = [Math.cos(m * He) - O * Math.sin(m * He), Math.sin(m * He) + O * Math.cos(m * He)], P = E[0], Z = E[1], q = [Math.cos(p * He), Math.sin(p * He)], J = q[0], z = q[1], F = [J + O * Math.sin(p * He), z - O * Math.cos(p * He)], A = F[0], L = F[1];
          I[k] = { relative: f.relative, type: w.CURVE_TO };
          var x = function(U, S) {
            var H = rr([U * f.rX, S * f.rY], f.xRot), B = H[0], se = H[1];
            return [f.cX + B, f.cY + se];
          };
          d = x(P, Z), I[k].x1 = d[0], I[k].y1 = d[1], g = x(A, L), I[k].x2 = g[0], I[k].y2 = g[1], y = x(J, z), I[k].x = y[0], I[k].y = y[1], f.relative && (I[k].x1 -= $, I[k].y1 -= C, I[k].x2 -= $, I[k].y2 -= C, I[k].x -= $, I[k].y -= C), $ = (b = [I[k].x, I[k].y])[0], C = b[1];
        }
        return I;
      })(a, a.relative ? 0 : u, a.relative ? 0 : c) : a;
    }));
  }, t.ANNOTATE_ARCS = function() {
    return s((function(a, u, c) {
      return a.relative && (u = 0, c = 0), w.ARC === a.type && Sn(a, u, c), a;
    }));
  }, t.CLONE = o, t.CALCULATE_BOUNDS = function() {
    var a = function(l) {
      var d = {};
      for (var g in l) d[g] = l[g];
      return d;
    }, u = e(), c = r(), f = n(), h = s((function(l, d, g) {
      var y = f(c(u(a(l))));
      function b(L) {
        L > h.maxX && (h.maxX = L), L < h.minX && (h.minX = L);
      }
      function T(L) {
        L > h.maxY && (h.maxY = L), L < h.minY && (h.minY = L);
      }
      if (y.type & w.DRAWING_COMMANDS && (b(d), T(g)), y.type & w.HORIZ_LINE_TO && b(y.x), y.type & w.VERT_LINE_TO && T(y.y), y.type & w.LINE_TO && (b(y.x), T(y.y)), y.type & w.CURVE_TO) {
        b(y.x), T(y.y);
        for (var D = 0, N = Bs(d, y.x1, y.x2, y.x); D < N.length; D++)
          0 < (A = N[D]) && 1 > A && b(js(d, y.x1, y.x2, y.x, A));
        for (var I = 0, $ = Bs(g, y.y1, y.y2, y.y); I < $.length; I++)
          0 < (A = $[I]) && 1 > A && T(js(g, y.y1, y.y2, y.y, A));
      }
      if (y.type & w.ARC) {
        b(y.x), T(y.y), Sn(y, d, g);
        for (var C = y.xRot / 180 * Math.PI, k = Math.cos(C) * y.rX, m = Math.sin(C) * y.rX, p = -Math.sin(C) * y.rY, v = Math.cos(C) * y.rY, O = y.phi1 < y.phi2 ? [y.phi1, y.phi2] : -180 > y.phi2 ? [y.phi2 + 360, y.phi1 + 360] : [y.phi2, y.phi1], E = O[0], P = O[1], Z = function(L) {
          var x = L[0], U = L[1], S = 180 * Math.atan2(U, x) / Math.PI;
          return S < E ? S + 360 : S;
        }, q = 0, J = Fs(p, -k, 0).map(Z); q < J.length; q++)
          (A = J[q]) > E && A < P && b(Ls(y.cX, k, p, A));
        for (var z = 0, F = Fs(v, -m, 0).map(Z); z < F.length; z++) {
          var A;
          (A = F[z]) > E && A < P && T(Ls(y.cY, m, v, A));
        }
      }
      return l;
    }));
    return h.minX = 1 / 0, h.maxX = -1 / 0, h.minY = 1 / 0, h.maxY = -1 / 0, h;
  };
})(de || (de = {}));
var Ue, Da = (function() {
  function t() {
  }
  return t.prototype.round = function(e) {
    return this.transform(de.ROUND(e));
  }, t.prototype.toAbs = function() {
    return this.transform(de.TO_ABS());
  }, t.prototype.toRel = function() {
    return this.transform(de.TO_REL());
  }, t.prototype.normalizeHVZ = function(e, n, r) {
    return this.transform(de.NORMALIZE_HVZ(e, n, r));
  }, t.prototype.normalizeST = function() {
    return this.transform(de.NORMALIZE_ST());
  }, t.prototype.qtToC = function() {
    return this.transform(de.QT_TO_C());
  }, t.prototype.aToC = function() {
    return this.transform(de.A_TO_C());
  }, t.prototype.sanitize = function(e) {
    return this.transform(de.SANITIZE(e));
  }, t.prototype.translate = function(e, n) {
    return this.transform(de.TRANSLATE(e, n));
  }, t.prototype.scale = function(e, n) {
    return this.transform(de.SCALE(e, n));
  }, t.prototype.rotate = function(e, n, r) {
    return this.transform(de.ROTATE(e, n, r));
  }, t.prototype.matrix = function(e, n, r, s, i, o) {
    return this.transform(de.MATRIX(e, n, r, s, i, o));
  }, t.prototype.skewX = function(e) {
    return this.transform(de.SKEW_X(e));
  }, t.prototype.skewY = function(e) {
    return this.transform(de.SKEW_Y(e));
  }, t.prototype.xSymmetry = function(e) {
    return this.transform(de.X_AXIS_SYMMETRY(e));
  }, t.prototype.ySymmetry = function(e) {
    return this.transform(de.Y_AXIS_SYMMETRY(e));
  }, t.prototype.annotateArcs = function() {
    return this.transform(de.ANNOTATE_ARCS());
  }, t;
})(), sp = function(t) {
  return t === " " || t === "	" || t === "\r" || t === `
`;
}, Vs = function(t) {
  return 48 <= t.charCodeAt(0) && t.charCodeAt(0) <= 57;
}, ip = (function(t) {
  function e() {
    var n = t.call(this) || this;
    return n.curNumber = "", n.curCommandType = -1, n.curCommandRelative = !1, n.canParseCommandOrComma = !0, n.curNumberHasExp = !1, n.curNumberHasExpDigits = !1, n.curNumberHasDecimal = !1, n.curArgs = [], n;
  }
  return Ma(e, t), e.prototype.finish = function(n) {
    if (n === void 0 && (n = []), this.parse(" ", n), this.curArgs.length !== 0 || !this.canParseCommandOrComma) throw new SyntaxError("Unterminated command at the path end.");
    return n;
  }, e.prototype.parse = function(n, r) {
    var s = this;
    r === void 0 && (r = []);
    for (var i = function(h) {
      r.push(h), s.curArgs.length = 0, s.canParseCommandOrComma = !0;
    }, o = 0; o < n.length; o++) {
      var a = n[o], u = !(this.curCommandType !== w.ARC || this.curArgs.length !== 3 && this.curArgs.length !== 4 || this.curNumber.length !== 1 || this.curNumber !== "0" && this.curNumber !== "1"), c = Vs(a) && (this.curNumber === "0" && a === "0" || u);
      if (!Vs(a) || c) if (a !== "e" && a !== "E") if (a !== "-" && a !== "+" || !this.curNumberHasExp || this.curNumberHasExpDigits) if (a !== "." || this.curNumberHasExp || this.curNumberHasDecimal || u) {
        if (this.curNumber && this.curCommandType !== -1) {
          var f = Number(this.curNumber);
          if (isNaN(f)) throw new SyntaxError("Invalid number ending at " + o);
          if (this.curCommandType === w.ARC) {
            if (this.curArgs.length === 0 || this.curArgs.length === 1) {
              if (0 > f) throw new SyntaxError('Expected positive number, got "' + f + '" at index "' + o + '"');
            } else if ((this.curArgs.length === 3 || this.curArgs.length === 4) && this.curNumber !== "0" && this.curNumber !== "1") throw new SyntaxError('Expected a flag, got "' + this.curNumber + '" at index "' + o + '"');
          }
          this.curArgs.push(f), this.curArgs.length === op[this.curCommandType] && (w.HORIZ_LINE_TO === this.curCommandType ? i({ type: w.HORIZ_LINE_TO, relative: this.curCommandRelative, x: f }) : w.VERT_LINE_TO === this.curCommandType ? i({ type: w.VERT_LINE_TO, relative: this.curCommandRelative, y: f }) : this.curCommandType === w.MOVE_TO || this.curCommandType === w.LINE_TO || this.curCommandType === w.SMOOTH_QUAD_TO ? (i({ type: this.curCommandType, relative: this.curCommandRelative, x: this.curArgs[0], y: this.curArgs[1] }), w.MOVE_TO === this.curCommandType && (this.curCommandType = w.LINE_TO)) : this.curCommandType === w.CURVE_TO ? i({ type: w.CURVE_TO, relative: this.curCommandRelative, x1: this.curArgs[0], y1: this.curArgs[1], x2: this.curArgs[2], y2: this.curArgs[3], x: this.curArgs[4], y: this.curArgs[5] }) : this.curCommandType === w.SMOOTH_CURVE_TO ? i({ type: w.SMOOTH_CURVE_TO, relative: this.curCommandRelative, x2: this.curArgs[0], y2: this.curArgs[1], x: this.curArgs[2], y: this.curArgs[3] }) : this.curCommandType === w.QUAD_TO ? i({ type: w.QUAD_TO, relative: this.curCommandRelative, x1: this.curArgs[0], y1: this.curArgs[1], x: this.curArgs[2], y: this.curArgs[3] }) : this.curCommandType === w.ARC && i({ type: w.ARC, relative: this.curCommandRelative, rX: this.curArgs[0], rY: this.curArgs[1], xRot: this.curArgs[2], lArcFlag: this.curArgs[3], sweepFlag: this.curArgs[4], x: this.curArgs[5], y: this.curArgs[6] })), this.curNumber = "", this.curNumberHasExpDigits = !1, this.curNumberHasExp = !1, this.curNumberHasDecimal = !1, this.canParseCommandOrComma = !0;
        }
        if (!sp(a)) if (a === "," && this.canParseCommandOrComma) this.canParseCommandOrComma = !1;
        else if (a !== "+" && a !== "-" && a !== ".") if (c) this.curNumber = a, this.curNumberHasDecimal = !1;
        else {
          if (this.curArgs.length !== 0) throw new SyntaxError("Unterminated command at index " + o + ".");
          if (!this.canParseCommandOrComma) throw new SyntaxError('Unexpected character "' + a + '" at index ' + o + ". Command cannot follow comma");
          if (this.canParseCommandOrComma = !1, a !== "z" && a !== "Z") if (a === "h" || a === "H") this.curCommandType = w.HORIZ_LINE_TO, this.curCommandRelative = a === "h";
          else if (a === "v" || a === "V") this.curCommandType = w.VERT_LINE_TO, this.curCommandRelative = a === "v";
          else if (a === "m" || a === "M") this.curCommandType = w.MOVE_TO, this.curCommandRelative = a === "m";
          else if (a === "l" || a === "L") this.curCommandType = w.LINE_TO, this.curCommandRelative = a === "l";
          else if (a === "c" || a === "C") this.curCommandType = w.CURVE_TO, this.curCommandRelative = a === "c";
          else if (a === "s" || a === "S") this.curCommandType = w.SMOOTH_CURVE_TO, this.curCommandRelative = a === "s";
          else if (a === "q" || a === "Q") this.curCommandType = w.QUAD_TO, this.curCommandRelative = a === "q";
          else if (a === "t" || a === "T") this.curCommandType = w.SMOOTH_QUAD_TO, this.curCommandRelative = a === "t";
          else {
            if (a !== "a" && a !== "A") throw new SyntaxError('Unexpected character "' + a + '" at index ' + o + ".");
            this.curCommandType = w.ARC, this.curCommandRelative = a === "a";
          }
          else r.push({ type: w.CLOSE_PATH }), this.canParseCommandOrComma = !0, this.curCommandType = -1;
        }
        else this.curNumber = a, this.curNumberHasDecimal = a === ".";
      } else this.curNumber += a, this.curNumberHasDecimal = !0;
      else this.curNumber += a;
      else this.curNumber += a, this.curNumberHasExp = !0;
      else this.curNumber += a, this.curNumberHasExpDigits = this.curNumberHasExp;
    }
    return r;
  }, e.prototype.transform = function(n) {
    return Object.create(this, { parse: { value: function(r, s) {
      s === void 0 && (s = []);
      for (var i = 0, o = Object.getPrototypeOf(this).parse.call(this, r); i < o.length; i++) {
        var a = o[i], u = n(a);
        Array.isArray(u) ? s.push.apply(s, u) : s.push(u);
      }
      return s;
    } } });
  }, e;
})(Da), w = (function(t) {
  function e(n) {
    var r = t.call(this) || this;
    return r.commands = typeof n == "string" ? e.parse(n) : n, r;
  }
  return Ma(e, t), e.prototype.encode = function() {
    return e.encode(this.commands);
  }, e.prototype.getBounds = function() {
    var n = de.CALCULATE_BOUNDS();
    return this.transform(n), n;
  }, e.prototype.transform = function(n) {
    for (var r = [], s = 0, i = this.commands; s < i.length; s++) {
      var o = n(i[s]);
      Array.isArray(o) ? r.push.apply(r, o) : r.push(o);
    }
    return this.commands = r, this;
  }, e.encode = function(n) {
    return rp(n);
  }, e.parse = function(n) {
    var r = new ip(), s = [];
    return r.parse(n, s), r.finish(s), s;
  }, e.CLOSE_PATH = 1, e.MOVE_TO = 2, e.HORIZ_LINE_TO = 4, e.VERT_LINE_TO = 8, e.LINE_TO = 16, e.CURVE_TO = 32, e.SMOOTH_CURVE_TO = 64, e.QUAD_TO = 128, e.SMOOTH_QUAD_TO = 256, e.ARC = 512, e.LINE_COMMANDS = e.LINE_TO | e.HORIZ_LINE_TO | e.VERT_LINE_TO, e.DRAWING_COMMANDS = e.HORIZ_LINE_TO | e.VERT_LINE_TO | e.LINE_TO | e.CURVE_TO | e.SMOOTH_CURVE_TO | e.QUAD_TO | e.SMOOTH_QUAD_TO | e.ARC, e;
})(Da), op = ((Ue = {})[w.MOVE_TO] = 2, Ue[w.LINE_TO] = 2, Ue[w.HORIZ_LINE_TO] = 1, Ue[w.VERT_LINE_TO] = 1, Ue[w.CLOSE_PATH] = 0, Ue[w.QUAD_TO] = 4, Ue[w.SMOOTH_QUAD_TO] = 2, Ue[w.CURVE_TO] = 6, Ue[w.SMOOTH_CURVE_TO] = 4, Ue[w.ARC] = 7, Ue);
function Vt(t) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Vt = function(e) {
    return typeof e;
  } : Vt = function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Vt(t);
}
function ap(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
var cp = [512, 512, 456, 512, 328, 456, 335, 512, 405, 328, 271, 456, 388, 335, 292, 512, 454, 405, 364, 328, 298, 271, 496, 456, 420, 388, 360, 335, 312, 292, 273, 512, 482, 454, 428, 405, 383, 364, 345, 328, 312, 298, 284, 271, 259, 496, 475, 456, 437, 420, 404, 388, 374, 360, 347, 335, 323, 312, 302, 292, 282, 273, 265, 512, 497, 482, 468, 454, 441, 428, 417, 405, 394, 383, 373, 364, 354, 345, 337, 328, 320, 312, 305, 298, 291, 284, 278, 271, 265, 259, 507, 496, 485, 475, 465, 456, 446, 437, 428, 420, 412, 404, 396, 388, 381, 374, 367, 360, 354, 347, 341, 335, 329, 323, 318, 312, 307, 302, 297, 292, 287, 282, 278, 273, 269, 265, 261, 512, 505, 497, 489, 482, 475, 468, 461, 454, 447, 441, 435, 428, 422, 417, 411, 405, 399, 394, 389, 383, 378, 373, 368, 364, 359, 354, 350, 345, 341, 337, 332, 328, 324, 320, 316, 312, 309, 305, 301, 298, 294, 291, 287, 284, 281, 278, 274, 271, 268, 265, 262, 259, 257, 507, 501, 496, 491, 485, 480, 475, 470, 465, 460, 456, 451, 446, 442, 437, 433, 428, 424, 420, 416, 412, 408, 404, 400, 396, 392, 388, 385, 381, 377, 374, 370, 367, 363, 360, 357, 354, 350, 347, 344, 341, 338, 335, 332, 329, 326, 323, 320, 318, 315, 312, 310, 307, 304, 302, 299, 297, 294, 292, 289, 287, 285, 282, 280, 278, 275, 273, 271, 269, 267, 265, 263, 261, 259], up = [9, 11, 12, 13, 13, 14, 14, 15, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24];
function fp(t, e, n, r, s) {
  if (typeof t == "string" && (t = document.getElementById(t)), !t || Vt(t) !== "object" || !("getContext" in t))
    throw new TypeError("Expecting canvas with `getContext` method in processCanvasRGB(A) calls!");
  var i = t.getContext("2d");
  try {
    return i.getImageData(e, n, r, s);
  } catch (o) {
    throw new Error("unable to access image data: " + o);
  }
}
function Ap(t, e, n, r, s, i) {
  if (!(isNaN(i) || i < 1)) {
    i |= 0;
    var o = fp(t, e, n, r, s);
    o = hp(o, e, n, r, s, i), t.getContext("2d").putImageData(o, e, n);
  }
}
function hp(t, e, n, r, s, i) {
  for (var o = t.data, a = 2 * i + 1, u = r - 1, c = s - 1, f = i + 1, h = f * (f + 1) / 2, l = new qs(), d = l, g, y = 1; y < a; y++)
    d = d.next = new qs(), y === f && (g = d);
  d.next = l;
  for (var b = null, T = null, D = 0, N = 0, I = cp[i], $ = up[i], C = 0; C < s; C++) {
    d = l;
    for (var k = o[N], m = o[N + 1], p = o[N + 2], v = o[N + 3], O = 0; O < f; O++)
      d.r = k, d.g = m, d.b = p, d.a = v, d = d.next;
    for (var E = 0, P = 0, Z = 0, q = 0, J = f * k, z = f * m, F = f * p, A = f * v, L = h * k, x = h * m, U = h * p, S = h * v, H = 1; H < f; H++) {
      var B = N + ((u < H ? u : H) << 2), se = o[B], me = o[B + 1], V = o[B + 2], Y = o[B + 3], te = f - H;
      L += (d.r = se) * te, x += (d.g = me) * te, U += (d.b = V) * te, S += (d.a = Y) * te, E += se, P += me, Z += V, q += Y, d = d.next;
    }
    b = l, T = g;
    for (var M = 0; M < r; M++) {
      var ie = S * I >>> $;
      if (o[N + 3] = ie, ie !== 0) {
        var oe = 255 / ie;
        o[N] = (L * I >>> $) * oe, o[N + 1] = (x * I >>> $) * oe, o[N + 2] = (U * I >>> $) * oe;
      } else
        o[N] = o[N + 1] = o[N + 2] = 0;
      L -= J, x -= z, U -= F, S -= A, J -= b.r, z -= b.g, F -= b.b, A -= b.a;
      var W = M + i + 1;
      W = D + (W < u ? W : u) << 2, E += b.r = o[W], P += b.g = o[W + 1], Z += b.b = o[W + 2], q += b.a = o[W + 3], L += E, x += P, U += Z, S += q, b = b.next;
      var Q = T, K = Q.r, ke = Q.g, j = Q.b, ae = Q.a;
      J += K, z += ke, F += j, A += ae, E -= K, P -= ke, Z -= j, q -= ae, T = T.next, N += 4;
    }
    D += r;
  }
  for (var ve = 0; ve < r; ve++) {
    N = ve << 2;
    var Ee = o[N], ge = o[N + 1], Ne = o[N + 2], ee = o[N + 3], Oe = f * Ee, le = f * ge, ye = f * Ne, Se = f * ee, Ke = h * Ee, tt = h * ge, Pe = h * Ne, be = h * ee;
    d = l;
    for (var Je = 0; Je < f; Je++)
      d.r = Ee, d.g = ge, d.b = Ne, d.a = ee, d = d.next;
    for (var dt = r, an = 0, cn = 0, un = 0, fn = 0, St = 1; St <= i; St++) {
      N = dt + ve << 2;
      var zt = f - St;
      Ke += (d.r = Ee = o[N]) * zt, tt += (d.g = ge = o[N + 1]) * zt, Pe += (d.b = Ne = o[N + 2]) * zt, be += (d.a = ee = o[N + 3]) * zt, fn += Ee, an += ge, cn += Ne, un += ee, d = d.next, St < c && (dt += r);
    }
    N = ve, b = l, T = g;
    for (var hn = 0; hn < s; hn++) {
      var Te = N << 2;
      o[Te + 3] = ee = be * I >>> $, ee > 0 ? (ee = 255 / ee, o[Te] = (Ke * I >>> $) * ee, o[Te + 1] = (tt * I >>> $) * ee, o[Te + 2] = (Pe * I >>> $) * ee) : o[Te] = o[Te + 1] = o[Te + 2] = 0, Ke -= Oe, tt -= le, Pe -= ye, be -= Se, Oe -= b.r, le -= b.g, ye -= b.b, Se -= b.a, Te = ve + ((Te = hn + f) < c ? Te : c) * r << 2, Ke += fn += b.r = o[Te], tt += an += b.g = o[Te + 1], Pe += cn += b.b = o[Te + 2], be += un += b.a = o[Te + 3], b = b.next, Oe += Ee = T.r, le += ge = T.g, ye += Ne = T.b, Se += ee = T.a, fn -= Ee, an -= ge, cn -= Ne, un -= ee, T = T.next, N += r;
    }
  }
  return t;
}
var qs = (
  /**
   * Set properties.
   */
  function t() {
    ap(this, t), this.r = 0, this.g = 0, this.b = 0, this.a = 0, this.next = null;
  }
);
export {
  So as A,
  mp as B,
  Uo as C,
  rl as D,
  tl as E,
  gp as F,
  jn as G,
  dp as H,
  Kh as I,
  Mo as J,
  br as K,
  vr as L,
  nn as M,
  Wo as N,
  Ko as O,
  wp as P,
  Io as Q,
  Tp as R,
  Ao as S,
  Yt as T,
  Po as U,
  pp as V,
  re as Z,
  Nt as _,
  vp as a,
  kp as b,
  il as c,
  bp as d,
  w as e,
  Ep as f,
  rn as g,
  Jt as h,
  Lo as i,
  Co as j,
  jo as k,
  Yh as l,
  Qh as m,
  Oo as n,
  Xh as o,
  Ap as p,
  wr as q,
  Op as r,
  sl as s,
  kn as t,
  kr as u,
  nl as v,
  ia as w,
  Gh as x,
  el as y,
  _p as z
};
