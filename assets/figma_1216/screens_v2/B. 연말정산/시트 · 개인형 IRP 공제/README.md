# 시트 · 개인형 IRP 공제 — 화면 구성

- 노드 `430:1467` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 개인형 IRP 공제.png](<../시트 · 개인형 IRP 공제.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Frame  (틀: Bottom Sheet)

![Frame](<02 Frame.png>)

- 24,415 · 327×4 · 가로 쌓기 정렬 CENTER
- 안쪽 구성:
  - **Rectangle** — 168,415 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2

### 03 Frame (개인형 IRP)  (틀: Bottom Sheet)

![Frame](<03 Frame (개인형 IRP).png>)

- 24,435 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **개인형 IRP** "개인형 IRP" — 24,435 · 84×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,437 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 넣은 돈만큼 세금을 돌려받는 연금 계좌예요  (틀: Bottom Sheet)

![넣은 돈만큼 세금을 돌려받는 연금 계좌예요](<04 넣은 돈만큼 세금을 돌려받는 연금 계좌예요.png>)

- "넣은 돈만큼 세금을 돌려받는 연금 계좌예요" — 24,476 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (공제 한도)  (틀: Bottom Sheet)

![Frame](<05 Frame (공제 한도).png>)

- 24,515 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **공제 한도** "공제 한도" — 24,523 · 59×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **연 900만 원 (연금저축 합산)** "연 900만 원 (연금저축 합산)" — 175,523 · 176×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 06 Frame (총급여 5,500만 원 초과)  (틀: Bottom Sheet)

![Frame](<06 Frame (총급여 5,500만 원 초과).png>)

- 24,570 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **총급여 5,500만 원 초과** "총급여 5,500만 원 초과" — 24,578 · 145×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **13.2%** "13.2%" — 305,578 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 07 Frame (총급여 5,500만 원 이하)  (틀: Bottom Sheet)

![Frame](<07 Frame (총급여 5,500만 원 이하).png>)

- 24,625 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **총급여 5,500만 원 이하** "총급여 5,500만 원 이하" — 24,633 · 145×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
  - **16.5%** "16.5%" — 305,633 · 46×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Primary/Normal #00A18E

### 08 55세 전에 찾으면 공제받은 세금을 다시 내야 해요  (틀: Bottom Sheet)

![55세 전에 찾으면 공제받은 세금을 다시 내야 해요](<08 55세 전에 찾으면 공제받은 세금을 다시 내야 해요.png>)

- "55세 전에 찾으면 공제받은 세금을 다시 내야 해요" — 24,680 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 09 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<09 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 88,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Primary/Normal #00A18E
  - **Button 가입하러 가기** — 192,714 · 160×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **가입하러 가기** "가입하러 가기" — 222,730 · 98×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 가입하러 가기 → 누르기 · 창 바꾸기 (페이드 0.25초 OUT_CUBIC) → **시트 · 기존 화면**
