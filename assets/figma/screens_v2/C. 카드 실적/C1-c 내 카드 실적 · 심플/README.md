# C1-c 내 카드 실적 · 심플 — 화면 구성

- 노드 `373:1493` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C1-c 내 카드 실적 · 심플.png](<../C1-c 내 카드 실적 · 심플.png>)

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

### 03 Top  (틀: Content)

![Top](<03 Top.png>)

- 0,100 · 375×119 · 세로 쌓기 간격 8 여백 8/24/12/24
- 안쪽 구성:
  - **12월 카드 실적 · 15일 기준** "12월 카드 실적 · 15일 기준" — 24,108 · 169×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
  - **K-패스 실적까지 2.5만 원 모자라요** "K-패스 실적까지 / 2.5만 원 모자라요" — 24,139 · 180×68 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A

### 04 Carousel Wrap  (틀: Content)

![Carousel Wrap](<04 Carousel Wrap.png>)

- 0,219 · 375×401 · 세로 쌓기 여백 0/0/12/0/CENTER
- 안쪽 구성:
  - **Carousel (옆으로 넘기기)** — 0,219 · 375×389 · 가로 쌓기 간격 16 여백 4/82/8/82
    - **Item iM K-패스 카드** — 82,223 · 210×377 · 세로 쌓기 간격 12/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=K-Pass, Layout=Vertical, Side=Front` · 82,223 · 210×331 · 누르면 동작 있음(화면 전환 표)
      - **Row iM K-패스 카드** — 82,566 · 210×34 · 가로 쌓기 간격 4 여백 4/0/4/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM K-패스 카드** "iM K-패스 카드" — 122,570 · 107×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 233,573 · 20×20
    - **Item iM A 체크카드** — 308,223 · 210×377 · 세로 쌓기 간격 12/CENTER
      - **Card/Flip Card** — 부품 `Card/Flip Card · Card=A Check, Layout=Vertical, Side=Front` · 308,223 · 210×331 · 누르면 동작 있음(화면 전환 표)
      - **Row iM A 체크카드** — 308,566 · 210×34 · 가로 쌓기 간격 4 여백 4/0/4/0 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **iM A 체크카드** "iM A 체크카드" — 351,570 · 101×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 456,573 · 20×20
- 누르면:
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Flip to Back**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card/Flip Card → 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Flip to Back**
  - Row iM A 체크카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 05 Tip  (틀: Content)

![Tip](<05 Tip.png>)

- 0,620 · 375×74 · 세로 쌓기 여백 4/24/4/24
- 안쪽 구성:
  - **앤디 팁** — 24,624 · 327×70 · 가로 쌓기 간격 12 여백 12/16/12/16/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **text** — 92,636 · 243×46 · 세로 쌓기 간격 2
      - **하루 1,600원이면 돼요** "하루 1,600원이면 돼요" — 92,636 · 163×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **남은 16일 동안 K-패스로 결제하면 채워요** "남은 16일 동안 K-패스로 결제하면 채워요" — 92,664 · 221×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)

### 06 flex  (틀: Content)

![flex](<06 flex.png>)

- 0,694 · 10×6

### 07 CTA  (틀: Content)

![CTA](<07 CTA.png>)

- 0,700 · 375×78 · 세로 쌓기 여백 12/24/8/24
- 안쪽 구성:
  - **Button K-패스 실적 자세히** — 24,712 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **K-패스 실적 자세히 보기** "K-패스 실적 자세히 보기" — 103,728 · 170×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button K-패스 실적 자세히 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**

### 08 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
