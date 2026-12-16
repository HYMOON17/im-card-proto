# B1-1e 사업자 맞춤 상품 — 화면 구성

- 노드 `522:3519` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1e 사업자 맞춤 상품.png](<../B1-1e 사업자 맞춤 상품.png>)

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

### 03 Frame (사업자)  (틀: Content)

![Frame](<03 Frame (사업자).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - **Line 1** — 24,108 · 110×34 · 가로 쌓기
      - **Highlight** "사업자" — 24,108 · 66×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Brand #00C4A6
      - **Line 1 Rest** "에게" — 90,108 · 44×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Line 2** "맞는 상품을 모았어요" — 24,146 · 208×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Caption** "사업 운영에 필요한 iM뱅크 상품이에요" — 24,184 · 206×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 04 Frame (iM BIZ 소호(SOHO)카드)  (틀: Content)

![Frame](<04 Frame (iM BIZ 소호(SOHO)카드).png>)

- 0,210 · 375×312 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Product 카드** — 24,226 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Icon Box** — 41,252 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Card** — 부품 `Icon/Card` · 49,260 · 20×20
    - **Text** — 93,243 · 205×54 · 세로 쌓기 간격 4
      - **iM BIZ 소호(SOHO)카드** "iM BIZ 소호(SOHO)카드" — 93,243 · 205×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **연회비 없음 · 전월 실적 조건 없음 부가세 신고 자료를 정리해 줘요** "연회비 없음 · 전월 실적 조건 없음 / 부가세 신고 자료를 정리해 줘요" — 93,265 · 205×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,260 · 20×20
  - **Product 통장** — 24,322 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Icon Box** — 41,348 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Book** — 부품 `Icon/Book` · 49,356 · 20×20
    - **Text** — 93,339 · 205×54 · 세로 쌓기 간격 4
      - **新사업자우대통장** "新사업자우대통장" — 93,339 · 205×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **수수료 면제를 받을 수 있는 사업자 전용 입출금통장** "수수료 면제를 받을 수 있는 사업자 전용 입출금통장" — 93,361 · 205×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,356 · 20×20
  - **Product 대출** — 24,418 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Icon Box** — 41,444 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Bag** — 부품 `Icon/Bag` · 49,452 · 20×20
    - **Text** — 93,435 · 205×54 · 세로 쌓기 간격 4
      - **사업자 대출** "사업자 대출" — 93,435 · 205×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **운영자금 · 통장 한도 · 소상공인 정책자금** "운영자금 · 통장 한도 · 소상공인 정책자금" — 93,457 · 205×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,452 · 20×20
- 누르면:
  - Product 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **X7 카드 상세 · iM BIZ 소호(SOHO)카드**
  - Product 통장 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 新사업자우대통장**
  - Product 대출 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 사업자 대출**

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,522 · 375×168 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,690 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "홈으로"
- 누르면:
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
