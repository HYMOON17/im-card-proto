# Navigation/iM Header

- 원본: Screens v2 › N. 새로 만든 컴포넌트 · 노드 `233:1013`
- 그림 출처: Screens v2 › N. 새로 만든 컴포넌트 (섹션 PNG, 12-15)
- 변형 축: **Type** = Sub / Product / Home / Tab
- 켜고 끄는·바꾸는 속성: **Title** (글, 기본 "카드") · **undefined** (undefined)
- 쓰는 변형 2개 / 전체 4개

## 쓰는 화면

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

## 변형

### 01 Type=Sub

![Type=Sub](<01 Type=Sub.png>)

- 부품 원본 · 0,0 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 20,16 · 24×24 · 가로 쌓기 간격 6/CENTER
    - **Icon/Arrow Left** — 부품 `Icon/Arrow Left` · 20,16 · 24×24
  - **Right** — 217,16 · 138×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Chatbot** — 부품 `Icon/Chatbot` · 217,16 · 24×24
    - **Icon/Home** — 부품 `Icon/Home` · 255,16 · 24×24
    - **Icon/Search** — 부품 `Icon/Search` · 293,16 · 24×24
    - **Icon/Menu** — 부품 `Icon/Menu` · 331,16 · 24×24

### 02 Type=Product

![Type=Product](<02 Type=Product.png>)

- 부품 원본 · 0,0 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 20,16 · 92×25 · 가로 쌓기 간격 8/CENTER
    - **Icon/Arrow Left** — 부품 `Icon/Arrow Left` · 20,16 · 24×24
    - **Title** "카드" — 52,16 · 34×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 Label/Strong #1A1A1A
    - **Icon/Chevron Down** — 부품 `Icon/Chevron Down` · 94,19 · 18×18
  - **Right** — 293,16 · 62×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Home** — 부품 `Icon/Home` · 293,16 · 24×24
    - **Icon/Heart** — 부품 `Icon/Heart` · 331,16 · 24×24

### 03 Type=Home  (화면에선 안 씀)

![Type=Home](<03 Type=Home.png>)

- 부품 원본 · 0,0 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER
- 안쪽 구성:
  - **Left** — 20,16 · 66×25 · 가로 쌓기 간격 6/CENTER
    - **Title** "iMBank" — 20,16 · 66×25 · 글자 Heading 2/Bold = Noto Sans KR Bold 18/×1.4 자간 -0.5% Label/Alternative #9E9E9E
  - **Right** — 275,15 · 80×26 · 가로 쌓기 간격 16/CENTER
    - **검색** "검색" — 275,15 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A
    - **알림** "알림" — 323,15 · 32×26 · 글자 Body 1/Normal/Regular = Noto Sans KR Regular 17/×1.5 Label/Strong #1A1A1A

### 04 Type=Tab  (화면에선 안 씀)

![Type=Tab](<04 Type=Tab.png>)

- 부품 원본 · 0,0 · 375×56 · 가로 쌓기 여백 0/20/0/20 정렬 SPACE_BETWEEN/CENTER · 배경 Background/Normal/Normal #FFFFFF
- 안쪽 구성:
  - **Left** — 20,11 · 45×34 · 가로 쌓기 간격 6/CENTER
    - **Title** "카드" — 20,11 · 45×34 · 글자 Headline 1/Bold = Noto Sans KR Bold 24/×1.4 Label/Strong #1A1A1A
  - **Right** — 293,16 · 62×24 · 가로 쌓기 간격 14/CENTER
    - **Icon/Search** — 부품 `Icon/Search` · 293,16 · 24×24
    - **Icon/Heart** — 부품 `Icon/Heart` · 331,16 · 24×24
