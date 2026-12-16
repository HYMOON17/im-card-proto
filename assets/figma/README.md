# 피그마에서 가져온 그림 자료 (12-12, Batch 1)

> **12-16 새 버전은 [`assets/figma_1216/`](../figma_1216/README.md)에 따로 있다** (UI팀 수정본, 섹션 12개·화면 137개). 차이는 [CHANGES.md](../figma_1216/CHANGES.md). 이 폴더는 12-15 .fig 기준 그대로 둔다(로고·아이콘 SVG·플로우차트 등 안 바뀐 자료는 계속 여기 것을 쓴다).

출처: 디자인팀 피그마 "imbank-design-system (복사)" `mWbM5U7UXXZFcgwXtHutys`(SIVC 사본과 같은 내용). 파일 이름 ↔ 피그마 노드 번호를 아래에 적었다. 피그마가 바뀌면 같은 노드에서 다시 받는다.

## 로고 `logo/` — 1 Theme › Logo (5:94)

피그마 규칙 원문: "iM CI 원본(iM Bank.ai)에서 변환한 공식 로고 6종. **다시 그리지 말고, 비율·색 변경 금지.** 크기만 조절해서 쓰세요."

| 파일 | 피그마 이름 | 노드 | 원래 크기 |
|---|---|---|---|
| `wordmark-kr.svg` | Logo/Wordmark KR | 5:8 | 291×85 |
| `wordmark-en.svg` | Logo/Wordmark EN | 5:17 | 390×85 |
| `symbol-wordmark-kr-h.svg` | Logo/Symbol Wordmark KR Horizontal | 5:35 | 472×85 |
| `symbol-wordmark-en-h.svg` | Logo/Symbol Wordmark EN Horizontal | 5:55 | 568×85 |
| `symbol-wordmark-kr-v.svg` | Logo/Symbol Wordmark KR Vertical | 5:73 | 312×272 |
| `symbol-wordmark-en-v.svg` | Logo/Symbol Wordmark EN Vertical | 5:93 | 410×269 |

받은 SVG에서 피그마 캔버스 배경(회색·흰 사각형 2개)만 지웠다. 로고 도형·색·비율은 그대로다.

## 아이콘 `icons/` — 1 Theme › Icon (8:2)

12-15 확인: 지금 .fig(12-15)의 아이콘 30개와 그려 비교해 모두 같음 → [icons/fig_1215/](icons/fig_1215/README.md) (외곽선 SVG + 비교표, `node tools/fig_icons_check.js`).

24px 라인 아이콘(두께 2, 둥근 끝) 30개. 피그마 원본 선 색은 `#1A1A1A`(Label/Strong)인데, 화면에서 CSS로 색을 바꿀 수 있게 `currentColor`로 저장했다(경로는 그대로). `heart-filled`만 원본 색 `#E5383B`.

| 파일 | 노드 | 파일 | 노드 | 파일 | 노드 |
|---|---|---|---|---|---|
| arrow-left | 8:6 | chevron-right | 8:9 | chevron-down | 8:12 |
| chevron-up | 8:15 | menu | 8:20 | home | 8:23 |
| search | 8:27 | heart | 8:30 | close | 8:34 |
| refresh | 8:38 | phone | 8:41 | chatbot | 8:48 |
| plus | 8:52 | check | 8:55 | alert | 8:60 |
| info | 8:65 | gift | 8:71 | bag | 8:76 |
| calendar | 8:82 | book | 8:85 | more | 8:90 |
| trophy | 8:98 | settings | 8:109 | card | 8:113 |
| education | 8:117 | bus | 8:125 | food | 8:130 |
| music | 8:135 | loading | 8:138 | heart-filled | 8:141 |

한눈에 보기: `docs/design_system/figma/assets_sheet.png`

## 카드 그림

피그마 `Card/Card Image`(44:230)는 회색 자리표시("iM")뿐이고, 피그마 메모는 "카드 실물은 새로 그리지 않아요. 캡처에서 잘라 넣거나 회색 Placeholder로". `assets/cards/README.md`의 기존 규칙("실물 카드 디자인 이미지는 넣지 않는다")과 부딪혀 **Batch 2 전에 결정**한다(`docs/step6_plan.md` 5절).

## 사용

`tools/build.py`가 이 폴더의 SVG를 전달본 HTML 안에 넣는다(Batch 2에서 연결). 외부 주소로 불러오지 않는다.

## 12-15 추가: .fig에서 뽑은 페이지 (Screens v2 등)

`node tools/fig_extract.js "<파일>.fig" [--png <섹션 PNG 폴더>]`로 만든다. 손으로 고치지 않는다(다시 뽑으면 덮어씀).

| 폴더 | 피그마 페이지 |
|---|---|
| [screens_v2/](screens_v2/README.md) | Screens v2 (12.14 기준 화면) — 지금 반영 기준 |
| [flowchart_ia/](flowchart_ia/README.md) | 플로우차트 및 IA (그림은 실제 앱 캡처라 안 올림, 글·연결만) |
| [screens_prototype_1208/](screens_prototype_1208/README.md) | Screens – Prototype (12.08 버전) |
| [video_page1/](video_page1/README.md) | 힉스필드 영상 page1 |
| [updates/](updates/README.md) | Updates |
| [components/](components/README.md) | 부품 68개: 변형별 그림(2배)·구성표·속성·부품 안 움직임(카드 뒤집기, AI 분석 로딩 반복 등)·쓰는 화면 (12-15 2단계) |
| [images/](images/) | 원본 그림 (페이지별) |

뽑은 기록: [extract_log.md](extract_log.md). 어느 자료가 구버전인지는 나중에 `status.md`로 정한다.
