# X7 카드 상세 · iM BIZ 소호(SOHO)카드 — 화면 구성

- 노드 `524:3441` · 375×1427 (세로 1427 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1427 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X7 카드 상세 · iM BIZ 소호(SOHO)카드.png](<../X7 카드 상세 · iM BIZ 소호(SOHO)카드.png>)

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

### 03 Hero  (틀: Content)

![Hero](<03 Hero.png>)

- 24,108 · 327×301 · 세로 쌓기 간격 16 여백 24/0/24/0/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
- 안쪽 구성:
  - **Card Art · 소호** — 140,132 · 96×152 · 배경 그라데이션 #05241F→#008C75 · 모서리 8
    - **iM BIZ** "iM BIZ" — 150,142 · 31×12 · 글자 Noto Sans KR Bold 10/100% #FFFFFF
    - **SOHO** "SOHO" — 150,250 · 47×19 · 글자 Noto Sans KR Bold 16/100% #E2F15E
  - **Name** — 71,300 · 233×85 · 세로 쌓기 간격 8/CENTER
    - **신용카드 · BC · VISA** "신용카드 · BC · VISA" — 129,300 · 118×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **iM BIZ 소호(SOHO)카드** "iM BIZ 소호(SOHO)카드" — 71,326 · 233×31 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
    - **전월 실적 조건 없이 받는 사업자 혜택** "전월 실적 조건 없이 받는 사업자 혜택" — 82,365 · 212×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 04 Summary  (틀: Content)

![Summary](<04 Summary.png>)

- 24,433 · 327×92 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **KV 연회비** — 24,433 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **연회비** "연회비" — 24,433 · 39×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **면제** "면제" — 325,433 · 26×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 전월 실적** — 24,469 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **전월 실적** "전월 실적" — 24,469 · 55×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **조건 없음** "조건 없음" — 296,469 · 55×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 후불교통** — 24,505 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **발급 대상** "발급 대상" — 24,505 · 55×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **개인사업자** "개인사업자" — 286,505 · 65×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT

### 05 Benefits  (틀: Content)

![Benefits](<05 Benefits.png>)

- 24,549 · 327×489 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **주요 혜택** "주요 혜택" — 24,549 · 67×24 · 글자 Noto Sans KR Bold 17/×1.4 Label/Strong #1A1A1A
  - **Benefit 온라인 쇼핑** — 24,589 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,606 · 253×43 · 세로 쌓기 간격 4
      - **온라인 쇼핑** "온라인 쇼핑" — 41,606 · 73×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **쿠팡 · G마켓 · 11번가 등** "쿠팡 · G마켓 · 11번가 등" — 41,631 · 253×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **1.5%** "1.5%" — 294,617 · 40×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 주유** — 24,682 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,699 · 202×43 · 세로 쌓기 간격 4
      - **주유** "주유" — 41,699 · 28×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **5 · 10 · 15 · 20 · 25 · 30일 주유** "5 · 10 · 15 · 20 · 25 · 30일 주유" — 41,724 · 202×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **리터당 100원** "리터당 100원" — 243,710 · 91×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 택시** — 24,775 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,792 · 268×43 · 세로 쌓기 간격 4
      - **택시** "택시" — 41,792 · 28×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **카카오 T 포함** "카카오 T 포함" — 41,817 · 268×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **1%** "1%" — 309,803 · 25×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 부가세 환급 지원** — 24,868 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,885 · 263×43 · 세로 쌓기 간격 4
      - **부가세 환급 지원** "부가세 환급 지원" — 41,885 · 104×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **카드 내역으로 신고 자료 정리** "카드 내역으로 신고 자료 정리" — 41,910 · 263×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **무료** "무료" — 304,896 · 30×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 상권 분석** — 24,961 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,978 · 263×43 · 세로 쌓기 간격 4
      - **상권 분석** "상권 분석" — 41,978 · 59×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **월 10회** "월 10회" — 41,1003 · 263×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **무료** "무료" — 304,989 · 30×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E

### 06 Notes  (틀: Content)

![Notes](<06 Notes.png>)

- 24,1062 · 327×153 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **꼭 확인하세요** "꼭 확인하세요" — 24,1062 · 87×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **· 주유 할인은 하루 1번, 한 달 3번까지예요 (1번에 10만 원 한도)** "· 주유 할인은 하루 1번, 한 달 3번까지예요 (1번에 10만 원 한도)" — 24,1091 · 327×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **· 홈택스에 사업용 카드로 등록하면 5월 신고 때 경비 내역을 불러올 수 있어요** "· 홈택스에 사업용 카드로 등록하면 5월 신고 때 경비 내역을 불러올 수 있어요" — 24,1135 · 327×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **· 부가세 환급 지원 · 상권 분석은 제휴 사이트에서 가입 후 써요** "· 부가세 환급 지원 · 상권 분석은 제휴 사이트에서 가입 후 써요" — 24,1179 · 327×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 07 Docs  (틀: Content)

![Docs](<07 Docs.png>)

- 24,1239 · 327×48 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Doc 상품설명서** — 24,1239 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 71,1253 · 65×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
  - **Doc 약관** — 192,1239 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **약관** "약관" — 258,1253 · 26×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Doc 상품설명서 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X3 상품설명서**
  - Doc 약관 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X3 상품설명서**

### 08 Buttons

![Buttons](<08 Buttons.png>)

- 0,1309 · 375×84 · 가로 쌓기 간격 8 여백 16/24/16/24 · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Button 카드 신청** — 24,1325 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **카드 신청하기** "카드 신청하기" — 142,1340 · 92×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF
- 누르면:
  - Button 카드 신청 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 카드 신청 확인 · 소호**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1393 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
