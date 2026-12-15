# A2 내 소비에 맞는 카드 — 화면 구성

- 노드 `225:1079` · 375×1238 (세로 1238 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1238 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [A2 내 소비에 맞는 카드.png](<../A2 내 소비에 맞는 카드.png>)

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

### 03 Frame (지금 소비 그대로)  (틀: Content)

![Frame](<03 Frame (지금 소비 그대로).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "지금 소비 그대로" · "," · "혜택을 더 받을 수 있어요" · "지난 6개월 소비 기준이에요"

### 04 Frame (한 달 평균)  (틀: Content)

![Frame](<04 Frame (한 달 평균).png>)

- 0,210 · 375×332 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Spend Summary** — 24,218 · 327×324 · 세로 쌓기 간격 4 여백 20/20/12/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
    - **Frame** — 44,238 · 287×36 · 가로 쌓기 여백 0/0/8/0/CENTER
      - **한 달 평균** "한 달 평균" — 44,241 · 210×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **120만 원** "120만 원" — 254,238 · 77×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Frame** — 44,278 · 287×60 · 가로 쌓기 간격 12 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 44,288 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **외식** "외식" — 96,295 · 167×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 275,286 · 56×44 · 세로 쌓기/MAX
        - **30만 원** "30만 원" — 275,286 · 56×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **25%** "25%" — 304,312 · 27×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 44,342 · 287×60 · 가로 쌓기 간격 12 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 44,352 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑** "온라인쇼핑" — 96,359 · 167×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 275,350 · 56×44 · 세로 쌓기/MAX
        - **24만 원** "24만 원" — 275,350 · 56×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **20%** "20%" — 304,376 · 27×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 44,406 · 287×60 · 가로 쌓기 간격 12 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=마트` · 44,416 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **마트** "마트" — 96,423 · 167×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 275,414 · 56×44 · 세로 쌓기/MAX
        - **18만 원** "18만 원" — 275,414 · 56×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **15%** "15%" — 304,440 · 27×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 44,470 · 287×60 · 가로 쌓기 간격 12 여백 8/0/8/0/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=기타` · 44,480 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **기타** "기타" — 96,487 · 167×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
      - **Frame** — 275,478 · 56×44 · 세로 쌓기/MAX
        - **48만 원** "48만 원" — 275,478 · 56×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **40%** "40%" — 304,504 · 27×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Frame (신용카드)  (틀: Content)

![Frame](<05 Frame (신용카드).png>)

- 0,542 · 375×65 · 가로 쌓기 간격 8 여백 28/24/12/24/CENTER
- 안쪽 구성:
  - **신용카드** "신용카드" — 24,570 · 327×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 06 Frame (iM 트래블 카드)  (틀: Content)

![Frame](<06 Frame (iM 트래블 카드).png>)

- 0,607 · 375×213 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,607 · 327×213 · 세로 쌓기 간격 14 여백 20/20/16/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 44,627 · 287×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=M` · 44,627 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 136,651 · 195×73 · 세로 쌓기 간격 2
        - **iM 트래블 카드** "iM 트래블 카드" — 136,651 · 195×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
        - **1년 19.9만 원** "1년 19.9만 원" — 136,676 · 195×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 1.8만 원** "다음 달 1.8만 원" — 136,706 · 195×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **Rectangle** — 44,761 · 287×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 44,776 · 287×28 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 44,776 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **외식·배달앱에서 가장 많이 받아요** "외식·배달앱에서 가장 많이 받아요" — 80,781 · 223×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 311,780 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A3 추천 카드 상세**

### 07 Frame (체크카드)  (틀: Content)

![Frame](<07 Frame (체크카드).png>)

- 0,820 · 375×65 · 가로 쌓기 간격 8 여백 28/24/12/24/CENTER
- 안쪽 구성:
  - **체크카드** "체크카드" — 24,848 · 327×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 08 Frame (iM A 체크카드)  (틀: Content)

![Frame](<08 Frame (iM A 체크카드).png>)

- 0,885 · 375×213 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **Recommend Card** — 24,885 · 327×213 · 세로 쌓기 간격 14 여백 20/20/16/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 44,905 · 287×120 · 가로 쌓기 간격 16/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=M` · 44,905 · 76×120 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
      - **Frame** — 136,929 · 195×73 · 세로 쌓기 간격 2
        - **iM A 체크카드** "iM A 체크카드" — 136,929 · 195×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
        - **1년 8.4만 원** "1년 8.4만 원" — 136,954 · 195×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
        - **다음 달 7,000원** "다음 달 7,000원" — 136,984 · 195×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **Rectangle** — 44,1039 · 287×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Frame** — 44,1054 · 287×28 · 가로 쌓기 간격 8/CENTER
      - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=OTT` · 44,1054 · 28×28 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
      - **온라인쇼핑에서 가장 많이 받아요** "온라인쇼핑에서 가장 많이 받아요" — 80,1059 · 223×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 311,1058 · 20×20
- 누르면:
  - Recommend Card → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A3 추천 카드 상세**

### 09 Frame (다른 카드도 보기)  (틀: Content)

![Frame](<09 Frame (다른 카드도 보기).png>)

- 0,1098 · 375×106 · 세로 쌓기 여백 16/24/28/24
- 안쪽 구성:
  - **More Cards** — 24,1114 · 327×62 · 가로 쌓기 여백 18/16/18/20/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **다른 카드도 보기** "다른 카드도 보기" — 44,1132 · 271×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,1135 · 20×20
- 누르면:
  - More Cards → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H2 카드 상품몰**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1204 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
