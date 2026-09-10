import { t as S } from "./i18n-CfU4hyQn.js";
import { u as Ue, y as se, z as Ne, L as Ee, I as me, A as he } from "./EcommerceCalculator-D2h2EWJk.js";
import { a as Fe } from "./vendor-axios-DZng9m6S.js";
import { x as u, s as k, j as Se, k as $, z as Re, o as v, c as h, t as O, F as H, u as i, d as M, h as Be, b as N, f as pe, i as re, q as Ae, w as ge, n as Ve, g as ze, E as je, e as ke, m as be, I as We } from "./vendor-vue-DgWtLhNd.js";
import { f as qe } from "./bandingAxesCache-DMR2pLrK.js";
import { _ as Ge } from "./Launch-7xpxi1jD.js";
const P = k(null), oe = k([]), ae = k(null), le = k(!1), ye = k(""), we = k(!1), xe = k(null), J = k(!1);
let _e = !1;
function Ke() {
  const e = u(() => P.value !== null), n = u(
    () => we.value && J.value && !P.value && !xe.value
  ), t = u(() => P.value?._id || null), p = u(() => P.value ? P.value.ecommerce?.company?.name || P.value.name || P.value.ecommerce?.slug || "Unknown" : null);
  async function L(m, x = 1) {
    le.value = !0, ye.value = m || "";
    try {
      const d = { page: x, limit: 50 };
      m && (d.search = m);
      const b = await B.get("ecommerce/admin/organisations", { params: d });
      b.data?.success && (oe.value = b.data.data || [], ae.value = b.data.pagination || null);
    } catch (d) {
      console.error("Failed to fetch organisations:", d), oe.value = [], ae.value = null;
    } finally {
      le.value = !1;
    }
  }
  async function _(m) {
    try {
      return (await B.get("ecommerce/admin/organisations", { params: { id: m } })).data?.data?.[0] || null;
    } catch (x) {
      return console.error("Failed to fetch organisation by id:", x), null;
    }
  }
  async function I(m, x) {
    if (we.value = !!m, xe.value = x || null, !m) {
      J.value = !0;
      return;
    }
    if (!_e) {
      if (_e = !0, J.value = !1, g(), !P.value && x) {
        const d = await _(x);
        d && o(d);
      }
      J.value = !0;
    }
  }
  function o(m) {
    P.value = m, m ? sessionStorage.setItem("adminSelectedOrg", JSON.stringify(m)) : sessionStorage.removeItem("adminSelectedOrg");
  }
  function C() {
    P.value = null, sessionStorage.removeItem("adminSelectedOrg");
  }
  function g() {
    const m = sessionStorage.getItem("adminSelectedOrg");
    if (m)
      try {
        P.value = JSON.parse(m);
      } catch {
        sessionStorage.removeItem("adminSelectedOrg");
      }
  }
  function D() {
    return P.value ? { orgId: P.value._id } : {};
  }
  return {
    // State
    selectedOrg: P,
    organisations: oe,
    pagination: ae,
    loading: le,
    searchQuery: ye,
    // Computed
    isManagingOtherOrg: e,
    currentOrgId: t,
    currentOrgName: p,
    mustSelectStore: n,
    // Methods
    fetchOrganisations: L,
    fetchOrgById: _,
    initAdminSelection: I,
    selectOrg: o,
    clearSelection: C,
    restoreSelection: g,
    getAdminQueryParams: D
  };
}
const Q = k("production");
function He() {
  const e = u(() => Q.value === "test");
  function n(p) {
    Q.value = p, sessionStorage.setItem("ecommerceMode", p);
  }
  function t() {
    const p = sessionStorage.getItem("ecommerceMode");
    (p === "test" || p === "production") && (Q.value = p);
  }
  return {
    currentMode: Q,
    isTestMode: e,
    setMode: n,
    restoreMode: t
  };
}
const Ce = k(!1);
let ne = null;
function Je(e) {
  if (!(!e || Ce.value)) {
    if (!ne) {
      ne = e;
      return;
    }
    e !== ne && (Ce.value = !0);
  }
}
const { addNotice: Qe } = Ue(), V = {
  retries: 3,
  factor: 2,
  minTimeout: 1e3,
  maxTimeout: 1e4
}, B = Fe.create({
  withCredentials: !0,
  baseURL: "https://api.cutlistevo.com/",
  timeout: 5e3
}), { selectedOrg: De } = Ke(), { currentMode: Ye } = He();
B.interceptors.request.use((e) => {
  const n = {};
  return De.value?._id && (n.orgId = De.value._id), Ye.value === "test" && (n.mode = "test"), Object.keys(n).length && (e.params = { ...n, ...e.params }), e;
});
function Xe(e) {
  if (!e.response) return !0;
  const n = e.response.status;
  return n >= 500 && n < 600;
}
function Ze(e) {
  const n = V.minTimeout * Math.pow(V.factor, e), t = n * 0.2 * Math.random();
  return Math.min(n + t, V.maxTimeout);
}
function et(e) {
  return new Promise((n) => setTimeout(n, e));
}
B.interceptors.response.use(
  (e) => (Je(e.headers["x-app-version"]), e),
  async (e) => {
    const n = e.config, t = n?.url || "", p = t.includes("/user") || t.endsWith("user");
    if (Xe(e) && n && (n.__retryCount = n.__retryCount || 0, n.__retryCount < V.retries)) {
      n.__retryCount++;
      const L = Ze(n.__retryCount - 1);
      return Qe({
        message: `Connection issue, retrying in ${Math.round(L / 1e3)}s... (${n.__retryCount}/${V.retries})`,
        type: "warning"
      }), await et(L), B.request(n);
    }
    if (!e.response)
      return console.error("Request error:", e.message), Promise.reject(e);
    switch (e.response.status) {
      case 400:
        p ? console.log("User authentication: No valid session") : console.error("Bad request (400):", t);
        break;
      case 401:
        p ? console.log("User authentication: Token expired or invalid") : console.error("Unauthorized access (401):", t);
        break;
      case 403:
        p ? console.log("User authentication: Access denied") : console.error("Forbidden access (403):", t);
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
function tt(e) {
  const { payload: n, selection: t, decorSearch: p } = e, L = u(() => e.suggestedDecor?.value ?? ""), _ = u(() => n.value?.levelDefs ?? []), I = u(() => (n.value?.decors.length ?? 0) > 0), o = u(() => (n.value?.widths.length ?? 0) > 0), C = u(() => (n.value?.thicknesses.length ?? 0) > 0), g = u(() => n.value?.decors.length ?? 0), D = u(() => {
    if (!n.value) return [];
    const c = p.value.trim().toLowerCase(), a = [...n.value.decors];
    if (L.value) {
      const y = a.findIndex((w) => w.value === L.value);
      if (y > 0) {
        const [w] = a.splice(y, 1);
        a.unshift(w);
      }
    }
    return c ? a.filter((y) => y.name.toLowerCase().includes(c) || y.value.toLowerCase().includes(c)) : a;
  }), m = u(() => {
    if (!t.value.decor || !n.value) return null;
    const c = n.value.decors.find((a) => a.value === t.value.decor);
    return c || { value: t.value.decor, name: t.value.decor };
  }), x = u(() => I.value ? 1 : 0), d = u(() => x.value + _.value.length), b = u(() => d.value + (o.value ? 1 : 0)), T = u(() => {
    const c = n.value;
    return c ? c.rows.map((a) => {
      const y = [];
      I.value && y.push(a.decor?.name ?? "");
      for (let w = 0; w < _.value.length; w++) y.push(a.levels[w] ?? "");
      return o.value && y.push(a.width !== void 0 ? String(a.width) : ""), C.value && y.push(a.thickness !== void 0 ? String(a.thickness) : ""), y;
    }) : [];
  }), R = u(() => {
    const c = t.value, a = [];
    I.value && a.push(c.decor);
    for (let y = 0; y < _.value.length; y++) a.push(c.levels?.[y]);
    return o.value && a.push(c.width !== void 0 ? String(c.width) : void 0), C.value && a.push(c.thickness !== void 0 ? String(c.thickness) : void 0), a;
  }), z = u(() => _.value.map((c, a) => se(T.value, x.value + a, R.value).sort())), E = u(() => o.value ? se(T.value, d.value, R.value).map(Number).sort((c, a) => c - a) : []), F = u(() => C.value ? se(T.value, b.value, R.value).map(Number).sort((c, a) => c - a) : []), j = u(() => z.value.map((c) => c.map((a) => ({ value: a, label: a || "(default)" })))), W = u(() => F.value.map((c) => ({ value: c, label: `${c} mm` }))), q = u(() => {
    const c = n.value, a = t.value;
    if (!c || I.value && !a.decor) return null;
    for (let w = 0; w < _.value.length; w++) if (a.levels?.[w] === void 0) return null;
    return o.value && a.width === void 0 || C.value && a.thickness === void 0 ? null : c.rows.find((w) => (!I.value || (w.decor?.name ?? "") === a.decor) && _.value.every((Y, A) => (w.levels[A] ?? "") === (a.levels?.[A] ?? "")) && (!o.value || w.width === a.width) && (!C.value || w.thickness === a.thickness))?.code ?? null;
  }), G = u(() => !!t.value.decor || (t.value.levels?.some((c) => c !== void 0) ?? !1) || t.value.width !== void 0 || t.value.thickness !== void 0);
  return {
    levelDefs: _,
    hasDecor: I,
    hasWidth: o,
    hasThickness: C,
    decorOptionCount: g,
    filteredDecors: D,
    selectedDecorOption: m,
    levelAvailable: z,
    availableWidths: E,
    availableThicknesses: F,
    levelOptions: j,
    thicknessOptions: W,
    resolvedCode: q,
    isPartial: G
  };
}
const st = { class: "catalogue-banding-picker levels-picker" }, ot = {
  key: 0,
  class: "cbp-error"
}, at = {
  key: 0,
  class: "cbp-row cbp-row--decor"
}, lt = ["for"], nt = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-count"
}, rt = ["id"], ct = {
  key: 0,
  class: "cbp-decor-selected"
}, it = ["src"], ut = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, dt = { class: "cbp-decor-selected-meta" }, vt = { class: "cbp-decor-name" }, ft = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, mt = {
  key: 1,
  class: "cbp-decor-placeholder"
}, ht = { class: "cbp-decor-search-wrap" }, pt = ["placeholder"], gt = {
  class: "cbp-decor-list",
  role: "listbox"
}, kt = {
  key: 1,
  class: "cbp-decor-empty"
}, bt = ["aria-selected", "onMousedown", "onMouseenter"], yt = ["src"], wt = {
  key: 1,
  class: "cbp-decor-thumb cbp-decor-thumb--empty"
}, xt = { class: "cbp-decor-option-meta" }, _t = { class: "cbp-decor-option-main" }, Ct = { class: "cbp-decor-name" }, Dt = {
  key: 0,
  class: "c-badge c-badge--light c-badge--sm cbp-decor-code"
}, St = {
  key: 0,
  class: "c-loz c-loz--col-2 c-loz--xs cbp-decor-suggested-badge"
}, It = ["for"], Ot = {
  key: 0,
  class: "c-field-action extras-field-group cbp-row"
}, Lt = ["for"], Pt = {
  key: 2,
  class: "cbp-resolved cbp-resolved--partial"
}, Mt = /* @__PURE__ */ Se({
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
  setup(e, { emit: n }) {
    const t = e, p = n, L = u(() => t.payload?.definedFieldLabels?.decor?.trim() || t.decorLabel || S("ecommerce.levelsPicker.decor_label")), _ = u(() => t.payload?.definedFieldLabels?.thickness?.trim() || t.thicknessLabel || `${S("ecommerce.picker.thickness")} (mm)`), I = u(() => t.payload), o = k({ ...t.modelValue }), C = k(""), g = k(!1), D = k(0), m = u(() => t.suggestedDecor), x = k(), d = k(), b = k(), { floatingStyles: T, teleportTarget: R, syncFloatingFont: z } = Ne(
      x,
      d,
      {
        sizeApply({ rects: s, availableWidth: l, availableHeight: r, elements: f }) {
          const U = s.reference.width, $e = Math.min(l, Math.max(U, 420));
          Object.assign(f.floating.style, {
            maxHeight: `${Math.max(240, r)}px`,
            minWidth: `${U}px`,
            width: `${$e}px`,
            maxWidth: `${l}px`
          });
        }
      },
      g
    );
    $(() => t.modelValue, (s) => {
      o.value = { ...s };
    }, { deep: !0 });
    function E() {
      p("update:modelValue", { ...o.value }), p("update:resolvedCode", ce.value);
    }
    const {
      levelDefs: F,
      hasDecor: j,
      hasWidth: W,
      hasThickness: q,
      decorOptionCount: G,
      filteredDecors: c,
      selectedDecorOption: a,
      levelAvailable: y,
      availableWidths: w,
      availableThicknesses: Y,
      levelOptions: A,
      thicknessOptions: Ie,
      resolvedCode: ce,
      isPartial: Oe
    } = tt({
      payload: I,
      selection: o,
      decorSearch: C,
      suggestedDecor: m
    });
    function X(s) {
      return s === 0 ? !j.value || !!o.value.decor : o.value.levels?.[s - 1] !== void 0;
    }
    function Le(s) {
      if (s === 0) return S("ecommerce.levelsPicker.decor_first");
      const l = F.value[s - 1]?.label ?? S("ecommerce.levelsPicker.previous_option");
      return S("ecommerce.levelsPicker.previous_first", { label: l });
    }
    const Z = u(() => (!W.value || o.value.width !== void 0) && F.value.every((s, l) => o.value.levels?.[l] !== void 0));
    $(y, (s) => {
      for (let l = 0; l < s.length; l++)
        if (X(l) && o.value.levels?.[l] === void 0 && s[l].length === 1) {
          de(l, String(s[l][0]));
          return;
        }
    }, { immediate: !0, deep: !0 }), $(w, (s) => {
      if (!W.value || !F.value.every((r, f) => o.value.levels?.[f] !== void 0)) return;
      const l = o.value.width;
      if (!(l !== void 0 && s.includes(l)))
        if (s.length > 0) {
          const r = t.stockThickness, f = typeof r == "number" && Number.isFinite(r) ? s.find((U) => U >= r) : void 0;
          ve(f ?? s[0]);
        } else l !== void 0 && ve(void 0);
    }, { immediate: !0 }), $(Y, (s) => {
      q.value && Z.value && o.value.thickness === void 0 && s.length === 1 && fe(String(s[0]));
    }, { immediate: !0 });
    let ee = !1;
    $([I, () => t.initialCode, () => t.suggestedDecor], ([s, l]) => {
      if (!(!s || ee)) {
        if (l) {
          const r = s.rows.find((f) => f.code === l);
          if (r) {
            o.value = {
              decor: r.decor?.name,
              levels: [...r.levels],
              width: r.width,
              thickness: r.thickness
            }, ee = !0, E();
            return;
          }
        }
        t.suggestedDecor && !o.value.decor && (o.value = { decor: t.suggestedDecor, levels: [], width: void 0, thickness: void 0 }, ee = !0, E());
      }
    }, { immediate: !0 });
    function ie(s) {
      o.value = { decor: s, levels: [], width: void 0, thickness: void 0 }, K(), E();
    }
    function ue() {
      g.value = !0, C.value = "", We(() => {
        z(), b.value?.focus();
        const s = c.value, l = o.value.decor;
        D.value = l ? Math.max(0, s.findIndex((r) => r.value === l)) : 0;
      });
    }
    function K() {
      g.value = !1, C.value = "";
    }
    function Pe() {
      p("engage"), g.value ? K() : ue();
    }
    function Me(s) {
      (s.key === "Enter" || s.key === " " || s.key === "ArrowDown") && (s.preventDefault(), p("engage"), ue());
    }
    function Te(s) {
      const l = c.value;
      switch (s.key) {
        case "ArrowDown":
          s.preventDefault(), D.value < l.length - 1 && D.value++;
          break;
        case "ArrowUp":
          s.preventDefault(), D.value > 0 && D.value--;
          break;
        case "Enter":
          s.preventDefault(), l[D.value] && ie(l[D.value].value);
          break;
        case "Escape":
          s.preventDefault(), K();
          break;
      }
    }
    $(c, () => {
      D.value = 0;
    });
    function te(s) {
      if (!g.value) return;
      const l = s.target;
      x.value?.contains(l) || d.value?.contains(l) || K();
    }
    $(g, (s) => {
      s ? document.addEventListener("mousedown", te) : document.removeEventListener("mousedown", te);
    }), Re(() => {
      document.removeEventListener("mousedown", te);
    });
    function de(s, l) {
      const r = [...o.value.levels ?? []];
      r[s] = l;
      for (let f = s + 1; f < F.value.length; f++) r[f] = void 0;
      o.value = { ...o.value, levels: r, width: void 0, thickness: void 0 }, E();
    }
    function ve(s) {
      o.value = { ...o.value, width: s, thickness: void 0 }, E();
    }
    function fe(s) {
      const l = s === "" ? void 0 : Number(s);
      o.value = { ...o.value, thickness: Number.isFinite(l) ? l : void 0 }, E();
    }
    return (s, l) => (v(), h("div", st, [
      e.error ? (v(), h("div", ot, O(e.error), 1)) : (v(), h(H, { key: 1 }, [
        e.showDecor || i(j) ? (v(), h("div", at, [
          M("label", {
            class: "cbp-label",
            for: `${e.id}-decor`
          }, [
            Be(O(L.value) + " ", 1),
            i(G) ? (v(), h("span", nt, O(i(G)), 1)) : N("", !0)
          ], 8, lt),
          M("div", {
            id: `${e.id}-decor`,
            ref_key: "triggerRef",
            ref: x,
            class: pe(["cbp-decor-trigger", { focused: g.value, empty: !o.value.decor }]),
            tabindex: "0",
            onClick: Pe,
            onKeydown: Me
          }, [
            i(a) ? (v(), h("div", ct, [
              i(a).imageUrl ? (v(), h("img", {
                key: 0,
                src: i(a).imageUrl,
                class: "cbp-decor-thumb",
                alt: ""
              }, null, 8, it)) : (v(), h("span", ut, O(i(a).name.slice(0, 2).toUpperCase()), 1)),
              M("span", dt, [
                M("span", vt, O(i(a).name), 1),
                i(a).value !== i(a).name ? (v(), h("span", ft, O(i(a).value), 1)) : N("", !0)
              ])
            ])) : (v(), h("span", mt, O(m.value ? i(S)("ecommerce.levelsPicker.decor_placeholder_suggested") : i(S)("ecommerce.levelsPicker.decor_placeholder")), 1))
          ], 42, rt),
          (v(), re(Ae, {
            to: i(R),
            disabled: !i(R)
          }, [
            g.value ? (v(), h("div", {
              key: 0,
              ref_key: "floatingRef",
              ref: d,
              class: "cbp-decor-dropdown",
              style: Ve(i(T)),
              onMousedown: l[2] || (l[2] = ge(() => {
              }, ["self", "prevent"]))
            }, [
              M("div", ht, [
                ze(M("input", {
                  ref_key: "searchRef",
                  ref: b,
                  "onUpdate:modelValue": l[0] || (l[0] = (r) => C.value = r),
                  type: "text",
                  class: "cbp-decor-search",
                  placeholder: i(S)("ecommerce.levelsPicker.search_placeholder"),
                  onKeydown: Te
                }, null, 40, pt), [
                  [je, C.value]
                ])
              ]),
              M("div", gt, [
                e.loading && !e.payload ? (v(), re(Ee, {
                  key: 0,
                  size: "small",
                  label: i(S)("ecommerce.levelsPicker.loading"),
                  class: "cbp-decor-empty"
                }, null, 8, ["label"])) : i(c).length === 0 ? (v(), h("div", kt, O(i(S)("ecommerce.levelsPicker.no_match")), 1)) : N("", !0),
                (v(!0), h(H, null, ke(i(c).slice(0, 200), (r, f) => (v(), h("div", {
                  key: r.value,
                  class: pe(["cbp-decor-option", {
                    highlighted: f === D.value,
                    selected: o.value.decor === r.value,
                    suggested: r.value === m.value
                  }]),
                  role: "option",
                  "aria-selected": o.value.decor === r.value,
                  onMousedown: ge((U) => ie(r.value), ["prevent"]),
                  onMouseenter: (U) => D.value = f
                }, [
                  r.imageUrl ? (v(), h("img", {
                    key: 0,
                    src: r.imageUrl,
                    class: "cbp-decor-thumb cbp-decor-thumb--lazy",
                    loading: "lazy",
                    alt: "",
                    onLoad: l[1] || (l[1] = (U) => U.target.classList.add("cbp-decor-thumb--loaded"))
                  }, null, 40, yt)) : (v(), h("span", wt, O(r.name.slice(0, 2).toUpperCase()), 1)),
                  M("div", xt, [
                    M("div", _t, [
                      M("span", Ct, O(r.name), 1),
                      r.value !== r.name ? (v(), h("span", Dt, O(r.value), 1)) : N("", !0)
                    ]),
                    r.value === m.value ? (v(), h("span", St, O(i(S)("ecommerce.levelsPicker.matches_material")), 1)) : N("", !0)
                  ])
                ], 42, bt))), 128))
              ])
            ], 36)) : N("", !0)
          ], 8, ["to", "disabled"]))
        ])) : N("", !0),
        e.payload ? (v(), h(H, { key: 1 }, [
          (v(!0), h(H, null, ke(i(F), (r, f) => (v(), h("div", {
            key: f,
            class: "c-field-action extras-field-group cbp-row"
          }, [
            M("label", {
              class: "extras-location-label",
              for: `${e.id}-level-${f}`
            }, O(r.label), 9, It),
            be(me, {
              id: `${e.id}-level-${f}`,
              type: "select",
              "enable-label": !1,
              value: o.value.levels?.[f] ?? "",
              options: i(A)[f],
              disabled: !X(f) || i(A)[f].length === 0,
              text: { select: X(f) ? i(S)("ecommerce.levelsPicker.pick_level", { label: r.label }) : Le(f) },
              output: "string",
              "onUpdate:value": (U) => de(f, String(U ?? ""))
            }, null, 8, ["id", "value", "options", "disabled", "text", "onUpdate:value"])
          ]))), 128)),
          i(q) ? (v(), h("div", Ot, [
            M("label", {
              class: "extras-location-label",
              for: `${e.id}-thickness`
            }, O(_.value), 9, Lt),
            be(me, {
              id: `${e.id}-thickness`,
              type: "select",
              "enable-label": !1,
              value: o.value.thickness ?? "",
              options: i(Ie),
              disabled: !Z.value || i(Y).length === 0,
              text: { select: Z.value ? i(S)("ecommerce.levelsPicker.thickness_placeholder") : i(S)("ecommerce.levelsPicker.options_first") },
              output: "number",
              "onUpdate:value": l[3] || (l[3] = (r) => fe(r == null ? "" : String(r)))
            }, null, 8, ["id", "value", "options", "disabled", "text"])
          ])) : N("", !0)
        ], 64)) : N("", !0),
        !i(ce) && i(Oe) ? (v(), h("div", Pt, O(i(S)("ecommerce.levelsPicker.partial_hint")), 1)) : N("", !0)
      ], 64))
    ]));
  }
}), Tt = /* @__PURE__ */ Ge(Mt, [["__scopeId", "data-v-77236e94"]]), Bt = /* @__PURE__ */ Se({
  __name: "CatalogueBandingPicker",
  props: {
    modelValue: { default: () => ({}) },
    extraId: {},
    stockName: { default: "" },
    stockCode: { default: "" },
    stockMaterial: { default: "" },
    stockColor: { default: "" },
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
  setup(e, { emit: n }) {
    const t = e, p = n, L = u(() => ({
      name: t.stockName || void 0,
      code: t.stockCode || void 0,
      material: t.stockMaterial || void 0,
      color: t.stockColor || void 0
    })), _ = k(!1), I = k(""), o = k(null), C = u(() => o.value && he(o.value, L.value)?.value || ""), g = k(!1);
    function D() {
      g.value = !0;
    }
    $(() => t.initialCode, (d) => {
      d && !g.value && (g.value = !0);
    }, { immediate: !0 }), $(() => t.showDecor, (d) => {
      !d && !g.value && (g.value = !0);
    }, { immediate: !0 });
    function m(d) {
      if (d && typeof d == "object") {
        const b = d.response?.data?.error;
        if (typeof b == "string") return b;
      }
      return "";
    }
    async function x() {
      if (!t.extraId) {
        o.value = null;
        return;
      }
      _.value = !0, I.value = "";
      try {
        o.value = await qe(B, t.extraId, t.stockThickness, t.maxGap);
      } catch (d) {
        I.value = m(d) || S("ecommerce.levelsPicker.load_failed"), o.value = null;
      } finally {
        _.value = !1;
      }
    }
    return $(
      [() => t.extraId, () => t.stockThickness, () => t.maxGap, g],
      () => {
        g.value && x();
      },
      { immediate: !0 }
    ), $(o, (d) => {
      if (!t.debug || !d) return;
      const b = he(d, L.value);
      console.log("[CatalogueBandingPicker] decor match", {
        extraId: t.extraId,
        stockIdentity: L.value,
        match: b || null,
        decorCount: d.decors.length,
        sampleDecors: d.decors.slice(0, 3).map((T) => T.value)
      }), b || console.log("[CatalogueBandingPicker] no auto-hydration", { stockIdentity: L.value });
    }), (d, b) => (v(), re(Tt, {
      payload: o.value,
      loading: _.value,
      error: I.value,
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
      onEngage: D,
      "onUpdate:modelValue": b[0] || (b[0] = (T) => p("update:modelValue", T)),
      "onUpdate:resolvedCode": b[1] || (b[1] = (T) => p("update:resolvedCode", T))
    }, null, 8, ["payload", "loading", "error", "model-value", "initial-code", "suggested-decor", "stock-thickness", "show-decor", "tid-prefix", "id", "part-index", "scope", "debug"]));
  }
});
export {
  Bt as default
};
