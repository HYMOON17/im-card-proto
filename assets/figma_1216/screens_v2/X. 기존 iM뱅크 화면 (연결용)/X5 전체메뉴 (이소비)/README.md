# X5 전체메뉴 (이소비) — 화면 구성

- 노드 `475:247` · 375×1175 (세로 1175 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1175 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X5 전체메뉴 (이소비).png](<../X5 전체메뉴 (이소비).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Top

![Top](<02 Top.png>)

- 0,44 · 375×60 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Back** "←" — 24,60 · 20×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A · 누르면 동작 있음(화면 전환 표)
  - **전체** "전체" — 60,62 · 34×25 · 글자 Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Back → 누르기 · 뒤로 → **(이전 화면)**

### 03 Search Box  (틀: Content)

![Search Box](<03 Search Box.png>)

- 24,112 · 327×48 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
- 안쪽 구성:
  - **⌕** "⌕" — 40,125 · 11×22 · 글자 Noto Sans KR Bold 16/×1.4 Label/Assistive #B4B4B4
  - **어떤 것을 하고 싶으세요?** "어떤 것을 하고 싶으세요?" — 59,126 · 156×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Assistive #B4B4B4

### 04 Group 연말정산  (틀: Content)

![Group 연말정산](<04 Group 연말정산.png>)

- 24,184 · 327×83 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **연말정산** "연말정산" — 24,184 · 48×18 · 글자 Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
  - **Item 연말정산 준비하기** — 24,210 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **연말정산 준비하기** "연말정산 준비하기" — 24,223 · 122×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
    - **Badge** — 154,225 · 42×19 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Tinted #DFF2EC · 모서리 8
      - **NEW** "NEW" — 162,227 · 26×15 · 글자 Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E
  - **Divider** — 24,266 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4
- 누르면:
  - Item 연말정산 준비하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **상황 · 연말정산 · iM 카드 없음 — 동의**

### 05 Group 카드  (틀: Content)

![Group 카드](<05 Group 카드.png>)

- 24,291 · 327×419 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **카드** "카드" — 24,291 · 24×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Item 카드 가입** — 24,317 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **카드 가입** "카드 가입" — 24,330 · 63×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 이용내역조회** — 24,373 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **이용내역조회** "이용내역조회" — 24,386 · 89×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 실적충족현황** — 24,429 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **실적충족현황** "실적충족현황" — 24,442 · 89×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
    - **Badge** — 121,444 · 42×19 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Tinted #DFF2EC · 모서리 8
      - **NEW** "NEW" — 129,446 · 26×15 · 글자 Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E
  - **Item 내게 맞는 카드 찾기** — 24,485 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **내게 맞는 카드 찾기** "내게 맞는 카드 찾기" — 24,498 · 129×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
    - **Badge** — 161,500 · 42×19 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Tinted #DFF2EC · 모서리 8
      - **NEW** "NEW" — 169,502 · 26×15 · 글자 Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E
  - **Item 결제예정금액 조회** — 24,541 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **결제예정금액 조회** "결제예정금액 조회" — 24,554 · 122×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 한도조회/변경** — 24,597 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **한도조회/변경** "한도조회/변경" — 24,610 · 95×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 분실신고** — 24,653 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **분실신고** "분실신고" — 24,666 · 59×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Divider** — 24,709 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4
- 누르면:
  - Item 카드 가입 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 H2 카드 상품몰**
  - Item 이용내역조회 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 실적충족현황 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **P2 시트 · 다른 카드사 소비 불러오기**
  - Item 내게 맞는 카드 찾기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 A1 AI 소비 분석 중**
  - Item 결제예정금액 조회 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 한도조회/변경 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 분실신고 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Group 조회·관리  (틀: Content)

![Group 조회·관리](<06 Group 조회·관리.png>)

- 24,734 · 327×139 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **조회·관리** "조회·관리" — 24,734 · 56×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Item 전체계좌조회** — 24,760 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **전체계좌조회** "전체계좌조회" — 24,773 · 89×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 거래내역조회** — 24,816 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **거래내역조회** "거래내역조회" — 24,829 · 89×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Divider** — 24,872 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4
- 누르면:
  - Item 전체계좌조회 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 거래내역조회 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 07 Group 이체  (틀: Content)

![Group 이체](<07 Group 이체.png>)

- 24,897 · 327×139 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **이체** "이체" — 24,897 · 24×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
  - **Item 계좌이체** — 24,923 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **계좌이체** "계좌이체" — 24,936 · 59×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Item 자동이체** — 24,979 · 327×48 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
    - **자동이체** "자동이체" — 24,992 · 59×22 · 글자 Noto Sans KR Regular 16/×1.4 Label/Strong #1A1A1A
  - **Divider** — 24,1035 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4
- 누르면:
  - Item 계좌이체 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 자동이체 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 08 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<08 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=홈` · 0,1076 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Tab / 홈 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 홈 · 이소비 (iM 카드 없음)**
  - Tab / 상품 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H1 상품 탭**
  - Tab / 혜택 (Navigation/Bottom Navigation 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab / 전체 (Navigation/Bottom Navigation 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1141 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
