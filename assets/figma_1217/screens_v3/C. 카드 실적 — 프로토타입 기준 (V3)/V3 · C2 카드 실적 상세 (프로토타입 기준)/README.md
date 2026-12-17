# V3 · C2 카드 실적 상세 (프로토타입 기준) — 화면 구성

- 노드 `663:272` · 375×1018 (세로 1018 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1018 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [V3 · C2 카드 실적 상세 (프로토타입 기준).png](<../V3 · C2 카드 실적 상세 (프로토타입 기준).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Sub` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chatbot (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (아래에서 올라옴 0.3초 GENTLE_SPRING) → **시트 · 기존 화면**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X6 검색 (김실적)**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **X5 전체메뉴 (김실적)**

### 03 카드 행  (틀: Content)

![카드 행](<03 카드 행.png>)

- 0,100 · 375×87 · 가로 쌓기 간격 12 여백 16/24/8/24/CENTER
- 안쪽 구성:
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=K-Pass, Size=M` · 24,116 · 40×63 · 배경 그림 · 모서리 3 · 그림자 0,1.6 번짐 3.9 #1A264D 18%
  - **카드 이름** — 76,135 · 178×26 · 가로 쌓기 간격 4/CENTER
    - **iM K-패스 카드** "iM K-패스 카드" — 76,135 · 107×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
    - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 187,139 · 18×18
  - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Short` · 266,135 · 85×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "부족 예상"

### 04 요약 · 중요도 순  (틀: Content)

![요약 · 중요도 순](<04 요약 · 중요도 순.png>)

- 0,187 · 375×400 · 세로 쌓기 여백 16/24/24/24
- 안쪽 구성:
  - **12월 인정 실적 + ⓘ** — 24,203 · 117×23 · 가로 쌓기 간격 6/CENTER
    - **12월 인정 실적** "12월 인정 실적" — 24,203 · 93×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Icon/Info** — 부품 `Icon/Info` · 123,206 · 18×18
  - **133,000원** "133,000원" — 24,226 · 95×28 · 글자 Display 1/Bold = Pretendard Bold 28/×1.4 자간 -1% Label/Strong #1A1A1A
  - **gap** — 24,254 · 10×2
  - **목표 30만 원까지 167,000원 남았어요** "목표 30만 원까지 167,000원 남았어요" — 24,256 · 272×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 #9E9E9E
  - **gap** — 24,282 · 10×16
  - **실적 바** — 24,298 · 327×12 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 6
    - **월말 예상** — 24,298 · 300×12 · 배경 #FF9400 30%
    - **인정** — 24,298 · 145×12 · 배경 #FF9400
  - **gap** — 24,310 · 10×8
  - **바 라벨** — 24,318 · 327×18 · 가로 쌓기
    - **지금** — 24,318 · 257×18 · 세로 쌓기 간격 8
      - **지금 13.3만 원** "지금 13.3만 원" — 24,318 · 81×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 #9E9E9E
    - **목표** — 281,318 · 70×18 · 세로 쌓기 간격 8/MAX
      - **목표 30만 원** "목표 30만 원" — 281,318 · 70×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 #9E9E9E
  - **gap** — 24,336 · 10×16
  - **채우면 다음 달 6,402원 할인** "채우면 다음 달 6,402원 할인" — 24,352 · 179×21 · 글자 Noto Sans KR Bold 15/×1.4 #12A58A
  - **gap** — 24,373 · 10×6
  - **legend** — 24,379 · 266×18 · 가로 쌓기 간격 8/CENTER
    - **평소처럼 쓰면 월말 27.5만 원 · 2.5만 원 모자라요** "평소처럼 쓰면 월말 27.5만 원 · 2.5만 원 모자라요" — 24,379 · 266×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 #FF9400
  - **gap** — 24,397 · 10×28
  - **이번 달 이용액** — 24,425 · 327×138 · 세로 쌓기 여백 20/24/20/24 · 배경 #FFFFFF · 테두리 1 #E5E8EB · 모서리 16
    - **head** — 49,446 · 277×26 · 세로 쌓기 간격 2
      - **302,000원** "302,000원" — 49,446 · 82×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
      - **이번 달 이용액** "이번 달 이용액" — 49,474 · 195×1 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
    - **gap** — 49,472 · 10×20
    - **인정 행** — 49,492 · 277×18 · 가로 쌓기 간격 8/CENTER
      - **legend** — 49,492 · 206×18 · 가로 쌓기 간격 8/CENTER
        - **실적으로 인정** "실적으로 인정" — 65,492 · 75×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
        - (선·도형 1개)
      - **133,000원** "133,000원" — 263,492 · 63×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 Label/Strong #1A1A1A
    - **gap** — 49,510 · 10×14
    - **빠짐 행** — 49,524 · 277×18 · 가로 쌓기 간격 8/CENTER
      - **legend** — 49,524 · 182×18 · 가로 쌓기 간격 8/CENTER
        - **실적에서 빠짐** "실적에서 빠짐" — 65,524 · 75×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
        - (선·도형 1개)
      - **169,000원** "169,000원" — 239,524 · 63×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 310,525 · 16×16

### 05 앤디 메시지  (틀: Content)

![앤디 메시지](<05 앤디 메시지.png>)

- 24,587 · 327×84 · 가로 쌓기 간격 10 여백 16/8/16/14/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
- 안쪽 구성:
  - **text** — 88,603 · 231×52 · 세로 쌓기 간격 8
    - **K-패스로 결제하면 돼요** "K-패스로 결제하면 돼요" — 88,603 · 231×26 · 글자 Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **남은 결제 3만 원만 바꾸면 이번 달 채워요** "남은 결제 3만 원만 바꾸면 이번 달 채워요" — 88,637 · 231×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 329,622 · 14×14
  - (선·도형 1개)

### 06 추가 · 혜택 영역별 한도  (틀: Content)

![추가 · 혜택 영역별 한도](<06 추가 · 혜택 영역별 한도.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,671 · 375×91 · 가로 쌓기 여백 24/24/12/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,692 · 327×62 · 가로 쌓기 여백 18/20/18/20/CENTER · 배경 #EEF1F2 · 모서리 16
    - **Title** "혜택 영역별 한도" — 44,710 · 269×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Normal #222222
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 313,714 · 18×18

### 07 추가 · 결제 내역  (틀: Content)

![추가 · 결제 내역](<07 추가 · 결제 내역.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,762 · 375×91 · 가로 쌓기 여백 12/24/12/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,778 · 327×59 · 가로 쌓기 여백 18/20/18/20/CENTER · 배경 #EEF1F2 · 모서리 16
    - **12월 결제 내역 보기** "12월 결제 내역 보기" — 44,796 · 269×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 #1A1A1F
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 313,799 · 18×18

### 08 추가 · 카드 추천 연결  (틀: Content)

![추가 · 카드 추천 연결](<08 추가 · 카드 추천 연결.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,853 · 375×91 · 가로 쌓기 여백 12/24/12/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,869 · 327×59 · 가로 쌓기 여백 18/20/18/20/CENTER · 배경 #EEF1F2 · 모서리 16
    - **내 소비에 더 맞는 카드 보기** "내 소비에 더 맞는 카드 보기" — 44,887 · 269×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 #1A1A1F
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 313,890 · 18×18

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,984 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
