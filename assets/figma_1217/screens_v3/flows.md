# 화면 전환 표 — Screens v3

- 피그마 프로토타입 연결(화살표)을 그대로 옮긴 표. 누르는 곳 = 피그마 레이어 이름
- "(… 안)" = 부품(인스턴스) 안에 있는 연결
- 연결 87개 (화면 16개)

## 공통 (5개 이상 화면에 같은 연결)

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 | 화면 수 |
|---|---|---|---|---|---|
| Icon/Arrow Left (Navigation/iM Header 안) | 누르기 | 뒤로 | (이전 화면) |  | 12 |
| Icon/Chatbot (Navigation/iM Header 안) | 누르기 | 겹쳐 띄우기(시트) | 시트 · 기존 화면 | 아래에서 올라옴 0.3초 GENTLE_SPRING | 12 |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (김실적) | 페이드 0.3초 OUT_CUBIC | 6 |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (김실적) | 페이드 0.3초 OUT_CUBIC | 6 |

## 화면별

- 움직임 = 피그마 프로토타입 전환 방식 · 시간 · 속도 곡선

### V3 · B1 정보 제공 동의

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | H0 iM뱅크 홈 | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Icon/Chevron Right | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 동의 내용 · 국세청 | 아래에서 올라옴 0.3초 GENTLE_SPRING |
| Secondary Button (Button/Bottom CTA 안) | 누르기 | 화면 이동 | B1-2 직접 입력 | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Primary Button (Button/Bottom CTA 안) | 누르기 | 화면 이동 | B1-1 소득 유형 확인 | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |

### V3 · 시트 · 동의 내용 · 국세청

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Dim (닫기) | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Close | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Button 확인 | 누르기 | 창 닫기 | (시트 닫힘) |  |

### V3 · B2 연말정산 · 기준금액 전

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P1 홈 · iM뱅크 홈 | 페이드 0.3초 OUT_CUBIC |
| Frame | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 다른 카드사 카드 더하기 | 아래에서 올라옴 0.3초 GENTLE_SPRING |
| 안내사항 | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 안내사항 | 아래에서 올라옴 0.3초 GENTLE_SPRING |

### V3 · B3 연말정산 · 기준금액 넘은 뒤

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P3 홈 · 박연말 | 페이드 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (박연말) | 페이드 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (박연말) | 페이드 0.3초 OUT_CUBIC |
| Frame | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 다른 카드사 카드 더하기 | 아래에서 올라옴 0.3초 GENTLE_SPRING |
| 안내사항 | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 안내사항 | 아래에서 올라옴 0.3초 GENTLE_SPRING |

### V3 · 시트 · 다른 카드사 카드 더하기

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Dim (닫기) | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Close | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Button 나중에 | 누르기 | 창 닫기 | (시트 닫힘) |  |

### V3 · 시트 · 안내사항

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Dim (닫기) | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Close | 누르기 | 창 닫기 | (시트 닫힘) |  |
| Button 닫기 | 누르기 | 창 닫기 | (시트 닫힘) |  |

### V3 · 상황 · 연말정산 · iM 카드 없음 — 추천 체크카드

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P2 홈 · 이소비 (iM 카드 없음) | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (이소비) | 페이드 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (이소비) | 페이드 0.3초 OUT_CUBIC |
| Frame | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 다른 카드사 카드 더하기 | 아래에서 올라옴 0.3초 GENTLE_SPRING |
| 안내사항 | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 안내사항 | 아래에서 올라옴 0.3초 GENTLE_SPRING |

### V3 · 상황 · 연말정산 · 공제 한도 다 채움

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P3 홈 · 박연말 | 페이드 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (박연말) | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (박연말) | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Frame | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 다른 카드사 카드 더하기 | 아래에서 올라옴 0.3초 GENTLE_SPRING |
| 안내사항 | 누르기 | 겹쳐 띄우기(시트) | V3 · 시트 · 안내사항 | 아래에서 올라옴 0.3초 GENTLE_SPRING |

### V3 · A2 내 소비에 맞는 카드 (김실적) · 2위와 차이

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | H0 iM뱅크 홈 | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Recommend Card | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · 트래블 (김실적) · 추천 근거 | 바로 |

### V3 · A3 추천 카드 상세 · 트래블 (김실적) · 추천 근거

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P1 홈 · iM뱅크 홈 | 페이드 0.3초 OUT_CUBIC |

### V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P3 홈 · 박연말 | 페이드 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (박연말) | 페이드 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (박연말) | 페이드 0.3초 OUT_CUBIC |
| 추가 · 계산 근거 | 누르기 | 화면 이동 | V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시 | 바로 |

### V3 · 시트 · 예상 혜택 계산 · ZENITH (박연말) · 마일 가치 표시

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Dim (닫기) | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거 | 바로 |
| Close | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거 | 바로 |
| Button 닫기 | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거 | 바로 |

### V3 · A2 내 소비에 맞는 카드 (이소비) · 2위와 차이

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P2 홈 · 이소비 (iM 카드 없음) | 페이드 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (이소비) | 페이드 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (이소비) | 페이드 0.3초 OUT_CUBIC |
| Recommend Card | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · 트래블 (이소비) · 추천 근거 | 바로 |

### V3 · A3 추천 카드 상세 · 트래블 (이소비) · 추천 근거

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P2 홈 · 이소비 (iM 카드 없음) | 페이드 0.3초 OUT_CUBIC |
| Icon/Search (Navigation/iM Header 안) | 누르기 | 화면 이동 | X6 검색 (이소비) | 페이드 0.3초 OUT_CUBIC |
| Icon/Menu (Navigation/iM Header 안) | 누르기 | 화면 이동 | X5 전체메뉴 (이소비) | 페이드 0.3초 OUT_CUBIC |

### V3 · A2 내 소비에 맞는 카드 (박연말) · 2위와 차이

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | H0 iM뱅크 홈 | 스마트 애니메이트(같은 이름 레이어끼리 움직임) 0.3초 OUT_CUBIC |
| Recommend Card | 누르기 | 화면 이동 | V3 · A3 추천 카드 상세 · ZENITH (박연말) · 추천 근거 | 바로 |

### V3 · C2 카드 실적 상세 (프로토타입 기준)

| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |
|---|---|---|---|---|
| Icon/Home (Navigation/iM Header 안) | 누르기 | 화면 이동 | P1 홈 · iM뱅크 홈 | 페이드 0.3초 OUT_CUBIC |
