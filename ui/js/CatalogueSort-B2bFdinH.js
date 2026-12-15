/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { j as v, s as g, k, o as r, c as l, d as c, g as w, E as y, A as C, u as d, b as S, t as b, F as x, e as O, f as V, x as B } from "./vendor-vue-B_Fef1hD.js";
import { t as e } from "./i18n-CDHONd0V.js";
import { _ as f } from "./Launch-C-ays9Su.js";
const F = { class: "stock-filter-search" }, L = { class: "c-field-action search-input-wrapper" }, M = ["placeholder"], $ = /* @__PURE__ */ v({
  __name: "CatalogueSearch",
  props: {
    modelValue: {},
    placeholder: { default: "" }
  },
  emits: ["update:modelValue"],
  setup(o, { emit: h }) {
    const s = o, n = h, a = g(s.modelValue);
    k(() => s.modelValue, (p) => {
      a.value = p;
    });
    function u() {
      n("update:modelValue", a.value);
    }
    function m() {
      a.value = "", n("update:modelValue", "");
    }
    return (p, t) => (r(), l("div", F, [
      c("div", L, [
        w(c("input", {
          "onUpdate:modelValue": t[0] || (t[0] = (i) => a.value = i),
          type: "text",
          class: "search-input",
          placeholder: o.placeholder || d(e)("ecommerce.materials.search_placeholder"),
          onKeydown: C(u, ["enter"])
        }, null, 40, M), [
          [y, a.value]
        ]),
        a.value ? (r(), l("button", {
          key: 0,
          type: "button",
          class: "c-btn c-btn--sm c-btn--delete",
          onClick: m
        }, " × ")) : S("", !0),
        c("button", {
          type: "button",
          class: "c-btn c-btn--sm search-button",
          onClick: u
        }, b(d(e)("actions.search")), 1)
      ])
    ]));
  }
}), T = /* @__PURE__ */ f($, [["__scopeId", "data-v-8bb85deb"]]), K = { class: "stock-filter-sort" }, A = { class: "c-field-action sort-controls" }, D = { class: "sort-label" }, E = ["value"], H = ["value"], I = ["title"], N = {
  width: "14",
  height: "14",
  viewBox: "0 0 16 16",
  fill: "currentColor"
}, P = {
  key: 0,
  d: "M8 1L15 13H1Z"
}, U = {
  key: 1,
  d: "M8 15L15 3H1Z"
}, Z = /* @__PURE__ */ v({
  __name: "CatalogueSort",
  props: {
    sortBy: {},
    sortOrder: {},
    options: {},
    availableFields: { default: () => ["cost", "material", "t", "l", "w"] }
  },
  emits: ["update:sortBy", "update:sortOrder"],
  setup(o, { emit: h }) {
    const s = o, n = h, a = B(() => s.options && s.options.length > 0 ? s.options : s.availableFields.map((t) => ({
      value: t,
      label: u(t)
    })));
    function u(t) {
      return {
        cost: e("stockFilter.price"),
        material: e("woodwork.material"),
        t: e("woodwork.thickness"),
        l: e("woodwork.length"),
        w: e("woodwork.width"),
        pricePerKg: e("stockFilter.price_per_kg"),
        pricePerM2: e("stockFilter.price_per_m2"),
        weight: e("fields.weight"),
        name: e("fields.name")
      }[t] || t.charAt(0).toUpperCase() + t.slice(1);
    }
    function m(t) {
      const i = t.target;
      n("update:sortBy", i.value);
    }
    function p() {
      n("update:sortOrder", s.sortOrder === "asc" ? "desc" : "asc");
    }
    return (t, i) => (r(), l("div", K, [
      c("div", A, [
        c("label", D, b(d(e)("stockFilter.sort_by")) + ":", 1),
        c("select", {
          value: o.sortBy,
          class: "sort-select",
          onChange: m
        }, [
          (r(!0), l(x, null, O(a.value, (_) => (r(), l("option", {
            key: _.value,
            value: _.value
          }, b(_.label), 9, H))), 128))
        ], 40, E),
        c("button", {
          type: "button",
          class: V(["sort-order-btn c-btn", { "sort-order-btn--desc": o.sortOrder === "desc" }]),
          title: o.sortOrder === "asc" ? d(e)("options.by_dimensions") : d(e)("options.by_dimensions"),
          onClick: p
        }, [
          (r(), l("svg", N, [
            o.sortOrder === "asc" ? (r(), l("path", P)) : (r(), l("path", U))
          ]))
        ], 10, I)
      ])
    ]));
  }
}), q = /* @__PURE__ */ f(Z, [["__scopeId", "data-v-25643b93"]]);
export {
  T as C,
  q as a
};
