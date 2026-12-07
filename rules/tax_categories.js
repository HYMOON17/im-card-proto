window.TAX_CATEGORIES = {
  "schema_version": "1.0",
  "status": "temporary",
  "note": "제외 항목 목록은 체크리스트 #8(시행령 제121조의2)로 확정 전까지 임시. 판정 순서: tax_merchant_table(가맹점명 일치) → category_map → default_class",
  "classes": ["GENERAL", "EXCLUDED", "MARKET", "TRANSIT", "CULTURE", "UNDETERMINED"],
  "category_map": {
    "TAX": "EXCLUDED",
    "FEE": "EXCLUDED",
    "UTILITY": "EXCLUDED",
    "APT_MGMT": "EXCLUDED",
    "TELECOM": "EXCLUDED",
    "INSURANCE": "EXCLUDED",
    "SOCIAL_INS": "EXCLUDED",
    "TUITION": "EXCLUDED",
    "GIFT_CARD": "EXCLUDED",
    "PREPAID": "EXCLUDED",
    "TRANSIT": "TRANSIT",
    "INTERCITY": "TRANSIT",
    "UNCLASSIFIED": "UNDETERMINED"
  },
  "default_class": "GENERAL",
  "tax_merchant_table": [
    { "merchant_name": "누리전통시장 청과상회", "tax_class": "MARKET", "verified": true, "market_name": "누리전통시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "누리전통시장 한우정육", "tax_class": "MARKET", "verified": true, "market_name": "누리전통시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "누리전통시장 할매떡집", "tax_class": "MARKET", "verified": true, "market_name": "누리전통시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "누리전통시장 바다건어물", "tax_class": "MARKET", "verified": true, "market_name": "누리전통시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "다온시장 엄마반찬", "tax_class": "MARKET", "verified": true, "market_name": "다온시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "다온시장 싱싱수산", "tax_class": "MARKET", "verified": true, "market_name": "다온시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "다온시장 고소한방앗간", "tax_class": "MARKET", "verified": true, "market_name": "다온시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "한빛중앙시장 과일나라", "tax_class": "MARKET", "verified": true, "market_name": "한빛중앙시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "한빛중앙시장 옛날순대국", "tax_class": "MARKET", "verified": true, "market_name": "한빛중앙시장", "note": "가맹점명에 시장명 포함" },
    { "merchant_name": "소망청과", "tax_class": "MARKET", "verified": true, "market_name": "누리전통시장", "note": "시장 안 점포지만 상호만 있음. 분류표로만 전통시장 인정" },
    { "merchant_name": "복덩이떡집", "tax_class": "MARKET", "verified": true, "market_name": "다온시장", "note": "시장 안 점포지만 상호만 있음. 분류표로만 전통시장 인정" }
  ]
};
