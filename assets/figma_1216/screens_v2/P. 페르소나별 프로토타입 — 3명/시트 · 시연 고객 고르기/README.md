# 시트 · 시연 고객 고르기 — 화면 구성

- 노드 `457:18` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 시연 고객 고르기.png](<../시트 · 시연 고객 고르기.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,392 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,392 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (시연 고객 고르기)  (틀: Bottom Sheet)

![Frame](<03 Frame (시연 고객 고르기).png>)

- 24,412 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **시연 고객 고르기** "시연 고객 고르기" — 24,412 · 124×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,414 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 고객마다 가진 카드와 상황이 달라요. 보고 싶은 고객을 골라 주세요  (틀: Bottom Sheet)

![고객마다 가진 카드와 상황이 달라요. 보고 싶은 고객을 골라 주세요](<04 고객마다 가진 카드와 상황이 달라요. 보고 싶은 고객을 골라 주세요.png>)

- "고객마다 가진 카드와 상황이 달라요. 보고 싶은 고객을 골라 주세요" — 24,453 · 327×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Row 김실적 · 카드 실적  (틀: Bottom Sheet)

![Row 김실적 · 카드 실적](<05 Row 김실적 · 카드 실적.png>)

- 24,515 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **김실적 · 카드 실적** "김실적 · 카드 실적" — 24,523 · 116×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **K-패스·A체크 2장 ›** "K-패스·A체크 2장 ›" — 228,523 · 123×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 김실적 · 카드 실적 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**

### 06 Row 이소비 · 카드 추천  (틀: Bottom Sheet)

![Row 이소비 · 카드 추천](<06 Row 이소비 · 카드 추천.png>)

- 24,570 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **이소비 · 카드 추천** "이소비 · 카드 추천" — 24,578 · 116×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **iM 카드 없음 ›** "iM 카드 없음 ›" — 263,578 · 88×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 이소비 · 카드 추천 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 홈 · 이소비 (iM 카드 없음)**

### 07 Row 박연말 · 연말정산  (틀: Bottom Sheet)

![Row 박연말 · 연말정산](<07 Row 박연말 · 연말정산.png>)

- 24,625 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **박연말 · 연말정산** "박연말 · 연말정산" — 24,633 · 112×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **기준금액 넘음 ›** "기준금액 넘음 ›" — 256,633 · 95×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
- 누르면:
  - Row 박연말 · 연말정산 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 홈 · 박연말**

### 08 고르면 그 고객의 홈으로 이동해요  (틀: Bottom Sheet)

![고르면 그 고객의 홈으로 이동해요](<08 고르면 그 고객의 홈으로 이동해요.png>)

- "고르면 그 고객의 홈으로 이동해요" — 24,680 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 09 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<09 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
