# S2-3 카드 상세 – iM 트래블 카드 — 화면 구성

- 노드 `56:757` · 375×2353 (세로 2353 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×2353 · 세로 쌓기 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S2-3 카드 상세 – iM 트래블 카드.png](<../S2-3 카드 상세 – iM 트래블 카드.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "iM 트래블 카드"

### 03 Card Hero  (틀: Content)

![Card Hero](<03 Card Hero.png>)

- 24,116 · 327×277 · 세로 쌓기 간격 8/CENTER
- 안쪽 구성:
  - **Card Image** — 부품 `Card/Card Image · Size=Large` · 48,116 · 280×176 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 16 (Radius/Scale/16)
    - 부품 안 글: "TRAVEL"
  - **Card Name** "iM 트래블 카드" — 129,300 · 118×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A · 정렬 CENTER
  - **Card Meta** "1위 · 신용 · 연회비 14,000원" — 103,336 · 170×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 CENTER
  - **Assumption Badge** — 부품 `Badge/Content Badge · Status=Pending` · 134,367 · 108×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "가정 비중 높음"

### 04 Net Benefit Card  (틀: Content)

![Net Benefit Card](<04 Net Benefit Card.png>)

- 24,413 · 327×226 · 세로 쌓기 간격 12 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Label Row** — 48,437 · 279×23 · 가로 쌓기 간격 4/CENTER
    - **Label** "연간 예상 순혜택" — 48,437 · 99×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
    - **Icon/info** — 부품 `Icon/Info` · 151,440 · 18×18
  - **Annual Net** "269,150원" — 48,472 · 130×38 · 글자 Display 1/Bold = Inter Regular 12/100% Primary/Normal #00A18E
  - **Confirmed vs Assumed** — 부품 `Chart/Gauge · Color=Primary` · 48,522 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "확정 145,870원 · 가정 123,280원"
  - **Disclaimer** "현재 카드 조건을 지난 6개월 소비에 적용한 가상 계산이에요" — 48,579 · 279×36 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 05 Breakdown Card  (틀: Content)

![Breakdown Card](<05 Breakdown Card.png>)

- 24,659 · 327×275 · 세로 쌓기 간격 12 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title Row** — 48,683 · 279×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **Title** "어떻게 계산했나요" — 48,683 · 128×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Card Benefit** — 부품 `List/Key Value · Emphasis=False` · 48,720 · 279×68 · 세로 쌓기
    - 부품 안 글: "카드 혜택 (연간 환산)" · "+283,150원" · "가정 123,280원 포함"
  - **Annual Fee** — 부품 `List/Key Value · Emphasis=False` · 48,800 · 279×48 · 세로 쌓기
    - 부품 안 글: "연회비" · "−14,000원"
  - **Net Total** — 부품 `List/Key Value · Emphasis=True` · 48,860 · 279×50 · 세로 쌓기
    - 부품 안 글: "연간 예상 순혜택" · "269,150원"

### 06 Category Benefit Card  (틀: Content)

![Category Benefit Card](<06 Category Benefit Card.png>)

- 24,954 · 327×561 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title Row** — 48,978 · 279×25 · 세로 쌓기 간격 4
    - **Title** "업종별 예상 혜택 (연간)" — 48,978 · 166×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Meta** "진한 색 확정 · 연한 색 가정" — 48,1007 · 136×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Category / 온라인쇼핑** — 부품 `Chart/Gauge · Color=Primary` · 48,1019 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "온라인쇼핑" · "61,480원"
  - **Category / 이동통신** — 부품 `Chart/Gauge · Color=Primary` · 48,1080 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "이동통신" · "58,300원"
  - **Category / OTT·구독** — 부품 `Chart/Gauge · Color=Primary` · 48,1141 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "OTT·구독" · "45,820원"
  - **Category / 배달** — 부품 `Chart/Gauge · Color=Primary` · 48,1202 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "배달" · "45,600원"
  - **Category / 뷰티·생활용품** — 부품 `Chart/Gauge · Color=Primary` · 48,1263 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "뷰티·생활용품" · "29,010원"
  - **Category / 여행 플랫폼** — 부품 `Chart/Gauge · Color=Primary` · 48,1324 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "여행 플랫폼" · "23,000원"
  - **Category / 카페** — 부품 `Chart/Gauge · Color=Primary` · 48,1385 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "카페" · "15,580원"
  - **Category / 편의점** — 부품 `Chart/Gauge · Color=Primary` · 48,1446 · 279×45 · 세로 쌓기 간격 8
    - 부품 안 글: "편의점" · "4,360원"

### 07 Monthly Simulation Card  (틀: Content)

![Monthly Simulation Card](<07 Monthly Simulation Card.png>)

- 24,1535 · 327×288 · 세로 쌓기 간격 12 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title Row** — 48,1559 · 279×25 · 세로 쌓기 간격 4
    - **Title** "월별 시뮬레이션" — 48,1559 · 113×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Meta** "6월 ~ 11월 소비 기준" — 48,1588 · 108×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Monthly Chart** — 부품 `Chart/Monthly Simulation · Color=Primary` · 48,1596 · 279×165 · 가로 쌓기 정렬 SPACE_BETWEEN/MAX
    - 부품 안 글: "27,660" · "6월" · "23,280" · "7월" · "15,000" · "8월" · "20,450" · "9월" · "27,910" · "10월" · "27,275" · "11월"
  - **Cap Hit Badge** — 부품 `Badge/Content Badge · Status=Short` · 48,1773 · 233×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "6월 한도 도달 · 전월 60만 원 이상 구간"

### 08 Assumption Select  (틀: Content)

![Assumption Select](<08 Assumption Select.png>)

- 부품 `Textinput/Select Box` · 24,1843 · 327×74 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 부품 안 글: "가정 바꾸기" · "1마일 가치 15원"

### 09 Excluded Benefits Card  (틀: Content)

![Excluded Benefits Card](<09 Excluded Benefits Card.png>)

- 24,1937 · 327×224 · 세로 쌓기 간격 12 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title Row** — 48,1961 · 279×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **Title** "계산 제외 혜택" — 48,1961 · 102×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Excluded Item** "· '내 외화 머니' 해외 이용 수수료 면제(해외 이용)" — 48,1998 · 279×46 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Excluded Item** "· 해외 이용(국내 데이터만 사용)" — 48,2056 · 279×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Excluded Item** "· 신규 발급 특례(수령월 포함 다음 달까지 30만 원 구간 혜택)" — 48,2091 · 279×46 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575

### 10 Demo Note  (틀: Content)

![Demo Note](<10 Demo Note.png>)

- "시연용이라 실제로 신청되지 않아요" — 24,2181 · 327×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E · 정렬 CENTER

### 11 Bottom

![Bottom](<11 Bottom.png>)

- 0,2231 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,2231 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "카드 신청 (시연용)"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,2319 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
