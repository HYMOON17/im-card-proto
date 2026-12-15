# B3-s 연말정산 · 기준금액 넘은 뒤 (심플) — 화면 구성

- 노드 `375:1468` · 375×812
- 화면 자체: 0,0 · 375×812 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [B3-s 연말정산 · 기준금액 넘은 뒤 (심플).png](<../B3-s 연말정산 · 기준금액 넘은 뒤 (심플).png>)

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

### 03 Top  (틀: Content)

![Top](<03 Top.png>)

- 0,100 · 375×131 · 세로 쌓기 간격 8 여백 8/24/24/24
- 안쪽 구성:
  - **연말정산 미리보기 · 12월 15일 기준** "연말정산 미리보기 · 12월 15일 기준" — 24,108 · 225×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Assistive #B4B4B4
  - **남은 12월은 체크카드가 유리해요** "남은 12월은 / 체크카드가 유리해요" — 24,139 · 205×68 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A

### 04 내 연말정산 단계  (틀: Content › Body)

![내 연말정산 단계](<04 내 연말정산 단계.png>)

- 24,231 · 327×221 · 세로 쌓기 간격 16 여백 20/20/20/20 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **head** — 44,251 · 287×26 · 가로 쌓기 간격 8/CENTER
    - **내 연말정산 단계** "내 연말정산 단계" — 44,255 · 139×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **pill** — 191,251 · 140×26 · 가로 쌓기 여백 4/10/4/10/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 99
      - **2단계 · 기준금액 넘음** "2단계 · 기준금액 넘음" — 201,255 · 120×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Primary/Normal #00A18E
  - **bar** — 44,293 · 287×8 · 가로 쌓기 간격 4/CENTER
    - **seg 1** — 44,293 · 93×8 · 배경 Primary/Normal #00A18E · 모서리 4 · 투명도 35%
    - **seg 2** — 141,293 · 93×8 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 4
      - **fill** — 141,293 · 11×8 · 배경 Primary/Normal #00A18E · 모서리 4
    - **seg 3** — 238,293 · 93×8 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 4
  - **labels** — 44,317 · 287×15 · 가로 쌓기 간격 4/CENTER
    - **기준금액 전** "기준금액 전" — 44,317 · 93×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
    - **기준금액 넘은 뒤** "기준금액 넘은 뒤" — 141,317 · 93×15 · 글자 Caption 2/Regular = Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E · 정렬 CENTER
    - **한도 300만 원** "한도 300만 원" — 238,317 · 93×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4 · 정렬 RIGHT
  - **metric** — 44,348 · 287×45 · 세로 쌓기 간격 2
    - **지금까지 예상 소득공제** "지금까지 예상 소득공제" — 44,348 · 126×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **49.7만 원** "49.7만 원" — 44,368 · 75×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **체크카드는 30%, 신용카드는 15% 공제돼요** "체크카드는 30%, 신용카드는 15% 공제돼요" — 44,409 · 287×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 체크카드 제안  (틀: Content › Body)

![체크카드 제안](<05 체크카드 제안.png>)

- 24,464 · 327×103 · 가로 쌓기 간격 14 여백 20/20/20/20/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 20 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Card/Card Photo** — 부품 `Card/Card Photo · Card=A Check, Size=S` · 44,484 · 40×63 · 배경 그림 · 모서리 4
  - **text** — 98,484 · 199×63 · 세로 쌓기 간격 2
    - **갖고 있는 iM A 체크카드로 바꾸면** "갖고 있는 iM A 체크카드로 바꾸면" — 98,484 · 181×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **세금 약 9,000원 더 아껴요** "세금 약 9,000원 더 아껴요" — 98,504 · 187×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
    - **남은 12월 60만 원 결제 기준** "남은 12월 60만 원 결제 기준" — 98,532 · 128×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
  - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 311,506 · 20×20
- 누르면:
  - 체크카드 제안 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 06 Row 올해 카드 사용금액  (틀: Content › Body)

![Row 올해 카드 사용금액](<06 Row 올해 카드 사용금액.png>)

- 24,579 · 327×54 · 가로 쌓기 간격 8 여백 14/0/14/0/CENTER · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **올해 카드 사용금액** "올해 카드 사용금액" — 24,593 · 194×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
  - **1,350.5만 원** "1,350.5만 원" — 226,593 · 97×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
  - **Icon/Chevron Right** — 부품 `Icon/Chevron Right` · 331,596 · 20×20
- 누르면:
  - Row 올해 카드 사용금액 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B3 연말정산 · 기준금액 넘은 뒤**

### 07 flex  (틀: Content)

![flex](<07 flex.png>)

- 0,633 · 10×67

### 08 CTA  (틀: Content)

![CTA](<08 CTA.png>)

- 0,700 · 375×78 · 세로 쌓기 여백 12/24/8/24
- 안쪽 구성:
  - **Button 결제 비교해 보기** — 24,712 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 14 · 누르면 동작 있음(화면 전환 표)
    - **결제 비교해 보기** "결제 비교해 보기" — 129,728 · 118×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 결제 비교해 보기 → 누르기 · 화면 이동 (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC) → **B4 남은 12월 결제**

### 09 Element/HomeIndicator

- 부품 `Element/HomeIndicator` · 0,778 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
