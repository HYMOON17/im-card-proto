# X4 카드 이용내역 조회 — 화면 구성

- 노드 `472:842` · 375×969 (세로 969 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×969 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [X4 카드 이용내역 조회.png](<../X4 카드 이용내역 조회.png>)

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

### 03 카드 이용내역 조회  (틀: Content)

![카드 이용내역 조회](<03 카드 이용내역 조회.png>)

- "카드 이용내역 조회" — 24,108 · 172×31 · 글자 Noto Sans KR Bold 22/×1.4 Label/Strong #1A1A1A

### 04 Select 카드  (틀: Content)

![Select 카드](<04 Select 카드.png>)

- 24,163 · 327×55 · 가로 쌓기 간격 8 여백 16/16/16/16 정렬 SPACE_BETWEEN · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
- 안쪽 구성:
  - **iM K-패스 카드 (1234)** "iM K-패스 카드 (1234)" — 41,180 · 145×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **⌄** "⌄" — 326,180 · 8×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Assistive #B4B4B4

### 05 Group 조회 기간  (틀: Content)

![Group 조회 기간](<05 Group 조회 기간.png>)

- 24,242 · 327×76 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **조회 기간** "조회 기간" — 24,242 · 55×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
  - **Seg** — 24,270 · 327×48 · 가로 쌓기 여백 4/4/4/4 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
    - **Seg 1주일** — 28,274 · 64×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **1주일** "1주일" — 44,285 · 32×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Seg 1개월** — 92,274 · 64×40 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 모서리 8
      - **1개월** "1개월" — 108,285 · 32×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **Seg 3개월** — 156,274 · 64×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **3개월** "3개월" — 172,285 · 32×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Seg 6개월** — 219,274 · 64×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **6개월** "6개월" — 235,285 · 32×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Seg 직접 선택** — 283,274 · 64×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **직접 선택** "직접 선택" — 290,285 · 51×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 06 Group 이용 구분  (틀: Content)

![Group 이용 구분](<06 Group 이용 구분.png>)

- 24,342 · 327×76 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **이용 구분** "이용 구분" — 24,342 · 55×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
  - **Seg** — 24,370 · 327×48 · 가로 쌓기 여백 4/4/4/4 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
    - **Seg 전체** — 28,374 · 80×40 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Static/White #FFFFFF · 모서리 8
      - **전체** "전체" — 56,385 · 24×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
    - **Seg 일시불** — 108,374 · 80×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **일시불** "일시불" — 130,385 · 36×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Seg 할부** — 188,374 · 80×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **할부** "할부" — 215,385 · 24×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **Seg 현금서비스** — 267,374 · 80×40 · 가로 쌓기 정렬 CENTER/CENTER · 모서리 8
      - **현금서비스** "현금서비스" — 277,385 · 60×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 07 Button 조회  (틀: Content)

![Button 조회](<07 Button 조회.png>)

- 24,442 · 327×52 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12
- 안쪽 구성:
  - **조회하기** "조회하기" — 158,457 · 59×22 · 글자 Noto Sans KR Bold 16/×1.4 Static/White #FFFFFF

### 08 Sum  (틀: Content)

![Sum](<08 Sum.png>)

- 24,518 · 327×21 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
- 안쪽 구성:
  - **2026.11.16 ~ 2026.12.15 · 12건** "2026.11.16 ~ 2026.12.15 · 12건" — 24,518 · 183×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **302,000원** "302,000원" — 279,518 · 72×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 09 List  (틀: Content)

![List](<09 List.png>)

- 24,563 · 327×274 · 세로 쌓기 간격 16
- 안쪽 구성:
  - **Row 쿠팡이츠** — 24,563 · 327×42 · 가로 쌓기 간격 16/CENTER
    - **12.14** "12.14" — 24,575 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **L** — 73,563 · 199×42 · 세로 쌓기 간격 4
      - **쿠팡이츠** "쿠팡이츠" — 73,563 · 56×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **일시불 · 승인** "일시불 · 승인" — 73,588 · 68×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
    - **22,400원** "22,400원" — 288,574 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row 모바일상품권 선물하기** — 24,621 · 327×42 · 가로 쌓기 간격 16/CENTER
    - **12.13** "12.13" — 24,633 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **L** — 73,621 · 190×42 · 세로 쌓기 간격 4
      - **모바일상품권 선물하기** "모바일상품권 선물하기" — 73,621 · 142×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **일시불 · 승인** "일시불 · 승인" — 73,646 · 68×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
    - **100,000원** "100,000원" — 279,632 · 72×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row SKT 통신요금** — 24,679 · 327×42 · 가로 쌓기 간격 16/CENTER
    - **12.12** "12.12" — 24,691 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **L** — 73,679 · 199×42 · 세로 쌓기 간격 4
      - **SKT 통신요금** "SKT 통신요금" — 73,679 · 86×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **자동납부 · 승인** "자동납부 · 승인" — 73,704 · 79×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
    - **55,000원** "55,000원" — 288,690 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row 스타벅스 동성로점** — 24,737 · 327×42 · 가로 쌓기 간격 16/CENTER
    - **12.12** "12.12" — 24,749 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **L** — 73,737 · 207×42 · 세로 쌓기 간격 4
      - **스타벅스 동성로점** "스타벅스 동성로점" — 73,737 · 114×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **일시불 · 승인** "일시불 · 승인" — 73,762 · 68×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
    - **6,100원** "6,100원" — 296,748 · 55×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A
  - **Row 대성에너지 도시가스** — 24,795 · 327×42 · 가로 쌓기 간격 16/CENTER
    - **12.10** "12.10" — 24,807 · 33×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
    - **L** — 73,795 · 199×42 · 세로 쌓기 간격 4
      - **대성에너지 도시가스** "대성에너지 도시가스" — 73,795 · 128×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
      - **자동납부 · 승인** "자동납부 · 승인" — 73,820 · 79×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
    - **34,000원** "34,000원" — 288,806 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 10 승인 기준 내역이에요. 청구 금액은 이용대금명세서에서 확인하세요  (틀: Content)

![승인 기준 내역이에요. 청구 금액은 이용대금명세서에서 확인하세요](<10 승인 기준 내역이에요. 청구 금액은 이용대금명세서에서 확인하세요.png>)

- "승인 기준 내역이에요. 청구 금액은 이용대금명세서에서 확인하세요" — 24,861 · 327×34 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4

### 11 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,935 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
