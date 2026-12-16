# 시트 · 사업자 대출 — 화면 구성

- 노드 `524:3592` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 사업자 대출.png](<../시트 · 사업자 대출.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,394 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,394 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (사업자 대출)  (틀: Bottom Sheet)

![Frame](<03 Frame (사업자 대출).png>)

- 24,414 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **사업자 대출** "사업자 대출" — 24,414 · 87×25 · 글자 Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,416 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 필요한 자금에 맞게 골라요  (틀: Bottom Sheet)

![필요한 자금에 맞게 골라요](<04 필요한 자금에 맞게 골라요.png>)

- "필요한 자금에 맞게 골라요" — 24,455 · 327×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (운영자금)  (틀: Bottom Sheet)

![Frame](<05 Frame (운영자금).png>)

- 24,494 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **운영자금** "운영자금" — 24,502 · 56×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **기업운전자금대출** "기업운전자금대출" — 240,502 · 111×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 06 Frame (통장 한도)  (틀: Bottom Sheet)

![Frame](<06 Frame (통장 한도).png>)

- 24,549 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **통장 한도** "통장 한도" — 24,557 · 59×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **기업통장대출** "기업통장대출" — 268,557 · 83×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 07 Frame (정책자금)  (틀: Bottom Sheet)

![Frame](<07 Frame (정책자금).png>)

- 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **정책자금** "정책자금" — 24,612 · 56×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **소상공인 정책자금** "소상공인 정책자금" — 237,612 · 114×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 08 Frame (한도 · 금리)  (틀: Bottom Sheet)

![Frame](<08 Frame (한도 · 금리).png>)

- 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **한도 · 금리** "한도 · 금리" — 24,667 · 71×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **심사 후 정해져요** "심사 후 정해져요" — 247,667 · 104×23 · 글자 Noto Sans KR Bold 15/×1.5 #1A1A1A · 정렬 RIGHT

### 09 Frame (확인)  (틀: Bottom Sheet)

![Frame](<09 Frame (확인).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 신청하기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **확인** "확인" — 172,730 · 32×26 · 글자 Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 신청하기 → 누르기 · 창 닫기 → **(시트 닫힘)**
