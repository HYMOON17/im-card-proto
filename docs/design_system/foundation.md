# 디자인 시스템 Foundation (피그마에서 읽음, 2026-12-08)

> 출처: 디자인팀 피그마 "imbank-design-system"을 형석 님 드래프트에 복제한 사본(`toKRotCNC3IJQFErELNlna`), 페이지 `⓪ Foundation`(노드 `5:198`)과 `1 Theme`(노드 `2:4`).
> 읽은 방법: 피그마 연동(MCP)의 변수 정의(`get_variable_defs`)와 레이어 구조(`get_metadata`). **값은 피그마 변수에서 그대로 옮겼고, 추측한 값은 없다.** 피그마 쪽에서 "가정"이라고 적은 값은 그대로 "가정"으로 표시했다.
> 상태: 디자인팀 작업 약 70% 시점. **DESIGN.md(노션 예정)와 대조 전**이다. 대조 체크리스트는 9장.
> 이 문서는 기록이다. 화면 코드는 아직 바꾸지 않았다. 적용할 때는 `docs/ui_guide.md`를 v2로 고친 뒤 `index.html` `:root`만 바꾼다(8장 대응표).

## 1. 원칙 (피그마 원문 요약)

- 화면·컴포넌트에는 **Semantic 변수만** 연결한다. Atomic Palette는 원재료이며 화면에 직접 쓰지 않는다.
- 모드는 Light 하나.
- 표기 규칙: `●` = iM CI·실제 앱 캡처의 원본값, 나머지 단계는 같은 색상에서 명도만 조절한 생성값. `[추가]` = 디자인팀 프롬프트 목록 밖에서 더한 것. "가정" = 캡처에 없어 정한 값.
- 숫자(금액)는 Bold, 단위 "원"은 한 단계 가볍게.

## 2. Atomic Palette

CSS 이름은 `--color-<계열>-<단계>` (예: `--color-teal-40`). Common 0 A52는 `--color-common-0-a52` = `#00000085`(검정 52%).

| 계열 | 단계 → 값 (● = CI·캡처 원본값) |
|---|---|
| Teal | 5 `#001412` · 10 `#002824` · 20 `#005047` · 30 `#00796A` · ● 40 `#00A18E` · ● 50 `#00C4A6` · 60 `#38D0B8` · 70 `#70DBC9` · 80 `#A7E6DA` · ● 90 `#DFF2EC` · ● 95 `#E8F5F1` · 99 `#FAFDFC` |
| Lime | 5 `#0A160D` · 10 `#142B1B` · 20 `#285636` · 30 `#3B8150` · 40 `#4FAC6B` · ● 50 `#63D786` · 60 `#8CDF79` · 70 `#B6E66B` · ● 80 `#DFEE5E` · 90 `#EFF6AE` · 95 `#F7FBD7` · 99 `#FDFEF7` |
| Blue | 5 `#01131E` · 10 `#02263B` · 20 `#054D76` · 30 `#0874B2` · ● 40 `#0A9AED` · ● 45 `#1B9EFC` · ● 50 `#4891FF` · 60 `#68A7FE` · 70 `#89BEFD` · 80 `#A9D4FC` · ● 85 `#B9DFFB` · ● 90 `#DFE9F3` · ● 95 `#EAF6FF` · 99 `#FBFDFF` |
| Green | 5 `#011108` · 10 `#022210` · 20 `#034320` · 30 `#056530` · 40 `#068640` · ● 50 `#08A850` · 60 `#39B973` · 70 `#6BCB96` · 80 `#9CDCB9` · 90 `#CEEEDC` · 95 `#E6F6EE` · 99 `#FAFDFC` |
| Orange | 5 `#1B0C00` · 10 `#351800` · 20 `#6A3000` · 30 `#9F4800` · 40 `#D46000` · ● 45 `#EF6C00` · ● 50 `#FF5A00` · ● 60 `#FFAC0C` · 70 `#FEC048` · ● 80 `#FED585` · 90 `#FEEAC2` · 95 `#FFF4E0` · 99 `#FFFDF9` |
| Neutral | 5 `#0D0D0D` · ● 10 `#1A1A1A` · ● 15 `#222222` · 20 `#303030` · 30 `#4B4B4B` · ● 40 `#666666` · ● 45 `#757575` · 50 `#838383` · ● 60 `#9E9E9E` · 70 `#B4B4B4` · 80 `#CACACA` · ● 90 `#E0E0E0` · ● 94 `#F0F3F3` · ● 95 `#F1F3F4` · ● 96 `#F5F5F5` · 99 `#FCFCFC` |
| Common | 0 `#000000` · 100 `#FFFFFF` · 0 A52 `#000000 52%` |
| Accent | Purple `#9D22B1` · Cyan `#1AB2D4` · Benefit Green `#17C37B` · Red `#E5383B` |

## 3. Semantic Variables (화면에서 쓰는 것)

CSS 이름은 피그마 변수의 코드 이름 그대로다(괄호 안). Spacing·Radius의 CSS 이름 3개(`--spacing-*`, `--radius-control/card/chip`)는 피그마가 코드 이름을 돌려주지 않아 같은 규칙으로 붙인 것이다.

| 변수 (CSS 이름) | 값 | 설명 (피그마 원문) |
|---|---|---|
| Primary/Brand (`--primary-brand`) | Teal/50 · #00C4A6 | CI 민트 #00C4A6. 로고·포인트 아이콘·민트 FAB. 본문 텍스트 금지 ← Color/Teal/50 |
| Primary/Normal (`--primary-normal`) | Teal/40 · #00A18E | 앱 버튼 #00A18E. 하단 CTA·선택 칩·활성 탭 밑줄. 텍스트는 18pt Bold 이상만 ← Color/Teal/40 |
| Primary/Strong (`--primary-strong`) | Teal/30 · #00796A | Primary Pressed 상태 (생성값, 가정) ← Color/Teal/30 |
| Primary/Heavy (`--primary-heavy`) | Teal/20 · #005047 | 가장 진한 틸. 틸 위 강조 (생성값, 가정) ← Color/Teal/20 |
| Primary/Tinted (`--primary-tinted`) | Teal/90 · #DFF2EC | [추가] 연한 틸 버튼 배경 #DFF2EC (가계부 소비분석 버튼) ← Color/Teal/90 |
| Primary/Subtle (`--primary-subtle`) | Teal/95 · #E8F5F1 | [추가] 표 헤더·연한 강조 배경 #E8F5F1 ← Color/Teal/95 |
| Accent/Lime (`--accent-lime`) | Lime/50 · #63D786 | CI 그라데이션 중간색 #63D786. 일러스트·강조 포인트 ← Color/Lime/50 |
| Accent/Lime Light (`--accent-lime-light`) | Lime/80 · #DFEE5E | CI 그라데이션 끝색 #DFEE5E. 일러스트·강조 포인트 ← Color/Lime/80 |
| Analysis/Normal (`--analysis-normal`) | Blue/50 · #4891FF | 분석 톤 블루 #4891FF. 세그먼트 선택·헤드라인 강조 단어(24pt Bold)·월 선택 배너 ← Color/Blue/50 |
| Analysis/Chart (`--analysis-chart`) | Blue/45 · #1B9EFC | 차트 주 데이터 #1B9EFC (라인·도넛 1위) ← Color/Blue/45 |
| Analysis/Chart Light (`--analysis-chart-light`) | Blue/85 · #B9DFFB | 차트 보조 데이터 #B9DFFB (2위) ← Color/Blue/85 |
| Analysis/Chart Pale (`--analysis-chart-pale`) | Blue/90 · #DFE9F3 | 차트 보조 데이터 #DFE9F3 (3~4위) ← Color/Blue/90 |
| Analysis/Background (`--analysis-background`) | Blue/95 · #EAF6FF | 안내 배너·펼친 아코디언 배경 #EAF6FF ← Color/Blue/95 |
| MyData/Asset (`--mydata-asset`) | Green/50 · #08A850 | 마이데이터 자산 요약 카드·강조 숫자 #08A850 ← Color/Green/50 |
| MyData/Spend (`--mydata-spend`) | Blue/40 · #0A9AED | 마이데이터 소비 요약 카드·강조 숫자 #0A9AED ← Color/Blue/40 |
| MyData/Loan (`--mydata-loan`) | Orange/50 · #FF5A00 | 마이데이터 대출 요약 카드·강조 숫자 #FF5A00 ← Color/Orange/50 |
| Label/Strong (`--label-strong`) | Neutral/10 · #1A1A1A | 헤드라인·금액 #1A1A1A ← Color/Neutral/10 |
| Label/Normal (`--label-normal`) | Neutral/15 · #222222 | 본문 #222222 ← Color/Neutral/15 |
| Label/Neutral (`--label-neutral`) | Neutral/45 · #757575 | 보조 설명·캡션 #757575 ("동일 금융자산 규모 기준") ← Color/Neutral/45 |
| Label/Alternative (`--label-alternative`) | Neutral/60 · #9E9E9E | 비활성 토글 텍스트·축 라벨·순번 #9E9E9E ← Color/Neutral/60 |
| Label/Assistive (`--label-assistive`) | Neutral/70 · #B4B4B4 | placeholder 등 더 약한 텍스트 (생성값, 가정) ← Color/Neutral/70 |
| Label/Disable (`--label-disable`) | Neutral/60 · #9E9E9E | 비활성 버튼 텍스트 #9E9E9E (캡처 없음, DESIGN.md 가정 따름) ← Color/Neutral/60 |
| Background/Normal/Normal (`--background-normal-normal`) | Common/100 · #FFFFFF | 흰 배경. 분석 화면·카드·시트 ← Color/Common/100 |
| Background/Normal/Alternative (`--background-normal-alternative`) | Neutral/94 · #F0F3F3 | 홈·상품·혜택 화면 배경 #F0F3F3 (기본 톤) ← Color/Neutral/94 |
| Background/Section Gap (`--background-section-gap`) | Neutral/96 · #F5F5F5 | 분석 화면 섹션 사이 20pt 띠 #F5F5F5 ← Color/Neutral/96 |
| Background/Elevated/Normal (`--background-elevated-normal`) | Common/100 · #FFFFFF | 떠 있는 표면(카드·바텀시트·다이얼로그) 흰색 ← Color/Common/100 |
| Interaction/Inactive (`--interaction-inactive`) | Neutral/60 · #9E9E9E | 비활성 아이콘·미선택 하단 탭 #9E9E9E ← Color/Neutral/60 |
| Interaction/Disable (`--interaction-disable`) | Neutral/95 · #F1F3F4 | 비활성 버튼 배경 #F1F3F4 (캡처 없음, 가정) ← Color/Neutral/95 |
| Line/Normal/Normal (`--line-normal-normal`) | Neutral/90 · #E0E0E0 | 리스트 구분선·토글/태그 테두리 #E0E0E0 ← Color/Neutral/90 |
| Line/Normal/Neutral (`--line-normal-neutral`) | Neutral/95 · #F1F3F4 | 더 옅은 구분선 #F1F3F4 ← Color/Neutral/95 |
| Line/Normal/Alternative (`--line-normal-alternative`) | Neutral/96 · #F5F5F5 | 가장 옅은 구분선 #F5F5F5 ← Color/Neutral/96 |
| Line/Solid/Normal (`--line-solid-normal`) | Neutral/10 · #1A1A1A | 활성 탭 2pt 검정 밑줄 등 진한 선 #1A1A1A ← Color/Neutral/10 |
| Status/Positive (`--status-positive`) | Green/50 · #08A850 | 가정값: 캡처에 상태색 없음. 성공·충족 = 자산 초록 재사용 ← Color/Green/50 |
| Status/Cautionary (`--status-cautionary`) | Orange/60 · #FFAC0C | 가정값: 주의·부족 예상 = #FFAC0C ← Color/Orange/60 |
| Status/Negative (`--status-negative`) | Accent/Red · #E5383B | 가정값: 오류·위험 = #E5383B (일반 금융앱 기준) ← Color/Accent/Red |
| Accent/Benefit (`--accent-benefit`) | Accent/Benefit Green · #17C37B | 혜택 탭 "혜택도~착!" 필 #17C37B ← Color/Accent/Benefit Green |
| Accent/Promo (`--accent-promo`) | Accent/Cyan · #1AB2D4 | 하단 프로모션 띠 #1AB2D4 (근사) ← Color/Accent/Cyan |
| Accent/Call (`--accent-call`) | Accent/Purple · #9D22B1 | 전화상담 FAB #9D22B1 ← Color/Accent/Purple |
| Accent/Loan Highlight (`--accent-loan-highlight`) | Orange/45 · #EF6C00 | 대출관리 강조 숫자 #EF6C00 ("55%") ← Color/Orange/45 |
| Inverse/Primary (`--inverse-primary`) | Teal/60 · #38D0B8 | 어두운 배경 위 틸 (생성값, 가정) ← Color/Teal/60 |
| Inverse/Background (`--inverse-background`) | Neutral/15 · #222222 | 토스트 등 어두운 배경 #222222 (가정) ← Color/Neutral/15 |
| Inverse/Label (`--inverse-label`) | Common/100 · #FFFFFF | 어두운 배경 위 텍스트 흰색 ← Color/Common/100 |
| Static/White (`--static-white`) | Common/100 · #FFFFFF | 모드와 상관없이 항상 흰색 (버튼 위 글자 등) ← Color/Common/100 |
| Static/Black (`--static-black`) | Common/0 · #000000 | 모드와 상관없이 항상 검정 ← Color/Common/0 |
| Fill/Normal (`--fill-normal`) | Neutral/95 · #F1F3F4 | 미선택 칩·보조 버튼·검색창 배경 #F1F3F4 ← Color/Neutral/95 |
| Fill/Strong (`--fill-strong`) | Neutral/90 · #E0E0E0 | 더 진한 채움 #E0E0E0 (스켈레톤 등) ← Color/Neutral/90 |
| Fill/Alternative (`--fill-alternative`) | Neutral/96 · #F5F5F5 | 옅은 채움 #F5F5F5 ← Color/Neutral/96 |
| Material/Dimmer (`--material-dimmer`) | Common/0 A52 · #000000 52% | 바텀시트·카테고리 시트 뒤 딤 (검정 52%, 가정) ← Color/Common/0 A52 |
| Spacing/Screen Padding (`--spacing-screen-padding`) | Spacing/24 · 24 | 화면 좌우 여백 24 ← Spacing/24 |
| Spacing/Section Gap (`--spacing-section-gap`) | Spacing/20 · 20 | 섹션 사이 간격 20 (분석 화면 회색 띠 높이와 같음) ← Spacing/20 |
| Spacing/Item Gap (`--spacing-item-gap`) | Spacing/12 · 12 | 카드·항목 사이 간격 12 (홈·상품 카드 사이) ← Spacing/12 |
| Radius/Control (`--radius-control`) | Radius/16 · 16 | CTA 버튼·입력 박스·표 컨테이너 16 ← Radius/16 |
| Radius/Card (`--radius-card`) | Radius/24 · 24 | 메인 흰 카드·바텀 영역 상단 24 ← Radius/24 |
| Radius/Chip (`--radius-chip`) | Radius/Full · 999 | 칩·세그먼트 토글·금액 ON 토글 pill ← Radius/Full |

## 4. Typography

글꼴: 피그마 스타일 정의는 **Pretendard**. 피그마 캔버스에서는 Pretendard를 못 불러와 Noto Sans KR로 보인다(디자인팀 메모). 프로토타입은 Pretendard 파일을 HTML에 넣는 방향(12-08 형석 의견, decisions 기록 예정).

| 스타일 | 크기 | 굵기 | 행간 | 자간 | 쓰는 곳 (피그마 원문) |
|---|---|---|---|---|---|
| Display 1/Bold | 28 | 700 | 135% | −1% | 상품 상세 히어로 타이틀 ("iM 세븐캐시백 카드") |
| Headline 1/Bold | 24 | 700 | 140% | −1% | 분석 2줄 헤드라인, 금액 강조, 월 선택 배너 |
| Title 3/Bold | 20 | 700 | 140% | −0.5% | 섹션 제목 ("소비 Top3", "오늘의 혜택"), 월 선택 박스 값 |
| Heading 2/Medium | 18 | 500 | 140% | −0.5% | 상단 탭 라벨, 내비 타이틀 |
| Heading 2/Bold | 18 | 700 ⚠ | 140% | −0.5% | [추가] 하단 고정 CTA 버튼 글자 (DESIGN.md 4-1: 18 Bold) |
| Body 1/Normal/Regular | 17 | 400 | 150% | 0 | 리스트 항목, 범례 카테고리, 안내 배너 2줄 |
| Body 1/Normal/Bold | 17 | 700 | 150% | 0 | 금액, 상품명(추천 리스트), 랭킹 금액 |
| Body 2/Normal/Regular | 15 | 400 | 150% | 0 | 일반 본문, 빈 상태 문구, 텍스트 버튼 |
| Body 2/Normal/Bold | 15 | 700 | 150% | 0 | [추가] 카드 상품 행의 카드 이름 |
| Label 1/Normal/Regular | 14 | 400 | 145% | 0 | [추가] 추천 리스트 기관명·혜택 한 줄 |
| Caption 1/Regular | 13 | 400 | 140% | 0 | 보조 설명·기준 문구, 축 라벨 |
| Caption 1/Medium | 13 | 500 | 140% | 0 | [추가] 작은 보조 버튼(가입·내역·연결), 칩 글자 |
| Caption 2/Regular | 11 | 400 | 135% | 0 | 태그, 차트 축 보조, 아주 작은 라벨 |

- ⚠ **Heading 2/Bold 불일치**: 이름·설명은 Bold인데 피그마 스타일 실제 값은 `Regular 400`이다. 이름과 DESIGN.md 4-1을 따라 700으로 적었다. 디자인팀 확인 필요.
- 자간: 피그마 변수는 `-1`, `-0.5`로만 돌려준다. 캔버스 설명이 "%"라서 퍼센트로 적었다 → CSS로는 `-0.01em`, `-0.005em`.
- 굵기는 400·500·700 세 가지.

## 5. Spacing · Radius

- 4pt 그리드. 간격 단계: 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48.
- 화면 좌우 24, 카드 안쪽 20, 카드·항목 사이 12, 섹션 사이 20.
- 모서리 단계: 0, 4, 8, 12, 16, 20, 24, Full(999). 버튼·입력·표 16, 메인 카드·바텀 영역 위쪽 24, 칩·세그먼트·토글 Full.

## 6. Shadow

| 이름 | 값 (x y blur, 검정 투명도) | CSS | 출처 |
|---|---|---|---|
| Shadow/Normal/Xsmall | 0 1 4, 4% | `0 1px 4px rgba(0,0,0,.04)` | 가정 |
| Shadow/Normal/Small | 0 2 12, 6% | `0 2px 12px rgba(0,0,0,.06)` | **DESIGN.md 값** (카드) |
| Shadow/Normal/Medium | 0 4 16, 12% | `0 4px 16px rgba(0,0,0,.12)` | 가정 |
| Shadow/Normal/Large | 0 −4 24, 12% | `0 -4px 24px rgba(0,0,0,.12)` | 가정 (위쪽 그림자: 바텀시트·하단 고정 영역용으로 보임) |

## 7. Theme 페이지 (참고)

- **로고 6종** (`Logo/Wordmark KR·EN`, `Logo/Symbol Wordmark KR·EN Horizontal·Vertical`): iM CI 원본(iM Bank.ai)에서 변환. "다시 그리지 말고 비율·색 변경 금지, 크기만 조절". 지금 프로토타입은 "iM" 글자만 쓰고 로고 이미지는 넣지 않는다(ui_guide 6장) → iM뱅크 의뢰 작업이므로 공식 로고 사용 여부를 정해야 한다. 쓰면 SVG로 받아 `assets/`에 두고 build.py가 넣는다.
- **아이콘 30종** (24px 라인, 두께 2, 둥근 끝): Arrow Left, Chevron Right/Down/Up, Menu, Home, Search, Heart, Heart Filled, Close, Refresh, Phone, Chatbot, Plus, Check, Alert, Info, Gift, Bag, Calendar, Book, More, Trophy, Settings, Card, Education, Bus, Food, Music, Loading. 지금 ui_guide 7장(인라인 SVG, 두께 2, 24px)과 규격이 같아서 SVG만 바꿔 끼우면 된다.
- **일러스트**: 3D 일러스트·카드 실물은 새로 그리지 않고 캡처에서 잘라 넣거나 회색 Placeholder (디자인팀 작업 2~3 예정).

## 8. 지금 프로토타입 변수 → Semantic 대응 (적용할 때 쓰는 표, 제안)

| 지금 (`index.html` :root) | 지금 값 | 바꿀 Semantic | 새 값 | 메모 |
|---|---|---|---|---|
| `--im-primary` (버튼·탭·핵심 금액) | #076B54 | 버튼·채움: `--primary-normal` / 글자: `--primary-strong` | #00A18E / #00796A | Normal은 흰 바탕 대비 3.24:1이라 18px Bold 미만 글자에 못 씀 |
| `--im-accent` ("충족" 배지 배경, 가정 막대) | #55C888 | `--accent-lime` | #63D786 | 확정/가정 막대 구분은 Primary/Normal + Lime 빗금 |
| `--im-soft` (게이지 바탕, 보조 버튼) | #C9DCD5 | 게이지 바탕 `--fill-strong`, 보조 버튼 `--fill-normal` | #E0E0E0 / #F1F3F4 | |
| `--im-bg` (앱 바깥) | #E6E7E8 | (Semantic 없음) `--color-neutral-90` | #E0E0E0 | PC에서 폰 틀 바깥만 |
| `--im-surface` (화면 바탕) | #F8F9F8 | `--background-normal-alternative` | #F0F3F3 | 홈·상품 화면 톤 |
| `--im-white` (카드) | #FFFFFF | `--background-elevated-normal` | #FFFFFF | 그림자 Small |
| `--im-text` (본문) | #22352E | `--label-normal` (금액·제목은 `--label-strong`) | #222222 / #1A1A1A | |
| `--im-muted` (보조 글자, 판단 보류 배지) | #5C6B66 | `--label-neutral` | #757575 | |
| `--im-line` (구분선) | #D5DDDA | `--line-normal-normal` | #E0E0E0 | |
| `--im-negative` (손실 −) | #C0392B | `--status-negative` | #E5383B | 흰 바탕 4.23:1 (본문 크기 기준 4.5 약간 미달) |
| `--im-warning` (부족 예상 배지) | #D9822B | 배지 바탕 `--status-cautionary`, 글자는 더 진한 색 필요 | #FFAC0C | 흰 바탕 1.88:1 → 글자로 못 씀. 글자는 Orange/30 #9F4800(6.17:1) 제안 |
| (없음) 충족 배지 글자 | — | `--status-positive` | #08A850 | 흰 바탕 3.12:1 → 글자는 Green/40 #068640(4.68:1) 제안 |
| (없음) 바텀시트 딤 | 코드에 직접 | `--material-dimmer` | 검정 52% | |
| (없음) 토스트 바탕 | 코드에 직접 | `--inverse-background` | #222222 | |
| 글자 4단계 `--fs-*` | 28/18/15/13 | 4장 13단계 | | 우리 화면에 필요한 것: 28, 24, 20, 18(M·B), 17(R·B), 15(R·B), 13(R·M) |
| 간격 `--sp1~5` | 8·16·24·32·40 | 5장 4pt 단계 | | 화면 좌우 16 → 24, 카드 사이 16 → 12 |
| `--radius` | 16 하나 | control 16 / card 24 / chip Full | | |

S2 추천·S3 연말정산 막대처럼 계열을 나누는 차트는 Analysis 계열(`--analysis-chart` → `-light` → `-pale`)을 쓰는 안이 피그마 의도와 맞다. ui_guide 3장 "데이터 색" 순서를 v2에서 다시 정한다.

## 9. DESIGN.md 대조 체크리스트 (노션에 올라오면)

- [ ] Semantic 변수 이름·값이 3장과 같은가 (특히 "가정" 표시 값: Primary/Strong·Heavy, Label/Assistive·Disable, Interaction/Disable, Status 3종, Inverse, Dimmer)
- [ ] Heading 2/Bold 굵기 (피그마 실제 400 vs 이름·DESIGN.md 4-1 700)
- [ ] 자간 단위 (% 인지 px 인지)
- [ ] Shadow Xsmall·Medium·Large (피그마는 가정값)
- [ ] 상태색 글자 대비 처리 방침 (Cautionary·Positive·Primary/Normal을 작은 글자에 쓸 때 어떤 진한 색으로 바꾸는지)
- [ ] 글꼴: Pretendard 지정 여부와 굵기 3종(400·500·700)
- [ ] 로고 사용 범위 (헤더에 공식 워드마크를 쓸지)
- [ ] 하단 탭 개수 (피그마 예시는 5개, 프로토타입 기능은 3개)

## 10. 다시 읽을 때 (호출 아끼기)

피그마 계정이 무료(Starter)·View 좌석이라 연동 호출 횟수가 적을 수 있다. 디자인팀 완료 후 사본을 다시 복제했으면 아래 순서로 최소 호출만 한다.

1. `get_metadata` (nodeId 없이) → 페이지 id 확인. 12-08 사본 기준: `⓪ Foundation` = `2:9`, `1 Theme` = `2:4`, `2 Element` = `2:5`, `3 Component` = `2:6`, `③ Component Guidelines` = `2:10`, `Screens – Prototype` = `2:13`.
2. `get_variable_defs` (Foundation 최상위 프레임, 12-08 기준 `5:198`) → 색·글자·모서리·그림자 값 전체. **페이지 id에는 쓰면 안 된다**(선택 없음 오류).
3. 바뀐 값만 이 문서에 반영하고 맨 위 날짜를 고친다.
