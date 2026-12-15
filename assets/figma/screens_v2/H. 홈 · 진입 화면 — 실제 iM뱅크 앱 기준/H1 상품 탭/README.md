# H1 상품 탭 — 화면 구성

- 노드 `241:979` · 375×789
- 화면 자체: 0,0 · 375×789 · 세로 쌓기 · 배경 #F4F5F7
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [H1 상품 탭.png](<../H1 상품 탭.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 0,44 · 375×52 · 가로 쌓기 여백 12/22/12/22 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **상품** "상품" — 22,56 · 37×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 291,58 · 62×24 · 가로 쌓기 간격 14
    - **Icon/Search** — 부품 `Icon/Search` · 291,58 · 24×24 · 누르면 동작 있음(화면 전환 표)
    - **Icon/Heart** — 부품 `Icon/Heart` · 329,58 · 24×24 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Search → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Heart → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Menu

![Menu](<03 Menu.png>)

- 0,96 · 375×310 · 세로 쌓기 간격 12 여백 10/20/10/20
- 안쪽 구성:
  - **Frame** — 20,106 · 335×190 · 가로 쌓기 간격 12
    - **Card 예금** — 20,106 · 135×190 · 세로 쌓기 여백 10/16/10/16 정렬 SPACE_BETWEEN · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 입출금** — 36,116 · 103×55 · 가로 쌓기 간격 10 여백 14/0/14/0/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 누르면 동작 있음(화면 전환 표)
        - **icon** — 36,130 · 34×26 · 배경 그림
        - **입출금** "입출금" — 80,134 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
      - **Item 예적금** — 36,171 · 103×57 · 가로 쌓기 간격 10 여백 14/0/14/0/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 누르면 동작 있음(화면 전환 표)
        - **icon** — 36,185 · 30×28 · 배경 그림
        - **예적금** "예적금" — 76,190 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
      - **Item 외환** — 36,228 · 103×60 · 가로 쌓기 간격 10 여백 14/0/14/0/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 36,242 · 30×32 · 배경 그림
        - **외환** "외환" — 76,249 · 24×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **Frame** — 167,106 · 188×188 · 세로 쌓기 간격 12
      - **Card 대출 카드** — 167,106 · 188×88 · 가로 쌓기 정렬 SPACE_AROUND/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
        - **Item 대출** — 187,120 · 34×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
          - 안쪽 글: "대출"
        - **Rectangle** — 261,134 · 1×32 · 배경 Line/Normal/Neutral #F1F3F4
        - **Item 카드** — 301,120 · 34×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
          - 안쪽 글: "카드"
      - **Frame** — 167,206 · 188×88 · 가로 쌓기 간격 12
        - **Card 투자** — 167,206 · 88×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
          - 안쪽 글: "투자"
        - **Card 사업자** — 267,206 · 88×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
          - 안쪽 글: "사업자"
  - **Frame** — 20,308 · 334×88 · 가로 쌓기 간격 11
    - **Card 보험/노란우산** — 20,308 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 보험/노란우산** — 34,322 · 77×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 55,322 · 34×34 · 배경 그림
        - **보험/노란우산** "보험/노란우산" — 34,364 · 77×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **Card 우리아이** — 135,308 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 우리아이** — 163,322 · 48×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 170,322 · 34×34 · 배경 그림
        - **우리아이** "우리아이" — 163,364 · 48×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **Card iM금융상품** — 250,308 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item iM금융상품** — 271,322 · 63×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 285,322 · 34×34 · 배경 그림
        - **iM금융상품** "iM금융상품" — 271,364 · 63×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
- 누르면:
  - Item 입출금 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 예적금 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 외환 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 대출 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H2 카드 상품몰**
  - Item 투자 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 사업자 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 보험/노란우산 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 우리아이 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item iM금융상품 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 04 오늘의 금융 발견

![오늘의 금융 발견](<04 오늘의 금융 발견.png>)

- 0,406 · 375×144 · 세로 쌓기 간격 14 여백 36/20/20/20
- 안쪽 구성:
  - **오늘의 금융 발견** "오늘의 금융 발견" — 20,442 · 104×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Chip** — 20,479 · 254×51 · 가로 쌓기 간격 12 여백 14/20/14/20/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 26 · 그림자 0,2 번짐 10 #1A2633 5% · 누르면 동작 있음(화면 전환 표)
    - **내집마련과 목돈마련을 함께** "내집마련과 목돈마련을 함께" — 40,493 · 173×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Rectangle** — 225,498 · 1×14 · 배경 Line/Normal/Neutral #F1F3F4
    - **dots** — 238,496 · 16×18 · 배경 그림
- 누르면:
  - Chip → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 05 Promo 내 집 마련

![Promo 내 집 마련](<05 Promo 내 집 마련.png>)

- 0,550 · 375×140 · 배경 그라데이션 #EDF5FC→#D1EBDB · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Blue Card** — 146,558 · 190×150 · 세로 쌓기 간격 6 여백 22/20/22/20 · 배경 그라데이션 #1C78EB→#338CF5 · 모서리 16
    - **내 집 마련의 시작!** "내 집 마련의 시작!" — 166,580 · 135×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Static/White #FFFFFF
    - **Frame** — 166,611 · 10×6
    - **최대한도** "최대한도" — 166,623 · 41×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Static/White #FFFFFF
    - **10억원** "10억원" — 166,644 · 52×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
  - **Rectangle** — 350,558 · 30×150 · 배경 #1E78E8 · 모서리 16
  - (선·도형 1개)
- 누르면:
  - Promo 내 집 마련 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<06 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=상품` · 0,690 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Tab / 홈 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Tab / 혜택 (Navigation/Bottom Navigation 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab / 전체 (Navigation/Bottom Navigation 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,755 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
