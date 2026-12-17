# CHANGELOG — 멘토 전달본

전달본(`dist/im-card-prototype_MMDD.html`)을 만들 때마다 한 줄씩 추가한다. 형식: `날짜 | 파일 | 기준 커밋 | 내용`

- 2026-12-08 | dist/im-card-prototype_1208.html | 3단계 러프 화면 커밋 9ef4fa4 이후 빌드 | 첫 전달본. 3단계 러프 화면(S1 김실적 전체, S2 이소비·S3 박연말 뼈대, 근거 보기 창). 목업 제외, ai/outputs.js 없음(월말·익월 예측은 "단순 추정"). 고객 3명 × 탭 3개 클릭 시 콘솔 오류 0건·외부 요청 0건
- 2026-12-08 | dist/im-card-prototype_1208.html (덮어씀) | 커밋 d5bb451 이후 빌드 | UI 다듬기 반영: docs/ui_guide.md v1, 카드 앞면, S1(목록·상세·결제 전 비교·결과·옮기기 토스트), S2(업종별 막대·한 줄 이유), S3(현황·남은 12월 슬라이더·계산 기준 시트). 고객 3명 × 탭 3개 + 상세·근거 시트 클릭 48회, 콘솔 오류 0건·외부 요청 0건
- 2026-12-08 | dist/im-card-prototype_1208.html = share/index.html = share/im-card-prototype_1208.html | **첫 공유본** (멘토·팀원 카톡 공유) | 첫 화면 하단 공개 안내 한 줄("iM뱅크 내일일경험 팀 프로젝트 프로토타입 · 가상 데이터 · 실제 서비스가 아닙니다"), 한국어 어절 단위 줄바꿈. tools/check_dist.js: 클릭 60회 콘솔 오류 0·외부 요청 0·가로 넘침 0, 360px·390px 스크린샷 docs/screens/share/
- 2026-12-12 | dist/im-card-prototype_1215.html = share/index.html = share/im-card-prototype_1215.html | 6단계 Batch 5 커밋 이후 빌드 | **12-15 멘토 전달본.** 피그마 디자인(Batch 2), 연말정산 다시 만들기(Batch 3), 소비 분석·채우면 받는 혜택(Batch 4), 홈 배너 개인화·알림함 3종·혜택 영역별 한도 접기·근거 창 규칙 코드 이름화(Batch 5). share의 1208 사본은 1215로 교체, kakao_message "꼭 눌러 볼 곳" 갱신. check_dist 클릭 133회·콘솔 오류 0·외부 요청 0·가로 넘침 0
- 2026-12-12 | dist/im-card-prototype_1215.html (덮어씀) = share/index.html = share/im-card-prototype_1215.html | 6단계 Batch 6 커밋 이후 빌드 | 홈 추천 배너에서 가정 비중 60% 이상 카드 제외(박연말 ZENITH → 트래블), S2-3 혜택 한 줄·업종별 도넛. check_dist 클릭 133회·콘솔 오류 0·외부 요청 0·가로 넘침 0
- 2026-12-15 | dist/im-card-prototype_1215.html (share/ 두 HTML 교체) | 브랜치 claude/project-thread-vo5r3d | 12-14 멘토 발표 피드백 반영: 추천 순서·문구, 카드 상품 목록, 카드 상세(파란 혜택 한 줄·실제 카드 그림·6개월 평균), 확정·가정 나눔·계산 과정·시연 표시 숨김, 연말정산 예상 소득공제 칸 삭제·월별 카드 사용금액, 로딩 화면, 상품 첫 화면, 연말정산 정보 제공 동의. 테스트 123개·클릭 144회 오류 0
- 2026-12-15 | share/1212/index.html | main a4db52c의 share/index.html | 12-14 피드백 반영 전 공유 사이트 화면을 https://hymoon17.github.io/im-card-proto/share/1212 에 남김
- 2026-12-16 | share/1215/index.html | main 28f80a7 이전 share/index.html | 피그마 Screens v2 반영 전(12-14 피드백 반영본) 공유 화면을 https://hymoon17.github.io/im-card-proto/share/1215 에 남김
- 2026-12-16 | dist/im-card-prototype_1215.html (덮어씀) = share/index.html = share/im-card-prototype_1215.html | main 28f80a7 (PR 12) | 피그마 Screens v2 반영: 홈 H0, 카드 실적 C1·C2, 추천 A1(입체 로딩)·A2·A3(카드 3D), 연말정산 심플 → 자세한 화면·남은 12월 결제, 시트 움직임 UI팀 값. 테스트 125개·클릭 138회 오류 0
- 2026-12-16 | share/temp1/index.html = dist/im-card-prototype_1216.html | main 71cf82e (PR 14) | 확인용 임시 공유본(기존 share/index.html은 그대로): 피그마 Screens v2 남은 화면(B4 카드 혜택까지 합치면, B1 동의·소득 유형, H2 상품몰), A1 로딩 칩 고정·원 채움, 연말정산 심플/상세 토글. 테스트 128개·클릭 158회 오류 0 · https://hymoon17.github.io/im-card-proto/share/temp1/
- 2026-12-16 | share/temp1/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | 확인용 임시 공유본 갱신: 상품 탭 메뉴 아이콘·오늘의 금융 발견·카드뉴스, 홈 요즘 iM 아이콘, A1 로딩 피그마 4단계 반복(초록 호 90°씩). 클릭 158회 오류 0
- 2026-12-16 | share/temp1/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | 확인용 임시 공유본 갱신(3차): A1 로딩 회전(움직임 줄이기 설정에서도), 게이지 연한 채움, C2 카드 그림 116px, 홈·연말정산 그림 아이콘, 분류하지 못한 결제 고르기 칩 |
- 2026-12-16 | share/temp1/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | 확인용 임시 공유본: 홈 이번 달 카드 실적을 디자인팀 시안대로(카드별 막대, N장 중 M장 채웠어요) |
- 2026-12-16 | share/temp2/index.html (새로) = dist/im-card-prototype_1216.html | 이 PR | 새 피그마(12-16) 반영 확인용 임시 공유본: C1 내 카드 실적 큰 카드·뒤집기·앤디 하루 ○원, 실적 막대 색(주황 인정·연한 주황 월말 예상·초록 달성). share/temp1(심플 연말정산 포함)은 그대로 | 클릭 163회 오류 0
- 2026-12-16 | share/temp2/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | P 시작 화면: 첫 접속 서비스 소개 → 카드 연결하기 → 시연 고객 고르기 → P1~P3 시작, 홈 '시연 · 이름 ▾' → 고객 고르기 시트 → 시작 화면 | 클릭 176회 오류 0
- 2026-12-16 | share/temp2/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | C2 카드 실적 상세 피그마화(카드 선택 시트·이용액 인정/빠짐·앤디 ○원만 더·하루 ○원꼴), C4 결제 내역(인정/제외), C3 결제 전 비교(결과 먼저·계산 근거 시트·조건 바꾸기 → C2-M) | 클릭 183회 오류 0
- 2026-12-16 | share/temp2/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | 연말정산: 심플 화면·토글 삭제(피그마 B2·B3 기존 개선 한 화면), 내 상태 카드, B2 신용카드 혜택 배너 → 추천·보유 신용카드 줄·앤디, B1-3 AI 분석 중(3.5초) | 클릭 184회 오류 0
- 2026-12-16 | share/temp2/index.html (덮어씀) = dist/im-card-prototype_1216.html | 이 PR | 카드 신청 확인 → 완료 시트(A3 카드 신청), B2 → 추천 신용카드 먼저(A2-C) | 클릭 186회 오류 0
- 2026-12-16 | dist/im-card-prototype_1216.html = share/temp2/index.html | 커밋 d98ae04 이후 빌드 | 피그마 12-16 우선순위 하: 연말정산 IRP·주택청약 시트, 카드사 더하기, 이소비 홈 '내게 맞는 카드'·소비 불러오기, B-2 사업소득(5월 안내·알림 설정·사업자 상품), X 기존 화면(트래블·ZENITH 상세, 상품설명서, 이용내역 조회, 전체메뉴, 검색). check_dist 클릭 265회·콘솔 오류 0·외부 요청 0·가로 넘침 0, 테스트 132/132
- 2026-12-16 | dist/im-card-prototype_1216.html = share/temp2/index.html | UI팀 수정 요청(캡처 18장) 반영 | 앤디 팁 '카드 바꾸기'·C3 안내 한 장·실적 알림 시트, 혜택 한도 시트 두 줄, 박연말 바로 실적 상세 → B4, B3 신용/체크 비교 카드, 추천 체크 먼저·보유 중·기타 합침, A3 도넛 삭제·내 카드 실적 보기, 상품 탭 상단·기존 화면 시트. 테스트 134/134, check_dist 클릭 314회 오류 0
- 2026-12-16 | share/1216/index.html (새로) = 이전 share/index.html (PR 12 화면, 12-16 새벽) | 이 PR | main 공유본을 날짜 주소로 보관 |
- 2026-12-16 | share/index.html·share/im-card-prototype_1216.html (덮어씀, 1215 첨부본은 이름 바꿈) = dist/im-card-prototype_1216.html = share/temp2/index.html | 이 PR | 피그마 12-16 반영 화면을 공유 사이트 기본 주소로. share/temp2는 그대로 둠 | 클릭 314회 오류 0 (PR 22 때 확인, 그 뒤 dist 그대로)
- 2026-12-17 | dist/im-card-prototype_1217.html = share/temp3/index.html | 피그마 Screens v3: 연말정산 홈택스 1~9월 문구·분류 못한 결제 줄 삭제, C2 글자·버튼, 추천 근거(A2 2위와 차이, A3 왜 이 카드를 추천했나요, 계산 시트 마일 줄), 박연말 A2 신용 먼저 | 테스트 137/137, check_dist 클릭 314회 오류 0 | share/index.html은 그대로
