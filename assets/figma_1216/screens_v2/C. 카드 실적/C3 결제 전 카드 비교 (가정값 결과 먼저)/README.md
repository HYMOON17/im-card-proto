# C3 결제 전 카드 비교 (가정값 결과 먼저) — 화면 구성

- 노드 `469:142` · 375×713
- 화면 자체: 0,0 · 375×713 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C3 결제 전 카드 비교 (가정값 결과 먼저).png](<../C3 결제 전 카드 비교 (가정값 결과 먼저).png>)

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

- 24,124 · 327×141 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **배달의민족 36,000원 · 원래 쓸 돈** "배달의민족 36,000원 · 원래 쓸 돈" — 24,124 · 182×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **iM K-패스 카드로 결제하면 다음 달 더 받아요** "iM K-패스 카드로 결제하면 / 다음 달 더 받아요" — 24,150 · 245×62 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
  - **+7,016원** "+7,016원" — 24,220 · 135×45 · 글자 Noto Sans KR Bold 32/×1.4 Primary/Normal #00A18E

### 04 Compare  (틀: Content)

![Compare](<04 Compare.png>)

- 24,289 · 327×138 · 세로 쌓기 간격 16 여백 24/16/24/16 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
- 안쪽 구성:
  - **Row iM K-패스 카드** — 41,314 · 293×36 · 세로 쌓기 간격 8
    - **Top** — 41,314 · 293×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
      - **L** — 41,314 · 134×20 · 가로 쌓기 간격 8/CENTER
        - **iM K-패스 카드** "iM K-패스 카드" — 41,314 · 89×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
        - **Tag** — 138,315 · 37×19 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Tinted #DFF2EC · 모서리 8
          - 안쪽 글: "추천"
      - **+7,016원** "+7,016원" — 275,314 · 59×20 · 글자 Noto Sans KR Bold 14/×1.4 Primary/Normal #00A18E
    - **Track** — 41,342 · 293×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
      - **Fill** — 41,342 · 295×8 · 배경 Primary/Normal #00A18E · 모서리 4
  - **Row iM A 체크카드** — 41,366 · 293×36 · 세로 쌓기 간격 8
    - **Top** — 41,366 · 293×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
      - **L** — 41,366 · 151×20 · 가로 쌓기 간격 8/CENTER
        - **iM A 체크카드** "iM A 체크카드" — 41,366 · 84×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
        - **Tag** — 133,367 · 59×19 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Tinted #DFF2EC · 모서리 8
          - 안쪽 글: "지금 카드"
      - **0원** "0원" — 312,366 · 22×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Assistive #B4B4B4
    - **Track** — 41,394 · 293×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4

### 05 Why  (틀: Content)

![Why](<05 Why.png>)

- 24,451 · 327×48 · 세로 쌓기 간격 8 정렬 CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **어떻게 계산했나요 ⓘ** "어떻게 계산했나요 ⓘ" — 24,465 · 133×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Why → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 결제 전 비교 계산 근거**

### 06 Link 조건 바꾸기  (틀: Content)

![Link 조건 바꾸기](<06 Link 조건 바꾸기.png>)

- 24,523 · 327×48 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **결제 금액·가맹점 바꿔서 비교하기** "결제 금액·가맹점 바꿔서 비교하기" — 24,537 · 198×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
  - **›** "›" — 345,536 · 6×22 · 글자 Noto Sans KR Bold 16/×1.4 Label/Assistive #B4B4B4
- 누르면:
  - Link 조건 바꾸기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C3-S 결제 전 카드 비교 · 조건 바꾸기**

### 07 Buttons

![Buttons](<07 Buttons.png>)

- 0,595 · 375×84 · 가로 쌓기 간격 8 여백 16/24/16/24 · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Button 지금 카드 그대로** — 24,611 · 160×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **지금 카드 그대로** "지금 카드 그대로" — 48,626 · 111×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Button K-패스로 결제하기** — 192,611 · 160×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **K-패스로 결제하기** "K-패스로 결제하기" — 210,626 · 123×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF
- 누르면:
  - Button 지금 카드 그대로 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**
  - Button K-패스로 결제하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-M 카드 실적 상세 · K-패스로 옮긴 뒤**

### 08 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,679 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
