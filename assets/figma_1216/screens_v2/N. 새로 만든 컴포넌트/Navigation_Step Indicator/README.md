# Navigation/Step Indicator — 화면 구성

- 노드 `224:1065` · 377×333
- 화면 자체: 0,0 · 377×333 · 세로 쌓기 간격 20 여백 24/24/24/24 · 테두리 1 #9966FF · 모서리 16
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [Navigation_Step Indicator.png](<../Navigation_Step Indicator.png>)

## 블록 (위 → 아래)

### 01 Current=1

![Current=1](<01 Current=1.png>)

- 부품 원본 · 25,25 · 327×81 · 가로 쌓기
- 안쪽 구성:
  - **Rectangle** — 79,40 · 218×2 · 배경 Line/Normal/Neutral #F1F3F4
  - **Frame** — 25,25 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 64,25 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 · 그림자 0,4 번짐 10 #009980 30%
      - **1** "1" — 76,32 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **기준금액 전** "기준금액 전" — 48,65 · 63×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **혜택 큰 신용카드** "혜택 큰 신용카드" — 42,91 · 76×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E · 정렬 CENTER
  - **Frame** — 134,25 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 173,25 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 999
      - **2** "2" — 185,32 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
    - **기준금액 넘은 뒤** "기준금액 넘은 뒤" — 144,65 · 90×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **공제율 높은 체크카드** "공제율 높은 체크카드" — 140,91 · 97×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
  - **Frame** — 243,25 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 282,25 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 999
      - **3** "3" — 294,32 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
    - **한도에 닿으면** "한도에 닿으면" — 260,65 · 75×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **다시 신용카드** "다시 신용카드" — 266,91 · 64×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER

### 02 Current=2

![Current=2](<02 Current=2.png>)

- 부품 원본 · 25,126 · 327×81 · 가로 쌓기
- 안쪽 구성:
  - **Rectangle** — 79,141 · 218×2 · 배경 Line/Normal/Neutral #F1F3F4
  - **Rectangle** — 79,141 · 109×2 · 배경 Primary/Normal #00A18E
  - **Frame** — 25,126 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 64,126 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Subtle #E8F5F1 · 모서리 999
      - **Icon/Check** — 부품 `Icon/Check` · 72,134 · 16×16
    - **기준금액 전** "기준금액 전" — 48,166 · 63×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **혜택 큰 신용카드** "혜택 큰 신용카드" — 42,192 · 76×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
  - **Frame** — 134,126 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 173,126 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 · 그림자 0,4 번짐 10 #009980 30%
      - **2** "2" — 185,133 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **기준금액 넘은 뒤** "기준금액 넘은 뒤" — 144,166 · 90×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **공제율 높은 체크카드** "공제율 높은 체크카드" — 140,192 · 97×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E · 정렬 CENTER
  - **Frame** — 243,126 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 282,126 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 999
      - **3** "3" — 294,133 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Assistive #B4B4B4
    - **한도에 닿으면** "한도에 닿으면" — 260,166 · 75×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **다시 신용카드** "다시 신용카드" — 266,192 · 64×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER

### 03 Current=3

![Current=3](<03 Current=3.png>)

- 부품 원본 · 25,227 · 327×81 · 가로 쌓기
- 안쪽 구성:
  - **Rectangle** — 79,242 · 218×2 · 배경 Line/Normal/Neutral #F1F3F4
  - **Rectangle** — 79,242 · 218×2 · 배경 Primary/Normal #00A18E
  - **Frame** — 25,227 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 64,227 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Subtle #E8F5F1 · 모서리 999
      - **Icon/Check** — 부품 `Icon/Check` · 72,235 · 16×16
    - **기준금액 전** "기준금액 전" — 48,267 · 63×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **혜택 큰 신용카드** "혜택 큰 신용카드" — 42,293 · 76×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
  - **Frame** — 134,227 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 173,227 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Subtle #E8F5F1 · 모서리 999
      - **Icon/Check** — 부품 `Icon/Check` · 181,235 · 16×16
    - **기준금액 넘은 뒤** "기준금액 넘은 뒤" — 144,267 · 90×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
    - **공제율 높은 체크카드** "공제율 높은 체크카드" — 140,293 · 97×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Label/Assistive #B4B4B4 · 정렬 CENTER
  - **Frame** — 243,227 · 109×81 · 세로 쌓기 간격 8/CENTER
    - **Dot** — 282,227 · 32×32 · 가로 쌓기 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 · 그림자 0,4 번짐 10 #009980 30%
      - **3** "3" — 294,234 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **한도에 닿으면** "한도에 닿으면" — 260,267 · 75×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A · 정렬 CENTER
    - **다시 신용카드** "다시 신용카드" — 266,293 · 64×15 · 글자 Caption 2/Bold = Noto Sans KR Bold 11/×1.4 Primary/Normal #00A18E · 정렬 CENTER
