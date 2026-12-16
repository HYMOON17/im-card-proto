# 시트 · 예상 혜택 계산 — 화면 구성

- 노드 `264:1169` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 예상 혜택 계산.png](<../시트 · 예상 혜택 계산.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,230 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,230 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (예상 혜택은 이렇게 계산했어요)  (틀: Bottom Sheet)

![Frame](<03 Frame (예상 혜택은 이렇게 계산했어요).png>)

- 24,250 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **예상 혜택은 이렇게 계산했어요** "예상 혜택은 이렇게 계산했어요" — 24,250 · 228×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,252 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 지난 6개월 결제 내역으로 계산했어요  (틀: Bottom Sheet)

![지난 6개월 결제 내역으로 계산했어요](<04 지난 6개월 결제 내역으로 계산했어요.png>)

- "지난 6개월 결제 내역으로 계산했어요" — 24,291 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (한 달 평균 결제)  (틀: Bottom Sheet)

![Frame](<05 Frame (한 달 평균 결제).png>)

- 24,330 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **한 달 평균 결제** "한 달 평균 결제" — 24,338 · 93×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **70만 원** "70만 원" — 302,338 · 49×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (혜택 받는 결제)  (틀: Bottom Sheet)

![Frame](<06 Frame (혜택 받는 결제).png>)

- 24,385 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **혜택 받는 결제** "혜택 받는 결제" — 24,393 · 90×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **온라인쇼핑 16만 원 · 배달앱 14만 원 · 스트리밍 5만 원** "온라인쇼핑 16만 원 · 배달앱 14만 원 · 스트리밍 5만 원" — 114,393 · 345×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (한 달 예상 혜택)  (틀: Bottom Sheet)

![Frame](<07 Frame (한 달 예상 혜택).png>)

- 24,440 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **한 달 예상 혜택** "한 달 예상 혜택" — 24,448 · 93×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **8,335원** "8,335원" — 296,448 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 Frame (1년이면 (× 12개월))  (틀: Bottom Sheet)

![Frame](<08 Frame (1년이면 (× 12개월)).png>)

- 24,495 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **1년이면 (× 12개월)** "1년이면 (× 12개월)" — 24,503 · 126×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **100,020원** "100,020원" — 279,503 · 72×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 09 Frame (연회비)  (틀: Bottom Sheet)

![Frame](<09 Frame (연회비).png>)

- 24,550 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **연회비** "연회비" — 24,558 · 42×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **0원** "0원" — 328,558 · 23×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 10 divider  (틀: Bottom Sheet)

- 24,605 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4

### 11 Frame (1년 예상 혜택)  (틀: Bottom Sheet)

![Frame](<11 Frame (1년 예상 혜택).png>)

- 24,622 · 327×42 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **1년 예상 혜택** "1년 예상 혜택" — 24,630 · 96×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **10만 원** "10만 원" — 295,630 · 56×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E

### 12 전월 30만 원 이상, 월 할인 한도 1만 원을 넣어 계산했어요  (틀: Bottom Sheet)

![전월 30만 원 이상, 월 할인 한도 1만 원을 넣어 계산했어요](<12 전월 30만 원 이상, 월 할인 한도 1만 원을 넣어 계산했어요.png>)

- "전월 30만 원 이상, 월 할인 한도 1만 원을 넣어 계산했어요" — 24,680 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 13 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<13 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
