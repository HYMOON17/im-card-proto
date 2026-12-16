# B3 연말정산 · 기준금액 넘은 뒤 (기존 개선) — 화면 구성

- 노드 `221:1186` · 375×1928 (세로 1928 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1928 · 세로 쌓기 · 배경 #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B3 연말정산 · 기준금액 넘은 뒤 (기존 개선).png](<../B3 연말정산 · 기준금액 넘은 뒤 (기존 개선).png>)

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
  - **Frame** — 24,124 · 188×63 · 세로 쌓기 간격 8
    - **소득공제 기준금액을** "소득공제 기준금액을" — 24,124 · 162×27 · 글자 Noto Sans KR Regular 19/×1.4 Label/Strong #1A1A1A
    - **150.5만원 넘어섰어요** "150.5만원 넘어섰어요" — 24,159 · 188×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Icon/Info** — 부품 `Icon/Info` · 333,124 · 18×18 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Info → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기준금액 안내**

### 04 Chart 기준금액

![Chart 기준금액](<04 Chart 기준금액.png>)

- 0,211 · 375×170
- 안쪽 구성:
  - **기준금액 1,200만원** "기준금액 1,200만원" — 32,251 · 144×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **(총 급여의 25%)** "(총 급여의 25%)" — 32,277 · 89×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Rectangle** — 295,251 · 52×110 · 배경 #EEF3F6 · 모서리 4
  - **Rectangle** — 295,251 · 52×110 · 배경 그라데이션 #54A8F2→#1ACCAD · 모서리 4
  - **Frame** — 295,225 · 52×22 · 가로 쌓기 여백 2/8/2/8 · 배경 #E8F2FD · 모서리 10
    - **100%** "100%" — 303,227 · 36×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 #2C7BE5
  - **Chip 근로소득** — 32,329 · 149×28 · 가로 쌓기 간격 8 여백 5/10/5/10/CENTER · 배경 #F1F3F5 · 모서리 6 · 누르면 동작 있음(화면 전환 표)
    - **근로소득 4,800만원** "근로소득 4,800만원" — 42,334 · 108×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **✎** "✎" — 158,336 · 13×14 · 글자 Noto Sans KR Regular 12/100% #737A80
- 누르면:
  - Chip 근로소득 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-1 소득 유형 확인**

### 05 추가 · 내 연말정산 상태

![추가 · 내 연말정산 상태](<05 추가 · 내 연말정산 상태.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,381 · 375×221 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **내 상태 카드** — 24,389 · 327×205 · 세로 쌓기 여백 16/24/16/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **chip** — 48,405 · 148×26 · 가로 쌓기 여백 4/10/4/10 · 배경 Primary/Tinted #DFF2EC · 모서리 12
      - **내 상태 · 기준금액 넘음** "내 상태 · 기준금액 넘음" — 58,409 · 128×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
    - **gap** — 48,431 · 10×10
    - **체크카드 공제가 2배인 구간이에요** "체크카드 공제가 2배인 구간이에요" — 48,441 · 279×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **체크카드 30% · 신용카드 15% 공제돼요** "체크카드 30% · 신용카드 15% 공제돼요" — 48,467 · 279×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **gap** — 48,485 · 10×14
    - **divider** — 48,499 · 279×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **gap** — 48,500 · 10×14
    - **metric** — 48,514 · 279×64 · 가로 쌓기/CENTER
      - **l** — 48,514 · 204×64 · 세로 쌓기 간격 8
        - **지금까지 예상 소득공제** "지금까지 예상 소득공제" — 48,514 · 126×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
        - **한도까지 250.3만 원 남았어요** "한도까지 250.3만 원 남았어요" — 48,540 · 137×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
        - **줄어드는 세금** "줄어드는 세금 약 8.2만 원" — 48,563 · 117×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **49.7만 원** "49.7만 원" — 252,534 · 75×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Primary/Normal #00A18E

### 06 추가 · 남은 12월 배너

![추가 · 남은 12월 배너](<06 추가 · 남은 12월 배너.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,602 · 375×227 · 세로 쌓기 여백 8/24/8/24 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **비교 카드 · 남은 12월** — 24,610 · 327×211 · 세로 쌓기 간격 16 여백 16/24/16/24 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16 · 누르면 동작 있음(화면 전환 표)
    - **head** — 49,627 · 277×36 · 세로 쌓기 간격 8
      - **남은 12월, 어떤 카드로 결제할까요** "남은 12월, 어떤 카드로 결제할까요" — 49,627 · 277×14 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 12/100% Label/Strong #1A1A1A
      - **60만 원을 더 쓴다고 보고 계산했어요** "60만 원을 더 쓴다고 보고 계산했어요" — 49,649 · 277×14 · 글자 Caption 1/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **compare** — 49,679 · 277×44 · 세로 쌓기 간격 8
      - **비교 신용카드** — 49,679 · 277×18 · 가로 쌓기 간격 8/CENTER
        - **신용카드** "신용카드" — 49,679 · 52×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
        - **track** — 109,684 · 170×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
        - **58.7만** "58.7만" — 287,681 · 39×14 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4 · 정렬 RIGHT
      - **비교 체크카드** — 49,705 · 277×18 · 가로 쌓기 간격 8/CENTER
        - **체크카드** "체크카드" — 49,705 · 52×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 12/100% Label/Strong #1A1A1A
        - **track** — 109,710 · 170×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
        - **67.7만** "67.7만" — 287,707 · 39×14 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 12/100% Primary/Normal #00A18E · 정렬 RIGHT
    - **예상 소득공제 · 체크카드가 9만 원 더 많아요** "예상 소득공제 · 체크카드가 9만 원 더 많아요" — 49,739 · 277×14 · 글자 Caption 1/Regular = Noto Sans KR Regular 12/100% Label/Assistive #B4B4B4
    - **divider** — 49,769 · 277×1 · 배경 Line/Normal/Neutral #F1F3F4
    - **Link 결제 비교해 보기** — 49,786 · 277×18 · 가로 쌓기 간격 2 정렬 SPACE_BETWEEN/CENTER
      - **결제 금액 바꿔서 비교해 보기** "결제 금액 바꿔서 비교해 보기" — 49,788 · 144×14 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 12/100% Primary/Normal #00A18E
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 308,786 · 18×18
- 누르면:
  - 추가 · 남은 12월 배너 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**
  - 비교 카드 · 남은 12월 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 07 추가 · 보유 체크카드

![추가 · 보유 체크카드](<07 추가 · 보유 체크카드.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,829 · 375×223 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,837 · 327×97 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 41,854 · 40×63 · 배경 그림 · 모서리 4
    - **Frame** — 97,860 · 203×52 · 세로 쌓기 간격 8
      - **Frame** — 97,860 · 182×26 · 가로 쌓기 간격 8/CENTER
        - **iM A 체크카드** "iM A 체크카드" — 97,860 · 101×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
        - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 206,860 · 73×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
          - 부품 안 글: "보유 중"
      - **후불교통 포함 · 공제율 30%** "후불교통 포함 · 공제율 30%" — 97,894 · 153×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 316,877 · 18×18
  - **앤디 메시지** — 24,942 · 327×102 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
    - **text** — 96,958 · 239×70 · 세로 쌓기 간격 8
      - **더 쓰지 않아도 돼요** "더 쓰지 않아도 돼요" — 96,958 · 239×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **남은 결제를 A체크카드로 하면 공제를 2배 받아요** "남은 결제를 A체크카드로 하면 공제를 2배 받아요" — 96,992 · 239×36 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
- 누르면:
  - Frame → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 08 Frame

![Frame](<08 Frame.png>)

- 0,1052 · 375×60 · 세로 쌓기 여백 24/0/24/0
- 안쪽 구성:
  - **Section Gap** — 0,1076 · 375×12 · 배경 #F3F4F6

### 09 올해 카드 사용금액

![올해 카드 사용금액](<09 올해 카드 사용금액.png>)

- 0,1112 · 375×303 · 세로 쌓기 간격 8 여백 8/24/8/24
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,1120 · 118×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **1,350.5만원** "1,350.5만원" — 24,1151 · 109×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **Frame** — 24,1187 · 1×14
  - **Bar** — 24,1209 · 327×10 · 가로 쌓기 · 배경 #EEF1F3 · 모서리 6
    - **Rectangle** — 24,1209 · 298×10 · 배경 #3B6FE0
    - **Rectangle** — 322,1209 · 7×10 · 배경 #1FC7A8
    - **Rectangle** — 329,1209 · 20×10 · 배경 #F5A524
    - **Rectangle** — 349,1209 · 3×10 · 배경 #8B5CF6
  - **Frame** — 24,1227 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1235 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1241 · 12×12 · 배경 #3B6FE0 · 모서리 2
      - **신용카드** "신용카드" — 44,1235 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **1,233.5만원** "1,233.5만원" — 269,1235 · 82×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1274 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1282 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1288 · 12×12 · 배경 #1FC7A8 · 모서리 2
      - **체크카드** "체크카드" — 44,1282 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **21.5만원** "21.5만원" — 291,1282 · 60×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1321 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1329 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1335 · 12×12 · 배경 #F5A524 · 모서리 2
      - **대중교통** "대중교통" — 44,1329 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **80.5만원** "80.5만원" — 291,1329 · 60×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,1368 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 24,1376 · 76×23 · 가로 쌓기 간격 8/CENTER
      - **Rectangle** — 24,1382 · 12×12 · 배경 #8B5CF6 · 모서리 2
      - **전통시장** "전통시장" — 44,1376 · 56×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
    - **15만원** "15만원" — 305,1376 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 10 추가 · 분류 못한 결제

![추가 · 분류 못한 결제](<10 추가 · 분류 못한 결제.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,1415 · 318×71 · 세로 쌓기 여백 8/24/8/24
- 안쪽 구성:
  - **Frame** — 24,1423 · 270×55 · 가로 쌓기 여백 16/16/16/16/CENTER · 배경 #F5F7F8 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **분류하지 못한 결제 2건 · 15,000원** "분류하지 못한 결제 2건 · 15,000원" — 40,1439 · 222×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 262,1443 · 16×16
- 누르면:
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 분류 못한 결제**

### 11 카드 추가하기

![카드 추가하기](<11 카드 추가하기.png>)

- 0,1486 · 375×71 · 세로 쌓기 여백 16/0/16/0/CENTER
- 안쪽 구성:
  - **Frame** — 92,1502 · 192×39 · 가로 쌓기 간격 8 여백 8/16/8/16/CENTER · 배경 #E6F5F1 · 모서리 4 · 누르면 동작 있음(화면 전환 표)
    - **+ 다른 카드사 카드 더하기** "+ 다른 카드사 카드 더하기" — 108,1510 · 160×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 #0AA088
- 누르면:
  - Frame → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 다른 카드사 카드 더하기**

### 12 Frame

![Frame](<12 Frame.png>)

- 0,1557 · 375×28 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Section Gap** — 0,1565 · 375×12 · 배경 #F3F4F6

### 13 카드 말고도

![카드 말고도](<13 카드 말고도.png>)

- 0,1585 · 375×254 · 세로 쌓기 간격 16 여백 24/24/24/24
- 안쪽 구성:
  - **카드 말고도 공제받을 수 있는 상품이 있어요** "카드 말고도 공제받을 수 있는 상품이 있어요" — 24,1609 · 305×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Row 개인형 IRP** — 24,1651 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1669 · 22×22 · 배경 그림
    - **개인형 IRP** "개인형 IRP" — 71,1668 · 239×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1672 · 16×16
  - **Row 주택청약종합저축** — 24,1724 · 327×57 · 가로 쌓기 간격 8 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 8 · 누르면 동작 있음(화면 전환 표)
    - **icon** — 41,1742 · 22×22 · 배경 그림
    - **주택청약종합저축** "주택청약종합저축" — 71,1741 · 239×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 318,1745 · 16×16
  - **· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요** "· 가입 조건과 소득, 납입액에 따라 공제 여부가 달라져요" — 24,1797 · 298×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
- 누르면:
  - Row 개인형 IRP → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 개인형 IRP 공제**
  - Row 주택청약종합저축 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 주택청약종합저축 공제**

### 14 안내사항

![안내사항](<14 안내사항.png>)

- 0,1839 · 375×55 · 가로 쌓기 간격 8 여백 16/24/16/24/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Icon/Alert** — 부품 `Icon/Alert` · 24,1858 · 18×18
  - **안내사항** "안내사항" — 50,1855 · 275×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 333,1858 · 18×18
- 누르면:
  - 안내사항 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 안내사항**

### 15 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1894 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
