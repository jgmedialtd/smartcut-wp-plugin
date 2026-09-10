import { t as f, s as g } from "./i18n-tp40YXJo.js";
import { t as y } from "./NestingShape-DaCRF7Yh.js";
import { j as _, o, c as i, n as l, d as m, t as p, b as c, F as w } from "./vendor-vue-DgWtLhNd.js";
import { _ as C } from "./Launch-7xpxi1jD.js";
const I = /* @__PURE__ */ _({
  __name: "InputIssues",
  props: {
    item: {
      type: Object,
      required: !0
    },
    numColumns: {
      type: Number,
      required: !0
    }
  },
  setup(d) {
    function u(r) {
      const t = r?.message ?? "";
      if (!t) return "";
      const e = r?.context || r?.params;
      let n = y(t, e);
      if (n === t && /^(errors|fields|extras|woodwork|validation)\./.test(t)) {
        const a = f(t, e);
        a && a !== t && (n = a);
      }
      return g(n);
    }
    const s = d;
    return (r, t) => (o(), i(w, null, [
      !s.item.isNew && s.item.issues?.filter((e) => e.type === "error")?.length ? (o(), i("div", {
        key: 0,
        class: "group issues",
        style: l({
          "grid-column-end": "span " + s.numColumns
        })
      }, [
        m("pre", null, p(s.item.issues.filter((e) => e.type === "error").flatMap((e) => u(e)).join(`
`)), 1)
      ], 4)) : c("", !0),
      !s.item.isNew && s.item.issues?.filter((e) => e.type === "warning")?.length ? (o(), i("div", {
        key: 1,
        class: "group warnings",
        style: l({
          "grid-column-end": "span " + s.numColumns
        })
      }, [
        m("pre", null, p(s.item.issues.filter((e) => e.type === "warning").flatMap((e) => u(e)).join(`
`)), 1)
      ], 4)) : c("", !0)
    ], 64));
  }
}), j = /* @__PURE__ */ C(I, [["__scopeId", "data-v-07dcb91c"]]);
export {
  j as default
};
