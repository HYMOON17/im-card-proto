# C4 결제 내역 · 제외 — 화면 구성

- 노드 `469:544` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C4 결제 내역 · 제외.png](<../C4 결제 내역 · 제외.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Title

![Title](<03 Title.png>)

- 0,100 · 375×78 · 세로 쌓기 간격 8 여백 8/24/16/24
- 안쪽 구성:
  - **iM K-패스 카드 · 12월 결제 내역** "iM K-패스 카드 · 12월 결제 내역" — 24,108 · 174×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **실적에서 빠진 결제 169,000원** "실적에서 빠진 결제 169,000원" — 24,134 · 257×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A

### 04 Tabs

![Tabs](<04 Tabs.png>)

- 0,178 · 375×55 · 가로 쌓기 여백 0/24/0/24 · 테두리 1 Line/Normal/Neutral #F1F3F4
- 안쪽 구성:
  - **Tab 인정** — 24,178 · 164×52 · 세로 쌓기 여백 16/0/16/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **인정 133,000원** "인정 133,000원" — 59,194 · 93×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
  - **Tab 제외** — 188,178 · 164×54 · 세로 쌓기 여백 16/0/16/0/CENTER · 테두리 1 Label/Strong #1A1A1A
    - **제외 169,000원** "제외 169,000원" — 221,194 · 96×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Tab 인정 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C4 결제 내역 · 인정**

### 05 Note  (틀: List)

![Note](<05 Note.png>)

- 24,257 · 327×42 · 가로 쌓기 간격 8 여백 12/16/12/16 · 배경 Primary/Tinted #DFF2EC · 모서리 12
- 안쪽 구성:
  - **K-패스는 이 결제들이 실적에 들어가지 않아요** "K-패스는 이 결제들이 실적에 들어가지 않아요" — 40,269 · 295×18 · 글자 Noto Sans KR Regular 13/×1.4 Primary/Normal #00A18E

### 06 Day 12월 13일  (틀: List)

![Day 12월 13일](<06 Day 12월 13일.png>)

- 24,323 · 327×80 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 13일** "12월 13일" — 24,323 · 58×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row 모바일상품권 선물하기** — 24,357 · 327×46 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,357 · 142×46 · 세로 쌓기 간격 4
      - **모바일상품권 선물하기** "모바일상품권 선물하기" — 24,357 · 142×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,382 · 50×21 · 가로 쌓기 간격 8/CENTER
        - **Reason** — 24,382 · 50×21 · 가로 쌓기 여백 2/8/2/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 6
          - 안쪽 글: "상품권"
    - **100,000원** "100,000원" — 279,370 · 72×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Assistive #B4B4B4

### 07 Day 12월 10일  (틀: List)

![Day 12월 10일](<07 Day 12월 10일.png>)

- 24,427 · 327×80 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 10일** "12월 10일" — 24,427 · 58×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row 대성에너지 도시가스** — 24,461 · 327×46 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,461 · 128×46 · 세로 쌓기 간격 4
      - **대성에너지 도시가스** "대성에너지 도시가스" — 24,461 · 128×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,486 · 50×21 · 가로 쌓기 간격 8/CENTER
        - **Reason** — 24,486 · 50×21 · 가로 쌓기 여백 2/8/2/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 6
          - 안쪽 글: "공과금"
    - **34,000원** "34,000원" — 288,474 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Assistive #B4B4B4

### 08 Day 12월 1일~15일  (틀: List)

![Day 12월 1일~15일](<08 Day 12월 1일~15일.png>)

- 24,531 · 327×80 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 1일~15일** "12월 1일~15일" — 24,531 · 85×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row 버스 · 지하철** — 24,565 · 327×46 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,565 · 85×46 · 세로 쌓기 간격 4
      - **버스 · 지하철** "버스 · 지하철" — 24,565 · 85×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,590 · 61×21 · 가로 쌓기 간격 8/CENTER
        - **Reason** — 24,590 · 61×21 · 가로 쌓기 여백 2/8/2/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 6
          - 안쪽 글: "후불교통"
    - **35,000원** "35,000원" — 288,578 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Assistive #B4B4B4

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,651 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
