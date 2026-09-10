import { l as ue, a as w } from "./NestingShape-DaCRF7Yh.js";
import { t as h } from "./i18n-CfU4hyQn.js";
import { E as z, I as A, L as fe, t as pe } from "./EcommerceCalculator-D2h2EWJk.js";
import { j as ve, k as me, o as r, c as l, d as c, t as p, u as v, b as k, F as H, e as W, m, f as ge, i as be, C as Y, D as he, x as s, s as S } from "./vendor-vue-DgWtLhNd.js";
import { _ as ke } from "./Launch-7xpxi1jD.js";
const xe = { class: "catalogue-banding-extra" }, ye = { class: "cbe-header" }, Se = {
  key: 0,
  class: "cbe-sku-badge"
}, Pe = {
  key: 0,
  class: "cbe-perside"
}, Le = { class: "extras-location-label side-label" }, Ce = {
  key: 0,
  class: "price"
}, Ie = {
  key: 1,
  class: "cbe-cols"
}, we = { class: "cbe-col cbe-col--picker" }, Ne = { class: "cbe-col cbe-col--sides" }, Fe = { class: "c-field-action extras-field-group" }, $e = ["for"], Be = { class: "c-field-action extras-field-group" }, qe = ["for"], Te = {
  key: 0,
  class: "price"
}, Ue = {
  key: 0,
  class: "cbe-sides-hint"
}, Re = /* @__PURE__ */ ve({
  __name: "CatalogueBandingExtra",
  props: {
    shape: {},
    shapeIndex: {},
    extraType: { default: "banding" },
    catalogueKey: { default: "" },
    extraId: { default: "" },
    extraName: { default: "" },
    locations: { default: () => ["side.l1", "side.l2", "side.w1", "side.w2"] },
    pricePerLength: { default: void 0 },
    pricing: { default: () => ({}) },
    priceLabel: { default: "" },
    formatPrice: { type: Function, default: void 0 },
    maxGap: { default: void 0 },
    perSide: { type: Boolean, default: !1 },
    orientationModel: { default: 0 },
    debug: { type: Boolean, default: !1 }
  },
  setup(n) {
    const J = Y(() => import("./ObjectViewer-Bb35l8LH.js")), N = Y({
      loader: () => import("./CatalogueBandingPicker-F0kg_CNg.js"),
      loadingComponent: () => he(fe, { size: "small", label: h("ecommerce.levelsPicker.loading_decor_picker") }),
      delay: 200
    }), i = n, F = s(() => {
      const e = (u().material || "").trim();
      return i.debug && console.log("[CatalogueBandingExtra] stockName resolved", {
        shapeIndex: i.shapeIndex,
        catalogueKey: i.catalogueKey,
        resolved: e
      }), e;
    }), $ = s(() => String(u().stock?.code || "").trim()), B = s(() => {
      const e = u();
      return String(e.stock?.material || e.material || "").trim();
    }), q = s(() => {
      const e = u().color;
      return typeof e == "string" ? e.trim() : e && typeof e == "object" && typeof e.name == "string" ? e.name.trim() : "";
    }), T = s(() => {
      const e = u().t;
      if (typeof e == "number" && Number.isFinite(e)) return e;
      if (typeof e == "string") {
        const t = e.split(",").map((a) => Number(a.trim())).filter((a) => Number.isFinite(a));
        if (t.length > 0) return Math.max(...t);
      }
    }), d = s(() => i.locations && i.locations.length > 0 ? i.locations : ["side.l1", "side.l2", "side.w1", "side.w2"]), u = () => i.shape, Q = s(() => pe(i.extraType)), U = s(() => i.extraType === "banding"), P = S({}), o = S(null), X = s(() => ie()), x = s(() => {
      const e = o.value;
      if (e) {
        const t = i.pricing?.[e];
        if (typeof t == "number" && Number.isFinite(t)) return t;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    }), Z = s(() => i.pricing ? Object.keys(i.pricing).length : 0), _ = s(() => !!o.value && !!i.pricing && Object.prototype.hasOwnProperty.call(i.pricing, o.value)), ee = s(() => {
      const e = o.value;
      if (!e || !i.pricing) return;
      const t = i.pricing[e];
      return typeof t == "number" ? t : void 0;
    }), te = s(() => {
      const e = [];
      return x.value === void 0 && e.push("effectivePrice is undefined"), o.value || e.push("resolvedCode is null"), M.value <= 0 && e.push("totalSideLength is 0"), e.length === 0 ? "YES — block should render" : `NO — ${e.join("; ")}`;
    });
    function R(e) {
      return e.startsWith("face.") ? "faces" : "sides";
    }
    function E(e) {
      return e.replace(/^(face|side)\./, "");
    }
    function ae() {
      const e = u(), t = e.extras ?? (e.extras = {}), a = t[i.extraType] ?? (t[i.extraType] = {}), f = a.faces ?? (a.faces = {}), de = a.sides ?? (a.sides = {});
      return { faces: f, sides: de };
    }
    function L(e) {
      return u().extras?.[i.extraType]?.[R(e)]?.[E(e)];
    }
    function C(e, t) {
      const a = ae();
      a[R(e)][E(e)] = t;
    }
    function ie() {
      for (const e of d.value) {
        const t = L(e);
        if (typeof t == "string" && t) return t;
      }
      return "";
    }
    function g(e) {
      const t = L(e);
      return !!t && t !== !1 && t !== "";
    }
    function V(e) {
      const t = u(), a = Number(t.w) > Number(t.l);
      return h(ue(e, i.orientationModel, a));
    }
    function I(e) {
      return w(i.shape, e).unit;
    }
    function K(e) {
      return i.priceLabel || `/${I(e)}`;
    }
    const M = s(() => {
      let e = 0;
      for (const t of d.value)
        g(t) && (e += w(i.shape, t).quantity || 0);
      return e;
    });
    function ne(e) {
      P.value = { ...e };
    }
    function oe(e) {
      o.value = e;
      for (const t of d.value)
        g(t) && C(t, e || "");
    }
    function j(e, t) {
      C(e, t && o.value ? o.value : !1);
    }
    function O(e) {
      return w(i.shape, e).quantity;
    }
    const se = s(() => !o.value || d.value.length === 0 ? !1 : d.value.every((e) => g(e)));
    function re(e) {
      if (o.value)
        for (const t of d.value) j(t, e);
    }
    const y = S({}), b = S({});
    function D(e) {
      const t = L(e);
      return typeof t == "string" && t ? t : "";
    }
    function le(e, t) {
      y.value = { ...y.value, [e]: { ...t } };
    }
    function ce(e, t) {
      b.value = { ...b.value, [e]: t }, C(e, t || !1);
    }
    function G(e) {
      const t = b.value[e] || D(e);
      if (t) {
        const a = i.pricing?.[t];
        if (typeof a == "number" && Number.isFinite(a)) return a;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    }
    return me(() => i.shape, () => {
      P.value = {}, o.value = null, y.value = {}, b.value = {};
    }), (e, t) => (r(), l("div", xe, [
      c("div", ye, [
        c("h6", null, p(n.extraName || Q.value), 1),
        o.value ? (r(), l("span", Se, p(v(h)("ecommerce.extras.sku")) + " " + p(o.value), 1)) : k("", !0)
      ]),
      n.perSide ? (r(), l("div", Pe, [
        (r(!0), l(H, null, W(d.value, (a) => (r(), l("div", {
          key: a,
          class: "cbe-perside-row"
        }, [
          c("label", Le, p(V(a)), 1),
          m(v(N), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": U.value,
            "stock-name": F.value,
            "stock-code": $.value,
            "stock-material": B.value,
            "stock-color": q.value,
            "stock-thickness": T.value,
            "max-gap": n.maxGap,
            "model-value": y.value[a] || {},
            "initial-code": D(a),
            id: `cbe-picker-${n.shapeIndex}-${a}`,
            "part-index": n.shapeIndex,
            scope: `${n.shapeIndex}-${a.replace(/^(face|side)\./, "")}`,
            debug: n.debug,
            "onUpdate:modelValue": (f) => le(a, f),
            "onUpdate:resolvedCode": (f) => ce(a, f)
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug", "onUpdate:modelValue", "onUpdate:resolvedCode"]),
          b.value[a] && G(a) !== void 0 ? (r(), l("div", Ce, [
            m(z, {
              "price-per-unit": G(a),
              quantity: O(a),
              "quantity-unit": I(a),
              "price-label": K(a),
              "format-price": n.formatPrice
            }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
          ])) : k("", !0)
        ]))), 128))
      ])) : (r(), l("div", Ie, [
        c("div", we, [
          m(v(N), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": U.value,
            "stock-name": F.value,
            "stock-code": $.value,
            "stock-material": B.value,
            "stock-color": q.value,
            "stock-thickness": T.value,
            "max-gap": n.maxGap,
            "model-value": P.value,
            "initial-code": X.value,
            id: `cbe-picker-${n.shapeIndex}`,
            "part-index": n.shapeIndex,
            scope: n.shapeIndex,
            debug: n.debug,
            "onUpdate:modelValue": ne,
            "onUpdate:resolvedCode": oe
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug"])
        ]),
        c("div", Ne, [
          c("div", {
            class: ge(["cbe-side-grid", { "is-disabled": !o.value }])
          }, [
            c("div", Fe, [
              c("label", {
                class: "extras-location-label group-label",
                for: `cbe-all-${n.shapeIndex}`
              }, p(v(h)("stockFilter.all")), 9, $e),
              m(A, {
                id: `cbe-all-${n.shapeIndex}`,
                type: "checkbox",
                "enable-label": !1,
                value: se.value,
                disabled: !o.value,
                "onUpdate:value": t[0] || (t[0] = (a) => re(!!a))
              }, null, 8, ["id", "value", "disabled"])
            ]),
            (r(!0), l(H, null, W(d.value, (a) => (r(), l("div", {
              key: a,
              class: "cbe-side-row"
            }, [
              c("div", Be, [
                c("label", {
                  class: "extras-location-label side-label",
                  for: `cbe-${a}-${n.shapeIndex}`
                }, p(V(a)), 9, qe),
                m(A, {
                  id: `cbe-${a}-${n.shapeIndex}`,
                  type: "checkbox",
                  "enable-label": !1,
                  value: g(a),
                  disabled: !o.value,
                  "onUpdate:value": (f) => j(a, !!f)
                }, null, 8, ["id", "value", "disabled", "onUpdate:value"])
              ]),
              g(a) && x.value !== void 0 ? (r(), l("div", Te, [
                m(z, {
                  "price-per-unit": x.value,
                  quantity: O(a),
                  "quantity-unit": I(a),
                  "price-label": K(a),
                  "format-price": n.formatPrice
                }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
              ])) : k("", !0)
            ]))), 128))
          ], 2),
          o.value ? k("", !0) : (r(), l("p", Ue, p(v(h)("ecommerce.levelsPicker.sides_hint")), 1))
        ])
      ])),
      n.debug ? (r(), be(v(J), {
        key: 2,
        title: "catalogue picker — pricing debug",
        data: [{
          resolvedCode: o.value,
          totalSideLengthMetres: M.value,
          pricePerLengthFallback: n.pricePerLength,
          pricingKeyCount: Z.value,
          pricingHasResolvedSku: _.value,
          priceForResolvedSku: ee.value,
          effectivePrice: x.value,
          priceBlockReady: te.value
        }],
        paths: ["cbe"],
        root: !1
      }, null, 8, ["data"])) : k("", !0)
    ]));
  }
}), Oe = /* @__PURE__ */ ke(Re, [["__scopeId", "data-v-09df1817"]]);
export {
  Oe as default
};
