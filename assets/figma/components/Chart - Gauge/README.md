# Chart/Gauge

- 원본: 3 Component › 8 Presentation · 노드 `46:247`
- 그림 출처: 3 Component › 8 Presentation (12-12에 받은 8_presentation.png, 지금과 다를 수 있음)
- 변형 축: **Color** = Primary / Analysis / Cautionary
- 켜고 끄는·바꾸는 속성: **Header** (켜기/끄기, 기본 켬) · **Title** (글, 기본 "대중교통(후불교통)") · **Value** (글, 기본 "3,895 / 5,000원") · **Target Marker** (켜기/끄기, 기본 켬) · **Forecast** (켜기/끄기, 기본 켬) · **Caption** (켜기/끄기, 기본 켬) · **Caption Text** (글, 기본 "13.3만 원 / 30만 원") · **undefined** (undefined)
- 쓰는 변형 3개 / 전체 3개

## 쓰는 화면

- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-1 카드 목록 (2번)
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-2 카드 상세 – iM K-패스 카드 (4번)
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 카드 상세 – iM 트래블 카드 (9번)
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-2 남은 기간 시나리오
- Screens v2 › C. 카드 실적 › C1 내 카드 실적 (2번)
- Screens v2 › C. 카드 실적 › C2 카드 실적 상세

## 변형

### 01 Color=Primary

![Color=Primary](<01 Color=Primary.png>)

- 부품 원본 · 0,0 · 279×76 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Header** — 0,0 · 279×23 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **Title** "대중교통(후불교통)" — 0,0 · 114×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Value** "3,895 / 5,000원" — 188,3 · 91×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 RIGHT
  - **Bar** — 0,31 · 279×14
    - **Track** — 0,34 · 279×8 · 배경 Fill/Strong #E0E0E0 · 모서리 999 (Radius/Scale/Full)
    - **Forecast Fill** — 부품 `Chart/Resource/Gauge Level · Value=90` · 0,34 · 279×8
    - **Fill** — 부품 `Chart/Resource/Gauge Level · Value=45` · 0,34 · 279×8
    - **Target Marker** — 부품 `Chart/Resource/Gauge Marker · Value=80` · 0,31 · 279×14
    - **Forecast Marker** — 부품 `Chart/Resource/Gauge Marker · Value=90` · 0,31 · 279×14
  - **Caption** "13.3만 원 / 30만 원" — 0,53 · 279×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575

### 02 Color=Analysis

![Color=Analysis](<02 Color=Analysis.png>)

- 부품 원본 · 0,0 · 279×76 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Header** — 0,0 · 279×23 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **Title** "대중교통(후불교통)" — 0,0 · 114×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Value** "3,895 / 5,000원" — 188,3 · 91×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 RIGHT
  - **Bar** — 0,31 · 279×14
    - **Track** — 0,34 · 279×8 · 배경 Fill/Strong #E0E0E0 · 모서리 999 (Radius/Scale/Full)
    - **Forecast Fill** — 부품 `Chart/Resource/Gauge Level · Value=90` · 0,34 · 279×8
    - **Fill** — 부품 `Chart/Resource/Gauge Level · Value=45` · 0,34 · 279×8
    - **Target Marker** — 부품 `Chart/Resource/Gauge Marker · Value=80` · 0,31 · 279×14
    - **Forecast Marker** — 부품 `Chart/Resource/Gauge Marker · Value=90` · 0,31 · 279×14
  - **Caption** "13.3만 원 / 30만 원" — 0,53 · 279×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575

### 03 Color=Cautionary

![Color=Cautionary](<03 Color=Cautionary.png>)

- 부품 원본 · 0,0 · 279×76 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Header** — 0,0 · 279×23 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN/CENTER
    - **Title** "대중교통(후불교통)" — 0,0 · 114×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Value** "3,895 / 5,000원" — 188,3 · 91×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575 · 정렬 RIGHT
  - **Bar** — 0,31 · 279×14
    - **Track** — 0,34 · 279×8 · 배경 Fill/Strong #E0E0E0 · 모서리 999 (Radius/Scale/Full)
    - **Forecast Fill** — 부품 `Chart/Resource/Gauge Level · Value=90` · 0,34 · 279×8
    - **Fill** — 부품 `Chart/Resource/Gauge Level · Value=45` · 0,34 · 279×8
    - **Target Marker** — 부품 `Chart/Resource/Gauge Marker · Value=80` · 0,31 · 279×14
    - **Forecast Marker** — 부품 `Chart/Resource/Gauge Marker · Value=90` · 0,31 · 279×14
  - **Caption** "13.3만 원 / 30만 원" — 0,53 · 279×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Neutral #757575
