# V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시 — 화면 구성

- 노드 `664:4594` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시.png](<../V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 화면 이동 (바로) → **V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,122 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,122 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (예상 혜택은 이렇게 계산했어요)  (틀: Bottom Sheet)

![Frame](<03 Frame (예상 혜택은 이렇게 계산했어요).png>)

- 24,142 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **예상 혜택은 이렇게 계산했어요** "예상 혜택은 이렇게 계산했어요" — 24,142 · 228×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,144 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 화면 이동 (바로) → **V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거**

### 04 지난 6개월 결제 내역으로 계산했어요  (틀: Bottom Sheet)

![지난 6개월 결제 내역으로 계산했어요](<04 지난 6개월 결제 내역으로 계산했어요.png>)

- "지난 6개월 결제 내역으로 계산했어요" — 24,183 · 327×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (한 달 평균 결제)  (틀: Bottom Sheet)

![Frame](<05 Frame (한 달 평균 결제).png>)

- 24,222 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **한 달 평균 결제** "한 달 평균 결제" — 24,230 · 93×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
  - **124.8만 원** "124.8만 원" — 279,230 · 72×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (혜택 받는 곳)  (틀: Bottom Sheet)

![Frame](<06 Frame (혜택 받는 곳).png>)

- 24,277 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **혜택 받는 곳** "혜택 받는 곳" — 24,285 · 76×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **온라인쇼핑 · 카페** "온라인쇼핑 · 카페" — 238,285 · 113×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (카드 혜택 (연간 환산))  (틀: Bottom Sheet)

![Frame](<07 Frame (카드 혜택 (연간 환산)).png>)

- 24,332 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **카드 혜택 (연간 환산)** "카드 혜택 (연간 환산)" — 24,340 · 131×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **119,680원** "119,680원" — 279,340 · 72×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 마일리지 행  (틀: Bottom Sheet)

![마일리지 행](<08 마일리지 행.png>)

- 24,387 · 327×55 · 세로 쌓기 여백 0/0/8/0
- 안쪽 구성:
  - **마일리지** — 24,387 · 327×31 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **마일리지 (원화 환산)** "마일리지 (원화 환산)" — 24,395 · 128×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **138,030원** "138,030원" — 279,395 · 72×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **1년 9,202마일 × 1마일 15원으로 계산했어요** "1년 9,202마일 × 1마일 15원으로 계산했어요" — 24,418 · 245×16 · 글자 Noto Sans KR Regular 13/100% #9E9E9E

### 09 바우처  (틀: Bottom Sheet)

![바우처](<09 바우처.png>)

- 24,458 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **바우처** "바우처" — 24,466 · 42×23 · 글자 Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **100,000원** "100,000원" — 279,466 · 72×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 10 Frame (연회비)  (틀: Bottom Sheet)

![Frame](<10 Frame (연회비).png>)

- 24,513 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **연회비** "연회비" — 24,521 · 42×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Neutral #757575
  - **117,000원** "117,000원" — 279,521 · 72×23 · 글자 Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 11 divider  (틀: Bottom Sheet)

- 24,568 · 327×1 · 배경 Line/Normal/Neutral #F1F3F4

### 12 Frame (1년 예상 혜택)  (틀: Bottom Sheet)

![Frame](<12 Frame (1년 예상 혜택).png>)

- 24,585 · 327×42 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **1년 예상 혜택** "1년 예상 혜택" — 24,593 · 96×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
  - **24.1만 원** "24.1만 원" — 280,593 · 71×26 · 글자 Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E

### 13 할인 한도와 전월 실적 조건을 넣어 계산했어요  (틀: Bottom Sheet)

![할인 한도와 전월 실적 조건을 넣어 계산했어요](<13 할인 한도와 전월 실적 조건을 넣어 계산했어요.png>)

- "할인 한도와 전월 실적 조건을 넣어 계산했어요" — 24,643 · 327×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 14 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<14 Frame (닫기).png>)

- 24,677 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,677 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,693 · 32×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 화면 이동 (바로) → **V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거**
