# (보류) C4 결제 내역 · 가정 — 화면 구성

- 노드 `469:619` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Static/White #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [(보류) C4 결제 내역 · 가정.png](<../(보류) C4 결제 내역 · 가정.png>)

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
  - Icon/Search (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
  - Icon/Menu (Navigation/iM Header 안) → 누르기 · 겹쳐 띄우기(시트) (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**

### 03 Title

![Title](<03 Title.png>)

- 0,100 · 375×78 · 세로 쌓기 간격 8 여백 8/24/16/24
- 안쪽 구성:
  - **iM K-패스 카드 · 12월 결제 내역** "iM K-패스 카드 · 12월 결제 내역" — 24,108 · 174×18 · 글자 Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
  - **업종을 확인하지 못한 결제 11,000원** "업종을 확인하지 못한 결제 11,000원" — 24,134 · 305×28 · 글자 Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A

### 04 Tabs

![Tabs](<04 Tabs.png>)

- 0,178 · 375×55 · 가로 쌓기 여백 0/24/0/24 · 테두리 1 Line/Normal/Neutral #F1F3F4
- 안쪽 구성:
  - **Tab 인정** — 24,178 · 109×52 · 세로 쌓기 여백 16/0/16/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **인정 133,000원** "인정 133,000원" — 32,194 · 93×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
  - **Tab 제외** — 133,178 · 109×52 · 세로 쌓기 여백 16/0/16/0/CENTER · 누르면 동작 있음(화면 전환 표)
    - **제외 169,000원** "제외 169,000원" — 141,194 · 93×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
  - **Tab 가정** — 242,178 · 109×54 · 세로 쌓기 여백 16/0/16/0/CENTER · 테두리 1 Label/Strong #1A1A1A
    - **가정 11,000원** "가정 11,000원" — 253,194 · 88×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
- 누르면:
  - Tab 인정 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C4 결제 내역 · 인정**
  - Tab 제외 → 누르기 · 화면 이동 (페이드 0.3초 OUT_CUBIC) → **C4 결제 내역 · 제외**

### 05 List

![List](<05 List.png>)

- 0,233 · 375×210 · 세로 쌓기 간격 24 여백 24/24/40/24
- 안쪽 구성:
  - **Note** — 24,257 · 327×42 · 가로 쌓기 간격 8 여백 12/16/12/16 · 배경 Primary/Tinted #DFF2EC · 모서리 12
    - **업종을 확인하지 못해 실적에 넣었다고 보고 계산했어요** "업종을 확인하지 못해 실적에 넣었다고 보고 계산했어요" — 40,269 · 295×18 · 글자 Noto Sans KR Regular 13/×1.4 Primary/Normal #00A18E
  - **Day 12월 11일** — 24,323 · 327×80 · 세로 쌓기 간격 16
    - **12월 11일** "12월 11일" — 24,323 · 58×18 · 글자 Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
    - **Row 교보문고 대구역점** — 24,357 · 327×46 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
      - **L** — 24,357 · 114×46 · 세로 쌓기 간격 4
        - **교보문고 대구역점** "교보문고 대구역점" — 24,357 · 114×21 · 글자 Noto Sans KR Regular 15/×1.4 Label/Strong #1A1A1A
        - **Sub** — 24,382 · 49×21 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "18:35"
      - **11,000원** "11,000원" — 288,370 · 63×21 · 글자 Noto Sans KR Bold 15/×1.4 Label/Strong #1A1A1A

### 06 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,443 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
