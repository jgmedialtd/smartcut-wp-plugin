/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
function s() {
  if (typeof process < "u" && process?.env)
    return !1;
  if (typeof globalVariables < "u" && typeof globalVariables.isDevelopment == "boolean")
    return globalVariables.isDevelopment;
  if (typeof window < "u") {
    const e = window.location?.hostname || "";
    if (e === "localhost" || e === "127.0.0.1" || e.includes(".local"))
      return !0;
    const n = new URLSearchParams(window.location?.search || "");
    if (n.get("dev") === "true" || n.get("debug") === "true")
      return !0;
  }
  return !1;
}
let t = null;
function i() {
  if (typeof process < "u" && process?.env)
    return process.env?.VITEST === "true" || !!process.env?.VITEST;
  if (typeof globalVariables < "u")
    return globalVariables.isTest === !0 || globalVariables.NODE_ENV === "test" || globalVariables.VITEST === !0;
  if (typeof window < "u") {
    const e = window.location?.search || "", n = window.location?.hostname || "";
    if (t?.search !== e || t.hostname !== n) {
      const o = new URLSearchParams(e);
      t = { search: e, hostname: n, result: o.get("test") === "true" || o.get("vitest") === "true" || n.includes("test") };
    }
    return t.result || // Check for test runner globals
    typeof window.vitest < "u" || typeof window.jest < "u";
  }
  return !1;
}
function a() {
  return typeof globalVariables < "u" || typeof globalThis.__runtimeVersion < "u" || typeof window < "u" && typeof window.__runtimeVersion < "u";
}
function l(e, n) {
  if (typeof process < "u" && process?.env)
    return process.env[e] || n;
  if (typeof globalVariables < "u" && e in globalVariables)
    return globalVariables[e] || n;
  if (typeof window < "u") {
    const r = new URLSearchParams(window.location?.search || "").get(e.toLowerCase());
    if (r) return r;
  }
  return n;
}
export {
  s as a,
  a as b,
  l as g,
  i
};
