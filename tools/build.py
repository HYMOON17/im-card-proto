"""단일 HTML 빌드: index.html + 로컬 스크립트·CSS → dist/im-card-prototype_MMDD.html

    python tools/build.py              # MMDD = 실행 날짜
    python tools/build.py --date 1222  # 날짜를 직접 지정

- index.html의 <script src="…">와 <link rel="stylesheet" href="…">를 파일 내용으로 바꿔 넣는다.
- EXCLUDE의 파일(목업)은 전달본에 넣지 않는다.
- 없는 파일은 건너뛰고 경고만 남긴다. 태그도 빼서 전달본에서 파일 없음 오류가 나지 않게 한다.
- 결과에 외부 요청(http·https·//, @import, url(), 남은 src/href)이 있으면 실패한다.
표준 라이브러리만 쓴다.
"""
import argparse
import base64
import json
import datetime
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "index.html")
DIST = os.path.join(ROOT, "dist")

CARD_IMG_DIR = os.path.join(ROOT, "assets", "cards")

# 전달본에 넣지 않는 파일 (index.html 기준 상대 경로)
EXCLUDE = {"data/mock/mock.js"}

SCRIPT_RE = re.compile(r'<script\b([^>]*)\bsrc="([^"]+)"([^>]*)>\s*</script>', re.I)
LINK_RE = re.compile(r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>', re.I)


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def safe_inline_js(code):
    # 인라인 <script> 안에서 태그가 끝나 버리지 않게 막는다 ("\/"는 JS·JSON 문자열에서 "/"와 같다)
    return code.replace("</script", "<\\/script").replace("<!--", "<\\!--")


def git_rev():
    try:
        out = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, capture_output=True, text=True, timeout=10)
        rev = out.stdout.strip() or "unknown"
        dirty = subprocess.run(["git", "status", "--porcelain", "--untracked-files=no"], cwd=ROOT, capture_output=True, text=True, timeout=10).stdout.strip()
        return rev + ("+수정중" if dirty else "")
    except Exception:
        return "unknown"


def build(mmdd):
    html = read("index.html")
    log = {"inlined": [], "excluded": [], "missing": []}

    def script_sub(m):
        rel = m.group(2)
        if re.match(r"^(https?:)?//", rel):
            raise SystemExit("[실패] 외부 스크립트: " + rel)
        if rel in EXCLUDE:
            log["excluded"].append(rel)
            return "<!-- 빌드: " + rel + " 제외 (전달본에 넣지 않음) -->"
        if not os.path.isfile(os.path.join(ROOT, rel)):
            log["missing"].append(rel)
            return "<!-- 빌드: " + rel + " 없음 (건너뜀) -->"
        code = read(rel)
        log["inlined"].append((rel, len(code.encode("utf-8"))))
        return "<script>/* " + rel + " */\n" + safe_inline_js(code) + "\n</script>"

    def link_sub(m):
        rel = m.group(1)
        if re.match(r"^(https?:)?//", rel):
            raise SystemExit("[실패] 외부 CSS: " + rel)
        if not os.path.isfile(os.path.join(ROOT, rel)):
            log["missing"].append(rel)
            return "<!-- 빌드: " + rel + " 없음 (건너뜀) -->"
        css = inline_css_urls(read(rel), rel, log)
        log["inlined"].append((rel, len(css.encode("utf-8"))))
        return "<style>/* " + rel + " */\n" + css.replace("</style", "<\\/style") + "\n</style>"

    html = SCRIPT_RE.sub(script_sub, html)
    html = LINK_RE.sub(link_sub, html)

    # 카드 앞면 이미지: assets/cards/<product_code>.png → window.CARD_IMAGES (base64, docs/ui_guide.md 6장)
    images = card_images()
    log["images"] = sorted(images)
    img_js = "window.CARD_IMAGES = " + json.dumps(images, ensure_ascii=False) + ";"
    html = html.replace("</head>", "<script>/* assets/cards (build) */\n" + img_js + "\n</script>\n</head>", 1)

    stamp = "<!-- iM뱅크 카드 서비스 프로토타입 전달본 · 빌드 " + datetime.date.today().isoformat() + " · " + git_rev() + " -->\n"
    html = re.sub(r"(<!DOCTYPE html>\s*)", lambda m: m.group(1) + stamp, html, count=1, flags=re.I)

    problems = check_external(html)
    if problems:
        for p in problems:
            print("[실패] 외부 요청 가능성:", p)
        raise SystemExit(1)

    os.makedirs(DIST, exist_ok=True)
    out = os.path.join(DIST, "im-card-prototype_" + mmdd + ".html")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)

    for rel, size in log["inlined"]:
        print("  넣음  %-26s %8s bytes" % (rel, format(size, ",")))
    print("  카드 이미지 %d개%s" % (len(log["images"]), (": " + ", ".join(log["images"])) if log["images"] else " (없음 → CSS 카드 앞면)"))
    for rel in log["excluded"]:
        print("  제외  " + rel)
    for rel in log["missing"]:
        print("[경고] 없는 파일 건너뜀: " + rel)
    print("완료: %s (%s bytes)" % (os.path.relpath(out, ROOT), format(os.path.getsize(out), ",")))
    return out


MIME = {".woff2": "font/woff2", ".woff": "font/woff", ".svg": "image/svg+xml", ".png": "image/png"}


def inline_css_urls(css, rel, log):
    """CSS 안의 상대 url(…)(글꼴 등)을 data: 주소(base64)로 바꾼다. 없는 파일은 실패."""
    base = os.path.dirname(os.path.join(ROOT, rel))

    def sub(m):
        ref = m.group(2)
        if ref.startswith(("data:", "#")):
            return m.group(0)
        if re.match(r"^(https?:)?//", ref):
            raise SystemExit("[실패] CSS 외부 주소: " + ref)
        path = os.path.normpath(os.path.join(base, ref))
        ext = os.path.splitext(path)[1].lower()
        if not os.path.isfile(path) or ext not in MIME:
            raise SystemExit("[실패] CSS가 가리키는 파일 없음/형식 미지원: " + ref)
        with open(path, "rb") as f:
            data = f.read()
        log["inlined"].append((os.path.relpath(path, ROOT).replace(os.sep, "/"), len(data)))
        return "url(\"data:" + MIME[ext] + ";base64," + base64.b64encode(data).decode("ascii") + "\")"

    return re.sub(r"url\(\s*(['\"]?)([^)'\"]+)\1\s*\)", sub, css)


def card_images():
    out = {}
    if not os.path.isdir(CARD_IMG_DIR):
        return out
    for name in sorted(os.listdir(CARD_IMG_DIR)):
        m = re.fullmatch(r"([A-Z0-9_]+)\.png", name)
        if not m:
            continue
        with open(os.path.join(CARD_IMG_DIR, name), "rb") as f:
            out[m.group(1)] = "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")
    return out


def check_external(html):
    """결과 HTML에 브라우저가 밖으로 요청할 만한 것이 남았는지 본다."""
    problems = []
    # 태그 속성으로 남은 src/href (data: 와 # 는 허용)
    for m in re.finditer(r'<(script|link|img|iframe|source|audio|video)\b[^>]*\b(src|href)="([^"]*)"', html, re.I):
        if not m.group(3).startswith(("data:", "#")):
            problems.append(m.group(0)[:120])
    for m in re.finditer(r"@import\b[^;]*", html):
        problems.append(m.group(0)[:120])
    for m in re.finditer(r"url\(\s*['\"]?(?!data:|#)([^)'\"]+)", html):
        problems.append("url(" + m.group(1)[:100])
    for m in re.finditer(r"\b(fetch|XMLHttpRequest|importScripts|navigator\.sendBeacon)\s*\(", html):
        problems.append(m.group(0))
    return problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", help="MMDD (기본: 실행 날짜)")
    a = ap.parse_args()
    mmdd = a.date or datetime.date.today().strftime("%m%d")
    if not re.fullmatch(r"\d{4}", mmdd):
        raise SystemExit("--date는 MMDD 4자리")
    build(mmdd)


if __name__ == "__main__":
    sys.exit(main())
