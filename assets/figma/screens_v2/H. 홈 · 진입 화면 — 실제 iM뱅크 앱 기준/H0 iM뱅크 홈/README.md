# H0 iM뱅크 홈 — 화면 구성

- 노드 `234:976` · 375×1771 (세로 1771 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1771 · 세로 쌓기 · 배경 그라데이션 #DBEDE8→#E3F0ED→#F7FAFA
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [H0 iM뱅크 홈.png](<../H0 iM뱅크 홈.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 0,44 · 375×54 · 가로 쌓기 여백 14/22/14/22 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **iMBank** "iMBank" — 22,59 · 67×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 #6B7A77
  - **Frame** — 273,58 · 80×26 · 가로 쌓기 간격 16
    - **검색** "검색" — 273,58 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
    - **알림** "알림" — 321,58 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A

### 03 Account Carousel

![Account Carousel](<03 Account Carousel.png>)

- 0,98 · 375×264 · 가로 쌓기 간격 12 여백 14/0/14/0 정렬 CENTER/CENTER
- 안쪽 구성:
  - **Peek** — 0,122 · 8×230 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
  - **Account** — 20,112 · 335×250 · 세로 쌓기 여백 24/20/24/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 40,136 · 182×49 · 가로 쌓기 간격 10/CENTER
      - **Frame** — 40,141 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 20
        - **iM** "iM" — 51,149 · 18×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Static/White #FFFFFF
      - **Frame** — 90,136 · 132×49 · 세로 쌓기
        - **iM뱅크 입출금통장** "iM뱅크 입출금통장" — 90,136 · 132×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
        - **508-16-******-7** "508-16-******-7" — 90,162 · 108×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 40,185 · 295×80 · 세로 쌓기 여백 26/0/26/0/CENTER
      - **금액 숨김** "금액 숨김" — 148,211 · 79×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
    - **Button 거래내역** — 40,265 · 295×52 · 가로 쌓기 여백 13/0/13/0 정렬 CENTER · 배경 #009A85 · 모서리 8
      - **거래내역** "거래내역" — 156,278 · 63×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Static/White #FFFFFF
    - **Frame** — 40,317 · 295×21 · 가로 쌓기 간격 5 여백 16/0/16/0 정렬 CENTER/CENTER
      - (선·도형 5개)
  - **Peek** — 367,122 · 8×230 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
- 누르면:
  - Account → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 04 홈 계좌 설정

![홈 계좌 설정](<04 홈 계좌 설정.png>)

- 0,362 · 375×63 · 가로 쌓기 간격 4 여백 20/0/20/0 정렬 CENTER/CENTER
- 안쪽 구성:
  - **홈 계좌 설정** "홈 계좌 설정" — 140,382 · 76×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 #3C6E67
  - **Icon/Settings** — 부품 `Icon/Settings` · 220,386 · 16×16 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Settings → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 05 Tiles

![Tiles](<05 Tiles.png>)

- 0,425 · 375×280 · 세로 쌓기 간격 12 여백 6/20/6/20
- 안쪽 구성:
  - **Frame** — 20,431 · 335×160 · 가로 쌓기 간격 13
    - **Tile 전체계좌조회하기** — 20,431 · 161×160 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **전체계좌 조회하기** "전체계좌 / 조회하기" — 38,449 · 67×50 · 글자 Heading 2/Medium = Noto Sans KR Medium 18/×1.4 Label/Strong #1A1A1A
      - **illust 카드** — 111,527 · 58×50 · 배경 그림
    - **Tile 거래내역조회하기** — 194,431 · 161×160 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **거래내역 조회하기** "거래내역 / 조회하기" — 212,449 · 67×50 · 글자 Heading 2/Medium = Noto Sans KR Medium 18/×1.4 Label/Strong #1A1A1A
      - **illust 코인** — 287,523 · 56×54 · 배경 그림
  - **Frame** — 20,603 · 335×96 · 가로 쌓기 간격 13
    - **Tile 모임라운지입장하기** — 20,603 · 161×96 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **모임라운지 입장하기** "모임라운지 / 입장하기" — 38,621 · 83×50 · 글자 Heading 2/Medium = Noto Sans KR Medium 18/×1.4 Label/Strong #1A1A1A
    - **Tile 투자라운지입장하기** — 194,603 · 161×96 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **투자라운지 입장하기** "투자라운지 / 입장하기" — 212,621 · 83×50 · 글자 Heading 2/Medium = Noto Sans KR Medium 18/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Tile 전체계좌조회하기 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 거래내역조회하기 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 모임라운지입장하기 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 투자라운지입장하기 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 추가 · 이번 달 카드 실적

![추가 · 이번 달 카드 실적](<06 추가 · 이번 달 카드 실적.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,705 · 375×167 · 세로 쌓기 여백 12/20/12/20
- 안쪽 구성:
  - **Entry 카드 실적** — 20,717 · 335×143 · 세로 쌓기 간격 14 여백 20/20/20/20 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20 · 그림자 0,4 번짐 16 #1A3333 6% · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 40,737 · 295×26 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
      - **이번 달 카드 실적** "이번 달 카드 실적" — 40,737 · 122×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **12월 15일 기준** "12월 15일 기준" — 252,741 · 83×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **Row** — 40,777 · 295×63 · 가로 쌓기 간격 12/CENTER
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=S` · 40,777 · 40×63 · 배경 그림 · 모서리 4
      - **Frame** — 92,783 · 211×51 · 세로 쌓기 간격 2
        - **iM K-패스 카드** "iM K-패스 카드" — 92,783 · 93×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
        - **2.5만 원 부족할 것 같아요** "2.5만 원 부족할 것 같아요" — 92,808 · 182×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Status/Cautionary #FFAC0C
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 315,799 · 20×20
- 누르면:
  - Entry 카드 실적 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C1 내 카드 실적**

### 07 Banner wrap

![Banner wrap](<07 Banner wrap.png>)

- 0,872 · 375×312 · 세로 쌓기 여백 10/0/10/0
- 안쪽 구성:
  - **Banner 연말정산** — 0,882 · 375×292 · 세로 쌓기 간격 6 여백 24/20/24/20/CENTER · 배경 그림 · 누르면 동작 있음(화면 전환 표)
    - **illust 계산기** — 68,906 · 240×118 · 배경 그림
    - **2026년 얼마나 썼을까** "2026년 얼마나 썼을까" — 110,1030 · 155×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A · 정렬 CENTER
    - **연말정산 준비하기** "연말정산 준비하기" — 119,1062 · 137×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **Frame** — 122,1093 · 131×57 · 세로 쌓기 여백 8/0/8/0
      - **Button 사용금액 확인** — 122,1101 · 131×41 · 가로 쌓기 여백 9/22/9/22 · 배경 #3E9C8B · 모서리 20
        - **사용금액 확인** "사용금액 확인" — 144,1110 · 87×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Static/White #FFFFFF
- 누르면:
  - Banner 연말정산 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1 정보 제공 동의**

### 08 요즘 iM

![요즘 iM](<08 요즘 iM.png>)

- 0,1184 · 375×488 · 세로 쌓기 간격 22 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **요즘 iM** "요즘 iM" — 24,1208 · 59×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Frame** — 24,1255 · 327×88 · 가로 쌓기 정렬 SPACE_BETWEEN
    - **요즘 퇴직연금** — 24,1255 · 60×88 · 세로 쌓기 간격 10/CENTER
      - **Frame** — 24,1255 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 37,1268 · 34×34 · 배경 그림
        - **Frame** — 38,1247 · 36×17 · 가로 쌓기 여백 1/6/1/6 · 배경 #1F2421 · 모서리 8
          - 안쪽 글: "HOT"
      - **퇴직연금** "퇴직연금" — 30,1325 · 48×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
    - **요즘 환전하기** — 108,1255 · 60×88 · 세로 쌓기 간격 10/CENTER
      - **Frame** — 108,1255 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 121,1268 · 34×34 · 배경 그림
      - **환전하기** "환전하기" — 114,1325 · 48×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
    - **요즘 로디** — 193,1255 · 60×88 · 세로 쌓기 간격 10/CENTER
      - **Frame** — 193,1255 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 206,1268 · 34×34 · 배경 그림
      - **로디** "로디" — 211,1325 · 24×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
    - **요즘 경조사 서비...** — 277,1255 · 74×88 · 세로 쌓기 간격 10/CENTER
      - **Frame** — 284,1255 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 297,1268 · 34×34 · 배경 그림
      - **경조사 서비...** "경조사 서비..." — 277,1325 · 74×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Neutral #757575
  - **Row ETF한눈에** — 24,1365 · 327×39 · 가로 쌓기 간격 10 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1374 · 22×22 · 배경 그림
    - **Frame** — 56,1373 · 267×23 · 가로 쌓기 간격 6/CENTER
      - **ETF한눈에** "ETF한눈에" — 56,1373 · 69×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **비대면ETF신탁가이드** "비대면ETF신탁가이드" — 131,1373 · 137×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1376 · 18×18
  - **Row 햇살론통합조회** — 24,1426 · 327×39 · 가로 쌓기 간격 10 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1435 · 22×22 · 배경 그림
    - **Frame** — 56,1434 · 267×23 · 가로 쌓기 간격 6/CENTER
      - **햇살론통합조회** "햇살론통합조회" — 56,1434 · 97×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **가능한 한도 알아보기** "가능한 한도 알아보기" — 159,1434 · 131×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1437 · 18×18
  - **Row 아이 맞춤 상품** — 24,1487 · 327×39 · 가로 쌓기 간격 10 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1496 · 22×22 · 배경 그림
    - **Frame** — 56,1495 · 267×23 · 가로 쌓기 간격 6/CENTER
      - **아이 맞춤 상품** "아이 맞춤 상품" — 56,1495 · 90×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **첫 금융 어렵지 않아요** "첫 금융 어렵지 않아요" — 152,1495 · 135×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1498 · 18×18
  - **Row 사장님이라면** — 24,1548 · 327×39 · 가로 쌓기 간격 10 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1557 · 22×22 · 배경 그림
    - **Frame** — 56,1556 · 267×23 · 가로 쌓기 간격 6/CENTER
      - **사장님이라면** "사장님이라면" — 56,1556 · 83×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **필요한 금융상품 한번에** "필요한 금융상품 한번에" — 145,1556 · 145×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1559 · 18×18
  - **Row 금리인하 자동신청** — 24,1609 · 327×39 · 가로 쌓기 간격 10 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1618 · 22×22 · 배경 그림
    - **Frame** — 56,1617 · 267×23 · 가로 쌓기 간격 6/CENTER
      - **금리인하 자동신청** "금리인하 자동신청" — 56,1617 · 114×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **지금이 금리 낮출 기회** "지금이 금리 낮출 기회" — 176,1617 · 135×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1620 · 18×18
- 누르면:
  - Row ETF한눈에 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 햇살론통합조회 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 아이 맞춤 상품 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 사장님이라면 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 금리인하 자동신청 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 09 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<09 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=홈` · 0,1672 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Tab / 상품 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H1 상품 탭**
  - Tab / 혜택 (Navigation/Bottom Navigation 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab / 전체 (Navigation/Bottom Navigation 안) → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1737 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
