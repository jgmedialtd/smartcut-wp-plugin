import { t as n, tData as le } from "./i18n-CfU4hyQn.js";
import { L as ce } from "./EcommerceCalculator-D2h2EWJk.js";
import { j as G, o as c, c as i, A as N, w as Q, f as O, R as x, d as b, b as _, t as y, n as ne, u as o, s as p, x as F, k as j, i as D, F as A, e as R, m as ue, p as K } from "./vendor-vue-DgWtLhNd.js";
import { _ as H } from "./Launch-7xpxi1jD.js";
import { C as ie, a as de } from "./CatalogueSort-C1ovPX92.js";
const ge = ["onKeydown"], me = {
  key: 0,
  class: "catalog-card__image-wrapper"
}, fe = ["src", "alt"], ve = { class: "catalog-card__content" }, pe = { class: "catalog-card__title" }, ye = {
  key: 0,
  class: "catalog-card__code"
}, be = {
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
  setup(r, { emit: d }) {
    const w = r, $ = d, B = p(!1), C = p(!1), e = F(() => w.selected ? {
      "--btn-color": void 0,
      "--btn-bg": void 0,
      "--btn-hover-bg": void 0
    } : {
      "--btn-color": w.buttonTextColor,
      "--btn-bg": w.buttonColor,
      "--btn-hover-bg": I(w.buttonColor, -8)
    });
    function I(m, f) {
      const L = m.replace("#", ""), h = parseInt(L, 16), k = Math.round(2.55 * f), P = (h >> 16) + k, s = (h >> 8 & 255) + k, l = (h & 255) + k;
      return `#${(16777216 + (P < 255 ? P < 1 ? 0 : P : 255) * 65536 + (s < 255 ? s < 1 ? 0 : s : 255) * 256 + (l < 255 ? l < 1 ? 0 : l : 255)).toString(16).slice(1)}`;
    }
    function g() {
      w.disabled || $("click");
    }
    function S() {
      w.disabled || $("select");
    }
    return (m, f) => (c(), i("div", {
      class: O(["catalog-card", {
        "catalog-card--selected": r.selected,
        "catalog-card--disabled": r.disabled,
        "catalog-card--list": r.displayMode === "list"
      }]),
      role: "button",
      tabindex: "0",
      onClick: g,
      onKeydown: [
        N(g, ["enter"]),
        N(Q(g, ["prevent"]), ["space"])
      ]
    }, [
      r.showImage && r.imageUrl && !B.value ? (c(), i("div", me, [
        x(m.$slots, "image", {}, () => [
          f[2] || (f[2] = b("div", { class: "catalog-card__image-placeholder" }, null, -1)),
          b("img", {
            class: O(["catalog-card__image", { "catalog-card__image--loaded": C.value }]),
            src: r.imageUrl,
            alt: r.title,
            loading: "lazy",
            onLoad: f[0] || (f[0] = (L) => C.value = !0),
            onError: f[1] || (f[1] = (L) => B.value = !0)
          }, null, 42, fe)
        ], !0)
      ])) : _("", !0),
      b("div", ve, [
        x(m.$slots, "content", {}, () => [
          b("h3", pe, y(r.title), 1),
          r.code ? (c(), i("p", ye, y(r.code), 1)) : _("", !0),
          r.description ? (c(), i("p", be, y(r.description), 1)) : _("", !0)
        ], !0),
        m.$slots.badges ? (c(), i("div", he, [
          x(m.$slots, "badges", {}, void 0, !0)
        ])) : _("", !0)
      ]),
      b("div", _e, [
        x(m.$slots, "footer", {}, () => [
          b("div", Ce, [
            x(m.$slots, "meta", {}, void 0, !0)
          ]),
          b("div", ke, [
            x(m.$slots, "actions", {}, () => [
              b("button", {
                type: "button",
                class: O(["c-btn c-btn--sm", { "c-btn--delete": r.selected }]),
                style: ne(e.value),
                disabled: r.disabled,
                onClick: Q(S, ["stop"])
              }, y(r.actionLabel || o(n)("stockFilter.select")), 15, we)
            ], !0)
          ])
        ], !0)
      ])
    ], 42, ge));
  }
}), Se = /* @__PURE__ */ H($e, [["__scopeId", "data-v-3ad7324f"]]);
function Pe(r) {
  const {
    config: d,
    endpoint: w,
    transformItem: $ = (a) => a,
    getItemId: B = (a) => a._id || a.id
  } = r, C = p([]), e = p(null), I = p([]), g = p(null), S = p(""), m = p("name"), f = p("asc"), L = p("grid"), h = p(1), k = p(1), P = p(0), s = p(!1), l = p(null);
  let t = null;
  function U(a) {
    if (!d.value) return "";
    const { apiUrl: u, orgSlug: v, isCustomDomain: E } = d.value;
    return E ? `${u}ecommerce/${a}` : `${u}ecommerce/${v}/${a}`;
  }
  async function T() {
    if (d.value) {
      s.value = !0, l.value = null;
      try {
        const a = new URL(U(w));
        a.searchParams.set("page", String(h.value)), a.searchParams.set("limit", String(d.value.itemsPerPage || 20)), a.searchParams.set("sortBy", m.value), a.searchParams.set("sortOrder", f.value), S.value.trim() && a.searchParams.set("search", S.value.trim()), g.value && a.searchParams.set("category", g.value);
        const u = await fetch(a.toString(), {
          credentials: "include"
        });
        if (!u.ok)
          throw new Error(`Server returned ${u.status}`);
        const v = await u.json();
        C.value = (v.data?.items || v.items || []).map($), k.value = v.data?.pagination?.totalPages || v.pagination?.totalPages || 1, P.value = v.data?.pagination?.total || v.pagination?.total || 0;
      } catch (a) {
        console.error("[useCatalogBrowser] Fetch error:", a), l.value = a.message || "Failed to fetch items", C.value = [], k.value = 1, P.value = 0;
      } finally {
        s.value = !1;
      }
    }
  }
  async function M() {
    if (d.value)
      try {
        const a = U("product-categories"), u = await fetch(a, {
          credentials: "include"
        });
        if (!u.ok)
          throw new Error(`Server returned ${u.status}`);
        const v = await u.json();
        I.value = v.data || v || [];
      } catch (a) {
        console.error("[useCatalogBrowser] Categories fetch error:", a), I.value = [];
      }
  }
  async function q(a) {
    if (!d.value) return null;
    try {
      const u = U(`${w}/${a}`), v = await fetch(u, {
        credentials: "include"
      });
      if (!v.ok) {
        if (v.status === 404) return null;
        throw new Error(`Server returned ${v.status}`);
      }
      const E = await v.json();
      return $(E.data || E);
    } catch (u) {
      return console.error("[useCatalogBrowser] Fetch by slug error:", u), null;
    }
  }
  function V() {
    C.value = [], s.value = !0, t && clearTimeout(t), t = setTimeout(() => {
      T();
    }, d.value?.debounceMs || 300);
  }
  function J(a) {
    e.value = a;
  }
  function W(a) {
    return e.value ? B(a) === B(e.value) : !1;
  }
  function X(a) {
    g.value = a, h.value = 1, V();
  }
  function Y(a) {
    S.value = a, h.value = 1, V();
  }
  function Z(a, u) {
    m.value = a, u ? f.value = u : f.value = f.value === "asc" ? "desc" : "asc", h.value = 1, T();
  }
  function ee(a) {
    a >= 1 && a <= k.value && (h.value = a, C.value = [], s.value = !0, T());
  }
  function te() {
    S.value = "", g.value = null, h.value = 1, T();
  }
  async function z() {
    await Promise.all([
      M(),
      T()
    ]);
  }
  j(() => d.value, (a) => {
    a && z();
  }, { immediate: !0 });
  const ae = F(() => C.value.length > 0), oe = F(() => I.value.length > 0), se = F(() => !s.value && C.value.length === 0), re = F(() => g.value && I.value.find((u) => u._id === g.value)?.name || null);
  return {
    // State
    items: C,
    selectedItem: e,
    categories: I,
    activeCategory: g,
    searchQuery: S,
    sortBy: m,
    sortOrder: f,
    displayMode: L,
    currentPage: h,
    totalPages: k,
    totalItems: P,
    isLoading: s,
    error: l,
    // Computed
    hasItems: ae,
    hasCategories: oe,
    isEmpty: se,
    activeCategoryName: re,
    // Methods
    fetchItems: T,
    fetchCategories: M,
    fetchItemBySlug: q,
    selectItem: J,
    isSelected: W,
    setCategory: X,
    updateSearch: Y,
    updateSort: Z,
    goToPage: ee,
    clearFilters: te,
    initialize: z
  };
}
function Ie(r) {
  return Pe({
    config: r,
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
}, Ve = {
  key: 5,
  class: "catalogue-pagination"
}, ze = ["disabled"], Ne = { class: "catalogue-pagination__info" }, Qe = ["disabled"], Ae = /* @__PURE__ */ G({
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
  setup(r, { expose: d, emit: w }) {
    const $ = r, B = w, C = F(() => $.config), e = Ie(C), I = [
      { value: "displayOrder", label: n("ecommerce.products.sort_featured") },
      { value: "name", label: n("ecommerce.products.sort_name") },
      { value: "cost", label: n("stockFilter.price") },
      { value: "createdAt", label: n("ecommerce.products.sort_newest") }
    ], g = p(e.searchQuery.value);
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
    }), f = {
      formula: n("ecommerce.products.type_formula"),
      simple: n("ecommerce.products.type_simple"),
      bundle: n("ecommerce.products.type_bundle")
    };
    function L(s) {
      return s._id || "";
    }
    function h(s) {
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
    return j(() => [$.config, $.initialProductId], async ([s, l]) => {
      if (P || !s || !l) return;
      P = !0;
      const t = await e.fetchItemBySlug(l);
      t && k(t);
    }, { immediate: !0 }), d({
      browser: e,
      refresh: e.fetchItems,
      selectProduct: e.selectItem,
      selectedProduct: e.selectedItem
    }), (s, l) => (c(), i("section", {
      class: "product-browser smartcut-content",
      "aria-label": o(n)("ecommerce.products.catalogue_aria")
    }, [
      r.showSearch || r.showSort ? (c(), i("div", Fe, [
        r.showSearch ? (c(), D(ie, {
          key: 0,
          modelValue: g.value,
          "onUpdate:modelValue": l[0] || (l[0] = (t) => g.value = t),
          placeholder: o(n)("ecommerce.products.search_placeholder")
        }, null, 8, ["modelValue", "placeholder"])) : _("", !0),
        r.showSort ? (c(), D(de, {
          key: 1,
          "sort-by": S.value,
          "onUpdate:sortBy": l[1] || (l[1] = (t) => S.value = t),
          "sort-order": m.value,
          "onUpdate:sortOrder": l[2] || (l[2] = (t) => m.value = t),
          options: I
        }, null, 8, ["sort-by", "sort-order"])) : _("", !0)
      ])) : _("", !0),
      r.showCategories && o(e).hasCategories.value ? (c(), i("div", Le, [
        b("span", Ue, y(o(n)("general.category")) + ":", 1),
        b("button", {
          type: "button",
          class: O(["catalogue-chip", { "catalogue-chip--active": !o(e).activeCategory.value }]),
          onClick: l[3] || (l[3] = (t) => o(e).setCategory(null))
        }, y(o(n)("stockFilter.all")), 3),
        (c(!0), i(A, null, R(o(e).categories.value, (t) => (c(), i("button", {
          key: t._id,
          type: "button",
          class: O(["catalogue-chip", { "catalogue-chip--active": o(e).activeCategory.value === t._id }]),
          onClick: (U) => o(e).setCategory(t._id || null)
        }, y(t.name), 11, Te))), 128))
      ])) : _("", !0),
      o(e).isLoading.value ? (c(), i("div", xe, [
        ue(ce, {
          size: "medium",
          label: o(n)("ecommerce.products.loading")
        }, null, 8, ["label"])
      ])) : o(e).isEmpty.value ? (c(), i("div", Oe, [
        b("p", null, y(o(n)("ecommerce.products.none_found")), 1),
        o(e).searchQuery.value || o(e).activeCategory.value ? (c(), i("button", {
          key: 0,
          type: "button",
          class: "c-btn c-btn--sm",
          onClick: l[4] || (l[4] = (t) => o(e).clearFilters())
        }, y(o(n)("stockFilter.clear_filters")), 1)) : _("", !0)
      ])) : (c(), i("div", Ee, [
        (c(!0), i(A, null, R(o(e).items.value, (t) => (c(), D(Se, {
          key: L(t),
          title: t.name,
          description: t.shortDescription || t.description,
          "image-url": t.imageUrl,
          selected: o(e).isSelected(t),
          "display-mode": "grid",
          "action-label": o(e).isSelected(t) ? o(n)("ecommerce.products.selected") : o(n)("ecommerce.products.configure"),
          "button-color": r.buttonColor,
          "button-text-color": r.buttonTextColor,
          onClick: (U) => k(t),
          onSelect: (U) => k(t)
        }, {
          badges: K(() => [
            b("span", {
              class: O(["catalog-badge", `catalog-badge--${t.type}`])
            }, y(f[t.type] || t.type), 3),
            t.featured ? (c(), i("span", je, y(o(n)("ecommerce.products.featured")), 1)) : _("", !0),
            t.category && typeof t.category == "object" ? (c(), i("span", De, y(t.category.name), 1)) : _("", !0)
          ]),
          meta: K(() => [
            t.type === "simple" && t.simpleConfig?.price ? (c(), i("span", Me, y(h(t.simpleConfig.price)), 1)) : _("", !0)
          ]),
          _: 2
        }, 1032, ["title", "description", "image-url", "selected", "action-label", "button-color", "button-text-color", "onClick", "onSelect"]))), 128))
      ])),
      o(e).totalPages.value > 1 ? (c(), i("div", Ve, [
        b("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: o(e).currentPage.value <= 1,
          onClick: l[5] || (l[5] = (t) => o(e).goToPage(o(e).currentPage.value - 1))
        }, y(o(n)("pagination.previous")), 9, ze),
        b("span", Ne, y(o(le)("ecommerce.products.page_of", { page: o(e).currentPage.value, pages: o(e).totalPages.value })), 1),
        b("button", {
          type: "button",
          class: "catalogue-pagination__btn",
          disabled: o(e).currentPage.value >= o(e).totalPages.value,
          onClick: l[6] || (l[6] = (t) => o(e).goToPage(o(e).currentPage.value + 1))
        }, y(o(n)("pagination.next")), 9, Qe)
      ])) : _("", !0)
    ], 8, Be));
  }
}), Je = /* @__PURE__ */ H(Ae, [["__scopeId", "data-v-ab061cda"]]);
export {
  Je as default
};
