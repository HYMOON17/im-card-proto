# P3 시작 · 박연말 (연말정산) — 화면 구성

- 노드 `420:117` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 여백 72/24/34/24 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [P3 시작 · 박연말 (연말정산).png](<../P3 시작 · 박연말 (연말정산).png>)

## 블록 (위 → 아래)

### 01 chip

![chip](<01 chip.png>)

- 24,72 · 74×22 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 100
- 안쪽 구성:
  - **페르소나 3** "페르소나 3" — 34,76 · 54×14 · 글자 Caption 1/Bold = Noto Sans KR Bold 12/100% Primary/Normal #00A18E

### 02 gap

![gap](<02 gap.png>)

- 24,94 · 10×12

### 03 박연말

![박연말](<03 박연말.png>)

- "박연말" — 24,106 · 66×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A

### 04 gap

![gap](<04 gap.png>)

- 24,140 · 10×4

### 05 35세 · 직장인

![35세 · 직장인](<05 35세 · 직장인.png>)

- "35세 · 직장인" — 24,144 · 87×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 06 gap

![gap](<06 gap.png>)

- 24,167 · 10×24

### 07 정보

![정보](<07 정보.png>)

- 24,191 · 327×234 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Static/White #FFFFFF · 모서리 16
- 안쪽 구성:
  - **row** — 48,215 · 279×23 · 가로 쌓기 간격 16
    - **총급여** "총급여" — 48,215 · 92×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **연 4,800만 원** "연 4,800만 원" — 156,215 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,254 · 279×46 · 가로 쌓기 간격 16
    - **가진 iM 카드** "가진 iM 카드" — 48,254 · 92×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **A체크(후불교통) · 다른 카드사 신용 1장** "A체크(후불교통) · 다른 카드사 신용 1장" — 156,254 · 171×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,316 · 279×46 · 가로 쌓기 간격 16
    - **올해 카드 사용** "올해 카드 사용" — 48,316 · 92×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **1,350.5만 원 · 기준금액 넘음** "1,350.5만 원 · 기준금액 넘음" — 156,316 · 171×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,378 · 279×23 · 가로 쌓기 간격 16
    - **고민** "고민" — 48,378 · 92×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **신용카드로만 결제해 왔어요** "신용카드로만 결제해 왔어요" — 156,378 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 gap

![gap](<08 gap.png>)

- 24,425 · 10×16

### 09 고민

![고민](<09 고민.png>)

- 24,441 · 327×84 · 세로 쌓기 여백 16/16/16/16 · 배경 Primary/Tinted #DFF2EC · 모서리 16
- 안쪽 구성:
  - **“남은 12월, 신용카드로 계속 써도 될까요?”** "“남은 12월, 신용카드로 계속 써도 될까요?”" — 40,457 · 295×52 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A

### 10 gap

![gap](<10 gap.png>)

- 24,525 · 10×24

### 11 이렇게 써 봐요

![이렇게 써 봐요](<11 이렇게 써 봐요.png>)

- "이렇게 써 봐요" — 24,549 · 72×14 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 12/100% Label/Alternative #9E9E9E

### 12 gap

![gap](<12 gap.png>)

- 24,563 · 10×10

### 13 흐름

![흐름](<13 흐름.png>)

- 24,573 · 327×85 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **step** — 24,573 · 179×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,574 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **1** "1" — 31,578 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **홈 배너로 연말정산 시작** "홈 배너로 연말정산 시작" — 54,573 · 149×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,604 · 240×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,605 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **2** "2" — 31,609 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **AI 분석으로 기준금액 넘은 것 확인** "AI 분석으로 기준금액 넘은 것 확인" — 54,604 · 210×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,635 · 234×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,636 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **3** "3" — 31,640 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **남은 12월 신용 vs 체크 결제 비교** "남은 12월 신용 vs 체크 결제 비교" — 54,635 · 204×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 14 flex

![flex](<14 flex.png>)

- 24,658 · 327×64

### 15 Button 시작하기

![Button 시작하기](<15 Button 시작하기.png>)

- 24,722 · 327×56 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **이 사람으로 시작하기** "이 사람으로 시작하기" — 135,743 · 105×14 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
- 누르면:
  - Button 시작하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 홈 · 박연말**
