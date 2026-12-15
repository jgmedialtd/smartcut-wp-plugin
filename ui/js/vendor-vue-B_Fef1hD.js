/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { c as ll, i as cl, g as fl, a as ul } from "./vendor-floating-ui-D9lzk19Y.js";
// @__NO_SIDE_EFFECTS__
function Ls(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const J = {}, Ct = [], Ke = () => {
}, ii = () => !1, Kn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), $s = (e) => e.startsWith("onUpdate:"), le = Object.assign, Vs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, al = Object.prototype.hasOwnProperty, Y = (e, t) => al.call(e, t), D = Array.isArray, Tt = (e) => ln(e) === "[object Map]", Un = (e) => ln(e) === "[object Set]", pr = (e) => ln(e) === "[object Date]", V = (e) => typeof e == "function", ie = (e) => typeof e == "string", Fe = (e) => typeof e == "symbol", q = (e) => e !== null && typeof e == "object", oi = (e) => (q(e) || V(e)) && V(e.then) && V(e.catch), li = Object.prototype.toString, ln = (e) => li.call(e), dl = (e) => ln(e).slice(8, -1), ci = (e) => ln(e) === "[object Object]", kn = (e) => ie(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Jt = /* @__PURE__ */ Ls(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Gn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, hl = /-\w/g, xe = Gn(
  (e) => e.replace(hl, (t) => t.slice(1).toUpperCase())
), pl = /\B([A-Z])/g, Ze = Gn(
  (e) => e.replace(pl, "-$1").toLowerCase()
), cn = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Tn = Gn(
  (e) => e ? `on${cn(e)}` : ""
), we = (e, t) => !Object.is(e, t), En = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, fi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, js = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, gl = (e) => {
  const t = ie(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let gr;
const Jn = () => gr || (gr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function qn(e) {
  if (D(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], r = ie(s) ? vl(s) : qn(s);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (ie(e) || q(e))
    return e;
}
const ml = /;(?![^(]*\))/g, _l = /:([^]+)/, yl = /\/\*[^]*?\*\//g;
function vl(e) {
  const t = {};
  return e.replace(yl, "").split(ml).forEach((n) => {
    if (n) {
      const s = n.split(_l);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function zn(e) {
  let t = "";
  if (ie(e))
    t = e;
  else if (D(e))
    for (let n = 0; n < e.length; n++) {
      const s = zn(e[n]);
      s && (t += s + " ");
    }
  else if (q(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const bl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", wl = /* @__PURE__ */ Ls(bl);
function ui(e) {
  return !!e || e === "";
}
function Sl(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = fn(e[s], t[s]);
  return n;
}
function fn(e, t) {
  if (e === t) return !0;
  let n = pr(e), s = pr(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = Fe(e), s = Fe(t), n || s)
    return e === t;
  if (n = D(e), s = D(t), n || s)
    return n && s ? Sl(e, t) : !1;
  if (n = q(e), s = q(t), n || s) {
    if (!n || !s)
      return !1;
    const r = Object.keys(e).length, i = Object.keys(t).length;
    if (r !== i)
      return !1;
    for (const o in e) {
      const l = e.hasOwnProperty(o), c = t.hasOwnProperty(o);
      if (l && !c || !l && c || !fn(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ai(e, t) {
  return e.findIndex((n) => fn(n, t));
}
const di = (e) => !!(e && e.__v_isRef === !0), hi = (e) => ie(e) ? e : e == null ? "" : D(e) || q(e) && (e.toString === li || !V(e.toString)) ? di(e) ? hi(e.value) : JSON.stringify(e, pi, 2) : String(e), pi = (e, t) => di(t) ? pi(e, t.value) : Tt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, r], i) => (n[cs(s, i) + " =>"] = r, n),
    {}
  )
} : Un(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => cs(n))
} : Fe(t) ? cs(t) : q(t) && !D(t) && !ci(t) ? String(t) : t, cs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Fe(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let he;
class Hs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = he, !t && he && (this.index = (he.scopes || (he.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = he;
      try {
        return he = this, t();
      } finally {
        he = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = he, he = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (he = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function xl(e) {
  return new Hs(e);
}
function un() {
  return he;
}
function Ws(e, t = !1) {
  he && he.cleanups.push(e);
}
let se;
const fs = /* @__PURE__ */ new WeakSet();
class Bs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, he && he.active && he.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, fs.has(this) && (fs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || mi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, mr(this), _i(this);
    const t = se, n = Oe;
    se = this, Oe = !0;
    try {
      return this.fn();
    } finally {
      yi(this), se = t, Oe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ks(t);
      this.deps = this.depsTail = void 0, mr(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? fs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    bs(this) && this.run();
  }
  get dirty() {
    return bs(this);
  }
}
let gi = 0, qt, zt;
function mi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = zt, zt = e;
    return;
  }
  e.next = qt, qt = e;
}
function Ks() {
  gi++;
}
function Us() {
  if (--gi > 0)
    return;
  if (zt) {
    let t = zt;
    for (zt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; qt; ) {
    let t = qt;
    for (qt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function _i(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function yi(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const r = s.prevDep;
    s.version === -1 ? (s === n && (n = r), ks(s), Cl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = r;
  }
  e.deps = t, e.depsTail = n;
}
function bs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (vi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function vi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === tn) || (e.globalVersion = tn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !bs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = se, s = Oe;
  se = e, Oe = !0;
  try {
    _i(e);
    const r = e.fn(e._value);
    (t.version === 0 || we(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    se = n, Oe = s, yi(e), e.flags &= -3;
  }
}
function ks(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: r } = e;
  if (s && (s.nextSub = r, e.prevSub = void 0), r && (r.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      ks(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Cl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Oe = !0;
const bi = [];
function Ye() {
  bi.push(Oe), Oe = !1;
}
function Qe() {
  const e = bi.pop();
  Oe = e === void 0 ? !0 : e;
}
function mr(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = se;
    se = void 0;
    try {
      t();
    } finally {
      se = n;
    }
  }
}
let tn = 0;
class Tl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Yn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!se || !Oe || se === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== se)
      n = this.activeLink = new Tl(se, this), se.deps ? (n.prevDep = se.depsTail, se.depsTail.nextDep = n, se.depsTail = n) : se.deps = se.depsTail = n, wi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = se.depsTail, n.nextDep = void 0, se.depsTail.nextDep = n, se.depsTail = n, se.deps === n && (se.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, tn++, this.notify(t);
  }
  notify(t) {
    Ks();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Us();
    }
  }
}
function wi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        wi(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Pn = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ Symbol(
  ""
), ws = /* @__PURE__ */ Symbol(
  ""
), nn = /* @__PURE__ */ Symbol(
  ""
);
function pe(e, t, n) {
  if (Oe && se) {
    let s = Pn.get(e);
    s || Pn.set(e, s = /* @__PURE__ */ new Map());
    let r = s.get(n);
    r || (s.set(n, r = new Yn()), r.map = s, r.key = n), r.track();
  }
}
function qe(e, t, n, s, r, i) {
  const o = Pn.get(e);
  if (!o) {
    tn++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (Ks(), t === "clear")
    o.forEach(l);
  else {
    const c = D(e), a = c && kn(n);
    if (c && n === "length") {
      const f = Number(s);
      o.forEach((h, m) => {
        (m === "length" || m === nn || !Fe(m) && m >= f) && l(h);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), a && l(o.get(nn)), t) {
        case "add":
          c ? a && l(o.get("length")) : (l(o.get(yt)), Tt(e) && l(o.get(ws)));
          break;
        case "delete":
          c || (l(o.get(yt)), Tt(e) && l(o.get(ws)));
          break;
        case "set":
          Tt(e) && l(o.get(yt));
          break;
      }
  }
  Us();
}
function El(e, t) {
  const n = Pn.get(e);
  return n && n.get(t);
}
function wt(e) {
  const t = /* @__PURE__ */ U(e);
  return t === e ? t : (pe(t, "iterate", nn), /* @__PURE__ */ Se(e) ? t : t.map(Ie));
}
function Qn(e) {
  return pe(e = /* @__PURE__ */ U(e), "iterate", nn), e;
}
function rt(e, t) {
  return /* @__PURE__ */ Ue(e) ? Rt(/* @__PURE__ */ lt(e) ? Ie(t) : t) : Ie(t);
}
const Al = {
  __proto__: null,
  [Symbol.iterator]() {
    return us(this, Symbol.iterator, (e) => rt(this, e));
  },
  concat(...e) {
    return wt(this).concat(
      ...e.map((t) => D(t) ? wt(t) : t)
    );
  },
  entries() {
    return us(this, "entries", (e) => (e[1] = rt(this, e[1]), e));
  },
  every(e, t) {
    return ke(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ke(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => rt(this, s)),
      arguments
    );
  },
  find(e, t) {
    return ke(
      this,
      "find",
      e,
      t,
      (n) => rt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return ke(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ke(
      this,
      "findLast",
      e,
      t,
      (n) => rt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return ke(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ke(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return as(this, "includes", e);
  },
  indexOf(...e) {
    return as(this, "indexOf", e);
  },
  join(e) {
    return wt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return as(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ke(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Bt(this, "pop");
  },
  push(...e) {
    return Bt(this, "push", e);
  },
  reduce(e, ...t) {
    return _r(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return _r(this, "reduceRight", e, t);
  },
  shift() {
    return Bt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ke(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Bt(this, "splice", e);
  },
  toReversed() {
    return wt(this).toReversed();
  },
  toSorted(e) {
    return wt(this).toSorted(e);
  },
  toSpliced(...e) {
    return wt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Bt(this, "unshift", e);
  },
  values() {
    return us(this, "values", (e) => rt(this, e));
  }
};
function us(e, t, n) {
  const s = Qn(e), r = s[t]();
  return s !== e && !/* @__PURE__ */ Se(e) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = n(i.value)), i;
  }), r;
}
const Ml = Array.prototype;
function ke(e, t, n, s, r, i) {
  const o = Qn(e), l = o !== e && !/* @__PURE__ */ Se(e), c = o[t];
  if (c !== Ml[t]) {
    const h = c.apply(e, i);
    return l ? Ie(h) : h;
  }
  let a = n;
  o !== e && (l ? a = function(h, m) {
    return n.call(this, rt(e, h), m, e);
  } : n.length > 2 && (a = function(h, m) {
    return n.call(this, h, m, e);
  }));
  const f = c.call(o, a, s);
  return l && r ? r(f) : f;
}
function _r(e, t, n, s) {
  const r = Qn(e);
  let i = n;
  return r !== e && (/* @__PURE__ */ Se(e) ? n.length > 3 && (i = function(o, l, c) {
    return n.call(this, o, l, c, e);
  }) : i = function(o, l, c) {
    return n.call(this, o, rt(e, l), c, e);
  }), r[t](i, ...s);
}
function as(e, t, n) {
  const s = /* @__PURE__ */ U(e);
  pe(s, "iterate", nn);
  const r = s[t](...n);
  return (r === -1 || r === !1) && /* @__PURE__ */ an(n[0]) ? (n[0] = /* @__PURE__ */ U(n[0]), s[t](...n)) : r;
}
function Bt(e, t, n = []) {
  Ye(), Ks();
  const s = (/* @__PURE__ */ U(e))[t].apply(e, n);
  return Us(), Qe(), s;
}
const Ol = /* @__PURE__ */ Ls("__proto__,__v_isRef,__isVue"), Si = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Fe)
);
function Pl(e) {
  Fe(e) || (e = String(e));
  const t = /* @__PURE__ */ U(this);
  return pe(t, "has", e), t.hasOwnProperty(e);
}
class xi {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return s === (r ? i ? Oi : Mi : i ? Ai : Ei).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = D(t);
    if (!r) {
      let c;
      if (o && (c = Al[n]))
        return c;
      if (n === "hasOwnProperty")
        return Pl;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ oe(t) ? t : s
    );
    if ((Fe(n) ? Si.has(n) : Ol(n)) || (r || pe(t, "get", n), i))
      return l;
    if (/* @__PURE__ */ oe(l)) {
      const c = o && kn(n) ? l : l.value;
      return r && q(c) ? /* @__PURE__ */ Pt(c) : c;
    }
    return q(l) ? r ? /* @__PURE__ */ Pt(l) : /* @__PURE__ */ Zn(l) : l;
  }
}
class Ci extends xi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, r) {
    let i = t[n];
    const o = D(t) && kn(n);
    if (!this._isShallow) {
      const a = /* @__PURE__ */ Ue(i);
      if (!/* @__PURE__ */ Se(s) && !/* @__PURE__ */ Ue(s) && (i = /* @__PURE__ */ U(i), s = /* @__PURE__ */ U(s)), !o && /* @__PURE__ */ oe(i) && !/* @__PURE__ */ oe(s))
        return a || (i.value = s), !0;
    }
    const l = o ? Number(n) < t.length : Y(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ oe(t) ? t : r
    );
    return t === /* @__PURE__ */ U(r) && (l ? we(s, i) && qe(t, "set", n, s) : qe(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = Y(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && s && qe(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Fe(n) || !Si.has(n)) && pe(t, "has", n), s;
  }
  ownKeys(t) {
    return pe(
      t,
      "iterate",
      D(t) ? "length" : yt
    ), Reflect.ownKeys(t);
  }
}
class Ti extends xi {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Rl = /* @__PURE__ */ new Ci(), Fl = /* @__PURE__ */ new Ti(), Il = /* @__PURE__ */ new Ci(!0), Dl = /* @__PURE__ */ new Ti(!0), Ss = (e) => e, yn = (e) => Reflect.getPrototypeOf(e);
function Nl(e, t, n) {
  return function(...s) {
    const r = this.__v_raw, i = /* @__PURE__ */ U(r), o = Tt(i), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, a = r[e](...s), f = n ? Ss : t ? Rt : Ie;
    return !t && pe(
      i,
      "iterate",
      c ? ws : yt
    ), le(
      // inheriting all iterator properties
      Object.create(a),
      {
        // iterator protocol
        next() {
          const { value: h, done: m } = a.next();
          return m ? { value: h, done: m } : {
            value: l ? [f(h[0]), f(h[1])] : f(h),
            done: m
          };
        }
      }
    );
  };
}
function vn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ll(e, t) {
  const n = {
    get(r) {
      const i = this.__v_raw, o = /* @__PURE__ */ U(i), l = /* @__PURE__ */ U(r);
      e || (we(r, l) && pe(o, "get", r), pe(o, "get", l));
      const { has: c } = yn(o), a = t ? Ss : e ? Rt : Ie;
      if (c.call(o, r))
        return a(i.get(r));
      if (c.call(o, l))
        return a(i.get(l));
      i !== o && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && pe(/* @__PURE__ */ U(r), "iterate", yt), r.size;
    },
    has(r) {
      const i = this.__v_raw, o = /* @__PURE__ */ U(i), l = /* @__PURE__ */ U(r);
      return e || (we(r, l) && pe(o, "has", r), pe(o, "has", l)), r === l ? i.has(r) : i.has(r) || i.has(l);
    },
    forEach(r, i) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ U(l), a = t ? Ss : e ? Rt : Ie;
      return !e && pe(c, "iterate", yt), l.forEach((f, h) => r.call(i, a(f), a(h), o));
    }
  };
  return le(
    n,
    e ? {
      add: vn("add"),
      set: vn("set"),
      delete: vn("delete"),
      clear: vn("clear")
    } : {
      add(r) {
        !t && !/* @__PURE__ */ Se(r) && !/* @__PURE__ */ Ue(r) && (r = /* @__PURE__ */ U(r));
        const i = /* @__PURE__ */ U(this);
        return yn(i).has.call(i, r) || (i.add(r), qe(i, "add", r, r)), this;
      },
      set(r, i) {
        !t && !/* @__PURE__ */ Se(i) && !/* @__PURE__ */ Ue(i) && (i = /* @__PURE__ */ U(i));
        const o = /* @__PURE__ */ U(this), { has: l, get: c } = yn(o);
        let a = l.call(o, r);
        a || (r = /* @__PURE__ */ U(r), a = l.call(o, r));
        const f = c.call(o, r);
        return o.set(r, i), a ? we(i, f) && qe(o, "set", r, i) : qe(o, "add", r, i), this;
      },
      delete(r) {
        const i = /* @__PURE__ */ U(this), { has: o, get: l } = yn(i);
        let c = o.call(i, r);
        c || (r = /* @__PURE__ */ U(r), c = o.call(i, r)), l && l.call(i, r);
        const a = i.delete(r);
        return c && qe(i, "delete", r, void 0), a;
      },
      clear() {
        const r = /* @__PURE__ */ U(this), i = r.size !== 0, o = r.clear();
        return i && qe(
          r,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = Nl(r, e, t);
  }), n;
}
function Xn(e, t) {
  const n = Ll(e, t);
  return (s, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? s : Reflect.get(
    Y(n, r) && r in s ? n : s,
    r,
    i
  );
}
const $l = {
  get: /* @__PURE__ */ Xn(!1, !1)
}, Vl = {
  get: /* @__PURE__ */ Xn(!1, !0)
}, jl = {
  get: /* @__PURE__ */ Xn(!0, !1)
}, Hl = {
  get: /* @__PURE__ */ Xn(!0, !0)
}, Ei = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), Oi = /* @__PURE__ */ new WeakMap();
function Wl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Bl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Wl(dl(e));
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  return /* @__PURE__ */ Ue(e) ? e : es(
    e,
    !1,
    Rl,
    $l,
    Ei
  );
}
// @__NO_SIDE_EFFECTS__
function Pi(e) {
  return es(
    e,
    !1,
    Il,
    Vl,
    Ai
  );
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return es(
    e,
    !0,
    Fl,
    jl,
    Mi
  );
}
// @__NO_SIDE_EFFECTS__
function pt(e) {
  return es(
    e,
    !0,
    Dl,
    Hl,
    Oi
  );
}
function es(e, t, n, s, r) {
  if (!q(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Bl(e);
  if (i === 0)
    return e;
  const o = r.get(e);
  if (o)
    return o;
  const l = new Proxy(
    e,
    i === 2 ? s : n
  );
  return r.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function lt(e) {
  return /* @__PURE__ */ Ue(e) ? /* @__PURE__ */ lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Se(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ U(t) : e;
}
function Ri(e) {
  return !Y(e, "__v_skip") && Object.isExtensible(e) && fi(e, "__v_skip", !0), e;
}
const Ie = (e) => q(e) ? /* @__PURE__ */ Zn(e) : e, Rt = (e) => q(e) ? /* @__PURE__ */ Pt(e) : e;
// @__NO_SIDE_EFFECTS__
function oe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Ae(e) {
  return Fi(e, !1);
}
// @__NO_SIDE_EFFECTS__
function vt(e) {
  return Fi(e, !0);
}
function Fi(e, t) {
  return /* @__PURE__ */ oe(e) ? e : new Kl(e, t);
}
class Kl {
  constructor(t, n) {
    this.dep = new Yn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ U(t), this._value = n ? t : Ie(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Se(t) || /* @__PURE__ */ Ue(t);
    t = s ? t : /* @__PURE__ */ U(t), we(t, n) && (this._rawValue = t, this._value = s ? t : Ie(t), this.dep.trigger());
  }
}
function Ul(e) {
  e.dep && e.dep.trigger();
}
function Lt(e) {
  return /* @__PURE__ */ oe(e) ? e.value : e;
}
function Pe(e) {
  return V(e) ? e() : Lt(e);
}
const kl = {
  get: (e, t, n) => t === "__v_raw" ? e : Lt(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const r = e[t];
    return /* @__PURE__ */ oe(r) && !/* @__PURE__ */ oe(n) ? (r.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gs(e) {
  return /* @__PURE__ */ lt(e) ? e : new Proxy(e, kl);
}
class Gl {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Yn(), { get: s, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = s, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Js(e) {
  return new Gl(e);
}
class Jl {
  constructor(t, n, s) {
    this._object = t, this._key = n, this._defaultValue = s, this.__v_isRef = !0, this._value = void 0, this._raw = /* @__PURE__ */ U(t);
    let r = !0, i = t;
    if (!D(t) || !kn(String(n)))
      do
        r = !/* @__PURE__ */ an(i) || /* @__PURE__ */ Se(i);
      while (r && (i = i.__v_raw));
    this._shallow = r;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = Lt(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ oe(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ oe(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return El(this._raw, this._key);
  }
}
class ql {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function Ii(e, t, n) {
  return /* @__PURE__ */ oe(e) ? e : V(e) ? new ql(e) : q(e) && arguments.length > 1 ? zl(e, t, n) : /* @__PURE__ */ Ae(e);
}
function zl(e, t, n) {
  return new Jl(e, t, n);
}
class Yl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Yn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = tn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    se !== this)
      return mi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return vi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Ql(e, t, n = !1) {
  let s, r;
  return V(e) ? s = e : (s = e.get, r = e.set), new Yl(s, r, n);
}
const bn = {}, Rn = /* @__PURE__ */ new WeakMap();
let gt;
function Di(e, t = !1, n = gt) {
  if (n) {
    let s = Rn.get(n);
    s || Rn.set(n, s = []), s.push(e);
  }
}
function Xl(e, t, n = J) {
  const { immediate: s, deep: r, once: i, scheduler: o, augmentJob: l, call: c } = n, a = (P) => r ? P : /* @__PURE__ */ Se(P) || r === !1 || r === 0 ? ze(P, 1) : ze(P);
  let f, h, m, g, S = !1, _ = !1;
  if (/* @__PURE__ */ oe(e) ? (h = () => e.value, S = /* @__PURE__ */ Se(e)) : /* @__PURE__ */ lt(e) ? (h = () => a(e), S = !0) : D(e) ? (_ = !0, S = e.some((P) => /* @__PURE__ */ lt(P) || /* @__PURE__ */ Se(P)), h = () => e.map((P) => {
    if (/* @__PURE__ */ oe(P))
      return P.value;
    if (/* @__PURE__ */ lt(P))
      return a(P);
    if (V(P))
      return c ? c(P, 2) : P();
  })) : V(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (m) {
      Ye();
      try {
        m();
      } finally {
        Qe();
      }
    }
    const P = gt;
    gt = f;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      gt = P;
    }
  } : h = Ke, t && r) {
    const P = h, W = r === !0 ? 1 / 0 : r;
    h = () => ze(P(), W);
  }
  const F = un(), O = () => {
    f.stop(), F && F.active && Vs(F.effects, f);
  };
  if (i && t) {
    const P = t;
    t = (...W) => {
      P(...W), O();
    };
  }
  let M = _ ? new Array(e.length).fill(bn) : bn;
  const R = (P) => {
    if (!(!(f.flags & 1) || !f.dirty && !P))
      if (t) {
        const W = f.run();
        if (r || S || (_ ? W.some((G, H) => we(G, M[H])) : we(W, M))) {
          m && m();
          const G = gt;
          gt = f;
          try {
            const H = [
              W,
              // pass undefined as the old value when it's changed for the first time
              M === bn ? void 0 : _ && M[0] === bn ? [] : M,
              g
            ];
            M = W, c ? c(t, 3, H) : (
              // @ts-expect-error
              t(...H)
            );
          } finally {
            gt = G;
          }
        }
      } else
        f.run();
  };
  return l && l(R), f = new Bs(h), f.scheduler = o ? () => o(R, !1) : R, g = (P) => Di(P, !1, f), m = f.onStop = () => {
    const P = Rn.get(f);
    if (P) {
      if (c)
        c(P, 4);
      else
        for (const W of P) W();
      Rn.delete(f);
    }
  }, t ? s ? R(!0) : M = f.run() : o ? o(R.bind(null, !0), !0) : f.run(), O.pause = f.pause.bind(f), O.resume = f.resume.bind(f), O.stop = O, O;
}
function ze(e, t = 1 / 0, n) {
  if (t <= 0 || !q(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ oe(e))
    ze(e.value, t, n);
  else if (D(e))
    for (let s = 0; s < e.length; s++)
      ze(e[s], t, n);
  else if (Un(e) || Tt(e))
    e.forEach((s) => {
      ze(s, t, n);
    });
  else if (ci(e)) {
    for (const s in e)
      ze(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ze(e[s], t, n);
  }
  return e;
}
function $t(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (r) {
    Vt(r, t, n);
  }
}
function Me(e, t, n, s) {
  if (V(e)) {
    const r = $t(e, t, n, s);
    return r && oi(r) && r.catch((i) => {
      Vt(i, t, n);
    }), r;
  }
  if (D(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(Me(e[i], t, n, s));
    return r;
  }
}
function Vt(e, t, n, s = !0) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || J;
  if (t) {
    let l = t.parent;
    const c = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const f = l.ec;
      if (f) {
        for (let h = 0; h < f.length; h++)
          if (f[h](e, c, a) === !1)
            return;
      }
      l = l.parent;
    }
    if (i) {
      Ye(), $t(i, null, 10, [
        e,
        c,
        a
      ]), Qe();
      return;
    }
  }
  Zl(e, n, r, s, o);
}
function Zl(e, t, n, s = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const _e = [];
let He = -1;
const Et = [];
let it = null, St = 0;
const Ni = /* @__PURE__ */ Promise.resolve();
let Fn = null;
function ts(e) {
  const t = Fn || Ni;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ec(e) {
  let t = He + 1, n = _e.length;
  for (; t < n; ) {
    const s = t + n >>> 1, r = _e[s], i = sn(r);
    i < e || i === e && r.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function qs(e) {
  if (!(e.flags & 1)) {
    const t = sn(e), n = _e[_e.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= sn(n) ? _e.push(e) : _e.splice(ec(t), 0, e), e.flags |= 1, Li();
  }
}
function Li() {
  Fn || (Fn = Ni.then(ji));
}
function $i(e) {
  D(e) ? Et.push(...e) : it && e.id === -1 ? it.splice(St + 1, 0, e) : e.flags & 1 || (Et.push(e), e.flags |= 1), Li();
}
function yr(e, t, n = He + 1) {
  for (; n < _e.length; n++) {
    const s = _e[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      _e.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Vi(e) {
  if (Et.length) {
    const t = [...new Set(Et)].sort(
      (n, s) => sn(n) - sn(s)
    );
    if (Et.length = 0, it) {
      it.push(...t);
      return;
    }
    for (it = t, St = 0; St < it.length; St++) {
      const n = it[St];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    it = null, St = 0;
  }
}
const sn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ji(e) {
  try {
    for (He = 0; He < _e.length; He++) {
      const t = _e[He];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), $t(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; He < _e.length; He++) {
      const t = _e[He];
      t && (t.flags &= -2);
    }
    He = -1, _e.length = 0, Vi(), Fn = null, (_e.length || Et.length) && ji();
  }
}
let ae = null, Hi = null;
function In(e) {
  const t = ae;
  return ae = e, Hi = e && e.type.__scopeId || null, t;
}
function Wi(e, t = ae, n) {
  if (!t || e._n)
    return e;
  const s = (...r) => {
    s._d && on(-1);
    const i = In(t);
    let o;
    try {
      o = e(...r);
    } finally {
      In(i), s._d && on(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function tc(e, t) {
  if (ae === null)
    return e;
  const n = os(ae), s = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [i, o, l, c = J] = t[r];
    i && (V(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && ze(o), s.push({
      dir: i,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function at(e, t, n, s) {
  const r = e.dirs, i = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    const l = r[o];
    i && (l.oldValue = i[o].value);
    let c = l.dir[s];
    c && (Ye(), Me(c, n, 8, [
      e.el,
      l,
      e,
      t
    ]), Qe());
  }
}
function Bi(e, t) {
  if (ue) {
    let n = ue.provides;
    const s = ue.parent && ue.parent.provides;
    s === n && (n = ue.provides = Object.create(s)), n[e] = t;
  }
}
function At(e, t, n = !1) {
  const s = tt();
  if (s || bt) {
    let r = bt ? bt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && V(t) ? t.call(s && s.proxy) : t;
  }
}
function zs() {
  return !!(tt() || bt);
}
const Ki = /* @__PURE__ */ Symbol.for("v-scx"), Ui = () => At(Ki);
function ki(e, t) {
  return ns(e, null, t);
}
function Gi(e, t) {
  return ns(
    e,
    null,
    { flush: "sync" }
  );
}
function Re(e, t, n) {
  return ns(e, t, n);
}
function ns(e, t, n = J) {
  const { immediate: s, deep: r, flush: i, once: o } = n, l = le({}, n), c = t && s || !t && i !== "post";
  let a;
  if (Dt) {
    if (i === "sync") {
      const g = Ui();
      a = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Ke, g.resume = Ke, g.pause = Ke, g;
    }
  }
  const f = ue;
  l.call = (g, S, _) => Me(g, f, S, _);
  let h = !1;
  i === "post" ? l.scheduler = (g) => {
    de(g, f && f.suspense);
  } : i !== "sync" && (h = !0, l.scheduler = (g, S) => {
    S ? g() : qs(g);
  }), l.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, f && (g.id = f.uid, g.i = f));
  };
  const m = Xl(e, t, l);
  return Dt && (a ? a.push(m) : c && m()), m;
}
function nc(e, t, n) {
  const s = this.proxy, r = ie(e) ? e.includes(".") ? Ji(s, e) : () => s[e] : e.bind(s, s);
  let i;
  V(t) ? i = t : (i = t.handler, n = t);
  const o = gn(this), l = ns(r, i.bind(s), n);
  return o(), l;
}
function Ji(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let r = 0; r < n.length && s; r++)
      s = s[n[r]];
    return s;
  };
}
const qi = /* @__PURE__ */ Symbol("_vte"), zi = (e) => e.__isTeleport, Yt = (e) => e && (e.disabled || e.disabled === ""), vr = (e) => e && (e.defer || e.defer === ""), br = (e) => typeof SVGElement < "u" && e instanceof SVGElement, wr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, xs = (e, t) => {
  const n = e && e.to;
  return ie(n) ? t ? t(n) : null : n;
}, Yi = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, s, r, i, o, l, c, a) {
    const {
      mc: f,
      pc: h,
      pbc: m,
      o: { insert: g, querySelector: S, createText: _, createComment: F }
    } = a, O = Yt(t.props);
    let { shapeFlag: M, children: R, dynamicChildren: P } = t;
    if (e == null) {
      const W = t.el = _(""), G = t.anchor = _("");
      g(W, n, s), g(G, n, s);
      const H = (I, B) => {
        M & 16 && f(
          R,
          I,
          B,
          r,
          i,
          o,
          l,
          c
        );
      }, k = () => {
        const I = t.target = xs(t.props, S), B = Cs(I, t, _, g);
        I && (o !== "svg" && br(I) ? o = "svg" : o !== "mathml" && wr(I) && (o = "mathml"), r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = /* @__PURE__ */ new Set())).add(I), O || (H(I, B), An(t, !1)));
      };
      O && (H(n, G), An(t, !0)), vr(t.props) ? (t.el.__isMounted = !1, de(() => {
        k(), delete t.el.__isMounted;
      }, i)) : k();
    } else {
      if (vr(t.props) && e.el.__isMounted === !1) {
        de(() => {
          Yi.process(
            e,
            t,
            n,
            s,
            r,
            i,
            o,
            l,
            c,
            a
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const W = t.anchor = e.anchor, G = t.target = e.target, H = t.targetAnchor = e.targetAnchor, k = Yt(e.props), I = k ? n : G, B = k ? W : H;
      if (o === "svg" || br(G) ? o = "svg" : (o === "mathml" || wr(G)) && (o = "mathml"), P ? (m(
        e.dynamicChildren,
        P,
        I,
        r,
        i,
        o,
        l
      ), or(e, t, !0)) : c || h(
        e,
        t,
        I,
        B,
        r,
        i,
        o,
        l,
        !1
      ), O)
        k ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : wn(
          t,
          n,
          W,
          a,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const X = t.target = xs(
          t.props,
          S
        );
        X && wn(
          t,
          X,
          null,
          a,
          0
        );
      } else k && wn(
        t,
        G,
        H,
        a,
        1
      );
      An(t, O);
    }
  },
  remove(e, t, n, { um: s, o: { remove: r } }, i) {
    const {
      shapeFlag: o,
      children: l,
      anchor: c,
      targetStart: a,
      targetAnchor: f,
      target: h,
      props: m
    } = e;
    if (h && (r(a), r(f)), i && r(c), o & 16) {
      const g = i || !Yt(m);
      for (let S = 0; S < l.length; S++) {
        const _ = l[S];
        s(
          _,
          t,
          n,
          g,
          !!_.dynamicChildren
        );
      }
    }
  },
  move: wn,
  hydrate: sc
};
function wn(e, t, n, { o: { insert: s }, m: r }, i = 2) {
  i === 0 && s(e.targetAnchor, t, n);
  const { el: o, anchor: l, shapeFlag: c, children: a, props: f } = e, h = i === 2;
  if (h && s(o, t, n), (!h || Yt(f)) && c & 16)
    for (let m = 0; m < a.length; m++)
      r(
        a[m],
        t,
        n,
        2
      );
  h && s(l, t, n);
}
function sc(e, t, n, s, r, i, {
  o: { nextSibling: o, parentNode: l, querySelector: c, insert: a, createText: f }
}, h) {
  function m(F, O) {
    let M = O;
    for (; M; ) {
      if (M && M.nodeType === 8) {
        if (M.data === "teleport start anchor")
          t.targetStart = M;
        else if (M.data === "teleport anchor") {
          t.targetAnchor = M, F._lpa = t.targetAnchor && o(t.targetAnchor);
          break;
        }
      }
      M = o(M);
    }
  }
  function g(F, O) {
    O.anchor = h(
      o(F),
      O,
      l(F),
      n,
      s,
      r,
      i
    );
  }
  const S = t.target = xs(
    t.props,
    c
  ), _ = Yt(t.props);
  if (S) {
    const F = S._lpa || S.firstChild;
    t.shapeFlag & 16 && (_ ? (g(e, t), m(S, F), t.targetAnchor || Cs(
      S,
      t,
      f,
      a,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      l(e) === S ? e : null
    )) : (t.anchor = o(e), m(S, F), t.targetAnchor || Cs(S, t, f, a), h(
      F && o(F),
      t,
      S,
      n,
      s,
      r,
      i
    ))), An(t, _);
  } else _ && t.shapeFlag & 16 && (g(e, t), t.targetStart = e, t.targetAnchor = o(e));
  return t.anchor && o(t.anchor);
}
const rc = Yi;
function An(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let s, r;
    for (t ? (s = e.el, r = e.anchor) : (s = e.targetStart, r = e.targetAnchor); s && s !== r; )
      s.nodeType === 1 && s.setAttribute("data-v-owner", n.uid), s = s.nextSibling;
    n.ut();
  }
}
function Cs(e, t, n, s, r = null) {
  const i = t.targetStart = n(""), o = t.targetAnchor = n("");
  return i[qi] = o, e && (s(i, e, r), s(o, e, r)), o;
}
const We = /* @__PURE__ */ Symbol("_leaveCb"), Kt = /* @__PURE__ */ Symbol("_enterCb");
function Ys() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return hn(() => {
    e.isMounted = !0;
  }), er(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ee = [Function, Array], Qs = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ee,
  onEnter: Ee,
  onAfterEnter: Ee,
  onEnterCancelled: Ee,
  // leave
  onBeforeLeave: Ee,
  onLeave: Ee,
  onAfterLeave: Ee,
  onLeaveCancelled: Ee,
  // appear
  onBeforeAppear: Ee,
  onAppear: Ee,
  onAfterAppear: Ee,
  onAppearCancelled: Ee
}, Qi = (e) => {
  const t = e.subTree;
  return t.component ? Qi(t.component) : t;
}, ic = {
  name: "BaseTransition",
  props: Qs,
  setup(e, { slots: t }) {
    const n = tt(), s = Ys();
    return () => {
      const r = t.default && ss(t.default(), !0);
      if (!r || !r.length)
        return;
      const i = Xi(r), o = /* @__PURE__ */ U(e), { mode: l } = o;
      if (s.isLeaving)
        return ds(i);
      const c = Sr(i);
      if (!c)
        return ds(i);
      let a = Ft(
        c,
        o,
        s,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (h) => a = h
      );
      c.type !== fe && ct(c, a);
      let f = n.subTree && Sr(n.subTree);
      if (f && f.type !== fe && !mt(f, c) && Qi(n).type !== fe) {
        let h = Ft(
          f,
          o,
          s,
          n
        );
        if (ct(f, h), l === "out-in" && c.type !== fe)
          return s.isLeaving = !0, h.afterLeave = () => {
            s.isLeaving = !1, n.job.flags & 8 || n.update(), delete h.afterLeave, f = void 0;
          }, ds(i);
        l === "in-out" && c.type !== fe ? h.delayLeave = (m, g, S) => {
          const _ = eo(
            s,
            f
          );
          _[String(f.key)] = f, m[We] = () => {
            g(), m[We] = void 0, delete a.delayedLeave, f = void 0;
          }, a.delayedLeave = () => {
            S(), delete a.delayedLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return i;
    };
  }
};
function Xi(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== fe) {
        t = n;
        break;
      }
  }
  return t;
}
const Zi = ic;
function eo(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Ft(e, t, n, s, r) {
  const {
    appear: i,
    mode: o,
    persisted: l = !1,
    onBeforeEnter: c,
    onEnter: a,
    onAfterEnter: f,
    onEnterCancelled: h,
    onBeforeLeave: m,
    onLeave: g,
    onAfterLeave: S,
    onLeaveCancelled: _,
    onBeforeAppear: F,
    onAppear: O,
    onAfterAppear: M,
    onAppearCancelled: R
  } = t, P = String(e.key), W = eo(n, e), G = (I, B) => {
    I && Me(
      I,
      s,
      9,
      B
    );
  }, H = (I, B) => {
    const X = B[1];
    G(I, B), D(I) ? I.every((A) => A.length <= 1) && X() : I.length <= 1 && X();
  }, k = {
    mode: o,
    persisted: l,
    beforeEnter(I) {
      let B = c;
      if (!n.isMounted)
        if (i)
          B = F || c;
        else
          return;
      I[We] && I[We](
        !0
        /* cancelled */
      );
      const X = W[P];
      X && mt(e, X) && X.el[We] && X.el[We](), G(B, [I]);
    },
    enter(I) {
      let B = a, X = f, A = h;
      if (!n.isMounted)
        if (i)
          B = O || a, X = M || f, A = R || h;
        else
          return;
      let ee = !1;
      I[Kt] = (Z) => {
        ee || (ee = !0, Z ? G(A, [I]) : G(X, [I]), k.delayedLeave && k.delayedLeave(), I[Kt] = void 0);
      };
      const L = I[Kt].bind(null, !1);
      B ? H(B, [I, L]) : L();
    },
    leave(I, B) {
      const X = String(e.key);
      if (I[Kt] && I[Kt](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return B();
      G(m, [I]);
      let A = !1;
      I[We] = (L) => {
        A || (A = !0, B(), L ? G(_, [I]) : G(S, [I]), I[We] = void 0, W[X] === e && delete W[X]);
      };
      const ee = I[We].bind(null, !1);
      W[X] = e, g ? H(g, [I, ee]) : ee();
    },
    clone(I) {
      const B = Ft(
        I,
        t,
        n,
        s,
        r
      );
      return r && r(B), B;
    }
  };
  return k;
}
function ds(e) {
  if (dn(e))
    return e = Xe(e), e.children = null, e;
}
function Sr(e) {
  if (!dn(e))
    return zi(e.type) && e.children ? Xi(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && V(n.default))
      return n.default();
  }
}
function ct(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ct(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ss(e, t = !1, n) {
  let s = [], r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const l = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === ye ? (o.patchFlag & 128 && r++, s = s.concat(
      ss(o.children, t, l)
    )) : (t || o.type !== fe) && s.push(l != null ? Xe(o, { key: l }) : o);
  }
  if (r > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
// @__NO_SIDE_EFFECTS__
function to(e, t) {
  return V(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    le({ name: e.name }, t, { setup: e })
  ) : e;
}
function Xs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function xr(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Dn = /* @__PURE__ */ new WeakMap();
function Qt(e, t, n, s, r = !1) {
  if (D(e)) {
    e.forEach(
      (_, F) => Qt(
        _,
        t && (D(t) ? t[F] : t),
        n,
        s,
        r
      )
    );
    return;
  }
  if (Mt(s) && !r) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Qt(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? os(s.component) : s.el, o = r ? null : i, { i: l, r: c } = e, a = t && t.r, f = l.refs === J ? l.refs = {} : l.refs, h = l.setupState, m = /* @__PURE__ */ U(h), g = h === J ? ii : (_) => xr(f, _) ? !1 : Y(m, _), S = (_, F) => !(F && xr(f, F));
  if (a != null && a !== c) {
    if (Cr(t), ie(a))
      f[a] = null, g(a) && (h[a] = null);
    else if (/* @__PURE__ */ oe(a)) {
      const _ = t;
      S(a, _.k) && (a.value = null), _.k && (f[_.k] = null);
    }
  }
  if (V(c))
    $t(c, l, 12, [o, f]);
  else {
    const _ = ie(c), F = /* @__PURE__ */ oe(c);
    if (_ || F) {
      const O = () => {
        if (e.f) {
          const M = _ ? g(c) ? h[c] : f[c] : S() || !e.k ? c.value : f[e.k];
          if (r)
            D(M) && Vs(M, i);
          else if (D(M))
            M.includes(i) || M.push(i);
          else if (_)
            f[c] = [i], g(c) && (h[c] = f[c]);
          else {
            const R = [i];
            S(c, e.k) && (c.value = R), e.k && (f[e.k] = R);
          }
        } else _ ? (f[c] = o, g(c) && (h[c] = o)) : F && (S(c, e.k) && (c.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const M = () => {
          O(), Dn.delete(e);
        };
        M.id = -1, Dn.set(e, M), de(M, n);
      } else
        Cr(e), O();
    }
  }
}
function Cr(e) {
  const t = Dn.get(e);
  t && (t.flags |= 8, Dn.delete(e));
}
const Tr = (e) => e.nodeType === 8;
Jn().requestIdleCallback;
Jn().cancelIdleCallback;
function oc(e, t) {
  if (Tr(e) && e.data === "[") {
    let n = 1, s = e.nextSibling;
    for (; s; ) {
      if (s.nodeType === 1) {
        if (t(s) === !1)
          break;
      } else if (Tr(s))
        if (s.data === "]") {
          if (--n === 0) break;
        } else s.data === "[" && n++;
      s = s.nextSibling;
    }
  } else
    t(e);
}
const Mt = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function lc(e) {
  V(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: s,
    delay: r = 200,
    hydrate: i,
    timeout: o,
    // undefined = never times out
    suspensible: l = !0,
    onError: c
  } = e;
  let a = null, f, h = 0;
  const m = () => (h++, a = null, g()), g = () => {
    let S;
    return a || (S = a = t().catch((_) => {
      if (_ = _ instanceof Error ? _ : new Error(String(_)), c)
        return new Promise((F, O) => {
          c(_, () => F(m()), () => O(_), h + 1);
        });
      throw _;
    }).then((_) => S !== a && a ? a : (_ && (_.__esModule || _[Symbol.toStringTag] === "Module") && (_ = _.default), f = _, _)));
  };
  return /* @__PURE__ */ to({
    name: "AsyncComponentWrapper",
    __asyncLoader: g,
    __asyncHydrate(S, _, F) {
      let O = !1;
      (_.bu || (_.bu = [])).push(() => O = !0);
      const M = () => {
        O || F();
      }, R = i ? () => {
        const P = i(
          M,
          (W) => oc(S, W)
        );
        P && (_.bum || (_.bum = [])).push(P);
      } : M;
      f ? R() : g().then(() => !_.isUnmounted && R());
    },
    get __asyncResolved() {
      return f;
    },
    setup() {
      const S = ue;
      if (Xs(S), f)
        return () => Sn(f, S);
      const _ = (R) => {
        a = null, Vt(
          R,
          S,
          13,
          !s
        );
      };
      if (l && S.suspense || Dt)
        return g().then((R) => () => Sn(R, S)).catch((R) => (_(R), () => s ? ce(s, {
          error: R
        }) : null));
      const F = /* @__PURE__ */ Ae(!1), O = /* @__PURE__ */ Ae(), M = /* @__PURE__ */ Ae(!!r);
      return r && setTimeout(() => {
        M.value = !1;
      }, r), o != null && setTimeout(() => {
        if (!F.value && !O.value) {
          const R = new Error(
            `Async component timed out after ${o}ms.`
          );
          _(R), O.value = R;
        }
      }, o), g().then(() => {
        F.value = !0, S.parent && dn(S.parent.vnode) && S.parent.update();
      }).catch((R) => {
        _(R), O.value = R;
      }), () => {
        if (F.value && f)
          return Sn(f, S);
        if (O.value && s)
          return ce(s, {
            error: O.value
          });
        if (n && !M.value)
          return Sn(
            n,
            S
          );
      };
    }
  });
}
function Sn(e, t) {
  const { ref: n, props: s, children: r, ce: i } = t.vnode, o = ce(e, s, r);
  return o.ref = n, o.ce = i, delete t.vnode.ce, o;
}
const dn = (e) => e.type.__isKeepAlive;
function no(e, t) {
  ro(e, "a", t);
}
function so(e, t) {
  ro(e, "da", t);
}
function ro(e, t, n = ue) {
  const s = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (rs(t, s, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      dn(r.parent.vnode) && cc(s, t, n, r), r = r.parent;
  }
}
function cc(e, t, n, s) {
  const r = rs(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  tr(() => {
    Vs(s[t], r);
  }, n);
}
function rs(e, t, n = ue, s = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      Ye();
      const l = gn(n), c = Me(t, n, e, o);
      return l(), Qe(), c;
    });
    return s ? r.unshift(i) : r.push(i), i;
  }
}
const et = (e) => (t, n = ue) => {
  (!Dt || e === "sp") && rs(e, (...s) => t(...s), n);
}, io = et("bm"), hn = et("m"), oo = et(
  "bu"
), Zs = et("u"), er = et(
  "bum"
), tr = et("um"), lo = et(
  "sp"
), co = et("rtg"), fo = et("rtc");
function uo(e, t = ue) {
  rs("ec", e, t);
}
const nr = "components", fc = "directives";
function uc(e, t) {
  return sr(nr, e, !0, t) || e;
}
const ao = /* @__PURE__ */ Symbol.for("v-ndc");
function ac(e) {
  return ie(e) ? sr(nr, e, !1) || e : e || ao;
}
function dc(e) {
  return sr(fc, e);
}
function sr(e, t, n = !0, s = !1) {
  const r = ae || ue;
  if (r) {
    const i = r.type;
    if (e === nr) {
      const l = Zc(
        i,
        !1
      );
      if (l && (l === t || l === xe(t) || l === cn(xe(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Er(r[e] || i[e], t) || // global registration
      Er(r.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Er(e, t) {
  return e && (e[t] || e[xe(t)] || e[cn(xe(t))]);
}
function hc(e, t, n, s) {
  let r;
  const i = n, o = D(e);
  if (o || ie(e)) {
    const l = o && /* @__PURE__ */ lt(e);
    let c = !1, a = !1;
    l && (c = !/* @__PURE__ */ Se(e), a = /* @__PURE__ */ Ue(e), e = Qn(e)), r = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      r[f] = t(
        c ? a ? Rt(Ie(e[f])) : Ie(e[f]) : e[f],
        f,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++)
      r[l] = t(l + 1, l, void 0, i);
  } else if (q(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (l, c) => t(l, c, void 0, i)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let c = 0, a = l.length; c < a; c++) {
        const f = l[c];
        r[c] = t(e[f], f, c, i);
      }
    }
  else
    r = [];
  return r;
}
function pc(e, t, n = {}, s, r) {
  if (ae.ce || ae.parent && Mt(ae.parent) && ae.parent.ce) {
    const a = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), $n(), Vn(
      ye,
      null,
      [ce("slot", n, s && s())],
      a ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), $n();
  const o = i && ho(i(n)), l = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, c = Vn(
    ye,
    {
      key: (l && !Fe(l) ? l : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && s ? "_fb" : "")
    },
    o || (s ? s() : []),
    o && e._ === 1 ? 64 : -2
  );
  return !r && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c;
}
function ho(e) {
  return e.some((t) => It(t) ? !(t.type === fe || t.type === ye && !ho(t.children)) : !0) ? e : null;
}
const Ts = (e) => e ? $o(e) ? os(e) : Ts(e.parent) : null, Xt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ le(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ts(e.parent),
    $root: (e) => Ts(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => go(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ts.bind(e.proxy)),
    $watch: (e) => nc.bind(e)
  })
), hs = (e, t) => e !== J && !e.__isScriptSetup && Y(e, t), gc = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: r, props: i, accessCache: o, type: l, appContext: c } = e;
    if (t[0] !== "$") {
      const m = o[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return s[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (hs(s, t))
          return o[t] = 1, s[t];
        if (r !== J && Y(r, t))
          return o[t] = 2, r[t];
        if (Y(i, t))
          return o[t] = 3, i[t];
        if (n !== J && Y(n, t))
          return o[t] = 4, n[t];
        Es && (o[t] = 0);
      }
    }
    const a = Xt[t];
    let f, h;
    if (a)
      return t === "$attrs" && pe(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== J && Y(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      h = c.config.globalProperties, Y(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: r, ctx: i } = e;
    return hs(r, t) ? (r[t] = n, !0) : s !== J && Y(s, t) ? (s[t] = n, !0) : Y(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: r, props: i, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== J && l[0] !== "$" && Y(e, l) || hs(t, l) || Y(i, l) || Y(s, l) || Y(Xt, l) || Y(r.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Y(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Nn(e) {
  return D(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function mc(e, t) {
  return !e || !t ? e || t : D(e) && D(t) ? e.concat(t) : le({}, Nn(e), Nn(t));
}
let Es = !0;
function _c(e) {
  const t = go(e), n = e.proxy, s = e.ctx;
  Es = !1, t.beforeCreate && Ar(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: o,
    watch: l,
    provide: c,
    inject: a,
    // lifecycle
    created: f,
    beforeMount: h,
    mounted: m,
    beforeUpdate: g,
    updated: S,
    activated: _,
    deactivated: F,
    beforeDestroy: O,
    beforeUnmount: M,
    destroyed: R,
    unmounted: P,
    render: W,
    renderTracked: G,
    renderTriggered: H,
    errorCaptured: k,
    serverPrefetch: I,
    // public API
    expose: B,
    inheritAttrs: X,
    // assets
    components: A,
    directives: ee,
    filters: L
  } = t;
  if (a && yc(a, s, null), o)
    for (const re in o) {
      const te = o[re];
      V(te) && (s[re] = te.bind(n));
    }
  if (r) {
    const re = r.call(n, n);
    q(re) && (e.data = /* @__PURE__ */ Zn(re));
  }
  if (Es = !0, i)
    for (const re in i) {
      const te = i[re], ft = V(te) ? te.bind(n, n) : V(te.get) ? te.get.bind(n, n) : Ke, mn = !V(te) && V(te.set) ? te.set.bind(n) : Ke, ut = me({
        get: ft,
        set: mn
      });
      Object.defineProperty(s, re, {
        enumerable: !0,
        configurable: !0,
        get: () => ut.value,
        set: (De) => ut.value = De
      });
    }
  if (l)
    for (const re in l)
      po(l[re], s, n, re);
  if (c) {
    const re = V(c) ? c.call(n) : c;
    Reflect.ownKeys(re).forEach((te) => {
      Bi(te, re[te]);
    });
  }
  f && Ar(f, e, "c");
  function z(re, te) {
    D(te) ? te.forEach((ft) => re(ft.bind(n))) : te && re(te.bind(n));
  }
  if (z(io, h), z(hn, m), z(oo, g), z(Zs, S), z(no, _), z(so, F), z(uo, k), z(fo, G), z(co, H), z(er, M), z(tr, P), z(lo, I), D(B))
    if (B.length) {
      const re = e.exposed || (e.exposed = {});
      B.forEach((te) => {
        Object.defineProperty(re, te, {
          get: () => n[te],
          set: (ft) => n[te] = ft,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  W && e.render === Ke && (e.render = W), X != null && (e.inheritAttrs = X), A && (e.components = A), ee && (e.directives = ee), I && Xs(e);
}
function yc(e, t, n = Ke) {
  D(e) && (e = As(e));
  for (const s in e) {
    const r = e[s];
    let i;
    q(r) ? "default" in r ? i = At(
      r.from || s,
      r.default,
      !0
    ) : i = At(r.from || s) : i = At(r), /* @__PURE__ */ oe(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Ar(e, t, n) {
  Me(
    D(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function po(e, t, n, s) {
  let r = s.includes(".") ? Ji(n, s) : () => n[s];
  if (ie(e)) {
    const i = t[e];
    V(i) && Re(r, i);
  } else if (V(e))
    Re(r, e.bind(n));
  else if (q(e))
    if (D(e))
      e.forEach((i) => po(i, t, n, s));
    else {
      const i = V(e.handler) ? e.handler.bind(n) : t[e.handler];
      V(i) && Re(r, i, e);
    }
}
function go(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = i.get(t);
  let c;
  return l ? c = l : !r.length && !n && !s ? c = t : (c = {}, r.length && r.forEach(
    (a) => Ln(c, a, o, !0)
  ), Ln(c, t, o)), q(t) && i.set(t, c), c;
}
function Ln(e, t, n, s = !1) {
  const { mixins: r, extends: i } = t;
  i && Ln(e, i, n, !0), r && r.forEach(
    (o) => Ln(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = vc[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const vc = {
  data: Mr,
  props: Or,
  emits: Or,
  // objects
  methods: Gt,
  computed: Gt,
  // lifecycle
  beforeCreate: ge,
  created: ge,
  beforeMount: ge,
  mounted: ge,
  beforeUpdate: ge,
  updated: ge,
  beforeDestroy: ge,
  beforeUnmount: ge,
  destroyed: ge,
  unmounted: ge,
  activated: ge,
  deactivated: ge,
  errorCaptured: ge,
  serverPrefetch: ge,
  // assets
  components: Gt,
  directives: Gt,
  // watch
  watch: wc,
  // provide / inject
  provide: Mr,
  inject: bc
};
function Mr(e, t) {
  return t ? e ? function() {
    return le(
      V(e) ? e.call(this, this) : e,
      V(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function bc(e, t) {
  return Gt(As(e), As(t));
}
function As(e) {
  if (D(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function ge(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Gt(e, t) {
  return e ? le(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Or(e, t) {
  return e ? D(e) && D(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : le(
    /* @__PURE__ */ Object.create(null),
    Nn(e),
    Nn(t ?? {})
  ) : t;
}
function wc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = le(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = ge(e[s], t[s]);
  return n;
}
function mo() {
  return {
    app: null,
    config: {
      isNativeTag: ii,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Sc = 0;
function xc(e, t) {
  return function(s, r = null) {
    V(s) || (s = le({}, s)), r != null && !q(r) && (r = null);
    const i = mo(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const a = i.app = {
      _uid: Sc++,
      _component: s,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Ho,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...h) {
        return o.has(f) || (f && V(f.install) ? (o.add(f), f.install(a, ...h)) : V(f) && (o.add(f), f(a, ...h))), a;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), a;
      },
      component(f, h) {
        return h ? (i.components[f] = h, a) : i.components[f];
      },
      directive(f, h) {
        return h ? (i.directives[f] = h, a) : i.directives[f];
      },
      mount(f, h, m) {
        if (!c) {
          const g = a._ceVNode || ce(s, r);
          return g.appContext = i, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(g, f, m), c = !0, a._container = f, f.__vue_app__ = a, os(g.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        c && (Me(
          l,
          a._instance,
          16
        ), e(null, a._container), delete a._container.__vue_app__);
      },
      provide(f, h) {
        return i.provides[f] = h, a;
      },
      runWithContext(f) {
        const h = bt;
        bt = a;
        try {
          return f();
        } finally {
          bt = h;
        }
      }
    };
    return a;
  };
}
let bt = null;
function Cc(e, t, n = J) {
  const s = tt(), r = xe(t), i = Ze(t), o = _o(e, r), l = Js((c, a) => {
    let f, h = J, m;
    return Gi(() => {
      const g = e[r];
      we(f, g) && (f = g, a());
    }), {
      get() {
        return c(), n.get ? n.get(f) : f;
      },
      set(g) {
        const S = n.set ? n.set(g) : g;
        if (!we(S, f) && !(h !== J && we(g, h)))
          return;
        const _ = s.vnode.props;
        _ && // check if parent has passed v-model
        (t in _ || r in _ || i in _) && (`onUpdate:${t}` in _ || `onUpdate:${r}` in _ || `onUpdate:${i}` in _) || (f = g, a()), s.emit(`update:${t}`, S), we(g, S) && we(g, h) && !we(S, m) && a(), h = g, m = S;
      }
    };
  });
  return l[Symbol.iterator] = () => {
    let c = 0;
    return {
      next() {
        return c < 2 ? { value: c++ ? o || J : l, done: !1 } : { done: !0 };
      }
    };
  }, l;
}
const _o = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xe(t)}Modifiers`] || e[`${Ze(t)}Modifiers`];
function Tc(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || J;
  let r = n;
  const i = t.startsWith("update:"), o = i && _o(s, t.slice(7));
  o && (o.trim && (r = n.map((f) => ie(f) ? f.trim() : f)), o.number && (r = n.map(js)));
  let l, c = s[l = Tn(t)] || // also try camelCase event handler (#2249)
  s[l = Tn(xe(t))];
  !c && i && (c = s[l = Tn(Ze(t))]), c && Me(
    c,
    e,
    6,
    r
  );
  const a = s[l + "Once"];
  if (a) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Me(
      a,
      e,
      6,
      r
    );
  }
}
const Ec = /* @__PURE__ */ new WeakMap();
function yo(e, t, n = !1) {
  const s = n ? Ec : t.emitsCache, r = s.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let o = {}, l = !1;
  if (!V(e)) {
    const c = (a) => {
      const f = yo(a, t, !0);
      f && (l = !0, le(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !l ? (q(e) && s.set(e, null), null) : (D(i) ? i.forEach((c) => o[c] = null) : le(o, i), q(e) && s.set(e, o), o);
}
function is(e, t) {
  return !e || !Kn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Y(e, t[0].toLowerCase() + t.slice(1)) || Y(e, Ze(t)) || Y(e, t));
}
function Pr(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: r,
    propsOptions: [i],
    slots: o,
    attrs: l,
    emit: c,
    render: a,
    renderCache: f,
    props: h,
    data: m,
    setupState: g,
    ctx: S,
    inheritAttrs: _
  } = e, F = In(e);
  let O, M;
  try {
    if (n.shapeFlag & 4) {
      const P = r || s, W = P;
      O = Be(
        a.call(
          W,
          P,
          f,
          h,
          g,
          m,
          S
        )
      ), M = l;
    } else {
      const P = t;
      O = Be(
        P.length > 1 ? P(
          h,
          { attrs: l, slots: o, emit: c }
        ) : P(
          h,
          null
        )
      ), M = t.props ? l : Ac(l);
    }
  } catch (P) {
    en.length = 0, Vt(P, e, 1), O = ce(fe);
  }
  let R = O;
  if (M && _ !== !1) {
    const P = Object.keys(M), { shapeFlag: W } = R;
    P.length && W & 7 && (i && P.some($s) && (M = Mc(
      M,
      i
    )), R = Xe(R, M, !1, !0));
  }
  return n.dirs && (R = Xe(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(n.dirs) : n.dirs), n.transition && ct(R, n.transition), O = R, In(F), O;
}
const Ac = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Kn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Mc = (e, t) => {
  const n = {};
  for (const s in e)
    (!$s(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Oc(e, t, n) {
  const { props: s, children: r, component: i } = e, { props: o, children: l, patchFlag: c } = t, a = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return s ? Rr(s, o, a) : !!o;
    if (c & 8) {
      const f = t.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        const m = f[h];
        if (vo(o, s, m) && !is(a, m))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? Rr(s, o, a) : !0 : !!o;
  return !1;
}
function Rr(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < s.length; r++) {
    const i = s[r];
    if (vo(t, e, i) && !is(n, i))
      return !0;
  }
  return !1;
}
function vo(e, t, n) {
  const s = e[n], r = t[n];
  return n === "style" && q(s) && q(r) ? !fn(s, r) : s !== r;
}
function Pc({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const bo = {}, wo = () => Object.create(bo), So = (e) => Object.getPrototypeOf(e) === bo;
function Rc(e, t, n, s = !1) {
  const r = {}, i = wo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), xo(e, t, r, i);
  for (const o in e.propsOptions[0])
    o in r || (r[o] = void 0);
  n ? e.props = s ? r : /* @__PURE__ */ Pi(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function Fc(e, t, n, s) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ U(r), [c] = e.propsOptions;
  let a = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        let m = f[h];
        if (is(e.emitsOptions, m))
          continue;
        const g = t[m];
        if (c)
          if (Y(i, m))
            g !== i[m] && (i[m] = g, a = !0);
          else {
            const S = xe(m);
            r[S] = Ms(
              c,
              l,
              S,
              g,
              e,
              !1
            );
          }
        else
          g !== i[m] && (i[m] = g, a = !0);
      }
    }
  } else {
    xo(e, t, r, i) && (a = !0);
    let f;
    for (const h in l)
      (!t || // for camelCase
      !Y(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ze(h)) === h || !Y(t, f))) && (c ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[f] !== void 0) && (r[h] = Ms(
        c,
        l,
        h,
        void 0,
        e,
        !0
      )) : delete r[h]);
    if (i !== l)
      for (const h in i)
        (!t || !Y(t, h)) && (delete i[h], a = !0);
  }
  a && qe(e.attrs, "set", "");
}
function xo(e, t, n, s) {
  const [r, i] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (Jt(c))
        continue;
      const a = t[c];
      let f;
      r && Y(r, f = xe(c)) ? !i || !i.includes(f) ? n[f] = a : (l || (l = {}))[f] = a : is(e.emitsOptions, c) || (!(c in s) || a !== s[c]) && (s[c] = a, o = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ U(n), a = l || J;
    for (let f = 0; f < i.length; f++) {
      const h = i[f];
      n[h] = Ms(
        r,
        c,
        h,
        a[h],
        e,
        !Y(a, h)
      );
    }
  }
  return o;
}
function Ms(e, t, n, s, r, i) {
  const o = e[n];
  if (o != null) {
    const l = Y(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && V(c)) {
        const { propsDefaults: a } = r;
        if (n in a)
          s = a[n];
        else {
          const f = gn(r);
          s = a[n] = c.call(
            null,
            t
          ), f();
        }
      } else
        s = c;
      r.ce && r.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !l ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ze(n)) && (s = !0));
  }
  return s;
}
const Ic = /* @__PURE__ */ new WeakMap();
function Co(e, t, n = !1) {
  const s = n ? Ic : t.propsCache, r = s.get(e);
  if (r)
    return r;
  const i = e.props, o = {}, l = [];
  let c = !1;
  if (!V(e)) {
    const f = (h) => {
      c = !0;
      const [m, g] = Co(h, t, !0);
      le(o, m), g && l.push(...g);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !c)
    return q(e) && s.set(e, Ct), Ct;
  if (D(i))
    for (let f = 0; f < i.length; f++) {
      const h = xe(i[f]);
      Fr(h) && (o[h] = J);
    }
  else if (i)
    for (const f in i) {
      const h = xe(f);
      if (Fr(h)) {
        const m = i[f], g = o[h] = D(m) || V(m) ? { type: m } : le({}, m), S = g.type;
        let _ = !1, F = !0;
        if (D(S))
          for (let O = 0; O < S.length; ++O) {
            const M = S[O], R = V(M) && M.name;
            if (R === "Boolean") {
              _ = !0;
              break;
            } else R === "String" && (F = !1);
          }
        else
          _ = V(S) && S.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = _, g[
          1
          /* shouldCastTrue */
        ] = F, (_ || Y(g, "default")) && l.push(h);
      }
    }
  const a = [o, l];
  return q(e) && s.set(e, a), a;
}
function Fr(e) {
  return e[0] !== "$" && !Jt(e);
}
const rr = (e) => e === "_" || e === "_ctx" || e === "$stable", ir = (e) => D(e) ? e.map(Be) : [Be(e)], Dc = (e, t, n) => {
  if (t._n)
    return t;
  const s = Wi((...r) => ir(t(...r)), n);
  return s._c = !1, s;
}, To = (e, t, n) => {
  const s = e._ctx;
  for (const r in e) {
    if (rr(r)) continue;
    const i = e[r];
    if (V(i))
      t[r] = Dc(r, i, s);
    else if (i != null) {
      const o = ir(i);
      t[r] = () => o;
    }
  }
}, Eo = (e, t) => {
  const n = ir(t);
  e.slots.default = () => n;
}, Ao = (e, t, n) => {
  for (const s in t)
    (n || !rr(s)) && (e[s] = t[s]);
}, Nc = (e, t, n) => {
  const s = e.slots = wo();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Ao(s, t, n), n && fi(s, "_", r, !0)) : To(t, s);
  } else t && Eo(e, t);
}, Lc = (e, t, n) => {
  const { vnode: s, slots: r } = e;
  let i = !0, o = J;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? i = !1 : Ao(r, t, n) : (i = !t.$stable, To(t, r)), o = t;
  } else t && (Eo(e, t), o = { default: 1 });
  if (i)
    for (const l in r)
      !rr(l) && o[l] == null && delete r[l];
}, de = Hc;
function Mo(e) {
  return $c(e);
}
function $c(e, t) {
  const n = Jn();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: r,
    patchProp: i,
    createElement: o,
    createText: l,
    createComment: c,
    setText: a,
    setElementText: f,
    parentNode: h,
    nextSibling: m,
    setScopeId: g = Ke,
    insertStaticContent: S
  } = e, _ = (u, d, p, w = null, y = null, v = null, T = void 0, C = null, x = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !mt(u, d) && (w = _n(u), De(u, y, v, !0), u = null), d.patchFlag === -2 && (x = !1, d.dynamicChildren = null);
    const { type: b, ref: $, shapeFlag: E } = d;
    switch (b) {
      case pn:
        F(u, d, p, w);
        break;
      case fe:
        O(u, d, p, w);
        break;
      case Zt:
        u == null && M(d, p, w, T);
        break;
      case ye:
        A(
          u,
          d,
          p,
          w,
          y,
          v,
          T,
          C,
          x
        );
        break;
      default:
        E & 1 ? W(
          u,
          d,
          p,
          w,
          y,
          v,
          T,
          C,
          x
        ) : E & 6 ? ee(
          u,
          d,
          p,
          w,
          y,
          v,
          T,
          C,
          x
        ) : (E & 64 || E & 128) && b.process(
          u,
          d,
          p,
          w,
          y,
          v,
          T,
          C,
          x,
          Ht
        );
    }
    $ != null && y ? Qt($, u && u.ref, v, d || u, !d) : $ == null && u && u.ref != null && Qt(u.ref, null, v, u, !0);
  }, F = (u, d, p, w) => {
    if (u == null)
      s(
        d.el = l(d.children),
        p,
        w
      );
    else {
      const y = d.el = u.el;
      d.children !== u.children && a(y, d.children);
    }
  }, O = (u, d, p, w) => {
    u == null ? s(
      d.el = c(d.children || ""),
      p,
      w
    ) : d.el = u.el;
  }, M = (u, d, p, w) => {
    [u.el, u.anchor] = S(
      u.children,
      d,
      p,
      w,
      u.el,
      u.anchor
    );
  }, R = ({ el: u, anchor: d }, p, w) => {
    let y;
    for (; u && u !== d; )
      y = m(u), s(u, p, w), u = y;
    s(d, p, w);
  }, P = ({ el: u, anchor: d }) => {
    let p;
    for (; u && u !== d; )
      p = m(u), r(u), u = p;
    r(d);
  }, W = (u, d, p, w, y, v, T, C, x) => {
    if (d.type === "svg" ? T = "svg" : d.type === "math" && (T = "mathml"), u == null)
      G(
        d,
        p,
        w,
        y,
        v,
        T,
        C,
        x
      );
    else {
      const b = u.el && u.el._isVueCE ? u.el : null;
      try {
        b && b._beginPatch(), I(
          u,
          d,
          y,
          v,
          T,
          C,
          x
        );
      } finally {
        b && b._endPatch();
      }
    }
  }, G = (u, d, p, w, y, v, T, C) => {
    let x, b;
    const { props: $, shapeFlag: E, transition: N, dirs: j } = u;
    if (x = u.el = o(
      u.type,
      v,
      $ && $.is,
      $
    ), E & 8 ? f(x, u.children) : E & 16 && k(
      u.children,
      x,
      null,
      w,
      y,
      ps(u, v),
      T,
      C
    ), j && at(u, null, w, "created"), H(x, u, u.scopeId, T, w), $) {
      for (const ne in $)
        ne !== "value" && !Jt(ne) && i(x, ne, null, $[ne], v, w);
      "value" in $ && i(x, "value", null, $.value, v), (b = $.onVnodeBeforeMount) && Ve(b, w, u);
    }
    j && at(u, null, w, "beforeMount");
    const K = Vc(y, N);
    K && N.beforeEnter(x), s(x, d, p), ((b = $ && $.onVnodeMounted) || K || j) && de(() => {
      b && Ve(b, w, u), K && N.enter(x), j && at(u, null, w, "mounted");
    }, y);
  }, H = (u, d, p, w, y) => {
    if (p && g(u, p), w)
      for (let v = 0; v < w.length; v++)
        g(u, w[v]);
    if (y) {
      let v = y.subTree;
      if (d === v || Ro(v.type) && (v.ssContent === d || v.ssFallback === d)) {
        const T = y.vnode;
        H(
          u,
          T,
          T.scopeId,
          T.slotScopeIds,
          y.parent
        );
      }
    }
  }, k = (u, d, p, w, y, v, T, C, x = 0) => {
    for (let b = x; b < u.length; b++) {
      const $ = u[b] = C ? Je(u[b]) : Be(u[b]);
      _(
        null,
        $,
        d,
        p,
        w,
        y,
        v,
        T,
        C
      );
    }
  }, I = (u, d, p, w, y, v, T) => {
    const C = d.el = u.el;
    let { patchFlag: x, dynamicChildren: b, dirs: $ } = d;
    x |= u.patchFlag & 16;
    const E = u.props || J, N = d.props || J;
    let j;
    if (p && dt(p, !1), (j = N.onVnodeBeforeUpdate) && Ve(j, p, d, u), $ && at(d, u, p, "beforeUpdate"), p && dt(p, !0), (E.innerHTML && N.innerHTML == null || E.textContent && N.textContent == null) && f(C, ""), b ? B(
      u.dynamicChildren,
      b,
      C,
      p,
      w,
      ps(d, y),
      v
    ) : T || te(
      u,
      d,
      C,
      null,
      p,
      w,
      ps(d, y),
      v,
      !1
    ), x > 0) {
      if (x & 16)
        X(C, E, N, p, y);
      else if (x & 2 && E.class !== N.class && i(C, "class", null, N.class, y), x & 4 && i(C, "style", E.style, N.style, y), x & 8) {
        const K = d.dynamicProps;
        for (let ne = 0; ne < K.length; ne++) {
          const Q = K[ne], ve = E[Q], be = N[Q];
          (be !== ve || Q === "value") && i(C, Q, ve, be, y, p);
        }
      }
      x & 1 && u.children !== d.children && f(C, d.children);
    } else !T && b == null && X(C, E, N, p, y);
    ((j = N.onVnodeUpdated) || $) && de(() => {
      j && Ve(j, p, d, u), $ && at(d, u, p, "updated");
    }, w);
  }, B = (u, d, p, w, y, v, T) => {
    for (let C = 0; C < d.length; C++) {
      const x = u[C], b = d[C], $ = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        x.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === ye || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !mt(x, b) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? h(x.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      _(
        x,
        b,
        $,
        null,
        w,
        y,
        v,
        T,
        !0
      );
    }
  }, X = (u, d, p, w, y) => {
    if (d !== p) {
      if (d !== J)
        for (const v in d)
          !Jt(v) && !(v in p) && i(
            u,
            v,
            d[v],
            null,
            y,
            w
          );
      for (const v in p) {
        if (Jt(v)) continue;
        const T = p[v], C = d[v];
        T !== C && v !== "value" && i(u, v, C, T, y, w);
      }
      "value" in p && i(u, "value", d.value, p.value, y);
    }
  }, A = (u, d, p, w, y, v, T, C, x) => {
    const b = d.el = u ? u.el : l(""), $ = d.anchor = u ? u.anchor : l("");
    let { patchFlag: E, dynamicChildren: N, slotScopeIds: j } = d;
    j && (C = C ? C.concat(j) : j), u == null ? (s(b, p, w), s($, p, w), k(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      p,
      $,
      y,
      v,
      T,
      C,
      x
    )) : E > 0 && E & 64 && N && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === N.length ? (B(
      u.dynamicChildren,
      N,
      p,
      y,
      v,
      T,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || y && d === y.subTree) && or(
      u,
      d,
      !0
      /* shallow */
    )) : te(
      u,
      d,
      p,
      $,
      y,
      v,
      T,
      C,
      x
    );
  }, ee = (u, d, p, w, y, v, T, C, x) => {
    d.slotScopeIds = C, u == null ? d.shapeFlag & 512 ? y.ctx.activate(
      d,
      p,
      w,
      T,
      x
    ) : L(
      d,
      p,
      w,
      y,
      v,
      T,
      x
    ) : Z(u, d, x);
  }, L = (u, d, p, w, y, v, T) => {
    const C = u.component = qc(
      u,
      w,
      y
    );
    if (dn(u) && (C.ctx.renderer = Ht), zc(C, !1, T), C.asyncDep) {
      if (y && y.registerDep(C, z, T), !u.el) {
        const x = C.subTree = ce(fe);
        O(null, x, d, p), u.placeholder = x.el;
      }
    } else
      z(
        C,
        u,
        d,
        p,
        y,
        v,
        T
      );
  }, Z = (u, d, p) => {
    const w = d.component = u.component;
    if (Oc(u, d, p))
      if (w.asyncDep && !w.asyncResolved) {
        re(w, d, p);
        return;
      } else
        w.next = d, w.update();
    else
      d.el = u.el, w.vnode = d;
  }, z = (u, d, p, w, y, v, T) => {
    const C = () => {
      if (u.isMounted) {
        let { next: E, bu: N, u: j, parent: K, vnode: ne } = u;
        {
          const Le = Oo(u);
          if (Le) {
            E && (E.el = ne.el, re(u, E, T)), Le.asyncDep.then(() => {
              de(() => {
                u.isUnmounted || b();
              }, y);
            });
            return;
          }
        }
        let Q = E, ve;
        dt(u, !1), E ? (E.el = ne.el, re(u, E, T)) : E = ne, N && En(N), (ve = E.props && E.props.onVnodeBeforeUpdate) && Ve(ve, K, E, ne), dt(u, !0);
        const be = Pr(u), Ne = u.subTree;
        u.subTree = be, _(
          Ne,
          be,
          // parent may have changed if it's in a teleport
          h(Ne.el),
          // anchor may have changed if it's in a fragment
          _n(Ne),
          u,
          y,
          v
        ), E.el = be.el, Q === null && Pc(u, be.el), j && de(j, y), (ve = E.props && E.props.onVnodeUpdated) && de(
          () => Ve(ve, K, E, ne),
          y
        );
      } else {
        let E;
        const { el: N, props: j } = d, { bm: K, m: ne, parent: Q, root: ve, type: be } = u, Ne = Mt(d);
        dt(u, !1), K && En(K), !Ne && (E = j && j.onVnodeBeforeMount) && Ve(E, Q, d), dt(u, !0);
        {
          ve.ce && ve.ce._hasShadowRoot() && ve.ce._injectChildStyle(be);
          const Le = u.subTree = Pr(u);
          _(
            null,
            Le,
            p,
            w,
            u,
            y,
            v
          ), d.el = Le.el;
        }
        if (ne && de(ne, y), !Ne && (E = j && j.onVnodeMounted)) {
          const Le = d;
          de(
            () => Ve(E, Q, Le),
            y
          );
        }
        (d.shapeFlag & 256 || Q && Mt(Q.vnode) && Q.vnode.shapeFlag & 256) && u.a && de(u.a, y), u.isMounted = !0, d = p = w = null;
      }
    };
    u.scope.on();
    const x = u.effect = new Bs(C);
    u.scope.off();
    const b = u.update = x.run.bind(x), $ = u.job = x.runIfDirty.bind(x);
    $.i = u, $.id = u.uid, x.scheduler = () => qs($), dt(u, !0), b();
  }, re = (u, d, p) => {
    d.component = u;
    const w = u.vnode.props;
    u.vnode = d, u.next = null, Fc(u, d.props, w, p), Lc(u, d.children, p), Ye(), yr(u), Qe();
  }, te = (u, d, p, w, y, v, T, C, x = !1) => {
    const b = u && u.children, $ = u ? u.shapeFlag : 0, E = d.children, { patchFlag: N, shapeFlag: j } = d;
    if (N > 0) {
      if (N & 128) {
        mn(
          b,
          E,
          p,
          w,
          y,
          v,
          T,
          C,
          x
        );
        return;
      } else if (N & 256) {
        ft(
          b,
          E,
          p,
          w,
          y,
          v,
          T,
          C,
          x
        );
        return;
      }
    }
    j & 8 ? ($ & 16 && jt(b, y, v), E !== b && f(p, E)) : $ & 16 ? j & 16 ? mn(
      b,
      E,
      p,
      w,
      y,
      v,
      T,
      C,
      x
    ) : jt(b, y, v, !0) : ($ & 8 && f(p, ""), j & 16 && k(
      E,
      p,
      w,
      y,
      v,
      T,
      C,
      x
    ));
  }, ft = (u, d, p, w, y, v, T, C, x) => {
    u = u || Ct, d = d || Ct;
    const b = u.length, $ = d.length, E = Math.min(b, $);
    let N;
    for (N = 0; N < E; N++) {
      const j = d[N] = x ? Je(d[N]) : Be(d[N]);
      _(
        u[N],
        j,
        p,
        null,
        y,
        v,
        T,
        C,
        x
      );
    }
    b > $ ? jt(
      u,
      y,
      v,
      !0,
      !1,
      E
    ) : k(
      d,
      p,
      w,
      y,
      v,
      T,
      C,
      x,
      E
    );
  }, mn = (u, d, p, w, y, v, T, C, x) => {
    let b = 0;
    const $ = d.length;
    let E = u.length - 1, N = $ - 1;
    for (; b <= E && b <= N; ) {
      const j = u[b], K = d[b] = x ? Je(d[b]) : Be(d[b]);
      if (mt(j, K))
        _(
          j,
          K,
          p,
          null,
          y,
          v,
          T,
          C,
          x
        );
      else
        break;
      b++;
    }
    for (; b <= E && b <= N; ) {
      const j = u[E], K = d[N] = x ? Je(d[N]) : Be(d[N]);
      if (mt(j, K))
        _(
          j,
          K,
          p,
          null,
          y,
          v,
          T,
          C,
          x
        );
      else
        break;
      E--, N--;
    }
    if (b > E) {
      if (b <= N) {
        const j = N + 1, K = j < $ ? d[j].el : w;
        for (; b <= N; )
          _(
            null,
            d[b] = x ? Je(d[b]) : Be(d[b]),
            p,
            K,
            y,
            v,
            T,
            C,
            x
          ), b++;
      }
    } else if (b > N)
      for (; b <= E; )
        De(u[b], y, v, !0), b++;
    else {
      const j = b, K = b, ne = /* @__PURE__ */ new Map();
      for (b = K; b <= N; b++) {
        const Ce = d[b] = x ? Je(d[b]) : Be(d[b]);
        Ce.key != null && ne.set(Ce.key, b);
      }
      let Q, ve = 0;
      const be = N - K + 1;
      let Ne = !1, Le = 0;
      const Wt = new Array(be);
      for (b = 0; b < be; b++) Wt[b] = 0;
      for (b = j; b <= E; b++) {
        const Ce = u[b];
        if (ve >= be) {
          De(Ce, y, v, !0);
          continue;
        }
        let $e;
        if (Ce.key != null)
          $e = ne.get(Ce.key);
        else
          for (Q = K; Q <= N; Q++)
            if (Wt[Q - K] === 0 && mt(Ce, d[Q])) {
              $e = Q;
              break;
            }
        $e === void 0 ? De(Ce, y, v, !0) : (Wt[$e - K] = b + 1, $e >= Le ? Le = $e : Ne = !0, _(
          Ce,
          d[$e],
          p,
          null,
          y,
          v,
          T,
          C,
          x
        ), ve++);
      }
      const ar = Ne ? jc(Wt) : Ct;
      for (Q = ar.length - 1, b = be - 1; b >= 0; b--) {
        const Ce = K + b, $e = d[Ce], dr = d[Ce + 1], hr = Ce + 1 < $ ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          dr.el || Po(dr)
        ) : w;
        Wt[b] === 0 ? _(
          null,
          $e,
          p,
          hr,
          y,
          v,
          T,
          C,
          x
        ) : Ne && (Q < 0 || b !== ar[Q] ? ut($e, p, hr, 2) : Q--);
      }
    }
  }, ut = (u, d, p, w, y = null) => {
    const { el: v, type: T, transition: C, children: x, shapeFlag: b } = u;
    if (b & 6) {
      ut(u.component.subTree, d, p, w);
      return;
    }
    if (b & 128) {
      u.suspense.move(d, p, w);
      return;
    }
    if (b & 64) {
      T.move(u, d, p, Ht);
      return;
    }
    if (T === ye) {
      s(v, d, p);
      for (let E = 0; E < x.length; E++)
        ut(x[E], d, p, w);
      s(u.anchor, d, p);
      return;
    }
    if (T === Zt) {
      R(u, d, p);
      return;
    }
    if (w !== 2 && b & 1 && C)
      if (w === 0)
        C.beforeEnter(v), s(v, d, p), de(() => C.enter(v), y);
      else {
        const { leave: E, delayLeave: N, afterLeave: j } = C, K = () => {
          u.ctx.isUnmounted ? r(v) : s(v, d, p);
        }, ne = () => {
          v._isLeaving && v[We](
            !0
            /* cancelled */
          ), E(v, () => {
            K(), j && j();
          });
        };
        N ? N(v, K, ne) : ne();
      }
    else
      s(v, d, p);
  }, De = (u, d, p, w = !1, y = !1) => {
    const {
      type: v,
      props: T,
      ref: C,
      children: x,
      dynamicChildren: b,
      shapeFlag: $,
      patchFlag: E,
      dirs: N,
      cacheIndex: j
    } = u;
    if (E === -2 && (y = !1), C != null && (Ye(), Qt(C, null, p, u, !0), Qe()), j != null && (d.renderCache[j] = void 0), $ & 256) {
      d.ctx.deactivate(u);
      return;
    }
    const K = $ & 1 && N, ne = !Mt(u);
    let Q;
    if (ne && (Q = T && T.onVnodeBeforeUnmount) && Ve(Q, d, u), $ & 6)
      ol(u.component, p, w);
    else {
      if ($ & 128) {
        u.suspense.unmount(p, w);
        return;
      }
      K && at(u, null, d, "beforeUnmount"), $ & 64 ? u.type.remove(
        u,
        d,
        p,
        Ht,
        w
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== ye || E > 0 && E & 64) ? jt(
        b,
        d,
        p,
        !1,
        !0
      ) : (v === ye && E & 384 || !y && $ & 16) && jt(x, d, p), w && fr(u);
    }
    (ne && (Q = T && T.onVnodeUnmounted) || K) && de(() => {
      Q && Ve(Q, d, u), K && at(u, null, d, "unmounted");
    }, p);
  }, fr = (u) => {
    const { type: d, el: p, anchor: w, transition: y } = u;
    if (d === ye) {
      il(p, w);
      return;
    }
    if (d === Zt) {
      P(u);
      return;
    }
    const v = () => {
      r(p), y && !y.persisted && y.afterLeave && y.afterLeave();
    };
    if (u.shapeFlag & 1 && y && !y.persisted) {
      const { leave: T, delayLeave: C } = y, x = () => T(p, v);
      C ? C(u.el, v, x) : x();
    } else
      v();
  }, il = (u, d) => {
    let p;
    for (; u !== d; )
      p = m(u), r(u), u = p;
    r(d);
  }, ol = (u, d, p) => {
    const { bum: w, scope: y, job: v, subTree: T, um: C, m: x, a: b } = u;
    Ir(x), Ir(b), w && En(w), y.stop(), v && (v.flags |= 8, De(T, u, d, p)), C && de(C, d), de(() => {
      u.isUnmounted = !0;
    }, d);
  }, jt = (u, d, p, w = !1, y = !1, v = 0) => {
    for (let T = v; T < u.length; T++)
      De(u[T], d, p, w, y);
  }, _n = (u) => {
    if (u.shapeFlag & 6)
      return _n(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = m(u.anchor || u.el), p = d && d[qi];
    return p ? m(p) : d;
  };
  let ls = !1;
  const ur = (u, d, p) => {
    let w;
    u == null ? d._vnode && (De(d._vnode, null, null, !0), w = d._vnode.component) : _(
      d._vnode || null,
      u,
      d,
      null,
      null,
      null,
      p
    ), d._vnode = u, ls || (ls = !0, yr(w), Vi(), ls = !1);
  }, Ht = {
    p: _,
    um: De,
    m: ut,
    r: fr,
    mt: L,
    mc: k,
    pc: te,
    pbc: B,
    n: _n,
    o: e
  };
  return {
    render: ur,
    hydrate: void 0,
    createApp: xc(ur)
  };
}
function ps({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function dt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Vc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function or(e, t, n = !1) {
  const s = e.children, r = t.children;
  if (D(s) && D(r))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let l = r[i];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[i] = Je(r[i]), l.el = o.el), !n && l.patchFlag !== -2 && or(o, l)), l.type === pn && (l.patchFlag === -1 && (l = r[i] = Je(l)), l.el = o.el), l.type === fe && !l.el && (l.el = o.el);
    }
}
function jc(e) {
  const t = e.slice(), n = [0];
  let s, r, i, o, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const a = e[s];
    if (a !== 0) {
      if (r = n[n.length - 1], e[r] < a) {
        t[s] = r, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        l = i + o >> 1, e[n[l]] < a ? i = l + 1 : o = l;
      a < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Oo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Oo(t);
}
function Ir(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Po(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Po(t.subTree) : null;
}
const Ro = (e) => e.__isSuspense;
function Hc(e, t) {
  t && t.pendingBranch ? D(e) ? t.effects.push(...e) : t.effects.push(e) : $i(e);
}
const ye = /* @__PURE__ */ Symbol.for("v-fgt"), pn = /* @__PURE__ */ Symbol.for("v-txt"), fe = /* @__PURE__ */ Symbol.for("v-cmt"), Zt = /* @__PURE__ */ Symbol.for("v-stc"), en = [];
let Te = null;
function $n(e = !1) {
  en.push(Te = e ? null : []);
}
function Wc() {
  en.pop(), Te = en[en.length - 1] || null;
}
let rn = 1;
function on(e, t = !1) {
  rn += e, e < 0 && Te && t && (Te.hasOnce = !0);
}
function Fo(e) {
  return e.dynamicChildren = rn > 0 ? Te || Ct : null, Wc(), rn > 0 && Te && Te.push(e), e;
}
function Bc(e, t, n, s, r, i) {
  return Fo(
    lr(
      e,
      t,
      n,
      s,
      r,
      i,
      !0
    )
  );
}
function Vn(e, t, n, s, r) {
  return Fo(
    ce(
      e,
      t,
      n,
      s,
      r,
      !0
    )
  );
}
function It(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function mt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Io = ({ key: e }) => e ?? null, Mn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? ie(e) || /* @__PURE__ */ oe(e) || V(e) ? { i: ae, r: e, k: t, f: !!n } : e : null);
function lr(e, t = null, n = null, s = 0, r = null, i = e === ye ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Io(t),
    ref: t && Mn(t),
    scopeId: Hi,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: s,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: ae
  };
  return l ? (cr(c, n), i & 128 && e.normalize(c)) : n && (c.shapeFlag |= ie(n) ? 8 : 16), rn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Te && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Te.push(c), c;
}
const ce = Kc;
function Kc(e, t = null, n = null, s = 0, r = null, i = !1) {
  if ((!e || e === ao) && (e = fe), It(e)) {
    const l = Xe(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && cr(l, n), rn > 0 && !i && Te && (l.shapeFlag & 6 ? Te[Te.indexOf(e)] = l : Te.push(l)), l.patchFlag = -2, l;
  }
  if (ef(e) && (e = e.__vccOpts), t) {
    t = Do(t);
    let { class: l, style: c } = t;
    l && !ie(l) && (t.class = zn(l)), q(c) && (/* @__PURE__ */ an(c) && !D(c) && (c = le({}, c)), t.style = qn(c));
  }
  const o = ie(e) ? 1 : Ro(e) ? 128 : zi(e) ? 64 : q(e) ? 4 : V(e) ? 2 : 0;
  return lr(
    e,
    t,
    n,
    s,
    r,
    o,
    i,
    !0
  );
}
function Do(e) {
  return e ? /* @__PURE__ */ an(e) || So(e) ? le({}, e) : e : null;
}
function Xe(e, t, n = !1, s = !1) {
  const { props: r, ref: i, patchFlag: o, children: l, transition: c } = e, a = t ? Lo(r || {}, t) : r, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: a,
    key: a && Io(a),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? D(i) ? i.concat(Mn(t)) : [i, Mn(t)] : Mn(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ye ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Xe(e.ssContent),
    ssFallback: e.ssFallback && Xe(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && s && ct(
    f,
    c.clone(f)
  ), f;
}
function No(e = " ", t = 0) {
  return ce(pn, null, e, t);
}
function Uc(e, t) {
  const n = ce(Zt, null, e);
  return n.staticCount = t, n;
}
function kc(e = "", t = !1) {
  return t ? ($n(), Vn(fe, null, e)) : ce(fe, null, e);
}
function Be(e) {
  return e == null || typeof e == "boolean" ? ce(fe) : D(e) ? ce(
    ye,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : It(e) ? Je(e) : ce(pn, null, String(e));
}
function Je(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xe(e);
}
function cr(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (D(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), cr(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !So(t) ? t._ctx = ae : r === 3 && ae && (ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else V(t) ? (t = { default: t, _ctx: ae }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [No(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Lo(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const r in s)
      if (r === "class")
        t.class !== s.class && (t.class = zn([t.class, s.class]));
      else if (r === "style")
        t.style = qn([t.style, s.style]);
      else if (Kn(r)) {
        const i = t[r], o = s[r];
        o && i !== o && !(D(i) && i.includes(o)) && (t[r] = i ? [].concat(i, o) : o);
      } else r !== "" && (t[r] = s[r]);
  }
  return t;
}
function Ve(e, t, n, s = null) {
  Me(e, t, 7, [
    n,
    s
  ]);
}
const Gc = mo();
let Jc = 0;
function qc(e, t, n) {
  const s = e.type, r = (t ? t.appContext : e.appContext) || Gc, i = {
    uid: Jc++,
    vnode: e,
    type: s,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Hs(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Co(s, r),
    emitsOptions: yo(s, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: J,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: J,
    data: J,
    props: J,
    attrs: J,
    slots: J,
    refs: J,
    setupState: J,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Tc.bind(null, i), e.ce && e.ce(i), i;
}
let ue = null;
const tt = () => ue || ae;
let jn, Os;
{
  const e = Jn(), t = (n, s) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(s), (i) => {
      r.length > 1 ? r.forEach((o) => o(i)) : r[0](i);
    };
  };
  jn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ue = n
  ), Os = t(
    "__VUE_SSR_SETTERS__",
    (n) => Dt = n
  );
}
const gn = (e) => {
  const t = ue;
  return jn(e), e.scope.on(), () => {
    e.scope.off(), jn(t);
  };
}, Dr = () => {
  ue && ue.scope.off(), jn(null);
};
function $o(e) {
  return e.vnode.shapeFlag & 4;
}
let Dt = !1;
function zc(e, t = !1, n = !1) {
  t && Os(t);
  const { props: s, children: r } = e.vnode, i = $o(e);
  Rc(e, s, i, t), Nc(e, r, n || t);
  const o = i ? Yc(e, t) : void 0;
  return t && Os(!1), o;
}
function Yc(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, gc);
  const { setup: s } = n;
  if (s) {
    Ye();
    const r = e.setupContext = s.length > 1 ? Xc(e) : null, i = gn(e), o = $t(
      s,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = oi(o);
    if (Qe(), i(), (l || e.sp) && !Mt(e) && Xs(e), l) {
      if (o.then(Dr, Dr), t)
        return o.then((c) => {
          Nr(e, c);
        }).catch((c) => {
          Vt(c, e, 0);
        });
      e.asyncDep = o;
    } else
      Nr(e, o);
  } else
    Vo(e);
}
function Nr(e, t, n) {
  V(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : q(t) && (e.setupState = Gs(t)), Vo(e);
}
function Vo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ke);
  {
    const r = gn(e);
    Ye();
    try {
      _c(e);
    } finally {
      Qe(), r();
    }
  }
}
const Qc = {
  get(e, t) {
    return pe(e, "get", ""), e[t];
  }
};
function Xc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Qc),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function os(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gs(Ri(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Xt)
        return Xt[n](e);
    },
    has(t, n) {
      return n in t || n in Xt;
    }
  })) : e.proxy;
}
function Zc(e, t = !0) {
  return V(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ef(e) {
  return V(e) && "__vccOpts" in e;
}
const me = (e, t) => /* @__PURE__ */ Ql(e, t, Dt);
function jo(e, t, n) {
  try {
    on(-1);
    const s = arguments.length;
    return s === 2 ? q(t) && !D(t) ? It(t) ? ce(e, null, [t]) : ce(e, t) : ce(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && It(n) && (n = [n]), ce(e, t, n));
  } finally {
    on(1);
  }
}
const Ho = "3.5.28";
let Ps;
const Lr = typeof window < "u" && window.trustedTypes;
if (Lr)
  try {
    Ps = /* @__PURE__ */ Lr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Wo = Ps ? (e) => Ps.createHTML(e) : (e) => e, tf = "http://www.w3.org/2000/svg", nf = "http://www.w3.org/1998/Math/MathML", Ge = typeof document < "u" ? document : null, $r = Ge && /* @__PURE__ */ Ge.createElement("template"), Bo = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const r = t === "svg" ? Ge.createElementNS(tf, e) : t === "mathml" ? Ge.createElementNS(nf, e) : n ? Ge.createElement(e, { is: n }) : Ge.createElement(e);
    return e === "select" && s && s.multiple != null && r.setAttribute("multiple", s.multiple), r;
  },
  createText: (e) => Ge.createTextNode(e),
  createComment: (e) => Ge.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ge.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, r, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      $r.innerHTML = Wo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = $r.content;
      if (s === "svg" || s === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, nt = "transition", Ut = "animation", Nt = /* @__PURE__ */ Symbol("_vtc"), Ko = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Uo = /* @__PURE__ */ le(
  {},
  Qs,
  Ko
), sf = (e) => (e.displayName = "Transition", e.props = Uo, e), rf = /* @__PURE__ */ sf(
  (e, { slots: t }) => jo(Zi, ko(e), t)
), ht = (e, t = []) => {
  D(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Vr = (e) => e ? D(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function ko(e) {
  const t = {};
  for (const A in e)
    A in Ko || (t[A] = e[A]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: r,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: c = i,
    appearActiveClass: a = o,
    appearToClass: f = l,
    leaveFromClass: h = `${n}-leave-from`,
    leaveActiveClass: m = `${n}-leave-active`,
    leaveToClass: g = `${n}-leave-to`
  } = e, S = of(r), _ = S && S[0], F = S && S[1], {
    onBeforeEnter: O,
    onEnter: M,
    onEnterCancelled: R,
    onLeave: P,
    onLeaveCancelled: W,
    onBeforeAppear: G = O,
    onAppear: H = M,
    onAppearCancelled: k = R
  } = t, I = (A, ee, L, Z) => {
    A._enterCancelled = Z, st(A, ee ? f : l), st(A, ee ? a : o), L && L();
  }, B = (A, ee) => {
    A._isLeaving = !1, st(A, h), st(A, g), st(A, m), ee && ee();
  }, X = (A) => (ee, L) => {
    const Z = A ? H : M, z = () => I(ee, A, L);
    ht(Z, [ee, z]), jr(() => {
      st(ee, A ? c : i), je(ee, A ? f : l), Vr(Z) || Hr(ee, s, _, z);
    });
  };
  return le(t, {
    onBeforeEnter(A) {
      ht(O, [A]), je(A, i), je(A, o);
    },
    onBeforeAppear(A) {
      ht(G, [A]), je(A, c), je(A, a);
    },
    onEnter: X(!1),
    onAppear: X(!0),
    onLeave(A, ee) {
      A._isLeaving = !0;
      const L = () => B(A, ee);
      je(A, h), A._enterCancelled ? (je(A, m), Rs(A)) : (Rs(A), je(A, m)), jr(() => {
        A._isLeaving && (st(A, h), je(A, g), Vr(P) || Hr(A, s, F, L));
      }), ht(P, [A, L]);
    },
    onEnterCancelled(A) {
      I(A, !1, void 0, !0), ht(R, [A]);
    },
    onAppearCancelled(A) {
      I(A, !0, void 0, !0), ht(k, [A]);
    },
    onLeaveCancelled(A) {
      B(A), ht(W, [A]);
    }
  });
}
function of(e) {
  if (e == null)
    return null;
  if (q(e))
    return [gs(e.enter), gs(e.leave)];
  {
    const t = gs(e);
    return [t, t];
  }
}
function gs(e) {
  return gl(e);
}
function je(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Nt] || (e[Nt] = /* @__PURE__ */ new Set())).add(t);
}
function st(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Nt];
  n && (n.delete(t), n.size || (e[Nt] = void 0));
}
function jr(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let lf = 0;
function Hr(e, t, n, s) {
  const r = e._endId = ++lf, i = () => {
    r === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: l, propCount: c } = Go(e, t);
  if (!o)
    return s();
  const a = o + "end";
  let f = 0;
  const h = () => {
    e.removeEventListener(a, m), i();
  }, m = (g) => {
    g.target === e && ++f >= c && h();
  };
  setTimeout(() => {
    f < c && h();
  }, l + 1), e.addEventListener(a, m);
}
function Go(e, t) {
  const n = window.getComputedStyle(e), s = (S) => (n[S] || "").split(", "), r = s(`${nt}Delay`), i = s(`${nt}Duration`), o = Wr(r, i), l = s(`${Ut}Delay`), c = s(`${Ut}Duration`), a = Wr(l, c);
  let f = null, h = 0, m = 0;
  t === nt ? o > 0 && (f = nt, h = o, m = i.length) : t === Ut ? a > 0 && (f = Ut, h = a, m = c.length) : (h = Math.max(o, a), f = h > 0 ? o > a ? nt : Ut : null, m = f ? f === nt ? i.length : c.length : 0);
  const g = f === nt && /\b(?:transform|all)(?:,|$)/.test(
    s(`${nt}Property`).toString()
  );
  return {
    type: f,
    timeout: h,
    propCount: m,
    hasTransform: g
  };
}
function Wr(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Br(n) + Br(e[s])));
}
function Br(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Rs(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function cf(e, t, n) {
  const s = e[Nt];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Hn = /* @__PURE__ */ Symbol("_vod"), Jo = /* @__PURE__ */ Symbol("_vsh"), ff = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Hn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : kt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), kt(e, !0), s.enter(e)) : s.leave(e, () => {
      kt(e, !1);
    }) : kt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    kt(e, t);
  }
};
function kt(e, t) {
  e.style.display = t ? e[Hn] : "none", e[Jo] = !t;
}
const uf = /* @__PURE__ */ Symbol(""), af = /(?:^|;)\s*display\s*:/;
function df(e, t, n) {
  const s = e.style, r = ie(n);
  let i = !1;
  if (n && !r) {
    if (t)
      if (ie(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && On(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && On(s, o, "");
    for (const o in n)
      o === "display" && (i = !0), On(s, o, n[o]);
  } else if (r) {
    if (t !== n) {
      const o = s[uf];
      o && (n += ";" + o), s.cssText = n, i = af.test(n);
    }
  } else t && e.removeAttribute("style");
  Hn in e && (e[Hn] = i ? s.display : "", e[Jo] && (s.display = "none"));
}
const Kr = /\s*!important$/;
function On(e, t, n) {
  if (D(n))
    n.forEach((s) => On(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = hf(e, t);
    Kr.test(n) ? e.setProperty(
      Ze(s),
      n.replace(Kr, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ur = ["Webkit", "Moz", "ms"], ms = {};
function hf(e, t) {
  const n = ms[t];
  if (n)
    return n;
  let s = xe(t);
  if (s !== "filter" && s in e)
    return ms[t] = s;
  s = cn(s);
  for (let r = 0; r < Ur.length; r++) {
    const i = Ur[r] + s;
    if (i in e)
      return ms[t] = i;
  }
  return t;
}
const kr = "http://www.w3.org/1999/xlink";
function Gr(e, t, n, s, r, i = wl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(kr, t.slice(6, t.length)) : e.setAttributeNS(kr, t, n) : n == null || i && !ui(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Fe(n) ? String(n) : n
  );
}
function Jr(e, t, n, s, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Wo(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = ui(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(r || t);
}
function _t(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function pf(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const qr = /* @__PURE__ */ Symbol("_vei");
function gf(e, t, n, s, r = null) {
  const i = e[qr] || (e[qr] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [l, c] = mf(t);
    if (s) {
      const a = i[t] = vf(
        s,
        r
      );
      _t(e, l, a, c);
    } else o && (pf(e, l, o, c), i[t] = void 0);
  }
}
const zr = /(?:Once|Passive|Capture)$/;
function mf(e) {
  let t;
  if (zr.test(e)) {
    t = {};
    let s;
    for (; s = e.match(zr); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ze(e.slice(2)), t];
}
let _s = 0;
const _f = /* @__PURE__ */ Promise.resolve(), yf = () => _s || (_f.then(() => _s = 0), _s = Date.now());
function vf(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    Me(
      bf(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = yf(), n;
}
function bf(e, t) {
  if (D(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (r) => !r._stopped && s && s(r)
    );
  } else
    return t;
}
const Yr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, qo = (e, t, n, s, r, i) => {
  const o = r === "svg";
  t === "class" ? cf(e, s, o) : t === "style" ? df(e, n, s) : Kn(t) ? $s(t) || gf(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : wf(e, t, s, o)) ? (Jr(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Gr(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ie(s)) ? Jr(e, xe(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Gr(e, t, s, o));
};
function wf(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yr(t) && V(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Yr(t) && ie(n) ? !1 : t in e;
}
const zo = /* @__PURE__ */ new WeakMap(), Yo = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ Symbol("_moveCb"), Qr = /* @__PURE__ */ Symbol("_enterCb"), Sf = (e) => (delete e.props.mode, e), xf = /* @__PURE__ */ Sf({
  name: "TransitionGroup",
  props: /* @__PURE__ */ le({}, Uo, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = tt(), s = Ys();
    let r, i;
    return Zs(() => {
      if (!r.length)
        return;
      const o = e.moveClass || `${e.name || "v"}-move`;
      if (!Mf(
        r[0].el,
        n.vnode.el,
        o
      )) {
        r = [];
        return;
      }
      r.forEach(Tf), r.forEach(Ef);
      const l = r.filter(Af);
      Rs(n.vnode.el), l.forEach((c) => {
        const a = c.el, f = a.style;
        je(a, o), f.transform = f.webkitTransform = f.transitionDuration = "";
        const h = a[Wn] = (m) => {
          m && m.target !== a || (!m || m.propertyName.endsWith("transform")) && (a.removeEventListener("transitionend", h), a[Wn] = null, st(a, o));
        };
        a.addEventListener("transitionend", h);
      }), r = [];
    }), () => {
      const o = /* @__PURE__ */ U(e), l = ko(o);
      let c = o.tag || ye;
      if (r = [], i)
        for (let a = 0; a < i.length; a++) {
          const f = i[a];
          f.el && f.el instanceof Element && (r.push(f), ct(
            f,
            Ft(
              f,
              l,
              s,
              n
            )
          ), zo.set(f, Qo(f.el)));
        }
      i = t.default ? ss(t.default()) : [];
      for (let a = 0; a < i.length; a++) {
        const f = i[a];
        f.key != null && ct(
          f,
          Ft(f, l, s, n)
        );
      }
      return ce(c, null, i);
    };
  }
}), Cf = xf;
function Tf(e) {
  const t = e.el;
  t[Wn] && t[Wn](), t[Qr] && t[Qr]();
}
function Ef(e) {
  Yo.set(e, Qo(e.el));
}
function Af(e) {
  const t = zo.get(e), n = Yo.get(e), s = t.left - n.left, r = t.top - n.top;
  if (s || r) {
    const i = e.el, o = i.style, l = i.getBoundingClientRect();
    let c = 1, a = 1;
    return i.offsetWidth && (c = l.width / i.offsetWidth), i.offsetHeight && (a = l.height / i.offsetHeight), (!Number.isFinite(c) || c === 0) && (c = 1), (!Number.isFinite(a) || a === 0) && (a = 1), Math.abs(c - 1) < 0.01 && (c = 1), Math.abs(a - 1) < 0.01 && (a = 1), o.transform = o.webkitTransform = `translate(${s / c}px,${r / a}px)`, o.transitionDuration = "0s", e;
  }
}
function Qo(e) {
  const t = e.getBoundingClientRect();
  return {
    left: t.left,
    top: t.top
  };
}
function Mf(e, t, n) {
  const s = e.cloneNode(), r = e[Nt];
  r && r.forEach((l) => {
    l.split(/\s+/).forEach((c) => c && s.classList.remove(c));
  }), n.split(/\s+/).forEach((l) => l && s.classList.add(l)), s.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(s);
  const { hasTransform: o } = Go(s);
  return i.removeChild(s), o;
}
const Bn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return D(t) ? (n) => En(t, n) : t;
};
function Of(e) {
  e.target.composing = !0;
}
function Xr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ot = /* @__PURE__ */ Symbol("_assign");
function Zr(e, t, n) {
  return t && (e = e.trim()), n && (e = js(e)), e;
}
const Pf = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, r) {
    e[Ot] = Bn(r);
    const i = s || r.props && r.props.type === "number";
    _t(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Ot](Zr(e.value, n, i));
    }), (n || i) && _t(e, "change", () => {
      e.value = Zr(e.value, n, i);
    }), t || (_t(e, "compositionstart", Of), _t(e, "compositionend", Xr), _t(e, "change", Xr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: r, number: i } }, o) {
    if (e[Ot] = Bn(o), e.composing) return;
    const l = (i || e.type === "number") && !/^0\d/.test(e.value) ? js(e.value) : e.value, c = t ?? "";
    l !== c && (document.activeElement === e && e.type !== "range" && (s && t === n || r && e.value.trim() === c) || (e.value = c));
  }
}, Rf = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ot] = Bn(n), _t(e, "change", () => {
      const s = e._modelValue, r = Ff(e), i = e.checked, o = e[Ot];
      if (D(s)) {
        const l = ai(s, r), c = l !== -1;
        if (i && !c)
          o(s.concat(r));
        else if (!i && c) {
          const a = [...s];
          a.splice(l, 1), o(a);
        }
      } else if (Un(s)) {
        const l = new Set(s);
        i ? l.add(r) : l.delete(r), o(l);
      } else
        o(Xo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ei,
  beforeUpdate(e, t, n) {
    e[Ot] = Bn(n), ei(e, t, n);
  }
};
function ei(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let r;
  if (D(t))
    r = ai(t, s.props.value) > -1;
  else if (Un(t))
    r = t.has(s.props.value);
  else {
    if (t === n) return;
    r = fn(t, Xo(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
function Ff(e) {
  return "_value" in e ? e._value : e.value;
}
function Xo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const If = ["ctrl", "shift", "alt", "meta"], Df = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => If.some((n) => e[`${n}Key`] && !t.includes(n))
}, Nf = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((r, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const l = Df[t[o]];
      if (l && l(r, t)) return;
    }
    return e(r, ...i);
  }));
}, Lf = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, $f = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = ((r) => {
    if (!("key" in r))
      return;
    const i = Ze(r.key);
    if (t.some(
      (o) => o === i || Lf[o] === i
    ))
      return e(r);
  }));
}, Vf = /* @__PURE__ */ le({ patchProp: qo }, Bo);
let ti;
function jf() {
  return ti || (ti = Mo(Vf));
}
const Hf = ((...e) => {
  const t = jf().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const r = Bf(s);
    if (!r) return;
    const i = t._component;
    !V(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const o = n(r, !1, Wf(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), o;
  }, t;
});
function Wf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Bf(e) {
  return ie(e) ? document.querySelector(e) : e;
}
const du = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, BaseTransition: Zi, BaseTransitionPropsValidators: Qs, Comment: fe, EffectScope: Hs, Fragment: ye, ReactiveEffect: Bs, Static: Zt, Teleport: rc, Text: pn, Transition: rf, TransitionGroup: Cf, callWithAsyncErrorHandling: Me, callWithErrorHandling: $t, camelize: xe, capitalize: cn, cloneVNode: Xe, computed: me, createApp: Hf, createBlock: Vn, createCommentVNode: kc, createElementBlock: Bc, createElementVNode: lr, createRenderer: Mo, createStaticVNode: Uc, createTextVNode: No, createVNode: ce, customRef: Js, defineAsyncComponent: lc, defineComponent: to, effectScope: xl, getCurrentInstance: tt, getCurrentScope: un, getTransitionRawChildren: ss, guardReactiveProps: Do, h: jo, handleError: Vt, hasInjectionContext: zs, inject: At, isProxy: an, isReactive: lt, isReadonly: Ue, isRef: oe, isShallow: Se, isVNode: It, markRaw: Ri, mergeModels: mc, mergeProps: Lo, nextTick: ts, nodeOps: Bo, normalizeClass: zn, normalizeStyle: qn, onActivated: no, onBeforeMount: io, onBeforeUnmount: er, onBeforeUpdate: oo, onDeactivated: so, onErrorCaptured: uo, onMounted: hn, onRenderTracked: fo, onRenderTriggered: co, onScopeDispose: Ws, onServerPrefetch: lo, onUnmounted: tr, onUpdated: Zs, onWatcherCleanup: Di, openBlock: $n, patchProp: qo, provide: Bi, proxyRefs: Gs, queuePostFlushCb: $i, reactive: Zn, readonly: Pt, ref: Ae, renderList: hc, renderSlot: pc, resolveComponent: uc, resolveDirective: dc, resolveDynamicComponent: ac, resolveTransitionHooks: Ft, setBlockTracking: on, setTransitionHooks: ct, shallowReactive: Pi, shallowReadonly: pt, shallowRef: vt, ssrContextKey: Ki, toDisplayString: hi, toHandlerKey: Tn, toRaw: U, toRef: Ii, toValue: Pe, triggerRef: Ul, unref: Lt, useModel: Cc, useSSRContext: Ui, useTransitionState: Ys, vModelCheckbox: Rf, vModelText: Pf, vShow: ff, version: Ho, watch: Re, watchEffect: ki, watchSyncEffect: Gi, withCtx: Wi, withDirectives: tc, withKeys: $f, withModifiers: Nf }, Symbol.toStringTag, { value: "Module" }));
function Kf(e, t) {
  return un() ? (Ws(e, t), !0) : !1;
}
const ys = /* @__PURE__ */ new WeakMap(), Uf = /* @__NO_SIDE_EFFECTS__ */ (...e) => {
  var t;
  const n = e[0], s = (t = tt()) === null || t === void 0 ? void 0 : t.proxy, r = s ?? un();
  if (r == null && !zs()) throw new Error("injectLocal must be called in setup");
  return r && ys.has(r) && n in ys.get(r) ? ys.get(r)[n] : At(...e);
}, kf = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Gf = Object.prototype.toString, Jf = (e) => Gf.call(e) === "[object Object]", Fs = () => {
};
function qf(...e) {
  if (e.length !== 1) return /* @__PURE__ */ Ii(...e);
  const t = e[0];
  return typeof t == "function" ? /* @__PURE__ */ Pt(Js(() => ({
    get: t,
    set: Fs
  }))) : /* @__PURE__ */ Ae(t);
}
function Zo(e, t) {
  function n(...s) {
    return new Promise((r, i) => {
      Promise.resolve(e(() => t.apply(this, s), {
        fn: t,
        thisArg: this,
        args: s
      })).then(r).catch(i);
    });
  }
  return n;
}
const el = (e) => e();
function tl(...e) {
  let t = 0, n, s = !0, r = Fs, i, o, l, c, a;
  !/* @__PURE__ */ oe(e[0]) && typeof e[0] == "object" ? { delay: o, trailing: l = !0, leading: c = !0, rejectOnCancel: a = !1 } = e[0] : [o, l = !0, c = !0, a = !1] = e;
  const f = () => {
    n && (clearTimeout(n), n = void 0, r(), r = Fs);
  };
  return (m) => {
    const g = Pe(o), S = Date.now() - t, _ = () => i = m();
    return f(), g <= 0 ? (t = Date.now(), _()) : (S > g ? (t = Date.now(), (c || !s) && _()) : l && (i = new Promise((F, O) => {
      r = a ? O : F, n = setTimeout(() => {
        t = Date.now(), s = !0, F(_()), f();
      }, Math.max(0, g - S));
    })), !c && !n && (n = setTimeout(() => s = !0, g)), s = !1, i);
  };
}
function zf(e = el, t = {}) {
  const { initialState: n = "active" } = t, s = qf(n === "active");
  function r() {
    s.value = !1;
  }
  function i() {
    s.value = !0;
  }
  return {
    isActive: /* @__PURE__ */ Pt(s),
    pause: r,
    resume: i,
    eventFilter: (...l) => {
      s.value && e(...l);
    }
  };
}
function ni(e) {
  return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function vs(e) {
  return Array.isArray(e) ? e : [e];
}
function Yf(e) {
  return tt();
}
// @__NO_SIDE_EFFECTS__
function hu(e, t = 200, n = !1, s = !0, r = !1) {
  return Zo(tl(t, n, s, r), e);
}
function nl(e, t, n = {}) {
  const { eventFilter: s = el, ...r } = n;
  return Re(e, Zo(s, t), r);
}
function Qf(e, t, n = {}) {
  const { eventFilter: s, initialState: r = "active", ...i } = n, { eventFilter: o, pause: l, resume: c, isActive: a } = zf(s, { initialState: r });
  return {
    stop: nl(e, t, {
      ...i,
      eventFilter: o
    }),
    pause: l,
    resume: c,
    isActive: a
  };
}
function Xf(e, t = !0, n) {
  Yf() ? hn(e, n) : t ? e() : ts(e);
}
function Zf(e, t, n) {
  return Re(e, t, {
    ...n,
    immediate: !0
  });
}
function pu(e, t, n = {}) {
  const { throttle: s = 0, trailing: r = !0, leading: i = !0, ...o } = n;
  return nl(e, t, {
    ...o,
    eventFilter: tl(s, r, i)
  });
}
const ot = kf ? window : void 0;
function Is(e) {
  var t;
  const n = Pe(e);
  return (t = n?.$el) !== null && t !== void 0 ? t : n;
}
function Ds(...e) {
  const t = (s, r, i, o) => (s.addEventListener(r, i, o), () => s.removeEventListener(r, i, o)), n = me(() => {
    const s = vs(Pe(e[0])).filter((r) => r != null);
    return s.every((r) => typeof r != "string") ? s : void 0;
  });
  return Zf(() => {
    var s, r;
    return [
      (s = (r = n.value) === null || r === void 0 ? void 0 : r.map((i) => Is(i))) !== null && s !== void 0 ? s : [ot].filter((i) => i != null),
      vs(Pe(n.value ? e[1] : e[0])),
      vs(Lt(n.value ? e[2] : e[1])),
      Pe(n.value ? e[3] : e[2])
    ];
  }, ([s, r, i, o], l, c) => {
    if (!s?.length || !r?.length || !i?.length) return;
    const a = Jf(o) ? { ...o } : o, f = s.flatMap((h) => r.flatMap((m) => i.map((g) => t(h, m, g, a))));
    c(() => {
      f.forEach((h) => h());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function eu() {
  const e = /* @__PURE__ */ vt(!1), t = tt();
  return t && hn(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function sl(e) {
  const t = /* @__PURE__ */ eu();
  return me(() => (t.value, !!e()));
}
const tu = /* @__PURE__ */ Symbol("vueuse-ssr-width");
// @__NO_SIDE_EFFECTS__
function nu() {
  const e = zs() ? /* @__PURE__ */ Uf(tu, null) : null;
  return typeof e == "number" ? e : void 0;
}
function gu(e, t = {}) {
  const { window: n = ot, ssrWidth: s = /* @__PURE__ */ nu() } = t, r = /* @__PURE__ */ sl(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), i = /* @__PURE__ */ vt(typeof s == "number"), o = /* @__PURE__ */ vt(), l = /* @__PURE__ */ vt(!1), c = (a) => {
    l.value = a.matches;
  };
  return ki(() => {
    if (i.value) {
      i.value = !r.value, l.value = Pe(e).split(",").some((a) => {
        const f = a.includes("not all"), h = a.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), m = a.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
        let g = !!(h || m);
        return h && g && (g = s >= ni(h[1])), m && g && (g = s <= ni(m[1])), f ? !g : g;
      });
      return;
    }
    r.value && (o.value = n.matchMedia(Pe(e)), l.value = o.value.matches);
  }), Ds(o, "change", c, { passive: !0 }), me(() => l.value);
}
const xn = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Cn = "__vueuse_ssr_handlers__", su = /* @__PURE__ */ ru();
function ru() {
  return Cn in xn || (xn[Cn] = xn[Cn] || {}), xn[Cn];
}
function iu(e, t) {
  return su[e] || t;
}
function ou(e) {
  return e == null ? "any" : e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof Date ? "date" : typeof e == "boolean" ? "boolean" : typeof e == "string" ? "string" : typeof e == "object" ? "object" : Number.isNaN(e) ? "any" : "number";
}
const lu = {
  boolean: {
    read: (e) => e === "true",
    write: (e) => String(e)
  },
  object: {
    read: (e) => JSON.parse(e),
    write: (e) => JSON.stringify(e)
  },
  number: {
    read: (e) => Number.parseFloat(e),
    write: (e) => String(e)
  },
  any: {
    read: (e) => e,
    write: (e) => String(e)
  },
  string: {
    read: (e) => e,
    write: (e) => String(e)
  },
  map: {
    read: (e) => new Map(JSON.parse(e)),
    write: (e) => JSON.stringify(Array.from(e.entries()))
  },
  set: {
    read: (e) => new Set(JSON.parse(e)),
    write: (e) => JSON.stringify(Array.from(e))
  },
  date: {
    read: (e) => new Date(e),
    write: (e) => e.toISOString()
  }
}, si = "vueuse-storage";
function cu(e, t, n, s = {}) {
  var r;
  const { flush: i = "pre", deep: o = !0, listenToStorageChanges: l = !0, writeDefaults: c = !0, mergeDefaults: a = !1, shallow: f, window: h = ot, eventFilter: m, onError: g = (L) => {
    console.error(L);
  }, initOnMounted: S } = s, _ = (f ? vt : Ae)(typeof t == "function" ? t() : t), F = me(() => Pe(e));
  if (!n) try {
    n = iu("getDefaultStorage", () => ot?.localStorage)();
  } catch (L) {
    g(L);
  }
  if (!n) return _;
  const O = Pe(t), M = ou(O), R = (r = s.serializer) !== null && r !== void 0 ? r : lu[M], { pause: P, resume: W } = Qf(_, (L) => B(L), {
    flush: i,
    deep: o,
    eventFilter: m
  });
  Re(F, () => A(), { flush: i });
  let G = !1;
  const H = (L) => {
    S && !G || A(L);
  }, k = (L) => {
    S && !G || ee(L);
  };
  h && l && (n instanceof Storage ? Ds(h, "storage", H, { passive: !0 }) : Ds(h, si, k)), S ? Xf(() => {
    G = !0, A();
  }) : A();
  function I(L, Z) {
    if (h) {
      const z = {
        key: F.value,
        oldValue: L,
        newValue: Z,
        storageArea: n
      };
      h.dispatchEvent(n instanceof Storage ? new StorageEvent("storage", z) : new CustomEvent(si, { detail: z }));
    }
  }
  function B(L) {
    try {
      const Z = n.getItem(F.value);
      if (L == null)
        I(Z, null), n.removeItem(F.value);
      else {
        const z = R.write(L);
        Z !== z && (n.setItem(F.value, z), I(Z, z));
      }
    } catch (Z) {
      g(Z);
    }
  }
  function X(L) {
    const Z = L ? L.newValue : n.getItem(F.value);
    if (Z == null)
      return c && O != null && n.setItem(F.value, R.write(O)), O;
    if (!L && a) {
      const z = R.read(Z);
      return typeof a == "function" ? a(z, O) : M === "object" && !Array.isArray(z) ? {
        ...O,
        ...z
      } : z;
    } else return typeof Z != "string" ? Z : R.read(Z);
  }
  function A(L) {
    if (!(L && L.storageArea !== n)) {
      if (L && L.key == null) {
        _.value = O;
        return;
      }
      if (!(L && L.key !== F.value)) {
        P();
        try {
          const Z = R.write(_.value);
          (L === void 0 || L?.newValue !== Z) && (_.value = X(L));
        } catch (Z) {
          g(Z);
        } finally {
          L ? ts(W) : W();
        }
      }
    }
  }
  function ee(L) {
    A(L.detail);
  }
  return _;
}
function mu(e, t, n = {}) {
  const { window: s = ot, ...r } = n;
  let i;
  const o = /* @__PURE__ */ sl(() => s && "ResizeObserver" in s), l = () => {
    i && (i.disconnect(), i = void 0);
  }, c = Re(me(() => {
    const f = Pe(e);
    return Array.isArray(f) ? f.map((h) => Is(h)) : [Is(f)];
  }), (f) => {
    if (l(), o.value && s) {
      i = new ResizeObserver(t);
      for (const h of f) h && i.observe(h, r);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), a = () => {
    l(), c();
  };
  return Kf(a), {
    isSupported: o,
    stop: a
  };
}
function _u(e, t, n = {}) {
  const { window: s = ot } = n;
  return cu(e, t, s?.localStorage, n);
}
function fu(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Ns(e) {
  if (fu(e)) {
    const t = e.$el;
    return cl(t) && fl(t) === "#comment" ? null : t;
  }
  return e;
}
function xt(e) {
  return typeof e == "function" ? e() : Lt(e);
}
function yu(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Ns(xt(e.element));
      return n == null ? {} : ul({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function rl(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ri(e, t) {
  const n = rl(e);
  return Math.round(t * n) / n;
}
function vu(e, t, n) {
  n === void 0 && (n = {});
  const s = n.whileElementsMounted, r = me(() => {
    var H;
    return (H = xt(n.open)) != null ? H : !0;
  }), i = me(() => xt(n.middleware)), o = me(() => {
    var H;
    return (H = xt(n.placement)) != null ? H : "bottom";
  }), l = me(() => {
    var H;
    return (H = xt(n.strategy)) != null ? H : "absolute";
  }), c = me(() => {
    var H;
    return (H = xt(n.transform)) != null ? H : !0;
  }), a = me(() => Ns(e.value)), f = me(() => Ns(t.value)), h = /* @__PURE__ */ Ae(0), m = /* @__PURE__ */ Ae(0), g = /* @__PURE__ */ Ae(l.value), S = /* @__PURE__ */ Ae(o.value), _ = /* @__PURE__ */ vt({}), F = /* @__PURE__ */ Ae(!1), O = me(() => {
    const H = {
      position: g.value,
      left: "0",
      top: "0"
    };
    if (!f.value)
      return H;
    const k = ri(f.value, h.value), I = ri(f.value, m.value);
    return c.value ? {
      ...H,
      transform: "translate(" + k + "px, " + I + "px)",
      ...rl(f.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: g.value,
      left: k + "px",
      top: I + "px"
    };
  });
  let M;
  function R() {
    if (a.value == null || f.value == null)
      return;
    const H = r.value;
    ll(a.value, f.value, {
      middleware: i.value,
      placement: o.value,
      strategy: l.value
    }).then((k) => {
      h.value = k.x, m.value = k.y, g.value = k.strategy, S.value = k.placement, _.value = k.middlewareData, F.value = H !== !1;
    });
  }
  function P() {
    typeof M == "function" && (M(), M = void 0);
  }
  function W() {
    if (P(), s === void 0) {
      R();
      return;
    }
    if (a.value != null && f.value != null) {
      M = s(a.value, f.value, R);
      return;
    }
  }
  function G() {
    r.value || (F.value = !1);
  }
  return Re([i, o, l, r], R, {
    flush: "sync"
  }), Re([a, f], W, {
    flush: "sync"
  }), Re(r, G, {
    flush: "sync"
  }), un() && Ws(P), {
    x: /* @__PURE__ */ pt(h),
    y: /* @__PURE__ */ pt(m),
    strategy: /* @__PURE__ */ pt(g),
    placement: /* @__PURE__ */ pt(S),
    middlewareData: /* @__PURE__ */ pt(_),
    isPositioned: /* @__PURE__ */ pt(F),
    floatingStyles: O,
    update: R
  };
}
export {
  gu as $,
  $f as A,
  mc as B,
  lc as C,
  jo as D,
  Pf as E,
  ye as F,
  Ri as G,
  ac as H,
  ts as I,
  mu as J,
  Zn as K,
  hu as L,
  pc as M,
  tr as N,
  io as O,
  vt as P,
  Bi as Q,
  At as R,
  U as S,
  Cf as T,
  Ul as U,
  pu as V,
  Pe as W,
  Rf as X,
  dc as Y,
  _u as Z,
  vu as _,
  Uc as a,
  oe as a0,
  rf as a1,
  Ws as a2,
  Pt as a3,
  xl as a4,
  Lo as a5,
  Ii as a6,
  yu as a7,
  du as a8,
  kc as b,
  Bc as c,
  lr as d,
  hc as e,
  zn as f,
  tc as g,
  No as h,
  Vn as i,
  to as j,
  Re as k,
  hn as l,
  ce as m,
  qn as n,
  $n as o,
  Wi as p,
  rc as q,
  uc as r,
  Ae as s,
  hi as t,
  Lt as u,
  ff as v,
  Nf as w,
  me as x,
  Cc as y,
  er as z
};
