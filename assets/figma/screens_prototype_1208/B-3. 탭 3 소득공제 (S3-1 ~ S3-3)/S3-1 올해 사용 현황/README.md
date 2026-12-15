# S3-1 올해 사용 현황 — 화면 구성

- 노드 `57:1003` · 375×1160 (세로 1160 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1160 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S3-1 올해 사용 현황.png](<../S3-1 올해 사용 현황.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Main` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF

### 03 Persona Header  (틀: Content)

![Persona Header](<03 Persona Header.png>)

- 0,100 · 375×72 · 가로 쌓기 간격 12 여백 8/24/16/24/CENTER
- 안쪽 구성:
  - **Persona** — 24,108 · 232×48 · 세로 쌓기 간격 2
    - **Name** "박연말님" — 24,108 · 69×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Data Note** "가상 데이터 시연 · 기준 2026-12-15" — 24,138 · 190×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Persona Switch** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 268,118 · 83×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
    - 부품 안 글: "시연 고객"

### 04 Deduction Summary  (틀: Content)

![Deduction Summary](<04 Deduction Summary.png>)

- 0,172 · 375×272 · 세로 쌓기 간격 16 여백 16/0/32/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,188 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "49.7만 원" · "소득공제가" · "지금까지 예상돼요" · "올해 카드 사용 현황 · 2026년 귀속 기준"
  - **Threshold Block** — 0,298 · 375×114 · 세로 쌓기 간격 12 여백 0/24/0/24
    - **Threshold Badge** — 부품 `Badge/Content Badge · Status=Met` · 24,298 · 130×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
      - 부품 안 글: "공제 문턱 넘었어요"
    - **Threshold Gauge** — 부품 `Chart/Gauge · Color=Analysis` · 24,336 · 327×76 · 세로 쌓기 간격 8
      - 부품 안 글: "공제 대상 사용액" · "1,350.5만 원" · "문턱 1,200만 원 · 공제 문턱 (총급여의 25%)"

### 05 Section Gap  (틀: Content)

![Section Gap](<05 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,444 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 06 By Payment Method  (틀: Content)

![By Payment Method](<06 By Payment Method.png>)

- 0,464 · 375×437 · 세로 쌓기 간격 8 여백 32/0/16/0
- 안쪽 구성:
  - **Section Title** — 0,496 · 375×28 · 가로 쌓기 여백 0/24/0/24
    - **Title** "결제수단별 사용액" — 24,496 · 143×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Method / 신용카드** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,532 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "신용카드" · "공제율 15%" · "1,233.5만 원"
  - **Method / 체크카드** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,599 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "체크카드" · "공제율 30%" · "21.5만 원"
  - **Method / 대중교통** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,666 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "대중교통" · "공제율 40%" · "80.5만 원"
  - **Method / 전통시장** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,733 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "전통시장" · "공제율 40%" · "15만 원"
  - **Pending** — 0,800 · 375×85 · 세로 쌓기 여백 0/24/0/24
    - **Pending Info** — 부품 `List/Key Value · Emphasis=False` · 24,800 · 327×85 · 세로 쌓기
      - 부품 안 글: "판단 정보 부족" · "업종을 판단할 수 없어 따로 표시해요 (0원 처리하지 않음)" · "2건 · 15,000원"

### 07 Section Gap  (틀: Content)

![Section Gap](<07 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,901 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 08 Scenario Entry  (틀: Content)

![Scenario Entry](<08 Scenario Entry.png>)

- 부품 `Banner/Info · Expanded=False` · 0,921 · 375×84 · 세로 쌓기 간격 8 여백 16/24/16/24 · 배경 Analysis/Background #EAF6FF
- 부품 안 글: "남은 12월, 어떻게 결제할까요? / 체크카드로 결제하면 +9만 원"

### 09 Basis Link  (틀: Content)

![Basis Link](<09 Basis Link.png>)

- 0,1005 · 375×56 · 가로 쌓기 여백 12/24/12/24 정렬 MAX
- 안쪽 구성:
  - **Basis Button** — 부품 `Button/Button · Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=False` · 253,1017 · 98×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
    - 부품 안 글: "계산 기준 보기"

### 10 Bottom

![Bottom](<10 Bottom.png>)

- 0,1061 · 375×99 · 세로 쌓기
- 안쪽 구성:
  - **Bottom Navigation** — 부품 `Navigation/Bottom Navigation 3 Tab · Active Tab=연말정산` · 0,1061 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
    - 부품 안 글: "내 카드" · "카드 추천" · "연말정산"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,1126 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
