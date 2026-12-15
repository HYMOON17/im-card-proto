# State Examples — 화면 구성

- 노드 `57:1390` · 1620×847 (세로 847 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 1620×847 · 세로 쌓기 간격 40
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [State Examples.png](<../State Examples.png>)

## 블록 (위 → 아래)

### 01 ① 토글 선택 변경 — Control/Segmented Toggle (S1-2 결제 내역 탭)

![① 토글 선택 변경 — Control/Segmented Toggle (S1-2 결제 내역 탭)](<01 ① 토글 선택 변경 — Control_Segmented Toggle (S1-2 결제 내역 탭).png>)

- 0,0 · 1110×97 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Row Title** "① 토글 선택 변경 — Control/Segmented Toggle (S1-2 결제 내역 탭)" — 0,0 · 519×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Pair** — 0,37 · 1110×60 · 가로 쌓기 간격 40
    - **Selected=1 (인정)** — 0,37 · 218×60 · 세로 쌓기 간격 8
      - **Caption** "Selected=1 (인정)" — 0,37 · 102×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Toggle / Selected 1** — 부품 `Control/Segmented Toggle · Items=3, Selected=1` · 0,63 · 218×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
        - 부품 안 글: "인정 15" · "제외 12" · "판단 보류 0"
    - **Selected=2 (제외)** — 258,37 · 218×60 · 세로 쌓기 간격 8
      - **Caption** "Selected=2 (제외)" — 258,37 · 104×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Toggle / Selected 2** — 부품 `Control/Segmented Toggle · Items=3, Selected=2` · 258,63 · 218×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
        - 부품 안 글: "인정 15" · "제외 12" · "판단 보류 0"
    - **Selected=3 (판단 보류)** — 516,37 · 218×60 · 세로 쌓기 간격 8
      - **Caption** "Selected=3 (판단 보류)" — 516,37 · 130×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Toggle / Selected 3** — 부품 `Control/Segmented Toggle · Items=3, Selected=3` · 516,63 · 218×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
        - 부품 안 글: "인정 15" · "제외 12" · "판단 보류 0"
    - **Amount Toggle On=True** — 774,37 · 146×52 · 세로 쌓기 간격 8
      - **Caption** "Amount Toggle On=True" — 774,37 · 146×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Amount Toggle / On** — 부품 `Control/Amount Toggle · On=True` · 774,63 · 72×26 · 가로 쌓기 간격 6 여백 2/2/2/8/CENTER · 모서리 999 (Radius/Chip)
        - 부품 안 글: "금액" · "ON"
    - **Amount Toggle On=False** — 960,37 · 150×52 · 세로 쌓기 간격 8
      - **Caption** "Amount Toggle On=False" — 960,37 · 150×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Amount Toggle / Off** — 부품 `Control/Amount Toggle · On=False` · 960,63 · 78×26 · 가로 쌓기 간격 6 여백 2/2/2/8/CENTER · 모서리 999 (Radius/Chip)
        - 부품 안 글: "금액" · "OFF"

### 02 ② 아코디언 펼침/접힘 — List/Cell Accordion · Banner/Info

![② 아코디언 펼침/접힘 — List/Cell Accordion · Banner/Info](<02 ② 아코디언 펼침_접힘 — List_Cell Accordion · Banner_Info.png>)

- 0,137 · 1620×173 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Row Title** "② 아코디언 펼침/접힘 — List/Cell Accordion · Banner/Info" — 0,137 · 451×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Pair** — 0,174 · 1620×136 · 가로 쌓기 간격 40
    - **List/Cell Expanded=False** — 0,174 · 375×119 · 세로 쌓기 간격 8
      - **Caption** "List/Cell Expanded=False" — 0,174 · 151×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Accordion / Collapsed** — 부품 `List/Cell · Type=Accordion, Expanded=False` · 0,200 · 375×93 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
        - 부품 안 글: "온라인쇼핑에서 많이 쓰셨네요! / 내 소비에 맞는 iM 카드를 확인해 보세요"
    - **List/Cell Expanded=True** — 415,174 · 375×119 · 세로 쌓기 간격 8
      - **Caption** "List/Cell Expanded=True" — 415,174 · 146×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Accordion / Expanded** — 부품 `List/Cell · Type=Accordion, Expanded=True` · 415,200 · 375×93 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Analysis/Background #EAF6FF
        - 부품 안 글: "온라인쇼핑에서 많이 쓰셨네요! / 내 소비에 맞는 iM 카드를 확인해 보세요"
    - **Banner/Info Expanded=False** — 830,174 · 375×110 · 세로 쌓기 간격 8
      - **Caption** "Banner/Info Expanded=False" — 830,174 · 171×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Info / Collapsed** — 부품 `Banner/Info · Expanded=False` · 830,200 · 375×84 · 세로 쌓기 간격 8 여백 16/24/16/24 · 배경 Analysis/Background #EAF6FF
        - 부품 안 글: "남은 12월, 어떻게 결제할까요? / 체크카드로 결제하면 +9만 원"
    - **Banner/Info Expanded=True** — 1245,174 · 375×136 · 세로 쌓기 간격 8
      - **Caption** "Banner/Info Expanded=True" — 1245,174 · 166×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Info / Expanded** — 부품 `Banner/Info · Expanded=True` · 1245,200 · 375×110 · 세로 쌓기 간격 8 여백 16/24/16/24 · 배경 Analysis/Background #EAF6FF
        - 부품 안 글: "남은 12월, 어떻게 결제할까요? / 체크카드로 결제하면 +9만 원" · "최근 3개월 소비 기준 · 전월실적 조건 반영"

### 03 ③ 빈 상태 — Feedback/Empty State

![③ 빈 상태 — Feedback/Empty State](<03 ③ 빈 상태 — Feedback_Empty State.png>)

- 0,350 · 742×368 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Row Title** "③ 빈 상태 — Feedback/Empty State" — 0,350 · 287×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Pair** — 0,387 · 742×331 · 가로 쌓기 간격 40
    - **Type=Default (판단 보류 0건)** — 0,387 · 375×331 · 세로 쌓기 간격 8
      - **Caption** "Type=Default (판단 보류 0건)" — 0,387 · 164×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **S1-2 판단 보류 탭 – 빈 상태** — 0,413 · 375×305 · 세로 쌓기 간격 16 여백 24/24/24/24 · 배경 Background/Normal/Normal #FFFFFF
        - **Title** "12월 결제 내역" — 24,437 · 117×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
        - **Toggle** — 부품 `Control/Segmented Toggle · Items=3, Selected=3` · 24,481 · 218×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
          - 부품 안 글: "인정 15" · "제외 12" · "판단 보류 0"
        - **Empty State** — 부품 `Feedback/Empty State · Type=Default` · 24,531 · 327×163 · 세로 쌓기 간격 12 여백 40/0/40/0/CENTER
          - 부품 안 글: "해당하는 결제가 없어요"
    - **Type=Chart Skeleton** — 415,387 · 327×206 · 세로 쌓기 간격 8
      - **Caption** "Type=Chart Skeleton" — 415,387 · 126×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Empty / Chart Skeleton** — 부품 `Feedback/Empty State · Type=Chart Skeleton` · 415,413 · 327×180 · 세로 쌓기 정렬 CENTER/CENTER
        - 부품 안 글: "비교할 수 있는 내역이 없어요. / 자산 연결 후 확인해주세요."

### 04 ④ 상태 배지 3종 — Badge/Content Badge

![④ 상태 배지 3종 — Badge/Content Badge](<04 ④ 상태 배지 3종 — Badge_Content Badge.png>)

- 0,758 · 328×89 · 세로 쌓기 간격 12
- 안쪽 구성:
  - **Row Title** "④ 상태 배지 3종 — Badge/Content Badge" — 0,758 · 328×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Pair** — 0,795 · 327×52 · 가로 쌓기 간격 40
    - **Status=Met** — 0,795 · 70×52 · 세로 쌓기 간격 8
      - **Caption** "Status=Met" — 0,795 · 70×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Badge / Met** — 부품 `Badge/Content Badge · Status=Met` · 0,821 · 57×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 999 (Radius/Scale/Full)
        - 부품 안 글: "충족"
    - **Status=Short** — 110,795 · 82×52 · 세로 쌓기 간격 8
      - **Caption** "Status=Short" — 110,795 · 79×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Badge / Short** — 부품 `Badge/Content Badge · Status=Short` · 110,821 · 82×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
        - 부품 안 글: "부족 예상"
    - **Status=Pending** — 232,795 · 95×52 · 세로 쌓기 간격 8
      - **Caption** "Status=Pending" — 232,795 · 95×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575
      - **Badge / Pending** — 부품 `Badge/Content Badge · Status=Pending` · 232,821 · 82×26 · 가로 쌓기 간격 4 여백 4/8/4/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Scale/Full)
        - 부품 안 글: "판단 보류"
