# A1 소비패턴 – 소비 Top3 + 카드 추천 — 화면 구성

- 노드 `39:3` · 375×1295 (세로 1295 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 375×1295 · 세로 쌓기 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [A1 소비패턴 – 소비 Top3 + 카드 추천.png](<../A1 소비패턴 – 소비 Top3 + 카드 추천.png>)

## 블록 (위 → 아래)

### 01 Status Bar

![Status Bar](<01 Status Bar.png>)

- 부품 `Element/StatusBar` · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "9:41"

### 02 Header

![Header](<02 Header.png>)

- 부품 `Navigation/Top App Bar · Type=Main` · 0,44 · 375×56 · 가로 쌓기 여백 0/6/0/6/CENTER · 배경 Background/Normal/Normal #FFFFFF

### 03 Analysis Tab

![Analysis Tab](<03 Analysis Tab.png>)

- 부품 `Navigation/Tab · Type=Underline Equal` · 0,100 · 375×49 · 가로 쌓기/MAX · 배경 Background/Normal/Normal #FFFFFF
- 부품 안 글: "탭" · "대출관리"

### 04 Top3 Section  (틀: Content)

![Top3 Section](<04 Top3 Section.png>)

- 0,149 · 375×309 · 세로 쌓기 간격 16 여백 32/0/32/0
- 안쪽 구성:
  - **Title** — 0,181 · 375×34 · 세로 쌓기 여백 0/24/0/24
    - **Section Title** "소비 Top3" — 24,181 · 104×34 · 글자 Headline 1/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Toggle Row** — 0,231 · 375×34 · 가로 쌓기 정렬 CENTER
    - **Amount Count Toggle** — 부품 `Control/Segmented Toggle · Items=2, Selected=1` · 138,231 · 100×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
      - 부품 안 글: "금액" · "건수"
  - **Ranking List** — 0,281 · 375×177 · 세로 쌓기
    - **Rank 1** — 부품 `List/Cell · Type=Ranking, Expanded=False` · 0,281 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "1" · "페이플" · "427,500 원"
    - **Rank 2** — 부품 `List/Cell · Type=Ranking, Expanded=False` · 0,340 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "2" · "토스페이_29cm_TOSS" · "71,740 원"
    - **Rank 3** — 부품 `List/Cell · Type=Ranking, Expanded=False` · 0,399 · 375×59 · 가로 쌓기 간격 12 여백 16/24/16/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
      - 부품 안 글: "3" · "오클리(OAKELY)" · "24,500 원"

### 05 Recommend Accordion  (틀: Content)

![Recommend Accordion](<05 Recommend Accordion.png>)

- 0,458 · 375×438 · 세로 쌓기
- 안쪽 구성:
  - **Accordion Header** — 부품 `List/Cell · Type=Accordion, Expanded=True` · 0,458 · 375×93 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Analysis/Background #EAF6FF
    - 부품 안 글: "기타에서 많이 쓰셨네요! / 이 카드를 추천 드려요"
  - **Recommend / iM 세븐캐시백카드** — 부품 `List/Cell · Type=Product Recommend, Expanded=False` · 0,551 · 375×115 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "아이엠뱅크" · "iM 세븐캐시백카드" · "3만원 이상 일시불 이용 시 7% 할인"
  - **Recommend / 그린카드 v2** — 부품 `List/Cell · Type=Product Recommend, Expanded=False` · 0,666 · 375×115 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "아이엠뱅크" · "그린카드 v2" · "대중교통 최대 20% 에코머니 적립"
  - **Recommend / iM 스카이패스 카드 V2 Silver** — 부품 `List/Cell · Type=Product Recommend, Expanded=False` · 0,781 · 375×115 · 가로 쌓기 간격 12 여백 20/24/20/24/CENTER · 배경 Background/Normal/Normal #FFFFFF
    - 부품 안 글: "아이엠뱅크" · "iM 스카이패스 카드 V2 Silver" · "1천원당 대한항공 1 마일리지 적립"

### 06 Section Gap  (틀: Content)

![Section Gap](<06 Section Gap.png>)

- 부품 `Element/Divider · Type=Section Gap` · 0,896 · 375×20 · 세로 쌓기 · 배경 Background/Section Gap #F5F5F5

### 07 Payment Method Section  (틀: Content)

![Payment Method Section](<07 Payment Method Section.png>)

- 0,916 · 375×345 · 세로 쌓기 간격 16 여백 32/0/32/0
- 안쪽 구성:
  - **Headline** — 부품 `Content/Analysis Headline · Accent=Blue` · 0,948 · 375×72 · 세로 쌓기 간격 4 여백 0/24/0/24
    - 부품 안 글: "카드" · "를(을)" · "가장 많이 썼어요"
  - **Table Wrap** — 0,1036 · 375×193 · 세로 쌓기 여백 0/24/0/24
    - **Compare Table** — 부품 `Table/Compare` · 24,1036 · 327×193 · 세로 쌓기
      - 부품 안 글: "10 월" · "11 월" · "카드" · "681,580 원" · "720,540 원" · "간편결제" · "-" · "휴대폰소액결제"

### 08 Home Indicator

![Home Indicator](<08 Home Indicator.png>)

- 부품 `Element/HomeIndicator` · 0,1261 · 375×34 · 세로 쌓기 여백 20/0/8/0/CENTER · 배경 Background/Normal/Normal #FFFFFF
