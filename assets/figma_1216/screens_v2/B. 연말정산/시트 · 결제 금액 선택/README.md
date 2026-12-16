# 시트 · 결제 금액 선택 — 화면 구성

- 노드 `267:1168` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 결제 금액 선택.png](<../시트 · 결제 금액 선택.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,460 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,460 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (남은 12월에 결제할 금액)  (틀: Bottom Sheet)

![Frame](<03 Frame (남은 12월에 결제할 금액).png>)

- 24,480 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **남은 12월에 결제할 금액** "남은 12월에 결제할 금액" — 24,480 · 183×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,482 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 평소 12월 결제 금액으로 미리 골라 뒀어요  (틀: Bottom Sheet)

![평소 12월 결제 금액으로 미리 골라 뒀어요](<04 평소 12월 결제 금액으로 미리 골라 뒀어요.png>)

- "평소 12월 결제 금액으로 미리 골라 뒀어요" — 24,521 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Amount 300,000원  (틀: Bottom Sheet)

![Amount 300,000원](<05 Amount 300,000원.png>)

- 24,560 · 327×60 · 가로 쌓기 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **300,000원** "300,000원" — 41,577 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
- 누르면:
  - Amount 300,000원 → 누르기 · 창 닫기 → **(시트 닫힘)**

### 06 Amount 600,000원  (틀: Bottom Sheet)

![Amount 600,000원](<06 Amount 600,000원.png>)

- 24,636 · 327×60 · 가로 쌓기 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Primary/Tinted #DFF2EC · 테두리 1 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **600,000원** "600,000원" — 41,653 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Icon/Check** — 부품 `Icon/Check` · 314,656 · 20×20
- 누르면:
  - Amount 600,000원 → 누르기 · 창 닫기 → **(시트 닫힘)**

### 07 Amount 900,000원  (틀: Bottom Sheet)

![Amount 900,000원](<07 Amount 900,000원.png>)

- 24,712 · 327×60 · 가로 쌓기 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **900,000원** "900,000원" — 41,729 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
- 누르면:
  - Amount 900,000원 → 누르기 · 창 닫기 → **(시트 닫힘)**
