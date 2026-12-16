# 시트 · 카드 신청 완료 — 화면 구성

- 노드 `430:1553` · 375×812
- 화면 자체: 0,0 · 375×812 · 배경 #000000 45%
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [시트 · 카드 신청 완료.png](<../시트 · 카드 신청 완료.png>)

## 블록 (위 → 아래)

### 01 Dim (닫기)

![Dim (닫기)](<01 Dim (닫기).png>)

- 0,0 · 375×812 · 배경 #000000 0% · 누르면 동작 있음(화면 전환 표)
- 누르면:
  - Dim (닫기) → 누르기 · 창 닫기 → **(시트 닫힘)**

### 02 Bottom Sheet

![Bottom Sheet](<02 Bottom Sheet.png>)

- 0,488 · 375×324 · 세로 쌓기 간격 16 여백 16/24/40/24 · 배경 Background/Normal/Normal #FFFFFF · 모서리 20
- 안쪽 구성:
  - **Frame** — 24,504 · 327×4 · 가로 쌓기 정렬 CENTER
    - **Rectangle** — 168,504 · 40×4 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 2
  - **Frame** — 24,524 · 327×25 · 가로 쌓기 정렬 SPACE_BETWEEN/CENTER
    - **카드 신청을 마쳤어요** "카드 신청을 마쳤어요" — 24,524 · 157×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
    - **Close** — 부품 `Icon/Close` · 329,526 · 22×22 · 누르면 동작 있음(화면 전환 표)
  - **카드가 만들어지면 알림으로 알려드릴게요** "카드가 만들어지면 알림으로 알려드릴게요" — 24,565 · 327×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
  - **Frame** — 24,604 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **신청한 카드** "신청한 카드" — 24,612 · 73×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **iM A 체크카드** "iM A 체크카드" — 262,612 · 89×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,659 · 327×39 · 가로 쌓기 여백 8/0/8/0 정렬 SPACE_BETWEEN/CENTER
    - **받는 곳** "받는 곳" — 24,667 · 45×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
    - **등록된 집 주소** "등록된 집 주소" — 261,667 · 90×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
  - **Frame** — 24,714 · 327×58 · 가로 쌓기 간격 8
    - **Button 확인** — 24,714 · 327×58 · 가로 쌓기 여백 16/0/16/0 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 · 누르면 동작 있음(화면 전환 표)
      - **확인** "확인" — 172,730 · 32×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Static/White #FFFFFF
- 누르면:
  - Close → 누르기 · 창 닫기 → **(시트 닫힘)**
  - Button 확인 → 누르기 · 창 닫기 → **(시트 닫힘)**
