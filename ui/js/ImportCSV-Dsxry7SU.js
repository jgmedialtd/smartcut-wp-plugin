/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { G as de, o as E, c as P, d as U, t as z, w as J, f as me, j as pe, l as fe, m as he, u as G, b as ge, s as k, x as K } from "./vendor-vue-B_Fef1hD.js";
import { P as be } from "./vendor-DrV3OrSj.js";
import { $ as B } from "./NestingShape-Da-5_7HD.js";
import { _ as ke } from "./Launch-C-ays9Su.js";
import { u as we } from "./EcommerceCalculator-Dvk75DjR.js";
import { t as l } from "./i18n-CDHONd0V.js";
function Y(e) {
  return {
    picker: `catalogue-${e}-picker`,
    decorTrigger: (o = 0) => `catalogue-${e}-decor-trigger-${o}`,
    decorOption: (o = 0) => `catalogue-${e}-decor-option-${o}`,
    skuBadge: `catalogue-${e}-sku-badge`,
    allSides: (o) => `catalogue-${e}-all-sides-${o}`,
    // `axisName` is the level label, lower-cased + dashed (decor's
    // finish/material/thickness for banding; type/sheen for a finish library).
    axis: (o, d = 0) => `catalogue-${e}-axis-${o}-${d}`,
    edge: (o, d = 0) => `catalogue-${e}-edge-${o}-${d}`
  };
}
const ye = {
  checkout: {
    calculator: "checkout-calculator",
    calculateButton: "checkout-calculate-button",
    pageHeader: "checkout-page-header",
    addPart: "add-part",
    formulaConfigurator: "formula-configurator",
    payNow: "checkout-pay-now"
  },
  catalogue: {
    panel: "catalogue-panel",
    selectionConfirm: "catalogue-selection-confirm",
    // Per-card root for the stock filter / catalogue grid. Specs filter
    // by surrounding `byTest( …, TID.catalogue.stockCard )` instead of
    // the legacy `.stock-filter-card` class.
    stockCard: "catalogue-stock-card",
    searchInput: "catalogue-search-input",
    selectionBar: "catalogue-selection-bar",
    selectionCount: "catalogue-selection-count",
    // One badge id per extra type so specs can filter rows by which
    // extras the seeded material carries (`has banding`, `has finish`,
    // …) without relying on BEM modifier classes.
    extrasBadge: (e) => `catalogue-stock-card-extras-badge-${e}`
  },
  product: {
    basketToggle: "basket-toggle",
    basketCount: "basket-count",
    addToBasket: "add-to-basket",
    checkoutNow: "checkout-now",
    materialGroupPickers: "material-group-pickers",
    materialGroupPicker: (e) => `material-group-picker-${e}`
  },
  basket: {
    panel: "basket-panel",
    proceedToCheckout: "proceed-to-checkout"
  },
  order: {
    summary: "order-summary",
    costRow: (e) => `cost-row-${e}`,
    costRowValue: (e) => `cost-row-${e}-value`
  },
  extras: {
    row: (e, o) => `extras-row-${e}-${o}`,
    // Per-row toggle that opens / closes the inline ExtrasInputs panel
    // for a part. Replaces the legacy `[data-field="banding"][data-index="0"]`
    // attribute pair the recordings helper used to lean on.
    toggle: (e, o) => `extras-toggle-${e}-${o}`
  },
  // Per-part input fields stamped by CheckoutField.vue. The legacy
  // `id="part-l-0"` is preserved alongside `data-test` so existing
  // `<label for>` wiring and non-test consumers keep working.
  part: {
    l: (e) => `part-l-${e}`,
    w: (e) => `part-w-${e}`,
    q: (e) => `part-q-${e}`,
    t: (e) => `part-t-${e}`,
    material: (e) => `part-material-${e}`
  },
  //--------------------------------------------------------
  // CLE calculator app (/app) — the mixed material-type jobs surfaces.
  // See docs/architecture/mixed-material-jobs.md.
  //--------------------------------------------------------
  // The inputs widget: accordion sections, the union grid's cells, the
  // per-bucket caps footer and the calculate action.
  inputs: {
    /** Accordion heading toggles down the left-hand inputs widget. */
    section: (e) => `inputs-section-${e}`,
    /** The open body of a section (absent while collapsed). */
    sectionBody: (e) => `inputs-section-body-${e}`,
    /**
     * One grid cell of the union table. Carries `cell--na` when the field
     * is irrelevant for that row's own saw, and the field inside is disabled.
     */
    cell: (e, o, d) => `inputs-cell-${e}-${o}-${d}`,
    /**
     * A schema-driven field wrapper inside the grid. Mirrors the element's
     * legacy `id` (`stock-l-0`, `part-q-2`), stamped by InputField.vue —
     * so `TID.part.l( 0 )` and `TID.inputs.field( 'part', 'l', 0 )` agree.
     */
    field: (e, o, d) => `${e}-${o}-${d}`,
    addPart: "inputs-add-part",
    addStock: "inputs-add-stock",
    /** Per-bucket caps line under the parts list ("N / M parts · N / M nesting parts"). */
    capsSummary: "inputs-caps-summary",
    calculate: "calculate-button"
  },
  // CuttingSetupEditor — the shared Type / Optimisation / blade-width /
  // saw-settings surface. Rendered BOTH in the Inputs "Cutting" section
  // (job defaults) and inside the material edit dialog (per-material saw),
  // so specs scope it to one of those two roots.
  cutting: {
    editor: "cutting-setup",
    type: (e) => `cutting-type-${e}`,
    optimisation: (e) => `cutting-optimisation-${e}`,
    bladeWidth: "cutting-blade-width",
    sawToggle: "cutting-saw-toggle",
    sawBody: "cutting-saw-body"
  },
  // The floating notice stack (front-end/components/Notices.vue). One id per
  // notice type, so a spec can assert "no error surfaced" precisely.
  notices: {
    item: (e) => `notice-${e}`
  },
  // Materials list + edit dialog (shared by /app and /app/import-3d).
  materials: {
    section: "materials-section",
    list: "material-list",
    add: "material-add",
    row: (e) => `material-row-${e}`,
    edit: (e) => `material-row-edit-${e}`,
    remove: (e) => `material-row-remove-${e}`,
    name: (e) => `material-row-name-${e}`,
    /**
     * Cutting-identity chips on a row card: the material's own stock type,
     * a nesting badge, or the quiet "uses defaults" chip while it has no
     * saw of its own (mint-on-first-edit has not fired).
     */
    badge: (e, o) => `material-row-badge-${e}-${o}`
  },
  // The per-row material assignment: a read-only tag in the grid cell that
  // opens a small material + thickness picker. The trigger's id matches the
  // row field it replaces (`part-material-0` / `stock-material-0`), so
  // `TID.part.material( i )` addresses it too.
  materialPicker: {
    chip: (e) => `material-picker-chip-${e}`,
    thickness: (e) => `material-picker-thickness-${e}`,
    select: "material-picker-select",
    clear: "material-picker-clear",
    done: "material-picker-done"
  },
  // The nesting outline preview in the inputs grid's "shape" column, and the
  // enlarged view it opens (front-end/components/ShapePreviewDialog.vue).
  shapePreview: {
    /** The activatable preview cell, per part row. */
    trigger: (e) => `shape-preview-trigger-${e}`,
    dialog: "shape-preview-dialog",
    path: "shape-preview-path",
    dimensions: "shape-preview-dimensions"
  },
  materialDialog: {
    root: "material-edit-dialog",
    name: "material-edit-name",
    addThickness: "material-edit-add-thickness",
    thickness: (e) => `material-edit-thickness-${e}`,
    cutting: "material-edit-cutting",
    save: "material-edit-save",
    cancel: "material-edit-cancel"
  },
  // Results surfaces — per-stock truth reads the inlined `stock.saw`.
  results: {
    /** "Mixed optimisation: N stock nested, M rectangular" (mixed jobs only). */
    mixedSummary: "results-mixed-summary",
    summary: "results-summary",
    /** Stock-type chip in the workbench header for the active stock. */
    stockTypeBadge: "stock-type-badge",
    /** Rectangular / nesting chip on the active stock's info panel. */
    stockOptimisationBadge: "stock-optimisation-badge",
    /** The diagram viewport inside the workbench — present once a result renders. */
    diagram: "results-diagram"
  },
  // The workbench — CLE's results surface at the foot of /app. Its controls
  // are icon-only buttons whose only stable handle used to be `title=`, so
  // every one a spec or a recording drives carries an id here: the panel
  // toggle, the three view modes, the stock navigator's thumbnails and the
  // cut stepper's paging.
  workbench: {
    panel: "workbench-panel",
    toggle: "workbench-toggle",
    mode: (e) => `workbench-mode-${e}`,
    /** Play / pause on the nesting toolpath animation (cut mode, nesting stock only). */
    animateToolpath: "workbench-animate-toolpath",
    /**
     * The stock navigator. Two layouts render from the same list — a
     * thumbnail grid above 900px and a compact button strip below it — so
     * `stockThumb` resolves in BOTH and a spec never has to know which.
     */
    stockNav: "workbench-stock-nav",
    stockThumb: (e) => `workbench-stock-thumb-${e}`,
    /** The cut stepper (CutListMini) — only mounted in cut mode. */
    cutList: "workbench-cut-list",
    nextCut: "workbench-next-cut",
    prevCut: "workbench-prev-cut"
  },
  // The calculation progress dialog. A top-layer `<dialog>` that owns the
  // screen for the whole server round-trip and only reveals `close` once the
  // run completes — so waiting on `close` IS waiting for the result.
  progress: {
    dialog: "progress-dialog",
    close: "progress-close"
  },
  // The Import widget: a tablist over the import sources, and the paste
  // surface behind the "Paste" tab. Pasting a tab-separated block is how a
  // real cut list of any size gets into the app — typing thirty rows is a
  // demo, not a workflow — so the recording drives this rather than the grid.
  import: {
    /** The widget's own open/close switch — the Import panel is collapsed by default. */
    toggle: "import-toggle",
    tab: (e) => `import-tab-${e}`,
    panel: "import-panel",
    /**
     * Paste import. The two textareas take positional, tab-separated rows
     * read through the "Column format" select — `standard` is
     * `l, w, t, q, orientationLock, name, material, banding`
     * (shared/import/tabular/map.ts). Each block REPLACES the list it lands
     * in; it does not append.
     */
    pasteStock: "import-paste-stock",
    pasteParts: "import-paste-parts",
    pasteFormat: "import-paste-format",
    confirmStock: "import-confirm-stock",
    confirmParts: "import-confirm-parts",
    /** The file picker behind every Drop zone (DXF, model, …) — `setInputFiles` on it. */
    fileInput: "import-file-input",
    /** The panel's primary action ("Import N parts") in ImportActions. */
    primaryAction: "import-primary-action"
  },
  // Catalogue-linked cascade picker, scoped per extra type. The flat
  // ExtrasInputs grid is replaced by CatalogueBandingExtra.vue +
  // CatalogueBandingPicker.vue when the extra carries `sourceCatalogueKey`.
  // `catalogueExtra(type)` mints the ids for any type (banding/finish/planing);
  // `catalogueBanding` is the banding instance kept for the existing specs.
  // Scope = the picker's `data-test` scope token: the part index for a single
  // picker per part, or `${partIndex}-${edge}` in per-edge mode where several
  // pickers share one part-row. Defaults to 0.
  catalogueExtra: Y,
  catalogueBanding: Y("banding")
}, ve = {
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
      validator: (e) => e === "text" || e === "arrayBuffer"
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
      TID: ye,
      dropClass: null,
      events: ["dragenter", "dragover", "dragleave", "dragend", "drop"],
      loadingProgress: 0,
      files: de([])
    };
  },
  mounted() {
    this.events.forEach((e) => {
      this.$el.addEventListener(e, this.eventHandler);
    });
  },
  unmounted() {
    this.events.forEach((e) => {
      this.$el.removeEventListener(e, this.eventHandler);
    });
  },
  methods: {
    readFileAsync(e) {
      return new Promise((o, d) => {
        const c = new FileReader();
        c.onloadend = () => {
          o(c.result);
        }, c.onerror = d, this.readAs === "arrayBuffer" ? c.readAsArrayBuffer(e) : c.readAsText(e);
      });
    },
    browse() {
      this.thinking || this.$refs.fileInput?.click();
    },
    async onSelect(e) {
      const o = [...e.target?.files ?? []];
      o.length && (await this.process(o), e.target && (e.target.value = ""));
    },
    async onDrop(e) {
      await this.process([...e.dataTransfer.files]);
    },
    async process(e) {
      if (this.maxFiles && e.length > this.maxFiles) {
        alert(`You can only drop ${this.maxFiles} file${this.maxFiles > 1 ? "s" : ""} at a time`);
        return;
      }
      this.requiredType && (e.every((o) => o.type === this.requiredType) || alert("We did not detect a valid file type - this might be safe to ignore")), this.files.length = 0;
      for (let o = 0; o < e.length; o++) {
        const d = e[o];
        let c;
        try {
          c = await this.readFileAsync(d);
        } catch (g) {
          console.error(g), alert(`Error reading file ${o + 1}`);
          return;
        }
        const C = {
          data: c,
          name: d.name
        };
        this.files.push(C);
        const h = o / e.length * 100;
        this.loadingProgress = h;
      }
      this.$emit("drop", this.readAs === "arrayBuffer" ? this.files.slice() : structuredClone(this.files)), this.files.length = 0;
    },
    eventHandler(e) {
      this.dropClass = e?.type ?? null, e.preventDefault();
    }
  }
}, $e = ["accept", "multiple"];
function Ce(e, o, d, c, C, h) {
  return E(), P("div", {
    id: "drop",
    class: me({ thinking: d.thinking, [C.dropClass]: !0 }),
    onDrop: o[1] || (o[1] = J((...g) => h.onDrop && h.onDrop(...g), ["prevent"])),
    onClick: o[2] || (o[2] = (...g) => h.browse && h.browse(...g))
  }, [
    U("div", null, z(d.thinking ? "Loading, please wait..." : d.label), 1),
    U("input", {
      ref: "fileInput",
      type: "file",
      class: "drop-file-input",
      accept: d.accept || void 0,
      multiple: d.maxFiles !== 1,
      onChange: o[0] || (o[0] = (...g) => h.onSelect && h.onSelect(...g))
    }, null, 40, $e)
  ], 34);
}
const xe = /* @__PURE__ */ ke(ve, [["render", Ce]]), _e = { id: "import-file" }, Te = /* @__PURE__ */ pe({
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
  setup(e, { emit: o }) {
    const { addNotice: d } = we(), c = e, C = o, h = k([]), g = k([]), F = k([]), L = k([]), w = k({}), S = k([]), V = k(!1), M = k(null), N = k(null), A = k({}), j = [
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
    ], R = K(() => {
      if (Object.keys(A.value).length === h.value.length)
        return A.value;
      const t = {};
      return h.value.forEach((a, r) => {
        t[r] = {};
        for (const [s, n] of Object.entries(a)) {
          if (!j.includes(s)) continue;
          const u = X(s, n);
          (u === !0 || u === !1) && (t[r][s] = u);
        }
      }), A.value = t, t;
    }), Q = K(() => c.customFields.map((t) => t.label)), H = (t, a) => {
      if (!a || Array.isArray(a) && a.length === 0 || typeof a == "object" && Object.keys(a).length === 0)
        return;
      const r = (Array.isArray(a), a), s = (Array.isArray(r), Object.keys(r));
      if (s.length === 0)
        return;
      const n = [[]];
      s.forEach((i) => {
        const p = r[i], f = [];
        n.forEach((b) => {
          Array.isArray(p) && p.forEach((m) => f.push([...b, m]));
        }), n.splice(0, n.length, ...f);
      });
      const u = /* @__PURE__ */ new Set();
      n.forEach((i) => u.add(i.join("|").toLowerCase())), t === "banding" ? M.value = u : N.value = u;
    }, X = (t, a) => {
      if (a === "???") return !0;
      function r(n) {
        return n ? (n = n?.trim()?.toLowerCase(), n === "l" || n === "w") : !0;
      }
      const s = {
        banding: (n) => I(n, M.value, "banding"),
        finish: (n) => I(n, N.value, "finish"),
        orientationLock: r
      };
      return t in s ? s[t](a) : null;
    }, I = (t, a, r) => {
      if (t = T(t), !t) return !0;
      const s = t.split(","), n = s.every((u) => {
        if (!u) return !0;
        const i = u.toLowerCase();
        return a.has(i) ? !0 : Array.from(a).some((f) => f.startsWith(i + "|") || f === i);
      });
      if (!n) {
        const u = s.filter((i) => {
          if (!i) return !1;
          const p = i.toLowerCase();
          return a.has(p) ? !1 : !Array.from(a).some((f) => f.startsWith(p + "|") || f === p);
        });
        console.log(`Valid ${r} choices...`), console.log(Array.from(a).join()), console.log(`The following ${r} choices are invalid`, u), d({
          type: "error",
          message: l("errors.validation.options_invalid", [l(`woodwork.${r}`).toLowerCase()]),
          additional: u
        });
      }
      return n;
    }, Z = (t, a) => {
      const r = R.value[a]?.banding !== !1, s = R.value[a]?.finish !== !1, n = !!t.banding, u = !!t.finish;
      if (!n && !u)
        return;
      const i = {};
      if (r && n) {
        const p = T(t.banding);
        if (p) {
          const f = p.split(","), b = ["l1", "l2", "w1", "w2"], m = {};
          f.forEach((y, v) => {
            if (y && y.trim() && b[v]) {
              const $ = y.trim();
              if ($.includes("|") && c.bandingLabels.length > 1) {
                const x = $.split("|"), _ = {};
                c.bandingLabels.forEach((q, D) => {
                  x[D] && (_[q] = x[D]);
                }), m[b[v]] = _;
              } else
                m[b[v]] = $;
            }
          }), Object.keys(m).length > 0 && (i.banding = { sides: m });
        }
      }
      if (s && u) {
        const p = T(t.finish);
        if (p) {
          const f = p.split(","), b = ["a", "b"], m = {};
          f.forEach((y, v) => {
            if (y && y.trim() && b[v]) {
              const $ = y.trim();
              if ($.includes("|") && c.finishLabels.length > 1) {
                const x = $.split("|"), _ = {};
                c.finishLabels.forEach((q, D) => {
                  x[D] && (_[q] = x[D]);
                }), m[b[v]] = _;
              } else
                m[b[v]] = $;
            }
          }), Object.keys(m).length > 0 && (i.finish = { faces: m });
        }
      }
      return Object.keys(i).length > 0 ? i : void 0;
    }, ee = () => h.value.map((t, a) => ({
      l: c.numberFormat === "decimal" ? B(t.l) : t.l,
      w: c.numberFormat === "decimal" ? B(t.w) : t.w,
      t: c.numberFormat === "decimal" ? B(t.t) : t.t,
      q: typeof t.q == "string" ? parseInt(t.q, 10) : t.q,
      orientationLock: t.orientationLock,
      name: t.name,
      material: t.material,
      code: t.code || void 0,
      extras: Z(t, a),
      customData: ce(t)
    })), te = (t) => {
      const a = t?.[0]?.data;
      a && be.parse(a, {
        header: !1,
        dynamicTyping: !1,
        worker: !0,
        complete: (r) => ne(r),
        error: () => C("error")
      });
    }, W = {
      l: ["600", "800", "400", "1200"],
      w: ["400", "600", "300", "800"],
      t: ["18", "18", "12", "25"],
      q: ["2", "4", "6", "1"],
      name: [
        l("ecommerce.upload.example_part_side_panel"),
        l("ecommerce.upload.example_part_top"),
        l("ecommerce.upload.example_part_shelf"),
        l("ecommerce.upload.example_part_back")
      ],
      material: [
        l("ecommerce.upload.example_material_mdf"),
        l("ecommerce.upload.example_material_mdf"),
        l("ecommerce.upload.example_material_plywood"),
        l("ecommerce.upload.example_material_mdf")
      ],
      code: ["MDF001", "MDF001", "PLY002", "MDF002"],
      orientationLock: ["", "l", "", "w"],
      banding: ["", "oak,oak,,", "", ""],
      finish: ["", "", "matt,gloss", ""],
      cost: ["", "", "", ""]
    }, ae = ["banding", "finish", "planing", "machining"], O = j.filter((t) => !ae.includes(t)), re = () => {
      const t = c.customFields.map((i) => i.label), a = [...O, ...t], r = O.map((i) => W[i]?.length || 0), s = Math.max(4, ...r), n = (i) => i.includes(",") ? `"${i.replace(/"/g, '""')}"` : i, u = [];
      for (let i = 0; i < s; i++) {
        const p = O.map((b) => {
          const m = W[b];
          return !m || m.length === 0 ? "" : n(m[i] ?? m[m.length - 1]);
        }), f = t.map(() => "");
        u.push([...p, ...f].join(","));
      }
      return [a.join(","), ...u].join(`
`);
    }, oe = () => {
      const t = re(), a = new Blob([t], { type: "text/csv" }), r = URL.createObjectURL(a), s = document.createElement("a");
      s.href = r, s.download = l("ecommerce.upload.template_filename"), document.body.appendChild(s), s.click(), document.body.removeChild(s), URL.revokeObjectURL(r);
    }, ne = (t) => {
      g.value = t.data.filter((a) => a.some((r) => r)), F.value = g.value[0], w.value = {};
      for (let a = F.value.length; a--; ) {
        const r = F.value[a], s = se(r);
        s ? w.value[a] = s : (w.value[a] = null, Q.value.includes(r) && (w.value[a] = "customData." + c.customFields.find((n) => n.label === r).id));
      }
      ie(), g.value.shift(), le(), ue();
    }, se = (t) => {
      const a = {
        l: ["length", "l", "len", "lng", "long", "lgth", "lg", l("l"), l("length")],
        w: ["width", "w", "wd", "wide", "height", "h", "ht", "high", l("w"), l("width")],
        t: ["thickness", "t", "th", "depth", "dp", "dpth", "thk", "thick", l("t"), l("thickness")],
        name: ["name", "nom", "n", "nm", "nme", "label", "lbl", "description", "desc", l("name")],
        q: ["quantity", "qty", "q", "quant", "qnty", "qnt", l("quantity"), l("q"), "count"],
        material: ["material", "mat", "m", "matl", "mtl", "mtrl", "mtr", l("quantity")],
        code: ["code", "sku", "product_code", "productcode", "item_code", "itemcode", "ref", "reference", l("code")],
        orientationLock: ["rotation", "rot", "ro", "r", "o", "orientation", "orient", "or", "direction", "dir", l("orientation")],
        banding: ["b", "banding", "band", "ba", "bnd", "edging", "edge", "edn", l("banding")],
        finish: ["finish", "paint"],
        cost: ["cost", "price", "unit_price", "unitprice"]
      }, r = Object.entries(a).reduce(
        (s, [n, u]) => (u.some((i) => t && t.toLowerCase() === i) && s.push(n), s),
        []
      );
      return r.length > 1 ? null : r[0];
    }, ie = () => {
      V.value = !1, L.value = Object.values(w.value).map((a) => !a || a === "N" ? null : j.includes(a) ? a : (V.value = !0, null));
      const t = L.value.filter((a, r) => L.value.indexOf(a) !== r);
      S.value = t.map((a) => L.value.reduce(
        (r, s, n) => (s && s === a && r.push(n), r),
        []
      ));
    }, T = (t) => t && t.replace(/\s*,\s*/g, ","), le = () => {
      const t = g.value.map((a) => {
        const r = {};
        return F.value.forEach((s, n) => {
          if (S.value.flat().includes(n))
            return r[w.value[n]] = "???";
          r[w.value[n]] = a[n];
        }), r;
      });
      h.value = t;
    }, ce = (t) => {
      let a = {};
      for (let r in t)
        if (r.startsWith("customData.")) {
          let s = r.slice(11);
          a[s] = t[r];
        }
      return a;
    }, ue = () => {
      const t = ee();
      t?.length && C("import", t);
    };
    return fe(() => {
      H("banding", c.bandingOptions), H("finish", c.finishOptions);
    }), (t, a) => (E(), P("div", _e, [
      he(xe, {
        label: G(l)("ecommerce.upload.drop_csv_here"),
        "required-type": "text/csv",
        onDrop: te
      }, null, 8, ["label"]),
      e.showTemplate ? (E(), P("a", {
        key: 0,
        href: "#",
        class: "template-download-link",
        onClick: J(oe, ["prevent"])
      }, z(G(l)("ecommerce.upload.download_csv_template")), 1)) : ge("", !0)
    ]));
  }
});
export {
  Te as default
};
