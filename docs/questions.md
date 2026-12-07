# 형석 확인 필요 질문 (2단계 자율 진행 중 결정)

형식: 번호 | 상황 | 선택지 | 내가 고른 것과 이유 | 바꾸면 영향받는 파일
원칙: 멈추지 않고 가장 보수적이고 되돌리기 쉬운 쪽을 골랐다. 같은 결정을 `decisions.md`에 "임시 · 형석 확인 필요"로 남겼다.
테스트 기대값·`interfaces.md`·`rules/cards.js`는 바꾸지 않았다.

---

| 번호 | 상황 | 선택지 | 고른 것과 이유 | 바꾸면 영향받는 파일 |
|---|---|---|---|---|
| Q1 | `rules/cards.js`에 P0 3종만 있고 나머지 8종(트래블·ZENITH·Z 체크·LIVING·UntacT·똑디·스카이패스·그린)이 없다. 추천(결과물 ②)이 "11종 중 상위 3종"이 되지 못한다 | (a) 내가 cards_rules_spec 보고 8종을 cards.js에 추가 (b) 추가하지 않고 P0 3종으로 진행, 8종 테스트는 미리 써 두고 규칙이 생기면 자동 실행 | **(b)**. "카드 규칙(cards.js)은 네 판단으로 바꾸지 마" 규칙. 8종 테스트는 `tests/cases_cards.js`에 손 검산으로 써 두고, 규칙이 없으면 skip된다. 추천 순위·마일 가치별 순위는 3종 기준이라 임시 | `rules/cards.js`, `tests/cases_cards.js`, `data/generated/expected_results.csv`(P2-RANK 재기록: `node tools/validate.js --write`) |
| Q2 | 엔진 전역 이름: 요청은 `window.ENGINE`, `interfaces.md` 0-1은 `window.Engine` | (a) Engine만 (b) ENGINE만(interfaces 수정) (c) 둘 다 같은 객체 | **(c)**. interfaces를 바꾸지 않으면서 요청도 만족. 하나로 정하면 나머지 줄 하나만 지우면 됨 | `engine/engine.js` 맨 끝, (b)면 `docs/interfaces.md` 0-1 |
| Q4 | 브라우저 `tests.html`은 `file://`에서 CSV를 못 읽는다 | (a) generate_data.py가 JS도 출력 (b) validate.js가 CSV를 `tests/expected_results.js`로 변환 | **(b)**. 생성기를 건드리지 않는다. 대신 CSV가 바뀌면 `node tools/validate.js`를 한 번 돌려야 tests.html에 반영 | `tools/validate.js`, `tests/expected_results.js` |
| Q5 | `expected_results.csv`의 P2-RANK·`summary_monthly.csv`의 인정 실적 칸은 2단계가 채우기로 했지만(12/07 결정), 생성기를 다시 돌리면 빈칸으로 덮인다 | (a) 생성기가 기존 값을 보존 (b) 재생성 후 `validate.js --write`를 다시 실행 | **(b)**. 생성기에 규칙 의존 값을 넣지 않는다는 원칙 유지. 순서: `python tools/generate_data.py` → `node tools/validate.js --write` | `tools/validate.js`, 운영 순서(CLAUDE.md 8장) |
| Q3 | 결제 채널(온라인/오프라인/공식앱) 추정: spec 1-2는 "가맹점명으로 추정(`GS25 동성로점`→오프라인, `쿠팡`→온라인)"이라 하지만 추정 패턴을 담은 규칙·가정값 key가 없다 | (a) 엔진에 패턴 하드코딩 (b) 가정값 key 신설(`channel_inference`) (c) 추정하지 않고 모두 null → `channel_unknown_policy` 적용 | **(c)**. 엔진 하드코딩 금지, 가정값 key 신설은 interfaces 1-5 변경이라 보류. 결과적으로 채널 조건이 있는 할인(배달·커피·편의점·온라인 등)은 기본 정책에서 **전부 가정분(assumed)**으로 나온다. 확정분은 채널 `any`(교통·통신 등)만 | `rules/assumptions.js`(key 추가), `docs/interfaces.md` 1-5·2-2, `engine/engine.js` txnOf 채널 부분 |
| Q6 | AI 업종 분류(신뢰도 ≥ 0.7)의 certainty가 규격에 없다 | (a) confirmed (b) assumed | **(b) assumed**. 키워드 규칙(사람이 정함)은 confirmed, AI는 한 단계 약하게. 지금은 `ai/outputs.js`가 없어 영향 없음 | `engine/engine.js` categorize |
| Q7 | 고객 입력 가정값(마일 가치 등)을 `calcBenefit`·`simulateCard`처럼 customer를 받지 않는 함수에 전달할 방법이 규격에 없다 | (a) 함수 인자 추가 (b) `ctx.inputs`(선택 필드)로 전달 | **(b)**. 기존 인자 형식을 바꾸지 않는다. `recommendCards`·`compareAtCheckout`·`calcYearEndTax`가 `Customer.profile.inputs`를 `ctx.inputs`로 넘긴다. 결과의 `assumptions_used[].source`가 `customer`가 됨 | `engine/engine.js` assumption(), `docs/interfaces.md` 2-1 (ctx 필드 추가 시) |
| Q8 | 전 가맹점 적립(Z 체크 0.2%, 스카이패스·ZENITH 기본 마일)을 cards.js에 어떻게 쓰는지 SP 1-4에 형식이 없다 | (a) 특수 값(`"category": "ALL"`) (b) `category`·`merchants`를 비우면 "전 가맹점" (c) 8종 작성 때 정함 | **(b)**로 엔진을 만들어 둠. 업종·가맹점이 지정된 혜택을 먼저 보고, 빈 혜택은 마지막에 매칭. 제외 업종(후불교통 등)은 카드의 `discount_excluded`로 거른다. 마일 특별 적립 한도 초과분이 받는 기본 적립 혜택은 `special.overflow_to`로 찾는다 | `engine/engine.js` matchBenefit, `docs/cards_rules_spec.md` 1-4, `docs/interfaces.md` 1-3 |
| Q9 | 월말 예측에 AI 결과(`forecast.expected_total`, 승인액 기준)를 인정 실적으로 바꾸는 방법이 없다 | (a) 남은 승인액 × 지금까지의 인정 비율 (b) AI 결과를 그대로 인정 실적으로 | **(a)**. interfaces 1-8 "인정 실적 예측은 엔진이 실적 제외 업종을 빼서 만든다"에 가장 가까움. 지금은 ai/outputs.js가 없어 일평균만 쓰임 | `engine/engine.js` forecastFromCore |
| Q10 | 근거 코드가 interfaces 2-9 초기 목록에 없는 경우가 생김 | (a) 기존 코드에 억지로 맞춤 (b) 새 코드 추가 + copy.js 문구 추가 | **(b)**. interfaces 2-9가 "코드를 추가하면 COPY.basis에 같은 키를 함께 추가"라고 허용. 추가: `BENEFIT_EXCLUDED_CATEGORY`, `BENEFIT_EXCLUDED_FLAG`, `BENEFIT_AUTOPAY_REQUIRED`, `BENEFIT_CHANNEL_FAIL`. 판단 보류 거래의 trace는 상태 코드 `PENDING_EXISTS` + `pending_reason`(category/channel/flag) | `copy/copy.js`, `docs/interfaces.md` 2-9(목록 갱신) |
| Q11 | 김실적 K-패스 11월 인정 실적이 확정 29.9만 + 가정 4.6만(미분류 '기타' 가맹점: 유니클로·약국·교보문고 등)이라 **가정분이 있어야 30만**에 닿는다 → 12월 K-패스 혜택이 전부 "가정"으로 표시된다. P1-05(≥30만)는 통과 | (a) 그대로 둠 (b) 생성기 `kpass_life_budget` 11월 상향 (c) categories.js에 '기타' 가맹점 키워드(→ETC) 추가 | **(a)**. 테스트 기준은 충족하고, 생성기 숫자를 바꾸면 난수 흐름이 바뀌어 1단계 검증을 다시 맞춰야 한다. 화면에서 "가정 포함 충족"으로 보이는 게 싫다면 (c)가 가장 영향이 작다(규칙 파일 한 줄씩) | `rules/categories.js` 또는 `tools/generate_data.py` KIM 설정 |
