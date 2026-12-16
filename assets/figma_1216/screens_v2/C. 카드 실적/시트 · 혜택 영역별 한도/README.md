# 시트 · 혜택 영역별 한도 — 화면 구성

- 노드 `264:1322` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 혜택 영역별 한도.png](<../시트 · 혜택 영역별 한도.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,386 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,386 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (혜택 영역별 한도)  (틀: Bottom Sheet)

![Frame](<03 Frame (혜택 영역별 한도).png>)

- 24,406 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **혜택 영역별 한도** "혜택 영역별 한도" — 24,406 · 125×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,408 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 이번 달 할인을 영역별로 얼마나 받았는지 보여줘요  (틀: Bottom Sheet)

![이번 달 할인을 영역별로 얼마나 받았는지 보여줘요](<04 이번 달 할인을 영역별로 얼마나 받았는지 보여줘요.png>)

- "이번 달 할인을 영역별로 얼마나 받았는지 보여줘요" — 24,447 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Usage  (틀: Bottom Sheet)

![Usage](<05 Usage.png>)

- 24,486 · 327×142 · 세로 쌓기 간격 24
- 안쪽 구성:
  - **Total** — 24,486 · 327×22 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
    - **이번 달 받은 할인** "이번 달 받은 할인" — 24,486 · 100×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **4,410원** "4,410원" — 293,486 · 58×22 · 글자 Noto Sans KR Bold 16/×1.4 Label/Strong #1A1A1A
  - **Area 대중교통** — 24,532 · 327×36 · 세로 쌓기 간격 8
    - **Top** — 24,532 · 327×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
      - **L** — 24,532 · 89×20 · 가로 쌓기 간격 8
        - **대중교통** "대중교통" — 24,532 · 52×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
        - **10%** "10%" — 84,532 · 29×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
      - **3,895 / 5,000원** "3,895 / 5,000원" — 256,532 · 95×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Track** — 24,560 · 327×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
      - **Fill** — 24,560 · 255×8 · 배경 Status/Cautionary #FFAC0C · 모서리 4
  - **Area 생활업종 7곳 통합** — 24,592 · 327×36 · 세로 쌓기 간격 8
    - **Top** — 24,592 · 327×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
      - **L** — 24,592 · 134×20 · 가로 쌓기 간격 8
        - **생활업종 7곳 통합** "생활업종 7곳 통합" — 24,592 · 105×20 · 글자 Noto Sans KR Bold 14/×1.4 Label/Strong #1A1A1A
        - **5%** "5%" — 137,592 · 21×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Assistive #B4B4B4
      - **515 / 5,000원** "515 / 5,000원" — 268,592 · 83×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E
    - **Track** — 24,620 · 327×8 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 4
      - **Fill** — 24,620 · 34×8 · 배경 Primary/Normal #00A18E · 모서리 4

### 06 배달·이동통신·커피·생활용품·편의점·영화·OTT 7곳이 한도 하나를 같이 써요. 전월 30만 원 이상일 때 영역별 월 5천 원까지예요  (틀: Bottom Sheet)

![배달·이동통신·커피·생활용품·편의점·영화·OTT 7곳이 한도 하나를 같이 써요. 전월 30만 원 이상일 때 영역별 월 5천 원까지예요](<06 배달·이동통신·커피·생활용품·편의점·영화·OTT 7곳이 한도 하나를 같이 써요. 전월 30만 원 이상일 때 영역별 월 5천 원까지예요.png>)

- "배달·이동통신·커피·생활용품·편의점·영화·OTT 7곳이 한도 하나를 같이 써요. 전월 30만 원 이상일 때 영역별 월 5천 원까지예요" — 24,644 · 327×54 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 07 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<07 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
