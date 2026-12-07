#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the independent Red Kalinka item manifest.

The manifest is evidence, not content. It is generated only from
``extract/kalinka/raw/`` and the PDFs, never from ``src/data/kalinka``.

Usage:
    python scripts/kalinka_build_manifest.py --book a1a2
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from collections import Counter
from pathlib import Path

BOOKS = {
    "a1a2": ("A1-A2", Path("Kalinka_Tablas teoricas_Exercises cases A1_A2.pdf")),
    "b1b2": ("B1-B2", Path("Kalinka_Tablas teoricas_Exercises cases B1_B2.pdf")),
}
ALL_CASES = [
    "nominative",
    "prepositional",
    "accusative",
    "dative",
    "instrumental",
    "genitive",
]

CORRECT_ERROR = ("find one mistake", "find the mistake", "correct the mistake", "find mistakes")
SORT = ("correct column", "classify", "group the words")
OPEN = (
    "make questions",
    "compose sentences",
    "write combinations",
    "finish the sentences and ask questions",
    "answer the questions",
)
CHOICE = (
    "underline the correct",
    "underline the correct option",
    "underline the correct word",
    "choose the right",
    "choosing the right",
    "choose the correct",
)


def classify(instruction: str) -> tuple[str, str]:
    text = instruction.lower()
    if any(n in text for n in CORRECT_ERROR):
        return "correct_error", "instruction"
    if any(n in text for n in SORT):
        return "sort", "instruction"
    if any(n in text for n in OPEN):
        return "open", "instruction"
    if any(n in text for n in CHOICE):
        return "choice", "instruction"
    return "fill", "instruction"


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read_jsonl(path: Path) -> list[dict]:
    if not path.exists():
        raise FileNotFoundError(f"Missing input: {path}")
    return [json.loads(line) for line in path.open(encoding="utf-8") if line.strip()]


def build_book(key: str, raw_dir: Path, out_dir: Path) -> dict:
    label, pdf_name = BOOKS[key]
    root = Path.cwd()
    items = read_jsonl(raw_dir / f"{key}.items.jsonl")
    exercises = read_jsonl(raw_dir / f"{key}.exercises.jsonl")

    body_items = [
        item for item in items
        if item["section"] == "body" and item["exercise"] is not None
    ]
    exercise_by_key = {(e["chapter"], e["exercise"]): e for e in exercises}

    manifest: list[dict] = []
    unresolved: list[dict] = []
    seen: set[str] = set()

    for item in body_items:
        exercise_key = (item["chapter"], item["exercise"])
        exercise = exercise_by_key.get(exercise_key)
        if exercise is None:
            unresolved.append({
                **item,
                "unresolvedReason": "exercise block missing",
            })
            continue
        task_type, task_source = classify(exercise["instruction"])
        text = "\n".join([item["text"], *item.get("extraLines", [])])
        source_key = f"{label}|p{item['pdfPage']}|ex{item['exercise']}|i{item['itemNumber']}"
        if source_key in seen:
            unresolved.append({
                **item,
                "sourceKey": source_key,
                "unresolvedReason": "duplicate sourceKey",
            })
            continue
        seen.add(source_key)
        manifest.append({
            "sourceKey": source_key,
            "book": label,
            "chapter": item["chapter"],
            "page": item["pdfPage"],
            "exercise": item["exercise"],
            "itemNumber": item["itemNumber"],
            "rawHash": sha256_text(text)[:16],
            "caseIds": ALL_CASES if item["chapter"] == "revision" else [item["chapter"]],
            "taskType": task_type,
            "taskSource": task_source,
            "instruction": exercise["instruction"],
            "sourceKind": "numbered",
        })

    # Exercises with no numbered items are still expected tasks (sort/open).
    numbered_keys = {
        (item["chapter"], item["exercise"])
        for item in body_items
    }
    for exercise in exercises:
        key_pair = (exercise["chapter"], exercise["exercise"])
        if key_pair in numbered_keys:
            continue
        task_type, task_source = classify(exercise["instruction"])
        text = "\n".join(exercise["lines"])
        page = exercise["pages"][0] if exercise["pages"] else 0
        source_key = f"{label}|p{page}|ex{exercise['exercise']}|i1"
        if source_key in seen:
            unresolved.append({
                **exercise,
                "sourceKey": source_key,
                "unresolvedReason": "duplicate sourceKey",
            })
            continue
        seen.add(source_key)
        manifest.append({
            "sourceKey": source_key,
            "book": label,
            "chapter": exercise["chapter"],
            "page": page,
            "exercise": exercise["exercise"],
            "itemNumber": 1,
            "rawHash": sha256_text(text)[:16],
            "caseIds": ALL_CASES if exercise["chapter"] == "revision" else [exercise["chapter"]],
            "taskType": task_type,
            "taskSource": task_source,
            "instruction": exercise["instruction"],
            "sourceKind": "exercise",
        })

    manifest.sort(key=lambda r: (r["book"], r["chapter"], r["exercise"], r["itemNumber"]))
    by_chapter = Counter(row["chapter"] for row in manifest)
    by_task = Counter(row["taskType"] for row in manifest)
    expected_by_exercise = Counter(
        f"{row['book']}|{row['chapter']}|ex{row['exercise']}" for row in manifest
    )

    out_dir.mkdir(parents=True, exist_ok=True)

    summary = {
        "book": label,
        "expectedItems": len(manifest),
        "numberedItems": sum(1 for row in manifest if row["sourceKind"] == "numbered"),
        "exerciseTasks": sum(1 for row in manifest if row["sourceKind"] == "exercise"),
        "exercises": len(exercises),
        "unresolved": len(unresolved),
        "byChapter": dict(sorted(by_chapter.items())),
        "byTaskType": dict(sorted(by_task.items())),
        "expectedByExercise": dict(sorted(expected_by_exercise.items())),
    }
    (out_dir / f"manifest-summary-{key}.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    hashes = {
        "books": {
            label: {
                "pdf": sha256_file(root / pdf_name),
                "items": sha256_file(raw_dir / f"{key}.items.jsonl"),
                "exercises": sha256_file(raw_dir / f"{key}.exercises.jsonl"),
            }
        },
        "files": {
            pdf_name.as_posix(): sha256_file(root / pdf_name),
            _rel(root, raw_dir / f"{key}.items.jsonl"): sha256_file(raw_dir / f"{key}.items.jsonl"),
            _rel(root, raw_dir / f"{key}.exercises.jsonl"): sha256_file(raw_dir / f"{key}.exercises.jsonl"),
        },
    }
    return summary, manifest, hashes


def _rel(root: Path, path: Path) -> str:
    try:
        return path.resolve().relative_to(root.resolve()).as_posix()
    except ValueError:
        return path.as_posix()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--book", choices=["a1a2", "b1b2", "all"], default="a1a2")
    parser.add_argument("--raw", type=Path, default=Path("extract/kalinka/raw"))
    parser.add_argument("--out", type=Path, default=Path("extract/kalinka"))
    args = parser.parse_args()

    keys = list(BOOKS) if args.book == "all" else [args.book]
    results = [build_book(key, args.raw, args.out) for key in keys]
    summaries = [summary for summary, _, _ in results]

    combined_manifest = sorted(
        (row for _, manifest, _ in results for row in manifest),
        key=lambda r: (r["book"], r["chapter"], r["exercise"], r["itemNumber"]),
    )
    out_dir = args.out
    out_dir.mkdir(parents=True, exist_ok=True)
    manifest_path = out_dir / "manifest.jsonl"
    with manifest_path.open("w", encoding="utf-8", newline="\n") as fh:
        for row in combined_manifest:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")

    merged_books = {}
    merged_files = {}
    for _, _, hashes in results:
        merged_books.update(hashes["books"])
        merged_files.update(hashes["files"])
    merged_files[_rel(Path.cwd(), manifest_path)] = sha256_file(manifest_path)
    (out_dir / "source-hashes.json").write_text(
        json.dumps({"books": merged_books, "files": merged_files}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(json.dumps(summaries, ensure_ascii=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
