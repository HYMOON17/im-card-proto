window.CARD_RULES = {
  "schema_version": "1.0",
  "note": "11종(P0: A 체크, K-패스 신용, K-패스 체크 / 12-08 추가: 트래블, LIVING, UntacT, 똑디 체크, Z 체크, 스카이패스 v2 Gold, 모두의그린, ZENITH). 형식은 docs/interfaces.md 1-3, 값은 docs/source PDF(쪽수는 각 source.page) 기준이며 docs/cards_rules_spec.md v2.2와 대조함(8종은 2026-12-08 PDF 리플렛 쪽을 직접 보고 작성). 혜택은 거래 업종이 benefit.category와 같고 가맹점명이 merchants 중 하나를 포함할 때(공백 무시) 대상.",
  "cards": [
    {
      "product_code": "IM_A_CHECK",
      "name": "iM A 체크카드",
      "type": "check",
      "brand": ["BC_DOMESTIC"],
      "annual_fee": { "BC_DOMESTIC": 0 },
      "status": "confirmed",
      "service_start": "2024-07-31",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": [],
        "source": { "page": 6, "section": "할인 서비스 제공 기준 > 전월 이용금액 산정 기준·합산 제외 대상", "note": "후불교통은 실적 인정(제외 대상에 없음). 매출 취소는 취소전표 접수월에서 차감" }
      },
      "tiers": [
        { "id": "T30", "min_prev_month": 300000, "total_cap": 10000,
          "source": { "page": 6, "section": "전월 이용금액 조건, 통합 월 할인한도" } }
      ],
      "cap_groups": [],
      "card_count_limit": {
        "per": "day", "max": 1,
        "applies_to": ["ONLINE", "DELIVERY", "CVS", "FOOD", "BEAUTY", "COFFEE"],
        "source": { "page": 6, "section": "할인 서비스 (영역별 '통합 1일 1회', 스트리밍 제외)" }
      },
      "benefits": [
        {
          "id": "ONLINE", "category": "ONLINE_SHOPPING",
          "merchants": ["쿠팡", "무신사", "오늘의집", "마켓컬리"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 20000,
          "channel": "online_official", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "온라인 쇼핑 5% 할인" }
        },
        {
          "id": "DELIVERY", "category": "DELIVERY",
          "merchants": ["배달의민족", "요기요", "쿠팡이츠"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 20000,
          "channel": "online_official", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "배달앱 5% 할인" }
        },
        {
          "id": "CVS", "category": "CVS",
          "merchants": ["GS25", "세븐일레븐", "CU", "이마트24"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "편의점 5% 할인 (오프라인만, 임대매장 제외)" }
        },
        {
          "id": "FOOD", "category": "FASTFOOD",
          "merchants": ["맥도날드", "버거킹", "맘스터치", "롯데리아", "써브웨이", "쉐이크쉑", "배스킨라빈스"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "푸드 5% 할인 (오프라인만, 임대매장 제외)" }
        },
        {
          "id": "BEAUTY", "category": "BEAUTY",
          "merchants": ["올리브영", "다이소"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline_or_official", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "뷰티·잡화 5% 할인 (오프라인·공식 온라인몰/앱, 임대매장 제외)" }
        },
        {
          "id": "COFFEE", "category": "CAFE",
          "merchants": ["스타벅스", "공차", "이디야", "투썸플레이스", "커피빈", "블루보틀"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.10, "min_txn": 10000,
          "channel": "offline_or_official", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "커피 10% 할인 (오프라인·공식앱, 상품권·선불카드 충전과 임대매장 제외)" },
          "note": "상품권·충전은 업종이 GIFT_CARD·PREPAID로 분류되어 대상에서 빠짐"
        },
        {
          "id": "STREAMING", "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+", "밀리의서재"],
          "benefit_type": "discount", "rate": 0.10, "min_txn": 10000,
          "channel": "online_official", "cap": { "T30": 2000 },
          "source": { "page": 6, "section": "스트리밍 10% 할인 (공식 홈페이지·앱, 통신요금 합산·인앱결제 제외, 1일 1회 대상 아님)" },
          "note": "통신요금 합산·인앱결제는 가맹점명이 통신사·앱스토어로 들어와 업종이 달라 대상에서 빠짐"
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "easy_pay_merchant_names", "rounding"],
      "unmodeled": [
        "후불교통 기능(결제수단, 할인 없음)",
        "발급수수료 2,000원(온라인 발급 면제, 조건 충족 시 캐시백)",
        "신규 발급 특례(수령월 포함 다음 달까지 실적 무관 할인)"
      ],
      "sources": {
        "annual_fee": { "page": 6, "section": "카드 발급 안내 > 연회비 없음, 브랜드 국내전용(BC)" },
        "discount_excluded": { "page": 6, "section": "기타 > 할인 제외 대상, 간편결제 승인 가맹점번호" },
        "service_start": { "page": 5, "section": "유의사항 (2024년 7월 31일 출시)" }
      },
      "source": { "doc": "docs/source/iM A체크카드 상품안내.pdf", "approval": "준법감시인 심의필 제24-1390호(2024.07.22)", "page": 6, "approval_page": 5 }
    },

    {
      "product_code": "IM_KPASS_CREDIT",
      "name": "iM K-패스 카드",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "MASTERCARD"],
      "annual_fee": { "BC_DOMESTIC": 5000, "MASTERCARD": 5000 },
      "status": "confirmed",
      "service_start": "2025-02-14",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 6, "section": "청구할인 서비스 제공 기준 > 전월 이용금액 산정 기준·합산 제외 대상", "note": "일시불+할부, 할부·리볼빙은 최초 승인일 기준. 현금서비스·카드론·연회비·이자는 FEE로 처리. 후불교통 이용금액은 실적 제외" }
      },
      "tiers": [
        { "id": "T30", "min_prev_month": 300000, "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 이용금액별 월 할인한도 30만원)" } },
        { "id": "T60", "min_prev_month": 600000, "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 이용금액별 월 할인한도 60만원)" } }
      ],
      "cap_groups": [
        { "id": "LIFE", "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구할인 서비스 표 (생활업종 7개 영역 한도 셀 병합 = 통합 한도)" } }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "TRANSIT", "category": "TRANSIT",
          "merchants": ["후불교통(버스)", "후불교통(지하철)"],
          "benefit_type": "discount", "rate": 0.10, "min_txn": 0,
          "channel": "any", "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "대중교통 요금 10% 할인 (버스·지하철 GTX·대경선·공항철도 포함, 시외·고속·공항리무진·공항버스 제외, 명세서 기재 이용일 기준)" },
          "note": "시외·고속버스·공항버스는 업종이 INTERCITY 등이라 대상에서 빠짐"
        },
        {
          "id": "DELIVERY", "category": "DELIVERY",
          "merchants": ["배달의민족", "요기요", "쿠팡이츠"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 20000,
          "channel": "online_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "배달앱 5% 할인 (공식 홈페이지·앱, 2만원 이상)" }
        },
        {
          "id": "TELECOM", "category": "TELECOM",
          "merchants": ["SKT", "KT", "LG U+"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 50000,
          "channel": "any", "requires_autopay": true, "cap_group": "LIFE",
          "source": { "page": 6, "section": "이동통신 5% 할인 (5만원 이상, 이 카드 자동납부만, 일부 알뜰폰·선불폰·결합상품 제외)" },
          "note": "알뜰폰·선불폰·결합상품 구분은 데이터에 없어 계산하지 않음(가맹점명이 SKT·KT·LG U+인 거래만 대상)"
        },
        {
          "id": "COFFEE", "category": "CAFE",
          "merchants": ["스타벅스", "투썸플레이스", "커피빈", "폴바셋", "이디야", "블루보틀"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 5% 할인 (1만원 이상, 임대매장 제외, 커피는 오프라인·공식 온라인, 상품권·충전 제외)" }
        },
        {
          "id": "LIVING", "category": "BEAUTY",
          "merchants": ["다이소", "올리브영"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 5% 할인 (1만원 이상, 임대매장 제외, 생활용품은 오프라인·공식 온라인)" }
        },
        {
          "id": "CVS", "category": "CVS",
          "merchants": ["GS25", "CU", "세븐일레븐", "이마트24"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "offline", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 5% 할인 (1만원 이상, 임대매장 제외, 편의점은 오프라인만)" }
        },
        {
          "id": "MOVIE", "category": "MOVIE",
          "merchants": ["CGV", "메가박스", "롯데시네마"],
          "merchant_excludes": ["매점"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 20000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "영화 5% 할인 (2만원 이상, 오프라인·공식 온라인, 매점·관람권·예매대행 제외)" },
          "note": "관람권은 GIFT_CARD, 예매대행은 다른 가맹점명이라 대상에서 빠짐"
        },
        {
          "id": "OTT", "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+"],
          "benefit_type": "discount", "rate": 0.05, "min_txn": 10000,
          "channel": "online_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "OTT 5% 할인 (1만원 이상, 공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "autopay_inference", "easy_pay_merchant_names", "installment_default", "rounding", "kpass_refund_include"],
      "unmodeled": [
        "그린서비스(에코머니 적립, 공공시설 할인)",
        "해외 이용(국내 데이터만 사용)",
        "신규 발급 특례(수령월 포함 다음 달까지 30만원 구간 혜택)",
        "모두의카드(구 K-패스) 정부 대중교통 환급(카드 혜택과 별개)"
      ],
      "sources": {
        "annual_fee": { "page": 6, "section": "연회비 > 국내전용(BC)/국내외겸용(Mastercard) 본인 5,000원(기본 0 + 제휴 5,000), 가족카드 불가" },
        "discount_excluded": { "page": 6, "section": "청구할인 제외 대상, 기타 (간편결제·키오스크·온라인 결제 등 가맹점번호 비대상)" },
        "service_start": { "page": 5, "section": "유의사항 (2025년 02월 14일 출시)" }
      },
      "source": { "doc": "docs/source/iM K-패스 카드.pdf", "approval": "준법감시인 심의필 제25-142호(2025.01.24), 여신금융협회 심의필 제2025-C1a-01509호(2025.02.11)", "page": 6, "approval_page": 5 }
    },

    {
      "product_code": "IM_KPASS_CHECK",
      "name": "iM K-패스 체크카드",
      "type": "check",
      "brand": ["BC_DOMESTIC"],
      "annual_fee": { "BC_DOMESTIC": 0 },
      "status": "confirmed",
      "service_start": "2025-02-14",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT"],
        "excluded_flags": [],
        "source": { "page": 6, "section": "할인 서비스 제공 기준 > 전월 이용금액 산정 기준·합산 제외 대상", "note": "국내 이용금액. 후불교통 이용금액은 실적 제외" }
      },
      "tiers": [
        { "id": "T20", "min_prev_month": 200000, "total_cap": null,
          "source": { "page": 6, "section": "할인 서비스 표 (전월 이용금액 20만원 이상 시 월 할인한도), 전월 이용금액 조건" } }
      ],
      "cap_groups": [
        { "id": "LIFE", "cap": { "T20": 2000 },
          "source": { "page": 6, "section": "할인 서비스 표 (생활업종 7개 영역 한도 셀 병합 = 통합 한도)" } }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "TRANSIT", "category": "TRANSIT",
          "merchants": ["후불교통(버스)", "후불교통(지하철)"],
          "benefit_type": "discount", "rate": 0.10, "min_txn": 0,
          "channel": "any", "cap": { "T20": 2000 },
          "source": { "page": 6, "section": "대중교통 요금 10% 할인 (시외·고속·공항리무진·공항버스 제외, 명세서 기재 이용일 기준)" }
        },
        {
          "id": "DELIVERY", "category": "DELIVERY",
          "merchants": ["배달의민족", "요기요", "쿠팡이츠"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 20000,
          "channel": "online_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "배달앱 2% 할인 (공식 홈페이지·앱, 2만원 이상)" }
        },
        {
          "id": "TELECOM", "category": "TELECOM",
          "merchants": ["SKT", "KT", "LG U+"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 50000,
          "channel": "any", "requires_autopay": true, "cap_group": "LIFE",
          "source": { "page": 6, "section": "이동통신 2% 할인 (5만원 이상, 이 카드 자동납부만, 일부 알뜰폰·선불폰·결합상품 제외)" }
        },
        {
          "id": "COFFEE", "category": "CAFE",
          "merchants": ["스타벅스", "투썸플레이스", "커피빈", "폴바셋", "이디야", "블루보틀"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 10000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 2% 할인 (1만원 이상, 임대매장 제외, 커피는 오프라인·공식 온라인, 상품권·충전 제외)" }
        },
        {
          "id": "LIVING", "category": "BEAUTY",
          "merchants": ["다이소", "올리브영"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 10000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 2% 할인 (1만원 이상, 임대매장 제외, 생활용품은 오프라인·공식 온라인)" }
        },
        {
          "id": "CVS", "category": "CVS",
          "merchants": ["GS25", "CU", "세븐일레븐", "이마트24"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 10000,
          "channel": "offline", "cap_group": "LIFE",
          "source": { "page": 6, "section": "커피·생활용품·편의점 2% 할인 (1만원 이상, 임대매장 제외, 편의점은 오프라인만)" }
        },
        {
          "id": "MOVIE", "category": "MOVIE",
          "merchants": ["CGV", "메가박스", "롯데시네마"],
          "merchant_excludes": ["매점"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 20000,
          "channel": "offline_or_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "영화 2% 할인 (2만원 이상, 오프라인·공식 온라인, 매점·관람권·예매대행 제외)" }
        },
        {
          "id": "OTT", "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+"],
          "benefit_type": "discount", "rate": 0.02, "min_txn": 10000,
          "channel": "online_official", "cap_group": "LIFE",
          "source": { "page": 6, "section": "OTT 2% 할인 (1만원 이상, 공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "autopay_inference", "easy_pay_merchant_names", "rounding", "kpass_refund_include"],
      "unmodeled": [
        "후불교통 기능(결제수단, 월 이용한도 10만원)",
        "그린서비스(에코머니 적립, 공공시설 할인)",
        "발급수수료 2,000원(온라인 발급 면제, 조건 충족 시 캐시백)",
        "신규 발급 특례(수령월 포함 다음 달까지 실적 무관 할인)",
        "모두의카드(구 K-패스) 정부 대중교통 환급(카드 혜택과 별개)"
      ],
      "sources": {
        "annual_fee": { "page": 5, "section": "카드 발급 안내 > 연회비 없음, 브랜드 국내전용(BC), 만 18세 이상, 가족카드 불가" },
        "discount_excluded": { "page": 6, "section": "기타 > 할인 제외 대상(상품권·선불카드 구입·충전, 매출취소), 간편결제·키오스크·온라인 결제 등 가맹점번호 비대상" },
        "service_start": { "page": 5, "section": "유의사항 (2025년 02월 14일 출시)" }
      },
      "source": { "doc": "docs/source/iM K-패스 체크카드.pdf", "approval": "준법감시인 심의필 제25-143호(2025.01.24)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_TRAVEL",
      "name": "iM 트래블 카드",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "VISA"],
      "annual_fee": { "BC_DOMESTIC": 14000, "VISA": 15000 },
      "status": "confirmed",
      "service_start": "2025-08-21",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 6, "section": "전월 이용금액 산정 기준·합산 제외 대상", "note": "국내 일시불+할부, 승인일 기준. 후불교통은 실적 인정. 해외 가맹점·'내 외화 머니' 이용금액도 제외(국내 데이터라 해당 없음)" }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구 할인 서비스 표 (전월 30만원 이상)" }
        },
        {
          "id": "T60",
          "min_prev_month": 600000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구 할인 서비스 표 (전월 60만원 이상)" }
        }
      ],
      "cap_groups": [
        {
          "id": "DAILY_A",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구 할인 서비스 표 (일상생활: 온라인쇼핑·배달앱 한도 셀 병합)" }
        },
        {
          "id": "DAILY_B",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구 할인 서비스 표 (일상생활: 커피·편의점·생활용품 한도 셀 병합)" }
        },
        {
          "id": "DAILY_C",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구 할인 서비스 표 (일상생활: 이동통신·스트리밍 한도 셀 병합)" }
        },
        {
          "id": "TRAVEL",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구 할인 서비스 표 (여행: 여행플랫폼·면세점·항공 한도 셀 병합)" }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "ONLINE",
          "category": "ONLINE_SHOPPING",
          "merchants": ["쿠팡", "컬리", "무신사", "오늘의집"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 20000,
          "channel": "online_official",
          "cap_group": "DAILY_A",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "온라인쇼핑·배달앱 10% (공식 홈페이지·앱, 2만원 이상, 할인영역별 1일 1회)" }
        },
        {
          "id": "DELIVERY",
          "category": "DELIVERY",
          "merchants": ["배달의민족", "쿠팡이츠"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 20000,
          "channel": "online_official",
          "cap_group": "DAILY_A",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "온라인쇼핑·배달앱 10% (공식 홈페이지·앱, 2만원 이상, 할인영역별 1일 1회)" },
          "note": "요기요는 대상 아님"
        },
        {
          "id": "COFFEE",
          "category": "CAFE",
          "merchants": ["스타벅스", "투썸플레이스", "블루보틀"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 10000,
          "channel": "offline_or_official",
          "cap_group": "DAILY_B",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "커피·편의점·생활용품 10% (1만원 이상, 임대매장 제외, 커피는 오프라인·공식 온라인)" }
        },
        {
          "id": "CVS",
          "category": "CVS",
          "merchants": ["GS25", "세븐일레븐", "CU", "이마트24"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 10000,
          "channel": "offline",
          "cap_group": "DAILY_B",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "커피·편의점·생활용품 10% (1만원 이상, 임대매장 제외, 편의점은 오프라인만)" }
        },
        {
          "id": "LIVING",
          "category": "BEAUTY",
          "merchants": ["올리브영", "다이소"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 10000,
          "channel": "offline_or_official",
          "cap_group": "DAILY_B",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "커피·편의점·생활용품 10% (1만원 이상, 임대매장 제외, 생활용품은 오프라인·공식 온라인)" }
        },
        {
          "id": "TELECOM",
          "category": "TELECOM",
          "merchants": ["SKT", "KT", "LG U+"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "any",
          "requires_autopay": true,
          "cap_group": "DAILY_C",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "이동통신·스트리밍 10% (이동통신은 자동납부, 결합상품·선불폰·일부 알뜰폰 제외)" }
        },
        {
          "id": "STREAMING",
          "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "DAILY_C",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "이동통신·스트리밍 10% (스트리밍은 공식 홈페이지·앱 정기 구독, 통신요금 합산·인앱결제 제외)" }
        },
        {
          "id": "TRAVEL_PLATFORM",
          "category": "TRAVEL_PLATFORM",
          "merchants": ["NOL", "여기어때"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "TRAVEL",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "여행플랫폼·면세점 5% (여행플랫폼은 공식 홈페이지·앱, 국내 원화결제만)" }
        },
        {
          "id": "DUTY_FREE",
          "category": "DUTY_FREE",
          "merchants": ["신라", "신세계", "롯데"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 0,
          "channel": "offline_or_official",
          "cap_group": "TRAVEL",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "여행플랫폼·면세점 5% (면세점은 오프라인(임대매장 제외)·공식 온라인, 국내 원화결제만)" },
          "note": "업종이 DUTY_FREE이고 가맹점명에 신라·신세계·롯데가 있을 때"
        },
        {
          "id": "AIRLINE",
          "category": "AIRLINE",
          "merchants": ["대한항공", "티웨이", "진에어"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "TRAVEL",
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "항공 5% (항공사 공식 홈페이지·앱, 여행사·대행 제외, 국내 원화결제만)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "lounge": {
        "visits_per_year": 2,
        "min_prev_month": 300000,
        "brands": ["VISA"],
        "source": { "page": 6, "section": "공항 라운지 무료 이용 서비스 (반기별 1회·연 2회, 전월 30만원, 국내외겸용(VISA) 본인)" }
      },
      "uses_assumptions": [
        "channel_unknown_policy",
        "autopay_inference",
        "easy_pay_merchant_names",
        "installment_default",
        "rounding",
        "lounge_value_krw_per_visit",
        "lounge_visits_per_year",
        "card_brand_policy"
      ],
      "unmodeled": ["'내 외화 머니' 해외 이용 수수료 면제(해외 이용)", "해외 이용(국내 데이터만 사용)", "신규 발급 특례(수령월 포함 다음 달까지 30만원 구간 혜택)"],
      "sources": {
        "annual_fee": { "page": 5, "section": "연회비 안내 > 국내전용(BC) 14,000원 / 국내외겸용(VISA) 15,000원, 가족카드 불가" },
        "discount_excluded": { "page": 6, "section": "기타 > 청구할인 제외 대상, 간편결제·키오스크·온라인 결제 등 가맹점번호 비대상" },
        "service_start": { "page": 5, "section": "유의사항 (2025년 8월 21일 출시)" }
      },
      "source": { "doc": "docs/source/iM 트래블 카드.pdf", "approval": "준법감시인 심의필 제25-1541호(2025.06.26), 여신금융협회 심의필 제2025-C1a-10040호(2025.07.14)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_LIVING",
      "name": "iM LIVING 카드",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "MASTERCARD"],
      "annual_fee": { "BC_DOMESTIC": 10000, "MASTERCARD": 10000 },
      "status": "confirmed",
      "service_start": "2024-11-18",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 6, "section": "청구할인 서비스 제공 기준 > 전월 이용금액 산정 기준·합산 제외 대상", "note": "국내 일시불+할부. 관리비·도시가스·전기요금은 할인 대상이지만 실적에서는 제외. 후불교통은 실적 인정" }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 30만원 이상)" }
        },
        {
          "id": "T60",
          "min_prev_month": 600000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 60만원 이상)" }
        }
      ],
      "cap_groups": [
        {
          "id": "UTIL",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구할인 서비스 표 (생활요금: 도시가스비·전기요금·이동통신 한도 셀 병합)" }
        },
        {
          "id": "SHOP",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구할인 서비스 표 (생활쇼핑: 온라인쇼핑·배달앱·대형마트·생활용품 한도 셀 병합)" }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "APT",
          "category": "APT_MGMT",
          "merchants": [],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 50000,
          "channel": "any",
          "requires_autopay": true,
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "아파트관리비 10% (카드 자동납부, 5만원 이상)" },
          "note": "업종이 APT_MGMT인 모든 가맹점"
        },
        {
          "id": "GAS",
          "category": "UTILITY",
          "merchants": ["도시가스"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 50000,
          "channel": "any",
          "requires_autopay": true,
          "cap_group": "UTIL",
          "source": { "page": 6, "section": "도시가스비·전기요금·이동통신 10% (카드 자동납부, 5만원 이상)" }
        },
        {
          "id": "ELECTRIC",
          "category": "UTILITY",
          "merchants": ["한국전력", "전기요금"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 50000,
          "channel": "any",
          "requires_autopay": true,
          "cap_group": "UTIL",
          "source": { "page": 6, "section": "도시가스비·전기요금·이동통신 10% (카드 자동납부, 5만원 이상)" },
          "note": "상하수도는 대상 아님"
        },
        {
          "id": "TELECOM",
          "category": "TELECOM",
          "merchants": ["SKT", "KT", "LG U+"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 50000,
          "channel": "any",
          "requires_autopay": true,
          "cap_group": "UTIL",
          "source": { "page": 6, "section": "도시가스비·전기요금·이동통신 10% (자동납부, 5만원 이상, 알뜰폰·선불폰·결합상품 제외)" }
        },
        {
          "id": "STREAMING",
          "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+"],
          "benefit_type": "discount",
          "rate": 0.3,
          "min_txn": 10000,
          "channel": "online_official",
          "cap": { "T30": 3000, "T60": 6000 },
          "source": { "page": 6, "section": "스트리밍 30% (1만원 이상, 공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" }
        },
        {
          "id": "ONLINE",
          "category": "ONLINE_SHOPPING",
          "merchants": ["쿠팡", "컬리"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 20000,
          "channel": "online_official",
          "cap_group": "SHOP",
          "source": { "page": 6, "section": "온라인쇼핑·배달앱 5% (2만원 이상, 공식 홈페이지·앱)" }
        },
        {
          "id": "DELIVERY",
          "category": "DELIVERY",
          "merchants": ["배달의민족", "요기요", "쿠팡이츠"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 20000,
          "channel": "online_official",
          "cap_group": "SHOP",
          "source": { "page": 6, "section": "온라인쇼핑·배달앱 5% (2만원 이상, 공식 홈페이지·앱)" }
        },
        {
          "id": "MART",
          "category": "MART",
          "merchants": ["이마트", "홈플러스", "롯데마트", "트레이더스"],
          "merchant_excludes": ["이마트 에브리데이", "롯데슈퍼", "홈플러스 익스프레스", "이마트24"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 30000,
          "channel": "offline",
          "cap_group": "SHOP",
          "source": { "page": 6, "section": "대형마트 5% (3만원 이상, 오프라인 쇼핑 결제만(상품권·주차장 등 제외)·임대매장 제외, 기업형 슈퍼마켓 제외)" }
        },
        {
          "id": "LIVING",
          "category": "BEAUTY",
          "merchants": ["다이소", "올리브영"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 10000,
          "channel": "offline_or_official",
          "cap_group": "SHOP",
          "source": { "page": 6, "section": "생활용품 5% (1만원 이상, 오프라인·공식 온라인, 임대매장 제외)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "autopay_inference", "easy_pay_merchant_names", "installment_default", "rounding"],
      "unmodeled": ["해외 이용(국내 데이터만 사용)", "신규 발급 특례(수령월 포함 다음 달까지 30만원 구간 혜택)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "연회비 > 국내전용(BC)/국내외겸용(Mastercard) 본인·가족 각 10,000원" },
        "discount_excluded": { "page": 6, "section": "청구할인 제외 대상, 기타 (간편결제·키오스크·온라인 결제 등 가맹점번호 비대상)" },
        "service_start": { "page": 5, "section": "유의사항 (출시일, cards_rules_spec ⑤)" }
      },
      "source": { "doc": "docs/source/iM LIVING 카드.pdf", "approval": "준법감시인 심의필 제24-1882호(2024.10.25), 여신금융협회 심의필 제2024-C1a-13925호(2024.11.08)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_UNTACT",
      "name": "iM UntacT 카드",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "MASTERCARD"],
      "annual_fee": { "BC_DOMESTIC": 10000, "MASTERCARD": 10000 },
      "status": "confirmed",
      "service_start": "2021-06-28",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 6, "section": "청구할인 서비스 제공 기준 > 전월 이용금액 산정 기준·합산 제외 대상", "note": "국내외 일시불+할부, 승인일 기준. 후불교통은 실적 인정" }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 30만원 이상)" }
        },
        {
          "id": "T60",
          "min_prev_month": 600000,
          "total_cap": null,
          "source": { "page": 6, "section": "청구할인 서비스 표 (전월 60만원 이상)" }
        }
      ],
      "cap_groups": [
        {
          "id": "STREAM",
          "cap": { "T30": 5000, "T60": 10000 },
          "source": { "page": 6, "section": "청구할인 서비스 표 (스트리밍 한도 — OTT·음악을 한 영역으로 묶음)" }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "DELIVERY",
          "category": "DELIVERY",
          "merchants": ["배달의민족", "요기요", "쿠팡이츠"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "online_official",
          "cap": { "T30": 5000, "T60": 10000 },
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "배달 앱 10% (공식 홈페이지·앱, 대상 배달 앱 통합 1일 1회)" }
        },
        {
          "id": "STREAMING",
          "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "웨이브"],
          "benefit_type": "discount",
          "rate": 0.3,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "STREAM",
          "source": { "page": 6, "section": "스트리밍 30% (공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" },
          "note": "음악 스트리밍(FLO·멜론·지니뮤직)과 같은 영역. 업종 코드가 달라 혜택을 둘로 나누고 한도는 STREAM 그룹으로 묶음"
        },
        {
          "id": "MUSIC",
          "category": "MUSIC_STREAMING",
          "merchants": ["FLO", "멜론", "지니뮤직"],
          "benefit_type": "discount",
          "rate": 0.3,
          "min_txn": 0,
          "channel": "online_official",
          "source": { "page": 6, "section": "스트리밍 30% (공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" },
          "cap_group": "STREAM"
        },
        {
          "id": "EASYPAY",
          "category": "EASY_PAY_PG",
          "merchants": ["삼성페이", "네이버페이", "카카오페이", "쿠페이", "스마일페이", "페이코", "SSG페이"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 10000,
          "channel": "any",
          "cap": { "T30": 10000, "T60": 15000 },
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "간편결제 10% (1만원 이상, 국내 온·오프라인, 대상 간편결제 통합 1일 1회, 해외 제외)" },
          "note": "간편결제는 가맹점명(easy_pay_merchant_names)으로만 판단. 배달 앱·스트리밍 가맹점을 간편결제로 결제하면 그 영역 할인(가맹점명이 배달 앱·스트리밍이면 위 혜택이 먼저 일치). 토스페이는 대상 아님"
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "easy_pay_merchant_names", "installment_default", "rounding"],
      "unmodeled": ["해외 이용(국내 데이터만 사용)", "신규 발급 특례(수령월 포함 다음 달까지 30만원 구간 혜택)", "간편결제로 결제한 실제 구매처(판단하지 않음)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "연회비 > 국내전용(BC)/국내외겸용(Mastercard) 본인·가족 각 10,000원" },
        "discount_excluded": { "page": 6, "section": "청구 할인 제외 대상 (상품권·선불카드 구입·충전, 매출취소, 무이자할부). 간편결제는 할인 대상이라 제외 목록에 넣지 않음" },
        "service_start": { "page": 5, "section": "유의사항 (출시일, cards_rules_spec ⑥)" }
      },
      "source": { "doc": "docs/source/iM UntacT 카드.pdf", "approval": "여신금융협회 심의필 제2021-C1a-05530호(2021.06.25)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_DDOKDI_CHECK",
      "name": "iM 똑디 체크카드",
      "type": "check",
      "brand": ["BC_DOMESTIC", "MASTERCARD"],
      "annual_fee": { "BC_DOMESTIC": 0, "MASTERCARD": 0 },
      "status": "confirmed",
      "service_start": "2020-02-28",
      "transit_payable": false,
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT", "TOLL"],
        "excluded_flags": [],
        "source": {
          "page": 6,
          "section": "월간 통합 할인한도 및 서비스 제공 조건 (전월 실적 산정 시 제외)",
          "note": "국내 가맹점 이용금액. 상품권·기프트카드, 제세공과금, 대학등록금, 후불교통(지하철·버스·고속도로 통행료 등), 아파트관리비, 각종 수수료·이자 제외. 4대보험은 제외 목록에 없음"
        }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": 7000,
          "source": { "page": 6, "section": "월간 통합 할인한도 (30만원 이상~50만원 미만 7,000원)" }
        },
        {
          "id": "T50",
          "min_prev_month": 500000,
          "total_cap": 12000,
          "source": { "page": 6, "section": "월간 통합 할인한도 (50만원 이상 12,000원)" }
        }
      ],
      "cap_groups": [],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "COFFEE",
          "category": "CAFE",
          "merchants": ["스타벅스", "이디야"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "cashback",
          "rate": 0.05,
          "min_txn": 5000,
          "channel": "any",
          "cap": { "T30": 3000, "T50": 3000 },
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "커피 5% 캐시백 (건당 5천원 이상, 일 1회, 월 최대 3,000원, 백화점·마트 등 입점매장·상품권·선불카드 충전 제외)" }
        },
        {
          "id": "MOVIE",
          "category": "MOVIE",
          "merchants": ["CGV", "롯데시네마", "메가박스"],
          "benefit_type": "flat",
          "amount": 3000,
          "min_txn": 12000,
          "channel": "offline_or_official",
          "cap": { "T30": 3000, "T50": 3000 },
          "count_limit": { "per": "month", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "영화 3,000원 캐시백 (건당 12,000원 이상, 월 1회, 영화관 홈페이지·앱 예매·현장결제, 예매 대행 제외)" }
        },
        {
          "id": "CVS",
          "category": "CVS",
          "merchants": ["CU", "GS25"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "cashback",
          "rate": 0.05,
          "min_txn": 10000,
          "channel": "offline",
          "cap": { "T30": 3000, "T50": 3000 },
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "편의점 5% 캐시백 (건당 1만원 이상, 일 1회, 월 최대 3,000원, 온라인·입점매장·상품권 제외)" }
        },
        {
          "id": "TELECOM",
          "category": "TELECOM",
          "merchants": ["SKT", "KT", "LG U+"],
          "benefit_type": "cashback",
          "rate": 0.05,
          "min_txn": 50000,
          "channel": "any",
          "requires_autopay": true,
          "cap": { "T30": 3000, "T50": 3000 },
          "count_limit": { "per": "month", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "통신 5% 캐시백 (휴대폰 자동이체, 건당 5만원 이상, 월 1회, 월 최대 3,000원, 알뜰폰 제외)" }
        },
        {
          "id": "LIVING",
          "category": "BEAUTY",
          "merchants": ["올리브영", "다이소"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "cashback",
          "rate": 0.05,
          "min_txn": 5000,
          "channel": "offline",
          "cap": { "T30": 3000, "T50": 3000 },
          "count_limit": { "per": "day", "scope": "benefit", "max": 1 },
          "source": { "page": 6, "section": "잡화 5% 캐시백 (건당 5천원 이상, 일 1회, 월 최대 3,000원, 온라인·입점매장·상품권 제외)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "CANCELLED"],
      "annual_benefits": [],
      "uses_assumptions": ["channel_unknown_policy", "autopay_inference", "rounding"],
      "unmodeled": ["신규 발급 특례(등록일부터 다음 달 말일까지 실적 무관 7,000원 한도)", "해외 이용(국내 데이터만 사용)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "카드 발급안내 > 연회비 없음, 브랜드 BC(국내전용)·Mastercard(국내외겸용), 교통구분 비교통" },
        "transit_payable": { "page": 6, "section": "카드 발급안내 > 교통구분 비교통 (questions.md Q13)" },
        "discount_excluded": { "page": 6, "section": "상품서비스 > 영역별 상품권·기프트카드 구매·선불카드 충전 제외. 간편결제 제외 문구 없음" },
        "service_start": { "page": 5, "section": "유의사항 (출시일, cards_rules_spec ⑦)" }
      },
      "source": { "doc": "docs/source/iM 똑디체크카드.pdf", "approval": "준법감시인 심의필 제26-1225호(2026.05.15)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_Z_CHECK",
      "name": "iM Z 체크카드",
      "type": "check",
      "brand": ["BC_DOMESTIC"],
      "annual_fee": { "BC_DOMESTIC": 0 },
      "status": "confirmed",
      "service_start": "2022-03-17",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": [],
        "source": { "page": 6, "section": "할인 서비스 (전월 실적 조건 없음)", "note": "실적 조건이 없어 구간 계산에는 쓰이지 않음. 다른 카드와 같은 공통 제외 항목만 둠" }
      },
      "tiers": [
        {
          "id": "T0",
          "min_prev_month": 0,
          "total_cap": null,
          "source": { "page": 6, "section": "할인 서비스 (전월 실적 조건 없음, 할인 횟수·한도 제한 없음)" }
        }
      ],
      "cap_groups": [],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "CASHBACK",
          "benefit_type": "cashback",
          "rate": 0.002,
          "min_txn": 0,
          "channel": "any",
          "source": { "page": 6, "section": "국내 가맹점 이용액의 0.2% 할인(캐시백), 횟수·한도 없음" },
          "note": "업종·가맹점을 비워 두면 전 가맹점 대상 (questions.md Q8)"
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "TRANSIT", "FEE", "INSTALLMENT_FREE", "CANCELLED"],
      "annual_benefits": [],
      "uses_assumptions": ["rounding"],
      "unmodeled": ["후불교통 기능(결제수단, 캐시백 없음)", "발급수수료 2,000원(온라인 발급 면제)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "카드 발급 안내 > 연회비 없음, 국내전용(BC), 후불교통/비교통" },
        "discount_excluded": { "page": 6, "section": "상세 안내 > 할인(캐시백) 제외 대상: 상품권(선불카드 포함) 구입·충전, 후불교통, 각종 수수료·이자, 무이자 할부, 매출 취소" },
        "service_start": { "page": 6, "section": "유의사항 (카드 신규 출시 2022년 03월 17일)" }
      },
      "source": { "doc": "docs/source/iM Z 체크카드(후불교통형).pdf", "approval": "준법감시인 심의필 제26-1226호(2026.05.15)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_SKYPASS_V2_GOLD",
      "name": "iM 스카이패스 카드 v2 Gold",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "MASTERCARD"],
      "annual_fee": { "BC_DOMESTIC": 35000, "MASTERCARD": 35000 },
      "status": "confirmed",
      "service_start": "2023-08-14",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 6, "section": "전월 이용금액 기준 > 산정기준·합산 제외 대상", "note": "국내외 일시불+할부, 승인일 기준. 후불교통은 실적 인정(적립은 제외)" }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": null,
          "source": { "page": 6, "section": "전월 이용금액 조건 (30만원 미만 시 마일리지 적립·라운지 미제공)" }
        }
      ],
      "cap_groups": [],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "MILE",
          "benefit_type": "mileage",
          "per_amount": 1000,
          "miles": 1,
          "point_value_key": "mile_value_krw",
          "min_txn": 0,
          "channel": "any",
          "source": { "page": 6, "section": "국내 가맹점 이용금액 1천원당 1마일 (한도 없음). 결제금액 합계(적립 제외 항목 제외) ÷ 1천원, 소수점 첫째 자리 반올림" }
        }
      ],
      "discount_excluded": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT", "TOLL", "INSTALLMENT_FREE", "CANCELLED"],
      "annual_benefits": [],
      "lounge": {
        "visits_per_year": 2,
        "min_prev_month": 300000,
        "brands": ["MASTERCARD"],
        "source": { "page": 6, "section": "공항라운지 무료 이용 서비스 (월 1회·연 2회, 전월 30만원, 국내외겸용(Mastercard) 본인)" }
      },
      "uses_assumptions": ["mile_value_krw", "installment_default", "rounding", "lounge_value_krw_per_visit", "lounge_visits_per_year", "card_brand_policy"],
      "unmodeled": ["해외 가맹점 추가 1마일(월 2,000마일, Mastercard, 국내 데이터만 사용)", "신규 발급 특례(수령월 포함 다음 달까지 실적 무관 적립)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "연회비 > 국내전용(BC)/국내외겸용(Mastercard) 본인·가족 각 35,000원" },
        "discount_excluded": { "page": 6, "section": "적립 제외 항목 (공통 항목 + 무이자 할부, 후불교통, 후불 하이패스, 매출 취소). 간편결제 제외 문구 없음" },
        "service_start": { "page": 5, "section": "유의사항 (출시일, cards_rules_spec ⑨)" }
      },
      "source": {
        "doc": "docs/source/iM 스카이패스 카드 V2 Gold.pdf",
        "approval": "준법감시인 심의필 제23-920호(2023.07.20), 여신금융협회 심의필 제2023-C1a-08740호(2023.08.03)",
        "page": 6,
        "approval_page": 5
      }
    },
    {
      "product_code": "IM_MODU_GREEN",
      "name": "모두의그린카드",
      "type": "credit",
      "brand": ["BC_GLOBAL"],
      "annual_fee": { "BC_GLOBAL": 8000 },
      "status": "confirmed",
      "service_start": "2026-10-15",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT", "INTERCITY", "TOLL", "TELECOM", "INSURANCE"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": {
          "page": 6,
          "section": "전월 이용금액 기준 안내 > 합산 제외 대상",
          "note": "국내외 일시불+할부. 대중교통(시내버스·지하철·GTX), 고속버스, 고속도로 통행료, 후불하이패스, 보험업종, 통신요금, 월세·TV수신료·자동차 구매 등도 제외(데이터에 있는 업종만 코드화)"
        }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": null,
          "source": { "page": 6, "section": "월 통합 적립한도 (30만원 이상)" }
        },
        {
          "id": "T60",
          "min_prev_month": 600000,
          "total_cap": null,
          "source": { "page": 6, "section": "월 통합 적립한도 (60만원 이상)" }
        },
        {
          "id": "T90",
          "min_prev_month": 900000,
          "total_cap": null,
          "source": { "page": 6, "section": "월 통합 적립한도 (90만원 이상)" }
        }
      ],
      "cap_groups": [
        {
          "id": "WIDE",
          "cap": { "T30": 2000, "T60": 3000, "T90": 4000 },
          "source": { "page": 6, "section": "월 통합 적립한도 (광역교통)" }
        },
        {
          "id": "ECO",
          "cap": { "T30": 2000, "T60": 3000, "T90": 4000 },
          "source": { "page": 6, "section": "월 통합 적립한도 (친환경교통)" }
        },
        {
          "id": "MEAL",
          "cap": { "T30": 2000, "T60": 3000, "T90": 4000 },
          "count_limit": { "per": "month", "max": 2 },
          "source": { "page": 6, "section": "월 통합 적립한도 ((아침)커피·(점심)음식, 통합 월 2회)" }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "TRANSIT",
          "category": "TRANSIT",
          "merchants": ["후불교통(버스)", "후불교통(지하철)"],
          "benefit_type": "point",
          "rate_by_tier": { "T30": 0.1, "T60": 0.15, "T90": 0.2 },
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": { "T30": 10000, "T60": 12000, "T90": 16000 },
          "source": { "page": 6, "section": "대중교통 에코머니 적립 (시내버스·지하철·GTX 후불교통, 전월 30만 10% / 60만 15% / 90만 20%, 명세서 기재 기준)" },
          "note": "시외·고속버스, 택시, 통행료, 공항버스, 교통카드 충전은 업종이 달라 대상 아님"
        },
        {
          "id": "KTX",
          "category": "INTERCITY",
          "merchants": ["KTX", "코레일", "고속버스"],
          "benefit_type": "point",
          "rate": 0.2,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap_group": "WIDE",
          "source": { "page": 6, "section": "광역교통 20% (KTX 공식 앱·웹·현장 승차권, 고속버스 매표소·공식 온라인·티머니 앱)" },
          "note": "시외버스는 대상 아님"
        },
        {
          "id": "EV",
          "category": "EV_CHARGING",
          "merchants": [],
          "benefit_type": "point",
          "rate": 0.2,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap_group": "ECO",
          "source": { "page": 6, "section": "친환경교통 20% (전기·수소 충전소, 관리비 포함 충전요금 제외)" }
        },
        {
          "id": "BIKE",
          "category": "SHARED_MOBILITY",
          "merchants": ["카카오T바이크", "따릉이", "누비자", "어울링"],
          "benefit_type": "point",
          "rate": 0.2,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "offline_or_official",
          "cap_group": "ECO",
          "source": { "page": 6, "section": "친환경교통 20% (공유모빌리티는 공식 앱·홈페이지·현장 결제)" }
        },
        {
          "id": "MORNING_COFFEE",
          "category": "CAFE",
          "merchants": ["스타벅스", "투썸플레이스", "이디야", "컴포즈", "메가MGC커피", "폴바셋"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 10000,
          "channel": "any",
          "time_window": { "from": "08:00", "to": "10:00" },
          "cap_group": "MEAL",
          "source": { "page": 6, "section": "(아침)커피 10% (오전 8시~오전 10시, 1만원 이상, 백화점·할인점·쇼핑몰 임대매장 제외, 상품권·충전 제외)" }
        },
        {
          "id": "LUNCH",
          "category": "RESTAURANT",
          "merchants": [],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 10000,
          "channel": "any",
          "time_window": { "from": "11:00", "to": "14:00" },
          "cap_group": "MEAL",
          "source": { "page": 6, "section": "(점심)음식 10% (오전 11시~오후 2시, 일반 음식업종(식당 및 레스토랑), 1만원 이상)" }
        }
      ],
      "discount_excluded": ["GIFT_CARD", "PREPAID", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [],
      "uses_assumptions": ["eco_point_value_krw", "easy_pay_merchant_names", "installment_default", "rounding", "kpass_refund_include"],
      "unmodeled": ["그린서비스(그린카드 제휴 가맹점 추가 적립, 공공시설 할인)", "모두의카드(구 K-패스) 정부 대중교통 환급(카드 혜택과 별개)", "신규 발급 특례(수령월 포함 다음 달까지 30만원 구간 혜택)"],
      "sources": {
        "annual_fee": { "page": 5, "section": "연회비 안내 > 국내외겸용(BC Global) 본인 8,000원, 가족카드 불가, 후불교통 기본 탑재" },
        "discount_excluded": {
          "page": 6,
          "section": "유의사항 [공통] > 결제대행업체(PG)·간편결제 가맹점 적립 제외, 무이자할부(부분·변형 포함) 미적립"
        },
        "service_start": { "page": 5, "section": "유의사항 (카드 신규 출시 2026년 10월 15일)" }
      },
      "source": { "doc": "docs/source/모두의그린카드.pdf", "approval": "준법감시인 심의필 제26-2386호(2026.09.18), 여신금융협회 심의필 제2026-C1a-15293호(2026.10.07)", "page": 6, "approval_page": 5 }
    },
    {
      "product_code": "IM_ZENITH",
      "name": "iM ZENITH 카드",
      "type": "credit",
      "brand": ["BC_DOMESTIC", "VISA"],
      "annual_fee": { "BC_DOMESTIC": 117000, "VISA": 120000 },
      "status": "confirmed",
      "service_start": "2026-08-31",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD"],
        "excluded_flags": ["INSTALLMENT_FREE"],
        "source": { "page": 10, "section": "이용금액 산정 기준 > 이용금액 합산 제외 항목", "note": "전월 1일~말일 일시불+할부. 할부·리볼빙은 최초 승인일, 해외·무승인은 접수일. 후불교통은 실적 인정" }
      },
      "tiers": [
        {
          "id": "T50",
          "min_prev_month": 500000,
          "total_cap": null,
          "source": { "page": 9, "section": "라이프 할인 서비스 표 (전월 50만원 이상), 대한항공 마일리지 공통 유의사항(p.8)" }
        },
        {
          "id": "T100",
          "min_prev_month": 1000000,
          "total_cap": null,
          "source": { "page": 9, "section": "라이프 할인 서비스 표 (전월 100만원 이상)" }
        }
      ],
      "cap_groups": [
        {
          "id": "LIFE",
          "cap": { "T50": 5000, "T100": 10000 },
          "source": { "page": 9, "section": "라이프 할인 서비스 표 (온라인쇼핑·OTT·커피 한도 셀 병합 = 통합 한도)" }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "ONLINE",
          "category": "ONLINE_SHOPPING",
          "merchants": ["쿠팡", "컬리"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "LIFE",
          "source": { "page": 9, "section": "온라인쇼핑 10% (대상점 공식 홈페이지·앱 결제)" }
        },
        {
          "id": "OTT",
          "category": "OTT",
          "merchants": ["넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "디즈니+"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "online_official",
          "cap_group": "LIFE",
          "source": { "page": 9, "section": "OTT 10% (공식 홈페이지·앱, 통신요금 합산·인앱결제 제외)" }
        },
        {
          "id": "COFFEE",
          "category": "CAFE",
          "merchants": ["스타벅스", "투썸플레이스", "블루보틀"],
          "merchant_excludes": ["백화점", "할인점", "쇼핑몰", "아울렛", "이마트점", "홈플러스점", "롯데마트점"],
          "benefit_type": "discount",
          "rate": 0.1,
          "min_txn": 0,
          "channel": "any",
          "cap_group": "LIFE",
          "source": { "page": 9, "section": "커피 10% (백화점·할인점·쇼핑몰 임대매장 제외, 상품권·선불카드 구입·충전 제외)" }
        },
        {
          "id": "FUEL",
          "category": "FUEL",
          "merchants": ["SK에너지", "GS칼텍스", "S-OIL", "HD현대오일뱅크"],
          "benefit_type": "per_liter",
          "per_liter": 70,
          "max_txn_base": 100000,
          "min_txn": 0,
          "channel": "any",
          "count_limit": { "per": "month", "scope": "benefit", "max": 2 },
          "source": { "page": 9, "section": "주유 리터당 70원 (월 2회, 1회 주유 최대 10만원까지, SK에너지 고시 휘발유가로 환산, LPG 충전소 제외)" }
        },
        {
          "id": "MILE_DEPT",
          "category": "DEPARTMENT",
          "merchants": ["신세계", "현대백화점", "롯데백화점", "갤러리아"],
          "benefit_type": "mileage",
          "per_amount": 1500,
          "miles": 2,
          "point_value_key": "mile_value_krw",
          "min_txn": 0,
          "channel": "offline",
          "special": { "cap_miles_per_month": 2000, "overflow_to": "MILE_BASE" },
          "source": { "page": 8, "section": "특별 적립 백화점 1,500원당 2마일 (월 2,000마일, 오프라인 결제만, 쇼핑 외 결제·임대매장 제외)" }
        },
        {
          "id": "MILE_GOLF",
          "category": "GOLF",
          "merchants": [],
          "benefit_type": "mileage",
          "per_amount": 1500,
          "miles": 2,
          "point_value_key": "mile_value_krw",
          "min_txn": 0,
          "channel": "offline",
          "special": { "cap_miles_per_month": 2000, "overflow_to": "MILE_BASE" },
          "source": { "page": 8, "section": "특별 적립 골프장 1,500원당 2마일 (월 2,000마일, 오프라인 골프장만, 스크린골프·골프용품 제외)" }
        },
        {
          "id": "MILE_BASE",
          "benefit_type": "mileage",
          "per_amount": 1500,
          "miles": 1,
          "point_value_key": "mile_value_krw",
          "min_txn": 0,
          "channel": "any",
          "source": { "page": 8, "section": "기본 적립 국내 가맹점 1,500원당 1마일 (한도 없음, 특별 적립과 중복 없음, 특별 한도 초과분은 기본 적립)" }
        }
      ],
      "discount_excluded": ["FEE", "TAX", "UTILITY", "APT_MGMT", "SOCIAL_INS", "TUITION", "PREPAID", "GIFT_CARD", "TRANSIT", "TOLL", "INSTALLMENT_FREE", "CANCELLED", "EASY_PAY_PG"],
      "annual_benefits": [
        {
          "id": "VOUCHER",
          "type": "voucher",
          "value_key": "zenith_voucher_value_krw",
          "include_key": "zenith_voucher_include",
          "condition": { "cumulative_min": 500000, "year_key": "zenith_voucher_year" },
          "source": { "page": 7, "section": "프리미엄 바우처 제공 기준 (1차년도 누적 이용금액 50만원 이상·연회비 완납, 2차년도부터 전년도 600만원 이상, 본인 회원만)" }
        }
      ],
      "lounge": {
        "visits_per_year": 3,
        "min_prev_month": 500000,
        "brands": ["BC_DOMESTIC", "VISA"],
        "source": { "page": 9, "section": "공항라운지 무료 이용 서비스 (본인+동반 1인 통합 연 3회, 월 최대 2회, 전월 50만원, 본인 회원)" }
      },
      "uses_assumptions": [
        "channel_unknown_policy",
        "easy_pay_merchant_names",
        "installment_default",
        "rounding",
        "mile_value_krw",
        "fuel_price_krw_per_liter",
        "zenith_voucher_include",
        "zenith_voucher_value_krw",
        "zenith_voucher_year",
        "lounge_value_krw_per_visit",
        "lounge_visits_per_year",
        "card_brand_policy"
      ],
      "unmodeled": ["해외 가맹점 특별 적립(VISA, 국내 데이터만 사용)", "VISA Platinum 기본 서비스(호텔·공항·여행 할인)", "메탈 플레이트 발급수수료 8만원", "신규 발급 특례(수령월 포함 다음 달까지 50만원 구간 혜택)"],
      "sources": {
        "annual_fee": { "page": 6, "section": "연회비 > 국내외겸용(VISA) 본인 120,000원·가족 20,000원 / 국내전용(BC) 본인 117,000원·가족 17,000원" },
        "discount_excluded": {
          "page": 9,
          "section": "라이프 할인 [기타] 결제대행업체(PG)·간편결제 가맹점 제외 / p.8 적립제외 항목(공통 + 무이자 할부, 후불교통, 후불 하이패스, 매출 취소)"
        },
        "service_start": { "page": 5, "section": "출시일 (cards_rules_spec ⑪)" }
      },
      "source": { "doc": "docs/source/iM ZENITH 카드.pdf", "approval": "미확인 (15쪽 안내서에서 심의필 번호를 찾지 못함, 형석 확인 필요)", "page": 9, "approval_page": 15 }
    },
    {
      "product_code": "IM_CEO",
      "name": "iM 대표님 카드",
      "type": "credit",
      "brand": [
        "BC_DOMESTIC",
        "MASTERCARD"
      ],
      "annual_fee": {
        "BC_DOMESTIC": 30000,
        "MASTERCARD": 30000
      },
      "status": "draft",
      "service_start": "2026-09-18",
      "eligibility": {
        "profile_flag": "business_owner",
        "note": "발급대상 개인사업자(공용 및 지정)"
      },
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": [
          "TAX",
          "UTILITY",
          "APT_MGMT",
          "SOCIAL_INS",
          "TUITION",
          "PREPAID",
          "GIFT_CARD",
          "FEE",
          "TRANSIT",
          "TOLL"
        ],
        "excluded_flags": [
          "INSTALLMENT_FREE"
        ],
        "excluded_benefits": [
          "BIZ_SOCIAL",
          "BIZ_ENERGY",
          "BIZ_ONLINE",
          "BIZ_RENTAL",
          "BIZ_TELECOM",
          "BIZ_INSURANCE",
          "BIZ_GUARANTEE"
        ],
        "source": {
          "page": 5,
          "section": "서비스 제공기준 및 유의사항 > 전월 이용금액 산정기준·제외 대상",
          "note": "국내외 일시불+할부, 승인일 기준. [사업경비 5%] 혜택 받은 매출 전체 제외 → 엔진은 5% 대상과 일치하는 결제를 제외(한도 초과로 실제 적립이 0이어도 제외, 보수적 가정)"
        }
      },
      "tiers": [
        {
          "id": "T50",
          "min_prev_month": 500000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "사업경비 5% 월간 적립한도 표 (50만원 이상 100만원 미만 1만 포인트) · 국내 1% '전월 50만원 이상'"
          }
        },
        {
          "id": "T100",
          "min_prev_month": 1000000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "월간 적립한도 표 (100만원 이상 150만원 미만 2만 포인트)"
          }
        },
        {
          "id": "T150",
          "min_prev_month": 1500000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "월간 적립한도 표 (150만원 이상 3만 포인트)"
          }
        }
      ],
      "cap_groups": [
        {
          "id": "BIZ",
          "cap": {
            "T50": 10000,
            "T100": 20000,
            "T150": 30000
          },
          "source": {
            "page": 6,
            "section": "'사업경비 이용금액 5% 포인트 적립' 월간 적립한도"
          }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "BIZ_SOCIAL",
          "category": "SOCIAL_INS",
          "merchants": [
            "국민연금",
            "고용보험",
            "산재보험",
            "건강보험"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 4대보험"
          }
        },
        {
          "id": "BIZ_ENERGY",
          "category": "UTILITY",
          "merchants": [
            "한국전력",
            "도시가스"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "note": "주택용(아파트·빌라 등 일반 가정) 요금은 제외 → 사업장 요금 여부는 판단하지 않고 사업장 요금으로 가정 (unmodeled)",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 전기/도시가스 (한국전력, 지역 도시가스사업자)"
          }
        },
        {
          "id": "BIZ_ONLINE",
          "category": "ONLINE_SHOPPING",
          "merchants": [
            "네이버플러스",
            "쿠팡",
            "11번가",
            "G마켓",
            "옥션"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "channel": "online_official",
          "merchant_excludes": [
            "쿠팡이츠",
            "쿠팡플레이"
          ],
          "note": "공식 사이트·앱 결제만, 간편결제·PG 가맹점명이면 대상 아님",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 온라인쇼핑"
          }
        },
        {
          "id": "BIZ_RENTAL",
          "category": "RENTAL",
          "merchants": [
            "코웨이",
            "청호나이스",
            "SK매직",
            "쿠쿠홈시스",
            "세스코"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 렌탈/방역 (일반제품 구매·서비스 구매 제외)"
          }
        },
        {
          "id": "BIZ_TELECOM",
          "category": "TELECOM",
          "merchants": [
            "SKT",
            "LG U+",
            "KT"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "requires_autopay": true,
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 통신요금 (자동납부 건만)"
          }
        },
        {
          "id": "BIZ_INSURANCE",
          "category": "INSURANCE",
          "merchants": [
            "삼성화재",
            "DB손해보험",
            "메리츠화재",
            "현대해상",
            "KB손해보험"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 손해보험"
          }
        },
        {
          "id": "BIZ_GUARANTEE",
          "category": "INSURANCE",
          "merchants": [
            "신용보증재단",
            "신용보증기금",
            "기술보증기금"
          ],
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.05,
          "min_txn": 0,
          "cap_group": "BIZ",
          "source": {
            "page": 6,
            "section": "사업경비 이용금액 5% 포인트 적립 > 대상 사업경비: 보증보험"
          }
        },
        {
          "id": "BASE_1",
          "benefit_type": "point",
          "point_value_key": "bc_corp_point_value_krw",
          "rate": 0.01,
          "min_txn": 10000,
          "merchant_excludes": [
            "상하수도",
            "수도요금"
          ],
          "source": {
            "page": 6,
            "section": "국내 및 해외 이용금액 포인트 적립 > 국내 가맹점 1.0% (전월 50만원 이상, 국내 건당 1만원 이상, 적립한도 없음)"
          },
          "note": "사업경비 5% 대상 결제는 1% 대상에서 제외(엔진 matchBenefits: 같은 종류면 지정 혜택만). 해외 2%는 국내 데이터만 써서 계산 안 함"
        }
      ],
      "discount_excluded": [
        "TAX",
        "APT_MGMT",
        "TUITION",
        "GIFT_CARD",
        "PREPAID",
        "FEE",
        "TRANSIT",
        "TOLL",
        "INSTALLMENT_FREE",
        "CANCELLED"
      ],
      "annual_benefits": [],
      "uses_assumptions": [
        "bc_corp_point_value_krw",
        "autopay_inference",
        "channel_unknown_policy",
        "installment_default",
        "rounding"
      ],
      "unmodeled": [
        "해외 이용 2% 적립(국내 데이터만 사용)",
        "국세 2~3개월 무이자 할부",
        "부가세환급지원서비스(택스다이어트, 금액 아님)",
        "신규 발급 특례(첫 달·다음 달 전월 실적 무관)",
        "전기·도시가스 주택용 여부(사업장 요금으로 가정)",
        "간편결제로 결제한 실제 구매처"
      ],
      "sources": {
        "annual_fee": {
          "page": 6,
          "section": "연회비 > 국내전용(BC)·해외겸용(Mastercard) 총연회비 30,000원 (기본 0원 + 제휴 30,000원)"
        },
        "discount_excluded": {
          "page": 5,
          "section": "포인트 적립 제외 대상 (국세·지방세·전기/가스 외 공과금·아파트관리비·등록금·기프트/선불카드·상품권·후불교통·후불하이패스·제수수료·이자·무이자할부·매출취소)"
        },
        "service_start": {
          "page": 5,
          "section": "유의사항 > 카드 신규 출시(2026년 9월 18일)"
        }
      },
      "source": {
        "doc": "docs/source/iM 대표님 카드.pdf",
        "approval": "준법감시인 심의필 제26-2276호(2026.10.17~2028.10.16), 여신금융협회 심의필 제2026-C1a-13927호(2026.09.10)",
        "page": 6,
        "approval_page": 5
      }
    },
    {
      "product_code": "IM_GREEN_ANYWHERE",
      "name": "iM 어디로든 그린카드",
      "type": "credit",
      "brand": [
        "BC_DOMESTIC",
        "MASTERCARD"
      ],
      "annual_fee": {
        "BC_DOMESTIC": 15000,
        "MASTERCARD": 15000
      },
      "status": "draft",
      "service_start": "2023-11-07",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": [
          "FEE",
          "TAX",
          "UTILITY",
          "APT_MGMT",
          "SOCIAL_INS",
          "TUITION",
          "PREPAID",
          "GIFT_CARD"
        ],
        "excluded_flags": [
          "INSTALLMENT_FREE"
        ],
        "source": {
          "page": 6,
          "section": "전월 이용금액 기준 > 산정기준·합산 제외 대상",
          "note": "국내외 일시불+할부, 승인일 기준(무승인 가맹점·대중교통은 매출전표 접수일). 현금서비스·카드론·연회비·제수수료·이자, 제세공과금(세금·상하수도·전기·도시가스·범칙금·벌과금·과태료), 아파트 관리비, 국민연금·건강보험·고용보험·산재보험, 사립유치원 자동납부, 초중고 납입금·대학 등록금, 기프트·선불카드 구매·충전, 상품권, 무이자 할부, 매출 취소 제외. 대중교통은 제외 대상이 아님"
        }
      },
      "tiers": [
        {
          "id": "T30",
          "min_prev_month": 300000,
          "total_cap": 30000,
          "source": {
            "page": 6,
            "section": "통합 적립한도 (30만원 이상~60만원 미만 3만 포인트)"
          }
        },
        {
          "id": "T60",
          "min_prev_month": 600000,
          "total_cap": 40000,
          "source": {
            "page": 6,
            "section": "통합 적립한도 (60만원 이상 4만 포인트)"
          }
        }
      ],
      "cap_groups": [],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "EV",
          "category": "EV_CHARGING",
          "merchants": [],
          "benefit_type": "point",
          "rate_by_tier": {
            "T30": 0.2,
            "T60": 0.4
          },
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 20000,
            "T60": 20000
          },
          "source": {
            "page": 6,
            "section": "전기차/수소차 충전 20%·40%, 월 2만 포인트 (그린카드 홈페이지 대상 충전소, 관리비 합산 충전요금 제외)"
          }
        },
        {
          "id": "MOBILITY",
          "category": "SHARED_MOBILITY",
          "merchants": [
            "쏘카",
            "투루카",
            "카카오T바이크",
            "따릉이",
            "누비자",
            "어울링"
          ],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 5000,
            "T60": 5000
          },
          "source": {
            "page": 6,
            "section": "공유 모빌리티 10%, 월 5천 포인트 (공식 앱·홈페이지·대상 가맹점 현장 결제만)"
          }
        },
        {
          "id": "TRANSIT",
          "category": "TRANSIT",
          "merchants": [
            "후불교통(버스)",
            "후불교통(지하철)"
          ],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 5000,
            "T60": 5000
          },
          "source": {
            "page": 6,
            "section": "버스/지하철 10%, 월 5천 포인트 (전국 후불교통, 공항리무진·고속·시외버스·통행료 제외)"
          }
        },
        {
          "id": "EXPRESS_BUS",
          "category": "INTERCITY",
          "merchants": [
            "고속버스"
          ],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 5000,
            "T60": 5000
          },
          "source": {
            "page": 6,
            "section": "고속버스 10%, 월 5천 포인트 (터미널 매표소·공식 온라인·공식 앱)"
          }
        },
        {
          "id": "COFFEE",
          "category": "CAFE",
          "merchants": [
            "스타벅스",
            "폴바셋",
            "이디야"
          ],
          "merchant_excludes": [
            "백화점",
            "할인점",
            "쇼핑몰",
            "아울렛",
            "이마트점",
            "홈플러스점",
            "롯데마트점"
          ],
          "benefit_type": "point",
          "rate": 0.1,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 5000,
            "T60": 5000
          },
          "source": {
            "page": 6,
            "section": "커피 전문점 10%, 월 5천 포인트 (스타벅스·폴바셋·이디야 공식 앱 결제, 임대매장·상품권·충전 제외)"
          },
          "note": "설명서는 '공식 앱 결제 건'만 적립. 승인내역으로는 앱 결제인지 알 수 없어 매장 결제도 대상으로 봄(가정, docs/decisions.md 12/17)"
        },
        {
          "id": "BASE",
          "benefit_type": "point",
          "rate": 0.002,
          "point_value_key": "eco_point_value_krw",
          "min_txn": 0,
          "channel": "any",
          "cap": {
            "T30": 30000,
            "T60": 40000
          },
          "source": {
            "page": 6,
            "section": "국내 가맹점 0.2%, 월 3만/4만 포인트 (위 다섯 영역과 실적 제외 대상은 0.2% 적립 제외)"
          },
          "note": "다섯 영역 결제는 엔진 matchBenefits가 지정 혜택만 남겨 0.2%에서 빠짐. 실적 제외 대상은 discount_excluded로 뺌"
        }
      ],
      "discount_excluded": [
        "FEE",
        "TAX",
        "UTILITY",
        "APT_MGMT",
        "SOCIAL_INS",
        "TUITION",
        "PREPAID",
        "GIFT_CARD",
        "INSTALLMENT_FREE",
        "CANCELLED"
      ],
      "annual_benefits": [],
      "uses_assumptions": [
        "eco_point_value_krw",
        "installment_default",
        "rounding"
      ],
      "unmodeled": [
        "신규 발급 특례(수령월 포함 다음 달까지 30만원 미만도 30만원 구간)",
        "해외 이용분 실적(국내 데이터만 사용)",
        "그린서비스(공공시설 할인·그린카드 제휴 가맹점 추가 적립)",
        "공식 앱 결제 여부(커피·공유 모빌리티)"
      ],
      "sources": {
        "annual_fee": {
          "page": 6,
          "section": "카드 발급 및 연회비 안내 > 본인 15,000원(기본 0 + 제휴 15,000), 국내전용·국내외겸용 같음, 가족카드 불가, 후불교통 기본 탑재, 만 19세 이상"
        },
        "service_start": {
          "page": 5,
          "section": "유의사항 > 카드 신규 출시(2023.11.07)"
        }
      },
      "source": {
        "doc": "docs/source/iM 어디로든 그린카드.pdf",
        "approval": "준법감시인 심의필 제23-1292호(2023.10.16), 여신금융협회 심의필 제2023-C1a-11930호(2023.11.01). 자료실 게시본 2026-10-23",
        "page": 6,
        "approval_page": 5
      }
    },
    {
      "product_code": "IM_HYUNDAI_DEPT_CHECK",
      "name": "iM NEW 현대백화점 체크카드",
      "type": "check",
      "brand": [
        "BC_GLOBAL"
      ],
      "annual_fee": {
        "BC_GLOBAL": 0
      },
      "status": "draft",
      "service_start": "2017-09-01",
      "performance": {
        "basis": "approval_date",
        "no_approval_basis": "receipt_date",
        "cancel_basis": "cancel_month",
        "excluded_categories": [
          "TRANSIT",
          "TAX",
          "UTILITY",
          "TUITION"
        ],
        "excluded_flags": [],
        "excluded_benefits": [
          "FUEL"
        ],
        "source": {
          "page": 6,
          "section": "서비스 제공 조건 · 월간 통합 할인한도 ※",
          "note": "전월 1일~말일 국내가맹점 이용실적(승인 기준). 해외 이용금액, 현대오일뱅크 이용액, 후불교통, 제세공과금, 대학등록금 제외. 발급 다음다음 달까지 20만 원 실적 인정(신규 특례, 계산 안 함)"
        }
      },
      "tiers": [
        {
          "id": "T0",
          "min_prev_month": 0,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "주요 서비스: 현대백화점 5%·진에어 5%는 전월실적과 관계없이 제공"
          }
        },
        {
          "id": "T20",
          "min_prev_month": 200000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "월간 통합 할인한도 20만원 이상 50만원 미만 1만원"
          }
        },
        {
          "id": "T50",
          "min_prev_month": 500000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "월간 통합 할인한도 50만원 이상 100만원 미만 3만원"
          }
        },
        {
          "id": "T100",
          "min_prev_month": 1000000,
          "total_cap": null,
          "source": {
            "page": 6,
            "section": "월간 통합 할인한도 100만원 이상 제한 없음"
          }
        }
      ],
      "cap_groups": [
        {
          "id": "INTEG",
          "cap": {
            "T0": 0,
            "T20": 10000,
            "T50": 30000,
            "T100": null
          },
          "source": {
            "page": 6,
            "section": "월간 통합 할인한도 (적용 대상: 현대아울렛 할인 및 부가 서비스 전체)"
          }
        }
      ],
      "card_count_limit": null,
      "benefits": [
        {
          "id": "DEPT",
          "category": "DEPARTMENT",
          "merchants": [
            "현대백화점"
          ],
          "benefit_type": "discount",
          "rate": 0.05,
          "min_txn": 0,
          "channel": "offline",
          "count_limit": {
            "per": "month",
            "scope": "benefit",
            "max": 3
          },
          "source": {
            "page": 6,
            "section": "현대백화점 5% 현장할인 (월 3회, 이용금액·전월실적 조건 없음, 명품·식당가·식품매장 등 일부 매장 제외)"
          },
          "note": "명품·식당가·식품매장 여부는 승인내역으로 알 수 없어 할인 대상으로 봄(가정)"
        },
        {
          "id": "OUTLET",
          "category": "DEPARTMENT",
          "merchants": [
            "현대프리미엄아울렛",
            "현대시티아울렛",
            "현대아울렛"
          ],
          "benefit_type": "cashback",
          "rate_by_tier": {
            "T0": 0,
            "T20": 0.05,
            "T50": 0.05,
            "T100": 0.05
          },
          "min_txn": 0,
          "channel": "any",
          "count_limit": {
            "per": "month",
            "scope": "benefit",
            "max": 3
          },
          "cap": {
            "T0": 0,
            "T20": 5000,
            "T50": 10000,
            "T100": 10000
          },
          "cap_group": "INTEG",
          "source": {
            "page": 6,
            "section": "현대아울렛 5% 캐시백 (월 3회, 전월 20만~50만 미만 5,000원 / 50만 이상 10,000원)"
          }
        },
        {
          "id": "JINAIR",
          "category": "AIRLINE",
          "merchants": [
            "진에어"
          ],
          "benefit_type": "cashback",
          "rate": 0.05,
          "min_txn": 0,
          "channel": "online_official",
          "source": {
            "page": 6,
            "section": "진에어 항공권 5% 캐시백 (홈페이지·모바일 결제, 한도·횟수·전월실적 조건 없음, 특별 할인 행사기간 제외)"
          }
        },
        {
          "id": "FUEL",
          "category": "FUEL",
          "merchants": [
            "현대오일뱅크"
          ],
          "benefit_type": "per_liter",
          "per_liter": 40,
          "max_txn_base": 100000,
          "min_txn": 50000,
          "channel": "any",
          "count_limit": {
            "per": "month",
            "scope": "benefit",
            "max": 4
          },
          "cap": {
            "T0": 0,
            "T20": null,
            "T50": null,
            "T100": null
          },
          "cap_group": "INTEG",
          "source": {
            "page": 6,
            "section": "현대오일뱅크 리터당 40원 캐시백 (건당 5만원 이상, 1일 1회·월 4회, 건당 10만원까지, 전월 20만원 이상)"
          },
          "note": "1일 1회는 데이터상 하루 1건이라 따로 두지 않음. 전월 20만 미만(T0)은 rate가 없어 cap 0으로 막음"
        },
        {
          "id": "COFFEE",
          "category": "CAFE",
          "merchants": [
            "스타벅스",
            "커피빈",
            "엔제리너스"
          ],
          "merchant_excludes": [
            "이마트",
            "홈플러스",
            "롯데마트",
            "백화점",
            "역사",
            "쇼핑몰",
            "아울렛"
          ],
          "benefit_type": "cashback",
          "rate_by_tier": {
            "T0": 0,
            "T20": 0.1,
            "T50": 0.1,
            "T100": 0.1
          },
          "min_txn": 0,
          "channel": "any",
          "count_limit": {
            "per": "month",
            "scope": "benefit",
            "max": 2
          },
          "cap": {
            "T0": 0,
            "T20": 3000,
            "T50": 3000,
            "T100": 3000
          },
          "cap_group": "INTEG",
          "source": {
            "page": 6,
            "section": "스타벅스·커피빈·엔제리너스 10% 캐시백 (1일 1회, 월 2회, 월 3천원까지, 대형마트·백화점·역사·쇼핑몰 입점 제외, 상품권 제외, 전월 20만원 이상)"
          }
        }
      ],
      "discount_excluded": [
        "GIFT_CARD",
        "PREPAID",
        "CANCELLED"
      ],
      "annual_benefits": [],
      "uses_assumptions": [
        "fuel_price_krw_per_liter",
        "rounding"
      ],
      "unmodeled": [
        "CGV 3천~6천원 캐시백(연 6회, 연 단위 횟수 제한 미지원)",
        "교보문고·토익 2천원 캐시백(연 4회)",
        "외식 5만원 이상 1만원 할인(월 1회·연 4회, 업종 표기 판독 불가)",
        "연간 보너스 캐시백(연 국내외 1천만원 이상 3만원)",
        "신규 발급 실적 특례",
        "판매 여부(2026-12 iM 자료실 목록에 없음, 심의 기간 2026-10-16 종료)"
      ],
      "sources": {
        "annual_fee": {
          "page": 5,
          "section": "연회비 없음(체크카드), BC 글로벌 체크"
        },
        "service_start": {
          "page": 5,
          "section": "기타 안내 사항 > 신규 출시(2017.09)"
        }
      },
      "source": {
        "doc": "docs/source/iM NEW 현대백화점 체크카드.pdf",
        "approval": "준법감시인 심의필 제24-1779호(2024.10.17~2026.10.16), 리플렛 2025-05-09. 형석 12-17 제공, 판매 확인 필요",
        "page": 6,
        "approval_page": 1
      }
    }
  ]
};
