# 3단계 인수인계 (화면 틀 + ① 내 카드)

2026-12-08 기준. 새 채팅에는 CLAUDE.md, `docs/design.md`(화면 구성), `docs/interfaces.md`(규격), 이 문서를 함께 준다.

## 1. 현재 상태

- `node tools/validate.js` → **통과 90 · 실패 0 · skip 0** (계산식 2, 규칙 57, 통합 31). `tests/tests.html`도 같은 결과
- `rules/cards.js` 11종 완성(PDF 리플렛 직접 확인). 생성기 Q12 버그 수정 후 데이터 재생성
- 엔진 함수는 interfaces.md 2-1 표 그대로 동작한다. 화면은 이 함수들의 결과만 읽는다
- 근거·상태 코드는 모두 `copy/copy.js`에 문구가 있다(통합 테스트 `INT-COPY-COVERAGE`가 자동 확인). 엔진이 새 코드를 내면 이 테스트가 실패한다

## 2. 화면에서 스크립트 읽는 순서

```html
<script src="rules/cards.js"></script>
<script src="rules/categories.js"></script>
<script src="rules/assumptions.js"></script>
<script src="rules/tax.js"></script>
<script src="rules/tax_categories.js"></script>
<script src="data/personas.js"></script>
<script src="copy/copy.js"></script>
<script src="ai/outputs.js" onerror="window.AI_OUTPUTS = null"></script>
<script src="data/adapter.js"></script>
<script src="engine/engine.js"></script>
```

```js
var ctx = { rules: { cards: CARD_RULES, categories: CATEGORIES, assumptions: ASSUMPTIONS, tax: TAX_RULES, tax_categories: TAX_CATEGORIES },
            ai: window.AI_OUTPUTS || null, asof: "2026-12-15T23:59:59", planner_modified: false };
var customer = Adapter.toCustomer(PERSONAS, "p1");     // p1 김실적, p2 이소비, p3 박연말
var txns = Engine.normalize(customer, ctx).txns;
```

`tests/tests.html`이 같은 방식으로 읽으므로 참고용 예시다.

## 3. ① 내 카드: 화면 ↔ 엔진 (김실적 실제 값, 12/15 기준)

보유 카드: C001 `IM_A_CHECK`(체크), C002 `IM_KPASS_CREDIT`(신용).

| 화면 | 엔진 호출 | 쓰는 필드 | 김실적 값 |
|---|---|---|---|
| S1-1 게이지 | `calcPerformance(card, txns, "2026-12", ctx)` | `recognized`, `tier.next_min`, `tier.shortfall`, `forecast.month_end_recognized`, `state` | C001 인정 확정 367,400 + 가정 20,000, `met` · C002 인정 133,000, 목표 300,000, 부족 167,000, 월말 예상 274,866(단순 추정), `short_expected` |
| S1-1 예상 혜택 | `calcBenefit(card, txns, "2026-12", ctx)` | `total`, `pending`, `tier_id` | C001 확정 5,835 · 판단 보류 2건 20,000 / C002 가정 4,410 (11월 구간이 가정분에 기대어 충족 — Q11) |
| S1-2 제외 내역 | `calcPerformance` | `excluded.by_reason[]` (category·amount·count) | C002 후불교통 38,950(10건) · 도시가스 30,050 · 상품권 100,000 = 169,000 |
| S1-3 → S1-4 비교 | `compareAtCheckout(customer, { merchant_name, amount, dtime, mode, baseline_card_id }, ctx)` | `options[]`(`this_month_delta`, `next_month_delta`, `extra_spend`, `net_gain`, `perf_after`, `rank`), `best_card_id` | 배달의민족 36,000, `shift`, 기준 C001 → **C002가 1위**, 실질 이득 확정 −1,800 + 가정 8,816 = 7,016, K-패스 월말 310,866으로 30만 충족 |
| 근거 보기 | 각 결과의 `basis[]` | `code` → `COPY.basis[code].text`의 `{이름}`을 `params`·`value`로 채움 | |
| 가정 표시 | 각 결과의 `assumptions_used[]` | `key`, `value`, `source`(`default`/`customer`) | |

## 4. ②③ 미리 보기 (4단계)

- 이소비 `recommendCards(p2, ctx)` → 마일 15원: **트래블 269,150 > UntacT 234,060 > LIVING 215,460**. 마일 30원이면 스카이패스가 3위(226,060). `ctx.inputs.mile_value_krw` 또는 `profile.inputs`로 바꾼다
- 박연말 `calcYearEndTax(p3, ctx)` → 496,750 / `taxScenarios` → A 586,750, B 676,750, 차이 +90,000

## 5. 화면을 만들 때 정할 것 (질문 목록 `docs/questions.md`)

| 번호 | 내용 | 제안 |
|---|---|---|
| Q23 | `COPY.ui["common.amount_split"]`의 `{total}`(= confirmed + assumed)을 화면이 더해도 되는가 ("화면은 계산하지 않는다") | 표시용 합계 하나만 허용하는 포맷 함수 1개(`fmtAmt`)를 화면 맨 위에 두고 그 밖의 산술은 금지. 싫으면 엔진 Amt에 `total` 필드 추가(규격 변경) |
| Q11 | 김실적 K-패스 12월 혜택이 전부 "가정" | 시연 메시지로 쓰거나("11월 실적이 미분류 가맹점 덕분에 채워져 가정") 생성기 조정 |
| Q22 | schema_version 1.0 유지 중 | 3단계에서 규격이 굳으면 1.1로 한 번에 |
| — | iM뱅크 앱 색상값 | 멘토 캡처 받기 전까지 `--im-primary` 임시값 |

## 6. 작업 순서 제안

1. `index.html` 틀: 고객 전환, 하단 탭 3개, 근거 창(아래에서 올라오는 시트), 상단 경고 배너(`warnings`의 `SCHEMA_MISMATCH`), CSS 변수
2. S1-1 → S1-2 → S1-3/S1-4 순서. 금액은 모두 `확정 ○원 (+ 가정 시 최대 ○원)`
3. 김실적 시나리오를 끝까지 클릭해 보고 Playwright로 360px 스크린샷 확인
4. 문구는 `copy.js`에만. 화면에서 새 문구가 필요하면 copy.js에 키를 추가

## 7. 데이터·규칙을 바꿨을 때

```powershell
python tools/generate_data.py
```
```powershell
node tools/validate.js --write
```

생성기를 다시 돌리면 `expected_results.csv`의 P2-RANK와 `summary_monthly.csv`의 인정 실적이 빈칸이 되므로 `--write`로 다시 채운다(Q5).
