# 시트 · 결제 전 비교 계산 근거 — 화면 구성

- 노드 `473:149` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 결제 전 비교 계산 근거.png](<../시트 · 결제 전 비교 계산 근거.png>)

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

### 03 Frame (어떻게 계산했나요)  (틀: Bottom Sheet)

![Frame](<03 Frame (어떻게 계산했나요).png>)

- 24,435 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **어떻게 계산했나요** "어떻게 계산했나요" — 24,435 · 136×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
  - **Close** — 부품 `Icon/Close` · 329,437 · 22×22 · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**

### 04 평소처럼 쓴다고 보고 이번 달 기준으로만 계산했어요  (틀: Bottom Sheet)

![평소처럼 쓴다고 보고 이번 달 기준으로만 계산했어요](<04 평소처럼 쓴다고 보고 이번 달 기준으로만 계산했어요.png>)

- "평소처럼 쓴다고 보고 이번 달 기준으로만 계산했어요" — 24,476 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 05 Frame (A체크카드는 이번 달 실적을 이미)  (틀: Bottom Sheet)

![Frame](<05 Frame (A체크카드는 이번 달 실적을 이미).png>)

- 24,515 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **A체크카드는 이번 달 실적을 이미 채웠어요** "A체크카드는 이번 달 실적을 이미 채웠어요" — 24,523 · 261×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575

### 06 Frame (K-패스로 옮기면 월말 예상이 2)  (틀: Bottom Sheet)

![Frame](<06 Frame (K-패스로 옮기면 월말 예상이 2).png>)

- 24,570 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **K-패스로 옮기면 월말 예상이 27.5만 → 31.1만 원이 돼요** "K-패스로 옮기면 월말 예상이 27.5만 → 31.1만 원이 돼요" — 24,578 · 350×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575

### 07 Frame (목표 30만 원을 넘어서 다음 달)  (틀: Bottom Sheet)

![Frame](<07 Frame (목표 30만 원을 넘어서 다음 달).png>)

- 24,625 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **목표 30만 원을 넘어서 다음 달 할인 7,016원을 받아요** "목표 30만 원을 넘어서 다음 달 할인 7,016원을 받아요" — 24,633 · 330×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575

### 08 지난 소비가 이어진다고 보고 계산했어요  (틀: Bottom Sheet)

![지난 소비가 이어진다고 보고 계산했어요](<08 지난 소비가 이어진다고 보고 계산했어요.png>)

- "지난 소비가 이어진다고 보고 계산했어요" — 24,680 · 327×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 09 Frame (닫기)  (틀: Bottom Sheet)

![Frame](<09 Frame (닫기).png>)

- 24,714 · 327×58 · 가로 쌓기 간격 8
- 안쪽 구성:
  - **Button 닫기** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
    - **닫기** "닫기" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Button 닫기 → 누르기 · 창 닫기 → **(시트 닫힘)**
