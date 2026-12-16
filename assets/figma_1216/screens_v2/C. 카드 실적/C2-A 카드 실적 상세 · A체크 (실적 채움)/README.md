# C2-A 카드 실적 상세 · A체크 (실적 채움) — 화면 구성

- 노드 `446:2601` · 375×1037 (세로 1037 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1037 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [C2-A 카드 실적 상세 · A체크 (실적 채움).png](<../C2-A 카드 실적 상세 · A체크 (실적 채움).png>)

## 블록 (위 → 아래)

### 01 Element/StatusBar

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Navigation/iM Header

![Navigation/iM Header](<02 Navigation_iM Header.png>)

- 부품 `Navigation/iM Header · Type=Product` · 0,44 · 375×56 · 가로 쌓기 여백 0/24/0/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "iM A 체크카드"
- 누르면:
  - Icon/Arrow Left (Navigation/iM Header 안) → 누르기 · 뒤로 → **(이전 화면)**
  - Icon/Chevron Down (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 카드 선택**
  - Icon/Home (Navigation/iM Header 안) → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **P1 홈 · iM뱅크 홈**
  - Icon/Heart (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Frame (충족)  (틀: Content)

![Frame](<03 Frame (충족).png>)

- 0,100 · 375×260 · 세로 쌓기 간격 8 여백 24/24/8/24/CENTER
- 안쪽 구성:
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=M` · 126,124 · 123×194 · 배경 그림 · 모서리 7 · 그림자 0,5 번짐 12 #1A264D 18%
  - **Badge/Content Badge** — 부품 `Badge/Content Badge · Status=Met` · 159,326 · 58×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
    - 부품 안 글: "충족"

### 04 앤디 메시지  (틀: Content)

![앤디 메시지](<04 앤디 메시지.png>)

- 24,731 · 327×84 · 가로 쌓기 간격 16 여백 16/16/16/16/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16
- 안쪽 구성:
  - **text** — 96,747 · 239×52 · 세로 쌓기 간격 8
    - **이번 달 실적은 다 채웠어요** "이번 달 실적은 다 채웠어요" — 96,747 · 239×26 · 글자 Body 1/Normal/Bold = Pretendard Bold 17/×1.5 Label/Strong #1A1A1A
    - **남은 결제는 다른 카드 실적에 써도 돼요** "남은 결제는 다른 카드 실적에 써도 돼요" — 96,781 · 239×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
  - (선·도형 1개)

### 05 Element/Divider  (틀: Content)

![Element/Divider](<05 Element_Divider.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,825 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 06 List/Cell  (틀: Content)

![List/Cell](<06 List_Cell.png>)

- 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,845 · 375×67 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "혜택 영역별 한도"

### 07 추가 · 결제 전 카드 비교  (틀: Content)

![추가 · 결제 전 카드 비교](<07 추가 · 결제 전 카드 비교.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,912 · 375×91 · 가로 쌓기 여백 16/24/16/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,930 · 327×55 · 가로 쌓기 여백 16/16/16/16/CENTER · 배경 #F5F7F7 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **결제 전 카드 비교해 보기** "결제 전 카드 비교해 보기" — 40,946 · 277×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 #1A1A1F
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 317,949 · 18×18
- 누르면:
  - Link Row → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C3 결제 전 카드 비교 (가정값 결과 먼저)**

### 08 추가 · 카드 추천 연결  (틀: Content)

![추가 · 카드 추천 연결](<08 추가 · 카드 추천 연결.png>)

- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록
- 0,912 · 375×91 · 가로 쌓기 여백 16/24/16/24/CENTER
- 안쪽 구성:
  - **Link Row** — 24,930 · 327×55 · 가로 쌓기 여백 16/16/16/16/CENTER · 배경 #F5F7F7 · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **내 소비에 더 맞는 카드 보기** "내 소비에 더 맞는 카드 보기" — 40,946 · 277×23 · 글자 Body 2/Normal/Bold = Pretendard Bold 15/×1.5 #1A1A1F
    - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 317,949 · 18×18
- 누르면:
  - Link Row → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **A2-C 맞는 카드 · 기준금액 전 (신용카드 먼저)**

### 09 요약 · 중요도 순  (틀: Content)

![요약 · 중요도 순](<09 요약 · 중요도 순.png>)

- 0,354 · 375×361 · 세로 쌓기 여백 8/24/24/24
- 안쪽 구성:
  - **12월 인정 실적** "12월 인정 실적" — 24,362 · 93×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
  - **387,400원** "387,400원" — 24,385 · 132×38 · 글자 Display 1/Bold = Noto Sans KR Bold 28/×1.4 자간 -1% Label/Strong #1A1A1A
  - **gap** — 24,423 · 10×2
  - **목표 30만 원을 채웠어요** "목표 30만 원을 채웠어요" — 24,425 · 172×26 · 글자 Body 1/Normal/Regular = Pretendard Regular 17/×1.5 Label/Strong #1A1A1A
  - **gap** — 24,451 · 10×16
  - **실적 바** — 24,467 · 327×12 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 6
    - **인정** — 24,467 · 327×12 · 배경 Primary/Normal #00A18E
  - **gap** — 24,479 · 10×8
  - **바 라벨** — 24,487 · 327×44 · 가로 쌓기
    - **지금** — 24,487 · 168×18 · 세로 쌓기 간격 8
      - **지금 38.7만 원** "지금 38.7만 원" — 24,487 · 81×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **목표** — 192,487 · 159×44 · 세로 쌓기 간격 8/MAX
      - **목표 30만 원** "목표 30만 원" — 281,487 · 70×18 · 글자 Caption 1/Bold = Pretendard Bold 13/×1.4 Label/Strong #1A1A1A
      - **다음 달 혜택을 받을 수 있어요** "다음 달 혜택을 받을 수 있어요" — 192,513 · 159×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
  - **gap** — 24,531 · 10×28
  - **이번 달 이용액** — 24,559 · 327×132 · 세로 쌓기 여백 16/24/16/24 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
    - **head** — 48,575 · 279×26 · 가로 쌓기/CENTER
      - **이번 달 이용액** "이번 달 이용액" — 48,577 · 197×23 · 글자 Body 2/Normal/Regular = Pretendard Regular 15/×1.5 Label/Alternative #9E9E9E
      - **405,400원** "405,400원" — 245,575 · 82×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **gap** — 48,601 · 10×12
    - **이용액 바** — 48,613 · 287×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
      - **인정** — 48,613 · 273×8 · 배경 Primary/Normal #00A18E
      - **빠짐** — 323,613 · 12×8 · 배경 #D1D6DB
    - **gap** — 48,621 · 10×12
    - **인정 행** — 48,633 · 279×18 · 가로 쌓기 간격 8/CENTER
      - **legend** — 48,633 · 208×18 · 가로 쌓기 간격 8/CENTER
        - **실적으로 인정** "실적으로 인정" — 64,633 · 75×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
        - (선·도형 1개)
      - **387,400원** "387,400원" — 264,633 · 63×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **gap** — 48,651 · 10×6
    - **빠짐 행** — 48,657 · 279×18 · 가로 쌓기 간격 8/CENTER · 누르면 동작 있음(화면 전환 표)
      - **legend** — 48,657 · 192×18 · 가로 쌓기 간격 8/CENTER
        - **실적에서 빠짐** "실적에서 빠짐" — 64,657 · 75×18 · 글자 Caption 1/Regular = Pretendard Regular 13/×1.4 Label/Alternative #9E9E9E
        - (선·도형 1개)
      - **18,000원** "18,000원" — 248,657 · 55×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
      - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 327,658 · 16×16
- 누르면:
  - 빠짐 행 → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 실적에서 빠진 결제 · A체크**

### 10 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,1003 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
