# P2 시작 · 이소비 (카드 추천) — 화면 구성

- 노드 `420:74` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 여백 72/24/34/24 · 배경 Background/Normal/Alternative #F0F3F3
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [P2 시작 · 이소비 (카드 추천).png](<../P2 시작 · 이소비 (카드 추천).png>)

## 블록 (위 → 아래)

### 01 chip

![chip](<01 chip.png>)

- 24,72 · 74×22 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 100
- 안쪽 구성:
  - **페르소나 2** "페르소나 2" — 34,76 · 54×14 · 글자 Caption 1/Bold = Noto Sans KR Bold 12/100% Primary/Normal #00A18E

### 02 gap

![gap](<02 gap.png>)

- 24,94 · 10×12

### 03 이소비

![이소비](<03 이소비.png>)

- "이소비" — 24,106 · 66×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A

### 04 gap

![gap](<04 gap.png>)

- 24,140 · 10×4

### 05 28세 · 사회초년생

![28세 · 사회초년생](<05 28세 · 사회초년생.png>)

- "28세 · 사회초년생" — 24,144 · 115×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 06 gap

![gap](<06 gap.png>)

- 24,167 · 10×24

### 07 정보

![정보](<07 정보.png>)

- 24,191 · 327×257 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Static/White #FFFFFF · 모서리 16
- 안쪽 구성:
  - **row** — 48,215 · 279×23 · 가로 쌓기 간격 16
    - **총급여** "총급여" — 48,215 · 92×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **연 3,600만 원** "연 3,600만 원" — 156,215 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,254 · 279×46 · 가로 쌓기 간격 16
    - **가진 iM 카드** "가진 iM 카드" — 48,254 · 92×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **없음 · 다른 카드사 신용·체크 1장씩** "없음 · 다른 카드사 신용·체크 1장씩" — 156,254 · 171×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,316 · 279×46 · 가로 쌓기 간격 16
    - **한 달 카드 사용** "한 달 카드 사용" — 48,316 · 92×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **55만~85만 원** "55만~85만 원" — 156,316 · 171×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **row** — 48,378 · 279×46 · 가로 쌓기 간격 16
    - **많이 쓰는 곳** "많이 쓰는 곳" — 48,378 · 92×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **온라인쇼핑 · 배달 · OTT가 절반이에요** "온라인쇼핑 · 배달 · OTT가 절반이에요" — 156,378 · 171×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 08 gap

![gap](<08 gap.png>)

- 24,448 · 10×16

### 09 고민

![고민](<09 고민.png>)

- 24,464 · 327×84 · 세로 쌓기 여백 16/16/16/16 · 배경 Primary/Tinted #DFF2EC · 모서리 16
- 안쪽 구성:
  - **“어떤 카드가 나한테 이득인지 모르겠어요”** "“어떤 카드가 나한테 이득인지 모르겠어요”" — 40,480 · 295×52 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A

### 10 gap

![gap](<10 gap.png>)

- 24,548 · 10×24

### 11 이렇게 써 봐요

![이렇게 써 봐요](<11 이렇게 써 봐요.png>)

- "이렇게 써 봐요" — 24,572 · 72×14 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 12/100% Label/Alternative #9E9E9E

### 12 gap

![gap](<12 gap.png>)

- 24,586 · 10×10

### 13 흐름

![흐름](<13 흐름.png>)

- 24,596 · 327×85 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **step** — 24,596 · 218×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,597 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **1** "1" — 31,601 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **홈에서 ‘내게 맞는 카드’ 누르기** "홈에서 ‘내게 맞는 카드’ 누르기" — 54,596 · 188×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,627 · 240×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,628 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **2** "2" — 31,632 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **다른 카드사 소비 불러와서 AI 분석** "다른 카드사 소비 불러와서 AI 분석" — 54,627 · 210×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **step** — 24,658 · 206×23 · 가로 쌓기 간격 8/CENTER
    - **num** — 24,659 · 22×22 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 11
      - **3** "3" — 31,663 · 8×14 · 글자 Caption 2/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
    - **추천 카드 비교하고 신청하기** "추천 카드 비교하고 신청하기" — 54,658 · 176×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 14 flex

![flex](<14 flex.png>)

- 24,681 · 327×41

### 15 Button 시작하기

![Button 시작하기](<15 Button 시작하기.png>)

- 24,722 · 327×56 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **이 사람으로 시작하기** "이 사람으로 시작하기" — 135,743 · 105×14 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 12/100% Static/White #FFFFFF
- 누르면:
  - Button 시작하기 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P2 홈 · 이소비 (iM 카드 없음)**
