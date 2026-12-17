#!/usr/bin/env python3
"""가상 데이터 생성기 (1단계).

근거: docs/Synthetic_Data_Generation_Guidelines_v3.md (v3.1), docs/interfaces.md 1-1

원칙
- 카드 규칙(인정 실적, 할인, 적립, 한도)을 구현하지 않는다. 이 스크립트가 아는 것은
  "어떤 가맹점에 얼마를 언제 쓰는가"뿐이다. 실적·혜택 관련 목표 수치는
  2단계 `node tools/validate.js`(실제 engine.js)가 검증한다.
- 검증은 규칙과 무관한 항목만 한다: 합계, 비중, 기간, 발급일, 취소·정정 정합성,
  박연말 결제수단·공제 분류별 금액과 세법 기대값(공제율은 rules/tax.js에서 읽음).
- 결과 CSV를 손으로 고치지 않는다. 목표에 못 미치면 아래 설정값만 고쳐 다시 실행한다.

실행:  python tools/generate_data.py
출력:  data/generated/*.csv, data/generated/validation_report.md, data/personas.js
표준 라이브러리만 사용한다.
"""

import calendar
import csv
import datetime as dt
import json
import pathlib
import random
import re
import sys
from collections import defaultdict

# =============================================================================
# 설정값 (목표 미달이면 여기만 고친다)
# =============================================================================

SEED = 20261215
ASOF = dt.datetime(2026, 12, 15, 23, 59, 59)  # 시연 기준일

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "data" / "generated"
PERSONAS_JS = ROOT / "data" / "personas.js"
TAX_JS = ROOT / "rules" / "tax.js"

# 마이데이터 코드값 (표준 API 원문 확인 전 임시값, adapter.js에서 의미로 매핑)
STATUS = {"approved": "01", "cancelled": "02", "modified": "03", "no_approval": "04"}
PAY_TYPE = {"credit": "01", "check": "02"}
CARD_TYPE = {"credit": "01", "check": "02"}

BRANCHES = ["동성로점", "반월당점", "범어점", "수성못점", "칠곡점", "대구역점", "경대북문점"]

# --- 김실적 (p1) --------------------------------------------------------------
KIM = {
    "months": ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
    # K-패스 신용: 대중교통·공과금·상품권을 뺀 생활비 결제 계획(원). 8월은 의도적으로 적게(미충족 달).
    "kpass_life_budget": {"2026-06": 335000, "2026-07": 315000, "2026-08": 238000,
                          "2026-09": 352000, "2026-10": 322000, "2026-11": 345000},
    "kpass_life_split": {"RESTAURANT": 0.60, "CAFE": 0.15, "CVS": 0.12, "ETC": 0.13},
    "kpass_skt": 45000,            # 매월 21일 자동납부 (생활비 계획에 포함)
    "kpass_gas": (20000, 34000),   # 도시가스 자동납부 (매월 3일)
    # A 체크 월 예산(원). 월마다 0.92~1.12배 변동
    # 2단계(12/08): 10/29 승인·11/2 취소(무신사 4.5만)가 11월 실적에서 빠져도 11월 30만 이상이 되도록 상향
    #   (기존 CAFE 30000, CVS 24000, RESTAURANT 32000 → 11월 28.2만으로 12월 A 체크 구간 상실)
    "acheck_budget": {"ONLINE": 108000, "DELIVERY": 74000, "CAFE": 40000, "CVS": 32000,
                      "RESTAURANT": 57000, "ETC": 34000},
    "acheck_subs": [("넷플릭스", 13500, 3), ("유튜브 프리미엄", 14900, 8)],
    # 12/1~15 (시연 기준일까지)
    "dec_kpass_life": 133000,       # 대중교통·상품권·공과금을 뺀 생활비 결제
    "dec_kpass_gift": 100000,       # 연말 선물용 모바일상품권
    "dec_kpass_min_approved": 302000,  # 승인금액 30만 원 이상 (여유 2천 원)
    "dec_acheck_budget": {"ONLINE": 118000, "DELIVERY": 58000, "CAFE": 26000, "CVS": 18000,
                          "RESTAURANT": 96000, "ETC": 20000},
}

# --- 이소비 (p2) --------------------------------------------------------------
LEE = {
    "months": ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
    # 월 소비 목표(원, 일회성 고액·여행 제외). 9월은 +60만(노트북·백화점), 7월 +여기어때, 10월 +NOL
    "target": {"2026-05": 720000, "2026-06": 780000, "2026-07": 470000, "2026-08": 820000,
               "2026-09": 430000, "2026-10": 690000, "2026-11": 760000},
    "coverage_reserve": 15000,     # 가맹점 보충분 여유
    # 고정·경계 거래를 뺀 나머지(변동 지출) 배분 비율
    "split": {"ONLINE": 0.22, "DELIVERY": 0.31, "RESTAURANT": 0.24, "CAFE": 0.13, "BEAUTY": 0.10},
    "skt": 55000,                   # 매월 25일 자동납부
    "subs_fixed": [("넷플릭스", 17000, 5), ("유튜브 프리미엄", 14900, 12)],
    "subs_rotating": {             # 월별 추가 구독 (모든 대상·비대상 서비스가 한 번 이상 나오도록)
        "2026-05": [("티빙", 13900, 18)],
        "2026-06": [("디즈니플러스", 13900, 18), ("밀리의서재", 9900, 22)],
        "2026-07": [("웨이브", 10900, 18)],
        "2026-08": [("멜론", 10900, 18), ("왓챠", 7900, 9)],
        "2026-09": [("FLO", 10900, 18)],
        "2026-10": [("티빙", 13900, 18), ("쿠팡플레이", 7890, 2)],
        "2026-11": [("디즈니플러스", 9900, 18)],
    },
    "oneoff": [  # (날짜, 가맹점, 금액, 할부개월, 카드키, 생성의도)
        ("2026-09-12 21:14", "쿠팡", 450000, 3, "credit", "ONLINE"),        # 노트북, 유이자 할부 3개월
        ("2026-09-20 15:32", "현대백화점 대구점", 150000, None, "credit", "DEPARTMENT"),
        ("2026-07-03 22:05", "여기어때", 98000, None, "credit", "TRAVEL"),
        ("2026-10-15 21:40", "NOL", 132000, None, "credit", "TRAVEL"),
    ],
}

# --- 박연말 (p3) --------------------------------------------------------------
PARK = {
    # 1~11월 (V3 3-2)
    "credit_general_jan_nov": 11900000,
    "credit_excluded_jan_nov": 500000,
    "check_transit_month": 70000,
    "check_market_jan_nov": {"2026-02": 50000, "2026-09": 50000, "2026-01": 5000, "2026-03": 5000,
                             "2026-04": 5000, "2026-05": 5000, "2026-06": 5000, "2026-07": 5000,
                             "2026-08": 0, "2026-10": 5000, "2026-11": 5000},   # 합 14만
    "check_general_jan_nov": 190000,
    # 12/1~15
    "dec_credit_general": 450000,
    "dec_credit_first_week_min": 120000,   # 12월 첫째 주에 신용 일반 사용분이 문턱을 넘도록
    "dec_credit_excluded": 30000,
    "dec_check_transit": 35000,
    "dec_check_market": 10000,
    "dec_check_general": 25000,
    # 시장 안 점포지만 상호만 있어 분류표에 없는 거래(판단 보류). 신용 일반 계획에서 떼어 냄
    "ambiguous_market": [("2026-04-11 10:20", "효자청과", 7000), ("2026-10-03 11:05", "할머니손두부", 8000)],
    "scenario_remaining": 600000,          # 12/16~31 남은 공제 대상 소비
    "monthly_credit_range": (900000, 1300000),
}

# =============================================================================
# 가맹점 카탈로그 (가맹점명, 지점 붙임 여부, 최소, 최대, 가중치)
# 업종은 데이터에 넣지 않는다. 아래 키는 "생성 의도"이며 검증·요약에만 쓴다.
# =============================================================================

CATALOG = {
    "ONLINE": [("쿠팡", False, 9000, 78000, 35), ("마켓컬리", False, 15000, 70000, 15),
               ("무신사", False, 25000, 90000, 15), ("오늘의집", False, 12000, 80000, 10),
               ("네이버쇼핑", False, 8000, 60000, 10), ("G마켓", False, 8000, 50000, 8),
               ("11번가", False, 8000, 50000, 7)],
    "DELIVERY": [("배달의민족", False, 13000, 36000, 45), ("쿠팡이츠", False, 13000, 34000, 35),
                 ("요기요", False, 13000, 32000, 20)],
    "RESTAURANT": [("명가 한식당", True, 8000, 16000, 14), ("돼지국밥 맛집", True, 8000, 12000, 12),
                   ("김밥나라", True, 4000, 9000, 10), ("청춘분식", True, 5000, 11000, 8),
                   ("만리장성 중식", True, 7000, 18000, 8), ("스시마루 일식", True, 12000, 30000, 6),
                   ("교촌치킨", True, 18000, 32000, 6), ("행복식당", True, 7000, 12000, 12),
                   ("맥도날드", True, 6000, 13000, 6), ("버거킹", True, 7000, 14000, 4),
                   ("맘스터치", True, 6000, 12000, 4), ("롯데리아", True, 5000, 11000, 3),
                   ("써브웨이", True, 7000, 13000, 4), ("노브랜드버거", True, 5000, 10000, 3)],
    "CAFE": [("스타벅스", True, 4500, 14000, 30), ("투썸플레이스", True, 4800, 13000, 14),
             ("이디야커피", True, 3200, 9000, 12), ("메가MGC커피", True, 2000, 6000, 10),
             ("컴포즈커피", True, 1800, 5000, 8), ("블루보틀", True, 5800, 12000, 5),
             ("커피빈", True, 5000, 11000, 5), ("폴바셋", True, 5500, 12000, 5),
             ("공차", True, 4500, 9000, 5), ("카페 온더코너", True, 4000, 9000, 6)],
    "CVS": [("GS25", True, 1500, 14000, 35), ("CU", True, 1500, 14000, 35),
            ("세븐일레븐", True, 1500, 12000, 18), ("이마트24", True, 1500, 12000, 12)],
    "BEAUTY": [("올리브영", True, 8000, 45000, 55), ("다이소", True, 3000, 20000, 35),
               ("이니스프리 공식몰", False, 15000, 40000, 10)],
    "ETC": [("유니클로", True, 20000, 60000, 18), ("ABC마트", True, 30000, 70000, 10),
            ("온누리약국", True, 3000, 15000, 22), ("미래정형외과의원", True, 5000, 20000, 15),
            ("교보문고", True, 12000, 30000, 15), ("(주)한빛상사", False, 8000, 30000, 5),
            ("GN스토어", False, 8000, 25000, 5), ("세탁특공대", False, 10000, 25000, 10)],
    "MART": [("이마트", True, 28000, 70000, 45), ("홈플러스", True, 28000, 65000, 35),
             ("이마트 에브리데이", True, 12000, 35000, 20)],
    "MOVIE": [("CGV", True, 11000, 30000, 40), ("메가박스", True, 11000, 30000, 35),
              ("롯데시네마", True, 11000, 30000, 25)],
    "EASYPAY": [("네이버페이", False, 5000, 20000, 55), ("카카오페이", False, 5000, 20000, 45)],
}

HOURS = {  # (시작시, 시작분, 끝시, 끝분, 가중치)
    "RESTAURANT": [(11, 30, 13, 40, 6), (18, 0, 21, 0, 4)],
    "CAFE": [(8, 0, 9, 50, 4), (12, 30, 16, 30, 6)],
    "CVS": [(7, 0, 23, 0, 1)],
    "ONLINE": [(10, 0, 23, 40, 1)],
    "DELIVERY": [(18, 0, 22, 0, 1)],
    "BEAUTY": [(12, 0, 21, 0, 1)],
    "ETC": [(10, 0, 20, 0, 1)],
    "MART": [(10, 0, 21, 0, 1)],
    "MOVIE": [(13, 0, 22, 0, 1)],
    "EASYPAY": [(9, 0, 23, 0, 1)],
}

# =============================================================================
# 공통 도구
# =============================================================================

rng = random.Random(SEED)


def month_days(month, start=None, end=None):
    y, m = map(int, month.split("-"))
    last = calendar.monthrange(y, m)[1]
    days = [dt.date(y, m, d) for d in range(1, last + 1)]
    return [d for d in days if (start is None or d >= start) and (end is None or d <= end)]


def rand_time(day, intent):
    windows = HOURS.get(intent, [(10, 0, 20, 0, 1)])
    w = rng.choices(windows, weights=[x[4] for x in windows])[0]
    a = w[0] * 60 + w[1]
    b = w[2] * 60 + w[3]
    t = rng.randint(a, b)
    return dt.datetime(day.year, day.month, day.day, t // 60, t % 60, rng.randint(0, 59))


def pick_merchant(intent, exclude=()):
    items = [x for x in CATALOG[intent] if x[0] not in exclude]
    name, branch, lo, hi, _ = rng.choices(items, weights=[x[4] for x in items])[0]
    full = f"{name} {rng.choice(BRANCHES)}" if branch else name
    return full, lo, hi


def round_amt(a, unit=100):
    return max(unit, int(round(a / unit)) * unit)


def fill_budget(budget, intent, days, exclude=()):
    """budget(원)을 정확히 채우는 (일시, 가맹점, 금액) 목록. 금액은 100원 단위."""
    out, rem = [], budget
    while rem > 0:
        name, lo, hi = pick_merchant(intent, exclude)
        a = round_amt(rng.uniform(lo, hi))
        if a >= rem or rem - a < 1500:
            a = rem
        out.append([rand_time(rng.choice(days), intent), name, a])
        rem -= a
    if len(out) > 1 and out[-1][2] < 1000:  # 너무 작은 마지막 건은 앞 건에 합침
        out[-2][2] += out[-1][2]
        out.pop()
    return out


def split_exact(total, weights, unit=100):
    """total을 weights 비율로 unit 단위 정수 분할 (합계 정확히 일치)."""
    s = sum(weights)
    parts = [int(total * w / s) // unit * unit for w in weights]
    parts[-1] += total - sum(parts)
    return parts


def transit_rows(use_days, mode_weights=(6, 4), rides=(2, 2, 2, 3, 4)):
    """후불교통: 이용일 단위 합산 1건, 무승인 매입, 접수일 = 이용일 다음 날."""
    rows = []
    for d in use_days:
        n = rng.choice(rides)
        fare = sum(rng.choice([1500, 1500, 1500, 1550, 1700, 2150]) for _ in range(n))
        mode = rng.choices(["후불교통(버스)", "후불교통(지하철)"], weights=mode_weights)[0]
        rd = d + dt.timedelta(days=1)
        rows.append([dt.datetime(rd.year, rd.month, rd.day, 5, rng.randint(0, 59), rng.randint(0, 59)), mode, fare, d])
    return rows


def adjust_transit(rows, target):
    """월 합계를 target에 정확히 맞춘다(하루 금액 3,000~11,200원 범위 유지).
    이용일이 너무 많아 하한(3,000원 × 일수)이 target을 넘으면 주말 이용일부터 뺀다."""
    rows = sorted(rows, key=lambda r: (r[3].weekday() < 5, rng.random()))
    while len(rows) * 3000 > target:
        rows.pop(0)
    rows.sort(key=lambda r: r[0])
    diff = target - sum(r[2] for r in rows)
    i = 0
    while diff != 0 and i < 10000:
        r = rows[i % len(rows)]
        step = 100 if diff > 0 else -100
        if abs(diff) < 100:
            step = diff
        if 3000 <= r[2] + step <= 11200:
            r[2] += step
            diff -= step
        i += 1
    if diff != 0:
        raise RuntimeError("대중교통 월 합계를 맞출 수 없음")
    return rows


def use_days_for(start, end, weekday_p=0.95, weekend_p=0.15):
    d, out = start, []
    while d <= end:
        p = weekday_p if d.weekday() < 5 else weekend_p
        if rng.random() < p:
            out.append(d)
        d += dt.timedelta(days=1)
    return out


def date_of(s):
    return dt.datetime.strptime(s, "%Y-%m-%d %H:%M")


# =============================================================================
# 거래 저장소
# =============================================================================

TXNS = []  # dict: persona_id, card_id, dtime, amt, merchant, status, trans_dtime, modified_amt, install, intent, tags
APPROVAL_SEQ = defaultdict(lambda: rng.randint(10000000, 60000000))


def add(pid, card, dtime, merchant, amt, intent, status="approved", trans_dtime=None,
        modified_amt=None, install=None, tags=()):
    TXNS.append({"persona_id": pid, "card_id": card["card_id"], "card_type": card["type"],
                 "dtime": dtime, "amt": int(amt), "merchant": merchant, "status": status,
                 "trans_dtime": trans_dtime, "modified_amt": modified_amt, "install": install,
                 "intent": intent, "tags": set(tags)})


def effective(t):
    if t["status"] == "cancelled":
        return 0
    if t["status"] == "modified":
        return t["modified_amt"]
    return t["amt"]


# =============================================================================
# 보유 카드
# =============================================================================

PROFILES = [
    {"persona_id": "p1", "name": "김실적", "age": 31, "job": "직장인", "annual_income": 42000000, "children": 0},
    {"persona_id": "p2", "name": "이소비", "age": 28, "job": "사회초년생", "annual_income": 36000000, "children": 0},
    {"persona_id": "p3", "name": "박연말", "age": 35, "job": "직장인", "annual_income": 48000000, "children": 0},
    {"persona_id": "p9", "name": "미동의 테스트", "age": 30, "job": "직장인", "annual_income": 40000000, "children": 0},
    # 12-17 AI·고객층 줄 (docs/ai_line.md): 고객층이 다른 두 명. 기존 세 고객 데이터는 바꾸지 않는다(별도 난수, 카드 id C94x·C95x)
    {"persona_id": "p4", "name": "최대표", "age": 41, "job": "개인사업자", "annual_income": 0, "children": 1, "business_owner": "Y"},
    {"persona_id": "p5", "name": "정새내", "age": 23, "job": "대학생", "annual_income": 6000000, "children": 0},
    # 12-17 밤: 어디로든 그린카드 고객. 정새내 = 차 없이 따릉이·쏘카·버스로 다니는 대학생(위), 한충전 = 전기차 출퇴근 직장인
    {"persona_id": "p6", "name": "한충전", "age": 34, "job": "직장인", "annual_income": 52000000, "children": 0},
    # 12-17 밤: iM NEW 현대백화점 체크카드 고객. 체크카드만 쓰는 백화점·아울렛 단골
    {"persona_id": "p7", "name": "오쇼핑", "age": 32, "job": "직장인", "annual_income": 46000000, "children": 0},
]

CARDS = {
    "C001": {"card_id": "C001", "persona_id": "p1", "org_code": "ORG_IM", "card_name": "iM A 체크카드",
             "type": "check", "product_code": "IM_A_CHECK", "brand": "BC_DOMESTIC", "annual_fee": 0,
             "issue_date": dt.date(2025, 3, 10), "trans": True, "consent": True},
    "C002": {"card_id": "C002", "persona_id": "p1", "org_code": "ORG_IM", "card_name": "iM K-패스 카드",
             "type": "credit", "product_code": "IM_KPASS_CREDIT", "brand": "BC_DOMESTIC", "annual_fee": 5000,
             "issue_date": dt.date(2025, 4, 2), "trans": True, "consent": True},
    "C201": {"card_id": "C201", "persona_id": "p2", "org_code": "ORG_OTHER_A", "card_name": "타사 신용카드 A",
             "type": "credit", "product_code": "", "brand": "VISA", "annual_fee": 15000,
             "issue_date": dt.date(2024, 9, 5), "trans": False, "consent": True},
    "C202": {"card_id": "C202", "persona_id": "p2", "org_code": "ORG_OTHER_B", "card_name": "타사 체크카드 B",
             "type": "check", "product_code": "", "brand": "MASTERCARD", "annual_fee": 0,
             "issue_date": dt.date(2023, 3, 20), "trans": True, "consent": True},
    "C301": {"card_id": "C301", "persona_id": "p3", "org_code": "ORG_OTHER_A", "card_name": "타사 신용카드 A",
             "type": "credit", "product_code": "", "brand": "VISA", "annual_fee": 20000,
             "issue_date": dt.date(2022, 6, 14), "trans": False, "consent": True},
    "C302": {"card_id": "C302", "persona_id": "p3", "org_code": "ORG_IM", "card_name": "iM A 체크카드",
             "type": "check", "product_code": "IM_A_CHECK", "brand": "BC_DOMESTIC", "annual_fee": 0,
             "issue_date": dt.date(2025, 5, 20), "trans": True, "consent": True},
    "C901": {"card_id": "C901", "persona_id": "p9", "org_code": "ORG_OTHER_C", "card_name": "타사 신용카드 C",
             "type": "credit", "product_code": "", "brand": "MASTERCARD", "annual_fee": 10000,
             "issue_date": dt.date(2024, 1, 8), "trans": False, "consent": False},
    "C941": {"card_id": "C941", "persona_id": "p4", "org_code": "ORG_OTHER_A", "card_name": "타사 신용카드 A",
             "type": "credit", "product_code": "", "brand": "VISA", "annual_fee": 20000,
             "issue_date": dt.date(2021, 4, 12), "trans": False, "consent": True, "new_line": True},
    "C942": {"card_id": "C942", "persona_id": "p4", "org_code": "ORG_OTHER_B", "card_name": "타사 체크카드 B",
             "type": "check", "product_code": "", "brand": "MASTERCARD", "annual_fee": 0,
             "issue_date": dt.date(2019, 2, 3), "trans": True, "consent": True, "new_line": True},
    "C951": {"card_id": "C951", "persona_id": "p5", "org_code": "ORG_OTHER_B", "card_name": "타사 체크카드 B",
             "type": "check", "product_code": "", "brand": "MASTERCARD", "annual_fee": 0,
             "issue_date": dt.date(2024, 3, 2), "trans": True, "consent": True, "new_line": True},
    "C961": {"card_id": "C961", "persona_id": "p6", "org_code": "ORG_OTHER_A", "card_name": "타사 신용카드 A",
             "type": "credit", "product_code": "", "brand": "VISA", "annual_fee": 15000,
             "issue_date": dt.date(2022, 8, 17), "trans": True, "consent": True, "new_line": True},
    "C971": {"card_id": "C971", "persona_id": "p7", "org_code": "ORG_OTHER_B", "card_name": "타사 체크카드 B",
             "type": "check", "product_code": "", "brand": "MASTERCARD", "annual_fee": 0,
             "issue_date": dt.date(2021, 11, 9), "trans": True, "consent": True, "new_line": True},
}

PERIODS = {  # 관측 기간 (이 밖의 관측 거래 금지)
    "p1": (dt.datetime(2026, 6, 1), ASOF),
    "p2": (dt.datetime(2026, 5, 1), dt.datetime(2026, 11, 30, 23, 59, 59)),
    "p3": (dt.datetime(2026, 1, 1), ASOF),
    "p9": (dt.datetime(2026, 11, 1), dt.datetime(2026, 11, 30, 23, 59, 59)),
    "p4": (dt.datetime(2026, 5, 1), ASOF),
    "p5": (dt.datetime(2026, 5, 1), ASOF),
    "p6": (dt.datetime(2026, 5, 1), ASOF),
    "p7": (dt.datetime(2026, 5, 1), ASOF),
}

SCENARIOS = []  # 박연말 12/16~31 가정 소비


# =============================================================================
# 생성: 김실적
# =============================================================================

def gen_kim():
    a, k = CARDS["C001"], CARDS["C002"]
    pid = "p1"
    # 대중교통 (K-패스) 6/1 ~ 12/14 이용, 접수는 다음 날
    for when, merchant, amt, _use in transit_rows(use_days_for(dt.date(2026, 6, 1), dt.date(2026, 12, 14)),
                                                  rides=(2, 2, 2, 2, 3)):
        add(pid, k, when, merchant, amt, "TRANSIT", status="no_approval")

    for month in KIM["months"]:
        days = month_days(month)
        y, m = map(int, month.split("-"))
        # K-패스 생활비
        life = KIM["kpass_life_budget"][month]
        add(pid, k, dt.datetime(y, m, 21, 6, 10, 0), "SKT 통신요금", KIM["kpass_skt"], "TELECOM",
            status="no_approval", tags={"autopay"})
        rest = life - KIM["kpass_skt"]
        if month == "2026-09":  # 유이자 할부 가전 구매 (생활비 계획 안에서)
            add(pid, k, dt.datetime(2026, 9, 6, 15, 22, 0), "LG전자 베스트샵 동성로점", 150000, "ETC",
                install=3, tags={"installment"})
            rest -= 150000
        parts = split_exact(rest, list(KIM["kpass_life_split"].values()))
        for intent, budget in zip(KIM["kpass_life_split"], parts):
            for when, name, amt in fill_budget(budget, intent, days):
                add(pid, k, when, name, amt, intent)
        add(pid, k, dt.datetime(y, m, 3, 6, 20, 0), "대성에너지 도시가스", round_amt(rng.uniform(*KIM["kpass_gas"]), 10),
            "UTILITY", status="no_approval", tags={"autopay"})

        # A 체크
        scale = rng.uniform(0.92, 1.12)
        for intent, base in KIM["acheck_budget"].items():
            for when, name, amt in fill_budget(round_amt(base * scale), intent, days):
                add(pid, a, when, name, amt, intent)
        for name, amt, day in KIM["acheck_subs"]:
            add(pid, a, dt.datetime(y, m, day, 3, 0, 0), name, amt, "OTT", tags={"subscription"})

    # 예외 거래 (김실적)
    add(pid, a, dt.datetime(2026, 7, 10, 21, 3, 0), "쿠팡", 32000, "ONLINE", status="cancelled",
        trans_dtime=dt.datetime(2026, 7, 11, 9, 12, 0), tags={"exception"})
    add(pid, a, dt.datetime(2026, 10, 29, 22, 15, 0), "무신사", 45000, "ONLINE", status="cancelled",
        trans_dtime=dt.datetime(2026, 11, 2, 10, 40, 0), tags={"exception", "prev_month_cancel"})
    add(pid, k, dt.datetime(2026, 6, 18, 12, 31, 0), "명가 한식당 범어점", 28000, "RESTAURANT",
        status="modified", modified_amt=25000, trans_dtime=dt.datetime(2026, 6, 19, 11, 0, 0), tags={"exception"})
    add(pid, k, dt.datetime(2026, 8, 22, 15, 10, 0), "GS25 대구백화점점", 12000, "CVS", tags={"edge", "tenant_store"})
    add(pid, a, dt.datetime(2026, 10, 14, 20, 30, 0), "네이버페이", 25000, "EASYPAY", tags={"easy_pay"})
    # 건당 최소금액 경계 (A 체크)
    for when, name, amt, intent in [("2026-07-05 20:11", "쿠팡", 19800, "ONLINE"), ("2026-07-19 21:40", "쿠팡", 20500, "ONLINE"),
                                    ("2026-08-08 19:05", "배달의민족", 19500, "DELIVERY"), ("2026-08-15 19:20", "배달의민족", 21000, "DELIVERY"),
                                    ("2026-09-03 08:41", "스타벅스 동성로점", 9800, "CAFE"), ("2026-09-04 08:37", "스타벅스 동성로점", 10500, "CAFE")]:
        add(pid, a, date_of(when), name, amt, intent, tags={"edge"})

    # 12/1~15
    dec_days = month_days("2026-12", end=dt.date(2026, 12, 15))
    transit_dec = sum(t["amt"] for t in TXNS if t["card_id"] == "C002" and t["intent"] == "TRANSIT"
                      and t["dtime"].strftime("%Y-%m") == "2026-12")
    add(pid, k, dt.datetime(2026, 12, 5, 20, 12, 0), "모바일상품권 선물하기", KIM["dec_kpass_gift"], "GIFT", tags={"gift"})
    gas = max(30000, KIM["dec_kpass_min_approved"] - KIM["dec_kpass_life"] - KIM["dec_kpass_gift"] - transit_dec)
    add(pid, k, dt.datetime(2026, 12, 3, 6, 20, 0), "대성에너지 도시가스", round_amt(gas, 10), "UTILITY",
        status="no_approval", tags={"autopay"})
    for intent, budget in zip(["RESTAURANT", "CAFE", "CVS"], split_exact(KIM["dec_kpass_life"], [0.68, 0.17, 0.15])):
        for when, name, amt in fill_budget(budget, intent, dec_days):
            add(pid, k, when, name, amt, intent)
    for intent, budget in KIM["dec_acheck_budget"].items():
        for when, name, amt in fill_budget(budget, intent, dec_days):
            add(pid, a, when, name, amt, intent)
    for name, amt, day in KIM["acheck_subs"]:
        add(pid, a, dt.datetime(2026, 12, day, 3, 0, 0), name, amt, "OTT", tags={"subscription"})
    # A 체크 통합 1일 1회 사례
    add(pid, a, dt.datetime(2026, 12, 9, 8, 40, 0), "스타벅스 동성로점", 12000, "CAFE", tags={"daily_once"})
    add(pid, a, dt.datetime(2026, 12, 9, 19, 10, 0), "GS25 반월당점", 11000, "CVS", tags={"daily_once"})


# =============================================================================
# 생성: 이소비
# =============================================================================

def gen_lee():
    c, b = CARDS["C201"], CARDS["C202"]
    pid = "p2"
    for when, merchant, amt, _use in transit_rows(use_days_for(dt.date(2026, 5, 1), dt.date(2026, 11, 29), weekday_p=0.65),
                                                  rides=(2, 2, 2, 2, 3)):
        add(pid, b, when, merchant, amt, "TRANSIT", status="no_approval")
    for month in LEE["months"]:
        days = month_days(month)
        y, m = map(int, month.split("-"))
        add(pid, c, dt.datetime(y, m, 25, 6, 5, 0), "SKT 통신요금", LEE["skt"], "TELECOM", status="no_approval", tags={"autopay"})
        for name, amt, day in LEE["subs_fixed"] + LEE["subs_rotating"][month]:
            add(pid, c, dt.datetime(y, m, day, 3, 0, 0), name, amt, "OTT", tags={"subscription"})
        # 대형마트 격월 1회 (3만 원 앞뒤). 6·8월은 경계값 사례가 대신함
        if month in ("2026-05", "2026-07", "2026-10"):
            name, lo, hi = pick_merchant("MART")
            add(pid, b, rand_time(rng.choice(days), "MART"), name, rng.choice([29500, 31000, 27800, 32500]), "MART")
        # 간편결제 월 2~4회
        for _ in range(rng.randint(2, 3)):
            name, lo, hi = pick_merchant("EASYPAY")
            add(pid, c, rand_time(rng.choice(days), "EASYPAY"), name, round_amt(rng.uniform(lo, hi)), "EASYPAY", tags={"easy_pay"})
        # 영화: 경계값 사례(10·11월) 외에 여름 1회
        if month == "2026-07":
            name, _, _ = pick_merchant("MOVIE")
            add(pid, c, rand_time(rng.choice(days), "MOVIE"), name, rng.choice([11000, 13000, 19000, 21000]), "MOVIE")

    for when, name, amt, inst, ck, intent in LEE["oneoff"]:
        add(pid, c if ck == "credit" else b, date_of(when), name, amt, intent, install=inst, tags={"oneoff"})

    edge = [  # (일시, 가맹점, 금액, 카드, 생성의도, 태그)
        ("2026-06-07 20:31", "쿠팡", 19800, c, "ONLINE", "min_20k"), ("2026-06-21 21:02", "쿠팡", 20500, c, "ONLINE", "min_20k"),
        ("2026-07-11 19:22", "배달의민족", 19500, c, "DELIVERY", "min_20k"), ("2026-07-25 19:41", "쿠팡이츠", 20800, c, "DELIVERY", "min_20k"),
        ("2026-08-04 12:10", "GS25 범어점", 9800, b, "CVS", "min_10k"), ("2026-08-12 18:20", "CU 동성로점", 10300, b, "CVS", "min_10k"),
        ("2026-06-02 07:55", "스타벅스 범어점", 6300, b, "CAFE", "time_window"), ("2026-06-03 08:10", "스타벅스 범어점", 10400, b, "CAFE", "time_window"),
        ("2026-07-08 13:50", "행복식당 반월당점", 10000, c, "RESTAURANT", "time_window"), ("2026-07-09 14:05", "행복식당 반월당점", 10500, c, "RESTAURANT", "time_window"),
        ("2026-09-08 08:20", "이디야커피 칠곡점", 4800, b, "CAFE", "min_5k"), ("2026-09-15 08:25", "이디야커피 칠곡점", 5200, b, "CAFE", "min_5k"),
        ("2026-10-10 15:30", "CGV 대구역점", 11000, c, "MOVIE", "min_12k"), ("2026-10-24 16:10", "롯데시네마 동성로점", 13000, c, "MOVIE", "min_12k"),
        ("2026-11-14 18:40", "메가박스 칠곡점", 19000, c, "MOVIE", "min_20k"), ("2026-11-28 19:10", "메가박스 칠곡점", 21000, c, "MOVIE", "min_20k"),
        ("2026-06-13 11:20", "이마트 칠곡점", 29500, b, "MART", "min_30k"), ("2026-06-27 11:40", "홈플러스 칠곡점", 31000, b, "MART", "min_30k"),
        ("2026-08-19 10:30", "이마트 에브리데이 범어점", 30500, b, "MART", "ssm"),
        ("2026-06-16 20:30", "SKT 통신요금", 49000, c, "ETC", "min_50k"),
    ]
    for when, name, amt, card, intent, tag in edge:
        if tag == "min_50k":
            continue  # 통신 5만 경계는 매월 55,000원 자동납부로 대신함(통신요금이 두 번 나오면 부자연스러움)
        add(pid, card, date_of(when), name, amt, intent, tags={"edge", tag})

    add(pid, c, dt.datetime(2026, 8, 30, 21, 20, 0), "무신사", 52000, "ONLINE", status="cancelled",
        trans_dtime=dt.datetime(2026, 9, 3, 9, 30, 0), tags={"exception", "prev_month_cancel"})
    add(pid, c, dt.datetime(2026, 6, 20, 19, 0, 0), "배달의민족", 24000, "DELIVERY", status="cancelled",
        trans_dtime=dt.datetime(2026, 6, 20, 19, 12, 0), tags={"exception"})
    add(pid, c, dt.datetime(2026, 10, 5, 22, 10, 0), "쿠팡", 64000, "ONLINE", status="modified",
        modified_amt=58000, trans_dtime=dt.datetime(2026, 10, 7, 10, 0, 0), tags={"exception"})

    # 변동 지출 = 월 목표(일회성 제외) − 이미 만든 고정·경계 거래
    card_of = {"ONLINE": c, "DELIVERY": c, "RESTAURANT": None, "CAFE": b, "BEAUTY": b}
    for month in LEE["months"]:
        have_m = sum(effective(t) for t in TXNS if t["persona_id"] == pid and "oneoff" not in t["tags"]
                     and t["dtime"].strftime("%Y-%m") == month)
        base = LEE["target"][month] - have_m - LEE["coverage_reserve"]
        for intent, budget in zip(LEE["split"], split_exact(base, list(LEE["split"].values()))):
            for when, name, amt in fill_budget(budget, intent, month_days(month)):
                add(pid, card_of[intent] or rng.choice([c, b]), when, name, amt, intent)
    # 모든 대상·비대상 가맹점이 1회 이상 나오도록 보충
    must = {"ONLINE": ["쿠팡", "마켓컬리", "무신사", "오늘의집", "네이버쇼핑", "G마켓", "11번가"],
            "DELIVERY": ["배달의민족", "쿠팡이츠", "요기요"],
            "CAFE": ["스타벅스", "투썸플레이스", "블루보틀", "이디야커피", "커피빈", "폴바셋", "공차", "메가MGC커피", "컴포즈커피", "카페 온더코너"],
            "CVS": ["GS25", "CU", "세븐일레븐", "이마트24"],
            "RESTAURANT": ["맥도날드", "버거킹", "맘스터치", "롯데리아", "써브웨이", "노브랜드버거", "행복식당"],
            "BEAUTY": ["올리브영", "다이소", "이니스프리 공식몰"],
            "MART": ["이마트", "홈플러스", "이마트 에브리데이"],
            "MOVIE": ["CGV", "메가박스", "롯데시네마"],
            "EASYPAY": ["네이버페이", "카카오페이"]}
    have = {t["merchant"] for t in TXNS if t["persona_id"] == pid}
    for intent, names in must.items():
        for n in names:
            if not any(h == n or h.startswith(n + " ") for h in have):
                info = next(x for x in CATALOG[intent] if x[0] == n)
                full = f"{n} {rng.choice(BRANCHES)}" if info[1] else n
                card = c if intent in ("ONLINE", "DELIVERY", "MOVIE", "EASYPAY") else b
                day = rng.choice(month_days(rng.choice(LEE["months"][1:])))
                add(pid, card, rand_time(day, intent), full, round_amt(rng.uniform(info[2], info[3])), intent, tags={"coverage"})


# =============================================================================
# 생성: 박연말
# =============================================================================

GENERAL_INTENTS = ["RESTAURANT", "ONLINE", "MART", "CAFE", "DELIVERY", "CVS", "BEAUTY"]


def park_general(budget, days, weights=(30, 25, 18, 8, 10, 5, 4)):
    """박연말 일반 소비: 업종 분류가 되는 가맹점만 사용(기타·모호 가맹점 없음)."""
    out = []
    for intent, part in zip(GENERAL_INTENTS, split_exact(budget, list(weights))):
        excl = ("노브랜드버거",) if intent == "RESTAURANT" else ()
        if intent == "CAFE":
            excl = ("카페 온더코너",)
        if intent == "BEAUTY":
            excl = ("이니스프리 공식몰",)
        out += [(w, n, a, intent) for w, n, a in fill_budget(part, intent, days, exclude=excl)]
    return out


def gen_park():
    cr, ch = CARDS["C301"], CARDS["C302"]
    pid = "p3"
    months = [f"2026-{m:02d}" for m in range(1, 12)]
    # 신용 일반 1,190만 원을 월 90만~130만 원으로 분산 (모호 가맹점 1.5만 원은 여기서 떼어 냄)
    amb_total = sum(a for _, _, a in PARK["ambiguous_market"])
    lo, hi = PARK["monthly_credit_range"]
    while True:
        w = [rng.uniform(0.85, 1.15) for _ in months]
        monthly = split_exact(PARK["credit_general_jan_nov"], w, unit=1000)
        if all(lo <= x <= hi for x in monthly):
            break
    for month, budget in zip(months, monthly):
        y, m = map(int, month.split("-"))
        days = month_days(month)
        amb = sum(a for when, _, a in PARK["ambiguous_market"] if when.startswith(month))
        for when, name, amt, intent in park_general(budget - amb, days):
            add(pid, cr, when, name, amt, intent, tags={"tax:credit_general"})
    for when, name, amt in PARK["ambiguous_market"]:
        add(pid, cr, date_of(when), name, amt, "AMBIGUOUS", tags={"tax:undetermined", "ambiguous_market"})

    # 신용 공제 제외 50만 원 (통신·도시가스·보험·지방세)
    excl_parts = split_exact(PARK["credit_excluded_jan_nov"], [1] * 11, unit=10)
    for month, total in zip(months, excl_parts):
        y, m = map(int, month.split("-"))
        tel = 22000
        ins = 9000
        tax = 0
        if m == 7:  # 지방세(자동차세 등) 7월
            tax = 40000
        gas = total - tel - ins - tax
        if gas < 0:  # 모자라는 만큼 지방세에서 뺀다 (월 합계 유지, 음수 승인액 방지 — questions Q12)
            tax += gas
            gas = 0
        add(pid, cr, dt.datetime(y, m, 22, 6, 0, 0), "KT 통신요금", tel, "TELECOM", status="no_approval", tags={"tax:excluded", "autopay"})
        add(pid, cr, dt.datetime(y, m, 10, 6, 0, 0), "삼성화재 자동차보험", ins, "INSURANCE", status="no_approval", tags={"tax:excluded", "autopay"})
        if gas:
            add(pid, cr, dt.datetime(y, m, 4, 6, 0, 0), "대성에너지 도시가스", gas, "UTILITY", status="no_approval", tags={"tax:excluded", "autopay"})
        if tax:
            add(pid, cr, dt.datetime(y, m, 31, 11, 0, 0), "대구시 지방세", tax, "TAX", tags={"tax:excluded"})

    # 체크: 대중교통 (월 7만 원, 접수월 기준)
    use = use_days_for(dt.date(2026, 1, 1), dt.date(2026, 12, 14))
    rows = transit_rows(use)
    by_month = defaultdict(list)
    for r in rows:
        by_month[r[0].strftime("%Y-%m")].append(r)
    for month, rs in by_month.items():
        target = PARK["dec_check_transit"] if month == "2026-12" else PARK["check_transit_month"]
        for when, name, amt, _ in adjust_transit(rs, target):
            add(pid, ch, when, name, amt, "TRANSIT", status="no_approval", tags={"tax:transit"})

    # 체크: 전통시장 (분류표 가맹점만)
    market_names = ["누리전통시장 청과상회", "누리전통시장 한우정육", "누리전통시장 할매떡집", "누리전통시장 바다건어물",
                    "다온시장 엄마반찬", "다온시장 싱싱수산", "다온시장 고소한방앗간", "한빛중앙시장 과일나라",
                    "한빛중앙시장 옛날순대국", "소망청과", "복덩이떡집"]
    plan = dict(PARK["check_market_jan_nov"])
    plan["2026-12"] = PARK["dec_check_market"]
    for month, total in plan.items():
        if not total:
            continue
        end = dt.date(2026, 12, 15) if month == "2026-12" else None
        days = month_days(month, end=end)
        if month in ("2026-02", "2026-09"):  # 명절 직전에 몰아서
            days = days[8:20]
        n = max(1, total // 12000)
        for amt in split_exact(total, [rng.uniform(0.6, 1.4) for _ in range(n)]):
            add(pid, ch, rand_time(rng.choice(days), "ETC").replace(hour=rng.randint(9, 17)), rng.choice(market_names), amt,
                "MARKET", tags={"tax:market"})

    # 체크: 일반 19만 원 (편의점·카페)
    for month, total in zip(months, split_exact(PARK["check_general_jan_nov"], [1] * 11)):
        for intent, part in zip(["CVS", "CAFE"], split_exact(total, [6, 4])):
            for when, name, amt in fill_budget(part, intent, month_days(month), exclude=("카페 온더코너",)):
                add(pid, ch, when, name, amt, intent, tags={"tax:check_general"})

    # 12/1~15
    dec = month_days("2026-12", end=dt.date(2026, 12, 15))
    first_week = [d for d in dec if d.day <= 7]
    fw = PARK["dec_credit_first_week_min"]
    for when, name, amt, intent in park_general(fw, first_week) + park_general(PARK["dec_credit_general"] - fw, dec[7:],
                                                                                 weights=(55, 15, 10, 6, 8, 3, 3)):
        add(pid, cr, when, name, amt, intent, tags={"tax:credit_general"})
    add(pid, cr, dt.datetime(2026, 12, 4, 6, 0, 0), "대성에너지 도시가스", PARK["dec_credit_excluded"] - 9000, "UTILITY",
        status="no_approval", tags={"tax:excluded", "autopay"})
    add(pid, cr, dt.datetime(2026, 12, 10, 6, 0, 0), "삼성화재 자동차보험", 9000, "INSURANCE",
        status="no_approval", tags={"tax:excluded", "autopay"})
    for intent, part in zip(["CVS", "CAFE"], split_exact(PARK["dec_check_general"], [6, 4])):
        for when, name, amt in fill_budget(part, intent, dec, exclude=("카페 온더코너",)):
            add(pid, ch, when, name, amt, intent, tags={"tax:check_general"})

    # 예외 거래 (공제 계획 밖, 유효액 0)
    add(pid, cr, dt.datetime(2026, 3, 30, 21, 0, 0), "쿠팡", 38000, "ONLINE", status="cancelled",
        trans_dtime=dt.datetime(2026, 4, 2, 10, 0, 0), tags={"exception", "prev_month_cancel", "tax:credit_general"})
    add(pid, cr, dt.datetime(2026, 5, 16, 19, 30, 0), "교촌치킨 범어점", 27000, "RESTAURANT", status="cancelled",
        trans_dtime=dt.datetime(2026, 5, 16, 19, 41, 0), tags={"exception", "tax:credit_general"})

    # 12/16~31 시나리오: 같은 소비 60만 원을 A(신용) / B(체크)로
    days = [dt.date(2026, 12, d) for d in range(16, 32)]
    items = park_general(PARK["scenario_remaining"], days, weights=(40, 20, 20, 8, 7, 3, 2))
    for sid, card in (("A", cr), ("B", ch)):
        for when, name, amt, intent in sorted(items):
            SCENARIOS.append({"persona_id": pid, "scenario_id": sid, "card_id": card["card_id"],
                              "pay_type": PAY_TYPE[card["type"]], "date": when.strftime("%Y%m%d"),
                              "merchant_name": name, "amount": amt})


# =============================================================================
# 생성: 미동의 테스트 (가맹점명·사업자번호 미제공)
# =============================================================================

def gen_p9():
    c = CARDS["C901"]
    for intent in ["RESTAURANT", "CAFE", "ONLINE", "CVS", "DELIVERY", "RESTAURANT", "ONLINE", "ETC"]:
        name, lo, hi = pick_merchant(intent)
        add("p9", c, rand_time(rng.choice(month_days("2026-11")), intent), "", round_amt(rng.uniform(lo, hi)), intent,
            tags={"no_consent"})


# =============================================================================
# 생성: 12-17 새 고객 (AI·고객층 줄). 별도 난수 NEW_RNG를 쓴다 → 기존 세 고객 CSV는 그대로
#   p4 최대표: 대구 카페 운영 개인사업자. 사업경비(4대보험·전기·가스·온라인 소모품·렌탈·통신·화재보험·보증료) + 식자재·주유·생활
#   p5 정새내: 대학생(아르바이트). 편의점·저가 커피·배달·온라인 의류·OTT·대중교통 중심, 월 40만 원대
# 금액은 공개 통계(docs/data_composition.md)와 업종 상식에서 고른 값이며, 카드 규칙을 보고 맞추지 않았다.
# =============================================================================

NEW_RNG = random.Random(SEED + 417)
NEW_SEQ = {}

CEO = {
    "months": ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"],
    "social": [("국민연금공단", 382000, 10), ("국민건강보험공단", 291000, 10), ("근로복지공단 고용·산재보험", 61000, 10)],
    "power": (170000, 260000, 18),          # 한국전력공사 (상가 전기, 여름 높음)
    "gas": (45000, 160000, 20),             # 대성에너지 도시가스 (겨울 높음)
    "online_month": (280000, 480000),       # 원두·컵·소모품 (쿠팡·네이버플러스 스토어·11번가)
    "rental": [("코웨이 정수기 렌탈", 39900, 25), ("세스코 방역", 66000, 27)],
    "telecom": ("KT 통신요금", 77000, 22),   # 인터넷+전화, 자동납부
    "fire_ins": ("삼성화재 화재보험", 45000, 15),
    "guarantee": ("2026-09-08 10:30", "대구신용보증재단 보증료", 320000),
    "mart_month": (700000, 950000),         # 식자재 (트레이더스·이마트)
    "fuel_month": (110000, 170000),         # 배달용 차량 주유
    "life_month": (180000, 260000),         # 본인 식사·카페·편의점
}

STUDENT = {
    "months": CEO["months"],
    "month_total": (240000, 300000),        # 교통·공유 모빌리티·커피 밖의 생활 소비
    "weights": {"CVS": 18, "DELIVERY": 18, "RESTAURANT": 22, "ONLINE": 20, "BEAUTY": 10, "MOVIE": 6, "ETC": 6},
    # 12-17 밤: 차 없이 다니는 대학생 (어디로든 그린카드 고객)
    "bike": [("따릉이", 1000, 2000, (8, 14)), ("카카오T바이크", 1800, 4800, (5, 9))],   # (이름, 최소, 최대, 월 횟수)
    "carshare": [("쏘카", 22000, 68000), ("투루카", 18000, 45000)],                    # 월 1~2회 (MT·장보기)
    "express_bus": [("서울경부 고속버스터미널", 23900), ("동대구 고속버스터미널", 23900)],  # 본가 왕복, 월 1회
    "coffee": [("스타벅스", 4500, 7800, 3), ("이디야커피", 3200, 5500, 2)],            # 공식 앱 결제 가정, 가중치
    "coffee_month": (32000, 46000),
    "subs": [("유튜브 프리미엄", 14900, 6), ("티빙", 9500, 19)],
    "telecom": ("KT 통신요금", 33000, 24),   # 알뜰 요금제, 자동납부
}


def _with_new_rng(fn):
    """새 고객 생성 동안만 전역 rng를 NEW_RNG로 바꾼다 (도구 함수가 전역 rng를 쓰므로)."""
    global rng
    saved = rng
    rng = NEW_RNG
    try:
        fn()
    finally:
        rng = saved


def _month_range(month, pid):
    days = month_days(month)
    end = PERIODS[pid][1].date()
    return [d for d in days if d <= end]


def gen_ceo():
    pid, c, b = "p4", CARDS["C941"], CARDS["C942"]
    for month in CEO["months"]:
        days = _month_range(month, pid)
        if not days:
            continue
        y, m = map(int, month.split("-"))
        last = days[-1].day
        def on(day):
            return day <= last
        for name, amt, day in CEO["social"]:
            if on(day):
                add(pid, c, dt.datetime(y, m, day, 9, 0, 0), name, amt, "SOCIAL_INS", tags={"biz"})
        lo, hi, day = CEO["power"]
        if on(day):
            summer = m in (7, 8)
            add(pid, c, dt.datetime(y, m, day, 6, 0, 0), "한국전력공사 전기요금", round_amt(rng.uniform(hi * 0.85, hi) if summer else rng.uniform(lo, lo * 1.2), 10), "UTILITY", status="no_approval", tags={"biz", "autopay"})
        lo, hi, day = CEO["gas"]
        if on(day):
            winter = m in (11, 12)
            add(pid, c, dt.datetime(y, m, day, 6, 0, 0), "대성에너지 도시가스", round_amt(rng.uniform(hi * 0.7, hi) if winter else rng.uniform(lo, lo * 1.3), 10), "UTILITY", status="no_approval", tags={"biz", "autopay"})
        for name, amt, day in CEO["rental"]:
            if on(day):
                add(pid, c, dt.datetime(y, m, day, 7, 0, 0), name, amt, "RENTAL", tags={"biz"})
        name, amt, day = CEO["telecom"]
        if on(day):
            add(pid, c, dt.datetime(y, m, day, 6, 5, 0), name, amt, "TELECOM", status="no_approval", tags={"biz", "autopay"})
        name, amt, day = CEO["fire_ins"]
        if on(day):
            add(pid, c, dt.datetime(y, m, day, 8, 0, 0), name, amt, "INSURANCE", tags={"biz"})
        scale = len(days) / len(month_days(month))
        online = round_amt(rng.uniform(*CEO["online_month"]) * scale, 1000)
        shops = [("쿠팡", 50), ("네이버플러스 스토어", 35), ("11번가", 15)]
        for when, _n, a in fill_budget(online, "ONLINE", days):
            shop = rng.choices([x[0] for x in shops], weights=[x[1] for x in shops])[0]
            add(pid, c, when, shop, a, "ONLINE", tags={"biz"})
        for when, n, a in fill_budget(round_amt(rng.uniform(*CEO["mart_month"]) * scale, 1000), "MART", days, exclude=("이마트 에브리데이",)):
            add(pid, c, when, n.replace("이마트 ", "이마트 트레이더스 ") if rng.random() < 0.5 else n, a, "MART")
        fuel = round_amt(rng.uniform(*CEO["fuel_month"]) * scale, 1000)
        for part in split_exact(fuel, [1, 1, 1], unit=1000):
            if part > 0:
                d = rng.choice(days)
                add(pid, c, dt.datetime(d.year, d.month, d.day, rng.randint(8, 20), rng.randint(0, 59), 0), rng.choice(["SK에너지 범어주유소", "GS칼텍스 수성주유소"]), part, "FUEL")
        life = round_amt(rng.uniform(*CEO["life_month"]) * scale, 1000)
        for intent, part in zip(["RESTAURANT", "CAFE", "CVS"], split_exact(life, [6, 2, 2], unit=100)):
            for when, n, a in fill_budget(part, intent, days, exclude=("노브랜드버거", "카페 온더코너")):
                add(pid, b, when, n, a, intent)
    when, name, amt = CEO["guarantee"]
    add(pid, c, date_of(when), name, amt, "INSURANCE", tags={"biz", "oneoff"})


def gen_student():
    pid, b = "p5", CARDS["C951"]
    for when, merchant, amt, _use in transit_rows(use_days_for(dt.date(2026, 5, 1), dt.date(2026, 12, 14), weekday_p=0.7, weekend_p=0.3), rides=(2, 2, 2, 3)):
        add(pid, b, when, merchant, amt, "TRANSIT", status="no_approval")
    for month in STUDENT["months"]:
        days = _month_range(month, pid)
        if not days:
            continue
        y, m = map(int, month.split("-"))
        last = days[-1].day
        for name, amt, day in STUDENT["subs"]:
            if day <= last:
                add(pid, b, dt.datetime(y, m, day, 3, 0, 0), name, amt, "OTT", tags={"subscription"})
        name, amt, day = STUDENT["telecom"]
        if day <= last:
            add(pid, b, dt.datetime(y, m, day, 6, 5, 0), name, amt, "TELECOM", status="no_approval", tags={"autopay"})
        scale = len(days) / len(month_days(month))
        gen_student_mobility(month, pid, b, days, scale)
        total = round_amt(rng.uniform(*STUDENT["month_total"]) * scale, 1000)
        ws = STUDENT["weights"]
        for intent, part in zip(ws.keys(), split_exact(total, list(ws.values()), unit=100)):
            excl = ("블루보틀", "폴바셋", "커피빈") if intent == "CAFE" else ("스시마루 일식",) if intent == "RESTAURANT" else ()
            for when, n, a in fill_budget(part, intent, days, exclude=excl):
                add(pid, b, when, n, a, intent)


EV = {
    "months": CEO["months"],
    "charge": [("환경부 전기차충전소", 6), ("SK일렉링크 전기차충전", 3), ("차지비 전기차충전", 2), ("E-pit 전기차충전", 1)],
    "charge_month": (85000, 130000),        # 월 충전요금 (출퇴근 왕복 50km + 주말)
    "toll_month": (18000, 34000),           # 후불하이패스
    "coffee": [("스타벅스", 4800, 9800, 4), ("폴바셋", 5500, 9000, 1)],
    "coffee_month": (30000, 48000),
    "month_total": (820000, 1020000),       # 그 밖의 생활 소비
    "weights": {"MART": 30, "RESTAURANT": 20, "ONLINE": 20, "DELIVERY": 10, "ETC": 10, "CVS": 4, "MOVIE": 3, "BEAUTY": 3},
    "telecom": ("SKT 통신요금", 69000, 21),
    "subs": [("넷플릭스", 17000, 9), ("티빙", 13500, 14)],
}


def _spread(days, n):
    return [rng.choice(days) for _ in range(n)]


def _at(d, h1, h2):
    return dt.datetime(d.year, d.month, d.day, rng.randint(h1, h2), rng.randint(0, 59), rng.randint(0, 59))


def _coffee(pid, card, cfg, days, scale):
    total = round_amt(rng.uniform(*cfg["coffee_month"]) * scale, 100)
    names = cfg["coffee"]
    while total >= 3000:
        name, lo, hi, _w = rng.choices(names, weights=[x[3] for x in names])[0]
        a = min(total, round_amt(rng.uniform(lo, hi), 100))
        add(pid, card, _at(rng.choice(days), 8, 16), f"{name} {rng.choice(BRANCHES)}", a, "CAFE")
        total -= a


def gen_student_mobility(month, pid, b, days, scale):
    y, m = map(int, month.split("-"))
    for name, lo, hi, (n1, n2) in STUDENT["bike"]:
        for d in _spread(days, max(1, round(rng.randint(n1, n2) * scale))):
            add(pid, b, _at(d, 8, 21), name, round_amt(rng.uniform(lo, hi), 100), "SHARED_MOBILITY")
    for _ in range(1 if scale < 0.6 else rng.choice([1, 1, 2])):
        name, lo, hi = rng.choice(STUDENT["carshare"])
        add(pid, b, _at(rng.choice(days), 9, 19), name, round_amt(rng.uniform(lo, hi), 100), "SHARED_MOBILITY")
    if len(days) >= 20:
        go, back = sorted(rng.sample(days[:-2], 2))
        for (name, fare), d in zip(STUDENT["express_bus"], (go, back)):
            add(pid, b, _at(d, 9, 18), name, fare, "INTERCITY")
    _coffee(pid, b, STUDENT, days, scale)


def gen_ev():
    pid, c = "p6", CARDS["C961"]
    for when, merchant, amt, _use in transit_rows(use_days_for(dt.date(2026, 5, 1), dt.date(2026, 12, 14), weekday_p=0.08, weekend_p=0.15), rides=(2,)):
        add(pid, c, when, merchant, amt, "TRANSIT", status="no_approval")
    for month in EV["months"]:
        days = _month_range(month, pid)
        if not days:
            continue
        y, m = map(int, month.split("-"))
        last = days[-1].day
        scale = len(days) / len(month_days(month))
        charge = round_amt(rng.uniform(*EV["charge_month"]) * scale, 100)
        names = EV["charge"]
        while charge >= 5000:
            name = rng.choices([x[0] for x in names], weights=[x[1] for x in names])[0]
            a = min(charge, round_amt(rng.uniform(9000, 24000), 10))
            add(pid, c, _at(rng.choice(days), 7, 22), name, a, "EV_CHARGING")
            charge -= a
        toll = round_amt(rng.uniform(*EV["toll_month"]) * scale, 100)
        for part in split_exact(toll, [1, 1], unit=100):
            d = rng.choice(days) + dt.timedelta(days=1)
            if part > 0 and d <= PERIODS[pid][1].date():
                add(pid, c, dt.datetime(d.year, d.month, d.day, 5, 30, 0), "후불하이패스 통행료", part, "TOLL", status="no_approval")
        _coffee(pid, c, EV, days, scale)
        name, amt, day = EV["telecom"]
        if day <= last:
            add(pid, c, dt.datetime(y, m, day, 6, 5, 0), name, amt, "TELECOM", status="no_approval", tags={"autopay"})
        for name, amt, day in EV["subs"]:
            if day <= last:
                add(pid, c, dt.datetime(y, m, day, 3, 0, 0), name, amt, "OTT", tags={"subscription"})
        total = round_amt(rng.uniform(*EV["month_total"]) * scale, 1000)
        ws = EV["weights"]
        for intent, part in zip(ws.keys(), split_exact(total, list(ws.values()), unit=100)):
            excl = ("블루보틀", "폴바셋", "커피빈") if intent == "CAFE" else ()
            for when, n, a in fill_budget(part, intent, days, exclude=excl):
                add(pid, c, when, n, a, intent)


SHOPPER = {
    "months": CEO["months"],
    "dept": [("현대백화점 대구점", 4), ("현대백화점 판교점", 1)],
    "dept_visits": (2, 4), "dept_amt": (60000, 230000),
    "outlet": [("현대프리미엄아울렛 대구점", 3), ("현대시티아울렛 동대문점", 1)],
    "outlet_visits": (1, 2), "outlet_amt": (50000, 160000),
    "fuel": ("현대오일뱅크 수성주유소", 2, 3, 50000, 75000),     # 이름, 월 최소·최대 횟수, 금액
    "coffee": [("스타벅스", 4800, 9500, 4), ("커피빈", 5000, 9000, 1)],
    "coffee_month": (25000, 40000),
    "jinair": [("2026-06-03 21:10", 238000), ("2026-09-14 22:40", 312000), ("2026-11-27 20:05", 196000)],
    "month_total": (380000, 480000),
    "weights": {"RESTAURANT": 26, "ONLINE": 20, "BEAUTY": 16, "DELIVERY": 12, "CVS": 8, "MART": 10, "MOVIE": 4, "ETC": 4},
    "telecom": ("LG U+ 통신요금", 59000, 25),
}


def gen_shopper():
    pid, c = "p7", CARDS["C971"]
    for when, merchant, amt, _use in transit_rows(use_days_for(dt.date(2026, 5, 1), dt.date(2026, 12, 14), weekday_p=0.3, weekend_p=0.1), rides=(2,)):
        add(pid, c, when, merchant, amt, "TRANSIT", status="no_approval")
    for when, amt in SHOPPER["jinair"]:
        add(pid, c, date_of(when), "진에어", amt, "AIRLINE", tags={"oneoff"})
    for month in SHOPPER["months"]:
        days = _month_range(month, pid)
        if not days:
            continue
        y, m = map(int, month.split("-"))
        last = days[-1].day
        scale = len(days) / len(month_days(month))
        weekend = [d for d in days if d.weekday() >= 5] or days
        for key, vkey, akey in (("dept", "dept_visits", "dept_amt"), ("outlet", "outlet_visits", "outlet_amt")):
            names = SHOPPER[key]
            for _ in range(max(1 if key == "dept" else 0, round(rng.randint(*SHOPPER[vkey]) * scale))):
                name = rng.choices([x[0] for x in names], weights=[x[1] for x in names])[0]
                add(pid, c, _at(rng.choice(weekend), 12, 19), name, round_amt(rng.uniform(*SHOPPER[akey]), 1000), "DEPARTMENT")
        name, n1, n2, lo, hi = SHOPPER["fuel"]
        for d in _spread(days, max(1, round(rng.randint(n1, n2) * scale))):
            add(pid, c, _at(d, 8, 21), name, round_amt(rng.uniform(lo, hi), 1000), "FUEL")
        _coffee(pid, c, SHOPPER, days, scale)
        name, amt, day = SHOPPER["telecom"]
        if day <= last:
            add(pid, c, dt.datetime(y, m, day, 6, 5, 0), name, amt, "TELECOM", status="no_approval", tags={"autopay"})
        total = round_amt(rng.uniform(*SHOPPER["month_total"]) * scale, 1000)
        ws = SHOPPER["weights"]
        for intent, part in zip(ws.keys(), split_exact(total, list(ws.values()), unit=100)):
            for when, n, a in fill_budget(part, intent, days):
                add(pid, c, when, n, a, intent)


def gen_new_personas():
    _with_new_rng(gen_ceo)
    _with_new_rng(gen_student)
    _with_new_rng(gen_ev)
    _with_new_rng(gen_shopper)


# =============================================================================
# 청구 (신용카드만): 청구월 = 이용월 다음 달, 할부는 개월 수로 나눠 청구
# =============================================================================

def make_bills():
    bills = defaultdict(int)
    for t in TXNS:
        if t["card_type"] != "credit":
            continue
        amt = effective(t)
        if amt == 0:
            continue
        base = t["dtime"].date().replace(day=1)
        n = t["install"] or 1
        parts = split_exact(amt, [1] * n, unit=10)
        for i, p in enumerate(parts):
            y = base.year + (base.month + i) // 12
            mm = (base.month + i) % 12 + 1
            cm = f"{y}{mm:02d}"
            if cm <= "202612":
                bills[(t["card_id"], cm)] += p
    return [{"card_id": c, "charge_month": m, "charge_amt": v} for (c, m), v in sorted(bills.items())]


# =============================================================================
# 출력
# =============================================================================

CSV_COLUMNS = {
    "profiles.csv": ["persona_id", "name", "age", "job", "annual_income", "children",
                     "mile_value_krw", "zenith_voucher_include", "lounge_visits_per_year", "lounge_value_krw_per_visit",
                     "business_owner"],
    "cards.csv": ["persona_id", "org_code", "card_id", "card_num", "card_name", "card_member", "card_type", "is_consent", "product_code"],
    "card_info.csv": ["card_id", "annual_fee", "issue_date", "card_brand", "is_trans_payable", "is_cash_card"],
    "approvals.csv": ["card_id", "approved_num", "approved_dtime", "approved_amt", "merchant_name", "merchant_regno",
                      "status", "pay_type", "trans_dtime", "modified_amt", "total_install_cnt"],
    "bills.csv": ["card_id", "charge_month", "charge_amt"],
    "scenarios.csv": ["persona_id", "scenario_id", "card_id", "pay_type", "date", "merchant_name", "amount"],
}
# personas.js 변환 시 타입 (그 외는 문자열, 빈 값은 "")
INT_COLS = {"age", "annual_income", "children", "annual_fee", "approved_amt", "modified_amt", "charge_amt", "amount"}
BOOL_COLS = {"is_consent", "is_trans_payable", "is_cash_card"}
JS_KEYS = {"profiles.csv": "profiles", "cards.csv": "cards", "card_info.csv": "card_info",
           "approvals.csv": "approvals", "bills.csv": "bills", "scenarios.csv": "scenarios"}


def fmt_dt(x):
    return x.strftime("%Y%m%d%H%M%S") if x else ""


def write_csv(name, rows, columns=None):
    columns = columns or CSV_COLUMNS[name]
    with open(OUT_DIR / name, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(columns)
        for r in rows:
            w.writerow(["" if r.get(c) is None else r.get(c) for c in columns])


def build_rows():
    rows = {}
    rows["profiles.csv"] = [dict(p) for p in PROFILES]
    def r_(c):  # 12-17 새 고객 카드는 별도 난수 (기존 고객의 카드번호·승인번호가 바뀌지 않게)
        return NEW_RNG if c.get("new_line") else rng
    rows["cards.csv"] = [{"persona_id": c["persona_id"], "org_code": c["org_code"], "card_id": c["card_id"],
                          "card_num": f"{r_(c).randint(4000, 9999)}-****-****-{r_(c).randint(1000, 9999)}",
                          "card_name": c["card_name"], "card_member": "1", "card_type": CARD_TYPE[c["type"]],
                          "is_consent": "true" if c["consent"] else "false", "product_code": c["product_code"]}
                         for c in CARDS.values()]
    rows["card_info.csv"] = [{"card_id": c["card_id"], "annual_fee": c["annual_fee"], "issue_date": c["issue_date"].strftime("%Y%m%d"),
                              "card_brand": c["brand"], "is_trans_payable": "true" if c["trans"] else "false",
                              "is_cash_card": "true" if c["type"] == "check" else "false"} for c in CARDS.values()]
    ap = []
    for t in sorted(TXNS, key=lambda x: (x["card_id"], x["dtime"])):
        if CARDS[t["card_id"]].get("new_line"):
            if t["card_id"] not in NEW_SEQ:
                NEW_SEQ[t["card_id"]] = NEW_RNG.randint(10000000, 60000000)
            NEW_SEQ[t["card_id"]] += NEW_RNG.randint(1, 37)
            APPROVAL_SEQ_VAL = NEW_SEQ[t["card_id"]]
        else:
            APPROVAL_SEQ[t["card_id"]] += rng.randint(1, 37)
            APPROVAL_SEQ_VAL = APPROVAL_SEQ[t["card_id"]]
        t["approved_num"] = f"{APPROVAL_SEQ_VAL:08d}"
        ap.append({"card_id": t["card_id"], "approved_num": t["approved_num"], "approved_dtime": fmt_dt(t["dtime"]),
                   "approved_amt": t["amt"], "merchant_name": t["merchant"], "merchant_regno": "",
                   "status": STATUS[t["status"]], "pay_type": PAY_TYPE[t["card_type"]],
                   "trans_dtime": fmt_dt(t["trans_dtime"]), "modified_amt": t["modified_amt"],
                   "total_install_cnt": t["install"]})
    rows["approvals.csv"] = ap
    rows["bills.csv"] = make_bills()
    rows["scenarios.csv"] = SCENARIOS
    return rows


def csv_to_personas_js():
    """CSV를 다시 읽어 data/personas.js로 변환 (마이데이터 원천 형식 그대로, 타입만 맞춤)."""
    obj = {"schema_version": "1.0", "generated_by": "tools/generate_data.py", "seed": SEED,
           "asof": ASOF.strftime("%Y-%m-%dT%H:%M:%S")}
    for name, key in JS_KEYS.items():
        with open(OUT_DIR / name, encoding="utf-8-sig", newline="") as f:
            out = []
            for r in csv.DictReader(f):
                for c, v in r.items():
                    if c in INT_COLS and v != "":
                        r[c] = int(v)
                    elif c in BOOL_COLS:
                        r[c] = v == "true"
                out.append(r)
        obj[key] = out
    PERSONAS_JS.write_text("window.PERSONAS = " + json.dumps(obj, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    return obj


# =============================================================================
# 요약·기대값 (규칙 무관)
# =============================================================================

KIM_GROUPS = {"음식점": {"RESTAURANT"}, "온라인쇼핑": {"ONLINE", "EASYPAY"}, "대중교통": {"TRANSIT"}, "카페": {"CAFE"},
              "배달": {"DELIVERY"}, "편의점": {"CVS"}, "통신·구독": {"TELECOM", "OTT"}}
KIM_TARGET = {"음식점": 25, "온라인쇼핑": 15, "대중교통": 10, "카페": 10, "배달": 10, "편의점": 8, "통신·구독": 8, "기타": 14}
LEE_GROUPS = {"온라인쇼핑": {"ONLINE", "EASYPAY"}, "배달": {"DELIVERY"}, "음식점": {"RESTAURANT"}, "카페": {"CAFE"},
              "대중교통": {"TRANSIT"}, "OTT·구독": {"OTT"}, "뷰티·잡화": {"BEAUTY"}}
LEE_TARGET = {"온라인쇼핑": 23, "배달": 20, "음식점": 15, "카페": 10, "대중교통": 8, "OTT·구독": 7, "뷰티·잡화": 7, "기타": 10}


def group_of(intent, groups):
    for g, s in groups.items():
        if intent in s:
            return g
    return "기타"


def summaries():
    monthly = defaultdict(lambda: [0, 0, 0])
    for t in TXNS:
        k = (t["persona_id"], t["card_id"], t["dtime"].strftime("%Y-%m"))
        monthly[k][0] += t["amt"]
        monthly[k][1] += effective(t)
        monthly[k][2] += 1
    rows_m = [{"persona_id": p, "card_id": c, "month": m, "approved_amt": v[0], "effective_amt": v[1], "txn_count": v[2],
               "recognized_perf": ""} for (p, c, m), v in sorted(monthly.items())]
    cat = defaultdict(int)
    for t in TXNS:
        if t["persona_id"] in ("p1", "p2"):
            groups = KIM_GROUPS if t["persona_id"] == "p1" else LEE_GROUPS
            g = group_of(t["intent"], groups)
        else:
            g = t["intent"]
        cat[(t["persona_id"], g)] += effective(t)
    tot = defaultdict(int)
    for (p, _), v in cat.items():
        tot[p] += v
    rows_c = [{"persona_id": p, "category_intent": g, "effective_amt": v, "share_pct": round(v * 100 / tot[p], 1)}
              for (p, g), v in sorted(cat.items())]
    return rows_m, rows_c


def load_tax_rules():
    t = TAX_JS.read_text(encoding="utf-8").strip()
    return json.loads(re.match(r"window\.\w+\s*=\s*(.*);$", t, re.S).group(1))["years"]["2026"]


def park_usage(extra=None):
    """박연말 생성 의도별 사용액 (12/15 기준 관측 거래 + 선택적 시나리오)."""
    u = defaultdict(int)
    for t in TXNS:
        if t["persona_id"] != "p3":
            continue
        tag = next((x for x in t["tags"] if x.startswith("tax:")), None)
        u[tag.split(":")[1]] += effective(t)
    for k, v in (extra or {}).items():
        u[k] += v
    return u


def deduction(income, children, u, tr):
    """세법 기대값 (공제율·한도는 rules/tax.js). 카드 규칙과 무관."""
    th = int(income * tr["threshold_rate"])
    rates = tr["rates"]
    pools = {"credit": u["credit_general"], "check_cash": u["check_general"], "culture": 0,
             "market_transit": u["market"] + u["transit"]}
    remaining = th
    over = {}
    for key in tr["threshold_order"]:
        used = min(remaining, pools[key])
        over[key] = pools[key] - used
        remaining -= used
    mt_total = pools["market_transit"]
    m_share = u["market"] / mt_total if mt_total else 0
    raw_general = over["credit"] * rates["credit"] + over["check_cash"] * rates["check"]
    raw_pref = over["market_transit"] * (m_share * rates["market"] + (1 - m_share) * rates["transit"])
    base_limit = next(x for x in tr["base_limit"] if x["income_max"] is None or income <= x["income_max"])["by_children"][min(children, 2)]
    extra_limit = next(x for x in tr["extra_limit"] if x["income_max"] is None or income <= x["income_max"])["amount"]
    raw = raw_general + raw_pref
    base = min(raw, base_limit)
    extra = min(max(0, raw - base_limit), raw_pref, extra_limit)
    return {"threshold": th, "raw": int(raw), "base": int(base), "extra": int(extra), "total": int(base + extra),
            "base_limit": base_limit, "base_hit": raw > base_limit}


def expected_rows(tr):
    rows = []

    def r(test_id, pid, item, expected="", lo="", hi="", unit="원", stage="1", filled_by="generate_data.py", note=""):
        rows.append({"test_id": test_id, "persona_id": pid, "item": item, "expected": expected, "expected_min": lo,
                     "expected_max": hi, "unit": unit, "stage": stage, "filled_by": filled_by, "note": note})

    u = park_usage()
    base = deduction(48000000, 0, u, tr)
    a = deduction(48000000, 0, park_usage({"credit_general": PARK["scenario_remaining"]}), tr)
    b = deduction(48000000, 0, park_usage({"check_general": PARK["scenario_remaining"]}), tr)
    r("P3-01", "p3", "공제 문턱 (총급여 × 25%)", base["threshold"])
    for k, label in [("credit_general", "신용카드 일반 사용액"), ("check_general", "체크카드 일반 사용액"), ("transit", "대중교통 사용액"),
                     ("market", "전통시장 사용액"), ("excluded", "공제 제외 사용액"), ("undetermined", "미확정(모호 가맹점) 사용액")]:
        r(f"P3-U-{k}", "p3", label + " (12/15 기준)", u[k])
    r("P3-02", "p3", "12/15 기준 예상 소득공제액", base["total"], note="V3 3-5 기대 49.9만 원 (미확정 1.5만 원 제외로 몇천 원 차이)")
    r("P3-03", "p3", "시나리오 A (남은 60만 원 신용)", a["total"], note="V3 기대 58.9만 원")
    r("P3-04", "p3", "시나리오 B (남은 60만 원 체크)", b["total"], note="V3 기대 67.9만 원")
    r("P3-05", "p3", "시나리오 B − A", b["total"] - a["total"], note="반드시 +90,000원")
    r("P3-06", "p3", "기본 한도 도달 여부 (시나리오 B)", "N" if not b["base_hit"] else "Y", unit="", note=f"기본 한도 {b['base_limit']}원")
    lim_a = deduction(48000000, 0, defaultdict(int, {"credit_general": 35000000}), tr)
    lim_b = deduction(48000000, 0, defaultdict(int, {"credit_general": 35000000, "check_general": 600000}), tr)
    r("TAX-LIMIT-A", "test", "한도 테스트: 총급여 4,800만, 신용 일반 3,500만", lim_a["total"], note="별도 테스트 데이터 (V3 3-4 D)")
    r("TAX-LIMIT-B", "test", "한도 테스트: 위 + 체크 60만", lim_b["total"], note="결제수단을 바꿔도 공제액 동일해야 함")
    r("T1", "test", "계산식: 기존 소비 이동 (−1,800 + 9,000 − 0)", 7200, stage="2", filled_by="engine (tests.html)")
    r("T2", "test", "계산식: 실적용 추가 소비 (0 + 8,000 − 40,000)", -32000, stage="2", filled_by="engine (tests.html)")
    r("P1-01", "p1", "A 체크 12/15 인정 실적", "", lo=300000, stage="2", filled_by="validate.js")
    r("P1-02", "p1", "K-패스 12/15 인정 실적", "", lo=120000, hi=135000, stage="2", filled_by="validate.js")
    r("P1-03", "p1", "K-패스 12/15 제외 실적", "", lo=165000, stage="2", filled_by="validate.js")
    r("P1-04", "p1", "K-패스 월말 예상 실적 (일평균)", "", lo=250000, hi=280000, stage="2", filled_by="validate.js")
    r("P1-05", "p1", "K-패스 11월 인정 실적 (충족)", "", lo=300000, stage="2", filled_by="validate.js")
    r("P1-06", "p1", "K-패스 6~10월 중 미충족 달 수", "", lo=1, unit="개월", stage="2", filled_by="validate.js")
    for mv in (15, 0, 30):
        r(f"P2-RANK-{mv}", "p2", f"추천 순위 (마일 가치 {mv}원)", "", unit="", stage="2", filled_by="validate.js",
          note="임시값 기준(15원)과 0·30원 비교")
    return rows, base, a, b


# =============================================================================
# 1단계 검증 (카드 규칙과 무관한 항목만)
# =============================================================================

def validate(rows, tr, base, a, b):
    checks = []

    def ck(group, name, ok, detail="", warn=False):
        checks.append((group, name, "PASS" if ok else ("WARN" if warn else "FAIL"), detail))

    ap = rows["approvals.csv"]
    keys = [(r["card_id"], r["approved_num"]) for r in ap]
    ck("정합성", "승인번호 중복 없음 (카드별)", len(keys) == len(set(keys)), f"{len(ap)}건")
    card_ids = {c["card_id"] for c in rows["cards.csv"]}
    pids = {p["persona_id"] for p in rows["profiles.csv"]}
    ck("정합성", "모든 거래가 등록된 카드에 연결", all(r["card_id"] in card_ids for r in ap))
    ck("정합성", "모든 카드가 등록된 고객에 연결", all(c["persona_id"] in pids for c in rows["cards.csv"]))
    ck("정합성", "결제수단(pay_type)과 카드 종류 일치",
       all(r["pay_type"] == CARD_TYPE[CARDS[r["card_id"]]["type"]] for r in ap))
    ck("정합성", "업종 코드·할인액을 원천 데이터에 넣지 않음",
       not any(c in CSV_COLUMNS["approvals.csv"] for c in ("category", "discount_amt")) and "discount_amt" not in CSV_COLUMNS["bills.csv"])

    bad_issue = [t for t in TXNS if t["dtime"].date() < CARDS[t["card_id"]]["issue_date"]]
    ck("기간·발급일", "발급일 이전 거래 없음", not bad_issue, f"{len(bad_issue)}건")
    bad_period = [t for t in TXNS if not (PERIODS[t["persona_id"]][0] <= t["dtime"] <= PERIODS[t["persona_id"]][1])
                  or (t["trans_dtime"] and t["trans_dtime"] > ASOF)]
    ck("기간·발급일", "고객별 생성 기간 밖·시연 기준일 이후 관측 거래 없음", not bad_period, f"{len(bad_period)}건")
    for pid, (start, _) in PERIODS.items():
        cards = [c for c in CARDS.values() if c["persona_id"] == pid]
        ok = all((start.date() - c["issue_date"]).days >= 90 for c in cards)
        ck("기간·발급일", f"{pid} 발급일이 생성 기간 시작보다 3개월 이상 앞", ok)

    canc = [t for t in TXNS if t["status"] == "cancelled"]
    ck("취소·정정", "취소 건은 trans_dtime ≥ 승인일시", all(t["trans_dtime"] and t["trans_dtime"] >= t["dtime"] for t in canc), f"{len(canc)}건")
    mod = [t for t in TXNS if t["status"] == "modified"]
    ck("취소·정정", "정정 건은 modified_amt(0 < 정정액 < 원금액)와 trans_dtime 보유",
       all(t["modified_amt"] and 0 < t["modified_amt"] < t["amt"] and t["trans_dtime"] for t in mod), f"{len(mod)}건")
    ck("취소·정정", "승인·무승인 건에는 trans_dtime·modified_amt 없음",
       all(not t["trans_dtime"] and t["modified_amt"] is None for t in TXNS if t["status"] in ("approved", "no_approval")))
    ck("취소·정정", "전월 승인·당월 취소 사례 존재",
       any(t["trans_dtime"].strftime("%Y%m") != t["dtime"].strftime("%Y%m") for t in canc))
    inst = [t for t in TXNS if t["install"]]
    ck("취소·정정", "할부는 신용카드에만, 2개월 이상", all(t["card_type"] == "credit" and t["install"] >= 2 for t in inst), f"{len(inst)}건")
    ap_sum = {}
    for t in TXNS:
        ap_sum[(t["card_id"], t["dtime"].strftime("%Y%m"))] = ap_sum.get((t["card_id"], t["dtime"].strftime("%Y%m")), 0) + effective(t)
    bills = rows["bills.csv"]
    ck("청구", "청구 데이터는 신용카드만", all(CARDS[r["card_id"]]["type"] == "credit" for r in bills), f"{len(bills)}행")
    ck("청구", "청구금액 ≠ 같은 달 승인금액 (청구월 = 이용 다음 달)",
       sum(1 for r in bills if r["charge_amt"] == ap_sum.get((r["card_id"], r["charge_month"]), -1)) < len(bills) / 2)

    tr_rows = [t for t in TXNS if t["intent"] == "TRANSIT"]
    ck("후불교통", "무승인 매입·이용일 합산 1건 (하루 3,000~11,200원)",
       all(t["status"] == "no_approval" and 3000 <= t["amt"] <= 11200 for t in tr_rows), f"{len(tr_rows)}건")
    ck("후불교통", "월말 이용분이 다음 달 1일에 접수된 사례 존재", any(t["dtime"].day == 1 for t in tr_rows))
    ck("후불교통", "교통 기능 없는 카드에 후불교통 없음", all(CARDS[t["card_id"]]["trans"] for t in tr_rows))

    # --- 김실적 ---
    def month_total(pid, month, card=None):
        return sum(effective(t) for t in TXNS if t["persona_id"] == pid and t["dtime"].strftime("%Y-%m") == month
                   and (card is None or t["card_id"] == card))

    for m in KIM["months"]:
        v = month_total("p1", m)
        ck("김실적", f"{m} 두 카드 합계 60만~90만 원", 600000 <= v <= 900000, f"{v:,}원")
    dec = month_total("p1", "2026-12")
    ck("김실적", "12/1~15 두 카드 합계 60만~110만 원", 600000 <= dec <= 1100000, f"{dec:,}원")
    kdec = month_total("p1", "2026-12", "C002")
    ck("김실적", "K-패스 12/15 승인금액(유효액) 30만 원 이상", kdec >= 300000, f"{kdec:,}원")
    comp = defaultdict(int)
    for t in TXNS:
        if t["card_id"] == "C002" and t["dtime"].strftime("%Y-%m") == "2026-12":
            comp[t["intent"]] += effective(t)
    ck("김실적", "K-패스 12월 구성: 후불교통 약 3.5만 원(3만~4.2만)", 30000 <= comp["TRANSIT"] <= 42000, f"{comp['TRANSIT']:,}원")
    ck("김실적", "K-패스 12월 구성: 모바일상품권 10만 원", comp["GIFT"] == 100000, f"{comp['GIFT']:,}원")
    ck("김실적", "K-패스 12월 구성: 공과금 자동납부 약 3만 원 이상", comp["UTILITY"] >= 30000, f"{comp['UTILITY']:,}원")
    ck("김실적", "A 체크 같은 날 대상 가맹점 2건 배치 (1일 1회 사례)",
       sum(1 for t in TXNS if "daily_once" in t["tags"]) == 2)
    shares = share_by_group("p1", KIM_GROUPS, KIM["months"])
    for g, target in KIM_TARGET.items():
        ck("김실적 비중", f"{g} {target}% ±3%p (6~11월)", abs(shares.get(g, 0) - target) <= 3, f"{shares.get(g, 0):.1f}%")

    # --- 이소비 ---
    lee_m = {m: month_total("p2", m) for m in LEE["months"]}
    for m, v in lee_m.items():
        if m == "2026-09":
            ck("이소비", f"{m} 고액 소비 달 100만 원 이상", v >= 1000000, f"{v:,}원")
        else:
            ck("이소비", f"{m} 55만~85만 원", 550000 <= v <= 850000, f"{v:,}원")
    ck("이소비", "월 소비 50만 원대 달 1개 이상", any(500000 <= v < 600000 for v in lee_m.values()))
    shares = share_by_group("p2", LEE_GROUPS, LEE["months"][1:], exclude_tag="oneoff")
    no_tel = share_by_group("p2", LEE_GROUPS, LEE["months"][1:], exclude_tag="oneoff", exclude_intent="TELECOM")
    for g, target in LEE_TARGET.items():
        detail = f"{shares.get(g, 0):.1f}%"
        if g == "기타":  # 지침이 정한 SKT 55,000원 매월 자동납부만으로 약 7%p. 통신을 빼고 다시 본 값을 함께 적는다
            detail += f" (통신 자동납부 제외 시 {no_tel.get(g, 0):.1f}%)"
        ck("이소비 비중", f"{g} {target}% ±3%p (6~11월, 일회성 고액 제외)", abs(shares.get(g, 0) - target) <= 3, detail,
           warn=(g == "기타" and abs(no_tel.get(g, 0) - target) <= 3))
    olo = sum(shares.get(g, 0) for g in ("온라인쇼핑", "배달", "OTT·구독"))
    ck("이소비 비중", "온라인쇼핑+배달+OTT 약 50% (±5%p)", abs(olo - 50) <= 5, f"{olo:.1f}%")
    names = {t["merchant"] for t in TXNS if t["persona_id"] == "p2"}
    need = ["쿠팡", "마켓컬리", "무신사", "오늘의집", "네이버쇼핑", "G마켓", "11번가", "배달의민족", "쿠팡이츠", "요기요",
            "넷플릭스", "유튜브 프리미엄", "티빙", "디즈니플러스", "밀리의서재", "웨이브", "멜론", "FLO", "왓챠", "쿠팡플레이",
            "스타벅스", "투썸플레이스", "블루보틀", "이디야커피", "커피빈", "폴바셋", "공차", "메가MGC커피", "컴포즈커피", "카페 온더코너",
            "GS25", "CU", "세븐일레븐", "이마트24", "맥도날드", "버거킹", "맘스터치", "롯데리아", "써브웨이", "노브랜드버거",
            "행복식당", "올리브영", "다이소", "이니스프리 공식몰", "이마트", "홈플러스", "이마트 에브리데이", "CGV", "메가박스",
            "롯데시네마", "SKT 통신요금", "네이버페이", "카카오페이", "NOL", "여기어때", "현대백화점", "후불교통("]
    missing = [n for n in need if not any(x == n or x.startswith(n + " ") or x.startswith(n) for x in names)]
    ck("이소비", "2-3 표 가맹점 모두 1회 이상", not missing, ", ".join(missing))
    ep = defaultdict(int)
    for t in TXNS:
        if t["persona_id"] == "p2" and "easy_pay" in t["tags"]:
            ep[t["dtime"].strftime("%Y-%m")] += 1
    ck("이소비", "간편결제 월 2~4건", all(2 <= ep[m] <= 4 for m in LEE["months"]), str(dict(ep)))
    tags = set().union(*[t["tags"] for t in TXNS if t["persona_id"] == "p2"])
    for tag, label in [("min_20k", "2만 원 경계"), ("min_10k", "1만 원 경계"), ("min_30k", "3만 원 경계(대형마트)"),
                       ("min_5k", "5천 원 경계(똑디)"), ("min_12k", "12,000원 경계(똑디 영화)"), ("time_window", "시간대 경계(07:55/08:10, 13:50/14:05)")]:
        ck("이소비", f"경계값 사례: {label}", tag in tags)
    sep = [t for t in TXNS if t["persona_id"] == "p2" and "oneoff" in t["tags"] and t["dtime"].month == 9]
    ck("이소비", "9월 노트북 유이자 할부 3개월 + 백화점", any(t["install"] == 3 for t in sep) and any("백화점" in t["merchant"] for t in sep))
    ck("이소비", "주유·관리비·가스·전기 거래 없음",
       not any(t["persona_id"] == "p2" and t["intent"] in ("UTILITY", "FUEL", "APT_MGMT") for t in TXNS))

    # --- 박연말 ---
    def p3_sum(tag, months=None, dec=False):
        return sum(effective(t) for t in TXNS if t["persona_id"] == "p3" and f"tax:{tag}" in t["tags"]
                   and ((t["dtime"].month == 12) == dec))

    plan = [("credit_general", 11900000 - 15000, 450000, "신용 일반 (모호 1.5만 원 제외)"),
            ("undetermined", 15000, 0, "신용 모호 가맹점(판단 보류)"), ("excluded", 500000, 30000, "신용 공제 제외"),
            ("transit", 770000, 35000, "체크 대중교통"), ("market", 140000, 10000, "체크 전통시장"),
            ("check_general", 190000, 25000, "체크 일반")]
    for tag, jan_nov, dec_v, label in plan:
        v1, v2 = p3_sum(tag), p3_sum(tag, dec=True)
        ck("박연말 결제수단별", f"{label}: 1~11월 {jan_nov:,}원 / 12/1~15 {dec_v:,}원", v1 == jan_nov and v2 == dec_v, f"{v1:,} / {v2:,}")
    total = sum(effective(t) for t in TXNS if t["persona_id"] == "p3")
    ck("박연말 결제수단별", "12/15 기준 전체 카드 사용액 1,405만 원", total == 14050000, f"{total:,}원")
    credit_m = defaultdict(int)
    for t in TXNS:
        if t["persona_id"] == "p3" and "tax:credit_general" in t["tags"] and t["dtime"].month <= 11:
            credit_m[t["dtime"].month] += effective(t)
    lo, hi = PARK["monthly_credit_range"]
    ck("박연말 결제수단별", "신용 일반 월 90만~130만 원 분산 (모호 건 포함)",
       all(lo - 15000 <= v <= hi for v in credit_m.values()), f"{min(credit_m.values()):,}~{max(credit_m.values()):,}원")
    cum, cross = 0, None
    for t in sorted([t for t in TXNS if t["persona_id"] == "p3" and "tax:credit_general" in t["tags"]], key=lambda x: x["dtime"]):
        cum += effective(t)
        if cum > 12000000 and cross is None:
            cross = t["dtime"]
    ck("박연말 결제수단별", "신용 일반 사용분이 12월 첫째 주에 문턱(1,200만 원) 초과",
       cross is not None and cross.month == 12 and cross.day <= 7, cross.strftime("%m/%d") if cross else "-")
    ck("박연말 결제수단별", "전통시장은 분류표 가맹점만 (모호 사례는 신용 미확정으로 별도)",
       all(t["merchant"] in json.dumps(load_tax_table(), ensure_ascii=False) for t in TXNS if "tax:market" in t["tags"]))
    sa = sum(s["amount"] for s in SCENARIOS if s["scenario_id"] == "A")
    sb = sum(s["amount"] for s in SCENARIOS if s["scenario_id"] == "B")
    ck("박연말 시나리오", "A·B 전체 소비금액 동일 (60만 원)", sa == sb == 600000, f"A {sa:,} / B {sb:,}")
    ck("박연말 세법 기대값", "12/15 예상 소득공제액 49.9만 원 ± 5천 원", abs(base["total"] - 499000) <= 5000, f"{base['total']:,}원")
    ck("박연말 세법 기대값", "시나리오 A 58.9만 원 ± 5천 원", abs(a["total"] - 589000) <= 5000, f"{a['total']:,}원")
    ck("박연말 세법 기대값", "시나리오 B 67.9만 원 ± 5천 원", abs(b["total"] - 679000) <= 5000, f"{b['total']:,}원")
    ck("박연말 세법 기대값", "B − A = +90,000원", b["total"] - a["total"] == 90000, f"{b['total'] - a['total']:+,}원")
    ck("박연말 세법 기대값", "기본 한도(300만 원) 미도달", not b["base_hit"])

    ck("미동의", "p9 가맹점명·사업자번호 미제공",
       all(t["merchant"] == "" for t in TXNS if t["persona_id"] == "p9") and not CARDS["C901"]["consent"])
    return checks


def load_tax_table():
    t = (ROOT / "rules" / "tax_categories.js").read_text(encoding="utf-8").strip()
    return [x["merchant_name"] for x in json.loads(re.match(r"window\.\w+\s*=\s*(.*);$", t, re.S).group(1))["tax_merchant_table"]]


def share_by_group(pid, groups, months, exclude_tag=None, exclude_intent=None):
    s, tot = defaultdict(int), 0
    for t in TXNS:
        if t["persona_id"] != pid or t["dtime"].strftime("%Y-%m") not in months:
            continue
        if (exclude_tag and exclude_tag in t["tags"]) or t["intent"] == exclude_intent:
            continue
        v = effective(t)
        s[group_of(t["intent"], groups)] += v
        tot += v
    return {g: v * 100 / tot for g, v in s.items()}


def write_report(checks, rows):
    fails = [c for c in checks if c[2] == "FAIL"]
    warns = [c for c in checks if c[2] == "WARN"]
    L = ["# 가상 데이터 1단계 검증 보고서", "",
         f"- 생성: `tools/generate_data.py` · 시드 `{SEED}` · 시연 기준일 {ASOF:%Y-%m-%d %H:%M:%S}",
         f"- 결과: **{len(checks) - len(fails) - len(warns)} / {len(checks)} 통과**, 경고 {len(warns)}, 실패 {len(fails)}",
         f"- 거래 {len(rows['approvals.csv']):,}건, 청구 {len(rows['bills.csv'])}행, 시나리오 {len(rows['scenarios.csv'])}행",
         "", "이 보고서는 **카드 규칙과 무관한 항목만** 검증한다. 생성기는 인정 실적·할인·적립을 계산하지 않는다.",
         "업종·결제수단 비중과 박연말 금액은 생성기가 거래를 만들 때 붙인 '생성 의도' 기준이며, 원천 CSV에는 들어가지 않는다.", ""]
    group = None
    for g, name, res, detail in checks:
        if g != group:
            L += ["", f"## {g}", "", "| 항목 | 결과 | 값 |", "|---|---|---|"]
            group = g
        L.append(f"| {name} | {dict(PASS='✅', WARN='⚠️', FAIL='❌')[res]} {res} | {detail} |")
    L += ["", "## 2단계로 미룬 검증 (`node tools/validate.js`, 실제 engine.js 사용)", "",
          "카드 규칙이 필요한 항목은 생성기가 판단하지 않는다. 엔진 완성 후 아래를 검증하고, 미달이면 이 스크립트 상단 설정값만 고쳐 재생성한다.", "",
          "| 항목 | 목표 | 근거 |", "|---|---|---|",
          "| 김실적 A 체크 12/15 인정 실적 | 30만 원 이상 | V3 1-4 |",
          "| 김실적 K-패스 12/15 인정 실적 | 12만~13.5만 원 | V3 1-4 (설정 `dec_kpass_life`) |",
          "| 김실적 K-패스 제외 실적 판정 | 16.5만 원 이상 (후불교통·상품권·공과금이 실제로 제외되는지) | V3 1-4 |",
          "| 김실적 K-패스 월말 예상 실적 (일평균) | 25만~28만 원 | V3 1-4 |",
          "| 김실적 K-패스 11월 충족, 그 이전 미충족 달 1개 이상 | 11월 ≥ 30만 원 | V3 1-3 (설정 `kpass_life_budget`) |",
          "| 김실적 A 체크 통합 1일 1회 할인 판정 | 12/9 두 번째 건 할인 없음 | V3 1-4 |",
          "| 이소비 카드별 월별 인정 실적·혜택·한도 도달 | 실적 미달 달, 한도 초과 달 존재 | V3 2-4 C |",
          "| 이소비 10월 구간 상승 (9월 고액 소비) | ZENITH 등 상위 구간 | V3 2-4 C |",
          "| 이소비 추천 순위 (마일 0·15·30원) | expected_results.csv `P2-RANK-*` 기록 | V3 2-4 D |",
          "| `summary_monthly.csv`의 `recognized_perf` 칸 | validate.js가 채움 | V3 0-8 |",
          "| 박연말 공제액 엔진 결과 = 위 세법 기대값 | expected_results.csv `P3-*` | V3 3-5 |", "",
          "## 참고", "",
          "- 박연말 신용 일반 1,235만 원 중 1.5만 원(효자청과, 할머니손두부)은 시장 안 점포지만 분류표에 없는 모호 사례다. 업종 미분류 → 공제 '미확정'으로 계산에서 빠지므로 12/15 공제액이 49.9만 원보다 2,250원 적다. 시나리오 차이 +9만 원은 그대로다.",
          "- 마이데이터 status 코드값(01 승인, 02 취소, 03 정정, 04 무승인 매입)은 표준 API 원문 확인 전 임시값이다. 의미 매핑은 adapter.js에서 한다.",
          "- ⚠️ 이소비 '기타' 비중: 지침 2-3이 요구하는 SKT 통신요금 55,000원 매월 자동납부만으로 약 7%p를 차지해 목표 10%를 넘는다. 통신을 빼면 목표 범위 안이다. 지침 2-2 비중표와 2-3 필수 가맹점 사이의 구조적 차이라 경고로 남기고, 지침 개정 여부는 decisions.md에 기록한다.",
          "- 김실적·이소비 비중은 생성 의도 기준이고 장기 평균 목표라 ±3%p 허용. 이소비는 9월 일회성 고액 소비(노트북·백화점)와 여행을 빼고 계산했다."]
    (OUT_DIR / "validation_report.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    return fails


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    gen_kim()
    gen_lee()
    gen_park()
    gen_p9()
    gen_new_personas()
    rows = build_rows()
    for name, data in rows.items():
        write_csv(name, data)
    rows_m, rows_c = summaries()
    write_csv("summary_monthly.csv", rows_m, ["persona_id", "card_id", "month", "approved_amt", "effective_amt", "txn_count", "recognized_perf"])
    write_csv("summary_category.csv", rows_c, ["persona_id", "category_intent", "effective_amt", "share_pct"])
    tr = load_tax_rules()
    exp, base, a, b = expected_rows(tr)
    write_csv("expected_results.csv", exp, ["test_id", "persona_id", "item", "expected", "expected_min", "expected_max",
                                            "unit", "stage", "filled_by", "note"])
    csv_to_personas_js()
    checks = validate(rows, tr, base, a, b)
    fails = write_report(checks, rows)
    n_warn = sum(1 for c in checks if c[2] == "WARN")
    print(f"거래 {len(rows['approvals.csv']):,}건 · 검증 {len(checks) - len(fails) - n_warn}/{len(checks)} 통과, 경고 {n_warn}, 실패 {len(fails)}")
    for g, name, res, detail in checks:
        if res != "PASS":
            print(f"  {res} [{g}] {name}: {detail}")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
