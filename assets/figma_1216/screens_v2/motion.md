# 움직임·화면 전환 정리 — Screens v2

- 피그마 프로토타입 설정을 개발용으로 옮긴 것. 화살표 하나하나는 [flows.md](flows.md), 여기는 "어떻게 움직이나" 기준으로 묶음.
- 곡선은 CSS `transition-timing-function` 값으로 같이 적음 (피그마 도움말 값, *_CUBIC은 easings.net 값).

## 1. 움직임 종류 (전부)

| 트리거 | 동작 | 전환 | 시간 | 곡선 | CSS 곡선 | 개수 |
|---|---|---|---|---|---|---|
| 누르기 | 겹쳐 띄우기(시트) | 페이드(겹쳐 사라지며 나타남) | 0.25초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 194 |
| 누르기 | 창 닫기 | - | - | - | - | 109 |
| 누르기 | 화면 이동 | 페이드(겹쳐 사라지며 나타남) | 0.3초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 84 |
| 누르기 | 화면 이동 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.3초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 64 |
| 누르기 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.15초 | EASE_IN | `cubic-bezier(0.42, 0, 1, 1)` | 25 |
| 자동 0.01초 뒤 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.18초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 14 |
| 자동 0.01초 뒤 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.9초 | LINEAR | `linear` | 10 |
| 누르기 | 뒤로 | - | - | - | - | 9 |
| 누르기 | 띄운 창 바꾸기 | 페이드(겹쳐 사라지며 나타남) | 0.25초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 7 |
| 자동 3.5초 뒤 | 화면 이동 | 페이드(겹쳐 사라지며 나타남) | 0.3초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 6 |
| 누르기 | 화면 이동 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.35초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 6 |
| 누르기 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.4초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 1 |

- 뒤로·창 닫기에는 피그마가 전환을 따로 두지 않음 → 열 때 움직임을 거꾸로 (피그마 기본 동작).

### 한눈에 (개발 상수 후보)

- 화면 이동: 스마트 애니메이트 0.3초 OUT_CUBIC — 같은 블록은 이어서 움직이고 나머지는 페이드
- 시트 열기: 페이드 0.25초 OUT_CUBIC — 딤 포함 한꺼번에
- 부품 누르기(모양 바꾸기): 0.15초 EASE_IN
- 자동 이어짐·반복: 0.01초 뒤 0.9초 LINEAR / 3.5초 뒤 0.3초 OUT_CUBIC / 0.01초 뒤 0.18초 OUT_CUBIC

## 2. 시트 (겹쳐 띄우는 창)

- 시트 프레임 = 375×812 전체 화면. 바탕에 검정 투명 배경(딤)이 프레임 채우기로 들어 있고, 그 위 "Dim (닫기)" 레이어를 누르면 닫힘. 흰 "Bottom Sheet"는 화면 아래에 붙음.
- 피그마 전환은 시트 전체가 **페이드**로 나타남(아래에서 밀려 올라오지 않음). 개발에서 올라오는 움직임을 쓸지는 UI팀 질문 목록에.

| 시트 | 섹션 | 딤 | 흰 시트 높이 (위치 y) | 닫는 곳 | 여는 곳 | 움직임 |
|---|---|---|---|---|---|---|
| 시트 · 동의 내용 · 국세청 | B. 연말정산 | #000000 45% | 402 (y 410) | Dim (닫기), Close, Button 확인 | B1 정보 제공 동의 › Icon/Chevron Right<br>P3 B1 정보 제공 동의 › Icon/Chevron Right<br>상황 · 연말정산 · iM 카드 없음 — 동의 › Icon/Chevron Right<br>P1 B1 정보 제공 동의 › Icon/Chevron Right | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 동의 내용 · 행정안전부 | B. 연말정산 | #000000 45% | 402 (y 410) | Dim (닫기), Close, Button 확인 | B1 정보 제공 동의 › Icon/Chevron Right<br>P3 B1 정보 제공 동의 › Icon/Chevron Right<br>상황 · 연말정산 · iM 카드 없음 — 동의 › Icon/Chevron Right<br>P1 B1 정보 제공 동의 › Icon/Chevron Right | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 결제 금액 선택 | B. 연말정산 | #000000 45% | 368 (y 444) | Dim (닫기), Close, Amount 300,000원, Amount 600,000원, Amount 900,000원 | B4 남은 12월 결제 › Textinput/Select Box | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 혜택 영역별 한도 | C. 카드 실적 | #000000 45% | 442 (y 370) | Dim (닫기), Close, Button 닫기 | C2 카드 실적 상세 › List/Cell<br>C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 › List/Cell | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 트래블 카드 혜택 | A. 카드 추천 | #000000 45% | 431 (y 381) | Dim (닫기), Close, Button 닫기 | A2 내 소비에 맞는 카드 › Recommend Card<br>A2 내 소비에 맞는 카드 › Frame<br>P2 A2 내 소비에 맞는 카드 › Recommend Card<br>P2 A2 내 소비에 맞는 카드 › Frame<br>A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) › Recommend Card<br>A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) › Frame<br>외 4곳 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 혜택 자세히 보기 | A. 카드 추천 | #000000 45% | 636 (y 176) | Dim (닫기), Close, Button 닫기 | A3 추천 카드 상세 › List/Cell<br>A3 추천 카드 상세 › Chip 온라인쇼핑<br>A3 추천 카드 상세 › Chip 편의점<br>A3 추천 카드 상세 › Tile 온라인쇼핑<br>A3 추천 카드 상세 › Tile 편의점<br>A3 추천 카드 상세 › Tile 배달앱<br>외 2곳 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 예상 혜택 계산 | A. 카드 추천 | #000000 45% | 598 (y 214) | Dim (닫기), Close, Button 닫기 | A3 추천 카드 상세 › 추가 · 계산 근거 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드 신청 확인 | A. 카드 추천 | #000000 45% | 434 (y 378) | Dim (닫기), Close, Button 취소 | A3 추천 카드 상세 › Button/Bottom CTA | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 기존 화면 | H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 | #000000 45% | 214 (y 598) | Dim (닫기), Close, Button 닫기 | H0 iM뱅크 홈 › 알림<br>H0 iM뱅크 홈 › Account<br>H0 iM뱅크 홈 › Button 거래내역<br>H0 iM뱅크 홈 › Icon/Settings<br>H0 iM뱅크 홈 › Tile 전체계좌조회하기<br>H0 iM뱅크 홈 › Tile 거래내역조회하기<br>외 119곳 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 기준금액 안내 | B. 연말정산 | #000000 45% | 436 (y 376) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › Icon/Info<br>B2 연말정산 · 기준금액 전 (기존 개선) › Icon/Info<br>상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 › Icon/Info<br>상황 · 연말정산 · 공제 한도 다 채움 › Icon/Info | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 분류 못한 결제 | B. 연말정산 | #000000 45% | 496 (y 316) | Dim (닫기), Close, Chip 신용카드, Chip 체크카드, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › Frame<br>상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 › Frame<br>상황 · 연말정산 · 공제 한도 다 채움 › Frame | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 다른 카드사 카드 더하기 | B. 연말정산 | #000000 45% | 509 (y 303) | Dim (닫기), Close, Button 나중에 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › Frame<br>B2 연말정산 · 기준금액 전 (기존 개선) › Frame<br>상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 › Frame<br>상황 · 연말정산 · 공제 한도 다 채움 › Frame | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 개인형 IRP 공제 | B. 연말정산 | #000000 45% | 413 (y 399) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › Row 개인형 IRP<br>B2 연말정산 · 기준금액 전 (기존 개선) › Row 개인형 IRP<br>상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 › Row 개인형 IRP<br>상황 · 연말정산 · 공제 한도 다 채움 › Row 개인형 IRP | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 주택청약종합저축 공제 | B. 연말정산 | #000000 45% | 413 (y 399) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › Row 주택청약종합저축<br>B2 연말정산 · 기준금액 전 (기존 개선) › Row 주택청약종합저축<br>상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 › Row 주택청약종합저축<br>상황 · 연말정산 · 공제 한도 다 채움 › Row 주택청약종합저축 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 안내사항 | B. 연말정산 | #000000 45% | 377 (y 435) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) › 안내사항<br>B2 연말정산 · 기준금액 전 (기존 개선) › 안내사항<br>상황 · 연말정산 · 공제 한도 다 채움 › 안내사항 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 실적에서 빠진 결제 | C. 카드 실적 | #000000 45% | 454 (y 358) | Dim (닫기), Close, Button 닫기 | C2 카드 실적 상세 › 빠짐 행<br>C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 › 빠짐 행 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 실적에서 빠진 결제 · 트래블 | C. 카드 실적 | #000000 45% | 379 (y 433) | Dim (닫기), Close, Button 닫기 | C2-T 카드 실적 상세 · 트래블 (실적 채움) › 빠짐 행 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 실적에서 빠진 결제 · 트래블 (P2) | C. 카드 실적 | #000000 45% | 379 (y 433) | Dim (닫기), Close, Button 닫기 | 상황 · 트래블 카드를 가진 경우 — 실적 상세 › 빠짐 행 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| P2 시트 · 다른 카드사 소비 불러오기 | P. 페르소나별 프로토타입 — 3명 | #000000 45% | 399 (y 413) | Dim (닫기), Close, Button 나중에 | P2 홈 · 이소비 (iM 카드 없음) › Entry 카드 실적<br>X5 전체메뉴 (이소비) › Item 실적충족현황<br>X6 검색 (이소비) › Recent 카드 실적<br>X6 검색 (이소비) › Tag #카드실적 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드사 연결 완료 | B. 연말정산 | #000000 45% | 303 (y 509) | Dim (닫기), Close, Button 확인 | 시트 · 다른 카드사 카드 더하기 › Button 연결하기 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드 신청 완료 | A. 카드 추천 | #000000 45% | 324 (y 488) | Dim (닫기), Close, Button 확인 | 시트 · 카드 신청 확인 › Button 신청하기 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 실적에서 빠진 결제 · A체크 | C. 카드 실적 | #000000 45% | 379 (y 433) | Dim (닫기), Close, Button 닫기 | C2-A 카드 실적 상세 · A체크 (실적 채움) › 빠짐 행 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 시연 고객 고르기 | P. 페르소나별 프로토타입 — 3명 | #000000 45% | 436 (y 376) | Dim (닫기), Close, Button 닫기 | P1 홈 · iM뱅크 홈 › Chip 시연 고객<br>P2 홈 · 이소비 (iM 카드 없음) › Chip 시연 고객<br>P3 홈 · 박연말 › Chip 시연 고객<br>H0 iM뱅크 홈 › Chip 시연 고객<br>0 시트 · 카드 연결하기 › Button 연결하기 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 0 시트 · 카드 연결하기 | P. 페르소나별 프로토타입 — 3명 | #000000 45% | 399 (y 413) | Dim (닫기), Close, Button 나중에 | 0 시작 · 서비스 소개 › Button 시작하기 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 결제 전 비교 계산 근거 | C. 카드 실적 | #000000 45% | 413 (y 399) | Dim (닫기), Close, Button 닫기 | C3 결제 전 카드 비교 (가정값 결과 먼저) › Why | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드 신청 확인 · 트래블 | X. 기존 iM뱅크 화면 (연결용) | #000000 45% | 434 (y 378) | Dim (닫기), Close, Button 취소 | X1 카드 상세 · iM 트래블 카드 › Button 카드 신청 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드 신청 확인 · ZENITH | X. 기존 iM뱅크 화면 (연결용) | #000000 45% | 434 (y 378) | Dim (닫기), Close, Button 취소 | X2 카드 상세 · iM ZENITH 카드 › Button 카드 신청 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 新사업자우대통장 | B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 | #000000 45% | 379 (y 433) | Dim (닫기), Close, Button 취소, Button 신청하기 | B1-1e 사업자 맞춤 상품 › Product 통장 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 사업자 대출 | B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 | #000000 45% | 434 (y 378) | Dim (닫기), Close, Button 취소, Button 신청하기 | B1-1e 사업자 맞춤 상품 › Product 대출 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 카드 신청 확인 · 소호 | B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 | #000000 45% | 434 (y 378) | Dim (닫기), Close, Button 취소 | X7 카드 상세 · iM BIZ 소호(SOHO)카드 › Button 카드 신청 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |

## 3. 자동으로 넘어가는 것

| 어디 | 몇 초 뒤 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=3 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=1 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| A1 AI 소비 분석 중 | 3.5초 | 화면 이동 | A2 내 소비에 맞는 카드 | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| A1 AI 소비 분석 중 | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| A1 로딩 · 프로토타입 재생용 | 3.5초 | 화면 이동 | A2 내 소비에 맞는 카드 | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| A1 로딩 · 프로토타입 재생용 | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical L, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical L, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical L, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical L, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical L, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical L, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical L, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical L, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=Travel, Layout=Vertical L, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=Travel, Layout=Vertical L, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=Travel, Layout=Vertical L, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=Travel, Layout=Vertical L, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| B1-3 연말정산 AI 분석 중 | 3.5초 | 화면 이동 | B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| B1-3 연말정산 AI 분석 중 | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전) | 3.5초 | 화면 이동 | B2 연말정산 · 기준금액 전 (기존 개선) | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전) | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| P2 A1 AI 소비 분석 중 | 3.5초 | 화면 이동 | P2 A2 내 소비에 맞는 카드 | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| P2 A1 AI 소비 분석 중 | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |
| 상황 · 연말정산 · iM 카드 없음 — AI 분석 | 3.5초 | 화면 이동 | 상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 | 페이드(겹쳐 사라지며 나타남) 0.3초 OUT_CUBIC |
| 상황 · 연말정산 · iM 카드 없음 — AI 분석 | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 LINEAR |

- 0.01초 뒤 = "바로 이어서". 변형끼리 0.01초 자동 연결이 고리를 이루면 무한 반복(로딩 애니메이션).
- 카드 뒤집기 = 누르면 "Flip to …" 중간 모양(카드 폭이 가운데로 2pt까지 줄어듦)으로 0.15초(EASE_IN), 이어서 0.01초 뒤 반대 면이 다시 넓어지며 0.18초(OUT_CUBIC). 두 단계 합 약 0.34초 = 3D 회전이 아니라 가로로 접혔다 펴지는 2D 뒤집기.

## 4. 누르면 모양만 바뀌는 부품 (화면은 그대로)

- **Card/Flip Card**
  - Card=A Check, Layout=Horizontal, Side=Front → Card=A Check, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=A Check, Layout=Horizontal, Side=Back → Card=A Check, Layout=Horizontal, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Horizontal, Side=Front → Card=K-Pass, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Horizontal, Side=Back → Card=K-Pass, Layout=Horizontal, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=A Check, Layout=Vertical, Side=Front → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=A Check, Layout=Vertical, Side=Back → Card=A Check, Layout=Vertical, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Vertical, Side=Front → Card=K-Pass, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Vertical, Side=Back → Card=K-Pass, Layout=Vertical, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=A Check, Layout=Vertical L, Side=Front → Card=A Check, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=A Check, Layout=Vertical L, Side=Back → Card=A Check, Layout=Vertical L, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Vertical L, Side=Front → Card=K-Pass, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=K-Pass, Layout=Vertical L, Side=Back → Card=K-Pass, Layout=Vertical L, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=Travel, Layout=Vertical L, Side=Front → Card=Travel, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card=Travel, Layout=Vertical L, Side=Back → Card=Travel, Layout=Vertical L, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1 내 카드 실적 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1 내 카드 실적 · 카드 뒷면 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical L, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=K-Pass, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-a 내 카드 실적 · 가로 카드 (시안 1) › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-b 내 카드 실적 · 세로 카드 (시안 2) › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Horizontal, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-T 내 카드 실적 · A체크카드로 넘김 › Card/Flip Card**
  - Card/Flip Card → Card=A Check, Layout=Vertical L, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.4초 OUT_CUBIC)

## 5. 프로토타입 시작점과 이어지는 화면

- 피그마 "플로우 시작점" 순서. 누르기로 갈 수 있는 화면을 가까운 순서로 (시트는 [시트], 홈·뒤로 공통 버튼은 뺌).

### 0 서비스 시작 · 카드 연결

- 시작 화면: **0 시작 · 서비스 소개**
- 1단계: [시트] 0 시트 · 카드 연결하기 ← 0 시작 · 서비스 소개의 "Button 시작하기"

### 페르소나 1 · 김실적 (카드 실적)

- 시작 화면: **P1 시작 · 김실적 (카드 실적)**
- 1단계: P1 홈 · iM뱅크 홈 ← P1 시작 · 김실적 (카드 실적)의 "Button 시작하기"
- 2단계: [시트] 시트 · 기존 화면 ← P1 홈 · iM뱅크 홈의 "알림" · C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · C2 카드 실적 상세 ← P1 홈 · iM뱅크 홈의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← P1 홈 · iM뱅크 홈의 "Row iM A 체크카드" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객"
- 3단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 4단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 5단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 6단계: A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"

### 페르소나 2 · 이소비 (카드 추천)

- 시작 화면: **P2 시작 · 이소비 (카드 추천)**
- 1단계: P2 홈 · 이소비 (iM 카드 없음) ← P2 시작 · 이소비 (카드 추천)의 "Button 시작하기"
- 2단계: [시트] 시트 · 기존 화면 ← P2 홈 · 이소비 (iM 카드 없음)의 "알림" · [시트] P2 시트 · 다른 카드사 소비 불러오기 ← P2 홈 · 이소비 (iM 카드 없음)의 "Entry 카드 실적" · C2 카드 실적 상세 ← P2 홈 · 이소비 (iM 카드 없음)의 "Row" · 상황 · 연말정산 · iM 카드 없음 — 동의 ← P2 홈 · 이소비 (iM 카드 없음)의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P2 홈 · 이소비 (iM 카드 없음)의 "Chip 시연 고객"
- 3단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 동의 내용 · 국세청 ← 상황 · 연말정산 · iM 카드 없음 — 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← 상황 · 연말정산 · iM 카드 없음 — 동의의 "Icon/Chevron Right"
- 4단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정"
- 5단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 6단계: C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← P1 홈 · iM뱅크 홈의 "Row iM A 체크카드" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"

### 페르소나 3 · 박연말 (연말정산)

- 시작 화면: **P3 시작 · 박연말 (연말정산)**
- 1단계: P3 홈 · 박연말 ← P3 시작 · 박연말 (연말정산)의 "Button 시작하기"
- 2단계: [시트] 시트 · 기존 화면 ← P3 홈 · 박연말의 "알림" · P3 B1 정보 제공 동의 ← P3 홈 · 박연말의 "Entry 연말정산 상태" · [시트] 시트 · 시연 고객 고르기 ← P3 홈 · 박연말의 "Chip 시연 고객"
- 3단계: [시트] 시트 · 동의 내용 · 국세청 ← P3 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P3 B1 정보 제공 동의의 "Icon/Chevron Right"

### 1 iM뱅크 홈에서 시작

- 시작 화면: **H0 iM뱅크 홈**
- 1단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · [시트] 시트 · 기존 화면 ← H0 iM뱅크 홈의 "알림" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산" · C2 카드 실적 상세 ← H0 iM뱅크 홈의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← H0 iM뱅크 홈의 "Row iM A 체크카드" · [시트] 시트 · 시연 고객 고르기 ← H0 iM뱅크 홈의 "Chip 시연 고객"
- 2단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 3단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"

### 연말정산 처음부터 (동의 → AI 분석)

- 시작 화면: **B1 정보 제공 동의**
- 1단계: [시트] 시트 · 동의 내용 · 국세청 ← B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← B1 정보 제공 동의의 "Icon/Chevron Right"

### A1 로딩 애니메이션

- 시작 화면: **A1 로딩 · 프로토타입 재생용**
- 1단계: A2 내 소비에 맞는 카드 ← A1 로딩 · 프로토타입 재생용의 "A1 로딩 · 프로토타입 재생용" (자동)
- 2단계: [시트] 시트 · 트래블 카드 혜택 ← A2 내 소비에 맞는 카드의 "Recommend Card" · A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 3단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 4단계: C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · C2 카드 실적 상세 ← P1 홈 · iM뱅크 홈의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← P1 홈 · iM뱅크 홈의 "Row iM A 체크카드" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 5단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 6단계: C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"

### 4 내 카드 실적

- 시작 화면: **C1 내 카드 실적**
- 1단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · C2 카드 실적 상세 ← C1 내 카드 실적의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← C1 내 카드 실적의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 3단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 6단계: [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right"

### 4 내 카드 실적

- 시작 화면: **C1-T 내 카드 실적 · A체크카드로 넘김**
- 1단계: C1 내 카드 실적 ← C1-T 내 카드 실적 · A체크카드로 넘김의 "Carousel (옆으로 넘기기)" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← C1-T 내 카드 실적 · A체크카드로 넘김의 "Row iM A 체크카드"
- 2단계: C2 카드 실적 상세 ← C1 내 카드 실적의 "Row iM K-패스 카드" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 3단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 4단계: C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 6단계: [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right"

### 2 연말정산 · 기준금액 전

- 시작 화면: **B2 연말정산 · 기준금액 전 (기존 개선)**
- 1단계: [시트] 시트 · 기준금액 안내 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Icon/Info" · B1-1 소득 유형 확인 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Chip 근로소득" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Banner 신용카드 혜택" · [시트] 시트 · 다른 카드사 카드 더하기 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Frame" · [시트] 시트 · 개인형 IRP 공제 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Row 개인형 IRP" · [시트] 시트 · 주택청약종합저축 공제 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Row 주택청약종합저축" · [시트] 시트 · 안내사항 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "안내사항" · C2 카드 실적 상세 ← B2 연말정산 · 기준금액 전 (기존 개선)의 "Frame"
- 2단계: B1-1b 사업소득 · 5월 안내 ← B1-1 소득 유형 확인의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-1 소득 유형 확인의 "Option 근로 + 사업소득" · [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row"
- 3단계: B1-1c 사업 일정 알림 설정 ← B1-1b 사업소득 · 5월 안내의 "Choice 알림" · B1-1e 사업자 맞춤 상품 ← B1-1b 사업소득 · 5월 안내의 "Choice 상품" · [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정"
- 4단계: X7 카드 상세 · iM BIZ 소호(SOHO)카드 ← B1-1e 사업자 맞춤 상품의 "Product 카드" · [시트] 시트 · 新사업자우대통장 ← B1-1e 사업자 맞춤 상품의 "Product 통장" · [시트] 시트 · 사업자 대출 ← B1-1e 사업자 맞춤 상품의 "Product 대출" · C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← P1 홈 · iM뱅크 홈의 "Row iM A 체크카드" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 5단계: [시트] 시트 · 카드 신청 확인 · 소호 ← X7 카드 상세 · iM BIZ 소호(SOHO)카드의 "Button 카드 신청" · C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 6단계: [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"

### 3 연말정산 · 기준금액 넘은 뒤

- 시작 화면: **B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)**
- 1단계: [시트] 시트 · 기준금액 안내 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Icon/Info" · B1-1 소득 유형 확인 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Chip 근로소득" · B4 남은 12월 결제 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "추가 · 남은 12월 배너" · [시트] 시트 · 분류 못한 결제 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Frame" · [시트] 시트 · 다른 카드사 카드 더하기 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Frame" · [시트] 시트 · 개인형 IRP 공제 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Row 개인형 IRP" · [시트] 시트 · 주택청약종합저축 공제 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "Row 주택청약종합저축" · [시트] 시트 · 안내사항 ← B3 연말정산 · 기준금액 넘은 뒤 (기존 개선)의 "안내사항"
- 2단계: B1-1b 사업소득 · 5월 안내 ← B1-1 소득 유형 확인의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-1 소득 유형 확인의 "Option 근로 + 사업소득" · [시트] 시트 · 결제 금액 선택 ← B4 남은 12월 결제의 "Textinput/Select Box"
- 3단계: B1-1c 사업 일정 알림 설정 ← B1-1b 사업소득 · 5월 안내의 "Choice 알림" · B1-1e 사업자 맞춤 상품 ← B1-1b 사업소득 · 5월 안내의 "Choice 상품"
- 4단계: X7 카드 상세 · iM BIZ 소호(SOHO)카드 ← B1-1e 사업자 맞춤 상품의 "Product 카드" · [시트] 시트 · 新사업자우대통장 ← B1-1e 사업자 맞춤 상품의 "Product 통장" · [시트] 시트 · 사업자 대출 ← B1-1e 사업자 맞춤 상품의 "Product 대출"
- 5단계: X3 상품설명서 ← X7 카드 상세 · iM BIZ 소호(SOHO)카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · 소호 ← X7 카드 상세 · iM BIZ 소호(SOHO)카드의 "Button 카드 신청"

### 3 연말정산 · 기준금액 넘은 뒤

- 시작 화면: **상황 · 연말정산 · 공제 한도 다 채움**
- 1단계: [시트] 시트 · 기준금액 안내 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Icon/Info" · B1-1 소득 유형 확인 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Chip 근로소득" · B4 남은 12월 결제 ← 상황 · 연말정산 · 공제 한도 다 채움의 "추가 · 남은 12월 배너" · [시트] 시트 · 분류 못한 결제 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Frame" · [시트] 시트 · 다른 카드사 카드 더하기 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Frame" · [시트] 시트 · 개인형 IRP 공제 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Row 개인형 IRP" · [시트] 시트 · 주택청약종합저축 공제 ← 상황 · 연말정산 · 공제 한도 다 채움의 "Row 주택청약종합저축" · [시트] 시트 · 안내사항 ← 상황 · 연말정산 · 공제 한도 다 채움의 "안내사항"
- 2단계: B1-1b 사업소득 · 5월 안내 ← B1-1 소득 유형 확인의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-1 소득 유형 확인의 "Option 근로 + 사업소득" · [시트] 시트 · 결제 금액 선택 ← B4 남은 12월 결제의 "Textinput/Select Box"
- 3단계: B1-1c 사업 일정 알림 설정 ← B1-1b 사업소득 · 5월 안내의 "Choice 알림" · B1-1e 사업자 맞춤 상품 ← B1-1b 사업소득 · 5월 안내의 "Choice 상품"
- 4단계: X7 카드 상세 · iM BIZ 소호(SOHO)카드 ← B1-1e 사업자 맞춤 상품의 "Product 카드" · [시트] 시트 · 新사업자우대통장 ← B1-1e 사업자 맞춤 상품의 "Product 통장" · [시트] 시트 · 사업자 대출 ← B1-1e 사업자 맞춤 상품의 "Product 대출"
- 5단계: X3 상품설명서 ← X7 카드 상세 · iM BIZ 소호(SOHO)카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · 소호 ← X7 카드 상세 · iM BIZ 소호(SOHO)카드의 "Button 카드 신청"

### C1 시안 1 · 가로 카드

- 시작 화면: **C1-a 내 카드 실적 · 가로 카드 (시안 1)**
- 1단계: C2 카드 실적 상세 ← C1-a 내 카드 실적 · 가로 카드 (시안 1)의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← C1-a 내 카드 실적 · 가로 카드 (시안 1)의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 3단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 6단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right"

### C1 시안 2 · 세로 카드

- 시작 화면: **C1-b 내 카드 실적 · 세로 카드 (시안 2)**
- 1단계: C2 카드 실적 상세 ← C1-b 내 카드 실적 · 세로 카드 (시안 2)의 "Row iM K-패스 카드" · C2-A 카드 실적 상세 · A체크 (실적 채움) ← C1-b 내 카드 실적 · 세로 카드 (시안 2)의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 · A체크 ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "빠짐 행" · C3 결제 전 카드 비교 (가정값 결과 먼저) ← C2-A 카드 실적 상세 · A체크 (실적 채움)의 "Link Row"
- 3단계: [시트] 시트 · 트래블 카드 혜택 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · A3 추천 카드 상세 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "Recommend Card" · H2 카드 상품몰 ← A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)의 "More Cards" · C4 결제 내역 · 제외 ← C4 결제 내역 · 인정의 "Tab 제외" · (보류) C4 결제 내역 · 가정 ← C4 결제 내역 · 인정의 "Tab 가정" · [시트] 시트 · 결제 전 비교 계산 근거 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Why" · C3-S 결제 전 카드 비교 · 조건 바꾸기 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Link 조건 바꾸기" · C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 ← C3 결제 전 카드 비교 (가정값 결과 먼저)의 "Button K-패스로 결제하기"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · P1 홈 · iM뱅크 홈 ← H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 ← H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 ← H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: C1 내 카드 실적 ← P1 홈 · iM뱅크 홈의 "Entry 카드 실적" · P1 B1 정보 제공 동의 ← P1 홈 · iM뱅크 홈의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P1 홈 · iM뱅크 홈의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · X3 상품설명서 ← X2 카드 상세 · iM ZENITH 카드의 "Doc 상품설명서" · [시트] 시트 · 카드 신청 확인 · ZENITH ← X2 카드 상세 · iM ZENITH 카드의 "Button 카드 신청" · [시트] 시트 · 카드 신청 확인 · 트래블 ← X1 카드 상세 · iM 트래블 카드의 "Button 카드 신청"
- 6단계: C1-T 내 카드 실적 · A체크카드로 넘김 ← C1 내 카드 실적의 "Carousel (옆으로 넘기기)" · [시트] 시트 · 동의 내용 · 국세청 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← P1 B1 정보 제공 동의의 "Icon/Chevron Right"

### Flow 1

- 시작 화면: **시트 · 다른 카드사 카드 더하기**

### Flow 1

- 시작 화면: **P2 시트 · 다른 카드사 소비 불러오기**
- 1단계: P2 A1 AI 소비 분석 중 ← P2 시트 · 다른 카드사 소비 불러오기의 "Button 불러오고 분석하기"
- 2단계: P2 A2 내 소비에 맞는 카드 ← P2 A1 AI 소비 분석 중의 "P2 A1 AI 소비 분석 중" (자동)
- 3단계: [시트] 시트 · 트래블 카드 혜택 ← P2 A2 내 소비에 맞는 카드의 "Recommend Card" · A3 추천 카드 상세 ← P2 A2 내 소비에 맞는 카드의 "Recommend Card" · P2 H2 카드 상품몰 ← P2 A2 내 소비에 맞는 카드의 "More Cards"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · [시트] 시트 · 카드 신청 확인 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← P2 H2 카드 상품몰의 "Icon/Chevron Down" · P2 홈 · 이소비 (iM 카드 없음) ← P2 H2 카드 상품몰의 "Home" · A1 AI 소비 분석 중 ← P2 H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기" · X2 카드 상세 · iM ZENITH 카드 (이소비) ← P2 H2 카드 상품몰의 "Card Row ZENITH 카드" · X1 카드 상세 · iM 트래블 카드 (이소비) ← P2 H2 카드 상품몰의 "Card Row iM 트래블 카드"
- 5단계: C2 카드 실적 상세 ← P2 홈 · 이소비 (iM 카드 없음)의 "Row" · 상황 · 연말정산 · iM 카드 없음 — 동의 ← P2 홈 · 이소비 (iM 카드 없음)의 "Banner 연말정산" · [시트] 시트 · 시연 고객 고르기 ← P2 홈 · 이소비 (iM 카드 없음)의 "Chip 시연 고객" · A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동)
- 6단계: [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "빠짐 행" · C4 결제 내역 · 인정 ← C2 카드 실적 상세의 "Link Row" · [시트] 시트 · 동의 내용 · 국세청 ← 상황 · 연말정산 · iM 카드 없음 — 동의의 "Icon/Chevron Right" · [시트] 시트 · 동의 내용 · 행정안전부 ← 상황 · 연말정산 · iM 카드 없음 — 동의의 "Icon/Chevron Right" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"

### Flow 1

- 시작 화면: **0 시트 · 카드 연결하기**

### Flow 2

- 시작 화면: **시트 · 카드 신청 확인**

### Flow 2

- 시작 화면: **시트 · 카드 신청 확인 · 트래블**

### Flow 2

- 시작 화면: **시트 · 카드 신청 확인 · ZENITH**

### Flow 2

- 시작 화면: **시트 · 카드 신청 확인 · 소호**

### Flow 2

- 시작 화면: **시트 · 新사업자우대통장**

### Flow 2

- 시작 화면: **시트 · 사업자 대출**

## 6. 스크롤

- 피그마 화면 높이가 812보다 크면 세로 스크롤 화면 (첫 화면 = 위 812).
- 피그마에 "스크롤해도 고정" 설정은 없음 → 아래 버튼(Bottom CTA)·상단 바가 스크롤 때 고정인지는 지금 앱 방식을 따르고 UI팀에 확인.

| 화면 | 높이 | 스크롤 길이 |
|---|---|---|
| B1 정보 제공 동의 | 824 | 12 |
| B2 연말정산 · 기준금액 전 (기존 개선) | 1598 | 786 |
| B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) | 1928 | 1116 |
| B4 남은 12월 결제 | 957 | 145 |
| B1-3 연말정산 AI 분석 중 | 826 | 14 |
| B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전) | 826 | 14 |
| C2 카드 실적 상세 | 1037 | 225 |
| C1-a 내 카드 실적 · 가로 카드 (시안 1) | 992 | 180 |
| C1-b 내 카드 실적 · 세로 카드 (시안 2) | 875 | 63 |
| C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면 | 992 | 180 |
| C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면 | 875 | 63 |
| C2-T 카드 실적 상세 · 트래블 (실적 채움) | 1037 | 225 |
| C2-A 카드 실적 상세 · A체크 (실적 채움) | 1037 | 225 |
| C3-S 결제 전 카드 비교 · 조건 바꾸기 | 994 | 182 |
| C2-M 카드 실적 상세 · K-패스로 옮긴 뒤 | 1037 | 225 |
| C4 결제 내역 · 인정 | 828 | 16 |
| A1 로딩 · 프로토타입 재생용 | 826 | 14 |
| A1 AI 소비 분석 중 | 826 | 14 |
| A2 내 소비에 맞는 카드 | 1270 | 458 |
| A3 추천 카드 상세 | 1200 | 388 |
| A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) | 984 | 172 |
| A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저) | 1270 | 458 |
| H0 iM뱅크 홈 | 1936 | 1124 |
| H2 카드 상품몰 | 927 | 115 |
| P3 홈 · 박연말 | 1857 | 1045 |
| P3 B1 정보 제공 동의 | 824 | 12 |
| 상황 · 트래블 카드를 가진 경우 — 실적 상세 | 1037 | 225 |
| P2 홈 · 이소비 (iM 카드 없음) | 1823 | 1011 |
| 상황 · 연말정산 · iM 카드 없음 — 동의 | 824 | 12 |
| P2 A1 AI 소비 분석 중 | 826 | 14 |
| P2 A2 내 소비에 맞는 카드 | 1270 | 458 |
| P1 홈 · iM뱅크 홈 | 1936 | 1124 |
| P1 B1 정보 제공 동의 | 824 | 12 |
| 상황 · 연말정산 · iM 카드 없음 — AI 분석 | 826 | 14 |
| 상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 | 1910 | 1098 |
| 상황 · iM 카드 없음 — 남은 12월 비교 | 957 | 145 |
| 상황 · iM 카드 없음 — 맞는 카드 (체크 먼저) | 1270 | 458 |
| 상황 · 홈 · iM 카드를 막 받음 (실적 0원) | 1857 | 1045 |
| P2 H2 카드 상품몰 | 927 | 115 |
| P3 H2 카드 상품몰 | 927 | 115 |
| 상황 · 연말정산 · 공제 한도 다 채움 | 1701 | 889 |
| X1 카드 상세 · iM 트래블 카드 | 1427 | 615 |
| X2 카드 상세 · iM ZENITH 카드 | 1011 | 199 |
| X1 카드 상세 · iM 트래블 카드 (이소비) | 1427 | 615 |
| X2 카드 상세 · iM ZENITH 카드 (이소비) | 1011 | 199 |
| X1 카드 상세 · iM 트래블 카드 (박연말) | 1427 | 615 |
| X2 카드 상세 · iM ZENITH 카드 (박연말) | 1011 | 199 |
| X4 카드 이용내역 조회 | 969 | 157 |
| X5 전체메뉴 (김실적) | 1175 | 363 |
| X5 전체메뉴 (이소비) | 1175 | 363 |
| X5 전체메뉴 (박연말) | 1175 | 363 |
| X7 카드 상세 · iM BIZ 소호(SOHO)카드 | 1427 | 615 |

옆으로 넘기는 영역:

- C1-b 내 카드 실적 · 세로 카드 (시안 2) › Carousel (옆으로 넘기기) — 가로 스크롤, 보이는 폭 375 · 안쪽 내용 폭 476
- C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면 › Carousel (옆으로 넘기기) — 가로 스크롤, 보이는 폭 375 · 안쪽 내용 폭 476

## 7. 스마트 애니메이트 화면 이동에서 움직이는 레이어

- 스마트 애니메이트는 두 화면에서 **이름(경로)이 같은 레이어**를 이어서 움직이고, 없는 것은 페이드로 나타나거나 사라짐.
- 홈 버튼 이동은 뺌. 위치·크기가 2pt 넘게 바뀐 레이어만 적음 (상태바·홈 인디케이터 제외).

- **A2 내 소비에 맞는 카드 → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-158)
  - Content/Frame (이동 0,645 · 크기 +0,-45)
- **A2 내 소비에 맞는 카드 → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 3 (맨 위 블록 기준)
- **H0 iM뱅크 홈 → C1 내 카드 실적**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 1 (맨 위 블록 기준)
- **H0 iM뱅크 홈 → B1 정보 제공 동의**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **H1 상품 탭 → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 4 · 새로 나타남 3 (맨 위 블록 기준)
- **H2 카드 상품몰 → A3 추천 카드 상세**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 1 (맨 위 블록 기준)
- **H2 카드 상품몰 → A1 AI 소비 분석 중**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 2 (맨 위 블록 기준)
- **B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) → B1-1 소득 유형 확인**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 2 (맨 위 블록 기준)
- **B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) → B4 남은 12월 결제**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 1 (맨 위 블록 기준)
- **B2 연말정산 · 기준금액 전 (기존 개선) → B1-1 소득 유형 확인**: 그대로 1 · 움직임 0 · 사라짐 10 · 새로 나타남 2 (맨 위 블록 기준)
- **B1-1 소득 유형 확인 → B1-1b 사업소득 · 5월 안내**: 그대로 3 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (이동 -1,-1 · 크기 +2,+11)
  - Spacer (이동 -1,10 · 크기 +2,+10)
  - Button/Bottom CTA (이동 -1,20 · 크기 +2,+0)
- **B1-1 소득 유형 확인 → B1-1a 근로 + 사업소득 선택**: 그대로 11 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (이동 -1,-1 · 크기 +2,+154)
  - Content/Frame/Option 근로소득자/Frame (이동 -1,-1 · 크기 +3,+0)
  - Spacer (이동 -1,153 · 크기 +2,-133)
  - Button/Bottom CTA (이동 -1,20 · 크기 +2,+0)
- **B1-1a 근로 + 사업소득 선택 → B1-1 소득 유형 확인**: 그대로 11 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (이동 1,1 · 크기 -2,-154)
  - Content/Frame/Option 근로소득자/Frame (이동 2,2 · 크기 -3,+0)
  - Spacer (이동 1,-153 · 크기 -2,+133)
  - Button/Bottom CTA (이동 1,-20 · 크기 -2,+0)
- **B1-1a 근로 + 사업소득 선택 → B1-1b 사업소득 · 5월 안내**: 그대로 4 · 움직임 5 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-143)
  - Content/Frame/Choice 알림 (이동 0,-359 · 크기 +0,+31)
  - Content/Frame/Choice 알림/Frame (이동 0,-343)
  - Content/Frame/Choice 알림/Icon/Chevron Right (이동 0,-343)
  - Spacer (이동 0,-143 · 크기 +0,+143)
- **B1-1b 사업소득 · 5월 안내 → B1-1c 사업 일정 알림 설정**: 그대로 4 · 움직임 5 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+34)
  - Content/Frame/Content/Analysis Headline/Line 1 (크기 +5,+0)
  - Content/Frame/Content/Analysis Headline/Line 2 (크기 +35,+0)
  - Content/Frame/Content/Analysis Headline/Caption (크기 -116,+0)
  - Spacer (이동 0,34 · 크기 +0,-34)
- **B1-1b 사업소득 · 5월 안내 → B1-1e 사업자 맞춤 상품**: 그대로 5 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-6)
  - Content/Frame/Content/Analysis Headline/Line 2 (크기 +13,+0)
  - Content/Frame/Content/Analysis Headline/Caption (크기 -54,+0)
  - Spacer (이동 0,-6 · 크기 +0,+6)
- **B1-1b 사업소득 · 5월 안내 → B1-1a 근로 + 사업소득 선택**: 그대로 4 · 움직임 5 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+143)
  - Content/Frame/Choice 알림 (이동 0,359 · 크기 +0,-31)
  - Content/Frame/Choice 알림/Frame (이동 0,344)
  - Content/Frame/Choice 알림/Icon/Chevron Right (이동 0,344)
  - Spacer (이동 0,143 · 크기 +0,-143)
- **B1-2 직접 입력 → B1-1b 사업소득 · 5월 안내**: 그대로 1 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-134)
  - Content/Frame (크기 +0,-8)
  - Spacer (이동 0,-134 · 크기 +0,+92)
  - Button/Bottom CTA (이동 0,-42)
- **B1-2 직접 입력 → B1-1a 근로 + 사업소득 선택**: 그대로 1 · 움직임 13 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+9)
  - Content/Frame (크기 +0,-8)
  - Content/Frame/Option 근로소득자 (이동 0,-8 · 크기 +0,-1)
  - Content/Frame/Option 근로소득자/Frame (이동 0,-8 · 크기 +1,+0)
  - Content/Frame/Option 근로소득자/Radio (이동 1,-8)
  - Content/Frame/Option 사업소득자 (이동 0,-9)
  - Content/Frame/Option 사업소득자/Frame (이동 0,-9)
  - Content/Frame/Option 사업소득자/Radio (이동 0,-9)
  - 외 5개
- **C1 내 카드 실적 → C1-T 내 카드 실적 · A체크카드로 넘김**: 그대로 11 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM K-패스 카드 (이동 -257,47 · 크기 -60,-95)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM A 체크카드 (이동 -317,-47 · 크기 +60,+95)
  - Content/Carousel Wrap/Page Dots/dot 1 (크기 -10,+0)
  - Content/Carousel Wrap/Page Dots/dot 2 (이동 -10,0 · 크기 +10,+0)
- **C1 내 카드 실적 → C2 카드 실적 상세**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+225)
- **C1 내 카드 실적 → C2-A 카드 실적 상세 · A체크 (실적 채움)**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+225)
- **C1 내 카드 실적 · 카드 뒷면 → C1-T 내 카드 실적 · A체크카드로 넘김**: 그대로 11 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM K-패스 카드 (이동 -257,47 · 크기 -60,-95)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM A 체크카드 (이동 -317,-47 · 크기 +60,+95)
  - Content/Carousel Wrap/Page Dots/dot 1 (크기 -10,+0)
  - Content/Carousel Wrap/Page Dots/dot 2 (이동 -10,0 · 크기 +10,+0)
- **C1 내 카드 실적 · 카드 뒷면 → C2 카드 실적 상세**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+225)
- **C1 내 카드 실적 · 카드 뒷면 → C2-A 카드 실적 상세 · A체크 (실적 채움)**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+225)
- **C1-a 내 카드 실적 · 가로 카드 (시안 1) → C2 카드 실적 상세**: 그대로 0 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+110)
  - Content/Frame (크기 +0,+150)
- **C1-b 내 카드 실적 · 세로 카드 (시안 2) → C2 카드 실적 상세**: 그대로 0 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+227)
  - Content/Frame (크기 +0,+150)
- **C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면 → C2 카드 실적 상세**: 그대로 0 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+110)
  - Content/Frame (크기 +0,+150)
- **C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면 → C2 카드 실적 상세**: 그대로 0 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+227)
  - Content/Frame (크기 +0,+150)
- **C2-T 카드 실적 상세 · 트래블 (실적 채움) → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+233)
  - Content/Frame (크기 +0,-150)
- **시트 · 카드 선택 → C2 카드 실적 상세**: 그대로 0 · 움직임 0 · 사라짐 2 · 새로 나타남 1 (맨 위 블록 기준)
- **P3 홈 · 박연말 → P3 B1 정보 제공 동의**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **상황 · 트래블 카드를 가진 경우 — 실적 상세 → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+233)
  - Content/Frame (크기 +0,-150)
- **P2 홈 · 이소비 (iM 카드 없음) → C2 카드 실적 상세**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 1 (맨 위 블록 기준)
- **P2 A2 내 소비에 맞는 카드 → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-158)
  - Content/Frame (이동 0,645 · 크기 +0,-45)
- **P1 홈 · iM뱅크 홈 → C1 내 카드 실적**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 1 (맨 위 블록 기준)
- **P1 홈 · iM뱅크 홈 → P1 B1 정보 제공 동의**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 → B1-1 소득 유형 확인**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 2 (맨 위 블록 기준)
- **상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 → 상황 · iM 카드 없음 — 남은 12월 비교**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 1 (맨 위 블록 기준)
- **상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 → A3 추천 카드 상세**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 1 (맨 위 블록 기준)
- **상황 · 연말정산 · iM 카드 없음 — 추천 체크카드 → B4 남은 12월 결제**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 1 (맨 위 블록 기준)
- **A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+128)
  - Content/Frame (이동 0,645 · 크기 +0,-45)
- **A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저) → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 3 (맨 위 블록 기준)
- **A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저) → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-158)
  - Content/Frame (이동 0,645 · 크기 +0,-45)
- **A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저) → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 3 (맨 위 블록 기준)
- **상황 · iM 카드 없음 — 맞는 카드 (체크 먼저) → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-158)
  - Content/Frame (이동 0,645 · 크기 +0,-45)
- **상황 · iM 카드 없음 — 맞는 카드 (체크 먼저) → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 3 (맨 위 블록 기준)
- **C1-T 내 카드 실적 · A체크카드로 넘김 → C1 내 카드 실적**: 그대로 11 · 움직임 4 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM K-패스 카드 (이동 257,-47 · 크기 +60,+95)
  - Content/Carousel Wrap/Carousel (옆으로 넘기기)/Item iM A 체크카드 (이동 317,47 · 크기 -60,-95)
  - Content/Carousel Wrap/Page Dots/dot 1 (크기 +10,+0)
  - Content/Carousel Wrap/Page Dots/dot 2 (이동 10,0 · 크기 -10,+0)
- **C1-T 내 카드 실적 · A체크카드로 넘김 → C2-A 카드 실적 상세 · A체크 (실적 채움)**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+225)
- **상황 · 홈 · iM 카드를 막 받음 (실적 0원) → B1 정보 제공 동의**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **P2 H2 카드 상품몰 → A3 추천 카드 상세**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 1 (맨 위 블록 기준)
- **P2 H2 카드 상품몰 → A1 AI 소비 분석 중**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 2 (맨 위 블록 기준)
- **P3 H2 카드 상품몰 → A3 추천 카드 상세**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 1 (맨 위 블록 기준)
- **P3 H2 카드 상품몰 → A1 AI 소비 분석 중**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 2 (맨 위 블록 기준)
- **상황 · 연말정산 · 공제 한도 다 채움 → B1-1 소득 유형 확인**: 그대로 1 · 움직임 0 · 사라짐 10 · 새로 나타남 2 (맨 위 블록 기준)
- **상황 · 연말정산 · 공제 한도 다 채움 → B4 남은 12월 결제**: 그대로 1 · 움직임 0 · 사라짐 10 · 새로 나타남 1 (맨 위 블록 기준)
- **B1-1e 사업자 맞춤 상품 → X7 카드 상세 · iM BIZ 소호(SOHO)카드**: 그대로 1 · 움직임 1 · 사라짐 1 · 새로 나타남 1 (맨 위 블록 기준)
  - Content (크기 +0,+787)
- **B1-1a 근로 + 사업소득 선택 → B1-1c 사업 일정 알림 설정**: 그대로 4 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-109)
  - Spacer (이동 0,-109 · 크기 +0,+109)
