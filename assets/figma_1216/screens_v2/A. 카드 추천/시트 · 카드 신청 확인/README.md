# 시트 · 카드 신청 확인 — 화면 구성

- 노드 `430:1584` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 카드 신청 확인.png](<../시트 · 카드 신청 확인.png>)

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

### 03 Frame (신청 전에 확인해 주세요)  (틀: Bottom Sheet)

![Frame](<03 Frame (신청 전에 확인해 주세요).png>)

- 24,414 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **신청 전에 확인해 주세요** "신청 전에 확인해 주세요" — 24,414 · 177×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,416 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 아래 내용으로 카드를 만들어요  (틀: Bottom Sheet)

![아래 내용으로 카드를 만들어요](<04 아래 내용으로 카드를 만들어요.png>)

- "아래 내용으로 카드를 만들어요" — 24,455 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (카드)  (틀: Bottom Sheet)

![Frame](<05 Frame (카드).png>)

- 24,494 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **카드** "카드" — 24,502 · 28×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **iM A 체크카드** "iM A 체크카드" — 262,502 · 89×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (연결 계좌)  (틀: Bottom Sheet)

![Frame](<06 Frame (연결 계좌).png>)

- 24,549 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **연결 계좌** "연결 계좌" — 24,557 · 59×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **iM 입출금통장 508-16-******-7** "iM 입출금통장 508-16-******-7" — 142,557 · 209×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (연회비 · 발급수수료)  (틀: Bottom Sheet)

![Frame](<07 Frame (연회비 · 발급수수료).png>)

- 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **연회비 · 발급수수료** "연회비 · 발급수수료" — 24,612 · 126×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **없음 · 앱 발급 시 면제** "없음 · 앱 발급 시 면제" — 214,612 · 137×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 08 Frame (받는 곳)  (틀: Bottom Sheet)

![Frame](<08 Frame (받는 곳).png>)

- 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **받는 곳** "받는 곳" — 24,667 · 45×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **등록된 집 주소** "등록된 집 주소" — 261,667 · 90×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 09 Frame (취소)  (틀: Bottom Sheet)

![Frame](<09 Frame (취소).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 취소** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **취소** "취소" — 88,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E
  - **Button 신청하기** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **신청하기** "신청하기" — 240,730 · 63×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 취소 → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 신청하기 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 카드 신청 완료**
