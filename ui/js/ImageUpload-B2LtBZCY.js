import { t as D, tData as U } from "./i18n-CfU4hyQn.js";
import { j as R, z as O, l as V, r as $, o, c, m as v, u as y, b, d as u, F as A, e as E, C as M, s as w } from "./vendor-vue-DgWtLhNd.js";
import { _ as S } from "./Launch-BILPOA7m.js";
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
    const k = M(() => import("./ObjectViewer-Cxeb4o8u.js")), h = w(null), t = w({
      shapeId: "",
      files: [],
      previewUrls: [],
      metadata: []
    }), s = g, d = F, C = (e) => ["image/jpeg", "image/jpg", "image/png"].includes(e.type), j = () => {
      h.value?.click();
    }, q = (e) => {
      const a = e.target, r = a.files;
      if (!r) return;
      const n = Array.from(r), l = n.filter((i) => !C(i));
      if (l.length > 0) {
        const i = l.map((f) => f.name).join(", ");
        alert(U("ecommerce.upload.invalid_file_type", { files: i })), a.value = "";
        return;
      }
      const p = t.value.files || [];
      if (p.length + n.length > s.maxImages) {
        alert(U("ecommerce.upload.max_images", { max: s.maxImages })), a.value = "";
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
      t.value = _, d("update", _), a.value = "";
    }, I = (e) => e.map((a) => URL.createObjectURL(a)), x = (e) => e.substring(e.lastIndexOf(".")), L = (e) => {
      URL.revokeObjectURL(t.value.previewUrls[e]);
      const a = [...t.value.files], r = [...t.value.previewUrls], n = [...t.value.metadata];
      if (a.splice(e, 1), r.splice(e, 1), n.splice(e, 1), a.length === 0)
        t.value = {
          shapeId: s.shapeId,
          files: [],
          previewUrls: [],
          metadata: []
        }, d("remove", s.shapeId);
      else {
        const l = {
          shapeId: s.shapeId,
          files: a,
          previewUrls: r,
          metadata: n
        };
        t.value = l, d("update", l);
      }
    };
    return O(() => {
      t.value?.previewUrls && t.value.previewUrls.forEach((e) => URL.revokeObjectURL(e));
    }), V(() => {
      t.value.shapeId = s.shapeId;
      const e = s.images.find((a) => a.shapeId === s.shapeId);
      if (e) {
        const a = I(e.files);
        t.value = {
          ...e,
          previewUrls: a
        };
      }
    }), (e, a) => {
      const r = $("Icon");
      return o(), c("div", T, [
        g.debug ? (o(), c("div", z, [
          v(y(k), {
            data: [t.value],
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
        t.value.files?.length ? (o(), c("div", P, [
          (o(!0), c(A, null, E(t.value.files, (n, l) => (o(), c("div", {
            key: l,
            class: "selected-file"
          }, [
            u("img", {
              src: t.value.previewUrls[l],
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
}), Y = /* @__PURE__ */ S(J, [["__scopeId", "data-v-7ccccb08"]]);
export {
  Y as default
};
