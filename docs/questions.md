# 형석 확인 필요 질문 (2단계 자율 진행 중 결정)

형식: 번호 | 상황 | 선택지 | 내가 고른 것과 이유 | 바꾸면 영향받는 파일
원칙: 멈추지 않고 가장 보수적이고 되돌리기 쉬운 쪽을 골랐다. 같은 결정을 `decisions.md`에 "임시 · 형석 확인 필요"로 남겼다.
테스트 기대값·`interfaces.md`·`rules/cards.js`는 바꾸지 않았다.

---

| 번호 | 상황 | 선택지 | 고른 것과 이유 | 바꾸면 영향받는 파일 |
|---|---|---|---|---|
| Q1 | `rules/cards.js`에 P0 3종만 있고 나머지 8종(트래블·ZENITH·Z 체크·LIVING·UntacT·똑디·스카이패스·그린)이 없다. 추천(결과물 ②)이 "11종 중 상위 3종"이 되지 못한다 | (a) 내가 cards_rules_spec 보고 8종을 cards.js에 추가 (b) 추가하지 않고 P0 3종으로 진행, 8종 테스트는 미리 써 두고 규칙이 생기면 자동 실행 | **(b)**. "카드 규칙(cards.js)은 네 판단으로 바꾸지 마" 규칙. 8종 테스트는 `tests/cases_cards.js`에 손 검산으로 써 두고, 규칙이 없으면 skip된다. 추천 순위·마일 가치별 순위는 3종 기준이라 임시 | `rules/cards.js`, `tests/cases_cards.js`, `data/generated/expected_results.csv`(P2-RANK 재기록: `node tools/validate.js --write`) |
| Q2 | 엔진 전역 이름: 요청은 `window.ENGINE`, `interfaces.md` 0-1은 `window.Engine` | (a) Engine만 (b) ENGINE만(interfaces 수정) (c) 둘 다 같은 객체 | **(c)**. interfaces를 바꾸지 않으면서 요청도 만족. 하나로 정하면 나머지 줄 하나만 지우면 됨 | `engine/engine.js` 맨 끝, (b)면 `docs/interfaces.md` 0-1 |
| Q4 | 브라우저 `tests.html`은 `file://`에서 CSV를 못 읽는다 | (a) generate_data.py가 JS도 출력 (b) validate.js가 CSV를 `tests/expected_results.js`로 변환 | **(b)**. 생성기를 건드리지 않는다. 대신 CSV가 바뀌면 `node tools/validate.js`를 한 번 돌려야 tests.html에 반영 | `tools/validate.js`, `tests/expected_results.js` |
| Q5 | `expected_results.csv`의 P2-RANK·`summary_monthly.csv`의 인정 실적 칸은 2단계가 채우기로 했지만(12/07 결정), 생성기를 다시 돌리면 빈칸으로 덮인다 | (a) 생성기가 기존 값을 보존 (b) 재생성 후 `validate.js --write`를 다시 실행 | **(b)**. 생성기에 규칙 의존 값을 넣지 않는다는 원칙 유지. 순서: `python tools/generate_data.py` → `node tools/validate.js --write` | `tools/validate.js`, 운영 순서(CLAUDE.md 8장) |
