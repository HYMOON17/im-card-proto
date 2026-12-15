# C1-b 내 카드 실적 · 세로 카드 — 화면 구성

- 노드 `359:1374` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1-b 내 카드 실적 · 세로 카드.png](<../C1-b 내 카드 실적 · 세로 카드.png>)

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

### 05 Carousel Wrap  (틀: Content)

![Carousel Wrap](<05 Carousel Wrap.png>)

- 0,267 · 375×481 · 세로 쌓기 간격 16 여백 0/0/32/0/CENTER
- 안쪽 구성:
  - **Carousel (옆으로 넘기기)** — 0,267 · 375×393 · 가로 쌓기 간격 16 여백 4/82/12/82
    - **Item iM K-패스 카드** — 82,271 · 210×377 · 세로 쌓기 간격 12/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Front` · 82,271 · 210×331 · 누르면 동작 있음(화면 전환 표)
      - **Row iM K-패스 카드** — 82,614 · 210×34 · 가로 쌓기 간격 4 여백 4/0/4/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM K-패스 카드** "iM K-패스 카드" — 122,618 · 107×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 233,621 · 20×20
    - **Item iM A 체크카드** — 308,271 · 210×377 · 세로 쌓기 간격 12/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=A Check, Layout=Vertical, Side=Front` · 308,271 · 210×331 · 누르면 동작 있음(화면 전환 표)
      - **Row iM A 체크카드** — 308,614 · 210×34 · 가로 쌓기 간격 4 여백 4/0/4/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM A 체크카드** "iM A 체크카드" — 351,618 · 101×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 456,621 · 20×20
  - **Page Dots** — 174,676 · 28×6 · 가로 쌓기 간격 6
    - **Rectangle** — 174,676 · 16×6 · 배경 Label/Strong #1A1A1A · 모서리 3
    - **Rectangle** — 196,676 · 6×6 · 배경 Label/Assistive #B4B4B4 · 모서리 3 · 투명도 40%
  - **카드를 누르면 이번 달 실적이 보여요** "카드를 누르면 이번 달 실적이 보여요" — 91,698 · 194×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
- 누르면:
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Flip to Back**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Flip to Back**
  - Row iM A 체크카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
