# Textinput/Textfield

- 원본: 3 Component › 3 Selection and Input · 노드 `12:145`
- 그림 출처: 3 Component › 3 Selection and Input (12-12에 받은 3_selection_input.png, 지금과 다를 수 있음)
- 변형 축: **Disable** = False / True · **State** = Default / Focused / Filled · **Status** = Normal / Negative
- 켜고 끄는·바꾸는 속성: **Label** (글, 기본 "가맹점") · **Helper** (켜기/끄기, 기본 켬) · **undefined** (undefined)
- 쓰는 변형 1개 / 전체 5개

## 쓰는 화면

- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-3 결제 전 비교 (2번)

## 변형

### 01 State=Default, Status=Normal, Disable=False  (화면에선 안 씀)

![State=Default, Status=Normal, Disable=False](<01 State=Default, Status=Normal, Disable=False.png>)

- 부품 원본 · 0,0 · 327×108 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Label** "가맹점" — 0,0 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Field** — 0,26 · 327×56 · 가로 쌓기 여백 0/16/0/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
    - **Value** "가맹점 이름을 입력하세요" — 17,41 · 293×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Assistive #B4B4B4
  - **Helper** — 0,90 · 92×18 · 가로 쌓기 간격 4/CENTER
    - **Helper Text** "예: 스타벅스, 쿠팡" — 0,90 · 92×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 02 State=Focused, Status=Normal, Disable=False  (화면에선 안 씀)

![State=Focused, Status=Normal, Disable=False](<02 State=Focused, Status=Normal, Disable=False.png>)

- 부품 원본 · 0,0 · 327×108 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Label** "가맹점" — 0,0 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Field** — 0,26 · 327×56 · 가로 쌓기 여백 0/16/0/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 2 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
    - **Value** "가맹점 이름을 입력하세요" — 18,41 · 291×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Assistive #B4B4B4
  - **Helper** — 0,90 · 92×18 · 가로 쌓기 간격 4/CENTER
    - **Helper Text** "예: 스타벅스, 쿠팡" — 0,90 · 92×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 03 State=Filled, Status=Normal, Disable=False

![State=Filled, Status=Normal, Disable=False](<03 State=Filled, Status=Normal, Disable=False.png>)

- 부품 원본 · 0,0 · 327×108 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Label** "가맹점" — 0,0 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Field** — 0,26 · 327×56 · 가로 쌓기 여백 0/16/0/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
    - **Value** "스타벅스 강남점" — 17,41 · 293×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Helper** — 0,90 · 92×18 · 가로 쌓기 간격 4/CENTER
    - **Helper Text** "예: 스타벅스, 쿠팡" — 0,90 · 92×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575

### 04 State=Filled, Status=Negative, Disable=False  (화면에선 안 씀)

![State=Filled, Status=Negative, Disable=False](<04 State=Filled, Status=Negative, Disable=False.png>)

- 부품 원본 · 0,0 · 327×108 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Label** "가맹점" — 0,0 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Field** — 0,26 · 327×56 · 가로 쌓기 여백 0/16/0/16/CENTER · 배경 Background/Normal/Normal #FFFFFF · 테두리 2 Status/Negative #E5383B · 모서리 16 (Radius/Control)
    - **Value** "스타벅스 강남점" — 18,41 · 291×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Helper** — 0,90 · 143×18 · 가로 쌓기 간격 4/CENTER
    - **Helper Icon** — 부품 `Icon/Alert` · 0,91 · 16×16
    - **Helper Text** "가맹점을 찾을 수 없어요" — 20,90 · 123×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Status/Negative #E5383B

### 05 State=Default, Status=Normal, Disable=True  (화면에선 안 씀)

![State=Default, Status=Normal, Disable=True](<05 State=Default, Status=Normal, Disable=True.png>)

- 부품 원본 · 0,0 · 327×108 · 세로 쌓기 간격 8
- 안쪽 구성:
  - **Label** "가맹점" — 0,0 · 34×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
  - **Field** — 0,26 · 327×56 · 가로 쌓기 여백 0/16/0/16/CENTER · 배경 Interaction/Disable #F1F3F4 · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
    - **Value** "가맹점 이름을 입력하세요" — 17,41 · 293×26 · 글자 Body 1/Normal/Regular = Inter Regular 12/100% Label/Disable #9E9E9E
  - **Helper** — 0,90 · 92×18 · 가로 쌓기 간격 4/CENTER
    - **Helper Text** "예: 스타벅스, 쿠팡" — 0,90 · 92×18 · 글자 Caption 1/Regular = Inter Regular 12/100% Label/Neutral #757575
