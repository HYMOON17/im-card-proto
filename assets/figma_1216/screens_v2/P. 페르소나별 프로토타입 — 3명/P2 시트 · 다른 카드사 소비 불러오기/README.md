# P2 시트 · 다른 카드사 소비 불러오기 — 화면 구성

- 노드 `453:18` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [P2 시트 · 다른 카드사 소비 불러오기.png](<../P2 시트 · 다른 카드사 소비 불러오기.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,429 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,429 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (다른 카드사 소비도 불러올까요)  (틀: Bottom Sheet)

![Frame](<03 Frame (다른 카드사 소비도 불러올까요).png>)

- 24,449 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **다른 카드사 소비도 불러올까요** "다른 카드사 소비도 불러올까요" — 24,449 · 227×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,451 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 iM 카드가 없어도 지금 쓰는 카드 결제 내역으로 맞는 카드를 찾아드려요  (틀: Bottom Sheet)

![iM 카드가 없어도 지금 쓰는 카드 결제 내역으로 맞는 카드를 찾아드려요](<04 iM 카드가 없어도 지금 쓰는 카드 결제 내역으로 맞는 카드를 찾아드려요.png>)

- "iM 카드가 없어도 지금 쓰는 카드 결제 내역으로 맞는 카드를 찾아드려요" — 24,490 · 327×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (다른 카드사 신용카드 A)  (틀: Bottom Sheet)

![Frame](<05 Frame (다른 카드사 신용카드 A).png>)

- 24,552 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **다른 카드사 신용카드 A** "다른 카드사 신용카드 A" — 24,560 · 144×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연결하기** "연결하기" — 295,560 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 06 Frame (다른 카드사 체크카드 B)  (틀: Bottom Sheet)

![Frame](<06 Frame (다른 카드사 체크카드 B).png>)

- 24,607 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **다른 카드사 체크카드 B** "다른 카드사 체크카드 B" — 24,615 · 145×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연결하기** "연결하기" — 295,615 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 07 마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요  (틀: Bottom Sheet)

![마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요](<07 마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요.png>)

- "마이데이터로 불러와요. 카드사 로그인 없이 본인 인증만 하면 돼요" — 24,662 · 327×36 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Assistive #B4B4B4

### 08 Frame (나중에)  (틀: Bottom Sheet)

![Frame](<08 Frame (나중에).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 나중에** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **나중에** "나중에" — 80,730 · 47×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Primary/Normal #00A18E
  - **Button 불러오고 분석하기** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **불러오고 분석하기** "불러오고 분석하기" — 207,730 · 129×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 나중에 → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 불러오고 분석하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 A1 AI 소비 분석 중**
