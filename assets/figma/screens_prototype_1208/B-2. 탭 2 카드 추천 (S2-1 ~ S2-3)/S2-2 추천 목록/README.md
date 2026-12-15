# S2-2 추천 목록 — 화면 구성

- 노드 `53:706` · 375×1028 (세로 1028 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1028 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S2-2 추천 목록.png](<../S2-2 추천 목록.png>)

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
    - **Name** "이소비님" — 24,108 · 69×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Data Note** "가상 데이터 시연 · 기준 2026-12-15" — 24,138 · 190×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Persona Switch** — 부품 `Chip/Filter Chip · Active=False, Size=Small` · 268,118 · 83×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
    - 부품 안 글: "시연 고객"

### 04 Recommend Summary  (틀: Content)

![Recommend Summary](<04 Recommend Summary.png>)

- 0,172 · 375×232 · 세로 쌓기 간격 16 여백 16/0/32/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,188 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "iM 트래블 카드" · "로" · "연 26.9만 원 받을 수 있어요" · "현재 카드 조건을 지난 6개월 소비에 적용한 가상 계산이에요"
  - **Assumption** — 0,298 · 375×74 · 세로 쌓기 여백 0/24/0/24
    - **Assumption Select** — 부품 `Textinput/Select Box` · 24,298 · 327×74 · 가로 쌓기 간격 8 여백 12/16/12/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
      - 부품 안 글: "가정 바꾸기" · "1마일 가치 15원"

### 05 Section Gap  (틀: Content)

![Section Gap](<05 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,404 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 06 Recommend List  (틀: Content)

![Recommend List](<06 Recommend List.png>)

- 0,424 · 375×505 · 세로 쌓기 간격 8 여백 32/0/16/0
- 안쪽 구성:
  - **Section Title** — 0,456 · 375×28 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER
    - **Title** "연간 예상 순혜택 순위" — 24,456 · 169×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Meta** "iM 카드 상위 3종" — 263,461 · 88×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Recommend Row / iM 트래블 카드** — 0,492 · 375×135 · 가로 쌓기 간격 16 여백 20/24/20/24/CENTER
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 24,540 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "TRAVEL"
    - **Info** — 104,512 · 207×95 · 세로 쌓기 간격 4
      - **Rank Name** "1위 · iM 트래블 카드" — 104,512 · 207×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
      - **Amount Row** — 104,539 · 207×28 · 가로 쌓기 간격 8/CENTER
        - **Annual Net** "26.9만 원" — 104,539 · 82×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
        - **Assumption Badge** — 부품 `Badge/Content Badge · Status=Pending` · 194,540 · 108×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "가정 비중 높음"
      - **Reason** "온라인쇼핑·이동통신에서 가장 많이 받아요" — 104,571 · 207×36 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
    - **Icon/chevR** — 부품 `Icon/Chevron Right` · 327,548 · 24×24
  - **Divider** — 부품 `Element/Divider · Type=Line` · 0,635 · 375×1 · 세로 쌓기 · 배경 Line/Normal/Normal #E0E0E0
  - **Recommend Row / iM UntacT 카드** — 0,644 · 375×117 · 가로 쌓기 간격 16 여백 20/24/20/24/CENTER
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 24,683 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "UntacT"
    - **Info** — 104,664 · 207×77 · 세로 쌓기 간격 4
      - **Rank Name** "2위 · iM UntacT 카드" — 104,664 · 207×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
      - **Amount Row** — 104,691 · 207×28 · 가로 쌓기 간격 8/CENTER
        - **Annual Net** "23.4만 원" — 104,691 · 82×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
      - **Reason** "OTT·구독·배달에서 가장 많이 받아요" — 104,723 · 207×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
    - **Icon/chevR** — 부품 `Icon/Chevron Right` · 327,691 · 24×24
  - **Divider** — 부품 `Element/Divider · Type=Line` · 0,769 · 375×1 · 세로 쌓기 · 배경 Line/Normal/Normal #E0E0E0
  - **Recommend Row / iM LIVING 카드** — 0,778 · 375×135 · 가로 쌓기 간격 16 여백 20/24/20/24/CENTER
    - **Card Image** — 부품 `Card/Card Image · Size=Small` · 24,826 · 64×40 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 4 (Radius/Scale/4)
      - 부품 안 글: "LIVING"
    - **Info** — 104,798 · 207×95 · 세로 쌓기 간격 4
      - **Rank Name** "3위 · iM LIVING 카드" — 104,798 · 207×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
      - **Amount Row** — 104,825 · 207×28 · 가로 쌓기 간격 8/CENTER
        - **Annual Net** "21.5만 원" — 104,825 · 78×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
        - **Assumption Badge** — 부품 `Badge/Content Badge · Status=Pending` · 190,826 · 108×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "가정 비중 높음"
      - **Reason** "OTT·구독·이동통신에서 가장 많이 받아요" — 104,857 · 207×36 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
    - **Icon/chevR** — 부품 `Icon/Chevron Right` · 327,834 · 24×24

### 07 Bottom

![Bottom](<07 Bottom.png>)

- 0,929 · 375×99 · 세로 쌓기
- 안쪽 구성:
  - **Bottom Navigation** — 부품 `Navigation/Bottom Navigation 3 Tab · Active Tab=카드 추천` · 0,929 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
    - 부품 안 글: "내 카드" · "카드 추천" · "연말정산"
  - **Home Indicator** — 부품 `Element/HomeIndicator` · 0,994 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
