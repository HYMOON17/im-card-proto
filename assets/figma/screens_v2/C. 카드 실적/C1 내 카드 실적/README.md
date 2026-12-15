# C1 내 카드 실적 — 화면 구성

- 노드 `222:859` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1 내 카드 실적.png](<../C1 내 카드 실적.png>)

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

### 03 Frame (K-패스)  (틀: Content)

![Frame](<03 Frame (K-패스).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Orange` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "K-패스" · "실적이" · "2.5만 원 부족할 것 같아요" · "평소처럼 쓰면 월말 27.5만 원 · 목표 30만 원"

### 04 Frame (12월 카드 실적)  (틀: Content)

![Frame](<04 Frame (12월 카드 실적).png>)

- 0,210 · 375×57 · 가로 쌓기 간격 8 여백 20/24/12/24/CENTER
- 안쪽 구성:
  - **12월 카드 실적** "12월 카드 실적" — 24,230 · 236×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **12월 15일 기준** "12월 15일 기준" — 268,234 · 83×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Frame (iM A 체크카드)  (틀: Content)

![Frame](<05 Frame (iM A 체크카드).png>)

- 0,267 · 375×402 · 세로 쌓기 간격 12 여백 0/24/28/24
- 안쪽 구성:
  - **Card Block** — 24,267 · 327×164 · 세로 쌓기 간격 16 여백 20/20/20/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 44,287 · 287×63 · 가로 쌓기 간격 12/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 44,287 · 40×63 · 배경 그림 · 모서리 4
      - **Frame** — 96,291 · 203×56 · 세로 쌓기 간격 4
        - **iM A 체크카드** "iM A 체크카드" — 96,291 · 203×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 96,321 · 58×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "충족"
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 311,309 · 20×20
    - **Chart/Gauge** — 부품 `Chart/Gauge · Color=Primary` · 44,366 · 287×45 · 세로 쌓기 간격 8
      - 부품 안 글: "인정 실적" · "38.7 / 30만 원"
  - **Card Block** — 24,443 · 327×198 · 세로 쌓기 간격 16 여백 20/20/20/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 44,463 · 287×63 · 가로 쌓기 간격 12/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=S` · 44,463 · 40×63 · 배경 그림 · 모서리 4
      - **Frame** — 96,467 · 203×56 · 세로 쌓기 간격 4
        - **iM K-패스 카드** "iM K-패스 카드" — 96,467 · 203×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Short` · 96,497 · 85×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "부족 예상"
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 311,485 · 20×20
    - **Chart/Gauge** — 부품 `Chart/Gauge · Color=Cautionary` · 44,542 · 287×45 · 세로 쌓기 간격 8
      - 부품 안 글: "인정 실적" · "13.3 / 30만 원"
    - **평소처럼 쓰면 월말 27.5만 원 ·** "평소처럼 쓰면 월말에 2.5만 원 부족해요" — 44,603 · 287×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Card Block → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**

### 06 Spacer

![Spacer](<06 Spacer.png>)

- 0,669 · 375×109 · 배경 Background/Normal/Alternative #F0F3F3

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
