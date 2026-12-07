window.TAX_RULES = {
  "schema_version": "1.0",
  "years": {
    "2026": {
      "status": "temporary",
      "note": "공제율·한도는 research_cards_tax.md 6장. threshold_order와 추가공제 계산 방식은 체크리스트 #7(시행령 제121조의2 확인) 전까지 임시",
      "threshold_rate": 0.25,
      "rates": {
        "credit": 0.15,
        "check": 0.30,
        "cash_receipt": 0.30,
        "culture": 0.30,
        "market": 0.40,
        "transit": 0.40
      },
      "culture_income_max": 70000000,
      "threshold_order": ["credit", "check_cash", "culture", "market_transit"],
      "base_limit": [
        { "income_max": 70000000, "by_children": [3000000, 3500000, 4000000] },
        { "income_max": null, "by_children": [2500000, 2750000, 3000000] }
      ],
      "extra_limit": [
        { "income_max": 70000000, "amount": 3000000, "classes": ["market", "transit", "culture"] },
        { "income_max": null, "amount": 2000000, "classes": ["market", "transit"] }
      ],
      "source": [
        "조세특례제한법 제126조의2",
        "조세특례제한법 시행령 제121조의2",
        "국세청 고시 제2026-29호",
        "docs/research_cards_tax.md 6장"
      ]
    }
  }
};
