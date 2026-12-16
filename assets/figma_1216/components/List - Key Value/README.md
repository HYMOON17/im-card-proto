# List/Key Value

- 원본: 3 Component › 4 Content · 노드 `44:249`
- 그림 출처: 3 Component › 4 Content (섹션 PNG, 12-15)
- 변형 축: **Emphasis** = False / True
- 켜고 끄는·바꾸는 속성: **Label** (글, 기본 "이번 달 혜택 변화") · **Value** (글, 기본 "+7,016원") · **Caption Text** (글, 기본 "지난 소비가 이어진다고 보고 계산했어요") · **Sub Text** (글, 기본 "가정 포함") · **Caption** (켜기/끄기, 기본 끔) · **Sub** (켜기/끄기, 기본 끔) · **Divider** (켜기/끄기, 기본 켬) · **undefined** (undefined)
- 쓰는 변형 2개 / 전체 2개

## 쓰는 화면

- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-2 카드 상세 – iM K-패스 카드 (7번)
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-4 비교 결과 (4번)
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 카드 상세 – iM 트래블 카드 (3번)
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-3 계산 기준 (근거) (10번)
- Screens v2 › B. 연말정산 › B4 남은 12월 결제 (3번)
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › 상황 · iM 카드 없음 — 남은 12월 비교 (3번)

## 변형

### 01 Emphasis=False

![Emphasis=False](<01 Emphasis=False.png>)

- 부품 원본 · 0,0 · 327×48 · 세로 쌓기
- 안쪽 구성:
  - **Row** — 0,0 · 327×47 · 가로 쌓기 간격 12 여백 12/0/12/0
    - **Left** — 0,12 · 255×23 · 세로 쌓기 간격 2
      - **Label** "이번 달 혜택 변화" — 0,12 · 255×23 · 글자 Body 2/Normal/Regular = Inter Regular 12/100% Label/Normal #222222
    - **Right** — 267,12 · 60×23 · 세로 쌓기 간격 2/MAX
      - **Value** "+7,016원" — 267,12 · 60×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A · 정렬 RIGHT
  - **Divider** — 0,47 · 327×1 · 배경 Line/Normal/Normal #E0E0E0

### 02 Emphasis=True

![Emphasis=True](<02 Emphasis=True.png>)

- 부품 원본 · 0,0 · 327×52 · 세로 쌓기
- 안쪽 구성:
  - **Row** — 0,0 · 327×50 · 가로 쌓기 간격 12 여백 12/0/12/0
    - **Left** — 0,12 · 247×26 · 세로 쌓기 간격 2
      - **Label** "이번 달 혜택 변화" — 0,12 · 247×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
    - **Right** — 259,12 · 68×26 · 세로 쌓기 간격 2/MAX
      - **Value** "+7,016원" — 259,12 · 68×26 · 글자 Body 1/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A · 정렬 RIGHT
  - **Divider** — 0,50 · 327×2 · 배경 Line/Solid/Normal #1A1A1A
