# 상황 · iM 카드 없음 — 남은 12월 비교 — 화면 구성

- 노드 `426:1785` · 375×957 (세로 957 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×957 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [상황 · iM 카드 없음 — 남은 12월 비교.png](<../상황 · iM 카드 없음 — 남은 12월 비교.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (이소비)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (이소비)**

### 03 Frame (체크카드로 결제하면)  (틀: Content)

![Frame](<03 Frame (체크카드로 결제하면).png>)

- 0,100 · 375×134 · 세로 쌓기 간격 8 여백 24/24/8/24/CENTER
- 안쪽 구성:
  - **체크카드로 결제하면** "체크카드로 결제하면" — 111,124 · 153×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **소득공제 +9만 원** "소득공제 +9만 원" — 92,157 · 192×38 · 글자 Display 1/Bold = Pretendard Bold 28/×1.4 자간 -1% Primary/Normal #00A18E
  - **줄어드는 세금은 약 1.5만 원이에요** "줄어드는 세금은 약 1.5만 원이에요" — 81,203 · 214×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575

### 04 Frame (586,750원)  (틀: Content)

![Frame](<04 Frame (586,750원).png>)

- 0,234 · 375×249 · 세로 쌓기 간격 8 여백 16/24/8/24
- 안쪽 구성:
  - **Chart/Compare Bar** — 부품 `Chart/Compare Bar · Color=Analysis` · 24,250 · 327×225 · 가로 쌓기 간격 24 정렬 CENTER/MAX
    - 부품 안 글: "586,750원" · "지금처럼 신용카드로" · "676,750원" · "체크카드로 바꾸면"

### 05 Frame (남은 12월에 결제할 금액)  (틀: Content)

![Frame](<05 Frame (남은 12월에 결제할 금액).png>)

- 0,483 · 375×114 · 세로 쌓기 여백 16/24/24/24
- 안쪽 구성:
  - **Textinput/Select Box** — 부품 `Textinput/Select Box` · 24,499 · 327×74 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
    - 부품 안 글: "남은 12월에 결제할 금액" · "600,000원"
- 누르면:
  - Icon (Textinput/Select Box 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 결제 금액 선택**

### 06 Element/Divider  (틀: Content)

![Element/Divider](<06 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,597 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 07 Frame (카드 혜택까지 합치면)  (틀: Content)

![Frame](<07 Frame (카드 혜택까지 합치면).png>)

- 0,617 · 375×57 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER
- 안쪽 구성:
  - **카드 혜택까지 합치면** "카드 혜택까지 합치면" — 24,641 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (줄어드는 세금)  (틀: Content)

![Frame](<08 Frame (줄어드는 세금).png>)

- 0,674 · 375×161 · 세로 쌓기 여백 0/24/16/24
- 안쪽 구성:
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,674 · 327×47 · 세로 쌓기
    - 부품 안 글: "줄어드는 세금" · "+약 1.5만 원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,721 · 327×48 · 세로 쌓기
    - 부품 안 글: "줄어드는 신용카드 할인" · "−6,000원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=True` · 24,769 · 327×50 · 세로 쌓기
    - 부품 안 글: "+약 9,000원"

### 09 Button/Bottom CTA

![Button/Bottom CTA](<09 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,835 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다른 체크카드" · "확인"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **상황 · iM 카드 없음 — 맞는 카드 (체크 먼저)**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 뒤로 → **(이전 화면)**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,923 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
