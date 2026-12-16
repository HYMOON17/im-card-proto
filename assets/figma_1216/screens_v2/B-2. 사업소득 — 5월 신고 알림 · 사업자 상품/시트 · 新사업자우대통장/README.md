# 시트 · 新사업자우대통장 — 화면 구성

- 노드 `524:3564` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 新사업자우대통장.png](<../시트 · 新사업자우대통장.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,449 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,449 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (新사업자우대통장)  (틀: Bottom Sheet)

![Frame](<03 Frame (新사업자우대통장).png>)

- 24,469 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **新사업자우대통장** "新사업자우대통장" — 24,469 · 134×25 · 글자 Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,471 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 사업 돈을 생활비와 나눠 관리할 수 있어요  (틀: Bottom Sheet)

![사업 돈을 생활비와 나눠 관리할 수 있어요](<04 사업 돈을 생활비와 나눠 관리할 수 있어요.png>)

- "사업 돈을 생활비와 나눠 관리할 수 있어요" — 24,510 · 327×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (대상)  (틀: Bottom Sheet)

![Frame](<05 Frame (대상).png>)

- 24,549 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **대상** "대상" — 24,557 · 28×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **개인사업자 · 단체 · 법인** "개인사업자 · 단체 · 법인" — 195,557 · 156×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 06 Frame (혜택)  (틀: Bottom Sheet)

![Frame](<06 Frame (혜택).png>)

- 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **혜택** "혜택" — 24,612 · 28×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **조건에 따라 수수료 면제** "조건에 따라 수수료 면제" — 202,612 · 149×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 07 Frame (가입)  (틀: Bottom Sheet)

![Frame](<07 Frame (가입).png>)

- 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **가입** "가입" — 24,667 · 28×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **영업점 · iM뱅크 앱** "영업점 · iM뱅크 앱" — 231,667 · 120×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 08 Frame (확인)  (틀: Bottom Sheet)

![Frame](<08 Frame (확인).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 신청하기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **확인** "확인" — 172,730 · 32×26 · 글자 Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 신청하기 → 누르기 · 창 닫기 → **(시트 닫힘)**
