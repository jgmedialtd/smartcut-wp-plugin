/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
const d = (a) => typeof a == "string", H = () => {
  let a, e;
  const t = new Promise((s, i) => {
    a = s, e = i;
  });
  return t.resolve = a, t.reject = e, t;
}, Z = (a) => a == null ? "" : String(a), Pe = (a, e, t) => {
  a.forEach((s) => {
    e[s] && (t[s] = e[s]);
  });
}, Re = /###/g, re = (a) => a && a.includes("###") ? a.replace(Re, ".") : a, ae = (a) => !a || d(a), M = (a, e, t) => {
  const s = d(e) ? e.split(".") : e;
  let i = 0;
  for (; i < s.length - 1; ) {
    if (ae(a)) return {};
    const n = re(s[i]);
    !a[n] && t && (a[n] = new t()), Object.prototype.hasOwnProperty.call(a, n) ? a = a[n] : a = {}, ++i;
  }
  return ae(a) ? {} : {
    obj: a,
    k: re(s[i])
  };
}, oe = (a, e, t) => {
  const {
    obj: s,
    k: i
  } = M(a, e, Object);
  if (s !== void 0 || e.length === 1) {
    s[i] = t;
    return;
  }
  let n = e[e.length - 1], r = e.slice(0, e.length - 1), o = M(a, r, Object);
  for (; o.obj === void 0 && r.length; )
    n = `${r[r.length - 1]}.${n}`, r = r.slice(0, r.length - 1), o = M(a, r, Object), o?.obj && typeof o.obj[`${o.k}.${n}`] < "u" && (o.obj = void 0);
  o.obj[`${o.k}.${n}`] = t;
}, Ne = (a, e, t, s) => {
  const {
    obj: i,
    k: n
  } = M(a, e, Object);
  i[n] = i[n] || [], i[n].push(t);
}, _ = (a, e) => {
  const {
    obj: t,
    k: s
  } = M(a, e);
  if (t && Object.prototype.hasOwnProperty.call(t, s))
    return t[s];
}, Fe = (a, e, t) => {
  const s = _(a, t);
  return s !== void 0 ? s : _(e, t);
}, we = (a, e, t) => {
  for (const s in e)
    s !== "__proto__" && s !== "constructor" && (Object.prototype.hasOwnProperty.call(a, s) ? d(a[s]) || a[s] instanceof String || d(e[s]) || e[s] instanceof String ? t && (a[s] = e[s]) : we(a[s], e[s], t) : a[s] = e[s]);
  return a;
}, R = (a) => a.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&"), Ee = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;"
}, je = (a) => d(a) ? a.replace(/[&<>"'\/]/g, (e) => Ee[e]) : a;
class De {
  constructor(e) {
    this.capacity = e, this.regExpMap = /* @__PURE__ */ new Map(), this.regExpQueue = [];
  }
  getRegExp(e) {
    const t = this.regExpMap.get(e);
    if (t !== void 0)
      return t;
    const s = new RegExp(e);
    return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()), this.regExpMap.set(e, s), this.regExpQueue.push(e), s;
  }
}
const Te = [" ", ",", "?", "!", ";"], Ie = new De(20), Ae = (a, e, t) => {
  e = e || "", t = t || "";
  const s = Te.filter((r) => !e.includes(r) && !t.includes(r));
  if (s.length === 0) return !0;
  const i = Ie.getRegExp(`(${s.map((r) => r === "?" ? "\\?" : r).join("|")})`);
  let n = !i.test(a);
  if (!n) {
    const r = a.indexOf(t);
    r > 0 && !i.test(a.substring(0, r)) && (n = !0);
  }
  return n;
}, ee = (a, e, t = ".") => {
  if (!a) return;
  if (a[e])
    return Object.prototype.hasOwnProperty.call(a, e) ? a[e] : void 0;
  const s = e.split(t);
  let i = a;
  for (let n = 0; n < s.length; ) {
    if (!i || typeof i != "object")
      return;
    let r, o = "";
    for (let l = n; l < s.length; ++l)
      if (l !== n && (o += t), o += s[l], r = i[o], r !== void 0) {
        if (["string", "number", "boolean"].includes(typeof r) && l < s.length - 1)
          continue;
        n += l - n + 1;
        break;
      }
    i = r;
  }
  return i;
}, B = (a) => a?.replace(/_/g, "-"), Ke = {
  type: "logger",
  log(a) {
    this.output("log", a);
  },
  warn(a) {
    this.output("warn", a);
  },
  error(a) {
    this.output("error", a);
  },
  output(a, e) {
    console?.[a]?.apply?.(console, e);
  }
};
class Q {
  constructor(e, t = {}) {
    this.init(e, t);
  }
  init(e, t = {}) {
    this.prefix = t.prefix || "i18next:", this.logger = e || Ke, this.options = t, this.debug = t.debug;
  }
  log(...e) {
    return this.forward(e, "log", "", !0);
  }
  warn(...e) {
    return this.forward(e, "warn", "", !0);
  }
  error(...e) {
    return this.forward(e, "error", "");
  }
  deprecate(...e) {
    return this.forward(e, "warn", "WARNING DEPRECATED: ", !0);
  }
  forward(e, t, s, i) {
    return i && !this.debug ? null : (e = e.map((n) => d(n) ? n.replace(/[\r\n\x00-\x1F\x7F]/g, " ") : n), d(e[0]) && (e[0] = `${s}${this.prefix} ${e[0]}`), this.logger[t](e));
  }
  create(e) {
    return new Q(this.logger, {
      prefix: `${this.prefix}:${e}:`,
      ...this.options
    });
  }
  clone(e) {
    return e = e || this.options, e.prefix = e.prefix || this.prefix, new Q(this.logger, e);
  }
}
var P = new Q();
class q {
  constructor() {
    this.observers = {};
  }
  on(e, t) {
    return e.split(" ").forEach((s) => {
      this.observers[s] || (this.observers[s] = /* @__PURE__ */ new Map());
      const i = this.observers[s].get(t) || 0;
      this.observers[s].set(t, i + 1);
    }), this;
  }
  off(e, t) {
    if (this.observers[e]) {
      if (!t) {
        delete this.observers[e];
        return;
      }
      this.observers[e].delete(t);
    }
  }
  once(e, t) {
    const s = (...i) => {
      t(...i), this.off(e, s);
    };
    return this.on(e, s), this;
  }
  emit(e, ...t) {
    this.observers[e] && Array.from(this.observers[e].entries()).forEach(([i, n]) => {
      for (let r = 0; r < n; r++)
        i(...t);
    }), this.observers["*"] && Array.from(this.observers["*"].entries()).forEach(([i, n]) => {
      for (let r = 0; r < n; r++)
        i(e, ...t);
    });
  }
}
class le extends q {
  constructor(e, t = {
    ns: ["translation"],
    defaultNS: "translation"
  }) {
    super(), this.data = e || {}, this.options = t, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0);
  }
  addNamespaces(e) {
    this.options.ns.includes(e) || this.options.ns.push(e);
  }
  removeNamespaces(e) {
    const t = this.options.ns.indexOf(e);
    t > -1 && this.options.ns.splice(t, 1);
  }
  getResource(e, t, s, i = {}) {
    const n = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator, r = i.ignoreJSONStructure !== void 0 ? i.ignoreJSONStructure : this.options.ignoreJSONStructure;
    let o;
    e.includes(".") ? o = e.split(".") : (o = [e, t], s && (Array.isArray(s) ? o.push(...s) : d(s) && n ? o.push(...s.split(n)) : o.push(s)));
    const l = _(this.data, o);
    return !l && !t && !s && e.includes(".") && (e = o[0], t = o[1], s = o.slice(2).join(".")), l || !r || !d(s) ? l : ee(this.data?.[e]?.[t], s, n);
  }
  addResource(e, t, s, i, n = {
    silent: !1
  }) {
    const r = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator;
    let o = [e, t];
    s && (o = o.concat(r ? s.split(r) : s)), e.includes(".") && (o = e.split("."), i = t, t = o[1]), this.addNamespaces(t), oe(this.data, o, i), n.silent || this.emit("added", e, t, s, i);
  }
  addResources(e, t, s, i = {
    silent: !1
  }) {
    for (const n in s)
      (d(s[n]) || Array.isArray(s[n])) && this.addResource(e, t, n, s[n], {
        silent: !0
      });
    i.silent || this.emit("added", e, t, s);
  }
  addResourceBundle(e, t, s, i, n, r = {
    silent: !1,
    skipCopy: !1
  }) {
    let o = [e, t];
    e.includes(".") && (o = e.split("."), i = s, s = t, t = o[1]), this.addNamespaces(t);
    let l = _(this.data, o) || {};
    r.skipCopy || (s = JSON.parse(JSON.stringify(s))), i ? we(l, s, n) : l = {
      ...l,
      ...s
    }, oe(this.data, o, l), r.silent || this.emit("added", e, t, s);
  }
  removeResourceBundle(e, t) {
    this.hasResourceBundle(e, t) && delete this.data[e][t], this.removeNamespaces(t), this.emit("removed", e, t);
  }
  hasResourceBundle(e, t) {
    return this.getResource(e, t) !== void 0;
  }
  getResourceBundle(e, t) {
    return t || (t = this.options.defaultNS), this.getResource(e, t);
  }
  getDataByLanguage(e) {
    return this.data[e];
  }
  hasLanguageSomeTranslations(e) {
    const t = this.getDataByLanguage(e);
    return !!(t && Object.keys(t) || []).find((i) => t[i] && Object.keys(t[i]).length > 0);
  }
  toJSON() {
    return this.data;
  }
}
var Le = {
  processors: {},
  addPostProcessor(a) {
    this.processors[a.name] = a;
  },
  handle(a, e, t, s, i) {
    return a.forEach((n) => {
      e = this.processors[n]?.process(e, t, s, i) ?? e;
    }), e;
  }
};
const ve = /* @__PURE__ */ Symbol("i18next/PATH_KEY");
function Ve() {
  const a = [], e = /* @__PURE__ */ Object.create(null);
  let t;
  return e.get = (s, i) => (t?.revoke?.(), i === ve ? a : (a.push(i), t = Proxy.revocable(s, e), t.proxy)), Proxy.revocable(/* @__PURE__ */ Object.create(null), e).proxy;
}
function K(a, e) {
  const {
    [ve]: t
  } = a(Ve()), s = e?.keySeparator ?? ".", i = e?.nsSeparator ?? ":", n = e?.enableSelector === "strict";
  if (t.length > 1 && i) {
    const r = e?.ns, o = n ? Array.isArray(r) ? r : r ? [r] : null : Array.isArray(r) ? r : null;
    if (o && (n ? o : o.length > 1 ? o.slice(1) : []).includes(t[0]))
      return `${t[0]}${i}${t.slice(1).join(s)}`;
  }
  return t.join(s);
}
const G = (a) => !d(a) && typeof a != "boolean" && typeof a != "number";
class Y extends q {
  constructor(e, t = {}) {
    super(), Pe(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], e, this), this.options = t, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = P.create("translator"), this.checkedLoadedFor = {};
  }
  changeLanguage(e) {
    e && (this.language = e);
  }
  exists(e, t = {
    interpolation: {}
  }) {
    const s = {
      ...t
    };
    if (e == null) return !1;
    const i = this.resolve(e, s);
    if (i?.res === void 0) return !1;
    const n = G(i.res);
    return !(s.returnObjects === !1 && n);
  }
  extractFromKey(e, t) {
    let s = t.nsSeparator !== void 0 ? t.nsSeparator : this.options.nsSeparator;
    s === void 0 && (s = ":");
    const i = t.keySeparator !== void 0 ? t.keySeparator : this.options.keySeparator;
    let n = t.ns || this.options.defaultNS || [];
    const r = s && e.includes(s), o = !this.options.userDefinedKeySeparator && !t.keySeparator && !this.options.userDefinedNsSeparator && !t.nsSeparator && !Ae(e, s, i);
    if (r && !o) {
      const l = e.match(this.interpolator.nestingRegexp);
      if (l && l.length > 0)
        return {
          key: e,
          namespaces: d(n) ? [n] : n
        };
      const u = e.split(s);
      (s !== i || s === i && this.options.ns.includes(u[0])) && (n = u.shift()), e = u.join(i);
    }
    return {
      key: e,
      namespaces: d(n) ? [n] : n
    };
  }
  translate(e, t, s) {
    let i = typeof t == "object" ? {
      ...t
    } : t;
    if (typeof i != "object" && this.options.overloadTranslationOptionHandler && (i = this.options.overloadTranslationOptionHandler(arguments)), typeof i == "object" && (i = {
      ...i
    }), i || (i = {}), e == null) return "";
    typeof e == "function" && (e = K(e, {
      ...this.options,
      ...i
    })), Array.isArray(e) || (e = [String(e)]), e = e.map((S) => typeof S == "function" ? K(S, {
      ...this.options,
      ...i
    }) : String(S));
    const n = i.returnDetails !== void 0 ? i.returnDetails : this.options.returnDetails, r = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator, {
      key: o,
      namespaces: l
    } = this.extractFromKey(e[e.length - 1], i), u = l[l.length - 1];
    let c = i.nsSeparator !== void 0 ? i.nsSeparator : this.options.nsSeparator;
    c === void 0 && (c = ":");
    const f = i.lng || this.language, h = i.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
    if (f?.toLowerCase() === "cimode")
      return h ? n ? {
        res: `${u}${c}${o}`,
        usedKey: o,
        exactUsedKey: o,
        usedLng: f,
        usedNS: u,
        usedParams: this.getUsedParamsDetails(i)
      } : `${u}${c}${o}` : n ? {
        res: o,
        usedKey: o,
        exactUsedKey: o,
        usedLng: f,
        usedNS: u,
        usedParams: this.getUsedParamsDetails(i)
      } : o;
    const p = this.resolve(e, i);
    let g = p?.res;
    const m = p?.usedKey || o, x = p?.exactUsedKey || o, v = ["[object Number]", "[object Function]", "[object RegExp]"], y = i.joinArrays !== void 0 ? i.joinArrays : this.options.joinArrays, E = !this.i18nFormat || this.i18nFormat.handleAsObject, w = i.count !== void 0 && !d(i.count), N = Y.hasDefaultValue(i), D = w ? this.pluralResolver.getSuffix(f, i.count, i) : "", T = i.ordinal && w ? this.pluralResolver.getSuffix(f, i.count, {
      ordinal: !1
    }) : "", te = w && !i.ordinal && i.count === 0, F = te && i[`defaultValue${this.options.pluralSeparator}zero`] || i[`defaultValue${D}`] || i[`defaultValue${T}`] || i.defaultValue;
    let k = g;
    E && !g && N && (k = F);
    const $e = G(k), Ce = Object.prototype.toString.apply(k);
    if (E && k && $e && !v.includes(Ce) && !(d(y) && Array.isArray(k))) {
      if (!i.returnObjects && !this.options.returnObjects) {
        this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
        const S = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(m, k, {
          ...i,
          ns: l
        }) : `key '${o} (${this.language})' returned an object instead of string.`;
        return n ? (p.res = S, p.usedParams = this.getUsedParamsDetails(i), p) : S;
      }
      if (r) {
        const S = Array.isArray(k), O = S ? [] : {}, se = S ? x : m;
        for (const $ in k)
          if (Object.prototype.hasOwnProperty.call(k, $)) {
            const C = `${se}${r}${$}`;
            N && !g ? O[$] = this.translate(C, {
              ...i,
              defaultValue: G(F) ? F[$] : void 0,
              joinArrays: !1,
              ns: l
            }) : O[$] = this.translate(C, {
              ...i,
              joinArrays: !1,
              ns: l
            }), O[$] === C && (O[$] = k[$]);
          }
        g = O;
      }
    } else if (E && d(y) && Array.isArray(g))
      g = g.join(y), g && (g = this.extendTranslation(g, e, i, s));
    else {
      let S = !1, O = !1;
      !this.isValidLookup(g) && N && (S = !0, g = F), this.isValidLookup(g) || (O = !0, g = o);
      const $ = (i.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && O ? void 0 : g, C = N && F !== g && this.options.updateMissing;
      if (O || S || C) {
        if (this.logger.log(C ? "updateKey" : "missingKey", f, u, w && !C ? `${o}${this.pluralResolver.getSuffix(f, i.count, i)}` : o, C ? F : g), r) {
          const L = this.resolve(o, {
            ...i,
            keySeparator: !1
          });
          L && L.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
        }
        let V = [];
        const J = this.languageUtils.getFallbackCodes(this.options.fallbackLng, i.lng || this.language);
        if (this.options.saveMissingTo === "fallback" && J && J[0])
          for (let L = 0; L < J.length; L++)
            V.push(J[L]);
        else this.options.saveMissingTo === "all" ? V = this.languageUtils.toResolveHierarchy(i.lng || this.language) : V.push(i.lng || this.language);
        const ie = (L, j, U) => {
          const ne = N && U !== g ? U : $;
          this.options.missingKeyHandler ? this.options.missingKeyHandler(L, u, j, ne, C, i) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(L, u, j, ne, C, i), this.emit("missingKey", L, u, j, g);
        };
        this.options.saveMissing && (this.options.saveMissingPlurals && w ? V.forEach((L) => {
          const j = this.pluralResolver.getSuffixes(L, i);
          te && i[`defaultValue${this.options.pluralSeparator}zero`] && !j.includes(`${this.options.pluralSeparator}zero`) && j.push(`${this.options.pluralSeparator}zero`), j.forEach((U) => {
            ie([L], o + U, i[`defaultValue${U}`] || F);
          });
        }) : ie(V, o, F));
      }
      g = this.extendTranslation(g, e, i, p, s), O && g === o && this.options.appendNamespaceToMissingKey && (g = `${u}${c}${o}`), (O || S) && this.options.parseMissingKeyHandler && (g = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${u}${c}${o}` : o, S ? g : void 0, i));
    }
    return n ? (p.res = g, p.usedParams = this.getUsedParamsDetails(i), p) : g;
  }
  extendTranslation(e, t, s, i, n) {
    if (this.i18nFormat?.parse)
      e = this.i18nFormat.parse(e, {
        ...this.options.interpolation.defaultVariables,
        ...s
      }, s.lng || this.language || i.usedLng, i.usedNS, i.usedKey, {
        resolved: i
      });
    else if (!s.skipInterpolation) {
      s.interpolation && this.interpolator.init({
        ...s,
        interpolation: {
          ...this.options.interpolation,
          ...s.interpolation
        }
      });
      const l = d(e) && (s?.interpolation?.skipOnVariables !== void 0 ? s.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
      let u;
      if (l) {
        const f = e.match(this.interpolator.nestingRegexp);
        u = f && f.length;
      }
      let c = s.replace && !d(s.replace) ? s.replace : s;
      if (this.options.interpolation.defaultVariables && (c = {
        ...this.options.interpolation.defaultVariables,
        ...c
      }), e = this.interpolator.interpolate(e, c, s.lng || this.language || i.usedLng, s), l) {
        const f = e.match(this.interpolator.nestingRegexp), h = f && f.length;
        u < h && (s.nest = !1);
      }
      !s.lng && i && i.res && (s.lng = this.language || i.usedLng), s.nest !== !1 && (e = this.interpolator.nest(e, (...f) => n?.[0] === f[0] && !s.context ? (this.logger.warn(`It seems you are nesting recursively key: ${f[0]} in key: ${t[0]}`), null) : this.translate(...f, t), s)), s.interpolation && this.interpolator.reset();
    }
    const r = s.postProcess || this.options.postProcess, o = d(r) ? [r] : r;
    return e != null && o?.length && s.applyPostProcessor !== !1 && (e = Le.handle(o, e, t, this.options && this.options.postProcessPassResolved ? {
      i18nResolved: {
        ...i,
        usedParams: this.getUsedParamsDetails(s)
      },
      ...s
    } : s, this)), e;
  }
  resolve(e, t = {}) {
    let s, i, n, r, o;
    return d(e) && (e = [e]), Array.isArray(e) && (e = e.map((l) => typeof l == "function" ? K(l, {
      ...this.options,
      ...t
    }) : l)), e.forEach((l) => {
      if (this.isValidLookup(s)) return;
      const u = this.extractFromKey(l, t), c = u.key;
      i = c;
      let f = u.namespaces;
      this.options.fallbackNS && (f = f.concat(this.options.fallbackNS));
      const h = t.count !== void 0 && !d(t.count), p = h && !t.ordinal && t.count === 0, g = t.context !== void 0 && (d(t.context) || typeof t.context == "number") && t.context !== "", m = t.lngs ? t.lngs : this.languageUtils.toResolveHierarchy(t.lng || this.language, t.fallbackLng);
      f.forEach((x) => {
        this.isValidLookup(s) || (o = x, !this.checkedLoadedFor[`${m[0]}-${x}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(o) && (this.checkedLoadedFor[`${m[0]}-${x}`] = !0, this.logger.warn(`key "${i}" for languages "${m.join(", ")}" won't get resolved as namespace "${o}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), m.forEach((v) => {
          if (this.isValidLookup(s)) return;
          r = v;
          const y = [c];
          if (this.i18nFormat?.addLookupKeys)
            this.i18nFormat.addLookupKeys(y, c, v, x, t);
          else {
            let w;
            h && (w = this.pluralResolver.getSuffix(v, t.count, t));
            const N = `${this.options.pluralSeparator}zero`, D = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
            if (h && (t.ordinal && w.startsWith(D) && y.push(c + w.replace(D, this.options.pluralSeparator)), y.push(c + w), p && y.push(c + N)), g) {
              const T = `${c}${this.options.contextSeparator || "_"}${t.context}`;
              y.push(T), h && (t.ordinal && w.startsWith(D) && y.push(T + w.replace(D, this.options.pluralSeparator)), y.push(T + w), p && y.push(T + N));
            }
          }
          let E;
          for (; E = y.pop(); )
            this.isValidLookup(s) || (n = E, s = this.getResource(v, x, E, t));
        }));
      });
    }), {
      res: s,
      usedKey: i,
      exactUsedKey: n,
      usedLng: r,
      usedNS: o
    };
  }
  isValidLookup(e) {
    return e !== void 0 && !(!this.options.returnNull && e === null) && !(!this.options.returnEmptyString && e === "");
  }
  getResource(e, t, s, i = {}) {
    return this.i18nFormat?.getResource ? this.i18nFormat.getResource(e, t, s, i) : this.resourceStore.getResource(e, t, s, i);
  }
  getUsedParamsDetails(e = {}) {
    const t = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"], s = e.replace && !d(e.replace);
    let i = s ? e.replace : e;
    if (s && typeof e.count < "u" && (i = {
      ...i,
      count: e.count
    }), this.options.interpolation.defaultVariables && (i = {
      ...this.options.interpolation.defaultVariables,
      ...i
    }), !s) {
      i = {
        ...i
      };
      for (const n of t)
        delete i[n];
    }
    return i;
  }
  static hasDefaultValue(e) {
    const t = "defaultValue";
    for (const s in e)
      if (Object.prototype.hasOwnProperty.call(e, s) && s.startsWith(t) && e[s] !== void 0)
        return !0;
    return !1;
  }
}
class ue {
  constructor(e) {
    this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = P.create("languageUtils"), this.resolveHierarchyCache = {};
  }
  clearCache() {
    this.resolveHierarchyCache = {};
  }
  getScriptPartFromCode(e) {
    if (e = B(e), !e || !e.includes("-")) return null;
    const t = e.split("-");
    return t.length === 2 || (t.pop(), t[t.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(t.join("-"));
  }
  getLanguagePartFromCode(e) {
    if (e = B(e), !e || !e.includes("-")) return e;
    const t = e.split("-");
    return this.formatLanguageCode(t[0]);
  }
  formatLanguageCode(e) {
    if (d(e) && e.includes("-")) {
      let t;
      try {
        t = Intl.getCanonicalLocales(e)[0];
      } catch {
      }
      return t && this.options.lowerCaseLng && (t = t.toLowerCase()), t || (this.options.lowerCaseLng ? e.toLowerCase() : e);
    }
    return this.options.cleanCode || this.options.lowerCaseLng ? e.toLowerCase() : e;
  }
  isSupportedCode(e) {
    return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (e = this.getLanguagePartFromCode(e)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.includes(e);
  }
  getBestMatchFromCodes(e) {
    if (!e) return null;
    let t;
    return e.forEach((s) => {
      if (t) return;
      const i = this.formatLanguageCode(s);
      (!this.options.supportedLngs || this.isSupportedCode(i)) && (t = i);
    }), !t && this.options.supportedLngs && e.forEach((s) => {
      if (t) return;
      const i = this.getScriptPartFromCode(s);
      if (this.isSupportedCode(i)) return t = i;
      const n = this.getLanguagePartFromCode(s);
      if (this.isSupportedCode(n)) return t = n;
      t = this.options.supportedLngs.find((r) => r === n ? !0 : !r.includes("-") && !n.includes("-") ? !1 : !!(r.includes("-") && !n.includes("-") && r.slice(0, r.indexOf("-")) === n || r.startsWith(n) && n.length > 1));
    }), t || (t = this.getFallbackCodes(this.options.fallbackLng)[0]), t;
  }
  getFallbackCodes(e, t) {
    if (!e) return [];
    if (typeof e == "function" && (e = e(t)), d(e) && (e = [e]), Array.isArray(e)) return e;
    if (!t) return e.default || [];
    let s = e[t];
    return s || (s = e[this.getScriptPartFromCode(t)]), s || (s = e[this.formatLanguageCode(t)]), s || (s = e[this.getLanguagePartFromCode(t)]), s || (s = e.default), s || [];
  }
  toResolveHierarchy(e, t) {
    const s = this.options.fallbackLng, i = Array.isArray(s) ? s.join("|") : s;
    i !== this._cachedFallbackLng && (this.resolveHierarchyCache = {}, this._cachedFallbackLng = i);
    const n = t === void 0 || t === !1 || d(t), r = t === void 0 && typeof this.options.fallbackLng == "function", o = d(e) && n && !r;
    let l = null;
    if (o) {
      let h;
      t === void 0 ? h = "undefined" : t === !1 ? h = "boolean:false" : h = `string:${t}`, l = `${e.length}:${e}|${h}`;
    }
    if (l !== null) {
      const h = this.resolveHierarchyCache[l];
      if (h !== void 0) return h.slice();
    }
    const u = this.getFallbackCodes((t === !1 ? [] : t) || this.options.fallbackLng || [], e), c = [], f = (h) => {
      h && (this.isSupportedCode(h) ? c.push(h) : this.logger.warn(`rejecting language code not found in supportedLngs: ${h}`));
    };
    return d(e) && (e.includes("-") || e.includes("_")) ? (this.options.load !== "languageOnly" && f(this.formatLanguageCode(e)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && f(this.getScriptPartFromCode(e)), this.options.load !== "currentOnly" && f(this.getLanguagePartFromCode(e))) : d(e) && f(this.formatLanguageCode(e)), u.forEach((h) => {
      c.includes(h) || f(this.formatLanguageCode(h));
    }), l !== null ? (this.resolveHierarchyCache[l] = c, c.slice()) : c;
  }
}
const ce = {
  zero: 0,
  one: 1,
  two: 2,
  few: 3,
  many: 4,
  other: 5
}, fe = {
  select: (a) => a === 1 ? "one" : "other",
  resolvedOptions: () => ({
    pluralCategories: ["one", "other"]
  })
};
class Ue {
  constructor(e, t = {}) {
    this.languageUtils = e, this.options = t, this.logger = P.create("pluralResolver"), this.pluralRulesCache = {};
  }
  clearCache() {
    this.pluralRulesCache = {};
  }
  getRule(e, t = {}) {
    const s = B(e === "dev" ? "en" : e), i = t.ordinal ? "ordinal" : "cardinal", n = JSON.stringify({
      cleanedCode: s,
      type: i
    });
    if (n in this.pluralRulesCache)
      return this.pluralRulesCache[n];
    let r;
    try {
      r = new Intl.PluralRules(s, {
        type: i
      });
    } catch {
      if (typeof Intl > "u")
        return this.logger.error("No Intl support, please use an Intl polyfill!"), fe;
      if (!e.match(/-|_/)) return fe;
      const l = this.languageUtils.getLanguagePartFromCode(e);
      r = this.getRule(l, t);
    }
    return this.pluralRulesCache[n] = r, r;
  }
  needsPlural(e, t = {}) {
    let s = this.getRule(e, t);
    return s || (s = this.getRule("dev", t)), s?.resolvedOptions().pluralCategories.length > 1;
  }
  getPluralFormsOfKey(e, t, s = {}) {
    return this.getSuffixes(e, s).map((i) => `${t}${i}`);
  }
  getSuffixes(e, t = {}) {
    let s = this.getRule(e, t);
    return s || (s = this.getRule("dev", t)), s ? s.resolvedOptions().pluralCategories.sort((i, n) => ce[i] - ce[n]).map((i) => `${this.options.prepend}${t.ordinal ? `ordinal${this.options.prepend}` : ""}${i}`) : [];
  }
  getSuffix(e, t, s = {}) {
    const i = this.getRule(e, s);
    return i ? `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""}${i.select(t)}` : (this.logger.warn(`no plural rule found for: ${e}`), this.getSuffix("dev", t, s));
  }
}
const he = (a, e, t, s = ".", i = !0) => {
  let n = Fe(a, e, t);
  return !n && i && d(t) && (n = ee(a, t, s), n === void 0 && (n = ee(e, t, s))), n;
}, de = (a) => a.replace(/\$/g, "$$$$");
class ge {
  constructor(e = {}) {
    this.logger = P.create("interpolator"), this.options = e, this.format = e?.interpolation?.format || ((t) => t), this.init(e);
  }
  init(e = {}) {
    e.interpolation || (e.interpolation = {
      escapeValue: !0
    });
    const {
      escape: t,
      escapeValue: s,
      useRawValueToEscape: i,
      prefix: n,
      prefixEscaped: r,
      suffix: o,
      suffixEscaped: l,
      formatSeparator: u,
      unescapeSuffix: c,
      unescapePrefix: f,
      nestingPrefix: h,
      nestingPrefixEscaped: p,
      nestingSuffix: g,
      nestingSuffixEscaped: m,
      nestingOptionsSeparator: x,
      maxReplaces: v,
      alwaysFormat: y
    } = e.interpolation;
    this.escape = t !== void 0 ? t : je, this.escapeValue = s !== void 0 ? s : !0, this.useRawValueToEscape = i !== void 0 ? i : !1, this.prefix = n ? R(n) : r || "{{", this.suffix = o ? R(o) : l || "}}", this.formatSeparator = u || ",", this.unescapePrefix = c ? "" : f ? R(f) : "-", this.unescapeSuffix = this.unescapePrefix ? "" : c ? R(c) : "", this.nestingPrefix = h ? R(h) : p || R("$t("), this.nestingSuffix = g ? R(g) : m || R(")"), this.nestingOptionsSeparator = x || ",", this.maxReplaces = v || 1e3, this.alwaysFormat = y !== void 0 ? y : !1, this.resetRegExp();
  }
  reset() {
    this.options && this.init(this.options);
  }
  resetRegExp() {
    const e = (t, s) => t?.source === s ? (t.lastIndex = 0, t) : new RegExp(s, "g");
    this.regexp = e(this.regexp, `${this.prefix}(.+?)${this.suffix}`), this.regexpUnescape = e(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`), this.nestingRegexp = e(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
  }
  interpolate(e, t, s, i) {
    let n, r, o;
    const l = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}, u = (p) => {
      if (!p.includes(this.formatSeparator)) {
        const v = he(t, l, p, this.options.keySeparator, this.options.ignoreJSONStructure);
        return this.alwaysFormat ? this.format(v, void 0, s, {
          ...i,
          ...t,
          interpolationkey: p
        }) : v;
      }
      const g = p.split(this.formatSeparator), m = g.shift().trim(), x = g.join(this.formatSeparator).trim();
      return this.format(he(t, l, m, this.options.keySeparator, this.options.ignoreJSONStructure), x, s, {
        ...i,
        ...t,
        interpolationkey: m
      });
    };
    this.resetRegExp(), !this.escapeValue && typeof e == "string" && /\$t\([^)]*\{[^}]*\{\{/.test(e) && this.logger.warn("nesting options string contains interpolated variables with escapeValue: false — if any of those values are attacker-controlled they can inject additional nesting options (e.g. redirect lng/ns). Sanitise untrusted input before passing it to t(), or keep escapeValue: true.");
    const c = i?.missingInterpolationHandler || this.options.missingInterpolationHandler, f = i?.interpolation?.skipOnVariables !== void 0 ? i.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
    return [{
      regex: this.regexpUnescape,
      safeValue: (p) => p
    }, {
      regex: this.regexp,
      safeValue: (p) => this.escapeValue ? this.escape(p) : p
    }].forEach((p) => {
      for (o = 0; n = p.regex.exec(e); ) {
        const g = n[1].trim();
        if (r = u(g), r === void 0)
          if (typeof c == "function") {
            const x = c(e, n, i);
            r = d(x) ? x : "";
          } else if (i && Object.prototype.hasOwnProperty.call(i, g))
            r = "";
          else if (f) {
            r = n[0];
            continue;
          } else
            this.logger.warn(`missed to pass in variable ${g} for interpolating ${e}`), r = "";
        else !d(r) && !this.useRawValueToEscape && (r = Z(r));
        const m = p.safeValue(r);
        if (e = e.replace(n[0], de(m)), f ? (p.regex.lastIndex += m.length, p.regex.lastIndex -= n[0].length) : p.regex.lastIndex = 0, o++, o >= this.maxReplaces)
          break;
      }
    }), e;
  }
  nest(e, t, s = {}) {
    let i, n, r;
    const o = (l, u) => {
      const c = this.nestingOptionsSeparator;
      if (!l.includes(c)) return l;
      const f = l.split(new RegExp(`${R(c)}[ ]*{`));
      let h = `{${f[1]}`;
      l = f[0], h = this.interpolate(h, r);
      const p = h.match(/'/g), g = h.match(/"/g);
      ((p?.length ?? 0) % 2 === 0 && !g || (g?.length ?? 0) % 2 !== 0) && (h = h.replace(/'/g, '"'));
      try {
        r = JSON.parse(h), u && (r = {
          ...u,
          ...r
        });
      } catch (m) {
        return this.logger.warn(`failed parsing options string in nesting for key ${l}`, m), `${l}${c}${h}`;
      }
      return r.defaultValue && r.defaultValue.includes(this.prefix) && delete r.defaultValue, l;
    };
    for (; i = this.nestingRegexp.exec(e); ) {
      let l = [];
      r = {
        ...s
      }, r = r.replace && !d(r.replace) ? r.replace : r, r.applyPostProcessor = !1, delete r.defaultValue;
      const u = /{.*}/s.test(i[1]) ? i[1].lastIndexOf("}") + 1 : i[1].indexOf(this.formatSeparator);
      if (u !== -1 && (l = i[1].slice(u).split(this.formatSeparator).map((c) => c.trim()).filter(Boolean), i[1] = i[1].slice(0, u)), n = t(o.call(this, i[1].trim(), r), r), n && i[0] === e && !d(n)) return n;
      d(n) || (n = Z(n)), n || (this.logger.warn(`missed to resolve ${i[1]} for nesting ${e}`), n = ""), l.length && (n = l.reduce((c, f) => this.format(c, f, s.lng, {
        ...s,
        interpolationkey: i[1].trim()
      }), n.trim())), e = e.replace(i[0], de(Z(n))), this.regexp.lastIndex = 0;
    }
    return e;
  }
}
const He = (a) => {
  let e = a.toLowerCase().trim();
  const t = {};
  if (a.includes("(")) {
    const s = a.split("(");
    e = s[0].toLowerCase().trim();
    const i = s[1].slice(0, -1);
    e === "currency" && !i.includes(":") ? t.currency || (t.currency = i.trim()) : e === "relativetime" && !i.includes(":") ? t.range || (t.range = i.trim()) : i.split(";").forEach((r) => {
      if (r) {
        const [o, ...l] = r.split(":"), u = l.join(":").trim().replace(/^'+|'+$/g, ""), c = o.trim();
        t[c] || (t[c] = u), u === "false" && (t[c] = !1), u === "true" && (t[c] = !0), isNaN(u) || (t[c] = parseInt(u, 10));
      }
    });
  }
  return {
    formatName: e,
    formatOptions: t
  };
}, pe = (a) => {
  const e = {};
  return (t, s, i) => {
    let n = i;
    i && i.interpolationkey && i.formatParams && i.formatParams[i.interpolationkey] && i[i.interpolationkey] && (n = {
      ...n,
      [i.interpolationkey]: void 0
    });
    const r = s + JSON.stringify(n);
    let o = e[r];
    return o || (o = a(B(s), i), e[r] = o), o(t);
  };
}, Me = (a) => (e, t, s) => a(B(t), s)(e);
class ze {
  constructor(e = {}) {
    this.logger = P.create("formatter"), this.options = e, this.init(e);
  }
  init(e, t = {
    interpolation: {}
  }) {
    this.formatSeparator = t.interpolation.formatSeparator || ",";
    const s = t.cacheInBuiltFormats ? pe : Me;
    this.formats = {
      number: s((i, n) => {
        const r = new Intl.NumberFormat(i, {
          ...n
        });
        return (o) => r.format(o);
      }),
      currency: s((i, n) => {
        const r = new Intl.NumberFormat(i, {
          ...n,
          style: "currency"
        });
        return (o) => r.format(o);
      }),
      datetime: s((i, n) => {
        const r = new Intl.DateTimeFormat(i, {
          ...n
        });
        return (o) => r.format(o);
      }),
      relativetime: s((i, n) => {
        const r = new Intl.RelativeTimeFormat(i, {
          ...n
        });
        return (o) => r.format(o, n.range || "day");
      }),
      list: s((i, n) => {
        const r = new Intl.ListFormat(i, {
          ...n
        });
        return (o) => r.format(o);
      })
    };
  }
  add(e, t) {
    this.formats[e.toLowerCase().trim()] = t;
  }
  addCached(e, t) {
    this.formats[e.toLowerCase().trim()] = pe(t);
  }
  format(e, t, s, i = {}) {
    if (!t || e == null) return e;
    const n = t.split(this.formatSeparator), r = [];
    for (let l = 0; l < n.length; l++) {
      let u = n[l];
      for (; u.indexOf("(") > -1 && !u.includes(")") && l + 1 < n.length; )
        u = `${u}${this.formatSeparator}${n[++l]}`;
      r.push(u);
    }
    return r.reduce((l, u) => {
      const {
        formatName: c,
        formatOptions: f
      } = He(u);
      if (this.formats[c]) {
        let h = l;
        try {
          const p = i?.formatParams?.[i.interpolationkey] || {}, g = p.locale || p.lng || i.locale || i.lng || s;
          h = this.formats[c](l, g, {
            ...f,
            ...i,
            ...p
          });
        } catch (p) {
          this.logger.warn(p);
        }
        return h;
      } else
        this.logger.warn(`there was no format function for ${c}`);
      return l;
    }, e);
  }
}
const Be = (a, e) => {
  a.pending[e] !== void 0 && (delete a.pending[e], a.pendingCount--);
};
class Je extends q {
  constructor(e, t, s, i = {}) {
    super(), this.backend = e, this.store = t, this.services = s, this.languageUtils = s.languageUtils, this.options = i, this.logger = P.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = i.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = i.maxRetries >= 0 ? i.maxRetries : 5, this.retryTimeout = i.retryTimeout >= 1 ? i.retryTimeout : 350, this.state = {}, this.queue = [], this.backend?.init?.(s, i.backend, i);
  }
  queueLoad(e, t, s, i) {
    const n = {}, r = {}, o = {}, l = {};
    return e.forEach((u) => {
      let c = !0;
      t.forEach((f) => {
        const h = `${u}|${f}`;
        !s.reload && this.store.hasResourceBundle(u, f) ? this.state[h] = 2 : this.state[h] < 0 || (this.state[h] === 1 ? r[h] === void 0 && (r[h] = !0) : (this.state[h] = 1, c = !1, r[h] === void 0 && (r[h] = !0), n[h] === void 0 && (n[h] = !0), l[f] === void 0 && (l[f] = !0)));
      }), c || (o[u] = !0);
    }), (Object.keys(n).length || Object.keys(r).length) && this.queue.push({
      pending: r,
      pendingCount: Object.keys(r).length,
      loaded: {},
      errors: [],
      callback: i
    }), {
      toLoad: Object.keys(n),
      pending: Object.keys(r),
      toLoadLanguages: Object.keys(o),
      toLoadNamespaces: Object.keys(l)
    };
  }
  loaded(e, t, s) {
    const i = e.split("|"), n = i[0], r = i[1];
    t && this.emit("failedLoading", n, r, t), !t && s && this.store.addResourceBundle(n, r, s, void 0, void 0, {
      skipCopy: !0
    }), this.state[e] = t ? -1 : 2, t && s && (this.state[e] = 0);
    const o = {};
    this.queue.forEach((l) => {
      Ne(l.loaded, [n], r), Be(l, e), t && l.errors.push(t), l.pendingCount === 0 && !l.done && (Object.keys(l.loaded).forEach((u) => {
        o[u] || (o[u] = {});
        const c = l.loaded[u];
        c.length && c.forEach((f) => {
          o[u][f] === void 0 && (o[u][f] = !0);
        });
      }), l.done = !0, l.errors.length ? l.callback(l.errors) : l.callback());
    }), this.emit("loaded", o), this.queue = this.queue.filter((l) => !l.done);
  }
  read(e, t, s, i = 0, n = this.retryTimeout, r) {
    if (!e.length) return r(null, {});
    if (this.readingCalls >= this.maxParallelReads) {
      this.waitingReads.push({
        lng: e,
        ns: t,
        fcName: s,
        tried: i,
        wait: n,
        callback: r
      });
      return;
    }
    this.readingCalls++;
    const o = (u, c) => {
      if (this.readingCalls--, this.waitingReads.length > 0) {
        const f = this.waitingReads.shift();
        this.read(f.lng, f.ns, f.fcName, f.tried, f.wait, f.callback);
      }
      if (u && c && i < this.maxRetries) {
        setTimeout(() => {
          this.read(e, t, s, i + 1, n * 2, r);
        }, n);
        return;
      }
      r(u, c);
    }, l = this.backend[s].bind(this.backend);
    if (l.length === 2) {
      try {
        const u = l(e, t);
        u && typeof u.then == "function" ? u.then((c) => o(null, c)).catch(o) : o(null, u);
      } catch (u) {
        o(u);
      }
      return;
    }
    return l(e, t, o);
  }
  prepareLoading(e, t, s = {}, i) {
    if (!this.backend)
      return this.logger.warn("No backend was added via i18next.use. Will not load resources."), i && i();
    d(e) && (e = this.languageUtils.toResolveHierarchy(e)), d(t) && (t = [t]);
    const n = this.queueLoad(e, t, s, i);
    if (!n.toLoad.length)
      return n.pending.length || i(), null;
    n.toLoad.forEach((r) => {
      this.loadOne(r);
    });
  }
  load(e, t, s) {
    this.prepareLoading(e, t, {}, s);
  }
  reload(e, t, s) {
    this.prepareLoading(e, t, {
      reload: !0
    }, s);
  }
  loadOne(e, t = "") {
    const s = e.split("|"), i = s[0], n = s[1];
    this.read(i, n, "read", void 0, void 0, (r, o) => {
      r && this.logger.warn(`${t}loading namespace ${n} for language ${i} failed`, r), !r && o && this.logger.log(`${t}loaded namespace ${n} for language ${i}`, o), this.loaded(e, r, o);
    });
  }
  saveMissing(e, t, s, i, n, r = {}, o = () => {
  }) {
    if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(t)) {
      this.logger.warn(`did not save key "${s}" as the namespace "${t}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
      return;
    }
    if (!(s == null || s === "")) {
      if (this.backend?.create) {
        const l = {
          ...r,
          isUpdate: n
        }, u = this.backend.create.bind(this.backend);
        if (u.length < 6)
          try {
            let c;
            u.length === 5 ? c = u(e, t, s, i, l) : c = u(e, t, s, i), c && typeof c.then == "function" ? c.then((f) => o(null, f)).catch(o) : o(null, c);
          } catch (c) {
            o(c);
          }
        else
          u(e, t, s, i, o, l);
      }
      !e || !e[0] || this.store.addResource(e[0], t, s, i);
    }
  }
}
const X = () => ({
  debug: !1,
  initAsync: !0,
  ns: ["translation"],
  defaultNS: ["translation"],
  fallbackLng: ["dev"],
  fallbackNS: !1,
  supportedLngs: !1,
  nonExplicitSupportedLngs: !1,
  load: "all",
  preload: !1,
  keySeparator: ".",
  nsSeparator: ":",
  pluralSeparator: "_",
  contextSeparator: "_",
  enableSelector: !1,
  partialBundledLanguages: !1,
  saveMissing: !1,
  updateMissing: !1,
  saveMissingTo: "fallback",
  saveMissingPlurals: !0,
  missingKeyHandler: !1,
  missingInterpolationHandler: !1,
  postProcess: !1,
  postProcessPassResolved: !1,
  returnNull: !1,
  returnEmptyString: !0,
  returnObjects: !1,
  joinArrays: !1,
  returnedObjectHandler: !1,
  parseMissingKeyHandler: !1,
  appendNamespaceToMissingKey: !1,
  appendNamespaceToCIMode: !1,
  overloadTranslationOptionHandler: (a) => {
    let e = {};
    if (typeof a[1] == "object" && (e = a[1]), d(a[1]) && (e.defaultValue = a[1]), d(a[2]) && (e.tDescription = a[2]), typeof a[2] == "object" || typeof a[3] == "object") {
      const t = a[3] || a[2];
      Object.keys(t).forEach((s) => {
        e[s] = t[s];
      });
    }
    return e;
  },
  interpolation: {
    escapeValue: !0,
    prefix: "{{",
    suffix: "}}",
    formatSeparator: ",",
    unescapePrefix: "-",
    nestingPrefix: "$t(",
    nestingSuffix: ")",
    nestingOptionsSeparator: ",",
    maxReplaces: 1e3,
    skipOnVariables: !0
  },
  cacheInBuiltFormats: !0
}), me = (a) => (d(a.ns) && (a.ns = [a.ns]), d(a.fallbackLng) && (a.fallbackLng = [a.fallbackLng]), d(a.fallbackNS) && (a.fallbackNS = [a.fallbackNS]), a.supportedLngs && !a.supportedLngs.includes("cimode") && (a.supportedLngs = a.supportedLngs.concat(["cimode"])), a), W = () => {
}, We = (a) => {
  Object.getOwnPropertyNames(Object.getPrototypeOf(a)).forEach((t) => {
    typeof a[t] == "function" && (a[t] = a[t].bind(a));
  });
};
class z extends q {
  constructor(e = {}, t) {
    if (super(), this.options = me(e), this.services = {}, this.logger = P, this.modules = {
      external: []
    }, We(this), t && !this.isInitialized && !e.isClone) {
      if (!this.options.initAsync)
        return this.init(e, t), this;
      setTimeout(() => {
        this.init(e, t);
      }, 0);
    }
  }
  init(e = {}, t) {
    this.isInitializing = !0, typeof e == "function" && (t = e, e = {}), e.defaultNS == null && e.ns && (d(e.ns) ? e.defaultNS = e.ns : e.ns.includes("translation") || (e.defaultNS = e.ns[0]));
    const s = X();
    this.options = {
      ...s,
      ...this.options,
      ...me(e)
    }, this.options.interpolation = {
      ...s.interpolation,
      ...this.options.interpolation
    }, e.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = e.keySeparator), e.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = e.nsSeparator), typeof this.options.overloadTranslationOptionHandler != "function" && (this.options.overloadTranslationOptionHandler = s.overloadTranslationOptionHandler);
    const i = (u) => u ? typeof u == "function" ? new u() : u : null;
    if (!this.options.isClone) {
      this.modules.logger ? P.init(i(this.modules.logger), this.options) : P.init(null, this.options);
      let u;
      this.modules.formatter ? u = this.modules.formatter : u = ze;
      const c = new ue(this.options);
      this.store = new le(this.options.resources, this.options);
      const f = this.services;
      f.logger = P, f.resourceStore = this.store, f.languageUtils = c, f.pluralResolver = new Ue(c, {
        prepend: this.options.pluralSeparator
      }), u && (f.formatter = i(u), f.formatter.init && f.formatter.init(f, this.options), this.options.interpolation.format = f.formatter.format.bind(f.formatter)), f.interpolator = new ge(this.options), f.utils = {
        hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
      }, f.backendConnector = new Je(i(this.modules.backend), f.resourceStore, f, this.options), f.backendConnector.on("*", (h, ...p) => {
        this.emit(h, ...p);
      }), this.modules.languageDetector && (f.languageDetector = i(this.modules.languageDetector), f.languageDetector.init && f.languageDetector.init(f, this.options.detection, this.options)), this.modules.i18nFormat && (f.i18nFormat = i(this.modules.i18nFormat), f.i18nFormat.init && f.i18nFormat.init(this)), this.translator = new Y(this.services, this.options), this.translator.on("*", (h, ...p) => {
        this.emit(h, ...p);
      }), this.modules.external.forEach((h) => {
        h.init && h.init(this);
      });
    }
    if (this.format = this.options.interpolation.format, t || (t = W), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
      const u = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
      u.length > 0 && u[0] !== "dev" && (this.options.lng = u[0]);
    }
    !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach((u) => {
      this[u] = (...c) => this.store[u](...c);
    }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach((u) => {
      this[u] = (...c) => (this.store[u](...c), this);
    });
    const o = H(), l = () => {
      const u = (c, f) => {
        this.isInitializing = !1, this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), o.resolve(f), t(c, f);
      };
      if ((this.languages || this.isLanguageChangingTo) && !this.isInitialized) return u(null, this.t.bind(this));
      this.changeLanguage(this.options.lng, u);
    };
    return this.options.resources || !this.options.initAsync ? l() : setTimeout(l, 0), o;
  }
  loadResources(e, t = W) {
    let s = t;
    const i = d(e) ? e : this.language;
    if (typeof e == "function" && (s = e), !this.options.resources || this.options.partialBundledLanguages) {
      if (i?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return s();
      const n = [], r = (o) => {
        if (!o || o === "cimode") return;
        this.services.languageUtils.toResolveHierarchy(o).forEach((u) => {
          u !== "cimode" && (n.includes(u) || n.push(u));
        });
      };
      i ? r(i) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((l) => r(l)), this.options.preload?.forEach?.((o) => r(o)), this.services.backendConnector.load(n, this.options.ns, (o) => {
        !o && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), s(o);
      });
    } else
      s(null);
  }
  reloadResources(e, t, s) {
    const i = H();
    return typeof e == "function" && (s = e, e = void 0), typeof t == "function" && (s = t, t = void 0), e || (e = this.languages), t || (t = this.options.ns), s || (s = W), this.services.backendConnector.reload(e, t, (n) => {
      i.resolve(), s(n);
    }), i;
  }
  use(e) {
    if (!e) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
    if (!e.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
    return e.type === "backend" && (this.modules.backend = e), (e.type === "logger" || e.log && e.warn && e.error) && (this.modules.logger = e), e.type === "languageDetector" && (this.modules.languageDetector = e), e.type === "i18nFormat" && (this.modules.i18nFormat = e), e.type === "postProcessor" && Le.addPostProcessor(e), e.type === "formatter" && (this.modules.formatter = e), e.type === "3rdParty" && this.modules.external.push(e), this;
  }
  setResolvedLanguage(e) {
    if (!(!e || !this.languages) && !["cimode", "dev"].includes(e)) {
      for (let t = 0; t < this.languages.length; t++) {
        const s = this.languages[t];
        if (!["cimode", "dev"].includes(s) && this.store.hasLanguageSomeTranslations(s)) {
          this.resolvedLanguage = s;
          break;
        }
      }
      !this.resolvedLanguage && !this.languages.includes(e) && this.store.hasLanguageSomeTranslations(e) && (this.resolvedLanguage = e, this.languages.unshift(e));
    }
  }
  changeLanguage(e, t) {
    this.isLanguageChangingTo = e;
    const s = H();
    this.emit("languageChanging", e);
    const i = (o) => {
      this.language = o, this.languages = this.services.languageUtils.toResolveHierarchy(o), this.resolvedLanguage = void 0, this.setResolvedLanguage(o);
    }, n = (o, l) => {
      l ? this.isLanguageChangingTo === e && (i(l), this.translator.changeLanguage(l), this.isLanguageChangingTo = void 0, this.emit("languageChanged", l), this.logger.log("languageChanged", l)) : this.isLanguageChangingTo = void 0, s.resolve((...u) => this.t(...u)), t && t(o, (...u) => this.t(...u));
    }, r = (o) => {
      !e && !o && this.services.languageDetector && (o = []);
      const l = d(o) ? o : o && o[0], u = this.store.hasLanguageSomeTranslations(l) ? l : this.services.languageUtils.getBestMatchFromCodes(d(o) ? [o] : o);
      u && (this.language || i(u), this.translator.language || this.translator.changeLanguage(u), this.services.languageDetector?.cacheUserLanguage?.(u)), this.loadResources(u, (c) => {
        n(c, u);
      });
    };
    return !e && this.services.languageDetector && !this.services.languageDetector.async ? r(this.services.languageDetector.detect()) : !e && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(r) : this.services.languageDetector.detect(r) : r(e), s;
  }
  getFixedT(e, t, s, i) {
    const n = i?.scopeNs, r = (o, l, ...u) => {
      let c;
      typeof l != "object" ? c = this.options.overloadTranslationOptionHandler([o, l].concat(u)) : c = {
        ...l
      }, c.lng = c.lng || r.lng, c.lngs = c.lngs || r.lngs;
      const f = c.ns !== void 0 && c.ns !== null;
      c.ns = c.ns || r.ns, c.keyPrefix !== "" && (c.keyPrefix = c.keyPrefix || s || r.keyPrefix);
      const h = {
        ...this.options,
        ...c
      };
      Array.isArray(n) && !f && (h.ns = n), typeof c.keyPrefix == "function" && (c.keyPrefix = K(c.keyPrefix, h));
      const p = this.options.keySeparator || ".";
      let g;
      return c.keyPrefix && Array.isArray(o) ? g = o.map((m) => (typeof m == "function" && (m = K(m, h)), `${c.keyPrefix}${p}${m}`)) : (typeof o == "function" && (o = K(o, h)), g = c.keyPrefix ? `${c.keyPrefix}${p}${o}` : o), this.t(g, c);
    };
    return d(e) ? r.lng = e : r.lngs = e, r.ns = t, r.keyPrefix = s, r;
  }
  t(...e) {
    return this.translator?.translate(...e);
  }
  exists(...e) {
    return this.translator?.exists(...e);
  }
  setDefaultNamespace(e) {
    this.options.defaultNS = e;
  }
  hasLoadedNamespace(e, t = {}) {
    if (!this.isInitialized)
      return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
    if (!this.languages || !this.languages.length)
      return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
    const s = t.lng || this.resolvedLanguage || this.languages[0], i = this.options ? this.options.fallbackLng : !1, n = this.languages[this.languages.length - 1];
    if (s.toLowerCase() === "cimode") return !0;
    const r = (o, l) => {
      const u = this.services.backendConnector.state[`${o}|${l}`];
      return u === -1 || u === 0 || u === 2;
    };
    if (t.precheck) {
      const o = t.precheck(this, r);
      if (o !== void 0) return o;
    }
    return !!(this.hasResourceBundle(s, e) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || r(s, e) && (!i || r(n, e)));
  }
  loadNamespaces(e, t) {
    const s = H();
    return this.options.ns ? (d(e) && (e = [e]), e.forEach((i) => {
      this.options.ns.includes(i) || this.options.ns.push(i);
    }), this.loadResources((i) => {
      s.resolve(), t && t(i);
    }), s) : (t && t(), Promise.resolve());
  }
  loadLanguages(e, t) {
    const s = H();
    d(e) && (e = [e]);
    const i = this.options.preload || [], n = e.filter((r) => !i.includes(r) && this.services.languageUtils.isSupportedCode(r));
    return n.length ? (this.options.preload = i.concat(n), this.loadResources((r) => {
      s.resolve(), t && t(r);
    }), s) : (t && t(), Promise.resolve());
  }
  dir(e) {
    if (e || (e = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)), !e) return "rtl";
    try {
      const i = new Intl.Locale(e);
      if (i && i.getTextInfo) {
        const n = i.getTextInfo();
        if (n && n.direction) return n.direction;
      }
    } catch {
    }
    const t = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"], s = this.services?.languageUtils || new ue(X());
    return e.toLowerCase().indexOf("-latn") > 1 ? "ltr" : t.includes(s.getLanguagePartFromCode(e)) || e.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
  }
  static createInstance(e = {}, t) {
    const s = new z(e, t);
    return s.createInstance = z.createInstance, s;
  }
  cloneInstance(e = {}, t = W) {
    const s = e.forkResourceStore;
    s && delete e.forkResourceStore;
    const i = {
      ...this.options,
      ...e,
      isClone: !0
    }, n = new z(i);
    if ((e.debug !== void 0 || e.prefix !== void 0) && (n.logger = n.logger.clone(e)), ["store", "services", "language"].forEach((o) => {
      n[o] = this[o];
    }), n.services = {
      ...this.services
    }, n.services.utils = {
      hasLoadedNamespace: n.hasLoadedNamespace.bind(n)
    }, s) {
      const o = Object.keys(this.store.data).reduce((l, u) => (l[u] = {
        ...this.store.data[u]
      }, l[u] = Object.keys(l[u]).reduce((c, f) => (c[f] = {
        ...l[u][f]
      }, c), l[u]), l), {});
      n.store = new le(o, i), n.services.resourceStore = n.store;
    }
    if (e.interpolation) {
      const l = {
        ...X().interpolation,
        ...this.options.interpolation,
        ...e.interpolation
      }, u = {
        ...i,
        interpolation: l
      };
      n.services.interpolator = new ge(u);
    }
    return n.translator = new Y(n.services, i), n.translator.on("*", (o, ...l) => {
      n.emit(o, ...l);
    }), n.init(i, t), n.translator.options = i, n.translator.backendConnector.services.utils = {
      hasLoadedNamespace: n.hasLoadedNamespace.bind(n)
    }, n;
  }
  toJSON() {
    return {
      options: this.options,
      store: this.store,
      language: this.language,
      languages: this.languages,
      resolvedLanguage: this.resolvedLanguage
    };
  }
}
const b = z.createInstance();
b.createInstance;
b.dir;
b.init;
b.loadResources;
b.reloadResources;
b.use;
b.changeLanguage;
b.getFixedT;
b.t;
b.exists;
b.setDefaultNamespace;
b.hasLoadedNamespace;
b.loadNamespaces;
b.loadLanguages;
const {
  slice: _e,
  forEach: Qe
} = [];
function Ye(a) {
  return Qe.call(_e.call(arguments, 1), (e) => {
    if (e)
      for (const t in e)
        a[t] === void 0 && (a[t] = e[t]);
  }), a;
}
function qe(a) {
  return typeof a != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some((t) => t.test(a));
}
const ye = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/, Ze = function(a, e) {
  const s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    path: "/"
  }, i = encodeURIComponent(e);
  let n = `${a}=${i}`;
  if (s.maxAge > 0) {
    const r = s.maxAge - 0;
    if (Number.isNaN(r)) throw new Error("maxAge should be a Number");
    n += `; Max-Age=${Math.floor(r)}`;
  }
  if (s.domain) {
    if (!ye.test(s.domain))
      throw new TypeError("option domain is invalid");
    n += `; Domain=${s.domain}`;
  }
  if (s.path) {
    if (!ye.test(s.path))
      throw new TypeError("option path is invalid");
    n += `; Path=${s.path}`;
  }
  if (s.expires) {
    if (typeof s.expires.toUTCString != "function")
      throw new TypeError("option expires is invalid");
    n += `; Expires=${s.expires.toUTCString()}`;
  }
  if (s.httpOnly && (n += "; HttpOnly"), s.secure && (n += "; Secure"), s.sameSite)
    switch (typeof s.sameSite == "string" ? s.sameSite.toLowerCase() : s.sameSite) {
      case !0:
        n += "; SameSite=Strict";
        break;
      case "lax":
        n += "; SameSite=Lax";
        break;
      case "strict":
        n += "; SameSite=Strict";
        break;
      case "none":
        n += "; SameSite=None";
        break;
      default:
        throw new TypeError("option sameSite is invalid");
    }
  return s.partitioned && (n += "; Partitioned"), n;
}, xe = {
  create(a, e, t, s) {
    let i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
      path: "/",
      sameSite: "strict"
    };
    t && (i.expires = /* @__PURE__ */ new Date(), i.expires.setTime(i.expires.getTime() + t * 60 * 1e3)), s && (i.domain = s), document.cookie = Ze(a, e, i);
  },
  read(a) {
    const e = `${a}=`, t = document.cookie.split(";");
    for (let s = 0; s < t.length; s++) {
      let i = t[s];
      for (; i.charAt(0) === " "; ) i = i.substring(1, i.length);
      if (i.indexOf(e) === 0) return i.substring(e.length, i.length);
    }
    return null;
  },
  remove(a, e) {
    this.create(a, "", -1, e);
  }
};
var Ge = {
  name: "cookie",
  // Deconstruct the options object and extract the lookupCookie property
  lookup(a) {
    let {
      lookupCookie: e
    } = a;
    if (e && typeof document < "u")
      return xe.read(e) || void 0;
  },
  // Deconstruct the options object and extract the lookupCookie, cookieMinutes, cookieDomain, and cookieOptions properties
  cacheUserLanguage(a, e) {
    let {
      lookupCookie: t,
      cookieMinutes: s,
      cookieDomain: i,
      cookieOptions: n
    } = e;
    t && typeof document < "u" && xe.create(t, a, s, i, n);
  }
}, Xe = {
  name: "querystring",
  // Deconstruct the options object and extract the lookupQuerystring property
  lookup(a) {
    let {
      lookupQuerystring: e
    } = a, t;
    if (typeof window < "u") {
      let {
        search: s
      } = window.location;
      !window.location.search && window.location.hash?.indexOf("?") > -1 && (s = window.location.hash.substring(window.location.hash.indexOf("?")));
      const n = s.substring(1).split("&");
      for (let r = 0; r < n.length; r++) {
        const o = n[r].indexOf("=");
        o > 0 && n[r].substring(0, o) === e && (t = n[r].substring(o + 1));
      }
    }
    return t;
  }
}, et = {
  name: "hash",
  // Deconstruct the options object and extract the lookupHash property and the lookupFromHashIndex property
  lookup(a) {
    let {
      lookupHash: e,
      lookupFromHashIndex: t
    } = a, s;
    if (typeof window < "u") {
      const {
        hash: i
      } = window.location;
      if (i && i.length > 2) {
        const n = i.substring(1);
        if (e) {
          const r = n.split("&");
          for (let o = 0; o < r.length; o++) {
            const l = r[o].indexOf("=");
            l > 0 && r[o].substring(0, l) === e && (s = r[o].substring(l + 1));
          }
        }
        if (s) return s;
        if (!s && t > -1) {
          const r = i.match(/\/([a-zA-Z-]*)/g);
          return Array.isArray(r) ? r[typeof t == "number" ? t : 0]?.replace("/", "") : void 0;
        }
      }
    }
    return s;
  }
};
let I = null;
const Se = () => {
  if (I !== null) return I;
  try {
    if (I = typeof window < "u" && window.localStorage !== null, !I)
      return !1;
    const a = "i18next.translate.boo";
    window.localStorage.setItem(a, "foo"), window.localStorage.removeItem(a);
  } catch {
    I = !1;
  }
  return I;
};
var tt = {
  name: "localStorage",
  // Deconstruct the options object and extract the lookupLocalStorage property
  lookup(a) {
    let {
      lookupLocalStorage: e
    } = a;
    if (e && Se())
      return window.localStorage.getItem(e) || void 0;
  },
  // Deconstruct the options object and extract the lookupLocalStorage property
  cacheUserLanguage(a, e) {
    let {
      lookupLocalStorage: t
    } = e;
    t && Se() && window.localStorage.setItem(t, a);
  }
};
let A = null;
const be = () => {
  if (A !== null) return A;
  try {
    if (A = typeof window < "u" && window.sessionStorage !== null, !A)
      return !1;
    const a = "i18next.translate.boo";
    window.sessionStorage.setItem(a, "foo"), window.sessionStorage.removeItem(a);
  } catch {
    A = !1;
  }
  return A;
};
var st = {
  name: "sessionStorage",
  lookup(a) {
    let {
      lookupSessionStorage: e
    } = a;
    if (e && be())
      return window.sessionStorage.getItem(e) || void 0;
  },
  cacheUserLanguage(a, e) {
    let {
      lookupSessionStorage: t
    } = e;
    t && be() && window.sessionStorage.setItem(t, a);
  }
}, it = {
  name: "navigator",
  lookup(a) {
    const e = [];
    if (typeof navigator < "u") {
      const {
        languages: t,
        userLanguage: s,
        language: i
      } = navigator;
      if (t)
        for (let n = 0; n < t.length; n++)
          e.push(t[n]);
      s && e.push(s), i && e.push(i);
    }
    return e.length > 0 ? e : void 0;
  }
}, nt = {
  name: "htmlTag",
  // Deconstruct the options object and extract the htmlTag property
  lookup(a) {
    let {
      htmlTag: e
    } = a, t;
    const s = e || (typeof document < "u" ? document.documentElement : null);
    return s && typeof s.getAttribute == "function" && (t = s.getAttribute("lang")), t;
  }
}, rt = {
  name: "path",
  // Deconstruct the options object and extract the lookupFromPathIndex property
  lookup(a) {
    let {
      lookupFromPathIndex: e
    } = a;
    if (typeof window > "u") return;
    const t = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
    return Array.isArray(t) ? t[typeof e == "number" ? e : 0]?.replace("/", "") : void 0;
  }
}, at = {
  name: "subdomain",
  lookup(a) {
    let {
      lookupFromSubdomainIndex: e
    } = a;
    const t = typeof e == "number" ? e + 1 : 1, s = typeof window < "u" && window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
    if (s)
      return s[t];
  }
};
let Oe = !1;
try {
  document.cookie, Oe = !0;
} catch {
}
const ke = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
Oe || ke.splice(1, 1);
const ot = () => ({
  order: ke,
  lookupQuerystring: "lng",
  lookupCookie: "i18next",
  lookupLocalStorage: "i18nextLng",
  lookupSessionStorage: "i18nextLng",
  // cache user language
  caches: ["localStorage"],
  excludeCacheFor: ["cimode"],
  // cookieMinutes: 10,
  // cookieDomain: 'myDomain'
  convertDetectedLanguage: (a) => a
});
class lt {
  constructor(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    this.type = "languageDetector", this.detectors = {}, this.init(e, t);
  }
  init() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
      languageUtils: {}
    }, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    this.services = e, this.options = Ye(t, this.options || {}, ot()), typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = (i) => i.replace("-", "_")), this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex), this.i18nOptions = s, this.addDetector(Ge), this.addDetector(Xe), this.addDetector(tt), this.addDetector(st), this.addDetector(it), this.addDetector(nt), this.addDetector(rt), this.addDetector(at), this.addDetector(et);
  }
  addDetector(e) {
    return this.detectors[e.name] = e, this;
  }
  detect() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order, t = [];
    return e.forEach((s) => {
      if (this.detectors[s]) {
        let i = this.detectors[s].lookup(this.options);
        i && typeof i == "string" && (i = [i]), i && (t = t.concat(i));
      }
    }), t = t.filter((s) => s != null && !qe(s)).map((s) => this.options.convertDetectedLanguage(s)), this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? t : t.length > 0 ? t[0] : null;
  }
  cacheUserLanguage(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
    t && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(e) > -1 || t.forEach((s) => {
      this.detectors[s] && this.detectors[s].cacheUserLanguage(e, this.options);
    }));
  }
}
lt.type = "languageDetector";
export {
  lt as B,
  b as i
};
