# A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저) — 화면 구성

- 노드 `440:2463` · 375×1270 (세로 1270 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1270 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저).png](<../A2-D 맞는 카드 · 기준금액 넘은 뒤 (체크카드 먼저).png>)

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

### 03 Frame (체크카드)  (틀: Content)

![Frame](<03 Frame (체크카드).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "체크카드" · "로 쓰면" · "공제를 2배 받아요" · "연말정산 분석 결과 · 기준금액을 넘었어요"

### 04 Frame (한 달 평균)  (틀: Content)

![Frame](<04 Frame (한 달 평균).png>)

- 0,210 · 375×356 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Spend Summary** — 24,218 · 327×348 · 세로 쌓기 간격 8 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **Frame** — 48,242 · 279×36 · 가로 쌓기 여백 0/0/8/0/CENTER
      - **한 달 평균** "한 달 평균" — 48,245 · 202×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
      - **120만 원** "120만 원" — 250,242 · 77×28 · 글자 Title 3/Bold = Pretendard Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Frame** — 48,286 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 48,296 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **외식** "외식" — 104,303 · 151×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 271,294 · 56×44 · 세로 쌓기/MAX
        - **30만 원** "30만 원" — 271,294 · 56×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **25%** "25%" — 300,320 · 27×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,354 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,364 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑** "온라인쇼핑" — 104,371 · 151×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 271,362 · 56×44 · 세로 쌓기/MAX
        - **24만 원** "24만 원" — 271,362 · 56×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **20%** "20%" — 300,388 · 27×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,422 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=마트` · 48,432 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **마트** "마트" — 104,439 · 151×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 271,430 · 56×44 · 세로 쌓기/MAX
        - **18만 원** "18만 원" — 271,430 · 56×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **15%** "15%" — 300,456 · 27×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 48,490 · 279×60 · 가로 쌓기 간격 16 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=기타` · 48,500 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **기타** "기타" — 104,507 · 151×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 271,498 · 56×44 · 세로 쌓기/MAX
        - **48만 원** "48만 원" — 271,498 · 56×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **40%** "40%" — 300,524 · 27×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Frame (체크카드)  (틀: Content)

![Frame](<05 Frame (체크카드).png>)

- 0,566 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **체크카드** "체크카드" — 24,590 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 06 Frame (iM A 체크카드)  (틀: Content)

![Frame](<06 Frame (iM A 체크카드).png>)

- 0,631 · 375×221 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,631 · 327×221 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 48,655 · 279×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=M` · 48,655 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,673 · 187×85 · 세로 쌓기 간격 8
        - **iM A 체크카드** "iM A 체크카드" — 140,673 · 187×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
        - **1년 10만 원** "1년 10만 원" — 140,704 · 187×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 8,335원** "다음 달 8,335원" — 140,740 · 187×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **Rectangle** — 48,791 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,808 · 279×28 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=OTT` · 48,808 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑에서 가장 많이 받아요** "온라인쇼핑에서 가장 많이 받아요" — 84,813 · 215×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,812 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A3 추천 카드 상세**
  - Frame → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A3 추천 카드 상세**

### 07 Frame (신용카드)  (틀: Content)

![Frame](<07 Frame (신용카드).png>)

- 0,852 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **신용카드** "신용카드" — 24,876 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (iM 트래블 카드)  (틀: Content)

![Frame](<08 Frame (iM 트래블 카드).png>)

- 0,917 · 375×221 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,917 · 327×221 · 세로 쌓기 간격 16 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 48,941 · 279×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=M` · 48,941 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 140,959 · 187×84 · 세로 쌓기 간격 8
        - **name row** — 140,959 · 93×22 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM 트래블 카드"
        - **1년 26.9만 원** "1년 26.9만 원" — 140,989 · 187×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 2.4만 원** "다음 달 2.4만 원" — 140,1025 · 187×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **Rectangle** — 48,1077 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 48,1094 · 279×28 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 48,1094 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑·배달앱에서 가장 많이 받아요** "온라인쇼핑·배달앱에서 가장 많이 받아요" — 84,1099 · 215×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 307,1098 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 트래블 카드 혜택**
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 트래블 카드 혜택**

### 09 Frame (다른 카드도 보기)  (틀: Content)

![Frame](<09 Frame (다른 카드도 보기).png>)

- 0,1138 · 375×98 · 세로 쌓기 여백 16/24/24/24
- 안쪽 구성:
  - **More Cards** — 24,1154 · 327×58 · 가로 쌓기 여백 16/16/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **다른 카드도 보기** "다른 카드도 보기" — 48,1170 · 267×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,1173 · 20×20
- 누르면:
  - More Cards → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H2 카드 상품몰**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1236 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
