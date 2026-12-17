# 카드 앞면 이미지 (선택)

`<product_code>.png`(예: `IM_TRAVEL.png`, 가로:세로 1.586:1 권장)를 두면 화면이 CSS 카드 앞면 대신 이 이미지를 쓴다.

- 전달본: `python tools/build.py`가 이 폴더의 PNG를 base64로 넣는다. 파일만 두면 된다.
- 개발 중 `index.html`에서 보려면 `ui/card_faces.js`의 해당 카드 `"image"`에 `"assets/cards/<product_code>.png"`를 적는다.
- 12-15(12-14 멘토 피드백): `docs/source/` 상품안내서의 실제 카드 앞면 그림을 잘라 넣었다(세로 300×476). iM뱅크 의뢰 프로젝트라 결과물 권리가 iM뱅크로 간다(형석 확인). 안내서에 앞면이 없는 똑디·모두의그린은 CSS 자리표시. ZENITH는 Classic 그림.
- 12-18: 새 카드 3종. `IM_CEO`·`IM_HYUNDAI_DEPT_CHECK`는 `docs/source/` 안내서 5쪽 그림을 잘라 넣음(대표님 카드는 안내서 배경의 청록 선이 카드 위에 겹쳐 있음). `IM_GREEN_ANYWHERE`는 안내서에 앞면이 없어 iM뱅크 모바일 상품 페이지(상품 40100101701054000)의 카드 그림 `www.imbank.co.kr/img/fnm/40100101701054000.png`(507×507 투명 배경)을 잘라 넣음(형석 링크).
