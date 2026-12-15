# Card/Flip Card

- 원본: Screens v2 › N. 새로 만든 컴포넌트 · 노드 `359:1280`
- 그림 출처: Screens v2 › N. 새로 만든 컴포넌트 (섹션 PNG, 12-15)
- 변형 축: **Card** = A Check / K-Pass · **Layout** = Horizontal / Vertical · **Side** = Front / Flip to Back / Back / Flip to Front
- 쓰는 변형 6개 / 전체 16개

## 부품 안 움직임

- 화면에 놓인 뒤에도 부품 스스로 하는 동작 (변형끼리 바뀜)
- Card=A Check, Layout=Horizontal, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Flip to Back**
- Card=A Check, Layout=Horizontal, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Back**
- Card=A Check, Layout=Horizontal, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Flip to Front**
- Card=A Check, Layout=Horizontal, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Horizontal, Side=Front**
- Card=K-Pass, Layout=Horizontal, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Flip to Back**
- Card=K-Pass, Layout=Horizontal, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Back**
- Card=K-Pass, Layout=Horizontal, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Flip to Front**
- Card=K-Pass, Layout=Horizontal, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Horizontal, Side=Front**
- Card=A Check, Layout=Vertical, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Flip to Back**
- Card=A Check, Layout=Vertical, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Back**
- Card=A Check, Layout=Vertical, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Flip to Front**
- Card=A Check, Layout=Vertical, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Vertical, Side=Front**
- Card=K-Pass, Layout=Vertical, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Flip to Back**
- Card=K-Pass, Layout=Vertical, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Back**
- Card=K-Pass, Layout=Vertical, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Flip to Front**
- Card=K-Pass, Layout=Vertical, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Vertical, Side=Front**

## 쓰는 화면

- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면 (2번)
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 (2번)
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면 (2번)
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 (2번)
- Screens v2 › C. 카드 실적 › C1-c 내 카드 실적 · 심플 (2번)

## 변형

### 01 Card=A Check, Layout=Horizontal, Side=Front

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 327×206 · 배경 그림 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 02 Card=A Check, Layout=Horizontal, Side=Flip to Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 그림 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 03 Card=A Check, Layout=Horizontal, Side=Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 327×206 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 22,22 · 283×162 · 세로 쌓기 간격 4
      - **12월 실적** "12월 실적" — 22,22 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **이번 달 달성했어요** "이번 달 달성했어요" — 22,44 · 283×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
      - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 받을 수 있어요" — 22,73 · 283×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 22,100 · 10×42
      - **Bar** — 22,146 · 283×10 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 5
        - **Fill** — 22,146 · 283×10 · 배경 Primary/Normal #00A18E · 모서리 5
      - **Labels** — 22,160 · 283×24 · 가로 쌓기 여백 6/0/6/0
        - **38.7만 원** "38.7만 원" — 22,166 · 214×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만 원** "목표 30만 원" — 236,166 · 69×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 04 Card=A Check, Layout=Horizontal, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 05 Card=K-Pass, Layout=Horizontal, Side=Front

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 327×206 · 배경 그림 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 06 Card=K-Pass, Layout=Horizontal, Side=Flip to Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 그림 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 07 Card=K-Pass, Layout=Horizontal, Side=Back

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 327×206 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 22,22 · 283×162 · 세로 쌓기 간격 4
      - **12월 실적** "12월 실적" — 22,22 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **2.5만 원 더 쓰면 달성** "2.5만 원 더 쓰면 달성" — 22,44 · 283×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
      - **달성하면 다음 달 7,016원 할인** "달성하면 다음 달 7,016원 할인" — 22,73 · 283×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 22,100 · 10×42
      - **Bar** — 22,146 · 283×10 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 5
        - **Fill** — 22,146 · 125×10 · 배경 #FF9900 · 모서리 5
      - **Labels** — 22,160 · 283×24 · 가로 쌓기 여백 6/0/6/0
        - **13.3만 원** "13.3만 원" — 22,166 · 214×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만 원** "목표 30만 원" — 236,166 · 69×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 08 Card=K-Pass, Layout=Horizontal, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

### 09 Card=A Check, Layout=Vertical, Side=Front

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 210×331 · 배경 그림 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 10 Card=A Check, Layout=Vertical, Side=Flip to Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 그림 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 11 Card=A Check, Layout=Vertical, Side=Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 210×331 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 20,20 · 170×291 · 세로 쌓기 간격 6
      - **12월 실적** "12월 실적" — 20,20 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **이번 달 달성했어요** "이번 달 / 달성했어요" — 20,44 · 170×50 · 글자 Headline 1/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
      - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 / 받을 수 있어요" — 20,100 · 170×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 20,152 · 10×113
      - **Bar** — 20,271 · 170×10 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 5
        - **Fill** — 20,271 · 170×10 · 배경 Primary/Normal #00A18E · 모서리 5
      - **Labels** — 20,287 · 170×24 · 가로 쌓기 여백 6/0/6/0
        - **38.7만 원** "38.7만 원" — 20,293 · 101×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만 원** "목표 30만 원" — 121,293 · 69×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 12 Card=A Check, Layout=Vertical, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 13 Card=K-Pass, Layout=Vertical, Side=Front

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 210×331 · 배경 그림 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 14 Card=K-Pass, Layout=Vertical, Side=Flip to Back  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 그림 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 15 Card=K-Pass, Layout=Vertical, Side=Back

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 210×331 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 20,20 · 170×291 · 세로 쌓기 간격 6
      - **12월 실적** "12월 실적" — 20,20 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **2.5만 원 더 쓰면 달성** "2.5만 원 / 더 쓰면 달성" — 20,44 · 170×50 · 글자 Headline 1/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Strong #1A1A1A
      - **달성하면 다음 달 7,016원 할인** "달성하면 / 다음 달 7,016원 할인" — 20,100 · 170×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 20,152 · 10×113
      - **Bar** — 20,271 · 170×10 · 배경 Line/Normal/Neutral #F1F3F4 · 모서리 5
        - **Fill** — 20,271 · 75×10 · 배경 #FF9900 · 모서리 5
      - **Labels** — 20,287 · 170×24 · 가로 쌓기 여백 6/0/6/0
        - **13.3만 원** "13.3만 원" — 20,293 · 101×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만 원** "목표 30만 원" — 121,293 · 69×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 16 Card=K-Pass, Layout=Vertical, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%
