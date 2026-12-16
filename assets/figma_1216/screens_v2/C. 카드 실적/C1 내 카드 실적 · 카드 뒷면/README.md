# C1 내 카드 실적 · 카드 뒷면 — 화면 구성

- 노드 `385:180` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1 내 카드 실적 · 카드 뒷면.png](<../C1 내 카드 실적 · 카드 뒷면.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Carousel Wrap  (틀: Content)

![Carousel Wrap](<03 Carousel Wrap.png>)

- 0,100 · 375×586 · 세로 쌓기 여백 0/0/16/0/CENTER
- 안쪽 구성:
  - **Carousel (옆으로 넘기기)** — 0,100 · 375×564 · 가로 쌓기 간격 16 여백 16/38/16/38/CENTER · 누르면 동작 있음(화면 전환 표)
    - **Item iM K-패스 카드** — 38,116 · 300×532 · 세로 쌓기 간격 16/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=K-Pass, Layout=Vertical L, Side=Back` · 38,116 · 300×474 · 누르면 동작 있음(화면 전환 표)
        - 부품 안 글: "iM K-패스 카드" · "부족 예상" · "12월 실적 · 15일 기준" · "월말 예상 부족" · "2.5만 원" · "지금 실적" · "13.3만 원" · "월말 예상" · "27.5만 원" · "목표" · "30만 원" · "채우면 다음 달 7,016원 할인받아요"
      - **Row iM K-패스 카드** — 38,606 · 300×42 · 가로 쌓기 간격 8 여백 8/0/8/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM K-패스 카드** "iM K-패스 카드" — 121,614 · 107×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 236,617 · 20×20
    - **Item iM A 체크카드** — 354,163 · 240×437 · 세로 쌓기 간격 16/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=A Check, Layout=Vertical L, Side=Front` · 354,163 · 240×379 · FOREGROUND_BLUR 0,0 번짐 2 #000000 · 투명도 85% · 누르면 동작 있음(화면 전환 표)
      - **Row iM A 체크카드** — 354,559 · 240×42 · 가로 쌓기 간격 8 여백 8/0/8/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM A 체크카드** "iM A 체크카드" — 410,567 · 101×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 519,570 · 20×20
  - **Page Dots** — 173,664 · 30×6 · 가로 쌓기 간격 8/CENTER
    - **dot 1** — 173,664 · 16×6 · 배경 Primary/Normal #00A18E · 모서리 3
    - **dot 2** — 197,664 · 6×6 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 3
- 누르면:
  - Carousel (옆으로 넘기기) → DRAG · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.35초 OUT_CUBIC) → **C1-T 내 카드 실적 · A체크카드로 넘김**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Flip to Front**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Flip to Back**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card/Flip Card → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.35초 OUT_CUBIC) → **C1-T 내 카드 실적 · A체크카드로 넘김**
  - Row iM A 체크카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**

### 04 Tip  (틀: Content)

![Tip](<04 Tip.png>)

- 0,686 · 375×100 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **앤디 메시지** — 24,694 · 327×84 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
    - **text** — 96,710 · 239×52 · 세로 쌓기 간격 8
      - **하루 1,600원이면 돼요** "하루 1,600원이면 돼요" — 96,710 · 239×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
      - **남은 16일, 평소 결제에 더해서요** "남은 16일, 평소 결제에 더해서요" — 96,744 · 239×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)

### 05 뒤집기 안내  (틀: Content)

![뒤집기 안내](<05 뒤집기 안내.png>)

- "카드를 다시 누르면 앞면으로 돌아가요" — 0,786 · 375×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER

### 06 flex  (틀: Content)

- 0,804 · 10×1

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
