# C4 결제 내역 · 인정 — 화면 구성

- 노드 `469:455` · 375×828 (세로 828 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×828 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C4 결제 내역 · 인정.png](<../C4 결제 내역 · 인정.png>)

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
  - **실적으로 인정된 결제 133,000원** "실적으로 인정된 결제 133,000원" — 24,134 · 275×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A

### 04 Tabs

![Tabs](<04 Tabs.png>)

- 0,178 · 375×55 · 가로 쌓기 여백 0/24/0/24 · 테두리 1 Line/Normal/Neutral #F1F3F4
- 안쪽 구성:
  - **Tab 인정** — 24,178 · 164×54 · 세로 쌓기 여백 16/0/16/0/CENTER · 테두리 1 Label/Strong #1A1A1A
    - **인정 133,000원** "인정 133,000원" — 58,194 · 96×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
  - **Tab 제외** — 188,178 · 164×52 · 세로 쌓기 여백 16/0/16/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **제외 169,000원** "제외 169,000원" — 223,194 · 93×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
- 누르면:
  - Tab 제외 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C4 결제 내역 · 제외**

### 05 Day 12월 14일  (틀: List)

![Day 12월 14일](<05 Day 12월 14일.png>)

- 24,257 · 327×136 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 14일** "12월 14일" — 24,257 · 58×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row 쿠팡이츠** — 24,291 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,291 · 56×43 · 세로 쌓기 간격 4
      - **쿠팡이츠** "쿠팡이츠" — 24,291 · 56×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,316 · 33×18 · 가로 쌓기 간격 8/CENTER
        - **21:41** "21:41" — 24,316 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **22,400원** "22,400원" — 288,302 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row GS25 대구역점** — 24,350 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,350 · 95×43 · 세로 쌓기 간격 4
      - **GS25 대구역점** "GS25 대구역점" — 24,350 · 95×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,375 · 33×18 · 가로 쌓기 간격 8/CENTER
        - **08:12** "08:12" — 24,375 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **4,800원** "4,800원" — 296,361 · 55×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 06 Day 12월 12일  (틀: List)

![Day 12월 12일](<06 Day 12월 12일.png>)

- 24,417 · 327×136 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 12일** "12월 12일" — 24,417 · 58×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row SKT 통신요금** — 24,451 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,451 · 86×43 · 세로 쌓기 간격 4
      - **SKT 통신요금** "SKT 통신요금" — 24,451 · 86×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,476 · 48×18 · 가로 쌓기 간격 8/CENTER
        - **자동납부** "자동납부" — 24,476 · 48×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **55,000원** "55,000원" — 288,462 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row 스타벅스 동성로점** — 24,510 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,510 · 114×43 · 세로 쌓기 간격 4
      - **스타벅스 동성로점** "스타벅스 동성로점" — 24,510 · 114×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,535 · 33×18 · 가로 쌓기 간격 8/CENTER
        - **13:05** "13:05" — 24,535 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **6,100원** "6,100원" — 296,521 · 55×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 07 Day 12월 9일  (틀: List)

![Day 12월 9일](<07 Day 12월 9일.png>)

- 24,577 · 327×136 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **12월 9일** "12월 9일" — 24,577 · 50×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Row 올리브영 동성로점** — 24,611 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,611 · 114×43 · 세로 쌓기 간격 4
      - **올리브영 동성로점** "올리브영 동성로점" — 24,611 · 114×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,636 · 33×18 · 가로 쌓기 간격 8/CENTER
        - **19:20** "19:20" — 24,636 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **23,700원** "23,700원" — 288,622 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row 넷플릭스** — 24,670 · 327×43 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **L** — 24,670 · 56×43 · 세로 쌓기 간격 4
      - **넷플릭스** "넷플릭스" — 24,670 · 56×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **Sub** — 24,695 · 48×18 · 가로 쌓기 간격 8/CENTER
        - **정기결제** "정기결제" — 24,695 · 48×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **21,000원** "21,000원" — 288,681 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 08 결제 12건 중 6건을 보여주고 있어요  (틀: List)

![결제 12건 중 6건을 보여주고 있어요](<08 결제 12건 중 6건을 보여주고 있어요.png>)

- "결제 12건 중 6건을 보여주고 있어요" — 24,737 · 177×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,794 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
