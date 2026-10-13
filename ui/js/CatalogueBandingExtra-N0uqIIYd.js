/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { l as pe, a as N } from "./NestingShape-CPEuq32f.js";
import { t as h } from "./i18n-PbSHxUgF.js";
import { E as H, I as W, L as me, t as ge } from "./EcommerceCalculator-8t8wG_Ew.js";
import { j as be, k as he, o as s, c, d, t as v, u as p, b as k, F as Y, e as J, m, f as ke, i as xe, C as Q, D as ye, x as r, s as P } from "./vendor-vue-D2NeXQ69.js";
import { _ as Se } from "./Launch-BVPT4LZt.js";
const Pe = { class: "catalogue-banding-extra" }, Le = { class: "cbe-header" }, Ce = {
  key: 0,
  class: "cbe-sku-badge"
}, Ie = {
  key: 0,
  class: "cbe-perside"
}, we = { class: "extras-location-label side-label" }, Ne = {
  key: 0,
  class: "price"
}, Fe = {
  key: 1,
  class: "cbe-cols"
}, $e = { class: "cbe-col cbe-col--picker" }, Be = { class: "cbe-col cbe-col--sides" }, qe = { class: "c-field-action extras-field-group" }, Te = ["for"], Ue = { class: "c-field-action extras-field-group" }, Re = ["for"], Ee = {
  key: 0,
  class: "price"
}, Ve = {
  key: 0,
  class: "cbe-sides-hint"
}, Ke = /* @__PURE__ */ be({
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
  emits: ["changed"],
  setup(n, { emit: X }) {
    const Z = Q(() => import("./ObjectViewer-CooeDF0S.js")), F = Q({
      loader: () => import("./CatalogueBandingPicker-D_3PK192.js"),
      loadingComponent: () => ye(me, { size: "small", label: h("ecommerce.levelsPicker.loading_decor_picker") }),
      delay: 200
    }), i = n, _ = X, $ = r(() => {
      const e = (u().material || "").trim();
      return i.debug && console.log("[CatalogueBandingExtra] stockName resolved", {
        shapeIndex: i.shapeIndex,
        catalogueKey: i.catalogueKey,
        resolved: e
      }), e;
    }), B = r(() => String(u().stock?.code || "").trim()), q = r(() => {
      const e = u();
      return String(e.stock?.material || e.material || "").trim();
    }), T = r(() => String(u().stock?.bandingDecor || "").trim()), U = r(() => {
      const e = u().color;
      return typeof e == "string" ? e.trim() : e && typeof e == "object" && typeof e.name == "string" ? e.name.trim() : "";
    }), R = r(() => {
      const e = u().t;
      if (typeof e == "number" && Number.isFinite(e)) return e;
      if (typeof e == "string") {
        const t = e.split(",").map((a) => Number(a.trim())).filter((a) => Number.isFinite(a));
        if (t.length > 0) return Math.max(...t);
      }
    }), f = r(() => i.locations && i.locations.length > 0 ? i.locations : ["side.l1", "side.l2", "side.w1", "side.w2"]), u = () => i.shape, ee = r(() => ge(i.extraType)), E = r(() => i.extraType === "banding"), L = P({}), o = P(null), te = r(() => se()), x = r(() => {
      const e = o.value;
      if (e) {
        const t = i.pricing?.[e];
        if (typeof t == "number" && Number.isFinite(t)) return t;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    }), ae = r(() => i.pricing ? Object.keys(i.pricing).length : 0), ie = r(() => !!o.value && !!i.pricing && Object.prototype.hasOwnProperty.call(i.pricing, o.value)), ne = r(() => {
      const e = o.value;
      if (!e || !i.pricing) return;
      const t = i.pricing[e];
      return typeof t == "number" ? t : void 0;
    }), oe = r(() => {
      const e = [];
      return x.value === void 0 && e.push("effectivePrice is undefined"), o.value || e.push("resolvedCode is null"), D.value <= 0 && e.push("totalSideLength is 0"), e.length === 0 ? "YES — block should render" : `NO — ${e.join("; ")}`;
    });
    function V(e) {
      return e.startsWith("face.") ? "faces" : "sides";
    }
    function K(e) {
      return e.replace(/^(face|side)\./, "");
    }
    function re() {
      const e = u(), t = e.extras ?? (e.extras = {}), a = t[i.extraType] ?? (t[i.extraType] = {}), l = a.faces ?? (a.faces = {}), S = a.sides ?? (a.sides = {});
      return { faces: l, sides: S };
    }
    function C(e) {
      return u().extras?.[i.extraType]?.[V(e)]?.[K(e)];
    }
    function I(e, t) {
      const l = re()[V(e)], S = K(e);
      l[S] !== t && (l[S] = t, _("changed"));
    }
    function se() {
      for (const e of f.value) {
        const t = C(e);
        if (typeof t == "string" && t) return t;
      }
      return "";
    }
    function g(e) {
      const t = C(e);
      return !!t && t !== !1 && t !== "";
    }
    function M(e) {
      const t = u(), a = Number(t.w) > Number(t.l);
      return h(pe(e, i.orientationModel, a));
    }
    function w(e) {
      return N(i.shape, e).unit;
    }
    function j(e) {
      return i.priceLabel || `/${w(e)}`;
    }
    const D = r(() => {
      let e = 0;
      for (const t of f.value)
        g(t) && (e += N(i.shape, t).quantity || 0);
      return e;
    });
    function ce(e) {
      L.value = { ...e };
    }
    function le(e) {
      o.value = e;
      for (const t of f.value)
        g(t) && I(t, e || "");
    }
    function O(e, t) {
      I(e, t && o.value ? o.value : !1);
    }
    function G(e) {
      return N(i.shape, e).quantity;
    }
    const de = r(() => !o.value || f.value.length === 0 ? !1 : f.value.every((e) => g(e)));
    function ue(e) {
      if (o.value)
        for (const t of f.value) O(t, e);
    }
    const y = P({}), b = P({});
    function z(e) {
      const t = C(e);
      return typeof t == "string" && t ? t : "";
    }
    function fe(e, t) {
      y.value = { ...y.value, [e]: { ...t } };
    }
    function ve(e, t) {
      b.value = { ...b.value, [e]: t }, I(e, t || !1);
    }
    function A(e) {
      const t = b.value[e] || z(e);
      if (t) {
        const a = i.pricing?.[t];
        if (typeof a == "number" && Number.isFinite(a)) return a;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    }
    return he(() => i.shape, () => {
      L.value = {}, o.value = null, y.value = {}, b.value = {};
    }), (e, t) => (s(), c("div", Pe, [
      d("div", Le, [
        d("h6", null, v(n.extraName || ee.value), 1),
        o.value ? (s(), c("span", Ce, v(p(h)("ecommerce.extras.sku")) + " " + v(o.value), 1)) : k("", !0)
      ]),
      n.perSide ? (s(), c("div", Ie, [
        (s(!0), c(Y, null, J(f.value, (a) => (s(), c("div", {
          key: a,
          class: "cbe-perside-row"
        }, [
          d("label", we, v(M(a)), 1),
          m(p(F), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": E.value,
            "stock-name": $.value,
            "stock-code": B.value,
            "stock-material": q.value,
            "stock-color": U.value,
            "stock-decor-override": T.value,
            "stock-thickness": R.value,
            "max-gap": n.maxGap,
            "model-value": y.value[a] || {},
            "initial-code": z(a),
            id: `cbe-picker-${n.shapeIndex}-${a}`,
            "part-index": n.shapeIndex,
            scope: `${n.shapeIndex}-${a.replace(/^(face|side)\./, "")}`,
            debug: n.debug,
            "onUpdate:modelValue": (l) => fe(a, l),
            "onUpdate:resolvedCode": (l) => ve(a, l)
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-decor-override", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug", "onUpdate:modelValue", "onUpdate:resolvedCode"]),
          b.value[a] && A(a) !== void 0 ? (s(), c("div", Ne, [
            m(H, {
              "price-per-unit": A(a),
              quantity: G(a),
              "quantity-unit": w(a),
              "price-label": j(a),
              "format-price": n.formatPrice
            }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
          ])) : k("", !0)
        ]))), 128))
      ])) : (s(), c("div", Fe, [
        d("div", $e, [
          m(p(F), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": E.value,
            "stock-name": $.value,
            "stock-code": B.value,
            "stock-material": q.value,
            "stock-color": U.value,
            "stock-decor-override": T.value,
            "stock-thickness": R.value,
            "max-gap": n.maxGap,
            "model-value": L.value,
            "initial-code": te.value,
            id: `cbe-picker-${n.shapeIndex}`,
            "part-index": n.shapeIndex,
            scope: n.shapeIndex,
            debug: n.debug,
            "onUpdate:modelValue": ce,
            "onUpdate:resolvedCode": le
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-decor-override", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug"])
        ]),
        d("div", Be, [
          d("div", {
            class: ke(["cbe-side-grid", { "is-disabled": !o.value }])
          }, [
            d("div", qe, [
              d("label", {
                class: "extras-location-label group-label",
                for: `cbe-all-${n.shapeIndex}`
              }, v(p(h)("stockFilter.all")), 9, Te),
              m(W, {
                id: `cbe-all-${n.shapeIndex}`,
                type: "checkbox",
                "enable-label": !1,
                value: de.value,
                disabled: !o.value,
                "onUpdate:value": t[0] || (t[0] = (a) => ue(!!a))
              }, null, 8, ["id", "value", "disabled"])
            ]),
            (s(!0), c(Y, null, J(f.value, (a) => (s(), c("div", {
              key: a,
              class: "cbe-side-row"
            }, [
              d("div", Ue, [
                d("label", {
                  class: "extras-location-label side-label",
                  for: `cbe-${a}-${n.shapeIndex}`
                }, v(M(a)), 9, Re),
                m(W, {
                  id: `cbe-${a}-${n.shapeIndex}`,
                  type: "checkbox",
                  "enable-label": !1,
                  value: g(a),
                  disabled: !o.value,
                  "onUpdate:value": (l) => O(a, !!l)
                }, null, 8, ["id", "value", "disabled", "onUpdate:value"])
              ]),
              g(a) && x.value !== void 0 ? (s(), c("div", Ee, [
                m(H, {
                  "price-per-unit": x.value,
                  quantity: G(a),
                  "quantity-unit": w(a),
                  "price-label": j(a),
                  "format-price": n.formatPrice
                }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
              ])) : k("", !0)
            ]))), 128))
          ], 2),
          o.value ? k("", !0) : (s(), c("p", Ve, v(p(h)("ecommerce.levelsPicker.sides_hint")), 1))
        ])
      ])),
      n.debug ? (s(), xe(p(Z), {
        key: 2,
        title: "catalogue picker — pricing debug",
        data: [{
          resolvedCode: o.value,
          totalSideLengthMetres: D.value,
          pricePerLengthFallback: n.pricePerLength,
          pricingKeyCount: ae.value,
          pricingHasResolvedSku: ie.value,
          priceForResolvedSku: ne.value,
          effectivePrice: x.value,
          priceBlockReady: oe.value
        }],
        paths: ["cbe"],
        root: !1
      }, null, 8, ["data"])) : k("", !0)
    ]));
  }
}), ze = /* @__PURE__ */ Se(Ke, [["__scopeId", "data-v-e7a96074"]]);
export {
  ze as default
};
