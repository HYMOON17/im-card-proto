# CLAUDE.md — iM뱅크 카드 서비스 프로토타입

> **2026-12-15: 12-14 멘토 발표 피드백으로 화면 방향이 바뀌었다** — `docs/meetings/2026-12-14_mentor_feedback.md`. 사용자에게 계산 과정·가정·조건 변수·"시연" 표시를 보여주지 않고, 초안 같은 가상 결과를 먼저 보여준다(사용자는 가상 결과임을 안다). 엔진은 그대로 확정·가정·판단 보류를 나눠 계산하고, 화면이 그것을 꺼내지 않을 뿐이다. 아래 6장 표가 바뀐 기준이다.

> 2026-12-12: 6단계(피그마 디자인 적용 + 새 기능) 계획은 `docs/step6_plan.md`, 의논 사항 반영 상태는 `docs/discussion_tracker.md`.

> 2026-12-08, 3~4단계(화면·빌드) 완료 후 **팀 회의(12-08)로 기획 방향이 바뀌었다.** 다음은 5단계 — `docs/step5_plan.md`와 `docs/meetings/2026-12-08_team_meeting.md`부터 읽는다. 모듈 간 JSON 규격은 `docs/interfaces.md`(v1.0, 12-08 보완)가 유일한 기준이고, 아래 4장은 요약이다.

## 1. 프로젝트 목적

마이데이터 형식의 가상 데이터만으로 아래 결과물 3가지가 **실제 규칙으로 계산되어 동작함**을 보여주는 단일 HTML 프로토타입.
멘토에게는 인터넷 없이 열리는 HTML 파일 하나(`dist/im-card-prototype_MMDD.html`)를 전달한다. 최종 발표 2026-12-22.

| 결과물 (앱 안 위치) | 가상 고객 | 핵심 장면 (어떤 경우에도 유지, 12-08 회의 기준) |
|---|---|---|
| ① 보유 카드 실적·혜택 관리 (기존 "내 카드" 메뉴) | 김실적 (A 체크 + K-패스 신용) | 실적 현황 그래프: K-패스 인정 실적·목표까지 남은 금액·월말 예상 "부족 예상"과 혜택 이용 현황. 다른 보유 카드 안내 |
| ② iM뱅크 카드 추천 (기존 "상품" 메뉴, iM 카드만, 타사 카드 추천·비교 없음) | 이소비 | 카드 유형별(신용·체크) 맞춤 추천 + 연간 예상 순혜택 금액(트래블 269,150원 등)과 다음 달 예상 혜택. 과거 월별 결과는 보여주지 않음. 전체 카드 둘러보기 유지 |
| ③ 연말정산 소득공제 안내 (홈 "연말정산 준비하기" 진입점, **재설계 중**) | 박연말 | 카드 소비 기준 공제 현황(문턱 충족, 예상 소득공제액 49.9만)과 **같은 소비를 결제수단만 바꿀 때** 차이(+9만 원). 추가 소비를 권하지 않고, 쓴 정보·뺀 정보·가정을 함께 보여줌 |

- 화면은 **기존 iM뱅크 앱 구조(홈·상품·혜택·전체) 위에** 기능을 얹는다. 프로젝트 기능만 클릭되고 나머지 메뉴는 보이되 비활성이다(12-08 회의 확정).
- **결제 전 비교**(김실적 배달 옮기기 +7,016원)는 화면에서 축소·삭제 검토 중이다(삭제 우세). 엔진 기능(`compareAtCheckout`)과 테스트는 지우지 않는다.
- 12-14 멘토 피드백(12-15 반영): 결과물 ③ 화면에서 "지금까지 예상 소득공제" 칸을 뺐다(1년 소비를 평가받는 느낌). 아래 핵심 장면 정의(예상 소득공제액 49.9만)를 바꿀지는 **보류** — 엔진 값과 통합 테스트는 그대로다.
- 결과물 ③은 12-08 회의에서 전반 재설계로 정해졌다. 위 장면은 재설계 결론이 나올 때까지의 임시 기준이다(`docs/step5_plan.md` S3).

시연 기준일: **2026-12-15 23:59:59**. 그 이후는 관측 거래가 아니라 시나리오(가정) 데이터다.

## 2. 문서 우선순위

충돌하면 위가 이긴다. 진 쪽 문서는 고쳐야 할 대상이다.

0. **팀 회의 결정** — `docs/meetings/*.md`와 `docs/decisions.md`의 회의 항목. **기획·화면 범위·문구**가 아래 문서와 충돌하면 회의가 이긴다. 카드 규칙·세법 값·계산 방식은 회의로 바뀌지 않는다(아래 1~5 그대로).
1. `docs/exception_handling_plan.md` — 예외 처리·임시 규칙·판단 3단계·테스트 구분
2. `docs/cards_rules_spec.md` (카드 규칙·가정값) = `docs/Synthetic_Data_Generation_Guidelines_v3.md` (가상 데이터)
   - 다른 문서에서 `가상데이터_생성지침_v3.md`라고 부르는 파일이 이것이다.
3. `docs/design.md` — 구조·화면·일정 (v2, 11종 기준)
4. `docs/research_cards_tax.md` — **6장 세법 부분만 유효.** 1~5장 카드 정보는 웹 기사 기반이라 쓰지 않는다(카드는 `cards_rules_spec.md`가 기준).
5. 원문: `docs/source/*.pdf` (상품안내장 11종). 카드 규칙을 고칠 때는 해당 쪽을 직접 확인한다.

결정은 `docs/decisions.md`에 `날짜 | 결정 | 이유 | 임시 여부` 한 줄로 남긴다. 세션을 끝낼 때 그날 정한 것을 추가한다.

## 3. 폴더 구조 (목표)

```text
im-card-proto/
├─ CLAUDE.md
├─ index.html              화면 (표시만, 계산 없음). 색상 CSS 변수(--im-primary 등)는 맨 위 한 곳
├─ data/
│  ├─ generated/           generate_data.py 출력 CSV (손으로 고치지 않음)
│  ├─ personas.js          CSV에서 자동 변환된 고객 데이터 (window.PERSONAS)
│  └─ adapter.js           마이데이터 형식 → 엔진 입력 형식. 형식 차이는 여기서만 맞춤
├─ rules/
│  ├─ cards.js             카드 11종 규칙 (cards_rules_spec 1-4 형식)
│  ├─ categories.js        카드 혜택 업종 코드 (cards_rules_spec 1-5)
│  ├─ tax.js               소득공제 설정값 (귀속연도별)
│  ├─ tax_categories.js    소득공제 분류 + 전통시장 가상 가맹점 분류표
│  └─ assumptions.js       가정값 (임시값·편집 권한)
├─ copy/copy.js            화면 문구 전체 (상태 코드 → 문장)
├─ ui/card_faces.js       화면 전용 카드 앞면 색·짧은 이름 (rules와 분리, docs/ui_guide.md)
├─ assets/cards/          (선택) <product_code>.png 카드 이미지. build.py가 base64로 넣음
├─ ai/outputs.js           AI 결과 (업종 매핑, 월말 예측). tools/ai_build.js가 만듦 (손으로 고치지 않음)
│  ├─ llm_labels.json      키워드에 안 걸린 가맹점의 언어 모델 업종 라벨 (사람이 검수)
│  └─ ai_report.md         AI 결과 근거 (정기결제·요일·월급일 패턴, 분류 비교)
├─ engine/engine.js        계산 엔진 (순수 함수)
├─ tests/tests.html        계산식 / 규칙 / 통합 테스트
├─ tools/
│  ├─ generate_data.py     가상 데이터 생성 + 규칙 무관 검증 → validation_report.md
│  ├─ validate.js          실제 engine.js로 규칙 의존 검증 (node로 실행)
│  ├─ build.py             단일 HTML 빌드
│  └─ check_dist.js        전달본 클릭 확인 + 휴대폰 너비 스크린샷 (Playwright 있을 때)
├─ dist/                   멘토 전달본
├─ share/                  공유용 사본 (index.html = Pages용, im-card-prototype_MMDD.html = 카톡 첨부용, kakao_message.txt)
└─ docs/                   설계 문서, decisions.md, source/ PDF, meetings/(회의 결정), design_system/(디자인 시스템), reference/(앱 화면 참고), step5_plan.md, qa_prep.md
```

규칙·데이터 파일은 `.json`이 아니라 `.js`로 두고 `window.X = { … }` 형태로 감싼다(`file://`에서 JSON fetch가 막히므로). `=` 뒤는 순수 JSON이어야 한다(주석·후행 쉼표·함수 금지).

## 4. 모듈 간 JSON 규격 (요약 — 상세는 `docs/interfaces.md`)

작업 전에 interfaces.md의 해당 절을 먼저 읽는다. 필드를 바꾸면 interfaces.md와 `schema_version`을 함께 바꾸고 decisions.md에 기록한다.

흐름: `data + rules + assumptions(+profiles의 고객 입력값) + ai → engine → 화면`. 화면은 엔진 결과만 읽는다. 기획자 모드에서 바꾼 값은 data/rules로 돌아간다(브라우저 임시 저장 → 내보내기).

**공통**
- 모든 파일 최상위에 `schema_version`. 불일치 시 화면 상단 경고 배너 + 마지막으로 정상 읽힌 데이터로 계속 동작.
- 금액: 원 단위 정수. 날짜: `YYYY-MM-DD`, 일시: `YYYY-MM-DDTHH:mm:ss`. 업종: `categories.js` 코드값만.
- 판단 확실성 3단계: `confirmed` / `assumed` / `unknown`. 거래 결과는 조건 중 가장 약한 상태를 따른다.
  필드명은 `certainty`다. `status`는 가정값 임시 여부·카드 규칙 검수 상태·승인 상태에 이미 쓰이므로 이 용도로 쓰지 않는다.
- 금액 묶음 `{ confirmed, assumed }`, 판단 보류 `{ count, amount }`, 근거 `{ code, value, certainty, params, refs }`.
- 미분류 거래는 할인·적립에서 제외(unknown)하고 실적에는 `assumed`로 인정한다.
- 엔진은 문장을 만들지 않는다. 결과에는 상태 코드와 `basis`(계산 근거 단계: 코드 + 값 + 파라미터)만 넣고, 문장은 `copy.js`가 붙인다.

**① 고객 데이터 (adapter → engine)** — 마이데이터 필드명 기준
- persona: `id`, `name`, `profile`(총급여, 자녀 수, 고객 입력 가정값 — 비면 assumptions 기본값)
- cards[]: `card_id`, `product_code`(iM 카드만, cards.js와 일치), `issuer`, `type`(credit/check), `issue_date`, `is_trans_payable`
- approvals[]: `card_id`, `approved_num`, `approved_dtime`, `approved_amt`, `merchant_name`(미동의 시 없음), `status`(승인/취소/정정/무승인 매입), `trans_dtime`, `modified_amt`, `total_install_cnt`
- 업종 코드는 승인내역에 넣지 않는다. 실제 지급 혜택(할인액)은 표준 API 응답으로 가장하지 않는다.

**② 카드 규칙 (rules/cards.js)** — `cards_rules_spec.md` 1-4 형식 그대로 (`tiers[].total_cap`, `benefits[]`, `cap_groups`, `count_limit`, `discount_excluded`, `uses_assumptions`, `unmodeled`, `source`)

**③ 가정값 (rules/assumptions.js)** — `cards_rules_spec.md` 1-3 형식 + 신규 `installment_default`, `category_confidence_min`, `next_month_forecast_method`, `card_brand_policy`, `high_assumption_ratio`, `demo_asof`, `recommend_groups`·`next_month_avg_months`(12-09, 유형별 추천·다음 달 예상 혜택). `channel_unknown_policy` 기본값은 "assumed로 충족". 값 선택 순서: 고객 입력(profile.inputs) → assumptions 값.

**④ AI 결과 (ai/outputs.js)** — `merchant_category[]`(가맹점명, 코드, confidence, method), `forecast[]`(월말), `forecast_next_month[]`(카드·업종별, method). 없거나 빠져도 엔진은 키워드 분류·일평균·3개월 평균으로 대신하고 "단순 추정"을 표시한다. confidence < `category_confidence_min`(0.7)이면 미분류.

**⑤ 계산 결과 (engine → 화면)** — `feature`, 대상 id, 금액은 **확정분과 가정분을 분리**(`확정 ○원 + 가정 시 최대 ○원`), 판단 보류 건수·금액 별도, `basis[]`. 한 카드 계산 오류는 그 카드만 "계산 불가" 상태로 돌려주고 나머지는 계속 계산한다.

## 5. 절대 규칙

- **엔진은 순수 함수다.** DOM·`window`·`localStorage`에 접근하지 않고, 입력 객체를 변경하지 않으며, `Date.now()`·`Math.random()`을 쓰지 않는다(기준일은 인자로 받는다). 규칙·가정값도 전역에서 읽지 말고 인자로 받는다. 브라우저 `<script>`와 `node tools/validate.js` 양쪽에서 로드될 수 있게 작성한다.
- **화면은 계산하지 않는다.** 엔진 결과를 표시만 한다. 문구는 `copy.js`에만 둔다. 모양(글자·간격·색·구조)은 `docs/ui_guide.md`를 따른다.
- **생성기는 카드 규칙을 구현하지 않는다.** `generate_data.py`는 "어떤 가맹점에 얼마를 언제 쓰는가"만 안다. 인정 실적·할인 같은 규칙 의존 검증은 2단계에서 `node tools/validate.js`(실제 engine.js)로 한다. 목표 미달이면 생성기 상단 설정값만 고쳐 재생성한다. 인정 실적·할인금액을 직접 조작하지 않는다.
- **React·npm 금지.** 프레임워크, 번들러, 패키지 매니저, 서버, CDN, 외부 폰트 없이 순수 HTML/CSS/JS(브라우저 전역 스크립트). Node는 `tools/` 검증 스크립트 실행용 런타임으로만 쓰고 패키지를 설치하지 않는다: `validate.js`(엔진 검증, Node만 있으면 됨)와 `check_dist.js`(전달본 클릭 확인, 이미 설치된 Playwright가 있을 때만 — 없으면 건너뛰고 브라우저로 직접 확인). Python 도구도 표준 라이브러리만 쓴다.
- **금액은 원 단위 정수.** 할인 계산 끝에 `assumptions.rounding`(기본 버림)을 적용해 정수로 만든다. 마일리지는 카드 규칙대로(소수점 첫째 자리 반올림) 마일을 구한 뒤 원화 환산 후 정수화. 소수 금액을 저장·전달하지 않는다.
- **임시 규칙은 코드에 쓰지 않는다.** 애매한 값·정책은 `rules/assumptions.js`에, 공제율·한도는 `rules/tax.js`에. 엔진 코드에 숫자 하드코딩 금지.
- **카드별 if-else 금지.** 모든 카드는 공통 6단계 파이프라인(정규화 → 전월 실적·구간 → 거래별 조건·확실성 → 할인·적립 → 한도: 횟수→영역→그룹→카드 전체, 승인일시 순 → 결과·basis)을 탄다. ZENITH 바우처와 마일 특별 적립 한도 초과 처리만 별도 모듈.
- **모르면 멈추지 말고 표시하고 진행한다.** 지원 못 하는 조건은 그 영역만 `unmodeled`로, 판단 불가는 `unknown`으로 빼고 화면에 따로 보여준다. 규칙 하나에 2시간 넘게 막히면 `unmodeled`로 두고 decisions.md에 기록한다.
- **카드 혜택 분류와 소득공제 분류는 별개다.** `categories.js`(카드 엔진)와 `tax_categories.js`(공제 엔진)를 섞지 않는다.
- **CSV를 손으로 고치지 않는다.** 지침을 바꾸면 생성기를 다시 돌린다. 시드 기본값 `20261215`.
- 카드를 추가할 때마다 규칙 단위 테스트 3건 이상을 같이 추가한다.

## 6. 화면·발표 문구 원칙

| 쓰는 표현 | 쓰지 않는 표현 |
|---|---|
| "예상 혜택" — 금액은 합계 하나 (12-14 피드백: 확정·가정 나눔은 엔진 결과에만, 화면에는 안 보임) | "받은 혜택", "확정 혜택", 화면 본문에 "확정 ○원 + 가정 ○원"·"가정 ○원 포함"·"가정 비중 높음" |
| "AI가 지난 6개월 소비 패턴을 분석하여 적용한 가상 계산이에요" (12-14 피드백, 화면마다 한 줄) | "지난 6개월 동안 받았을 혜택", "과거 혜택 재현" |
| "예상 소득공제액" | "환급액", "돌려받는 세금" |
| "가상 시나리오 기반 기능 검증 결과" | "분류 정확도 ○%(실제 성능)" |
| 계산에서 뺀 것·적용한 기준은 ⓘ 창이나 "계산 기준" 시트 안에만 짧게 + "실제 결과와 다를 수 있어요" (12-14 피드백, 12-08 회의 고지를 본문에서 옮김) | 본문에 계산 과정·쓴 정보·뺀 정보 목록을 길게 나열, "판단 정보 부족"처럼 이해하기 어려운 말 |
| "지난 6개월 소비로 본 다음 달 예상 혜택" | 과거 월별로 "받을 수 있었던 혜택" 나열 |
| "같은 소비를 체크카드로 결제하면 예상 소득공제가 ○원 달라져요" | "더 쓰면 공제를 받아요"처럼 추가 소비를 권하는 말 |
| "유형별로 소비에 맞는 카드" (고객이 고름) | 전체 카드 1·2·3위 순위로 선택을 강요하는 듯한 표현 |
| 가정값(1마일 15원 등)은 `rules/assumptions.js`에만 두고 화면에서 바꾸지 않는다 (12-14 피드백: 가정 바꾸기 삭제). 예외(12-17 피그마 V3-3): 추천 카드 상세의 "왜 이 카드를 추천했나요"에는 계산에 넣은 조건(자동이체·바우처·마일 15원)과 조건이 빠지면 유리한 카드를 보여 준다 | "가정 바꾸기"처럼 조건 변수를 고객에게 맡기는 화면 |
| 화면에 시연 표시를 하지 않는다 ("시연 고객" 전환 버튼만 발표자용으로 둠). 시연이라는 설명은 발표자가 말로 한다 (12-14 피드백) | "가상 데이터 시연", "시연용", "시연 범위 밖", "팀 프로젝트 프로토타입" 고지 줄 |

"쓰지 마세요/아끼세요" 대신 현재 상태와 선택의 효과를 보여준다.

## 7. 테스트 기준

| 단계 | 내용 | 기대값 예 |
|---|---|---|
| 계산식 | 카드 규칙과 무관한 고정 입력 | T1 +7,200원, T2 −32,000원 |
| 규칙 단위 | 카드 규칙 하나씩, 손 검산한 작은 거래 묶음 | A 체크 통합 1일 1회, K-패스 후불교통 실적 제외 |
| 통합 | 가상 고객 전체 데이터 | 박연말 49.9만 / 58.9만 / 67.9만(차이 +9만), 김실적 K-패스 월말 예상 25~28만 |

## 8. 명령

```powershell
python tools/generate_data.py
```
```powershell
node tools/validate.js
```
생성기를 다시 돌린 뒤에는 `node tools/ai_build.js`(AI 결과 다시 만들기) 다음에 `node tools/validate.js --write`로 엔진 의존 기대값(P2-RANK, 월별 인정 실적)을 다시 채운다.
```powershell
python tools/build.py
```
```powershell
node tools/check_dist.js --shots docs/screens/share
```
빌드 뒤 클릭 확인(콘솔 오류·외부 요청·글자 넘침 0이어야 함). 공유본을 바꿀 때는 `share/`의 두 HTML도 새 dist로 바꾸고 CHANGELOG.md에 한 줄 남긴다.

테스트 페이지는 `tests/tests.html`을 브라우저로 직접 연다.
