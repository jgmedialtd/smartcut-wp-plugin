/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { j as Ae, l as ke, J as Pe, V as bt, k as B, I as Ce, o as Ge, c as Re, f as Le, s as Y, K as Te, x as X } from "./vendor-vue-B_Fef1hD.js";
import { H as Ft, c as Ie, K as Me, M as We } from "./EcommerceCalculator-Dvk75DjR.js";
import { h as Be, f as De, l as M, g as lt, e as rt, s as S, r as T, i as K, j as $e, d as Oe } from "./vendor-d3-DI9vO-24.js";
import { a5 as He, L as Fe, P, a6 as Ne, a7 as O, X as ut, b as Ee, Z as je, a8 as q } from "./NestingShape-Da-5_7HD.js";
import { P as H } from "./PointCollection-CFYoidNd.js";
import { g as Ye } from "./vendor-lodash-wbyiOdVF.js";
function Xe(e) {
  const t = e.x, s = e.x + e.l, i = M().domain([t, s]).range([this.scales.xPositionScale(t), this.scales.xPositionScale(s)]), n = e.y, o = e.y + e.w, a = M().domain([n, o]).range([this.scales.yPositionScale(n), this.scales.yPositionScale(o)]), l = 8;
  this.axes.shapeXAxis ? this.axes.shapeXAxis.attr("transform", `translate(0, ${this.state.h - this.state.padding + l})`).call(lt(i).tickValues(i.domain()).tickSize(4).tickFormat(this.formatNumber)) : this.axes.shapeXAxis = this.selections.axisGroup.append("g").attr("transform", `translate(0, ${this.state.h - this.state.padding + l})`).attr("class", "axis shape x").call(lt(i).tickValues(i.domain()).tickSize(4).tickFormat(this.formatNumber)), e?.stock?.saw?.stockType !== "linear" ? this.axes.shapeYAxis ? this.axes.shapeYAxis.attr("transform", `translate(${this.state.padding - l}, 0)`).call(rt(a).tickValues(a.domain()).tickSize(4).tickFormat(this.formatNumber)) : this.axes.shapeYAxis = this.selections.axisGroup.append("g").attr("transform", `translate(${this.state.padding - l}, 0)`).attr("class", "axis shape y").call(rt(a).tickValues(a.domain()).tickSize(4).tickFormat(this.formatNumber)) : this.axes.shapeYAxis && (this.axes.shapeYAxis.remove(), this.axes.shapeYAxis = null);
}
function _e() {
  if (this.state.device !== "desktop" || !this.settings.main) return;
  this.axes.xAxis.attr("transform", `translate(0, ${this.state.padding})`).call((t) => {
    t.transition().duration(0).call(Be(this.scales.xScale).ticks(5).tickSize(5)), t.selectAll("text").attr("dy", -5);
  });
  const e = this.requiresStretch(this.props.stock.value);
  (!e || e && this.state.stretched) && this.axes.yAxis.attr("transform", `translate(${this.state.w - this.state.padding}, 0)`).call((t) => {
    t.transition().duration(0).call(De(this.scales.yAxisScale).ticks(5).tickSize(5)), t.selectAll("text").attr("dx", 5);
  });
}
function Nt(e, t, s) {
  !s || !e?.length || e.forEach((i, n) => {
    const [o, a] = i;
    s === "x" ? ze.call(this, o, a, t[n]) : Ue.call(this, o, a, t[n]);
  });
}
function ze(e, t, s) {
  const i = M().domain([e, t]).range([
    this.scales.xPositionScale(e),
    this.scales.xPositionScale(t)
  ]), n = Et(i.domain()), o = this.selections.axisGroup.append("g").attr(
    "transform",
    `translate(0, ${this.state.h - this.state.padding + this.state.axisSpacing})`
  ).attr("class", "axis measurement x").call(lt(i).tickValues([n]).tickSize(4).tickFormat(() => this.formatNumber(s)));
  o.selectAll("text").attr("x", 0).attr("y", 0).attr("dy", (a, l, r) => r[l]?.getBBox()?.height + 10), this.axes.cutMeasurementXAxes.push(o);
}
function Ue(e, t, s) {
  const i = M().domain([e, t]).range([
    this.scales.yPositionScale(e),
    this.scales.yPositionScale(t)
  ]), n = Et(i.domain()), o = this.selections.axisGroup.append("g").attr(
    "transform",
    `translate(${this.state.padding - this.state.axisSpacing}, 0)`
  ).attr("class", "axis measurement y").call(rt(i).tickValues([n]).tickSize(4).tickFormat(() => this.formatNumber(s)));
  Ve(o), this.axes.cutMeasurementYAxes.push(o);
}
function Et(e) {
  return (e[1] - e[0]) / 2 + e[0];
}
function Ve(e) {
  e.selectAll("text").attr("x", 0).attr("y", 0).attr("dy", (t, s, i) => i[s]?.getBBox()?.height + 10).attr("dx", (t, s, i) => i[s]?.getBBox()?.width / 4).attr("transform", (t, s, i) => "rotate(90) translate(" + i[s]?.getBBox()?.width / 4 + ")");
}
function _() {
  this.axes.shapeXAxis && (this.axes.shapeXAxis.remove(), this.axes.shapeXAxis = null), this.axes.shapeYAxis && (this.axes.shapeYAxis.remove(), this.axes.shapeYAxis = null);
}
function qe() {
  this.axes.xAxis && this.axes.xAxis.remove(), this.axes.yAxis && this.axes.yAxis.remove();
}
function st() {
  this.axes.cutMeasurementXAxes?.length && (this.axes.cutMeasurementXAxes.forEach((e) => e.remove()), this.axes.cutMeasurementXAxes.length = 0), this.axes.cutMeasurementYAxes?.length && (this.axes.cutMeasurementYAxes.forEach((e) => e.remove()), this.axes.cutMeasurementYAxes.length = 0);
}
function dt(e) {
  return e.autoId;
}
function Ze(e, t) {
  const s = /* @__PURE__ */ new Set();
  function i(n) {
    if (!(!n || s.has(n.autoId))) {
      if (s.add(n.autoId), n.autoId === t)
        return n;
      if (n.children && Array.isArray(n.children)) {
        for (const o of n.children)
          if (o && o.autoId !== n.autoId) {
            const a = i(o);
            if (a) return a;
          }
      }
    }
  }
  return i(e);
}
function nt({ parent: e, near: t, far: s, offcuts: i = [] }) {
  if (!this.props.containerWidth)
    return !1;
  const n = [e, t, s, ...i].filter((o) => o);
  this.selections.segmentRectangles = this.selections.segmentGroup.selectAll("rect").data(n, dt).join(
    (o) => o.append("rect").attr("class", "segment").call((a) => St.call(this, a)),
    (o) => o.call((a) => St.call(this, a)),
    (o) => o.remove()
  ), this.state.env === "development" && Je.call(this, n), !this.settings.app && this.state.env === "development" && Qe.call(this);
}
function St(e) {
  return e.classed("offcut", (t) => t.offcut).classed("near", (t) => t.type === "near").classed("far", (t) => t.type === "far").classed("parent", (t, s) => t.id !== "root" && s === 0).attr("x", (t) => this.getRectangleCoordinate(t, "x")).attr("y", (t) => this.getRectangleCoordinate(t, "y")).attr("width", (t) => this.getWidthAttribute(t)).attr("height", (t) => this.getHeightAttribute(t));
}
function Je(e) {
  this.selections.segmentGroup.selectAll("text").data(e, dt).join(
    (t) => t.append("text").attr("class", "segment-text").call((s) => wt.call(this, s)),
    (t) => t.call((s) => wt.call(this, s)),
    (t) => t.remove()
  );
}
function wt(e) {
  return e.attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t) => this.getRectangleCoordinate(t, "y", "center")).attr("text-anchor", "middle").attr("dominant-baseline", "middle");
}
function Qe() {
  this.selections.segmentRectangles.on("mousedown", function(e, t) {
    console.log("segment", `[${t?.parentId || "-"}]->[${t.id}] {P${t.phase}} ${t.l}x${t.w} ${t.cutDirection} ${t.hasHeadCut ? "HEAD" : "NORM"}`), console.log(t);
  });
}
function jt(e) {
  const t = e?.guillotineState?.parentSegmentID;
  if (!this.props.segments?.value?.length)
    return !1;
  let s;
  if (t) {
    for (const n of this.props.segments.value)
      if (s = Ze(n, t), s) break;
  } else {
    const n = e?.stock?.autoId;
    s = this.props.segments.value.find((o) => o.stock?.autoId === n);
  }
  if (s === void 0)
    return !1;
  const i = s?.children;
  return i?.length ? {
    parent: s,
    children: i
  } : !1;
}
function Yt(e, t = []) {
  if (!e) return t;
  if (e.offcut && t.push(e), e.children && Array.isArray(e.children))
    for (const s of e.children)
      Yt(s, t);
  return t;
}
function Ke() {
  if (!this.props.containerWidth || !this.props.segments?.value?.length)
    return;
  const e = [];
  for (const s of this.props.segments.value)
    Yt(s, e);
  if (!e.length) return;
  this.selections.segmentGroup.attr("display", "block");
  const t = (s) => s.attr("x", (i) => this.getRectangleCoordinate(i, "x")).attr("y", (i) => this.getRectangleCoordinate(i, "y")).attr("width", (i) => this.getWidthAttribute(i)).attr("height", (i) => this.getHeightAttribute(i));
  this.selections.segmentRectangles = this.selections.segmentGroup.selectAll("rect").data(e, dt).join(
    (s) => s.append("rect").attr("class", "segment offcut").call(t),
    (s) => s.call(t),
    (s) => s.remove()
  );
}
const { currentCutIndex: ts } = Ft();
function es() {
  this.props.containerWidth && (this.selections.cutLines = this.selections.cutGroup.selectAll("line").data(this.props.cuts.value, (e, t) => t).join(
    (e) => e.append("line").attr("class", "cut").call((t) => At.call(this, t)),
    (e) => e.call((t) => At.call(this, t)),
    (e) => e.remove()
  ), zt.call(this));
}
function At(e) {
  return e.attr("stroke-width", (t) => {
    const s = this.scales.measurementScale(this.getBladeWidth(t.stock));
    return s < 1 ? 1 : Math.ceil(s);
  }).attr("x1", (t) => {
    let s = t.x1;
    if (t.isTrim && t.stock?.cutType === "beam") {
      const i = this.getBladeWidth(t.stock) / 2;
      t.x1 === t.x2 && (s = t.x1 < t.stock.l / 2 ? t.x1 - i : t.x1 + i);
    }
    return this.scales.xPositionScale(s);
  }).attr("x2", (t) => {
    let s = t.x2;
    if (t.isTrim && t.stock?.cutType === "beam") {
      const i = this.getBladeWidth(t.stock) / 2;
      t.x1 === t.x2 && (s = t.x2 < t.stock.l / 2 ? t.x2 - i : t.x2 + i);
    }
    return this.scales.xPositionScale(s);
  }).attr("y1", (t) => {
    let s = t.y1;
    if (t.isTrim && t.stock?.cutType === "beam") {
      const i = this.getBladeWidth(t.stock) / 2;
      t.y1 === t.y2 && (s = t.y1 < t.stock.w / 2 ? t.y1 - i : t.y1 + i);
    }
    return this.scales.yPositionScale(s);
  }).attr("y2", (t) => {
    let s = t.y2;
    if (t.isTrim && t.stock?.cutType === "beam") {
      const i = this.getBladeWidth(t.stock) / 2;
      t.y1 === t.y2 && (s = t.y2 < t.stock.w / 2 ? t.y2 - i : t.y2 + i);
    }
    return this.scales.yPositionScale(s);
  }).classed("trim", (t) => t.isTrim).classed("head", (t) => t.isHead);
}
function Xt(e, t, s) {
  return e.guillotineState.parentSegmentID === t && s && e.guillotineState.segmentCutOrder < s;
}
function _t(e, t) {
  return e.guillotineState?.parentSegmentID !== null && !e?.isTrim ? e.guillotineState.parentSegmentID === t : !1;
}
function ss(e, t, s) {
  this.selections.cutLines.style("visibility", (i) => typeof e.guillotineState?.[s] == "number" && typeof i.guillotineState?.[s] == "number" && i.guillotineState[s] <= e.guillotineState[s] ? "visible" : "hidden"), this.selections.cutLines.classed("highlight", !1).classed("completed", !1).classed("inside-segment", !1).classed("offcut-cut", !1), this.selections.cutLines.classed("offcut-cut", (i, n) => n === t);
}
function is(e, t, s, i) {
  this.selections.cutLines.style("visibility", (o) => typeof e.guillotineState[s] == "number" && o.guillotineState[s] <= e.guillotineState[s] || !i && o.guillotineState.parentSegmentID === t ? "visible" : "hidden"), ts.value !== null && this.selections.cutLabels && (this.selections.cutLabels.style("visibility", (o) => typeof e.guillotineState[s] == "number" && o.guillotineState[s] <= e.guillotineState[s] ? "visible" : "hidden"), this.selections.cutBackgrounds && this.selections.cutBackgrounds.style("visibility", (o) => typeof e.guillotineState[s] == "number" && o.guillotineState[s] <= e.guillotineState[s] ? "visible" : "hidden")), this.selections.cutLines.classed("offcut-cut", !1), this.selections.cutLines.classed("highlight", (o) => e.stock.cutType === "guillotine" && o.isTrim ? o.position === e.type : o.guillotineState[s] === e.guillotineState[s]), this.selections.cutLines.classed("ptx-dummy", (o) => o?.ptxData?.isDummy), i || os.call(this, e, t);
}
function ns(e, t, s, i, n) {
  this.selections.cutLines.style("visibility", (a, l) => l <= t ? "visible" : "hidden"), this.state.env === "development" && this.selections.cutLabels && (this.selections.cutLabels.style("visibility", (a, l) => l <= t ? "visible" : "hidden"), this.selections.cutBackgrounds && this.selections.cutBackgrounds.style("visibility", (a, l) => l <= t ? "visible" : "hidden"));
  let o;
  if (e?.dimension === "l" ? o = [
    [0 + (s.l1 ?? 0), e.y1 - n],
    [e.y1 + n, e.stock.w - (s?.y2 ? s.y2 : 0)]
  ] : e?.dimension === "w" && (o = [
    [0 + (s.w1 ?? 0), e.x1 - n],
    [e.x1 + n, e.stock.l - (s?.x2 ? s.x2 : 0)]
  ]), o?.length) {
    const a = [
      o[0][1] - o[0][0],
      o[1][1] - o[1][0]
    ];
    this.state.device === "desktop" && !e.isTrim && Nt.call(this, o, a, i);
  }
  this.selections.cutLines.classed("offcut-cut", !1), this.selections.cutLines.classed("highlight", (a, l) => l === t);
}
function zt() {
  this.selections.cutLines.style("visibility", "visible").classed("highlight", !1).classed("completed", !1).classed("inside-segment", !1).classed("ptx-dummy", !1).classed("offcut-cut", !1), this.selections?.cutLabels && this.selections.cutLabels.style("visibility", "hidden"), this.selections?.cutBackgrounds && this.selections.cutBackgrounds.style("visibility", "hidden"), this.selections.cutLines.attr("stroke-width", (e) => {
    const t = this.scales.measurementScale(this.getBladeWidth(e.stock));
    return Math.max(1, Math.ceil(t));
  }), _.call(this), st.call(this);
}
function os(e, t) {
  const s = e?.guillotineState?.segmentCutOrder;
  if (s == null) return;
  this.selections.cutLines.classed("completed", (p) => Xt(p, t, s)), this.selections.cutLines.classed("inside-segment", (p) => _t(p, t));
  const i = jt.call(this, e);
  if (i === !1) return;
  const { parent: n, children: o } = i, { near: a } = Ut(e, o);
  if (!a) return;
  let l = [], r;
  const c = this.getHalfBladeWidth(e.stock), h = e.dimension === "l" ? "y" : "x";
  e?.dimension === "l" ? (l = [
    [
      a.y,
      a.y + a.w
    ],
    [
      e.y1 + c,
      n.y + n.w
    ]
  ], r = [e?.distances?.bottom, e?.distances.top]) : e?.dimension === "w" && (l = [
    [
      a.x,
      a.x + a.l
    ],
    [
      e.x1 + c,
      n.x + n.l
    ]
  ], r = [e?.distances?.left, e?.distances?.right]), this.state.device === "desktop" && !e.isTrim && r && Nt.call(this, l, r, h);
}
function as(e = null, t = "") {
  if (e === null || this.selections.cutLines.empty()) return;
  const s = this.props.cuts.value[e];
  if (!s) return;
  if (_.call(this), st.call(this), e !== null && e >= 0 && e < this.selections.cutLines.size()) {
    const f = this.selections.cutLines.nodes()[e].parentElement;
    if (!f) return;
    S(f).raise();
  }
  const i = s.guillotineState?.parentSegmentID, n = this.getHalfBladeWidth(s.stock), o = s.dimension === "l" ? "y" : "x", a = s?.stock?.trim, l = t === "ptx" ? "ptxOrder" : "order";
  if (s.isTrim && ["guillotine", "beam"].includes(s?.stock?.cutType)) {
    ss.call(this, s, e, l), kt.call(this, s, e, i), this.removeSegments();
    return;
  }
  if (["guillotine", "beam"].includes(s?.stock?.cutType) && i !== null && typeof i < "u" ? is.call(this, s, i, l, t) : ns.call(this, s, e, a, o, n), kt.call(this, s, e, i), t === "ptx") {
    this.removeSegments();
    return;
  }
  const r = jt.call(this, s);
  if (r === !1)
    return;
  const { parent: c, children: h } = r;
  if (!s?.guillotineState?.parentSegmentID)
    return nt.call(this, { parent: c });
  if (s.stock?.cutType === "beam" && c.phase === 0) {
    const y = this.props.segments.value.find((b) => b.stock?.autoId === s.stock?.autoId)?.children || h, k = y.find((b) => b.offcut === !0 && b.y === 0 && b.isTrimOffcut === !0), x = y.find((b) => b.offcut === !0 && b !== k && b.y + b.w >= s.stock.w - (s.stock.trim?.l2 || 0)), w = y.filter((b) => !b.offcut), A = w.find((b) => b.type === "near"), C = w.find((b) => b.type === "far"), G = [k, x].filter(Boolean);
    return nt.call(this, { parent: c, near: A, far: C, offcuts: G });
  }
  const { near: p, far: d, offcuts: m } = Ut(s, h);
  nt.call(this, { parent: c, near: p, far: d, offcuts: m });
}
function Ut(e, t) {
  const s = e.dimension === "l" ? "y" : "x", i = e.dimension === "l" ? "w" : "l", n = e.stock?.cutType === "beam";
  let o, a;
  if (n)
    o = t.find((r) => r.type === "near" && !r.offcut), a = t.find((r) => r.type === "far" && !r.offcut);
  else {
    const c = e[s + "1"], h = e.stock.halfBladeWidth;
    o = t.find((p) => p.type === "near" && Math.abs(p[s] + p[i] - (c - h)) < 1e-6), a = t.find((p) => p.type === "far" && Math.abs(p[s] - (c + h)) < 1e-6);
  }
  const l = t.filter((r) => r.offcut === !0 && r !== o && r !== a);
  return { near: o, far: a, offcuts: l };
}
function kt(e, t, s) {
  this.selections.cutLines.attr("stroke-width", (i, n) => {
    const o = this.scales.measurementScale(this.getBladeWidth(i.stock));
    let a = Math.max(1, Math.ceil(o));
    const l = e?.guillotineState?.segmentCutOrder;
    return (Xt(i, s, l) || _t(i, s)) && (a += 1), n === t && Math.ceil(this.scales.measurementScale(this.getBladeWidth(i.stock))) < 5 && (a = 5), a;
  });
}
function ls(e) {
  if (e.length < 2) return [];
  const t = (o) => o.type !== "rapid", s = [];
  let i = [e[0]], n = t(e[1]);
  for (let o = 1; o < e.length; o++)
    t(e[o]) !== n && (s.push({ points: i, cutting: n }), i = [e[o - 1]], n = t(e[o])), i.push(e[o]);
  return s.push({ points: i, cutting: n }), s;
}
function rs() {
  if (!this.settings.main || !this.props.cuttingPlan?.value) return;
  const e = this.props.cuttingPlan.value;
  if (!e.contours?.length) return;
  this.selections.cuttingPathGroup || (this.selections.cuttingPathGroup = this.selections.svgCanvas.append("g").attr("class", "cutting-path")), this.selections.cuttingPathGroup.selectAll("*").remove();
  const t = this.scales.xPositionScale, s = this.scales.yPositionScale;
  let i = { x: 0, y: 0 };
  e.contours.forEach((n, o) => {
    const a = n.leadIn.length > 0 ? n.leadIn[0] : n.contour[0];
    if (!a) return;
    this.selections.cuttingPathGroup.append("line").attr("class", "contour rapid").datum({ contourIndex: o }).attr("x1", t(i.x)).attr("y1", s(i.y)).attr("x2", t(a.x)).attr("y2", s(a.y)).attr("stroke", "#000").attr("stroke-width", 0.5).attr("stroke-dasharray", "2,3").attr("fill", "none"), i = n.leadOut.length > 0 ? n.leadOut[n.leadOut.length - 1] : n.contour.length > 0 ? n.contour[n.contour.length - 1] : a;
  }), e.contours.forEach((n, o) => {
    const a = [
      ...n.leadIn,
      ...n.contour,
      ...n.leadOut
    ];
    for (const l of ls(a)) {
      const r = l.points.map(
        (h, p) => `${p === 0 ? "M" : "L"} ${t(h.x)} ${s(h.y)}`
      ).join(" "), c = this.selections.cuttingPathGroup.append("path").attr("class", `contour ${l.cutting ? "cut" : "rapid"}`).datum({ contourIndex: o }).attr("d", r).attr("fill", "none");
      l.cutting ? c.attr("stroke", "#ff00ff").attr("stroke-width", 1) : c.attr("stroke", "#000").attr("stroke-width", 0.5).attr("stroke-dasharray", "2,3");
    }
  });
}
function cs(e) {
  if (!this.selections.cuttingPathGroup) return;
  const t = this.selections.cuttingPathGroup.selectAll(".contour");
  if (e === null) {
    t.style("opacity", 1).classed("active", !1);
    return;
  }
  t.style("opacity", (s) => s.contourIndex <= e ? 1 : 0.15).classed("active", (s) => s.contourIndex === e);
}
function hs() {
  Vt.call(this), this.selections.cuttingPathGroup && (this.selections.cuttingPathGroup.remove(), this.selections.cuttingPathGroup = null);
}
const W = /* @__PURE__ */ new WeakMap();
function us(e, t, s) {
  const i = [];
  let n = 0, o = t(0), a = s(0);
  const l = (r, c, h) => {
    const p = r - o, d = c - a;
    n += Math.sqrt(p * p + d * d), i.push({ sx: r, sy: c, type: h, cumDist: n }), o = r, a = c;
  };
  return i.push({ sx: o, sy: a, type: "rapid", cumDist: 0 }), e.contours.forEach((r) => {
    const c = r.leadIn.length > 0 ? r.leadIn[0] : r.contour[0];
    if (!c) return;
    l(t(c.x), s(c.y), "rapid");
    const h = [
      ...r.leadIn,
      ...r.contour,
      ...r.leadOut
    ];
    for (let p = 1; p < h.length; p++) {
      const d = h[p];
      l(t(d.x), s(d.y), d.type === "rapid" ? "rapid" : "cutting");
    }
  }), i;
}
function ds(e, t) {
  if (t <= 0) return { sx: e[0].sx, sy: e[0].sy, type: e[0].type };
  for (let i = 1; i < e.length; i++)
    if (e[i].cumDist >= t) {
      const n = e[i - 1], o = e[i], a = o.cumDist - n.cumDist;
      if (a === 0) return { sx: o.sx, sy: o.sy, type: o.type };
      const l = (t - n.cumDist) / a;
      return {
        sx: n.sx + (o.sx - n.sx) * l,
        sy: n.sy + (o.sy - n.sy) * l,
        type: o.type
      };
    }
  const s = e[e.length - 1];
  return { sx: s.sx, sy: s.sy, type: s.type };
}
function fs() {
  if (!this.props.cuttingPlan?.value || !this.selections.cuttingPathGroup) return;
  const e = this.props.cuttingPlan.value;
  if (!e.contours?.length) return;
  let t = W.get(this);
  if (!t || !t.waypoints.length) {
    const o = this.scales.xPositionScale, a = this.scales.yPositionScale, l = us(e, o, a);
    if (l.length < 2) return;
    const r = l[l.length - 1].cumDist;
    t = {
      waypoints: l,
      totalDistance: r,
      progress: 0,
      playing: !0,
      speed: 1 / 8,
      // complete full path in ~8 seconds
      rafId: null,
      lastTime: null
    }, W.set(this, t);
  } else
    t.playing = !0, t.lastTime = null;
  this.selections.cuttingPathGroup.select(".cutting-path-dot").empty() && this.selections.cuttingPathGroup.append("circle").attr("class", "cutting-path-dot").attr("r", 4).attr("fill", "#000").attr("stroke", "#fff").attr("stroke-width", 1.5), this.selections.cuttingPathGroup.select(".cutting-path-trail-cut").empty() && this.selections.cuttingPathGroup.append("path").attr("class", "cutting-path-trail-cut").attr("fill", "none").attr("stroke-width", 2).attr("stroke", "#000").attr("opacity", 0.6), this.selections.cuttingPathGroup.select(".cutting-path-trail-rapid").empty() && this.selections.cuttingPathGroup.append("path").attr("class", "cutting-path-trail-rapid").attr("fill", "none").attr("stroke-width", 1.5).attr("stroke", "#000").attr("stroke-dasharray", "2,3").attr("opacity", 0.6);
  const i = this, n = (o) => {
    if (!t.playing) return;
    t.lastTime === null && (t.lastTime = o);
    const a = (o - t.lastTime) / 1e3;
    t.lastTime = o, t.progress += t.speed * a, t.progress >= 1 && (t.progress = 1, t.playing = !1);
    const l = t.progress * t.totalDistance, r = ds(t.waypoints, l);
    i.selections.cuttingPathGroup.select(".cutting-path-dot").attr("cx", r.sx).attr("cy", r.sy).attr("fill", "#000");
    let h = "", p = "", d = null;
    for (let m = 0; m < t.waypoints.length; m++) {
      const f = t.waypoints[m];
      if (f.cumDist > l) break;
      f.type === "cutting" ? ((!d || d.type !== "cutting") && (h += ` M ${d ? d.sx : f.sx} ${d ? d.sy : f.sy}`), h += ` L ${f.sx} ${f.sy}`) : ((!d || d.type !== "rapid") && (p += ` M ${d ? d.sx : f.sx} ${d ? d.sy : f.sy}`), p += ` L ${f.sx} ${f.sy}`), d = f;
    }
    t.progress < 1 && d && (r.type === "cutting" ? h += ` L ${r.sx} ${r.sy}` : p += ` L ${r.sx} ${r.sy}`), i.selections.cuttingPathGroup.select(".cutting-path-trail-cut").attr("d", h), i.selections.cuttingPathGroup.select(".cutting-path-trail-rapid").attr("d", p), t.playing && (t.rafId = requestAnimationFrame(n));
  };
  t.rafId && cancelAnimationFrame(t.rafId), t.rafId = requestAnimationFrame(n);
}
function ps() {
  const e = W.get(this);
  e && (e.playing = !1, e.rafId && (cancelAnimationFrame(e.rafId), e.rafId = null), e.lastTime = null);
}
function Vt() {
  const e = W.get(this);
  e && (e.playing = !1, e.rafId && (cancelAnimationFrame(e.rafId), e.rafId = null), W.delete(this)), this.selections.cuttingPathGroup && (this.selections.cuttingPathGroup.select(".cutting-path-dot").remove(), this.selections.cuttingPathGroup.select(".cutting-path-trail-cut").remove(), this.selections.cuttingPathGroup.select(".cutting-path-trail-rapid").remove());
}
function gs() {
  const e = W.get(this);
  e && (e.playing = !1, e.rafId && (cancelAnimationFrame(e.rafId), e.rafId = null), e.lastTime = null), W.delete(this), this.selections.cuttingPathGroup && (this.selections.cuttingPathGroup.select(".cutting-path-dot").remove(), this.selections.cuttingPathGroup.select(".cutting-path-trail-cut").remove(), this.selections.cuttingPathGroup.select(".cutting-path-trail-rapid").remove());
}
function ms() {
  return W.get(this)?.playing ?? !1;
}
function ys(e) {
  const t = W.get(this);
  t && (t.speed = e);
}
class z {
  x;
  y;
  z;
  a;
  b;
  stock;
  direction;
  type;
  corner;
  shapePosition;
  grid;
  raycast;
  collision;
  tooClose;
  adjustedForMinSpacing;
  constructor(t, s, i = 0) {
    this.x = t, this.y = s, this.z = i, this.raycast = !1, this.collision = !1, this.tooClose = !1, this.adjustedForMinSpacing = !1;
  }
  validate() {
    if (isNaN(this.x) || isNaN(this.y))
      throw new Error("invalid FastPoint coordinates");
  }
  /** Map key — must match Point.getKey() so PointCollection can hold both. */
  getKey() {
    return `${this.x},${this.y}`;
  }
  /**
   * Clone with optional new (x, y). Mirrors Point.cloneAt so callers in the
   * placement loop don't need to branch on type.
   */
  cloneAt(t = null, s = null) {
    const i = new z(t ?? this.x, s ?? this.y, this.z);
    return this.a !== void 0 && (i.a = this.a), this.b !== void 0 && (i.b = this.b), this.stock && (i.stock = this.stock), this.direction && (i.direction = this.direction), this.type && (i.type = this.type), this.corner && (i.corner = this.corner), this.shapePosition && (i.shapePosition = this.shapePosition), this.grid && (i.grid = this.grid), this.raycast && (i.raycast = this.raycast), this.collision && (i.collision = this.collision), this.tooClose && (i.tooClose = this.tooClose), this.adjustedForMinSpacing && (i.adjustedForMinSpacing = this.adjustedForMinSpacing), i;
  }
  /** Accepts shapes whose `l`/`w` are technically optional in the schema —
   *  treats missing dims as zero so a non-placed shape never matches. */
  collidesWith(t) {
    const s = t.l ?? 0, i = t.w ?? 0;
    return this.x >= t.x && this.x <= t.x + s && this.y >= t.y && this.y <= t.y + i;
  }
  isIdenticalTo(t) {
    return this.x === t.x && this.y === t.y;
  }
  getAvailableShapePositions(t, s = !1) {
    return He(this, t, s);
  }
  static fromCoords(t, s, i) {
    return new z(t, s, i ?? 0);
  }
}
function D(e, t, s, i, n = null, o = null) {
  return new Fe({ x1: e, y1: t, x2: s, y2: i, origin: n, type: o });
}
function xs(e, t) {
  const s = e.getCorners(), i = {};
  return s.bottomLeft.x > 0 && s.bottomLeft.y > 0 && (i.bottomLeftDown = D(
    s.bottomLeft.x,
    s.bottomLeft.y,
    s.bottomLeft.x,
    0,
    "bottomLeft",
    "bottomLeftDown"
  ), i.bottomLeftLeft = D(
    s.bottomLeft.x,
    s.bottomLeft.y,
    0,
    s.bottomLeft.y,
    "bottomLeft",
    "bottomLeftLeft"
  )), s.topLeft.x > 0 && s.topLeft.y < t.w && (i.topLeftLeft = D(
    s.topLeft.x,
    s.topLeft.y,
    0,
    s.topLeft.y,
    "topLeft",
    "topLeftLeft"
  ), i.topLeftTop = D(
    s.topLeft.x,
    s.topLeft.y,
    s.topLeft.x,
    t.w,
    "topLeft",
    "topLeftTop"
  )), s.topRight.y < t.w && s.topRight.x < t.l && (i.topRightTop = D(
    s.topRight.x,
    s.topRight.y,
    s.topRight.x,
    t.w,
    "topRight",
    "topRightTop"
  ), i.topRightRight = D(
    s.topRight.x,
    s.topRight.y,
    t.l,
    s.topRight.y,
    "topRight",
    "topRightRight"
  )), s.bottomRight.x < t.l && s.bottomRight.y > 0 && (i.bottomRightRight = D(
    s.bottomRight.x,
    s.bottomRight.y,
    t.l,
    s.bottomRight.y,
    "bottomRight",
    "bottomRightRight"
  ), i.bottomRightDown = D(
    s.bottomRight.x,
    s.bottomRight.y,
    s.bottomRight.x,
    0,
    "bottomRight",
    "bottomRightDown"
  )), i;
}
function U(e, t, s = null) {
  if (e.has(t.x, t.y)) {
    const i = e.get(t.x, t.y);
    i.type === "group" && !s && (i.type = void 0);
    return;
  }
  s && (t.type = s), e.add(t);
}
function tt(e, t, s = null) {
  for (const i of t) {
    if (!i) return;
    U(e, i, s);
  }
}
function v(e, t, s, i, n) {
  const o = vs[e](t, s);
  return i && (o.corner = i), n && (o.direction = n), o;
}
const vs = {
  bottom: (e, t) => {
    const s = e.cloneAt(e.x, e.y - t);
    return s.grid = "bottom", s;
  },
  bottomLeft: (e, t) => {
    const s = e.cloneAt(e.x - t, e.y - t);
    return s.grid = "bottomLeft", s;
  },
  bottomRight: (e, t) => {
    const s = e.cloneAt(e.x + t, e.y - t);
    return s.grid = "bottomRight", s;
  },
  left: (e, t) => {
    const s = e.cloneAt(e.x - t, e.y);
    return s.grid = "left", s;
  },
  centre: (e) => {
    const t = e.cloneAt(e.x, e.y);
    return t.grid = "centre", t;
  },
  right: (e, t) => {
    const s = e.cloneAt(e.x + t, e.y);
    return s.grid = "right", s;
  },
  top: (e, t) => {
    const s = e.cloneAt(e.x, e.y + t);
    return s.grid = "top", s;
  },
  topLeft: (e, t) => {
    const s = e.cloneAt(e.x - t, e.y + t);
    return s.grid = "topLeft", s;
  },
  topRight: (e, t) => {
    const s = e.cloneAt(e.x + t, e.y + t);
    return s.grid = "topRight", s;
  }
};
function bs(e, t, s) {
  const i = new H(), n = s.toArray().sort(Jt), o = t.bladeWidth;
  if (n.forEach((a) => {
    const l = a.corner, r = a.type;
    if (!o)
      i.add(a);
    else
      switch (l) {
        case "topRight":
          {
            const c = v("top", a, o, l);
            r && (c.type = r), i.add(c);
            const h = v("right", a, o, l);
            r && (h.type = r), i.add(h);
          }
          break;
        case "topLeft":
          {
            const c = v("top", a, o, l);
            r && (c.type = r), i.add(c);
            const h = v("left", a, o, l);
            r && (h.type = r), i.add(h);
          }
          break;
        case "bottomRight":
          {
            const c = v("bottom", a, o, l);
            r && (c.type = r), i.add(c);
            const h = v("right", a, o, l);
            r && (h.type = r), i.add(h);
          }
          break;
        case "bottomLeft":
          {
            const c = v("bottom", a, o, l);
            r && (c.type = r), i.add(c);
            const h = v("left", a, o, l);
            r && (h.type = r), i.add(h);
          }
          break;
      }
  }), o) {
    const a = i.toArray();
    for (let l = a.length; l--; ) {
      const r = a[l];
      s.has(r.x, r.y) && i.remove(r.x, r.y);
    }
  } else {
    const a = i.toArray();
    for (let l = a.length; l--; ) {
      const r = a[l];
      for (let c = e.length; c--; ) {
        const h = e[c];
        if (r.x === h.x && r.y === h.y) {
          i.remove(r.x, r.y);
          break;
        }
      }
    }
  }
  if (o) {
    const a = /* @__PURE__ */ new Set();
    let l, r, c, h;
    t?.constructor?.name === "Stock" && t?.trimmed || t?.constructor?.name === "Segment" ? (l = t.x, r = t.y, c = t.x + t.l, h = t.y + t.w) : (l = t.x + (t?.trim?.w1 ?? 0), r = t.y + (t?.trim?.l1 ?? 0), c = t.x + t.l - (t?.trim?.w2 ?? 0), h = t.y + t.w - (t?.trim?.l2 ?? 0));
    let p = i.toArray();
    for (let d = p.length; d--; ) {
      const m = p[d];
      (O.lessThan(m.x, l) || O.lessThan(m.y, r) || O.greaterThan(m.x, c) || O.greaterThan(m.y, h)) && p.splice(d, 1);
    }
    i.clear(), p.forEach((d) => i.add(d)), a.clear(), p = i.toArray();
    for (let d = p.length; d--; ) {
      const m = p[d];
      for (let f = e.length; f--; ) {
        const y = e[f];
        if (m.collidesWith(y)) {
          i.remove(m.x, m.y);
          break;
        }
      }
    }
  }
  return i;
}
function qt(e, t, s) {
  let i = [];
  const n = e.getMinSpacing(s.saw), o = t.corner, a = t.direction;
  if (t.type === "shape")
    switch (o) {
      case "topLeft":
        a === "rl" && (i.push(v("right", t, n, o, a)), i.push(v("topRight", t, n, o, a))), a === "bt" && (i.push(v("bottom", t, n, o, a)), i.push(v("bottomLeft", t, n, o, a)));
        break;
      case "topRight":
        a === "lr" && (i.push(v("left", t, n, o, a)), i.push(v("topLeft", t, n, o, a))), a === "bt" && (i.push(v("bottom", t, n, o, a)), i.push(v("bottomRight", t, n, o, a)));
        break;
      case "bottomRight":
        a === "lr" && (i.push(v("left", t, n, o, a)), i.push(v("bottomLeft", t, n, o, a))), a === "tb" && (i.push(v("top", t, n, o, a)), i.push(v("topRight", t, n, o, a)));
        break;
      case "bottomLeft":
        a === "rl" && (i.push(v("right", t, n, o, a)), i.push(v("bottomRight", t, n, o, a))), a === "tb" && (i.push(v("top", t, n, o, a)), i.push(v("topLeft", t, n, o, a)));
        break;
    }
  else if (t.type === "edge")
    switch (a) {
      case "rl":
      case "lr":
        i.push(v("top", t, 0)), i.push(v("centre", t, 0)), i.push(v("bottom", t, 0));
        break;
      case "tb":
      case "bt":
        i.push(v("left", t, 0)), i.push(v("right", t, 0)), i.push(v("centre", t, 0));
        break;
    }
  if (i = i.filter((r) => r.x >= 0 && r.y >= 0), !i.length) return null;
  const l = new H();
  for (const r of i)
    r.raycast = !0, tt(l, pt(e, r, s).toArray());
  return te(e, s, l), l;
}
function Ss(e, t, s = !1) {
  const i = new H();
  return e.sort(Jt), e.forEach((n) => {
    Ne(n) ? (tt(i, n.getCoords(t, s)), n.shapes.forEach((o) => {
      if (o.x === null || o.x === void 0 || o.y === null || o.y === void 0) return;
      const a = o.getCoords(t, s);
      tt(i, a, "group");
    })) : tt(i, n.getCoords(t, s));
  }), i.points.forEach((n) => {
    n.stock = t.getStock;
  }), i;
}
function Zt(e = [], t, s, i = !1) {
  const n = Ss(
    e === null ? t : e,
    s,
    i
  );
  return bs(
    t,
    s,
    n
  );
}
function Jt(e, t) {
  return e.y === t.y ? t.x - e.x : t.y - e.y;
}
function Qt(e, t, s, i, n, o) {
  e.a = t.id, e.b = s ? s.id : null, e.direction = i, e.raycast = !0, e.type = n, e.corner = o;
}
function Kt(e, t) {
  if (e.saw.cutType !== "efficiency" || t.length <= 1) return null;
  let s = new H();
  const i = ft(t, e);
  for (const l of t)
    for (const r of i) {
      if (r.shape.id === l.id) continue;
      const c = Object.values(r.rays).filter((h) => h !== void 0);
      for (const h of c)
        ws(
          h,
          r.shape,
          l,
          s
        );
    }
  const o = e.saw.efficiencyOptions.primaryCompression === "l" ? "lr" : "tb", a = t.reduce((l, r) => (o === "tb" ? l.x + l.l > r.x + r.l : l.y + l.w > r.y + r.w) ? l : r);
  return i.filter(({ shape: l }) => l.id === a.id).forEach(({ shape: l, rays: r }) => {
    const c = Object.values(r).filter((h) => h !== void 0);
    for (const h of c) {
      const p = new P(h.x2, h.y2);
      o === h.direction && (Qt(p, l, null, h.direction, "edge"), U(s, p));
    }
  }), s = As(s), s;
}
function ft(e, t) {
  return e.map((s) => {
    const i = xs(s, t);
    return {
      shape: s,
      rays: i
    };
  });
}
function ws(e, t, s, i) {
  switch (e.direction) {
    case "rl":
      Z(
        e,
        t,
        s,
        i,
        s.x + s.l
      );
      break;
    case "lr":
      Z(
        e,
        t,
        s,
        i,
        s.x
      );
      break;
    case "tb":
      Z(
        e,
        t,
        s,
        i,
        s.y + s.w
      );
      break;
    case "bt":
      Z(
        e,
        t,
        s,
        i,
        s.y
      );
      break;
  }
}
function Z(e, t, s, i, n) {
  const o = e.dimension === "w", a = o ? "y" : "x", l = o ? "x" : "y", r = o ? "l" : "w";
  if (e[`${l}1`] >= s[l] && e[`${l}1`] <= s[l] + s[r]) {
    const c = e.direction === "lr" && e[`${a}1`] <= n && e[`${a}2`] >= n, h = e.direction === "rl" && e[`${a}1`] >= n && e[`${a}2`] <= n, p = e.direction === "bt" && e[`${a}1`] <= n && e[`${a}2`] >= n, d = e.direction === "tb" && e[`${a}1`] >= n && e[`${a}2`] <= n;
    if (c || h || p || d) {
      const f = o ? e[`${l}1`] : n, y = o ? n : e[`${l}1`], k = new P(f, y), x = e.origin;
      Qt(k, t, s, e.direction, "shape", x), U(i, k);
    }
  }
}
function As(e) {
  const t = new H();
  return e.points.size === 0 || new Set(e.toArray().map((i) => i.a)).forEach((i) => {
    const n = e.toArray().filter((o) => o.a === i);
    ["right", "left", "top", "bottom"].forEach((o) => {
      const a = ks(
        n,
        o
      );
      a && U(t, a);
    });
  }), t;
}
function ks(e, t) {
  return e.length === 0 ? null : e.reduce((s, i) => {
    switch (t) {
      case "left":
        return !s || i.x < s.x ? i : s;
      case "right":
        return !s || i.x > s.x ? i : s;
      case "top":
        return !s || i.y > s.y ? i : s;
      case "bottom":
        return !s || i.y < s.y ? i : s;
      default:
        return null;
    }
  }, null);
}
function pt(e, t, s, i = !1) {
  const n = new H(), o = t.getAvailableShapePositions(s, i), a = Cs(t, e, s), l = Ps(a);
  for (const r of o) {
    let c;
    switch (r) {
      case "bottomLeft":
        c = l.cloneAt(l.x - e.l, l.y - e.w), c.shapePosition = "bottomLeft";
        break;
      case "bottomRight":
        c = l.cloneAt(l.x, l.y - e.w), c.shapePosition = "bottomRight";
        break;
      case "topLeft":
        c = l.cloneAt(l.x - e.l, l.y), c.shapePosition = "topLeft";
        break;
      case "topRight":
        c = l.cloneAt(l.x, l.y), c.shapePosition = "topRight";
        break;
      default:
        continue;
    }
    U(n, c);
  }
  return te(e, s, n), n;
}
function Ps(e) {
  if (e instanceof z) return e;
  const t = new z(e.x, e.y, e.z);
  return e.a !== void 0 && (t.a = e.a), e.b !== void 0 && (t.b = e.b), e.stock && (t.stock = e.stock), e.direction && (t.direction = e.direction), e.type && (t.type = e.type), e.corner && (t.corner = e.corner), e.shapePosition && (t.shapePosition = e.shapePosition), e.grid && (t.grid = e.grid), e.raycast && (t.raycast = e.raycast), e.collision && (t.collision = e.collision), e.tooClose && (t.tooClose = e.tooClose), e.adjustedForMinSpacing && (t.adjustedForMinSpacing = e.adjustedForMinSpacing), t;
}
function Cs(e, t, s) {
  if (s.saw.cutType !== "efficiency") return e;
  const i = t.getMinSpacing(s.saw), n = s.bladeWidth;
  if (!i || i === n) return e;
  let o;
  if (!e.grid) return e;
  switch (e.grid) {
    case "bottom":
      o = e.cloneAt(e.x, e.y - i + n);
      break;
    case "top":
      o = e.cloneAt(e.x, e.y + i - n);
      break;
    case "left":
      o = e.cloneAt(e.x - i + n, e.y);
      break;
    case "right":
      o = e.cloneAt(e.x + i - n, e.y);
      break;
  }
  return o ? (o.x < 0 && (o.x = 0), o.y < 0 && (o.y = 0), o.adjustedForMinSpacing = !0, o) : e;
}
function te(e, t, s) {
  let i, n, o, a;
  t?.constructor?.name === "Stock" && t?.trimmed || t?.constructor?.name === "Segment" ? (i = 0, n = 0, o = t.x + t.l - e.l, a = t.y + t.w - e.w) : (i = t?.trim?.w1 ?? 0, n = t?.trim?.l1 ?? 0, o = t.l - (t?.trim?.w2 ?? 0) - e.l, a = t.w - (t?.trim?.l2 ?? 0) - e.w);
  const l = s.toArray();
  for (let r = l.length; r--; ) {
    const c = l[r];
    (O.lessThan(c.x, i) || O.lessThan(c.y, n) || O.greaterThan(c.x, o) || O.greaterThan(c.y, a) || c.x < 0 || c.y < 0) && s.remove(c.x, c.y);
  }
}
const ct = (e, t) => `${Math.round(e * 100)}:${Math.round(t * 100)}`;
function Gs(e, t, s, i, n = {}) {
  e.selectAll("g.canvas-grid").remove();
  const o = e.append("g").attr("class", "canvas-grid");
  o.selectAll("line.grid-v").data(t.ticks(n.x ?? 8)).join("line").attr("class", "grid-v").attr("x1", (a) => t(a)).attr("x2", (a) => t(a)).attr("y1", Math.min(i.y0, i.y1)).attr("y2", Math.max(i.y0, i.y1)), o.selectAll("line.grid-h").data(s.ticks(n.y ?? 6)).join("line").attr("class", "grid-h").attr("x1", Math.min(i.x0, i.x1)).attr("x2", Math.max(i.x0, i.x1)).attr("y1", (a) => s(a)).attr("y2", (a) => s(a));
}
function ee(e, t, s, i, n = {}) {
  const o = n.r ?? 3, a = `snap-dot${n.extraClass ? ` ${n.extraClass}` : ""}`;
  e.classed("snap-layer", !0).classed("snap-layer--passive", !!n.passive);
  const l = e.selectAll("circle.snap-dot").data(t, (r) => ct(r.x, r.y)).join("circle").attr("class", a).attr("data-key", (r) => ct(r.x, r.y)).attr("data-id", (r, c) => c).attr("cx", (r) => s(r.x)).attr("cy", (r) => i(r.y)).attr("r", o);
  n.passive || (n.onSelect && l.on("mousedown", (r, c) => n.onSelect(c, r)), n.onHoverChange && l.on("mouseover", function(r, c) {
    S(this).classed("hover", !0), n.onHoverChange(c, r);
  }, { passive: !0 }).on("mouseout", function(r) {
    S(this).classed("hover", !1), n.onHoverChange(null, r);
  }, { passive: !0 }));
}
function Rs(e, t, s = {}) {
  const i = s.r ?? 3, n = s.activeR ?? i + 1.5;
  e.selectAll("circle.snap-dot").classed("active", function() {
    return S(this).attr("data-key") === t;
  }).attr("r", function() {
    return S(this).attr("data-key") === t ? n : i;
  });
}
function et(e) {
  const t = e?.group?.addedAsGroup;
  return !t || !(typeof t == "object" ? t.__entityType === "userGroup" || t.type === "user" : e.group?.inUserGroup || e.group?.reference?.type === "user") ? null : typeof t == "string" ? t : t.autoId || t.id || null;
}
function se(e, t = null) {
  const s = /* @__PURE__ */ new Map();
  for (const i of e) {
    if (!i?.added) continue;
    const n = et(i);
    !n || n === t || (s.has(n) || s.set(n, []), s.get(n).push(i));
  }
  return [...s.entries()].map(([i, n]) => {
    const o = Math.min(...n.map((c) => c.x.valueOf())), a = Math.min(...n.map((c) => c.y.valueOf())), l = Math.max(...n.map((c) => c.x.valueOf() + c.l.valueOf())), r = Math.max(...n.map((c) => c.y.valueOf() + c.w.valueOf()));
    return { id: `__group-bbox-${i}`, x: o, y: a, l: l - o, w: r - a };
  });
}
function Ls() {
  const e = this.props.shapes.value;
  if (!e?.length) {
    this.removeGroups();
    return;
  }
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const n = i?.group?.addedAsGroup;
    if (!n || !(typeof n == "object" ? n.__entityType === "userGroup" || n.type === "user" : i?.group?.reference?.type === "user")) continue;
    const a = typeof n == "string" ? n : n.autoId || n.id;
    a && (t.has(a) || t.set(a, []), t.get(a).push(i));
  }
  if (t.size === 0) {
    this.removeGroups();
    return;
  }
  const s = [];
  for (const [, i] of t) {
    const n = Math.min(...i.map((r) => r.x)), o = Math.min(...i.map((r) => r.y)), a = Math.max(...i.map((r) => r.x + r.l)) - n, l = Math.max(...i.map((r) => r.y + r.w)) - o;
    s.push({ x: n, y: o, l: a, w: l, shapes: i });
  }
  this.initGroups(s);
}
function Ts(e) {
  if (console.log("[Diagram] drawPositions called:", {
    shapeId: e?.id,
    shapeRot: e?.rot,
    stockId: this.props.stock?.value?.id,
    hasStock: !!this.props.stock,
    isMain: this.settings.main
  }), !this.props.stock)
    return console.warn("[Diagram] drawPositions: no stock"), !1;
  if (!e || !this.settings.main)
    return console.warn("[Diagram] drawPositions: no shape or not main", {
      hasShape: !!e,
      isMain: this.settings.main
    }), !1;
  let t;
  const s = e.willItFit(this.props.stock.value, e.rot);
  if (console.log("[Diagram] drawPositions: willItFit check:", {
    willFit: s,
    shapeL: e.l,
    shapeW: e.w,
    shapeRot: e.rot,
    stockL: this.props.stock.value.l,
    stockW: this.props.stock.value.w
  }), !s) return !1;
  const i = Zt(
    null,
    this.props.shapes.value,
    this.props.stock.value,
    !0
  );
  let n;
  if (this.props.stock.value.cutType === "efficiency") {
    if (this.state.env !== "development" || this.state.debug !== "positions") this.selections.ghostShapeGroup?.selectAll("line").remove();
    else {
      let l = function(p) {
        return `${p.x1}-${p.y1}-${p.x2}-${p.y2}`;
      }, r = function(p) {
        p.attr("class", "ray").attr("x1", (d) => this.scales.xPositionScale(d.x1)).attr("x2", (d) => this.scales.xPositionScale(d.x2)).attr("y1", (d) => this.scales.yPositionScale(d.y1)).attr("y2", (d) => this.scales.yPositionScale(d.y2));
      };
      if (this.state.env !== "development") return;
      const h = ft(this.props.shapes.value, this.props.stock.value).flatMap((p) => Object.values(p.rays));
      this.selections.ghostShapeGroup.selectAll("line").data(h, l).join(
        (p) => p.append("line").call((d) => r.call(this, d)),
        (p) => p.call((d) => r.call(this, d)),
        (p) => p.remove()
      );
    }
    n = Kt(
      this.props.stock.value,
      this.props.shapes.value
    );
  }
  const o = new H();
  for (const l of i.toArray()) {
    const r = pt(e, l, this.props.stock.value, !0);
    r && o.addPoints(r.toArray());
  }
  if (n) {
    const l = n.toArray();
    for (const r of l) {
      const c = qt(e, r, this.props.stock.value);
      c && o.addPoints(c.toArray());
    }
  }
  if (this.props.stock.value.cutType === "efficiency") {
    const l = this.props.stock.value;
    [
      new P(l.trim.w1 ?? 0, l.trim.l1 ?? 0),
      new P(l.trim.w1 ?? 0, l.trim.l1 ?? 0),
      new P(
        l.l - e.l - (l.trim.w2 ?? 0),
        l.trim.l1 ?? 0
      ),
      new P(
        l.trim.w1 ?? 0,
        l.w - e.w - (l.trim.l2 ?? 0)
      ),
      new P(
        l.l - e.l - (l.trim.w2 ?? 0),
        l.w - e.w - (l.trim.l2 ?? 0)
      )
    ].forEach((r) => o.add(r)), t = o.toArray();
  } else {
    const l = this.props.stock.value;
    o.add(new P(l.trim.w1 ?? 0, l.trim.l1 ?? 0)), t = o.toArray();
  }
  const a = [
    ...this.props.shapes.value,
    ...se(this.props.shapes.value)
  ];
  for (let l = t.length; l--; ) {
    const r = t[l];
    e.x = r.x, e.y = r.y;
    for (const c of a)
      if (this.collision(e, c, this.props.stock.value)) {
        t.splice(l, 1);
        break;
      }
  }
  return console.log("[Diagram] drawPositions: filtered positions count:", t?.length), ie.call(this), Ms.call(this, t, e), Ws.call(this, t, e), t?.length ? (console.log("[Diagram] drawPositions: success, returning true"), !0) : (console.warn("[Diagram] drawPositions: no valid positions after filtering"), !1);
}
function ie() {
  const e = this.selections.moveGridGroup, t = this.props.stock?.value;
  !e || !t || Gs(
    e,
    this.scales.xPositionScale,
    this.scales.yPositionScale,
    {
      x0: this.scales.xPositionScale(0),
      x1: this.scales.xPositionScale(t.l),
      y0: this.scales.yPositionScale(0),
      y1: this.scales.yPositionScale(t.w)
    },
    { x: 10, y: 8 }
  );
}
function Is(e, t, s, i) {
  return e.filter((n) => (t.x = n.x, t.y = n.y, !s.some((o) => this.collision(t, o, i))));
}
function Ms(e, t) {
  function s(n) {
    return `${n.x}-${n.y}`;
  }
  function i(n, o) {
    n.attr("data-id", (a, l) => l).attr("class", "shape ghost").attr("x", (a) => (o.x = a.x, this.getRectangleCoordinate(o, "x"))).attr("y", (a) => (o.y = a.y, this.getRectangleCoordinate(o, "y"))).attr("width", this.getWidthAttribute(o)).attr("height", this.getHeightAttribute(o)).on("mousedown", (a, l) => {
      console.log("[Diagram] ghostShape mousedown (position click):", {
        shapeId: o.id,
        shapeParentId: o.parentId,
        position: { x: l.x, y: l.y },
        shapeRot: o.rot
      }), this.callbacks.onMoveShape(o, l);
    });
  }
  this.selections.ghostShapeGroup.selectAll("rect").data(e, s).join(
    (n) => n.append("rect").call((o) => i.call(this, o, t)),
    (n) => n.call((o) => i.call(this, o, t)),
    (n) => n.remove()
  ), this.state.hasTouch || this.selections.ghostShapeGroup.selectAll("rect").on(
    "mouseover",
    function(n) {
      n.stopPropagation(), S(this).classed("hover", !0), S(this).raise();
    },
    {
      passive: !0
    }
  ).on(
    "mouseout",
    function(n) {
      n.stopPropagation(), S(this).classed("hover", !1);
    },
    {
      passive: !0
    }
  );
}
function Ws(e, t) {
  ee(
    this.selections.dotGroup,
    e,
    this.scales.xPositionScale,
    this.scales.yPositionScale,
    {
      r: 6,
      extraClass: "dot",
      onSelect: (s) => this.callbacks.onMoveShape(t, s),
      onHoverChange: this.state.hasTouch ? void 0 : (s, i) => {
        const o = S(i.target).attr("data-id"), a = S(`.ghost[data-id="${o}"]`);
        s ? (a.raise(), a.classed("highlight", !0)) : a.classed("highlight", !1);
      }
    }
  ), t.x = 0, t.y = 0;
}
function $(e) {
  return e?.color ? Ie(e.color) : this.config.colors.text.toString();
}
function J(e) {
  return e.outline && Array.isArray(e.outline) && e.outline.length >= 3;
}
function Bs() {
  this.selections.shapeIDText = this.selections.shapeWrappers.selectAll("text.shape-text.id").data((e) => J(e) ? [] : [e]).join(
    (e) => e.append("text").attr("class", "shape-text id").text((t) => Pt.call(this, t)).classed("hidden", (t, s, i) => this.isTextHidden(t, s, i)).attr("dominant-baseline", "middle").style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t) => this.getRectangleCoordinate(t, "y", "center")).attr("dy", 1),
    (e) => e.classed("hidden", !1).text((t) => Pt.call(this, t)).classed("hidden", (t, s, i) => this.isTextHidden(t, s, i)).style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t) => this.getRectangleCoordinate(t, "y", "center")).attr("dy", 1)
  ), this.selections.shapeNameText = this.selections.shapeWrappers.selectAll("text.shape-text.name").data((e) => J(e) ? [] : [e]).join(
    (e) => e.append("text").attr("class", "shape-text name").text((t) => Ct.call(this, t)).call(this.trimNameToFit, this).classed("hidden", (t, s, i) => this.isNameHidden(t, s, i)).attr("dominant-baseline", "middle").style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t, s, i) => {
      const n = i[s];
      return this.getRectangleCoordinate(
        t,
        "y",
        "bottom",
        -(n.getBBox().height / 2 + 1)
      );
    }),
    (e) => e.classed("hidden", !1).text((t) => Ct.call(this, t)).call(this.trimNameToFit, this).classed("hidden", (t, s, i) => this.isNameHidden(t, s, i)).style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t, s, i) => {
      const n = i[s];
      return this.getRectangleCoordinate(
        t,
        "y",
        "bottom",
        -(n.getBBox().height / 2 + 1)
      );
    })
  ), this.selections.shapeLengthText = this.selections.shapeWrappers.selectAll("text.shape-text.length").data((e) => J(e) ? [] : [e]).join(
    (e) => e.append("text").attr("class", "shape-text length").text((t) => Gt.call(this, t)).classed("hidden", (t, s, i) => this.isLengthHidden(t, s, i)).attr("dominant-baseline", "middle").style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t, s, i) => {
      const o = i[s].getBBox().height;
      return this.getRectangleCoordinate(t, "y", "top", -(o / 2 + 2));
    }),
    (e) => e.classed("hidden", !1).text((t) => Gt.call(this, t)).classed("hidden", (t, s, i) => this.isLengthHidden(t, s, i)).style("fill", (t) => $.call(this, t)).attr("x", (t) => this.getRectangleCoordinate(t, "x", "center")).attr("y", (t, s, i) => {
      const o = i[s].getBBox().height;
      return this.getRectangleCoordinate(t, "y", "top", -(o / 2 + 2));
    })
  ), this.selections.shapeWidthText = this.selections.shapeWrappers.selectAll("text.shape-text.width").data((e) => J(e) ? [] : [e]).join(
    (e) => e.append("text").attr("class", "shape-text width").text((t) => Rt.call(this, t)).classed("hidden", (t, s, i) => this.isWidthHidden(t, s, i)).attr("dominant-baseline", "middle").style("fill", (t) => $.call(this, t)).attr("transform", (t, s, i) => {
      const n = i[s], o = this.getRectangleCoordinate(
        t,
        "x",
        "left",
        -(n.getBBox().height / 2 + 2)
      ), a = this.getRectangleCoordinate(t, "y", "center"), l = this.state.device === "mobile" ? 90 : -90;
      return `translate(${o},${a}) rotate(${l})`;
    }),
    (e) => e.classed("hidden", !1).text((t) => Rt.call(this, t)).classed("hidden", (t, s, i) => this.isWidthHidden(t, s, i)).style("fill", (t) => $.call(this, t)).attr("transform", (t, s, i) => {
      const n = i[s], o = this.getRectangleCoordinate(
        t,
        "x",
        "left",
        -(n.getBBox().height / 2 + 2)
      ), a = this.getRectangleCoordinate(t, "y", "center"), l = this.state.device === "mobile" ? 90 : -90;
      return `translate(${o},${a}) rotate(${l})`;
    })
  );
}
function Pt(e) {
  if (this.state.env === "development")
    switch (this.state.debug) {
      case "guillotine":
        {
          const t = e.guillotineState.myStripDirection, s = e.group.addedAsGroup;
          let i = "";
          if (t === "l" ? i = `→ ${e.id}` : t === "w" && (i = `↑ ${e.id}`), e?.priority?.[e?.stock?.parentId] && (i += "P"), s && (i += "G"), i.length) return i;
        }
        break;
      case "groups":
        {
          const t = e.group.reference, s = e.group.addedAsGroup;
          let i = null;
          if (t?.id ? i = t.id : s && (i = s.id.split(".")[0]), i) {
            const n = i.replace(/-[hv]$/, "").toUpperCase();
            return i.endsWith("-h") ? `→ ${n}` : i.endsWith("-v") ? `↑ ${n}` : n;
          }
        }
        break;
      case "positions":
        return e.id;
      case "placementOrder":
        return e.placementOrder?.toString() || "";
    }
  return e.parentId, e.parentId;
}
function Ct(e) {
  return !e?.name || typeof e?.name != "string" ? null : e.name.toUpperCase().trim();
}
function Gt(e) {
  return this.state.env === "development" && this.state.debug === "guillotine" ? "" : ut({ v: e.l, o: this.numberConfig }).toString();
}
function Rt(e) {
  return this.state.env === "development" && this.state.debug === "guillotine" ? "" : ut({ v: e.w, o: this.numberConfig }).toString();
}
const Ds = (e) => e.id;
function $s() {
  if (!this.props.containerWidth) return;
  _.call(this);
  const e = this.props.shapes.value.reduce((t, s) => {
    const i = parseInt(s.parentId);
    return i > t ? i : t;
  }, 0);
  this.scales.shapeColorScale.domain([1, e]), this.state.env === "development" && Hs.call(this), Os.call(this), Ls.call(this);
}
function Os() {
  return this.selections.shapeWrappers = this.selections.shapeGroup.selectAll("g.shape-group").data(this.props.shapes.value, Ds).join(
    (e) => {
      const t = e.append("g").attr("class", "shape-group");
      return Lt.call(this, t), It.call(this, t), t.on("mousedown", Mt.bind(this)), Tt.call(this, t), t;
    },
    (e) => (Lt.call(this, e), It.call(this, e), e.on("mousedown", Mt.bind(this)), Tt.call(this, e), e),
    (e) => e.remove()
  ), qs.call(this, this.props.shapes.value), this.settings.main && requestAnimationFrame(() => Bs.call(this)), this.selections.shapeWrappers.size() > 0;
}
function Hs() {
  let e = 1 / 0, t = -1 / 0;
  for (const n of this.props.shapes.value) {
    const o = n?.bestScore?.total;
    if (o !== 0 && o !== null && o !== void 0) {
      e = o, t = o;
      break;
    }
  }
  const s = this.props.shapes.value.reduce((n, o) => {
    const a = o?.bestScore?.total;
    return a === 0 || a === null || a === void 0 ? n : a < n ? a : n;
  }, e), i = this.props.shapes.value.reduce((n, o) => {
    const a = o?.bestScore?.total;
    return a == null ? n : a > n ? a : n;
  }, t);
  this.scales.scoreColorScale = K([T(251, 224, 255), T(122, 0, 138)]).domain([s, i]);
}
function Fs(e) {
  return e.outline && Array.isArray(e.outline) && e.outline.length >= 3;
}
function Ns(e, t) {
  const s = t.outline;
  if (!s || s.length < 3) return "";
  const i = t.nestingRotation || 0, n = t.placementOutline && t.placementOutline.length >= 3 ? t.placementOutline : s;
  let o;
  if (t.holes?.length) {
    let x = 1 / 0, w = 1 / 0, A = -1 / 0, C = -1 / 0;
    for (const G of s)
      G.x < x && (x = G.x), G.y < w && (w = G.y), G.x > A && (A = G.x), G.y > C && (C = G.y);
    o = [
      { x, y: w },
      { x: A, y: w },
      { x: A, y: C },
      { x, y: C },
      { x, y: w }
    ];
  } else
    o = s;
  const a = [o];
  if (t.holes?.length)
    for (const x of t.holes)
      x.length >= 3 && a.push(x);
  let l = 0, r = 0;
  for (const x of n)
    l += x.x, r += x.y;
  l /= n.length, r /= n.length;
  const c = Math.cos(i), h = Math.sin(i), p = (x) => x.map((w) => {
    if (i === 0) return { x: w.x, y: w.y };
    const A = w.x - l, C = w.y - r;
    return {
      x: c * A - h * C + l,
      y: h * A + c * C + r
    };
  }), d = a.map(p), m = n === s ? t.holes?.length ? p(s) : d[0] : p(n);
  let f = 1 / 0, y = 1 / 0;
  for (const x of m)
    x.x < f && (f = x.x), x.y < y && (y = x.y);
  return d.map((x) => x.map((A) => ({
    x: e.scales.xPositionScale(A.x - f + (t.x || 0)),
    y: e.scales.yPositionScale(A.y - y + (t.y || 0))
  })).map(
    (A, C) => (C === 0 ? "M" : "L") + ` ${A.x} ${A.y}`
  ).join(" ") + " Z").join(" ");
}
function Lt(e) {
  const t = this;
  e.selectAll(".shape").remove(), e.each(function(i) {
    const n = S(this);
    Fs(i) ? n.insert("path", ":first-child").datum(i).attr("class", "shape").attr("d", (o) => Ns(t, o)).attr("fill-rule", "evenodd").style("fill", (o) => N.call(t, o)) : n.insert("rect", ":first-child").datum(i).attr("class", "shape").attr("x", (o) => t.getRectangleCoordinate(o, "x")).attr("y", (o) => t.getRectangleCoordinate(o, "y")).attr("width", (o) => t.getWidthAttribute(o)).attr("height", (o) => t.getHeightAttribute(o)).style("fill", (o) => N.call(t, o));
  });
  const s = e.selectAll(".shape");
  this.selections.shapeRectangles ? this.selections.shapeRectangles = $e(
    this.selections.shapeRectangles.nodes().concat(s.nodes())
  ) : this.selections.shapeRectangles = s;
}
function Es(e, t, s = null) {
  if (!t) return [];
  if (!e || !this.settings.main) return [];
  let i;
  t.applyTrim();
  const n = e.willItFit(t, e.rot);
  if (t.removeTrim(), !n) return [];
  const o = new Set(Array.isArray(s) ? s : s ? [s] : []), a = this.props.shapes.value.filter((d) => !o.has(d) && d.added && d?.stock?.id === t.id), l = [...o].map((d) => et(d)).find(Boolean) ?? null, r = [
    ...a,
    ...se(a, l)
  ], c = Zt(
    null,
    a,
    t,
    !0
  );
  let h;
  if (t.cutType === "efficiency") {
    if (this.selections.ghostShapeGroup?.selectAll("line").remove(), this.state.env === "development" && this.state.debug === "positions") {
      const m = ft(a, t).flatMap((f) => Object.values(f.rays));
      this.selections.ghostShapeGroup.selectAll("line").data(m).enter().append("line").attr("x1", (f) => this.scales.xPositionScale(f.x1)).attr("x2", (f) => this.scales.xPositionScale(f.x2)).attr("y1", (f) => this.scales.yPositionScale(f.y1)).attr("y2", (f) => this.scales.yPositionScale(f.y2)).attr("stroke", "rgba(245, 66, 227, 0.5)").attr("stroke-width", 2).on("mousedown", (f, y) => console.log(y));
    }
    h = Kt(
      t,
      a
    );
  }
  const p = new H();
  for (const d of c.toArray()) {
    const m = pt(e, d, t, !0);
    m && p.addPoints(m.toArray());
  }
  if (h) {
    const d = h.toArray();
    for (const m of d) {
      const f = qt(e, m, t);
      f && p.addPoints(f.toArray());
    }
  }
  return t.cutType === "efficiency" ? ([
    new P(t.trim.w1 ?? 0, t.trim.l1 ?? 0),
    new P(t.trim.w1 ?? 0, t.trim.l1 ?? 0),
    new P(
      t.l - e.l - (t.trim.w2 ?? 0),
      t.trim.l1 ?? 0
    ),
    new P(
      t.trim.w1 ?? 0,
      t.w - e.w - (t.trim.l2 ?? 0)
    ),
    new P(
      t.l - e.l - (t.trim.w2 ?? 0),
      t.w - e.w - (t.trim.l2 ?? 0)
    )
  ].forEach((d) => p.add(d)), i = p.toArray()) : (p.add(new P(t.trim.w1 ?? 0, t.trim.l1 ?? 0)), i = p.toArray()), i = Is.call(this, i, e, r, t), i;
}
const js = 24;
function Ys(e) {
  const t = et(e);
  return t ? this.props.shapes.value.filter((s) => s.added && s?.stock?.id === e?.stock?.id && et(s) === t) : [e];
}
function Tt(e) {
  const t = this;
  let s = !1, i = [], n = { x: 0, y: 0 }, o = 0, a = 0, l = null, r = [], c = null;
  const h = () => {
    t.selections.dotGroup?.selectAll("*").remove(), t.selections.moveGridGroup?.selectAll("*").remove();
    const d = c;
    d && d.attr("transform", null).select(".shape").classed("drag-invalid", !1).classed("drag-snapped", !1);
  }, p = Oe().filter((d) => !!t.props.moveMode?.value && !t.state.moving && t.settings.main && !t.settings.app && !d.button).on("start", function(d, m) {
    s = !1, l = null, r = Ys.call(t, m), c = t.selections.shapeWrappers ? t.selections.shapeWrappers.filter((f) => r.includes(f)) : S(this), r.length > 1 ? n = {
      x: Math.min(...r.map((f) => f.x.valueOf())),
      y: Math.min(...r.map((f) => f.y.valueOf()))
    } : n = { x: m.x.valueOf(), y: m.y.valueOf() }, o = t.scales.xPositionScale.invert(d.x) - n.x, a = t.scales.yPositionScale.invert(d.y) - n.y;
  }).on("drag", function(d, m) {
    if (!s) {
      s = !0;
      let b = m;
      if (r.length > 1) {
        const R = Math.max(...r.map((L) => L.x.valueOf() + L.l.valueOf())) - n.x, V = Math.max(...r.map((L) => L.y.valueOf() + L.w.valueOf())) - n.y;
        b = {
          id: `__group-move-${m.id}`,
          x: n.x,
          y: n.y,
          l: R,
          w: V,
          rot: 0,
          willItFit: (L) => R <= L.l && V <= L.w
        };
      }
      i = Es.call(t, b, t.props.stock.value, r), b.x = n.x, b.y = n.y, i.push(new P(n.x, n.y)), ie.call(t), ee(
        t.selections.dotGroup,
        i,
        t.scales.xPositionScale,
        t.scales.yPositionScale,
        { r: 5, passive: !0 }
      ), c?.raise(), t.selections.cuttingPathGroup?.style("display", "none"), S(this).attr("cursor", "grabbing"), t.state.moving = !0;
    }
    const f = t.scales.xPositionScale.invert(d.x) - o, y = t.scales.yPositionScale.invert(d.y) - a;
    let k = null, x = 1 / 0;
    for (const b of i) {
      const R = Math.hypot(
        t.scales.xPositionScale(b.x) - t.scales.xPositionScale(f),
        t.scales.yPositionScale(b.y) - t.scales.yPositionScale(y)
      );
      R < x && (x = R, k = b);
    }
    const w = !!k && x <= js;
    l = w ? { x: k.x, y: k.y, valid: !0 } : { x: f, y, valid: !1 };
    const A = t.scales.xPositionScale(l.x) - t.scales.xPositionScale(n.x), C = t.scales.yPositionScale(l.y) - t.scales.yPositionScale(n.y), G = c ?? S(this);
    G.attr("transform", `translate(${A}, ${C})`), G.select(".shape").classed("drag-invalid", !w).classed("drag-snapped", w), Rs(t.selections.dotGroup, w ? ct(k.x, k.y) : null, { r: 5 });
  }).on("end", function(d, m) {
    const f = s, y = l;
    if (s = !1, l = null, S(this).attr("cursor", null), !f) {
      r = [], c = null, t.callbacks.onAddToPartsBin(m);
      return;
    }
    t.state.moving = !1, h();
    const k = y && y.x === n.x && y.y === n.y;
    (!y?.valid || k) && t.selections.cuttingPathGroup?.style("display", null), y?.valid && !k && (r.length > 1 ? t.callbacks.onDirectMoveGroup?.(r, {
      dx: y.x - n.x,
      dy: y.y - n.y
    }) : t.callbacks.onDirectMoveShape?.(m, new P(y.x, y.y))), r = [], c = null;
  });
  e.call(p);
}
function It(e) {
  !this.settings.main || this.settings.app || this.state.hasTouch || e.on("mouseover", (t) => {
    if (this?.props.moveMode && this.state.moving) return;
    const s = S(t.target);
    s.classed("hover", !0), s.classed("selected") || s.style("fill", this.config.colors.partSelected.toString());
  }, { passive: !0 }).on("mouseout", (t, s) => {
    const i = S(t.target);
    i.classed("hover", !1), i.classed("selected") || i.style("fill", N.call(this, s));
  }, { passive: !0 });
}
function Mt(e, t) {
  if (this.state.moving || !this.settings.main)
    return !1;
  this.state.env === "development" && !this.props.moveMode.value && Xs.call(this, e, t), (this.settings.app || this.settings.embed) && Us.call(this, e, t), this.state.device === "desktop" && !this.props.moveMode.value && (st.call(this), Xe.call(this, t)), this.props.moveMode.value || (console.log("[Diagram] handleShapeClick: calling findShape", {
    shapeId: t.id
  }), this.findShape.call(this, t.id));
}
function Xs(e, t) {
  if (t) {
    let s;
    switch (this.state.debug) {
      case "guillotine":
        s = [
          "id",
          "placementOrder",
          "priority",
          "guillotineState.myPhase",
          "guillotineState.myStripDirection",
          "guillotineState.myStripParent.id",
          "group.addedAsGroup"
        ], zs.call(this, t);
        break;
      case "groups":
        s = ["id", "placementOrder", "group.addedAsGroup", "group.reference"];
        break;
      case "score":
        s = ["id", "placementOrder", "bestScore.score"];
        break;
      default:
        s = ["id", "placementOrder", "priority", "group.addedAsGroup", "bestScore.score", "upDirection"];
    }
    console.table(_s(t, s));
  }
}
function _s(e, t) {
  return t.reduce((s, i) => {
    const n = ri(e, i);
    return s[i] = Array.isArray(n) ? n.join(", ") : n, s;
  }, {});
}
function zs(e) {
  this.selections.shapeWrappers.selectAll(".highlight-a").classed("highlight-a", !1), this.selections.shapeWrappers.selectAll(".highlight-b").classed("highlight-b", !1), this.selections.shapeWrappers.selectAll(".highlight-c").classed("highlight-c", !1);
  const t = e.guillotineState?.myStripParent;
  t && this.selections.shapeWrappers.filter((n) => n.id === t || n.group.addedAsGroup === t).select(".shape").classed("highlight-a", !0);
  const s = this.props.shapes.value.find((i) => i.id === t)?.guillotineState?.myStripParent;
  s && this.selections.shapeWrappers.filter((n) => n.id === s || n.group.addedAsGroup === t).select(".shape").classed("highlight-b", !0);
}
function Us(e, t) {
  if (this.settings.app || this.settings.embed) {
    const s = {
      name: t.name,
      id: t.id,
      x: t.x,
      y: t.y,
      l: t.l,
      w: t.w,
      banding: t?.extras?.banding && typeof t.extras.banding == "object" ? t.extras.banding : null,
      rot: t.rot,
      stock: t?.stock?.id,
      color: N.call(this, t),
      notes: t?.notes
    };
    if (typeof this.callbacks.onPartClick == "function" && this.callbacks.onPartClick(s), this.settings.app) return !1;
  }
  if (this.settings.app) return !1;
}
function N(e) {
  const t = T(204, 204, 204);
  if (this.state.env === "development")
    switch (this.state.debug) {
      case "guillotine":
        if (e.group.addedAsGroup)
          return T(43, 156, 16);
        if (e.firstShape.isFirstShape)
          return T(255, 171, 231);
        if (typeof e.guillotineState.myPhase == "number") {
          const n = [0, 115, 255], o = [176, 255, 231];
          return `rgb(${n.map((l, r) => Math.round(l + e.guillotineState.myPhase / 5 * (o[r] - l))).join(",")})`;
        }
        break;
      case "groups":
        if (e.group.addedAsGroup)
          return T(43, 156, 16);
        break;
      case "priorityShapes":
        if (e?.priority && e.priority?.[e.stock.parentId])
          return T(139, 171, 46);
        break;
      case "placementOrder": {
        const n = this.props.shapes.value.reduce((o, a) => {
          const l = a.placementOrder ?? 0;
          return l > o ? l : o;
        }, 0);
        if (n > 0 && typeof e.placementOrder == "number") {
          const o = [0, 115, 255], a = [255, 50, 50], l = e.placementOrder / n;
          return `rgb(${o.map((c, h) => Math.round(c + l * (a[h] - c))).join(",")})`;
        }
        break;
      }
      case "score": {
        const n = e?.bestScore?.total ? this.scales.scoreColorScale(e.bestScore.total) : null;
        if (n != null && typeof n.toString == "function")
          return n;
        if (n != null && typeof n.r == "number" && typeof n.g == "number" && typeof n.b == "number")
          return console.warn("Detected corrupted score color object from scale:", n, "for shape:", e), T(n.r, n.g, n.b, n.opacity ?? 1);
      }
    }
  if (e.color) {
    const n = T(e.color);
    if (n && !isNaN(n.r)) return n;
  }
  const s = parseInt(e.parentId);
  let i;
  return this.scales.shapeColorScale && typeof this.scales.shapeColorScale == "function" ? i = this.scales.shapeColorScale(s) : (console.error("shapeColorScale is not initialized or is not a function!", this.scales.shapeColorScale), i = null), i != null && typeof i.toString == "function" ? i : i != null && typeof i.r == "number" && typeof i.g == "number" && typeof i.b == "number" ? T(i.r, i.g, i.b, i.opacity ?? 1) : (console.warn("Shape color scale returned null, undefined, or unexpected non-color value for shape:", e, i), t);
}
const Wt = 3;
function Vs(e) {
  const t = [];
  for (const s of e) {
    const i = s.extras?.banding;
    if (s.added && i?.sides) {
      const n = s.color ? Me(s.color) : "white";
      for (const [o, a] of Object.entries(i.sides)) {
        if (!a || ["a", "b", "c", "d"].includes(o)) continue;
        let l = o;
        if (s.rot) {
          const c = We({ [o]: !0 }, "cc");
          l = Object.keys(c)[0];
        }
        const r = Zs.call(this, s, l);
        r && t.push({ ...r, stroke: n });
      }
    }
  }
  return t;
}
function Bt(e) {
  const t = Wt / 2;
  return e.attr("class", "banding").attr("x1", (s) => this.scales.xPositionScale(s.l1) + Q.call(this, s.type, "x", t)).attr("x2", (s) => this.scales.xPositionScale(s.l2) + Q.call(this, s.type, "x", t)).attr("y1", (s) => this.scales.yPositionScale(s.w1) + Q.call(this, s.type, "y", t)).attr("y2", (s) => this.scales.yPositionScale(s.w2) + Q.call(this, s.type, "y", t)).attr("stroke-width", Wt).attr("stroke", (s) => s.stroke);
}
function qs(e) {
  if (!this.settings.main) return;
  const t = Vs.call(this, e);
  if (t.length === 0) {
    this.selections.bandingGroup.selectAll("line").remove(), this.selections.bandingWrappers = null;
    return;
  }
  this.selections.bandingWrappers = this.selections.bandingGroup.selectAll("line").data(t, (s, i) => i).join(
    (s) => s.append("line").call((i) => Bt.call(this, i)),
    (s) => s.call((i) => Bt.call(this, i)),
    (s) => s.remove()
  );
}
function Q(e, t, s) {
  return {
    l1: { x: 0, y: (this.flipY, -s) },
    // length side 1 (bottom): move up in screen space (inward)
    l2: { x: 0, y: (this.flipY, s) },
    // length side 2 (top): move down in screen space (inward)
    w1: { x: this.flipX ? -s : s, y: 0 },
    // width side 1 (left): move right (inward)
    w2: { x: this.flipX ? s : -s, y: 0 }
    // width side 2 (right): move left (inward)
  }[e]?.[t] ?? 0;
}
function Zs(e, t) {
  const s = {
    l1: e.x,
    l2: e.x,
    w1: e.y,
    w2: e.y,
    type: t
  };
  switch (t) {
    case "l1":
      s.w1 = s.w2 = e.y, s.l2 = e.x + e.l;
      break;
    case "l2":
      s.w1 = s.w2 = e.y + e.w, s.l2 = e.x + e.l;
      break;
    case "w1":
      s.l1 = s.l2 = e.x, s.w2 = e.y + e.w;
      break;
    case "w2":
      s.l1 = s.l2 = e.x + e.l, s.w2 = e.y + e.w;
      break;
    default:
      return null;
  }
  return s;
}
function Js(e) {
  this.selections.shapeWrappers.style("visibility", (t) => t?.placementOrder >= e ? "hidden" : "visible");
}
const ot = "#10222b", Qs = "#ffffff", Dt = 5, at = 3, Ks = 12, ti = 8, ei = -5, si = 20;
function ii(e) {
  if (e?.saw?.stockType !== "roll") return null;
  const t = e.analysis?.rollLength;
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? null : t;
}
function ni() {
  const e = this.selections.rollLengthGroup;
  if (!e || (e.selectAll("*").remove(), !this.settings.main)) return;
  const t = ii(this.props.stock.value);
  if (t === null) return;
  const s = this.scales.xPositionScale(t), i = this.state.padding, n = this.state.h - this.state.padding;
  if (!Number.isFinite(s) || n <= i) return;
  e.append("line").attr("class", "roll-length-line").attr("x1", s).attr("y1", i).attr("x2", s).attr("y2", n).attr("stroke", ot).attr("stroke-width", 2).attr("stroke-dasharray", "6 4");
  const o = e.append("g").attr("class", "roll-length-label"), a = i >= si, r = o.append("text").attr("x", s).attr("y", a ? i - ti : i + at * 2).attr("dy", a ? ei : 0).attr("text-anchor", "middle").attr("dominant-baseline", a ? null : "hanging").attr("fill", ot).style("font-size", `${Ks}px`).style("font-weight", "bold").text(Ee({
    v: t,
    nf: this.numberConfig?.numberFormat,
    dp: this.numberConfig?.decimalPlaces,
    fr: this.numberConfig?.fractionRoundTo
  })).node()?.getBBox?.();
  r?.width && o.insert("rect", "text").attr("x", r.x - Dt).attr("y", r.y - at).attr("width", r.width + Dt * 2).attr("height", r.height + at * 2).attr("rx", 0).attr("fill", Qs).attr("stroke", ot).attr("stroke-width", 1);
}
const $t = (e) => e.id;
function Ot(e) {
  return e.style("fill", this.config.colors.stock).attr("width", (t) => this.getWidthAttribute(t)).attr("height", (t) => this.getHeightAttribute(t)).attr("x", this.state.padding).attr("y", this.state.padding);
}
function Ht(e) {
  return e.style("fill", (t) => `url(#grain-${t.grain || "n"})`).attr("width", (t) => this.getWidthAttribute(t)).attr("height", (t) => this.getHeightAttribute(t)).attr("x", this.state.padding).attr("y", this.state.padding);
}
function oi() {
  if (!this.props.stock.value || !this.props.stock.value.w || !this.props.stock.value.l || !this.props.containerWidth.value)
    return !1;
  this.setAspectRatio(), _e.call(this), this.selections.stockGroup.selectAll("rect.background.stock").data([this.props.stock.value], $t).join(
    (e) => e.append("rect").attr("class", "background stock").call((t) => Ot.call(this, t)),
    (e) => e.call((t) => Ot.call(this, t)),
    (e) => e.remove()
  ), this.selections.stockRectangle = this.selections.stockGroup.selectAll("rect.stock-pattern").data([this.props.stock.value], $t).join(
    (e) => e.append("rect").attr("class", "stock-pattern").call((t) => Ht.call(this, t)),
    (e) => e.call((t) => Ht.call(this, t)),
    (e) => e.remove()
  ), ni.call(this);
}
const ht = 0.15;
function ai(e) {
  const { l: t, w: s, containerWidth: i, padding: n, enableStretch: o, maxHeight: a } = e, l = 2 * n, r = i - l, c = t > 0 ? r * s / t : 0, h = {
    w: r + l,
    h: c + l,
    stretched: !1,
    fitted: !1
  }, p = t > 0 ? s / t : 0;
  if (o && p < ht)
    return h.h = i * ht + l, h.stretched = !0, h;
  if (a > 0 && h.h > a && s > 0) {
    const d = a - l;
    d > 0 && (h.w = d * t / s + l, h.h = a, h.fitted = !0);
  }
  return h;
}
function li(e) {
  return typeof e == "string" && e.length === 6 && !isNaN(+("0x" + e.replace("#", "")));
}
function ri(e, t) {
  return Ye(e, t);
}
class ci {
  config;
  props;
  settings;
  options;
  numberConfig;
  callbacks;
  selections;
  state;
  scales;
  axes;
  constructor(t) {
    if (this.config = t, this.selections = {}, !t.elementID || (this.selections.el = S(t.elementID), this.selections.el === null)) return;
    const s = this.selections.el.node();
    s !== null && (this.selections.htmlEl = s, this.scales = {
      xScale: M(),
      yScale: M(),
      yPositionScale: M(),
      xPositionScale: M(),
      yAxisScale: M(),
      measurementScale: M(),
      shapeColorScale: K(),
      scoreColorScale: K()
    }, this.axes = {
      cutMeasurementXAxes: [],
      cutMeasurementYAxes: []
    }, this.state = {
      env: "production",
      device: "desktop",
      debug: "",
      hasTouch: !1,
      stretched: !1,
      fitted: !1,
      moving: !1,
      moveRotation: !1,
      highlightguillotine: !1,
      width: 0,
      height: 0,
      w: 0,
      h: 0,
      padding: 0,
      mobileBreakpoint: 768,
      axisSpacing: 20,
      shapeColors: {}
    }, this.props = t.props, this.settings = t.settings, this.options = t.options, this.callbacks = t.callbacks, this.numberConfig = t.numberConfig, this.initColors(t), this.initNumbers(t), this.init());
  }
  initColors(t) {
    const s = {
      partA: "#2fb7e0",
      partB: "#0e7fa6",
      partSelected: "#10b981",
      stock: "#ffc53d",
      text: "#ffffff"
    }, i = (n, o) => T("#" + (li(n?.replace("#", "")) ? n.replace("#", "") : o.replace("#", "")));
    this.config.colors = Object.fromEntries(
      Object.entries(s).map(([n, o]) => [
        n,
        i(t.colors?.[n], o)
      ])
    ), this.scales.shapeColorScale = K([
      this.config.colors.partA,
      this.config.colors.partB
    ]);
  }
  initNumbers(t) {
    this.numberConfig = t.numberConfig, (this.numberConfig.decimalPlaces === null || this.numberConfig.decimalPlaces === void 0 || isNaN(this.numberConfig.decimalPlaces)) && (this.numberConfig.decimalPlaces = 2), (this.numberConfig.fractionRoundTo === null || this.numberConfig.fractionRoundTo === void 0 || isNaN(this.numberConfig.fractionRoundTo)) && (this.numberConfig.fractionRoundTo = 0);
  }
  init() {
    this.state.hasTouch = "ontouchstart" in document.documentElement || navigator.maxTouchPoints > 0;
    const t = this.selections.htmlEl.querySelector("svg");
    if (t === null) {
      const s = this.selections.el.append("svg").attr("class", "vis");
      if (s === null) return;
      s.append("defs").append("pattern").attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)").attr("id", "stripes").attr("width", 6).attr("height", 6).append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6).attr("stroke", "#a1a1a1").attr("stroke-width", "1"), s.append("defs").append("pattern").attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(90)").attr("id", "grain-l").attr("width", 6).attr("height", 6).append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6).attr("stroke", "#a1a1a1").attr("stroke-width", "1"), s.append("defs").append("pattern").attr("patternUnits", "userSpaceOnUse").attr("id", "grain-w").attr("width", 6).attr("height", 6).append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6).attr("stroke", "#a1a1a1").attr("stroke-width", "1"), s.append("defs").append("pattern").attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)").attr("id", "grain-n").attr("width", 6).attr("height", 6).append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6).attr("stroke", "#a1a1a1").attr("stroke-width", "1"), this.selections.svgCanvas = s;
    } else
      this.selections.svgCanvas = S(t);
    this.selections.axisGroup = this.selections.svgCanvas.append("g").attr("class", "axis-group"), this.axes.xAxis = this.selections.axisGroup.append("g").attr("class", "axis stock x"), this.axes.yAxis = this.selections.axisGroup.append("g").attr("class", "axis stock y"), this.selections.stockGroup = this.selections.svgCanvas.append("g").attr("class", "stock-group"), this.selections.moveGridGroup = this.selections.svgCanvas.append("g").attr("class", "move-grid"), this.selections.shapeGroup = this.selections.svgCanvas.append("g").attr("class", "shapes"), this.selections.bandingGroup = this.selections.svgCanvas.append("g").attr("class", "banding-group"), this.selections.cutGroup = this.selections.svgCanvas.append("g").attr("class", "cuts"), this.selections.segmentGroup = this.selections.svgCanvas.append("g").attr("class", "segments").attr("display", "none"), this.selections.groupGroup = this.selections.svgCanvas.append("g").attr("class", "groups").attr("display", "none"), this.selections.ghostShapeGroup = this.selections.svgCanvas.append("g").attr("class", "positions"), this.selections.dotGroup = this.selections.svgCanvas.append("g").attr("class", "dots"), this.selections.rollLengthGroup = this.selections.svgCanvas.append("g").attr("class", "roll-length"), this.state.env === "development" && (this.selections.positionGroup = this.selections.svgCanvas.append("g").attr("class", "placements"));
  }
  updateNumberFormat(t, s, i) {
    this.numberConfig && (t && (this.numberConfig.numberFormat = t), s && (this.numberConfig.decimalPlaces = s), i && (this.numberConfig.fractionRoundTo = i));
  }
  formatNumber = (t) => {
    const s = ut({
      v: t,
      o: this.numberConfig
    });
    if (s !== null) return s.toString();
  };
  trimNameToFit(t, s) {
    function i(n, o, a) {
      const l = a[o], r = S(l);
      r.text(n.name);
      let c = r.text();
      const h = r.node();
      if (!h) return;
      let p = h.getComputedTextLength();
      const d = this.getWidthAttribute(n) - 20;
      for (; p > d && c.length > 0; )
        c = c.slice(0, -1), r.text(c.length ? c + "..." : ""), p = r.node().getComputedTextLength();
    }
    t.each(i.bind(s));
  }
  setDevice() {
    if (!(!this.selections.htmlEl || this.selections.htmlEl.style.display === "none") && this.selections.htmlEl.offsetWidth) {
      if (this.props.containerWidth.value === 0) return !1;
      this.settings.main ? this.props.containerWidth.value <= this.state.mobileBreakpoint || this.settings.app ? (this.state.device = "mobile", this.state.padding = 0) : (this.state.device = "desktop", this.state.padding = 50) : this.state.padding = 0, this.state.w = this.props.containerWidth.value;
    }
  }
  // find the largest dimensions of all the stock (not just the active one)
  findLargestStockDimensions() {
    const t = this.props.stockList.value.filter((n) => n.used);
    if (!t) return [null, null];
    const s = t.reduce((n, o) => n.l > o.l ? n : o), i = t.reduce((n, o) => n.w > o.w ? n : o);
    return [s, i];
  }
  debounce(t, s, i = !1) {
    let n;
    return (...o) => new Promise((a) => {
      const l = () => {
        n = null, i || a(t.apply(this, o));
      };
      clearTimeout(n), i && !n && a(t.apply(this, o)), n = setTimeout(l, s);
    });
  }
  requiresStretch(t, s = null) {
    return t ? (s === null && (s = t.w / t.l), s < ht) : !1;
  }
  /**
   * `canvasSize` in method form, reading the padding/options this diagram holds.
   * Split out so the arithmetic can be exercised without a DOM — the d3 calls
   * around it in `setAspectRatio` are mechanical.
   */
  canvasSize(t, s) {
    return ai({
      // The schema leaves l/w optional; every branch below is guarded on > 0,
      // so an absent dimension degrades to the zero-height canvas the caller
      // already handled rather than producing NaN.
      l: t.l ?? 0,
      w: t.w ?? 0,
      containerWidth: s,
      padding: this.state.padding,
      enableStretch: this.options.enableStretch,
      maxHeight: this.options.maxHeight ?? null
    });
  }
  setAspectRatio() {
    if (!this.props.stock || !this.props.stock.value || !this.selections.htmlEl) return;
    const t = this.props.stock.value, s = this.props.containerWidth.value;
    if (s <= 0 || s - 2 * this.state.padding <= 0) return;
    this.scales.xScale.domain([0, t.l]), this.scales.yScale.domain([0, t.w]), this.scales.yAxisScale.domain(this.settings.flipY ? [0, t.w] : [t.w, 0]), this.scales.xPositionScale.domain([0, t.l]), this.scales.yPositionScale.domain([0, t.w]), this.scales.measurementScale.domain([0, t.l]);
    const n = this.canvasSize(t, s);
    this.state.w = n.w, this.state.h = n.h, this.state.stretched = n.stretched, this.state.fitted = n.fitted, this.scales.xScale.range([this.state.padding, this.state.w - this.state.padding]), this.scales.yScale.range([this.state.padding, this.state.h - this.state.padding]), this.scales.yAxisScale.range([this.state.padding, this.state.h - this.state.padding]), this.scales.xPositionScale.range(
      this.settings.flipX ? [this.state.w - this.state.padding, this.state.padding] : [this.state.padding, this.state.w - this.state.padding]
    ), this.scales.yPositionScale.range(
      this.settings.flipY ? [this.state.padding, this.state.h - this.state.padding] : [this.state.h - this.state.padding, this.state.padding]
      // Use calculated h
    ), this.scales.measurementScale.range([0, this.state.w - this.state.padding * 2]), this.state.w > 0 && this.state.h > 0 ? (this.selections.el.style("height", this.state.h + "px"), this.props.containerHeight.value = this.state.h, this.selections.svgCanvas.attr("width", this.state.w).attr("height", this.state.h).attr("viewBox", `0 0 ${this.state.w} ${this.state.h}`), this.selections.svgCanvas.style("display", "block").style("width", this.state.w + "px").style("height", this.state.h + "px").style("margin-inline", "auto")) : (this.selections.el.style("height", null), this.props.containerHeight.value = 0, this.selections.svgCanvas.attr("width", null).attr("height", null).attr("viewBox", null));
  }
  //--------------------------------------------------------
  // FIND
  //--------------------------------------------------------
  findShapeElement(t) {
    const s = this.selections.shapeWrappers.filter((i) => i.id === t || i.autoId === t);
    return s.empty() ? null : s.node();
  }
  findShape(t) {
    const s = this.findShapeElement.call(this, t);
    s && this.selectShape.call(this, s);
  }
  selectShape(t) {
    this.selections.shapeRectangles.classed("selected", !1), this.selections.shapeRectangles.style("fill", (i) => N.call(this, i));
    const s = S(t).select(".shape");
    if (s) {
      s.classed("selected", !0), s.style("fill", this.config.colors.partSelected.toString());
      const i = S(t).datum();
      this.callbacks.onShapeSelect(i, t);
    }
  }
  //--------------------------------------------------------
  // DRAWING
  //--------------------------------------------------------
  drawShapes() {
    $s.call(this);
  }
  drawStock() {
    oi.call(this);
  }
  drawCuts() {
    es.call(this);
  }
  drawCuttingPath() {
    rs.call(this);
  }
  removeCuttingPath() {
    hs.call(this);
  }
  showCuttingPathStep(t) {
    cs.call(this, t);
  }
  animateCuttingPath() {
    fs.call(this);
  }
  pauseCuttingPathAnimation() {
    ps.call(this);
  }
  stopCuttingPathAnimation() {
    Vt.call(this);
  }
  resetCuttingPathAnimation() {
    gs.call(this);
  }
  isCuttingPathAnimating() {
    return ms.call(this);
  }
  setCuttingPathAnimationSpeed(t) {
    ys.call(this, t);
  }
  drawAllOffcuts() {
    Ke.call(this);
  }
  drawAll() {
    this.drawStock(), this.drawShapes(), this.drawCuts(), this.drawCuttingPath(), this.state.debug === "offcuts" && this.drawAllOffcuts();
  }
  // Measurement & Calculation Methods
  getWidthAttribute(t) {
    return t?.l ? this.scales.xScale(t.l) - this.state.padding : 0;
  }
  getHeightAttribute(t) {
    return t?.w ? this.scales.yScale(t.w) - this.state.padding : 0;
  }
  getRectangleCoordinate(t, s, i, n) {
    let o;
    const a = t.x ?? 0, l = t.y ?? 0, r = t.l ?? 0, c = t.w ?? 0;
    if (s === "x") {
      let h;
      switch (i) {
        case "center":
          h = this.scales.xPositionScale(a + r / 2), n && (h += n);
          break;
        case "right":
          h = this.scales.xPositionScale(a + r), n && (h -= n);
          break;
        default:
          h = this.scales.xPositionScale(this.settings.flipX ? a - r : a), n && (h -= n);
      }
      o = h;
    } else if (s === "y") {
      let h;
      switch (i) {
        case "center":
          h = this.scales.yPositionScale(l + c / 2), n && (h += n);
          break;
        case "bottom":
          h = this.scales.yPositionScale(this.settings.flipY ? l + c : l), n && (h += n);
          break;
        default:
          h = this.scales.yPositionScale(this.settings.flipY ? l : l + c), n && (h -= n);
      }
      o = h;
    }
    return o;
  }
  // Blade Width Methods
  getBladeWidth(t = null) {
    return je(t) && t !== null ? t.bladeWidth : 0;
  }
  getHalfBladeWidth(t = null) {
    const s = t.bladeWidth;
    return s !== void 0 && s > 0 ? s / 2 : 0;
  }
  // Reset Methods
  removeShapes() {
    this.selections.shapeGroup && this.selections.shapeGroup.selectAll("*").remove(), this.selections.bandingGroup && this.selections.bandingGroup.selectAll("*").remove(), _.call(this);
  }
  removeStock() {
    this.selections.stockGroup && this.selections.stockGroup.selectAll("*").remove(), this.selections.axisGroup && this.selections.axisGroup.selectAll("*").remove(), qe.call(this);
  }
  removeCuts() {
    this.selections.cutGroup && this.selections.cutGroup.selectAll("*").remove(), st.call(this);
  }
  removeSegments() {
    this.selections.segmentGroup && this.selections.segmentGroup.selectAll("*").remove();
  }
  removeGroups() {
    this.selections.groupGroup && this.selections.groupGroup.selectAll("*").remove();
  }
  removePositions() {
    this.selections.ghostShapeGroup && this.selections.ghostShapeGroup.selectAll("*").remove(), this.selections.moveGridGroup && this.selections.moveGridGroup.selectAll("*").remove(), this.removePlacementPositions();
  }
  removePlacementPositions() {
    this.selections.dotGroup && this.selections.dotGroup.selectAll("*").remove();
  }
  removeAll() {
    this.removePositions(), this.removePlacementPositions(), this.removeShapes(), this.removeStock(), this.removeCuts(), this.removeSegments();
  }
  // Collision Detection
  collision(t, s, i) {
    if (t.id === s.id)
      throw new Error("collision comparing to self");
    return (
      // 1 left
      t.x < s.x + s.l + this.getBladeWidth(i) && // 2 right
      t.x + t.l + this.getBladeWidth(i) > s.x && // 3 bottom
      t.y < s.y + s.w + this.getBladeWidth(i) && // 4 top
      t.y + t.w + this.getBladeWidth(i) > s.y
    );
  }
  // TOGGLE
  //--------------------------------------------------------
  toggleShapes(t = !1) {
    this.selections.shapeGroup && (t ? (this.selections.shapeGroup.attr("display", "block"), this.selections.bandingGroup.attr("display", "block")) : (this.selections.shapeGroup.attr("display", "none"), this.selections.bandingGroup.attr("display", "none")));
  }
  toggleSegments(t = !0) {
    this.selections.segmentGroup && (t ? this.selections.segmentGroup.attr("display", "block") : this.selections.segmentGroup.attr("display", "none"));
  }
  toggleCuts(t = !0) {
    this.selections.cutGroup && (t ? this.selections.cutGroup.attr("display", "block") : this.selections.cutGroup.attr("display", "none"));
  }
  // Padding Helper
  addPadding(t) {
    return t + this.state.padding;
  }
  // Text Visibility Helpers
  isTextHidden(t, s, i) {
    if (q(t) && t.outline?.length >= 3)
      return !0;
    const n = i[s];
    if (!n)
      return !0;
    const o = n.getBBox();
    if (o.width === 0 && o.height === 0)
      return !1;
    const a = this.scales.measurementScale(t.l), l = this.scales.yScale(t.w);
    return o.width >= a || o.height >= l - this.state.padding;
  }
  isNameHidden(t, s, i) {
    if (q(t) && t.outline?.length >= 3) return !0;
    const n = i[s];
    if (!n) return !0;
    const o = n.getBBox();
    if (o.width === 0 && o.height === 0) return !1;
    const a = this.scales.measurementScale(t.l), l = this.scales.measurementScale(t.w);
    return o.width >= a || l < 40;
  }
  isLengthHidden(t, s, i) {
    if (q(t) && t.outline?.length >= 3) return !0;
    if (this.settings.app) {
      const r = this.scales.measurementScale(t.l), c = this.scales.measurementScale(t.w);
      return r < 50 || c < 50;
    }
    if (t?.stock?.saw?.stockType === "linear") return !1;
    const n = i[s];
    if (!n) return !0;
    const o = n.getBBox();
    if (o.width === 0 && o.height === 0) return !1;
    const a = this.scales.measurementScale(t.l), l = this.scales.measurementScale(t.w);
    return o.width >= a || l < 30;
  }
  isWidthHidden(t, s, i) {
    if (q(t) && t.outline?.length >= 3) return !0;
    if (this.settings.app)
      return this.scales.measurementScale(t.l) < 50 || this.scales.measurementScale(t.w) < 50;
    const o = i[s].getBBox();
    return o.width === 0 && o.height === 0 ? !1 : this.scales.measurementScale(t.l) < 30 || o.height >= this.scales.measurementScale(t.w);
  }
  // Group Management
  initGroups(t) {
    if (!t || !t?.length || !this.settings.main || !this.props.containerWidth)
      return !1;
    this.removeGroups(), this.selections.groupRectangles = this.selections.groupGroup.selectAll("rect").data(t).join("rect").attr("class", "group").attr("x", (s) => this.getRectangleCoordinate(s, "x")).attr("y", (s) => this.getRectangleCoordinate(s, "y")).attr("width", (s) => this.getWidthAttribute(s)).attr("height", (s) => this.getHeightAttribute(s)), this.selections.groupGroup.attr("display", "block"), this.state.env === "development" && this.setupGroupDebugEvents();
  }
  setupGroupDebugEvents() {
    this.state.hasTouch || this.selections.groupRectangles.on("mouseover", function() {
      S(this).classed("hover", !0);
    }).on("mouseout", function() {
      S(this).classed("hover", !1);
    });
  }
  // Clear Selection
  clearSelection() {
    this?.selections?.shapeRectangles && this.selections.shapeRectangles.classed("selected", !1).classed("hover", !1).style("fill", (t) => N.call(this, t)), this?.selections?.cutLines && this.selections.cutLines.classed("selected", !1).classed("highlight", !1).classed("inside-segment", !1).style("visibility", "visible").attr("stroke-width", (t) => {
      const s = this.scales.measurementScale(this.getBladeWidth(t.stock));
      return s < 1 ? 1 : Math.ceil(s);
    });
  }
  //--------------------------------------------------------
  // EXTERNAL METHODS
  //--------------------------------------------------------
  resetShapeAxes() {
    _.call(this);
  }
  updateShapeVisibility() {
    Js.call(this);
  }
  drawPositions(t) {
    return Ts.call(this, t);
  }
  showCut(t) {
    as.call(this, t);
  }
  resetCuts() {
    zt.call(this);
  }
}
const hi = ["id"], Ai = /* @__PURE__ */ Ae({
  __name: "Diagram",
  props: {
    elementId: {},
    app: { type: Boolean, default: !1 },
    embed: { type: Boolean },
    numberFormat: { default: "decimal" },
    decimalPlaces: { default: 2 },
    main: { type: Boolean, default: !0 },
    stockAutoId: { default: null },
    colors: { default: null },
    disableClick: { type: Boolean, default: !1 },
    enableStretch: { type: Boolean, default: !0 },
    maxHeight: { default: null },
    flipY: { type: Boolean, default: !1 },
    moveMode: { default: () => Y(!1) }
  },
  emits: ["shape-select", "shape-colour-update", "add-to-parts-bin", "move-shape", "direct-move-shape", "direct-move-group", "part-click", "resize"],
  setup(e, { expose: t, emit: s }) {
    const {
      r: i,
      activeStock: n,
      activeShapes: o,
      activeCuts: a,
      activeSegments: l,
      currentCutIndex: r,
      getStock: c,
      getShapes: h,
      getSegments: p,
      getCuts: d,
      cuttingPlan: m
    } = Ft(), f = e, y = s, k = (g) => {
      y("part-click", g);
    }, x = (g) => {
      y("shape-colour-update", g);
    }, w = (g, I) => {
      g?.autoId && y("shape-select", g.autoId, I);
    }, A = (g) => {
      g && y("add-to-parts-bin", g);
    }, C = (g, I) => {
      g && y("move-shape", g, I);
    }, G = (g, I) => {
      g && y("direct-move-shape", g, I);
    }, b = (g, I) => {
      g?.length && y("direct-move-group", g, I);
    }, R = Y(0), V = Y(0), L = Y(null);
    let u, gt = Y(!1);
    const F = Te({
      debug: "",
      stretched: !1,
      fitted: !1
    }), E = () => {
      u?.state && (F.stretched = u.state.stretched, F.fitted = u.state.fitted);
    };
    ke(() => ae());
    const ne = X(() => ({
      format: f.numberFormat,
      decimals: f.decimalPlaces
    })), mt = X(() => f.stockAutoId ? c(f.stockAutoId) : n.value), yt = X(() => f.stockAutoId ? h(f.stockAutoId) : o.value), xt = X(() => f.main ? f.stockAutoId ? d(f.stockAutoId) : a.value : []), oe = X(() => f.main ? f.stockAutoId ? p(f.stockAutoId) : l.value : []);
    Pe(L, (g) => {
      const I = g[0], { width: it, height: we } = I.contentRect;
      it > 0 && (R.value = it), y("resize", { width: it, height: we });
    }), bt(
      R,
      (g) => {
        u && (g <= 0 || (u.setDevice(), u.resetShapeAxes(), u.removeCuttingPath(), u.drawAll(), E(), r.value !== null && (u.toggleSegments(!0), u.showCut(r.value))));
      },
      { throttle: 100 }
    );
    let j = !1;
    B(() => mt.value, (g) => {
      g && (R.value <= 0 || (j = !0, u.setDevice(), u.resetCuts(), u.removeSegments(), u.resetShapeAxes(), u.removeCuttingPath(), u.drawAll(), E(), Ce(() => j = !1)));
    }, { immediate: !1 }), B(() => yt.value, (g) => {
      j || g && (R.value <= 0 || (u.setDevice(), u.drawShapes()));
    }, { immediate: !1, deep: !0 }), f.main && (B(() => xt.value, () => {
      j || R.value <= 0 || u.drawCuts();
    }, { immediate: !1, deep: !0 }), B(r, () => {
      r.value !== null && (R.value <= 0 || (u.toggleSegments(!0), u.showCut(r.value)));
    }, { immediate: !1 }), B(ne, (g) => {
      u.updateNumberFormat(g.format, g.decimals, null);
    }, { immediate: !1 }), B(() => m.value, () => {
      j || R.value <= 0 || (u.removeCuttingPath(), u.drawCuttingPath());
    }, { immediate: !1 }));
    const ae = () => {
      const g = {
        // STATIC
        //--------------------------------------------------------
        elementID: `#${f.elementId}`,
        env: "production",
        numberConfig: {
          numberFormat: f.numberFormat,
          decimalPlaces: f.decimalPlaces,
          fractionRoundTo: 0
        },
        colors: f.colors || null,
        settings: {
          main: f.main,
          app: f.app,
          embed: f.embed,
          flipY: f.flipY,
          flipX: !1
        },
        props: {
          containerHeight: V,
          containerWidth: R,
          stock: mt,
          shapes: yt,
          cuts: xt,
          segments: oe,
          stockList: i.stockList,
          cuttingPlan: m,
          moveMode: f.moveMode,
          app: f.app
        },
        options: {
          disableClick: f.disableClick,
          enableStretch: f.enableStretch,
          maxHeight: f.maxHeight
        },
        // EVENTS
        //--------------------------------------------------------
        callbacks: {
          onShapeColourUpdate: x,
          onShapeSelect: w,
          onAddToPartsBin: A,
          onMoveShape: C,
          onDirectMoveShape: G,
          onDirectMoveGroup: b,
          onPartClick: k
        }
      };
      u = new ci(g), F.debug = u.state.debug, gt.value = !0;
    }, le = (g = !1) => {
      u && u.toggleShapes(g);
    }, re = (g = !1) => {
      u && u.toggleCuts(g);
    }, ce = (g = !1) => {
      u && u.toggleSegments(g);
    }, he = () => {
      u && u.drawShapes();
    }, ue = () => {
      u && (u.drawStock(), E());
    }, de = () => {
      u && (u.toggleSegments(!1), u.resetCuts());
    }, fe = (g) => {
      u && (u.toggleSegments(!0), u.showCut(g));
    }, pe = (g) => u ? u.drawPositions(g) : !1, ge = () => {
      u && u.removePositions();
    }, me = (g) => {
      u && u.findShape(g);
    }, ye = () => {
      u && u.clearSelection();
    }, xe = (g) => u ? u.requiresStretch(g) : !1, ve = (g) => {
      u?.options && (u.options.enableStretch = g, u.setAspectRatio(), u.drawAll(), E());
    }, be = () => u?.options?.enableStretch ?? !0, vt = (g) => {
      u?.options && u.options.maxHeight !== g && (u.options.maxHeight = g, u.setAspectRatio(), u.drawAll(), E());
    }, Se = () => u?.options?.maxHeight ?? null;
    return bt(
      () => f.maxHeight,
      (g) => {
        R.value <= 0 || vt(g);
      },
      { throttle: 100 }
    ), B(() => f.flipY, (g) => {
      u?.settings && (u.settings.flipY = g, u.setAspectRatio(), u.drawAll());
    }), B(() => F.debug, (g) => {
      u?.state && (u.state.debug = g);
    }), t({
      loaded: gt,
      toggleShapes: le,
      toggleCuts: re,
      toggleSegments: ce,
      drawShapes: he,
      drawStock: ue,
      drawPositions: pe,
      resetPositions: ge,
      findShape: me,
      clearSelection: ye,
      resetCuts: de,
      showCut: fe,
      requiresStretch: xe,
      setEnableStretch: ve,
      getEnableStretch: be,
      setMaxHeight: vt,
      getMaxHeight: Se,
      animateCuttingPath: () => {
        u && u.animateCuttingPath();
      },
      pauseCuttingPathAnimation: () => {
        u && u.pauseCuttingPathAnimation();
      },
      stopCuttingPathAnimation: () => {
        u && u.stopCuttingPathAnimation();
      },
      resetCuttingPathAnimation: () => {
        u && u.resetCuttingPathAnimation();
      },
      isCuttingPathAnimating: () => u?.isCuttingPathAnimating() ?? !1,
      setCuttingPathAnimationSpeed: (g) => {
        u && u.setCuttingPathAnimationSpeed(g);
      },
      state: F,
      get stretched() {
        return F.stretched;
      },
      get fitted() {
        return F.fitted;
      },
      set moving(g) {
        u?.state && (u.state.moving = g);
      }
    }), (g, I) => (Ge(), Re("div", {
      id: e.elementId,
      ref_key: "diagramContainerRef",
      ref: L,
      class: Le([{ app: e.app }, "diagram-container"])
    }, null, 10, hi));
  }
});
export {
  Ai as default
};
