# (보류) C3-W 실적 채우려고 더 쓰는 경우 — 화면 구성

- 노드 `469:219` · 375×668
- 화면 자체: 0,0 · 375×668 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [(보류) C3-W 실적 채우려고 더 쓰는 경우.png](<../(보류) C3-W 실적 채우려고 더 쓰는 경우.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Hero  (틀: Content)

![Hero](<03 Hero.png>)

- 24,124 · 327×141 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **쿠팡 50,000원 · 실적 채우려고 더 쓰는 돈** "쿠팡 50,000원 · 실적 채우려고 더 쓰는 돈" — 24,124 · 223×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **실적 때문에 더 쓰면 오히려 손해예요** "실적 때문에 더 쓰면 / 오히려 손해예요" — 24,150 · 177×62 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
  - **−42,984원** "−42,984원" — 24,220 · 154×45 · 글자 Noto Sans KR Bold 32/×1.4 Status/Cautionary #FFAC0C

### 04 Breakdown  (틀: Content)

![Breakdown](<04 Breakdown.png>)

- 24,289 · 327×144 · 세로 쌓기 간격 16 여백 24/16/24/16 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
- 안쪽 구성:
  - **KV 더 쓰는 돈** — 41,314 · 293×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
    - **더 쓰는 돈** "더 쓰는 돈" — 41,314 · 58×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **−50,000원** "−50,000원" — 267,314 · 67×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
  - **KV 다음 달 K-패스 할인** — 41,350 · 293×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
    - **다음 달 K-패스 할인** "다음 달 K-패스 할인" — 41,350 · 113×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **+7,016원** "+7,016원" — 275,350 · 59×20 · 글자 Noto Sans KR Bold 14/×1.4 Primary/Normal #00A18E
  - **KV 실제로 남는 것** — 41,386 · 293×22 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
    - **실제로 남는 것** "실제로 남는 것" — 41,386 · 84×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
    - **−42,984원** "−42,984원" — 257,386 · 77×22 · 글자 Noto Sans KR Bold 16/×1.4 Status/Cautionary #FFAC0C

### 05 Tip  (틀: Content)

![Tip](<05 Tip.png>)

- 24,457 · 327×69 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **할인을 받으려고 필요 없는 결제를 하면 손해예요** "할인을 받으려고 필요 없는 결제를 하면 손해예요" — 24,457 · 297×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **원래 하려던 결제만 K-패스로 옮겨도 목표를 채울 수 있어요** "원래 하려던 결제만 K-패스로 옮겨도 목표를 채울 수 있어요" — 24,486 · 327×40 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 06 Buttons

![Buttons](<06 Buttons.png>)

- 0,550 · 375×84 · 가로 쌓기 간격 8 여백 16/24/16/24 · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Button 다시 비교하기** — 24,566 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **다시 비교하기** "다시 비교하기" — 142,581 · 92×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF
- 누르면:
  - Button 다시 비교하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C3-S 결제 전 카드 비교 · 조건 바꾸기**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,634 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
