# (보류) 시트 · 알림 (박연말) — 화면 구성

- 노드 `470:90` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [(보류) 시트 · 알림 (박연말).png](<../(보류) 시트 · 알림 (박연말).png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Bottom Sheet

![Bottom Sheet](<02 Bottom Sheet.png>)

- 0,488 · 375×324 · 세로 쌓기 간격 16 여백 16/24/40/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20
- 안쪽 구성:
  - **Frame** — 24,504 · 327×4 · 가로 쌓기 정렬 CENTER
    - **Rectangle** — 168,504 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2
  - **Frame** — 24,524 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **알림** "알림" — 24,524 · 34×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Close** — 부품 `Icon/Close` · 329,526 · 22×22 · 누르면 동작 있음(화면 전환 표)
  - **카드와 연말정산 소식을 모아 보여줘요** "카드와 연말정산 소식을 모아 보여줘요" — 24,565 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Row 알림 1** — 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
    - **카드 소득공제 기준금액을 넘었어요** "카드 소득공제 기준금액을 넘었어요" — 24,612 · 218×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **11월 5일 ›** "11월 5일 ›" — 285,612 · 66×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
  - **Row 알림 2** — 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
    - **남은 12월은 체크카드로 결제하면 +9만 원** "남은 12월은 체크카드로 결제하면 +9만 원" — 24,667 · 258×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **오늘 ›** "오늘 ›" — 315,667 · 36×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Assistive #B4B4B4
  - **Frame** — 24,714 · 327×58 · 가로 쌓기 간격 8
    - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
      - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Row 알림 1 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 B1 정보 제공 동의**
  - Row 알림 2 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 B1 정보 제공 동의**
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
