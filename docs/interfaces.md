# 모듈 간 JSON 규격 (엔진 입출력)

작성일: 2026-12-07 · 보완 2026-12-08(2단계 엔진·11종 cards.js 반영, 선택 필드만 추가라 schema_version `1.0` 유지 — questions Q22) · 체크리스트 #2 산출물
근거: `exception_handling_plan.md`(EX), `cards_rules_spec.md`(SP), `Synthetic_Data_Generation_Guidelines_v3.md`(V3), `design.md`(DS), `docs/decisions.md`

> **이 문서가 모듈 간 규격의 유일한 기준이다.** 다른 문서의 JSON 예시와 다르면 이 문서를 따른다. 필드를 바꾸면 `schema_version`을 올리고 `decisions.md`에 기록한다.

---

## 0. 공통

### 0-1. 파일과 전역 이름

규칙·데이터 파일은 `.js`이고 내용은 `window.<이름> = <순수 JSON>;` 한 줄 구조다. `=` 뒤에는 주석·후행 쉼표·함수를 쓰지 않는다. Node(`tools/validate.js`)는 앞의 `window.<이름> =`과 끝의 `;`를 떼고 `JSON.parse`로 읽는다.

| 파일 | 전역 이름 | 내용 | 만드는 곳 |
|---|---|---|---|
| `data/personas.js` | `PERSONAS` | 마이데이터 원천 형식 고객 데이터 (1-1) | CSV에서 자동 변환 |
| `rules/cards.js` | `CARD_RULES` | 카드 규칙 (1-3) | 사람(검수) |
| `rules/categories.js` | `CATEGORIES` | 카드 혜택 업종 코드·키워드 규칙 (1-4) | 사람 |
| `rules/assumptions.js` | `ASSUMPTIONS` | 가정값 (1-5) | 사람 |
| `rules/tax.js` | `TAX_RULES` | 소득공제 설정 (1-6) | 사람 |
| `rules/tax_categories.js` | `TAX_CATEGORIES` | 소득공제 분류·전통시장 분류표 (1-7) | 사람 |
| `ai/outputs.js` | `AI_OUTPUTS` | AI 결과 (1-8) | `node tools/ai_build.js` (12-16) |
| `copy/copy.js` | `COPY` | 상태·근거 코드 → 문장 | 사람 |
| `engine/engine.js` | `Engine` | 계산 함수 (2장) | 코드 |

`engine.js`는 브라우저에서는 `window.Engine`(같은 객체를 `window.ENGINE`으로도 노출, questions Q2)으로, Node에서는 `module.exports`로 같은 객체를 내보낸다. DOM·`window`의 다른 값·`localStorage`를 읽지 않는다.

### 0-2. 기본 타입

| 타입 | 형식 | 예 |
|---|---|---|
| `Money` | 원 단위 **정수** (음수 가능) | `36000`, `-1800` |
| `Date` | `YYYY-MM-DD` | `"2026-12-15"` |
| `DateTime` | `YYYY-MM-DDTHH:mm:ss` (한국 시간, 시간대 표기 없음) | `"2026-12-03T12:41:00"` |
| `Month` | `YYYY-MM` | `"2026-12"` |
| `Rate` | 소수 (금액이 아님) | `0.05` |
| `CategoryCode` | `CATEGORIES`에 있는 코드만 | `"CAFE"` |
| `Certainty` | `"confirmed"` \| `"assumed"` \| `"unknown"` | |

날짜 형식 변환(`20261203124100` → `2026-12-03T12:41:00`, `01/02` → `credit/check`)은 `data/adapter.js`에서만 한다.

### 0-3. 판단 확실성 (`certainty`)

- 조건 하나하나에 `certainty`를 남기고, 거래 결과는 그중 **가장 약한 값**(confirmed > assumed > unknown)을 따른다.
- `unknown`은 계산(할인·적립·공제)에서 빼고 `pending`으로 따로 모은다.
- `status`라는 이름은 이 용도로 쓰지 않는다(가정값 임시 여부, 카드 규칙 검수 상태, 승인 상태에 이미 쓰임).

### 0-4. 공통 객체

```json
"Amt":     { "confirmed": 0, "assumed": 0 }
"Pending": { "count": 0, "amount": 0 }
"Basis":   { "code": "PERF_EXCLUDED", "value": 35000, "certainty": "confirmed",
             "params": { "category": "TRANSIT", "count": 11 }, "refs": ["A-C002-0193"] }
"AssumptionUse": { "key": "mile_value_krw", "value": 15, "source": "default", "temporary": true }
"Error":   { "ok": false, "error_code": "RULE_UNSUPPORTED", "params": { "card_id": "C002" } }
```

- `Amt`: 화면은 `확정 {confirmed}원 (+ 가정 시 최대 {confirmed+assumed}원)`으로 보여준다. 합계·순위는 `confirmed + assumed`.
- `Basis`: **문장을 넣지 않는다.** `code`는 2-9의 근거 코드, 문장은 `COPY.basis[code]`가 `params`를 채워 만든다. `refs`는 관련 거래의 `approval_id`(근거 보기에서 거래 목록을 펼칠 때 사용).
- `AssumptionUse.source`: `"customer"`(고객 입력) / `"planner"`(기획자 모드 수정) / `"default"`(assumptions 기본값).
- 결과 객체는 모두 `ok: true`를 갖는다. 계산이 실패하면 그 단위(카드 하나)만 `Error`로 돌려주고 다른 단위는 계속 계산한다.

### 0-5. schema_version 확인

엔진은 입력 파일마다 `schema_version`을 확인한다. 다르면 결과의 `warnings`에 `{ "code": "SCHEMA_MISMATCH", "params": { "file": "CARD_RULES", "expected": "1.0", "actual": "0.9" } }`를 넣고, 화면은 상단 경고 배너를 띄운 채 **마지막으로 정상 읽힌 데이터로 계속 동작**한다.

---

## 1. 입력

### 1-1. 마이데이터 원천 모사 (`PERSONAS`, adapter 입력)

V3 0-4·0-8의 CSV 헤더를 그대로 키로 쓴다(마이데이터 필드명, 문자열 날짜, 코드값). 엔진은 이 형식을 직접 읽지 않는다.

```json
{
  "schema_version": "1.0",
  "profiles":  [{ "persona_id": "p1", "name": "김실적", "age": 31, "job": "직장인", "annual_income": 42000000, "children": 0,
                  "mile_value_krw": "", "zenith_voucher_include": "", "lounge_visits_per_year": "", "lounge_value_krw_per_visit": "" }],
  "cards":     [{ "persona_id": "p1", "org_code": "ORG_IM", "card_id": "C001", "card_num": "9411-****-****-1234", "card_name": "iM A 체크카드",
                  "card_member": "1", "card_type": "02", "is_consent": true, "product_code": "IM_A_CHECK" }],
  "card_info": [{ "card_id": "C001", "annual_fee": 0, "issue_date": "20250301", "card_brand": "BC_DOMESTIC", "is_trans_payable": true, "is_cash_card": false }],
  "approvals": [{ "card_id": "C001", "approved_num": "00012345", "approved_dtime": "20261203124100", "approved_amt": 12000,
                  "merchant_name": "스타벅스 동성로점", "merchant_regno": "", "status": "01", "pay_type": "02",
                  "trans_dtime": "", "modified_amt": "", "total_install_cnt": "" }],
  "bills":     [{ "card_id": "C002", "charge_month": "202611", "charge_amt": 412000 }],
  "scenarios": [{ "persona_id": "p3", "scenario_id": "A", "pay_type": "01", "date": "20261220", "merchant_name": "…", "amount": 30000 }]
}
```

- `status` 코드값은 표준 API 원문을 따르고, 의미 매핑(승인·취소·정정·무승인 매입)은 adapter에 둔다.
- 업종 코드, 할인액, 실제 지급 혜택은 **넣지 않는다**(`bills`에 `discount_amt` 없음). 체크카드는 `bills`가 없다.
- 전송요구 미동의 카드는 `merchant_name`, `merchant_regno`가 빈 값이다.

### 1-2. 엔진 입력 고객 (`Customer`, adapter 출력)

```json
{
  "persona_id": "p1",
  "name": "김실적",
  "profile": {
    "annual_income": 42000000,
    "children": 0,
    "business_owner": false,
    "inputs": { "mile_value_krw": null, "zenith_voucher_include": null, "lounge_visits_per_year": null, "lounge_value_krw_per_visit": null }
  },
  "cards": [{
    "card_id": "C001", "org_code": "ORG_IM", "card_name": "iM A 체크카드",
    "product_code": "IM_A_CHECK", "issuer": "IM", "type": "check", "member": "self",
    "brand": "BC_DOMESTIC", "issue_date": "2025-03-01", "is_trans_payable": true,
    "annual_fee": 0, "merchant_consent": true
  }],
  "approvals": [{
    "approval_id": "C001-00012345-20261203124100",
    "card_id": "C001", "approved_num": "00012345",
    "approved_dtime": "2026-12-03T12:41:00", "approved_amt": 12000,
    "merchant_name": "스타벅스 동성로점", "merchant_regno": null,
    "status": "approved", "pay_type": "check",
    "trans_dtime": null, "modified_amt": null, "install_cnt": null
  }],
  "bills": [{ "card_id": "C002", "charge_month": "2026-11", "charge_amt": 412000 }],
  "scenarios": [{ "scenario_id": "A", "approvals": [ /* approvals와 같은 형식, card_id 대신 pay_type만 있어도 됨 */ ] }]
}
```

| 필드 | 값 | 비고 |
|---|---|---|
| `issuer` | `"IM"` \| `"OTHER"` | `OTHER`는 `product_code: null`. 혜택 계산 대상 아님 |
| `type`, `pay_type` | `"credit"` \| `"check"` | |
| `status` | `"approved"` \| `"cancelled"` \| `"modified"` \| `"no_approval"` | 취소·정정은 **원거래 1행**에 최종 상태와 `trans_dtime`을 둔다 |
| `approved_dtime` | DateTime | 무승인 매입은 매출전표 접수일시(V3: 이용일 다음 날) |
| `install_cnt` | 정수 \| null | 할부 개월 수. 무이자 여부는 원천에 없음 → `installment_default` |
| `profile.inputs.*` | 값 \| null | null이면 `ASSUMPTIONS` 기본값 사용 |
| `scenarios` | 시연 기준일 이후 가정 소비 | 관측 거래(`approvals`)와 섞지 않음 |

### 1-3. 카드 규칙 (`CARD_RULES`)

```json
{ "schema_version": "1.0", "cards": [ /* SP 1-4 형식의 카드 객체 11개 */ ] }
```

카드 객체는 **SP 1-4 형식을 따른다.** 아래는 SP 1-4에 대한 확정·보완 사항이다.

| 필드 | 형식 | 비고 |
|---|---|---|
| `annual_fee` | `{ "<brand>": Money }` | **보완.** 브랜드별 연회비. 예 ZENITH `{ "BC_DOMESTIC": 117000, "VISA": 120000 }`. 어느 브랜드를 쓸지는 `card_brand_policy` |
| `brand` | 브랜드 코드 배열 | `annual_fee`의 키와 같은 코드 |
| `status` | `"confirmed"` \| `"temporary"` | 규칙 검수 상태 (`certainty`와 무관) |
| `performance.basis` | `"approval_date"` | 무승인은 `no_approval_basis`(`"receipt_date"`) |
| `performance.cancel_basis` | `"cancel_month"` \| `"original_month"` | **보완.** 취소분을 어느 달 실적에서 빼는지 (A 체크: 취소전표 접수월) |
| `performance.excluded_categories` | CategoryCode[] | |
| `performance.excluded_flags` | 거래 플래그[] (2-2) | **보완.** 무이자할부 등 업종이 아닌 제외 사유 |
| `performance.excluded_benefits` | benefit id[] (선택) | **12-17 보완(대표님 카드).** 이 혜택 영역에 걸리는 거래는 실적에서 뺀다(reason `BENEFIT_TARGET`). 설명서 "할인·적립 대상 매출은 실적 제외"를 보수적으로 읽음 |
| `eligibility` | `{ profile_flag }` (선택) | **12-17 보완.** 고객 `profile[profile_flag]`가 참일 때만 추천(예 `business_owner`). 아니면 `not_eligible` (2-6) |
| `tiers[]` | `{ id, min_prev_month: Money, total_cap: Money\|null }` | 구간 없음(Z 체크)은 `min_prev_month: 0` |
| `cap_groups[]` | `{ id, cap: { "<tier_id>": Money }, count_limit?: { per, max } }` | `count_limit`은 그룹 안 혜택끼리 공유하는 횟수 (그린 아침커피·점심 통합 월 2회) |
| `card_count_limit` | `{ per: "day"\|"month", max, applies_to: benefit_id[] }` \| `null` | 통합 횟수. 없으면 `null` |
| `benefits[]` | 아래 표 | |
| `discount_excluded` | CategoryCode 또는 거래 플래그의 배열 | 둘 다 허용 |
| `annual_benefits[]` | `{ id, type: "voucher", value_key, include_key, condition: { cumulative_min: Money, year_key } }` | ZENITH 바우처 |
| `lounge` | `{ visits_per_year, min_prev_month, brands: [...] }` \| 없음 | 가정값으로만 계산 |
| `transit_payable` | bool (선택, 기본 true) | **보완(12-08).** `false`면 교통 기능 없는 카드(똑디 체크). 추천 시 후불교통을 이 카드로 옮기지 않고 `not_transferred`로 표시 (questions Q13) |
| `uses_assumptions` | 가정값 key[] | |
| `unmodeled` | 문자열[] | 화면 "계산 제외 혜택"에 그대로 표시 (규칙 데이터이므로 문장 허용) |
| `source` | `{ doc, approval, page, approval_page? }` | |
| `service_start` | Date (선택) | 서비스 개시일. 시뮬레이션 기간 중 출시 카드 문구용 |
| `sources` | `{ "<필드명>": { page, section } }` (선택) | 카드 단위 값(연회비, 할인 제외 등)의 PDF 쪽수 |
| `performance.source`, `tiers[].source`, `cap_groups[].source`, `card_count_limit.source` | `{ page, section, note? }` (선택) | 값마다 PDF 쪽수. 엔진은 읽지 않고 근거 보기·검수용 |

`benefits[]` 항목:

| 필드 | 형식 | 비고 |
|---|---|---|
| `id`, `category` | 문자열, CategoryCode | **거래 업종이 `category`와 같고** 가맹점명이 `merchants` 중 하나를 포함해야 대상 (예: `쿠팡이츠`는 DELIVERY라 ONLINE_SHOPPING의 `쿠팡`에 걸리지 않음). `category`만 있고 `merchants`가 비면 그 업종 전체. **둘 다 없으면 전 가맹점 혜택**(Z 체크 0.2%, 기본 마일) — 제외 업종은 `discount_excluded`로 거른다 (Q8) |
| `merchants` | 문자열[] | 가맹점명 **포함 일치**(공백 무시) |
| `merchant_excludes` | 문자열[] | 임대매장 등 제외 패턴 (`백화점`, `이마트점`) |
| `benefit_type` | `"discount"` \| `"cashback"` \| `"point"` \| `"mileage"` \| `"flat"` \| `"per_liter"` | |
| `rate` / `rate_by_tier` | Rate / `{ "<tier_id>": Rate }` | |
| `amount` | Money | `flat`일 때 |
| `per_liter` | Money | `per_liter`일 때. ℓ = 결제액 ÷ `fuel_price_krw_per_liter` |
| `per_amount`, `miles` | Money, 정수 | `mileage`일 때. 1,500원당 1마일 등 |
| `point_value_key` | 가정값 key | `point`·`mileage`의 원화 환산 (`eco_point_value_krw`, `mile_value_krw`) |
| `min_txn`, `max_txn_base` | Money | 건당 최소 / 건당 최대 인정금액 |
| `channel` | `"any"` \| `"offline"` \| `"online_official"` \| `"offline_or_official"` | |
| `requires_autopay` | bool | |
| `time_window` | `{ "from": "08:00", "to": "10:00" }` | `from` 포함, `to` 미포함 |
| `cap` / `cap_group` | `{ "<tier_id>": Money }` / cap_group id | 둘 중 하나 또는 둘 다 |
| `count_limit` | `{ per, scope: "benefit"\|"group"\|"card", max }` | |
| `special` | `{ cap_miles_per_month, overflow_to: benefit_id }` | 마일 특별 적립. 한도는 혜택(대상)별. 한도에 해당하는 결제금액을 넘는 몫은 `overflow_to`(기본 적립)로 |
| `source`, `note` | `{ page, section }`, 문자열 (선택) | PDF 쪽수·조건 원문 요약. 엔진은 읽지 않음 |

브랜드 코드: `BC_DOMESTIC`(BC 국내전용), `BC_GLOBAL`, `VISA`, `MASTERCARD`.

**혜택 매칭 (12-08 보완):** 거래마다 ① 업종·가맹점이 지정된 혜택 중 **목록 순서상 첫 번째** 일치 1개와 ② 전 가맹점 혜택 1개를 찾는다. 둘 다 있으면 함께 적용하되, 같은 `benefit_type`이면(특별 마일 + 기본 마일) 지정 혜택만 적용한다 (Q15). 따라서 같은 거래에 걸릴 수 있는 혜택은 더 좁은 것을 앞에 둔다.

**한도 단위:** `cap`·`cap_groups[].cap`·`total_cap`은 모두 **원화 환산액** 기준이다. 포인트 한도(그린 에코머니 "1만P")는 `eco_point_value_krw` = 1원일 때만 원화와 같다 (Q16).

### 1-4. 업종 (`CATEGORIES`)

```json
{
  "schema_version": "1.0",
  "categories": [ { "code": "CAFE", "group": "LIFE" } ],
  "keyword_rules": [ { "pattern": "스타벅스", "code": "CAFE" }, { "pattern": "후불교통(", "code": "TRANSIT" } ]
}
```

- 코드 목록은 SP 1-5에서 `TRADITIONAL_MARKET`을 뺀 것(전통시장은 소득공제 분류에서만 다룸).
- `keyword_rules`는 AI 결과가 없을 때의 대체 분류. 위에서부터 첫 일치.

### 1-5. 가정값 (`ASSUMPTIONS`)

SP 1-3 형식(`key, label, value, unit, status, editable_by, ui, note`). 이번에 확정·추가한 key:

| key | 기본값 | 값 범위 | 비고 |
|---|---|---|---|
| `channel_unknown_policy` | `"assumed"` | `"assumed"` \| `"unknown"` | 기존 "충족 간주"에서 변경 |
| `channel_inference` | `{ method: "merchant_name", certainty: "confirmed", online_merchants: [...], offline_suffixes: ["점"] }` | `method`: `"merchant_name"` \| `"none"` | 신규(12-08, spec 1-2). 공식 앱·홈페이지 전용 가맹점명 → `online`, 지점명(`○○ 동성로점`)으로 끝나면 `offline`, 그 밖은 추정 불가 → `channel_unknown_policy`. `Txn.channel`에 `{ value, certainty }`로 들어감 (Q3) |
| `installment_default` | `"interest"` | `"interest"` \| `"free"` \| `"unknown"` | 신규 |
| `category_confidence_min` | `0.7` | 0~1 | 신규 |
| `next_month_forecast_method` | `"avg_3m"` | `"avg_3m"` \| `"ai"` | 신규. `"ai"`인데 결과가 없으면 avg_3m |
| `card_brand_policy` | `"domestic_unless_lounge"` | `"domestic_unless_lounge"` \| `"domestic"` \| `"international"` | 신규. 라운지 이용 횟수 입력 시 해외겸용 브랜드로 연회비·라운지 계산 |
| `high_assumption_ratio` | `0.3` | 0~1 | 신규. 순혜택 중 가정분 비중이 이 값 이상이면 "가정 비중 높음" |
| `demo_asof` | `"2026-12-15T23:59:59"` | DateTime | 신규. 시연 기준일 (엔진은 현재 시각을 쓰지 않음) |
| `recommend_groups` | `[{ "id": "credit", "types": ["credit"] }, { "id": "check", "types": ["check"] }]` | 묶음 배열 (`types`는 카드 규칙의 `type`) | 신규(12-09, 12-08 회의). `RecommendResult.groups`의 묶음 기준. 교통·특화 분류가 정해지면 이 값만 바꿈 |
| `next_month_avg_months` | `3` | 1~6 | 신규(12-09, 12-08 회의). `SimulationResult.next_month` = 최근 N개월 월 혜택 평균 |

값을 고르는 순서: `Customer.profile.inputs`(고객 입력) → `ASSUMPTIONS.value`(기획자 모드 수정값 포함). 쓴 값은 결과의 `assumptions_used`에 남긴다.

### 1-6. 소득공제 설정 (`TAX_RULES`)

```json
{
  "schema_version": "1.0",
  "years": {
    "2026": {
      "status": "temporary",
      "threshold_rate": 0.25,
      "rates": { "credit": 0.15, "check": 0.30, "cash_receipt": 0.30, "culture": 0.30, "market": 0.40, "transit": 0.40 },
      "culture_income_max": 70000000,
      "threshold_order": ["credit", "check_cash", "culture", "market_transit"],
      "base_limit": [
        { "income_max": 70000000, "by_children": [3000000, 3500000, 4000000] },
        { "income_max": null,     "by_children": [2500000, 2750000, 3000000] }
      ],
      "extra_limit": [
        { "income_max": 70000000, "amount": 3000000, "classes": ["market", "transit", "culture"] },
        { "income_max": null,     "amount": 2000000, "classes": ["market", "transit"] }
      ],
      "source": ["조세특례제한법 제126조의2", "시행령 제121조의2"]
    }
  }
}
```

- `by_children` 배열 인덱스 = 자녀 수(0, 1, 2명 이상).
- `threshold_order`, `extra_limit` 계산 방식은 체크리스트 #7(법령 확인) 전까지 임시. 엔진 코드에 공제율·한도 숫자를 쓰지 않는다.

### 1-7. 소득공제 분류 (`TAX_CATEGORIES`)

```json
{
  "schema_version": "1.0",
  "classes": ["GENERAL", "EXCLUDED", "MARKET", "TRANSIT", "CULTURE", "UNDETERMINED"],
  "category_map": { "TAX": "EXCLUDED", "UTILITY": "EXCLUDED", "APT_MGMT": "EXCLUDED", "TELECOM": "EXCLUDED",
                    "INSURANCE": "EXCLUDED", "GIFT_CARD": "EXCLUDED", "TUITION": "EXCLUDED", "SOCIAL_INS": "EXCLUDED",
                    "TRANSIT": "TRANSIT", "UNCLASSIFIED": "UNDETERMINED" },
  "default_class": "GENERAL",
  "tax_merchant_table": [ { "merchant_name": "서문시장 ○○상회", "tax_class": "MARKET", "verified": true } ]
}
```

판정 순서: `tax_merchant_table`(가맹점명 일치) → `category_map`(카드 업종 → 공제 분류) → `default_class`. 업종이 미분류면 `UNDETERMINED`(공제 계산 제외, `pending`). 제외 항목 목록은 체크리스트 #8에서 시행령으로 확정한다.

### 1-8. AI 결과 (`AI_OUTPUTS`)

```json
{
  "schema_version": "1.0",
  "generated_at": "2026-12-14T21:00:00",
  "merchant_category": [ { "merchant_name": "스타벅스 동성로점", "category": "CAFE", "confidence": 0.97, "method": "llm" } ],
  "forecast": [ { "persona_id": "p1", "card_id": "C002", "month": "2026-12", "expected_total": 262000, "method": "recurring+weekday" } ],
  "forecast_next_month": [ { "persona_id": "p1", "card_id": "C002", "month": "2027-01",
                             "by_category": { "TRANSIT": 70000, "DELIVERY": 60000, "CAFE": 45000 }, "method": "avg_3m" } ]
}
```

- 파일이 없거나 항목이 빠지면: 업종은 `keyword_rules`, 월말은 일평균 × 남은 일수, 익월은 최근 3개월 같은 카드·업종 평균. 결과에 `method`를 남겨 화면이 "단순 추정"을 표시한다.
- `CATEGORIES`에 없는 코드, `confidence < category_confidence_min` → 미분류(`UNCLASSIFIED`).
- `forecast.expected_total`은 승인액 기준 예측이다. 인정 실적 예측은 엔진이 실적 제외 업종을 빼서 만든다.
- 12-16: `tools/ai_build.js`가 만든다(형식 변경 없음, schema_version 1.0 그대로). 월말 `method` = `recurring+weekday+payday`(정기결제 찾기 + 요일별 하루 소비 × 월급일 뒤 배수 × 이번 달 속도 보정). 업종은 키워드에 안 걸린 가맹점만, `ai/llm_labels.json`(언어 모델 라벨, 검수 전)에서 `method: "llm"`. 근거는 `ai/ai_report.md`. `forecast_next_month`는 아직 만들지 않음(엔진은 지난 달 평균으로 계산).

---

## 2. 엔진

### 2-1. 호출 형식

모든 함수는 마지막 인자로 `ctx`를 받는다. 엔진은 `ctx` 밖의 값을 읽지 않고, 입력 객체를 바꾸지 않는다.

```json
"ctx": {
  "rules": { "cards": "CARD_RULES", "categories": "CATEGORIES", "assumptions": "ASSUMPTIONS",
             "tax": "TAX_RULES", "tax_categories": "TAX_CATEGORIES" },
  "ai": "AI_OUTPUTS 또는 null",
  "asof": "2026-12-15T23:59:59",
  "planner_modified": false,
  "inputs": { "mile_value_krw": 20 }
}
```

`inputs`(선택, 12-08 보완): 고객 입력 가정값. 값 선택 순서는 `ctx.inputs` → `ASSUMPTIONS`. `compareAtCheckout`·`recommendCards`·`calcYearEndTax`·`taxScenarios`는 `Customer.profile.inputs`를 스스로 `ctx.inputs`로 옮기므로, 화면은 `calcBenefit`·`simulateCard`를 직접 부를 때만 넣으면 된다. 쓴 값은 `assumptions_used[].source = "customer"` (Q7).

| 함수 | 반환 | 결과물 |
|---|---|---|
| `normalize(customer, ctx)` | `{ ok, txns: Txn[], warnings }` | 공통 |
| `categorize(merchant_name, ctx)` | `CategoryResult` | 공통 |
| `calcPerformance(card, txns, month, ctx)` | `PerformanceResult` | ① ② |
| `forecastMonthEnd(card, txns, ctx)` | `PerformanceResult`의 `forecast` 부분 | ① |
| `calcBenefit(card, txns, month, ctx)` | `BenefitResult` | ① ② |
| `calcNetGain(parts)` | `Amt` | ① (계산식 테스트 대상) |
| `compareAtCheckout(customer, purchase, ctx)` | `CheckoutResult` | ① |
| `simulateCard(product_code, txns, months, ctx)` | `SimulationResult` | ② |
| `recommendCards(customer, ctx)` | `RecommendResult` | ② |
| `calcYearEndTax(customer, ctx)` | `TaxResult` | ③ |
| `taxScenarios(customer, ctx, opts?)` | `TaxScenarioResult` | ③ |
| `frequentMerchants(customer, ctx)` | `{ ok, feature: "frequent_merchants", merchants: [ { merchant_name, category, count, amount, last_amount, last_dtime } ] }` | ① (12-08 보완, S1-3 가맹점 칩) |

`card` 인자는 보유 카드(`Customer.cards[]`)이고, 규칙은 `product_code`로 `ctx.rules.cards`에서 찾는다. `simulateCard`는 보유하지 않은 카드를 가정하므로 `product_code`를 받는다.

### 2-2. 정규화 거래 (`Txn`)

```json
{
  "approval_id": "C002-00031877-20261201083000",
  "card_id": "C002", "pay_type": "credit",
  "dtime": "2026-12-01T08:30:00", "month": "2026-12",
  "merchant_name": "후불교통(지하철)",
  "amount": 5600,
  "original_amt": 5600,
  "status": "no_approval",
  "category": { "code": "TRANSIT", "source": "keyword", "confidence": null, "certainty": "confirmed" },
  "flags": { "NO_APPROVAL": "confirmed", "AUTOPAY": null, "EASY_PAY_PG": null, "INSTALLMENT_INTEREST": null, "INSTALLMENT_FREE": null, "CANCELLED": null },
  "channel": { "value": null, "certainty": "unknown" },
  "perf_events": [ { "month": "2026-12", "amount": 5600 } ],
  "is_scenario": false
}
```

- `amount`: 최종 유효액(취소 0, 정정은 `modified_amt`).
- `flags`: 값이 있으면 그 플래그가 성립하고 값은 그 판단의 `certainty`, null이면 성립 안 함. 플래그 목록: `NO_APPROVAL`, `AUTOPAY`(assumed, `autopay_inference`), `EASY_PAY_PG`(가맹점명 목록 기준 confirmed), `INSTALLMENT_INTEREST`/`INSTALLMENT_FREE`(`installment_default`), `CANCELLED`, `MODIFIED`.
- `channel.value`: `"online"` \| `"offline"` \| null. 가맹점명으로 추정 못 하면 null이고, 조건 판정 때 `channel_unknown_policy`를 적용한다.
- `perf_events`: 실적 귀속. 일반 거래는 승인월에 `+approved_amt`. 취소는 `cancel_basis`에 따라 원거래 월 `+approved_amt`와 취소월 `−approved_amt` 두 이벤트, 정정은 차액 이벤트. 카드마다 `cancel_basis`가 달라 정규화 단계에서는 기본(취소월 차감)으로 만들고 `calcPerformance`가 카드 규칙대로 다시 묶는다.

`CategoryResult`: `{ "code", "source": "ai"|"keyword"|"none", "confidence", "certainty" }`. 미분류는 `code: "UNCLASSIFIED"`, `certainty: "unknown"`.

### 2-3. 실적 (`PerformanceResult`)

```json
{
  "ok": true, "feature": "performance",
  "card_id": "C002", "product_code": "IM_KPASS_CREDIT", "month": "2026-12", "asof": "2026-12-15T23:59:59",
  "approved_total": 300000,
  "recognized": { "confirmed": 127000, "assumed": 3000 },
  "excluded": { "amount": 165000, "by_reason": [ { "code": "CATEGORY", "category": "TRANSIT", "amount": 35000, "count": 11 } ] },
  "pending": { "count": 0, "amount": 0 },
  "tier": { "current_id": null, "current_min": null, "next_id": "T30", "next_min": 300000, "shortfall": 170000 },
  "forecast": { "month_end_recognized": 260000, "shortfall": 40000, "method": "daily_avg", "certainty": "assumed" },  // shortfall = 다음 구간 목표 − 월말 예상 (0 이상, 12-16 추가)
  "state": "short_expected",
  "basis": [],
  "txn_trace": [ { "approval_id": "…", "recognized": false, "reason_code": "PERF_EXCLUDED_CATEGORY", "certainty": "confirmed" } ]
}
```

- 미분류 거래는 실적에 **인정하되 `assumed`**로 넣는다(decisions.md).
- `state`: `met`(충족) / `on_track`(월말 예상 충족) / `short_expected`(월말 예상 미달) / `no_requirement`(구간 없음).
- `tier.shortfall` = `next_min − (confirmed + assumed)`, 0 미만이면 0.
- `tier.current_min`(12-08): 지금 구간의 최소 실적. 게이지 목표는 `next_min`이 있으면 그것, 없으면(최상위 구간) `current_min`.

### 2-4. 혜택 (`BenefitResult`)

```json
{
  "ok": true, "feature": "benefit",
  "card_id": "C001", "product_code": "IM_A_CHECK", "month": "2026-12",
  "prev_month_recognized": { "confirmed": 342000, "assumed": 0 }, "tier_id": "T30",
  "total": { "confirmed": 6400, "assumed": 1200 },
  "pending": { "count": 2, "amount": 31000 },
  "by_benefit": [ { "benefit_id": "COFFEE", "amount": { "confirmed": 2000, "assumed": 0 }, "cap": 2000, "cap_hit": true,
                    "count_used": 3, "miles": null, "points": null } ],
  "by_group": [ { "group_id": "…", "amount": { "confirmed": 0, "assumed": 0 }, "cap": 5000, "cap_hit": false } ],
  "card_cap": { "cap": 10000, "hit": false },
  "unmodeled": ["후불교통 기능(결제수단)"],
  "assumptions_used": [],
  "basis": [],
  "txn_trace": [ { "approval_id": "…", "benefit_id": "COFFEE", "base_amt": 12000, "raw_amount": 1200, "applied_amount": 0,
                   "certainty": "confirmed", "reason_code": "CAP_CARD_DAILY_COUNT" } ]
}
```

- 전월 구간은 `prev_month_recognized`의 `confirmed + assumed`로 정한다. 가정분이 있어야만 구간에 닿으면 이번 달 혜택 전체를 `assumed`로 표시한다.
- 한도는 승인일시 순으로 횟수 → 영역 → 그룹 → 카드 전체 순서로 적용한다. 한도 때문에 깎인 금액은 `raw_amount − applied_amount`.
- 원 단위 처리: 거래별 `raw_amount`에 `rounding`(기본 버림)을 적용한 정수.
- **마일 (12-08 보완, Q19):** 상품안내장 산식대로 혜택별 **월 결제금액 합계** ÷ 단위금액 × 마일을 한 번 반올림하고 × 마일 가치를 버림. 그래서 마일 거래의 `txn_trace`는 `reason_code: "MILEAGE_ACCRUED"`, `raw_amount`·`applied_amount` 0이고, 금액은 `by_benefit[].miles`·`amount`와 근거 `MILEAGE_APPLIED`에 있다.
- 판단 보류 거래의 `txn_trace`는 `reason_code: "PENDING_EXISTS"` + `pending_reason`(`category` / `channel` / `flag:<플래그>`).

### 2-5. 결제 전 비교·실질 이득 (`CheckoutResult`)

입력 `purchase`: `{ "merchant_name": "배달의민족", "amount": 36000, "dtime": "2026-12-16T19:00:00", "mode": "shift"|"extra", "baseline_card_id": "C001" }`
- `shift`: 원래 `baseline_card_id`로 할 소비를 옮김(추가 소비 0). `extra`: 계획에 없던 추가 소비.

```json
{
  "ok": true, "feature": "checkout_compare", "purchase": { },
  "options": [ {
    "card_id": "C002",
    "this_month_delta": { "confirmed": -1800, "assumed": 0 },
    "next_month_delta": { "confirmed": 0, "assumed": 9000 },
    "extra_spend": 0,
    "net_gain": { "confirmed": -1800, "assumed": 9000 },
    "perf_after": { "state": "met", "tier_id": "T30" },
    "rank": 1, "ok": true
  } ],
  "best_card_id": "C002",
  "basis": []
}
```

- `calcNetGain({ this_month_delta, next_month_delta, extra_spend })` = `this_month_delta + next_month_delta − extra_spend`. `extra_spend`는 확정분(`confirmed`)에서 뺀다.
- 각 delta는 **보유 카드 전체**의 혜택 합계 차이(이 결제를 baseline 카드로 했을 때 대비).
- 익월 효과: 결제 카드에 따라 이번 달 실적 → 다음 달 구간이 바뀌는 효과. 다음 달 소비는 `forecast_next_month` 또는 3개월 평균이므로 항상 `assumed`.

### 2-6. 카드 추천 (`SimulationResult`, `RecommendResult`)

```json
{
  "ok": true, "feature": "recommend", "persona_id": "p2",
  "period": { "from": "2026-06", "to": "2026-11", "prep_month": "2026-05" },
  "ranking": [ {
    "product_code": "IM_TRAVEL", "rank": 1, "ok": true,
    "brand_used": "BC_DOMESTIC",
    "annual_net": { "confirmed": 98000, "assumed": 12000 },
    "items": {
      "monthly_benefit": { "confirmed": 110000, "assumed": 12000 },
      "mileage": { "confirmed": 0, "assumed": 0 },
      "voucher": { "confirmed": 0, "assumed": 0 },
      "lounge": { "confirmed": 0, "assumed": 0 },
      "annual_fee": -14000
    },
    "assumption_ratio": 0.11, "high_assumption": false,
    "monthly": [ { "month": "2026-06", "tier_id": "T30", "benefit": { "confirmed": 9000, "assumed": 0 }, "cap_hits": ["DAILY_A"] } ],
    "not_transferred": { "count": 22, "amount": 61000, "reason_code": "NO_TRANSIT_FUNCTION" },
    "unmodeled": [], "assumptions_used": []
  } ],
  "basis": []
}
```

- 연간 항목: `monthly_benefit` = 6개월 합 × 2, `mileage` = 6개월 마일 × 2 × 마일 가치(`assumed`), `voucher` = 연 1회(조건·`zenith_voucher_include`), `lounge` = min(고객 횟수, 제공 횟수) × 1회 가치 × 실적 충족 월 비율(`assumed`), `annual_fee` = 연 1회 차감(`card_brand_policy`로 정한 브랜드).
- 포인트·마일 환산분과 바우처·라운지는 항상 `assumed`.
- `assumption_ratio` = 가정분 ÷ (확정분 + 가정분, 연회비 제외).
- `simulateCard`는 같은 구조의 카드 한 장 결과(`ranking[]` 원소 + `monthly`)를 돌려준다.
- `groups`(12-09 보완, 12-08 회의 "유형별 맞춤 추천", 선택 필드라 1.0 유지): `RecommendResult.groups = [ { group_id, product_codes, best } ]`. 묶음 기준은 가정값 `recommend_groups`(기본 신용·체크). `product_codes`는 `ranking`과 같은 순서(연간 예상 순혜택 큰 순)이고 계산 실패 카드는 넣지 않는다. `best`는 첫 카드(없으면 null). 화면은 순위 숫자 대신 이 묶음으로 "신용카드 중 / 체크카드 중 소비에 맞는 카드"를 보여 준다. `ranking[].rank`는 그대로 남지만 화면에 순위로 표시하지 않는다(12-08 회의).
- `groups[].explain`(12-17 보완, 피그마 V3-3 "추천 근거 보이기", 선택 필드라 1.0 유지): `{ best, best_net, runner_up: { product_code, net, diff } | null, conditions: [ { code, amount, params } ], without: { code, best_net, winner, winner_net, margin } | null }`. `conditions`의 code = `REC_MILEAGE`(params miles·mile_value_krw) · `REC_AUTOPAY` · `REC_VOUCHER` · `REC_ASSUMED_OTHER`(params ai_used, 나머지 가정분). 자동이체·바우처는 가정값 `recommend_explain_conditions`의 off 값으로 그 카드를 다시 계산한 차이, `without` = 그 조건을 같은 유형 카드 모두에서 뺐을 때 1위가 바뀌는 첫 조건. `simulateCard` 결과 `items.mileage_miles`(1년 환산 마일)도 추가. 문장은 copy.js(`basis.REC_*`, `rec.*`).
- `groups[].explain.close_call`(12-17 AI·고객층 줄, 선택 필드라 1.0 유지): 1·2위 차이가 `max(recommend_close_margin.krw, 1위 순혜택 × ratio)` 이하일 때만 `{ margin, diff, factors: [ { code, best, runner_up, favors } ], leans }`, 아니면 null. code = `CLOSE_CONFIRMED`(확정분 큰 쪽) · `CLOSE_ANNUAL_FEE`(연회비 작은 쪽) · `CLOSE_REQUIREMENT`(첫 구간 전월 실적 조건 작은 쪽), favors·leans = `best` | `runner_up` | `same`. **순위는 바꾸지 않는다**(근거로만 씀).
- `not_eligible`(12-17, 선택 필드): 카드 규칙 `eligibility.profile_flag`(예 `business_owner`)가 고객 `profile`에 참이 아니면 추천 대상에서 빼고 `[ { product_code, reason_code: "NOT_ELIGIBLE", params } ]`에 남긴다.
- `next_month`(12-09 보완, 12-08 회의 "다음 달 예상 혜택", 선택 필드): `{ month, amount: Amt, basis_months: [YYYY-MM], method: "avg_recent_months" }`. `amount` = 시뮬레이션 최근 N개월(`next_month_avg_months`, 기본 3) 월 혜택 + 마일 환산의 평균(버림). **이 카드로 계속 결제한다고 가정한 값이라 전부 `assumed`.** 연회비·바우처·라운지(연 단위)는 넣지 않는다. 새로 발급한 첫 달의 전월 실적 조건·신규 발급 혜택은 반영하지 않는다(화면에 "계속 결제한다고 가정" 표시). `month`는 기준일(`ctx.asof`)의 다음 달(시연 2027-01).
- `by_category`(12-08 보완, S2-3 업종별 막대·S2-2 한 줄 이유): `[ { category, amount: Amt } ]`. 혜택 영역(`benefits[].category`, 없으면 `"ALL"` = 전 가맹점)별로 한도까지 적용된 월 혜택을 모아 `monthly_benefit`과 같은 방식(× 12/개월 수, 버림)으로 연간 환산. 큰 순서로 정렬하고 0원은 뺀다. 마일 적립은 `items.mileage`에만 있다. 업종별 버림 때문에 합계가 `monthly_benefit`보다 몇 원 작을 수 있다.

### 2-7. 연말정산 (`TaxResult`, `TaxScenarioResult`)

```json
{
  "ok": true, "feature": "tax", "persona_id": "p3", "year": "2026", "asof": "2026-12-15T23:59:59",
  "income": 48000000, "children": 0,
  "threshold": 12000000,
  "usage": { "credit": 12350000, "check": 215000, "cash_receipt": 0, "culture": 0, "market": 150000, "transit": 805000,
             "excluded": 530000, "undetermined": 0 },
  "usage_eligible": 13505000,
  "threshold_fill": [ { "class": "credit", "used": 12000000 } ],
  "deduction": { "base": 499000, "extra": 0, "total": 499000 },
  "limits": { "base_limit": 3000000, "base_hit": false, "extra_limit": 3000000, "extra_hit": false },
  "pending": { "count": 0, "amount": 0 },
  "assumptions_used": [], "basis": []
}
```

- 근로소득이 없으면(`profile.annual_income`이 0·없음, 12-17 최대표 개인사업자) `{ ok: false, error_code: "NO_WAGE_INCOME" }`. 카드 소득공제는 근로소득자 제도라 계산하지 않는다(사업소득은 종합소득세, 화면 B-2).
- `usage_eligible`(12-08, 3단계 문턱 게이지용): 공제 대상 사용액 합계(제외·미확정 빼고). 화면이 더하지 않도록 엔진이 준다.
- `threshold_passed`(12-08 보완): `usage_eligible >= threshold`. 화면은 비교하지 않고 이 값으로 "공제 문턱 넘었어요" 배지를 정한다.
- `pending_items`(12-08 보완): 판단 보류 거래 목록 `[ { approval_id, card_id, dtime, merchant_name, amount, reason_code } ]`(승인일시 순). `reason_code`: `TAX_PAY_TYPE_UNKNOWN`(신용·체크 불명), `TAX_CLASS_UNDETERMINED`(분류표에서 보류). 건수·금액 합은 `pending`과 같다. 12-16: 항목에 `pay_type`, `assigned`(고객이 고른 값, 없으면 null)를 더함. 고른 항목도 목록에는 남지만 `pending` 합에서는 빠진다.
- `opts.pending_assign`(선택, 12-16, 피그마 B3 시트 "분류하지 못한 결제"): `{ approval_id: 값 }`. `TAX_PAY_TYPE_UNKNOWN` → `"credit"`·`"check"`, `TAX_CLASS_UNDETERMINED` → `"market"`(전통시장)·`"general"`(일반, 결제수단대로). `calcYearEndTax`·`taxScenarios` 모두 받는다. 결과 `pending_assigned: { count, amount }`, basis `TAX_PENDING_ASSIGNED`(assumed).
- **6단계 Batch 3 보완(12-12, 선택 필드만 추가라 schema_version `1.0` 유지)**
  - `calcYearEndTax(customer, ctx, opts)`·`taxScenarios(customer, ctx, opts)`의 `opts.annual_income`(선택, N4 총급여 슬라이더): 양의 정수면 profile 대신 이 총급여로 계산. 결과 `income_source`: `profile` / `input`.
  - `stage`: `{ code, to_threshold, over_threshold, reached_date, forecast, base_limit_left }`. `code`: `before_threshold`(문턱 전) / `over_threshold`(문턱 넘음) / `base_limit_hit`(기본 한도 도달). `reached_date`: 공제 대상 사용액 누적이 문턱을 처음 넘은 날(관측, `YYYY-MM-DD`). `forecast`(문턱 전일 때만): `{ date, within_year, monthly_avg, basis_months, method: "avg_recent_months", certainty: "assumed" }` — 기준월을 뺀 최근 `tax_reach_avg_months`개월 일평균으로 남은 금액을 채우는 날. `base_limit_left`: 기본 한도 − 기본 공제액(공제액 기준).
  - **12-15 보완(12-14 피드백, 선택 필드만 추가라 schema_version `1.0` 유지)** `monthly_usage`: `[ { month: "YYYY-MM", amount, partial } ]` — 귀속연도 1월 ~ 기준일이 속한 달의 공제 대상 사용액(카드·대중교통·전통시장 등, 판단 보류·공제 제외는 뺌) 월별 합. `partial`: 기준일이 그 달 마지막 날 전이면 true. `monthly_avg`: 다 지난 달(partial 제외) 평균, 버림. 화면 "월별 카드 사용금액".
  - `tax_saving`: `{ confirmed: 0, assumed, rate }` = 예상 소득공제액 × `marginal_tax_rate`(가정, 버림). 근거 창에만 표시, 환급액 아님.
  - `assumptions_used`에 `marginal_tax_rate`(+ 문턱 전이면 `tax_reach_avg_months`). 근거 코드 `TAX_REACHED`, `TAX_REACH_FORECAST`, `TAX_SAVING` 추가.
  - `recommendCards` ranking 항목 `held`(boolean): 고객이 이미 가진 상품인지(S3-1 "앞으로 이렇게 쓰면" 추천 체크카드 배지).
- `taxScenarios(customer, ctx, opts)`의 `opts.remaining_amount`(선택, 12-08 보완, S3-2 슬라이더): 각 시나리오의 결제 합계를 이 금액으로 비례 조정한다(가맹점 구성 유지, 거래별 버림 후 남는 원은 마지막 거래에). 없으면 `Customer.scenarios` 그대로. 결과에 `remaining_amount`(없으면 null)를 함께 돌려준다.
- 공제 분류 우선순위: `EXCLUDED`·`UNDETERMINED` → `MARKET`·`TRANSIT`·`CULTURE` → 결제수단(신용/체크)별 일반.
- `TaxScenarioResult`: `{ ok, feature: "tax_scenarios", base_total, remaining_amount, scenarios: [ { scenario_id, deduction_total, delta_vs_base, delta_vs_first, tax_saving_vs_first, usage_added } ], assumptions_used }`. `tax_saving_vs_first` = `{ confirmed: 0, assumed, rate }`: delta_vs_first × 한계세율 가정(`marginal_tax_rate`), 버림 (12-16, 피그마 B3-s "세금 약 ○원"; 환급액이 아님). 시나리오 소비는 `Customer.scenarios`에서만 가져온다. 12-16 피그마 B4 "카드 혜택까지 합치면": `card_benefit`(시나리오 결제를 보유 카드에 넣었을 때 그 달 혜택 증가분, 금액 묶음), `card_benefit_by_card`, `card_benefit_vs_first`, `card_benefit_vs_first_by_type`(`credit`·`check`별 차이), `net_vs_first`(= tax_saving_vs_first + card_benefit_vs_first). 규칙 있는 iM 카드는 카드 엔진으로 넣기 전·후 차이(확정·가정 그대로), 규칙 없는 카드(타사)는 결제액 × `other_card_benefit_rate`(가정, 버림). 다음 달 실적 구간 변화는 넣지 않는다.

### 2-8. 결과 상태 코드 (화면 → `COPY.state[...]`)

| feature | state |
|---|---|
| performance | `met`, `on_track`, `short_expected`, `no_requirement` |
| 공통 오류 | `RULE_UNSUPPORTED`, `CALC_ERROR`, `NO_RULE_FOR_PRODUCT`, `SCHEMA_MISMATCH` |
| 공통 표시 | `HIGH_ASSUMPTION`, `SIMPLE_ESTIMATE`(AI 대체), `PLANNER_MODIFIED`, `PENDING_EXISTS` |
| recommend | `NO_TRANSIT_FUNCTION` (`not_transferred.reason_code`, 12-08) |

### 2-9. 근거 코드 (초기 목록, `COPY.basis[...]`)

| code | params | 쓰는 곳 |
|---|---|---|
| `PERF_APPROVED_TOTAL` | count | 실적 |
| `PERF_RECOGNIZED` | count | 실적 |
| `PERF_EXCLUDED_CATEGORY` | category, count | 실적 |
| `PERF_EXCLUDED_FLAG` | flag, count | 실적 |
| `PERF_UNCLASSIFIED_ASSUMED` | count | 실적 |
| `PERF_CANCEL_MOVED` | from_month, to_month | 실적 |
| `FORECAST_METHOD` | method, days_left | 실적 |
| `FORECAST_NEXT_MONTH` | method | 결제 전 비교 (다음 달 예상 방식, 12-08 추가) |
| `TIER_SELECTED` | tier_id, prev_month | 혜택 |
| `BENEFIT_APPLIED` | benefit_id, rate, base_amt | 혜택 (discount·cashback) |
| `BENEFIT_FLAT_APPLIED` | benefit_id, amount, count | 혜택 (flat, 12-08) |
| `BENEFIT_PER_LITER_APPLIED` | benefit_id, base_amt, fuel_price, per_liter | 혜택 (per_liter, 12-08) |
| `POINT_APPLIED` | benefit_id, base_amt, rate, point_value | 혜택 (point, 12-08) |
| `MILEAGE_APPLIED` | benefit_id, base_amt, per_amount, miles_per_unit, miles, mile_value | 혜택 (mileage 월 합계, 12-08) |
| `MILEAGE_ACCRUED` | benefit_id | 혜택 `txn_trace` reason_code 전용 (12-08) |
| `BENEFIT_EXCLUDED_CATEGORY` | benefit_id, category | 혜택 (12-08, Q10) |
| `BENEFIT_EXCLUDED_FLAG` | benefit_id, flag | 혜택 (12-08, Q10) |
| `BENEFIT_AUTOPAY_REQUIRED` | benefit_id | 혜택 (12-08, Q10) |
| `BENEFIT_CHANNEL_FAIL` | benefit_id, channel | 혜택 (12-08, Q10) |
| `BENEFIT_MIN_TXN_FAIL` | benefit_id, min_txn | 혜택 |
| `BENEFIT_CHANNEL_ASSUMED` | benefit_id, channel | 혜택 |
| `BENEFIT_TIME_WINDOW_FAIL` | benefit_id, from, to | 혜택 |
| `BENEFIT_EASY_PAY_EXCLUDED` | — | 혜택 |
| `CAP_BENEFIT` / `CAP_GROUP` / `CAP_CARD` | cap | 혜택 |
| `CAP_CARD_DAILY_COUNT` / `CAP_COUNT` | per, max | 혜택 |
| `MILEAGE_OVERFLOW` | from, to, base_amt | 혜택 (12-08: 마일 수 대신 기본 적립으로 넘어간 결제금액) |
| `ASSUMPTION_USED` | key, value, source | 공통 |
| `NET_GAIN_PARTS` | this_month, next_month, extra | ① |
| `ANNUAL_ITEM` | item, value | ② |
| `NOT_TRANSFERRED` | reason_code, count | ② |
| `TAX_THRESHOLD` | income, rate | ③ |
| `TAX_CLASS_SUM` | class, amount, rate | ③ |
| `TAX_LIMIT` | limit, hit | ③ |

코드를 추가하면 `COPY.basis`에 같은 키를 함께 추가한다. 통합 테스트 `INT-COPY-COVERAGE`가 세 고객 전체 계산에서 나온 코드·`{이름}`이 copy.js에 모두 있는지 확인한다. copy에 없는 코드는 화면이 코드 이름을 그대로 보여준다(누락이 눈에 띄도록).

### 2-10. 소비 분석·채우면 받는 혜택 (6단계 Batch 4 보완, 12-12, 함수 추가라 schema_version `1.0` 유지)

- `summarizeSpending(customer, ctx)` → `{ ok, feature: "spending", period: { from, to, months }, total, count, monthly_avg, monthly: [ { month, amount, count } ], by_category: [ { category, rank, amount, count, monthly_avg, share_pct } ], top, others: { category_count, amount, count, monthly_avg, share_pct }, unclassified: { count, amount, monthly_avg, share_pct, certainty: "unknown" }, cancelled: { count, amount }, this_month: { month, amount, count, asof_date }, assumptions_used, basis }`
  - 카드 규칙과 별개. 기준월을 뺀 최근 `spending_basis_months`(6)개월 중 결제가 처음 나온 달부터 센다. 금액은 취소·정정 반영 금액(0 이하 제외), 시나리오·기준일 이후 제외.
  - 업종은 `categories.js` 코드. 분류 못 한 결제(UNCLASSIFIED·unknown)는 순위 밖 `unclassified`로. `top` = 상위 `spending_top_n`(5)개, 나머지는 `others`. `share_pct`는 top + others + unclassified 합이 100인 정수 %(최대 나머지 방식). top 밖 업종의 `share_pct`는 null.
  - `this_month`: 기준월 1일~기준일 결제(홈 "이번 달 소비" 카드).
  - 근거 코드 `SPEND_PERIOD`(from, to, months), `SPEND_TOTAL`(count, monthly_avg), `SPEND_UNCLASSIFIED`(count), `SPEND_CANCELLED`(count).
- `calcFillBenefit(card, txns, month, ctx)` → `{ ok, feature: "fill_benefit", state, target_tier_id, target, recognized, shortfall, trend_recognized, trend_tier_id, next_month, if_met, if_trend, delta, basis_months, method: "avg_recent_months", assumptions_used, basis }`
  - `state`: `fill_needed`(월말 예상 < 다음 구간 기준) / `on_track` / `no_next_tier`(올라갈 구간 없음, 나머지 필드 없음).
  - `if_met`·`if_trend`: 다음 달 구간을 각각 "다음 구간 기준만큼 채움" / "월말 예상 인정 실적"으로 두고, 기준월 직전 `next_month_avg_months`(3)개월 이 카드 거래를 그대로 다시 쓴 월 혜택 평균(버림). 전부 `assumed`. `delta` = max(0, 차).
  - 근거 코드 `FILL_TARGET`(tier_id, shortfall), `FILL_TREND`(tier_id), `FILL_NEXT_MONTH`(method, months, if_met, if_trend).

### 2-11. 홈 배너·알림 (6단계 Batch 5 보완, 12-12, 함수 추가라 schema_version `1.0` 유지)

- `homeNotices(customer, ctx)` → `{ ok, feature: "home_notices", tax_banner, rec_banner, alerts: [], assumptions_used, basis }`
  - 새 계산은 없다. `calcYearEndTax`·`calcPerformance`(기준월)·`recommendCards` 결과를 상태 코드로 모은다. 문장은 `copy.js`(`home.tax_banner_*`, `alert.*`).
  - `tax_banner`: `{ code, year, threshold, to_threshold, over_threshold, base_limit_left, base_limit, forecast_date }`. `code` = `before_threshold` / `over_threshold` / `limit_near` / `base_limit_hit`. `limit_near`는 기본 한도 안 공제액 ≥ 기본 한도 × `tax_limit_near_ratio`(0.9)이고 아직 넘지 않았을 때.
  - `rec_banner`: 아직 없는 iM 카드 중 연간 예상 순혜택(`annual_net`, 확정 + 가정)이 가장 큰 카드 `{ product_code, name, type, annual_net, period }`. 0원 이하면 null. 12-12(Batch 6): 가정 비중(`assumption_ratio`)이 `home_banner_assumption_max`(0.6) 이상인 카드는 뺀다(상품 화면 추천에는 남음). 필드 변화 없음.
  - `alerts[]`: `{ code, target, date, certainty, params, card_id?, product_code? }`. `target`은 누르면 갈 화면(`tax`/`my`).
    - `TAX_THRESHOLD_PASSED`(date = 공제 기준금액을 넘은 결제일, params threshold·over)
    - `PERF_MET`(이번 달 첫 실적 구간 충족 카드마다, params target·recognized·month, date null — 충족일은 계산하지 않음)
    - `TAX_LIMIT_NEAR`(params limit·left·ratio)


---

## 3. 손 검산 (규격이 계산을 담을 수 있는지 확인)

| 대상 | 규격상 값 | 기대값 |
|---|---|---|
| T1 기존 소비 이동 | `calcNetGain({ this: {c:-1800,a:0}, next: {c:0,a:9000}, extra: 0 })` → `{c:-1800, a:9000}`, 합 7,200 | +7,200 ✓ |
| T2 실적용 추가 소비 | `calcNetGain({ this: {c:0,a:0}, next: {c:0,a:8000}, extra: 40000 })` → `{c:-40000, a:8000}`, 합 −32,000 | −32,000 ✓ |
| 박연말 12/15 | 문턱 12,000,000을 credit에서 채움 → 신용 350,000×0.15=52,500, 체크 215,000×0.30=64,500, 대중교통 805,000×0.40=322,000, 전통시장 150,000×0.40=60,000 → `deduction.total` 499,000, 한도 300만 미도달 | 49.9만 ✓ |
| 박연말 시나리오 A / B | 499,000 + 600,000×0.15 = 589,000 / 499,000 + 600,000×0.30 = 679,000, `delta_vs_first` 90,000 | 58.9만 / 67.9만 / +9만 ✓ |

T1·T2는 `calcNetGain`만 쓰는 계산식 테스트이고 카드 규칙과 무관하다. `compareAtCheckout`의 실제 값은 통합 테스트에서 확인한다.
