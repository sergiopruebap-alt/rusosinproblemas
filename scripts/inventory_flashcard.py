"""Inventario general de tokens rusos para Flashcard (borrador)."""
from __future__ import annotations
import json, re, os
from collections import defaultdict, Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "extract" / "flashcard_draft"

TOKEN = re.compile(r"[А-Яа-яЁё]+")
DRILL_HINTS = re.compile(r"[A-Za-z0-9]")

def is_drill_line(line):
    return line.count("-") >= 2 or bool(DRILL_HINTS.search(line))

def inventory(files, out_name):
    tokens = defaultdict(lambda: {"count": 0, "lines": [], "forms": set()})
    excluded = Counter()
    for path in files:
        chapter = path.stem
        for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            raw = line.strip()
            if not raw:
                continue
            drill = is_drill_line(raw)
            for m in TOKEN.finditer(raw):
                tok = m.group(0)
                low = tok.lower()
                if len(tok) == 1:
                    excluded[low] += 1
                    continue
                if drill:
                    excluded[low] += 1
                    continue
                entry = tokens[low]
                entry["count"] += 1
                if len(entry["lines"]) < 8:
                    entry["lines"].append(f"{chapter}:{line_no}")
                entry["forms"].add(tok)
    # build output
    included = []
    for word, info in sorted(tokens.items()):
        included.append({
            "ru": word,
            "count": info["count"],
            "forms": sorted(info["forms"]),
            "lines": info["lines"],
        })
    out = {
        "included": included,
        "excluded_summary": dict(excluded.most_common(40)),
        "total_included": len(included),
        "total_excluded_tokens": sum(excluded.values()),
    }
    (SRC / out_name).write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(out_name, "-> included", len(included), "excluded tokens", sum(excluded.values()))

def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--prefix", required=True, help="prefijo de archivos, ej. doroga2 o sputnik")
    ap.add_argument("--chapters", type=int, nargs="+", required=True)
    args = ap.parse_args()
    files = []
    for n in args.chapters:
        p = SRC / f"{args.prefix}-cap{n:03d}.txt"
        if p.exists():
            files.append(p)
        else:
            print("Falta", p)
    if not files:
        return
    out_name = f"inventory-{args.prefix}-cap{'-'.join(str(n) for n in args.chapters)}.json"
    inventory(files, out_name)

if __name__ == "__main__":
    main()