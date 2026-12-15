# 피그마 Screens v2 ↔ 지금 앱 화면 대응표

- `node tools/fig_map.js`로 만듦 (화면·부품·연결 수는 assets/figma에서 읽고, 지금 앱 대응·상태는 tools/fig_map.js 안 MAP).
- 상태: **피그마대로** = 피그마 모양·구성 그대로 옮김 / **시안** = 같은 화면의 다른 안, 하나 고르기(UI팀 질문) / **바뀔 수 있음** = 논의 중이라 맨 뒤 / **새 화면** = 지금 앱에 없음.
- 피그마에 말이 없는 내용 = 지금 앱이 맞음. 바꿀 때 형석에게 먼저 묻기 (12-15).
- 반영 묶음 V0~V6 = docs/step7_plan.md 5절. 화면 구성(블록·부품·위치·색·글자) = 각 화면 폴더 README. 움직임 = assets/figma/screens_v2/motion.md.

## A. 카드 추천

| 피그마 화면 | 구성표 | 지금 앱 | 묶음 | 상태 | 쓰는 부품 | 나가는 연결 |
|---|---|---|---|---|---|---|
| A1 AI 소비 분석 중 | [구성](<../assets/figma/screens_v2/A. 카드 추천/A1 AI 소비 분석 중/README.md>) | 로딩 .loading (12-15) | V3 | 피그마대로 (3.5초 뒤 A2) | Content/Analysis Headline, Loading/AI Analysis Hero, Navigation/iM Header | 3 |
| A1 로딩 · 프로토타입 재생용 | [구성](<../assets/figma/screens_v2/A. 카드 추천/A1 로딩 · 프로토타입 재생용/README.md>) | (A1과 같음) | V3 | 설명용 — 피그마 재생용 | Content/Analysis Headline, Loading/AI Analysis Hero, Navigation/iM Header | 1 |
| A2 내 소비에 맞는 카드 | [구성](<../assets/figma/screens_v2/A. 카드 추천/A2 내 소비에 맞는 카드/README.md>) | 추천 renderRec · S2-2 | V3 | 피그마대로 | Card/Card Photo, Content/Analysis Headline, Icon/Category Tile, Navigation/iM Header | 8 |
| A3 추천 카드 상세 | [구성](<../assets/figma/screens_v2/A. 카드 추천/A3 추천 카드 상세/README.md>) | 카드 상세 renderS23 · S2-3 | V3 | 피그마대로 + 도넛·"어떻게 계산했나요" 유지(형석) | Button/Bottom CTA, Button/Button, Card/Card Photo, Element/Divider, Icon/Category Tile, List/Cell, Navigation/iM Header | 8 |
| 시트 · 예상 혜택 계산 | [구성](<../assets/figma/screens_v2/A. 카드 추천/시트 · 예상 혜택 계산/README.md>) | 카드 상세 "어떻게 계산했나요" | V3 | 피그마대로 (시트로) | - | 3 |
| 시트 · 혜택 자세히 보기 | [구성](<../assets/figma/screens_v2/A. 카드 추천/시트 · 혜택 자세히 보기/README.md>) | 카드 상세 안 혜택 목록 | V3 | 피그마대로 (접어서 시트로) | - | 4 |

## B. 연말정산

| 피그마 화면 | 구성표 | 지금 앱 | 묶음 | 상태 | 쓰는 부품 | 나가는 연결 |
|---|---|---|---|---|---|---|
| B1 정보 제공 동의 | [구성](<../assets/figma/screens_v2/B. 연말정산/B1 정보 제공 동의/README.md>) | 연말정산 동의 renderConsent · S3-consent | V5 | 피그마대로 | Button/Bottom CTA, Button/Button, Content/Analysis Headline, Navigation/iM Header | 9 |
| B1-1 소득 유형 확인 | [구성](<../assets/figma/screens_v2/B. 연말정산/B1-1 소득 유형 확인/README.md>) | 없음 | V5 | 바뀔 수 있음 (지율·지은 논의) | Button/Bottom CTA, Button/Button, Content/Analysis Headline, Navigation/iM Header | 8 |
| B1-1a 근로 + 사업소득 선택 | [구성](<../assets/figma/screens_v2/B. 연말정산/B1-1a 근로 + 사업소득 선택/README.md>) | 없음 | V5 | 바뀔 수 있음 | Button/Bottom CTA, Button/Button, Content/Analysis Headline, Navigation/iM Header | 8 |
| B1-1b 사업소득자 안내 | [구성](<../assets/figma/screens_v2/B. 연말정산/B1-1b 사업소득자 안내/README.md>) | 없음 | V5 | 바뀔 수 있음 | Button/Bottom CTA, Button/Button, Content/Analysis Headline, Navigation/iM Header | 9 |
| B1-2 직접 입력 | [구성](<../assets/figma/screens_v2/B. 연말정산/B1-2 직접 입력/README.md>) | 없음 | V5 | 바뀔 수 있음 | Button/Bottom CTA, Button/Button, Navigation/iM Header | 8 |
| B2 연말정산 · 기준금액 전 | [구성](<../assets/figma/screens_v2/B. 연말정산/B2 연말정산 · 기준금액 전/README.md>) | 없음 (세 고객 모두 기준금액 넘음) | V4 | 새 화면 | Banner/iM Promo, Card/Card Photo, Navigation/iM Header | 11 |
| B2-s 연말정산 · 기준금액 전 (심플) | [구성](<../assets/figma/screens_v2/B. 연말정산/B2-s 연말정산 · 기준금액 전 (심플)/README.md>) | 없음 | V4 | 시안 — B2와 둘 중 하나? | Navigation/iM Header | 7 |
| B3 연말정산 · 기준금액 넘은 뒤 | [구성](<../assets/figma/screens_v2/B. 연말정산/B3 연말정산 · 기준금액 넘은 뒤/README.md>) | 연말정산 renderS31 · S3-1 | V4 | 피그마대로 (형석: 길게 나온 구성 전체) | Badge/Content Badge, Banner/iM Promo, Card/Card Photo, Content/Mascot Tip, Navigation/Step Indicator, Navigation/iM Header | 13 |
| B3-s 연말정산 · 기준금액 넘은 뒤 (심플) | [구성](<../assets/figma/screens_v2/B. 연말정산/B3-s 연말정산 · 기준금액 넘은 뒤 (심플)/README.md>) | 없음 | V4 | 시안 — B3와 둘 중 하나? | Card/Card Photo, Navigation/iM Header | 8 |
| B4 남은 12월 결제 | [구성](<../assets/figma/screens_v2/B. 연말정산/B4 남은 12월 결제/README.md>) | 연말정산 시나리오 renderS32 · S3-2 | V4 | 피그마대로 (새 계산값 있음) | Button/Bottom CTA, Button/Button, Chart/Compare Bar, Chart/Resource/Bar Level, Element/Divider, List/Key Value, Navigation/iM Header, Textinput/Select Box | 9 |
| 시트 · 결제 금액 선택 | [구성](<../assets/figma/screens_v2/B. 연말정산/시트 · 결제 금액 선택/README.md>) | 없음 | V4 | 피그마대로 | - | 5 |
| 시트 · 기준금액 안내 | [구성](<../assets/figma/screens_v2/B. 연말정산/시트 · 기준금액 안내/README.md>) | ⓘ 계산 기준 시트 | V4 | 피그마대로 | - | 3 |
| 시트 · 분류 못한 결제 | [구성](<../assets/figma/screens_v2/B. 연말정산/시트 · 분류 못한 결제/README.md>) | 없음 | V4 | 피그마대로 | - | 3 |
| 시트 · 안내사항 | [구성](<../assets/figma/screens_v2/B. 연말정산/시트 · 안내사항/README.md>) | 계산 기준 시트 일부 | V4 | 피그마대로 | - | 3 |

## C. 카드 실적

| 피그마 화면 | 구성표 | 지금 앱 | 묶음 | 상태 | 쓰는 부품 | 나가는 연결 |
|---|---|---|---|---|---|---|
| C1 내 카드 실적 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1 내 카드 실적/README.md>) | 내 카드 renderMy·renderS11 · S1-1 | V2 | 피그마대로 | Badge/Content Badge, Card/Card Photo, Chart/Gauge, Chart/Resource/Gauge Level, Chart/Resource/Gauge Marker, Content/Analysis Headline, Navigation/iM Header | 7 |
| C1-a 내 카드 실적 · 가로 카드 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1-a 내 카드 실적 · 가로 카드/README.md>) | 없음 | V2 | 시안 — C1과 a·b·c 중 하나? | Card/Flip Card, Content/Analysis Headline, Navigation/iM Header | 9 |
| C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면/README.md>) | 없음 | V2 | 시안 (뒤집은 모습) | Card/Flip Card, Content/Analysis Headline, Navigation/iM Header | 7 |
| C1-b 내 카드 실적 · 세로 카드 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1-b 내 카드 실적 · 세로 카드/README.md>) | 없음 | V2 | 시안 | Card/Flip Card, Content/Analysis Headline, Navigation/iM Header | 9 |
| C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면/README.md>) | 없음 | V2 | 시안 (뒤집은 모습) | Card/Flip Card, Content/Analysis Headline, Navigation/iM Header | 7 |
| C1-c 내 카드 실적 · 심플 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C1-c 내 카드 실적 · 심플/README.md>) | 없음 | V2 | 시안 | Card/Flip Card, Navigation/iM Header | 10 |
| C2 카드 실적 상세 | [구성](<../assets/figma/screens_v2/C. 카드 실적/C2 카드 실적 상세/README.md>) | 카드 상세 renderS12 · S1-2 | V2 | 피그마대로 | Badge/Content Badge, Card/Card Photo, Chart/Gauge, Chart/Resource/Gauge Level, Chart/Resource/Gauge Marker, Content/Analysis Headline, Element/Divider, List/Cell, List/Key Value, Navigation/iM Header | 7 |
| 시트 · 실적에서 빠진 결제 | [구성](<../assets/figma/screens_v2/C. 카드 실적/시트 · 실적에서 빠진 결제/README.md>) | 카드 상세 안 접힌 목록 | V2 | 피그마대로 (시트로) | - | 3 |
| 시트 · 혜택 영역별 한도 | [구성](<../assets/figma/screens_v2/C. 카드 실적/시트 · 혜택 영역별 한도/README.md>) | 카드 상세 안 한도 접기 | V2 | 피그마대로 (시트로) | - | 3 |

## H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준

| 피그마 화면 | 구성표 | 지금 앱 | 묶음 | 상태 | 쓰는 부품 | 나가는 연결 |
|---|---|---|---|---|---|---|
| H0 iM뱅크 홈 | [구성](<../assets/figma/screens_v2/H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준/H0 iM뱅크 홈/README.md>) | 홈 renderHome · H-home | V2 | 피그마대로 (우리 것은 실적 카드·연말정산 배너 2개만) | Card/Card Photo, Navigation/Bottom Navigation, Navigation/Resource/Tab Item | 16 |
| H1 상품 탭 | [구성](<../assets/figma/screens_v2/H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준/H1 상품 탭/README.md>) | 상품 renderProduct · H-product | V3 | 피그마대로 (거의 같음) | Navigation/Bottom Navigation, Navigation/Resource/Tab Item | 17 |
| H2 카드 상품몰 | [구성](<../assets/figma/screens_v2/H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준/H2 카드 상품몰/README.md>) | 카드 목록 renderCards · cards | V3 | 피그마대로 | Card/Card Photo | 13 |
| 시트 · 기존 화면 | [구성](<../assets/figma/screens_v2/H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준/시트 · 기존 화면/README.md>) | 비활성 메뉴 안내 | V1 | 피그마대로 | - | 3 |

## 지금 앱에만 있는 화면 (피그마에 없음 → 지금대로)

| 화면 | 메모 |
|---|---|
| 소비 분석 renderSpend | Batch 4. 홈에서 가는 길만 숨기는 안(기본안) |
| 알림함 (종 아이콘 시트) | Batch 5 |
| 홈 추천 배너 | Batch 5·6. 피그마 홈엔 없음 |
| 결제 전 비교 renderS13·S14 | 12-08 회의: 축소·삭제 검토. 피그마 "이번 버전에서 뺀 것" |
| "시연 고객" 전환 | 발표자용으로 유지 (12-14 피드백) |
