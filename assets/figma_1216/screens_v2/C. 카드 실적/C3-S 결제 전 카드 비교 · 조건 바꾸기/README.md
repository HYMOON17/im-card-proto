# C3-S 결제 전 카드 비교 · 조건 바꾸기 — 화면 구성

- 노드 `469:18` · 375×994 (세로 994 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×994 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C3-S 결제 전 카드 비교 · 조건 바꾸기.png](<../C3-S 결제 전 카드 비교 · 조건 바꾸기.png>)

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
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Title  (틀: Content)

![Title](<03 Title.png>)

- 24,124 · 327×59 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **조건을 바꿔서 다시 비교해요** "조건을 바꿔서 다시 비교해요" — 24,124 · 258×31 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A
  - **평소 결제를 기준으로 먼저 계산했어요. 필요한 것만 바꿔 주세요** "평소 결제를 기준으로 먼저 계산했어요. 필요한 것만 바꿔 주세요" — 24,163 · 364×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 04 Group 어디서 결제하나요?  (틀: Content)

![Group 어디서 결제하나요?](<04 Group 어디서 결제하나요_.png>)

- 24,207 · 327×159 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **어디서 결제하나요?** "어디서 결제하나요?" — 24,207 · 122×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Chips** — 24,236 · 327×130 · 가로 쌓기 간격 8
    - **Chip 배달의민족** — 24,236 · 99×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Primary/Tinted #DFF2EC · 테두리 1 Primary/Normal #00A18E · 모서리 20
      - **배달의민족** "배달의민족" — 41,245 · 65×20 · 글자 Noto Sans KR Bold 14/×1.4 Primary/Normal #00A18E
    - **Chip 쿠팡이츠** — 131,236 · 86×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **쿠팡이츠** "쿠팡이츠" — 148,245 · 52×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Chip 스타벅스 동성로점** — 24,282 · 141×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **스타벅스 동성로점** "스타벅스 동성로점" — 41,291 · 107×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Chip 쿠팡** — 173,282 · 60×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **쿠팡** "쿠팡" — 190,291 · 26×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Chip 유튜브 프리미엄** — 24,328 · 128×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **유튜브 프리미엄** "유튜브 프리미엄" — 41,337 · 94×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 05 Group 얼마를 결제하나요?  (틀: Content)

![Group 얼마를 결제하나요?](<05 Group 얼마를 결제하나요_.png>)

- 24,390 · 327×137 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **얼마를 결제하나요?** "얼마를 결제하나요?" — 24,390 · 122×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Input** — 24,419 · 327×62 · 가로 쌓기 간격 8 여백 16/16/16/16 정렬 SPACE_BETWEEN · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **36,000** "36,000" — 41,436 · 66×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
    - **원** "원" — 315,436 · 19×28 · 글자 Noto Sans KR Regular 20/×1.4 Label/Alternative #9E9E9E
  - **Quick** — 24,489 · 261×38 · 가로 쌓기 간격 8
    - **Chip +1만 원** — 24,489 · 79×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **+1만 원** "+1만 원" — 41,498 · 45×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Chip +5만 원** — 111,489 · 79×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **+5만 원** "+5만 원" — 128,498 · 45×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Chip +10만 원** — 198,489 · 87×38 · 가로 쌓기 여백 8/16/8/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 20
      - **+10만 원** "+10만 원" — 215,498 · 53×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 06 Group 어떤 돈인가요?  (틀: Content)

![Group 어떤 돈인가요?](<06 Group 어떤 돈인가요_.png>)

- 24,551 · 327×192 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **어떤 돈인가요?** "어떤 돈인가요?" — 24,551 · 94×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Option 원래 쓸 돈** — 24,580 · 327×78 · 세로 쌓기 간격 4 여백 16/16/16/16 · 배경 Primary/Tinted #DFF2EC · 테두리 1.5 Primary/Normal #00A18E · 모서리 12
    - **원래 쓸 돈** "원래 쓸 돈" — 42,598 · 62×21 · 글자 Noto Sans KR Bold 15/×1.4 Primary/Normal #00A18E
    - **원래 하려던 결제예요** "원래 하려던 결제예요" — 42,623 · 114×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Option 실적 채우려고 더 쓰는 돈** — 24,666 · 327×77 · 세로 쌓기 간격 4 여백 16/16/16/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **실적 채우려고 더 쓰는 돈** "실적 채우려고 더 쓰는 돈" — 41,683 · 152×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
    - **실적을 채우려고 추가로 하는 결제예요** "실적을 채우려고 추가로 하는 결제예요" — 41,708 · 203×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 07 Group 원래 결제하려던 카드  (틀: Content)

![Group 원래 결제하려던 카드](<07 Group 원래 결제하려던 카드.png>)

- 24,767 · 327×85 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **원래 결제하려던 카드** "원래 결제하려던 카드" — 24,767 · 131×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Cards** — 24,796 · 327×56 · 가로 쌓기 간격 8
    - **Option iM A 체크카드** — 24,796 · 160×56 · 세로 쌓기 간격 4 여백 16/16/16/16 · 배경 Primary/Tinted #DFF2EC · 테두리 1.5 Primary/Normal #00A18E · 모서리 12
      - **iM A 체크카드** "iM A 체크카드" — 42,814 · 89×21 · 글자 Noto Sans KR Bold 15/×1.4 Primary/Normal #00A18E
    - **Option iM K-패스 카드** — 192,796 · 159×55 · 세로 쌓기 간격 4 여백 16/16/16/16 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
      - **iM K-패스 카드** "iM K-패스 카드" — 209,813 · 95×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 08 Buttons

![Buttons](<08 Buttons.png>)

- 0,876 · 375×84 · 가로 쌓기 간격 8 여백 16/24/16/24 · 배경 Static/White #FFFFFF
- 안쪽 구성:
  - **Button 이득 비교하기** — 24,892 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **이 조건으로 다시 비교** "이 조건으로 다시 비교" — 116,907 · 144×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF
- 누르면:
  - Button 이득 비교하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C3 결제 전 카드 비교 (가정값 결과 먼저)**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,960 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
