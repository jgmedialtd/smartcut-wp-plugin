/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { t as O } from "./i18n-CDHONd0V.js";
import { u as je, w as ae, x as qe, L as Ge, I as ke, y as be } from "./EcommerceCalculator-Dvk75DjR.js";
import { a as Ue } from "./vendor-axios-DZng9m6S.js";
import { x as u, s as p, j as $e, k as E, z as He, o as v, c as k, t as L, F as J, u as c, d as T, h as Ke, b as U, f as ye, i as ce, q as Je, w as we, n as Qe, g as Ye, E as Xe, e as xe, m as _e, I as Ze } from "./vendor-vue-B_Fef1hD.js";
import "./vendor-i18next-uO-ujSfZ.js";
import { t as et } from "./i18n-Zhn6kJ6i.js";
import { f as tt } from "./bandingAxesCache-DMR2pLrK.js";
import { _ as ot } from "./Launch-C-ays9Su.js";
const P = p(null), le = p([]), ne = p(null), re = p(!1), De = p(""), Ce = p(!1), Se = p(null), Q = p(!1);
let Oe = !1;
function st() {
  const e = u(() => P.value !== null), s = u(
    () => Ce.value && Q.value && !P.value && !Se.value
  ), t = u(() => P.value?._id || null), h = u(() => P.value ? P.value.ecommerce?.company?.name || P.value.name || P.value.ecommerce?.slug || "Unknown" : null);
  async function I(g, x = 1) {
    re.value = !0, De.value = g || "";
    try {
      const d = { page: x, limit: 50 };
      g && (d.search = g);
      const w = await B.get("ecommerce/admin/organisations", { params: d });
      w.data?.success && (le.value = w.data.data || [], ne.value = w.data.pagination || null);
    } catch (d) {
      console.error("Failed to fetch organisations:", d), le.value = [], ne.value = null;
    } finally {
      re.value = !1;
    }
  }
  async function _(g) {
    try {
      return (await B.get("ecommerce/admin/organisations", { params: { id: g } })).data?.data?.[0] || null;
    } catch (x) {
      return console.error("Failed to fetch organisation by id:", x), null;
    }
  }
  async function D(g, x) {
    if (Ce.value = !!g, Se.value = x || null, !g) {
      Q.value = !0;
      return;
    }
    if (!Oe) {
      if (Oe = !0, Q.value = !1, y(), !P.value && x) {
        const d = await _(x);
        d && l(d);
      }
      Q.value = !0;
    }
  }
  function l(g) {
    P.value = g, g ? sessionStorage.setItem("adminSelectedOrg", JSON.stringify(g)) : sessionStorage.removeItem("adminSelectedOrg");
  }
  function C() {
    P.value = null, sessionStorage.removeItem("adminSelectedOrg");
  }
  function y() {
    const g = sessionStorage.getItem("adminSelectedOrg");
    if (g)
      try {
        P.value = JSON.parse(g);
      } catch {
        sessionStorage.removeItem("adminSelectedOrg");
      }
  }
  function S() {
    return P.value ? { orgId: P.value._id } : {};
  }
  return {
    // State
    selectedOrg: P,
    organisations: le,
    pagination: ne,
    loading: re,
    searchQuery: De,
    // Computed
    isManagingOtherOrg: e,
    currentOrgId: t,
    currentOrgName: h,
    mustSelectStore: s,
    // Methods
    fetchOrganisations: I,
    fetchOrgById: _,
    initAdminSelection: D,
    selectOrg: l,
    clearSelection: C,
    restoreSelection: y,
    getAdminQueryParams: S
  };
}
const Y = p("production");
function at() {
  const e = u(() => Y.value === "test");
  function s(h) {
    Y.value = h, sessionStorage.setItem("ecommerceMode", h);
  }
  function t() {
    const h = sessionStorage.getItem("ecommerceMode");
    (h === "test" || h === "production") && (Y.value = h);
  }
  return {
    currentMode: Y,
    isTestMode: e,
    setMode: s,
    restoreMode: t
  };
}
const lt = 120 * 1e3, nt = typeof window < "u", W = typeof navigator < "u" ? navigator.connection : void 0, Le = p(typeof navigator > "u" ? !0 : navigator.onLine), rt = p(!1), Ie = p([]), X = p(Date.now()), Pe = () => {
  rt.value = !!W && (W.effectiveType === "slow-2g" || W.effectiveType === "2g" || W.saveData === !0);
};
nt && (window.addEventListener("online", () => Le.value = !0), window.addEventListener("offline", () => Le.value = !1), W?.addEventListener?.("change", Pe), Pe(), setInterval(() => X.value = Date.now(), 15e3));
function Te(e, s) {
  X.value = Date.now();
  const t = Ie.value.filter((h) => X.value - h.at <= lt);
  t.push({ at: X.value, ms: e, answered: s }), Ie.value = t.slice(-10);
}
const it = (e) => !!e && typeof e == "object";
function ct(e) {
  return !it(e) || e.response ? !1 : e.code === "ECONNABORTED" || e.code === "ETIMEDOUT" || /timeout/i.test(e.message ?? "");
}
const Me = p(!1);
let ie = null;
function ut(e) {
  if (!(!e || Me.value)) {
    if (!ie) {
      ie = e;
      return;
    }
    e !== ie && (Me.value = !0);
  }
}
const Ee = (e) => e?.__startedAt === void 0 ? 0 : performance.now() - e.__startedAt, { addNotice: dt } = je(), z = {
  retries: 3,
  factor: 2,
  minTimeout: 1e3,
  maxTimeout: 1e4
}, B = Ue.create({
  withCredentials: !0,
  baseURL: "https://api.cutlistevo.com/",
  timeout: 5e3
}), { selectedOrg: Ne } = st(), { currentMode: vt } = at();
B.interceptors.request.use((e) => {
  const s = {};
  return Ne.value?._id && (s.orgId = Ne.value._id), vt.value === "test" && (s.mode = "test"), Object.keys(s).length && (e.params = { ...s, ...e.params }), e.__startedAt = performance.now(), e;
});
function ft(e) {
  if (typeof navigator < "u" && !navigator.onLine) return !1;
  if (!e.response) {
    const t = e.config?.method?.toLowerCase();
    return !(ct(e) && (t === "post" || t === "patch"));
  }
  const s = e.response.status;
  return s >= 500 && s < 600;
}
function mt(e) {
  const s = z.minTimeout * Math.pow(z.factor, e), t = s * 0.2 * Math.random();
  return Math.min(s + t, z.maxTimeout);
}
function pt(e) {
  return new Promise((s) => setTimeout(s, e));
}
B.interceptors.response.use(
  (e) => (ut(e.headers["x-app-version"]), Te(Ee(e.config), !0), e),
  async (e) => {
    const s = e.config, t = s?.url || "";
    Ue.isCancel(e) || Te(Ee(s), !!e.response);
    const h = s?.authProbe === !0 || t.includes("/user") || t.endsWith("user");
    if (ft(e) && s && (s.__retryCount = s.__retryCount || 0, s.__retryCount < z.retries)) {
      s.__retryCount++;
      const I = mt(s.__retryCount - 1);
      return dt({
        message: et("errors.network.retrying", {
          seconds: Math.max(1, Math.round(I / 1e3)),
          attempt: s.__retryCount,
          total: z.retries
        }),
        type: "warning"
      }), await pt(I), B.request(s);
    }
    if (!e.response)
      return console.error("Request error:", e.message), Promise.reject(e);
    switch (e.response.status) {
      case 400:
        h ? console.log("User authentication: No valid session") : console.error("Bad request (400):", t);
        break;
      case 401:
        s?.authProbe ? console.debug(`Not signed in (401): ${t}`) : h ? console.log("User authentication: Token expired or invalid") : console.error("Unauthorized access (401):", t);
        break;
      case 403:
        s?.authProbe ? console.debug(`Not permitted (403): ${t}`) : h ? console.log("User authentication: Access denied") : console.error("Forbidden access (403):", t);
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
function ht(e) {
  const { payload: s, selection: t, decorSearch: h } = e, I = u(() => e.suggestedDecor?.value ?? ""), _ = u(() => s.value?.levelDefs ?? []), D = u(() => (s.value?.decors.length ?? 0) > 0), l = u(() => (s.value?.widths.length ?? 0) > 0), C = u(() => (s.value?.thicknesses.length ?? 0) > 0), y = u(() => s.value?.decors.length ?? 0), S = u(() => {
    if (!s.value) return [];
    const i = h.value.trim().toLowerCase(), n = [...s.value.decors];
    if (I.value) {
      const b = n.findIndex((f) => f.value === I.value);
      if (b > 0) {
        const [f] = n.splice(b, 1);
        n.unshift(f);
      }
    }
    return i ? n.filter((b) => b.name.toLowerCase().includes(i) || b.value.toLowerCase().includes(i)) : n;
  }), g = u(() => {
    if (!t.value.decor || !s.value) return null;
    const i = s.value.decors.find((n) => n.value === t.value.decor);
    return i || { value: t.value.decor, name: t.value.decor };
  }), x = u(() => D.value ? 1 : 0), d = u(() => x.value + _.value.length), w = u(() => d.value + (l.value ? 1 : 0)), M = u(() => {
    const i = s.value;
    return i ? i.rows.map((n) => {
      const b = [];
      D.value && b.push(n.decor?.name ?? "");
      for (let f = 0; f < _.value.length; f++) b.push(n.levels[f] ?? "");
      return l.value && b.push(n.width !== void 0 ? String(n.width) : ""), C.value && b.push(n.thickness !== void 0 ? String(n.thickness) : ""), b;
    }) : [];
  }), A = u(() => {
    const i = t.value, n = [];
    D.value && n.push(i.decor);
    for (let b = 0; b < _.value.length; b++) n.push(i.levels?.[b]);
    return l.value && n.push(i.width !== void 0 ? String(i.width) : void 0), C.value && n.push(i.thickness !== void 0 ? String(i.thickness) : void 0), n;
  }), j = u(() => _.value.map((i, n) => ae(M.value, x.value + n, A.value).sort())), F = u(() => l.value ? ae(M.value, d.value, A.value).map(Number).sort((i, n) => i - n) : []), V = u(() => C.value ? ae(M.value, w.value, A.value).map(Number).sort((i, n) => i - n) : []), $ = u(() => j.value.map((i) => i.map((n) => ({ value: n, label: n || "(default)" })))), R = u(() => V.value.map((i) => ({ value: i, label: `${i} mm` }))), q = u(() => {
    const i = s.value, n = t.value;
    if (!i || D.value && !n.decor) return null;
    for (let f = 0; f < _.value.length; f++) if (n.levels?.[f] === void 0) return null;
    return l.value && n.width === void 0 || C.value && n.thickness === void 0 ? null : i.rows.find((f) => (!D.value || (f.decor?.name ?? "") === n.decor) && _.value.every((ue, H) => (f.levels[H] ?? "") === (n.levels?.[H] ?? "")) && (!l.value || f.width === n.width) && (!C.value || f.thickness === n.thickness))?.code ?? null;
  }), G = u(() => !!t.value.decor || (t.value.levels?.some((i) => i !== void 0) ?? !1) || t.value.width !== void 0 || t.value.thickness !== void 0);
  return {
    levelDefs: _,
    hasDecor: D,
    hasWidth: l,
    hasThickness: C,
    decorOptionCount: y,
    filteredDecors: S,
    selectedDecorOption: g,
    levelAvailable: j,
    availableWidths: F,
    availableThicknesses: V,
    levelOptions: $,
    thicknessOptions: R,
    resolvedCode: q,
    isPartial: G
  };
}
const gt = { class: "catalogue-banding-picker levels-picker" }, kt = {
  key: 0,
  class: "cbp-error"
}, bt = {
  key: 0,
  class: "c-field-action extras-field-group cbp-row cbp-row--decor"
}, yt = ["for"], wt = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-count"
}, xt = ["id"], _t = {
  key: 0,
  class: "cbp-decor-selected"
}, Dt = ["src"], Ct = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, St = { class: "cbp-decor-selected-meta" }, Ot = { class: "cbp-decor-name" }, Lt = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, It = {
  key: 1,
  class: "cbp-decor-placeholder"
}, Pt = { class: "cbp-decor-search-wrap" }, Tt = ["placeholder"], Mt = {
  class: "cbp-decor-list",
  role: "listbox"
}, Et = {
  key: 1,
  class: "cbp-decor-empty"
}, Nt = ["aria-selected", "onMousedown", "onMouseenter"], Ut = ["src"], $t = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, Rt = { class: "cbp-decor-option-meta" }, At = { class: "cbp-decor-option-main" }, Bt = { class: "cbp-decor-name" }, Ft = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, Vt = {
  key: 0,
  class: "c-loz c-loz--col-2 c-loz--xs cbp-decor-suggested-badge"
}, Wt = ["for"], zt = {
  key: 0,
  class: "c-field-action extras-field-group cbp-row"
}, jt = ["for"], qt = {
  key: 2,
  class: "cbp-resolved cbp-resolved--partial"
}, Gt = /* @__PURE__ */ $e({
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
    const t = e, h = s, I = u(() => t.payload?.definedFieldLabels?.decor?.trim() || t.decorLabel || O("ecommerce.levelsPicker.decor_label")), _ = u(() => t.payload?.definedFieldLabels?.thickness?.trim() || t.thicknessLabel || `${O("ecommerce.picker.thickness")} (mm)`), D = u(() => t.payload), l = p({ ...t.modelValue }), C = p(""), y = p(!1), S = p(0), g = u(() => t.suggestedDecor), x = p(), d = p(), w = p(), { floatingStyles: M, teleportTarget: A, syncFloatingFont: j } = qe(
      x,
      d,
      {
        sizeApply({ rects: o, availableWidth: a, availableHeight: r, elements: m }) {
          const N = o.reference.width, ze = Math.min(a, Math.max(N, 420));
          Object.assign(m.floating.style, {
            maxHeight: `${Math.max(240, r)}px`,
            minWidth: `${N}px`,
            width: `${ze}px`,
            maxWidth: `${a}px`
          });
        }
      },
      y
    );
    E(() => t.modelValue, (o) => {
      l.value = { ...o };
    }, { deep: !0 });
    let F;
    function V(o) {
      F = o, h("update:resolvedCode", o);
    }
    function $() {
      h("update:modelValue", { ...l.value }), V(Z.value);
    }
    const {
      levelDefs: R,
      hasDecor: q,
      hasWidth: G,
      hasThickness: i,
      decorOptionCount: n,
      filteredDecors: b,
      selectedDecorOption: f,
      levelAvailable: ue,
      availableWidths: H,
      availableThicknesses: de,
      levelOptions: ve,
      thicknessOptions: Re,
      resolvedCode: Z,
      isPartial: Ae
    } = ht({
      payload: D,
      selection: l,
      decorSearch: C,
      suggestedDecor: g
    });
    function ee(o) {
      return o === 0 ? !q.value || !!l.value.decor : l.value.levels?.[o - 1] !== void 0;
    }
    function Be(o) {
      if (o === 0) return O("ecommerce.levelsPicker.decor_first");
      const a = R.value[o - 1]?.label ?? O("ecommerce.levelsPicker.previous_option");
      return O("ecommerce.levelsPicker.previous_first", { label: a });
    }
    const te = u(() => (!G.value || l.value.width !== void 0) && R.value.every((o, a) => l.value.levels?.[a] !== void 0));
    E(ue, (o) => {
      for (let a = 0; a < o.length; a++)
        if (ee(a) && l.value.levels?.[a] === void 0 && o[a].length === 1) {
          pe(a, String(o[a][0]));
          return;
        }
    }, { immediate: !0, deep: !0 }), E(H, (o) => {
      if (!G.value || !R.value.every((r, m) => l.value.levels?.[m] !== void 0)) return;
      const a = l.value.width;
      if (!(a !== void 0 && o.includes(a)))
        if (o.length > 0) {
          const r = t.stockThickness, m = typeof r == "number" && Number.isFinite(r) ? o.find((N) => N >= r) : void 0;
          he(m ?? o[0]);
        } else a !== void 0 && he(void 0);
    }, { immediate: !0 }), E(D, (o) => {
      if (!o || typeof F != "string") return;
      const a = Z.value;
      a !== F && V(a);
    }), E(de, (o) => {
      i.value && te.value && l.value.thickness === void 0 && o.length === 1 && ge(String(o[0]));
    }, { immediate: !0 });
    let oe = !1;
    E([D, () => t.initialCode, () => t.suggestedDecor], ([o, a]) => {
      if (!(!o || oe)) {
        if (a) {
          const r = o.rows.find((m) => m.code === a);
          if (r) {
            l.value = {
              decor: r.decor?.name,
              levels: [...r.levels],
              width: r.width,
              thickness: r.thickness
            }, oe = !0, $();
            return;
          }
        }
        t.suggestedDecor && !l.value.decor && (l.value = { decor: t.suggestedDecor, levels: [], width: void 0, thickness: void 0 }, oe = !0, $());
      }
    }, { immediate: !0 });
    function fe(o) {
      l.value = { decor: o, levels: [], width: void 0, thickness: void 0 }, K(), $();
    }
    function me() {
      y.value = !0, C.value = "", Ze(() => {
        j(), w.value?.focus();
        const o = b.value, a = l.value.decor;
        S.value = a ? Math.max(0, o.findIndex((r) => r.value === a)) : 0;
      });
    }
    function K() {
      y.value = !1, C.value = "";
    }
    function Fe() {
      h("engage"), y.value ? K() : me();
    }
    function Ve(o) {
      (o.key === "Enter" || o.key === " " || o.key === "ArrowDown") && (o.preventDefault(), h("engage"), me());
    }
    function We(o) {
      const a = b.value;
      switch (o.key) {
        case "ArrowDown":
          o.preventDefault(), S.value < a.length - 1 && S.value++;
          break;
        case "ArrowUp":
          o.preventDefault(), S.value > 0 && S.value--;
          break;
        case "Enter":
          o.preventDefault(), a[S.value] && fe(a[S.value].value);
          break;
        case "Escape":
          o.preventDefault(), K();
          break;
      }
    }
    E(b, () => {
      S.value = 0;
    });
    function se(o) {
      if (!y.value) return;
      const a = o.target;
      x.value?.contains(a) || d.value?.contains(a) || K();
    }
    E(y, (o) => {
      o ? document.addEventListener("mousedown", se) : document.removeEventListener("mousedown", se);
    }), He(() => {
      document.removeEventListener("mousedown", se);
    });
    function pe(o, a) {
      const r = [...l.value.levels ?? []];
      r[o] = a;
      for (let m = o + 1; m < R.value.length; m++) r[m] = void 0;
      l.value = { ...l.value, levels: r, width: void 0, thickness: void 0 }, $();
    }
    function he(o) {
      l.value = { ...l.value, width: o, thickness: void 0 }, $();
    }
    function ge(o) {
      const a = o === "" ? void 0 : Number(o);
      l.value = { ...l.value, thickness: Number.isFinite(a) ? a : void 0 }, $();
    }
    return (o, a) => (v(), k("div", gt, [
      e.error ? (v(), k("div", kt, L(e.error), 1)) : (v(), k(J, { key: 1 }, [
        c(q) || e.showDecor && !e.payload ? (v(), k("div", bt, [
          T("label", {
            class: "extras-location-label cbp-label",
            for: `${e.id}-decor`
          }, [
            Ke(L(I.value) + " ", 1),
            c(n) ? (v(), k("span", wt, L(c(n)), 1)) : U("", !0)
          ], 8, yt),
          T("div", {
            id: `${e.id}-decor`,
            ref_key: "triggerRef",
            ref: x,
            class: ye(["cbp-decor-trigger", { focused: y.value, empty: !l.value.decor }]),
            tabindex: "0",
            onClick: Fe,
            onKeydown: Ve
          }, [
            c(f) ? (v(), k("div", _t, [
              c(f).imageUrl ? (v(), k("img", {
                key: 0,
                src: c(f).imageUrl,
                class: "cbp-decor-thumb",
                alt: ""
              }, null, 8, Dt)) : (v(), k("span", Ct, L(c(f).name.slice(0, 2).toUpperCase()), 1)),
              T("span", St, [
                T("span", Ot, L(c(f).name), 1),
                c(f).value !== c(f).name ? (v(), k("span", Lt, L(c(f).value), 1)) : U("", !0)
              ])
            ])) : (v(), k("span", It, L(g.value ? c(O)("ecommerce.levelsPicker.decor_placeholder_suggested") : c(O)("ecommerce.levelsPicker.decor_placeholder")), 1))
          ], 42, xt),
          (v(), ce(Je, {
            to: c(A),
            disabled: !c(A)
          }, [
            y.value ? (v(), k("div", {
              key: 0,
              ref_key: "floatingRef",
              ref: d,
              class: "cbp-decor-dropdown",
              style: Qe(c(M)),
              onMousedown: a[2] || (a[2] = we(() => {
              }, ["self", "prevent"]))
            }, [
              T("div", Pt, [
                Ye(T("input", {
                  ref_key: "searchRef",
                  ref: w,
                  "onUpdate:modelValue": a[0] || (a[0] = (r) => C.value = r),
                  type: "text",
                  class: "cbp-decor-search",
                  placeholder: c(O)("ecommerce.levelsPicker.search_placeholder"),
                  onKeydown: We
                }, null, 40, Tt), [
                  [Xe, C.value]
                ])
              ]),
              T("div", Mt, [
                e.loading && !e.payload ? (v(), ce(Ge, {
                  key: 0,
                  size: "small",
                  label: c(O)("ecommerce.levelsPicker.loading"),
                  class: "cbp-decor-empty"
                }, null, 8, ["label"])) : c(b).length === 0 ? (v(), k("div", Et, L(c(O)("ecommerce.levelsPicker.no_match")), 1)) : U("", !0),
                (v(!0), k(J, null, xe(c(b).slice(0, 200), (r, m) => (v(), k("div", {
                  key: r.value,
                  class: ye(["cbp-decor-option", {
                    highlighted: m === S.value,
                    selected: l.value.decor === r.value,
                    suggested: r.value === g.value
                  }]),
                  role: "option",
                  "aria-selected": l.value.decor === r.value,
                  onMousedown: we((N) => fe(r.value), ["prevent"]),
                  onMouseenter: (N) => S.value = m
                }, [
                  r.imageUrl ? (v(), k("img", {
                    key: 0,
                    src: r.imageUrl,
                    class: "cbp-decor-thumb cbp-decor-thumb--lazy",
                    loading: "lazy",
                    alt: "",
                    onLoad: a[1] || (a[1] = (N) => N.target.classList.add("cbp-decor-thumb--loaded"))
                  }, null, 40, Ut)) : (v(), k("span", $t, L(r.name.slice(0, 2).toUpperCase()), 1)),
                  T("div", Rt, [
                    T("div", At, [
                      T("span", Bt, L(r.name), 1),
                      r.value !== r.name ? (v(), k("span", Ft, L(r.value), 1)) : U("", !0)
                    ]),
                    r.value === g.value ? (v(), k("span", Vt, L(c(O)("ecommerce.levelsPicker.matches_material")), 1)) : U("", !0)
                  ])
                ], 42, Nt))), 128))
              ])
            ], 36)) : U("", !0)
          ], 8, ["to", "disabled"]))
        ])) : U("", !0),
        e.payload ? (v(), k(J, { key: 1 }, [
          (v(!0), k(J, null, xe(c(R), (r, m) => (v(), k("div", {
            key: m,
            class: "c-field-action extras-field-group cbp-row"
          }, [
            T("label", {
              class: "extras-location-label",
              for: `${e.id}-level-${m}`
            }, L(r.label), 9, Wt),
            _e(ke, {
              id: `${e.id}-level-${m}`,
              type: "select",
              "enable-label": !1,
              value: l.value.levels?.[m] ?? "",
              options: c(ve)[m],
              disabled: !ee(m) || c(ve)[m].length === 0,
              text: { select: ee(m) ? c(O)("ecommerce.levelsPicker.pick_level", { label: r.label }) : Be(m) },
              output: "string",
              "onUpdate:value": (N) => pe(m, String(N ?? ""))
            }, null, 8, ["id", "value", "options", "disabled", "text", "onUpdate:value"])
          ]))), 128)),
          c(i) ? (v(), k("div", zt, [
            T("label", {
              class: "extras-location-label",
              for: `${e.id}-thickness`
            }, L(_.value), 9, jt),
            _e(ke, {
              id: `${e.id}-thickness`,
              type: "select",
              "enable-label": !1,
              value: l.value.thickness ?? "",
              options: c(Re),
              disabled: !te.value || c(de).length === 0,
              text: { select: te.value ? c(O)("ecommerce.levelsPicker.thickness_placeholder") : c(O)("ecommerce.levelsPicker.options_first") },
              output: "number",
              "onUpdate:value": a[3] || (a[3] = (r) => ge(r == null ? "" : String(r)))
            }, null, 8, ["id", "value", "options", "disabled", "text"])
          ])) : U("", !0)
        ], 64)) : U("", !0),
        !c(Z) && c(Ae) ? (v(), k("div", qt, L(c(O)("ecommerce.levelsPicker.partial_hint")), 1)) : U("", !0)
      ], 64))
    ]));
  }
}), Ht = /* @__PURE__ */ ot(Gt, [["__scopeId", "data-v-f2f30835"]]), oo = /* @__PURE__ */ $e({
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
    const t = e, h = s, I = u(() => ({
      name: t.stockName || void 0,
      code: t.stockCode || void 0,
      material: t.stockMaterial || void 0,
      color: t.stockColor || void 0,
      decorOverride: t.stockDecorOverride || void 0
    })), _ = p(!1), D = p(""), l = p(null), C = u(() => l.value && be(l.value, I.value)?.value || ""), y = p(!1);
    function S() {
      y.value = !0;
    }
    E(() => t.initialCode, (d) => {
      d && !y.value && (y.value = !0);
    }, { immediate: !0 }), y.value = !0;
    function g(d) {
      if (d && typeof d == "object") {
        const w = d.response?.data?.error;
        if (typeof w == "string") return w;
      }
      return "";
    }
    async function x() {
      if (!t.extraId) {
        l.value = null;
        return;
      }
      _.value = !0, D.value = "";
      try {
        l.value = await tt(B, t.extraId, t.stockThickness, t.maxGap);
      } catch (d) {
        D.value = g(d) || O("ecommerce.levelsPicker.load_failed"), l.value = null;
      } finally {
        _.value = !1;
      }
    }
    return E(
      [() => t.extraId, () => t.stockThickness, () => t.maxGap, y],
      () => {
        y.value && x();
      },
      { immediate: !0 }
    ), E(l, (d) => {
      if (!t.debug || !d) return;
      const w = be(d, I.value);
      console.log("[CatalogueBandingPicker] decor match", {
        extraId: t.extraId,
        stockIdentity: I.value,
        match: w || null,
        decorCount: d.decors.length,
        sampleDecors: d.decors.slice(0, 3).map((M) => M.value)
      }), w || console.log("[CatalogueBandingPicker] no auto-hydration", { stockIdentity: I.value });
    }), (d, w) => (v(), ce(Ht, {
      payload: l.value,
      loading: _.value,
      error: D.value,
      "model-value": e.modelValue,
      "initial-code": e.initialCode,
      "suggested-decor": C.value,
      "stock-thickness": e.stockThickness,
      "show-decor": e.showDecor,
      "tid-prefix": e.tidPrefix,
      id: e.id,
      "part-index": e.partIndex,
      scope: e.scope,
      debug: e.debug,
      onEngage: S,
      "onUpdate:modelValue": w[0] || (w[0] = (M) => h("update:modelValue", M)),
      "onUpdate:resolvedCode": w[1] || (w[1] = (M) => h("update:resolvedCode", M))
    }, null, 8, ["payload", "loading", "error", "model-value", "initial-code", "suggested-decor", "stock-thickness", "show-decor", "tid-prefix", "id", "part-index", "scope", "debug"]));
  }
});
export {
  oo as default
};
