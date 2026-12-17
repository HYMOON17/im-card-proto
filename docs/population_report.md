# 가상 고객 여러 명으로 본 추천 분포 (tools/population.js 자동 생성, 손으로 고치지 않음)

- 고객 유형 6개 × 12명 = 72명, 기간 2026-05~2026-11(추천 계산은 엔진 기본 6개월), 난수 시드 20261217. AI 결과 파일은 쓰지 않음(키워드 분류만).
- 업종 비중 출발점: 2025 가계동향조사 연간 소비지출 구성비(data_composition.md 2장). 유형별 성향 배수와 사람별 흔들림은 가정이다.
- 모든 결제를 한 카드로 냈다고 다시 계산하는 엔진 추천 그대로(지금 카드 대비 증가분 아님). 시연 고객 데이터와 무관.
- 가상 시나리오 기반 기능 검증 결과이며 실제 고객 분포가 아니다.

## 1. 유형별 1위

| 유형 | 월 결제액(평균) | 신용 1위 | 체크 1위 | 신용 1·2위 차이 작음 | 체크 1·2위 차이 작음 |
|---|---|---|---|---|---|
| 대학생 | 468,856 | TRAVEL 11, KPASS_CREDIT 1 | A_CHECK 11, DDOKDI_CHECK 1 | 3/12 | 9/12 |
| 사회초년생 1인 가구 | 1,249,124 | LIVING 12 | A_CHECK 8, DDOKDI_CHECK 4 | 0/12 | 9/12 |
| 자차 출퇴근 직장인 | 1,911,473 | LIVING 12 | A_CHECK 7, DDOKDI_CHECK 5 | 3/12 | 11/12 |
| 맞벌이 가족 | 2,901,279 | LIVING 8, ZENITH 4 | DDOKDI_CHECK 8, A_CHECK 4 | 6/12 | 11/12 |
| 해외여행 잦은 직장인 | 2,259,145 | LIVING 10, TRAVEL 1, ZENITH 1 | A_CHECK 9, DDOKDI_CHECK 3 | 2/12 | 8/12 |
| 개인사업자 | 3,265,443 | LIVING 7, CEO 5 | DDOKDI_CHECK 8, A_CHECK 4 | 4/12 | 10/12 |

## 2. 전체

- 신용 1위: LIVING 49, TRAVEL 12, ZENITH 5, CEO 5, KPASS_CREDIT 1
- 체크 1위: A_CHECK 43, DDOKDI_CHECK 29
- 신용 2위: ZENITH 31, TRAVEL 23, LIVING 7, KPASS_CREDIT 6, UNTACT 4, SKYPASS_V2_GOLD 1
- 체크 2위: DDOKDI_CHECK 32, A_CHECK 29, KPASS_CHECK 8, Z_CHECK 3
- 신용 1·2위 차이가 작은 고객(assumptions recommend_close_margin): 18/72명. 세 기준(확정분·연회비·실적 조건)이 기운 쪽: 1위 편 12, 2위 편 5, 비김 1
  - 기준별: ANNUAL_FEE:best 13, ANNUAL_FEE:runner_up 5, CONFIRMED:best 12, CONFIRMED:runner_up 6, REQUIREMENT:best 11, REQUIREMENT:runner_up 3, REQUIREMENT:same 4
- 체크 1·2위 차이가 작은 고객(assumptions recommend_close_margin): 58/72명. 세 기준(확정분·연회비·실적 조건)이 기운 쪽: 2위 편 28, 1위 편 24, 비김 6
  - 기준별: ANNUAL_FEE:same 58, CONFIRMED:best 30, CONFIRMED:runner_up 28, REQUIREMENT:runner_up 6, REQUIREMENT:same 52

## 3. 고객별 (앞 30명)

| 고객 | 월 결제액 | 신용 1위 → 2위 (차이) | 체크 1위 → 2위 (차이) | 신용 가정 비중 |
|---|---|---|---|---|
| student 1 | 369,976 | TRAVEL → UNTACT (69,840) | A_CHECK → KPASS_CHECK (20,454) * | 0.33 |
| student 2 | 530,988 | KPASS_CREDIT → LIVING (7,600) * | A_CHECK → KPASS_CHECK (14,890) * | 0.24 |
| student 3 | 522,605 | TRAVEL → KPASS_CREDIT (42,590) | A_CHECK → KPASS_CHECK (44,460) | 0.30 |
| student 4 | 402,408 | TRAVEL → KPASS_CREDIT (69,260) | A_CHECK → KPASS_CHECK (28,950) * | 0.30 |
| student 5 | 585,388 | TRAVEL → LIVING (37,950) | A_CHECK → DDOKDI_CHECK (10,300) * | 0.49 |
| student 6 | 496,905 | TRAVEL → KPASS_CREDIT (62,490) | A_CHECK → KPASS_CHECK (36,472) | 0.28 |
| student 7 | 366,520 | TRAVEL → UNTACT (57,390) | A_CHECK → KPASS_CHECK (9,400) * | 0.32 |
| student 8 | 575,931 | TRAVEL → KPASS_CREDIT (42,724) | A_CHECK → KPASS_CHECK (44,178) | 0.27 |
| student 9 | 554,137 | TRAVEL → KPASS_CREDIT (7,080) * | DDOKDI_CHECK → A_CHECK (80) * | 0.39 |
| student 10 | 390,927 | TRAVEL → UNTACT (44,420) | A_CHECK → DDOKDI_CHECK (6,620) * | 0.38 |
| student 11 | 423,305 | TRAVEL → KPASS_CREDIT (24,924) * | A_CHECK → DDOKDI_CHECK (16,710) * | 0.33 |
| student 12 | 407,183 | TRAVEL → UNTACT (61,400) | A_CHECK → KPASS_CHECK (27,158) * | 0.29 |
| single 13 | 1,071,400 | LIVING → TRAVEL (123,560) | DDOKDI_CHECK → A_CHECK (5,840) * | 0.59 |
| single 14 | 1,442,291 | LIVING → TRAVEL (54,316) | A_CHECK → DDOKDI_CHECK (27,106) * | 0.59 |
| single 15 | 1,147,342 | LIVING → TRAVEL (58,920) | DDOKDI_CHECK → A_CHECK (10,696) * | 0.50 |
| single 16 | 1,476,901 | LIVING → TRAVEL (68,068) | A_CHECK → DDOKDI_CHECK (11,246) * | 0.58 |
| single 17 | 1,448,152 | LIVING → TRAVEL (79,990) | A_CHECK → DDOKDI_CHECK (1,470) * | 0.52 |
| single 18 | 1,137,781 | LIVING → TRAVEL (61,160) | A_CHECK → DDOKDI_CHECK (36,970) | 0.39 |
| single 19 | 1,215,039 | LIVING → TRAVEL (97,428) | DDOKDI_CHECK → A_CHECK (7,010) * | 0.54 |
| single 20 | 1,241,872 | LIVING → TRAVEL (119,050) | A_CHECK → DDOKDI_CHECK (20,550) * | 0.61 |
| single 21 | 940,837 | LIVING → TRAVEL (73,520) | A_CHECK → DDOKDI_CHECK (39,050) | 0.42 |
| single 22 | 1,469,725 | LIVING → TRAVEL (130,640) | A_CHECK → DDOKDI_CHECK (34,570) | 0.56 |
| single 23 | 1,021,492 | LIVING → TRAVEL (74,608) | A_CHECK → DDOKDI_CHECK (26,244) * | 0.57 |
| single 24 | 1,376,654 | LIVING → TRAVEL (49,870) | DDOKDI_CHECK → A_CHECK (14,666) * | 0.60 |
| driver 25 | 1,917,899 | LIVING → ZENITH (29,548) * | A_CHECK → DDOKDI_CHECK (2,070) * | 0.64 |
| driver 26 | 1,538,585 | LIVING → TRAVEL (104,210) | A_CHECK → DDOKDI_CHECK (19,400) * | 0.59 |
| driver 27 | 1,934,200 | LIVING → TRAVEL (75,230) | A_CHECK → DDOKDI_CHECK (20,430) * | 0.56 |
| driver 28 | 2,161,747 | LIVING → ZENITH (68,576) | DDOKDI_CHECK → A_CHECK (8,040) * | 0.56 |
| driver 29 | 1,764,667 | LIVING → ZENITH (59,494) | DDOKDI_CHECK → A_CHECK (19,176) * | 0.60 |
| driver 30 | 1,736,567 | LIVING → TRAVEL (56,480) | DDOKDI_CHECK → A_CHECK (2,530) * | 0.56 |

\* = 1·2위 차이가 작음(close_call).
