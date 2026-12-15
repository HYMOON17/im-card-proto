# S1-4 비교 결과 — 화면 구성

- 노드 `52:564` · 375×1133 (세로 1133 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1133 · 세로 쌓기 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S1-4 비교 결과.png](<../S1-4 비교 결과.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "비교 결과"

### 03 Best Card Result  (틀: Content)

![Best Card Result](<03 Best Card Result.png>)

- 24,116 · 327×366 · 세로 쌓기 간격 12/CENTER
- 안쪽 구성:
  - **Purchase Line** "배달의민족 36,000원 · 원래 쓸 돈" — 87,116 · 201×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 CENTER
  - **Card Image** — 부품 `Card/Card Image · Size=Large` · 48,151 · 280×176 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 16 (Radius/Scale/16)
    - 부품 안 글: "K-PASS"
  - **Best Badge** — 부품 `Badge/Content Badge · Status=Met` · 128,339 · 119×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "가장 유리한 카드"
  - **Conclusion** "iM K-패스 카드가 가장 유리해요" — 75,377 · 226×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A · 정렬 CENTER
  - **Net Gain** "+7,016원" — 133,414 · 110×38 · 글자 Display 1/Bold = Inter Regular 12/100% Primary/Normal #00A18E · 정렬 CENTER
  - **Assumption Note** "가정 8,816원 포함 · 근거 보기" — 111,464 · 153×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 CENTER

### 04 Why Card  (틀: Content)

![Why Card](<04 Why Card.png>)

- 24,506 · 327×342 · 세로 쌓기 여백 24/24/16/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title Row** — 48,530 · 279×30 · 가로 쌓기 간격 6 여백 0/0/4/0/CENTER
    - **Title** "왜 이 금액인가요" — 48,530 · 111×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Icon/info** — 부품 `Icon/Info` · 165,533 · 20×20
  - **This Month** — 부품 `List/Key Value · Emphasis=False` · 48,560 · 279×68 · 세로 쌓기
    - 부품 안 글: "이번 달 혜택 변화" · "0원" · "가정"
  - **Next Month** — 부품 `List/Key Value · Emphasis=False` · 48,628 · 279×68 · 세로 쌓기
    - 부품 안 글: "다음 달 예상 혜택 변화" · "+7,016원" · "가정"
  - **Extra Spend** — 부품 `List/Key Value · Emphasis=False` · 48,696 · 279×48 · 세로 쌓기
    - 부품 안 글: "추가 소비" · "0원"
  - **Net Gain Total** — 부품 `List/Key Value · Emphasis=True` · 48,744 · 279×88 · 세로 쌓기
    - 부품 안 글: "예상 실질 이득" · "지난 소비가 이어진다고 보고 계산했어요" · "+7,016원"

### 05 Other Cards  (틀: Content)

![Other Cards](<05 Other Cards.png>)

- 24,872 · 327×107 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Title** "다른 보유 카드" — 24,872 · 85×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Neutral #757575
  - **Other Card / iM A 체크카드** — 24,907 · 327×72 · 가로 쌓기 간격 16 여백 16/20/16/20/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 44,923 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "체크"
    - **Card Name** "iM A 체크카드" — 124,930 · 165×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Net** "0원" — 305,930 · 26×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 06 Bottom

![Bottom](<06 Bottom.png>)

- 0,1011 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,1011 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "지금 카드 그대로" · "K-패스로 옮기기"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,1099 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
