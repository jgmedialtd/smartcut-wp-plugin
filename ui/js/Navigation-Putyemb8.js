/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { j as M, r as O, u as e, o as n, c as u, d as $, f as D, m as P, h as I, t as d, b as p, x as S, U as te, s as x, F as z, e as A, i as F, n as J, H as ae, p as B, M as j, J as le, N as ne, C as H, L as se, w as oe } from "./vendor-vue-B_Fef1hD.js";
import { t as m } from "./i18n-CDHONd0V.js";
import { B as ie, C as re, _ as ce, b as ue, D as me, G as de, H as fe, J as ve } from "./EcommerceCalculator-Dvk75DjR.js";
import { a3 as K, a4 as ye } from "./NestingShape-Da-5_7HD.js";
import { Icon as T } from "./index-DNKN5YaK.js";
import { l as ge } from "./i18n-Zhn6kJ6i.js";
import { _ as R } from "./Launch-C-ays9Su.js";
const ke = {
  key: 0,
  class: "menu pagination"
}, pe = { class: "c-btn-group" }, he = { class: "pagination-info font-sm" }, be = /* @__PURE__ */ M({
  __name: "Pagination",
  props: {
    arrayKey: {},
    disabled: { type: Boolean, default: !1 },
    maxPage: { default: 0 },
    itemsPerPage: { default: 20 }
  },
  setup(t) {
    const s = t, { currentPage: l, totalPages: f, goToPage: v } = ie(s.arrayKey, s.itemsPerPage), y = () => {
      s.disabled || l.value === 1 || v(1);
    }, C = () => {
      s.disabled || l.value === 1 || v(l.value - 1);
    }, o = () => {
      s.disabled || l.value >= f.value || s.maxPage > 0 && l.value >= s.maxPage || v(l.value + 1);
    }, h = () => {
      if (s.disabled || l.value >= f.value || s.maxPage > 0 && l.value >= s.maxPage) return;
      const w = s.maxPage > 0 ? Math.min(s.maxPage, f.value) : f.value;
      v(w);
    };
    return (w, b) => {
      const a = O("Icon");
      return e(f) > 1 ? (n(), u("div", ke, [
        $("div", pe, [
          $("button", {
            type: "button",
            class: D(["c-btn first", { disabled: t.disabled || e(l) === 1 }]),
            onClick: y
          }, [
            P(a, { icon: ["fass", "chevrons-left"] }),
            I(d(e(m)("pagination.first")), 1)
          ], 2),
          $("button", {
            type: "button",
            class: D(["c-btn prev", { disabled: t.disabled || e(l) === 1 }]),
            onClick: C
          }, [
            P(a, { icon: ["fass", "chevron-left"] }),
            I(d(e(m)("pagination.previous")), 1)
          ], 2),
          $("button", {
            type: "button",
            class: D(["c-btn next", { disabled: t.disabled || e(l) >= e(f) || t.maxPage > 0 && e(l) >= t.maxPage }]),
            onClick: o
          }, [
            I(d(e(m)("pagination.next")), 1),
            P(a, { icon: ["fass", "chevron-right"] })
          ], 2),
          $("button", {
            type: "button",
            class: D(["c-btn last", { disabled: t.disabled || e(l) >= e(f) || t.maxPage > 0 && e(l) >= t.maxPage }]),
            onClick: h
          }, [
            I(d(e(m)("pagination.last")), 1),
            P(a, { icon: ["fass", "chevrons-right"] })
          ], 2)
        ]),
        $("div", he, d(e(m)("pagination.page")) + " " + d(e(l)) + " / " + d(e(f)), 1)
      ])) : p("", !0);
    };
  }
});
function _e(t) {
  const s = x({
    key: null,
    function: null,
    sortingKey: null,
    definition: null
  }), l = x("asc"), f = x(!1), v = (o, h) => o == null && h == null ? 0 : o == null ? 1 : h == null ? -1 : typeof o == "string" && typeof h == "string" ? o.localeCompare(h) : typeof o == "number" && typeof h == "number" ? o - h : String(o).localeCompare(String(h)), y = (o) => typeof o == "function" ? (s.value = { ...s.value, function: o, key: null, sortingKey: null }, o) : typeof o == "string" && o in K ? (s.value = { ...s.value, sortingKey: o, key: null, function: null }, K[o]) : Array.isArray(o) ? (s.value = { ...s.value, definition: o, key: null, function: null, sortingKey: null }, ye(o)) : (s.value = { ...s.value, key: o, function: null, sortingKey: null }, (h, w) => {
    const b = h[o], a = w[o];
    return v(b, a);
  });
  return {
    sort: (o) => {
      const h = typeof o == "function" && o === s.value.function || typeof o == "string" && o in K && o === s.value.sortingKey || Array.isArray(o) && JSON.stringify(o) === JSON.stringify(s.value.definition) || o === s.value.key;
      f.value ? h ? l.value = l.value === "asc" ? "desc" : "asc" : l.value = "desc" : (l.value = "desc", f.value = !0);
      const w = y(o);
      t.value.sort((b, a) => {
        const i = w(b, a);
        return l.value === "desc" ? -i : i;
      }), te(t);
    },
    key: S(() => s.value.key),
    direction: S(() => l.value),
    sortingKey: S(() => s.value.sortingKey),
    sortFn: S(() => s.value.function),
    definition: S(() => s.value.definition)
  };
}
const we = (t) => ![
  "AA",
  "AD",
  // Area Ascending/Descending
  "AAID",
  "ADID",
  // Area with ID
  "ID",
  "IDDesc",
  // ID Ascending/Descending
  "WDLD",
  "WALA",
  // Width/Length combinations
  "LDWD",
  "LAWA",
  // Length/Width combinations
  "WD",
  "LD"
  // Single dimension sorts
].includes(t), $e = { class: "label" }, Se = { class: "c-btn-group" }, Ce = ["onClick"], Pe = ["onClick"], xe = ["onClick"], De = /* @__PURE__ */ M({
  __name: "Sorting",
  props: {
    list: {},
    disabled: { type: Boolean, default: !1 },
    sortFunctions: { default: () => [] },
    sortKeys: { default: () => [] },
    objectKeys: { default: () => [] },
    label: { default: "" }
  },
  setup(t) {
    const s = t, { sort: l, key: f, direction: v, sortingKey: y, sortFn: C } = _e(s.list), o = (b) => b.replace(/([A-Z])/g, " $1").replace(/^./, (a) => a.toUpperCase()).trim(), h = (b) => b.replace(/([A-Z])/g, " $1").replace(/^./, (a) => a.toUpperCase()).trim(), w = (b) => {
      s.disabled || l(b);
    };
    return (b, a) => {
      const i = O("Icon");
      return n(), u("div", {
        class: D(["menu sorting", { disabled: t.disabled }])
      }, [
        $("div", $e, d(s.label), 1),
        $("div", Se, [
          (n(!0), u(z, null, A(t.sortKeys, (r) => (n(), u("button", {
            type: "button",
            key: r.key,
            class: D(["c-btn", {
              selected: e(y) === r.key
            }]),
            onClick: (g) => w(r.key)
          }, [
            e(y) === r.key && e(we)(r.key) ? (n(), F(i, {
              key: 0,
              icon: ["fass", e(v) === "asc" ? "chevron-up" : "chevron-down"]
            }, null, 8, ["icon"])) : p("", !0),
            I(" " + d(r.label || o(r.key)), 1)
          ], 10, Ce))), 128)),
          (n(!0), u(z, null, A(t.objectKeys, (r) => (n(), u("button", {
            type: "button",
            key: r.key,
            class: D(["c-btn", {
              selected: e(f) === r.key
            }]),
            onClick: (g) => w(r.key)
          }, [
            e(f) === r.key ? (n(), F(i, {
              key: 0,
              icon: ["fass", e(v) === "asc" ? "chevron-up" : "chevron-down"]
            }, null, 8, ["icon"])) : p("", !0),
            I(" " + d(r.label || h(r.key)), 1)
          ], 10, Pe))), 128)),
          (n(!0), u(z, null, A(t.sortFunctions, (r, g) => (n(), u("button", {
            type: "button",
            key: g,
            class: D(["c-btn", {
              selected: e(C) === r.function
            }]),
            onClick: (N) => w(r.function)
          }, [
            e(C) === r.function ? (n(), F(i, {
              key: 0,
              icon: ["fass", e(v) === "asc" ? "chevron-up" : "chevron-down"]
            }, null, 8, ["icon"])) : p("", !0),
            I(" " + d(r.label || `${t.label} ${g + 1}`), 1)
          ], 10, xe))), 128))
        ])
      ], 2);
    };
  }
}), Ie = ["title"], Fe = /* @__PURE__ */ M({
  __name: "MaterialSwatch",
  props: {
    color: {},
    title: {}
  },
  setup(t) {
    return (s, l) => t.color ? (n(), u("span", {
      key: 0,
      class: "material-swatch",
      style: J({ background: t.color }),
      title: t.title,
      "aria-hidden": "true"
    }, null, 12, Ie)) : p("", !0);
  }
}), L = /* @__PURE__ */ R(Fe, [["__scopeId", "data-v-1d5756dd"]]), ze = { class: "material-summary__name" }, Ae = {
  key: 0,
  class: "material-summary__thicknesses"
}, Me = ["title"], Le = ["title"], Ke = ["title"], Te = ["title"], Be = ["title"], Re = ["title"], Ne = /* @__PURE__ */ M({
  __name: "MaterialSummary",
  props: {
    material: {},
    show: { default: () => ["thicknesses", "cost", "cutting", "grain"] },
    clickable: { type: Boolean, default: !1 },
    wrap: { type: Boolean, default: !1 },
    title: { default: void 0 },
    index: { default: 0 }
  },
  emits: ["select"],
  setup(t, { emit: s }) {
    const l = t, f = s, v = (b) => l.show.includes(b), y = () => {
      l.clickable && f("select");
    }, C = S(() => l.material.grain === "l" ? m("fields.grain.length") : l.material.grain === "w" ? m("fields.grain.width") : ""), o = S(() => l.material.grain === "l" ? "grain-h" : l.material.grain === "w" ? "grain-v" : ""), h = (b) => b.toLocaleString(void 0, { maximumFractionDigits: 2 }), w = S(() => l.material.cost == null ? "" : `${h(l.material.cost)} ${m("materials.per_stock")}`);
    return (b, a) => (n(), F(ae(t.clickable ? "button" : "span"), {
      type: t.clickable ? "button" : void 0,
      class: D(["material-summary", { "material-summary--clickable": t.clickable, "material-summary--wrap": t.wrap }]),
      title: t.title ?? t.material.name,
      onClick: y
    }, {
      default: B(() => [
        P(L, {
          color: t.material.colorHex
        }, null, 8, ["color"]),
        j(b.$slots, "name", {}, () => [
          $("span", ze, d(t.material.name || e(m)("woodwork.material")), 1)
        ], !0),
        v("thicknesses") ? (n(), u("span", Ae, [
          (n(!0), u(z, null, A(t.material.thicknesses, (i) => (n(), u("span", {
            key: i,
            class: "c-loz c-loz--sm"
          }, d(i), 1))), 128)),
          t.material.thicknesses.length ? p("", !0) : (n(), u("span", {
            key: 0,
            class: "c-loz c-loz--sm c-loz--warning material-summary__no-thickness",
            title: e(m)("errors.validation.business.no_thickness")
          }, d(e(ge)(e(m)("fields.t"))) + "?", 9, Me))
        ])) : p("", !0),
        v("cost") && w.value ? (n(), u("span", {
          key: 1,
          class: "c-loz c-loz--sm material-summary__cost",
          title: e(m)("materials.cost_hint")
        }, d(w.value), 9, Le)) : p("", !0),
        v("cutting") ? (n(), u(z, { key: 2 }, [
          t.material.hasOwnSaw && t.material.stockType ? (n(), u("span", {
            key: 0,
            class: "c-loz c-loz--sm material-summary__type",
            title: e(m)("options.material_type")
          }, d(e(m)(`options.${t.material.stockType}`)), 9, Ke)) : p("", !0),
          t.material.isNesting ? (n(), u("span", {
            key: 1,
            class: "c-loz c-loz--sm material-summary__nesting",
            title: e(m)("options.nesting")
          }, [
            P(e(T), { name: "nesting" }),
            I(" " + d(e(m)("options.nesting")), 1)
          ], 8, Te)) : p("", !0),
          t.material.hasOwnSaw ? p("", !0) : (n(), u("span", {
            key: 2,
            class: "c-loz c-loz--sm material-summary__defaults",
            title: e(m)("materials.uses_defaults_hint")
          }, [
            P(e(T), { name: "saw" }),
            I(" " + d(e(m)("materials.uses_defaults")), 1)
          ], 8, Be))
        ], 64)) : p("", !0),
        v("grain") && o.value ? (n(), u("span", {
          key: 3,
          class: "material-summary__grain",
          title: `${e(m)("fields.grain")}: ${C.value}`
        }, [
          P(e(T), { name: o.value }, null, 8, ["name"])
        ], 8, Re)) : p("", !0),
        j(b.$slots, "default", {}, void 0, !0)
      ]),
      _: 3
    }, 8, ["type", "class", "title"]));
  }
}), Y = /* @__PURE__ */ R(Ne, [["__scopeId", "data-v-477c18eb"]]), We = {
  key: 0,
  class: "material-details"
}, Ve = { class: "material-details__group-name" }, Ue = /* @__PURE__ */ M({
  __name: "MaterialDetailsDialog",
  props: {
    open: { type: Boolean },
    material: {}
  },
  emits: ["update:open"],
  setup(t, { emit: s }) {
    const l = t, f = s, { getFieldMetadata: v } = re(), y = (a) => {
      const i = v(a)?.label;
      return i ? m(i) : a;
    }, C = (a, i) => {
      if (i == null || i === "") return m("fields.grain.none");
      const r = v(a)?.options?.find((g) => g.value === i);
      return r ? m(r.label) : String(i);
    }, o = S(() => l.material?.grain === "l" ? m("fields.grain.length") : l.material?.grain === "w" ? m("fields.grain.width") : m("fields.grain.none")), h = S(() => l.material?.thicknesses.length ? ["thicknesses", "cutting"] : ["cutting"]), w = S(() => {
      const a = l.material?.cost;
      return a == null ? m("general.not_set") : `${a.toLocaleString(void 0, { maximumFractionDigits: 2 })} ${m("materials.per_stock")}`;
    }), b = S(() => {
      const a = l.material;
      if (!a) return [];
      const i = [
        { label: m("fields.color"), value: a.colorHex, swatch: a.colorHex },
        { label: m("fields.grain"), value: o.value }
      ];
      a.thicknesses.length && i.push({
        label: m("fields.availableThicknesses"),
        value: a.thicknesses.join(", ")
      }), i.push({ label: m("fields.cost"), value: w.value });
      const r = a.saw;
      if (!r) return [{ label: m("woodwork.material"), rows: i }];
      const g = [
        { label: y("stockType"), value: C("stockType", r.stockType) },
        { label: y("cutType"), value: C("cutType", r.cutType) }
      ];
      return r.cutPreference && g.push({
        label: y("cutPreference"),
        value: C("cutPreference", r.cutPreference)
      }), r.bladeWidth != null && g.push({
        label: y("bladeWidth"),
        value: String(r.bladeWidth)
      }), [
        { label: m("woodwork.material"), rows: i },
        { label: m("materials.cutting"), rows: g }
      ];
    });
    return (a, i) => (n(), F(ce, {
      open: t.open,
      size: "md-narrow",
      title: t.material?.name || e(m)("woodwork.material"),
      "onUpdate:open": i[0] || (i[0] = (r) => f("update:open", r))
    }, {
      default: B(() => [
        t.material ? (n(), u("div", We, [
          P(Y, {
            material: t.material,
            show: h.value,
            wrap: "",
            class: "material-details__summary"
          }, {
            name: B(() => [...i[1] || (i[1] = [
              $("span", null, null, -1)
            ])]),
            _: 1
          }, 8, ["material", "show"]),
          (n(!0), u(z, null, A(b.value, (r) => (n(), u("dl", {
            key: r.label,
            class: "material-details__group"
          }, [
            $("p", Ve, d(r.label), 1),
            (n(!0), u(z, null, A(r.rows, (g) => (n(), u("div", {
              key: g.label,
              class: "material-details__row"
            }, [
              $("dt", null, d(g.label), 1),
              $("dd", null, [
                g.swatch ? (n(), F(L, {
                  key: 0,
                  color: g.swatch
                }, null, 8, ["color"])) : p("", !0),
                $("span", null, d(g.value), 1)
              ])
            ]))), 128))
          ]))), 128))
        ])) : p("", !0)
      ]),
      _: 1
    }, 8, ["open", "title"]));
  }
}), je = /* @__PURE__ */ R(Ue, [["__scopeId", "data-v-6e2f9a02"]]);
function He() {
  const { materials: t, materialFor: s, inputSaw: l } = ue(), f = x(null), v = x(!1), y = (a) => {
    if (a != null)
      return s(typeof a == "string" ? { material: a } : a);
  }, C = (a) => {
    const i = y(a);
    return i ? de(i) : null;
  }, o = (a) => C(a)?.colorHex ?? null, h = (a) => {
    const i = y(a);
    return i ? me(i, l.value?.toData() ?? null) : null;
  };
  return {
    materials: t,
    selected: f,
    open: v,
    cardFor: C,
    colorFor: o,
    detailFor: h,
    show: (a) => {
      const i = h(a);
      i && (f.value = i, v.value = !0);
    },
    has: (a) => !!y(a)
  };
}
const Oe = {
  key: 1,
  class: "nav-materials",
  role: "group",
  "aria-label": "Filter stock by material"
}, Je = ["aria-pressed"], Ye = ["aria-pressed", "title", "onClick"], Ze = { class: "nav-material-name" }, Ee = { class: "nav-material-count" }, Ge = {
  key: 2,
  class: "active-stock-info"
}, qe = {
  key: 0,
  style: { color: "grey" }
}, Qe = ["onMousedown"], Xe = {
  key: 0,
  class: "stack font-sm"
}, et = ["title"], tt = { class: "name" }, ct = /* @__PURE__ */ M({
  __name: "Navigation",
  props: {
    useStack: { type: Boolean, default: !0 },
    display: { type: Boolean, default: !0 },
    flipY: { type: Boolean, default: !1 },
    showSorting: { type: Boolean, default: !0 }
  },
  emits: ["show"],
  setup(t, { emit: s }) {
    const { r: l, stackedStock: f, activeStock: v } = fe(), y = He(), { items: C } = ve("stockList"), o = H(() => import("./Diagram-Cy0oWicH.js")), h = H(() => import("./StockNavigation-2CPxYzL8.js")), w = x(null), b = x(null), a = x(null), i = t, r = x(0), g = x(null), { stop: N } = le(w, se((k) => {
      const _ = k[0], { width: c } = _.contentRect;
      c > 0 && (r.value = c);
    }, 100)), W = S(() => {
      const k = /* @__PURE__ */ new Map();
      for (const _ of f.value) {
        const c = _.material;
        c && k.set(c, (k.get(c) ?? 0) + 1);
      }
      return [...k.entries()].map(([_, c]) => ({
        name: _,
        count: c,
        color: y.colorFor(_)
      }));
    }), Z = S(() => f.value.length), E = S(() => g.value === null ? C.value : f.value.filter((k) => k.material === g.value)), G = S(() => {
      const k = v.value;
      if (!k) return "";
      const _ = [k.id];
      return k.name && _.push(k.name), k.material && _.push(k.material), _.join(" • ");
    }), q = S(() => {
      const c = Math.floor((r.value + 10) / 210);
      return Math.max(c, 1);
    }), Q = (k) => {
      const _ = k.t ? `-${k.t}` : "";
      return k.name ? `${k.id}: ${k.name.toUpperCase()}${_}` : `${k.id}${_}`;
    }, X = s, V = (k) => {
      X("show", k);
    };
    return ne(() => N()), (k, _) => i.display ? (n(), u("div", {
      key: 0,
      id: "navigation",
      ref_key: "navigationRef",
      ref: w
    }, [
      i.showSorting ? (n(), F(De, {
        key: 0,
        list: e(l).stockList,
        label: "Sort stock",
        "object-keys": [{ key: "id", label: "ID" }, { key: "l", label: "Length" }, { key: "w", label: "Width" }]
      }, null, 8, ["list"])) : p("", !0),
      W.value.length > 1 ? (n(), u("div", Oe, [
        $("button", {
          type: "button",
          class: "c-loz c-loz--sm c-loz--clickable nav-material",
          "aria-pressed": g.value === null,
          onClick: _[0] || (_[0] = (c) => g.value = null)
        }, " All (" + d(Z.value) + ") ", 9, Je),
        (n(!0), u(z, null, A(W.value, (c) => (n(), u("button", {
          key: c.name,
          type: "button",
          class: "c-loz c-loz--sm c-loz--clickable nav-material",
          "aria-pressed": g.value === c.name,
          title: c.name,
          onClick: (U) => g.value = g.value === c.name ? null : c.name
        }, [
          P(L, {
            color: c.color
          }, null, 8, ["color"]),
          $("span", Ze, d(c.name), 1),
          $("span", Ee, d(c.count), 1)
        ], 8, Ye))), 128))
      ])) : p("", !0),
      e(v) ? (n(), u("div", Ge, [
        I(d(G.value) + " ", 1),
        e(v).code ? (n(), u("div", qe, d(e(v).code), 1)) : p("", !0)
      ])) : p("", !0),
      r.value <= 900 ? (n(), F(e(h), {
        key: 3,
        ref_key: "stockNavigationRef",
        ref: b,
        "stock-list": e(f),
        embed: !1,
        "use-stack": i.useStack,
        "active-stock-id": e(l).activeStockAutoId.value,
        onShowStock: V
      }, null, 8, ["stock-list", "use-stack", "active-stock-id"])) : p("", !0),
      r.value > 900 ? (n(), u("div", {
        key: 4,
        id: "navigation-wrapper",
        style: J({ gridTemplateColumns: `repeat(${q.value}, 1fr)` })
      }, [
        (n(!0), u(z, null, A(E.value, (c, U) => (n(), u("div", {
          key: c.autoId,
          onMousedown: (ee) => V(c.autoId),
          class: D({ selected: c.autoId === e(l).activeStockAutoId.value })
        }, [
          typeof c?.stack?.number == "number" && c.stack.number > 1 ? (n(), u("div", Xe, d(c.stack.number), 1)) : p("", !0),
          P(e(o), {
            "element-id": `nav-diagram-${U}`,
            main: !1,
            "stock-auto-id": c.autoId,
            "flip-y": i.flipY
          }, null, 8, ["element-id", "stock-auto-id", "flip-y"]),
          c.material ? (n(), u("div", {
            key: 1,
            class: "nav-item-material",
            title: c.material,
            onMousedown: _[1] || (_[1] = oe(() => {
            }, ["stop"]))
          }, [
            e(y).cardFor(c) ? (n(), F(Y, {
              key: 0,
              material: e(y).cardFor(c),
              show: [],
              clickable: "",
              onSelect: (ee) => e(y).show(c)
            }, null, 8, ["material", "onSelect"])) : (n(), u(z, { key: 1 }, [
              P(L, {
                color: e(y).colorFor(c)
              }, null, 8, ["color"]),
              $("span", null, d(c.material), 1)
            ], 64))
          ], 40, et)) : p("", !0),
          $("div", tt, d(Q(c)), 1)
        ], 42, Qe))), 128))
      ], 4)) : p("", !0),
      r.value > 900 && g.value === null ? (n(), F(be, {
        key: 5,
        ref_key: "paginationRef",
        ref: a,
        "array-key": "stockList",
        "items-per-page": 10
      }, null, 512)) : p("", !0),
      P(je, {
        open: e(y).open.value,
        "onUpdate:open": _[2] || (_[2] = (c) => e(y).open.value = c),
        material: e(y).selected.value
      }, null, 8, ["open", "material"])
    ], 512)) : p("", !0);
  }
});
export {
  ct as default
};
