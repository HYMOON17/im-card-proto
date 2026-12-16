# P1 홈 · iM뱅크 홈 — 화면 구성

- 노드 `426:1276` · 375×1936 (세로 1936 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1936 · 세로 쌓기 · 배경 그라데이션 #DBEDE8→#E3F0ED→#F7FAFA
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [P1 홈 · iM뱅크 홈.png](<../P1 홈 · iM뱅크 홈.png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 0,44 · 375×58 · 가로 쌓기 여백 16/24/16/24 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **iMBank** "iMBank" — 24,61 · 67×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% #6B7A77
  - **Chip 시연 고객** — 134,62 · 95×22 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **시연 · 김실적 ▾** "시연 · 김실적 ▾" — 144,66 · 75×14 · 글자 Noto Sans KR Bold 12/100% Primary/Normal #00A18E
  - **Frame** — 271,60 · 80×26 · 가로 쌓기 간격 16
    - **검색** "검색" — 271,60 · 32×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
    - **알림** "알림" — 319,60 · 32×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Chip 시연 고객 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 시연 고객 고르기**
  - 알림 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Account Carousel

![Account Carousel](<03 Account Carousel.png>)

- 0,102 · 375×268 · 가로 쌓기 간격 16 여백 16/0/16/0 정렬 CENTER/CENTER
- 안쪽 구성:
  - **Peek** — -4,129 · 8×230 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
  - **Account** — 20,118 · 335×252 · 세로 쌓기 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20 · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 44,142 · 180×49 · 가로 쌓기 간격 8/CENTER
      - **Frame** — 44,147 · 40×40 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 20
        - **iM** "iM" — 55,155 · 18×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Static/White #FFFFFF
      - **Frame** — 92,142 · 132×49 · 세로 쌓기
        - **iM뱅크 입출금통장** "iM뱅크 입출금통장" — 92,142 · 132×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
        - **508-16-******-7** "508-16-******-7" — 92,168 · 108×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 44,191 · 287×76 · 세로 쌓기 여백 24/0/24/0/CENTER
      - **금액 숨김** "금액 숨김" — 148,215 · 79×28 · 글자 Title 3/Bold = Pretendard Bold 20/×1.4 자간 -0.5% Label/Assistive #B4B4B4 · 정렬 CENTER
    - **Button 거래내역** — 44,267 · 287×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER · 배경 #009A85 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
      - **거래내역** "거래내역" — 156,283 · 63×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Static/White #FFFFFF
    - **Frame** — 44,325 · 287×21 · 가로 쌓기 간격 8 여백 16/0/16/0 정렬 CENTER/CENTER
      - (선·도형 5개)
  - **Peek** — 371,129 · 8×230 · 배경 Background/Normal/Normal #FFFFFF · 모서리 16
- 누르면:
  - Account → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Button 거래내역 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 04 홈 계좌 설정

![홈 계좌 설정](<04 홈 계좌 설정.png>)

- 0,370 · 375×71 · 가로 쌓기 간격 8 여백 24/0/24/0 정렬 CENTER/CENTER
- 안쪽 구성:
  - **홈 계좌 설정** "홈 계좌 설정" — 138,394 · 76×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 #3C6E67
  - **Icon/Settings** — 부품 `Icon/Settings` · 222,398 · 16×16 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Settings → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 05 Tiles

![Tiles](<05 Tiles.png>)

- 0,441 · 375×288 · 세로 쌓기 간격 16 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,449 · 338×160 · 가로 쌓기 간격 16
    - **Tile 전체계좌조회하기** — 24,449 · 161×160 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **전체계좌 조회하기** "전체계좌 / 조회하기" — 42,467 · 67×50 · 글자 Heading 2/Medium = Pretendard Medium 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
      - **illust 카드** — 115,545 · 58×50 · 배경 그림
    - **Tile 거래내역조회하기** — 201,449 · 161×160 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **거래내역 조회하기** "거래내역 / 조회하기" — 219,467 · 67×50 · 글자 Heading 2/Medium = Pretendard Medium 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
      - **illust 코인** — 294,541 · 56×54 · 배경 그림
  - **Frame** — 24,625 · 338×96 · 가로 쌓기 간격 16
    - **Tile 모임라운지입장하기** — 24,625 · 161×96 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **모임라운지 입장하기** "모임라운지 / 입장하기" — 42,643 · 83×50 · 글자 Heading 2/Medium = Pretendard Medium 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Tile 투자라운지입장하기** — 201,625 · 161×96 · 배경 Background/Normal/Normal #FFFFFF · 모서리 18 · 그림자 0,2 번짐 12 #1A4038 6% · 누르면 동작 있음(화면 전환 표)
      - **투자라운지 입장하기** "투자라운지 / 입장하기" — 219,643 · 83×50 · 글자 Heading 2/Medium = Pretendard Medium 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
- 누르면:
  - Tile 전체계좌조회하기 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 거래내역조회하기 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 모임라운지입장하기 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tile 투자라운지입장하기 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 06 추가 · 이번 달 카드 실적

![추가 · 이번 달 카드 실적](<06 추가 · 이번 달 카드 실적.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,729 · 375×298 · 세로 쌓기 여백 16/24/16/24
- 안쪽 구성:
  - **Entry 카드 실적** — 24,745 · 327×266 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20 · 그림자 0,4 번짐 16 #1A3333 6% · 누르면 동작 있음(화면 전환 표)
    - **Frame** — 48,769 · 279×26 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
      - **이번 달 카드 실적** "이번 달 카드 실적" — 48,769 · 122×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
      - **전체 보기** "전체 보기 ›" — 269,773 · 58×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #000000
    - **summary** "12월 15일 기준 · 2장 중 1장 채웠어요" — 48,811 · 203×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #000000
    - **Row iM K-패스 카드** — 48,845 · 279×63 · 가로 쌓기 간격 16/CENTER · 누르면 동작 있음(화면 전환 표)
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=S` · 48,845 · 40×63 · 배경 그림 · 모서리 4
      - **Frame** — 104,858 · 223×37 · 세로 쌓기 간격 8
        - **top** — 104,858 · 223×23 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
          - 안쪽 글: "iM K-패스 카드" · "2.5만 원 부족 예상"
        - **bar** — 104,889 · 223×6 · 배경 Static/White #FFFFFF · 모서리 3
    - **Row iM A 체크카드** — 48,924 · 279×63 · 가로 쌓기 간격 16/CENTER · 누르면 동작 있음(화면 전환 표)
      - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 48,924 · 40×63 · 배경 그림 · 모서리 4
      - **Frame** — 104,937 · 223×37 · 세로 쌓기 간격 8
        - **top** — 104,937 · 223×23 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
          - 안쪽 글: "iM A 체크카드" · "채웠어요"
        - **bar** — 104,968 · 223×6 · 배경 Static/White #FFFFFF · 모서리 3
- 누르면:
  - Entry 카드 실적 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **C1 내 카드 실적**
  - Row iM K-패스 카드 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**
  - Row iM A 체크카드 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2-A 카드 실적 상세 · A체크 (실적 채움)**

### 07 Banner wrap

![Banner wrap](<07 Banner wrap.png>)

- 0,1027 · 375×312 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Banner 연말정산** — 0,1035 · 375×296 · 세로 쌓기 간격 8 여백 24/24/24/24/CENTER · 배경 그림 · 누르면 동작 있음(화면 전환 표)
    - **illust 계산기** — 68,1059 · 240×118 · 배경 그림
    - **2026년 얼마나 썼을까** "2026년 얼마나 썼을까" — 110,1185 · 155×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A · 정렬 CENTER
    - **연말정산 준비하기** "연말정산 준비하기" — 119,1219 · 137×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A · 정렬 CENTER
    - **Frame** — 120,1252 · 135×55 · 세로 쌓기 여백 8/0/8/0
      - **Button 사용금액 확인** — 120,1260 · 135×39 · 가로 쌓기 여백 8/24/8/24 · 배경 #3E9C8B · 모서리 20 · 누르면 동작 있음(화면 전환 표)
        - **사용금액 확인** "사용금액 확인" — 144,1268 · 87×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Static/White #FFFFFF
- 누르면:
  - Banner 연말정산 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **P1 B1 정보 제공 동의**
  - Button 사용금액 확인 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **P1 B1 정보 제공 동의**

### 08 요즘 iM

![요즘 iM](<08 요즘 iM.png>)

- 0,1339 · 375×498 · 세로 쌓기 간격 24 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **요즘 iM** "요즘 iM" — 24,1363 · 59×25 · 글자 Heading 2/Bold = Pretendard Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Frame** — 24,1412 · 327×86 · 가로 쌓기 정렬 SPACE_BETWEEN
    - **요즘 퇴직연금** — 24,1412 · 60×86 · 세로 쌓기 간격 8/CENTER
      - **Frame** — 24,1412 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 37,1425 · 34×34 · 배경 그림
        - **Frame** — 38,1404 · 36×17 · 가로 쌓기 여백 1/6/1/6 · 배경 #1F2421 · 모서리 8
          - 안쪽 글: "HOT"
      - **퇴직연금** "퇴직연금" — 30,1480 · 48×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Neutral #757575
    - **요즘 환전하기** — 108,1412 · 60×86 · 세로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
      - **Frame** — 108,1412 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 121,1425 · 34×34 · 배경 그림
      - **환전하기** "환전하기" — 114,1480 · 48×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Neutral #757575
    - **요즘 로디** — 193,1412 · 60×86 · 세로 쌓기 간격 8/CENTER
      - **Frame** — 193,1412 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 206,1425 · 34×34 · 배경 그림
      - **로디** "로디" — 211,1480 · 24×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Neutral #757575
    - **요즘 경조사 서비...** — 277,1412 · 74×86 · 세로 쌓기 간격 8/CENTER
      - **Frame** — 284,1412 · 60×60 · 배경 #F2F4F5 · 모서리 30
        - **icon** — 297,1425 · 34×34 · 배경 그림
      - **경조사 서비...** "경조사 서비..." — 277,1480 · 74×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Neutral #757575
  - **Row ETF한눈에** — 24,1522 · 327×39 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1531 · 22×22 · 배경 그림
    - **Frame** — 54,1530 · 271×23 · 가로 쌓기 간격 8/CENTER
      - **ETF한눈에** "ETF한눈에" — 54,1530 · 69×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **비대면ETF신탁가이드** "비대면ETF신탁가이드" — 131,1530 · 137×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1533 · 18×18
  - **Row 햇살론통합조회** — 24,1585 · 327×39 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1594 · 22×22 · 배경 그림
    - **Frame** — 54,1593 · 271×23 · 가로 쌓기 간격 8/CENTER
      - **햇살론통합조회** "햇살론통합조회" — 54,1593 · 97×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **가능한 한도 알아보기** "가능한 한도 알아보기" — 159,1593 · 131×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1596 · 18×18
  - **Row 아이 맞춤 상품** — 24,1648 · 327×39 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1657 · 22×22 · 배경 그림
    - **Frame** — 54,1656 · 271×23 · 가로 쌓기 간격 8/CENTER
      - **아이 맞춤 상품** "아이 맞춤 상품" — 54,1656 · 90×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **첫 금융 어렵지 않아요** "첫 금융 어렵지 않아요" — 152,1656 · 135×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1659 · 18×18
  - **Row 사장님이라면** — 24,1711 · 327×39 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1720 · 22×22 · 배경 그림
    - **Frame** — 54,1719 · 271×23 · 가로 쌓기 간격 8/CENTER
      - **사장님이라면** "사장님이라면" — 54,1719 · 83×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **필요한 금융상품 한번에** "필요한 금융상품 한번에" — 145,1719 · 145×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1722 · 18×18
  - **Row 금리인하 자동신청** — 24,1774 · 327×39 · 가로 쌓기 간격 8 여백 8/0/8/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **icon** — 24,1783 · 22×22 · 배경 그림
    - **Frame** — 54,1782 · 271×23 · 가로 쌓기 간격 8/CENTER
      - **금리인하 자동신청** "금리인하 자동신청" — 54,1782 · 114×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **지금이 금리 낮출 기회** "지금이 금리 낮출 기회" — 176,1782 · 135×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Assistive #B4B4B4
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 333,1785 · 18×18
- 누르면:
  - 요즘 환전하기 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row ETF한눈에 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 햇살론통합조회 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 아이 맞춤 상품 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 사장님이라면 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 금리인하 자동신청 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 09 Navigation/Bottom Navigation

![Navigation/Bottom Navigation](<09 Navigation_Bottom Navigation.png>)

- 부품 `Navigation/Bottom Navigation · Active Tab=홈` · 0,1837 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 부품 안 글: "홈" · "상품" · "혜택" · "전체"
- 누르면:
  - Tab / 상품 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H1 상품 탭**
  - Tab / 혜택 (Navigation/Bottom Navigation 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Tab / 전체 (Navigation/Bottom Navigation 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1902 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
