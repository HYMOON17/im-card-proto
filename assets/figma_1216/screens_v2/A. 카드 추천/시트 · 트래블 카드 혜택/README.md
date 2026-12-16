# 시트 · 트래블 카드 혜택 — 화면 구성

- 노드 `430:1786` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 트래블 카드 혜택.png](<../시트 · 트래블 카드 혜택.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,397 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,397 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (iM 트래블 카드 혜택)  (틀: Bottom Sheet)

![Frame](<03 Frame (iM 트래블 카드 혜택).png>)

- 24,417 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **iM 트래블 카드 혜택** "iM 트래블 카드 혜택" — 24,417 · 148×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,419 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 이 카드는 이런 곳에서 혜택을 받아요  (틀: Bottom Sheet)

![이 카드는 이런 곳에서 혜택을 받아요](<04 이 카드는 이런 곳에서 혜택을 받아요.png>)

- "이 카드는 이런 곳에서 혜택을 받아요" — 24,458 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (온라인쇼핑·배달앱)  (틀: Bottom Sheet)

![Frame](<05 Frame (온라인쇼핑·배달앱).png>)

- 24,497 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **온라인쇼핑·배달앱** "온라인쇼핑·배달앱" — 24,505 · 119×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **10%** "10%" — 318,505 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (이동통신·스트리밍)  (틀: Bottom Sheet)

![Frame](<06 Frame (이동통신·스트리밍).png>)

- 24,552 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **이동통신·스트리밍** "이동통신·스트리밍" — 24,560 · 119×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **10%** "10%" — 318,560 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (커피·편의점·생활용품)  (틀: Bottom Sheet)

![Frame](<07 Frame (커피·편의점·생활용품).png>)

- 24,607 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **커피·편의점·생활용품** "커피·편의점·생활용품" — 24,615 · 142×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **10%** "10%" — 318,615 · 33×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 여행·면세점 5% · 공항라운지 반기 1회(VISA) · 전월 30만 원 이상일 때  (틀: Bottom Sheet)

![여행·면세점 5% · 공항라운지 반기 1회(VISA) · 전월 30만 원 이상일 때](<08 여행·면세점 5% · 공항라운지 반기 1회(VISA) · 전월 30만 원 이상일 때.png>)

- "여행·면세점 5% · 공항라운지 반기 1회(VISA) · 전월 30만 원 이상일 때" — 24,662 · 327×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 09 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<09 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 88,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E
  - **Button 상품설명서** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **상품설명서** "상품설명서" — 232,730 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 상품설명서 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
