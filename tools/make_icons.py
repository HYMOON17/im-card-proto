"""피그마 아이콘 SVG(assets/figma/icons/*.svg) → ui/icons.js (window.ICONS)

    python tools/make_icons.py

- 화면은 file://에서도 열려야 해서 SVG를 fetch하지 않고 전역 스크립트로 넣는다(CLAUDE.md 3장).
- width·height·xmlns를 빼고 aria-hidden을 붙인다. 경로·선 두께·색(currentColor)은 그대로.
- ui/icons.js는 이 스크립트의 출력이다. 손으로 고치지 않는다. 표준 라이브러리만 쓴다.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "figma", "icons")
OUT = os.path.join(ROOT, "ui", "icons.js")


def clean(svg):
    svg = svg.strip()
    svg = re.sub(r'\s(width|height|xmlns)="[^"]*"', "", svg, count=3)
    svg = svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ', 1)
    return svg


def main():
    icons = {}
    for name in sorted(os.listdir(SRC)):
        if name.endswith(".svg"):
            with open(os.path.join(SRC, name), encoding="utf-8") as f:
                icons[name[:-4]] = clean(f.read())
    data = {"schema_version": "1.0", "source": "assets/figma/icons (피그마 1 Theme › Icon 8:2)", "icons": icons}
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("window.ICONS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    print("완료: ui/icons.js (%d개)" % len(icons))


if __name__ == "__main__":
    main()
