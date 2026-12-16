# H1 상품 탭 — 화면 구성

- 노드 `241:979` · 375×809
- 화면 자체: 0,0 · 375×809 · 세로 쌓기 · 배경 #F4F5F7
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [H1 상품 탭.png](<../H1 상품 탭.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 0,44 · 375×60 · 가로 쌓기 여백 16/24/16/24 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **상품** "상품" — 24,60 · 37×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 287,62 · 64×24 · 가로 쌓기 간격 16
    - **Icon/Search** — 부품 `Icon/Search` · 287,62 · 24×24 · 누르면 동작 있음(화면 전환 표)
    - **Icon/Heart** — 부품 `Icon/Heart` · 327,62 · 24×24 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Search → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Heart → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Menu

![Menu](<03 Menu.png>)

- 0,104 · 375×312 · 세로 쌓기 간격 16 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,112 · 343×192 · 가로 쌓기 간격 16
    - **Card 예금** — 24,112 · 135×190 · 세로 쌓기 여백 8/16/8/16 정렬 SPACE_BETWEEN · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 입출금** — 40,120 · 103×59 · 가로 쌓기 간격 8 여백 16/0/16/0/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 누르면 동작 있음(화면 전환 표)
        - **icon** — 40,136 · 34×26 · 배경 그림
        - **입출금** "입출금" — 82,140 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
      - **Item 예적금** — 40,179 · 103×61 · 가로 쌓기 간격 8 여백 16/0/16/0/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 누르면 동작 있음(화면 전환 표)
        - **icon** — 40,195 · 30×28 · 배경 그림
        - **예적금** "예적금" — 78,200 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
      - **Item 외환** — 40,240 · 103×64 · 가로 쌓기 간격 8 여백 16/0/16/0/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 40,256 · 30×32 · 배경 그림
        - **외환** "외환" — 78,263 · 24×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **Frame** — 175,112 · 192×192 · 세로 쌓기 간격 16
      - **Card 대출 카드** — 175,112 · 188×88 · 가로 쌓기 정렬 SPACE_AROUND/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
        - **Item 대출** — 195,126 · 34×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
          - 안쪽 글: "대출"
        - **Rectangle** — 269,140 · 1×32 · 배경 Line/Normal/Neutral #F1F3F4
        - **Item 카드** — 309,126 · 34×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
          - 안쪽 글: "카드"
      - **Frame** — 175,216 · 192×88 · 가로 쌓기 간격 16
        - **Card 투자** — 175,216 · 88×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
          - 안쪽 글: "투자"
        - **Card 사업자** — 279,216 · 88×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
          - 안쪽 글: "사업자"
  - **Frame** — 24,320 · 328×88 · 가로 쌓기 간격 8
    - **Card 보험/노란우산** — 24,320 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 보험/노란우산** — 38,334 · 77×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 59,334 · 34×34 · 배경 그림
        - **보험/노란우산** "보험/노란우산" — 38,376 · 77×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **Card 우리아이** — 136,320 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item 우리아이** — 164,334 · 48×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 171,334 · 34×34 · 배경 그림
        - **우리아이** "우리아이" — 164,376 · 48×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **Card iM금융상품** — 248,320 · 104×88 · 세로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 16 · 그림자 0,2 번짐 10 #1A2633 5%
      - **Item iM금융상품** — 269,334 · 63×60 · 세로 쌓기 간격 8 정렬 CENTER/CENTER · 누르면 동작 있음(화면 전환 표)
        - **icon** — 283,334 · 34×34 · 배경 그림
        - **iM금융상품** "iM금융상품" — 269,376 · 63×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
- 누르면:
  - Item 입출금 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 예적금 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 외환 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 대출 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 카드 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H2 카드 상품몰**
  - Item 투자 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 사업자 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 보험/노란우산 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item 우리아이 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Item iM금융상품 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 04 오늘의 금융 발견

![오늘의 금융 발견](<04 오늘의 금융 발견.png>)

- 0,416 · 375×154 · 세로 쌓기 간격 16 여백 36/24/24/24
- 안쪽 구성:
  - **오늘의 금융 발견** "오늘의 금융 발견" — 24,452 · 104×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Chip** — 24,491 · 270×55 · 가로 쌓기 간격 16 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 모서리 26 · 그림자 0,2 번짐 10 #1A2633 5% · 누르면 동작 있음(화면 전환 표)
    - **내집마련과 목돈마련을 함께** "내집마련과 목돈마련을 함께" — 48,507 · 173×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Rectangle** — 237,512 · 1×14 · 배경 Line/Normal/Neutral #F1F3F4
    - **dots** — 254,510 · 16×18 · 배경 그림
- 누르면:
  - Chip → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 05 Promo 내 집 마련

![Promo 내 집 마련](<05 Promo 내 집 마련.png>)

- 0,570 · 375×140 · 배경 그라데이션 #EDF5FC→#D1EBDB · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Blue Card** — 146,578 · 190×150 · 세로 쌓기 간격 8 여백 24/24/24/24 · 배경 그라데이션 #1C78EB→#338CF5 · 모서리 16
    - **내 집 마련의 시작!** "내 집 마련의 시작!" — 170,602 · 135×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Static/White #FFFFFF
    - **Frame** — 170,635 · 10×6
    - **최대한도** "최대한도" — 170,649 · 41×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Static/White #FFFFFF
    - **10억원** "10억원" — 170,672 · 52×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
  - **Rectangle** — 350,578 · 30×150 · 배경 #1E78E8 · 모서리 16
  - (선·도형 1개)
- 누르면:
  - Promo 내 집 마련 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<06 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=상품` · 0,710 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Tab / 홈 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Tab / 혜택 (Navigation/Bottom Navigation 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab / 전체 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 07 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,775 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
