# AI·고객층 작업 줄 (line/ai-persona)

형석 12-17: AI 고도화·고객층 다양화·새 카드는 main(UI팀 피그마 반영)과 따로 진행한다. 나중에 main에 합치거나, 합친 뒤 피드백으로 빼는 일이 생길 수 있으니 **전후 차이와 되돌리는 법**을 이 문서에서 관리한다.

## 브랜치·태그

| 이름 | 뜻 |
|---|---|
| `line/ai-persona` | 이 작업 줄의 기준 브랜치. 이 줄의 PR은 모두 여기로 보낸다(main 아님) |
| 시작점 `0f0919e` | main에 PR 25(temp3)를 합친 커밋. 이 줄의 전체 차이 = `git diff 0f0919e line/ai-persona`. 태그 `ai-line-base`는 작업 환경에서 태그 푸시가 막혀 형석 PC에서 `git tag ai-line-base 0f0919e && git push origin ai-line-base`로 단다 |
| main의 `share/ai/index.html` | 이 줄의 빌드 화면만 복사해 두는 곳 (https://hymoon17.github.io/im-card-proto/share/ai/). main 코드에는 영향 없음 |
| `dist/ai/` | 이 줄의 전달본 (main의 `dist/im-card-prototype_MMDD.html`을 덮어쓰지 않음) |

## 지키는 것

- main의 새 작업은 `git merge origin/main`으로 이 줄에 가져온다(리베이스·강제 푸시 안 함). 충돌 해결은 이 문서 변경 기록에 한 줄.
- main에 합칠 때는 **합치기 커밋(merge commit) 하나**로 합친다(스쿼시 안 함). 빼야 하면 `git revert -m 1 <합치기 커밋>` 한 번으로 전부 빠진다. 합치기 직전·직후에 태그(`ai-line-merge-before`, `ai-line-merge-after`)를 단다.
- 테스트는 "AI 없음"과 "AI 켬" 값을 둘 다 적는다(예: INT-EXPLAIN-P3). AI 없음 값은 main 기준값이라 지우지 않는다.
- AI만 끄기: `ai/outputs.js`를 빼면 엔진이 키워드 분류·일평균으로 돌아간다(코드 수정 없음). 화면 문구도 그대로.

## 이 줄이 바꾸는 파일

| 파일 | 내용 | 빼면 |
|---|---|---|
| `tools/ai_build.js` (새) | AI 결과 파일 만들기: 정기결제 찾기, 요일·월급일 패턴, 가맹점 분류 | 영향 없음 |
| `ai/outputs.js`, `ai/ai_report.md`, `ai/llm_labels.json` (새) | AI 결과·근거·언어 모델 라벨 | 엔진이 대체 계산으로 돌아감 |
| `copy/copy.js` | forecast_method에 `recurring+weekday+payday` 문구 한 줄 | 근거 창에 방식 코드가 그대로 보일 수 있음 |
| `tests/cases.js` | INT-AI-FORECAST·INT-AI-CATEGORY·INT-AI-SCENES, INT-EXPLAIN-P3 AI 켬 값 | AI 파일 없으면 skip |
| `docs/` (interfaces 1-8, decisions, qa_prep Q5, 이 문서), `CLAUDE.md` 폴더·명령 | 문서 | — |

## 숫자 전후 (AI 없음 → AI 켬, 기준일 2026-12-15)

| 항목 | AI 없음 (main) | AI 켬 (이 줄) |
|---|---|---|
| 김실적 K-패스 월말 예상 | 274,866 | 265,927 (부족 예상 유지) |
| K-패스 부족 / 하루 필요 / 옮길 금액 | 25,134 / 1,600 / 30,000 | 34,073 / 2,200 / 40,000 |
| 김실적 A 체크 월말 예상 | 800,626 | 648,998 (구간 T30 그대로) |
| 박연말 ZENITH 연간 순혜택 / 2위와 차이 | 240,710 / 7,170 | 242,060 / 8,520 |
| 이소비 트래블 269,150, 박연말 판단 보류 2건·소득공제 | 같음 | 같음 |

## 변경 기록

- 12-16 | PR 24 | AI 결과 파일 (정기결제·요일/월급일·가맹점 분류), 테스트 3건
- 12-17 | PR 24 | 줄 분리: `line/ai-persona`(시작점 0f0919e = temp3), main 합침(충돌: decisions.md 끝 → 둘 다 남김, INT-EXPLAIN-P3 → AI 없음·켬 값 둘 다), 빌드 `dist/ai/im-card-prototype_ai_1217.html`
