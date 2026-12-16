# 상황 · 연말정산 · iM 카드 없음 — 동의 — 화면 구성

- 노드 `422:2869` · 375×824 (세로 824 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×824 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [상황 · 연말정산 · iM 카드 없음 — 동의.png](<../상황 · 연말정산 · iM 카드 없음 — 동의.png>)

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
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **H0 iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (이소비)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (이소비)**

### 03 Frame (연말정산)  (틀: Content)

![Frame](<03 Frame (연말정산).png>)

- 0,100 · 375×110 · 세로 쌓기 여백 8/0/8/0
- 안쪽 구성:
  - **Content/Analysis Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,108 · 375×94 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "연말정산" · "에 필요한" · "정보를 불러올게요" · "동의한 정보만 계산에 써요"

### 04 Frame (전체 동의)  (틀: Content)

![Frame](<04 Frame (전체 동의).png>)

- 0,210 · 375×272 · 세로 쌓기 간격 8 여백 16/24/16/24
- 안쪽 구성:
  - **All Agree** — 24,226 · 327×58 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
    - **Icon/Check** — 부품 `Icon/Check` · 40,244 · 22×22
    - **전체 동의** "전체 동의" — 78,242 · 67×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
  - **Consent Row** — 24,292 · 327×83 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **Checkbox** — 41,323 · 22×22 · 가로 쌓기 · 테두리 1.5 Line/Normal/Neutral #F1F3F4 · 모서리 6
    - **Frame** — 79,309 · 219×49 · 세로 쌓기 간격 8
      - **Frame** — 79,309 · 142×23 · 가로 쌓기 간격 8
        - **[필수]** "[필수]" — 79,309 · 39×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Primary/Normal #00A18E
        - **국세청(홈택스)** "국세청(홈택스)" — 126,309 · 95×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **작년 총급여 · 올해 현금영수증 사용** "작년 총급여 · 올해 현금영수증 사용액" — 79,340 · 219×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,324 · 20×20 · 누르면 동작 있음(화면 전환 표)
  - **Consent Row** — 24,383 · 327×83 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
    - **Checkbox** — 41,414 · 22×22 · 가로 쌓기 · 테두리 1.5 Line/Normal/Neutral #F1F3F4 · 모서리 6
    - **Frame** — 79,400 · 219×49 · 세로 쌓기 간격 8
      - **Frame** — 79,400 · 116×23 · 가로 쌓기 간격 8
        - **[선택]** "[선택]" — 79,400 · 39×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Alternative #9E9E9E
        - **행정안전부** "행정안전부" — 126,400 · 69×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 Label/Strong #1A1A1A
      - **주민등록표 — 부양가족 카드 사용분 ** "주민등록표 — 부양가족 카드 사용분 합산" — 79,431 · 219×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 314,415 · 20×20 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Icon/Chevron Right → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 동의 내용 · 국세청**
  - Icon/Chevron Right → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 동의 내용 · 행정안전부**

### 05 Frame (카드 사용액은 마이데이터로 불러와)  (틀: Content)

![Frame](<05 Frame (카드 사용액은 마이데이터로 불러와).png>)

- 0,482 · 375×68 · 세로 쌓기 여백 8/24/24/24
- 안쪽 구성:
  - **Frame** — 24,490 · 327×36 · 가로 쌓기 간격 8
    - **Icon/Info** — 부품 `Icon/Info` · 24,490 · 16×16
    - **카드 사용액은 마이데이터로 불러와요.** "카드 사용액은 마이데이터로 불러와요. 선택 항목은 동의하지 않아도 계산할 수 있어요." — 48,490 · 303×36 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 Spacer

![Spacer](<06 Spacer.png>)

- 0,550 · 375×152 · 배경 Background/Normal/Normal #FFFFFF

### 07 Button/Bottom CTA

![Button/Bottom CTA](<07 Button_Bottom CTA.png>)

- 부품 `Button/Bottom CTA` · 0,702 · 375×88 · 가로 쌓기 간격 8 여백 24/24/8/24/CENTER · 배경 그라데이션 #FFFFFF 0%→#FFFFFF→#FFFFFF
- 부품 안 글: "직접 입력" · "동의하고 불러오기"
- 누르면:
  - Secondary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B1-2 직접 입력**
  - Primary Button (Button/Bottom CTA 안) → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **상황 · 연말정산 · iM 카드 없음 — AI 분석**

### 08 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,790 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
