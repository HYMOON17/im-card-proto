# Button/Button

- 원본: 3 Component › 2 Action · 노드 `10:590`
- 그림 출처: 3 Component › 2 Action (섹션 PNG, 12-15)
- 변형 축: **Color** = Primary / Assistive / Tinted · **Disable** = False / True · **Size** = Large / Medium / Small · **State** = Default / Pressed / Loading · **Variant** = Solid / Outlined / Text
- 켜고 끄는·바꾸는 속성: **Label** (글, 기본 "버튼") · **Leading Icon** (켜기/끄기, 기본 끔) · **Icon** (안쪽 부품 바꾸기) · **undefined** (undefined)
- 쓰는 변형 3개 / 전체 84개

## 쓰는 화면

- Prototype(12-08) › A. iM 현재 화면 재현 (비교용) › A2 카드 상품 상세 – iM 세븐캐시백 카드
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-1 카드 목록
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-2 카드 상세 – iM K-패스 카드
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-3 결제 전 비교
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-4 비교 결과
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 가정 바꾸기 (바텀시트)
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 카드 상세 – iM 트래블 카드
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-3 계산 기준 (근거)
- Screens v2 › A. 카드 추천 › A3 추천 카드 상세
- Screens v2 › B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 › B1-1c 사업 일정 알림 설정
- Screens v2 › B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 › B1-1d 알림 설정 완료
- Screens v2 › B-2. 사업소득 — 5월 신고 알림 · 사업자 상품 › B1-1e 사업자 맞춤 상품
- Screens v2 › B. 연말정산 › B1 정보 제공 동의
- Screens v2 › B. 연말정산 › B1-1 소득 유형 확인
- Screens v2 › B. 연말정산 › B1-1a 근로 + 사업소득 선택
- Screens v2 › B. 연말정산 › B1-1b 사업소득 · 5월 안내
- Screens v2 › B. 연말정산 › B1-2 직접 입력
- Screens v2 › B. 연말정산 › B4 남은 12월 결제
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › P1 B1 정보 제공 동의
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › P3 B1 정보 제공 동의
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › 상황 · iM 카드 없음 — 남은 12월 비교
- Screens v2 › P. 페르소나별 프로토타입 — 3명 › 상황 · 연말정산 · iM 카드 없음 — 동의

## 변형

### 01 Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=False

![Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=False](<01 Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 02 Variant=Solid, Color=Primary, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Large, State=Pressed, Disable=False](<02 Variant=Solid, Color=Primary, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Strong #00796A · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 03 Variant=Solid, Color=Primary, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Large, State=Loading, Disable=False](<03 Variant=Solid, Color=Primary, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 72×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 24,16 · 24×24

### 04 Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=True](<04 Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 05 Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=False](<05 Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 06 Variant=Solid, Color=Primary, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Medium, State=Pressed, Disable=False](<06 Variant=Solid, Color=Primary, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Primary/Strong #00796A · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Static/White #FFFFFF

### 07 Variant=Solid, Color=Primary, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Medium, State=Loading, Disable=False](<07 Variant=Solid, Color=Primary, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 52×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 16,12 · 20×20

### 08 Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=True](<08 Variant=Solid, Color=Primary, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 09 Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=False](<09 Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Static/White #FFFFFF

### 10 Variant=Solid, Color=Primary, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Small, State=Pressed, Disable=False](<10 Variant=Solid, Color=Primary, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Primary/Strong #00796A · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Static/White #FFFFFF

### 11 Variant=Solid, Color=Primary, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Small, State=Loading, Disable=False](<11 Variant=Solid, Color=Primary, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 40×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 12,8 · 16×16

### 12 Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=True](<12 Variant=Solid, Color=Primary, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 13 Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=False](<13 Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 14 Variant=Solid, Color=Assistive, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Large, State=Pressed, Disable=False](<14 Variant=Solid, Color=Assistive, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 15 Variant=Solid, Color=Assistive, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Large, State=Loading, Disable=False](<15 Variant=Solid, Color=Assistive, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 72×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 24,16 · 24×24

### 16 Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=True](<16 Variant=Solid, Color=Assistive, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 17 Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=False](<17 Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 18 Variant=Solid, Color=Assistive, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Medium, State=Pressed, Disable=False](<18 Variant=Solid, Color=Assistive, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 19 Variant=Solid, Color=Assistive, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Medium, State=Loading, Disable=False](<19 Variant=Solid, Color=Assistive, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 52×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 16,12 · 20×20

### 20 Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=True](<20 Variant=Solid, Color=Assistive, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 21 Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=False](<21 Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Strong #1A1A1A

### 22 Variant=Solid, Color=Assistive, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Small, State=Pressed, Disable=False](<22 Variant=Solid, Color=Assistive, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Strong #1A1A1A

### 23 Variant=Solid, Color=Assistive, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Small, State=Loading, Disable=False](<23 Variant=Solid, Color=Assistive, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 40×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 12,8 · 16×16

### 24 Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=True](<24 Variant=Solid, Color=Assistive, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 25 Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=False](<25 Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 26 Variant=Solid, Color=Tinted, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Large, State=Pressed, Disable=False](<26 Variant=Solid, Color=Tinted, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 27 Variant=Solid, Color=Tinted, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Large, State=Loading, Disable=False](<27 Variant=Solid, Color=Tinted, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 72×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 24,16 · 24×24

### 28 Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=True](<28 Variant=Solid, Color=Tinted, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 29 Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=False](<29 Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 30 Variant=Solid, Color=Tinted, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Medium, State=Pressed, Disable=False](<30 Variant=Solid, Color=Tinted, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 31 Variant=Solid, Color=Tinted, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Medium, State=Loading, Disable=False](<31 Variant=Solid, Color=Tinted, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 52×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 16,12 · 20×20

### 32 Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=True](<32 Variant=Solid, Color=Tinted, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 33 Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=False](<33 Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Strong #1A1A1A

### 34 Variant=Solid, Color=Tinted, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Small, State=Pressed, Disable=False](<34 Variant=Solid, Color=Tinted, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Strong #E0E0E0 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Strong #1A1A1A

### 35 Variant=Solid, Color=Tinted, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Small, State=Loading, Disable=False](<35 Variant=Solid, Color=Tinted, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 40×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Primary/Tinted #DFF2EC · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 12,8 · 16×16

### 36 Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=True](<36 Variant=Solid, Color=Tinted, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Interaction/Disable #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 37 Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=False](<37 Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 38 Variant=Outlined, Color=Primary, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Large, State=Pressed, Disable=False](<38 Variant=Outlined, Color=Primary, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 39 Variant=Outlined, Color=Primary, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Large, State=Loading, Disable=False](<39 Variant=Outlined, Color=Primary, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 74×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 25,16 · 24×24

### 40 Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=True](<40 Variant=Outlined, Color=Primary, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 41 Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=False

![Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=False](<41 Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 42 Variant=Outlined, Color=Primary, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Medium, State=Pressed, Disable=False](<42 Variant=Outlined, Color=Primary, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 43 Variant=Outlined, Color=Primary, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Medium, State=Loading, Disable=False](<43 Variant=Outlined, Color=Primary, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 54×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 17,12 · 20×20

### 44 Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=True](<44 Variant=Outlined, Color=Primary, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 45 Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=False](<45 Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Primary/Normal #00A18E

### 46 Variant=Outlined, Color=Primary, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Small, State=Pressed, Disable=False](<46 Variant=Outlined, Color=Primary, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Primary/Normal #00A18E · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Primary/Normal #00A18E

### 47 Variant=Outlined, Color=Primary, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Small, State=Loading, Disable=False](<47 Variant=Outlined, Color=Primary, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 42×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Primary/Normal #00A18E · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 13,8 · 16×16

### 48 Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=True](<48 Variant=Outlined, Color=Primary, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 49 Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=False](<49 Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Normal #222222

### 50 Variant=Outlined, Color=Assistive, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Large, State=Pressed, Disable=False](<50 Variant=Outlined, Color=Assistive, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Normal #222222

### 51 Variant=Outlined, Color=Assistive, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Large, State=Loading, Disable=False](<51 Variant=Outlined, Color=Assistive, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 74×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 25,16 · 24×24

### 52 Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=True](<52 Variant=Outlined, Color=Assistive, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 82×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 25,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 53 Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=False](<53 Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Normal #222222

### 54 Variant=Outlined, Color=Assistive, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Medium, State=Pressed, Disable=False](<54 Variant=Outlined, Color=Assistive, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Normal #222222

### 55 Variant=Outlined, Color=Assistive, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Medium, State=Loading, Disable=False](<55 Variant=Outlined, Color=Assistive, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 54×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 17,12 · 20×20

### 56 Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=True](<56 Variant=Outlined, Color=Assistive, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 60×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 17,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 57 Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=False](<57 Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Normal #222222

### 58 Variant=Outlined, Color=Assistive, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Small, State=Pressed, Disable=False](<58 Variant=Outlined, Color=Assistive, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Normal #222222

### 59 Variant=Outlined, Color=Assistive, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Small, State=Loading, Disable=False](<59 Variant=Outlined, Color=Assistive, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 42×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 13,8 · 16×16

### 60 Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=True](<60 Variant=Outlined, Color=Assistive, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 49×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 999 (Radius/Scale/Full)
- 안쪽 구성:
  - **Label** "버튼" — 13,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 61 Variant=Text, Color=Primary, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Large, State=Default, Disable=False](<61 Variant=Text, Color=Primary, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 62 Variant=Text, Color=Primary, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Large, State=Pressed, Disable=False](<62 Variant=Text, Color=Primary, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 63 Variant=Text, Color=Primary, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Large, State=Loading, Disable=False](<63 Variant=Text, Color=Primary, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 72×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 24,16 · 24×24

### 64 Variant=Text, Color=Primary, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Large, State=Default, Disable=True](<64 Variant=Text, Color=Primary, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 65 Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=False](<65 Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 66 Variant=Text, Color=Primary, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Medium, State=Pressed, Disable=False](<66 Variant=Text, Color=Primary, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Primary/Normal #00A18E

### 67 Variant=Text, Color=Primary, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Medium, State=Loading, Disable=False](<67 Variant=Text, Color=Primary, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 52×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 16,12 · 20×20

### 68 Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=True](<68 Variant=Text, Color=Primary, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 69 Variant=Text, Color=Primary, Size=Small, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Small, State=Default, Disable=False](<69 Variant=Text, Color=Primary, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Primary/Normal #00A18E

### 70 Variant=Text, Color=Primary, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Small, State=Pressed, Disable=False](<70 Variant=Text, Color=Primary, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Primary/Normal #00A18E

### 71 Variant=Text, Color=Primary, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Small, State=Loading, Disable=False](<71 Variant=Text, Color=Primary, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 40×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 12,8 · 16×16

### 72 Variant=Text, Color=Primary, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Primary, Size=Small, State=Default, Disable=True](<72 Variant=Text, Color=Primary, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E

### 73 Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=False](<73 Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Neutral #757575

### 74 Variant=Text, Color=Assistive, Size=Large, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Large, State=Pressed, Disable=False](<74 Variant=Text, Color=Assistive, Size=Large, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Neutral #757575

### 75 Variant=Text, Color=Assistive, Size=Large, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Large, State=Loading, Disable=False](<75 Variant=Text, Color=Assistive, Size=Large, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 72×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 24,16 · 24×24

### 76 Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=True](<76 Variant=Text, Color=Assistive, Size=Large, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 80×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 모서리 16 (Radius/Control)
- 안쪽 구성:
  - **Label** "버튼" — 24,16 · 32×25 · 글자 Heading 2/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 77 Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=False](<77 Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Neutral #757575

### 78 Variant=Text, Color=Assistive, Size=Medium, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Medium, State=Pressed, Disable=False](<78 Variant=Text, Color=Assistive, Size=Medium, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Neutral #757575

### 79 Variant=Text, Color=Assistive, Size=Medium, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Medium, State=Loading, Disable=False](<79 Variant=Text, Color=Assistive, Size=Medium, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 52×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 16,12 · 20×20

### 80 Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=True](<80 Variant=Text, Color=Assistive, Size=Medium, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 58×44 · 가로 쌓기 간격 4 여백 0/16/0/16 정렬 CENTER/CENTER · 모서리 12 (Radius/Scale/12)
- 안쪽 구성:
  - **Label** "버튼" — 16,11 · 26×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Disable #9E9E9E

### 81 Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=False

![Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=False](<81 Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575

### 82 Variant=Text, Color=Assistive, Size=Small, State=Pressed, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Small, State=Pressed, Disable=False](<82 Variant=Text, Color=Assistive, Size=Small, State=Pressed, Disable=False.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 배경 Fill/Normal #F1F3F4 · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Neutral #757575

### 83 Variant=Text, Color=Assistive, Size=Small, State=Loading, Disable=False  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Small, State=Loading, Disable=False](<83 Variant=Text, Color=Assistive, Size=Small, State=Loading, Disable=False.png>)

- 부품 원본 · 0,0 · 40×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Loading Icon** — 부품 `Icon/Loading` · 12,8 · 16×16

### 84 Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=True  (화면에선 안 씀)

![Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=True](<84 Variant=Text, Color=Assistive, Size=Small, State=Default, Disable=True.png>)

- 부품 원본 · 0,0 · 47×32 · 가로 쌓기 간격 4 여백 0/12/0/12 정렬 CENTER/CENTER · 모서리 8 (Radius/Scale/8)
- 안쪽 구성:
  - **Label** "버튼" — 12,7 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Label/Disable #9E9E9E
