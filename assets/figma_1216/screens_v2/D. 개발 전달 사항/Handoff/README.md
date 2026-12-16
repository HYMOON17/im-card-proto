# Handoff — 화면 구성

- 노드 `204:112` · 1308×2070 (세로 2070 = 스크롤 화면, 첫 화면 812)
- 화면 자체: 0,0 · 1308×2070 · 세로 쌓기 간격 24 여백 64/64/64/64 · 배경 Background/Normal/Normal #FFFFFF
- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이
- 화면 그림: [Handoff.png](<../Handoff.png>)

## 블록 (위 → 아래)

### 01 D. 개발 전달 사항

![D. 개발 전달 사항](<01 D. 개발 전달 사항.png>)

- "D. 개발 전달 사항" — 64,64 · 203×38 · 글자 Display 1/Bold = Noto Sans KR Bold 28/38px Label/Strong #1A1A1A

### 02 프로토타입 수정은 이 페이지의 v2 화면을 

![프로토타입 수정은 이 페이지의 v2 화면을 ](<02 프로토타입 수정은 이 페이지의 v2 화면을.png>)

- "프로토타입 수정은 이 페이지의 v2 화면을 기준으로 해 주세요. 바뀐 화면이 생기면 이 페이지에서 먼저 고치고 알려 드릴게요." — 64,126 · 760×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Neutral #757575

### 03 1. 공통  (틀: Grid)

![1. 공통](<03 1. 공통.png>)

- 64,172 · 378×322 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **1. 공통** "1. 공통" — 92,200 · 54×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 하단 탭: 홈·상품·혜택·전체 (혜택·전** "· 하단 탭: 홈·상품·혜택·전체 (혜택·전체는 비활성)" — 92,238 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 상단: 기존 iM뱅크 헤더(← + 챗봇·홈·검색·메뉴). 화면 제목은 본문에 큰 글씨로** "· 상단: 기존 iM뱅크 헤더(← + 챗봇·홈·검색·메뉴). 화면 제목은 본문에 큰 글씨로" — 92,272 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 금액 표기: 요약은 만 원 단위 소수 1** "· 금액 표기: 요약은 만 원 단위 소수 1자리, 상세 표는 원 단위" — 92,330 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· ⓘ는 아래에서 올라오는 창(바텀시트)으로** "· ⓘ와 접힌 항목은 아래에서 올라오는 창(바텀시트)으로 열기. 바깥 영역·X·닫기로 닫힘" — 92,386 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 문구는 왼쪽 '문구 기준표'를 따르기** "· 문구는 왼쪽 '문구 기준표'를 따르기" — 92,444 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A

### 04 2. 화면 연결  (틀: Grid)

![2. 화면 연결](<04 2. 화면 연결.png>)

- 466,172 · 378×863 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **2. 화면 연결** "2. 화면 연결" — 494,200 · 91×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 상품 › 카드 › '내게 맞는 혜택 찾기** "· 상품 › 카드 › '내게 맞는 혜택 찾기' → A1 로딩(2~3초) → A2" — 494,238 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· A2 카드 누르기 → A3, A3 '카드** "· A2 카드 누르기 → A3, A3 '카드 신청' → 기존 신청 화면" — 494,294 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· A2 '다른 카드도 보기' → 기존 카드** "· A2 '다른 카드도 보기' → 기존 카드 목록(필터 화면)" — 494,352 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 연말정산 '내게 맞는 체크카드 보기' →** "· 연말정산 B2 '내 소비에 맞는 카드 보기' → A2-C (신용카드 먼저 · 연말정산 분석 결과 반영) / · B3 남은 12월 비교 카드 → B4 / B4 '다른 체크카드' → A2-D (체크카드 먼저) / · 배너 구분: 카드 추천 = 카드 이미지 배너 / 계산·비교 = 흰 카드 + 미니 막대" — 494,408 · 322×138 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 연말정산 첫 진입 → B1, 동의 후 →** "· 연말정산 첫 진입 → B1 동의 → B1-1 소득 유형 확인 → B1-3 AI 분석(3.5초) → B2 또는 B3 / · B1 '직접 입력' → B1-2 → B1-3a AI 분석 → B2 또는 B3 / · C1 트래블 카드·B2 보유 카드 → C2-T (실적 채운 상태) / C2 상단 카드 이름 → 카드 선택 시트 / · 페르소나: 김실적(카드 실적 · K-패스 신용 + A체크) / 이소비(iM 카드 없음 · 카드 추천) / 박연말(연말정산 · 기준금액 넘음) — 코드 데모와 같은 설정·숫자 / · 페르소나 밖의 경우: P 섹션 '상황별 화면' 줄 (iM 카드 없음, 카드 연결 안 됨, 실적 0원 등) / · C1 카드 넘기기: 카드 영역 드래그 또는 옆 카드 누르기 → C1-T (Smart animate) / · 홈 '이번 달 카드 실적': 가진 카드 전체 요약, 줄을 누르면 그 카드 실적 상세로 바로 이동" — 494,558 · 322×368 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· B3 '남은 12월' 배너·보유 체크카드 → B4 · C2 '내 소비에 더 맞는 카드 보기' → A2 / H2 대표 카드 → A3** "· B3 '남은 12월' 배너·보유 체크카드 → B4 / · C2 '내 소비에 더 맞는 카드 보기' → A2 / H2 대표 카드 → A3" — 494,938 · 322×69 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 05 3. 상태에 따라 달라지는 것  (틀: Grid)

![3. 상태에 따라 달라지는 것](<05 3. 상태에 따라 달라지는 것.png>)

- 64,1059 · 378×358 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **3. 상태에 따라 달라지는 것** "3. 상태에 따라 달라지는 것" — 92,1087 · 199×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 연말정산: 기준금액 전(B2) / 넘은 ** "· 연말정산: 기준금액 전(B2) / 넘은 뒤(B3) 두 가지 / · 소득 유형: 근로소득자 → B2·B3 / 근로+사업 → 한 줄 안내 후 B2·B3 / 사업소득자 → B1-1b 안내 (카드 소득공제 대상 아님)" — 92,1125 · 322×92 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· '지금까지 예상 소득공제'는 기준금액을 ** "· '지금까지 예상 소득공제'는 기준금액을 넘은 뒤에만 표시" — 92,1229 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 3단계 결제 안내(신용 → 체크 → 다시** "· B2·B3 '내 상태' 카드: 지금 상태만 표시 / 기준금액 전 = 신용카드 혜택, 넘은 뒤 = 체크카드 공제" — 92,1285 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 카드 실적: 충족 / 부족 예상 배지와 ** "· 카드 실적 바 색: 주황 = 인정 실적, 연한 주황 = 월말 예상, 초록 = 달성" — 92,1343 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 06 4. 기본으로 접어 두는 것  (틀: Grid)

![4. 기본으로 접어 두는 것](<06 4. 기본으로 접어 두는 것.png>)

- 466,1059 · 378×219 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **4. 기본으로 접어 두는 것** "4. 기본으로 접어 두는 것" — 494,1087 · 182×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 어떻게 계산했나요 · 계산에서 뺀 혜택 ** "· 어떻게 계산했나요 · 계산에서 뺀 혜택 (A3)" — 494,1125 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 분류하지 못한 결제 · 월별 사용금액 (** "· 분류하지 못한 결제 · 월별 사용금액 (B2·B3)" — 494,1159 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 실적에서 빠진 결제 · 혜택 영역별 한도** "· 실적에서 빠진 결제 · 혜택 영역별 한도 (C2)" — 494,1193 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 카드 사용분만 계산한다는 안내 (B2·B** "· 안내사항 (B2·B3 맨 아래)" — 494,1227 · 322×23 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 07 5. 새로 계산해야 하는 값  (틀: Grid)

![5. 새로 계산해야 하는 값](<07 5. 새로 계산해야 하는 값.png>)

- 64,1441 · 378×565 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **5. 새로 계산해야 하는 값** "5. 새로 계산해야 하는 값" — 92,1469 · 182×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 줄어드는 세금 = 늘어난 소득공제 × 세** "· 줄어드는 세금 = 늘어난 소득공제 × 세율(지방세 포함)" — 92,1507 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 체크카드로 바꿀 때 줄어드는 신용카드 할** "· 체크카드로 바꿀 때 줄어드는 신용카드 할인 혜택" — 92,1563 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 내 상태(기준금액 전 / 넘은 뒤) 판단 · 소득 유형: 홈택스 소득 자료로 근로 / 사업 / 근로+사업 미리 선택** "· 내 상태(기준금액 전 / 넘은 뒤) 판단 / · 소득 유형: 홈택스 소득 자료로 근로 / 사업 / 근로+사업 미리 선택" — 92,1597 · 322×69 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 공제 기준금액 도달 예상 (기준금액 전 ** "· 공제 기준금액 도달 예상 (기준금액 전 화면)" — 92,1678 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 공제 기준금액 도달 예상 (기준금액 전 ** "· B4 "줄어드는 신용카드 할인" 6,000원은 예시값(60만 원 × 1%). 실제는 사용자가 가진 신용카드 할인율로 계산" — 92,1712 · 322×69 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 공제 기준금액 도달 예상 (기준금액 전 ** "· 줄어드는 세금 = 늘어난 소득공제 9만 원 × 한계세율(예시 16.5%) ≈ 1.5만 원" — 92,1793 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 공제 기준금액 도달 예상 (기준금액 전 ** "· C1 "2.5만 원 부족" = 목표 30만 − 월말 예상 274,866원(일평균 × 말일). C2 코치 문구의 25,134원도 같은 값" — 92,1851 · 322×69 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A
  - **· 공제 기준금액 도달 예상 (기준금액 전 ** "· E 경로: B1·B1-1은 첫 진입만, 이후 홈 진입 시 기준금액 상태로 B2/B3 분기" — 92,1932 · 322×46 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/×1.5 Label/Strong #1A1A1A

### 08 6. 빼는 것  (틀: Grid)

![6. 빼는 것](<08 6. 빼는 것.png>)

- 466,1441 · 378×206 · 세로 쌓기 간격 12 여백 28/28/28/28 · 배경 Background/Normal/Alternative #F0F3F3 · 모서리 20
- 안쪽 구성:
  - **6. 빼는 것** "6. 빼는 것" — 494,1469 · 75×26 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/26px Label/Strong #1A1A1A
  - **· 가정 바꾸기 창, 순위 표시, 결제 전 ** "· 가정 바꾸기 창, 순위 표시, 결제 전 비교 버튼" — 494,1507 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· B1의 건강보험·국민연금 항목** "· B1의 건강보험·국민연금 항목" — 494,1541 · 322×22 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
  - **· 카드 이미지는 회색 자리 대신 실제 카드** "· 카드 이미지는 회색 자리 대신 실제 카드 이미지로 교체" — 494,1575 · 322×44 · 글자 Body 2/Normal/Regular = Noto Sans KR Regular 15/22px Label/Strong #1A1A1A
