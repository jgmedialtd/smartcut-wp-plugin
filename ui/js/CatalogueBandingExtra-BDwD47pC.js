/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { l as ge, a as w } from "./NestingShape-Da-5_7HD.js";
import { t as h } from "./i18n-CDHONd0V.js";
import { E as Y, I as J, L as be, t as he } from "./EcommerceCalculator-Dvk75DjR.js";
import { j as ke, k as xe, o as c, c as l, d, t as v, u as p, b as k, F as Q, e as X, m, f as ye, i as Se, C as Z, D as Pe, x as r, s as S } from "./vendor-vue-B_Fef1hD.js";
import { _ as Le } from "./Launch-C-ays9Su.js";
const Ce = { class: "catalogue-banding-extra" }, Fe = { class: "cbe-header" }, Ie = {
  key: 0,
  class: "cbe-sku-badge"
}, Ne = {
  key: 0,
  class: "cbe-perside"
}, we = { class: "extras-location-label side-label" }, $e = {
  key: 0,
  class: "price"
}, Be = {
  key: 1,
  class: "cbe-cols"
}, qe = { class: "cbe-col cbe-col--picker" }, Re = { class: "cbe-col cbe-col--sides" }, Te = { class: "c-field-action extras-field-group" }, Ue = ["for"], Ee = { class: "c-field-action extras-field-group" }, Ve = ["for"], Ke = {
  key: 0,
  class: "price"
}, Me = {
  key: 0,
  class: "cbe-sides-hint"
}, je = /* @__PURE__ */ ke({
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
    formulaPriceAt: {},
    priceLabel: { default: "" },
    formatPrice: { type: Function, default: void 0 },
    maxGap: { default: void 0 },
    perSide: { type: Boolean, default: !1 },
    orientationModel: { default: 0 },
    debug: { type: Boolean, default: !1 }
  },
  emits: ["changed"],
  setup(n, { emit: _ }) {
    const ee = Z(() => import("./ObjectViewer-Cl71skQ2.js")), $ = Z({
      loader: () => import("./CatalogueBandingPicker-CYAYFbru.js"),
      loadingComponent: () => Pe(be, { size: "small", label: h("ecommerce.levelsPicker.loading_decor_picker") }),
      delay: 200
    }), i = n, te = _, B = r(() => {
      const e = (u().material || "").trim();
      return i.debug && console.log("[CatalogueBandingExtra] stockName resolved", {
        shapeIndex: i.shapeIndex,
        catalogueKey: i.catalogueKey,
        resolved: e
      }), e;
    }), q = r(() => String(u().stock?.code || "").trim()), R = r(() => {
      const e = u();
      return String(e.stock?.material || e.material || "").trim();
    }), T = r(() => String(u().stock?.bandingDecor || "").trim()), U = r(() => {
      const e = u().color;
      return typeof e == "string" ? e.trim() : e && typeof e == "object" && typeof e.name == "string" ? e.name.trim() : "";
    }), E = r(() => {
      const e = u().t;
      if (typeof e == "number" && Number.isFinite(e)) return e;
      if (typeof e == "string") {
        const t = e.split(",").map((a) => Number(a.trim())).filter((a) => Number.isFinite(a));
        if (t.length > 0) return Math.max(...t);
      }
    }), f = r(() => i.locations && i.locations.length > 0 ? i.locations : ["side.l1", "side.l2", "side.w1", "side.w2"]), u = () => i.shape, ae = r(() => he(i.extraType)), V = r(() => i.extraType === "banding"), P = S({}), o = S(null), ie = r(() => le()), L = r(() => {
      const e = o.value;
      if (e) {
        const t = i.pricing?.[e];
        if (typeof t == "number" && Number.isFinite(t)) return t;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    });
    function K(e) {
      return H(e) ?? L.value;
    }
    const ne = r(() => i.pricing ? Object.keys(i.pricing).length : 0), oe = r(() => !!o.value && !!i.pricing && Object.prototype.hasOwnProperty.call(i.pricing, o.value)), re = r(() => {
      const e = o.value;
      if (!e || !i.pricing) return;
      const t = i.pricing[e];
      return typeof t == "number" ? t : void 0;
    }), se = r(() => {
      const e = [];
      return L.value === void 0 && e.push("effectivePrice is undefined"), o.value || e.push("resolvedCode is null"), A.value <= 0 && e.push("totalSideLength is 0"), e.length === 0 ? "YES — block should render" : `NO — ${e.join("; ")}`;
    });
    function M(e) {
      return e.startsWith("face.") ? "faces" : "sides";
    }
    function j(e) {
      return e.replace(/^(face|side)\./, "");
    }
    function ce() {
      const e = u(), t = e.extras ?? (e.extras = {}), a = t[i.extraType] ?? (t[i.extraType] = {}), s = a.faces ?? (a.faces = {}), y = a.sides ?? (a.sides = {});
      return { faces: s, sides: y };
    }
    function C(e) {
      return u().extras?.[i.extraType]?.[M(e)]?.[j(e)];
    }
    function F(e, t) {
      const s = ce()[M(e)], y = j(e);
      s[y] !== t && (s[y] = t, te("changed"));
    }
    function le() {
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
    function D(e) {
      const t = u(), a = Number(t.w) > Number(t.l);
      return h(ge(e, i.orientationModel, a));
    }
    function I(e) {
      return w(i.shape, e).unit;
    }
    function O(e) {
      return i.priceLabel || `/${I(e)}`;
    }
    const A = r(() => {
      let e = 0;
      for (const t of f.value)
        g(t) && (e += w(i.shape, t).quantity || 0);
      return e;
    });
    function de(e) {
      P.value = { ...e };
    }
    function ue(e) {
      o.value = e;
      for (const t of f.value)
        g(t) && F(t, e || "");
    }
    function G(e, t) {
      F(e, t && o.value ? o.value : !1);
    }
    function N(e) {
      return w(i.shape, e).quantity;
    }
    const fe = r(() => !o.value || f.value.length === 0 ? !1 : f.value.every((e) => g(e)));
    function ve(e) {
      if (o.value)
        for (const t of f.value) G(t, e);
    }
    const x = S({}), b = S({});
    function z(e) {
      const t = C(e);
      return typeof t == "string" && t ? t : "";
    }
    function pe(e, t) {
      x.value = { ...x.value, [e]: { ...t } };
    }
    function me(e, t) {
      b.value = { ...b.value, [e]: t }, F(e, t || !1);
    }
    function H(e) {
      const t = i.formulaPriceAt?.(e);
      if (typeof t != "number" || !Number.isFinite(t)) return;
      const a = N(e);
      if (!(!a || !Number.isFinite(a) || a <= 0))
        return t / a;
    }
    function W(e) {
      const t = H(e);
      if (t !== void 0) return t;
      const a = b.value[e] || z(e);
      if (a) {
        const s = i.pricing?.[a];
        if (typeof s == "number" && Number.isFinite(s)) return s;
      }
      if (typeof i.pricePerLength == "number" && Number.isFinite(i.pricePerLength)) return i.pricePerLength;
    }
    return xe(() => i.shape, () => {
      P.value = {}, o.value = null, x.value = {}, b.value = {};
    }), (e, t) => (c(), l("div", Ce, [
      d("div", Fe, [
        d("h6", null, v(n.extraName || ae.value), 1),
        o.value ? (c(), l("span", Ie, v(p(h)("ecommerce.extras.sku")) + " " + v(o.value), 1)) : k("", !0)
      ]),
      n.perSide ? (c(), l("div", Ne, [
        (c(!0), l(Q, null, X(f.value, (a) => (c(), l("div", {
          key: a,
          class: "cbe-perside-row"
        }, [
          d("label", we, v(D(a)), 1),
          m(p($), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": V.value,
            "stock-name": B.value,
            "stock-code": q.value,
            "stock-material": R.value,
            "stock-color": U.value,
            "stock-decor-override": T.value,
            "stock-thickness": E.value,
            "max-gap": n.maxGap,
            "model-value": x.value[a] || {},
            "initial-code": z(a),
            id: `cbe-picker-${n.shapeIndex}-${a}`,
            "part-index": n.shapeIndex,
            scope: `${n.shapeIndex}-${a.replace(/^(face|side)\./, "")}`,
            debug: n.debug,
            "onUpdate:modelValue": (s) => pe(a, s),
            "onUpdate:resolvedCode": (s) => me(a, s)
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-decor-override", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug", "onUpdate:modelValue", "onUpdate:resolvedCode"]),
          b.value[a] && W(a) !== void 0 ? (c(), l("div", $e, [
            m(Y, {
              "price-per-unit": W(a),
              quantity: N(a),
              "quantity-unit": I(a),
              "price-label": O(a),
              "format-price": n.formatPrice
            }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
          ])) : k("", !0)
        ]))), 128))
      ])) : (c(), l("div", Be, [
        d("div", qe, [
          m(p($), {
            "extra-id": n.extraId,
            "tid-prefix": `catalogue-${n.extraType}`,
            "show-decor": V.value,
            "stock-name": B.value,
            "stock-code": q.value,
            "stock-material": R.value,
            "stock-color": U.value,
            "stock-decor-override": T.value,
            "stock-thickness": E.value,
            "max-gap": n.maxGap,
            "model-value": P.value,
            "initial-code": ie.value,
            id: `cbe-picker-${n.shapeIndex}`,
            "part-index": n.shapeIndex,
            scope: n.shapeIndex,
            debug: n.debug,
            "onUpdate:modelValue": de,
            "onUpdate:resolvedCode": ue
          }, null, 8, ["extra-id", "tid-prefix", "show-decor", "stock-name", "stock-code", "stock-material", "stock-color", "stock-decor-override", "stock-thickness", "max-gap", "model-value", "initial-code", "id", "part-index", "scope", "debug"])
        ]),
        d("div", Re, [
          d("div", {
            class: ye(["cbe-side-grid", { "is-disabled": !o.value }])
          }, [
            d("div", Te, [
              d("label", {
                class: "extras-location-label group-label",
                for: `cbe-all-${n.shapeIndex}`
              }, v(p(h)("stockFilter.all")), 9, Ue),
              m(J, {
                id: `cbe-all-${n.shapeIndex}`,
                type: "checkbox",
                "enable-label": !1,
                value: fe.value,
                disabled: !o.value,
                "onUpdate:value": t[0] || (t[0] = (a) => ve(!!a))
              }, null, 8, ["id", "value", "disabled"])
            ]),
            (c(!0), l(Q, null, X(f.value, (a) => (c(), l("div", {
              key: a,
              class: "cbe-side-row"
            }, [
              d("div", Ee, [
                d("label", {
                  class: "extras-location-label side-label",
                  for: `cbe-${a}-${n.shapeIndex}`
                }, v(D(a)), 9, Ve),
                m(J, {
                  id: `cbe-${a}-${n.shapeIndex}`,
                  type: "checkbox",
                  "enable-label": !1,
                  value: g(a),
                  disabled: !o.value,
                  "onUpdate:value": (s) => G(a, !!s)
                }, null, 8, ["id", "value", "disabled", "onUpdate:value"])
              ]),
              g(a) && K(a) !== void 0 ? (c(), l("div", Ke, [
                m(Y, {
                  "price-per-unit": K(a),
                  quantity: N(a),
                  "quantity-unit": I(a),
                  "price-label": O(a),
                  "format-price": n.formatPrice
                }, null, 8, ["price-per-unit", "quantity", "quantity-unit", "price-label", "format-price"])
              ])) : k("", !0)
            ]))), 128))
          ], 2),
          o.value ? k("", !0) : (c(), l("p", Me, v(p(h)("ecommerce.levelsPicker.sides_hint")), 1))
        ])
      ])),
      n.debug ? (c(), Se(p(ee), {
        key: 2,
        title: "catalogue picker — pricing debug",
        data: [{
          resolvedCode: o.value,
          totalSideLengthMetres: A.value,
          pricePerLengthFallback: n.pricePerLength,
          pricingKeyCount: ne.value,
          pricingHasResolvedSku: oe.value,
          priceForResolvedSku: re.value,
          effectivePrice: L.value,
          priceBlockReady: se.value
        }],
        paths: ["cbe"],
        root: !1
      }, null, 8, ["data"])) : k("", !0)
    ]));
  }
}), He = /* @__PURE__ */ Le(je, [["__scopeId", "data-v-ae248e66"]]);
export {
  He as default
};
