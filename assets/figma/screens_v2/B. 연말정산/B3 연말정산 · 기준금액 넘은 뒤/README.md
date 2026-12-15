# B3 연말정산 · 기준금액 넘은 뒤 — 화면 구성

- 노드 `221:1186` · 375×1743 (세로 1743 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1743 · 세로 쌓기 · 배경 #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B3 연말정산 · 기준금액 넘은 뒤.png](<../B3 연말정산 · 기준금액 넘은 뒤.png>)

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
  - **Frame** — 24,120 · 188×59 · 세로 쌓기 간격 4
    - **소득공제 기준금액을** "소득공제 기준금액을" — 24,120 · 162×27 · 글자 Noto Sans KR Regular 19/×1.4 Label/Strong #1A1A1A
    - **150.5만원 넘어섰어요** "150.5만원 넘어섰어요" — 24,151 · 188×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Icon/Info** — 부품 `Icon/Info` · 333,120 · 18×18 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Info → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기준금액 안내**

### 04 Chart 기준금액

![Chart 기준금액](<04 Chart 기준금액.png>)

- 0,199 · 375×170
- 안쪽 구성:
  - **기준금액 1,200만원** "기준금액 1,200만원" — 32,239 · 144×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **(총 급여의 25%)** "(총 급여의 25%)" — 32,265 · 89×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Rectangle** — 295,239 · 52×110 · 배경 #EEF3F6 · 모서리 4
  - **Rectangle** — 295,239 · 52×110 · 배경 그라데이션 #54A8F2→#1ACCAD · 모서리 4
  - **Frame** — 295,213 · 52×22 · 가로 쌓기 여백 2/8/2/8 · 배경 #E8F2FD · 모서리 10
    - **100%** "100%" — 303,215 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 #2C7BE5
  - **Chip 근로소득** — 32,317 · 145×28 · 가로 쌓기 간격 4 여백 5/10/5/10/CENTER · 배경 #F1F3F5 · 모서리 6 · 누르면 동작 있음(화면 전환 표)
    - **근로소득 4,800만원** "근로소득 4,800만원" — 42,322 · 108×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **✎** "✎" — 154,324 · 13×14 · 글자 Noto Sans KR Regular 12/100% #737A80
  - (선·도형 2개)
- 누르면:
  - Chip 근로소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-2 직접 입력**

### 05 추가 · 예상 소득공제 + 단계

![추가 · 예상 소득공제 + 단계](<05 추가 · 예상 소득공제 + 단계.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,369 · 375×184 · 세로 쌓기 간격 14 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,377 · 259×77 · 가로 쌓기 여백 16/18/16/18 정렬 SPACE_BETWEEN/CENTER · 배경 #F5F7F8 · 모서리 12
    - **Frame** — 42,393 · 126×45 · 세로 쌓기 간격 2
      - **예상 소득공제** "예상 소득공제" — 42,393 · 75×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
      - **49.7만원** "49.7만원" — 42,413 · 71×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 #0AA088
    - **한도 300만원까지 250.3만원 남음** "한도 300만원까지 / 250.3만원 남음" — 168,398 · 97×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4 · 정렬 RIGHT
  - **Navigation/Step Indicator** — 부품 `Navigation/Step Indicator · Current=2` · 24,468 · 259×77 · 가로 쌓기
    - 부품 안 글: "기준금액 전" · "신용카드" · "2" · "기준금액 넘은 뒤" · "체크카드" · "3" · "한도에 닿으면"

### 06 추가 · 남은 12월 배너

![추가 · 남은 12월 배너](<06 추가 · 남은 12월 배너.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,553 · 375×147 · 세로 쌓기 여백 8/24/8/24 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Banner/iM Promo** — 부품 `Banner/iM Promo` · 24,561 · 327×131 · 가로 쌓기 여백 22/20/22/24 정렬 SPACE_BETWEEN/CENTER · 배경 그라데이션 #DBF5ED→#B8EDE0 · 모서리 16
    - 부품 안 글: "남은 12월, 체크카드로 결제하면 / 소득공제 +9만원" · "결제 비교해 보기"
- 누르면:
  - 추가 · 남은 12월 배너 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 07 추가 · 보유 체크카드

![추가 · 보유 체크카드](<07 추가 · 보유 체크카드.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,700 · 375×209 · 세로 쌓기 간격 10 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,708 · 327×93 · 가로 쌓기 간격 12 여백 14/16/14/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 41,723 · 40×63 · 배경 그림 · 모서리 4
    - **Frame** — 93,732 · 211×46 · 세로 쌓기 간격 2
      - **Frame** — 93,732 · 180×26 · 가로 쌓기 간격 6/CENTER
        - **iM A 체크카드** "iM A 체크카드" — 93,732 · 101×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 200,732 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
      - **남은 결제를 이 카드로 하면 공제율 30%** "남은 결제를 이 카드로 하면 공제율 30%" — 93,760 · 212×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,746 · 18×18
  - **Content/Mascot Tip** — 부품 `Content/Mascot Tip` · 24,811 · 327×90 · 가로 쌓기 간격 10
    - 부품 안 글: "앤디" · "더 쓰지 않아도 돼요. 남은 결제를 체크카드로만 바꿔도 공제가 늘어나요"
- 누르면:
  - Frame → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 08 Frame

![Frame](<08 Frame.png>)

- 0,909 · 375×52 · 세로 쌓기 여백 20/0/20/0
- 안쪽 구성:
  - **Section Gap** — 0,929 · 375×12 · 배경 #F3F4F6

### 09 올해 카드 사용금액

![올해 카드 사용금액](<09 올해 카드 사용금액.png>)

- 0,961 · 375×273 · 세로 쌓기 간격 6 여백 8/24/8/24
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,969 · 118×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **1,350.5만원** "1,350.5만원" — 24,998 · 109×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 24,1032 · 1×14
  - **Bar** — 24,1052 · 327×10 · 가로 쌓기 · 배경 #EEF1F3 · 모서리 6
    - **Rectangle** — 24,1052 · 298×10 · 배경 #3B6FE0
    - **Rectangle** — 322,1052 · 7×10 · 배경 #1FC7A8
    - **Rectangle** — 329,1052 · 20×10 · 배경 #F5A524
    - **Rectangle** — 349,1052 · 3×10 · 배경 #8B5CF6
  - **Frame** — 24,1068 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1074 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1080 · 12×12 · 배경 #3B6FE0 · 모서리 2
      - **신용카드** "신용카드" — 44,1074 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **1,233.5만원** "1,233.5만원" — 269,1074 · 82×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1109 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1115 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1121 · 12×12 · 배경 #1FC7A8 · 모서리 2
      - **체크카드** "체크카드" — 44,1115 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **21.5만원** "21.5만원" — 291,1115 · 60×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1150 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1156 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1162 · 12×12 · 배경 #F5A524 · 모서리 2
      - **대중교통** "대중교통" — 44,1156 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **80.5만원** "80.5만원" — 291,1156 · 60×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1191 · 327×35 · 가로 쌓기 여백 6/0/6/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1197 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1203 · 12×12 · 배경 #8B5CF6 · 모서리 2
      - **전통시장** "전통시장" — 44,1197 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **15만원** "15만원" — 305,1197 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 10 추가 · 분류 못한 결제

![추가 · 분류 못한 결제](<10 추가 · 분류 못한 결제.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,1234 · 318×67 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,1242 · 270×51 · 가로 쌓기 여백 14/16/14/16/CENTER · 배경 #F5F7F8 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **분류하지 못한 결제 2건 · 15,000원** "분류하지 못한 결제 2건 · 15,000원" — 40,1256 · 222×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 262,1260 · 16×16
- 누르면:
  - Frame → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 분류 못한 결제**

### 11 카드 추가하기

![카드 추가하기](<11 카드 추가하기.png>)

- 0,1301 · 375×75 · 세로 쌓기 여백 18/0/18/0/CENTER
- 안쪽 구성:
  - **Frame** — 123,1319 · 130×39 · 가로 쌓기 간격 4 여백 8/16/8/16/CENTER · 배경 #E6F5F1 · 모서리 4
    - **+ 카드 추가하기** "+ 카드 추가하기" — 139,1327 · 98×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 #0AA088

### 12 Frame

![Frame](<12 Frame.png>)

- 0,1376 · 375×28 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Section Gap** — 0,1384 · 375×12 · 배경 #F3F4F6

### 13 카드 말고도

![카드 말고도](<13 카드 말고도.png>)

- 0,1404 · 375×250 · 세로 쌓기 간격 12 여백 24/24/24/24
- 안쪽 구성:
  - **카드 말고도 공제받을 수 있는 상품이 있어요** "카드 말고도 공제받을 수 있는 상품이 있어요" — 24,1428 · 305×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Row 개인형 IRP** — 24,1466 · 327×61 · 가로 쌓기 간격 10 여백 18/18/18/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 43,1486 · 22×22 · 배경 그림
    - **개인형 IRP** "개인형 IRP" — 75,1485 · 231×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,1489 · 16×16
  - **Row 주택청약종합저축** — 24,1539 · 327×61 · 가로 쌓기 간격 10 여백 18/18/18/18/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 43,1559 · 22×22 · 배경 그림
    - **주택청약종합저축** "주택청약종합저축" — 75,1558 · 231×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,1562 · 16×16
  - **· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요** "· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요" — 24,1612 · 298×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Row 개인형 IRP → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Row 주택청약종합저축 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 14 안내사항

![안내사항](<14 안내사항.png>)

- 0,1654 · 375×55 · 가로 쌓기 간격 8 여백 16/24/16/24/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Icon/Alert** — 부품 `Icon/Alert` · 24,1673 · 18×18
  - **안내사항** "안내사항" — 50,1670 · 275×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 333,1673 · 18×18
- 누르면:
  - 안내사항 → 누르기 · 아래에서 올라오는 창(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 안내사항**

### 15 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1709 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
