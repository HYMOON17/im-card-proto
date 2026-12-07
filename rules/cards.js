window.CARD_RULES = {
  "schema_version": "1.0",
  "note": "P0 3종(A 체크, K-패스 신용, K-패스 체크). 형식은 docs/interfaces.md 1-3, 값은 docs/source PDF(쪽수는 각 source.page) 기준이며 docs/cards_rules_spec.md v2.2와 대조함. 혜택은 거래 업종이 benefit.category와 같고 가맹점명이 merchants 중 하나를 포함할 때(공백 무시) 대상.",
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
    }
  ]
};
