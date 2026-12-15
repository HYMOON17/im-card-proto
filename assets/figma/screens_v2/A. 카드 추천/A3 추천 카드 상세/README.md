# A3 추천 카드 상세 — 화면 구성

- 노드 `225:1327` · 375×1176 (세로 1176 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1176 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [A3 추천 카드 상세.png](<../A3 추천 카드 상세.png>)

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

### 03 Card Hero  (틀: Content)

![Card Hero](<03 Card Hero.png>)

- 0,100 · 375×440 · 세로 쌓기 간격 10 여백 16/24/36/24/CENTER · 배경 그라데이션 #F5F7FC→#FCEBF0
- 안쪽 구성:
  - **온라인쇼핑 · 편의점 필수템** "온라인쇼핑 · 편의점 필수템" — 86,116 · 204×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% #3B82D6 · 정렬 CENTER
  - **iM A 체크카드** "iM A 체크카드" — 104,151 · 167×39 · 글자 Noto Sans KR Bold 28/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
  - **Tags** — 115,200 · 146×30 · 가로 쌓기 간격 6
    - **Chip 온라인쇼핑** — 115,200 · 82×30 · 가로 쌓기 여백 5/10/5/10 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
      - **온라인쇼핑** "온라인쇼핑" — 126,206 · 60×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Strong #1A1A1A
    - **Chip 편의점** — 203,200 · 58×30 · 가로 쌓기 여백 5/10/5/10 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
      - **편의점** "편의점" — 214,206 · 36×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Strong #1A1A1A
  - **spacer** — 183,240 · 10×14
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=L` · 112,264 · 152×240 · 배경 그림 · 모서리 14 · 그림자 0,10 번짐 24 #1A264D 18%

### 04 연회비  (틀: Content)

![연회비](<04 연회비.png>)

- 0,540 · 375×42 · 세로 쌓기 여백 0/24/24/24 · 배경 #FCEAF0
- 안쪽 구성:
  - **Card 연회비** — 24,540 · 327×18 · 세로 쌓기 간격 6/CENTER · 모서리 16
    - **연회비 없음 · 체크카드** "연회비 없음 · 체크카드" — 130,540 · 115×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Status/Negative #E5383B · 정렬 CENTER

### 05 추가 · 예상 혜택  (틀: Content)

![추가 · 예상 혜택](<05 추가 · 예상 혜택.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,582 · 375×151 · 세로 쌓기 간격 4 여백 8/0/20/0
- 안쪽 구성:
  - **Benefit Summary** — 0,590 · 375×123 · 세로 쌓기 간격 4 여백 20/20/20/20 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **연회비를 뺀 1년 예상 혜택** "연회비를 뺀 1년 예상 혜택" — 20,610 · 335×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **8.4만 원** "8.4만 원" — 20,637 · 335×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 자간 -1% Primary/Normal #00A18E
    - **연회비 없음 · 다음 달 7,000원** "연회비 없음 · 다음 달 7,000원" — 20,675 · 335×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 Frame (이런 곳에서 혜택 받아요)  (틀: Content)

![Frame](<06 Frame (이런 곳에서 혜택 받아요).png>)

- 0,733 · 375×57 · 가로 쌓기 간격 8 여백 20/24/12/24/CENTER
- 안쪽 구성:
  - **이런 곳에서 혜택 받아요** "이런 곳에서 혜택 받아요" — 24,753 · 327×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A

### 07 Frame (온라인쇼핑)  (틀: Content)

![Frame](<07 Frame (온라인쇼핑).png>)

- 0,790 · 375×110 · 가로 쌓기 여백 4/16/24/16
- 안쪽 구성:
  - **Tile 온라인쇼핑** — 16,794 · 86×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=쇼핑` · 35,802 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **온라인쇼핑** "온라인쇼핑" — 29,858 · 60×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
  - **Tile 편의점** — 102,794 · 86×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=마트` · 121,802 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **편의점** "편의점" — 127,858 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
  - **Tile 배달앱** — 188,794 · 86×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=외식` · 206,802 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **배달앱** "배달앱" — 212,858 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
  - **Tile OTT** — 273,794 · 86×82 · 세로 쌓기 간격 8 여백 8/0/8/0/CENTER
    - **Icon/Category Tile** — 부품 `Icon/Category Tile · Category=OTT` · 292,802 · 48×48 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 12
    - **OTT** "OTT" — 303,858 · 26×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A

### 08 Element/Divider  (틀: Content)

![Element/Divider](<08 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,900 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 09 List/Cell  (틀: Content)

![List/Cell](<09 List_Cell.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,920 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "혜택 자세히 보기"
- 누르면:
  - List/Cell → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 혜택 자세히 보기**

### 10 추가 · 계산 근거  (틀: Content)

![추가 · 계산 근거](<10 추가 · 계산 근거.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,987 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "예상 혜택은 이렇게 계산했어요"
- 누르면:
  - 추가 · 계산 근거 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 예상 혜택 계산**

### 11 Button/Bottom CTA

![Button/Bottom CTA](<11 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,1054 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF · 누르면 동작 있음(화면 전환 표)
- 부품 안 글: "카드 신청"
- 누르면:
  - Button/Bottom CTA → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**

### 12 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1142 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
