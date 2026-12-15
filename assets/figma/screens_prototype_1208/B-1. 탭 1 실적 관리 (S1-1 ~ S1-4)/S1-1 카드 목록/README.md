# S1-1 카드 목록 — 화면 구성

- 노드 `49:162` · 375×903 (세로 903 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×903 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S1-1 카드 목록.png](<../S1-1 카드 목록.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Main` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF

### 03 Persona Header  (틀: Content)

![Persona Header](<03 Persona Header.png>)

- 0,100 · 375×72 · 가로 쌓기 간격 12 여백 8/24/16/24/CENTER
- 안쪽 구성:
  - **Persona** — 24,108 · 232×48 · 세로 쌓기 간격 2
    - **Name** "김실적님" — 24,108 · 69×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Data Note** "가상 데이터 시연 · 기준 2026-12-15" — 24,138 · 190×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Persona Switch** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 268,118 · 83×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
    - 부품 안 글: "시연 고객"

### 04 Status Summary  (틀: Content)

![Status Summary](<04 Status Summary.png>)

- 0,172 · 375×202 · 세로 쌓기 간격 16 여백 16/0/32/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Orange` · 0,188 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "K-패스 실적" · "이 16.7만 원" · "부족할 것 같아요" · "평소처럼 쓰면 월말 27.5만 원 · 목표 30만 원"
  - **Action** — 0,298 · 375×44 · 가로 쌓기 여백 0/24/0/24
    - **Compare Button** — 부품 `Button/Button · Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=False` · 24,298 · 327×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
      - 부품 안 글: "결제 전에 유리한 카드 비교하기"

### 05 Section Gap  (틀: Content)

![Section Gap](<05 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,374 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 06 Card Performance List  (틀: Content)

![Card Performance List](<06 Card Performance List.png>)

- 0,394 · 375×410 · 세로 쌓기 간격 8 여백 32/0/24/0
- 안쪽 구성:
  - **Section Title** — 0,426 · 375×28 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER
    - **Title** "12월 카드 실적" — 24,426 · 117×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Meta** "인정 실적 / 목표" — 269,431 · 82×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Card Row / iM A 체크카드** — 0,462 · 375×111 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 24,498 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "체크"
    - **Info** — 104,478 · 207×79 · 세로 쌓기 간격 8
      - **Name Row** — 104,478 · 207×26 · 가로 쌓기 간격 8/CENTER
        - **Card Name** "iM A 체크카드" — 104,478 · 99×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
        - **Status Badge** — 부품 `Badge/Content Badge · Status=Met` · 211,478 · 57×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "충족"
      - **Performance Gauge** — 부품 `Chart/Gauge · Color=Analysis` · 104,512 · 207×45 · 세로 쌓기 간격 8
        - 부품 안 글: "38.7만 원 / 30만 원"
    - **Icon/chevR** — 부품 `Icon/Chevron Right` · 327,506 · 24×24
  - **Divider** — 부품 `Element/Divider · Type=Line` · 0,581 · 375×1 · 세로 쌓기 · 배경 Line/Normal/Normal #E0E0E0
  - **Card Row / iM K-패스 카드** — 0,590 · 375×164 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 24,652 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "K-PASS"
    - **Info** — 104,606 · 207×132 · 세로 쌓기 간격 8
      - **Name Row** — 104,606 · 207×56 · 가로 쌓기 간격 8/CENTER
        - **Card Name** "iM K-패스 카드" — 104,606 · 105×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
        - **Status Badge** — 부품 `Badge/Content Badge · Status=Short` · 104,636 · 136×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "16.7만 원 부족 예상"
      - **Performance Gauge** — 부품 `Chart/Gauge · Color=Analysis` · 104,670 · 207×68 · 세로 쌓기 간격 8
        - 부품 안 글: "13.3만 원 / 30만 원 · 평소처럼 쓰면 월말 27.5만 원"
    - **Icon/chevR** — 부품 `Icon/Chevron Right` · 327,660 · 24×24
  - **Note** — 0,762 · 375×18 · 세로 쌓기 여백 0/24/0/24
    - **Expected Benefit** "이번 달 예상 혜택: iM K-패스 카드 4,410원 (가정 포함)" — 24,762 · 327×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 07 Bottom

![Bottom](<07 Bottom.png>)

- 0,804 · 375×99 · 세로 쌓기
- 안쪽 구성:
  - **Bottom Navigation** — 부품 `Navigation/Bottom Navigation 3 Tab · Active Tab=내 카드` · 0,804 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
    - 부품 안 글: "내 카드" · "카드 추천" · "연말정산"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,869 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
