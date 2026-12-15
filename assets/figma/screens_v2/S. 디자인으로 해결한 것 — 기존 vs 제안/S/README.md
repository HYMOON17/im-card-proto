# S — 화면 구성

- 노드 `235:974` · 1345×2123 (세로 2123 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 1345×2123 · 세로 쌓기 간격 64 여백 40/40/40/40 · 배경 Background/Normal/Normal #FFFFFF · 모서리 24
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [S.png](<../S.png>)

## 블록 (위 → 아래)

### 01 Frame (S. 디자인으로 해결한 것)

![Frame](<01 Frame (S. 디자인으로 해결한 것).png>)

- 40,40 · 724×60 · 세로 쌓기 간격 6
- 안쪽 구성:
  - **S. 디자인으로 해결한 것** "S. 디자인으로 해결한 것" — 40,40 · 199×28 · 글자 Title 3/Bold = Noto Sans KR Bold 20/×1.4 Label/Strong #1A1A1A
  - **왼쪽은 지금 iM뱅크 앱, 오른쪽은 우리가 바꾼 화면이에요. 사용자가 막히던 지점을 화면 구조로 풀었어요.** "왼쪽은 지금 iM뱅크 앱, 오른쪽은 우리가 바꾼 화면이에요. 사용자가 막히던 지점을 화면 구조로 풀었어요." — 40,74 · 724×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Alternative #9E9E9E

### 02 Case 1

![Case 1](<02 Case 1.png>)

- 40,164 · 1265×617 · 가로 쌓기 간격 20
- 안쪽 구성:
  - **Frame** — 40,164 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 90,164 · 101×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Fill/Normal #F1F3F4 · 모서리 10
      - **기존 iM뱅크 앱** "기존 iM뱅크 앱" — 100,167 · 81×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 40,198 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 40,198 · 200×434 · 배경 그림
  - **Frame** — 260,164 · 45×230 · 세로 쌓기 여백 220/0/220/0/CENTER
    - **Frame** — 260,384 · 45×10 · 가로 쌓기/CENTER
      - **Rectangle** — 260,388 · 36×2 · 배경 Label/Assistive #B4B4B4
      - (선·도형 1개)
  - **Frame** — 325,164 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 390,164 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 400,167 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 325,198 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 325,198 · 200×433 · 배경 그림
  - **Frame** — 545,164 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 610,164 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 620,167 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 545,198 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 545,198 · 200×930 · 배경 그림
  - **Frame** — 765,164 · 540×617 · 세로 쌓기 간격 12 여백 0/20/0/20
    - **1. 연말정산 — "넘었다"에서 끝나지 않게** "1. 연말정산 — "넘었다"에서 끝나지 않게" — 785,164 · 306×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Frame** — 785,201 · 520×88 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,217 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,217 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **급여를 직접 입력해야 시작돼요** "급여를 직접 입력해야 시작돼요" — 853,217 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,250 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,250 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **홈택스 동의 한 번으로 급여·현금영수증을 불러와요 (B1)** "홈택스 동의 한 번으로 급여·현금영수증을 불러와요 (B1)" — 853,250 · 430×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,301 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,317 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,317 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **기준금액을 넘었는지만 보여주고, 그다음 할 일은 없어요** "기준금액을 넘었는지만 보여주고, 그다음 할 일은 없어요" — 853,317 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,350 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,350 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **지금 어느 단계인지(전 → 넘은 뒤 → 한도) 표시하고, 지금 단계에서 할 일 하나만 강조해요** "지금 어느 단계인지(전 → 넘은 뒤 → 한도) 표시하고, 지금 단계에서 할 일 하나만 강조해요" — 853,350 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,424 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,440 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,440 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **체크카드 배너가 일반 안내라 내 상황과 연결되지 않아요** "체크카드 배너가 일반 안내라 내 상황과 연결되지 않아요" — 853,440 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,473 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,473 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **"남은 12월 체크카드로 결제하면 +9만 원"처럼 내 숫자로 바꾸고, 이미 가진 체크카드를 먼저 보여줘요** ""남은 12월 체크카드로 결제하면 +9만 원"처럼 내 숫자로 바꾸고, 이미 가진 체크카드를 먼저 보여줘요" — 853,473 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,547 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,563 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,563 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **기준금액 전·후가 같은 화면이에요** "기준금액 전·후가 같은 화면이에요" — 853,563 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,596 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,596 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **상태별로 화면을 나눠 기준금액 전엔 남은 금액, 넘은 뒤엔 예상 공제액을 맨 위에 둬요 (B2 / B3)** "상태별로 화면을 나눠 기준금액 전엔 남은 금액, 넘은 뒤엔 예상 공제액을 맨 위에 둬요 (B2 / B3)" — 853,596 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,670 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,686 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,686 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **사업소득자도 직장인용 카드 공제 화면을 그대로 봐요** "사업소득자도 직장인용 카드 공제 화면을 그대로 봐요" — 853,686 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,719 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,719 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **소득 유형을 먼저 확인하고, 사업소득자에게는 5월 종합소득세 안내 한 장만 보여줘요 (B1-1)** "소득 유형을 먼저 확인하고, 사업소득자에게는 5월 종합소득세 안내 한 장만 보여줘요 (B1-1)" — 853,719 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 03 Case 2

![Case 2](<03 Case 2.png>)

- 40,845 · 1265×467 · 가로 쌓기 간격 20
- 안쪽 구성:
  - **Frame** — 40,845 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 90,845 · 101×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Fill/Normal #F1F3F4 · 모서리 10
      - **기존 iM뱅크 앱** "기존 iM뱅크 앱" — 100,848 · 81×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 40,879 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 40,879 · 200×433 · 배경 그림
  - **Frame** — 260,845 · 45×230 · 세로 쌓기 여백 220/0/220/0/CENTER
    - **Frame** — 260,1065 · 45×10 · 가로 쌓기/CENTER
      - **Rectangle** — 260,1069 · 36×2 · 배경 Label/Assistive #B4B4B4
      - (선·도형 1개)
  - **Frame** — 325,845 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 390,845 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 400,848 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 325,879 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 325,879 · 200×660 · 배경 그림
  - **Frame** — 545,845 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 610,845 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 620,848 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 545,879 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 545,879 · 200×695 · 배경 그림
  - **Frame** — 765,845 · 540×394 · 세로 쌓기 간격 12 여백 0/20/0/20
    - **2. 카드 추천 — 글 대신 내 숫자로 고르게** "2. 카드 추천 — 글 대신 내 숫자로 고르게" — 785,845 · 298×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Frame** — 785,882 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,898 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,898 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **카드를 직접 골라 비교표의 글을 읽어야 해요** "카드를 직접 골라 비교표의 글을 읽어야 해요" — 853,898 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,931 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,931 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **지난 6개월 소비를 분석해 "1년 예상 혜택 ○만 원"을 카드마다 한 줄로 보여줘요** "지난 6개월 소비를 분석해 "1년 예상 혜택 ○만 원"을 카드마다 한 줄로 보여줘요" — 853,931 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,1005 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,1021 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1021 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **어떤 혜택이 나에게 맞는지 알기 어려워요** "어떤 혜택이 나에게 맞는지 알기 어려워요" — 853,1021 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,1054 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,1054 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **내 소비 영역을 아이콘 타일로 나누고, 카드마다 "가장 많이 받는 곳"을 표시해요** "내 소비 영역을 아이콘 타일로 나누고, 카드마다 "가장 많이 받는 곳"을 표시해요" — 853,1054 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,1128 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,1144 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1144 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **분석 대기 시간이 비어 있어요** "분석 대기 시간이 비어 있어요" — 853,1144 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,1177 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,1177 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **iM 캐릭터 애니메이션과 진행 단계로 기다리는 동안 무엇을 하는지 보여줘요 (A1)** "iM 캐릭터 애니메이션과 진행 단계로 기다리는 동안 무엇을 하는지 보여줘요 (A1)" — 853,1177 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 04 Case 3

![Case 3](<04 Case 3.png>)

- 40,1376 · 1265×467 · 가로 쌓기 간격 20
- 안쪽 구성:
  - **Frame** — 40,1376 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 90,1376 · 101×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Fill/Normal #F1F3F4 · 모서리 10
      - **기존 iM뱅크 앱** "기존 iM뱅크 앱" — 100,1379 · 81×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Alternative #9E9E9E
    - **Frame** — 40,1410 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 40,1410 · 200×433 · 배경 그림
  - **Frame** — 260,1376 · 45×230 · 세로 쌓기 여백 220/0/220/0/CENTER
    - **Frame** — 260,1596 · 45×10 · 가로 쌓기/CENTER
      - **Rectangle** — 260,1600 · 36×2 · 배경 Label/Assistive #B4B4B4
      - (선·도형 1개)
  - **Frame** — 325,1376 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 390,1376 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 400,1379 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 325,1410 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 325,1410 · 200×433 · 배경 그림
  - **Frame** — 545,1376 · 200×467 · 세로 쌓기 간격 10/CENTER
    - **Frame** — 610,1376 · 71×24 · 가로 쌓기 여백 3/10/3/10 · 배경 Primary/Normal #00A18E · 모서리 10
      - **우리 제안** "우리 제안" — 620,1379 · 51×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Static/White #FFFFFF
    - **Frame** — 545,1410 · 200×433 · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16
      - **Rectangle** — 545,1410 · 200×626 · 배경 그림
  - **Frame** — 765,1376 · 540×371 · 세로 쌓기 간격 12 여백 0/20/0/20
    - **3. 카드 실적 — 들어가지 않아도 보이게** "3. 카드 실적 — 들어가지 않아도 보이게" — 785,1376 · 290×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Frame** — 785,1413 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,1429 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1429 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **이번 달 소비 합계만 보이고 카드별 실적은 이 화면에 없어요** "이번 달 소비 합계만 보이고 카드별 실적은 이 화면에 없어요" — 853,1429 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,1462 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,1462 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **홈 카드에 "K-패스 실적 2.5만 원 부족할 것 같아요" 한 줄로 먼저 알려줘요** "홈 카드에 "K-패스 실적 2.5만 원 부족할 것 같아요" 한 줄로 먼저 알려줘요" — 853,1462 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,1536 · 520×111 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,1552 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1552 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **인정 실적·목표·월말 예상을 한 번에 보기 어려워요** "인정 실적·목표·월말 예상을 한 번에 보기 어려워요" — 853,1552 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,1585 · 480×46 · 가로 쌓기 간격 10
        - **Frame** — 803,1585 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **게이지 하나에 진한 색 = 인정, 연한 색 = 월말 예상, 세로선 = 목표로 겹쳐 보여줘요** "게이지 하나에 진한 색 = 인정, 연한 색 = 월말 예상, 세로선 = 목표로 겹쳐 보여줘요" — 853,1585 · 430×46 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A
    - **Frame** — 785,1659 · 520×88 · 세로 쌓기 간격 10 여백 16/18/16/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **Frame** — 803,1675 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1675 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Fill/Normal #F1F3F4 · 모서리 8
          - 안쪽 글: "기존"
        - **실적에서 빠진 결제 같은 세부 내용이 앞을 가려요** "실적에서 빠진 결제 같은 세부 내용이 앞을 가려요" — 853,1675 · 430×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Neutral #757575
      - **Frame** — 803,1708 · 480×23 · 가로 쌓기 간격 10
        - **Frame** — 803,1708 · 40×22 · 가로 쌓기 여백 2/8/2/8 · 배경 Primary/Normal #00A18E · 모서리 8
          - 안쪽 글: "제안"
        - **세부 내용은 접어 두고, 다음 달 받을 혜택 금액만 앞에 둬요** "세부 내용은 접어 두고, 다음 달 받을 혜택 금액만 앞에 둬요" — 853,1708 · 430×23 · 글자 Body 2/Normal/Bold = Noto Sans KR Bold 15/×1.5 Label/Strong #1A1A1A

### 05 Principles

![Principles](<05 Principles.png>)

- 40,1907 · 1264×176 · 세로 쌓기 간격 14
- 안쪽 구성:
  - **4. 세 화면에 공통으로 쓴 디자인 규칙** "4. 세 화면에 공통으로 쓴 디자인 규칙" — 40,1907 · 273×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
  - **Frame** — 40,1946 · 1264×137 · 가로 쌓기 간격 16
    - **Frame** — 40,1946 · 240×114 · 세로 쌓기 간격 6 여백 18/18/18/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **결론 한 줄 먼저** "결론 한 줄 먼저" — 58,1964 · 106×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **모든 화면 맨 위에 "그래서 얼마"를 크게. 설명은 아래로** "모든 화면 맨 위에 "그래서 얼마"를 크게. 설명은 아래로" — 58,1996 · 204×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 296,1946 · 240×114 · 세로 쌓기 간격 6 여백 18/18/18/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **색으로 상태 구분** "색으로 상태 구분" — 314,1964 · 118×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **파랑 = 좋아요 / 주황 = 주의가 필요해요. 숫자에만 색을 써요** "파랑 = 좋아요 / 주황 = 주의가 필요해요. 숫자에만 색을 써요" — 314,1996 · 204×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 552,1946 · 240×114 · 세로 쌓기 간격 6 여백 18/18/18/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **계산 근거는 접기** "계산 근거는 접기" — 570,1964 · 118×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **계산 방식·조건은 아코디언 안에. 화면엔 사용자가 할 일만** "계산 방식·조건은 아코디언 안에. 화면엔 사용자가 할 일만" — 570,1996 · 204×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 808,1946 · 240×114 · 세로 쌓기 간격 6 여백 18/18/18/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **기존 앱 틀 유지** "기존 앱 틀 유지" — 826,1964 · 106×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **iM뱅크 상단바·하단 탭·버튼을 그대로 써서 낯설지 않게** "iM뱅크 상단바·하단 탭·버튼을 그대로 써서 낯설지 않게" — 826,1996 · 204×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
    - **Frame** — 1064,1946 · 240×137 · 세로 쌓기 간격 6 여백 18/18/18/18 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 14
      - **필요한 부품은 컴포넌트로** "필요한 부품은 컴포넌트로" — 1082,1964 · 180×26 · 글자 Body 1/Normal/Bold = Noto Sans KR Bold 17/×1.5 Label/Strong #1A1A1A
      - **카드 실물, 소비 영역 타일, 단계 표시, 코치 말풍선, 진행 링, 프로모 배너** "카드 실물, 소비 영역 타일, 단계 표시, 코치 말풍선, 진행 링, 프로모 배너" — 1082,1996 · 204×69 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
