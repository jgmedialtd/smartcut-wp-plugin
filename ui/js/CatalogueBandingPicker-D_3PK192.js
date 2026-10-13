/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { t as S } from "./i18n-PbSHxUgF.js";
import { u as We, w as ae, x as ze, L as je, I as he, y as ge } from "./EcommerceCalculator-8t8wG_Ew.js";
import { a as Ee } from "./vendor-axios-DZng9m6S.js";
import { x as u, s as m, j as Ne, k as U, z as qe, o as v, c as g, t as L, F as J, u as c, d as T, h as Ge, b as N, f as ke, i as ce, q as He, w as be, n as Ke, g as Je, E as Qe, e as ye, m as we, I as Ye } from "./vendor-vue-D2NeXQ69.js";
import "./vendor-i18next-uO-ujSfZ.js";
import { t as Xe } from "./i18n-Zhn6kJ6i.js";
import { f as Ze } from "./bandingAxesCache-DMR2pLrK.js";
import { _ as et } from "./Launch-BVPT4LZt.js";
const P = m(null), le = m([]), ne = m(null), re = m(!1), xe = m(""), _e = m(!1), De = m(null), Q = m(!1);
let Ce = !1;
function tt() {
  const e = u(() => P.value !== null), s = u(
    () => _e.value && Q.value && !P.value && !De.value
  ), t = u(() => P.value?._id || null), p = u(() => P.value ? P.value.ecommerce?.company?.name || P.value.name || P.value.ecommerce?.slug || "Unknown" : null);
  async function I(h, x = 1) {
    re.value = !0, xe.value = h || "";
    try {
      const d = { page: x, limit: 50 };
      h && (d.search = h);
      const b = await B.get("ecommerce/admin/organisations", { params: d });
      b.data?.success && (le.value = b.data.data || [], ne.value = b.data.pagination || null);
    } catch (d) {
      console.error("Failed to fetch organisations:", d), le.value = [], ne.value = null;
    } finally {
      re.value = !1;
    }
  }
  async function _(h) {
    try {
      return (await B.get("ecommerce/admin/organisations", { params: { id: h } })).data?.data?.[0] || null;
    } catch (x) {
      return console.error("Failed to fetch organisation by id:", x), null;
    }
  }
  async function O(h, x) {
    if (_e.value = !!h, De.value = x || null, !h) {
      Q.value = !0;
      return;
    }
    if (!Ce) {
      if (Ce = !0, Q.value = !1, k(), !P.value && x) {
        const d = await _(x);
        d && a(d);
      }
      Q.value = !0;
    }
  }
  function a(h) {
    P.value = h, h ? sessionStorage.setItem("adminSelectedOrg", JSON.stringify(h)) : sessionStorage.removeItem("adminSelectedOrg");
  }
  function D() {
    P.value = null, sessionStorage.removeItem("adminSelectedOrg");
  }
  function k() {
    const h = sessionStorage.getItem("adminSelectedOrg");
    if (h)
      try {
        P.value = JSON.parse(h);
      } catch {
        sessionStorage.removeItem("adminSelectedOrg");
      }
  }
  function C() {
    return P.value ? { orgId: P.value._id } : {};
  }
  return {
    // State
    selectedOrg: P,
    organisations: le,
    pagination: ne,
    loading: re,
    searchQuery: xe,
    // Computed
    isManagingOtherOrg: e,
    currentOrgId: t,
    currentOrgName: p,
    mustSelectStore: s,
    // Methods
    fetchOrganisations: I,
    fetchOrgById: _,
    initAdminSelection: O,
    selectOrg: a,
    clearSelection: D,
    restoreSelection: k,
    getAdminQueryParams: C
  };
}
const Y = m("production");
function ot() {
  const e = u(() => Y.value === "test");
  function s(p) {
    Y.value = p, sessionStorage.setItem("ecommerceMode", p);
  }
  function t() {
    const p = sessionStorage.getItem("ecommerceMode");
    (p === "test" || p === "production") && (Y.value = p);
  }
  return {
    currentMode: Y,
    isTestMode: e,
    setMode: s,
    restoreMode: t
  };
}
const st = 120 * 1e3, at = typeof window < "u", V = typeof navigator < "u" ? navigator.connection : void 0, Se = m(typeof navigator > "u" ? !0 : navigator.onLine), lt = m(!1), Oe = m([]), X = m(Date.now()), Le = () => {
  lt.value = !!V && (V.effectiveType === "slow-2g" || V.effectiveType === "2g" || V.saveData === !0);
};
at && (window.addEventListener("online", () => Se.value = !0), window.addEventListener("offline", () => Se.value = !1), V?.addEventListener?.("change", Le), Le(), setInterval(() => X.value = Date.now(), 15e3));
function Ie(e, s) {
  X.value = Date.now();
  const t = Oe.value.filter((p) => X.value - p.at <= st);
  t.push({ at: X.value, ms: e, answered: s }), Oe.value = t.slice(-10);
}
const nt = (e) => !!e && typeof e == "object";
function rt(e) {
  return !nt(e) || e.response ? !1 : e.code === "ECONNABORTED" || e.code === "ETIMEDOUT" || /timeout/i.test(e.message ?? "");
}
const Pe = m(!1);
let ie = null;
function it(e) {
  if (!(!e || Pe.value)) {
    if (!ie) {
      ie = e;
      return;
    }
    e !== ie && (Pe.value = !0);
  }
}
const Te = (e) => e?.__startedAt === void 0 ? 0 : performance.now() - e.__startedAt, { addNotice: ct } = We(), W = {
  retries: 3,
  factor: 2,
  minTimeout: 1e3,
  maxTimeout: 1e4
}, B = Ee.create({
  withCredentials: !0,
  baseURL: "https://api.cutlistevo.com/",
  timeout: 5e3
}), { selectedOrg: Me } = tt(), { currentMode: ut } = ot();
B.interceptors.request.use((e) => {
  const s = {};
  return Me.value?._id && (s.orgId = Me.value._id), ut.value === "test" && (s.mode = "test"), Object.keys(s).length && (e.params = { ...s, ...e.params }), e.__startedAt = performance.now(), e;
});
function dt(e) {
  if (typeof navigator < "u" && !navigator.onLine) return !1;
  if (!e.response) {
    const t = e.config?.method?.toLowerCase();
    return !(rt(e) && (t === "post" || t === "patch"));
  }
  const s = e.response.status;
  return s >= 500 && s < 600;
}
function vt(e) {
  const s = W.minTimeout * Math.pow(W.factor, e), t = s * 0.2 * Math.random();
  return Math.min(s + t, W.maxTimeout);
}
function ft(e) {
  return new Promise((s) => setTimeout(s, e));
}
B.interceptors.response.use(
  (e) => (it(e.headers["x-app-version"]), Ie(Te(e.config), !0), e),
  async (e) => {
    const s = e.config, t = s?.url || "";
    Ee.isCancel(e) || Ie(Te(s), !!e.response);
    const p = s?.authProbe === !0 || t.includes("/user") || t.endsWith("user");
    if (dt(e) && s && (s.__retryCount = s.__retryCount || 0, s.__retryCount < W.retries)) {
      s.__retryCount++;
      const I = vt(s.__retryCount - 1);
      return ct({
        message: Xe("errors.network.retrying", {
          seconds: Math.max(1, Math.round(I / 1e3)),
          attempt: s.__retryCount,
          total: W.retries
        }),
        type: "warning"
      }), await ft(I), B.request(s);
    }
    if (!e.response)
      return console.error("Request error:", e.message), Promise.reject(e);
    switch (e.response.status) {
      case 400:
        p ? console.log("User authentication: No valid session") : console.error("Bad request (400):", t);
        break;
      case 401:
        s?.authProbe ? console.debug(`Not signed in (401): ${t}`) : p ? console.log("User authentication: Token expired or invalid") : console.error("Unauthorized access (401):", t);
        break;
      case 403:
        s?.authProbe ? console.debug(`Not permitted (403): ${t}`) : p ? console.log("User authentication: Access denied") : console.error("Forbidden access (403):", t);
        break;
      case 404:
        console.error("Resource not found (404):", t);
        break;
      case 500:
        console.error("Server error (500):", t);
        break;
      default:
        console.error(`Error: ${e.response.status}`, t);
    }
    return Promise.reject(e);
  }
);
function mt(e) {
  const { payload: s, selection: t, decorSearch: p } = e, I = u(() => e.suggestedDecor?.value ?? ""), _ = u(() => s.value?.levelDefs ?? []), O = u(() => (s.value?.decors.length ?? 0) > 0), a = u(() => (s.value?.widths.length ?? 0) > 0), D = u(() => (s.value?.thicknesses.length ?? 0) > 0), k = u(() => s.value?.decors.length ?? 0), C = u(() => {
    if (!s.value) return [];
    const i = p.value.trim().toLowerCase(), l = [...s.value.decors];
    if (I.value) {
      const y = l.findIndex((w) => w.value === I.value);
      if (y > 0) {
        const [w] = l.splice(y, 1);
        l.unshift(w);
      }
    }
    return i ? l.filter((y) => y.name.toLowerCase().includes(i) || y.value.toLowerCase().includes(i)) : l;
  }), h = u(() => {
    if (!t.value.decor || !s.value) return null;
    const i = s.value.decors.find((l) => l.value === t.value.decor);
    return i || { value: t.value.decor, name: t.value.decor };
  }), x = u(() => O.value ? 1 : 0), d = u(() => x.value + _.value.length), b = u(() => d.value + (a.value ? 1 : 0)), M = u(() => {
    const i = s.value;
    return i ? i.rows.map((l) => {
      const y = [];
      O.value && y.push(l.decor?.name ?? "");
      for (let w = 0; w < _.value.length; w++) y.push(l.levels[w] ?? "");
      return a.value && y.push(l.width !== void 0 ? String(l.width) : ""), D.value && y.push(l.thickness !== void 0 ? String(l.thickness) : ""), y;
    }) : [];
  }), A = u(() => {
    const i = t.value, l = [];
    O.value && l.push(i.decor);
    for (let y = 0; y < _.value.length; y++) l.push(i.levels?.[y]);
    return a.value && l.push(i.width !== void 0 ? String(i.width) : void 0), D.value && l.push(i.thickness !== void 0 ? String(i.thickness) : void 0), l;
  }), z = u(() => _.value.map((i, l) => ae(M.value, x.value + l, A.value).sort())), $ = u(() => a.value ? ae(M.value, d.value, A.value).map(Number).sort((i, l) => i - l) : []), R = u(() => D.value ? ae(M.value, b.value, A.value).map(Number).sort((i, l) => i - l) : []), j = u(() => z.value.map((i) => i.map((l) => ({ value: l, label: l || "(default)" })))), q = u(() => R.value.map((i) => ({ value: i, label: `${i} mm` }))), G = u(() => {
    const i = s.value, l = t.value;
    if (!i || O.value && !l.decor) return null;
    for (let w = 0; w < _.value.length; w++) if (l.levels?.[w] === void 0) return null;
    return a.value && l.width === void 0 || D.value && l.thickness === void 0 ? null : i.rows.find((w) => (!O.value || (w.decor?.name ?? "") === l.decor) && _.value.every((Z, F) => (w.levels[F] ?? "") === (l.levels?.[F] ?? "")) && (!a.value || w.width === l.width) && (!D.value || w.thickness === l.thickness))?.code ?? null;
  }), H = u(() => !!t.value.decor || (t.value.levels?.some((i) => i !== void 0) ?? !1) || t.value.width !== void 0 || t.value.thickness !== void 0);
  return {
    levelDefs: _,
    hasDecor: O,
    hasWidth: a,
    hasThickness: D,
    decorOptionCount: k,
    filteredDecors: C,
    selectedDecorOption: h,
    levelAvailable: z,
    availableWidths: $,
    availableThicknesses: R,
    levelOptions: j,
    thicknessOptions: q,
    resolvedCode: G,
    isPartial: H
  };
}
const pt = { class: "catalogue-banding-picker levels-picker" }, ht = {
  key: 0,
  class: "cbp-error"
}, gt = {
  key: 0,
  class: "c-field-action extras-field-group cbp-row cbp-row--decor"
}, kt = ["for"], bt = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-count"
}, yt = ["id"], wt = {
  key: 0,
  class: "cbp-decor-selected"
}, xt = ["src"], _t = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, Dt = { class: "cbp-decor-selected-meta" }, Ct = { class: "cbp-decor-name" }, St = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, Ot = {
  key: 1,
  class: "cbp-decor-placeholder"
}, Lt = { class: "cbp-decor-search-wrap" }, It = ["placeholder"], Pt = {
  class: "cbp-decor-list",
  role: "listbox"
}, Tt = {
  key: 1,
  class: "cbp-decor-empty"
}, Mt = ["aria-selected", "onMousedown", "onMouseenter"], Et = ["src"], Nt = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, Ut = { class: "cbp-decor-option-meta" }, $t = { class: "cbp-decor-option-main" }, Rt = { class: "cbp-decor-name" }, At = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, Bt = {
  key: 0,
  class: "c-loz c-loz--col-2 c-loz--xs cbp-decor-suggested-badge"
}, Ft = ["for"], Vt = {
  key: 0,
  class: "c-field-action extras-field-group cbp-row"
}, Wt = ["for"], zt = {
  key: 2,
  class: "cbp-resolved cbp-resolved--partial"
}, jt = /* @__PURE__ */ Ne({
  __name: "LevelsPicker",
  props: {
    payload: { default: null },
    loading: { type: Boolean, default: !1 },
    error: { default: "" },
    modelValue: { default: () => ({}) },
    initialCode: { default: "" },
    suggestedDecor: { default: "" },
    stockThickness: { default: void 0 },
    showDecor: { type: Boolean, default: !1 },
    decorLabel: { default: "" },
    thicknessLabel: { default: "" },
    tidPrefix: { default: "catalogue-banding" },
    id: { default: "lvp" },
    partIndex: { default: 0 },
    scope: {},
    debug: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:resolvedCode", "engage"],
  setup(e, { emit: s }) {
    const t = e, p = s, I = u(() => t.payload?.definedFieldLabels?.decor?.trim() || t.decorLabel || S("ecommerce.levelsPicker.decor_label")), _ = u(() => t.payload?.definedFieldLabels?.thickness?.trim() || t.thicknessLabel || `${S("ecommerce.picker.thickness")} (mm)`), O = u(() => t.payload), a = m({ ...t.modelValue }), D = m(""), k = m(!1), C = m(0), h = u(() => t.suggestedDecor), x = m(), d = m(), b = m(), { floatingStyles: M, teleportTarget: A, syncFloatingFont: z } = ze(
      x,
      d,
      {
        sizeApply({ rects: o, availableWidth: n, availableHeight: r, elements: f }) {
          const E = o.reference.width, Ve = Math.min(n, Math.max(E, 420));
          Object.assign(f.floating.style, {
            maxHeight: `${Math.max(240, r)}px`,
            minWidth: `${E}px`,
            width: `${Ve}px`,
            maxWidth: `${n}px`
          });
        }
      },
      k
    );
    U(() => t.modelValue, (o) => {
      a.value = { ...o };
    }, { deep: !0 });
    function $() {
      p("update:modelValue", { ...a.value }), p("update:resolvedCode", ue.value);
    }
    const {
      levelDefs: R,
      hasDecor: j,
      hasWidth: q,
      hasThickness: G,
      decorOptionCount: H,
      filteredDecors: i,
      selectedDecorOption: l,
      levelAvailable: y,
      availableWidths: w,
      availableThicknesses: Z,
      levelOptions: F,
      thicknessOptions: Ue,
      resolvedCode: ue,
      isPartial: $e
    } = mt({
      payload: O,
      selection: a,
      decorSearch: D,
      suggestedDecor: h
    });
    function ee(o) {
      return o === 0 ? !j.value || !!a.value.decor : a.value.levels?.[o - 1] !== void 0;
    }
    function Re(o) {
      if (o === 0) return S("ecommerce.levelsPicker.decor_first");
      const n = R.value[o - 1]?.label ?? S("ecommerce.levelsPicker.previous_option");
      return S("ecommerce.levelsPicker.previous_first", { label: n });
    }
    const te = u(() => (!q.value || a.value.width !== void 0) && R.value.every((o, n) => a.value.levels?.[n] !== void 0));
    U(y, (o) => {
      for (let n = 0; n < o.length; n++)
        if (ee(n) && a.value.levels?.[n] === void 0 && o[n].length === 1) {
          fe(n, String(o[n][0]));
          return;
        }
    }, { immediate: !0, deep: !0 }), U(w, (o) => {
      if (!q.value || !R.value.every((r, f) => a.value.levels?.[f] !== void 0)) return;
      const n = a.value.width;
      if (!(n !== void 0 && o.includes(n)))
        if (o.length > 0) {
          const r = t.stockThickness, f = typeof r == "number" && Number.isFinite(r) ? o.find((E) => E >= r) : void 0;
          me(f ?? o[0]);
        } else n !== void 0 && me(void 0);
    }, { immediate: !0 }), U(Z, (o) => {
      G.value && te.value && a.value.thickness === void 0 && o.length === 1 && pe(String(o[0]));
    }, { immediate: !0 });
    let oe = !1;
    U([O, () => t.initialCode, () => t.suggestedDecor], ([o, n]) => {
      if (!(!o || oe)) {
        if (n) {
          const r = o.rows.find((f) => f.code === n);
          if (r) {
            a.value = {
              decor: r.decor?.name,
              levels: [...r.levels],
              width: r.width,
              thickness: r.thickness
            }, oe = !0, $();
            return;
          }
        }
        t.suggestedDecor && !a.value.decor && (a.value = { decor: t.suggestedDecor, levels: [], width: void 0, thickness: void 0 }, oe = !0, $());
      }
    }, { immediate: !0 });
    function de(o) {
      a.value = { decor: o, levels: [], width: void 0, thickness: void 0 }, K(), $();
    }
    function ve() {
      k.value = !0, D.value = "", Ye(() => {
        z(), b.value?.focus();
        const o = i.value, n = a.value.decor;
        C.value = n ? Math.max(0, o.findIndex((r) => r.value === n)) : 0;
      });
    }
    function K() {
      k.value = !1, D.value = "";
    }
    function Ae() {
      p("engage"), k.value ? K() : ve();
    }
    function Be(o) {
      (o.key === "Enter" || o.key === " " || o.key === "ArrowDown") && (o.preventDefault(), p("engage"), ve());
    }
    function Fe(o) {
      const n = i.value;
      switch (o.key) {
        case "ArrowDown":
          o.preventDefault(), C.value < n.length - 1 && C.value++;
          break;
        case "ArrowUp":
          o.preventDefault(), C.value > 0 && C.value--;
          break;
        case "Enter":
          o.preventDefault(), n[C.value] && de(n[C.value].value);
          break;
        case "Escape":
          o.preventDefault(), K();
          break;
      }
    }
    U(i, () => {
      C.value = 0;
    });
    function se(o) {
      if (!k.value) return;
      const n = o.target;
      x.value?.contains(n) || d.value?.contains(n) || K();
    }
    U(k, (o) => {
      o ? document.addEventListener("mousedown", se) : document.removeEventListener("mousedown", se);
    }), qe(() => {
      document.removeEventListener("mousedown", se);
    });
    function fe(o, n) {
      const r = [...a.value.levels ?? []];
      r[o] = n;
      for (let f = o + 1; f < R.value.length; f++) r[f] = void 0;
      a.value = { ...a.value, levels: r, width: void 0, thickness: void 0 }, $();
    }
    function me(o) {
      a.value = { ...a.value, width: o, thickness: void 0 }, $();
    }
    function pe(o) {
      const n = o === "" ? void 0 : Number(o);
      a.value = { ...a.value, thickness: Number.isFinite(n) ? n : void 0 }, $();
    }
    return (o, n) => (v(), g("div", pt, [
      e.error ? (v(), g("div", ht, L(e.error), 1)) : (v(), g(J, { key: 1 }, [
        c(j) || e.showDecor && !e.payload ? (v(), g("div", gt, [
          T("label", {
            class: "extras-location-label cbp-label",
            for: `${e.id}-decor`
          }, [
            Ge(L(I.value) + " ", 1),
            c(H) ? (v(), g("span", bt, L(c(H)), 1)) : N("", !0)
          ], 8, kt),
          T("div", {
            id: `${e.id}-decor`,
            ref_key: "triggerRef",
            ref: x,
            class: ke(["cbp-decor-trigger", { focused: k.value, empty: !a.value.decor }]),
            tabindex: "0",
            onClick: Ae,
            onKeydown: Be
          }, [
            c(l) ? (v(), g("div", wt, [
              c(l).imageUrl ? (v(), g("img", {
                key: 0,
                src: c(l).imageUrl,
                class: "cbp-decor-thumb",
                alt: ""
              }, null, 8, xt)) : (v(), g("span", _t, L(c(l).name.slice(0, 2).toUpperCase()), 1)),
              T("span", Dt, [
                T("span", Ct, L(c(l).name), 1),
                c(l).value !== c(l).name ? (v(), g("span", St, L(c(l).value), 1)) : N("", !0)
              ])
            ])) : (v(), g("span", Ot, L(h.value ? c(S)("ecommerce.levelsPicker.decor_placeholder_suggested") : c(S)("ecommerce.levelsPicker.decor_placeholder")), 1))
          ], 42, yt),
          (v(), ce(He, {
            to: c(A),
            disabled: !c(A)
          }, [
            k.value ? (v(), g("div", {
              key: 0,
              ref_key: "floatingRef",
              ref: d,
              class: "cbp-decor-dropdown",
              style: Ke(c(M)),
              onMousedown: n[2] || (n[2] = be(() => {
              }, ["self", "prevent"]))
            }, [
              T("div", Lt, [
                Je(T("input", {
                  ref_key: "searchRef",
                  ref: b,
                  "onUpdate:modelValue": n[0] || (n[0] = (r) => D.value = r),
                  type: "text",
                  class: "cbp-decor-search",
                  placeholder: c(S)("ecommerce.levelsPicker.search_placeholder"),
                  onKeydown: Fe
                }, null, 40, It), [
                  [Qe, D.value]
                ])
              ]),
              T("div", Pt, [
                e.loading && !e.payload ? (v(), ce(je, {
                  key: 0,
                  size: "small",
                  label: c(S)("ecommerce.levelsPicker.loading"),
                  class: "cbp-decor-empty"
                }, null, 8, ["label"])) : c(i).length === 0 ? (v(), g("div", Tt, L(c(S)("ecommerce.levelsPicker.no_match")), 1)) : N("", !0),
                (v(!0), g(J, null, ye(c(i).slice(0, 200), (r, f) => (v(), g("div", {
                  key: r.value,
                  class: ke(["cbp-decor-option", {
                    highlighted: f === C.value,
                    selected: a.value.decor === r.value,
                    suggested: r.value === h.value
                  }]),
                  role: "option",
                  "aria-selected": a.value.decor === r.value,
                  onMousedown: be((E) => de(r.value), ["prevent"]),
                  onMouseenter: (E) => C.value = f
                }, [
                  r.imageUrl ? (v(), g("img", {
                    key: 0,
                    src: r.imageUrl,
                    class: "cbp-decor-thumb cbp-decor-thumb--lazy",
                    loading: "lazy",
                    alt: "",
                    onLoad: n[1] || (n[1] = (E) => E.target.classList.add("cbp-decor-thumb--loaded"))
                  }, null, 40, Et)) : (v(), g("span", Nt, L(r.name.slice(0, 2).toUpperCase()), 1)),
                  T("div", Ut, [
                    T("div", $t, [
                      T("span", Rt, L(r.name), 1),
                      r.value !== r.name ? (v(), g("span", At, L(r.value), 1)) : N("", !0)
                    ]),
                    r.value === h.value ? (v(), g("span", Bt, L(c(S)("ecommerce.levelsPicker.matches_material")), 1)) : N("", !0)
                  ])
                ], 42, Mt))), 128))
              ])
            ], 36)) : N("", !0)
          ], 8, ["to", "disabled"]))
        ])) : N("", !0),
        e.payload ? (v(), g(J, { key: 1 }, [
          (v(!0), g(J, null, ye(c(R), (r, f) => (v(), g("div", {
            key: f,
            class: "c-field-action extras-field-group cbp-row"
          }, [
            T("label", {
              class: "extras-location-label",
              for: `${e.id}-level-${f}`
            }, L(r.label), 9, Ft),
            we(he, {
              id: `${e.id}-level-${f}`,
              type: "select",
              "enable-label": !1,
              value: a.value.levels?.[f] ?? "",
              options: c(F)[f],
              disabled: !ee(f) || c(F)[f].length === 0,
              text: { select: ee(f) ? c(S)("ecommerce.levelsPicker.pick_level", { label: r.label }) : Re(f) },
              output: "string",
              "onUpdate:value": (E) => fe(f, String(E ?? ""))
            }, null, 8, ["id", "value", "options", "disabled", "text", "onUpdate:value"])
          ]))), 128)),
          c(G) ? (v(), g("div", Vt, [
            T("label", {
              class: "extras-location-label",
              for: `${e.id}-thickness`
            }, L(_.value), 9, Wt),
            we(he, {
              id: `${e.id}-thickness`,
              type: "select",
              "enable-label": !1,
              value: a.value.thickness ?? "",
              options: c(Ue),
              disabled: !te.value || c(Z).length === 0,
              text: { select: te.value ? c(S)("ecommerce.levelsPicker.thickness_placeholder") : c(S)("ecommerce.levelsPicker.options_first") },
              output: "number",
              "onUpdate:value": n[3] || (n[3] = (r) => pe(r == null ? "" : String(r)))
            }, null, 8, ["id", "value", "options", "disabled", "text"])
          ])) : N("", !0)
        ], 64)) : N("", !0),
        !c(ue) && c($e) ? (v(), g("div", zt, L(c(S)("ecommerce.levelsPicker.partial_hint")), 1)) : N("", !0)
      ], 64))
    ]));
  }
}), qt = /* @__PURE__ */ et(jt, [["__scopeId", "data-v-ec3f2c7e"]]), eo = /* @__PURE__ */ Ne({
  __name: "CatalogueBandingPicker",
  props: {
    modelValue: { default: () => ({}) },
    extraId: {},
    stockName: { default: "" },
    stockCode: { default: "" },
    stockMaterial: { default: "" },
    stockColor: { default: "" },
    stockDecorOverride: { default: "" },
    initialCode: { default: "" },
    stockThickness: { default: void 0 },
    maxGap: { default: void 0 },
    id: { default: "cbp" },
    partIndex: { default: 0 },
    scope: {},
    tidPrefix: { default: "catalogue-banding" },
    showDecor: { type: Boolean, default: !0 },
    debug: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:resolvedCode"],
  setup(e, { emit: s }) {
    const t = e, p = s, I = u(() => ({
      name: t.stockName || void 0,
      code: t.stockCode || void 0,
      material: t.stockMaterial || void 0,
      color: t.stockColor || void 0,
      decorOverride: t.stockDecorOverride || void 0
    })), _ = m(!1), O = m(""), a = m(null), D = u(() => a.value && ge(a.value, I.value)?.value || ""), k = m(!1);
    function C() {
      k.value = !0;
    }
    U(() => t.initialCode, (d) => {
      d && !k.value && (k.value = !0);
    }, { immediate: !0 }), k.value = !0;
    function h(d) {
      if (d && typeof d == "object") {
        const b = d.response?.data?.error;
        if (typeof b == "string") return b;
      }
      return "";
    }
    async function x() {
      if (!t.extraId) {
        a.value = null;
        return;
      }
      _.value = !0, O.value = "";
      try {
        a.value = await Ze(B, t.extraId, t.stockThickness, t.maxGap);
      } catch (d) {
        O.value = h(d) || S("ecommerce.levelsPicker.load_failed"), a.value = null;
      } finally {
        _.value = !1;
      }
    }
    return U(
      [() => t.extraId, () => t.stockThickness, () => t.maxGap, k],
      () => {
        k.value && x();
      },
      { immediate: !0 }
    ), U(a, (d) => {
      if (!t.debug || !d) return;
      const b = ge(d, I.value);
      console.log("[CatalogueBandingPicker] decor match", {
        extraId: t.extraId,
        stockIdentity: I.value,
        match: b || null,
        decorCount: d.decors.length,
        sampleDecors: d.decors.slice(0, 3).map((M) => M.value)
      }), b || console.log("[CatalogueBandingPicker] no auto-hydration", { stockIdentity: I.value });
    }), (d, b) => (v(), ce(qt, {
      payload: a.value,
      loading: _.value,
      error: O.value,
      "model-value": e.modelValue,
      "initial-code": e.initialCode,
      "suggested-decor": D.value,
      "stock-thickness": e.stockThickness,
      "show-decor": e.showDecor,
      "tid-prefix": e.tidPrefix,
      id: e.id,
      "part-index": e.partIndex,
      scope: e.scope,
      debug: e.debug,
      onEngage: C,
      "onUpdate:modelValue": b[0] || (b[0] = (M) => p("update:modelValue", M)),
      "onUpdate:resolvedCode": b[1] || (b[1] = (M) => p("update:resolvedCode", M))
    }, null, 8, ["payload", "loading", "error", "model-value", "initial-code", "suggested-decor", "stock-thickness", "show-decor", "tid-prefix", "id", "part-index", "scope", "debug"]));
  }
});
export {
  eo as default
};
