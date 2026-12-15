# B2 연말정산 · 기준금액 전 — 화면 구성

- 노드 `221:1026` · 375×1224 (세로 1224 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1224 · 세로 쌓기 · 배경 #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B2 연말정산 · 기준금액 전.png](<../B2 연말정산 · 기준금액 전.png>)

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

### 03 Title

![Title](<03 Title.png>)

- 0,100 · 375×99 · 가로 쌓기 여백 20/24/20/24 정렬 SPACE_BETWEEN
- 안쪽 구성:
  - **Frame** — 24,120 · 180×59 · 세로 쌓기 간격 4
    - **소득공제 기준금액까지** "소득공제 기준금액까지" — 24,120 · 180×27 · 글자 Noto Sans KR Regular 19/×1.4 Label/Strong #1A1A1A
    - **604.4만원 남았어요** "604.4만원 남았어요" — 24,151 · 169×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Icon/Info** — 부품 `Icon/Info` · 333,120 · 18×18 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Info → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기준금액 안내**

### 04 추가 · 한 줄 전망

![추가 · 한 줄 전망](<04 추가 · 한 줄 전망.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,199 · 375×23 · 세로 쌓기 여백 0/24/0/24
- 안쪽 구성:
  - **지금처럼 쓰면 올해 안에는 넘기 어려워요** "지금처럼 쓰면 올해 안에는 넘기 어려워요" — 24,199 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Chart 기준금액

![Chart 기준금액](<05 Chart 기준금액.png>)

- 0,222 · 375×170
- 안쪽 구성:
  - **기준금액 1,050만원** "기준금액 1,050만원" — 32,262 · 144×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **(총 급여의 25%)** "(총 급여의 25%)" — 32,288 · 89×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Rectangle** — 295,262 · 52×110 · 배경 #EEF3F6 · 모서리 4
  - **Rectangle** — 295,326 · 52×46 · 배경 그라데이션 #54A8F2→#1ACCAD · 모서리 4
  - **Frame** — 299,236 · 44×22 · 가로 쌓기 여백 2/8/2/8 · 배경 #E8F2FD · 모서리 10
    - **42%** "42%" — 307,238 · 28×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 #2C7BE5
  - **Chip 근로소득** — 32,340 · 145×28 · 가로 쌓기 간격 4 여백 5/10/5/10/CENTER · 배경 #F1F3F5 · 모서리 6 · 누르면 동작 있음(화면 전환 표)
    - **근로소득 4,200만원** "근로소득 4,200만원" — 42,345 · 108×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **✎** "✎" — 154,347 · 13×14 · 글자 Noto Sans KR Regular 12/100% #737A80
  - (선·도형 2개)
- 누르면:
  - Chip 근로소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-2 직접 입력**

### 06 Banner 체크카드 둘러보기

![Banner 체크카드 둘러보기](<06 Banner 체크카드 둘러보기.png>)

- 0,392 · 375×147 · 세로 쌓기 여백 8/24/8/24 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Banner/iM Promo** — 부품 `Banner/iM Promo` · 24,400 · 327×131 · 가로 쌓기 여백 22/20/22/24 정렬 SPACE_BETWEEN/CENTER · 배경 그라데이션 #DBF5ED→#B8EDE0 · 모서리 16
    - 부품 안 글: "체크카드가 신용카드보다 / 공제율이 2배예요" · "체크카드 둘러보기"
- 누르면:
  - Banner 체크카드 둘러보기 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **A2 내 소비에 맞는 카드**

### 07 Frame

![Frame](<07 Frame.png>)

- 0,539 · 375×52 · 세로 쌓기 여백 20/0/20/0
- 안쪽 구성:
  - **Section Gap** — 0,559 · 375×12 · 배경 #F3F4F6

### 08 올해 카드 사용금액

![올해 카드 사용금액](<08 올해 카드 사용금액.png>)

- 0,591 · 375×191 · 세로 쌓기 간격 6 여백 8/24/8/24
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,599 · 118×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **445.6만원** "445.6만원" — 24,628 · 91×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 24,662 · 1×14
  - **Bar** — 24,682 · 327×10 · 가로 쌓기 · 배경 #EEF1F3 · 모서리 6
    - **Rectangle** — 24,682 · 229×10 · 배경 #3B6FE0
    - **Rectangle** — 253,682 · 98×10 · 배경 #1FC7A8
  - **Frame** — 24,698 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,704 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,710 · 12×12 · 배경 #3B6FE0 · 모서리 2
      - **신용카드** "신용카드" — 44,704 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **312만원** "312만원" — 296,704 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,739 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,745 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,751 · 12×12 · 배경 #1FC7A8 · 모서리 2
      - **체크카드** "체크카드" — 44,745 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **133.6만원** "133.6만원" — 283,745 · 68×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 09 카드 추가하기

![카드 추가하기](<09 카드 추가하기.png>)

- 0,782 · 375×75 · 세로 쌓기 여백 18/0/18/0/CENTER
- 안쪽 구성:
  - **Frame** — 123,800 · 130×39 · 가로 쌓기 간격 4 여백 8/16/8/16/CENTER · 배경 #E6F5F1 · 모서리 4
    - **+ 카드 추가하기** "+ 카드 추가하기" — 139,808 · 98×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 #0AA088

### 10 Frame

![Frame](<10 Frame.png>)

- 0,857 · 375×28 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Section Gap** — 0,865 · 375×12 · 배경 #F3F4F6

### 11 카드 말고도

![카드 말고도](<11 카드 말고도.png>)

- 0,885 · 375×250 · 세로 쌓기 간격 12 여백 24/24/24/24
- 안쪽 구성:
  - **카드 말고도 공제받을 수 있는 상품이 있어요** "카드 말고도 공제받을 수 있는 상품이 있어요" — 24,909 · 305×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Row 개인형 IRP** — 24,947 · 327×61 · 가로 쌓기 간격 10 여백 18/18/18/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 43,967 · 22×22 · 배경 그림
    - **개인형 IRP** "개인형 IRP" — 75,966 · 231×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,970 · 16×16
  - **Row 주택청약종합저축** — 24,1020 · 327×61 · 가로 쌓기 간격 10 여백 18/18/18/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 43,1040 · 22×22 · 배경 그림
    - **주택청약종합저축** "주택청약종합저축" — 75,1039 · 231×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,1043 · 16×16
  - **· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요** "· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요" — 24,1093 · 298×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Row 개인형 IRP → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 주택청약종합저축 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 12 안내사항

![안내사항](<12 안내사항.png>)

- 0,1135 · 375×55 · 가로 쌓기 간격 8 여백 16/24/16/24/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Icon/Alert** — 부품 `Icon/Alert` · 24,1154 · 18×18
  - **안내사항** "안내사항" — 50,1151 · 275×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 333,1154 · 18×18
- 누르면:
  - 안내사항 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 안내사항**

### 13 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1190 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
