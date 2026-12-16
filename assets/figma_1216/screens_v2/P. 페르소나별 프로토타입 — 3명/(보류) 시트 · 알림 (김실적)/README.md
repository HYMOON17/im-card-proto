# (보류) 시트 · 알림 (김실적) — 화면 구성

- 노드 `470:38` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [(보류) 시트 · 알림 (김실적).png](<../(보류) 시트 · 알림 (김실적).png>)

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

### 03 Frame (알림)  (틀: Bottom Sheet)

![Frame](<03 Frame (알림).png>)

- 24,469 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **알림** "알림" — 24,469 · 34×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,471 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 카드와 연말정산 소식을 모아 보여줘요  (틀: Bottom Sheet)

![카드와 연말정산 소식을 모아 보여줘요](<04 카드와 연말정산 소식을 모아 보여줘요.png>)

- "카드와 연말정산 소식을 모아 보여줘요" — 24,510 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Row 알림 1  (틀: Bottom Sheet)

![Row 알림 1](<05 Row 알림 1.png>)

- 24,549 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **K-패스 실적이 2.5만 원 모자랄 것 같아요** "K-패스 실적이 2.5만 원 모자랄 것 같아요" — 24,557 · 249×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **오늘 ›** "오늘 ›" — 315,557 · 36×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 알림 1 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**

### 06 Row 알림 2  (틀: Bottom Sheet)

![Row 알림 2](<06 Row 알림 2.png>)

- 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **A체크카드 12월 실적을 채웠어요** "A체크카드 12월 실적을 채웠어요" — 24,612 · 202×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **12월 9일 ›** "12월 9일 ›" — 285,612 · 66×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 알림 2 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**

### 07 Row 알림 3  (틀: Bottom Sheet)

![Row 알림 3](<07 Row 알림 3.png>)

- 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **남은 결제 카드 비교해 보기** "남은 결제 카드 비교해 보기" — 24,667 · 166×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **12월 9일 ›** "12월 9일 ›" — 285,667 · 66×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 알림 3 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C3-S 결제 전 카드 비교 · 조건 바꾸기**

### 08 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<08 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
