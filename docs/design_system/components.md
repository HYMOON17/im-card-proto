# 피그마 컴포넌트 ↔ 우리 화면 요소 대응표 (12-12, Batch 1)

> 출처: 피그마 `mWbM5U7UXXZFcgwXtHutys` 페이지 `3 Component`(2:6), `2 Element`(2:5), `Resource`(2:7), `Overview`(58:2). 영역별 그림은 `docs/design_system/figma/components/`에 2배 해상도로 있다.
> 색·글자·간격 **값**은 `foundation.md`(피그마 변수에서 옮긴 것)를 쓴다. 이 문서는 **어떤 피그마 컴포넌트를 우리 화면 어디에 쓰는지**를 정한다. Batch 2에서 이 표대로 `index.html` CSS를 바꾼다.
> 컴포넌트 안쪽의 세부 수치(패딩 등)는 아직 피그마에서 뽑지 않았다(MCP 호출 한도). 표의 크기는 컴포넌트 바깥 크기(메타데이터)다. 세부는 그림을 보고 맞추고, 한도가 풀리면 컴포넌트별로 확인한다.

## 0. 두 가지 톤 (Overview 원칙 ②)

| 톤 | 배경 | 카드 | 강조색 | 우리 화면 |
|---|---|---|---|---|
| 기본 톤 | `--background-normal-alternative` #F0F3F3 | 흰 카드, 반경 24 | 틸 `--primary-normal` #00A18E | 홈, 상품, S2-2 추천 목록, S2-3 카드 상세 |
| 분석 톤 | 흰색, 섹션 사이 20px 띠 #F5F5F5 | 카드 없이 섹션 | 블루 `--analysis-normal` #4891FF, 2줄 헤드라인, 차트 | S1-2 실적 현황, S3 연말정산, (새) 소비 분석 |

원칙 ③ "근거와 가정을 숨기지 않아요": 상태는 색만이 아니라 **아이콘 + 글자**로(배지 Met/Short/Pending). 우리 확정/가정 구분과 같은 방향.

## 1. 대응표

| 피그마 영역 | 컴포넌트 (노드, 크기) | 변형 | 우리 요소 (지금 CSS) | 쓰는 화면 | Batch |
|---|---|---|---|---|---|
| 2 Element | StatusBar 9:5 375×44 / HomeIndicator 9:15 / Divider 9:19 (Line, Section Gap 20) | — | `.phone` 틀, `.panel` 사이 구분 | 전체 | 2 |
| 1 Layout | Card/Surface 11:61 327×204 | — | `.panel`, `.hub-card` | 기본 톤 화면 | 2 |
| 2 Action | Button 10:590 | Solid·Outlined·Text × Primary·Assistive·Tinted × L56/M44/S32 × Default·Pressed·Loading·Disable | `.btn-primary`, `.btn-light`, `.link` | 전체 | 2 |
| 2 Action | Bottom CTA 11:38 375×88 | — | `.cta` | S2-3 "카드 신청"(비활성), 바텀시트 | 2 |
| 2 Action | FAB/Call 11:59 56×56 | — | 없음 (비활성 장식) | 홈 | 2 |
| 3 선택·입력 | Filter Chip 12:44 | Active × M32/S28 | `.chip`, `.chips` | S2-2 유형 고르기 | 2 |
| 3 선택·입력 | Segmented Toggle 12:85 | 2·3칸 | `.seg` | S1-2 탭, S3 비교 | 2 |
| 3 선택·입력 | Amount Toggle 12:94 ("금액 ON") | On/Off | 없음 | 홈 마이데이터 카드(장식) | 2 |
| 3 선택·입력 | Textfield 12:145 / Select Box 12:146 | Default·Focused·Filled·Negative·Disable | `.field`, `.amount-input` | 총급여 입력(S3, Batch 3) | 3 |
| 4 Content | Chip/Tag 12:49 | Outlined·Filled | `.pill`, `.badge` 일부 | 카드 혜택 태그 | 2 |
| 4 Content | List/Cell 15:183 | **Ranking**(순번·이름·금액), **Legend**(점·이름·%·금액), **Product Recommend**(로고·카드명·혜택 한 줄·›), **Accordion**(닫힘/펼침 연한 블루) | `.li`, `.action-row`, `.legend` | S2-2 추천 행, S2-3 업종별, 소비 분석, 근거 접기 | 2·4 |
| 4 Content | Analysis Headline 15:196 375×94 | Accent Blue/Orange ("**토요일**에 / 가장 많이 쓰시네요" + 회색 기준 문구) | `.headline` | S1-2, S3-1, 소비 분석 첫 줄 | 2 |
| 4 Content | MyData Summary 17:208 327×116 | Asset 초록·Spend 파랑·Loan 주황 | 없음 | 홈 (자산=비활성, **소비=이번 달 카드 이용액**) | 2 |
| 4 Content | Product Row 17:235 327×108 | Liked | `.li` (전체 카드 목록) | S2-2 "다른 카드도 보기" | 2 |
| 4 Content | Product Hero 17:236 375×436 | — (연한 블루 바탕, 혜택 한 줄 블루, 카드명, 태그, 세로 카드) | `.detail-hero`, `.mini-hero` | S2-3, S1-2 상단 | 2 |
| 4 Content | Content Badge 44:223 | **Met**(✓ 초록) / **Short**(! 주황) / **Pending**(ⓘ 회색) | `.badge` | 실적 충족·부족 예상·계산에서 뺌 | 2 |
| 4 Content | Card Image 44:230 | S64×40 / M120×76 / L280×176 | `.face` | 전체 (그림은 결정 대기) | 2 |
| 4 Content | Key Value 44:249 | Emphasis F/T ("이번 달 혜택 변화 +7,016원") | `.kv`, `.rc-line`, `.rc-total` | 근거 창, S3 계산 줄 | 2 |
| 5 Loading | Skeleton 19:264 | Text·Card·Circle | 없음 | 쓰지 않음(계산이 즉시) | — |
| 6 Navigation | Top App Bar 14:82 375×56 | **Main**(← 챗봇 홈 검색) / **Sub**(← 제목 ☰) / **Product**(← 카드명 ⌄ ♡) | `.appbar`, `.hdr` | 하위 화면 / 상품 상세 | 2 |
| 6 Navigation | Tab 14:132 | Underline Equal / Left(큰 글자 자산·소비·대출) / Mint | `.seg` 일부 | S1-2 카드 탭, 소비 분석 | 2·4 |
| 6 Navigation | Bottom Navigation 14:247 375×65 | Active 홈·상품·혜택·전체 | 하단 탭 | 전체 (**4탭 사용**, 3탭 46:432는 12-08 전 구조라 안 씀) | 2 |
| 6 Navigation | Month Selector 14:248 375×66 | 블루 띠 "11월 ⌄ 의 소비분석" | 없음 | 소비 분석(Batch 4) | 4 |
| 7 Feedback | Empty State 19:202 | Default / Chart Skeleton | 없음 | 카드 없음·내역 없음 | 2 |
| 7 Feedback | Dialog 19:203 300×194 | 취소(회색)·확인(틸) | 없음 | 비활성 메뉴 안내 대신 쓸 수 있음 | 2 |
| 7 Feedback | Bottom Sheet 19:227 375×276 | 손잡이 + 제목 + 슬롯 + 하단 버튼 | `.sheet` | 근거 창, 가정 | 2 |
| 7 Feedback | Toast 19:242 | 검정 바탕 ✓ 글자 | `.toast` | 비활성 메뉴 | 2 |
| 7 Feedback | Banner/Info 19:258 | 닫힘/펼침(연한 블루 + 회색 기준 문구) | `.notice`, `.banner` | 범위 고지, "이 계산의 범위" | 2 |
| 7 Feedback | Top Strip 19:259 375×40 | 연한 초록 띠 | `.public-note` | 상단 "가상 데이터" 띠 | 2 |
| 8 Presentation | Line Chart 21:201 | 요일별 | 없음 | 소비 분석(선택) | 4 |
| 8 Presentation | Donut Chart 21:235 | 1위 블루 → 연블루 → 회색 | 없음 | **소비 분석**(업종별) | 4 |
| 8 Presentation | Podium Ranking 21:241 | 1·2·3위 단상 + 아이콘 | 없음 | 쓰지 않음(12-08: 순위 강요 금지) | — |
| 8 Presentation | Table/Compare 21:266 | 월별 열 | 없음 | 쓰지 않음 | — |
| 8 Presentation | **Gauge** 46:247 | Primary(틸)·Analysis(블루)·Cautionary(주황), 바 + 목표 표시 2개, "13.3만 원 / 30만 원" | `.tgauge` (실적), 한도 막대 | S1-2 실적, 혜택 한도, S3 25% 막대 | 2·3 |
| 8 Presentation | **Compare Bar** 46:270 | Primary·Analysis ("지금처럼 신용카드로 586,750원 / 체크카드로 바꾸면 676,750원") | `.cols`, `.col-bar` | **S3-2 같은 소비 결제수단 비교** | 3 |
| 8 Presentation | Monthly Simulation 46:321 | 월별 막대 | 없음 | 쓰지 않음(12-08 과거 월별 삭제) | — |
| Resource | Gauge Level/Marker, Bar Level 0~100 | 5% 단계 | 내부 부품 | (CSS로 같은 모양) | 2 |

## 2. 피그마에 없어서 우리가 정하는 것

| 요소 | 이유 | 정하는 방법 |
|---|---|---|
| 확정 + 가정 막대 구분 | 피그마 게이지는 한 가지 채움 | Gauge 색을 그대로 쓰고 가정분은 Lime 빗금(foundation 8장 제안) |
| 근거 창 4단(쓴 정보·뺀 정보·기준·차이 가능성) | 12-08 결정, 피그마 이전 | Bottom Sheet + Accordion 셀 + Key Value 조합 |
| 공제 단계·도달 시점(Batch 3) | 새 기능 | Analysis Headline + Gauge(Analysis) + Banner/Info |
| 알림 3종(Batch 5) | 새 기능 | Toast 또는 Top Strip 모양 목업 |

## 3. 화면 시안 (Screens – Prototype) 받은 것

`docs/design_system/figma/screens/`

| 파일 | 피그마 | 비고 |
|---|---|---|
| `A1_iM_소비패턴_추천.png` | 39:3 | 실제 앱 재현: 소비 Top3 + 이 카드를 추천 드려요 + 결제수단 표. **Top3 결제처·금액 칸은 실제 내역으로 보여 회색으로 가림**(공개 저장소) |
| `A2_iM_카드상세_세븐캐시백.png` | 39:146 | 실제 앱 재현: 상품 상세 |
| `B_S1-1_카드목록.png` | 49:162 | 12-08 전 초안을 피그마로 그린 것 |
| `B_S1-2_카드상세_K패스.png` | 49:327 | 〃 (실적 게이지 모양 참고) |
| `B_S1-3_결제전비교.png`, `B_S1-4_비교결과.png` | 52:423, 52:564 | 〃 (화면에서 뺀 기능, 참고만) |
| `B_S2-1_소비요약.png` | 53:562 | 〃 (도넛 — Batch 4 소비 분석 참고) |

**못 받은 것**(피그마 MCP 호출 한도에 걸림): S2-2 추천 목록(53:706), S2-3 카드 상세·가정 바꾸기(56:757, 56:1079), S3-1~3(57:1003, 57:1160, 57:1236), 상태 예시(57:1390). 한도가 풀리면 받는다. Batch 2에서 S2·S3 화면은 컴포넌트 그림과 A2 시안을 기준으로 맞춘다.
