# C2 카드 실적 상세 — 화면 구성

- 노드 `222:1043` · 375×1155 (세로 1155 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1155 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C2 카드 실적 상세.png](<../C2 카드 실적 상세.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Product` · 0,44 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "iM K-패스 카드"
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chevron Down (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Heart (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Frame (부족 예상)  (틀: Content)

![Frame](<03 Frame (부족 예상).png>)

- 0,100 · 375×254 · 세로 쌓기 간격 10 여백 20/24/4/24/CENTER
- 안쪽 구성:
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=M` · 126,120 · 123×194 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
  - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Short` · 145,324 · 85×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "부족 예상"

### 04 Frame (133,000원)  (틀: Content)

![Frame](<04 Frame (133,000원).png>)

- 0,354 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,362 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "133,000원" · "이" · "12월 인정 실적이에요" · "목표까지 167,000원 남았어요"

### 05 Frame (인정 13.3만)  (틀: Content)

![Frame](<05 Frame (인정 13.3만).png>)

- 0,464 · 375×74 · 세로 쌓기 간격 10 여백 8/24/24/24
- 안쪽 구성:
  - **Chart/Gauge** — 부품 `Chart/Gauge · Color=Analysis` · 24,472 · 327×14 · 세로 쌓기 간격 8
  - **Legend** — 24,496 · 327×18 · 가로 쌓기 간격 12/CENTER
    - **Frame** — 24,496 · 75×18 · 가로 쌓기 간격 4/CENTER
      - **인정 13.3만** "인정 13.3만" — 34,496 · 65×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
      - (선·도형 1개)
    - **Frame** — 111,496 · 60×18 · 가로 쌓기 간격 4/CENTER
      - **Rectangle** — 111,500 · 2×10 · 배경 Label/Strong #1A1A1A
      - **목표 30만** "목표 30만" — 117,496 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
    - **Frame** — 183,496 · 97×18 · 가로 쌓기 간격 4/CENTER
      - **Rectangle** — 183,500 · 2×10 · 배경 Analysis/Normal #4891FF
      - **월말 예상 27.5만** "월말 예상 27.5만" — 189,496 · 91×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 06 Frame (이번 달 이용액)  (틀: Content)

![Frame](<06 Frame (이번 달 이용액).png>)

- 0,538 · 375×248 · 세로 쌓기 여백 0/24/8/24
- 안쪽 구성:
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,538 · 327×47 · 세로 쌓기
    - 부품 안 글: "이번 달 이용액" · "302,000원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,585 · 327×47 · 세로 쌓기
    - 부품 안 글: "실적으로 인정된 금액" · "133,000원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=True` · 24,632 · 327×52 · 세로 쌓기
    - 부품 안 글: "목표까지 남은 금액" · "167,000원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,684 · 327×47 · 세로 쌓기
    - 부품 안 글: "평소처럼 쓰면 월말" · "274,866원"
  - **List/Key Value** — 부품 `List/Key Value · Emphasis=False` · 24,731 · 327×47 · 세로 쌓기
    - 부품 안 글: "채우면 받는 혜택" · "다음 달 월 7,016원"

### 07 Avatar  (틀: Content)

![Avatar](<07 Avatar.png>)

- 24,786 · 35×35 · 배경 #E8F7EB, 그림

### 08 Bubble  (틀: Content)

![Bubble](<08 Bubble.png>)

- 68,786 · 283×78 · 배경 Primary/Tinted #DFF2EC · 모서리 14
- 안쪽 구성:
  - **Title** "앤디" — 80,796 · 21×16 · 글자 Noto Sans KR Bold 11.3/×1.4 Analysis/Normal #4891FF
  - **Message** "월말까지 25,134원만 더 쓰면 다음 달 7,016원 혜택을 받아요" — 80,814 · 236×36 · 글자 Caption 1/Regular = Pretendard Regular 13.1/×1.5 Label/Strong #1A1A1A

### 09 Element/Divider  (틀: Content)

![Element/Divider](<09 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,876 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 10 List/Cell  (틀: Content)

![List/Cell](<10 List_Cell.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,896 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "실적에서 빠진 결제 · 169,000원"
- 누르면:
  - List/Cell → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 실적에서 빠진 결제**

### 11 List/Cell  (틀: Content)

![List/Cell](<11 List_Cell.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,963 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "혜택 영역별 한도"
- 누르면:
  - List/Cell → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 혜택 영역별 한도**

### 12 추가 · 카드 추천 연결  (틀: Content)

![추가 · 카드 추천 연결](<12 추가 · 카드 추천 연결.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,1030 · 375×91 · 가로 쌓기 여백 18/24/18/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,1048 · 327×55 · 가로 쌓기 여백 16/18/16/18/CENTER · 배경 #F5F7F7 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **내 소비에 더 맞는 카드 보기** "내 소비에 더 맞는 카드 보기" — 42,1064 · 273×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 #1A1A1F
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,1067 · 18×18
- 누르면:
  - Link Row → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A2 내 소비에 맞는 카드**

### 13 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1121 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
