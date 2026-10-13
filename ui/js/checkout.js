/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
const { initializeZodTranslations: c } = await import("./zod-error-map-BIGcA9-D.js").then((t) => t.a);
c();
const { initializeStaticRegistry: i } = await import("./static-class-registry-frontend-5CohKd1_.js");
i();
const { clearStorageOnceAboveThreshold: s, createLocalStorageAdapter: l } = await import("./version-utils-DJMibzAZ.js"), u = "version/checkout/current", p = "version/checkout/last-clear", m = "4.0.58", d = "4.6.7";
{
  const t = l();
  s(
    d,
    m,
    u,
    p,
    t
  );
}
const { Icon: w } = await import("./index-C9a6opAI.js"), { createApp: h } = await import("./vendor-vue-D2NeXQ69.js").then((t) => t.a8), y = async () => {
  try {
    return await (await import("./i18n-PbSHxUgF.js").then((e) => e.d)).i18nextReady;
  } catch (t) {
    return console.warn("Failed to load i18n:", t.message), Promise.resolve();
  }
}, S = await import("./Launch-BVPT4LZt.js").then((t) => t.L), A = S.default;
let o = null, a = !1;
const R = async () => {
  if (!a) {
    a = !0;
    try {
      const t = document.querySelector("#smartcut-app");
      if (!t) {
        console.warn("No #smartcut-app element found");
        return;
      }
      const e = t.getAttribute("data-type") || "";
      o = h(A, { type: e });
      const n = await y();
      n && await n, o.component("Icon", w);
      const { vTooltip: r } = await import("./vTooltip-CbsoN7vH.js");
      o.directive("tooltip", r), o.mount("#smartcut-app");
    } catch (t) {
      console.error("SmartCut mount error:", t);
    } finally {
      a = !1;
    }
  }
};
R();
export {
  o as app,
  R as mount
};
