# 피그마 자료 — 12-17 Screens v3 (`assets/figma_1217/`)

- 출처: 형석이 12-17에 올린 .fig "imbank design system (복사) (2).fig"(123MB)의 **"Screens v3" 페이지만** (노드 `654:18`).
- Screens v3에는 v2에서 **새로 만들거나 바뀐 화면만** 있다. 여기 없는 화면은 `assets/figma_1216/screens_v2/` 그대로가 기준.
- 바뀐 점 요약: **[CHANGES.md](CHANGES.md)**. 각 화면의 빨간 "수정 메모" 원문은 섹션 README 맨 아래.

| 폴더 | 내용 |
|---|---|
| [screens_v3/](screens_v3/README.md) | 섹션 4개 · 화면 16개 + 수정 메모 11개 · 연결 87개, `flows.md`, `motion.md` |
| [images/screens_v3/](images/screens_v3/README.md) | 원본 그림 5장(카드 사진·앤디). 실제 앱 아이콘 1장은 안 올림 |
| [extract_log.md](extract_log.md) | 뽑은 기록 |

- 화면 그림: 형석이 12-17에 보낸 섹션 PNG 2x 3장(A·B·C)을 화면별로 잘랐다. 0. V3 안내는 그림 없음(글만).
- 부품·아이콘은 v3에서 새로 만든 것이 없어 뽑지 않았다(`assets/figma_1216/components/` 그대로).

## 다시 뽑는 법

```bash
node --max-old-space-size=8000 tools/fig_extract.js "<파일>.fig" --only "Screens v3" --out assets/figma_1217 --png /tmp/png_v3   # PNG 파일 이름 = 섹션 이름 그대로
```
