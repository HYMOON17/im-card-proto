# 시트 · 카드 선택 — 화면 구성

- 노드 `417:1779` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 카드 선택.png](<../시트 · 카드 선택.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Bottom Sheet

![Bottom Sheet](<02 Bottom Sheet.png>)

- 0,520 · 375×292 · 세로 쌓기 간격 16 여백 16/24/40/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20
- 안쪽 구성:
  - **Frame** — 24,536 · 327×4 · 가로 쌓기 정렬 CENTER
    - **Rectangle** — 168,536 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2
  - **Frame** — 24,556 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **실적을 볼 카드** "실적을 볼 카드" — 24,556 · 107×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Close** — 부품 `Icon/Close` · 329,558 · 22×22 · 누르면 동작 있음(화면 전환 표)
  - **가지고 있는 카드 2장이에요** "가지고 있는 카드 2장이에요" — 24,597 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Card iM K-패스 카드** — 24,636 · 327×60 · 가로 쌓기 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **iM K-패스 카드 · 신용** "iM K-패스 카드 · 신용" — 41,653 · 156×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Card iM A 체크 카드** — 24,712 · 327×60 · 가로 쌓기 여백 16/16/16/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **iM A 체크카드 · 체크** "iM A 체크카드 · 체크" — 41,729 · 150×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Card iM K-패스 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Card iM A 체크 카드 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**
