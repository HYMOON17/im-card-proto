# Navigation/iM Header — 화면 구성

- 노드 `233:1013` · 425×322
- 화면 자체: 0,0 · 425×322 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 #EDF5F2 · 테두리 1 #9966FF · 모서리 16
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [Navigation_iM Header.png](<../Navigation_iM Header.png>)

## 블록 (위 → 아래)

### 01 Type=Sub

![Type=Sub](<01 Type=Sub.png>)

- 부품 원본 · 25,25 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 45,41 · 24×24 · 가로 쌓기 간격 6/CENTER
    - **Icon/Arrow Left** — 부품 `Icon/Arrow Left` · 45,41 · 24×24
  - **Right** — 242,41 · 138×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Chatbot** — 부품 `Icon/Chatbot` · 242,41 · 24×24
    - **Icon/Home** — 부품 `Icon/Home` · 280,41 · 24×24
    - **Icon/Search** — 부품 `Icon/Search` · 318,41 · 24×24
    - **Icon/Menu** — 부품 `Icon/Menu` · 356,41 · 24×24

### 02 Type=Product

![Type=Product](<02 Type=Product.png>)

- 부품 원본 · 25,97 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 45,113 · 92×25 · 가로 쌓기 간격 8/CENTER
    - **Icon/Arrow Left** — 부품 `Icon/Arrow Left` · 45,113 · 24×24
    - **Title** "카드" — 77,113 · 34×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 119,116 · 18×18
  - **Right** — 318,113 · 62×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Home** — 부품 `Icon/Home` · 318,113 · 24×24
    - **Icon/Heart** — 부품 `Icon/Heart` · 356,113 · 24×24

### 03 Type=Home

![Type=Home](<03 Type=Home.png>)

- 부품 원본 · 25,169 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **Left** — 45,185 · 66×25 · 가로 쌓기 간격 6/CENTER
    - **Title** "iMBank" — 45,185 · 66×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Alternative #9E9E9E
  - **Right** — 300,184 · 80×26 · 가로 쌓기 간격 16/CENTER
    - **검색** "검색" — 300,184 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
    - **알림** "알림" — 348,184 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A

### 04 Type=Tab

![Type=Tab](<04 Type=Tab.png>)

- 부품 원본 · 25,241 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 45,252 · 45×34 · 가로 쌓기 간격 6/CENTER
    - **Title** "카드" — 45,252 · 45×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A
  - **Right** — 318,257 · 62×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Search** — 부품 `Icon/Search` · 318,257 · 24×24
    - **Icon/Heart** — 부품 `Icon/Heart` · 356,257 · 24×24
