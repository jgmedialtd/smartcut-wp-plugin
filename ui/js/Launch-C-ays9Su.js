/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { a as _ } from "./i18n-CDHONd0V.js";
import { j as i, G as f, x as p, i as y, H as d, c as k, t as v, u as h, b as C, s as l, C as m, o as u } from "./vendor-vue-B_Fef1hD.js";
const b = {
  key: 1,
  class: "error-message"
}, g = /* @__PURE__ */ i({
  __name: "Launch",
  props: {
    type: { default: "vanilla" }
  },
  setup(t, { expose: c }) {
    const o = l(!1), n = l(null), s = f({
      wordpress: m(() => import("./WordPress-USXRsR-g.js")),
      vanilla: m(() => import("./Vanilla-nIymDWFe.js").then((a) => a.V))
    }), e = t, r = p(() => {
      if (!e.type) return null;
      const a = e?.type?.toLowerCase();
      return s[a] || null;
    });
    return c({
      componentType: p(() => e.type),
      isComponentMounted: o,
      checkout: n
    }), (a, j) => r.value ? (u(), y(d(r.value), {
      key: 0,
      ref_key: "checkoutRef",
      ref: n
    }, null, 512)) : e.type ? (u(), k("div", b, v(h(_)("ecommerce.common.invalid_component_type", { type: e.type })), 1)) : C("", !0);
  }
}), x = (t, c) => {
  const o = t.__vccOpts || t;
  for (const [n, s] of c)
    o[n] = s;
  return o;
}, L = /* @__PURE__ */ x(g, [["__scopeId", "data-v-e3a62ba1"]]), D = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, default: L }, Symbol.toStringTag, { value: "Module" }));
export {
  D as L,
  x as _
};
