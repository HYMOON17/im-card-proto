# V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거 — 화면 구성

- 노드 `664:4431` · 375×1632 (세로 1632 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1632 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거.png](<../V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 홈 · 박연말**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (박연말)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (박연말)**

### 03 Card Hero  (틀: Content)

![Card Hero](<03 Card Hero.png>)

- 0,100 · 375×432 · 세로 쌓기 간격 8 여백 16/24/36/24/CENTER · 배경 그라데이션 #F5F7FC→#F2EDE2
- 안쪽 구성:
  - **온라인쇼핑·OTT·구독·카페 등 할인** "온라인쇼핑·OTT·구독·카페 등 할인" — 52,116 · 272×25 · 글자 Noto Sans KR Bold 18/×1.4 자간 -0.5% #3B82D6 · 정렬 CENTER
  - **iM ZENITH 카드** "iM ZENITH 카드" — 88,149 · 200×39 · 글자 Noto Sans KR Bold 28/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
  - **Tags** — 104,196 · 168×30 · 가로 쌓기 간격 8
    - **Chip 온라인쇼핑** — 104,196 · 82×30 · 가로 쌓기 여백 5/10/5/10 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
      - **온라인쇼핑** "온라인쇼핑" — 115,202 · 60×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Strong #1A1A1A
    - **Chip OTT·구독** — 194,196 · 78×30 · 가로 쌓기 여백 5/10/5/10 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
      - **OTT·구독** "OTT·구독" — 205,202 · 56×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Strong #1A1A1A
  - **spacer** — 183,234 · 10×14
  - **Card ZENITH** — 112,256 · 152×240 · 배경 그림 · 모서리 12

### 04 연회비  (틀: Content)

![연회비](<04 연회비.png>)

- 0,532 · 375×42 · 세로 쌓기 여백 0/24/24/24 · 배경 #F2EDE2
- 안쪽 구성:
  - **Card 연회비** — 24,532 · 327×18 · 세로 쌓기 간격 8/CENTER · 모서리 16
    - **연회비 −117,000원 · 신용카드** "연회비 −117,000원 · 신용카드" — 105,532 · 166×18 · 글자 Noto Sans KR Regular 13/×1.4 Interaction/Inactive #9E9E9E · 정렬 CENTER

### 05 추가 · 예상 혜택  (틀: Content)

![추가 · 예상 혜택](<05 추가 · 예상 혜택.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,574 · 375×171 · 세로 쌓기 간격 8 여백 8/0/24/0
- 안쪽 구성:
  - **Benefit Summary** — 0,582 · 375×139 · 세로 쌓기 간격 8 여백 24/24/24/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **연회비를 뺀 1년 예상 혜택** "연회비를 뺀 1년 예상 혜택" — 24,606 · 327×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
    - **24.1만 원** "24.1만 원" — 24,637 · 327×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Normal #00A18E
    - **연회비 −117,000원 · 다음 달 21,475원** "연회비 −117,000원 · 다음 달 21,475원" — 24,679 · 327×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 AI 안내  (틀: Content)

![AI 안내](<06 AI 안내.png>)

- 0,745 · 375×25 · 세로 쌓기 여백 0/24/8/24
- 안쪽 구성:
  - **AI가 지난 6개월 소비 패턴을 분석하여 적용한 가상 계산이에요** "AI가 지난 6개월 소비 패턴을 분석하여 적용한 가상 계산이에요" — 24,745 · 327×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Alternative #9E9E9E

### 07 추가 · 왜 이 카드인가요  (틀: Content)

![추가 · 왜 이 카드인가요](<07 추가 · 왜 이 카드인가요.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,770 · 375×407 · 세로 쌓기 간격 16 여백 24/24/8/24
- 안쪽 구성:
  - **왜 이 카드를 추천했나요** "왜 이 카드를 추천했나요" — 24,794 · 178×27 · 글자 Noto Sans KR Bold 18/×1.5 #1A1A1A
  - **1·2위 비교** — 24,837 · 327×86 · 세로 쌓기 간격 12
    - **iM ZENITH 카드** — 24,837 · 327×37 · 세로 쌓기 간격 6
      - **top** — 24,837 · 327×23 · 가로 쌓기 정렬 SPACE_BETWEEN
        - **iM ZENITH 카드** "iM ZENITH 카드" — 24,837 · 108×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A
        - **24.1만 원** "24.1만 원" — 288,837 · 63×23 · 글자 Noto Sans KR Bold 15/×1.5 #00A18E
      - **bar** — 24,866 · 327×8 · 배경 #F0F3F3 · 모서리 4
        - **값** — 24,866 · 327×8 · 배경 #00A18E · 모서리 4
    - **iM 트래블 카드** — 24,886 · 327×37 · 세로 쌓기 간격 6
      - **top** — 24,886 · 327×23 · 가로 쌓기 정렬 SPACE_BETWEEN
        - **iM 트래블 카드** "iM 트래블 카드" — 24,886 · 93×23 · 글자 Noto Sans KR Regular 15/×1.5 #757575
        - **23.4만 원** "23.4만 원" — 288,886 · 63×23 · 글자 Noto Sans KR Bold 15/×1.5 #757575
      - **bar** — 24,915 · 327×8 · 배경 #F0F3F3 · 모서리 4
        - **값** — 24,915 · 317×8 · 배경 #C4CACF · 모서리 4
  - **계산에 넣은 조건** — 24,939 · 327×230 · 세로 쌓기 간격 12 여백 16/16/16/16 · 배경 #F5F7F7 · 모서리 12
    - **계산에 넣은 조건** "계산에 넣은 조건" — 40,955 · 97×21 · 글자 Noto Sans KR Bold 14/×1.5 #1A1A1A
    - **마일리지** — 40,988 · 295×43 · 세로 쌓기 간격 2
      - **row** — 40,988 · 295×21 · 가로 쌓기 정렬 SPACE_BETWEEN
        - **마일리지** "마일리지" — 40,988 · 52×21 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
        - **13.8만 원** "13.8만 원" — 276,988 · 59×21 · 글자 Noto Sans KR Bold 14/×1.5 #1A1A1A
      - **1년 9,202마일 × 1마일 15원** "1년 9,202마일 × 1마일 15원" — 40,1011 · 158×20 · 글자 Noto Sans KR Regular 13/×1.5 #9E9E9E
    - **바우처** — 40,1043 · 295×43 · 세로 쌓기 간격 2
      - **row** — 40,1043 · 295×21 · 가로 쌓기 정렬 SPACE_BETWEEN
        - **바우처** "바우처" — 40,1043 · 39×21 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D
        - **10만 원** "10만 원" — 289,1043 · 46×21 · 글자 Noto Sans KR Bold 14/×1.5 #1A1A1A
      - **1년에 한 번 쓴다고 봤어요** "1년에 한 번 쓴다고 봤어요" — 40,1066 · 139×20 · 글자 Noto Sans KR Regular 13/×1.5 #9E9E9E
    - **divider** — 40,1098 · 295×1 · 배경 #E5E8EB
    - **바우처를 쓰지 않으면 iM 트래블 카드가 1년 9.3만 원 더 유리해요** "바우처를 쓰지 않으면 / iM 트래블 카드가 1년 9.3만 원 더 유리해요" — 40,1111 · 295×42 · 글자 Noto Sans KR Regular 14/×1.5 #4D4D4D

### 08 Frame (이런 곳에서 혜택 받아요)  (틀: Content)

![Frame](<08 Frame (이런 곳에서 혜택 받아요).png>)

- 0,1177 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **이런 곳에서 혜택 받아요** "이런 곳에서 혜택 받아요" — 24,1201 · 327×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 09 Frame (온라인쇼핑)  (틀: Content)

![Frame](<09 Frame (온라인쇼핑).png>)

- 0,1242 · 375×114 · 가로 쌓기 여백 8/16/24/16
- 안쪽 구성:
  - **Tile 온라인쇼핑** — 16,1250 · 172×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 78,1258 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **온라인쇼핑** "온라인쇼핑" — 72,1314 · 60×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 Label/Strong #1A1A1A
  - **Tile 카페** — 188,1250 · 172×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 249,1258 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **카페** "카페" — 261,1314 · 24×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A

### 10 Element/Divider  (틀: Content)

![Element/Divider](<10 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,1356 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 11 List/Cell  (틀: Content)

![List/Cell](<11 List_Cell.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,1376 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "혜택 자세히 보기"

### 12 추가 · 계산 근거  (틀: Content)

![추가 · 계산 근거](<12 추가 · 계산 근거.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,1443 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "예상 혜택은 이렇게 계산했어요"
- 누르면:
  - 추가 · 계산 근거 → 누르기 · 화면 이동 (바로) → **V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시**

### 13 Button/Bottom CTA

![Button/Bottom CTA](<13 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,1510 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "카드 신청"

### 14 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1598 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
