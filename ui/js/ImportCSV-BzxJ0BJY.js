/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { G as de, o as T, c as B, d as I, t as z, w as G, f as ue, j as me, l as fe, m as pe, u as K, b as he, s as b, x as Y } from "./vendor-vue-D2NeXQ69.js";
import { P as ge } from "./vendor-DrV3OrSj.js";
import { $ as S } from "./NestingShape-CPEuq32f.js";
import { _ as ye } from "./Launch-BVPT4LZt.js";
import { u as be } from "./EcommerceCalculator-8t8wG_Ew.js";
import { t as i } from "./i18n-PbSHxUgF.js";
const ve = {
  name: "Drop",
  props: {
    requiredType: {
      type: String,
      default: ""
    },
    label: {
      type: String,
      default: "Drop file here"
    },
    thinking: {
      type: Boolean,
      default: !1
    },
    maxFiles: {
      type: Number,
      default: 1
    },
    /**
     * How to read the dropped file. Binary formats — binary STL, GLB, 3MF,
     * binary PLY — cannot go through readAsText at all.
     */
    readAs: {
      type: String,
      default: "text",
      validator: (o) => o === "text" || o === "arrayBuffer"
    },
    /** `accept` attribute for the file picker, e.g. '.obj,.stl'. */
    accept: {
      type: String,
      default: ""
    }
  },
  emits: ["drop"],
  data() {
    return {
      dropClass: null,
      events: ["dragenter", "dragover", "dragleave", "dragend", "drop"],
      loadingProgress: 0,
      files: de([])
    };
  },
  mounted() {
    this.events.forEach((o) => {
      this.$el.addEventListener(o, this.eventHandler);
    });
  },
  unmounted() {
    this.events.forEach((o) => {
      this.$el.removeEventListener(o, this.eventHandler);
    });
  },
  methods: {
    readFileAsync(o) {
      return new Promise((c, h) => {
        const l = new FileReader();
        l.onloadend = () => {
          c(l.result);
        }, l.onerror = h, this.readAs === "arrayBuffer" ? l.readAsArrayBuffer(o) : l.readAsText(o);
      });
    },
    browse() {
      this.thinking || this.$refs.fileInput?.click();
    },
    async onSelect(o) {
      const c = [...o.target?.files ?? []];
      c.length && (await this.process(c), o.target && (o.target.value = ""));
    },
    async onDrop(o) {
      await this.process([...o.dataTransfer.files]);
    },
    async process(o) {
      if (this.maxFiles && o.length > this.maxFiles) {
        alert(`You can only drop ${this.maxFiles} file${this.maxFiles > 1 ? "s" : ""} at a time`);
        return;
      }
      this.requiredType && (o.every((c) => c.type === this.requiredType) || alert("We did not detect a valid file type - this might be safe to ignore")), this.files.length = 0;
      for (let c = 0; c < o.length; c++) {
        const h = o[c];
        let l;
        try {
          l = await this.readFileAsync(h);
        } catch (g) {
          console.error(g), alert(`Error reading file ${c + 1}`);
          return;
        }
        const C = {
          data: l,
          name: h.name
        };
        this.files.push(C);
        const p = c / o.length * 100;
        this.loadingProgress = p;
      }
      this.$emit("drop", this.readAs === "arrayBuffer" ? this.files.slice() : structuredClone(this.files)), this.files.length = 0;
    },
    eventHandler(o) {
      this.dropClass = o?.type ?? null, o.preventDefault();
    }
  }
}, we = ["accept", "multiple"];
function ke(o, c, h, l, C, p) {
  return T(), B("div", {
    id: "drop",
    class: ue({ thinking: h.thinking, [C.dropClass]: !0 }),
    onDrop: c[1] || (c[1] = G((...g) => p.onDrop && p.onDrop(...g), ["prevent"])),
    onClick: c[2] || (c[2] = (...g) => p.browse && p.browse(...g))
  }, [
    I("div", null, z(h.thinking ? "Loading, please wait..." : h.label), 1),
    I("input", {
      ref: "fileInput",
      type: "file",
      class: "drop-file-input",
      accept: h.accept || void 0,
      multiple: h.maxFiles !== 1,
      onChange: c[0] || (c[0] = (...g) => p.onSelect && p.onSelect(...g))
    }, null, 40, we)
  ], 34);
}
const _e = /* @__PURE__ */ ye(ve, [["render", ke]]), Ce = { id: "import-file" }, Oe = /* @__PURE__ */ me({
  __name: "ImportCSV",
  props: {
    numberFormat: {
      type: String,
      default: "decimal"
    },
    bandingOptions: {
      type: [Object, Array],
      default: () => []
    },
    finishOptions: {
      type: [Object, Array],
      default: () => []
    },
    bandingLabels: {
      type: Array,
      default: () => []
    },
    finishLabels: {
      type: Array,
      default: () => []
    },
    customFields: {
      type: Array,
      default: () => []
    },
    showTemplate: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["error", "import"],
  setup(o, { emit: c }) {
    const { addNotice: h } = be(), l = o, C = c, p = b([]), g = b([]), x = b([]), A = b([]), v = b({}), P = b([]), M = b(!1), N = b(null), R = b(null), j = b({}), O = [
      "l",
      "w",
      "t",
      "q",
      "orientationLock",
      "name",
      "material",
      "code",
      "banding",
      "finish",
      "cost"
    ], H = Y(() => {
      if (Object.keys(j.value).length === p.value.length)
        return j.value;
      const e = {};
      return p.value.forEach((t, a) => {
        e[a] = {};
        for (const [r, n] of Object.entries(t)) {
          if (!O.includes(r)) continue;
          const d = Q(r, n);
          (d === !0 || d === !1) && (e[a][r] = d);
        }
      }), j.value = e, e;
    }), J = Y(() => l.customFields.map((e) => e.label)), $ = (e, t) => {
      if (!t || Array.isArray(t) && t.length === 0 || typeof t == "object" && Object.keys(t).length === 0)
        return;
      const a = (Array.isArray(t), t), r = (Array.isArray(a), Object.keys(a));
      if (r.length === 0)
        return;
      const n = [[]];
      r.forEach((s) => {
        const m = a[s], f = [];
        n.forEach((y) => {
          Array.isArray(m) && m.forEach((u) => f.push([...y, u]));
        }), n.splice(0, n.length, ...f);
      });
      const d = /* @__PURE__ */ new Set();
      n.forEach((s) => d.add(s.join("|").toLowerCase())), e === "banding" ? N.value = d : R.value = d;
    }, Q = (e, t) => {
      if (t === "???") return !0;
      function a(n) {
        return n ? (n = n?.trim()?.toLowerCase(), n === "l" || n === "w") : !0;
      }
      const r = {
        banding: (n) => U(n, N.value, "banding"),
        finish: (n) => U(n, R.value, "finish"),
        orientationLock: a
      };
      return e in r ? r[e](t) : null;
    }, U = (e, t, a) => {
      if (e = E(e), !e) return !0;
      const r = e.split(","), n = r.every((d) => {
        if (!d) return !0;
        const s = d.toLowerCase();
        return t.has(s) ? !0 : Array.from(t).some((f) => f.startsWith(s + "|") || f === s);
      });
      if (!n) {
        const d = r.filter((s) => {
          if (!s) return !1;
          const m = s.toLowerCase();
          return t.has(m) ? !1 : !Array.from(t).some((f) => f.startsWith(m + "|") || f === m);
        });
        console.log(`Valid ${a} choices...`), console.log(Array.from(t).join()), console.log(`The following ${a} choices are invalid`, d), h({
          type: "error",
          message: i("errors.validation.options_invalid", [i(`woodwork.${a}`).toLowerCase()]),
          additional: d
        });
      }
      return n;
    }, X = (e, t) => {
      const a = H.value[t]?.banding !== !1, r = H.value[t]?.finish !== !1, n = !!e.banding, d = !!e.finish;
      if (!n && !d)
        return;
      const s = {};
      if (a && n) {
        const m = E(e.banding);
        if (m) {
          const f = m.split(","), y = ["l1", "l2", "w1", "w2"], u = {};
          f.forEach((w, k) => {
            if (w && w.trim() && y[k]) {
              const _ = w.trim();
              if (_.includes("|") && l.bandingLabels.length > 1) {
                const F = _.split("|"), D = {};
                l.bandingLabels.forEach((V, L) => {
                  F[L] && (D[V] = F[L]);
                }), u[y[k]] = D;
              } else
                u[y[k]] = _;
            }
          }), Object.keys(u).length > 0 && (s.banding = { sides: u });
        }
      }
      if (r && d) {
        const m = E(e.finish);
        if (m) {
          const f = m.split(","), y = ["a", "b"], u = {};
          f.forEach((w, k) => {
            if (w && w.trim() && y[k]) {
              const _ = w.trim();
              if (_.includes("|") && l.finishLabels.length > 1) {
                const F = _.split("|"), D = {};
                l.finishLabels.forEach((V, L) => {
                  F[L] && (D[V] = F[L]);
                }), u[y[k]] = D;
              } else
                u[y[k]] = _;
            }
          }), Object.keys(u).length > 0 && (s.finish = { faces: u });
        }
      }
      return Object.keys(s).length > 0 ? s : void 0;
    }, Z = () => p.value.map((e, t) => ({
      l: l.numberFormat === "decimal" ? S(e.l) : e.l,
      w: l.numberFormat === "decimal" ? S(e.w) : e.w,
      t: l.numberFormat === "decimal" ? S(e.t) : e.t,
      q: typeof e.q == "string" ? parseInt(e.q, 10) : e.q,
      orientationLock: e.orientationLock,
      name: e.name,
      material: e.material,
      code: e.code || void 0,
      extras: X(e, t),
      customData: le(e)
    })), ee = (e) => {
      const t = e?.[0]?.data;
      t && ge.parse(t, {
        header: !1,
        dynamicTyping: !1,
        worker: !0,
        complete: (a) => re(a),
        error: () => C("error")
      });
    }, W = {
      l: ["600", "800", "400", "1200"],
      w: ["400", "600", "300", "800"],
      t: ["18", "18", "12", "25"],
      q: ["2", "4", "6", "1"],
      name: [
        i("ecommerce.upload.example_part_side_panel"),
        i("ecommerce.upload.example_part_top"),
        i("ecommerce.upload.example_part_shelf"),
        i("ecommerce.upload.example_part_back")
      ],
      material: [
        i("ecommerce.upload.example_material_mdf"),
        i("ecommerce.upload.example_material_mdf"),
        i("ecommerce.upload.example_material_plywood"),
        i("ecommerce.upload.example_material_mdf")
      ],
      code: ["MDF001", "MDF001", "PLY002", "MDF002"],
      orientationLock: ["", "l", "", "w"],
      banding: ["", "oak,oak,,", "", ""],
      finish: ["", "", "matt,gloss", ""],
      cost: ["", "", "", ""]
    }, te = ["banding", "finish", "planing", "machining"], q = O.filter((e) => !te.includes(e)), ae = () => {
      const e = l.customFields.map((s) => s.label), t = [...q, ...e], a = q.map((s) => W[s]?.length || 0), r = Math.max(4, ...a), n = (s) => s.includes(",") ? `"${s.replace(/"/g, '""')}"` : s, d = [];
      for (let s = 0; s < r; s++) {
        const m = q.map((y) => {
          const u = W[y];
          return !u || u.length === 0 ? "" : n(u[s] ?? u[u.length - 1]);
        }), f = e.map(() => "");
        d.push([...m, ...f].join(","));
      }
      return [t.join(","), ...d].join(`
`);
    }, ne = () => {
      const e = ae(), t = new Blob([e], { type: "text/csv" }), a = URL.createObjectURL(t), r = document.createElement("a");
      r.href = a, r.download = i("ecommerce.upload.template_filename"), document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(a);
    }, re = (e) => {
      g.value = e.data.filter((t) => t.some((a) => a)), x.value = g.value[0], v.value = {};
      for (let t = x.value.length; t--; ) {
        const a = x.value[t], r = se(a);
        r ? v.value[t] = r : (v.value[t] = null, J.value.includes(a) && (v.value[t] = "customData." + l.customFields.find((n) => n.label === a).id));
      }
      oe(), g.value.shift(), ie(), ce();
    }, se = (e) => {
      const t = {
        l: ["length", "l", "len", "lng", "long", "lgth", "lg", i("l"), i("length")],
        w: ["width", "w", "wd", "wide", "height", "h", "ht", "high", i("w"), i("width")],
        t: ["thickness", "t", "th", "depth", "dp", "dpth", "thk", "thick", i("t"), i("thickness")],
        name: ["name", "nom", "n", "nm", "nme", "label", "lbl", "description", "desc", i("name")],
        q: ["quantity", "qty", "q", "quant", "qnty", "qnt", i("quantity"), i("q"), "count"],
        material: ["material", "mat", "m", "matl", "mtl", "mtrl", "mtr", i("quantity")],
        code: ["code", "sku", "product_code", "productcode", "item_code", "itemcode", "ref", "reference", i("code")],
        orientationLock: ["rotation", "rot", "ro", "r", "o", "orientation", "orient", "or", "direction", "dir", i("orientation")],
        banding: ["b", "banding", "band", "ba", "bnd", "edging", "edge", "edn", i("banding")],
        finish: ["finish", "paint"],
        cost: ["cost", "price", "unit_price", "unitprice"]
      }, a = Object.entries(t).reduce(
        (r, [n, d]) => (d.some((s) => e && e.toLowerCase() === s) && r.push(n), r),
        []
      );
      return a.length > 1 ? null : a[0];
    }, oe = () => {
      M.value = !1, A.value = Object.values(v.value).map((t) => !t || t === "N" ? null : O.includes(t) ? t : (M.value = !0, null));
      const e = A.value.filter((t, a) => A.value.indexOf(t) !== a);
      P.value = e.map((t) => A.value.reduce(
        (a, r, n) => (r && r === t && a.push(n), a),
        []
      ));
    }, E = (e) => e && e.replace(/\s*,\s*/g, ","), ie = () => {
      const e = g.value.map((t) => {
        const a = {};
        return x.value.forEach((r, n) => {
          if (P.value.flat().includes(n))
            return a[v.value[n]] = "???";
          a[v.value[n]] = t[n];
        }), a;
      });
      p.value = e;
    }, le = (e) => {
      let t = {};
      for (let a in e)
        if (a.startsWith("customData.")) {
          let r = a.slice(11);
          t[r] = e[a];
        }
      return t;
    }, ce = () => {
      const e = Z();
      e?.length && C("import", e);
    };
    return fe(() => {
      $("banding", l.bandingOptions), $("finish", l.finishOptions);
    }), (e, t) => (T(), B("div", Ce, [
      pe(_e, {
        label: K(i)("ecommerce.upload.drop_csv_here"),
        "required-type": "text/csv",
        onDrop: ee
      }, null, 8, ["label"]),
      o.showTemplate ? (T(), B("a", {
        key: 0,
        href: "#",
        class: "template-download-link",
        onClick: G(ne, ["prevent"])
      }, z(K(i)("ecommerce.upload.download_csv_template")), 1)) : he("", !0)
    ]));
  }
});
export {
  Oe as default
};
