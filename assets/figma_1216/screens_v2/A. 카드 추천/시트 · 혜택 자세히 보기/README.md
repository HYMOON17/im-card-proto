# 시트 · 혜택 자세히 보기 — 화면 구성

- 노드 `264:1131` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 혜택 자세히 보기.png](<../시트 · 혜택 자세히 보기.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,192 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,192 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (iM A 체크카드 혜택)  (틀: Bottom Sheet)

![Frame](<03 Frame (iM A 체크카드 혜택).png>)

- 24,212 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **iM A 체크카드 혜택** "iM A 체크카드 혜택" — 24,212 · 144×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,214 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 이 카드는 이런 곳에서 혜택을 받아요  (틀: Bottom Sheet)

![이 카드는 이런 곳에서 혜택을 받아요](<04 이 카드는 이런 곳에서 혜택을 받아요.png>)

- "이 카드는 이런 곳에서 혜택을 받아요" — 24,253 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (온라인쇼핑)  (틀: Bottom Sheet)

![Frame](<05 Frame (온라인쇼핑).png>)

- 24,292 · 327×81 · 가로 쌓기 간격 16 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,315 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Bag** — 부품 `Icon/Bag` · 32,323 · 20×20
  - **Frame** — 76,308 · 275×49 · 세로 쌓기 간격 8
    - **온라인쇼핑** "온라인쇼핑" — 76,308 · 69×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **쿠팡·무신사·컬리 5% 할인** "쿠팡·무신사·컬리 5% 할인" — 76,339 · 148×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 Frame (편의점)  (틀: Bottom Sheet)

![Frame](<06 Frame (편의점).png>)

- 24,389 · 327×81 · 가로 쌓기 간격 16 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,412 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Bag** — 부품 `Icon/Bag` · 32,420 · 20×20
  - **Frame** — 76,405 · 275×49 · 세로 쌓기 간격 8
    - **편의점** "편의점" — 76,405 · 42×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **GS25·CU·세븐일레븐 5% 할인** "GS25·CU·세븐일레븐 5% 할인" — 76,436 · 172×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 07 Frame (배달앱)  (틀: Bottom Sheet)

![Frame](<07 Frame (배달앱).png>)

- 24,486 · 327×81 · 가로 쌓기 간격 16 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,509 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Food** — 부품 `Icon/Food` · 32,517 · 20×20
  - **Frame** — 76,502 · 275×49 · 세로 쌓기 간격 8
    - **배달앱** "배달앱" — 76,502 · 42×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **배민·요기요·쿠팡이츠 5% 할인** "배민·요기요·쿠팡이츠 5% 할인" — 76,533 · 172×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 08 Frame (스트리밍)  (틀: Bottom Sheet)

![Frame](<08 Frame (스트리밍).png>)

- 24,583 · 327×81 · 가로 쌓기 간격 16 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 24,606 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
    - **Icon/Music** — 부품 `Icon/Music` · 32,614 · 20×20
  - **Frame** — 76,599 · 275×49 · 세로 쌓기 간격 8
    - **스트리밍** "스트리밍" — 76,599 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **넷플릭스·유튜브 프리미엄 10% 할인** "넷플릭스·유튜브 프리미엄 10% 할인" — 76,630 · 198×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 09 전월 30만 원 이상 쓰면 영역을 합쳐 월 1만 원까지 할인돼요  (틀: Bottom Sheet)

![전월 30만 원 이상 쓰면 영역을 합쳐 월 1만 원까지 할인돼요](<09 전월 30만 원 이상 쓰면 영역을 합쳐 월 1만 원까지 할인돼요.png>)

- "전월 30만 원 이상 쓰면 영역을 합쳐 월 1만 원까지 할인돼요" — 24,680 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 10 Frame (상품설명서)  (틀: Bottom Sheet)

![Frame](<10 Frame (상품설명서).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 상품설명서** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 64,730 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Button 닫기** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 255,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 상품설명서 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
