# S2-1 소비 요약 — 화면 구성

- 노드 `53:562` · 375×1300 (세로 1300 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1300 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S2-1 소비 요약.png](<../S2-1 소비 요약.png>)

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
    - **Name** "이소비님" — 24,108 · 69×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Data Note** "가상 데이터 시연 · 기준 2026-12-15" — 24,138 · 190×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Persona Switch** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 268,118 · 83×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
    - 부품 안 글: "시연 고객"

### 04 Period Banner  (틀: Content)

![Period Banner](<04 Period Banner.png>)

- 부품 `Banner/Month Selector` · 0,172 · 375×66 · 가로 쌓기 간격 8 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF
- 부품 안 글: "최근 6개월" · "업종별 소비"

### 05 Category Analysis  (틀: Content)

![Category Analysis](<05 Category Analysis.png>)

- 0,238 · 375×850 · 세로 쌓기 간격 24 여백 32/0/24/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,270 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "온라인쇼핑" · "에" · "가장 많이 쓰셨어요" · "6월 ~ 11월 승인내역 기준 · 총 5,427,800 원"
  - **Donut Wrap** — 0,388 · 375×180 · 가로 쌓기 정렬 CENTER
    - **Category Donut** — 부품 `Chart/Donut Chart` · 98,388 · 180×180
  - **Legend List** — 0,592 · 375×472 · 세로 쌓기
    - **Legend / 온라인쇼핑** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,592 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "온라인쇼핑" · "26.5%" · "1,439,600 원"
    - **Legend / 기타** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,651 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "기타" · "19.6%" · "1,064,400 원"
    - **Legend / 배달** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,710 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "배달" · "16.4%" · "887,600 원"
    - **Legend / 음식점** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,769 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "음식점" · "12.5%" · "676,400 원"
    - **Legend / 카페** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,828 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "카페" · "7.0%" · "381,800 원"
    - **Legend / 대중교통** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,887 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "대중교통" · "6.8%" · "369,950 원"
    - **Legend / OTT·구독** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,946 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "OTT·구독" · "6.1%" · "333,290 원"
    - **Legend / 뷰티·잡화** — 부품 `List/Cell · Type=Legend, Expanded=False` · 0,1005 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "뷰티·잡화" · "5.1%" · "274,760 원"

### 06 Section Gap  (틀: Content)

![Section Gap](<06 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,1088 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 07 Recommend Entry  (틀: Content)

![Recommend Entry](<07 Recommend Entry.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,1108 · 375×93 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "온라인쇼핑에서 많이 쓰셨네요! / 내 소비에 맞는 iM 카드를 확인해 보세요"

### 08 Bottom

![Bottom](<08 Bottom.png>)

- 0,1201 · 375×99 · 세로 쌓기
- 안쪽 구성:
  - **Bottom Navigation** — 부품 `Navigation/Bottom Navigation 3 Tab · Active Tab=카드 추천` · 0,1201 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
    - 부품 안 글: "내 카드" · "카드 추천" · "연말정산"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,1266 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
