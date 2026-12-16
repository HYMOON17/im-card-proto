# E. 이동 경로 — 화면 구성

- 노드 `228:955` · 1706×1658 (세로 1658 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 1706×1658 · 세로 쌓기 간격 56 여백 40/40/40/40 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [E. 이동 경로.png](<../E. 이동 경로.png>)

## 블록 (위 → 아래)

### 01 Frame (E. 홈에서 시작하는 이동 경로)

![Frame](<01 Frame (E. 홈에서 시작하는 이동 경로).png>)

- 40,40 · 615×57 · 세로 쌓기 간격 6
- 안쪽 구성:
  - **E. 홈에서 시작하는 이동 경로** "E. 홈에서 시작하는 이동 경로" — 40,40 · 240×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **iM뱅크 앱 홈에서 우리 화면까지 들어오는 길 3가지예요. 화면 썸네일은 이 페이지의 실제 화면이에요.** "iM뱅크 앱 홈에서 우리 화면까지 들어오는 길 3가지예요. 화면 썸네일은 이 페이지의 실제 화면이에요." — 40,74 · 615×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E

### 02 Node H0  (틀: Body)

![Node H0](<02 Node H0.png>)

- 40,153 · 220×508 · 세로 쌓기 간격 10
- 안쪽 구성:
  - **thumb** — 40,153 · 220×476 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
    - **Rectangle** — 40,153 · 220×1136 · 배경 그림
  - **Frame** — 40,639 · 126×22 · 가로 쌓기 간격 6/CENTER
    - **Frame** — 40,639 · 30×22 · 가로 쌓기 여백 2/6/2/6 · 배경 #333840 · 모서리 6
      - **H0** "H0" — 46,641 · 18×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **iM뱅크 홈 (시작)** "iM뱅크 홈 (시작)" — 76,641 · 90×18 · 글자 Caption 1/Medium = Noto Sans KR Medium 13/×1.4 Label/Strong #1A1A1A

### 03 Lanes  (틀: Body)

![Lanes](<03 Lanes.png>)

- 316,153 · 1350×1391 · 세로 쌓기 간격 56
- 안쪽 구성:
  - **Lane A** — 316,153 · 1350×323 · 세로 쌓기 간격 16
    - **Frame** — 316,153 · 309×25 · 가로 쌓기 간격 8/CENTER
      - **Frame** — 316,155 · 24×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 10
        - **1** "1" — 324,157 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
      - **카드 추천 — 내 소비에 맞는 카드 찾기** "카드 추천 — 내 소비에 맞는 카드 찾기" — 348,153 · 277×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Row** — 316,194 · 1350×282 · 가로 쌓기 간격 12
      - **Node H1** — 316,194 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 316,194 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 316,454 · 75×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "H1" · "상품 탭"
      - **Arrow** — 460,194 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **카드** "카드" — 460,290 · 84×15 · 글자 Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 470,311 · 64×9 · 가로 쌓기/CENTER
      - **Node H2** — 556,194 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 556,194 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 556,454 · 99×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "H2" · "카드 상품몰"
      - **Arrow** — 700,194 · 84×141 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **내게 맞는 혜택 찾기** "내게 맞는 혜택 찾기" — 700,290 · 84×30 · 글자 Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 710,326 · 64×9 · 가로 쌓기/CENTER
      - **Node A1** — 796,194 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 796,194 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 796,454 · 100×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "A1" · "소비 분석 중"
      - **Arrow** — 940,194 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **분석이 끝나면** "분석이 끝나면" — 940,290 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 950,311 · 64×9 · 가로 쌓기/CENTER
      - **Node A2** — 1036,194 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 1036,194 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 1036,454 · 85×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "A2" · "추천 카드"
      - **Arrow** — 1180,194 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **카드 선택** "카드 선택" — 1180,290 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 1190,311 · 64×9 · 가로 쌓기/CENTER
      - **Node A3** — 1276,194 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 1276,194 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 1276,454 · 85×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "A3" · "카드 상세"
      - **Arrow** — 1420,194 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **카드 신청하기** "카드 신청하기" — 1420,290 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 1430,311 · 64×9 · 가로 쌓기/CENTER
      - **ChipWrap** — 1516,194 · 150×157 · 세로 쌓기 여백 90/0/90/0
        - **Chip** — 1516,284 · 150×67 · 세로 쌓기 간격 2 여백 12/14/12/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
          - 안쪽 글: "카드 신청" · "기존 신청 화면"
  - **Lane B** — 316,532 · 1133×633 · 세로 쌓기 간격 16
    - **Frame** — 316,532 · 264×25 · 가로 쌓기 간격 8/CENTER
      - **Frame** — 316,534 · 24×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Status/Cautionary #FFAC0C · 모서리 10
        - **2** "2" — 324,536 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
      - **연말정산 — 카드 공제 준비하기** "연말정산 — 카드 공제 준비하기" — 348,532 · 232×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Row** — 316,573 · 1133×592 · 가로 쌓기 간격 12
      - **ChipWrap** — 316,573 · 150×175 · 세로 쌓기 여백 90/0/90/0
        - **Chip** — 316,663 · 150×85 · 세로 쌓기 간격 2 여백 12/14/12/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
          - 안쪽 글: "연말정산 준비하기" · "홈 배너 · 전체 메뉴 · 검색"
      - **Arrow** — 478,573 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **처음 한 번만** "처음 한 번만" — 478,669 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 488,690 · 64×9 · 가로 쌓기/CENTER
      - **Node B1** — 574,573 · 137×282 · 세로 쌓기 간격 10
        - **thumb** — 574,573 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 574,833 · 137×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "B1" · "정보 불러오기 동의"
      - **Split** — 723,573 · 84×221 · 세로 쌓기 간격 6 여백 80/0/80/0/CENTER
        - **소득 유형 확인(B1-1) → AI 분석(B1-3) 근로소득자 → 사용액 따라 B2·B3 사업소득자 → 안내 한 장** "소득 유형 확인(B1-1) → AI 분석(B1-3) / 근로소득자 → 사용액 따라 B2·B3 / 사업소득자 → 안내 한 장" — 723,653 · 84×105 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **기준금액 전 → B2 넘은 뒤 → B3** "기준금액 전 → B2 / 넘은 뒤 → B3" — 723,764 · 84×30 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
      - **Branch** — 819,573 · 630×592 · 세로 쌓기 간격 28
        - **Branch 기준금액 전** — 819,573 · 390×282 · 가로 쌓기 간격 12
          - 안쪽 글: "B2" · "기준금액 전" · "카드 보기" · "A2 추천 카드" · "신용카드부터"
        - **Branch 기준금액 넘은 뒤** — 819,883 · 630×282 · 가로 쌓기 간격 12
          - 안쪽 글: "B3" · "기준금액 넘은 뒤" · "남은 12월" · "B4" · "남은 12월 결제" · "체크카드 보기" · "A2 추천 카드" · "체크카드부터"
  - **Lane C** — 316,1221 · 1110×323 · 세로 쌓기 간격 16
    - **Frame** — 316,1221 · 272×25 · 가로 쌓기 간격 8/CENTER
      - **Frame** — 316,1223 · 24×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Analysis/Normal #4891FF · 모서리 10
        - **3** "3" — 324,1225 · 8×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
      - **카드 실적 — 이번 달 실적 채우기** "카드 실적 — 이번 달 실적 채우기" — 348,1221 · 240×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Row** — 316,1262 · 1110×282 · 가로 쌓기 간격 12
      - **ChipWrap** — 316,1262 · 150×157 · 세로 쌓기 여백 90/0/90/0
        - **Chip** — 316,1352 · 150×67 · 세로 쌓기 간격 2 여백 12/14/12/14 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 12
          - 안쪽 글: "홈 › 내 카드" · "이번 달 카드 실적"
      - **Arrow** — 478,1262 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **누르면 바로** "누르면 바로" — 478,1358 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 488,1379 · 64×9 · 가로 쌓기/CENTER
      - **Node C1** — 574,1262 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 574,1262 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 574,1522 · 101×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "C1" · "내 카드 실적"
      - **Arrow** — 718,1262 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **카드 선택** "카드 선택" — 718,1358 · 84×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 728,1379 · 64×9 · 가로 쌓기/CENTER
      - **Node C2** — 814,1262 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 814,1262 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 814,1522 · 113×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "C2" · "카드 실적 상세"
      - **Arrow** — 958,1262 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **결제 전 비교** "결제 전 비교" — 958,1358 · 84×15 · 글자 Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 968,1379 · 64×9 · 가로 쌓기/CENTER
      - **Node C3** — 1054,1262 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 1054,1262 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 1054,1522 · 128×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "C3" · "결제 전 카드 비교"
      - **Arrow** — 1198,1262 · 84×126 · 세로 쌓기 간격 6 여백 96/0/96/0/CENTER
        - **결제 내역** "결제 내역" — 1198,1358 · 84×15 · 글자 Noto Sans KR Regular 11/×1.4 Label/Alternative #9E9E9E · 정렬 CENTER
        - **Frame** — 1208,1379 · 64×9 · 가로 쌓기/CENTER
      - **Node C4** — 1294,1262 · 132×282 · 세로 쌓기 간격 10
        - **thumb** — 1294,1262 · 132×250 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 14
        - **Frame** — 1294,1522 · 86×22 · 가로 쌓기 간격 6/CENTER
          - 안쪽 글: "C4" · "결제 내역"

### 04 Legend

![Legend](<04 Legend.png>)

- 40,1600 · 772×18 · 가로 쌓기 간격 20/CENTER
- 안쪽 구성:
  - **Frame** — 40,1600 · 67×18 · 가로 쌓기 간격 6/CENTER
    - **카드 추천** "카드 추천" — 56,1600 · 51×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Frame** — 127,1600 · 64×18 · 가로 쌓기 간격 6/CENTER
    - **연말정산** "연말정산" — 143,1600 · 48×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **Frame** — 211,1600 · 67×18 · 가로 쌓기 간격 6/CENTER
    - **카드 실적** "카드 실적" — 227,1600 · 51×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
    - (선·도형 1개)
  - **B1·B1-1(직접 입력 시 B1-2)은 처음 한 번만 보여요. 다음부터는 홈에서 바로 B2 또는 B3로 가요.** "B1·B1-1(직접 입력 시 B1-2)은 처음 한 번만 보여요. 다음부터는 홈에서 바로 B2 또는 B3로 가요." — 298,1600 · 514×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E
