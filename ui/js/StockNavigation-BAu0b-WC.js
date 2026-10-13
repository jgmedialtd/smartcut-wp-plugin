/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { j as f, o as s, c as n, F as y, e as b, n as k, f as v, d as c, t as i, g as S, v as _ } from "./vendor-vue-D2NeXQ69.js";
import { c as h } from "./EcommerceCalculator-8t8wG_Ew.js";
const C = { id: "mini-stock-nav" }, g = ["onMousedown"], w = { class: "id" }, B = /* @__PURE__ */ f({
  __name: "StockNavigation",
  props: {
    stockList: {
      type: Array,
      default: () => []
    },
    primaryColor: {
      type: String,
      default: ""
    },
    secondaryColor: {
      type: String,
      default: ""
    },
    activeStockId: {
      type: String,
      default: null
    },
    /**
     * The stock's own material colour (a hex), when the host knows one. A button with a colour
     * is filled with it — the selected one marked by a ring in `secondaryColor` instead of a
     * second fill — and falls back to the primary / secondary pair when there is none.
     */
    colorFor: {
      type: Function,
      default: void 0
    }
  },
  emits: ["show-stock"],
  setup(l, { emit: d }) {
    const o = l, u = (e) => {
      const r = e.autoId === o.activeStockId, t = o.colorFor?.(e);
      return t ? {
        backgroundColor: t,
        color: h(t),
        ...r ? { boxShadow: `0 0 0 2px #ffffff, 0 0 0 4px #${o.secondaryColor || o.primaryColor}` } : {}
      } : { backgroundColor: "#" + (r ? o.secondaryColor : o.primaryColor) };
    }, m = d, p = (e) => {
      m("show-stock", e);
    };
    return (e, r) => (s(), n("div", C, [
      (s(!0), n(y, null, b(o.stockList, (t, a) => (s(), n("button", {
        type: "button",
        key: a,
        class: v(["c-btn c-btn--col-4 c-btn--sm", { selected: t.autoId === o.activeStockId }]),
        style: k(u(t)),
        onMousedown: (I) => p(t.autoId)
      }, [
        c("div", w, i(a + 1), 1),
        S(c("div", { class: "stack" }, i(t.stack.number), 513), [
          [_, typeof t?.stack?.number == "number" && t.stack.number > 1]
        ])
      ], 46, g))), 128))
    ]));
  }
});
export {
  B as default
};
