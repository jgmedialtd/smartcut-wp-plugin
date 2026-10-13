/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
const u = 1e3, o = 1e6, M = 12, E = 144;
const s = 2.2046226218, r = 16.018463374;
function S(t, i) {
  return i === "imperial" ? t / 25.4 : t;
}
function m(t, i) {
  return i === "imperial" ? t / 92903.04 : t / 1e6;
}
function R(t, i) {
  return i === "imperial" ? t * s : t;
}
function P(t, i) {
  return i === "imperial" ? t / r : t;
}
const a = {
  length: { metric: "units.mm", imperial: "units.in" },
  area: { metric: "units.m2", imperial: "units.ft2" },
  weight: { metric: "units.kg", imperial: "units.lb" },
  density: { metric: "units.kg_m3", imperial: "units.lb_ft3" }
};
function l(t, i) {
  return a[t][i];
}
function c(t) {
  const i = Number(t);
  return Number.isFinite(i) ? Math.max(0, Math.min(100, i)) : 0;
}
function Q(t, i) {
  const n = Number(t), _ = Number.isFinite(n) ? n : 0, e = c(i);
  return Math.max(0, _ * (1 - e / 100));
}
export {
  M as I,
  u as M,
  E as S,
  o as a,
  m as b,
  c,
  Q as d,
  R as e,
  P as f,
  S as t,
  l as u
};
