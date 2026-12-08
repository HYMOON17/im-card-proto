# 카드 앞면 이미지 (선택)

`<product_code>.png`(예: `IM_TRAVEL.png`, 가로:세로 1.586:1 권장)를 두면 화면이 CSS 카드 앞면 대신 이 이미지를 쓴다.

- 전달본: `python tools/build.py`가 이 폴더의 PNG를 base64로 넣는다. 파일만 두면 된다.
- 개발 중 `index.html`에서 보려면 `ui/card_faces.js`의 해당 카드 `"image"`에 `"assets/cards/<product_code>.png"`를 적는다.
- 실제 은행·카드사 로고나 실물 카드 디자인 이미지는 넣지 않는다.
