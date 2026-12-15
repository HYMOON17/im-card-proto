# 움직임·화면 전환 정리 — Screens v2

- 피그마 프로토타입 설정을 개발용으로 옮긴 것. 화살표 하나하나는 [flows.md](flows.md), 여기는 "어떻게 움직이나" 기준으로 묶음.
- 곡선은 CSS `transition-timing-function` 값으로 같이 적음 (피그마 도움말 값, *_CUBIC은 easings.net 값).

## 1. 움직임 종류 (전부)

| 트리거 | 동작 | 전환 | 시간 | 곡선 | CSS 곡선 | 개수 |
|---|---|---|---|---|---|---|
| 누르기 | 겹쳐 띄우기(시트) | 페이드(겹쳐 사라지며 나타남) | 0.25초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 53 |
| 누르기 | 화면 이동 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.3초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 34 |
| 누르기 | 창 닫기 | - | - | - | - | 29 |
| 누르기 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.15초 | EASE_IN | `cubic-bezier(0.42, 0, 1, 1)` | 18 |
| 자동 0.01초 뒤 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.18초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 8 |
| 자동 0.01초 뒤 | 부품 모양 바꾸기(변형) | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.9초 | INOUT_CUBIC | `cubic-bezier(0.65, 0, 0.35, 1)` | 4 |
| 자동 3.5초 뒤 | 화면 이동 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) | 0.3초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 2 |
| 누르기 | 뒤로 | - | - | - | - | 1 |
| 누르기 | 띄운 창 바꾸기 | 페이드(겹쳐 사라지며 나타남) | 0.25초 | OUT_CUBIC | `cubic-bezier(0.33, 1, 0.68, 1)` | 1 |

- 뒤로·창 닫기에는 피그마가 전환을 따로 두지 않음 → 열 때 움직임을 거꾸로 (피그마 기본 동작).

### 한눈에 (개발 상수 후보)

- 화면 이동: 스마트 애니메이트 0.3초 OUT_CUBIC — 같은 블록은 이어서 움직이고 나머지는 페이드
- 시트 열기: 페이드 0.25초 OUT_CUBIC — 딤 포함 한꺼번에
- 부품 누르기(모양 바꾸기): 0.15초 EASE_IN
- 자동 이어짐·반복: 0.01초 뒤 0.9초 INOUT_CUBIC / 3.5초 뒤 0.3초 OUT_CUBIC / 0.01초 뒤 0.18초 OUT_CUBIC

## 2. 시트 (겹쳐 띄우는 창)

- 시트 프레임 = 375×812 전체 화면. 바탕에 검정 투명 배경(딤)이 프레임 채우기로 들어 있고, 그 위 "Dim (닫기)" 레이어를 누르면 닫힘. 흰 "Bottom Sheet"는 화면 아래에 붙음.
- 피그마 전환은 시트 전체가 **페이드**로 나타남(아래에서 밀려 올라오지 않음). 개발에서 올라오는 움직임을 쓸지는 UI팀 질문 목록에.

| 시트 | 섹션 | 딤 | 흰 시트 높이 (위치 y) | 닫는 곳 | 여는 곳 | 움직임 |
|---|---|---|---|---|---|---|
| 시트 · 기존 화면 | H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 | #000000 45% | 208 (y 604) | Dim (닫기), Close, Button 닫기 | B1 정보 제공 동의 › Icon/Chevron Right<br>H0 iM뱅크 홈 › Account<br>H0 iM뱅크 홈 › Icon/Settings<br>H0 iM뱅크 홈 › Tile 전체계좌조회하기<br>H0 iM뱅크 홈 › Tile 거래내역조회하기<br>H0 iM뱅크 홈 › Tile 모임라운지입장하기<br>외 37곳 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 결제 금액 선택 | B. 연말정산 | #000000 45% | 364 (y 448) | Dim (닫기), Close, Amount 300,000원, Amount 600,000원, Amount 900,000원 | B4 남은 12월 결제 › Textinput/Select Box | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 실적에서 빠진 결제 | C. 카드 실적 | #000000 45% | 464 (y 348) | Dim (닫기), Close, Button 닫기 | C2 카드 실적 상세 › List/Cell | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 혜택 영역별 한도 | C. 카드 실적 | #000000 45% | 360 (y 452) | Dim (닫기), Close, Button 닫기 | C2 카드 실적 상세 › List/Cell | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 혜택 자세히 보기 | A. 카드 추천 | #000000 45% | 408 (y 404) | Dim (닫기), Close, Button 닫기 | A3 추천 카드 상세 › List/Cell | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 예상 혜택 계산 | A. 카드 추천 | #000000 45% | 616 (y 196) | Dim (닫기), Close, Button 닫기 | A3 추천 카드 상세 › 추가 · 계산 근거 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 기준금액 안내 | B. 연말정산 | #000000 45% | 442 (y 370) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 › Icon/Info<br>B2 연말정산 · 기준금액 전 › Icon/Info | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 분류 못한 결제 | B. 연말정산 | #000000 45% | 470 (y 342) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 › Frame | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |
| 시트 · 안내사항 | B. 연말정산 | #000000 45% | 371 (y 441) | Dim (닫기), Close, Button 닫기 | B3 연말정산 · 기준금액 넘은 뒤 › 안내사항<br>B2 연말정산 · 기준금액 전 › 안내사항 | 페이드(겹쳐 사라지며 나타남) 0.25초 OUT_CUBIC |

## 3. 자동으로 넘어가는 것

| 어디 | 몇 초 뒤 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=2 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 INOUT_CUBIC |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=3 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 INOUT_CUBIC |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=4 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 INOUT_CUBIC |
| Loading/AI Analysis Hero | 0.01초 | 부품 모양 바꾸기(변형) | Loading/AI Analysis Hero · Step=1 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.9초 INOUT_CUBIC |
| A1 AI 소비 분석 중 | 3.5초 | 화면 이동 | A2 내 소비에 맞는 카드 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.3초 OUT_CUBIC |
| A1 로딩 · 프로토타입 재생용 | 3.5초 | 화면 이동 | A2 내 소비에 맞는 카드 | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.3초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=A Check, Layout=Vertical, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=A Check, Layout=Vertical, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Flip to Back | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Back | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |
| Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Flip to Front | 0.01초 | 부품 모양 바꾸기(변형) | Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Front | 스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.18초 OUT_CUBIC |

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
- **C1-a 내 카드 실적 · 가로 카드 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-b 내 카드 실적 · 세로 카드 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Horizontal, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Horizontal, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical, Side=Flip to Front (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
- **C1-c 내 카드 실적 · 심플 › Card/Flip Card**
  - Card/Flip Card → Card=K-Pass, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)
  - Card/Flip Card → Card=A Check, Layout=Vertical, Side=Flip to Back (스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈) 0.15초 EASE_IN)

## 5. 프로토타입 시작점과 이어지는 화면

- 피그마 "플로우 시작점" 순서. 누르기로 갈 수 있는 화면을 가까운 순서로 (시트는 [시트], 홈·뒤로 공통 버튼은 뺌).

### 1 iM뱅크 홈에서 시작

- 시작 화면: **H0 iM뱅크 홈**
- 1단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · [시트] 시트 · 기존 화면 ← H0 iM뱅크 홈의 "Account" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"
- 2단계: C2 카드 실적 상세 ← C1 내 카드 실적의 "Card Block"
- 3단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2 내 소비에 맞는 카드 ← C2 카드 실적 상세의 "Link Row"
- 4단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 5단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"

### 2 연말정산 · 기준금액 전

- 시작 화면: **B2 연말정산 · 기준금액 전**
- 1단계: [시트] 시트 · 기준금액 안내 ← B2 연말정산 · 기준금액 전의 "Icon/Info" · B1-2 직접 입력 ← B2 연말정산 · 기준금액 전의 "Chip 근로소득" · A2 내 소비에 맞는 카드 ← B2 연말정산 · 기준금액 전의 "Banner 체크카드 둘러보기" · [시트] 시트 · 기존 화면 ← B2 연말정산 · 기준금액 전의 "Row 개인형 IRP" · [시트] 시트 · 안내사항 ← B2 연말정산 · 기준금액 전의 "안내사항"
- 2단계: B1-1b 사업소득자 안내 ← B1-2 직접 입력의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-2 직접 입력의 "Option 근로 + 사업소득" · A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 3단계: B1-1 소득 유형 확인 ← B1-1a 근로 + 사업소득 선택의 "Option 근로소득자" · [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"
- 4단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"
- 5단계: C2 카드 실적 상세 ← C1 내 카드 실적의 "Card Block"
- 6단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell"

### A1 로딩 애니메이션

- 시작 화면: **A1 로딩 · 프로토타입 재생용**
- 1단계: A2 내 소비에 맞는 카드 ← A1 로딩 · 프로토타입 재생용의 "A1 로딩 · 프로토타입 재생용" (자동)
- 2단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 3단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · [시트] 시트 · 기존 화면 ← H2 카드 상품몰의 "Icon/Chevron Down" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"
- 4단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"
- 5단계: C2 카드 실적 상세 ← C1 내 카드 실적의 "Card Block"
- 6단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell"

### C1 시안 1 · 가로 카드

- 시작 화면: **C1-a 내 카드 실적 · 가로 카드**
- 1단계: C2 카드 실적 상세 ← C1-a 내 카드 실적 · 가로 카드의 "Row iM K-패스 카드" · [시트] 시트 · 기존 화면 ← C1-a 내 카드 실적 · 가로 카드의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2 내 소비에 맞는 카드 ← C2 카드 실적 상세의 "Link Row"
- 3단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"
- 5단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"

### C1 시안 2 · 세로 카드

- 시작 화면: **C1-b 내 카드 실적 · 세로 카드**
- 1단계: C2 카드 실적 상세 ← C1-b 내 카드 실적 · 세로 카드의 "Row iM K-패스 카드" · [시트] 시트 · 기존 화면 ← C1-b 내 카드 실적 · 세로 카드의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2 내 소비에 맞는 카드 ← C2 카드 실적 상세의 "Link Row"
- 3단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"
- 5단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"

### B 시안 · 연말정산 기준금액 전 (심플)

- 시작 화면: **B2-s 연말정산 · 기준금액 전 (심플)**
- 1단계: A1 AI 소비 분석 중 ← B2-s 연말정산 · 기준금액 전 (심플)의 "Button 내 소비에 맞는 카드 보기" · B2 연말정산 · 기준금액 전 ← B2-s 연말정산 · 기준금액 전 (심플)의 "Row 올해 카드 사용금액"
- 2단계: A2 내 소비에 맞는 카드 ← A1 AI 소비 분석 중의 "A1 AI 소비 분석 중" (자동) · [시트] 시트 · 기준금액 안내 ← B2 연말정산 · 기준금액 전의 "Icon/Info" · B1-2 직접 입력 ← B2 연말정산 · 기준금액 전의 "Chip 근로소득" · [시트] 시트 · 기존 화면 ← B2 연말정산 · 기준금액 전의 "Row 개인형 IRP" · [시트] 시트 · 안내사항 ← B2 연말정산 · 기준금액 전의 "안내사항"
- 3단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards" · B1-1b 사업소득자 안내 ← B1-2 직접 입력의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-2 직접 입력의 "Option 근로 + 사업소득"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · B1-1 소득 유형 확인 ← B1-1a 근로 + 사업소득 선택의 "Option 근로소득자"
- 5단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"
- 6단계: C2 카드 실적 상세 ← C1 내 카드 실적의 "Card Block"

### B 시안 · 연말정산 기준금액 넘은 뒤 (심플)

- 시작 화면: **B3-s 연말정산 · 기준금액 넘은 뒤 (심플)**
- 1단계: B4 남은 12월 결제 ← B3-s 연말정산 · 기준금액 넘은 뒤 (심플)의 "Button 결제 비교해 보기" · B3 연말정산 · 기준금액 넘은 뒤 ← B3-s 연말정산 · 기준금액 넘은 뒤 (심플)의 "Row 올해 카드 사용금액"
- 2단계: [시트] 시트 · 결제 금액 선택 ← B4 남은 12월 결제의 "Textinput/Select Box" · [시트] 시트 · 기준금액 안내 ← B3 연말정산 · 기준금액 넘은 뒤의 "Icon/Info" · B1-2 직접 입력 ← B3 연말정산 · 기준금액 넘은 뒤의 "Chip 근로소득" · [시트] 시트 · 분류 못한 결제 ← B3 연말정산 · 기준금액 넘은 뒤의 "Frame" · [시트] 시트 · 기존 화면 ← B3 연말정산 · 기준금액 넘은 뒤의 "Row 개인형 IRP" · [시트] 시트 · 안내사항 ← B3 연말정산 · 기준금액 넘은 뒤의 "안내사항"
- 3단계: B1-1b 사업소득자 안내 ← B1-2 직접 입력의 "Option 사업소득자" · B1-1a 근로 + 사업소득 선택 ← B1-2 직접 입력의 "Option 근로 + 사업소득"
- 4단계: B1-1 소득 유형 확인 ← B1-1a 근로 + 사업소득 선택의 "Option 근로소득자"

### C1 시안 3 · 심플

- 시작 화면: **C1-c 내 카드 실적 · 심플**
- 1단계: C2 카드 실적 상세 ← C1-c 내 카드 실적 · 심플의 "Row iM K-패스 카드" · [시트] 시트 · 기존 화면 ← C1-c 내 카드 실적 · 심플의 "Row iM A 체크카드"
- 2단계: [시트] 시트 · 실적에서 빠진 결제 ← C2 카드 실적 상세의 "List/Cell" · [시트] 시트 · 혜택 영역별 한도 ← C2 카드 실적 상세의 "List/Cell" · A2 내 소비에 맞는 카드 ← C2 카드 실적 상세의 "Link Row"
- 3단계: A3 추천 카드 상세 ← A2 내 소비에 맞는 카드의 "Recommend Card" · H2 카드 상품몰 ← A2 내 소비에 맞는 카드의 "More Cards"
- 4단계: [시트] 시트 · 혜택 자세히 보기 ← A3 추천 카드 상세의 "List/Cell" · [시트] 시트 · 예상 혜택 계산 ← A3 추천 카드 상세의 "추가 · 계산 근거" · H0 iM뱅크 홈 ← A3 추천 카드 상세의 "Button/Bottom CTA" · A1 AI 소비 분석 중 ← H2 카드 상품몰의 "Button 내게 맞는 혜택 찾기"
- 5단계: C1 내 카드 실적 ← H0 iM뱅크 홈의 "Entry 카드 실적" · B1 정보 제공 동의 ← H0 iM뱅크 홈의 "Banner 연말정산"

## 6. 스크롤

- 피그마 화면 높이가 812보다 크면 세로 스크롤 화면 (첫 화면 = 위 812).
- 피그마에 "스크롤해도 고정" 설정은 없음 → 아래 버튼(Bottom CTA)·상단 바가 스크롤 때 고정인지는 지금 앱 방식을 따르고 UI팀에 확인.

| 화면 | 높이 | 스크롤 길이 |
|---|---|---|
| B2 연말정산 · 기준금액 전 | 1224 | 412 |
| B3 연말정산 · 기준금액 넘은 뒤 | 1743 | 931 |
| B4 남은 12월 결제 | 949 | 137 |
| C2 카드 실적 상세 | 1155 | 343 |
| C1-a 내 카드 실적 · 가로 카드 | 895 | 83 |
| C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면 | 895 | 83 |
| A2 내 소비에 맞는 카드 | 1238 | 426 |
| A3 추천 카드 상세 | 1176 | 364 |
| H0 iM뱅크 홈 | 1771 | 959 |
| H2 카드 상품몰 | 933 | 121 |

옆으로 넘기는 영역:

- C1-b 내 카드 실적 · 세로 카드 › Carousel (옆으로 넘기기) — 가로 스크롤, 보이는 폭 375 · 안쪽 내용 폭 518
- C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면 › Carousel (옆으로 넘기기) — 가로 스크롤, 보이는 폭 375 · 안쪽 내용 폭 518
- C1-c 내 카드 실적 · 심플 › Carousel (옆으로 넘기기) — 가로 스크롤, 보이는 폭 375 · 안쪽 내용 폭 518

## 7. 스마트 애니메이트 화면 이동에서 움직이는 레이어

- 스마트 애니메이트는 두 화면에서 **이름(경로)이 같은 레이어**를 이어서 움직이고, 없는 것은 페이드로 나타나거나 사라짐.
- 홈 버튼 이동은 뺌. 위치·크기가 2pt 넘게 바뀐 레이어만 적음 (상태바·홈 인디케이터 제외).

- **C1 내 카드 실적 → C2 카드 실적 상세**: 그대로 1 · 움직임 3 · 사라짐 1 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+452)
  - Content/Frame (크기 +0,+144)
  - Content/Frame/Content/Analysis Headline (이동 0,254)
- **A1 AI 소비 분석 중 → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 3 · 사라짐 1 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+448)
  - Content/Frame (이동 0,-340)
  - Content/Frame/Content/Analysis Headline (이동 0,-340)
- **A2 내 소비에 맞는 카드 → A3 추천 카드 상세**: 그대로 1 · 움직임 2 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-150)
  - Content/Frame (이동 0,633 · 크기 +0,-53)
- **A2 내 소비에 맞는 카드 → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 3 (맨 위 블록 기준)
- **A3 추천 카드 상세 → H0 iM뱅크 홈**: 그대로 0 · 움직임 0 · 사라짐 1 · 새로 나타남 7 (맨 위 블록 기준)
- **A1 로딩 · 프로토타입 재생용 → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 3 · 사라짐 1 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+448)
  - Content/Frame (이동 0,-340)
  - Content/Frame/Content/Analysis Headline (이동 0,-340)
- **H0 iM뱅크 홈 → C1 내 카드 실적**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **H0 iM뱅크 홈 → B1 정보 제공 동의**: 그대로 0 · 움직임 0 · 사라짐 7 · 새로 나타남 2 (맨 위 블록 기준)
- **H1 상품 탭 → H2 카드 상품몰**: 그대로 0 · 움직임 0 · 사라짐 4 · 새로 나타남 3 (맨 위 블록 기준)
- **H2 카드 상품몰 → H0 iM뱅크 홈**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 7 (맨 위 블록 기준)
- **H2 카드 상품몰 → A3 추천 카드 상세**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 1 (맨 위 블록 기준)
- **H2 카드 상품몰 → A1 AI 소비 분석 중**: 그대로 0 · 움직임 0 · 사라짐 3 · 새로 나타남 2 (맨 위 블록 기준)
- **B3 연말정산 · 기준금액 넘은 뒤 → B1-2 직접 입력**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 2 (맨 위 블록 기준)
- **B3 연말정산 · 기준금액 넘은 뒤 → B4 남은 12월 결제**: 그대로 1 · 움직임 0 · 사라짐 11 · 새로 나타남 1 (맨 위 블록 기준)
- **B2 연말정산 · 기준금액 전 → B1-2 직접 입력**: 그대로 1 · 움직임 0 · 사라짐 9 · 새로 나타남 2 (맨 위 블록 기준)
- **B2 연말정산 · 기준금액 전 → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 0 · 사라짐 9 · 새로 나타남 1 (맨 위 블록 기준)
- **C2 카드 실적 상세 → A2 내 소비에 맞는 카드**: 그대로 1 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+83)
  - Content/Frame (크기 +0,-144)
  - Content/Frame/Content/Analysis Headline (이동 0,-254)
- **B1-1 소득 유형 확인 → B1-1b 사업소득자 안내**: 그대로 3 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+11)
  - Spacer (이동 0,11)
  - Button/Bottom CTA (이동 0,11)
- **B1-1 소득 유형 확인 → B1-1a 근로 + 사업소득 선택**: 그대로 12 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+74)
  - Spacer (이동 0,74 · 크기 +0,-53)
  - Button/Bottom CTA (이동 0,21)
- **B1-1a 근로 + 사업소득 선택 → B1-1 소득 유형 확인**: 그대로 12 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-74)
  - Spacer (이동 0,-74 · 크기 +0,+53)
  - Button/Bottom CTA (이동 0,-21)
- **B1-1a 근로 + 사업소득 선택 → B1-1b 사업소득자 안내**: 그대로 3 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-63)
  - Spacer (이동 0,-63 · 크기 +0,+53)
  - Button/Bottom CTA (이동 0,-10)
- **B1-1b 사업소득자 안내 → B1-1a 근로 + 사업소득 선택**: 그대로 3 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+63)
  - Spacer (이동 0,63 · 크기 +0,-53)
  - Button/Bottom CTA (이동 0,10)
- **B1-2 직접 입력 → B1-1b 사업소득자 안내**: 그대로 2 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-118)
  - Spacer (이동 0,-118 · 크기 +0,+82)
  - Button/Bottom CTA (이동 0,-36)
- **B1-2 직접 입력 → B1-1a 근로 + 사업소득 선택**: 그대로 11 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,-55)
  - Spacer (이동 0,-55 · 크기 +0,+29)
  - Button/Bottom CTA (이동 0,-26)
- **C1-a 내 카드 실적 · 가로 카드 → C2 카드 실적 상세**: 그대로 1 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+260)
  - Content/Frame (크기 +0,+144)
  - Content/Frame/Content/Analysis Headline (이동 0,254)
- **C1-b 내 카드 실적 · 세로 카드 → C2 카드 실적 상세**: 그대로 1 · 움직임 3 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+343)
  - Content/Frame (크기 +0,+144)
  - Content/Frame/Content/Analysis Headline (이동 0,254)
- **C1-c 내 카드 실적 · 심플 → C2 카드 실적 상세**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+343)
- **B2-s 연말정산 · 기준금액 전 (심플) → A1 AI 소비 분석 중**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 1 (맨 위 블록 기준)
  - Content (크기 +0,-22)
- **B2-s 연말정산 · 기준금액 전 (심플) → B2 연말정산 · 기준금액 전**: 그대로 1 · 움직임 0 · 사라짐 1 · 새로 나타남 9 (맨 위 블록 기준)
- **B3-s 연말정산 · 기준금액 넘은 뒤 (심플) → B4 남은 12월 결제**: 그대로 1 · 움직임 1 · 사라짐 0 · 새로 나타남 0 (맨 위 블록 기준)
  - Content (크기 +0,+49)
- **B3-s 연말정산 · 기준금액 넘은 뒤 (심플) → B3 연말정산 · 기준금액 넘은 뒤**: 그대로 1 · 움직임 0 · 사라짐 1 · 새로 나타남 11 (맨 위 블록 기준)
