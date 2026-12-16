# B1-1d 알림 설정 완료 — 화면 구성

- 노드 `522:3423` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1d 알림 설정 완료.png](<../B1-1d 알림 설정 완료.png>)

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

### 03 Frame (알림)  (틀: Content)

![Frame](<03 Frame (알림).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - **Line 1** — 24,108 · 67×34 · 가로 쌓기
      - **Highlight** "알림" — 24,108 · 44×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Brand #00C4A6
      - **Line 1 Rest** "을" — 68,108 · 23×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Line 2** "켜 두었어요" — 24,146 · 115×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Caption** "5월 1일이 되면 이렇게 알려드려요" — 24,184 · 182×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 04 Frame (iM)  (틀: Content)

![Frame](<04 Frame (iM).png>)

- 0,210 · 375×315 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Push Preview** — 24,226 · 327×99 · 가로 쌓기 간격 12 여백 16/16/16/16 · 배경 #F0F3F3 · 모서리 18
    - **App Icon** — 40,242 · 36×36 · 배경 #00C4A6 · 모서리 9
      - **iM** "iM" — 49,250 · 17×17 · 글자 Noto Sans KR Bold 14/100% #FFFFFF
    - **Frame** — 88,242 · 247×67 · 세로 쌓기 간격 2
      - **iM뱅크 · 지금** "iM뱅크 · 지금" — 88,242 · 247×14 · 글자 Noto Sans KR Regular 12/100% #757575
      - **종합소득세 신고가 시작됐어요** "종합소득세 신고가 시작됐어요" — 88,258 · 247×17 · 글자 Noto Sans KR Bold 14/100% #1A1A1A
      - **5월 31일까지 신고해요. 홈택스에서 사업용 카드 내역을 불러올 수 있어요** "5월 31일까지 신고해요. 홈택스에서 사업용 카드 내역을 불러올 수 있어요" — 88,277 · 247×32 · 글자 Noto Sans KR Regular 13/100% #424242
  - **켜 둔 알림** "켜 둔 알림" — 24,333 · 54×16 · 글자 Noto Sans KR Medium 13/100% #757575
  - **On 5월 신고** — 24,357 · 327×72 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14
    - **Icon Box** — 41,375 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Check** — 부품 `Icon/Check` · 49,383 · 20×20
    - **Text** — 93,374 · 241×38 · 세로 쌓기 간격 4
      - **5월 종합소득세 신고** "5월 종합소득세 신고" — 93,374 · 241×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **신고 시작일 · 마감 3일 전** "신고 시작일 · 마감 3일 전" — 93,396 · 241×16 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
  - **On 카드 결제일** — 24,437 · 327×72 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14
    - **Icon Box** — 41,455 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Check** — 부품 `Icon/Check` · 49,463 · 20×20
    - **Text** — 93,454 · 241×38 · 세로 쌓기 간격 4
      - **카드 결제일** "카드 결제일" — 93,454 · 241×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **결제일 3일 전** "결제일 3일 전" — 93,476 · 241×16 · 글자 Noto Sans KR Regular 13/100% #9E9E9E

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,525 · 375×165 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,690 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "사업자 상품 보기" · "확인"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1e 사업자 맞춤 상품**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
