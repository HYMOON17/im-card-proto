# X1 카드 상세 · iM 트래블 카드 — 화면 구성

- 노드 `472:20` · 375×1427 (세로 1427 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1427 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X1 카드 상세 · iM 트래블 카드.png](<../X1 카드 상세 · iM 트래블 카드.png>)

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

- 24,108 · 327×301 · 세로 쌓기 간격 16 여백 24/0/24/0/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
- 안쪽 구성:
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=S` · 140,132 · 96×152 · 배경 그림 · 모서리 4
  - **Name** — 117,300 · 141×85 · 세로 쌓기 간격 8/CENTER
    - **신용카드 · BC** "신용카드 · BC" — 149,300 · 78×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **iM 트래블 카드** "iM 트래블 카드" — 119,326 · 137×31 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
    - **일상도 여행도 10% 할인** "일상도 여행도 10% 할인" — 117,365 · 141×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 04 Summary  (틀: Content)

![Summary](<04 Summary.png>)

- 24,433 · 327×92 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **KV 연회비** — 24,433 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **연회비** "연회비" — 24,433 · 39×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **국내 14,000원 · 해외겸용 15,000원** "국내 14,000원 · 해외겸용 15,000원" — 135,433 · 216×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 전월 실적** — 24,469 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **전월 실적** "전월 실적" — 24,469 · 55×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **30만 원 이상** "30만 원 이상" — 276,469 · 75×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT
  - **KV 후불교통** — 24,505 · 327×20 · 가로 쌓기 간격 16 정렬 SPACE_BETWEEN
    - **후불교통** "후불교통" — 24,505 · 52×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **기본 포함** "기본 포함" — 296,505 · 55×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A · 정렬 RIGHT

### 05 Benefits  (틀: Content)

![Benefits](<05 Benefits.png>)

- 24,549 · 327×489 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **주요 혜택** "주요 혜택" — 24,549 · 67×24 · 글자 Noto Sans KR Bold 17/×1.4 Label/Strong #1A1A1A
  - **Benefit 온라인쇼핑·배달앱** — 24,589 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,606 · 258×43 · 세로 쌓기 간격 4
      - **온라인쇼핑·배달앱** "온라인쇼핑·배달앱" — 41,606 · 120×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **쿠팡·컬리·배달의민족 등** "쿠팡·컬리·배달의민족 등" — 41,631 · 258×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **10%** "10%" — 299,617 · 35×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 커피·편의점·생활용품** — 24,682 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,699 · 258×43 · 세로 쌓기 간격 4
      - **커피·편의점·생활용품** "커피·편의점·생활용품" — 41,699 · 142×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **스타벅스·GS25·올리브영 등** "스타벅스·GS25·올리브영 등" — 41,724 · 258×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **10%** "10%" — 299,710 · 35×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 이동통신·스트리밍** — 24,775 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,792 · 258×43 · 세로 쌓기 간격 4
      - **이동통신·스트리밍** "이동통신·스트리밍" — 41,792 · 120×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **SKT·KT·넷플릭스 등** "SKT·KT·넷플릭스 등" — 41,817 · 258×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **10%** "10%" — 299,803 · 35×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 여행·면세점** — 24,868 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,885 · 268×43 · 세로 쌓기 간격 4
      - **여행·면세점** "여행·면세점" — 41,885 · 78×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **항공·면세점·숙박 앱** "항공·면세점·숙박 앱" — 41,910 · 268×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **5%** "5%" — 309,896 · 25×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E
  - **Benefit 공항라운지** — 24,961 · 327×77 · 가로 쌓기 간격 16 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **L** — 41,978 · 263×43 · 세로 쌓기 간격 4
      - **공항라운지** "공항라운지" — 41,978 · 69×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
      - **반기 1회 · 해외겸용(VISA)** "반기 1회 · 해외겸용(VISA)" — 41,1003 · 263×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **무료** "무료" — 304,989 · 30×22 · 글자 Noto Sans KR Bold 16/×1.4 Primary/Normal #00A18E

### 06 Notes  (틀: Content)

![Notes](<06 Notes.png>)

- 24,1062 · 327×135 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **꼭 확인하세요** "꼭 확인하세요" — 24,1062 · 87×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **· 영역별 월 5천 원(전월 60만 원 이상이면 1만 원)까지 할인돼요** "· 영역별 월 5천 원(전월 60만 원 이상이면 1만 원)까지 할인돼요" — 24,1091 · 327×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **· 상품권·공과금·해외 이용 금액은 전월 실적에 들어가지 않아요** "· 상품권·공과금·해외 이용 금액은 전월 실적에 들어가지 않아요" — 24,1135 · 327×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **· 가족카드는 만들 수 없어요** "· 가족카드는 만들 수 없어요" — 24,1179 · 327×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 07 Docs  (틀: Content)

![Docs](<07 Docs.png>)

- 24,1221 · 327×48 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Doc 상품설명서** — 24,1221 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 71,1235 · 65×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
  - **Doc 약관** — 192,1221 · 160×48 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **약관** "약관" — 258,1235 · 26×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Alternative #9E9E9E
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
  - Button 카드 신청 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 카드 신청 확인 · 트래블**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1393 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
