# X3 상품설명서 — 화면 구성

- 노드 `472:233` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X3 상품설명서.png](<../X3 상품설명서.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 홈 · 박연말**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 iM 트래블 카드 상품설명서  (틀: Content)

![iM 트래블 카드 상품설명서](<03 iM 트래블 카드 상품설명서.png>)

- "iM 트래블 카드 상품설명서" — 24,108 · 221×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A

### 04 Pages  (틀: Content)

![Pages](<04 Pages.png>)

- 24,160 · 327×412 · 세로 쌓기 간격 16 여백 16/16/16/16 · 배경 Background/Normal/Normal #FFFFFF · 모서리 12
- 안쪽 구성:
  - **Page 1** — 40,176 · 295×116 · 세로 쌓기 간격 8 여백 16/16/16/16 · 배경 Static/White #FFFFFF · 모서리 8
    - **1. 상품 개요** "1. 상품 개요" — 56,192 · 71×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
    - **line** — 56,220 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,236 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,252 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,268 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
  - **Page 2** — 40,308 · 295×116 · 세로 쌓기 간격 8 여백 16/16/16/16 · 배경 Static/White #FFFFFF · 모서리 8
    - **2. 부가서비스 (청구할인)** "2. 부가서비스 (청구할인)" — 56,324 · 146×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
    - **line** — 56,352 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,368 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,384 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,400 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
  - **Page 3** — 40,440 · 295×116 · 세로 쌓기 간격 8 여백 16/16/16/16 · 배경 Static/White #FFFFFF · 모서리 8
    - **3. 이용 시 유의사항** "3. 이용 시 유의사항" — 56,456 · 113×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
    - **line** — 56,484 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,500 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,516 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
    - **line** — 56,532 · 263×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4

### 05 Button 내려받기  (틀: Content)

![Button 내려받기](<05 Button 내려받기.png>)

- 24,596 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12
- 안쪽 구성:
  - **PDF로 저장하기** "PDF로 저장하기" — 133,611 · 109×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E

### 06 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
