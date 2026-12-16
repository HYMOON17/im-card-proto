# 시트 · 실적에서 빠진 결제 — 화면 구성

- 노드 `264:1292` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 실적에서 빠진 결제.png](<../시트 · 실적에서 빠진 결제.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,374 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,374 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (실적에서 빠진 결제)  (틀: Bottom Sheet)

![Frame](<03 Frame (실적에서 빠진 결제).png>)

- 24,394 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **실적에서 빠진 결제** "실적에서 빠진 결제" — 24,394 · 141×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,396 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 K-패스는 이 결제들이 실적에 들어가지 않아요  (틀: Bottom Sheet)

![K-패스는 이 결제들이 실적에 들어가지 않아요](<04 K-패스는 이 결제들이 실적에 들어가지 않아요.png>)

- "K-패스는 이 결제들이 실적에 들어가지 않아요" — 24,435 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (후불교통 이용)  (틀: Bottom Sheet)

![Frame](<05 Frame (후불교통 이용).png>)

- 24,474 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **후불교통 이용** "후불교통 이용" — 24,482 · 87×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **35,000원** "35,000원" — 288,482 · 63×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (모바일 상품권 구매)  (틀: Bottom Sheet)

![Frame](<06 Frame (모바일 상품권 구매).png>)

- 24,529 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **모바일 상품권 구매** "모바일 상품권 구매" — 24,537 · 118×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **100,000원** "100,000원" — 279,537 · 72×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (공과금 자동납부)  (틀: Bottom Sheet)

![Frame](<07 Frame (공과금 자동납부).png>)

- 24,584 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **공과금 자동납부** "공과금 자동납부" — 24,592 · 100×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **34,000원** "34,000원" — 288,592 · 63×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 divider  (틀: Bottom Sheet)

- 24,639 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4

### 09 Frame (합계)  (틀: Bottom Sheet)

![Frame](<09 Frame (합계).png>)

- 24,656 · 327×42 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **합계** "합계" — 24,664 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **169,000원** "169,000원" — 269,664 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E

### 10 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<10 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
