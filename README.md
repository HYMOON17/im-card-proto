# 소비를 읽고, 혜택을 더하다 — iM뱅크 카드 서비스 프로토타입

AI 기반 개인 맞춤형 카드 추천 · 카드 실적 관리 · 연말정산 연계 서비스. 마이데이터 형식의 가상 데이터로 세 기능이 **실제 카드 규칙으로 계산되어 동작함**을 보여 주는 단일 HTML 프로토타입이다. (iM뱅크 의뢰 청년내일미래일경험 팀 프로젝트, 결과물 권리 iM뱅크)

- 체험: https://hymoon17.github.io/im-card-proto/share/ (AI 분석 줄: [share/ai](https://hymoon17.github.io/im-card-proto/share/ai/))
- 인터넷 없이 열리는 전달본: `dist/im-card-prototype_MMDD.html`

| 서비스 | 하는 일 | 예시 (가상 고객) |
|---|---|---|
| AI 카드 추천 | 6개월 소비를 iM 카드 14종에 적용해 연간 순혜택으로 신용 1장 + 체크 1장 추천 | 이소비 → iM 트래블 연 269,150원 |
| 카드 실적 관리 | 이번 달 인정 실적, 월말 예상, 목표까지 부족 금액 | 김실적 K-패스 월말 예상 265,927원 (30만 원 목표) |
| 연말정산 안내 | 예상 소득공제와, 같은 소비를 결제수단만 바꿀 때 차이 | 박연말 체크카드로 바꾸면 +9만 원 |

## 한눈에 보기

![기술 및 데이터 활용 방안](docs/tech/img/5-one.png)

## 시스템 구조

![데이터 연계 · 시스템 구조](docs/tech/img/5-1.png)

```mermaid
flowchart LR
  subgraph D[1 데이터 수집]
    M1[마이데이터 카드 API<br/>카드-001 · 002 · 008]
    H[홈택스 간소화 자료<br/>연동 가정]
    R[상품설명서 14종<br/>rules/cards.js]
    U[고객 입력<br/>총급여 · 자녀 수]
  end
  subgraph A[2 AI 분석 · ai/outputs.js]
    C[가맹점 업종 분류<br/>키워드 → 언어모델 → 보류]
    F[소비 예측<br/>정기결제 · 요일 · 월급일]
  end
  subgraph E[3 규칙 계산 엔진 · engine/engine.js]
    S[카드별 혜택 시뮬레이션<br/>공통 6단계]
    T[연말정산 공제 계산<br/>rules/tax.js]
  end
  subgraph V[4 화면 · index.html]
    V1[AI 카드 추천]
    V2[카드 실적 관리]
    V3[연말정산 안내]
  end
  M1 --> AD[data/adapter.js<br/>형식 맞춤] --> C & F
  C --> S
  F --> S
  R --> S
  H --> T
  U --> T
  AD --> T
  S --> V1 & V2
  T --> V3
  S -. 순혜택 .-> V3
```

**AI는 소비를 읽고, 혜택 금액은 규칙 엔진이 계산한다.** 마이데이터 카드 승인내역에는 업종 코드와 실제 할인액이 없어서, 가맹점명은 AI가 분류하고 혜택은 상품설명서 규칙으로 직접 계산한다 ([데이터 구성표](https://github.com/HYMOON17/im-card-proto/blob/line/ai-persona/docs/data_composition.md)).

## 소비패턴 분석 · 분류 (AI 활용 범위)

![소비패턴 분석 · 분류와 AI 활용 범위](docs/tech/img/5-2.png)

```mermaid
flowchart LR
  TX[승인내역 가맹점명] --> K{키워드 규칙 144개}
  K -- 걸림 --> OK[업종 확정]
  K -- 안 걸림 --> L{언어모델 라벨<br/>신뢰도}
  L -- 0.7 이상 --> AS[업종 분류 · 가정]
  L -- 0.7 미만 --> UN[판단 보류<br/>할인 제외 · 실적은 인정]
```

- AI가 하는 일: 가맹점 업종 분류, 정기결제·요일·월급일 패턴으로 월말·다음 달 소비 예측 (`tools/ai_build.js` → `ai/outputs.js`, 근거 `ai/ai_report.md`)
- AI가 하지 않는 일: 혜택 금액 계산과 순위 결정. `ai/outputs.js`를 빼면 엔진은 키워드 분류·일평균으로 돌아간다.

## 카드별 혜택 시뮬레이션 · 추천

![카드별 혜택 시뮬레이션 · 추천 방식](docs/tech/img/5-3.png)

```mermaid
flowchart LR
  P1[1 거래 정리<br/>취소·정정·할부] --> P2[2 전월 실적·구간] --> P3[3 거래별 혜택 조건] --> P4[4 할인·적립] --> P5[5 한도<br/>횟수→영역→그룹→카드] --> P6[6 결과 + 계산 근거]
```

- 카드 14종 모두 같은 6단계를 탄다. 카드별 예외 코드 없이 `rules/cards.js`만 추가해 새 카드를 넣는다.
- 연간 순혜택 = 최근 6개월 혜택 × 2 + 마일·바우처 가치 − 연회비 → 신용·체크 유형별 1위.
- 연말정산: (카드 사용액 − 총급여 25%) × 결제수단별 공제율(신용 15% · 체크 30% · 전통시장·대중교통 40%), 한도 적용.

## 정확성 · 신뢰 확보와 구현 범위

![서비스 정확성 · 신뢰 확보와 구현 범위](docs/tech/img/5-4.png)

- 판단 3단계: 확정 / 가정 / 판단 보류. 모르는 것은 금액에 넣지 않고 따로 센다.
- 자동 테스트 159건 (계산식 2 · 카드 규칙 100 · 통합 57, `line/ai-persona` 기준 · main은 137건) — `node tools/validate.js`, 브라우저 `tests/tests.html`.
- 가상 고객 72명 추천 분포 점검 (`tools/population.js`, `line/ai-persona`).
- 한계: 가상 데이터, 국내 승인내역만, 업종 코드 대신 가맹점명 분류, 1마일 = 15원 등 가정값, 홈택스 연동 가정.

## 폴더

| 폴더 | 내용 |
|---|---|
| `index.html` | 화면 (표시만, 계산 없음) |
| `engine/engine.js` | 계산 엔진 (순수 함수) |
| `rules/` | 카드 규칙 · 업종 · 세법 · 가정값 |
| `data/` | 가상 고객 데이터 (마이데이터 필드 형식) · 어댑터 |
| `ai/` | AI 결과 (`line/ai-persona` 브랜치, 카드 14종·고객 6명도 이 브랜치) |
| `tools/` | 데이터 생성 · 검증 · 빌드 · 화면 확인 |
| `docs/` | 설계 · 회의 결정 · 발표 자료(`docs/tech/`) |

프레임워크·패키지 없이 순수 HTML/CSS/JS로 만들었다. 슬라이드 그림은 `docs/tech/slides.html`을 고친 뒤 `node tools/render_tech_slides.js`로 다시 찍는다.
