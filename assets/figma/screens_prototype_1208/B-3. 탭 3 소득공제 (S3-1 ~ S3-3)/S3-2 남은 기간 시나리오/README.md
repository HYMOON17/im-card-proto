# S3-2 남은 기간 시나리오 — 화면 구성

- 노드 `57:1160` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S3-2 남은 기간 시나리오.png](<../S3-2 남은 기간 시나리오.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "남은 12월 결제"

### 03 Scenario Result  (틀: Content)

![Scenario Result](<03 Scenario Result.png>)

- 0,100 · 375×399 · 세로 쌓기 간격 24 여백 24/0/32/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,124 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "체크카드" · "로 결제하면" · "예상 소득공제 +90,000원" · "2026년 귀속 기준 예상 소득공제액"
  - **Compare Wrap** — 0,242 · 375×225 · 세로 쌓기 여백 0/24/0/24
    - **Scenario Compare** — 부품 `Chart/Compare Bar · Color=Analysis` · 24,242 · 327×225 · 가로 쌓기 간격 24 정렬 CENTER/MAX
      - 부품 안 글: "586,750원" · "지금처럼 신용카드로" · "676,750원" · "체크카드로 바꾸면"

### 04 Section Gap  (틀: Content)

![Section Gap](<04 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,499 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 05 Amount Slider  (틀: Content)

![Amount Slider](<05 Amount Slider.png>)

- 0,519 · 375×253 · 세로 쌓기 간격 12 여백 32/24/32/24
- 안쪽 구성:
  - **Slider Header** — 24,551 · 327×26 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **Label** "남은 12월 예상 결제액" — 24,551 · 148×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Amount** "600,000원" — 260,552 · 91×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Analysis/Normal #4891FF
  - **Amount Slider Track** — 부품 `Chart/Gauge · Color=Analysis` · 24,589 · 327×45 · 세로 쌓기 간격 8
    - 부품 안 글: "0원 ~ 150만 원"
  - **Scenario Note** "남은 12월 600,000원을 결제한다고 가정한 시나리오예요" — 24,646 · 327×46 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Assumption Note** "현금영수증·부양가족 사용분은 0원으로 가정했어요 (입력하면 다시 계산)" — 24,704 · 327×36 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 06 Home Indicator

![Home Indicator](<06 Home Indicator.png>)

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
