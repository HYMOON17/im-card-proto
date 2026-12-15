# 시트 · 혜택 자세히 보기 — 화면 구성

- 노드 `264:1131` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 혜택 자세히 보기.png](<../시트 · 혜택 자세히 보기.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,416 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,416 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (iM A 체크카드 혜택)  (틀: Bottom Sheet)

![Frame](<03 Frame (iM A 체크카드 혜택).png>)

- 24,436 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **iM A 체크카드 혜택** "iM A 체크카드 혜택" — 24,436 · 144×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,438 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 이 카드는 이런 곳에서 혜택을 받아요  (틀: Bottom Sheet)

![이 카드는 이런 곳에서 혜택을 받아요](<04 이 카드는 이런 곳에서 혜택을 받아요.png>)

- "이 카드는 이런 곳에서 혜택을 받아요" — 24,477 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (온라인쇼핑)  (틀: Bottom Sheet)

![Frame](<05 Frame (온라인쇼핑).png>)

- 24,516 · 327×67 · 가로 쌓기 간격 12 여백 12/0/12/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,532 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Bag** — 부품 `Icon/Bag` · 32,540 · 20×20
  - **Frame** — 72,528 · 279×43 · 세로 쌓기 간격 2
    - **온라인쇼핑** "온라인쇼핑" — 72,528 · 69×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **온라인쇼핑몰 결제 할인** "온라인쇼핑몰 결제 할인" — 72,553 · 126×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 Frame (편의점)  (틀: Bottom Sheet)

![Frame](<06 Frame (편의점).png>)

- 24,599 · 327×67 · 가로 쌓기 간격 12 여백 12/0/12/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,615 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Food** — 부품 `Icon/Food` · 32,623 · 20×20
  - **Frame** — 72,611 · 279×43 · 세로 쌓기 간격 2
    - **편의점** "편의점" — 72,611 · 42×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **편의점 결제 할인** "편의점 결제 할인" — 72,636 · 90×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 07 할인율, 한도, 전월 실적 조건은 상품설명서에서 볼 수 있어요  (틀: Bottom Sheet)

![할인율, 한도, 전월 실적 조건은 상품설명서에서 볼 수 있어요](<07 할인율, 한도, 전월 실적 조건은 상품설명서에서 볼 수 있어요.png>)

- "할인율, 한도, 전월 실적 조건은 상품설명서에서 볼 수 있어요" — 24,682 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 08 Frame (상품설명서)  (틀: Bottom Sheet)

![Frame](<08 Frame (상품설명서).png>)

- 24,716 · 327×56 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 상품설명서** — 24,716 · 160×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 64,731 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Button 닫기** — 192,716 · 160×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 255,731 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 상품설명서 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
