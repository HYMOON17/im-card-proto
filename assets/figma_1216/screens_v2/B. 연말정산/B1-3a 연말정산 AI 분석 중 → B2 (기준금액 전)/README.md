# B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전) — 화면 구성

- 노드 `417:1495` · 375×826 (세로 826 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×826 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전).png](<../B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**

### 03 Loading/AI Analysis Hero  (틀: Content)

![Loading/AI Analysis Hero](<03 Loading_AI Analysis Hero.png>)

- 부품 `Loading/AI Analysis Hero · Step=1` · 0,100 · 375×340 · 배경 그라데이션 #E8F7ED→#FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "신용카드 15%" · "체크카드 30%" · "공제 계산 중" · "대중교통 40%" · "AI 분석 중"
- 누르면:
  - Loading/AI Analysis Hero → 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.9초 LINEAR) → **Loading/AI Analysis Hero / Step=2**

### 04 Frame (AI)  (틀: Content)

![Frame](<04 Frame (AI).png>)

- 0,440 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,448 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "AI" · "가 연말정산을" · "분석하고 있어요" · "홈택스 자료와 카드 내역을 보고 있어요"

### 05 Frame (홈택스 소득 자료 불러오기)  (틀: Content)

![Frame](<05 Frame (홈택스 소득 자료 불러오기).png>)

- 0,550 · 375×220 · 세로 쌓기 여백 8/24/24/24
- 안쪽 구성:
  - **Steps** — 24,558 · 327×188 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **Frame** — 48,582 · 279×23 · 가로 쌓기 간격 8/CENTER
      - **Icon/Check** — 부품 `Icon/Check` · 48,585 · 18×18
      - **홈택스 소득 자료 불러오기** "홈택스 소득 자료 불러오기" — 74,582 · 253×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **Frame** — 48,621 · 279×23 · 가로 쌓기 간격 8/CENTER
      - **Icon/Check** — 부품 `Icon/Check` · 48,624 · 18×18
      - **카드 사용 내역 모으기** "카드 사용 내역 모으기" — 74,621 · 253×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **Frame** — 48,660 · 279×23 · 가로 쌓기 간격 8/CENTER
      - **Icon/Check** — 부품 `Icon/Check` · 48,663 · 18×18
      - **공제 기준금액 계산하기** "공제 기준금액 계산하기" — 74,660 · 253×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E
    - **Frame** — 48,699 · 279×23 · 가로 쌓기 간격 8/CENTER
      - **Icon/Loading** — 부품 `Icon/Loading` · 48,702 · 18×18
      - **남은 기간 사용액 예상하기** "남은 기간 사용액 예상하기" — 74,699 · 253×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4

### 06 Spacer

![Spacer](<06 Spacer.png>)

- 0,770 · 375×22

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,792 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
