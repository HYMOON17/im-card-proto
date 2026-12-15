# Control/Amount Toggle

- 원본: 3 Component › 3 Selection and Input · 노드 `12:94`
- 그림 출처: 3 Component › 3 Selection and Input (12-12에 받은 3_selection_input.png, 지금과 다를 수 있음)
- 변형 축: **On** = True / False
- 쓰는 변형 2개 / 전체 2개

## 쓰는 화면

- Prototype(12-08) › C. 상태 예시 (Instance 속성만 변경) › State Examples (2번)

## 변형

### 01 On=True

![On=True](<01 On=True.png>)

- 부품 원본 · 0,0 · 72×26 · 가로 쌓기 간격 6 여백 2/2/2/8/CENTER · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Background** — 0,0 · 72×26 · 배경 Static/White #FFFFFF · 모서리 999 (Radius/Chip) · 투명도 28%
  - **Label** "금액" — 8,4 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Static/White #FFFFFF
  - **Switch** — 37,2 · 33×22 · 가로 쌓기 여백 0/8/0/8/CENTER · 배경 Static/White #FFFFFF · 모서리 999 (Radius/Chip)
    - **State Text** "ON" — 45,6 · 17×15 · 글자 Caption 2/Bold = Inter Regular 12/100% Label/Strong #1A1A1A

### 02 On=False

![On=False](<02 On=False.png>)

- 부품 원본 · 0,0 · 78×26 · 가로 쌓기 간격 6 여백 2/2/2/8/CENTER · 모서리 999 (Radius/Chip)
- 안쪽 구성:
  - **Background** — 0,0 · 78×26 · 배경 Static/White #FFFFFF · 모서리 999 (Radius/Chip) · 투명도 28%
  - **Label** "금액" — 8,4 · 23×18 · 글자 Caption 1/Medium = Inter Regular 12/100% Static/White #FFFFFF
  - **Switch** — 37,2 · 39×22 · 가로 쌓기 여백 0/8/0/8/CENTER · 테두리 1 Static/White #FFFFFF · 모서리 999 (Radius/Chip)
    - **State Text** "OFF" — 46,6 · 21×15 · 글자 Caption 2/Bold = Inter Regular 12/100% Static/White #FFFFFF
