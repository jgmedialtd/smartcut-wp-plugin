/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { i as a } from "./environment-Bzz1LHYH.js";
import { i as f } from "./vendor-i18next-uO-ujSfZ.js";
function r(e) {
  return !(!e || typeof e != "string");
}
function s(e) {
  return !r(e) || !e || typeof e != "string" ? "" : e?.toLowerCase();
}
function l(e) {
  return r(e) ? e.trim().split(" ").map((t) => u(t)).join(" ") : "";
}
function u(e) {
  return r(e) ? e.trim().charAt(0).toUpperCase() + e.slice(1) : "";
}
function m(e) {
  return r(e) ? (e = e.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z\u00C0-\u024F0-9._\-|*\s]/g, ""), e.trim()) : "";
}
function p(e) {
  return r(e) ? (e = e.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^ a-z0-9._\-|]/gim, ""), e.trim()) : "";
}
function z(e, t = 100) {
  return r(e) ? (e = e.trim(), e = e.substring(0, t), e) : "";
}
let i = f;
function C(e) {
  i = e;
}
function S(e, t) {
  if (a() || !i.isInitialized)
    return e;
  const n = i.t(e, { ...t });
  return !n || n === e ? e : u(n);
}
export {
  C as a,
  z as b,
  l as c,
  p as d,
  m as e,
  s as l,
  u as s,
  S as t
};
