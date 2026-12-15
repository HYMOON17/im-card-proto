# Feedback/Bottom Sheet

- 원본: 3 Component › 7 Feedback · 노드 `19:227`
- 그림 출처: 3 Component › 7 Feedback (12-12에 받은 7_feedback.png, 지금과 다를 수 있음)
- 켜고 끄는·바꾸는 속성: **Title** (글, 기본 "가정 바꾸기") · **Content** (안쪽 부품 바꾸기)
- 쓰는 변형 1개 / 전체 1개

## 쓰는 화면

- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 가정 바꾸기 (바텀시트)

## 변형

### 01 Feedback/Bottom Sheet

![Feedback/Bottom Sheet](<01 Feedback_Bottom Sheet.png>)

- 부품 원본 · 0,0 · 375×276 · 세로 쌓기 간격 16 여백 12/24/8/24/CENTER · 배경 Background/Elevated/Normal #FFFFFF · 모서리 24 (Radius/Card)
- 안쪽 구성:
  - **Handle** — 170,12 · 36×4 · 배경 Fill/Strong #E0E0E0 · 모서리 999 (Radius/Scale/Full)
  - **Title** "가정 바꾸기" — 24,32 · 327×28 · 글자 Title 3/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Content** — 부품 `Card/Resource/Slot` · 24,76 · 327×120 · 세로 쌓기 여백 20/20/20/20 정렬 CENTER/CENTER · 배경 Fill/Alternative #F5F5F5 · 테두리 1 Line/Normal/Normal #E0E0E0 · 모서리 12 (Radius/Scale/12)
    - 부품 안 글: "Slot · 콘텐츠로 교체"
  - **Primary Button** — 부품 `Button/Button · Variant=Solid, Color=Primary, Size=Large, State=Default, Disable=False` · 24,212 · 327×56 · 가로 쌓기 간격 6 여백 0/24/0/24 정렬 CENTER/CENTER · 배경 Primary/Normal #00A18E · 모서리 16 (Radius/Control)
    - 부품 안 글: "적용하기"
