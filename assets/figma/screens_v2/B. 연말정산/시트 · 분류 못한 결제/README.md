# 시트 · 분류 못한 결제 — 화면 구성

- 노드 `264:1253` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 분류 못한 결제.png](<../시트 · 분류 못한 결제.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,354 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,354 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (분류하지 못한 결제 2건)  (틀: Bottom Sheet)

![Frame](<03 Frame (분류하지 못한 결제 2건).png>)

- 24,374 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **분류하지 못한 결제 2건** "분류하지 못한 결제 2건" — 24,374 · 172×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,376 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 결제수단을 골라 주시면 공제 계산에 넣을게요  (틀: Bottom Sheet)

![결제수단을 골라 주시면 공제 계산에 넣을게요](<04 결제수단을 골라 주시면 공제 계산에 넣을게요.png>)

- "결제수단을 골라 주시면 공제 계산에 넣을게요" — 24,415 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (간편결제)  (틀: Bottom Sheet)

![Frame](<05 Frame (간편결제).png>)

- 24,454 · 327×115 · 세로 쌓기 간격 10 여백 14/16/14/16 · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
- 안쪽 구성:
  - **Frame** — 41,469 · 293×43 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 41,469 · 56×43 · 세로 쌓기 간격 2
      - **간편결제** "간편결제" — 41,469 · 56×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **12월 3일** "12월 3일" — 41,494 · 49×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **10,000원** "10,000원" — 271,479 · 63×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 41,522 · 160×32 · 가로 쌓기 간격 8
    - **Chip 신용카드** — 41,522 · 76×32 · 가로 쌓기 여백 7/14/7/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
      - **신용카드** "신용카드" — 55,529 · 48×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575
    - **Chip 체크카드** — 125,522 · 76×32 · 가로 쌓기 여백 7/14/7/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
      - **체크카드** "체크카드" — 139,529 · 48×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575

### 06 Frame (온라인 결제)  (틀: Bottom Sheet)

![Frame](<06 Frame (온라인 결제).png>)

- 24,585 · 327×115 · 세로 쌓기 간격 10 여백 14/16/14/16 · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 12
- 안쪽 구성:
  - **Frame** — 41,600 · 293×43 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **Frame** — 41,600 · 73×43 · 세로 쌓기 간격 2
      - **온라인 결제** "온라인 결제" — 41,600 · 73×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
      - **12월 9일** "12월 9일" — 41,625 · 49×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - **5,000원** "5,000원" — 279,610 · 55×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 41,653 · 160×32 · 가로 쌓기 간격 8
    - **Chip 신용카드** — 41,653 · 76×32 · 가로 쌓기 여백 7/14/7/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
      - **신용카드** "신용카드" — 55,660 · 48×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575
    - **Chip 체크카드** — 125,653 · 76×32 · 가로 쌓기 여백 7/14/7/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 16
      - **체크카드** "체크카드" — 139,660 · 48×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Neutral #757575

### 07 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<07 Frame (닫기).png>)

- 24,716 · 327×56 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,716 · 327×56 · 가로 쌓기 여백 15/0/15/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,731 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
