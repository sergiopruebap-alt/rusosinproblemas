import sys
from collections import defaultdict
from pdfminer.high_level import extract_pages
import pdfminer.layout as L

pdf = r"Kalinka_Tablas teoricas_Exercises cases A1_A2.pdf"


def page_chars(page):
    stack = [page]
    out = []
    while stack:
        o = stack.pop()
        if isinstance(o, L.LTChar):
            out.append(o)
        else:
            try:
                stack.extend(list(o))
            except TypeError:
                pass
    return out


def group_lines(chars, tol=2.0):
    chars = sorted(chars, key=lambda c: (-(c.y0 + c.y1) / 2, c.x0))
    lines = []
    for c in chars:
        yc = (c.y0 + c.y1) / 2
        placed = False
        for line in lines:
            if abs(line["y"] - yc) <= tol:
                line["chars"].append(c)
                line["y"] = (line["y"] * (len(line["chars"]) - 1) + yc) / len(line["chars"])
                placed = True
                break
        if not placed:
            lines.append({"y": yc, "chars": [c]})
    for line in lines:
        line["chars"].sort(key=lambda c: c.x0)
        line["x0"] = min(c.x0 for c in line["chars"])
        line["x1"] = max(c.x1 for c in line["chars"])
        line["text"] = "".join(c.get_text() for c in line["chars"])
    lines.sort(key=lambda l: -l["y"])
    return lines


def split_segments(line, gap=12.0):
    segs = []
    cur = [line["chars"][0]]
    for c in line["chars"][1:]:
        if c.x0 - cur[-1].x1 > gap:
            segs.append(cur)
            cur = [c]
        else:
            cur.append(c)
    segs.append(cur)
    out = []
    for seg in segs:
        out.append({
            "x0": min(c.x0 for c in seg),
            "x1": max(c.x1 for c in seg),
            "text": "".join(c.get_text() for c in seg),
        })
    return out


if __name__ == "__main__":
    pageno = int(sys.argv[1]) - 1
    page = next(iter(extract_pages(pdf, page_numbers=[pageno])))
    lines = group_lines(page_chars(page))
    for line in lines:
        segs = split_segments(line)
        if len(segs) > 1:
            desc = " || ".join(f"[{int(s['x0'])}-{int(s['x1'])}] {s['text']}" for s in segs)
        else:
            desc = f"[{int(segs[0]['x0'])}-{int(segs[0]['x1'])}] {segs[0]['text']}"
        print(f"{line['y']:7.1f} {desc}")
