# B1-1c 사업 일정 알림 설정 — 화면 구성

- 노드 `522:3315` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1c 사업 일정 알림 설정.png](<../B1-1c 사업 일정 알림 설정.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (사업 일정)  (틀: Content)

![Frame](<03 Frame (사업 일정).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - **Line 1** — 24,108 · 116×34 · 가로 쌓기
      - **Highlight** "사업 일정" — 24,108 · 93×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Brand #00C4A6
      - **Line 1 Rest** "을" — 117,108 · 23×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Line 2** "놓치지 않게 알려드려요" — 24,146 · 230×34 · 글자 Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Caption** "받고 싶은 알림만 켜 주세요" — 24,184 · 144×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 04 Frame (5월 종합소득세 신고)  (틀: Content)

![Frame](<04 Frame (5월 종합소득세 신고).png>)

- 0,210 · 375×352 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Alert 5월 신고** — 24,226 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14
    - **Icon Box** — 41,252 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Calendar** — 부품 `Icon/Calendar` · 49,260 · 20×20
    - **Text** — 93,243 · 181×54 · 세로 쌓기 간격 4
      - **5월 종합소득세 신고** "5월 종합소득세 신고" — 93,243 · 181×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **신고 시작일과 마감 3일 전에 알려드려요** "신고 시작일과 마감 3일 전에 알려드려요" — 93,265 · 181×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Switch On** — 290,257 · 44×26 · 배경 #00C4A6 · 모서리 13
      - (선·도형 1개)
  - **Alert 카드 결제일** — 24,322 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14
    - **Icon Box** — 41,348 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Card** — 부품 `Icon/Card` · 49,356 · 20×20
    - **Text** — 93,339 · 181×54 · 세로 쌓기 간격 4
      - **카드 결제일** "카드 결제일" — 93,339 · 181×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **결제일 3일 전에 이용대금을 알려드려요** "결제일 3일 전에 이용대금을 알려드려요" — 93,361 · 181×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Switch On** — 290,353 · 44×26 · 배경 #00C4A6 · 모서리 13
      - (선·도형 1개)
  - **Alert 대출 이자** — 24,418 · 327×88 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 #FFFFFF · 테두리 1 #F1F3F4 · 모서리 14
    - **Icon Box** — 41,444 · 36×36 · 가로 쌓기 정렬 CENTER/CENTER · 배경 #F0F3F3 · 모서리 10
      - **Icon/Bag** — 부품 `Icon/Bag` · 49,452 · 20×20
    - **Text** — 93,435 · 181×54 · 세로 쌓기 간격 4
      - **사업자 대출 이자 · 만기** "사업자 대출 이자 · 만기" — 93,435 · 181×18 · 글자 Noto Sans KR Bold 15/100% #1A1A1A
      - **이자 내는 날과 만기일을 알려드려요** "이자 내는 날과 만기일을 알려드려요" — 93,457 · 181×32 · 글자 Noto Sans KR Regular 13/100% #9E9E9E
    - **Switch Off** — 290,449 · 44×26 · 배경 #D9DDDD · 모서리 13
      - (선·도형 1개)
  - **입출금 · 환율 알림은 전체메뉴 > 알림 설정에서 바꿀 수 있어요** "입출금 · 환율 알림은 전체메뉴 > 알림 설정에서 바꿀 수 있어요" — 24,514 · 327×32 · 글자 Noto Sans KR Regular 13/100% #757575

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,562 · 375×128 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,690 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "저장하기"
- 누르면:
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1d 알림 설정 완료**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
