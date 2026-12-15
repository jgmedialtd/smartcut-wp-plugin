/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { t as D, a as U } from "./i18n-CDHONd0V.js";
import { j as R, z as O, l as V, r as $, o, c as d, m as v, u as y, b, d as u, F as A, e as E, C as M, s as w } from "./vendor-vue-B_Fef1hD.js";
import { _ as S } from "./Launch-C-ays9Su.js";
const T = { id: "uploader" }, z = {
  key: 0,
  class: "debug"
}, P = {
  key: 1,
  class: "selected-files"
}, G = ["src", "alt"], H = ["onClick"], J = /* @__PURE__ */ R({
  __name: "ImageUpload",
  props: {
    shapeId: {
      type: String,
      required: !0
    },
    prefix: {
      type: String,
      required: !0
    },
    uniqueId: {
      type: String,
      required: !0
    },
    debug: {
      type: Boolean,
      required: !1,
      default: !1
    },
    maxImages: {
      type: Number,
      required: !1,
      default: 5
    },
    images: {
      type: Array,
      required: !0
    }
  },
  emits: ["update", "remove"],
  setup(g, { emit: F }) {
    const k = M(() => import("./ObjectViewer-Cl71skQ2.js")), h = w(null), a = w({
      shapeId: "",
      files: [],
      previewUrls: [],
      metadata: []
    }), s = g, c = F, C = (e) => ["image/jpeg", "image/jpg", "image/png"].includes(e.type), j = () => {
      h.value?.click();
    }, q = (e) => {
      const t = e.target, r = t.files;
      if (!r) return;
      const n = Array.from(r), l = n.filter((i) => !C(i));
      if (l.length > 0) {
        const i = l.map((f) => f.name).join(", ");
        alert(U("ecommerce.upload.invalid_file_type", { files: i })), t.value = "";
        return;
      }
      const p = a.value.files || [];
      if (p.length + n.length > s.maxImages) {
        alert(U("ecommerce.upload.max_images", { max: s.maxImages })), t.value = "";
        return;
      }
      const m = [...p, ...n], N = I(m), B = m.map((i, f) => ({
        originalName: i.name,
        newName: `${s.prefix}-${f + 1}-${s.uniqueId}${x(i.name)}`
      })), _ = {
        shapeId: s.shapeId,
        files: m,
        previewUrls: N,
        metadata: B
      };
      a.value = _, c("update", _), t.value = "";
    }, I = (e) => e.map((t) => URL.createObjectURL(t)), x = (e) => e.substring(e.lastIndexOf(".")), L = (e) => {
      URL.revokeObjectURL(a.value.previewUrls[e]);
      const t = [...a.value.files], r = [...a.value.previewUrls], n = [...a.value.metadata];
      if (t.splice(e, 1), r.splice(e, 1), n.splice(e, 1), t.length === 0)
        a.value = {
          shapeId: s.shapeId,
          files: [],
          previewUrls: [],
          metadata: []
        }, c("remove", s.shapeId);
      else {
        const l = {
          shapeId: s.shapeId,
          files: t,
          previewUrls: r,
          metadata: n
        };
        a.value = l, c("update", l);
      }
    };
    return O(() => {
      a.value?.previewUrls && a.value.previewUrls.forEach((e) => URL.revokeObjectURL(e));
    }), V(() => {
      a.value.shapeId = s.shapeId;
      const e = s.images.find((t) => t.shapeId === s.shapeId);
      if (e) {
        const t = I(e.files);
        a.value = {
          ...e,
          previewUrls: t
        };
      }
    }), (e, t) => {
      const r = $("Icon");
      return o(), d("div", T, [
        g.debug ? (o(), d("div", z, [
          v(y(k), {
            data: [a.value],
            paths: ["imageData"]
          }, null, 8, ["data"])
        ])) : b("", !0),
        u("input", {
          ref_key: "fileInput",
          ref: h,
          type: "file",
          accept: ".jpg,.jpeg,.png",
          class: "hidden",
          multiple: "",
          onChange: q
        }, null, 544),
        u("button", {
          type: "button",
          class: "upload-button",
          onClick: j
        }, [
          v(r, { icon: ["fass", "files"] })
        ]),
        a.value.files?.length ? (o(), d("div", P, [
          (o(!0), d(A, null, E(a.value.files, (n, l) => (o(), d("div", {
            key: l,
            class: "selected-file"
          }, [
            u("img", {
              src: a.value.previewUrls[l],
              alt: y(D)("ecommerce.upload.preview_alt")
            }, null, 8, G),
            u("button", {
              class: "remove-file",
              type: "button",
              onClick: (p) => L(l)
            }, [
              v(r, { icon: ["fass", "trash"] })
            ], 8, H)
          ]))), 128))
        ])) : b("", !0)
      ]);
    };
  }
}), Y = /* @__PURE__ */ S(J, [["__scopeId", "data-v-3be1a0dd"]]);
export {
  Y as default
};
