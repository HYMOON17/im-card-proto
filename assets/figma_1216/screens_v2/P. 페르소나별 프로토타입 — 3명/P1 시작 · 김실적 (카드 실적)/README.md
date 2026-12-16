# P1 시작 · 김실적 (카드 실적) — 화면 구성

- 노드 `420:31` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 여백 72/24/34/24 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [P1 시작 · 김실적 (카드 실적).png](<../P1 시작 · 김실적 (카드 실적).png>)

## 블록 (위 → 아래)

### 01 chip

![chip](<01 chip.png>)

- 24,72 · 74×22 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 100
- 안쪽 구성:
  - **페르소나 1** "페르소나 1" — 34,76 · 54×14 · 글자 Caption 1/Bold = Noto Sans KR Bold 12/100% Primary/Normal #00A18E

### 02 gap

![gap](<02 gap.png>)

- 24,94 · 10×12

### 03 김실적

![김실적](<03 김실적.png>)

- "김실적" — 24,106 · 66×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A

### 04 gap

![gap](<04 gap.png>)

- 24,140 · 10×4

### 05 31세 · 직장인

![31세 · 직장인](<05 31세 · 직장인.png>)

- "31세 · 직장인" — 24,144 · 87×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 06 gap

![gap](<06 gap.png>)

- 24,167 · 10×24

### 07 정보

![정보](<07 정보.png>)

- 24,191 · 327×234 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Static/White #FFFFFF · 모서리 16
- 안쪽 구성:
  - **row** — 48,215 · 279×23 · 가로 쌓기 간격 16
    - **총급여** "총급여" — 48,215 · 92×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **연 4,200만 원** "연 4,200만 원" — 156,215 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,254 · 279×23 · 가로 쌓기 간격 16
    - **가진 iM 카드** "가진 iM 카드" — 48,254 · 92×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **K-패스(신용) · A체크(체크)** "K-패스(신용) · A체크(체크)" — 156,254 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,293 · 279×46 · 가로 쌓기 간격 16
    - **이번 달 카드 사용** "이번 달 카드 사용" — 48,293 · 92×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **2장 합계 68.9만 원** "2장 합계 68.9만 원" — 156,293 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,355 · 279×46 · 가로 쌓기 간격 16
    - **이번 달 실적** "이번 달 실적" — 48,355 · 92×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **A체크는 채웠고, K-패스는 2.5만 원 모자랄 것 같아요** "A체크는 채웠고, K-패스는 2.5만 원 모자랄 것 같아요" — 156,355 · 171×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 gap

![gap](<08 gap.png>)

- 24,425 · 10×16

### 09 고민

![고민](<09 고민.png>)

- 24,441 · 327×46 · 세로 쌓기 여백 16/16/16/16 · 배경 Primary/Tinted #DFF2EC · 모서리 16
- 안쪽 구성:
  - **“실적 채우려고 괜히 더 쓰고 싶진 않아요”** "“실적 채우려고 괜히 더 쓰고 싶진 않아요”" — 40,457 · 295×14 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 12/100% Label/Strong #1A1A1A

### 10 gap

![gap](<10 gap.png>)

- 24,487 · 10×24

### 11 이렇게 써 봐요

![이렇게 써 봐요](<11 이렇게 써 봐요.png>)

- "이렇게 써 봐요" — 24,511 · 72×14 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 12/100% Label/Alternative #9E9E9E

### 12 gap

![gap](<12 gap.png>)

- 24,525 · 10×10

### 13 흐름

![흐름](<13 흐름.png>)

- 24,535 · 327×85 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **step** — 24,535 · 235×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,536 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **1** "1" — 31,540 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **홈에서 카드 2장 실적 한눈에 보기** "홈에서 카드 2장 실적 한눈에 보기" — 54,535 · 205×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,566 · 277×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,567 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **2** "2" — 31,571 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **K-패스를 눌러 남은 금액·하루 얼마 보기** "K-패스를 눌러 남은 금액·하루 얼마 보기" — 54,566 · 247×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,597 · 219×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,598 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **3** "3" — 31,602 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **카드를 넘겨 A체크 실적도 확인** "카드를 넘겨 A체크 실적도 확인" — 54,597 · 189×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 14 flex

![flex](<14 flex.png>)

- 24,620 · 327×102

### 15 Button 시작하기

![Button 시작하기](<15 Button 시작하기.png>)

- 24,722 · 327×56 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **이 사람으로 시작하기** "이 사람으로 시작하기" — 135,743 · 105×14 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
- 누르면:
  - Button 시작하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
