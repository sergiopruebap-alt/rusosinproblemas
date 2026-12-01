"""Inventario de tokens rusos de los capítulos piloto.

Genera extract/flashcard_draft/inventory-cap001-003.json con cada token,
su frecuencia y las líneas donde aparece. Los fragmentos fonéticos
(sílabas sueltas, transcripciones entre corchetes, encabezados del PDF)
se registran por separado en `excluded` para que la cobertura sea auditable.
"""

from __future__ import annotations

import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "extract" / "flashcard_draft"
OUT = SRC / "inventory-cap001-003.json"

TOKEN = re.compile(r"[А-Яа-яЁё]+")
DROP_LINES = (
    "Электронный аналог",
    "УРОК",
    "У Р О К",
    "Русский алфавит",
    "Гласные звуки",
    "Согласные звуки",
    "Фонетическая зарядка",
    "Ф онетическая заряд ка",
)
INSTRUCTION_WORDS = {"слушайте", "повторяйте", "читайте", "пишите"}


def main():
    tokens: dict[str, dict] = {}
    excluded: dict[str, dict] = {}

    for chapter in (1, 2, 3):
        path = SRC / f"doroga1-cap{chapter:03d}.txt"
        for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            raw = line.strip()
            without_brackets = re.sub(r"\[[^\]]*\]", " ", raw)
            is_drill = raw.count("-") >= 2 or bool(re.search(r"[A-Za-z0-9]", raw))
            is_header = any(marker in raw for marker in DROP_LINES)
            for match in TOKEN.finditer(without_brackets):
                token = match.group(0)
                lower = token.lower().replace("ё", "е")
                if len(token) == 1:
                    bucket = excluded
                    key = token
                    reason = "letra suelta"
                elif is_drill or is_header:
                    bucket = excluded
                    key = lower
                    reason = "fragmente fonético / encabezado"
                elif lower in INSTRUCTION_WORDS and not raw.startswith("—"):
                    bucket = excluded
                    key = lower
                    reason = "instrucción de ejercicio (se documenta, no se descarta)"
                else:
                    bucket = tokens
                    key = token
                    reason = "léxico"
                entry = bucket.setdefault(
                    key,
                    {"ru": key, "count": 0, "chapters": [], "lines": [], "reason": reason},
                )
                entry["count"] += 1
                if chapter not in entry["chapters"]:
                    entry["chapters"].append(chapter)
                entry["lines"].append(f"cap{chapter:03d}:{line_no}")
                if len(entry["lines"]) > 8:
                    entry["lines"] = entry["lines"][:8]

    payload = {
        "included": [tokens[key] for key in sorted(tokens, key=str.lower)],
        "excluded": [excluded[key] for key in sorted(excluded, key=str.lower)],
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"incluidos: {len(payload['included'])}")
    print(f"excluidos: {len(payload['excluded'])}")
    print(f"escrito {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
