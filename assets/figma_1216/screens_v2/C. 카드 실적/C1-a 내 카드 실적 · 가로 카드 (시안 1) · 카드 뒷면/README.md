# C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면 — 화면 구성

- 노드 `400:1798` · 375×992 (세로 992 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×992 · 세로 쌓기 · 배경 Background/Normal/Normal #000000
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면.png](<../C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/Top App Bar

![Navigation/Top App Bar](<02 Navigation_Top App Bar.png>)

- 부품 `Navigation/Top App Bar · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "내 카드"
- 누르면:
  - Icon Button / Arrow Left (Navigation/Top App Bar 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Menu (Navigation/Top App Bar 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (K-패스)  (틀: Content)

![Frame](<03 Frame (K-패스).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Orange` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "K-패스" · "실적이" · "2.5만 원 부족할 것 같아요" · "평소처럼 쓰면 월말 27.5만 원 · 목표 30만 원"

### 04 Frame (12월 카드 실적)  (틀: Content)

![Frame](<04 Frame (12월 카드 실적).png>)

- 0,210 · 375×65 · 가로 쌓기 간격 8 여백 24/24/16/24/CENTER
- 안쪽 구성:
  - **12월 카드 실적** "12월 카드 실적" — 24,234 · 236×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **12월 15일 기준** "12월 15일 기준" — 268,238 · 83×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Card List  (틀: Content)

![Card List](<05 Card List.png>)

- 0,275 · 375×618 · 세로 쌓기 간격 24 여백 8/24/32/24
- 안쪽 구성:
  - **Item iM K-패스 카드** — 24,283 · 327×256 · 세로 쌓기 간격 8
    - **Card/Flip Card** — 부품 `Card/Flip Card · Card=K-Pass, Layout=Horizontal, Side=Back` · 24,283 · 327×206 · 누르면 동작 있음(화면 전환 표)
      - 부품 안 글: "iM K-패스 · 12월 실적" · "2.5만 원" · "평소보다 더 쓰면 채워요" · "월말 예상 27.5만" · "목표 30만" · "채우면 다음 달 7,016원 할인"
    - **Row iM K-패스 카드** — 24,497 · 327×42 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
      - **iM K-패스 카드** "iM K-패스 카드" — 24,505 · 299×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 331,508 · 20×20
  - **Item iM A 체크카드** — 24,563 · 327×256 · 세로 쌓기 간격 8
    - **Card/Flip Card** — 부품 `Card/Flip Card · Card=A Check, Layout=Horizontal, Side=Front` · 24,563 · 327×206 · 누르면 동작 있음(화면 전환 표)
    - **Row iM A 체크카드** — 24,777 · 327×42 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
      - **iM A 체크카드** "iM A 체크카드" — 24,785 · 299×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 331,788 · 20×20
  - **카드를 누르면 이번 달 실적이 보여요** "카드를 누르면 이번 달 실적이 보여요" — 24,843 · 327×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
- 누르면:
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Flip to Front**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Flip to Back**
  - Row iM A 체크카드 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**

### 06 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<06 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=홈` · 0,893 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Icon (Tab / 홈 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,958 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
