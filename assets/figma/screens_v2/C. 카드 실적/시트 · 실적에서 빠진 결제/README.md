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

- 24,360 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,360 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (실적에서 빠진 결제)  (틀: Bottom Sheet)

![Frame](<03 Frame (실적에서 빠진 결제).png>)

- 24,380 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **실적에서 빠진 결제** "실적에서 빠진 결제" — 24,380 · 141×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,382 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 카드사 기준에 따라 실적으로 인정되지 않는 결제예요  (틀: Bottom Sheet)

![카드사 기준에 따라 실적으로 인정되지 않는 결제예요](<04 카드사 기준에 따라 실적으로 인정되지 않는 결제예요.png>)

- "카드사 기준에 따라 실적으로 인정되지 않는 결제예요" — 24,421 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (아파트 관리비)  (틀: Bottom Sheet)

![Frame](<05 Frame (아파트 관리비).png>)

- 24,460 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **아파트 관리비** "아파트 관리비" — 24,470 · 87×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **120,000원** "120,000원" — 279,470 · 72×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (상품권 구매)  (틀: Bottom Sheet)

![Frame](<06 Frame (상품권 구매).png>)

- 24,519 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **상품권 구매** "상품권 구매" — 24,529 · 73×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **30,000원** "30,000원" — 288,529 · 63×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (지방세 납부)  (틀: Bottom Sheet)

![Frame](<07 Frame (지방세 납부).png>)

- 24,578 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **지방세 납부** "지방세 납부" — 24,588 · 73×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **19,000원** "19,000원" — 288,588 · 63×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 divider  (틀: Bottom Sheet)

- 24,637 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4

### 09 Frame (합계)  (틀: Bottom Sheet)

![Frame](<09 Frame (합계).png>)

- 24,654 · 327×46 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **합계** "합계" — 24,664 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **169,000원** "169,000원" — 269,664 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E

### 10 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<10 Frame (닫기).png>)

- 24,716 · 327×56 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,716 · 327×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,731 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
