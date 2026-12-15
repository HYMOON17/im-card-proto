# 시트 · 혜택 영역별 한도 — 화면 구성

- 노드 `264:1322` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 혜택 영역별 한도.png](<../시트 · 혜택 영역별 한도.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Bottom Sheet

![Bottom Sheet](<02 Bottom Sheet.png>)

- 0,452 · 375×360 · 세로 쌓기 간격 16 여백 12/24/40/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20
- 안쪽 구성:
  - **Frame** — 24,464 · 327×4 · 가로 쌓기 정렬 CENTER
    - **Rectangle** — 168,464 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2
  - **Frame** — 24,484 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **혜택 영역별 한도** "혜택 영역별 한도" — 24,484 · 125×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Close** — 부품 `Icon/Close` · 329,486 · 22×22 · 누르면 동작 있음(화면 전환 표)
  - **실적을 채우면 다음 달 받을 수 있는 혜택이에요** "실적을 채우면 다음 달 받을 수 있는 혜택이에요" — 24,525 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Frame** — 24,564 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
    - **지금 실적이면** "지금 실적이면" — 24,574 · 87×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **0원** "0원" — 328,574 · 23×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,623 · 327×43 · 가로 쌓기 여백 10/0/10/0 정렬 SPACE_BETWEEN/CENTER
    - **30만 원을 채우면** "30만 원을 채우면" — 24,633 · 107×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **7,016원** "7,016원" — 296,633 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **영역별 할인율과 한도는 상품설명서 기준이에요** "영역별 할인율과 한도는 상품설명서 기준이에요" — 24,682 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **Frame** — 24,716 · 327×56 · 가로 쌓기 간격 8
    - **Button 닫기** — 24,716 · 327×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
      - **닫기** "닫기" — 172,731 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
