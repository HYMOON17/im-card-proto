/*
 * engine/engine.js — 계산 엔진 (2-a 단계: 껍데기. 모든 함수가 NOT_IMPLEMENTED를 던진다)
 */
(function (root) {
  "use strict";
  function notImpl(name) {
    return function () {
      throw new Error("NOT_IMPLEMENTED: " + name);
    };
  }
  var Engine = { schema_version: "1.0" };
  ["normalize", "categorize", "calcPerformance", "forecastMonthEnd", "calcBenefit", "calcNetGain",
    "compareAtCheckout", "simulateCard", "recommendCards", "calcYearEndTax", "taxScenarios"].forEach(function (n) {
    Engine[n] = notImpl(n);
  });
  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
  if (root) {
    root.Engine = Engine;
    root.ENGINE = Engine;
  }
})(typeof window !== "undefined" ? window : null);
