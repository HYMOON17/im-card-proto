# B1-2 직접 입력 — 화면 구성

- 노드 `263:1166` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-2 직접 입력.png](<../B1-2 직접 입력.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (소득 유형)  (틀: Content)

![Frame](<03 Frame (소득 유형).png>)

- 0,100 · 375×118 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Headline** — 0,108 · 375×102 · 세로 쌓기 간격 8 여백 0/24/0/24
    - **Line 1** — 24,108 · 181×34 · 가로 쌓기
      - **Highlight** "소득 유형" — 24,108 · 88×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Brand #00C4A6
      - **Line 1 Rest** "과 급여를" — 112,108 · 93×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Line 2** "입력해 주세요" — 24,150 · 137×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Label/Strong #1A1A1A
    - **Caption** "입력한 정보로만 계산해요" — 24,192 · 138×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575

### 04 Frame (근로소득자)  (틀: Content)

![Frame](<04 Frame (근로소득자).png>)

- 0,218 · 375×444 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Option 근로소득자** — 24,234 · 327×87 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Primary/Tinted #DFF2EC · 테두리 1.5 Primary/Normal #00A18E · 모서리 14
    - **Frame** — 50,252 · 238×52 · 세로 쌓기 간격 8
      - **근로소득자** "근로소득자" — 50,252 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **직장인 · 연말정산** "직장인 · 연말정산" — 50,286 · 97×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Option 사업소득자** — 24,329 · 327×86 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 49,346 · 239×52 · 세로 쌓기 간격 8
      - **Frame** — 49,346 · 79×26 · 가로 쌓기 간격 8/CENTER
        - **사업소득자** "사업소득자" — 49,346 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **프리랜서 · 개인사업자 · 5월 종합소득세** "프리랜서 · 개인사업자 · 5월 종합소득세" — 49,380 · 216×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Option 근로 + 사업소득** — 24,423 · 327×86 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 49,440 · 239×52 · 세로 쌓기 간격 8
      - **Frame** — 49,440 · 112×26 · 가로 쌓기 간격 8/CENTER
        - **근로 + 사업소득** "근로 + 사업소득" — 49,440 · 112×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **직장 다니며 부업 · 투잡** "직장 다니며 부업 · 투잡" — 49,474 · 127×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Field 총급여** — 24,517 · 327×129 · 세로 쌓기 간격 8 여백 16/0/16/0
    - **올해 예상 총급여** "올해 예상 총급여" — 24,533 · 90×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Alternative #9E9E9E
    - **Input** — 24,559 · 327×61 · 가로 쌓기 여백 16/16/16/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1.5 Primary/Normal #00A18E · 모서리 12
      - **4,200** "4,200" — 42,577 · 256×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
      - **만 원** "만 원" — 298,577 · 36×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Alternative #9E9E9E
    - **비과세 소득을 뺀 금액이에요** "비과세 소득을 뺀 금액이에요" — 24,628 · 153×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
- 누르면:
  - Option 사업소득자 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1b 사업소득 · 5월 안내**
  - Option 근로 + 사업소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1a 근로 + 사업소득 선택**

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,662 · 375×70 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,732 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다음"
- 누르면:
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-3a 연말정산 AI 분석 중 → B2 (기준금액 전)**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,820 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
