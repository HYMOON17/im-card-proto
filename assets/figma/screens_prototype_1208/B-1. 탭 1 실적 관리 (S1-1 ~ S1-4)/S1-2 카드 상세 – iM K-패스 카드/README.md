# S1-2 카드 상세 – iM K-패스 카드 — 화면 구성

- 노드 `49:327` · 375×1494 (세로 1494 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1494 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S1-2 카드 상세 – iM K-패스 카드.png](<../S1-2 카드 상세 – iM K-패스 카드.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "iM K-패스 카드"

### 03 Card Hero  (틀: Content)

![Card Hero](<03 Card Hero.png>)

- 0,100 · 375×138 · 세로 쌓기 간격 12 여백 16/24/8/24/CENTER
- 안쪽 구성:
  - **Card Image** — 부품 `Card/Card Image · Size=Medium` · 128,116 · 120×76 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 8 (Radius/Scale/8)
    - 부품 안 글: "K-PASS"
  - **Status Badge** — 부품 `Badge/Content Badge · Status=Short` · 120,204 · 136×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "16.7만 원 부족 예상"

### 04 Headline  (틀: Content)

![Headline](<04 Headline.png>)

- 부품 `Content/Analysis Headline · Accent=Blue` · 0,238 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
- 부품 안 글: "133,000원" · "이" · "12월 인정 실적이에요" · "목표 300,000원 · 월말 예상 274,866원(단순 추정)"

### 05 Gauge Block  (틀: Content)

![Gauge Block](<05 Gauge Block.png>)

- 0,332 · 375×303 · 세로 쌓기 간격 4 여백 16/24/24/24
- 안쪽 구성:
  - **Performance Gauge** — 부품 `Chart/Gauge · Color=Analysis` · 24,348 · 327×68 · 세로 쌓기 간격 8
    - 부품 안 글: "인정 133,000원 · 목표 300,000원 · 월말 예상 274,866원"
  - **Remaining** — 부품 `List/Key Value · Emphasis=False` · 24,420 · 327×48 · 세로 쌓기
    - 부품 안 글: "실적까지 남은 금액" · "167,000원"
  - **Expected Benefit** — 부품 `List/Key Value · Emphasis=False` · 24,472 · 327×68 · 세로 쌓기
    - 부품 안 글: "이번 달 예상 혜택" · "4,410원" · "가정 4,410원 포함"
  - **Excluded** — 부품 `List/Key Value · Emphasis=False` · 24,544 · 327×67 · 세로 쌓기
    - 부품 안 글: "실적에서 빠진 결제" · "후불교통 결제는 이 카드의 실적에서 제외돼요" · "12건"

### 06 Section Gap  (틀: Content)

![Section Gap](<06 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,635 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 07 Benefit Caps  (틀: Content)

![Benefit Caps](<07 Benefit Caps.png>)

- 0,655 · 375×275 · 세로 쌓기 간격 16 여백 32/0/24/0
- 안쪽 구성:
  - **Section Title** — 0,687 · 375×28 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER
    - **Title** "혜택 영역별 한도" — 24,687 · 130×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Cap List** — 0,731 · 375×175 · 세로 쌓기 간격 20 여백 0/24/0/24
    - **Cap / 대중교통(후불교통)** — 부품 `Chart/Gauge · Color=Analysis` · 24,731 · 327×45 · 세로 쌓기 간격 8
      - 부품 안 글: "대중교통(후불교통)" · "3,895 / 5,000원"
    - **Cap / 편의점** — 부품 `Chart/Gauge · Color=Analysis` · 24,796 · 327×45 · 세로 쌓기 간격 8
      - 부품 안 글: "편의점" · "515원 · 통합 한도 적용"
    - **Cap / 배달·이동통신·카페 외 4 통합 한도** — 부품 `Chart/Gauge · Color=Analysis` · 24,861 · 327×45 · 세로 쌓기 간격 8
      - 부품 안 글: "배달·이동통신·카페 외 4 통합 한도" · "515 / 5,000원"

### 08 Section Gap  (틀: Content)

![Section Gap](<08 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,930 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 09 Transactions  (틀: Content)

![Transactions](<09 Transactions.png>)

- 0,950 · 375×422 · 세로 쌓기 간격 16 여백 32/0/24/0
- 안쪽 구성:
  - **Section Title** — 0,982 · 375×28 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER
    - **Title** "12월 결제 내역" — 24,982 · 117×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Filter Toggle** — 0,1026 · 375×34 · 가로 쌓기 여백 0/24/0/24
    - **Recognized Toggle** — 부품 `Control/Segmented Toggle · Items=3, Selected=1` · 24,1026 · 218×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "인정 15" · "제외 12" · "판단 보류 0"
  - **Transaction List** — 0,1076 · 375×272 · 세로 쌓기 여백 0/24/0/24
    - **Tx / 돼지국밥 맛집 반월당점** — 부품 `List/Key Value · Emphasis=False` · 24,1076 · 327×68 · 세로 쌓기
      - 부품 안 글: "돼지국밥 맛집 반월당점" · "12월 15일 19:40" · "3,600원"
    - **Tx / 스타벅스 동성로점** — 부품 `List/Key Value · Emphasis=False` · 24,1144 · 327×68 · 세로 쌓기
      - 부품 안 글: "스타벅스 동성로점" · "12월 15일 09:28" · "8,900원"
    - **Tx / 메가MGC커피 반월당점** — 부품 `List/Key Value · Emphasis=False` · 24,1212 · 327×68 · 세로 쌓기
      - 부품 안 글: "메가MGC커피 반월당점" · "12월 15일 08:41" · "3,100원"
    - **Tx / 행복식당 범어점** — 부품 `List/Key Value · Emphasis=False` · 24,1280 · 327×68 · 세로 쌓기
      - 부품 안 글: "행복식당 범어점" · "12월 13일 19:00" · "10,800원"

### 10 Bottom

![Bottom](<10 Bottom.png>)

- 0,1372 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,1372 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "결제 전 비교하기"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,1460 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
