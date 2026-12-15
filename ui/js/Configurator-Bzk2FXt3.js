/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { Y as qt, a2 as ct } from "./NestingShape-Da-5_7HD.js";
import { F as ve, z as Xt, A as lt, L as Yt, I as Ne } from "./EcommerceCalculator-Dvk75DjR.js";
import { o as A, h as v, u as T, n as re, j as kt, q as H, i as be, v as Zt, w as Qt, x as Je, k as Ge, y as St, A as en } from "./vendor-DrV3OrSj.js";
import { t as Ce } from "./i18n-CDHONd0V.js";
import { j as tn, R as nn, k as ne, l as on, G as oe, S as ut, o as M, c as z, d as Re, m as ze, u as ue, b as L, i as fe, F as Y, e as ft, C as rn, x as C, P as an, s as Ee, I as pt, H as sn, f as pe, p as cn, t as de, q as ln } from "./vendor-vue-B_Fef1hD.js";
import { _ as un } from "./Launch-C-ays9Su.js";
const fn = [
  { type: "banding", specKey: "bandingOptions", container: "sides", keys: qt },
  { type: "finish", specKey: "finishOptions", container: "faces", keys: ct },
  { type: "planing", specKey: "planingOptions", container: "faces", keys: ct }
];
function dt(t, e) {
  if (!t || typeof t != "object" || !e || typeof e != "object") return;
  const o = t, r = e;
  for (const { type: n, specKey: a, container: l, keys: c } of fn) {
    const p = r[a];
    if (!p || typeof p != "object") {
      const m = o.extras?.[n]?.[l];
      if (m) for (const h of c) m[h] = "";
      continue;
    }
    o.extras = o.extras || {}, o.extras[n] = o.extras[n] || {};
    const s = o.extras[n][l] = o.extras[n][l] || {};
    for (const m of c) {
      const h = p[m]?.type;
      s[m] = typeof h == "string" && h !== "" ? h : "";
    }
  }
}
const pn = (t) => t.cut !== !1;
function dn(t, e) {
  const o = {};
  for (let r = 0; r < t.length; r++) {
    const n = e[r]?.value;
    if (typeof n == "number") o[t[r]] = n;
    else if (typeof n == "boolean") o[t[r]] = n ? 1 : 0;
    else if (n == null) o[t[r]] = 0;
    else if (typeof n == "string") {
      const a = Number(n);
      o[t[r]] = Number.isFinite(a) ? a : 0;
    } else o[t[r]] = 0;
  }
  return { inputs: o };
}
const mn = A({
  /** The spec's input key. */
  key: v(),
  /** The input's label as the customer saw it. */
  label: v(),
  /** The raw value the formula read. */
  value: T([v(), re(), kt(), H(T([v(), re()]))]).nullable(),
  /** The value as the customer saw it (a select option's label, "Yes" / "No"). */
  display: v(),
  /** The fieldset the input sat in, when the spec groups it. */
  group: v().optional()
}), hn = A({
  /** The spec's material-group key. */
  group: v(),
  /** The group's label, when the spec gives one. */
  label: v().optional(),
  /** The picked material's name. */
  name: v(),
  code: v().optional()
});
A({
  productId: v(),
  productName: v(),
  productSlug: v().optional(),
  /** The customer's own name for this configuration, when the product asks for one. */
  projectName: v().optional(),
  inputs: H(mn),
  materials: H(hn).default([]),
  /** Every input exactly as the configurator held it — the spec's input key → its value, as
   *  plain JSON, hidden inputs included. Enough to rebuild the configuration; `inputs` above is
   *  the readable view of the same choices. */
  values: be(v(), Zt()).default({})
});
function gn(t) {
  return t == null ? null : typeof t == "string" || typeof t == "number" || typeof t == "boolean" ? t : Array.isArray(t) ? t.filter((e) => typeof e == "string" || typeof e == "number") : String(t);
}
function vn(t, e) {
  if (e === null || e === "") return "—";
  if (typeof e == "boolean") return e ? "Yes" : "No";
  const o = (r) => t.options?.find((a) => a.value === r || String(a.value) === String(r))?.label?.trim() || String(r);
  return Array.isArray(e) ? e.length ? e.map(o).join(", ") : "—" : t.options?.length ? o(e) : String(e);
}
function mt(t, e, o) {
  const r = [];
  let n, a;
  for (const [l, c] of Object.entries(t)) {
    if (c.group !== a ? (a = c.group, n = c.groupLabel?.trim() || void 0) : c.groupLabel?.trim() && (n = c.groupLabel.trim()), o && !o(l) || !(l in e)) continue;
    const p = gn(e[l]);
    r.push({
      key: l,
      label: c.label?.trim() || l,
      value: p,
      display: vn(c, p),
      ...c.group ? { group: n || c.group } : {}
    });
  }
  return r;
}
const E = Ge(["x", "y", "z"]), D = Ge(["top", "bottom", "left", "right", "front", "back"]), yn = A({
  l: E,
  w: E,
  t: E
}), S = T([re(), v()]), xn = A({ my: D, their: D }), bn = A({ center: E }), wn = A({ axis: E, offset: S }), kn = xn.transform((t) => ({ kind: "edge", ...t })), Sn = bn.transform((t) => ({ kind: "center", ...t })), An = wn.transform((t) => ({ kind: "offset", ...t })), On = T([
  kn,
  Sn,
  An
]);
function ht(t) {
  return t.kind === "edge";
}
function gt(t) {
  return t.kind === "center";
}
function vt(t) {
  return t.kind === "offset";
}
const At = A({
  to: v(),
  myFace: D,
  theirFace: D,
  align: H(On).default([])
}), $n = A({
  count: S,
  between: Je([v(), v()]),
  spacing: St("even"),
  // Override the default midpoint on the non-spacing axes. By default
  // repeat-between centres copies between the two anchor parts; supply
  // this to place them at a specific corner (e.g. shelf pins on the
  // inside-front of a cabinet side instead of dead-centre).
  offset: A({
    x: S.optional(),
    y: S.optional(),
    z: S.optional()
  }).optional(),
  // Additive delta on the spacing axis itself — applied to each copy's
  // position along that axis. Useful for placing supporting hardware
  // just below a repeated shelf rather than at shelf centre.
  shift: S.optional()
}), jn = A({
  count: S,
  axis: E,
  spacing: S,
  startAt: S.default(0),
  // Override the position on non-spacing axes (defaults to 0). Useful when
  // the repeated thing is an `instantiate` block — you stack drawers along
  // y but want them all at the same x/z.
  offset: A({
    x: S.optional(),
    y: S.optional(),
    z: S.optional()
  }).optional()
}), _n = A({
  count: S,
  around: A({
    axis: E,
    center: S.default(0)
  }),
  spacing: S
}), In = $n.transform((t) => ({ kind: "between", ...t })), Fn = jn.transform((t) => ({ kind: "axis", ...t })), Mn = _n.transform((t) => ({ kind: "around", ...t })), Ot = T([
  In,
  Fn,
  Mn
]), $t = T([
  St("origin"),
  A({
    at: Je([S, S, S])
  })
]), jt = A({
  axis: E,
  distance: S
}), _t = A({
  axis: E,
  degrees: S,
  pivot: T([
    D,
    Je([D, D])
  ]).optional()
}), Ke = {
  id: v().min(1),
  from: v(),
  // required — non-mirrored variants always reference a panel
  take: re().int().min(0).default(0),
  axes: yn.default({ l: "x", w: "y", t: "z" }),
  // Which of the panel's local axes the material's grain runs along.
  // Sheet goods inherit grain from the manufacturer's sheet — typically
  // along the long side. This selects whether the texture's "long" UV
  // axis aligns with the panel's `l` (default) or `w` axis when the
  // renderer maps the material image onto the cuboid faces. Faces
  // perpendicular to the grain axis show end-grain (no rotation needed);
  // faces parallel to it tile along the grain.
  grainAxis: Ge(["l", "w"]).default("l"),
  rotation: _t.optional(),
  // Turn with another part: copy its resolved rotation (axis, angle and pivot point) instead of
  // rotating on our own. A handle joined to a door is placed against the CLOSED door — joins use
  // pre-rotation extents — so without this it stays put while the door swings open.
  // Overrides `rotation`; the part skips when the one it turns with does.
  rotateWith: v().min(1).optional(),
  translate: jt.optional(),
  // Optional gate — when this expression evaluates to a falsy number, the
  // instance is skipped. Lets hardware-style instances follow a formula
  // input like `inputs.hasDrawer`. Same cascade as q=0 panels:
  // dependents (joined / mirrored) skip too.
  when: S.optional()
}, Nn = A({
  ...Ke,
  anchor: $t
}), Cn = A({
  ...Ke,
  join: At
}), Rn = A({
  id: v().min(1),
  mirrorOf: v(),
  axis: E,
  // Mirror plane defaults to the world origin on the chosen axis.
  center: S.default(0)
}), zn = A({
  ...Ke,
  repeat: Ot
}), En = Nn.transform((t) => ({ kind: "root", ...t })), Pn = Cn.transform((t) => ({ kind: "joined", ...t })), Tn = Rn.transform((t) => ({ kind: "mirrored", ...t })), Wn = zn.transform((t) => ({ kind: "repeated", ...t })), It = T([
  En,
  Pn,
  Tn,
  Wn
]), Bn = A({
  // Names of params the template expects. Available as `params.<name>` in
  // any formula expression inside the template.
  params: H(v()).default([]),
  // Template instances can themselves be `instantiate` blocks — that's
  // how nested templates work. Expansion iterates until no instantiate
  // blocks remain.
  instances: H(
    Qt(() => T([It, Ft]))
  ).min(1)
}), Ft = A({
  id: v().min(1),
  instantiate: v().min(1),
  params: be(v(), S).optional(),
  anchor: $t.optional(),
  join: At.optional(),
  mirrorOf: v().optional(),
  axis: E.optional(),
  center: S.optional(),
  repeat: Ot.optional(),
  // Forwarded to the template root after expansion. Lets a drawer
  // template translate as a unit when drawerOpen changes (or rotate as
  // a unit, e.g. a door-shaped template).
  rotation: _t.optional(),
  translate: jt.optional(),
  when: S.optional()
}), Un = A({
  name: v().optional(),
  templates: be(v(), Bn).optional(),
  // Top-level instances may include `instantiate` blocks. Those expand to
  // concrete instances during resolver setup; the resolver sees only the
  // flat shape afterwards.
  instances: H(T([It, Ft])).min(1)
});
function me(t) {
  return t && typeof t == "object" && typeof t.instantiate == "string";
}
function Vn(t) {
  return t.kind === "root";
}
function Pe(t) {
  return t.kind === "joined";
}
function he(t) {
  return t.kind === "mirrored";
}
function Te(t) {
  return t.kind === "repeated";
}
const ye = 500, xe = 2e3;
class P extends Error {
  constructor(e) {
    super(e), this.name = "TemplateError";
  }
}
const yt = 32;
function Ln(t, e = {}, o = {}) {
  if (!t.instances.some(me)) return t;
  Ct = o;
  const n = t.templates ?? {};
  let a = t.instances;
  for (let l = 0; l < yt && a.some(me); l++) {
    const p = [];
    for (const s of a) {
      if (me(s)) {
        const m = Jn(s, n, e);
        p.push(...m);
      } else
        p.push(s);
      if (p.length > xe)
        throw new P(`Template expansion produced more than ${xe} parts`);
    }
    if (a = p, l === yt - 1 && a.some(me))
      throw new P(
        "Template expansion did not converge — check for recursive instantiation"
      );
  }
  return {
    name: t.name,
    instances: a
  };
}
function Jn(t, e, o) {
  const r = e[t.instantiate];
  if (!r)
    throw new P(
      `Unknown template "${t.instantiate}" — known: ${Object.keys(e).join(", ") || "(none)"}`
    );
  return t.repeat ? Gn(t, r, o) : Mt(t, r, t.id);
}
function Mt(t, e, o) {
  const r = /* @__PURE__ */ new Set();
  for (const p of e.instances) {
    if (typeof p.id != "string")
      throw new P(`Template "${t.instantiate}" has an instance without an id`);
    if (r.has(p.id))
      throw new P(
        `Template "${t.instantiate}" has duplicate instance id "${p.id}"`
      );
    r.add(p.id);
  }
  const n = e.instances.filter((p) => p.anchor !== void 0);
  if (n.length !== 1)
    throw new P(
      `Template "${t.instantiate}" must have exactly one instance with \`anchor\` (the root). Found ${n.length}.`
    );
  const a = n[0].id, l = t.params ?? {}, c = [];
  for (const p of e.instances) {
    const s = Kn(p, o, r, l);
    s.id === `${o}/${a}` && ((t.anchor !== void 0 || t.join !== void 0 || t.mirrorOf !== void 0) && (delete s.anchor, delete s.join, delete s.mirrorOf, delete s.repeat, t.anchor !== void 0 ? (s.anchor = t.anchor, s.kind = "root") : t.join !== void 0 ? (s.join = t.join, s.kind = "joined") : (s.mirrorOf = t.mirrorOf, t.axis !== void 0 && (s.axis = t.axis), t.center !== void 0 && (s.center = t.center), delete s.from, delete s.take, delete s.axes, s.kind = "mirrored")), t.translate !== void 0 && (s.translate = t.translate), t.rotation !== void 0 && (s.rotation = t.rotation), t.when !== void 0 && (s.when = t.when)), c.push(s);
  }
  return c;
}
function Gn(t, e, o) {
  const r = t.repeat;
  if ("between" in r)
    throw new P(
      "Repeat-between of an `instantiate` is not supported — use repeat-axis or repeat-around. (Between needs already-placed parts; the template hasn't been resolved yet.)"
    );
  const n = Math.max(0, Math.round(J(r.count, o)));
  if (n === 0) return [];
  if (!(n <= ye))
    throw new P(`Repeat of "${t.id}" asks for ${n} copies; at most ${ye} are allowed`);
  const a = "axis" in r ? r.axis : r.around.axis, l = [];
  if ("around" in r) {
    const s = J(r.around.center ?? 0, o), m = J(r.spacing, o), h = n % 2 === 1;
    for (let x = 0; x < n; x++) {
      let $;
      if (h) {
        const j = Math.ceil(x / 2);
        $ = (x === 0 ? 0 : x % 2 === 1 ? 1 : -1) * j * m;
      } else {
        const j = Math.floor(x / 2);
        $ = (x % 2 === 0 ? -1 : 1) * (j + 0.5) * m;
      }
      l.push(s + $);
    }
  } else {
    const s = J(r.spacing, o), m = r.startAt !== void 0 ? J(r.startAt, o) : 0;
    for (let h = 0; h < n; h++) l.push(m + s * h);
  }
  const c = [0, 0, 0];
  "axis" in r && r.offset && (r.offset.x !== void 0 && (c[0] = J(r.offset.x, o)), r.offset.y !== void 0 && (c[1] = J(r.offset.y, o)), r.offset.z !== void 0 && (c[2] = J(r.offset.z, o)));
  const p = [];
  for (let s = 0; s < l.length; s++) {
    const m = [c[0], c[1], c[2]], h = a === "x" ? 0 : a === "y" ? 1 : 2;
    m[h] = l[s];
    const x = {
      id: `${t.id}@${s}`,
      instantiate: t.instantiate,
      params: t.params,
      anchor: { at: m },
      ...t.translate !== void 0 ? { translate: t.translate } : {},
      ...t.rotation !== void 0 ? { rotation: t.rotation } : {},
      ...t.when !== void 0 ? { when: t.when } : {}
    };
    p.push(...Mt(x, e, x.id));
  }
  return p;
}
function Kn(t, e, o, r) {
  const n = JSON.parse(JSON.stringify(t));
  return n.id = `${e}/${n.id}`, Le(n, e, o, r), n;
}
function Le(t, e, o, r) {
  if (t != null && typeof t == "object")
    for (const n of Object.keys(t)) {
      const a = t[n];
      if (typeof a == "string")
        t[n] = xt(n, a, e, o, r);
      else if (Array.isArray(a))
        for (let l = 0; l < a.length; l++)
          typeof a[l] == "string" ? a[l] = xt(n, a[l], e, o, r) : Le(a[l], e, o, r);
      else typeof a == "object" && Le(a, e, o, r);
    }
}
function xt(t, e, o, r, n) {
  let a = e;
  return t === "to" || t === "mirrorOf" || t === "rotateWith" ? a = Nt(a, o, r) : Dn(a) && (a = Hn(a, o, r)), a.startsWith("=") && (a = qn(a, n)), a;
}
function Nt(t, e, o) {
  return t.startsWith("outer/") ? t.slice(6) : o.has(t) ? `${e}/${t}` : t;
}
function Dn(t) {
  return t.startsWith("=") ? !1 : !!/^([a-zA-Z_][\w-/]*)\.([a-z]+)$/.exec(t);
}
function Hn(t, e, o) {
  const r = /^([a-zA-Z_][\w-/]*)\.([a-z]+)$/.exec(t);
  if (!r) return t;
  const n = r[1], a = r[2];
  return `${Nt(n, e, o)}.${a}`;
}
function qn(t, e) {
  return t.replace(/\bparams\.(\w+)/g, (o, r) => {
    if (!(r in e))
      return `params.${r}`;
    const n = e[r];
    return typeof n == "number" ? String(n) : `(${n.startsWith("=") ? n.slice(1).trim() : n})`;
  });
}
const Xn = new ve({});
let Ct = {};
function J(t, e) {
  if (typeof t == "number") return t;
  const o = t.startsWith("=") ? t.slice(1).trim() : t.trim();
  for (const [, n] of o.matchAll(/\binputs\.(\w+)\b/g))
    if (!(n in e)) throw new P(`Repeat-of-instantiate references unknown input "inputs.${n}"`);
  let r;
  try {
    r = Xn.evaluateExpression(o, { inputs: e, vars: Ct });
  } catch (n) {
    throw new P(`Repeat-of-instantiate expression "${o}": ${n.message}`);
  }
  if (typeof r != "number" || !Number.isFinite(r))
    throw new P(`Repeat-of-instantiate expression "${o}" did not evaluate to a finite number`);
  return r;
}
class k extends Error {
  constructor(e) {
    super(e), this.name = "AssemblyError";
  }
}
const U = {
  right: { axis: "x", sign: 1 },
  left: { axis: "x", sign: -1 },
  top: { axis: "y", sign: 1 },
  bottom: { axis: "y", sign: -1 },
  front: { axis: "z", sign: 1 },
  back: { axis: "z", sign: -1 }
}, bt = /* @__PURE__ */ new WeakMap();
function Yn(t) {
  const e = bt.get(t);
  if (e) return e;
  const o = Un.parse(t);
  return bt.set(t, o), o;
}
class Zn {
  calc;
  // Built lazily — input values + already-resolved part dimensions are
  // folded into the variable bag for formula evaluation in repeat/offset
  // expressions.
  variables;
  spec;
  panels;
  constructor(e, o, r = {}, n = {}) {
    const a = Yn(e);
    this.spec = Ln(a, r, n), this.panels = o, this.calc = new ve({}), this.variables = {
      inputs: r,
      panels: this.flattenPanelDims(o),
      vars: n
    };
  }
  /** Parts placed so far in the current `resolve()` — what `rotateWith` reads. */
  placedSoFar = /* @__PURE__ */ new Map();
  resolve() {
    const e = /* @__PURE__ */ new Map();
    this.placedSoFar = e;
    const o = /* @__PURE__ */ new Set(), r = [], n = [...this.spec.instances], a = n.length + 1;
    for (let l = 0; l < a && n.length; l++) {
      let c = !1;
      for (let p = n.length - 1; p >= 0; p--) {
        const s = n[p];
        if (!this.dependenciesReady(s, e, o)) continue;
        if (this.shouldSkip(s, o)) {
          o.add(s.id), n.splice(p, 1), c = !0;
          continue;
        }
        const m = this.placeInstance(s, e);
        if (m.length === 0) {
          o.add(s.id), n.splice(p, 1), c = !0;
          continue;
        }
        if (r.length + m.length > xe)
          throw new k(`The assembly has more than ${xe} parts`);
        for (const h of m) {
          if (e.has(h.id))
            throw new k(`Duplicate instance id: ${h.id}`);
          e.set(h.id, h), r.push(h);
        }
        n.splice(p, 1), c = !0;
      }
      if (!c) break;
    }
    if (n.length) {
      const l = n.map((c) => c.id).join(", ");
      throw new k(
        `Unresolved instances (cyclic or unknown reference): ${l}`
      );
    }
    return { parts: r };
  }
  // True when the instance's source has been skipped — propagates the skip
  // down the dependency tree so e.g. hinges attached to an absent door
  // disappear with it.
  shouldSkip(e, o) {
    const r = e.rotateWith;
    if (r && o.has(r)) return !0;
    if (Pe(e)) return o.has(e.join.to);
    if (he(e))
      return !!o.has(e.mirrorOf);
    if (Te(e) && "between" in e.repeat) {
      const [n, a] = e.repeat.between;
      return o.has(n.split(".")[0]) || o.has(a.split(".")[0]);
    }
    return !1;
  }
  // ---- dependency check --------------------------------------------------
  dependenciesReady(e, o, r) {
    const n = (c) => o.has(c) || r.has(c), a = (c) => {
      if (n(c)) return !0;
      const p = `${c}@`;
      for (const s of o.keys()) if (s.startsWith(p)) return !0;
      return !1;
    }, l = e.rotateWith;
    if (l && !n(l)) return !1;
    if (Pe(e)) return n(e.join.to);
    if (he(e)) return a(e.mirrorOf);
    if (Te(e)) {
      const c = e.repeat;
      if ("between" in c) {
        const [p, s] = c.between;
        return n(p.split(".")[0]) && n(s.split(".")[0]);
      }
      return !0;
    }
    return !0;
  }
  // ---- placement dispatch ------------------------------------------------
  placeInstance(e, o) {
    if (!he(e)) {
      const r = e.from;
      if (r) {
        const a = this.panels[r], l = a?.q;
        if (a && (l === 0 || l === !1 || l === null || l === void 0)) return [];
      }
      const n = e.when;
      if (n !== void 0 && !this.evalNumber(n))
        return [];
    }
    if (Vn(e)) return [this.placeRoot(e)];
    if (Pe(e)) return [this.placeJoined(e, o)];
    if (he(e)) return this.placeMirrored(e, o);
    if (Te(e)) return this.placeRepeated(e, o);
    throw new k(`Unknown instance shape: ${JSON.stringify(e)}`);
  }
  placeRoot(e) {
    const o = this.computeHalfExtents(e), r = e.anchor === "origin" ? [0, 0, 0] : e.anchor.at.map((n) => this.evalNumber(n));
    return this.makePart(e, { x: r[0], y: r[1], z: r[2] }, o);
  }
  placeJoined(e, o) {
    const r = o.get(e.join.to);
    if (!r) throw new k(`Join target not placed: ${e.join.to}`);
    const n = this.computeHalfExtents(e), a = this.solveJoinPosition(e.join, n, r);
    return this.makePart(e, a, n);
  }
  placeMirrored(e, o) {
    const r = this.evalNumber(e.center ?? 0), n = e.axis, a = o.get(e.mirrorOf);
    if (a) return [this.mirrorOne(a, n, r, e.id)];
    const l = `${e.mirrorOf}@`, c = [...o.values()].filter((p) => p.id.startsWith(l));
    if (c.length === 0)
      throw new k(`Mirror source not placed: ${e.mirrorOf}`);
    return c.map(
      (p, s) => this.mirrorOne(p, n, r, `${e.id}@${s}`)
    );
  }
  mirrorOne(e, o, r, n) {
    const a = { ...e.position };
    return a[o] = 2 * r - e.position[o], {
      id: n,
      from: e.from,
      take: e.take,
      material: e.material,
      name: e.name,
      position: a,
      half: { ...e.half },
      rotation: e.rotation ? { ...e.rotation, pivot: { ...e.rotation.pivot } } : void 0,
      grainWorldAxis: e.grainWorldAxis,
      ...e.color ? { color: e.color } : {}
    };
  }
  placeRepeated(e, o) {
    const r = this.computeHalfExtents(e), n = Math.max(0, Math.round(this.evalNumber(e.repeat.count)));
    if (n === 0) return [];
    if (!(n <= ye))
      throw new k(`Repeat "${e.id}" asks for ${n} copies; at most ${ye} are allowed`);
    return this.solveRepeatPositions(e.repeat, n, r, o).map((l, c) => this.makePart(
      e,
      l,
      r,
      `${e.id}@${c}`
    ));
  }
  // ---- join math ---------------------------------------------------------
  // Given the contact face pair plus 0-2 alignment rules, solve the world
  // position of THIS part's centre. The contact axis is fixed by the faces;
  // the other two axes are pinned by the alignment rules (or default to
  // "centered" if unspecified).
  solveJoinPosition(e, o, r) {
    const n = U[e.myFace], a = U[e.theirFace];
    if (n.axis !== a.axis)
      throw new k(
        `Contact faces must share an axis: ${e.myFace}↔${e.theirFace}`
      );
    if (n.sign === a.sign)
      throw new k(
        `Contact faces must oppose, got ${e.myFace}↔${e.theirFace}`
      );
    const l = n.axis, p = r.position[l] + a.sign * r.half[l] - n.sign * o[l], s = { x: 0, y: 0, z: 0 };
    s[l] = p;
    const m = /* @__PURE__ */ new Map();
    for (const h of e.align) {
      const x = this.axisOfRule(h);
      if (x === l)
        throw new k(
          `Alignment axis ${x} clashes with contact axis ${l}`
        );
      if (m.has(x))
        throw new k(
          `Multiple alignment rules for axis ${x}`
        );
      m.set(x, h);
    }
    for (const h of ["x", "y", "z"]) {
      if (h === l) continue;
      const x = m.get(h);
      s[h] = this.applyAlignRule(x, h, o, r);
    }
    return s;
  }
  // Determine which world axis a rule constrains. Edge-mode rules infer
  // the axis from face names (faces must share an axis); centre and
  // offset rules name it explicitly.
  axisOfRule(e) {
    if (vt(e)) return e.axis;
    if (gt(e)) return e.center;
    if (!ht(e))
      throw new k("Unknown AlignRule variant");
    const o = U[e.my].axis, r = U[e.their].axis;
    if (o !== r)
      throw new k(
        `Edge alignment faces must share an axis: my "${e.my}" (${o}) vs their "${e.their}" (${r})`
      );
    return o;
  }
  applyAlignRule(e, o, r, n) {
    if (!e || gt(e))
      return n.position[o];
    if (vt(e))
      return n.position[o] + this.evalNumber(e.offset);
    if (!ht(e))
      throw new k("Unknown AlignRule variant");
    const a = U[e.my].sign, l = U[e.their].sign;
    return n.position[o] + l * n.half[o] - a * r[o];
  }
  // ---- repeat math -------------------------------------------------------
  solveRepeatPositions(e, o, r, n) {
    return "between" in e ? this.repeatBetween(e, o, r, n) : "around" in e ? this.repeatAround(e, o, r) : this.repeatAxis(e, o, r);
  }
  repeatBetween(e, o, r, n) {
    const [a, l] = e.between, c = this.resolveAnchor(a, n), p = this.resolveAnchor(l, n);
    if (c.axis !== p.axis)
      throw new k(
        `Repeat anchors must share an axis: ${a} (${c.axis}) vs ${l} (${p.axis})`
      );
    const s = c.axis, h = (p.coord - c.coord) / (o + 1), x = [], $ = this.midpointForOtherAxes(s, c, p, n), j = e.offset;
    for (const _ of ["x", "y", "z"]) {
      if (_ === s) continue;
      const N = j?.[_];
      N !== void 0 && ($[_] = this.evalNumber(N));
    }
    const y = e.shift !== void 0 ? this.evalNumber(e.shift) : 0;
    for (let _ = 1; _ <= o; _++) {
      const N = { ...$ };
      N[s] = c.coord + h * _ + y, x.push(N);
    }
    return x;
  }
  repeatAxis(e, o, r) {
    const n = e.axis, a = this.evalNumber(e.spacing), l = this.evalNumber(e.startAt), c = { x: 0, y: 0, z: 0 }, p = e.offset;
    if (p)
      for (const m of ["x", "y", "z"]) {
        if (m === n) continue;
        const h = p[m];
        h !== void 0 && (c[m] = this.evalNumber(h));
      }
    const s = [];
    for (let m = 0; m < o; m++) {
      const h = { ...c };
      h[n] = l + a * m, s.push(h);
    }
    return s;
  }
  repeatAround(e, o, r) {
    const n = e.around.axis, a = this.evalNumber(e.around.center), l = this.evalNumber(e.spacing), c = [], p = o % 2 === 1;
    for (let s = 0; s < o; s++) {
      const m = { x: 0, y: 0, z: 0 };
      let h;
      if (p) {
        const x = Math.ceil(s / 2);
        h = (s === 0 ? 0 : s % 2 === 1 ? 1 : -1) * x * l;
      } else {
        const x = Math.floor(s / 2);
        h = (s % 2 === 0 ? -1 : 1) * (x + 0.5) * l;
      }
      m[n] = a + h, c.push(m);
    }
    return c;
  }
  resolveAnchor(e, o) {
    const [r, n] = e.split("."), a = o.get(r);
    if (!a) throw new k(`Anchor references unknown instance: ${e}`);
    if (!n) throw new k(`Anchor missing face: ${e}`);
    const l = U[n];
    if (!l) throw new k(`Unknown face in anchor: ${e}`);
    const c = a.position[l.axis] + l.sign * a.half[l.axis];
    return { axis: l.axis, coord: c, part: a };
  }
  // For a between-repeat, the non-spacing axes default to the midpoint of
  // the two anchor parts so e.g. shelves naturally centre between the
  // cabinet's left and right sides.
  midpointForOtherAxes(e, o, r, n) {
    const a = { x: 0, y: 0, z: 0 };
    for (const l of ["x", "y", "z"])
      l !== e && (a[l] = (o.part.position[l] + r.part.position[l]) / 2);
    return a;
  }
  // ---- helpers -----------------------------------------------------------
  computeHalfExtents(e) {
    const o = e.axes;
    if ((/* @__PURE__ */ new Set([o.l, o.w, o.t])).size !== 3)
      throw new k(`Axes must be distinct, got l=${o.l} w=${o.w} t=${o.t}`);
    const n = this.panels[e.from];
    if (!n)
      throw new k(`No formula panel "${e.from}" — known: ${Object.keys(this.panels).join(", ")}`);
    const a = { x: 0, y: 0, z: 0 };
    return a[o.l] = n.l / 2, a[o.w] = n.w / 2, a[o.t] = n.t / 2, a;
  }
  makePart(e, o, r, n) {
    if (e.translate) {
      const h = e.translate.axis;
      o = { ...o }, o[h] += this.evalNumber(e.translate.distance);
    }
    const a = e.rotateWith ? this.placedSoFar.get(e.rotateWith) : void 0;
    if (e.rotateWith && !a) throw new k(`rotateWith: no placed part "${e.rotateWith}"`);
    const l = a ? a.rotation ? { ...a.rotation, pivot: { ...a.rotation.pivot } } : void 0 : this.resolveRotation(e, o, r), c = this.panels[e.from], p = e.grainAxis === "w" ? "w" : "l", m = (e.axes ?? { l: "x", w: "y", t: "z" })[p] ?? "x";
    return {
      id: n ?? e.id,
      from: e.from ?? "",
      take: e.take ?? 0,
      material: c?.material ?? "",
      name: c?.name ?? e.from ?? "",
      position: o,
      half: r,
      rotation: l,
      grainWorldAxis: m,
      ...c?.color ? { color: c.color } : {}
    };
  }
  resolveRotation(e, o, r) {
    if (!e.rotation) return;
    const n = e.rotation.axis, a = this.evalNumber(e.rotation.degrees) * Math.PI / 180, l = { x: o.x, y: o.y, z: o.z }, c = e.rotation.pivot;
    if (typeof c == "string") {
      const p = U[c];
      l[p.axis] += p.sign * r[p.axis];
    } else if (Array.isArray(c)) {
      const p = /* @__PURE__ */ new Set();
      for (const s of c) {
        const m = U[s];
        if (m.axis === n)
          throw new k(
            `Pivot face "${s}" cannot share the rotation axis (${n})`
          );
        if (p.has(m.axis))
          throw new k(
            `Pivot faces ${c[0]} and ${c[1]} must be on different axes`
          );
        p.add(m.axis), l[m.axis] = o[m.axis] + m.sign * r[m.axis];
      }
    }
    return { axis: n, radians: a, pivot: l };
  }
  flattenPanelDims(e) {
    const o = {};
    for (const [r, n] of Object.entries(e))
      o[r] = { l: n.l, w: n.w, t: n.t, q: n.q };
    return o;
  }
  evalNumber(e) {
    if (typeof e == "number") {
      if (!Number.isFinite(e)) throw new k(`Expected a finite number, got ${e}`);
      return e;
    }
    if (typeof e != "string")
      throw new k(`Expected number or formula, got ${typeof e}`);
    const o = e.startsWith("=") ? e.slice(1).trim() : e.trim(), r = this.flattenForExpr(), n = this.calc.evaluateExpression(o, r);
    if (typeof n == "boolean")
      return n ? 1 : 0;
    if (typeof n != "number")
      throw new k(`Formula did not evaluate to a number: ${e} → ${n}`);
    if (!Number.isFinite(n))
      throw new k(`Formula did not evaluate to a finite number: ${e} → ${n}`);
    return n;
  }
  // FormulaCalculator's expression evaluator resolves `inputs.x` and
  // `panels.x.l` via dot-notation — so we just pass our nested vars as-is.
  flattenForExpr() {
    return this.variables;
  }
}
function Rt(t, e, o = {}, r = {}) {
  return new Zn(t, e, o, r).resolve();
}
const wt = 200, We = (t) => be(v().max(100), t).refine((e) => Object.keys(e).length <= wt, { message: `At most ${wt} entries` });
A({
  productId: v().regex(/^[a-f0-9]{24}$/i),
  values: We(T([re(), v().max(200), kt(), en()])),
  picks: We(v().max(200)).optional(),
  codes: We(v().max(200)).optional()
});
function Qn(t, e, o) {
  const r = {};
  for (const [n, a] of Object.entries(t)) {
    const l = e[n]?.materialGroup, c = l ? o.codes?.[l] : void 0, p = l ? o.picks?.[l] : void 0, s = c || p || a.material;
    r[n] = s && s !== a.material ? { ...a, material: String(s).toUpperCase() } : a;
  }
  return r;
}
const ge = 1e-6, Be = (t, e) => Math.hypot(t.x - e.x, t.y - e.y, t.z - e.z), eo = (t, e, o) => ({ x: t.x + (e.x - t.x) * o, y: t.y + (e.y - t.y) * o, z: t.z + (e.z - t.z) * o }), Ue = (t) => t?.rotation?.radians ?? 0;
function Ve(t, e, o, r, n, a) {
  try {
    const l = { ...o, [r]: n }, c = Rt(t, e, l, a ? a(l) : {});
    return new Map(c.parts.map((p) => [p.id, p]));
  } catch {
    return null;
  }
}
function to(t, e, o, r, n) {
  const a = {};
  for (const [l, c] of Object.entries(o)) {
    if (c.display !== "visualizer") continue;
    const p = Number(c.min), s = Number(c.max);
    if (!Number.isFinite(p) || !Number.isFinite(s) || s <= p) continue;
    const m = Ve(t, e, r, l, p, n), h = Ve(t, e, r, l, s, n), x = Ve(t, e, r, l, (p + s) / 2, n);
    if (!(!m || !h || !x))
      for (const [$, j] of m) {
        if (a[$]) continue;
        const y = h.get($), _ = x.get($);
        if (!y || !_) continue;
        const N = { input: l, min: p, max: s, ...typeof c.step == "number" && c.step > 0 ? { step: c.step } : {} }, q = Ue(j), X = Ue(y);
        if (Math.abs(X - q) > ge && j.rotation && y.rotation && j.rotation.axis === y.rotation.axis && Be(j.rotation.pivot, y.rotation.pivot) < ge && Math.abs(Ue(_) - (q + X) / 2) < 1e-4) {
          a[$] = { ...N, kind: "rotate", axis: j.rotation.axis, pivot: { ...j.rotation.pivot }, radiansAtMin: q, radiansAtMax: X };
          continue;
        }
        Math.abs(X - q) <= ge && Be(j.position, y.position) > ge && Be(_.position, eo(j.position, y.position, 0.5)) < 1e-4 && (a[$] = { ...N, kind: "translate", positionAtMin: { ...j.position }, positionAtMax: { ...y.position } });
      }
  }
  return a;
}
const no = {
  key: 0,
  class: "debug"
}, oo = { id: "sc-configurator" }, ro = {
  key: 0,
  class: "configurator__group-legend"
}, ao = { class: "configurator__group-legend" }, io = /* @__PURE__ */ tn({
  __name: "Configurator",
  props: {
    currency: {
      type: String,
      default: "GBP"
    },
    url: {
      type: String,
      default: ""
    },
    spec: {
      type: Object,
      default: () => ({})
    },
    debug: {
      type: Boolean,
      default: !1
    },
    units: {
      type: String,
      default: "mm"
    },
    formatPrice: {
      type: Function,
      default: (t) => t.toFixed(2)
    },
    // groupKey -> picked material identifier (from MaterialGroupPicker).
    // When a panel references a `materialGroup` and the customer has
    // picked, the pick overrides the panel's declared material before
    // the shape is pushed into the calculator.
    materialPicks: {
      type: Object,
      default: () => ({})
    },
    // Per-group metadata harvested by the picker. Carries:
    //   • `availableThicknesses`: drives `optionsFrom` lookups on
    //     dependent inputs so the customer only sees thicknesses the
    //     picked material actually stocks.
    //   • `selectedThickness`: the customer's choice from the picker's
    //     inline thickness select. Wires the formula's
    //     `inputs.thickness` (or any `optionsFrom: { field: 't' }`
    //     input) directly to the picker so no separate slider needs
    //     to render to the customer.
    // Empty entry = no pick yet → static options + spec default apply.
    materialPickMeta: {
      type: Object,
      default: () => ({})
    },
    // Optional 3D visual assembly spec. When supplied alongside the
    // formula spec, the resolved panel dimensions are mapped into a
    // positioned scene and emitted via `scene` for a consumer (e.g.
    // ProductVisualiser) to render. No effect on pricing.
    assemblySpec: {
      type: Object,
      default: null
    },
    // CSS selector for a Teleport target where display-flagged inputs
    // (e.g. `display: 'visualizer'` for door open angle, drawer pull-
    // out) should render. When unset, those inputs fall back to the
    // inline form area like normal inputs.
    visualizerControlsTarget: {
      type: String,
      default: ""
    }
  },
  emits: ["hardware-result", "panel-result", "scene", "scene-error", "drag-bindings"],
  setup(t, { expose: e, emit: o }) {
    const r = rn(() => import("./ObjectViewer-Cl71skQ2.js")), n = t, a = o, l = nn("calculator"), c = C(() => l());
    let p = null;
    const s = an(null), m = /* @__PURE__ */ new WeakMap();
    let h = 1;
    const x = (i) => {
      if (!i) return 0;
      let u = m.get(i);
      return u || m.set(i, u = h++), u;
    }, $ = () => x(s.value), j = C(() => {
      if (!s.value || !p) return {};
      try {
        return p.calculateVars(ie.value);
      } catch {
        return {};
      }
    }), y = Ee([]), _ = Ee(!1), N = Ee(""), q = C(() => {
      const i = Object.entries(s.value?.inputs ?? {}), u = [];
      let f = 0;
      for (; f < i.length; ) {
        const [g, d] = i[f], I = d?.display === "visualizer";
        if (I && Bt.value.has(g)) {
          f++;
          continue;
        }
        const F = I ? void 0 : d?.group;
        if (!F) {
          u.push({ kind: "single", item: { input: d, key: g, index: f } }), f++;
          continue;
        }
        const K = d?.groupLabel ?? F, b = d?.groupLayout === "row" ? "row" : "column", w = [];
        for (; f < i.length; ) {
          const [R, O] = i[f];
          if (O?.display === "visualizer" || O?.group !== F) break;
          w.push({ input: O, key: R, index: f }), f++;
        }
        u.push({ kind: "group", label: K, key: F, items: w, layout: b });
      }
      return u;
    }), X = C(() => {
      const i = s.value, u = i, f = JSON.stringify({ panels: i?.panels ?? {}, hardware: u?.hardware ?? {}, vars: u?.vars ?? {} });
      return new Set(Object.entries(i?.inputs ?? {}).filter(([g, d]) => d?.display === "visualizer" && !new RegExp(`\\b${g.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(f)).map(([g]) => g));
    }), De = C(() => {
      const i = Object.keys(s.value?.inputs ?? {}), u = X.value;
      return JSON.stringify(y.value.map((f, g) => u.has(i[g]) ? null : f.value));
    });
    let He = null, ae = null;
    const G = C(() => {
      if (!_.value || !y.value.length || y.value.every((f) => f.value === null)) return null;
      const i = De.value + "#" + $();
      if (i === He && ae) return ae;
      const u = Jt();
      if (!u) {
        const f = ot;
        return pt(() => a("scene-error", f)), ae;
      }
      return oe(u), He = i, ae = u, pt(() => a("panel-result", u)), u;
    });
    let qe = null, we;
    const ke = C(() => {
      if (!_.value || !y.value.length || y.value.every((u) => u.value === null)) return;
      const i = De.value + "#" + $();
      return i === qe || (qe = i, we = zt()), we;
    });
    function zt() {
      const i = Gt();
      return i && Et(i);
    }
    function Et(i) {
      const u = s.value?.hardware || {};
      if (!p) return i;
      const f = {}, g = _e();
      for (const [d, I] of Object.entries(i)) {
        const F = u[d]?.visibleWhen;
        if (F)
          try {
            const K = F.replace(/^=\s*/, "");
            if (!p.evaluateExpression(K, g)) continue;
          } catch {
            n.debug && console.warn("[hardware visibleWhen] eval failed for", d, F);
          }
        f[d] = I;
      }
      return f;
    }
    const Pt = C(() => {
      if (ke.value)
        return Object.values(ke.value).reduce((i, u) => i + u.totalCost, 0);
    });
    ne([ke, Pt], ([i, u]) => {
      _.value && a("hardware-result", i ?? null, u ?? 0);
    }, { immediate: !0 });
    const Tt = () => {
      const i = n.materialPickMeta ?? {};
      return {
        picks: n.materialPicks ?? {},
        codes: Object.fromEntries(Object.entries(i).map(([u, f]) => [u, f?.code]))
      };
    }, ie = C(() => {
      const i = Object.keys(s.value?.inputs ?? {});
      return y.value.reduce((u, f, g) => {
        const d = i[g];
        return d && f.value !== null && f.value !== void 0 && (u[d] = f.value), u;
      }, {});
    }), Wt = C(() => {
      if (!n.assemblySpec || !G.value) return null;
      try {
        const i = ie.value, u = Qn(G.value, s.value?.panels ?? {}, Tt());
        return oe(Rt(n.assemblySpec, u, i, j.value));
      } catch (i) {
        const u = i?.message ?? String(i);
        return console.warn("[Configurator] assembly resolve failed:", u), a("scene-error", u), null;
      }
    });
    let Xe = "", Se = {};
    const Ye = C(() => {
      if (!n.assemblySpec || !G.value) return {};
      const i = s.value?.inputs ?? {}, u = Object.fromEntries(Object.entries(ie.value).filter(([d]) => i[d]?.display !== "visualizer")), f = JSON.stringify(u) + "#" + $() + "#" + x(n.assemblySpec);
      if (f === Xe) return Se;
      Xe = f;
      const g = p;
      return Se = oe(to(n.assemblySpec, G.value, i, ie.value, g ? (d) => g.calculateVars(d) : void 0)), Se;
    });
    ne(Ye, (i) => a("drag-bindings", i), { immediate: !0 });
    const Bt = C(() => new Set(Object.values(Ye.value).map((i) => i.input)));
    ne(Wt, (i) => {
      a("scene", i), i && a("scene-error", null);
    });
    const se = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new Set();
    ne([G, () => n.materialPicks, () => n.materialPickMeta], ([i]) => {
      if (!_.value || !i || !c.value || !c.value?.inputShapes) return;
      const u = (b) => b?.name ? b.name.toLowerCase() : "", f = new Map(c.value.inputShapes.map((b) => [String(b.autoId), b])), g = /* @__PURE__ */ new Map(), d = new Set([...se.values()].filter((b) => f.has(b)));
      for (const b of c.value.inputShapes) {
        const w = u(b);
        !d.has(String(b.autoId)) && !g.has(w) && g.set(w, b);
      }
      const I = (b, w) => {
        const R = se.get(b);
        if (R && f.has(R)) return f.get(R);
        const O = g.get(w);
        return O && g.delete(w), O;
      }, F = /* @__PURE__ */ new Set(), K = s.value?.panels || {};
      for (const [b, w] of Object.entries(G.value)) {
        if (!w.name || !pn(w)) continue;
        const R = w.q;
        if (R === !1 || R === null || R === void 0 || typeof R == "number" && R <= 0) continue;
        const O = I(b, u(w)), Q = (K[b] || {}).materialGroup, rt = Q ? n.materialPickMeta?.[Q] : void 0, Dt = rt?.materialKey || rt?.code, Ht = Q ? n.materialPicks?.[Q] : void 0, Me = Dt || Ht || w.material || "", at = {
          ...w,
          name: w.name.toUpperCase() || O?.name.toUpperCase(),
          material: Me ? Me.toUpperCase?.() ?? Me : "",
          bandingOptions: w.bandingOptions || {},
          finishOptions: w.finishOptions || {},
          ...w.planingOptions !== void 0 ? { planingOptions: w.planingOptions } : {},
          orientationLock: w.orientationLock || null,
          notes: N.value,
          readonly: !0
        };
        if (O) {
          const { material: V, ...B } = at;
          (O.material !== V || O.t !== B.t) && Xt("configurator: push row", { row: O.name, group: Q, from: `${O.material}/${O.t}`, to: `${V}/${B.t}` });
          const W = O;
          let le = !1;
          for (const [ee, te] of Object.entries(B)) {
            const st = te !== null && typeof te == "object";
            (st ? JSON.stringify(W[ee]) === JSON.stringify(te) : W[ee] === te) || (W[ee] = te, st && (le = !0));
          }
          const it = O.material !== V;
          if (it && c.value.linkRowMaterialByName(O.autoId, V), le || it || !Ae.has(String(O.autoId))) {
            dt(O, w);
            for (const ee of ["banding", "finish", "planing"])
              c.value.initExtrasOptions(O, ee);
            Ae.add(String(O.autoId));
          }
          se.set(b, String(O.autoId)), F.add(String(O.autoId));
        } else {
          const V = c.value.createAndAddInputShape(at), B = V && typeof V == "object" ? V : c.value.inputShapes.find((W) => !f.has(String(W.autoId)) && !F.has(String(W.autoId)));
          if (B && typeof B == "object") {
            dt(B, w);
            for (const le of ["banding", "finish", "planing"])
              c.value.initExtrasOptions(B, le);
            const W = String(B.autoId);
            se.set(b, W), Ae.add(W), F.add(W);
          }
        }
      }
      c.value.inputShapes.some((b) => !F.has(String(b.autoId))) && (c.value.inputShapes = c.value.inputShapes.filter((b) => F.has(String(b.autoId))));
    }, { immediate: !1, deep: !0 }), on(() => Kt());
    const Ze = (i) => {
      n.debug && console.log(i);
    }, Ut = () => {
      y.value = Object.values(s.value.inputs).map((i) => ({
        value: i.default ?? null
      })), nt(n.materialPickMeta);
    }, Oe = (i, u) => {
      y.value[i] && (y.value[i].value = u);
    };
    function $e(i) {
      const u = i?.optionsFrom;
      if (u?.source === "materialGroup" && u.field === "t" && u.group) {
        const f = n.materialPickMeta?.[u.group]?.availableThicknesses;
        if (Array.isArray(f) && f.length > 0)
          return f.map((g) => ({ value: g, label: `${g} mm` }));
      }
      return Array.isArray(i?.options) ? i.options : [];
    }
    function je(i) {
      const u = i?.optionsFrom;
      return u?.source === "materialGroup" && u.field === "t" && !!u.group;
    }
    const Qe = C(() => ({
      ...dn(Object.keys(s.value?.inputs ?? {}), y.value),
      vars: j.value
    }));
    function _e() {
      return Qe.value;
    }
    function Vt(i) {
      if (!i || typeof i != "string" || !p) return null;
      try {
        const u = i.replace(/^=\s*/, "");
        return !!p.evaluateExpression(u, _e());
      } catch {
        return null;
      }
    }
    function Z(i) {
      return i && typeof i == "object" ? Ie.value.get(i)?.notice ?? "" : "";
    }
    function Lt(i) {
      const u = i?.notice;
      return !u || typeof u.text != "string" || !u.text || u.when && Vt(u.when) !== !0 ? "" : u.text;
    }
    const Ie = C(() => {
      Qe.value;
      const i = /* @__PURE__ */ new Map();
      for (const u of Object.values(s.value?.inputs ?? {}))
        u && typeof u == "object" && i.set(u, { visible: tt(u), notice: Lt(u) });
      return i;
    });
    function et(i) {
      if (!Z(i)) return "";
      const u = i?.notice?.severity;
      return u === "warning" || u === "error" ? u : "info";
    }
    function ce(i) {
      return !(i?.display === "visualizer" && n.visualizerControlsTarget);
    }
    function Fe(i) {
      return !i || typeof i != "object" ? !0 : Ie.value.get(i)?.visible ?? tt(i);
    }
    function tt(i) {
      const u = i?.visibleWhen;
      if (!u || typeof u != "string" || !p) return !0;
      try {
        const f = _e(), g = u.replace(/^=\s*/, "");
        return !!p.evaluateExpression(g, f);
      } catch {
        return !0;
      }
    }
    function nt(i) {
      if (!s.value || !y.value.length) return;
      const u = Object.values(s.value.inputs);
      for (let f = 0; f < u.length; f++) {
        const g = u[f], d = g?.optionsFrom;
        if (d?.source !== "materialGroup" || d.field !== "t" || !d.group) continue;
        const I = i?.[d.group], F = typeof I?.selectedThickness == "number" ? I.selectedThickness : null, K = Array.isArray(I?.availableThicknesses) && I.availableThicknesses.length > 0 ? Math.min(...I.availableThicknesses) : null;
        let b = F ?? K;
        if (b === null) continue;
        const w = $e(g).map((R) => R.value);
        w.length > 0 && !w.includes(b) && (b = typeof g?.default == "number" && w.includes(g.default) ? g.default : w[0]), y.value[f] && y.value[f].value !== b && (y.value[f].value = b);
      }
    }
    ne(() => n.materialPickMeta, (i) => {
      nt(i);
    }, { deep: !0 });
    const Jt = () => {
      try {
        return p.calculatePanelsFromFields(y.value);
      } catch (i) {
        return ot = String(i?.message ?? i).split(`
`)[0], console.error(i), null;
      }
    };
    let ot = "";
    const Gt = () => {
      try {
        return p.calculateHardwareFromFields(y.value);
      } catch (i) {
        return console.error(i), null;
      }
    }, Kt = async () => {
      if (!n.url && !n.spec) {
        console.warn("SmartCut - No formula URL or JSON provided");
        return;
      }
      n.url ? (Ze(`SmartCut - Formula calculator init from url: ${n.url}`), p = new ve({ url: n.url }), s.value = oe(lt(await p.getSpec()))) : n.spec && (Ze("SmartCut - Formula calculator init with JSON"), p = new ve({ spec: ut(n.spec) }), s.value = oe(lt(ut(await p.getSpec())))), Ut(), _.value = !0;
    };
    return e({
      getFieldValues: () => {
        const i = Object.keys(s.value?.inputs ?? {}), u = {};
        return y.value.forEach((f, g) => {
          i[g] !== void 0 && (u[i[g]] = f.value);
        }), u;
      },
      setFieldValues: (i) => {
        Object.keys(s.value?.inputs ?? {}).forEach((f, g) => {
          f in i && Oe(g, i[f]);
        });
      },
      // Customer-entered project name (renders as an input when the spec
      // has a non-empty `projectName` default). Used by Product.vue's
      // saved-configurations panel as the primary label source — falls
      // back to product name + dims when the spec doesn't expose a
      // project-name field.
      /** The live inputs as labelled order lines (RM-512) — hidden inputs left out. Pass saved
       *  values to describe a saved configuration instead (visibility then can't be judged). */
      describeInputs: (i) => {
        const u = s.value?.inputs ?? {};
        if (i) return mt(u, i);
        const f = {}, g = Object.keys(u);
        return y.value.forEach((d, I) => {
          g[I] !== void 0 && (f[g[I]] = d.value);
        }), mt(u, f, (d) => Ie.value.get(u[d])?.visible !== !1);
      },
      getProjectName: () => N.value,
      setProjectName: (i) => {
        N.value = i;
      }
    }), (i, u) => (M(), z(Y, null, [
      t.debug ? (M(), z("div", no, [
        u[1] || (u[1] = Re("div", null, "Developer information", -1)),
        ze(ue(r), {
          data: [G.value],
          paths: ["panelResult"]
        }, null, 8, ["data"])
      ])) : L("", !0),
      Re("div", oo, [
        _.value ? L("", !0) : (M(), fe(Yt, {
          key: 0,
          block: "",
          size: "medium",
          label: ue(Ce)("ecommerce.product.options_loading")
        }, null, 8, ["label"])),
        s.value?.projectName ? (M(), fe(Ne, {
          key: 1,
          id: "project-name",
          type: "string",
          label: ue(Ce)("ecommerce.configurator.project_name"),
          placeholder: ue(Ce)("ecommerce.configurator.project_name_placeholder"),
          value: N.value,
          "onUpdate:value": u[0] || (u[0] = (f) => N.value = f)
        }, null, 8, ["label", "placeholder", "value"])) : L("", !0),
        (M(!0), z(Y, null, ft(q.value, (f, g) => (M(), z(Y, { key: g }, [
          f.kind === "single" && !je(f.item.input) && Fe(f.item.input) ? (M(), fe(ln, {
            key: 0,
            defer: "",
            to: t.visualizerControlsTarget || "body",
            disabled: f.item.input.display !== "visualizer" || !t.visualizerControlsTarget
          }, [
            (M(), fe(sn(ce(f.item.input) ? "fieldset" : "div"), {
              class: pe(ce(f.item.input) ? ["configurator__group", "configurator__group--single", "configurator__group--layout-column"] : "configurator__cell")
            }, {
              default: cn(() => [
                ce(f.item.input) ? (M(), z("legend", ro, de(f.item.input.label), 1)) : L("", !0),
                ze(Ne, {
                  id: "formula-field-" + f.item.index,
                  type: f.item.input.type,
                  label: f.item.input.label,
                  "enable-label": !ce(f.item.input),
                  placeholder: f.item.input.label,
                  min: f.item.input.min ?? 0,
                  max: f.item.input.max ?? null,
                  step: f.item.input.step ?? 1,
                  default: f.item.input.default ?? 0,
                  "true-value": 1,
                  "false-value": 0,
                  options: $e(f.item.input),
                  output: f.item.input.type === "select" ? "number" : void 0,
                  value: y.value[f.item.index]?.value,
                  "onUpdate:value": (d) => Oe(f.item.index, d)
                }, null, 8, ["id", "type", "label", "enable-label", "placeholder", "min", "max", "step", "default", "options", "output", "value", "onUpdate:value"]),
                Z(f.item.input) ? (M(), z("p", {
                  key: 1,
                  class: pe(["configurator__input-notice", `configurator__input-notice--${et(f.item.input)}`])
                }, de(Z(f.item.input)), 3)) : L("", !0)
              ]),
              _: 2
            }, 1032, ["class"]))
          ], 8, ["to", "disabled"])) : f.kind === "group" && f.items.some((d) => Fe(d.input) && !je(d.input)) ? (M(), z("fieldset", {
            key: 1,
            class: pe(["configurator__group", `configurator__group--${f.key}`, `configurator__group--layout-${f.layout}`])
          }, [
            Re("legend", ao, de(f.label), 1),
            (M(!0), z(Y, null, ft(f.items, (d) => (M(), z(Y, {
              key: d.index
            }, [
              !je(d.input) && Fe(d.input) ? (M(), z(Y, { key: 0 }, [
                ze(Ne, {
                  id: "formula-field-" + d.index,
                  type: d.input.type,
                  label: d.input.label,
                  placeholder: d.input.label,
                  min: d.input.min ?? 0,
                  max: d.input.max ?? null,
                  step: d.input.step ?? 1,
                  default: d.input.default ?? 0,
                  "true-value": 1,
                  "false-value": 0,
                  options: $e(d.input),
                  output: d.input.type === "select" ? "number" : void 0,
                  value: y.value[d.index]?.value,
                  "onUpdate:value": (I) => Oe(d.index, I)
                }, null, 8, ["id", "type", "label", "placeholder", "min", "max", "step", "default", "options", "output", "value", "onUpdate:value"]),
                Z(d.input) ? (M(), z("p", {
                  key: 0,
                  class: pe(["configurator__input-notice", `configurator__input-notice--${et(d.input)}`])
                }, de(Z(d.input)), 3)) : L("", !0)
              ], 64)) : L("", !0)
            ], 64))), 128))
          ], 2)) : L("", !0)
        ], 64))), 128))
      ])
    ], 64));
  }
}), ho = /* @__PURE__ */ un(io, [["__scopeId", "data-v-42841075"]]);
export {
  ho as default
};
