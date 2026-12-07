#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Map the parsed answer key to manifest sourceKeys.

Outputs:
    raw/a1a2.keymap.jsonl  one row per manifest item with its key answer
    conflicts.csv          items the PDF key does not answer (open conflicts)

No answer is invented. Missing answers stay as open conflicts until a reviewer
writes a canonical candidate with page evidence.

Usage:
    python scripts/kalinka_map_answers.py
"""

from __future__ import annotations

import csv
import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path("extract/kalinka")
MANIFEST = ROOT / "manifest.jsonl"
ANSWERS = ROOT / "raw" / "a1a2.answers.jsonl"
KEYMAP = ROOT / "raw" / "a1a2.keymap.jsonl"
CONFLICTS = ROOT / "conflicts.csv"
OVERRIDES = ROOT / "key-overrides.jsonl"

FIELDS = [
    "sourceKey",
    "keyFromPdf",
    "canonicalCandidate",
    "evidencePage",
    "reason",
    "reviewer",
    "resolution",
]


def read_jsonl(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.open(encoding="utf-8") if line.strip()]


def main() -> int:
    manifest = read_jsonl(MANIFEST)
    answers = read_jsonl(ANSWERS)

    numbered: dict[tuple[str, int, int], dict] = {}
    models: dict[tuple[str, int], dict] = {}
    for row in answers:
        if row["kind"] == "numbered":
            numbered[(row["chapter"], row["exercise"], row["itemNumber"])] = row
        else:
            models[(row["chapter"], row["exercise"])] = row

    keymap = []
    conflicts = []
    used = set()
    missing: dict[tuple[str, int], list[dict]] = defaultdict(list)
    open_keys: list[tuple[str, int]] = []

    overrides = read_jsonl(OVERRIDES)
    override_by_key = {row["sourceKey"]: row for row in overrides}

    for row in manifest:
        chapter = row["chapter"]
        exercise = row["exercise"]
        item = row["itemNumber"]
        match = numbered.get((chapter, exercise, item))
        override = override_by_key.get(row["sourceKey"])
        if match is not None:
            used.add((chapter, exercise, item))
            keymap.append({
                "sourceKey": row["sourceKey"],
                "chapter": chapter,
                "exercise": exercise,
                "itemNumber": item,
                "keyAnswer": match["answer"],
                "keyKind": "numbered",
            })
            continue
        if override is not None:
            keymap.append({
                "sourceKey": row["sourceKey"],
                "chapter": chapter,
                "exercise": exercise,
                "itemNumber": item,
                "keyAnswer": override["keyAnswer"],
                "keyKind": "override",
            })
            continue
        model = models.get((chapter, exercise))
        if model is not None:
            keymap.append({
                "sourceKey": row["sourceKey"],
                "chapter": chapter,
                "exercise": exercise,
                "itemNumber": item,
                "keyAnswer": model["answer"],
                "keyKind": "model",
            })
            continue
        missing[(chapter, exercise)].append(row)

    unused: dict[tuple[str, int], list[dict]] = defaultdict(list)
    for (chapter, exercise, item), match in sorted(numbered.items()):
        if (chapter, exercise, item) not in used:
            unused[(chapter, exercise)].append(
                {"itemNumber": item, "answer": match["answer"]}
            )

    # A key that numbers its last row one higher than the body (e.g. the body
    # ends at 12 and the key prints "13.") is a numbering typo, not a missing
    # answer. Remap only when the shift is exact and one-to-one.
    renumbered: set[tuple[str, int, int]] = set()
    for exercise_key, rows in missing.items():
        chapter, exercise = exercise_key
        spare = unused.get(exercise_key, [])
        if len(rows) != len(spare):
            continue
        if all(
            spare[i]["itemNumber"] == rows[i]["itemNumber"] + 1
            for i in range(len(rows))
        ):
            for row, answer in zip(rows, spare):
                renumbered.add((chapter, exercise, row["itemNumber"]))
                keymap.append({
                    "sourceKey": row["sourceKey"],
                    "chapter": chapter,
                    "exercise": exercise,
                    "itemNumber": row["itemNumber"],
                    "keyAnswer": answer["answer"],
                    "keyKind": "renumbered",
                })
                conflicts.append({
                    "sourceKey": row["sourceKey"],
                    "keyFromPdf": answer["answer"],
                    "canonicalCandidate": answer["answer"],
                    "evidencePage": row["page"],
                    "reason": (
                        f"answer key prints item {answer['itemNumber']} but the "
                        f"body has only {row['itemNumber']} items"
                    ),
                    "reviewer": "transcription",
                    "resolution": "remapped by body item numbering",
                })

    for exercise_key, rows in missing.items():
        chapter, exercise = exercise_key
        for row in rows:
            if (chapter, exercise, row["itemNumber"]) in renumbered:
                continue
            conflicts.append({
                "sourceKey": row["sourceKey"],
                "keyFromPdf": "",
                "canonicalCandidate": "",
                "evidencePage": row["page"],
                "reason": f"answer key has no entry for {chapter} ex{exercise} item {row['itemNumber']}",
                "reviewer": "",
                "resolution": "",
            })
            open_keys.append((chapter, exercise))

    # Any leftover answer row that still has no manifest item is a conflict.
    for exercise_key, spare in unused.items():
        chapter, exercise = exercise_key
        rows = missing.get(exercise_key, [])
        if len(rows) == len(spare) and all(
            spare[i]["itemNumber"] == rows[i]["itemNumber"] + 1
            for i in range(len(rows))
        ):
            continue
        for answer in spare:
            conflicts.append({
                "sourceKey": f"A1-A2|p?|ex{exercise}|i{answer['itemNumber']}",
                "keyFromPdf": answer["answer"],
                "canonicalCandidate": "",
                "evidencePage": "",
                "reason": f"answer key row without manifest item ({chapter} ex{exercise})",
                "reviewer": "",
                "resolution": "",
            })
            open_keys.append((chapter, exercise))

    keymap.sort(key=lambda r: (r["chapter"], r["exercise"], r["itemNumber"]))
    with KEYMAP.open("w", encoding="utf-8", newline="\n") as fh:
        for row in keymap:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")

    with CONFLICTS.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=FIELDS)
        writer.writeheader()
        for row in conflicts:
            writer.writerow(row)

    missing_by_exercise = Counter(open_keys)
    summary = {
        "manifestItems": len(manifest),
        "keyedItems": len(keymap),
        "renumberedItems": len(renumbered),
        "openConflicts": len(conflicts),
        "missingByExercise": {
            f"{c}|ex{e}": n for (c, e), n in sorted(missing_by_exercise.items())
        },
    }
    (ROOT / "raw" / "a1a2.keymap-summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps(summary, ensure_ascii=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
