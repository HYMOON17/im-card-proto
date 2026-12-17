# V3 · A2 내 소비에 맞는 카드 (김실적) · 2위와 차이 — 화면 구성

- 노드 `664:4181` · 375×1450 (세로 1450 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1450 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [V3 · A2 내 소비에 맞는 카드 (김실적) · 2위와 차이.png](<../V3 · A2 내 소비에 맞는 카드 (김실적) · 2위와 차이.png>)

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
      - **한 달 평균** "한 달 평균" — 48,245 · 196×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
      - **81.8만 원** "81.8만 원" — 244,242 · 83×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Frame** — 48,286 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 48,296 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **음식점** "음식점" — 104,303 · 136×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,294 · 71×44 · 세로 쌓기/MAX
        - **17.5만 원** "17.5만 원" — 256,294 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **21%** "21%" — 300,320 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,354 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,364 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑** "온라인쇼핑" — 104,371 · 136×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,362 · 71×44 · 세로 쌓기/MAX
        - **11.3만 원** "11.3만 원" — 256,362 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **14%** "14%" — 300,388 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,422 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 48,432 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **카페** "카페" — 104,439 · 161×26 · 글자 Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 281,430 · 46×44 · 세로 쌓기/MAX
        - **8만 원** "8만 원" — 281,430 · 46×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **10%** "10%" — 300,456 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,490 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=기타` · 48,500 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **기타** "기타" — 104,507 · 136×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 256,498 · 71×44 · 세로 쌓기/MAX
        - **45.1만 원** "45.1만 원" — 256,498 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **55%** "55%" — 300,524 · 27×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Frame (신용카드)  (틀: Content)

![Frame](<05 Frame (신용카드).png>)

- 0,566 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **신용카드** "신용카드" — 24,590 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 06 Frame (iM 트래블 카드)  (틀: Content)

![Frame](<06 Frame (iM 트래블 카드).png>)

- 0,631 · 375×311 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,631 · 327×311 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 48,655 · 279×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=M` · 48,655 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,673 · 187×85 · 세로 쌓기 간격 8
        - **name row** — 140,673 · 93×23 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM 트래블 카드"
        - **1년 19.9만 원** "1년 19.9만 원" — 140,704 · 187×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 1.8만 원** "다음 달 1.8만 원" — 140,740 · 187×18 · 글자 Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **2위와 차이** — 48,791 · 279×66 · 가로 쌓기 여백 12/16/12/16 · 배경 #F5F7F7 · 모서리 12
      - **두 번째로 맞는 iM UntacT 카드보다 1년 4.1만 원 더 받아요** "두 번째로 맞는 iM UntacT 카드보다 / 1년 4.1만 원 더 받아요" — 64,803 · 247×42 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
    - **Rectangle** — 48,873 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,890 · 279×36 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,894 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑·이동통신에서 가장 많이 받아요** "온라인쇼핑·이동통신에서 / 가장 많이 받아요" — 84,890 · 215×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,898 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 화면 이동 (바로) → **V3 · A3 추천 카드 상세 · 트래블 (김실적) · 추천 근거**

### 07 Frame (체크카드)  (틀: Content)

![Frame](<07 Frame (체크카드).png>)

- 0,942 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **체크카드** "체크카드" — 24,966 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (보유 중)  (틀: Content)

![Frame](<08 Frame (보유 중).png>)

- 0,1007 · 375×311 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,1007 · 327×311 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **Frame** — 48,1031 · 279×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=M` · 48,1031 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,1032 · 187×119 · 세로 쌓기 간격 8
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 140,1032 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
        - **iM A 체크카드** "iM A 체크카드" — 140,1066 · 187×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
        - **1년 8.4만 원** "1년 8.4만 원" — 140,1097 · 187×28 · 글자 Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 6,962원** "다음 달 6,962원" — 140,1133 · 187×18 · 글자 Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **2위와 차이** — 48,1167 · 279×66 · 가로 쌓기 여백 12/16/12/16 · 배경 #F5F7F7 · 모서리 12
      - **두 번째로 맞는 iM K-패스 체크카드보다 1년 4.4만 원 더 받아요** "두 번째로 맞는 iM K-패스 체크카드보다 / 1년 4.4만 원 더 받아요" — 64,1179 · 247×42 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
    - **Rectangle** — 48,1249 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,1266 · 279×36 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=OTT` · 48,1270 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑·OTT·구독에서 가장 많이 받아요** "온라인쇼핑·OTT·구독에서 / 가장 많이 받아요" — 84,1266 · 215×36 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,1274 · 20×20

### 09 Frame (다른 카드도 보기)  (틀: Content)

![Frame](<09 Frame (다른 카드도 보기).png>)

- 0,1318 · 375×98 · 세로 쌓기 여백 16/24/24/24
- 안쪽 구성:
  - **More Cards** — 24,1334 · 327×58 · 가로 쌓기 여백 16/16/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **다른 카드도 보기** "다른 카드도 보기" — 48,1350 · 267×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,1353 · 20×20

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1416 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
