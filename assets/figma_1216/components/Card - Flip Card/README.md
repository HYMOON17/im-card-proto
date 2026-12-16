# Card/Flip Card

- 원본: Screens v2 › N. 새로 만든 컴포넌트 · 노드 `359:1280`
- 그림 출처: Screens v2 › N. 새로 만든 컴포넌트 (섹션 PNG, 12-15)
- 변형 축: **Card** = A Check / K-Pass / Travel · **Layout** = Horizontal / Vertical / Vertical L · **Side** = Front / Flip to Back / Back / Flip to Front
- 쓰는 변형 9개 / 전체 28개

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
- Card=A Check, Layout=Vertical L, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical L, Side=Flip to Back**
- Card=A Check, Layout=Vertical L, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Vertical L, Side=Back**
- Card=A Check, Layout=Vertical L, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=A Check, Layout=Vertical L, Side=Flip to Front**
- Card=A Check, Layout=Vertical L, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=A Check, Layout=Vertical L, Side=Front**
- Card=K-Pass, Layout=Vertical L, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Flip to Back**
- Card=K-Pass, Layout=Vertical L, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Back**
- Card=K-Pass, Layout=Vertical L, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Flip to Front**
- Card=K-Pass, Layout=Vertical L, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=K-Pass, Layout=Vertical L, Side=Front**
- Card=Travel, Layout=Vertical L, Side=Front: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=Travel, Layout=Vertical L, Side=Flip to Back**
- Card=Travel, Layout=Vertical L, Side=Flip to Back: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=Travel, Layout=Vertical L, Side=Back**
- Card=Travel, Layout=Vertical L, Side=Back: 누르기 · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.15초 EASE_IN) → **Card/Flip Card / Card=Travel, Layout=Vertical L, Side=Flip to Front**
- Card=Travel, Layout=Vertical L, Side=Flip to Front: 자동(0.01초 뒤) · 모양 바꾸기(변형) (스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.18초 OUT_CUBIC) → **Card/Flip Card / Card=Travel, Layout=Vertical L, Side=Front**

## 쓰는 화면

- Screens v2 › C. 카드 실적 › C1 내 카드 실적 · 카드 뒷면 (2번)
- Screens v2 › C. 카드 실적 › C1 내 카드 실적 (2번)
- Screens v2 › C. 카드 실적 › C1-T 내 카드 실적 · A체크카드로 넘김 (2번)
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 (시안 1) · 카드 뒷면 (2번)
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 (시안 1) (2번)
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 (시안 2) · 카드 뒷면 (2번)
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 (시안 2) (2번)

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
  - **Face** — 0,0 · 327×206 · 배경 그라데이션 #FFE8ED→#FFF5F7 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 22,22 · 283×162 · 세로 쌓기 간격 8
      - **iM A 체크 · 12월 실적** "iM A 체크 · 12월 실적" — 22,22 · 100×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **gap** — 22,45 · 10×6
      - **달성했어요** "달성했어요" — 22,59 · 111×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Primary/Normal #00A18E
      - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 받을 수 있어요" — 22,101 · 283×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 22,132 · 10×4
      - **Bar** — 22,144 · 283×8 · 배경 #000000 8% · 모서리 4
        - **Fill** — 22,144 · 283×8 · 배경 Primary/Normal #00A18E · 모서리 4
      - **Labels** — 22,160 · 283×24 · 가로 쌓기 여백 6/0/6/0
        - **38.7만 원** "38.7만 원" — 22,166 · 229×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만** "목표 30만" — 251,166 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 04 Card=A Check, Layout=Horizontal, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 그라데이션 #FFE8ED→#FFF5F7 · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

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
  - **Face** — 0,0 · 327×206 · 배경 그라데이션 #F0FCC7→#FAFFEB · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 22,22 · 283×162 · 세로 쌓기 간격 8
      - **iM K-패스 · 12월 실적** "iM K-패스 · 12월 실적" — 22,22 · 102×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **gap** — 22,45 · 10×6
      - **2.5만 원** "2.5만 원" — 22,59 · 86×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A
      - **평소보다 더 쓰면 채워요** "평소보다 더 쓰면 채워요" — 22,101 · 283×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 22,132 · 10×1
      - **Bar** — 22,141 · 283×8 · 배경 #000000 8% · 모서리 4
        - **Forecast** — 22,141 · 259×8 · 배경 #FF9400 30% · 모서리 4
        - **Fill** — 22,141 · 125×8 · 배경 #FF9400 · 모서리 4
      - **Labels** — 22,157 · 283×24 · 가로 쌓기 여백 6/0/6/0
        - **월말 예상 27.5만** "월말 예상 27.5만" — 22,163 · 229×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만** "목표 30만" — 251,163 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **gap** — 22,189 · 10×6
      - **채우면 다음 달 7,016원 할인** "채우면 다음 달 7,016원 할인" — 22,203 · 155×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 08 Card=K-Pass, Layout=Horizontal, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 327×206 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 163,0 · 2×206 · 배경 그라데이션 #F0FCC7→#FAFFEB · 모서리 16 · 그림자 0,6 번짐 16 #000000 12%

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
  - **Face** — 0,0 · 210×331 · 배경 그라데이션 #FFE8ED→#FFF5F7 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 20,20 · 170×291 · 세로 쌓기 간격 8
      - **iM A 체크 · 12월 실적** "iM A 체크 · 12월 실적" — 20,20 · 100×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **gap** — 20,43 · 10×10
      - **달성했어요** "달성했어요" — 20,61 · 111×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Primary/Normal #00A18E
      - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 받을 수 있어요" — 20,103 · 170×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 20,157 · 10×106
      - **Bar** — 20,271 · 170×8 · 배경 #000000 8% · 모서리 4
        - **Fill** — 20,271 · 170×8 · 배경 Primary/Normal #00A18E · 모서리 4
      - **Labels** — 20,287 · 170×24 · 가로 쌓기 여백 6/0/6/0
        - **38.7만 원** "38.7만 원" — 20,293 · 116×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만** "목표 30만" — 136,293 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4

### 12 Card=A Check, Layout=Vertical, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 그라데이션 #FFE8ED→#FFF5F7 · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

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
  - **Face** — 0,0 · 210×331 · 배경 그라데이션 #F0FCC7→#FAFFEB · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%
    - **Info** — 20,20 · 170×291 · 세로 쌓기 간격 8
      - **iM K-패스 · 12월 실적** "iM K-패스 · 12월 실적" — 20,20 · 102×15 · 글자 Caption 2/Regular = Noto Sans KR Regular 11/×1.4 Label/Assistive #B4B4B4
      - **gap** — 20,43 · 10×10
      - **2.5만 원** "2.5만 원" — 20,61 · 86×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A
      - **평소보다 더 쓰면 채워요** "평소보다 더 쓰면 채워요" — 20,103 · 170×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Alternative #9E9E9E
      - **flex** — 20,134 · 10×85
      - **Bar** — 20,227 · 170×8 · 배경 #000000 8% · 모서리 4
        - **Forecast** — 20,227 · 156×8 · 배경 #FF9400 30% · 모서리 4
        - **Fill** — 20,227 · 75×8 · 배경 #FF9400 · 모서리 4
      - **Labels** — 20,243 · 170×24 · 가로 쌓기 여백 6/0/6/0
        - **월말 예상 27.5만** "월말 예상 27.5만" — 20,249 · 116×18 · 글자 Caption 1/Bold = Noto Sans KR Bold 13/×1.4 Label/Strong #1A1A1A
        - **목표 30만** "목표 30만" — 136,249 · 54×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Assistive #B4B4B4
      - **gap** — 20,275 · 10×10
      - **채우면 다음 달 7,016원 할인** "채우면 다음 달 7,016원 할인" — 20,293 · 155×18 · 글자 Caption 1/Regular = Noto Sans KR Regular 13/×1.4 Label/Alternative #9E9E9E

### 16 Card=K-Pass, Layout=Vertical, Side=Flip to Front  (화면에선 안 씀)

- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)

- 부품 원본 · 0,0 · 210×331 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 104,0 · 2×331 · 배경 그라데이션 #F0FCC7→#FAFFEB · 모서리 18 · 그림자 0,6 번짐 16 #000000 12%

### 17 Card=A Check, Layout=Vertical L, Side=Front

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 18 Card=A Check, Layout=Vertical L, Side=Flip to Back  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 19 Card=A Check, Layout=Vertical L, Side=Back  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 세로 쌓기 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%
    - **Body** — 1,1 · 298×472 · 세로 쌓기 간격 24 여백 24/24/24/24
      - **Title** — 25,25 · 250×50 · 세로 쌓기 간격 8
        - **Name row** — 25,25 · 250×25 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM A 체크카드" · "채웠어요"
        - **12월 실적 · 15일 기준** "12월 실적 · 15일 기준" — 25,58 · 111×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
      - **Ring wrap** — 25,99 · 250×152 · 가로 쌓기 정렬 CENTER
        - **Ring** — 74,99 · 152×152
          - 안쪽 글: "목표 대비" · "129%"
      - **Rows** — 25,275 · 250×48 · 세로 쌓기 간격 8
        - **Row 지금 실적** — 25,275 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "지금 실적" · "38.7만 원"
        - **Row 목표** — 25,303 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "목표" · "30만 원"
      - **flex** — 25,347 · 10×1
      - **Note** — 25,372 · 250×37 · 세로 쌓기 간격 16
        - **Divider** — 25,372 · 250×1 · 배경 Line/Normal/Neutral #F1F3F4
        - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 받을 수 있어요" — 25,389 · 171×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 20 Card=A Check, Layout=Vertical L, Side=Flip to Front  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그라데이션 #FFE8ED→#FFF5F7 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 21 Card=K-Pass, Layout=Vertical L, Side=Front

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 22 Card=K-Pass, Layout=Vertical L, Side=Flip to Back  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 23 Card=K-Pass, Layout=Vertical L, Side=Back

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 세로 쌓기 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%
    - **Body** — 1,1 · 298×472 · 세로 쌓기 간격 24 여백 24/24/24/24
      - **Title** — 25,25 · 250×50 · 세로 쌓기 간격 8
        - **Name row** — 25,25 · 250×25 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM K-패스 카드" · "부족 예상"
        - **12월 실적 · 15일 기준** "12월 실적 · 15일 기준" — 25,58 · 111×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
      - **Ring wrap** — 25,99 · 250×152 · 가로 쌓기 정렬 CENTER
        - **Ring** — 74,99 · 152×152
          - 안쪽 글: "월말 예상 부족" · "2.5만 원"
      - **Rows** — 25,275 · 250×76 · 세로 쌓기 간격 8
        - **Row 지금 실적** — 25,275 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "지금 실적" · "13.3만 원"
        - **Row 월말 예상** — 25,303 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "월말 예상" · "27.5만 원"
        - **Row 목표** — 25,331 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "목표" · "30만 원"
      - **flex** — 25,375 · 10×1
      - **Note** — 25,400 · 250×37 · 세로 쌓기 간격 16
        - **Divider** — 25,400 · 250×1 · 배경 Line/Normal/Neutral #F1F3F4
        - **채우면 다음 달 7,016원 할인받아요** "채우면 다음 달 7,016원 할인받아요" — 25,417 · 205×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 24 Card=K-Pass, Layout=Vertical L, Side=Flip to Front  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그라데이션 #F0FCC7→#FAFFEB · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 25 Card=Travel, Layout=Vertical L, Side=Front  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 26 Card=Travel, Layout=Vertical L, Side=Flip to Back  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그림 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%

### 27 Card=Travel, Layout=Vertical L, Side=Back  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 0,0 · 300×474 · 세로 쌓기 · 배경 Static/White #FFFFFF · 테두리 1 Line/Normal/Neutral #F1F3F4 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%
    - **Body** — 1,1 · 298×472 · 세로 쌓기 간격 24 여백 24/24/24/24
      - **Title** — 25,25 · 250×50 · 세로 쌓기 간격 8
        - **Name row** — 25,25 · 250×25 · 가로 쌓기 간격 8/CENTER
          - 안쪽 글: "iM 트래블 카드" · "채웠어요"
        - **12월 실적 · 15일 기준** "12월 실적 · 15일 기준" — 25,58 · 111×17 · 글자 Noto Sans KR Regular 12/×1.4 Label/Assistive #B4B4B4
      - **Ring wrap** — 25,99 · 250×152 · 가로 쌓기 정렬 CENTER
        - **Ring** — 74,99 · 152×152
          - 안쪽 글: "목표 대비" · "287%"
      - **Rows** — 25,275 · 250×48 · 세로 쌓기 간격 8
        - **Row 지금 실적** — 25,275 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "지금 실적" · "86.2만 원"
        - **Row 목표** — 25,303 · 250×20 · 가로 쌓기 간격 8 정렬 SPACE_BETWEEN
          - 안쪽 글: "목표" · "30만 원"
      - **flex** — 25,347 · 10×1
      - **Note** — 25,372 · 250×37 · 세로 쌓기 간격 16
        - **Divider** — 25,372 · 250×1 · 배경 Line/Normal/Neutral #F1F3F4
        - **다음 달 할인을 받을 수 있어요** "다음 달 할인을 받을 수 있어요" — 25,389 · 171×20 · 글자 Noto Sans KR Regular 14/×1.4 Label/Alternative #9E9E9E

### 28 Card=Travel, Layout=Vertical L, Side=Flip to Front  (화면에선 안 씀)

- 부품 원본 · 0,0 · 300×474 · 누르면 동작 있음(화면 전환 표)
- 안쪽 구성:
  - **Face** — 149,0 · 2×474 · 배경 그라데이션 #DBF5ED→#F2FCF7 · 모서리 21 · 그림자 0,6 번짐 16 #000000 12%
