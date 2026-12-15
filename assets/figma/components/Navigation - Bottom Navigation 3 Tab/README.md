# Navigation/Bottom Navigation 3 Tab

- 원본: 3 Component › 6 Navigation · 노드 `46:432`
- 그림 출처: 3 Component › 6 Navigation (12-12에 받은 6_navigation.png, 지금과 다를 수 있음)
- 변형 축: **Active Tab** = 내 카드 / 카드 추천 / 연말정산
- 쓰는 변형 3개 / 전체 3개

## 쓰는 화면

- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-1 카드 목록
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-1 소비 요약
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-2 추천 목록
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황

## 변형

### 01 Active Tab=내 카드

![Active Tab=내 카드](<01 Active Tab=내 카드.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 내 카드** — 부품 `Navigation/Resource/Tab Item · Active=True` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "내 카드"
  - **Tab / 카드 추천** — 부품 `Navigation/Resource/Tab Item · Active=False` · 152,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "카드 추천"
  - **Tab / 연말정산** — 부품 `Navigation/Resource/Tab Item · Active=False` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "연말정산"

### 02 Active Tab=카드 추천

![Active Tab=카드 추천](<02 Active Tab=카드 추천.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 내 카드** — 부품 `Navigation/Resource/Tab Item · Active=False` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "내 카드"
  - **Tab / 카드 추천** — 부품 `Navigation/Resource/Tab Item · Active=True` · 152,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "카드 추천"
  - **Tab / 연말정산** — 부품 `Navigation/Resource/Tab Item · Active=False` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "연말정산"

### 03 Active Tab=연말정산

![Active Tab=연말정산](<03 Active Tab=연말정산.png>)

- 부품 원본 · 0,0 · 375×65 · 가로 쌓기 여백 4/16/4/16 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0
- 안쪽 구성:
  - **Tab / 내 카드** — 부품 `Navigation/Resource/Tab Item · Active=False` · 16,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "내 카드"
  - **Tab / 카드 추천** — 부품 `Navigation/Resource/Tab Item · Active=False` · 152,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "카드 추천"
  - **Tab / 연말정산** — 부품 `Navigation/Resource/Tab Item · Active=True` · 287,5 · 72×56 · 세로 쌓기 간격 4 여백 8/0/8/0 정렬 CENTER/CENTER
    - 부품 안 글: "연말정산"
