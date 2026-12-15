# H2 카드 상품몰 — 화면 구성

- 노드 `234:1117` · 375×933 (세로 933 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×933 · 세로 쌓기 간격 -30 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [H2 카드 상품몰.png](<../H2 카드 상품몰.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar  (틀: Hero)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER
- 부품 안 글: "9:41"

### 02 Header  (틀: Hero)

![Header](<02 Header.png>)

- 0,44 · 375×56 · 가로 쌓기 여백 12/20/12/20 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **Frame** — 20,60 · 88×25 · 가로 쌓기 간격 10/CENTER
    - **Back** — 부품 `Icon/Arrow Left` · 20,60 · 24×24 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 54,60 · 54×25 · 가로 쌓기 간격 4/CENTER
      - **카드** "카드" — 54,60 · 34×25 · 글자 Heading 2/Medium = Noto Sans KR Medium 18/×1.4 Label/Strong #1A1A1A
      - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 92,64 · 16×16 · 누르면 동작 있음(화면 전환 표)
  - **Frame** — 255,60 · 100×24 · 가로 쌓기 간격 14
    - **Home** — 부품 `Icon/Home` · 255,60 · 24×24 · 누르면 동작 있음(화면 전환 표)
    - **Icon/Chatbot** — 부품 `Icon/Chatbot` · 293,60 · 24×24 · 누르면 동작 있음(화면 전환 표)
    - **Icon/Heart** — 부품 `Icon/Heart` · 331,60 · 24×24 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Back → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chevron Down → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Home → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Chatbot → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Heart → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Peek  (틀: Hero)

![Peek](<03 Peek.png>)

- -14,150 · 32×222 · 배경 그라데이션 #333333→#666666 · 모서리 14

### 04 Peek  (틀: Hero)

![Peek](<04 Peek.png>)

- 357,150 · 32×222 · 배경 그라데이션 #ED4080→#F780A6 · 모서리 14

### 05 Promo Card iM A 체크카드  (틀: Hero)

![Promo Card iM A 체크카드](<05 Promo Card iM A 체크카드.png>)

- 77,113 · 220×296 · 배경 그림 · 모서리 16 · 그림자 0,8 번짐 20 #004D33 15% · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **bg lower** — 77,347 · 220×62 · 배경 그림
  - **iM A 체크카드(일하기싫어)** "iM A 체크카드(일하기싫어)" — 97,147 · 123×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Static/White #FFFFFF
  - **내 취향저격 한정판 iM A 체크카드** "내 취향저격 한정판 / iM A 체크카드" — 97,171 · 133×52 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
  - **illust 캐릭터** — 77,237 · 220×110 · 배경 그림
  - **Tags** — 95,357 · 186×40 · 가로 쌓기 간격 8/CENTER
    - **thumb** — 95,359 · 22×36 · 배경 그림
    - **#온라인쇼핑 #편의점** "#온라인쇼핑 #편의점" — 125,370 · 134×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Static/White #FFFFFF
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 267,370 · 14×14
- 누르면:
  - Promo Card iM A 체크카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A3 추천 카드 상세**

### 06 illust 점  (틀: Hero)

![illust 점](<06 illust 점.png>)

- 165,426 · 44×44 · 배경 그림

### 07 Button 내게 맞는 혜택 찾기  (틀: Hero)

![Button 내게 맞는 혜택 찾기](<07 Button 내게 맞는 혜택 찾기.png>)

- 82,488 · 211×49 · 가로 쌓기 간격 8 여백 13/16/13/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 10 · 그림자 0,2 번짐 10 #003326 8% · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **icon** — 98,502 · 28×22 · 배경 그림
  - **내게 맞는 혜택 찾기** "내게 맞는 혜택 찾기" — 134,501 · 121×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 263,506 · 14×14
- 누르면:
  - Button 내게 맞는 혜택 찾기 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A1 AI 소비 분석 중**

### 08 Sheet

![Sheet](<08 Sheet.png>)

- 0,570 · 375×359 · 세로 쌓기 간격 18 여백 28/24/28/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 28
- 안쪽 구성:
  - **Frame** — 24,598 · 292×43 · 가로 쌓기 간격 8
    - **Tab 신용카드** — 24,598 · 92×43 · 가로 쌓기 여백 10/18/10/18 · 배경 #0AA088 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **신용카드** "신용카드" — 42,608 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Static/White #FFFFFF
    - **Tab 체크카드** — 124,598 · 92×43 · 가로 쌓기 여백 10/18/10/18 · 배경 #F0F2F3 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **체크카드** "체크카드" — 142,608 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Tab 프리미엄** — 224,598 · 92×43 · 가로 쌓기 여백 10/18/10/18 · 배경 #F0F2F3 · 모서리 20 · 누르면 동작 있음(화면 전환 표)
      - **프리미엄** "프리미엄" — 242,608 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
  - **Frame** — 24,659 · 126×29 · 가로 쌓기 간격 10
    - **Frame** — 24,659 · 49×29 · 세로 쌓기 간격 4
      - **iM 뱅크** "iM 뱅크" — 24,659 · 49×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **Rectangle** — 24,686 · 46×2 · 배경 Label/Strong #1A1A1A
    - **Rectangle** — 83,659 · 1×12 · 배경 Line/Normal/Neutral #F1F3F4
    - **현대카드** "현대카드" — 94,659 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
  - **Card Row ZENITH 카드** — 24,706 · 327×84 · 가로 쌓기 간격 14 여백 14/18/14/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **thumb ZENITH** — 43,721 · 36×54 · 배경 그림
    - **Frame** — 93,725 · 203×46 · 세로 쌓기 간격 2
      - **ZENITH 카드** "ZENITH 카드" — 93,725 · 98×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **Premium At Its Peak** "Premium At Its Peak" — 93,753 · 122×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Heart** — 부품 `Icon/Heart` · 310,737 · 22×22
  - **Card Row iM 트래블 카드** — 24,808 · 327×93 · 가로 쌓기 간격 14 여백 14/18/14/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **Card/Card Photo** — 부품 `Card/Card Photo · Card=Travel, Size=S` · 43,823 · 40×63 · 배경 그림 · 모서리 4
    - **Frame** — 97,832 · 199×46 · 세로 쌓기 간격 2
      - **iM 트래블 카드** "iM 트래블 카드" — 97,832 · 106×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **배달앱 · 스트리밍 · 공항라운지** "배달앱 · 스트리밍 · 공항라운지" — 97,860 · 170×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Heart** — 부품 `Icon/Heart` · 310,844 · 22×22
- 누르면:
  - Tab 신용카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab 체크카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab 프리미엄 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Card Row ZENITH 카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Card Row iM 트래블 카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 09 FAB 비교하기

![FAB 비교하기](<09 FAB 비교하기.png>)

- 310,690 · 48×48 · 배경 그림 · 모서리 24 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - FAB 비교하기 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,899 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
