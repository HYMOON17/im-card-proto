# Navigation/Bottom Navigation

- 원본: 3 Component › 6 Navigation · 노드 `14:247`
- 그림 출처: 3 Component › 6 Navigation (섹션 PNG, 12-15)
- 변형 축: **Active Tab** = 홈 / 상품 / 혜택 / 전체
- 쓰는 변형 2개 / 전체 4개

## 쓰는 화면

- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 (시안 1)
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 (시안 2)
- Screens v2 › H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 › H0 iM뱅크 홈
- Screens v2 › H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 › H1 상품 탭
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › P1 홈 · iM뱅크 홈
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › P2 홈 · 이소비 (iM 카드 없음)
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › P3 홈 · 박연말
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › 상황 · 홈 · iM 카드를 막 받음 (실적 0원)
- Screens v2 › X. 기존 iM뱅크 화면 (연결용) › X5 전체메뉴 (김실적)
- Screens v2 › X. 기존 iM뱅크 화면 (연결용) › X5 전체메뉴 (박연말)
- Screens v2 › X. 기존 iM뱅크 화면 (연결용) › X5 전체메뉴 (이소비)

## 변형

### 01 Active Tab=홈

![Active Tab=홈](<01 Active Tab=홈.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 홈** — 부품 `Navigation/Resource/Tab Item · Active=True` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "홈"
  - **Tab / 상품** — 부품 `Navigation/Resource/Tab Item · Active=False` · 106,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "상품"
  - **Tab / 혜택** — 부품 `Navigation/Resource/Tab Item · Active=False` · 197,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "혜택"
  - **Tab / 전체** — 부품 `Navigation/Resource/Tab Item · Active=False` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "전체"

### 02 Active Tab=상품

![Active Tab=상품](<02 Active Tab=상품.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 홈** — 부품 `Navigation/Resource/Tab Item · Active=False` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "홈"
  - **Tab / 상품** — 부품 `Navigation/Resource/Tab Item · Active=True` · 106,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "상품"
  - **Tab / 혜택** — 부품 `Navigation/Resource/Tab Item · Active=False` · 197,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "혜택"
  - **Tab / 전체** — 부품 `Navigation/Resource/Tab Item · Active=False` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "전체"

### 03 Active Tab=혜택  (화면에선 안 씀)

![Active Tab=혜택](<03 Active Tab=혜택.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 홈** — 부품 `Navigation/Resource/Tab Item · Active=False` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "홈"
  - **Tab / 상품** — 부품 `Navigation/Resource/Tab Item · Active=False` · 106,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "상품"
  - **Tab / 혜택** — 부품 `Navigation/Resource/Tab Item · Active=True` · 197,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "혜택"
  - **Tab / 전체** — 부품 `Navigation/Resource/Tab Item · Active=False` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "전체"

### 04 Active Tab=전체  (화면에선 안 씀)

![Active Tab=전체](<04 Active Tab=전체.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 홈** — 부품 `Navigation/Resource/Tab Item · Active=False` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "홈"
  - **Tab / 상품** — 부품 `Navigation/Resource/Tab Item · Active=False` · 106,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "상품"
  - **Tab / 혜택** — 부품 `Navigation/Resource/Tab Item · Active=False` · 197,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "혜택"
  - **Tab / 전체** — 부품 `Navigation/Resource/Tab Item · Active=True` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "전체"
