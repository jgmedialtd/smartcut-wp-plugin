/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { e as W, z as m, h as I, D as J, i as Y, j as X, k as Z, C as f, E as i, m as ee, n as h, o as a, p as te, L as S, P as y, R as E, G as x, q as w, s as C, O as b, u as T, w as P, B as z, x as v, y as k, A as B, F as M, H as R, J as A, K as O, M as $, N as F, Q as G, I as N, T as L, U as D, V as H, W as j } from "./NestingShape-Da-5_7HD.js";
import { j as l, n as o, k as d, o as K, l as U, h as c, q as g } from "./vendor-DrV3OrSj.js";
import { P as _ } from "./PointCollection-CFYoidNd.js";
const Q = ["root", "firstShape", "near", "far", ""], ae = W.extend({
  // Cutting information
  cuts: I("Cut").default([]).behavior({ compress: "exclude" }),
  // Stock reference - serialize as reference only (default zRef behavior)
  stock: m("Stock", { nullable: !0, description: "Stock reference for this segment" }),
  phase: o().int().min(0).nullable().default(null),
  cutDirection: d(J).nullable().default(null).describe("The primary cut direction for this segment"),
  // Segment properties
  merged: l().default(!1),
  firstShape: m("Shape"),
  children: I("Segment", {
    description: "Child segments"
  }).behavior({
    serialize: "full",
    // Serialize the full segment objects
    compress: "full",
    // Even in compressed mode, keep full objects
    clone: "copy"
  }),
  parent: m("Segment", { nullable: !0 }).behavior({
    serialize: "reference",
    // Parent can stay as reference
    compress: "exclude"
    // Exclude parent in compressed mode to avoid circular refs
  }),
  type: d(Q).nullable().default(null),
  placementOrder: o().int().min(0).optional(),
  // Beam saw specific
  hasBeamTrim: l().default(!1),
  hasHeadCut: l().default(!1),
  isInitial: l().default(!1),
  // Trim offcut flag - marks segments that represent trim areas (W1, W2, L1 for beam)
  isTrimOffcut: l().default(!1),
  // An offcut segment's target-saw verdict (`Offcut.retained`: would the saw take it back as stock).
  // Stamped by the pipeline (`markRetainedOffcuts`, the Mayer offcuts); undeclared, it was written
  // to storage but dropped on recreation, so every recreated offcut read as retained. Absent = unjudged.
  retained: l().optional(),
  // Visualization flags
  completed: l().optional(),
  rowSegment: l().optional()
});
K({
  x: o().optional(),
  y: o().optional(),
  l: o().optional(),
  w: o().optional(),
  type: d(Q),
  // `.optional()`: a bare z.any() key is REQUIRED since Zod 4.4; a root segment has no parent.
  parent: U().optional(),
  // Segment instance
  stock: U().optional(),
  // Stock instance
  offcut: l().optional(),
  merged: l().optional(),
  cutDirection: d(J).nullable().optional()
});
const se = {
  ...Y,
  // Include parent computed properties
  root: {
    compute: (r) => {
      let t = r;
      for (; t.parent; )
        t = t.parent;
      return t;
    },
    metadata: {
      cache: !1,
      // Don't cache as parent relationships can change
      dependencies: [],
      returnType: "any"
    }
  },
  depth: {
    compute: (r) => {
      let t = 0, e = r.parent;
      for (; e; )
        t++, e = e.parent;
      return t;
    },
    metadata: {
      cache: !1,
      // Don't cache as parent relationships can change
      dependencies: [],
      returnType: "number"
    }
  }
}, ie = K({
  id: c().optional(),
  url: c().optional(),
  size: o().optional(),
  mimeType: c().optional(),
  name: c().optional(),
  width: o().optional(),
  height: o().optional()
}), ne = X.extend({
  // ImageUpload specific properties
  images: g(ie).default([]).describe("Array of uploaded images"),
  maxImages: o().default(5).describe("Maximum number of images allowed"),
  allowedTypes: g(c()).default(["image/jpeg", "image/png", "image/gif"]).describe("Allowed MIME types"),
  maxSizeBytes: o().default(5242880).describe("Maximum file size in bytes (default 5MB)"),
  description: c().optional().describe("Description of uploaded images"),
  tags: g(c()).default([]).describe("Tags associated with images")
  // Note: faces and sides inherited from Extra base
}), re = {
  // Inherit computed properties from Extra base class
  ...Z,
  // Check if any images are uploaded
  hasAnyImages: {
    compute: (r) => r.faces ? Object.keys(r.faces).some((t) => {
      const e = r.faces[t];
      return e !== void 0 && e !== !1 && e !== "";
    }) : !1,
    metadata: {
      cache: !1,
      dependencies: ["faces"],
      returnType: "boolean"
    }
  },
  // Get all faces with images
  activeFaces: {
    compute: (r) => r.faces ? Object.keys(r.faces).filter((t) => {
      const e = r.faces[t];
      return e !== void 0 && e !== !1 && e !== "";
    }) : [],
    metadata: {
      cache: !1,
      dependencies: ["faces"],
      returnType: "string[]"
    }
  }
};
class V extends f {
  // Required: Define schema and computed properties for SchemaClass
  static schema = ae;
  static computedProperties = se;
  // Note: children is defined in the schema as zRefArray<Segment>
  // No need for getter/setter or backing field - SchemaClass handles it automatically
  constructor(t = {}) {
    const e = { ...t };
    if (e.preventAutoRotation = !0, e.skipValidation = !0, e.fastConstruct === void 0 && (e.fastConstruct = !0), e.parent && e.autoId && e.parent.autoId === e.autoId && delete e.autoId, e.children || (e.children = []), Array.isArray(e.children) && e.autoId && (e.children = e.children.filter(
      (s) => s && s.autoId !== e.autoId
    )), super(e), this.parent && this.autoId === this.parent.autoId)
      throw new Error(`Segment cannot have same autoId as parent: ${this.autoId}`);
    if (this.parent) {
      if (this.type === "firstShape")
        return;
      if (Array.isArray(this.parent.children) || (this.parent.children = []), this.parent.autoId === this.autoId) {
        this.parent = null;
        return;
      }
      if (!this.parent.children.some((n) => n.autoId === this.autoId)) {
        if (this.parent === this) {
          this.parent = null;
          return;
        }
        const n = [...this.parent.children, this];
        this.parent.children = n;
      }
    }
  }
  /**
   * Get entity type
   */
  getType() {
    return i.Segment;
  }
  /**
   * Use automatic enumeration for serialization
   * All schema-defined fields (including children) are serialized automatically
   */
  static serializationProperties = [];
  /**
   * Fields to exclude from serialization
   * This is cleaner than maintaining a long inclusion list
   */
  static serializationExcludedProperties = [
    "_children"
    // Private backing field for children
    // Note: parent, children are NOT excluded here
    // They are handled specially in serializeValue() to convert to references
  ];
  // Compression exclusions now defined in schema using .behavior()
  /**
   * Get compression-specific overrides
   * Handle parent exclusion in compressed serialization
   */
  getCompressionOverrides() {
    return {
      parent: null
      // Always exclude parent in compression to avoid circular refs
    };
  }
  reset(t = []) {
    if (this.stock && (this.stock.used = !1), this.children && this.children.length > 0)
      for (const e of this.children)
        e && e.parent === this && (e.parent = null);
    this.shapes = t, this.children = [], this.parent = null, this.cuts = [], this.phase = null;
  }
  /**
   * Clear all children and their parent references
   */
  clearChildren() {
    if (this.children && this.children.length > 0) {
      for (const t of this.children)
        t && t.parent === this && (t.parent = null);
      this.children = [];
    }
  }
  /**
   * Add segment to stock (when used as an offcut)
   * Similar to Placeable.addToStock but for segments
   */
  addToStock(t) {
    this.stock = t;
  }
  /**
   * Check if this segment is a descendant of another segment
   */
  isDescendantOf(t) {
    let e = this.parent;
    const s = /* @__PURE__ */ new Set();
    for (; e; ) {
      if (e.autoId === t.autoId)
        return !0;
      if (s.has(e.autoId))
        return console.warn(`[INFINITE LOOP] Parent chain has a loop at segment ${e.autoId}`), !1;
      s.add(e.autoId), e = e.parent;
    }
    return !1;
  }
  /**
   * Add child segment (mainly for changing parents after creation)
   * Note: Most parent-child relationships are now established automatically in the constructor
   */
  addChild(t) {
    if (this.autoId === t.autoId)
      throw console.error(`[SELF-REFERENCE ATTEMPT] Trying to add segment ${this.autoId} as its own child!`), console.error(new Error().stack), new Error(`[SELF-REFERENCE] Cannot add segment ${this.autoId} as its own child`);
    if (this === t)
      throw console.error(`[SELF-REFERENCE OBJECT] Same object reference! Segment ${this.autoId}`), console.error(new Error().stack), new Error("[SELF-REFERENCE] Cannot add segment to itself");
    if (!(t.parent && t.parent.autoId === this.autoId)) {
      if (this.isDescendantOf(t))
        throw new Error(`Circular reference: parent ${this.autoId} would become a descendant of child ${t.autoId}`);
      if (Array.isArray(this.children) || (this.children = []), t.parent && t.parent !== this) {
        const e = t.parent;
        if (Array.isArray(e.children)) {
          const s = e.children.indexOf(t);
          s !== -1 && e.children.splice(s, 1);
        }
      }
      this.children.some((e) => e.autoId === t.autoId) || (this.children = [...this.children, t], t.parent = this);
    }
  }
  /**
   * Remove child segment
   */
  removeChild(t) {
    const e = this.children;
    if (Array.isArray(e)) {
      const s = e.indexOf(t);
      s !== -1 && (e.splice(s, 1), t.parent = null);
    }
  }
}
class q extends ee {
  // Properties are dynamically created from schema via SchemaClass
  // Static schema reference for automatic updates
  static schema = ne;
  static computedProperties = re;
  /**
   * Get entity type
   */
  getType() {
    return "imageUpload";
  }
  constructor(t = {}) {
    super(t), this.validate();
  }
  /**
   * Validate image upload configuration
   */
  validate(t) {
    const e = [];
    if (this.images && this.images.length > this.maxImages && e.push(new h({
      item: t,
      message: `Too many images: ${this.images.length} exceeds maximum of ${this.maxImages}`,
      type: "error"
    })), this.images)
      for (let s = 0; s < this.images.length; s++) {
        const n = this.images[s];
        if (n.url || e.push(new h({
          message: `Image ${s + 1} is missing URL`,
          type: "error"
        })), n.mimeType && !this.allowedTypes.includes(n.mimeType) && e.push(new h({
          message: `Image ${s + 1} has unsupported type: ${n.mimeType}`,
          type: "warning"
        })), n.size && n.size > this.maxSizeBytes) {
          const u = (n.size / 1048576).toFixed(2), p = (this.maxSizeBytes / 1048576).toFixed(2);
          e.push(new h({
            message: `Image ${s + 1} is too large: ${u}MB exceeds ${p}MB`,
            type: "warning"
          }));
        }
      }
    return this.issues = e, e;
  }
  /**
   * Calculate storage cost
   */
  getCost(t) {
    const s = (this.images || []).reduce((u, p) => u + (p.size || 0), 0) / 1048576;
    return Math.ceil(s * 0.01 * 100) / 100;
  }
  /**
   * Get description
   */
  getDescription() {
    if (!this.images || this.images.length === 0)
      return "No images uploaded";
    const t = this.images ? this.images.length : 0, s = ((this.images || []).reduce((n, u) => n + (u.size || 0), 0) / 1048576).toFixed(2);
    return `${t} image${t !== 1 ? "s" : ""} (${s}MB)`;
  }
  /**
   * Check if has values
   */
  hasValues() {
    return !!(this.images && this.images.length > 0);
  }
  /**
   * Clear all images
   */
  clear() {
    this.images = [], this.description = void 0, this.tags = [];
  }
  /**
   * Check if image upload is applicable to shape
   * Image upload can be applied to any shape
   */
  isApplicable(t) {
    return this.enabled;
  }
  /**
   * Clone
   */
  // clone() method removed - using base class implementation from AutoSerializable
  /**
   * Add an image
   */
  addImage(t) {
    return this.images || (this.images = []), this.images.length >= (this.maxImages || 5) ? !1 : (this.images.push(t), !0);
  }
  /**
   * Remove an image by URL
   */
  removeImage(t) {
    if (!this.images) return !1;
    const e = this.images.findIndex((s) => s.url === t);
    return e !== -1 ? (this.images.splice(e, 1), !0) : !1;
  }
  /**
   * Get image by URL
   */
  getImage(t) {
    return this.images ? this.images.find((e) => e.url === t) : void 0;
  }
  /**
   * Get total size in bytes
   */
  getTotalSize() {
    return this.images.reduce((t, e) => t + (e.size || 0), 0);
  }
  /**
   * Get images by tag
   */
  getImagesByTag(t) {
    return this.tags && this.tags.includes(t) ? this.images || [] : [];
  }
  /**
   * Add a tag
   */
  addTag(t) {
    this.tags || (this.tags = []), this.tags.includes(t) || this.tags.push(t);
  }
  /**
   * Remove a tag
   */
  removeTag(t) {
    if (!this.tags) return;
    const e = this.tags.indexOf(t);
    e !== -1 && this.tags.splice(e, 1);
  }
}
function ue() {
  a("Issue", h), a("Line", S), a(i.Line, S), a("Point", y), a(i.Point, y), a("Rectangle", E), a(i.Rectangle, E), a("Container", f), a(i.Container, f), a("GuillotineState", x), a(i.GuillotineState, x), a("Placeable", w), a(i.Placeable, w), a("Group", C), a(i.Group, C), a("Offcut", b), a(i.Offcut, b), a("Segment", V), a(i.Segment, V), a("Shape", T), a(i.Shape, T), a("Stock", P), a(i.Stock, P), a("Banding", z), a("banding", z), a("Corner", v), a("corner", v), a("Cut", k), a(i.Cut, k), a("Extras", B), a(i.Extras, B), a("Finish", M), a("finish", M), a("Groove", R), a("groove", R), a("HingeHole", A), a("hingeHole", A), a("Hole", O), a("hole", O), a("ImageUpload", q), a("imageUpload", q), a("InputSaw", $), a(i.InputSaw, $), a("InputShape", F), a(i.InputShape, F), a("InputStock", G), a(i.InputStock, G), a("InputUserGroup", N), a(i.InputUserGroup, N), a("Machining", L), a(i.Machining, L), a("NestingShape", D), a(i.NestingShape, D), a("Planing", H), a("planing", H), a("PointCollection", _), a(i.PointCollection, _), a("Saw", j), a(i.Saw, j), te();
}
export {
  ue as initializeStaticRegistry
};
