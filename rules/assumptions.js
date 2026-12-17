window.ASSUMPTIONS = {
  "schema_version": "1.0",
  "source": "docs/cards_rules_spec.md 1-3 (v2.1), docs/interfaces.md 1-5, docs/decisions.md",
  "assumptions": [
    {
      "key": "mile_value_krw", "label": "대한항공 마일리지 1마일 가치",
      "value": 15, "unit": "원", "status": "temporary",
      "editable_by": ["customer", "planner"],
      "ui": { "screen": "S2-3", "control": "number", "min": 0, "max": 50 },
      "note": "공식 환산 기준 없음. 고객이 직접 입력하면 그 값 사용"
    },
    {
      "key": "eco_point_value_krw", "label": "에코머니 1포인트 가치",
      "value": 1, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 2 },
      "note": "현금 전환 가능(모두의그린카드 안내)"
    },
    {
      "key": "recommend_close_margin", "label": "추천 1·2위 차이가 작다고 보는 기준",
      "value": { "krw": 30000, "ratio": 0.1 }, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "연간 예상 순혜택 차이가 3만 원 이하이거나 1위 금액의 10% 이하이면 '비슷함'으로 보고 확정분·연회비·실적 조건을 함께 보여 준다. 순위는 바꾸지 않음 (12-17, 멘토 질문 대응)"
    },
    {
      "key": "bc_corp_point_value_krw", "label": "BC 기업포인트 1포인트 가치",
      "value": 1, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 2 },
      "note": "iM 대표님 카드 적립 포인트. 설명서에 원화 가치 없음 → 1원 가정 (BC 기업 홈페이지·영업점에서 사용 신청)"
    },
    {
      "key": "top_point_value_krw", "label": "BC TOP포인트 1포인트 가치",
      "value": 1, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 2 },
      "note": ""
    },
    {
      "key": "zenith_voucher_include", "label": "ZENITH 바우처를 순혜택에 포함",
      "value": true, "unit": "", "status": "temporary",
      "editable_by": ["customer", "planner"],
      "ui": { "screen": "S2-3", "control": "toggle" },
      "note": "고객마다 바우처 사용 의향이 다름"
    },
    {
      "key": "zenith_voucher_value_krw", "label": "ZENITH 바우처 가치",
      "value": 100000, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 100000 },
      "note": "액면가. 상품권형이라 체감가치는 다를 수 있음"
    },
    {
      "key": "zenith_voucher_year", "label": "ZENITH 바우처 조건 기준 연차",
      "value": 1, "unit": "년차", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": [1, 2] },
      "note": "신규 추천이므로 1년차(누적 이용금액 50만 원) 기준"
    },
    {
      "key": "lounge_value_krw_per_visit", "label": "공항라운지 1회 가치",
      "value": 0, "unit": "원", "status": "temporary",
      "editable_by": ["customer", "planner"],
      "ui": { "screen": "S2-3", "control": "number", "min": 0, "max": 100000 },
      "note": "이용 여부가 고객마다 다름. 기본은 계산 제외"
    },
    {
      "key": "lounge_visits_per_year", "label": "공항라운지 연간 예상 이용 횟수",
      "value": 0, "unit": "회", "status": "temporary",
      "editable_by": ["customer"],
      "ui": { "screen": "S2-3", "control": "number", "min": 0, "max": 10 },
      "note": "1회 이상이면 card_brand_policy에 따라 해외겸용 브랜드로 연회비·라운지 계산"
    },
    {
      "key": "fuel_price_krw_per_liter", "label": "휘발유 가격 (ZENITH 주유 리터 환산용)",
      "value": 1700, "unit": "원/ℓ", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1000, "max": 3000 },
      "note": "실제는 SK에너지 고시 휘발유가 기준. 시연용 고정값"
    },
    {
      "key": "kpass_refund_include", "label": "모두의카드(구 K-패스) 정부 환급 반영",
      "value": false, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "toggle" },
      "note": "카드 혜택과 별개. 반영 여부 미정"
    },
    {
      "key": "recommend_pool", "label": "카드 추천 후보",
      "value": ["IM_A_CHECK", "IM_KPASS_CREDIT", "IM_KPASS_CHECK", "IM_TRAVEL", "IM_ZENITH", "IM_Z_CHECK",
                "IM_LIVING", "IM_UNTACT", "IM_DDOKDI_CHECK", "IM_SKYPASS_V2_GOLD", "IM_MODU_GREEN", "IM_CEO", "IM_GREEN_ANYWHERE", "IM_HYUNDAI_DEPT_CHECK"],
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "multiselect" },
      "note": "개인 카드 11종 전체. 일정이 밀리면 P2(LIVING, UntacT, 똑디, 스카이패스, 모두의그린)부터 제외. cards.js에 규칙이 없는 코드는 엔진이 NO_RULE_FOR_PRODUCT로 건너뜀"
    },
    {
      "key": "simulation_basis_months", "label": "추천 시뮬레이션 기간",
      "value": 6, "unit": "개월", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 12 },
      "note": "연환산은 12 ÷ 이 값 (6개월이면 ×2)"
    },
    {
      "key": "channel_unknown_policy", "label": "결제 채널을 알 수 없을 때",
      "value": "assumed", "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": ["assumed", "unknown"] },
      "note": "assumed: 가정으로 충족(가정분 따로 합산). unknown: 계산 제외(보수적)"
    },
    {
      "key": "channel_inference", "label": "결제 채널 추정 방법",
      "value": {
        "method": "merchant_name",
        "certainty": "confirmed",
        "online_merchants": ["쿠팡", "컬리", "무신사", "오늘의집", "배달의민족", "요기요", "넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+", "웨이브", "밀리의서재", "멜론", "FLO", "지니뮤직", "G마켓", "11번가", "네이버쇼핑", "NOL", "여기어때", "진에어"],
        "offline_suffixes": ["점"]
      },
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "cards_rules_spec 1-2. 공식 앱·홈페이지로만 결제되는 가맹점명이면 온라인(공식), '○○ 동성로점'처럼 지점명으로 끝나면 오프라인. 둘 다 아니면 추정 불가 → channel_unknown_policy. method를 \"none\"으로 바꾸면 추정하지 않음(모든 채널 조건이 가정). 12-08 추가 (questions Q3)"
    },
    {
      "key": "autopay_inference", "label": "자동납부 판단 방법",
      "value": { "categories": ["TELECOM", "APT_MGMT", "UTILITY"], "when_status": "no_approval" },
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "이 업종 거래가 무승인 매입이면 자동납부로 가정(assumed)"
    },
    {
      "key": "easy_pay_merchant_names", "label": "간편결제 가맹점명 목록",
      "value": ["네이버페이", "카카오페이", "삼성페이", "쿠페이", "스마일페이", "페이코", "SSG페이", "토스페이"],
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "list" },
      "note": "가맹점명에 포함되면 간편결제(confirmed). 실제 구매처는 판단하지 않음"
    },
    {
      "key": "rounding", "label": "할인 원 단위 처리",
      "value": "floor", "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": ["floor", "round", "ceil"] },
      "note": "상품안내장에 명시 없음. 기본 버림"
    },
    {
      "key": "installment_default", "label": "할부 거래의 무이자 여부",
      "value": "interest", "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": ["interest", "free", "unknown"] },
      "note": "할부 개월 수만으로 무이자 판단 불가. 기본 유이자로 가정 → 실적·할인 포함(assumed)"
    },
    {
      "key": "category_confidence_min", "label": "AI 업종 분류 최소 신뢰도",
      "value": 0.7, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 1, "step": 0.05 },
      "note": "미만이면 미분류: 할인·적립 제외(unknown), 실적은 인정(assumed)"
    },
    {
      "key": "next_month_forecast_method", "label": "익월 카드·업종별 예상 소비 방법",
      "value": "avg_3m", "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": ["avg_3m", "ai"] },
      "note": "avg_3m: 최근 3개월 같은 카드·업종 평균. ai인데 AI 결과가 없으면 avg_3m"
    },
    {
      "key": "card_brand_policy", "label": "추천 후보 카드의 연회비·라운지 기준 브랜드",
      "value": "domestic_unless_lounge", "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "select", "options": ["domestic_unless_lounge", "domestic", "international"] },
      "note": "기본 BC 국내전용. 고객이 라운지 이용 횟수를 1회 이상 입력하면 해외겸용(VISA/Mastercard)"
    },
    {
      "key": "high_assumption_ratio", "label": "'가정 비중 높음' 표시 기준",
      "value": 0.3, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 1, "step": 0.05 },
      "note": "순혜택(연회비 제외) 중 가정분 비중이 이 값 이상이면 표시"
    },
    {
      "key": "checkout_suggest_exclude_categories", "label": "결제 전 비교 가맹점 추천에서 뺄 업종",
      "value": ["TRANSIT", "UTILITY", "TELECOM", "APT_MGMT", "INSURANCE", "TAX", "FEE", "SOCIAL_INS"], "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "후불교통·공과금·자동납부처럼 결제 시점에 카드를 고르지 않는 업종은 S1-3 추천 칩에서 뺀다 (12-08 화면 다듬기)"
    },
    {
      "key": "checkout_suggest_count", "label": "결제 전 비교 가맹점 추천 개수",
      "value": 5, "unit": "개", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 10 },
      "note": "S1-3 자주 쓴 가맹점 칩 개수"
    },
    {
      "key": "recommend_explain_conditions", "label": "추천 근거 · 빼 보는 조건",
      "value": [
        { "id": "REC_AUTOPAY", "off": { "autopay_inference": { "categories": [], "when_status": "no_approval" } } },
        { "id": "REC_VOUCHER", "off": { "zenith_voucher_include": false } }
      ],
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "12-17 피그마 V3-3(추천 근거 보이기): 고객 행동에 달린 가정(통신비 자동이체를 옮김·바우처를 씀). off = 그 조건을 뺄 때 넣는 가정값. 순서대로 빼 보고 1위가 바뀌는 첫 조건을 '이 조건이 빠지면' 비교에 씀. 마일 가치·업종 추정은 빼지 않고 금액만 보여 줌"
    },
    {
      "key": "recommend_groups", "label": "카드 추천 유형 묶음",
      "value": [
        { "id": "credit", "types": ["credit"] },
        { "id": "check", "types": ["check"] }
      ],
      "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "json" },
      "note": "12-08 회의: 전체 순위 대신 유형별 맞춤 추천. 카드 규칙의 type(credit/check)으로 묶음. 교통·여행 특화 분류가 정해지면 이 값만 바꿈(step5_plan E1)"
    },
    {
      "key": "next_month_avg_months", "label": "추천 카드 다음 달 예상 혜택 평균 개월 수",
      "value": 6, "unit": "개월", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 6 },
      "note": "12-08 회의: 다음 달 예상 혜택 = 시뮬레이션 최근 N개월 월 혜택(마일 환산 포함) 평균. 이 카드로 계속 결제한다고 가정한 값이라 항상 가정분(step5_plan E2)"
    },
    {
      "key": "tax_reach_avg_months", "label": "공제 문턱 도달 예상에 쓰는 최근 개월 수",
      "value": 3, "unit": "개월", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 6 },
      "note": "12-12 6단계 N2: 문턱 전이면 기준월을 뺀 최근 N개월 공제 대상 사용액의 일평균으로 남은 금액을 채우는 날짜를 추정(가정). 추가 소비를 권하지 않고 지금 속도를 보여 주는 용도"
    },
    {
      "key": "marginal_tax_rate", "label": "절세액 추정 세율 (지방소득세 포함)",
      "value": 0.165, "unit": "", "status": "temporary",
      "editable_by": ["planner", "customer"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 0.495, "step": 0.011 },
      "note": "12-12 6단계 N5: 예상 소득공제액 × 이 세율 = 줄어드는 세금 추정(근거 창에만). 기본 16.5% = 과세표준 1,400만~5,000만 원 구간 15% + 지방소득세 10%. 실제 세액·환급액과 다름"
    },
    {
      "key": "other_card_benefit_rate", "label": "규칙 없는 카드(타사)의 결제액 대비 혜택률",
      "value": 0.01, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 0.05, "step": 0.001 },
      "note": "12-16 피그마 B4 \"카드 혜택까지 합치면\": 같은 소비를 다른 카드로 옮길 때 규칙이 없는 카드(타사 신용카드 등)에서 줄어드는 혜택 = 결제액 × 이 비율(가정). 기본 1% = 피그마 예시(60만 원 → 6,000원). iM 카드는 카드 규칙으로 계산"
    },
    {
      "key": "spending_basis_months", "label": "소비 분석 기간",
      "value": 6, "unit": "개월", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 12 },
      "note": "12-12 6단계 N8: 소비 분석(summarizeSpending)은 기준월을 뺀 최근 N개월 완료된 달의 결제로 업종별 합계·월평균을 낸다. 카드 추천 기간(simulation_basis_months)과 같게 둠"
    },
    {
      "key": "spending_top_n", "label": "소비 분석 도넛에 따로 보이는 업종 수",
      "value": 5, "unit": "개", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 8 },
      "note": "12-12 6단계 N8: 상위 N개 업종만 따로 보이고 나머지는 '그 밖의 업종' 한 묶음. 분류 못 한 결제는 따로"
    },
    {
      "key": "tax_limit_near_ratio", "label": "공제 한도 거의 참 알림 기준 (기본 한도 대비)",
      "value": 0.9, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0.5, "max": 0.99 },
      "note": "12-12 6단계 N9: 카드 소득공제(기본 한도 안)가 기본 한도의 이 비율 이상이면 '공제 한도 거의 참' 알림. 한도를 다 채우면 알림 대신 홈 배너가 '다 채웠어요'로 바뀜"
    },
    {
      "key": "home_banner_assumption_max", "label": "홈 추천 배너에서 뺄 가정 비중 기준",
      "value": 0.6, "unit": "", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 0, "max": 1, "step": 0.05 },
      "note": "12-12 형석 결정: 연간 예상 혜택(연회비 제외) 중 가정분 비중이 이 값 이상인 카드(바우처·마일 위주)는 홈 추천 배너에 올리지 않음. 상품 화면 추천에는 그대로 남음. '가정 비중 높음' 표시(high_assumption_ratio 0.3)와 별개"
    },
    {
      "key": "daily_need_round", "label": "하루 필요 금액 올림 단위",
      "value": 100, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 1000 },
      "note": "12-16 피그마 C1 앤디 팁 '하루 1,600원이면 돼요': 월말 예상 부족액 ÷ 남은 일수를 이 단위로 올림 (김실적 K-패스 25,134 ÷ 16 = 1,571 → 1,600원)"
    },
    {
      "key": "shift_round_unit", "label": "옮길 결제 금액 올림 단위",
      "value": 10000, "unit": "원", "status": "temporary",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "number", "min": 1, "max": 100000 },
      "note": "12-16 UI팀 수정 요청 C1·C2·C3 'A체크 결제 3만 원만 K-패스로': 월말 예상 부족액을 이 단위로 올린 값이 다른 카드에서 옮길 결제 금액 (김실적 K-패스 25,134 → 30,000원)"
    },
    {
      "key": "demo_asof", "label": "시연 기준일",
      "value": "2026-12-15T23:59:59", "unit": "", "status": "confirmed",
      "editable_by": ["planner"],
      "ui": { "screen": "planner", "control": "datetime" },
      "note": "엔진은 현재 시각을 쓰지 않고 이 값을 기준일로 받음"
    }
  ]
};
