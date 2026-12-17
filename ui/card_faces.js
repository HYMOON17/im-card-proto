window.CARD_FACES = {
  "schema_version": "1.0",
  "note": "화면 전용 카드 앞면 설정 (docs/ui_guide.md 6장). 실제 카드 디자인이 아니라 구분용 가상 색이다. from/to: 그라데이션 색, text: light|dark (글자색), short: 앞면 아래 짧은 이름, image: 개발 중 쓸 이미지 경로(없으면 null), premium: 카드 상품 목록 프리미엄 탭에 넣을지(12-14). event: 카드 화면 맨 위 이벤트 카드(12-14). 전달본에서는 assets/cards/<product_code>.png가 있으면 build.py가 자동으로 넣는다.",
  "event": "IM_A_CHECK",
  "default": { "from": "#076B54", "to": "#55C888", "text": "light", "short": "iM CARD", "image": null },
  "cards": {
    "IM_A_CHECK":         { "from": "#1E8C77", "to": "#55C888", "text": "light", "short": "A CHECK", "image": null },
    "IM_KPASS_CREDIT":    { "from": "#1F3A93", "to": "#3E7BD6", "text": "light", "short": "K-PASS", "image": null },
    "IM_KPASS_CHECK":     { "from": "#3E7BD6", "to": "#86B8F0", "text": "light", "short": "K-PASS CHECK", "image": null },
    "IM_TRAVEL":          { "from": "#0B4F6C", "to": "#20A4C9", "text": "light", "short": "TRAVEL", "image": null },
    "IM_LIVING":          { "from": "#C8644A", "to": "#F2B880", "text": "light", "short": "LIVING", "image": null },
    "IM_UNTACT":          { "from": "#3D2C8D", "to": "#8E7DBE", "text": "light", "short": "UntacT", "image": null },
    "IM_DDOKDI_CHECK":    { "from": "#F4C95D", "to": "#F7E3A1", "text": "dark",  "short": "DDOKDI", "image": null },
    "IM_Z_CHECK":         { "from": "#22352E", "to": "#4A5D56", "text": "light", "short": "Z CHECK", "image": null },
    "IM_SKYPASS_V2_GOLD": { "from": "#8C6A2F", "to": "#D4AF6A", "text": "light", "short": "SKYPASS GOLD", "image": null, "premium": true },
    "IM_MODU_GREEN":      { "from": "#2D6A4F", "to": "#74C69D", "text": "light", "short": "GREEN", "image": null },
    "IM_ZENITH":          { "from": "#111614", "to": "#3A4440", "text": "light", "short": "ZENITH", "image": null, "premium": true },
    "IM_CEO":             { "from": "#2B3A55", "to": "#5C7AA8", "text": "light", "short": "대표님", "image": null },
    "IM_GREEN_ANYWHERE":  { "from": "#1F9D3A", "to": "#7BD389", "text": "light", "short": "어디로든 GREEN", "image": null },
    "IM_HYUNDAI_DEPT_CHECK": { "from": "#1F3B34", "to": "#E7B7C8", "text": "light", "short": "THE HYUNDAI", "image": null }
  }
};
