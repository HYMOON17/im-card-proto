# C1-a 내 카드 실적 · 가로 카드 — 화면 구성

- 노드 `359:1297` · 375×895 (세로 895 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×895 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1-a 내 카드 실적 · 가로 카드.png](<../C1-a 내 카드 실적 · 가로 카드.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Frame (K-패스)  (틀: Content)

![Frame](<03 Frame (K-패스).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Orange` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "K-패스" · "실적이" · "2.5만 원 부족할 것 같아요" · "평소처럼 쓰면 월말 27.5만 원 · 목표 30만 원"

### 04 Frame (12월 카드 실적)  (틀: Content)

![Frame](<04 Frame (12월 카드 실적).png>)

- 0,210 · 375×57 · 가로 쌓기 간격 8 여백 20/24/12/24/CENTER
- 안쪽 구성:
  - **12월 카드 실적** "12월 카드 실적" — 24,230 · 236×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **12월 15일 기준** "12월 15일 기준" — 268,234 · 83×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Card List  (틀: Content)

![Card List](<05 Card List.png>)

- 0,267 · 375×594 · 세로 쌓기 간격 20 여백 4/24/32/24
- 안쪽 구성:
  - **Item iM K-패스 카드** — 24,271 · 327×250 · 세로 쌓기 간격 10
    - **Card/Flip Card** — 부품 `Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Front` · 24,271 · 327×206 · 누르면 동작 있음(화면 전환 표)
    - **Row iM K-패스 카드** — 24,487 · 327×34 · 가로 쌓기 간격 4 여백 4/0/4/0/CENTER · 누르면 동작 있음(화면 전환 표)
      - **iM K-패스 카드** "iM K-패스 카드" — 24,491 · 303×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 331,494 · 20×20
  - **Item iM A 체크카드** — 24,541 · 327×250 · 세로 쌓기 간격 10
    - **Card/Flip Card** — 부품 `Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Front` · 24,541 · 327×206 · 누르면 동작 있음(화면 전환 표)
    - **Row iM A 체크카드** — 24,757 · 327×34 · 가로 쌓기 간격 4 여백 4/0/4/0/CENTER · 누르면 동작 있음(화면 전환 표)
      - **iM A 체크카드** "iM A 체크카드" — 24,761 · 303×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 331,764 · 20×20
  - **카드를 누르면 이번 달 실적이 보여요** "카드를 누르면 이번 달 실적이 보여요" — 24,811 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
- 누르면:
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Flip to Back**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Flip to Back**
  - Row iM A 체크카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,861 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
