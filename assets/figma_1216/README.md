# 피그마 자료 — 12-16 새 버전 (`assets/figma_1216/`)

- 출처: 형석이 12-16에 내보낸 .fig "imbank design system (복사) (1).fig"(126MB) — UI팀 수정본(피그마 `7h4i6K8bm4wZttgETTpyGB`, Screens v2 페이지).
- **12-16 이후 화면 작업은 이 폴더가 기준이다.** 이전 버전(12-15 .fig)은 `assets/figma/`에 그대로 둔다(바꾸지 않음).
- 이전 버전과 무엇이 다른지: **[CHANGES.md](CHANGES.md)** (사람이 쓴 요약 + `tools/fig_compare.js` 자동 비교).

## 들어 있는 것

| 폴더 | 내용 | 이전 버전과 |
|---|---|---|
| [screens_v2/](screens_v2/README.md) | 섹션 12개 · 화면 137개 · 연결 794개. 섹션별 README(섹션 글·화면 안 글·나가는 곳), 화면 그림, 블록 그림·구성표, `flows.md`, `motion.md` | 섹션 9 → 12 (P·X·B-2 새로), 화면 54 → 137 |
| [components/](components/README.md) | 쓰는 부품 67개 · 변형 그림 188장 | Mascot Tip·Step Indicator 빠짐, Flip Card 변형 늘어남 |
| [images/screens_v2/](images/screens_v2/README.md) | 화면 원본 그림(카드 사진·S/E 참고 그림) | 일부 새로·바뀜 |
| icons/fig_1215/used.json | 아이콘별 쓰는 횟수만 | 아이콘 SVG는 같음 → `assets/figma/icons/fig_1215/` 그대로 사용 |
| [extract_log.md](extract_log.md) | 뽑은 기록 · PNG 배율 | |

**이 폴더에 없는 것** (12-16 .fig에서도 글 날짜만 바뀌고 내용이 같아서 옮기지 않음): `flowchart_ia/`, `screens_prototype_1208/`, `video_page1/`, `updates/`, `logo/`, 아이콘 SVG → 모두 `assets/figma/`의 것을 쓴다.

## 화면 그림 출처

- 섹션 PNG 2x 내보내기를 화면별로 잘랐다. 섹션이 8000px를 넘는 C(1.45배)·X(1.72배)는 배율이 2보다 작다.
- **P 섹션**은 섹션이 너무 커서(4650×9811) 섹션 그림 대신 **화면(프레임)별 PNG 2x 27장**을 그대로 넣었다 → P 폴더에 `_섹션 전체` 그림이 없다.
- D 섹션은 `Handoff` 프레임 PNG 한 장.
- 공개 저장소 규칙 그대로: 실제 앱 캡처·계좌 정보가 보이는 그림은 넣지 않았다(H0/H1 실제 앱 아이콘 원본·H2 캐릭터 원본 그림 제외). 화면 그림의 계좌번호는 피그마 시안의 가림 표기(508-16-******-7)다.

## 다시 뽑는 법

```bash
# 섹션 PNG zip(2x)을 /tmp/png… 에 풀고 (파일 이름 = 섹션 이름 그대로, 화면별 PNG도 됨)
node tools/fig_extract.js "<새 파일>.fig" --png /tmp/png_a,/tmp/png_b --out assets/figma_MMDD
node tools/fig_compare.js assets/figma_1216 assets/figma_MMDD > assets/figma_MMDD/CHANGES_auto.md
```

- `--out`을 빼면 `assets/figma/`에 덮어쓴다(이전 방식). 새 버전은 `--out`으로 폴더를 나눈다.
- 부품 영역 그림(`docs/design_system/figma/components/`)은 `--out`과 상관없이 같은 곳에 쓴다 → 다시 뽑은 뒤 `git status`로 확인.
- 다시 뽑은 뒤 안 바뀐 페이지 폴더(flowchart_ia 등)는 지우고 이 README 표처럼 적는다.
