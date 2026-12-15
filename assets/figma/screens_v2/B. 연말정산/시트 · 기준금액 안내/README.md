# 시트 · 기준금액 안내 — 화면 구성

- 노드 `264:1206` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 기준금액 안내.png](<../시트 · 기준금액 안내.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,382 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,382 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (소득공제 기준금액이란)  (틀: Bottom Sheet)

![Frame](<03 Frame (소득공제 기준금액이란).png>)

- 24,402 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **소득공제 기준금액이란** "소득공제 기준금액이란" — 24,402 · 170×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,404 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 총급여의 25%를 넘게 쓴 금액부터 소득공제를 받아요. 넘은 금액은 결제수단별로 공제율이 달라요.  (틀: Bottom Sheet)

![총급여의 25%를 넘게 쓴 금액부터 소득공제를 받아요. 넘은 금액은 결제수단별로 공제율이 달라요.](<04 총급여의 25%를 넘게 쓴 금액부터 소득공제를 받아요. 넘은 금액은 결제수단별로 공제율이 달라요..png>)

- "총급여의 25%를 넘게 쓴 금액부터 소득공제를 받아요. 넘은 금액은 결제수단별로 공제율이 달라요." — 24,443 · 327×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (신용카드)  (틀: Bottom Sheet)

![Frame](<05 Frame (신용카드).png>)

- 24,505 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **신용카드** "신용카드" — 24,515 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **15%** "15%" — 318,515 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (체크카드 · 현금영수증)  (틀: Bottom Sheet)

![Frame](<06 Frame (체크카드 · 현금영수증).png>)

- 24,564 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **체크카드 · 현금영수증** "체크카드 · 현금영수증" — 24,574 · 140×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **30%** "30%" — 318,574 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (전통시장 · 대중교통)  (틀: Bottom Sheet)

![Frame](<07 Frame (전통시장 · 대중교통).png>)

- 24,623 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **전통시장 · 대중교통** "전통시장 · 대중교통" — 24,633 · 126×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **40%** "40%" — 318,633 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 총급여 7천만 원 이하는 한 해 최대 300만 원까지 공제돼요  (틀: Bottom Sheet)

![총급여 7천만 원 이하는 한 해 최대 300만 원까지 공제돼요](<08 총급여 7천만 원 이하는 한 해 최대 300만 원까지 공제돼요.png>)

- "총급여 7천만 원 이하는 한 해 최대 300만 원까지 공제돼요" — 24,682 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 09 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<09 Frame (닫기).png>)

- 24,716 · 327×56 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,716 · 327×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,731 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
