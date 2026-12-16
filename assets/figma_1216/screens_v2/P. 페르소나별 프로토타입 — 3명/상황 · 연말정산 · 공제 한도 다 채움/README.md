# 상황 · 연말정산 · 공제 한도 다 채움 — 화면 구성

- 노드 `481:3272` · 375×1701 (세로 1701 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1701 · 세로 쌓기 · 배경 #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [상황 · 연말정산 · 공제 한도 다 채움.png](<../상황 · 연말정산 · 공제 한도 다 채움.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P3 홈 · 박연말**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 Title

![Title](<03 Title.png>)

- 0,100 · 375×111 · 가로 쌓기 여백 24/24/24/24 정렬 SPACE_BETWEEN
- 안쪽 구성:
  - **Frame** — 24,124 · 174×63 · 세로 쌓기 간격 8
    - **카드 소득공제를** "카드 소득공제를" — 24,124 · 127×27 · 글자 Noto Sans KR Regular 19/×1.4 Label/Strong #1A1A1A
    - **한도까지 다 채웠어요** "한도까지 다 채웠어요" — 24,159 · 174×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Icon/Info** — 부품 `Icon/Info` · 333,124 · 18×18 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Info → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기준금액 안내**

### 04 Chart 기준금액

![Chart 기준금액](<04 Chart 기준금액.png>)

- 0,211 · 375×170
- 안쪽 구성:
  - **기본 공제 한도 300만원** "기본 공제 한도 300만원" — 32,251 · 167×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **(총급여 7천만 원 이하)** "(총급여 7천만 원 이하)" — 32,277 · 121×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Rectangle** — 295,251 · 52×110 · 배경 #EEF3F6 · 모서리 4
  - **Rectangle** — 295,251 · 52×110 · 배경 그라데이션 #54A8F2→#1ACCAD · 모서리 4
  - **Frame** — 295,225 · 52×22 · 가로 쌓기 여백 2/8/2/8 · 배경 #E8F2FD · 모서리 10
    - **100%** "100%" — 303,227 · 36×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 #2C7BE5
  - **Chip 근로소득** — 32,329 · 149×28 · 가로 쌓기 간격 8 여백 5/10/5/10/CENTER · 배경 #F1F3F5 · 모서리 6 · 누르면 동작 있음(화면 전환 표)
    - **근로소득 4,800만원** "근로소득 4,800만원" — 42,334 · 108×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **✎** "✎" — 158,336 · 13×14 · 글자 Noto Sans KR Regular 12/100% #737A80
- 누르면:
  - Chip 근로소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1 소득 유형 확인**

### 05 추가 · 내 연말정산 상태

![추가 · 내 연말정산 상태](<05 추가 · 내 연말정산 상태.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,381 · 375×221 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **내 상태 카드** — 24,389 · 327×205 · 세로 쌓기 여백 16/24/16/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **chip** — 48,405 · 165×26 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 12
      - **내 상태 · 공제 한도 다 채움** "내 상태 · 공제 한도 다 채움" — 58,409 · 145×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **gap** — 48,431 · 10×10
    - **카드 공제는 더 늘지 않아요** "카드 공제는 더 늘지 않아요" — 48,441 · 279×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **남은 결제는 할인 혜택이 큰 카드로 하세요** "남은 결제는 할인 혜택이 큰 카드로 하세요" — 48,467 · 279×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **gap** — 48,485 · 10×14
    - **divider** — 48,499 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **gap** — 48,500 · 10×14
    - **metric** — 48,514 · 279×64 · 가로 쌓기/CENTER
      - **l** — 48,514 · 210×64 · 세로 쌓기 간격 8
        - **지금까지 예상 소득공제** "지금까지 예상 소득공제" — 48,514 · 126×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
        - **기본 한도를 다 채웠어요** "기본 한도를 다 채웠어요" — 48,540 · 109×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
        - **줄어드는 세금** "줄어드는 세금 약 49.5만 원" — 48,563 · 123×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **300만 원** "300만 원" — 258,534 · 69×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Primary/Normal #00A18E

### 06 추가 · 보유 체크카드

![추가 · 보유 체크카드](<06 추가 · 보유 체크카드.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,602 · 375×223 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,610 · 327×97 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 41,627 · 40×63 · 배경 그림 · 모서리 4
    - **Frame** — 97,633 · 203×52 · 세로 쌓기 간격 8
      - **Frame** — 97,633 · 182×26 · 가로 쌓기 간격 8/CENTER
        - **iM A 체크카드** "iM A 체크카드" — 97,633 · 101×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 206,633 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
      - **대중교통·생활업종 최대 10% 할인** "대중교통·생활업종 최대 10% 할인" — 97,667 · 186×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,650 · 18×18
  - **앤디 메시지** — 24,715 · 327×102 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
    - **text** — 96,731 · 239×70 · 세로 쌓기 간격 8
      - **이제는 카드 할인을 챙기세요** "이제는 카드 할인을 챙기세요" — 96,731 · 239×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **대중교통·전통시장 결제는 따로 더 공제돼요 (최대 300만 원)** "대중교통·전통시장 결제는 따로 더 공제돼요 (최대 300만 원)" — 96,765 · 239×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
- 누르면:
  - Frame → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 07 Frame

![Frame](<07 Frame.png>)

- 0,825 · 375×60 · 세로 쌓기 여백 24/0/24/0
- 안쪽 구성:
  - **Section Gap** — 0,849 · 375×12 · 배경 #F3F4F6

### 08 올해 카드 사용금액

![올해 카드 사용금액](<08 올해 카드 사용금액.png>)

- 0,885 · 375×303 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,893 · 118×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
  - **3,250만원** "3,250만원" — 24,924 · 90×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Frame** — 24,960 · 1×14
  - **Bar** — 24,982 · 327×10 · 가로 쌓기 · 배경 #EEF1F3 · 모서리 6
    - **Rectangle** — 24,982 · 287×10 · 배경 #3B6FE0
    - **Rectangle** — 311,982 · 30×10 · 배경 #1FC7A8
    - **Rectangle** — 341,982 · 7×10 · 배경 #F5A524
    - **Rectangle** — 348,982 · 3×10 · 배경 #8B5CF6
  - **Frame** — 24,1000 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1008 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1014 · 12×12 · 배경 #3B6FE0 · 모서리 2
      - **신용카드** "신용카드" — 44,1008 · 56×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Strong #1A1A1A
    - **2,850만원** "2,850만원" — 283,1008 · 68×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1047 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1055 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1061 · 12×12 · 배경 #1FC7A8 · 모서리 2
      - **체크카드** "체크카드" — 44,1055 · 56×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Strong #1A1A1A
    - **300만원** "300만원" — 296,1055 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1094 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1102 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1108 · 12×12 · 배경 #F5A524 · 모서리 2
      - **대중교통** "대중교통" — 44,1102 · 56×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Strong #1A1A1A
    - **70만원** "70만원" — 305,1102 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1141 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1149 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1155 · 12×12 · 배경 #8B5CF6 · 모서리 2
      - **전통시장** "전통시장" — 44,1149 · 56×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Strong #1A1A1A
    - **30만원** "30만원" — 305,1149 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 09 추가 · 분류 못한 결제

![추가 · 분류 못한 결제](<09 추가 · 분류 못한 결제.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,1188 · 318×71 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,1196 · 270×55 · 가로 쌓기 여백 16/16/16/16/CENTER · 배경 #F5F7F8 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **분류하지 못한 결제 2건 · 15,000원** "분류하지 못한 결제 2건 · 15,000원" — 40,1212 · 222×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 262,1216 · 16×16
- 누르면:
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 분류 못한 결제**

### 10 카드 추가하기

![카드 추가하기](<10 카드 추가하기.png>)

- 0,1259 · 375×71 · 세로 쌓기 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 92,1275 · 192×39 · 가로 쌓기 간격 8 여백 8/16/8/16/CENTER · 배경 #E6F5F1 · 모서리 4 · 누르면 동작 있음(화면 전환 표)
    - **+ 다른 카드사 카드 더하기** "+ 다른 카드사 카드 더하기" — 108,1283 · 160×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 #0AA088
- 누르면:
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 다른 카드사 카드 더하기**

### 11 Frame

![Frame](<11 Frame.png>)

- 0,1330 · 375×28 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Section Gap** — 0,1338 · 375×12 · 배경 #F3F4F6

### 12 카드 말고도

![카드 말고도](<12 카드 말고도.png>)

- 0,1358 · 375×254 · 세로 쌓기 간격 16 여백 24/24/24/24
- 안쪽 구성:
  - **카드 말고도 공제받을 수 있는 상품이 있어요** "카드 말고도 공제받을 수 있는 상품이 있어요" — 24,1382 · 305×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
  - **Row 개인형 IRP** — 24,1424 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1442 · 22×22 · 배경 그림
    - **개인형 IRP** "개인형 IRP" — 71,1441 · 239×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1445 · 16×16
  - **Row 주택청약종합저축** — 24,1497 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1515 · 22×22 · 배경 그림
    - **주택청약종합저축** "주택청약종합저축" — 71,1514 · 239×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1518 · 16×16
  - **· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요** "· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요" — 24,1570 · 298×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Row 개인형 IRP → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 개인형 IRP 공제**
  - Row 주택청약종합저축 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 주택청약종합저축 공제**

### 13 안내사항

![안내사항](<13 안내사항.png>)

- 0,1612 · 375×55 · 가로 쌓기 간격 8 여백 16/24/16/24/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Icon/Alert** — 부품 `Icon/Alert` · 24,1631 · 18×18
  - **안내사항** "안내사항" — 50,1628 · 275×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 333,1631 · 18×18
- 누르면:
  - 안내사항 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 안내사항**

### 14 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1667 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
