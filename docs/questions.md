# 형석 확인 필요 질문 (2단계 자율 진행 중 결정)

형식: 번호 | 상황 | 선택지 | 내가 고른 것과 이유 | 바꾸면 영향받는 파일
원칙: 멈추지 않고 가장 보수적이고 되돌리기 쉬운 쪽을 골랐다. 같은 결정을 `decisions.md`에 "임시 · 형석 확인 필요"로 남겼다.
테스트 기대값·`interfaces.md`·`rules/cards.js`는 바꾸지 않았다.

---

## 12/08 결정 (형석 위임: "Q들은 알아서 결정")

| 번호 | 결정 | 이유 |
|---|---|---|
| Q2 | `window.Engine`을 기준 이름으로, `window.ENGINE`은 별칭으로 유지 | 규격(interfaces 0-1)과 요청 둘 다 만족, 비용 없음 |
| Q3 | 가맹점명 채널 추정 켜 둠(`channel_inference`) | spec 1-2 원래 규칙. 확정·가정 구분이 화면에서 의미를 가짐 |
| Q5 | 재생성 → `validate.js --write` 순서 유지 (CLAUDE.md 8장에 기록함) | 생성기에 규칙 의존 값을 넣지 않는 원칙 |
| Q6 | AI 업종 분류는 `assumed` | 사람이 정한 키워드 규칙보다 한 단계 약하게 |
| Q7 | 고객 입력은 `ctx.inputs` | 함수 인자 형식 유지 |
| Q8 | 업종·가맹점이 비면 전 가맹점 혜택 | 11종 작성에 그대로 씀 |
| Q9 | 월말 예측의 AI 승인액 → 지금까지 인정 비율로 환산 | interfaces 1-8에 가장 가까움 |
| Q11 | 데이터 그대로 둠. 화면은 "11월 실적에 미분류 가맹점(가정)이 들어 있어 12월 혜택이 가정"을 근거로 보여줌 | 유니클로·약국 등은 5단계 AI 업종 분류가 맡을 가맹점(지침 의도). 키워드로 미리 분류하면 AI 시연 대상이 사라짐 |
| Q14 | 이소비 데이터 그대로 | 2단계 검증 항목(미달 달·한도 도달 달·10월 구간 상승)은 충족 |
| Q15 | 지정 혜택 + 전 가맹점 혜택 병행, 같은 종류면 지정만 | ZENITH 원문과 일치 |
| Q16 | 한도는 원화 기준 유지. 포인트 가치를 1원이 아닌 값으로 바꾸게 되면 그때 `cap_unit` 추가 | 지금 값(1P=1원)에서 결과 동일 |
| Q20 | ZENITH 심의필 "미확인" 유지 | 계산 무관 |
| Q21 | ZENITH 라운지 BC·VISA 모두 | 원문에 브랜드 제한 없음 |
| Q22 | schema_version 1.0 유지 | 추가 필드만 있고 하위 호환. 발표 전 규격 변경이 생기면 그때 1.1 |
| Q23 | (a) 화면 맨 위 표시용 포맷 함수 1곳에서만 `confirmed + assumed` 합계 허용 | 규칙 계산이 아니라 표시 형식. 3단계에서 그대로 적용 |

decisions.md의 "임시 · 형석 확인 필요" 항목은 위 결정으로 확정된 것으로 본다(값 자체가 임시인 가정값 status는 그대로 temporary).

| 번호 | 상황 | 선택지 | 고른 것과 이유 | 바꾸면 영향받는 파일 |
|---|---|---|---|---|
| Q1 | `rules/cards.js`에 P0 3종만 있고 나머지 8종(트래블·ZENITH·Z 체크·LIVING·UntacT·똑디·스카이패스·그린)이 없다. 추천(결과물 ②)이 "11종 중 상위 3종"이 되지 못한다 | (a) 내가 cards_rules_spec 보고 8종을 cards.js에 추가 (b) 추가하지 않고 P0 3종으로 진행, 8종 테스트는 미리 써 두고 규칙이 생기면 자동 실행 | **(b)**. "카드 규칙(cards.js)은 네 판단으로 바꾸지 마" 규칙. 8종 테스트는 `tests/cases_cards.js`에 손 검산으로 써 두고, 규칙이 없으면 skip된다. 추천 순위·마일 가치별 순위는 3종 기준이라 임시 | `rules/cards.js`, `tests/cases_cards.js`, `data/generated/expected_results.csv`(P2-RANK 재기록: `node tools/validate.js --write`) **→ 12/08 해결:** 형석 지시로 8종을 PDF 리플렛 쪽을 직접 보고 cards.js에 작성(status confirmed). 8종 테스트 26건 통과, P2-RANK 11종 기준 재기록 |
| Q2 | 엔진 전역 이름: 요청은 `window.ENGINE`, `interfaces.md` 0-1은 `window.Engine` | (a) Engine만 (b) ENGINE만(interfaces 수정) (c) 둘 다 같은 객체 | **(c)**. interfaces를 바꾸지 않으면서 요청도 만족. 하나로 정하면 나머지 줄 하나만 지우면 됨 | `engine/engine.js` 맨 끝, (b)면 `docs/interfaces.md` 0-1 **→ 12/08:** interfaces 0-1에 별칭(window.ENGINE) 명시. 하나로 줄이려면 엔진 맨 끝 한 줄 |
| Q4 | 브라우저 `tests.html`은 `file://`에서 CSV를 못 읽는다 | (a) generate_data.py가 JS도 출력 (b) validate.js가 CSV를 `tests/expected_results.js`로 변환 | **(b)**. 생성기를 건드리지 않는다. 대신 CSV가 바뀌면 `node tools/validate.js`를 한 번 돌려야 tests.html에 반영 | `tools/validate.js`, `tests/expected_results.js` |
| Q5 | `expected_results.csv`의 P2-RANK·`summary_monthly.csv`의 인정 실적 칸은 2단계가 채우기로 했지만(12/07 결정), 생성기를 다시 돌리면 빈칸으로 덮인다 | (a) 생성기가 기존 값을 보존 (b) 재생성 후 `validate.js --write`를 다시 실행 | **(b)**. 생성기에 규칙 의존 값을 넣지 않는다는 원칙 유지. 순서: `python tools/generate_data.py` → `node tools/validate.js --write` | `tools/validate.js`, 운영 순서(CLAUDE.md 8장) |
| Q3 | 결제 채널(온라인/오프라인/공식앱) 추정: spec 1-2는 "가맹점명으로 추정(`GS25 동성로점`→오프라인, `쿠팡`→온라인)"이라 하지만 추정 패턴을 담은 규칙·가정값 key가 없다 | (a) 엔진에 패턴 하드코딩 (b) 가정값 key 신설(`channel_inference`) (c) 추정하지 않고 모두 null → `channel_unknown_policy` 적용 | **(c)**. 엔진 하드코딩 금지, 가정값 key 신설은 interfaces 1-5 변경이라 보류. 결과적으로 채널 조건이 있는 할인(배달·커피·편의점·온라인 등)은 기본 정책에서 **전부 가정분(assumed)**으로 나온다. 확정분은 채널 `any`(교통·통신 등)만 | `rules/assumptions.js`(key 추가), `docs/interfaces.md` 1-5·2-2, `engine/engine.js` txnOf 채널 부분 **→ 12/08 변경:** 3단계 화면 점검 중 김실적 A 체크 혜택이 "확정 0원 + 가정 5,835원"으로만 나와 (b)로 바꿈. spec 1-2가 정한 가맹점명 추정을 가정값 `channel_inference`로 추가(엔진 하드코딩 없음, `method: "none"`이면 이전 동작). 결과: A 체크 12월 확정 5,835원. 합계·순위는 그대로. 채널 미상을 전제로 한 테스트 3건(KC1·G5·G10)은 기대값을 그대로 두고 추정을 끈 상태로 실행, 추정 테스트 G11 추가 |
| Q6 | AI 업종 분류(신뢰도 ≥ 0.7)의 certainty가 규격에 없다 | (a) confirmed (b) assumed | **(b) assumed**. 키워드 규칙(사람이 정함)은 confirmed, AI는 한 단계 약하게. 지금은 `ai/outputs.js`가 없어 영향 없음 | `engine/engine.js` categorize |
| Q7 | 고객 입력 가정값(마일 가치 등)을 `calcBenefit`·`simulateCard`처럼 customer를 받지 않는 함수에 전달할 방법이 규격에 없다 | (a) 함수 인자 추가 (b) `ctx.inputs`(선택 필드)로 전달 | **(b)**. 기존 인자 형식을 바꾸지 않는다. `recommendCards`·`compareAtCheckout`·`calcYearEndTax`가 `Customer.profile.inputs`를 `ctx.inputs`로 넘긴다. 결과의 `assumptions_used[].source`가 `customer`가 됨 | `engine/engine.js` assumption(), `docs/interfaces.md` 2-1 (ctx 필드 추가 시) |
| Q8 | 전 가맹점 적립(Z 체크 0.2%, 스카이패스·ZENITH 기본 마일)을 cards.js에 어떻게 쓰는지 SP 1-4에 형식이 없다 | (a) 특수 값(`"category": "ALL"`) (b) `category`·`merchants`를 비우면 "전 가맹점" (c) 8종 작성 때 정함 | **(b)**로 엔진을 만들어 둠. 업종·가맹점이 지정된 혜택을 먼저 보고, 빈 혜택은 마지막에 매칭. 제외 업종(후불교통 등)은 카드의 `discount_excluded`로 거른다. 마일 특별 적립 한도 초과분이 받는 기본 적립 혜택은 `special.overflow_to`로 찾는다 | `engine/engine.js` matchBenefit, `docs/cards_rules_spec.md` 1-4, `docs/interfaces.md` 1-3 |
| Q9 | 월말 예측에 AI 결과(`forecast.expected_total`, 승인액 기준)를 인정 실적으로 바꾸는 방법이 없다 | (a) 남은 승인액 × 지금까지의 인정 비율 (b) AI 결과를 그대로 인정 실적으로 | **(a)**. interfaces 1-8 "인정 실적 예측은 엔진이 실적 제외 업종을 빼서 만든다"에 가장 가까움. 지금은 ai/outputs.js가 없어 일평균만 쓰임 | `engine/engine.js` forecastFromCore |
| Q10 | 근거 코드가 interfaces 2-9 초기 목록에 없는 경우가 생김 | (a) 기존 코드에 억지로 맞춤 (b) 새 코드 추가 + copy.js 문구 추가 | **(b)**. interfaces 2-9가 "코드를 추가하면 COPY.basis에 같은 키를 함께 추가"라고 허용. 추가: `BENEFIT_EXCLUDED_CATEGORY`, `BENEFIT_EXCLUDED_FLAG`, `BENEFIT_AUTOPAY_REQUIRED`, `BENEFIT_CHANNEL_FAIL`. 판단 보류 거래의 trace는 상태 코드 `PENDING_EXISTS` + `pending_reason`(category/channel/flag) | `copy/copy.js`, `docs/interfaces.md` 2-9(목록 갱신) **→ 12/08:** interfaces 2-9 목록 갱신, 혜택 형태별 적용 코드 4개 추가(FLAT·PER_LITER·POINT·MILEAGE), INT-COPY-COVERAGE 테스트로 누락 검사 |
| Q11 | 김실적 K-패스 11월 인정 실적이 확정 29.9만 + 가정 4.6만(미분류 '기타' 가맹점: 유니클로·약국·교보문고 등)이라 **가정분이 있어야 30만**에 닿는다 → 12월 K-패스 혜택이 전부 "가정"으로 표시된다. P1-05(≥30만)는 통과 | (a) 그대로 둠 (b) 생성기 `kpass_life_budget` 11월 상향 (c) categories.js에 '기타' 가맹점 키워드(→ETC) 추가 | **(a)**. 테스트 기준은 충족하고, 생성기 숫자를 바꾸면 난수 흐름이 바뀌어 1단계 검증을 다시 맞춰야 한다. 화면에서 "가정 포함 충족"으로 보이는 게 싫다면 (c)가 가장 영향이 작다(규칙 파일 한 줄씩) | `rules/categories.js` 또는 `tools/generate_data.py` KIM 설정 |
| Q12 | **생성기 버그**: 박연말 7월 공제 제외분(월 약 45,450원)에 지방세 4만 원이 더해지면서 `삼성화재 자동차보험` 승인액이 **−16,550원(음수)**으로 생성됨(`generate_data.py` gen_park, `ins += gas`). 엔진은 음수 승인액을 거래로 보지 않아 공제 제외 사용액이 546,550원 → 기대값 530,000원과 불일치. 공제액(496,750)·시나리오 차이(+9만)는 영향 없음 | (a) 기대값 수정 (b) 생성기 코드 수정(7월은 지방세에서 차감, 합계 유지) (c) 엔진이 음수 승인을 합산 | **P3-U-excluded만 skip**(`tests/skips.js`). 기대값·규격 변경 금지, 생성기 코드 로직은 "상단 설정값만" 원칙 밖이라 보류. 권장: (b) — 난수를 쓰지 않는 부분이라 다른 거래는 바뀌지 않음. 고친 뒤 skip 한 줄을 지우면 됨 | `tools/generate_data.py` gen_park(공제 제외 분배), `tests/skips.js` **→ 12/08 해결:** 형석 지시로 (b) 적용. 7월은 모자라는 만큼 지방세에서 차감(40,000 → 14,450, 보험 9,000 유지). 난수 흐름 변화 없음, 바뀐 행 2개. skip 해제 |
| Q13 | 교통 기능 없는 카드(똑디 체크)는 후불교통을 이전 대상에서 빼야 하는데(decisions 12/07), cards.js 형식(SP 1-4)에 교통 기능 필드가 없다 | (a) unmodeled 문자열을 읽어 판단 (b) `transit_payable: false` 선택 필드를 엔진이 읽음 (c) 카드 코드로 분기 | **(b)**. 문자열 해석·카드별 분기는 금지. 필드가 없으면 교통 기능 있음으로 본다. 똑디 규칙을 넣을 때 `"transit_payable": false`를 같이 넣어야 함 | `rules/cards.js`(똑디), `docs/interfaces.md` 1-3, `engine/engine.js` simulateCard **→ 12/08 반영:** 똑디 cards.js에 `"transit_payable": false` 기록 (PDF 6쪽 교통구분 비교통). interfaces.md 1-3에 필드 추가 |
| Q14 | 이소비 데이터는 지침 2-4 C "60만 원 구간은 **대부분의 달에** 미달"과 다르다. K-패스 신용 기준 6~11월 구간이 T60 5개월 / T30 1개월(8월). 생성기 월 목표(LEE.target)가 대부분 60만 원 이상이라서. 생성기 보고서의 2단계 항목(미달 달 존재·한도 도달 달 존재·10월 구간 상승)은 모두 충족 | (a) 그대로 (b) LEE.target을 55만~59만으로 낮춰 재생성 | **(a)**. 2단계 검증 항목은 충족. (b)는 1단계 "월 55만~85만" 검사와 폭이 좁고(55~60만), 김실적 다음에 생성되는 이소비·박연말 난수 흐름이 바뀌어 위험. 순위 장면을 위해 필요하면 (b) 권장값: 5·6·8월 575,000 / 10월 430,000 (10월은 NOL 13.2만 포함 60만 미만) | `tools/generate_data.py` LEE.target |
| Q15 | 한 거래가 할인과 기본 마일을 동시에 받는 카드(ZENITH: 쿠팡 결제 → 라이프 할인 + 1,500원당 1마일)가 있는데 규격에 "혜택 중복" 규칙이 없다 | (a) 거래당 혜택 1개 (b) 지정 혜택 1개 + 전 가맹점 혜택 1개를 함께 적용, 같은 종류(마일+마일)면 지정 혜택만 | **(b)**. SP ⑪ "기본·특별 마일 중복 없음"과 할인·마일 병행을 둘 다 만족. 카드별 분기 없이 일반 규칙. P0 3종에는 전 가맹점 혜택이 없어 영향 없음 | `engine/engine.js` matchBenefits |
| Q16 | 포인트 혜택(그린 에코머니)의 한도는 상품안내장상 **포인트(P)** 단위인데, 엔진은 한도를 원화 환산액에 적용한다 | (a) 원화 기준 (b) 포인트 기준 한도 필드 추가 | **(a)**. 지금 가정값이 1P = 1원이라 결과가 같다. `eco_point_value_krw`를 1이 아닌 값으로 바꾸면 한도가 어긋나므로, 그때는 cap 단위 필드(`cap_unit: "point"`)를 규격에 추가해야 함 | `engine/engine.js` benefitCore 한도 부분, `docs/interfaces.md` 1-3 |
| Q17 | 8종 초안(`tests/fixtures/cards_p1p2_draft.js`)을 엔진 동작 확인용으로만 만들었다. rules/cards.js가 아니다 | (a) 버림 (b) 확인용 픽스처로 보관 (c) cards.js에 반영 | **(b)**. `node tools/validate.js --with-draft-cards`로 8종 규칙 테스트 25건이 모두 통과함을 확인(엔진이 마일 특별 한도 초과·정액·리터당·포인트·시간대·월 횟수·바우처·비교통을 처리). 상품안내장 검수 없이 cards.js로 옮기지 말 것. 참고 순위(초안 기준, 마일 15원): UntacT > K-패스 신용 > 트래블 > LIVING > ZENITH | `tests/fixtures/cards_p1p2_draft.js`, `tools/validate.js` **→ 12/08 종료:** 8종이 cards.js에 들어가 초안 픽스처와 `--with-draft-cards`는 삭제 |
| Q18 | UntacT "통합 1일 1회"를 어젯밤 초안·테스트(UT2)는 카드 전체 1회로 해석했으나, PDF 6쪽은 "대상 간편결제 서비스 통합 1일 1회", "대상 배달 앱 통합 1일 1회" | (a) 카드 전체 1회 (b) 영역별 1회 | **(b)** PDF 원문. UT2는 내가 쓴 테스트(형석 기대값 아님)라 원문 기준으로 고침: 같은 날 간편결제 2건 + 배달 1건 → 3,000 + 3,000 = 6,000. cards_rules_spec v2.3에 반영 | `rules/cards.js`(UntacT count_limit), `tests/cases_cards.js` UT2, `docs/cards_rules_spec.md` ⑥·1-1 |
| Q19 | 엔진이 마일을 거래마다 반올림하고 있었다(1,500원 × 3건 → 6마일). PDF(스카이패스 6쪽, ZENITH 8쪽)는 결제금액 합계 ÷ 단위금액 후 반올림 | (a) 거래별 (b) 카드·혜택별 월 합계 | **(b)** 원문. 엔진 `finishMileage`로 월말 한 번 계산, 특별 적립 한도는 결제금액 기준으로 나눔. 테스트 SK4 추가(5마일). 기존 SK1·ZN1·ZN2 결과 그대로 | `engine/engine.js` benefitCore·mileageParts |
| Q20 | ZENITH 상품안내서(15쪽)에서 준법감시인 심의필 번호를 찾지 못했다 | — | cards.js `source.approval`을 "미확인"으로 둠. 계산에는 영향 없음 | `rules/cards.js` ZENITH |
| Q21 | ZENITH 라운지 브랜드: 원문에 브랜드 제한 문구가 없어(본인 회원) BC·VISA 모두 라운지 대상으로 둠. 초안은 VISA만 | (a) VISA만 (b) 둘 다 | **(b)** 원문 그대로. 라운지 기본 가치가 0원이라 고객이 횟수를 넣기 전에는 순위 영향 없음 | `rules/cards.js` ZENITH lounge |
| Q22 | interfaces.md에 선택 필드만 추가했다(transit_payable, ctx.inputs, 근거 코드 6개, 마일 trace). 규칙상 "필드를 바꾸면 schema_version을 올림" | (a) 1.1로 올림(모든 파일·생성기·엔진 기대값 함께) (b) 1.0 유지, 문서에 보완 날짜 표시 | **(b)** 기존 필드 형식은 그대로이고 새 필드는 모두 없어도 동작(하위 호환). 올리면 personas.js 재생성까지 필요해 3단계 직전에 바뀌는 파일이 많음. 3단계 화면이 규격을 확정하는 시점에 한 번에 1.1로 올리는 것을 권장 | 전 파일 `schema_version`, `engine/engine.js` 기대 버전 |
| Q23 | 화면 문구 `확정 {confirmed}원 (+ 가정 시 최대 {total}원)`의 `{total}`은 confirmed + assumed인데, Amt에는 합계 필드가 없고 CLAUDE.md는 "화면은 계산하지 않는다" | (a) 화면 포맷 함수 1개에서만 합계 허용 (b) 엔진 Amt에 total 추가(규격 변경) | **3단계에서 결정.** 제안은 (a): 규칙 계산이 아니라 표시 형식이라 규격을 바꾸지 않아도 됨. step3_handoff.md 5장 | `index.html`, (b)면 `docs/interfaces.md` 0-4·엔진 전체 |

## 12/08 3단계 화면에서 생긴 질문

| # | 내용 | 선택지 | 현재 처리 | 영향 파일 |
|---|---|---|---|---|
| Q24 | 기획안 12쪽 S1-4 문구 "손해라면 채우지 마세요"는 기획안 19쪽 Q3에 따라 은행 승인이 필요하다. CLAUDE.md 6장도 "쓰지 마세요/아끼세요" 대신 상태·효과를 보여 주라고 함 | (a) 대체 문구 사용 (b) 승인 후 원문 사용 | **(a) 임시.** 화면은 `s1_4.extra_effect` "실적을 채우려고 더 쓰면 예상 실질 이득 {net}원이에요"를 씀. 원문은 `s1_4.extra_effect_bank_original`에 보관만 하고 화면에서 쓰지 않음. 승인되면 index.html의 키 하나만 바꾸면 됨 | `copy/copy.js`, `index.html` renderS14 |
