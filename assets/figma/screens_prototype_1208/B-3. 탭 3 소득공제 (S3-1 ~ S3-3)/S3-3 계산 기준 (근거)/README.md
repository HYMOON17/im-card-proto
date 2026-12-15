# S3-3 계산 기준 (근거) — 화면 구성

- 노드 `57:1236` · 375×1529 (세로 1529 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1529 · 세로 쌓기 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S3-3 계산 기준 (근거).png](<../S3-3 계산 기준 (근거).png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "계산 기준"

### 03 Rates Card  (틀: Content)

![Rates Card](<03 Rates Card.png>)

- 24,116 · 327×372 · 세로 쌓기 간격 4 여백 24/24/12/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title** "결제수단별 공제율" — 48,140 · 279×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Rate / 신용카드** — 부품 `List/Key Value · Emphasis=False` · 48,169 · 279×48 · 세로 쌓기
    - 부품 안 글: "신용카드" · "15%"
  - **Rate / 체크카드** — 부품 `List/Key Value · Emphasis=False` · 48,221 · 279×48 · 세로 쌓기
    - 부품 안 글: "체크카드" · "30%"
  - **Rate / 현금영수증** — 부품 `List/Key Value · Emphasis=False` · 48,273 · 279×48 · 세로 쌓기
    - 부품 안 글: "현금영수증" · "30%"
  - **Rate / 문화체육** — 부품 `List/Key Value · Emphasis=False` · 48,325 · 279×48 · 세로 쌓기
    - 부품 안 글: "문화체육" · "30%"
  - **Rate / 전통시장** — 부품 `List/Key Value · Emphasis=False` · 48,377 · 279×48 · 세로 쌓기
    - 부품 안 글: "전통시장" · "40%"
  - **Rate / 대중교통** — 부품 `List/Key Value · Emphasis=False` · 48,429 · 279×47 · 세로 쌓기
    - 부품 안 글: "대중교통" · "40%"

### 04 Limits Card  (틀: Content)

![Limits Card](<04 Limits Card.png>)

- 24,508 · 327×383 · 세로 쌓기 간격 4 여백 24/24/12/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title** "공제 한도" — 48,532 · 279×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Limit 1** — 부품 `List/Key Value · Emphasis=False` · 48,561 · 279×71 · 세로 쌓기
    - 부품 안 글: "기본 한도 (총급여 7,000만 원 이하, 자녀 0명)" · "3,000,000원"
  - **Limit 2** — 부품 `List/Key Value · Emphasis=False` · 48,636 · 279×71 · 세로 쌓기
    - 부품 안 글: "기본 한도 (총급여 7,000만 원 초과, 자녀 0명)" · "2,500,000원"
  - **Limit 3** — 부품 `List/Key Value · Emphasis=False` · 48,711 · 279×94 · 세로 쌓기
    - 부품 안 글: "추가 한도 (총급여 7,000만 원 이하, 전통시장·대중교통·문화체육)" · "3,000,000원"
  - **Limit 4** — 부품 `List/Key Value · Emphasis=False` · 48,809 · 279×70 · 세로 쌓기
    - 부품 안 글: "추가 한도 (총급여 7,000만 원 초과, 전통시장·대중교통)" · "2,000,000원"

### 05 Order Card  (틀: Content)

![Order Card](<05 Order Card.png>)

- 24,911 · 327×227 · 세로 쌓기 간격 8 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title** "문턱 계산 순서" — 48,935 · 279×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Order Note** "총급여의 25%까지는 공제가 없고, 이 문턱은 아래 순서대로 먼저 채워요. 공제율이 낮은 결제부터 문턱을 채우므로 공제율이 높은 결제가 공제에 더 많이 반영돼요" — 48,968 · 279×92 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Order** "1. 신용카드  →  2. 체크카드·현금영수증  →  3. 문화체육  →  4. 전통시장·대중교통" — 48,1068 · 279×46 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Normal #222222

### 06 Assumption Card  (틀: Content)

![Assumption Card](<06 Assumption Card.png>)

- 24,1158 · 327×161 · 세로 쌓기 간격 8 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24 (Radius/Scale/24)
- 안쪽 구성:
  - **Title** "가정" — 48,1182 · 279×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Assumption** "현금영수증·부양가족 사용분은 0원으로 가정했어요 (입력하면 다시 계산)" — 48,1215 · 279×46 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Temporary Badge** — 부품 `Badge/Content Badge · Status=Pending` · 48,1269 · 251×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "공제율·한도는 임시 설정값이에요 (확인 전)"

### 07 Notice  (틀: Content)

![Notice](<07 Notice.png>)

- "2026년 귀속 기준 예상 소득공제액이에요. 실제 공제는 홈택스에서 확인해 주세요. 환급액과는 달라요." — 24,1339 · 327×36 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 08 Bottom

![Bottom](<08 Bottom.png>)

- 0,1407 · 375×122 · 세로 쌓기
- 안쪽 구성:
  - **Bottom CTA** — 부품 `Button/Bottom CTA` · 0,1407 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
    - 부품 안 글: "확인"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,1495 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
