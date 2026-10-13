/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
import { a as l } from "./environment-Bzz1LHYH.js";
import { s as _ } from "./vendor-DrV3OrSj.js";
const o = {
  INVALID_TYPE: "errors.validation.zod.invalid_type",
  TOO_SMALL: "errors.validation.zod.too_small",
  TOO_BIG: "errors.validation.zod.too_big",
  INVALID_STRING: "errors.validation.zod.invalid_string",
  INVALID_ENUM: "errors.validation.zod.invalid_enum",
  REQUIRED: "errors.validation.not_set",
  CUSTOM: "errors.validation.zod.custom"
}, r = {
  FIELD_REQUIRED: "errors.validation.field.required",
  INVALID_NUMBER: "errors.validation.field.invalid_number",
  INVALID_DECIMAL: "errors.validation.field.invalid_decimal",
  INVALID_FRACTION: "errors.validation.field.invalid_fraction",
  INVALID_FRACTION_CHARS: "errors.validation.field.invalid_fraction_chars",
  INVALID_FRACTION_FORMAT: "errors.validation.field.invalid_fraction_format",
  INVALID_FORMAT: "errors.validation.field.invalid_format",
  ABOVE_MAX: "errors.validation.field.above_max",
  BELOW_MIN: "errors.validation.field.below_min",
  ZERO_NOT_ALLOWED: "errors.validation.field.zero_not_allowed",
  DIVISION_BY_ZERO: "errors.validation.field.division_by_zero"
}, e = {
  field_required: r.FIELD_REQUIRED,
  invalid_number: r.INVALID_NUMBER,
  invalid_decimal: r.INVALID_DECIMAL,
  invalid_fraction: r.INVALID_FRACTION,
  invalid_fraction_chars: r.INVALID_FRACTION_CHARS,
  invalid_fraction_format: r.INVALID_FRACTION_FORMAT,
  invalid_format: r.INVALID_FORMAT,
  above_max: r.ABOVE_MAX,
  below_min: r.BELOW_MIN,
  zero_not_allowed: r.ZERO_NOT_ALLOWED,
  division_by_zero: r.DIVISION_BY_ZERO
};
function s(a) {
  if (a in e) {
    const i = a;
    return l() && console.warn(`[Validation] Using legacy validation key "${a}". Please migrate to "${e[i]}"`), e[i];
  }
  return a;
}
const t = (a) => {
  switch (a.code) {
    case "invalid_type":
      if (a.input === void 0) {
        const i = a.path && a.path.length > 0 ? String(a.path[a.path.length - 1]) : "field";
        return {
          message: o.REQUIRED,
          params: {
            0: i,
            // positional (legacy)
            field: `fields.${i}`
            // named (new, with nested translation key)
          }
        };
      }
      return {
        message: o.INVALID_TYPE,
        params: { expected: a.expected, received: typeof a.input }
      };
    case "too_small": {
      const i = a.inclusive ? "errors.validation.zod.too_small_inclusive" : o.TOO_SMALL, n = a.path && a.path.length > 0 ? String(a.path[a.path.length - 1]) : "field";
      return {
        message: i,
        params: {
          minimum: a.minimum,
          inclusive: a.inclusive,
          exact: a.exact,
          // Named aliases for clarity
          min: a.minimum,
          field: `fields.${n}`
          // Add field name as nested translation key
        }
      };
    }
    case "too_big":
      return {
        message: o.TOO_BIG,
        params: {
          maximum: a.maximum,
          inclusive: a.inclusive,
          exact: a.exact,
          // Named aliases for clarity
          max: a.maximum
        }
      };
    case "invalid_string":
      return {
        message: o.INVALID_STRING,
        params: { validation: a.validation }
      };
    case "invalid_union":
      return {
        message: o.INVALID_ENUM,
        params: {}
      };
    case "custom": {
      const i = typeof a.params == "object" && a.params && "message" in a.params ? String(a.params.message) : "Validation error";
      return i && i.startsWith("errors.validation.") ? { message: i } : {
        message: o.CUSTOM,
        params: { message: i }
      };
    }
    default:
      return { message: "Validation error" };
  }
};
function d() {
  _(t);
}
const v = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({ __proto__: null, initializeZodTranslations: d, zodErrorMap: t }, Symbol.toStringTag, { value: "Module" }));
export {
  r as F,
  v as a,
  s as m,
  t as z
};
