# A2 카드 상품 상세 – iM 세븐캐시백 카드 — 화면 구성

- 노드 `39:146` · 375×919 (세로 919 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×919 · 세로 쌓기 · 배경 Analysis/Background #EAF6FF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [A2 카드 상품 상세 – iM 세븐캐시백 카드.png](<../A2 카드 상품 상세 – iM 세븐캐시백 카드.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF

### 03 Product Hero

![Product Hero](<03 Product Hero.png>)

- 부품 `Card/Product Hero` · 0,100 · 375×436 · 세로 쌓기 간격 12 여백 32/24/32/24/CENTER · 배경 Analysis/Background #EAF6FF
- 부품 안 글: "3만원 이상 일시불 이용 시 7% 할인" · "iM 세븐캐시백 카드" · "어디서나 할인"

### 04 Content

![Content](<04 Content.png>)

- 0,536 · 375×261 · 세로 쌓기 간격 20 여백 24/24/24/24
- 안쪽 구성:
  - **Annual Fee Card** — 24,560 · 327×213 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
    - **Title Row** — 48,584 · 279×28 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
      - **Title** "연회비" — 48,584 · 52×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
      - **Brand Marks** — 221,588 · 106×20 · 가로 쌓기 간격 6
        - **Brand / BC** — 부품 `Chip/Tag · Variant=Outlined` · 221,588 · 29×20 · 가로 쌓기 여백 0/6/0/6/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 4 (Radius/Scale/4)
          - 부품 안 글: "BC"
        - **Brand / Mastercard** — 부품 `Chip/Tag · Variant=Outlined` · 256,588 · 71×20 · 가로 쌓기 여백 0/6/0/6/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 4 (Radius/Scale/4)
          - 부품 안 글: "Mastercard"
    - **Brand Desc** "BC(국내전용), (Mastercard)해외겸용" — 48,628 · 279×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Fee Box** — 48,667 · 279×82 · 세로 쌓기 간격 4 여백 16/16/16/16 · 배경 Fill/Alternative #F5F5F5 · 모서리 12 (Radius/Scale/12)
      - **Fee BC** "BC: 1만원" — 64,683 · 247×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Neutral #757575
      - **Fee Master** "Mastercard: 1만 2천원" — 64,710 · 247×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Neutral #757575

### 05 Bottom

![Bottom](<05 Bottom.png>)

- 0,797 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,797 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "카드 신청"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,885 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF

### 06 FAB Call

![FAB Call](<06 FAB Call.png>)

- 부품 `FAB/Call` · 295,725 · 56×56 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Accent/Call #9D22B1 · 모서리 999 (Radius/Scale/Full)
- 부품 안 글: "전화 / 상담"
