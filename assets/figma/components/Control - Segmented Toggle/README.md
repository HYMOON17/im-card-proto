# Control/Segmented Toggle

- 원본: 3 Component › 3 Selection and Input · 노드 `12:85`
- 그림 출처: 3 Component › 3 Selection and Input (12-12에 받은 3_selection_input.png, 지금과 다를 수 있음)
- 변형 축: **Items** = 2 / 3 · **Selected** = 1 / 2 / 3
- 켜고 끄는·바꾸는 속성: **Item 1** (글, 기본 "주중") · **Item 2** (글, 기본 "주간") · **Item 3** (글, 기본 "월간") · **undefined** (undefined)
- 쓰는 변형 4개 / 전체 5개

## 쓰는 화면

- Prototype(12-08) › A. iM 현재 화면 재현 (비교용) › A1 소비패턴 – 소비 Top3 + 카드 추천
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-2 카드 상세 – iM K-패스 카드
- Prototype(12-08) › C. 상태 예시 (Instance 속성만 변경) › State Examples (4번)

## 변형

### 01 Items=2, Selected=1

![Items=2, Selected=1](<01 Items=2, Selected=1.png>)

- 부품 원본 · 0,0 · 100×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Item 1** — 3,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF · 모서리 999 (Radius/Chip)
    - **Item 1 Text** "주중" — 15,8 · 23×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF
  - **Item 2** — 50,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 2 Text** "주간" — 62,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 02 Items=2, Selected=2  (화면에선 안 씀)

![Items=2, Selected=2](<02 Items=2, Selected=2.png>)

- 부품 원본 · 0,0 · 100×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Item 1** — 3,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 1 Text** "주중" — 15,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Item 2** — 50,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF · 모서리 999 (Radius/Chip)
    - **Item 2 Text** "주간" — 62,8 · 23×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 03 Items=3, Selected=1

![Items=3, Selected=1](<03 Items=3, Selected=1.png>)

- 부품 원본 · 0,0 · 147×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Item 1** — 3,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF · 모서리 999 (Radius/Chip)
    - **Item 1 Text** "주중" — 15,8 · 23×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF
  - **Item 2** — 50,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 2 Text** "주간" — 62,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Item 3** — 97,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 3 Text** "월간" — 109,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 04 Items=3, Selected=2

![Items=3, Selected=2](<04 Items=3, Selected=2.png>)

- 부품 원본 · 0,0 · 147×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Item 1** — 3,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 1 Text** "주중" — 15,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Item 2** — 50,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF · 모서리 999 (Radius/Chip)
    - **Item 2 Text** "주간" — 62,8 · 23×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF
  - **Item 3** — 97,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 3 Text** "월간" — 109,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E

### 05 Items=3, Selected=3

![Items=3, Selected=3](<05 Items=3, Selected=3.png>)

- 부품 원본 · 0,0 · 147×34 · 가로 쌓기 여백 2/2/2/2/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Item 1** — 3,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 1 Text** "주중" — 15,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Item 2** — 50,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 999 (Radius/Chip)
    - **Item 2 Text** "주간" — 62,8 · 23×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Alternative #9E9E9E
  - **Item 3** — 97,3 · 47×28 · 가로 쌓기 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Analysis/Normal #4891FF · 모서리 999 (Radius/Chip)
    - **Item 3 Text** "월간" — 109,8 · 23×18 · 글자 Caption 1/Bold = Inter Regular 12/100% Static/White #FFFFFF
