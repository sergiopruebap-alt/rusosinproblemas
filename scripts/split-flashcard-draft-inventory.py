""" reparte cada token al capítulo más bajo donde aparece (sin duplicados)."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "extract" / "flashcard_draft"
data = json.loads((SRC / "inventory-cap001-003.json").read_text(encoding="utf-8"))

slices = {1: [], 2: [], 3: []}
for entry in data["included"]:
    chapter = min(entry["chapters"])
    slices[chapter].append(entry)

for chapter, entries in slices.items():
    path = SRC / f"inventory-cap{chapter:03d}.json"
    path.write_text(json.dumps(entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"cap{chapter:03d}: {len(entries)} tokens -> {path.name}")
