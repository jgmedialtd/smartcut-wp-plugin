/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { j as T, y as U, l as K, z as Q, o, c as i, d as r, t as l, b as y, u as c, F as k, e as b, A as X, w as Y, B as V, s as G, f as J } from "./vendor-vue-B_Fef1hD.js";
import { v as W, c as Z, d as ee, f as se } from "./NestingShape-Da-5_7HD.js";
import { t as v } from "./i18n-CDHONd0V.js";
import { a as te } from "./EcommerceCalculator-Dvk75DjR.js";
const ne = { class: "inputs" }, oe = {
  key: 0,
  class: "shape-name"
}, ie = {
  key: 1,
  class: "empty"
}, ae = {
  key: 2,
  class: "custom-products-list"
}, le = {
  key: 0,
  class: "image"
}, re = ["src", "alt"], ce = { class: "details" }, ue = { class: "name" }, me = {
  key: 0,
  class: "description"
}, fe = {
  key: 1,
  class: "price"
}, ge = { class: "control" }, he = ["value", "onChange"], de = { value: "" }, pe = ["value"], ye = ["value", "onInput"], ve = ["checked", "onChange"], xe = /* @__PURE__ */ T({
  __name: "CustomProducts",
  props: /* @__PURE__ */ V({
    inputShape: { default: null },
    products: { default: () => [] },
    findExtrasPrice: { type: Function, default: () => null },
    formatPrice: { type: Function, default: () => "" }
  }, {
    inputShape: {
      required: !0
    },
    inputShapeModifiers: {}
  }),
  emits: /* @__PURE__ */ V(["update:shape", "close"], ["update:inputShape"]),
  setup(h, { emit: S }) {
    const u = h, D = S, d = G(), { show: B, close: w, onToggle: C, onClosed: x, cleanup: M, isShown: N } = te(d), m = U(h, "inputShape"), A = (s) => {
      const e = m.value;
      return e.extras || (e.extras = {}), e.extras[s] || (e.extras[s] = {}), e.extras[s][""] || (e.extras[s][""] = {}), e.extras[s][""];
    }, f = (s) => m.value?.extras?.[s.type]?.[""]?.[s._id], _ = (s, e) => {
      const t = A(s.type);
      e === !1 || e === "" || e === 0 || e === null || Number.isNaN(e) ? delete t[s._id] : t[s._id] = e;
    }, R = (s) => {
      const e = f(s);
      return e !== void 0 && e !== !1 && e !== "" && e !== 0;
    }, E = (s) => !!f(s), F = (s, e) => _(s, e), H = (s) => {
      const e = f(s);
      return typeof e == "number" ? e : 0;
    }, I = (s, e) => _(s, e), $ = (s) => {
      const e = f(s);
      return typeof e == "string" ? e : "";
    }, j = (s, e) => _(s, e), q = (s) => s.pricing ? Object.entries(s.pricing).map(([e, t]) => ({
      key: e,
      label: e.replace(/\|/g, " • "),
      price: t
    })) : [], P = (s) => {
      const e = f(s);
      if (typeof e == "string" && e) {
        const t = u.findExtrasPrice(s.type, [s._id, ...e.split("|")]) ?? s.pricing?.[e] ?? null;
        return t !== null ? u.formatPrice(t) : "";
      }
      return typeof e == "number" && e > 0 && s.price ? `${e} × ${u.formatPrice(s.price)} = ${u.formatPrice(e * s.price)}` : e === !0 && s.price || s.price ? u.formatPrice(s.price) : "";
    }, z = (s) => {
      const e = [], t = m.value;
      if (!t) return e;
      if (s.rules) {
        const a = W(t, s.rules);
        if (!a.valid)
          if (a.message)
            e.push(Z(
              a.violations.map(ee),
              a.message
            ));
          else
            for (const g of a.violations)
              e.push(se(s.type, g));
      }
      const n = f(s);
      if (s.allowQuantity && typeof n == "number" && n > 0) {
        const a = L();
        s.rules?.holes && n > a.holes && e.push(v("ecommerce.customProducts.qty_exceeds_holes", { quantity: n, count: a.holes }));
      }
      return e;
    }, L = () => {
      const s = m.value?.machining;
      if (!s) return { holes: 0, corners: 0, hingeHoles: 0 };
      const e = typeof s.toData == "function" ? s.toData() : s, t = Array.isArray(e?.holes) ? e.holes.length : 0, n = Array.isArray(e?.hingeHoles) ? e.hingeHoles.length : 0, a = Object.values(e?.corners ?? {}).filter((g) => g && g.type !== null && g.type !== void 0 && g.size > 0).length;
      return { holes: t, corners: a, hingeHoles: n };
    }, p = () => {
      w(), D("close");
    }, O = (s) => {
      const e = d.value;
      if (!e) return;
      const t = e.getBoundingClientRect();
      s.clientX >= t.left && s.clientX <= t.right && s.clientY >= t.top && s.clientY <= t.bottom || p();
    };
    return K(() => {
      N(d.value) || B();
    }), Q(() => M()), (s, e) => (o(), i("dialog", {
      id: "custom-products",
      ref_key: "dialogRef",
      ref: d,
      popover: "manual",
      onCancel: Y(p, ["prevent"]),
      onClick: O,
      onToggle: e[1] || (e[1] = //@ts-ignore
      (...t) => c(C) && c(C)(...t)),
      onClose: e[2] || (e[2] = //@ts-ignore
      (...t) => c(x) && c(x)(...t)),
      onKeydown: X(p, ["esc"])
    }, [
      r("div", ne, [
        r("button", {
          class: "c-btn close",
          type: "button",
          onClick: e[0] || (e[0] = (t) => p())
        }, "×"),
        m.value?.name ? (o(), i("div", oe, l(m.value.name), 1)) : y("", !0),
        r("h3", null, l(c(v)("ecommerce.customProducts.title")), 1),
        h.products.length ? (o(), i("div", ae, [
          (o(!0), i(k, null, b(h.products, (t) => (o(), i("div", {
            key: t._id,
            class: J(["custom-product-card", { selected: R(t) }])
          }, [
            t.imageUrl ? (o(), i("div", le, [
              r("img", {
                src: t.imageUrl,
                alt: t.name
              }, null, 8, re)
            ])) : y("", !0),
            r("div", ce, [
              r("div", ue, l(t.name), 1),
              t.description ? (o(), i("div", me, l(t.description), 1)) : y("", !0),
              P(t) ? (o(), i("div", fe, l(P(t)), 1)) : y("", !0),
              (o(!0), i(k, null, b(z(t), (n, a) => (o(), i("div", {
                key: a,
                class: "validation-message"
              }, l(n), 1))), 128))
            ]),
            r("div", ge, [
              t.labels?.length ? (o(), i("select", {
                key: 0,
                value: $(t),
                onChange: (n) => j(t, n.target.value)
              }, [
                r("option", de, l(c(v)("ecommerce.customProducts.none")), 1),
                (o(!0), i(k, null, b(q(t), (n) => (o(), i("option", {
                  key: n.key,
                  value: n.key
                }, l(n.label) + " " + l(n.price ? "(" + h.formatPrice(n.price) + ")" : ""), 9, pe))), 128))
              ], 40, he)) : t.allowQuantity ? (o(), i("input", {
                key: 1,
                type: "number",
                min: "0",
                step: "1",
                value: H(t),
                onInput: (n) => I(t, n.target.valueAsNumber)
              }, null, 40, ye)) : (o(), i("input", {
                key: 2,
                type: "checkbox",
                checked: E(t),
                onChange: (n) => F(t, n.target.checked)
              }, null, 40, ve))
            ])
          ], 2))), 128))
        ])) : (o(), i("div", ie, l(c(v)("ecommerce.customProducts.empty")), 1))
      ])
    ], 544));
  }
});
export {
  xe as default
};
