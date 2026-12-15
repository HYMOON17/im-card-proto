# Element/StatusBar

- 원본: 2 Element › Element · 노드 `9:5`
- 그림 출처: 2 Element › Element (12-12에 받은 0_element.png, 지금과 다를 수 있음)
- 쓰는 변형 1개 / 전체 1개

## 쓰는 화면

- Prototype(12-08) › A. iM 현재 화면 재현 (비교용) › A1 소비패턴 – 소비 Top3 + 카드 추천
- Prototype(12-08) › A. iM 현재 화면 재현 (비교용) › A2 카드 상품 상세 – iM 세븐캐시백 카드
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-1 카드 목록
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-2 카드 상세 – iM K-패스 카드
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-3 결제 전 비교
- Prototype(12-08) › B-1. 탭 1 실적 관리 (S1-1 ~ S1-4) › S1-4 비교 결과
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-1 소비 요약
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-2 추천 목록
- Prototype(12-08) › B-2. 탭 2 카드 추천 (S2-1 ~ S2-3) › S2-3 카드 상세 – iM 트래블 카드
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-1 올해 사용 현황
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-2 남은 기간 시나리오
- Prototype(12-08) › B-3. 탭 3 소득공제 (S3-1 ~ S3-3) › S3-3 계산 기준 (근거)
- Screens v2 › A. 카드 추천 › A1 AI 소비 분석 중
- Screens v2 › A. 카드 추천 › A1 로딩 · 프로토타입 재생용
- Screens v2 › A. 카드 추천 › A2 내 소비에 맞는 카드
- Screens v2 › A. 카드 추천 › A3 추천 카드 상세
- Screens v2 › B. 연말정산 › B1 정보 제공 동의
- Screens v2 › B. 연말정산 › B1-1 소득 유형 확인
- Screens v2 › B. 연말정산 › B1-1a 근로 + 사업소득 선택
- Screens v2 › B. 연말정산 › B1-1b 사업소득자 안내
- Screens v2 › B. 연말정산 › B1-2 직접 입력
- Screens v2 › B. 연말정산 › B2 연말정산 · 기준금액 전
- Screens v2 › B. 연말정산 › B2-s 연말정산 · 기준금액 전 (심플)
- Screens v2 › B. 연말정산 › B3 연말정산 · 기준금액 넘은 뒤
- Screens v2 › B. 연말정산 › B3-s 연말정산 · 기준금액 넘은 뒤 (심플)
- Screens v2 › B. 연말정산 › B4 남은 12월 결제
- Screens v2 › C. 카드 실적 › C1 내 카드 실적
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면
- Screens v2 › C. 카드 실적 › C1-a 내 카드 실적 · 가로 카드
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면
- Screens v2 › C. 카드 실적 › C1-b 내 카드 실적 · 세로 카드
- Screens v2 › C. 카드 실적 › C1-c 내 카드 실적 · 심플
- Screens v2 › C. 카드 실적 › C2 카드 실적 상세
- Screens v2 › H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 › H0 iM뱅크 홈
- Screens v2 › H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 › H1 상품 탭
- Screens v2 › H. 홈 · 진입 화면 — 실제 iM뱅크 앱 기준 › H2 카드 상품몰

## 변형

### 01 Element/StatusBar

![Element/StatusBar](<01 Element_StatusBar.png>)

- 부품 원본 · 0,0 · 375×44 · 가로 쌓기 여백 12/24/12/24 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Time** "9:41" — 24,11 · 31×23 · 글자 Body 2/Normal/Bold = Inter Regular 12/100% Label/Strong #1A1A1A
  - **Indicators** — 303,16 · 48×12 · 가로 쌓기 간격 6/CENTER
    - **Signal** — 303,17 · 18×10 · 가로 쌓기 간격 2/MAX
      - **Rectangle** — 303,23 · 3×4 · 배경 Label/Strong #1A1A1A · 모서리 1
      - **Rectangle** — 308,21 · 3×6 · 배경 Label/Strong #1A1A1A · 모서리 1
      - **Rectangle** — 313,19 · 3×8 · 배경 Label/Strong #1A1A1A · 모서리 1
      - **Rectangle** — 318,17 · 3×10 · 배경 Label/Strong #1A1A1A · 모서리 1
    - **Battery** — 327,16 · 24×12 · 테두리 1 Label/Strong #1A1A1A · 모서리 3
      - **Level** — 330,18 · 18×8 · 배경 Label/Strong #1A1A1A · 모서리 1
