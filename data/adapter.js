/*
 * data/adapter.js — 마이데이터 원천 형식(PERSONAS) → 엔진 입력 형식(Customer)
 * 규격: docs/interfaces.md 1-1 → 1-2
 * 형식 차이(날짜 문자열, 01/02 코드값, 빈 문자열)는 여기서만 맞춘다. 계산은 하지 않는다.
 * 순수 함수: 입력을 바꾸지 않고 window 등 전역을 읽지 않는다.
 * 브라우저: window.Adapter / Node: module.exports
 */
(function (root) {
  "use strict";

  // 마이데이터 코드값 → 의미 (decisions.md 12/08, 표준 API 원문 미확인 · 임시)
  var STATUS_MAP = { "01": "approved", "02": "cancelled", "03": "modified", "04": "no_approval" };
  var PAY_TYPE_MAP = { "01": "credit", "02": "check" };
  var MEMBER_MAP = { "1": "self", "2": "family" };
  var IM_ORG = "ORG_IM";

  function blank(v) {
    return v === undefined || v === null || v === "";
  }

  function toInt(v) {
    if (blank(v)) return null;
    var n = Number(v);
    return isFinite(n) ? Math.trunc(n) : null;
  }

  function toBool(v) {
    if (blank(v)) return null;
    if (v === true || v === false) return v;
    var s = String(v).trim().toUpperCase();
    if (s === "Y" || s === "TRUE" || s === "1") return true;
    if (s === "N" || s === "FALSE" || s === "0") return false;
    return null;
  }

  // "20261203124100" → "2026-12-03T12:41:00", "20261203" → "2026-12-03"
  function fmtDtime(v) {
    if (blank(v)) return null;
    var s = String(v);
    if (s.indexOf("-") >= 0) return s;
    if (s.length === 14) {
      return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8) + "T" + s.slice(8, 10) + ":" + s.slice(10, 12) + ":" + s.slice(12, 14);
    }
    if (s.length === 8) return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8);
    return s;
  }

  function fmtMonth(v) {
    if (blank(v)) return null;
    var s = String(v);
    if (s.indexOf("-") >= 0) return s;
    return s.slice(0, 4) + "-" + s.slice(4, 6);
  }

  function inputsOf(p) {
    return {
      mile_value_krw: toInt(p.mile_value_krw),
      zenith_voucher_include: toBool(p.zenith_voucher_include),
      lounge_visits_per_year: toInt(p.lounge_visits_per_year),
      lounge_value_krw_per_visit: toInt(p.lounge_value_krw_per_visit)
    };
  }

  function adaptCard(c, info) {
    info = info || {};
    var isIm = c.org_code === IM_ORG;
    return {
      card_id: c.card_id,
      org_code: c.org_code,
      card_name: c.card_name,
      product_code: isIm && !blank(c.product_code) ? c.product_code : null,
      issuer: isIm ? "IM" : "OTHER",
      type: PAY_TYPE_MAP[String(c.card_type)] || null,
      member: MEMBER_MAP[String(c.card_member)] || "self",
      brand: blank(info.card_brand) ? null : info.card_brand,
      issue_date: fmtDtime(info.issue_date),
      is_trans_payable: toBool(info.is_trans_payable) === true,
      annual_fee: toInt(info.annual_fee),
      merchant_consent: toBool(c.is_consent) !== false
    };
  }

  function adaptApproval(a) {
    return {
      approval_id: a.card_id + "-" + a.approved_num + "-" + a.approved_dtime,
      card_id: a.card_id,
      approved_num: String(a.approved_num),
      approved_dtime: fmtDtime(a.approved_dtime),
      approved_amt: toInt(a.approved_amt),
      merchant_name: blank(a.merchant_name) ? null : a.merchant_name,
      merchant_regno: blank(a.merchant_regno) ? null : a.merchant_regno,
      status: STATUS_MAP[String(a.status)] || "approved",
      pay_type: PAY_TYPE_MAP[String(a.pay_type)] || null,
      trans_dtime: fmtDtime(a.trans_dtime),
      modified_amt: toInt(a.modified_amt),
      install_cnt: toInt(a.total_install_cnt)
    };
  }

  // 시나리오 행(날짜만 있음)은 정오 시각으로 둔다 (관측 거래와 섞지 않음)
  function adaptScenarios(rows) {
    var byId = {};
    var order = [];
    rows.forEach(function (r, i) {
      if (!byId[r.scenario_id]) {
        byId[r.scenario_id] = [];
        order.push(r.scenario_id);
      }
      byId[r.scenario_id].push({
        approval_id: "S" + r.scenario_id + "-" + (i + 1),
        card_id: blank(r.card_id) ? null : r.card_id,
        approved_num: "S" + (i + 1),
        approved_dtime: fmtDtime(r.date) + "T12:00:00",
        approved_amt: toInt(r.amount),
        merchant_name: blank(r.merchant_name) ? null : r.merchant_name,
        merchant_regno: null,
        status: "approved",
        pay_type: PAY_TYPE_MAP[String(r.pay_type)] || null,
        trans_dtime: null,
        modified_amt: null,
        install_cnt: null
      });
    });
    return order.map(function (id) {
      return { scenario_id: id, approvals: byId[id] };
    });
  }

  function toCustomer(personas, personaId) {
    var profile = (personas.profiles || []).filter(function (p) {
      return p.persona_id === personaId;
    })[0];
    if (!profile) return null;
    var infoById = {};
    (personas.card_info || []).forEach(function (i) {
      infoById[i.card_id] = i;
    });
    var cards = (personas.cards || [])
      .filter(function (c) {
        return c.persona_id === personaId;
      })
      .map(function (c) {
        return adaptCard(c, infoById[c.card_id]);
      });
    var ids = {};
    cards.forEach(function (c) {
      ids[c.card_id] = true;
    });
    var approvals = (personas.approvals || [])
      .filter(function (a) {
        return ids[a.card_id];
      })
      .map(adaptApproval);
    var bills = (personas.bills || [])
      .filter(function (b) {
        return ids[b.card_id];
      })
      .map(function (b) {
        return { card_id: b.card_id, charge_month: fmtMonth(b.charge_month), charge_amt: toInt(b.charge_amt) };
      });
    var scenarios = adaptScenarios(
      (personas.scenarios || []).filter(function (s) {
        return s.persona_id === personaId;
      })
    );
    return {
      persona_id: profile.persona_id,
      name: profile.name,
      profile: {
        annual_income: toInt(profile.annual_income),
        children: toInt(profile.children) || 0,
        business_owner: profile.business_owner === true || profile.business_owner === "Y", // 개인사업자 여부 (12-17, 고객 입력. 마이데이터 카드 API에는 없음)
        inputs: inputsOf(profile)
      },
      cards: cards,
      approvals: approvals,
      bills: bills,
      scenarios: scenarios
    };
  }

  function toCustomers(personas) {
    return (personas.profiles || []).map(function (p) {
      return toCustomer(personas, p.persona_id);
    });
  }

  var Adapter = {
    schema_version: "1.0",
    toCustomer: toCustomer,
    toCustomers: toCustomers,
    fmtDtime: fmtDtime
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Adapter;
  if (root) root.Adapter = Adapter;
})(typeof window !== "undefined" ? window : null);
