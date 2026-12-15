# S1-3 결제 전 비교 — 화면 구성

- 노드 `52:423` · 375×1016 (세로 1016 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1016 · 세로 쌓기 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S1-3 결제 전 비교.png](<../S1-3 결제 전 비교.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "결제 전 비교"

### 03 Merchant Block  (틀: Content)

![Merchant Block](<03 Merchant Block.png>)

- 24,124 · 327×203 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Question** "어디서 결제하나요?" — 24,124 · 327×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Merchant Presets** — 24,161 · 327×72 · 가로 쌓기 간격 8
    - **Chip / 배달의민족** — 부품 `Chip/Filter Chip · Active=True, Size=Medium` · 24,161 · 81×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 (Radius/Chip)
      - 부품 안 글: "배달의민족"
    - **Chip / 쿠팡이츠** — 부품 `Chip/Filter Chip · Active=False, Size=Medium` · 113,161 · 69×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "쿠팡이츠"
    - **Chip / 스타벅스 동성로점** — 부품 `Chip/Filter Chip · Active=False, Size=Medium` · 190,161 · 118×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "스타벅스 동성로점"
    - **Chip / 쿠팡** — 부품 `Chip/Filter Chip · Active=False, Size=Medium` · 24,201 · 47×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "쿠팡"
    - **Chip / 유튜브 프리미엄** — 부품 `Chip/Filter Chip · Active=False, Size=Medium` · 79,201 · 106×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "유튜브 프리미엄"
  - **Merchant Field** — 부품 `Textinput/Textfield · State=Filled, Status=Normal, Disable=False` · 24,245 · 327×82 · 세로 쌓기 간격 8
    - 부품 안 글: "가맹점" · "배달의민족"

### 04 Amount Block  (틀: Content)

![Amount Block](<04 Amount Block.png>)

- 24,359 · 327×159 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Question** "얼마를 결제하나요?" — 24,359 · 327×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Amount Field** — 부품 `Textinput/Textfield · State=Filled, Status=Normal, Disable=False` · 24,396 · 327×82 · 세로 쌓기 간격 8
    - 부품 안 글: "금액" · "36,000원" · "예: 스타벅스, 쿠팡"
  - **Quick Amount** — 24,490 · 327×28 · 가로 쌓기 간격 8
    - **Quick / +1만 원** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 24,490 · 56×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "+1만 원"
    - **Quick / +5만 원** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 88,490 · 58×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "+5만 원"
    - **Quick / +10만 원** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 154,490 · 64×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "+10만 원"
    - **Quick / 지우기** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 226,490 · 50×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "지우기"

### 05 Money Type Block  (틀: Content)

![Money Type Block](<05 Money Type Block.png>)

- 24,550 · 327×99 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Question** "어떤 돈인가요?" — 24,550 · 327×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Money Type** — 24,587 · 327×32 · 가로 쌓기 간격 8
    - **Type / Shift** — 부품 `Chip/Filter Chip · Active=True, Size=Medium` · 24,587 · 75×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 (Radius/Chip)
      - 부품 안 글: "원래 쓸 돈"
    - **Type / Extra** — 부품 `Chip/Filter Chip · Active=False, Size=Medium` · 107,587 · 150×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "실적 채우려고 더 쓰는 돈"
  - **Type Helper** "원래 하려던 결제예요" — 24,631 · 327×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 06 Baseline Card Block  (틀: Content)

![Baseline Card Block](<06 Baseline Card Block.png>)

- 24,681 · 327×181 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Question** "원래 결제하려던 카드" — 24,681 · 327×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Baseline Card List** — 24,718 · 327×144 · 세로 쌓기 여백 8/20/8/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
    - **Card Option / iM A 체크카드** — 44,726 · 287×64 · 가로 쌓기 간격 16 여백 12/0/12/0/CENTER
      - **Card Image** — 부품 `Card/Card Image · Size=Small` · 44,738 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
        - 부품 안 글: "체크"
      - **Card Name** "iM A 체크카드" — 124,745 · 123×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
      - **Selected Badge** — 부품 `Badge/Content Badge · Status=Met` · 263,745 · 68×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
        - 부품 안 글: "선택됨"
    - **Card Option / iM K-패스 카드** — 44,790 · 287×64 · 가로 쌓기 간격 16 여백 12/0/12/0/CENTER
      - **Card Image** — 부품 `Card/Card Image · Size=Small` · 44,802 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
        - 부품 안 글: "K-PASS"
      - **Card Name** "iM K-패스 카드" — 124,809 · 207×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575

### 07 Bottom

![Bottom](<07 Bottom.png>)

- 0,894 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,894 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "이득 비교하기"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,982 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
