# B1-1b 사업소득 · 5월 안내 — 화면 구성

- 노드 `257:1197` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1b 사업소득 · 5월 안내.png](<../B1-1b 사업소득 · 5월 안내.png>)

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
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (사업소득)  (틀: Content)

![Frame](<03 Frame (사업소득).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - **Line 1** — 24,108 · 111×34 · 가로 쌓기
      - **Highlight** "사업소득" — 24,108 · 88×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Brand #00C4A6
      - **Line 1 Rest** "은" — 112,108 · 23×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Line 2** "5월에 챙겨드릴게요" — 24,146 · 195×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Caption** "종합소득세 신고는 다음 해 5월 1일 ~ 31일이에요" — 24,184 · 260×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 04 Frame (5월 신고 알림 받기)  (틀: Content)

![Frame](<04 Frame (5월 신고 알림 받기).png>)

- 0,210 · 375×318 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Choice 알림** — 24,226 · 327×101 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 41,259 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
      - **Icon/Calendar** — 부품 `Icon/Calendar` · 49,267 · 20×20
    - **Frame** — 93,243 · 205×67 · 세로 쌓기 간격 8
      - **5월 신고 알림 받기** "5월 신고 알림 받기" — 93,243 · 205×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **신고 일정과 카드 결제일을 미리 알려드려요** "신고 일정과 카드 결제일을 미리 알려드려요" — 93,274 · 205×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,267 · 20×20
  - **Choice 상품** — 24,335 · 327×101 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 41,368 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
      - **Icon/Bag** — 부품 `Icon/Bag` · 49,376 · 20×20
    - **Frame** — 93,352 · 205×67 · 세로 쌓기 간격 8
      - **사업자 맞춤 상품 보기** "사업자 맞춤 상품 보기" — 93,352 · 205×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **사업에 필요한 카드 · 통장 · 대출을 모았어요** "사업에 필요한 카드 · 통장 · 대출을 모았어요" — 93,383 · 205×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,376 · 20×20
  - **Link 근로소득도 있어요** — 24,444 · 327×68 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **직장에도 다니고 있다면, 근로소득으로 카드 공제를 계산해 드려요** "직장에도 다니고 있다면, 근로소득으로 카드 공제를 계산해 드려요" — 40,460 · 271×36 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 319,470 · 16×16
- 누르면:
  - Choice 알림 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1c 사업 일정 알림 설정**
  - Choice 상품 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1e 사업자 맞춤 상품**
  - Link 근로소득도 있어요 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1a 근로 + 사업소득 선택**

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,528 · 375×162 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,690 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다시 고르기" · "홈으로"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1 소득 유형 확인**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
