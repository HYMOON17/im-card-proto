# X6 검색 (이소비) — 화면 구성

- 노드 `475:393` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X6 검색 (이소비).png](<../X6 검색 (이소비).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Top

![Top](<02 Top.png>)

- 0,44 · 375×60 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Back** "←" — 24,60 · 20×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A · 누르면 동작 있음(화면 전환 표)
  - **통합검색** "통합검색" — 60,62 · 67×25 · 글자 Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Back → 누르기 · 뒤로 → **(이전 화면)**

### 03 Search Box  (틀: Content)

![Search Box](<03 Search Box.png>)

- 24,112 · 327×48 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
- 안쪽 구성:
  - **⌕** "⌕" — 40,125 · 11×22 · 글자 Noto Sans KR Bold 16/×1.4 Label/Assistive #B4B4B4
  - **검색어를 입력하세요** "검색어를 입력하세요" — 59,126 · 128×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Assistive #B4B4B4

### 04 Recent  (틀: Content)

![Recent](<04 Recent.png>)

- 24,184 · 327×133 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **최근검색어** "최근검색어" — 24,184 · 69×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Recent 연말정산** — 24,213 · 327×48 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
    - **연말정산** "연말정산" — 24,227 · 56×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
    - **R** — 290,228 · 61×18 · 가로 쌓기 간격 16
      - **12.14** "12.14" — 290,228 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **✕** "✕" — 339,228 · 12×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **Recent 카드 실적** — 24,269 · 327×48 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER · 누르면 동작 있음(화면 전환 표)
    - **카드 실적** "카드 실적" — 24,283 · 59×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
    - **R** — 290,284 · 61×18 · 가로 쌓기 간격 16
      - **12.10** "12.10" — 290,284 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **✕** "✕" — 339,284 · 12×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
- 누르면:
  - Recent 연말정산 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **상황 · 연말정산 · iM 카드 없음 — 동의**
  - Recent 카드 실적 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **P2 시트 · 다른 카드사 소비 불러오기**

### 05 Popular  (틀: Content)

![Popular](<05 Popular.png>)

- 24,341 · 327×113 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **많이 찾는 검색어** "많이 찾는 검색어" — 24,341 · 104×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Tags** — 24,370 · 327×84 · 가로 쌓기 간격 8
    - **Tag #연말정산** — 24,370 · 94×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **#연말정산** "#연말정산" — 41,379 · 60×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Tag #카드실적** — 126,370 · 94×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **#카드실적** "#카드실적" — 143,379 · 60×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Tag #카드추천** — 228,370 · 94×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **#카드추천** "#카드추천" — 245,379 · 60×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Tag #자동이체** — 24,416 · 94×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **#자동이체** "#자동이체" — 41,425 · 60×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Tag #FAQ** — 126,416 · 68×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **#FAQ** "#FAQ" — 143,425 · 34×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Tag #연말정산 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **상황 · 연말정산 · iM 카드 없음 — 동의**
  - Tag #카드실적 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **P2 시트 · 다른 카드사 소비 불러오기**
  - Tag #카드추천 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 A1 AI 소비 분석 중**
  - Tag #자동이체 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tag #FAQ → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
