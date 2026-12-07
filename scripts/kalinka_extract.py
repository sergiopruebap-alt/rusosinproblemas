#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extract Red Kalinka PDFs into column-aware, page-anchored item JSONL.

The PDFs place characters without text boxes and use a 2x2 grid per page.
pypdf's ``text`` mode interleaves columns, so items 11-20 land under the wrong
exercise. This extractor rebuilds lines from character coordinates, detects the
vertical bands (sub-columns), and assigns each item to its own band.

Usage:
    python scripts/kalinka_extract.py --book a1a2 --out extract/kalinka/raw
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

try:
    from pypdf import PdfReader
    from pdfminer.high_level import extract_pages
    import pdfminer.layout as L
except ImportError as exc:  # pragma: no cover
    print(f"ERROR: missing dependency: {exc}", file=sys.stderr)
    sys.exit(1)

BOOKS = {
    "a1a2": ("A1-A2", Path("Kalinka_Tablas teoricas_Exercises cases A1_A2.pdf")),
    "b1b2": ("B1-B2", Path("Kalinka_Tablas teoricas_Exercises cases B1_B2.pdf")),
}

CHAPTER_RE = re.compile(
    r"^(nominative|prepositional|accusative|dative|instrumental|genitive)\s+case\b",
    re.IGNORECASE,
)
ANSWERS_RE = re.compile(r"^answers\s+to\s+the\s+exercises\s*:?\s*$", re.IGNORECASE)
REVISION_RE = re.compile(r"^revision\s+exercises\s*:?\s*$", re.IGNORECASE)
EXERCISE_RE = re.compile(r"^exercise\s+(\d{1,3})\s*:\s*(.*)$", re.IGNORECASE)
ITEM_RE = re.compile(r"^(\d{1,3})[.)]\s*(.+)$")
PAGE_HEADER_RE = re.compile(r"^(russian cases\b|copyright\b)", re.IGNORECASE)
PAGE_NUMBER_RE = re.compile(r"^\d{1,3}(\s+\d{1,3})?$")
TOC_TAIL_RE = re.compile(r"\s+\d{1,3}$")


def normalise(text: str) -> str:
    # Chars are joined from x-coordinates and spaces are real space glyphs, so
    # the space after a stress mark (U+0301) is a word boundary: «иду́ на».
    # Removing it (needed for pypdf's text mode, which splits «го́ род») glues
    # words together here («иду́на», «Оначитает»).
    text = unicodedata.normalize("NFC", text)
    text = text.replace("\u00ad", "")
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()


def page_chars(page) -> list:
    stack = [page]
    chars = []
    while stack:
        obj = stack.pop()
        if isinstance(obj, L.LTChar):
            chars.append(obj)
        else:
            try:
                stack.extend(list(obj))
            except TypeError:
                pass
    return chars


def group_lines(chars, tol: float = 2.0) -> list[dict]:
    """Group characters into visual lines by vertical centre."""
    chars = sorted(chars, key=lambda c: (-(c.y0 + c.y1) / 2, c.x0))
    lines: list[dict] = []
    for char in chars:
        yc = (char.y0 + char.y1) / 2
        for line in lines:
            if abs(line["y"] - yc) <= tol:
                line["chars"].append(char)
                line["y"] = (line["y"] * (len(line["chars"]) - 1) + yc) / len(line["chars"])
                break
        else:
            lines.append({"y": yc, "chars": [char]})

    result = []
    for line in lines:
        line["chars"].sort(key=lambda c: (c.x0, c.x1))
        result.append(
            {
                "y": line["y"],
                "x0": min(c.x0 for c in line["chars"]),
                "x1": max(c.x1 for c in line["chars"]),
                "text": normalise("".join(c.get_text() for c in line["chars"])),
                "chars": line["chars"],
            }
        )
    result.sort(key=lambda l: -l["y"])
    return result


def starts_item_at(chars, index: int) -> bool:
    """True when ``chars[index]`` begins an item marker such as ``12.``."""
    if not chars[index].get_text().isdigit():
        return False
    end = index
    while end < len(chars) and chars[end].get_text().isdigit():
        end += 1
    if end - index > 3 or end >= len(chars):
        return False
    if chars[end].get_text() not in ".)":
        return False
    previous = chars[index - 1].get_text() if index > 0 else ""
    return previous in ". "


def split_segments(line, gap: float = 14.0, item_gap: float = 5.0) -> list[dict]:
    """Split a visual line at horizontal gaps wider than ``gap``.

    Sub-columns can sit closer than ``gap`` (page 13: 9.6 px), so a new item
    number after a narrower gap also starts a segment. Otherwise two exercises
    collapse into one row and item numbering breaks.
    """
    chars = line["chars"]
    groups = [[chars[0]]]
    for index, char in enumerate(chars[1:], 1):
        horizontal_gap = char.x0 - groups[-1][-1].x1
        if horizontal_gap > gap:
            groups.append([char])
        elif horizontal_gap > item_gap and starts_item_at(chars, index):
            groups.append([char])
        else:
            groups[-1].append(char)
    segments = []
    for group in groups:
        segments.append(
            {
                "y": line["y"],
                "x0": min(c.x0 for c in group),
                "x1": max(c.x1 for c in group),
                "text": normalise("".join(c.get_text() for c in group)),
            }
        )
    return segments


def cluster_bands(xs: list[float], spacing: float = 60.0) -> list[float]:
    """Cluster left edges into vertical text bands (sub-columns)."""
    if not xs:
        return []
    xs = sorted(xs)
    bands = [xs[0]]
    for x in xs[1:]:
        if x - bands[-1] > spacing:
            bands.append(x)
        else:
            bands[-1] = (bands[-1] + x) / 2
    return bands


def nearest_band(x: float, bands: list[float]) -> int:
    return min(range(len(bands)), key=lambda i: abs(bands[i] - x))


def is_page_furniture(text: str) -> bool:
    return bool(
        PAGE_HEADER_RE.match(text)
        or PAGE_NUMBER_RE.match(text)
        or not text
    )


def extract_book(key: str, root: Path, out: Path) -> dict:
    label, pdf_name = BOOKS[key]
    pdf_path = root / pdf_name
    reader = PdfReader(str(pdf_path))

    # Deduplicate mirrored pages before the slower coordinate pass.
    seen_hashes: set[str] = set()
    unique_pages: list[int] = []
    for index, page in enumerate(reader.pages):
        digest = hashlib.sha256((page.extract_text() or "").encode("utf-8")).hexdigest()
        if digest in seen_hashes:
            continue
        seen_hashes.add(digest)
        unique_pages.append(index)

    wanted = set(unique_pages)
    out.mkdir(parents=True, exist_ok=True)
    items_path = out / f"{key}.items.jsonl"
    exercises_path = out / f"{key}.exercises.jsonl"
    layout_path = out / f"{key}.layout.txt"

    chapter = None
    section = "body"
    total_items = 0
    total_segments = 0
    pages_with_items = 0
    exercise_blocks: dict[tuple[str, int], dict] = {}
    exercise_item_counts: Counter = Counter()

    with items_path.open("w", encoding="utf-8", newline="\n") as jf, \
            layout_path.open("w", encoding="utf-8", newline="\n") as lf:
        for page_index, page in enumerate(extract_pages(str(pdf_path))):
            if page_index not in wanted:
                continue

            lines = group_lines(page_chars(page))
            segments = []
            for line in lines:
                segments.extend(split_segments(line))
            segments = [s for s in segments if s["text"]]
            total_segments += len(segments)

            # Global headers: chapter / answers / revision change state.
            for segment in segments:
                text = segment["text"]
                if CHAPTER_RE.match(text) and not TOC_TAIL_RE.search(text):
                    chapter = CHAPTER_RE.match(text).group(1).lower()
                elif ANSWERS_RE.match(text) and page_index + 1 > 10:
                    section = "answers"
                    chapter = "answers"
                elif REVISION_RE.match(text):
                    chapter = "revision"
                    section = "answers" if section == "answers" else "body"
                lf.write(f"p{page_index + 1:03d} y{segment['y']:6.1f} "
                         f"x{segment['x0']:5.1f}-{segment['x1']:5.1f} {text}\n")

            item_segments = [s for s in segments if ITEM_RE.match(s["text"])]
            bands = cluster_bands([s["x0"] for s in item_segments])
            if not bands:
                continue

            page_width = max([float(page.bbox[2])] + [s["x1"] for s in segments])
            band_bounds = []
            for i, band_x in enumerate(bands):
                start = band_x - 20 if i > 0 else 0.0
                end = bands[i + 1] - 20 if i + 1 < len(bands) else page_width
                band_bounds.append((start, end))

            def in_band(segment, band_index):
                return band_bounds[band_index][0] <= segment["x0"] < band_bounds[band_index][1]

            def header_owns(segment, band_index):
                band_x = bands[band_index]
                return segment["x0"] - 10 <= band_x <= segment["x1"] + 10

            page_items = 0
            for band_index, band_x in enumerate(bands):
                # Segments owned by this band: items by nearest left edge;
                # headers/instructions that horizontally cover the band start.
                current_exercise = None
                current_instruction = ""
                current_item = None
                current_block = None
                band_items: list[dict] = []

                def flush_block():
                    nonlocal current_block
                    if current_block and current_block["lines"] and current_block["section"] == "body":
                        key = (current_block["chapter"], current_block["exercise"])
                        target = exercise_blocks.setdefault(key, {
                            "book": label,
                            "chapter": current_block["chapter"],
                            "section": current_block["section"],
                            "exercise": current_block["exercise"],
                            "instruction": current_block["instruction"],
                            "lines": [],
                            "pages": set(),
                        })
                        if not target["instruction"] and current_block["instruction"]:
                            target["instruction"] = current_block["instruction"]
                        for line in current_block["lines"]:
                            target["lines"].append(line)
                            target["pages"].add(line["page"])
                    current_block = None

                ordered = sorted(segments, key=lambda s: -s["y"])
                for segment in ordered:
                    text = segment["text"]
                    if is_page_furniture(text):
                        continue

                    header = EXERCISE_RE.match(text)
                    if header:
                        if not header_owns(segment, band_index):
                            continue
                        flush_block()
                        current_exercise = int(header.group(1))
                        current_instruction = header.group(2).strip()
                        current_item = None
                        current_block = {
                            "chapter": chapter,
                            "section": section,
                            "exercise": current_exercise,
                            "instruction": current_instruction,
                            "lines": [],
                        }
                        continue
                    if CHAPTER_RE.match(text) or ANSWERS_RE.match(text) or REVISION_RE.match(text):
                        # Chapter/section headers are page-level state and must
                        # not interrupt an exercise block that is laid out
                        # beside them (e.g. "Revision exercises" on page 77).
                        continue

                    item_match = ITEM_RE.match(text)
                    if item_match:
                        if nearest_band(segment["x0"], bands) != band_index:
                            continue
                        current_item = {
                            "book": label,
                            "pdfPage": page_index + 1,
                            "pageHash": hashlib.sha256(
                                (reader.pages[page_index].extract_text() or "").encode("utf-8")
                            ).hexdigest()[:16],
                            "band": band_index,
                            "chapter": chapter,
                            "section": section,
                            "exercise": current_exercise,
                            "itemNumber": int(item_match.group(1)),
                            "text": item_match.group(2).strip(),
                            "extraLines": [],
                            "instruction": current_instruction,
                        }
                        band_items.append(current_item)
                        if current_block is not None:
                            current_block["lines"].append({
                                "page": page_index + 1, "band": band_index,
                                "y": segment["y"], "x": segment["x0"], "text": text,
                            })
                        continue

                    # Continuation or instruction text belonging to this band.
                    if in_band(segment, band_index):
                        if current_item is not None:
                            current_item["extraLines"].append(text)
                        elif current_exercise is not None and not current_instruction:
                            current_instruction = text
                            for other in band_items:
                                if other["exercise"] == current_exercise:
                                    other["instruction"] = text
                        if current_block is not None:
                            current_block["lines"].append({
                                "page": page_index + 1, "band": band_index,
                                "y": segment["y"], "x": segment["x0"], "text": text,
                            })

                flush_block()

                for item in band_items:
                    if item["chapter"] is None:
                        continue
                    jf.write(json.dumps(item, ensure_ascii=False) + "\n")
                    total_items += 1
                    page_items += 1
                    if item["section"] == "body":
                        exercise_item_counts[(item["chapter"], item["exercise"])] += 1
            if page_items:
                pages_with_items += 1

    with exercises_path.open("w", encoding="utf-8", newline="\n") as ef:
        for key_pair, block in sorted(
            exercise_blocks.items(), key=lambda kv: (kv[0][0], kv[0][1])
        ):
            if block["section"] == "answers" or block["chapter"] is None:
                continue
            deduped = {}
            for line in block["lines"]:
                deduped[(line["page"], line["x"], round(line["y"], 1), line["text"])] = line
            ordered = sorted(
                deduped.values(), key=lambda l: (l["page"], l["band"], -l["y"], l["x"])
            )
            row = {
                "book": label,
                "chapter": block["chapter"],
                "exercise": block["exercise"],
                "instruction": block["instruction"],
                "pages": sorted(block["pages"]),
                "numberedItems": exercise_item_counts.get(key_pair, 0),
                "lines": [line["text"] for line in ordered],
            }
            ef.write(json.dumps(row, ensure_ascii=False) + "\n")

    summary = {
        "book": label,
        "uniquePdfPages": len(unique_pages),
        "segments": total_segments,
        "items": total_items,
        "pagesWithItems": pages_with_items,
        "exercises": sum(
            1 for b in exercise_blocks.values()
            if b["section"] == "body" and b["chapter"] is not None
        ),
    }
    (out / f"{key}.summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path.cwd())
    parser.add_argument("--book", choices=["a1a2", "b1b2", "all"], default="a1a2")
    parser.add_argument("--out", type=Path, default=Path("extract/kalinka/raw"))
    args = parser.parse_args()

    keys = list(BOOKS) if args.book == "all" else [args.book]
    for key in keys:
        print(json.dumps(extract_book(key, args.root, args.out), ensure_ascii=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
