# X2 카드 상세 · iM ZENITH 카드 — 화면 구성

- 노드 `472:153` · 375×1011 (세로 1011 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1011 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X2 카드 상세 · iM ZENITH 카드.png](<../X2 카드 상세 · iM ZENITH 카드.png>)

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

### 03 Hero  (틀: Content)

![Hero](<03 Hero.png>)

- 24,108 · 327×133 · 세로 쌓기 간격 16 여백 24/0/24/0/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
- 안쪽 구성:
  - **Name** — 83,132 · 209×85 · 세로 쌓기 간격 8/CENTER
    - **신용카드 · 프리미엄** "신용카드 · 프리미엄" — 133,132 · 109×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **iM ZENITH 카드** "iM ZENITH 카드" — 109,158 · 158×31 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
    - **품격 있는 당신을 위한 프리미엄 카드** "품격 있는 당신을 위한 프리미엄 카드" — 83,197 · 209×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 04 Summary  (틀: Content)

![Summary](<04 Summary.png>)

- 24,265 · 327×92 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **KV 연회비** — 24,265 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **연회비** "연회비" — 24,265 · 39×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **117,000원** "117,000원" — 284,265 · 67×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 바우처** — 24,301 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **바우처** "바우처" — 24,301 · 39×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **연 1회 10만 원 상당** "연 1회 10만 원 상당" — 236,301 · 115×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 후불교통** — 24,337 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **후불교통** "후불교통" — 24,337 · 52×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **신청 시 포함** "신청 시 포함" — 280,337 · 71×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT

### 05 Benefits  (틀: Content)

![Benefits](<05 Benefits.png>)

- 24,381 · 327×303 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **주요 혜택** "주요 혜택" — 24,381 · 67×24 · 글자 Noto Sans KR Bold 17/×1.4 Label/Strong #1A1A1A
  - **Benefit 온라인쇼핑·OTT·구독** — 24,421 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,438 · 263×43 · 세로 쌓기 간격 4
      - **온라인쇼핑·OTT·구독** "온라인쇼핑·OTT·구독" — 41,438 · 143×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **쿠팡·넷플릭스 등** "쿠팡·넷플릭스 등" — 41,463 · 263×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **할인** "할인" — 304,449 · 30×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 카페** — 24,514 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,531 · 263×43 · 세로 쌓기 간격 4
      - **카페** "카페" — 41,531 · 28×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **스타벅스 등** "스타벅스 등" — 41,556 · 263×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **할인** "할인" — 304,542 · 30×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 프리미엄 바우처** — 24,607 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,624 · 241×43 · 세로 쌓기 간격 4
      - **프리미엄 바우처** "프리미엄 바우처" — 41,624 · 100×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **호텔·면세점 등 중 택 1** "호텔·면세점 등 중 택 1" — 41,649 · 241×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **10만 원** "10만 원" — 282,635 · 52×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E

### 06 Notes  (틀: Content)

![Notes](<06 Notes.png>)

- 24,708 · 327×73 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **꼭 확인하세요** "꼭 확인하세요" — 24,708 · 87×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **· 혜택과 한도는 전월 실적에 따라 달라져요** "· 혜택과 한도는 전월 실적에 따라 달라져요" — 24,737 · 327×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **· 자세한 내용은 상품설명서에서 볼 수 있어요** "· 자세한 내용은 상품설명서에서 볼 수 있어요" — 24,763 · 327×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 07 Docs  (틀: Content)

![Docs](<07 Docs.png>)

- 24,805 · 327×48 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Doc 상품설명서** — 24,805 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 71,819 · 65×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
  - **Doc 약관** — 192,805 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **약관** "약관" — 258,819 · 26×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Doc 상품설명서 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X3 상품설명서**
  - Doc 약관 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X3 상품설명서**

### 08 Buttons

![Buttons](<08 Buttons.png>)

- 0,893 · 375×84 · 가로 쌓기 간격 8 여백 16/24/16/24 · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Button 카드 신청** — 24,909 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **카드 신청하기** "카드 신청하기" — 142,924 · 92×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF
- 누르면:
  - Button 카드 신청 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 카드 신청 확인 · ZENITH**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,977 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
