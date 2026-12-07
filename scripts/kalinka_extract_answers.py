#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Parse the A1-A2 answer key into item-level rows.

The answer key is laid out in three columns, but pypdf's linear text reads it
row by row, so answers stay in numeric order. This script turns every
``Exercise N:`` block into ``(chapter, exercise, itemNumber, answer)`` rows and
writes ``raw/a1a2.answers.jsonl`` plus a count report.

Usage:
    python scripts/kalinka_extract_answers.py
"""

from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path("extract/kalinka")
TEXT = ROOT / "raw" / "a1a2.answers.txt"
OUT = ROOT / "raw" / "a1a2.answers.jsonl"

CHAPTER_RE = re.compile(
    r"^(nominative|prepositional|accusative|dative|instrumental|genitive)\s+case\s*:\s*$",
    re.IGNORECASE,
)
REVISION_RE = re.compile(r"^revision\s+exercises\s*:\s*$", re.IGNORECASE)
EXERCISE_RE = re.compile(r"^exercise\s+(\d{1,3})\s*:\s*$", re.IGNORECASE)
ANSWER_START_RE = re.compile(r"^answers\s+to\s+the\s+exercises\s*$", re.IGNORECASE)
# Page furniture of the PDF: running heads, page numbers and the watermark /
# legal footer that the last answer of a page would otherwise absorb
# («ва́шего экономи́ста Click here for more info …»).
SKIP_RE = re.compile(
    r"^(russian cases\b|click here for more info\b|copyright\b|we are red kalinka\b"
    r"|we have students from\b|learn with us\b|visit us and find\b"
    r"|books, learning materials\b|www\.redkalinka\.com\b|all rights reserved\b"
    r"|distributed, or transmitted\b|photocopying, recording\b"
    r"|methods, without the prior\b|=+ pdf_page|\d{1,3}\s+\d{1,3}\s*$)",
    re.IGNORECASE,
)
MARKER_RE = re.compile(r"(?<!\d)(\d{1,3})\.\s*")


def parse_answers(text: str) -> list[tuple[int, str]]:
    markers = list(MARKER_RE.finditer(text))
    if not markers or markers[0].start() > 3:
        return []
    answers = []
    for index, marker in enumerate(markers):
        start = marker.end()
        end = markers[index + 1].start() if index + 1 < len(markers) else len(text)
        answer = text[start:end].strip(" ,;")
        answers.append((int(marker.group(1)), answer))
    return answers


def main() -> int:
    lines = TEXT.read_text(encoding="utf-8").splitlines()
    started = False
    chapter = None
    exercise = None
    buffer: list[str] = []
    blocks: list[dict] = []

    def flush() -> None:
        nonlocal buffer
        if chapter is None or exercise is None or not buffer:
            buffer = []
            return
        text = " ".join(part.strip() for part in buffer if part.strip())
        # Cut footnote tails such as " * the nouns ...".
        footnote = text.find(" * ")
        if footnote != -1:
            text = text[:footnote].strip()
        answers = parse_answers(text)
        blocks.append({
            "chapter": chapter,
            "exercise": exercise,
            "kind": "numbered" if answers else "model",
            "answers": answers,
            "model": None if answers else text,
            "text": text,
        })
        buffer = []

    for line in lines:
        stripped = line.strip()
        if not started:
            if ANSWER_START_RE.match(stripped):
                started = True
            continue
        if not stripped or SKIP_RE.match(stripped):
            continue
        chapter_match = CHAPTER_RE.match(stripped)
        if chapter_match:
            flush()
            chapter = chapter_match.group(1).lower()
            exercise = None
            continue
        if REVISION_RE.match(stripped):
            flush()
            chapter = "revision"
            exercise = None
            continue
        exercise_match = EXERCISE_RE.match(stripped)
        if exercise_match:
            flush()
            exercise = int(exercise_match.group(1))
            continue
        if chapter is not None and exercise is not None:
            buffer.append(stripped)
    flush()

    rows = []
    for block in blocks:
        if block["kind"] == "numbered":
            for number, answer in block["answers"]:
                rows.append({
                    "book": "A1-A2",
                    "chapter": block["chapter"],
                    "exercise": block["exercise"],
                    "itemNumber": number,
                    "answer": answer,
                    "kind": "numbered",
                })
        else:
            rows.append({
                "book": "A1-A2",
                "chapter": block["chapter"],
                "exercise": block["exercise"],
                "itemNumber": None,
                "answer": block["model"],
                "kind": "model",
            })

    with OUT.open("w", encoding="utf-8", newline="\n") as fh:
        for row in rows:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")

    counts = Counter(
        (row["chapter"], row["exercise"]) for row in rows if row["kind"] == "numbered"
    )
    model = [
        (row["chapter"], row["exercise"]) for row in rows if row["kind"] == "model"
    ]
    summary = {
        "blocks": len(blocks),
        "numberedRows": sum(1 for row in rows if row["kind"] == "numbered"),
        "modelBlocks": model,
        "counts": {f"{c}|ex{e}": n for (c, e), n in sorted(counts.items())},
    }
    (ROOT / "raw" / "a1a2.answers-summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps(summary, ensure_ascii=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
