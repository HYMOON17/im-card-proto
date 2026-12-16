# 시트 · 다른 카드사 카드 더하기 — 화면 구성

- 노드 `430:46` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 다른 카드사 카드 더하기.png](<../시트 · 다른 카드사 카드 더하기.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,319 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,319 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (다른 카드사 카드도 더할까요)  (틀: Bottom Sheet)

![Frame](<03 Frame (다른 카드사 카드도 더할까요).png>)

- 24,339 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **다른 카드사 카드도 더할까요** "다른 카드사 카드도 더할까요" — 24,339 · 210×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,341 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 연결한 카드 사용액만 연말정산 계산에 들어가요. 다른 카드사 카드를 쓰고 있다면 연결해 주세요  (틀: Bottom Sheet)

![연결한 카드 사용액만 연말정산 계산에 들어가요. 다른 카드사 카드를 쓰고 있다면 연결해 주세요](<04 연결한 카드 사용액만 연말정산 계산에 들어가요. 다른 카드사 카드를 쓰고 있다면 연결해 주세요.png>)

- "연결한 카드 사용액만 연말정산 계산에 들어가요. 다른 카드사 카드를 쓰고 있다면 연결해 주세요" — 24,380 · 327×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (지금 연결된 카드)  (틀: Bottom Sheet)

![Frame](<05 Frame (지금 연결된 카드).png>)

- 24,442 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **지금 연결된 카드** "지금 연결된 카드" — 24,450 · 104×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **2장** "2장" — 328,450 · 23×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4

### 06 Frame (신한카드)  (틀: Bottom Sheet)

![Frame](<06 Frame (신한카드).png>)

- 24,497 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **신한카드** "신한카드" — 24,505 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연결하기** "연결하기" — 295,505 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 07 Frame (삼성카드)  (틀: Bottom Sheet)

![Frame](<07 Frame (삼성카드).png>)

- 24,552 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **삼성카드** "삼성카드" — 24,560 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연결하기** "연결하기" — 295,560 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 08 Frame (현대카드)  (틀: Bottom Sheet)

![Frame](<08 Frame (현대카드).png>)

- 24,607 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **현대카드** "현대카드" — 24,615 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연결하기** "연결하기" — 295,615 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 09 마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요  (틀: Bottom Sheet)

![마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요](<09 마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요.png>)

- "마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요" — 24,662 · 327×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 10 Frame (나중에)  (틀: Bottom Sheet)

![Frame](<10 Frame (나중에).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 나중에** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **나중에** "나중에" — 80,730 · 47×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E
  - **Button 연결하기** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **연결하기** "연결하기" — 240,730 · 63×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 나중에 → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 연결하기 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 카드사 연결 완료**
