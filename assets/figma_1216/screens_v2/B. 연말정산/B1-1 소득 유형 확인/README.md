# B1-1 소득 유형 확인 — 화면 구성

- 노드 `257:990` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 #FF0000
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B1-1 소득 유형 확인.png](<../B1-1 소득 유형 확인.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 1,1 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 1,45 · 373×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Frame (소득 유형)  (틀: Content)

![Frame](<03 Frame (소득 유형).png>)

- 1,101 · 373×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 1,109 · 373×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "소득 유형" · "을" · "확인해 주세요" · "홈택스에서 불러온 소득으로 미리 골라 뒀어요"

### 04 Frame (근로소득자)  (틀: Content)

![Frame](<04 Frame (근로소득자).png>)

- 1,211 · 373×307 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **Option 근로소득자** — 25,227 · 325×87 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Primary/Tinted #DFF2EC · 테두리 1.5 Primary/Normal #00A18E · 모서리 14
    - **Frame** — 51,245 · 236×52 · 세로 쌓기 간격 8
      - **Frame** — 51,245 · 136×26 · 가로 쌓기 간격 8/CENTER
        - **근로소득자** "근로소득자" — 51,245 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Frame** — 138,247 · 49×21 · 가로 쌓기 여백 2/8/2/8 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Primary/Normal #00A18E · 모서리 10
          - 안쪽 글: "홈택스"
      - **직장인 · 연말정산** "직장인 · 연말정산" — 51,279 · 97×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Option 사업소득자** — 25,322 · 325×86 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 50,339 · 237×52 · 세로 쌓기 간격 8
      - **Frame** — 50,339 · 79×26 · 가로 쌓기 간격 8/CENTER
        - **사업소득자** "사업소득자" — 50,339 · 79×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **프리랜서 · 개인사업자 · 5월 종합소득세** "프리랜서 · 개인사업자 · 5월 종합소득세" — 50,373 · 216×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Option 근로 + 사업소득** — 25,416 · 325×86 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 50,433 · 237×52 · 세로 쌓기 간격 8
      - **Frame** — 50,433 · 112×26 · 가로 쌓기 간격 8/CENTER
        - **근로 + 사업소득** "근로 + 사업소득" — 50,433 · 112×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **직장 다니며 부업 · 투잡** "직장 다니며 부업 · 투잡" — 50,467 · 127×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
- 누르면:
  - Option 사업소득자 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1b 사업소득 · 5월 안내**
  - Option 근로 + 사업소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1a 근로 + 사업소득 선택**

### 05 Spacer

![Spacer](<05 Spacer.png>)

- 1,518 · 373×152 · 배경 Background/Normal/Normal #FFFFFF

### 06 Button/Bottom CTA

![Button/Bottom CTA](<06 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 1,670 · 373×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "다음"
- 누르면:
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-3 연말정산 AI 분석 중**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 1,758 · 373×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
