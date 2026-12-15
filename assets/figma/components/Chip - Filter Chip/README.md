# Chip/Filter Chip

- 원본: 3 Component › 3 Selection and Input · 노드 `12:44`
- 그림 출처: 3 Component › 3 Selection and Input (12-12에 받은 3_selection_input.png, 지금과 다를 수 있음)
- 변형 축: **Active** = False / True · **Size** = Medium / Small
- 켜고 끄는·바꾸는 속성: **Label** (글, 기본 "편의점") · **Dropdown** (켜기/끄기, 기본 끔) · **undefined** (undefined)
- 쓰는 변형 3개 / 전체 4개

## 쓰는 화면

- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-1 카드 목록
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-3 결제 전 비교 (11번)
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-1 소비 요약
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-2 추천 목록
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황

## 변형

### 01 Active=False, Size=Medium

![Active=False, Size=Medium](<01 Active=False, Size=Medium.png>)

- 부품 원본 · 0,0 · 58×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Label** "편의점" — 12,7 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 02 Active=False, Size=Small

![Active=False, Size=Small](<02 Active=False, Size=Small.png>)

- 부품 원본 · 0,0 · 50×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Label** "편의점" — 8,5 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 03 Active=True, Size=Medium

![Active=True, Size=Medium](<03 Active=True, Size=Medium.png>)

- 부품 원본 · 0,0 · 58×32 · 가로 쌓기 간격 2 여백 0/12/0/12/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Label** "편의점" — 12,7 · 34×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 04 Active=True, Size=Small  (화면에선 안 씀)

![Active=True, Size=Small](<04 Active=True, Size=Small.png>)

- 부품 원본 · 0,0 · 50×28 · 가로 쌓기 간격 2 여백 0/8/0/8/CENTER · 배경 Primary/Normal #00A18E · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Label** "편의점" — 8,5 · 34×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF
