# V3 · A2 내 소비에 맞는 카드 (박연말) · 2위와 차이 — 화면 구성

- 노드 `670:4490` · 375×1436 (세로 1436 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1436 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [V3 · A2 내 소비에 맞는 카드 (박연말) · 2위와 차이.png](<../V3 · A2 내 소비에 맞는 카드 (박연말) · 2위와 차이.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (아래에서 올라옴 0.3초 GENTLE_SPRING) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (지금 소비 그대로)  (틀: Content)

![Frame](<03 Frame (지금 소비 그대로).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "지금 소비 그대로" · "," · "혜택을 더 받을 수 있어요" · "AI가 지난 6개월 소비 패턴을 분석하여 적용한 가상 계산이에요"

### 04 Frame (한 달 평균)  (틀: Content)

![Frame](<04 Frame (한 달 평균).png>)

- 0,210 · 375×356 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Spend Summary** — 24,218 · 327×348 · 세로 쌓기 간격 8 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **Frame** — 48,242 · 279×36 · 가로 쌓기 여백 0/0/8/0/CENTER
      - **한 달 평균** "한 달 평균" — 48,245 · 184×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
      - **124.8만 원** "124.8만 원" — 232,242 · 95×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Frame** — 48,286 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,296 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑** "온라인쇼핑" — 104,303 · 136×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,294 · 71×44 · 세로 쌓기/MAX
        - **27.5만 원** "27.5만 원" — 256,294 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **22%** "22%" — 300,320 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,354 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 48,364 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **음식점** "음식점" — 104,371 · 136×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,362 · 71×44 · 세로 쌓기/MAX
        - **26.6만 원** "26.6만 원" — 256,362 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **21%** "21%" — 300,388 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,422 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,432 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **대형마트** "대형마트" — 104,439 · 136×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,430 · 71×44 · 세로 쌓기/MAX
        - **19.8만 원** "19.8만 원" — 256,430 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **16%** "16%" — 300,456 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,490 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=기타` · 48,500 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **기타** "기타" — 104,507 · 136×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,498 · 71×44 · 세로 쌓기/MAX
        - **50.8만 원** "50.8만 원" — 256,498 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **41%** "41%" — 300,524 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Frame (신용카드)  (틀: Content)

![Frame](<05 Frame (신용카드).png>)

- 0,566 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **신용카드** "신용카드" — 24,590 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 06 Frame (iM ZENITH 카드)  (틀: Content)

![Frame](<06 Frame (iM ZENITH 카드).png>)

- 0,631 · 375×303 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,631 · 327×303 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 48,655 · 279×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=M` · 48,655 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,673 · 187×85 · 세로 쌓기 간격 8
        - **name row** — 140,673 · 104×23 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM ZENITH 카드"
        - **1년 24.1만 원** "1년 24.1만 원" — 140,704 · 187×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 2.1만 원** "다음 달 2.1만 원" — 140,740 · 187×18 · 글자 Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **2위와 차이** — 48,791 · 279×66 · 가로 쌓기 여백 12/16/12/16 · 배경 #F5F7F7 · 모서리 12
      - **두 번째로 맞는 iM 트래블 카드보다 1년 7,170원 더 받아요** "두 번째로 맞는 iM 트래블 카드보다 / 1년 7,170원 더 받아요" — 64,803 · 247×42 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
    - **Rectangle** — 48,873 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,890 · 279×28 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,890 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑·카페에서 가장 많이 받아요** "온라인쇼핑·카페에서 가장 많이 받아요" — 84,895 · 215×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,894 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 화면 이동 (바로) → **V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거**

### 07 Frame (체크카드)  (틀: Content)

![Frame](<07 Frame (체크카드).png>)

- 0,934 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **체크카드** "체크카드" — 24,958 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (보유 중)  (틀: Content)

![Frame](<08 Frame (보유 중).png>)

- 0,999 · 375×305 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,999 · 327×305 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **Frame** — 48,1023 · 279×122 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=M` · 48,1024 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,1023 · 187×122 · 세로 쌓기 간격 8
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 140,1023 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
        - **iM A 체크카드** "iM A 체크카드" — 140,1057 · 187×26 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
        - **1년 10.3만 원** "1년 10.3만 원" — 140,1091 · 187×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 8,603원** "다음 달 8,603원" — 140,1127 · 187×18 · 글자 Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **2위와 차이** — 48,1161 · 279×66 · 가로 쌓기 여백 12/16/12/16 · 배경 #F5F7F7 · 모서리 12
      - **두 번째로 맞는 iM 똑디 체크카드보다 1년 4만 원 더 받아요** "두 번째로 맞는 iM 똑디 체크카드보다 / 1년 4만 원 더 받아요" — 64,1173 · 247×42 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
    - **Rectangle** — 48,1243 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,1260 · 279×28 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=OTT` · 48,1260 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑·배달에서 가장 많이 받아요** "온라인쇼핑·배달에서 가장 많이 받아요" — 84,1265 · 215×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,1264 · 20×20

### 09 Frame (다른 카드도 보기)  (틀: Content)

![Frame](<09 Frame (다른 카드도 보기).png>)

- 0,1304 · 375×98 · 세로 쌓기 여백 16/24/24/24
- 안쪽 구성:
  - **More Cards** — 24,1320 · 327×58 · 가로 쌓기 여백 16/16/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **다른 카드도 보기** "다른 카드도 보기" — 48,1336 · 267×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,1339 · 20×20

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1402 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
