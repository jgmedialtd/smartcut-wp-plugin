/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { t as n, a as re } from "./i18n-PbSHxUgF.js";
import { L as ce } from "./EcommerceCalculator-8t8wG_Ew.js";
import { j as G, o as c, c as i, A as z, w as N, f as U, Q as O, d as b, b as C, t as p, n as ne, u as o, s as v, x as F, k as j, i as D, F as A, e as K, m as ue, p as R } from "./vendor-vue-D2NeXQ69.js";
import { _ as H } from "./Launch-BVPT4LZt.js";
import { C as ie, a as de } from "./CatalogueSort-Cb1j4X53.js";
const ge = ["onKeydown"], me = {
  key: 0,
  class: "catalog-card__image-wrapper"
}, fe = ["src", "alt"], ve = { class: "catalog-card__content" }, pe = { class: "catalog-card__title" }, be = {
  key: 0,
  class: "catalog-card__code"
}, ye = {
  key: 1,
  class: "catalog-card__description"
}, he = {
  key: 0,
  class: "catalog-card__badges"
}, _e = { class: "catalog-card__footer" }, Ce = { class: "catalog-card__meta" }, ke = { class: "catalog-card__actions" }, we = ["disabled"], $e = /* @__PURE__ */ G({
  __name: "CatalogCard",
  props: {
    title: { default: "" },
    code: { default: "" },
    description: { default: "" },
    imageUrl: { default: "" },
    selected: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    displayMode: { default: "grid" },
    showImage: { type: Boolean, default: !0 },
    actionLabel: { default: "" },
    buttonColor: { default: "#0e7fa6" },
    buttonTextColor: { default: "#ffffff" }
  },
  emits: ["click", "select"],
  setup(l, { emit: d }) {
    const w = l, $ = d, B = v(!1), h = v(!1), e = F(() => w.selected ? {
      "--btn-color": void 0,
      "--btn-bg": void 0,
      "--btn-hover-bg": void 0
    } : {
      "--btn-color": w.buttonTextColor,
      "--btn-bg": w.buttonColor,
      "--btn-hover-bg": I(w.buttonColor, -8)
    });
    function I(m, y) {
      const L = m.replace("#", ""), _ = parseInt(L, 16), k = Math.round(2.55 * y), P = (_ >> 16) + k, s = (_ >> 8 & 255) + k, r = (_ & 255) + k;
      return `#${(16777216 + (P < 255 ? P < 1 ? 0 : P : 255) * 65536 + (s < 255 ? s < 1 ? 0 : s : 255) * 256 + (r < 255 ? r < 1 ? 0 : r : 255)).toString(16).slice(1)}`;
    }
    function g() {
      w.disabled || $("click");
    }
    function S() {
      w.disabled || $("select");
    }
    return (m, y) => (c(), i("div", {
      class: U(["catalog-card", {
        "catalog-card--selected": l.selected,
        "catalog-card--disabled": l.disabled,
        "catalog-card--list": l.displayMode === "list"
      }]),
      role: "button",
      tabindex: "0",
      onClick: g,
      onKeydown: [
        z(g, ["enter"]),
        z(N(g, ["prevent"]), ["space"])
      ]
    }, [
      l.showImage && l.imageUrl && !B.value ? (c(), i("div", me, [
        O(m.$slots, "image", {}, () => [
          b("div", {
            class: U(["catalog-card__image-placeholder", { "ec-skeleton": !h.value }])
          }, null, 2),
          b("img", {
            class: U(["catalog-card__image", { "catalog-card__image--loaded": h.value }]),
            src: l.imageUrl,
            alt: l.title,
            loading: "lazy",
            onLoad: y[0] || (y[0] = (L) => h.value = !0),
            onError: y[1] || (y[1] = (L) => B.value = !0)
          }, null, 42, fe)
        ], !0)
      ])) : C("", !0),
      b("div", ve, [
        O(m.$slots, "content", {}, () => [
          b("h3", pe, p(l.title), 1),
          l.code ? (c(), i("p", be, p(l.code), 1)) : C("", !0),
          l.description ? (c(), i("p", ye, p(l.description), 1)) : C("", !0)
        ], !0),
        m.$slots.badges ? (c(), i("div", he, [
          O(m.$slots, "badges", {}, void 0, !0)
        ])) : C("", !0)
      ]),
      b("div", _e, [
        O(m.$slots, "footer", {}, () => [
          b("div", Ce, [
            O(m.$slots, "meta", {}, void 0, !0)
          ]),
          b("div", ke, [
            O(m.$slots, "actions", {}, () => [
              b("button", {
                type: "button",
                class: U(["c-btn c-btn--sm", { "c-btn--delete": l.selected }]),
                style: ne(e.value),
                disabled: l.disabled,
                onClick: N(S, ["stop"])
              }, p(l.actionLabel || o(n)("stockFilter.select")), 15, we)
            ], !0)
          ])
        ], !0)
      ])
    ], 42, ge));
  }
}), Se = /* @__PURE__ */ H($e, [["__scopeId", "data-v-c1264dbe"]]);
function Pe(l) {
  const {
    config: d,
    endpoint: w,
    transformItem: $ = (a) => a,
    getItemId: B = (a) => a._id || a.id
  } = l, h = v([]), e = v(null), I = v([]), g = v(null), S = v(""), m = v("name"), y = v("asc"), L = v("grid"), _ = v(1), k = v(1), P = v(0), s = v(!1), r = v(null);
  let t = null;
  function T(a) {
    if (!d.value) return "";
    const { apiUrl: u, orgSlug: f, isCustomDomain: E } = d.value;
    return E ? `${u}ecommerce/${a}` : `${u}ecommerce/${f}/${a}`;
  }
  async function x() {
    if (d.value) {
      s.value = !0, r.value = null;
      try {
        const a = new URL(T(w));
        a.searchParams.set("page", String(_.value)), a.searchParams.set("limit", String(d.value.itemsPerPage || 20)), a.searchParams.set("sortBy", m.value), a.searchParams.set("sortOrder", y.value), S.value.trim() && a.searchParams.set("search", S.value.trim()), g.value && a.searchParams.set("category", g.value);
        const u = await fetch(a.toString(), {
          credentials: "include"
        });
        if (!u.ok)
          throw new Error(`Server returned ${u.status}`);
        const f = await u.json();
        h.value = (f.data?.items || f.items || []).map($), k.value = f.data?.pagination?.totalPages || f.pagination?.totalPages || 1, P.value = f.data?.pagination?.total || f.pagination?.total || 0;
      } catch (a) {
        console.error("[useCatalogBrowser] Fetch error:", a), r.value = a.message || "Failed to fetch items", h.value = [], k.value = 1, P.value = 0;
      } finally {
        s.value = !1;
      }
    }
  }
  async function M() {
    if (d.value)
      try {
        const a = T("product-categories"), u = await fetch(a, {
          credentials: "include"
        });
        if (!u.ok)
          throw new Error(`Server returned ${u.status}`);
        const f = await u.json();
        I.value = f.data || f || [];
      } catch (a) {
        console.error("[useCatalogBrowser] Categories fetch error:", a), I.value = [];
      }
  }
  async function q(a) {
    if (!d.value) return null;
    try {
      const u = T(`${w}/${a}`), f = await fetch(u, {
        credentials: "include"
      });
      if (!f.ok) {
        if (f.status === 404) return null;
        throw new Error(`Server returned ${f.status}`);
      }
      const E = await f.json();
      return $(E.data || E);
    } catch (u) {
      return console.error("[useCatalogBrowser] Fetch by slug error:", u), null;
    }
  }
  function Q() {
    h.value = [], s.value = !0, t && clearTimeout(t), t = setTimeout(() => {
      x();
    }, d.value?.debounceMs || 300);
  }
  function J(a) {
    e.value = a;
  }
  function W(a) {
    return e.value ? B(a) === B(e.value) : !1;
  }
  function X(a) {
    g.value = a, _.value = 1, Q();
  }
  function Y(a) {
    S.value = a, _.value = 1, Q();
  }
  function Z(a, u) {
    m.value = a, u ? y.value = u : y.value = y.value === "asc" ? "desc" : "asc", _.value = 1, x();
  }
  function ee(a) {
    a >= 1 && a <= k.value && (_.value = a, h.value = [], s.value = !0, x());
  }
  function te() {
    S.value = "", g.value = null, _.value = 1, x();
  }
  async function V() {
    await Promise.all([
      M(),
      x()
    ]);
  }
  j(() => d.value, (a) => {
    a && V();
  }, { immediate: !0 });
  const ae = F(() => h.value.length > 0), oe = F(() => I.value.length > 0), se = F(() => !s.value && h.value.length === 0), le = F(() => g.value && I.value.find((u) => u._id === g.value)?.name || null);
  return {
    // State
    items: h,
    selectedItem: e,
    categories: I,
    activeCategory: g,
    searchQuery: S,
    sortBy: m,
    sortOrder: y,
    displayMode: L,
    currentPage: _,
    totalPages: k,
    totalItems: P,
    isLoading: s,
    error: r,
    // Computed
    hasItems: ae,
    hasCategories: oe,
    isEmpty: se,
    activeCategoryName: le,
    // Methods
    fetchItems: x,
    fetchCategories: M,
    fetchItemBySlug: q,
    selectItem: J,
    isSelected: W,
    setCategory: X,
    updateSearch: Y,
    updateSort: Z,
    goToPage: ee,
    clearFilters: te,
    initialize: V
  };
}
function Ie(l) {
  return Pe({
    config: l,
    endpoint: "products",
    transformItem: (d) => d,
    getItemId: (d) => d._id || ""
  });
}
const Be = ["aria-label"], Fe = {
  key: 0,
  class: "catalogue-chrome"
}, Le = {
  key: 1,
  class: "catalogue-categories"
}, Ue = { class: "catalogue-categories__label" }, Te = ["onClick"], xe = {
  key: 2,
  class: "catalogue-loading"
}, Oe = {
  key: 3,
  class: "catalogue-empty"
}, Ee = {
  key: 4,
  class: "product-browser__grid"
}, je = {
  key: 0,
  class: "catalog-badge catalog-badge--featured"
}, De = {
  key: 1,
  class: "catalog-badge catalog-badge--category"
}, Me = {
  key: 0,
  class: "product-price"
}, Qe = {
  key: 5,
  class: "catalogue-pagination"
}, Ve = ["disabled"], ze = { class: "catalogue-pagination__info" }, Ne = ["disabled"], Ae = /* @__PURE__ */ G({
  __name: "ProductBrowser",
  props: {
    config: {},
    initialProductId: {},
    showCategories: { type: Boolean, default: !0 },
    showSearch: { type: Boolean, default: !0 },
    showSort: { type: Boolean, default: !0 },
    buttonColor: { default: "#0e7fa6" },
    buttonTextColor: { default: "#ffffff" },
    currencySymbol: { default: "$" },
    locale: { default: "en-US" }
  },
  emits: ["product-selected", "product-click"],
  setup(l, { expose: d, emit: w }) {
    const $ = l, B = w, h = F(() => $.config), e = Ie(h), I = [
      { value: "displayOrder", label: n("ecommerce.products.sort_featured") },
      { value: "name", label: n("ecommerce.products.sort_name") },
      { value: "cost", label: n("stockFilter.price") },
      { value: "createdAt", label: n("ecommerce.products.sort_newest") }
    ], g = v(e.searchQuery.value);
    j(() => e.searchQuery.value, (s) => {
      g.value = s;
    }), j(g, (s) => {
      s !== e.searchQuery.value && e.updateSearch(s);
    });
    const S = F({
      get: () => e.sortBy.value,
      set: (s) => {
        s !== e.sortBy.value && e.updateSort(s, e.sortOrder.value);
      }
    }), m = F({
      get: () => e.sortOrder.value,
      set: (s) => {
        s !== e.sortOrder.value && e.updateSort(e.sortBy.value, s);
      }
    }), y = {
      formula: n("ecommerce.products.type_formula"),
      simple: n("ecommerce.products.type_simple"),
      bundle: n("ecommerce.products.type_bundle")
    };
    function L(s) {
      return s._id || "";
    }
    function _(s) {
      return new Intl.NumberFormat($.locale, {
        style: "currency",
        currency: "USD",
        // org currency injection is a separate piece of work
        minimumFractionDigits: 2
      }).format(s);
    }
    function k(s) {
      e.selectItem(s), B("product-click", s), B("product-selected", s);
    }
    let P = !1;
    return j(() => [$.config, $.initialProductId], async ([s, r]) => {
      if (P || !s || !r) return;
      P = !0;
      const t = await e.fetchItemBySlug(r);
      t && k(t);
    }, { immediate: !0 }), d({
      browser: e,
      refresh: e.fetchItems,
      selectProduct: e.selectItem,
      selectedProduct: e.selectedItem
    }), (s, r) => (c(), i("section", {
      class: "product-browser smartcut-content",
      "aria-label": o(n)("ecommerce.products.catalogue_aria")
    }, [
      l.showSearch || l.showSort ? (c(), i("div", Fe, [
        l.showSearch ? (c(), D(ie, {
          key: 0,
          modelValue: g.value,
          "onUpdate:modelValue": r[0] || (r[0] = (t) => g.value = t),
          placeholder: o(n)("ecommerce.products.search_placeholder")
        }, null, 8, ["modelValue", "placeholder"])) : C("", !0),
        l.showSort ? (c(), D(de, {
          key: 1,
          "sort-by": S.value,
          "onUpdate:sortBy": r[1] || (r[1] = (t) => S.value = t),
          "sort-order": m.value,
          "onUpdate:sortOrder": r[2] || (r[2] = (t) => m.value = t),
          options: I
        }, null, 8, ["sort-by", "sort-order"])) : C("", !0)
      ])) : C("", !0),
      l.showCategories && o(e).hasCategories.value ? (c(), i("div", Le, [
        b("span", Ue, p(o(n)("general.category")) + ":", 1),
        b("button", {
          type: "button",
          class: U(["catalogue-chip", { "catalogue-chip--active": !o(e).activeCategory.value }]),
          onClick: r[3] || (r[3] = (t) => o(e).setCategory(null))
        }, p(o(n)("stockFilter.all")), 3),
        (c(!0), i(A, null, K(o(e).categories.value, (t) => (c(), i("button", {
          key: t._id,
          type: "button",
          class: U(["catalogue-chip", { "catalogue-chip--active": o(e).activeCategory.value === t._id }]),
          onClick: (T) => o(e).setCategory(t._id || null)
        }, p(t.name), 11, Te))), 128))
      ])) : C("", !0),
      o(e).isLoading.value ? (c(), i("div", xe, [
        ue(ce, {
          size: "medium",
          label: o(n)("ecommerce.products.loading")
        }, null, 8, ["label"])
      ])) : o(e).isEmpty.value ? (c(), i("div", Oe, [
        b("p", null, p(o(n)("ecommerce.products.none_found")), 1),
        o(e).searchQuery.value || o(e).activeCategory.value ? (c(), i("button", {
          key: 0,
          type: "button",
          class: "c-btn c-btn--sm",
          onClick: r[4] || (r[4] = (t) => o(e).clearFilters())
        }, p(o(n)("stockFilter.clear_filters")), 1)) : C("", !0)
      ])) : (c(), i("div", Ee, [
        (c(!0), i(A, null, K(o(e).items.value, (t) => (c(), D(Se, {
          key: L(t),
          title: t.name,
          description: t.shortDescription || t.description,
          "image-url": t.imageUrl,
          selected: o(e).isSelected(t),
          "display-mode": "grid",
          "action-label": o(e).isSelected(t) ? o(n)("ecommerce.products.selected") : o(n)("ecommerce.products.configure"),
          "button-color": l.buttonColor,
          "button-text-color": l.buttonTextColor,
          onClick: (T) => k(t),
          onSelect: (T) => k(t)
        }, {
          badges: R(() => [
            b("span", {
              class: U(["catalog-badge", `catalog-badge--${t.type}`])
            }, p(y[t.type] || t.type), 3),
            t.featured ? (c(), i("span", je, p(o(n)("ecommerce.products.featured")), 1)) : C("", !0),
            t.category && typeof t.category == "object" ? (c(), i("span", De, p(t.category.name), 1)) : C("", !0)
          ]),
          meta: R(() => [
            t.type === "simple" && t.simpleConfig?.price ? (c(), i("span", Me, p(_(t.simpleConfig.price)), 1)) : C("", !0)
          ]),
          _: 2
        }, 1032, ["title", "description", "image-url", "selected", "action-label", "button-color", "button-text-color", "onClick", "onSelect"]))), 128))
      ])),
      o(e).totalPages.value > 1 ? (c(), i("div", Qe, [
        b("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: o(e).currentPage.value <= 1,
          onClick: r[5] || (r[5] = (t) => o(e).goToPage(o(e).currentPage.value - 1))
        }, p(o(n)("pagination.previous")), 9, Ve),
        b("span", ze, p(o(re)("ecommerce.products.page_of", { page: o(e).currentPage.value, pages: o(e).totalPages.value })), 1),
        b("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: o(e).currentPage.value >= o(e).totalPages.value,
          onClick: r[6] || (r[6] = (t) => o(e).goToPage(o(e).currentPage.value + 1))
        }, p(o(n)("pagination.next")), 9, Ne)
      ])) : C("", !0)
    ], 8, Be));
  }
}), Je = /* @__PURE__ */ H(Ae, [["__scopeId", "data-v-ab061cda"]]);
export {
  Je as default
};
