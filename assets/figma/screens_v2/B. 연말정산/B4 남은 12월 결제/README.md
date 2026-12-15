# B4 남은 12월 결제 — 화면 구성

- 노드 `221:1381` · 375×949 (세로 949 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×949 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B4 남은 12월 결제.png](<../B4 남은 12월 결제.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Frame (체크카드로 결제하면)  (틀: Content)

![Frame](<03 Frame (체크카드로 결제하면).png>)

- 0,100 · 375×130 · 세로 쌓기 간격 4 여백 28/24/8/24/CENTER
- 안쪽 구성:
  - **체크카드로 결제하면** "체크카드로 결제하면" — 111,128 · 153×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **소득공제 +9만 원** "소득공제 +9만 원" — 92,157 · 192×38 · 글자 Display 1/Bold = Noto Sans KR Bold 28/×1.4 자간 -1% Primary/Normal #00A18E
  - **줄어드는 세금은 약 1.5만 원이에요** "줄어드는 세금은 약 1.5만 원이에요" — 81,199 · 214×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575

### 04 Frame (586,750원)  (틀: Content)

![Frame](<04 Frame (586,750원).png>)

- 0,230 · 375×249 · 세로 쌓기 간격 8 여백 16/24/8/24
- 안쪽 구성:
  - **Chart/Compare Bar** — 부품 `Chart/Compare Bar · Color=Analysis` · 24,246 · 327×225 · 가로 쌓기 간격 24 정렬 CENTER/MAX
    - 부품 안 글: "586,750원" · "지금처럼 신용카드로" · "676,750원" · "체크카드로 바꾸면"

### 05 Frame (남은 12월에 결제할 금액)  (틀: Content)

![Frame](<05 Frame (남은 12월에 결제할 금액).png>)

- 0,479 · 375×110 · 세로 쌓기 여백 12/24/24/24
- 안쪽 구성:
  - **Textinput/Select Box** — 부품 `Textinput/Select Box` · 24,491 · 327×74 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control) · 누르면 동작 있음(화면 전환 표)
    - 부품 안 글: "남은 12월에 결제할 금액" · "600,000원"
- 누르면:
  - Textinput/Select Box → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 결제 금액 선택**
  - Icon (Textinput/Select Box 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 결제 금액 선택**

### 06 Element/Divider  (틀: Content)

![Element/Divider](<06 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,589 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 07 Frame (카드 혜택까지 합치면)  (틀: Content)

![Frame](<07 Frame (카드 혜택까지 합치면).png>)

- 0,609 · 375×57 · 가로 쌓기 간격 8 여백 28/24/4/24/CENTER
- 안쪽 구성:
  - **카드 혜택까지 합치면** "카드 혜택까지 합치면" — 24,637 · 327×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (줄어드는 세금)  (틀: Content)

![Frame](<08 Frame (줄어드는 세금).png>)

- 0,666 · 375×161 · 세로 쌓기 여백 0/24/16/24
- 안쪽 구성:
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,666 · 327×47 · 세로 쌓기
    - 부품 안 글: "줄어드는 세금" · "+약 1.5만 원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,713 · 327×48 · 세로 쌓기
    - 부품 안 글: "줄어드는 신용카드 할인" · "−6,000원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=True` · 24,761 · 327×50 · 세로 쌓기
    - 부품 안 글: "합치면" · "+약 9,000원"

### 09 Button/Bottom CTA

![Button/Bottom CTA](<09 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,827 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다른 체크카드" · "확인"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A2 내 소비에 맞는 카드**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 뒤로 → **(이전 화면)**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,915 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
