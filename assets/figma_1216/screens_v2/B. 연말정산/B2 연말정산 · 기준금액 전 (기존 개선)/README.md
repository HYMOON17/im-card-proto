# B2 연말정산 · 기준금액 전 (기존 개선) — 화면 구성

- 노드 `221:1026` · 375×1598 (세로 1598 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1598 · 세로 쌓기 · 배경 #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B2 연말정산 · 기준금액 전 (기존 개선).png](<../B2 연말정산 · 기준금액 전 (기존 개선).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Title

![Title](<03 Title.png>)

- 0,100 · 375×111 · 가로 쌓기 여백 24/24/24/24 정렬 SPACE_BETWEEN
- 안쪽 구성:
  - **Frame** — 24,124 · 180×63 · 세로 쌓기 간격 8
    - **소득공제 기준금액까지** "소득공제 기준금액까지" — 24,124 · 180×27 · 글자 Noto Sans KR Regular 19/×1.4 Label/Strong #1A1A1A
    - **604.4만원 남았어요** "604.4만원 남았어요" — 24,159 · 169×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Icon/Info** — 부품 `Icon/Info` · 333,124 · 18×18 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Info → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기준금액 안내**

### 04 추가 · 내 연말정산 상태

![추가 · 내 연말정산 상태](<04 추가 · 내 연말정산 상태.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,211 · 375×128 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **내 상태 카드** — 24,219 · 327×112 · 세로 쌓기 여백 16/24/16/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **chip** — 48,235 · 136×26 · 가로 쌓기 여백 4/10/4/10 · 배경 Static/White #FFFFFF · 모서리 12
      - **내 상태 · 기준금액 전** "내 상태 · 기준금액 전" — 58,239 · 116×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Alternative #9E9E9E
    - **gap** — 48,261 · 10×10
    - **아직 카드 공제가 시작되지 않았어요** "아직 카드 공제가 시작되지 않았어요" — 48,271 · 279×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **지금처럼 쓰면 올해 안에는 기준금액을 넘기 어려워요** "지금처럼 쓰면 올해 안에는 기준금액을 넘기 어려워요" — 48,297 · 279×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 05 Chart 기준금액

![Chart 기준금액](<05 Chart 기준금액.png>)

- 0,339 · 375×170
- 안쪽 구성:
  - **기준금액 1,050만원** "기준금액 1,050만원" — 32,379 · 144×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **(총 급여의 25%)** "(총 급여의 25%)" — 32,405 · 89×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Rectangle** — 295,379 · 52×110 · 배경 #EEF3F6 · 모서리 4
  - **Rectangle** — 295,443 · 52×46 · 배경 그라데이션 #54A8F2→#1ACCAD · 모서리 4
  - **Frame** — 299,353 · 44×22 · 가로 쌓기 여백 2/8/2/8 · 배경 #E8F2FD · 모서리 10
    - **42%** "42%" — 307,355 · 28×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 #2C7BE5
  - **Chip 근로소득** — 32,457 · 149×28 · 가로 쌓기 간격 8 여백 5/10/5/10/CENTER · 배경 #F1F3F5 · 모서리 6 · 누르면 동작 있음(화면 전환 표)
    - **근로소득 4,200만원** "근로소득 4,200만원" — 42,462 · 108×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **✎** "✎" — 158,464 · 13×14 · 글자 Noto Sans KR Regular 12/100% #737A80
- 누르면:
  - Chip 근로소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1 소득 유형 확인**

### 06 Banner 신용카드 혜택

![Banner 신용카드 혜택](<06 Banner 신용카드 혜택.png>)

- 0,509 · 375×155 · 세로 쌓기 여백 8/24/8/24 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Banner/iM Promo** — 부품 `Banner/iM Promo` · 24,517 · 327×139 · 가로 쌓기 여백 24/24/24/24 정렬 SPACE_BETWEEN/CENTER · 배경 그라데이션 #DBF5ED→#B8EDE0 · 모서리 16
    - 부품 안 글: "기준금액 전에는 / 신용카드 혜택이 더 커요" · "내 소비에 맞는 카드 보기"
- 누르면:
  - Banner 신용카드 혜택 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)**

### 07 추가 · 보유 신용카드 (K-패스)

![추가 · 보유 신용카드 (K-패스)](<07 추가 · 보유 신용카드 (K-패스).png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,664 · 375×223 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,672 · 327×97 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=S` · 41,689 · 40×63 · 배경 그림 · 모서리 4
    - **Frame** — 97,695 · 203×52 · 세로 쌓기 간격 8
      - **Frame** — 97,695 · 188×26 · 가로 쌓기 간격 8/CENTER
        - **iM K-패스 카드** "iM K-패스 카드" — 97,695 · 107×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 212,695 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
      - **신용카드 · 이번 달 실적 16.7만 원 남았어요** "신용카드 · 이번 달 실적 16.7만 원 남았어요" — 97,729 · 233×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,712 · 18×18
  - **앤디 메시지** — 24,777 · 327×102 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
    - **text** — 96,793 · 239×70 · 세로 쌓기 간격 8
      - **지금은 신용카드 혜택부터 챙겨요** "지금은 신용카드 혜택부터 챙겨요" — 96,793 · 239×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **올해는 기준금액을 넘기 어려워서, 공제보다 K-패스 할인이 더 커요** "올해는 기준금액을 넘기 어려워서, 공제보다 K-패스 할인이 더 커요" — 96,827 · 239×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
- 누르면:
  - Frame → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C2 카드 실적 상세**

### 08 Frame

![Frame](<08 Frame.png>)

- 0,887 · 375×60 · 세로 쌓기 여백 24/0/24/0
- 안쪽 구성:
  - **Section Gap** — 0,911 · 375×12 · 배경 #F3F4F6

### 09 올해 카드 사용금액

![올해 카드 사용금액](<09 올해 카드 사용금액.png>)

- 0,947 · 375×209 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,955 · 118×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **445.6만원** "445.6만원" — 24,986 · 91×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 24,1022 · 1×14
  - **Bar** — 24,1044 · 327×10 · 가로 쌓기 · 배경 #EEF1F3 · 모서리 6
    - **Rectangle** — 24,1044 · 229×10 · 배경 #3B6FE0
    - **Rectangle** — 253,1044 · 98×10 · 배경 #1FC7A8
  - **Frame** — 24,1062 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1070 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1076 · 12×12 · 배경 #3B6FE0 · 모서리 2
      - **신용카드** "신용카드" — 44,1070 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **312만원** "312만원" — 296,1070 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1109 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1117 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1123 · 12×12 · 배경 #1FC7A8 · 모서리 2
      - **체크카드** "체크카드" — 44,1117 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **133.6만원** "133.6만원" — 283,1117 · 68×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 10 카드 추가하기

![카드 추가하기](<10 카드 추가하기.png>)

- 0,1156 · 375×71 · 세로 쌓기 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 92,1172 · 192×39 · 가로 쌓기 간격 8 여백 8/16/8/16/CENTER · 배경 #E6F5F1 · 모서리 4 · 누르면 동작 있음(화면 전환 표)
    - **+ 다른 카드사 카드 더하기** "+ 다른 카드사 카드 더하기" — 108,1180 · 160×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 #0AA088
- 누르면:
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 다른 카드사 카드 더하기**

### 11 Frame

![Frame](<11 Frame.png>)

- 0,1227 · 375×28 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Section Gap** — 0,1235 · 375×12 · 배경 #F3F4F6

### 12 카드 말고도

![카드 말고도](<12 카드 말고도.png>)

- 0,1255 · 375×254 · 세로 쌓기 간격 16 여백 24/24/24/24
- 안쪽 구성:
  - **카드 말고도 공제받을 수 있는 상품이 있어요** "카드 말고도 공제받을 수 있는 상품이 있어요" — 24,1279 · 305×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Row 개인형 IRP** — 24,1321 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1339 · 22×22 · 배경 그림
    - **개인형 IRP** "개인형 IRP" — 71,1338 · 239×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1342 · 16×16
  - **Row 주택청약종합저축** — 24,1394 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1412 · 22×22 · 배경 그림
    - **주택청약종합저축** "주택청약종합저축" — 71,1411 · 239×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1415 · 16×16
  - **· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요** "· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요" — 24,1467 · 298×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Row 개인형 IRP → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 개인형 IRP 공제**
  - Row 주택청약종합저축 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 주택청약종합저축 공제**

### 13 안내사항

![안내사항](<13 안내사항.png>)

- 0,1509 · 375×55 · 가로 쌓기 간격 8 여백 16/24/16/24/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Icon/Alert** — 부품 `Icon/Alert` · 24,1528 · 18×18
  - **안내사항** "안내사항" — 50,1525 · 275×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 333,1528 · 18×18
- 누르면:
  - 안내사항 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 안내사항**

### 14 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1564 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
