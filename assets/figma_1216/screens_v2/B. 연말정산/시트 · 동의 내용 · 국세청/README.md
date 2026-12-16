# 시트 · 동의 내용 · 국세청 — 화면 구성

- 노드 `430:1391` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 동의 내용 · 국세청.png](<../시트 · 동의 내용 · 국세청.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,426 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,426 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (국세청(홈택스) 정보 제공)  (틀: Bottom Sheet)

![Frame](<03 Frame (국세청(홈택스) 정보 제공).png>)

- 24,446 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **국세청(홈택스) 정보 제공** "국세청(홈택스) 정보 제공" — 24,446 · 187×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,448 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 연말정산 예상 금액을 계산하려고 아래 정보를 받아와요  (틀: Bottom Sheet)

![연말정산 예상 금액을 계산하려고 아래 정보를 받아와요](<04 연말정산 예상 금액을 계산하려고 아래 정보를 받아와요.png>)

- "연말정산 예상 금액을 계산하려고 아래 정보를 받아와요" — 24,487 · 327×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (받는 정보)  (틀: Bottom Sheet)

![Frame](<05 Frame (받는 정보).png>)

- 24,549 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **받는 정보** "받는 정보" — 24,557 · 59×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **작년 총급여 · 현금영수증 사용액** "작년 총급여 · 현금영수증 사용액" — 149,557 · 202×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (쓰는 곳)  (틀: Bottom Sheet)

![Frame](<06 Frame (쓰는 곳).png>)

- 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **쓰는 곳** "쓰는 곳" — 24,612 · 45×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **소득공제 기준금액 계산** "소득공제 기준금액 계산" — 206,612 · 145×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (보관)  (틀: Bottom Sheet)

![Frame](<07 Frame (보관).png>)

- 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **보관** "보관" — 24,667 · 28×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **동의를 철회하면 바로 지워요** "동의를 철회하면 바로 지워요" — 175,667 · 176×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 Frame (확인)  (틀: Bottom Sheet)

![Frame](<08 Frame (확인).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 확인** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **확인** "확인" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 확인 → 누르기 · 창 닫기 → **(시트 닫힘)**
