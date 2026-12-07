#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dump a readable work file for one chapter: exercises + answer key."""

from __future__ import annotations

import argparse
import json
from collections import defaultdict
from pathlib import Path

ROOT = Path("extract/kalinka")
RAW = ROOT / "raw"


def read_jsonl(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.open(encoding="utf-8") if line.strip()]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chapter", required=True)
    parser.add_argument("--book", default="a1a2")
    args = parser.parse_args()

    exercises = [
        e for e in read_jsonl(RAW / f"{args.book}.exercises.jsonl")
        if e["chapter"] == args.chapter
    ]
    items = read_jsonl(RAW / f"{args.book}.items.jsonl")

    work = ROOT / "work"
    work.mkdir(parents=True, exist_ok=True)
    ex_path = work / f"{args.chapter}_exercises.txt"
    ans_path = work / f"{args.chapter}_answers.txt"

    with ex_path.open("w", encoding="utf-8", newline="\n") as fh:
        for exercise in sorted(exercises, key=lambda e: e["exercise"]):
            fh.write(f"\n===== Exercise {exercise['exercise']} "
                     f"(pages {exercise['pages']}, items {exercise['numberedItems']}) =====\n")
            fh.write(f"INSTRUCTION: {exercise['instruction']}\n")
            for line in exercise["lines"]:
                fh.write(line + "\n")

    answers = [
        item for item in items
        if item["section"] == "answers"
        and item["chapter"] == args.chapter
        and item["exercise"] is not None
    ]
    grouped: dict[int, list[dict]] = defaultdict(list)
    for item in answers:
        grouped[item["exercise"]].append(item)

    with ans_path.open("w", encoding="utf-8", newline="\n") as fh:
        for exercise in sorted(grouped):
            fh.write(f"\n===== Answers Exercise {exercise} =====\n")
            for item in sorted(grouped[exercise], key=lambda i: (i["pdfPage"], i["itemNumber"])):
                extra = " | ".join(item.get("extraLines", []))
                fh.write(f"{item['itemNumber']:>2}. {item['text']}")
                if extra:
                    fh.write(f"  {{{extra}}}")
                fh.write("\n")

    print(f"wrote {ex_path} and {ans_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
