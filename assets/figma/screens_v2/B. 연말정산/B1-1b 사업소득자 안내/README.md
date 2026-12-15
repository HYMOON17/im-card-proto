# B1-1b 사업소득자 안내 — 화면 구성

- 노드 `257:1197` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1b 사업소득자 안내.png](<../B1-1b 사업소득자 안내.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Frame (카드 소득공제)  (틀: Content)

![Frame](<03 Frame (카드 소득공제).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "카드 소득공제" · "는" · "직장인만 받을 수 있어요" · "사업소득은 다음 해 5월 종합소득세로 신고해요"

### 04 Frame (신고 시기)  (틀: Content)

![Frame](<04 Frame (신고 시기).png>)

- 0,210 · 375×318 · 세로 쌓기 간격 10 여백 12/24/16/24
- 안쪽 구성:
  - **Row 신고 시기** — 24,222 · 327×83 · 가로 쌓기 간격 14 여백 18/18/18/18 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
    - **Frame** — 43,241 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
      - **Icon/Calendar** — 부품 `Icon/Calendar` · 51,249 · 20×20
    - **Frame** — 93,241 · 239×45 · 세로 쌓기 간격 4
      - **신고 시기** "신고 시기" — 93,241 · 59×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **다음 해 5월 1일 ~ 31일** "다음 해 5월 1일 ~ 31일" — 93,268 · 220×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Row 사업용 카드** — 24,315 · 327×119 · 가로 쌓기 간격 14 여백 18/18/18/18 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 43,334 · 36×36 · 가로 쌓기 여백 8/8/8/8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 10
      - **Icon/Card** — 부품 `Icon/Card` · 51,342 · 20×20
    - **Frame** — 93,334 · 239×81 · 세로 쌓기 간격 4
      - **사업용 카드 등록** "사업용 카드 등록" — 93,334 · 104×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **개인사업자는 홈택스에 사업용 카드를 등록하면 신고할 때 경비 내역을 불러올 수 있어요** "개인사업자는 홈택스에 사업용 카드를 등록하면 신고할 때 경비 내역을 불러올 수 있어요" — 93,361 · 220×54 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Link 근로소득도 있어요** — 24,444 · 327×68 · 가로 쌓기 간격 8 여백 16/18/16/18/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **직장에도 다니고 있다면, 근로소득으로 카드 공제를 계산해 드려요** "직장에도 다니고 있다면, 근로소득으로 카드 공제를 계산해 드려요" — 42,460 · 267×36 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 317,470 · 16×16
- 누르면:
  - Row 사업용 카드 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Link 근로소득도 있어요 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1a 근로 + 사업소득 선택**

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 0,528 · 375×152 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,680 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다시 고르기" · "확인"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,768 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
