"""Extrae texto por capítulo para el módulo Flashcard (borrador).

Uso:
  python scripts/extract-flashcard-draft.py --preview
  python scripts/extract-flashcard-draft.py --write
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "extract" / "flashcard_draft"
DOROGA1 = ROOT / "ДОРОГА РОСИИЮ 1"
VERBS_SOURCE = ROOT / "extract" / "glagoly-1000-az" / "text.txt"


def chapter_pdfs():
    for number in (1, 2, 3):
        yield number, DOROGA1 / f"CAP {number:03d}.pdf"


def clean(text: str) -> str:
    text = text.replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def parse_verbs():
    """Solo la columna rusa: la traducción azerí también está numerada."""
    text = VERBS_SOURCE.read_text(encoding="utf-8")
    entries: dict[int, str] = {}
    for line in text.splitlines():
        m = re.match(r"^\s*(\d+)\s+([^\s]+)\s*$", line)
        if not m:
            continue
        rank, word = int(m.group(1)), m.group(2).strip()
        if not re.match(r"^[А-Яа-яЁё]+$", word):
            continue
        if 1 <= rank <= 1000 and rank not in entries:
            entries[rank] = word
    return [{"rank": rank, "ru": entries[rank]} for rank in sorted(entries) if rank in entries]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    if not args.preview and not args.write:
        parser.error("usa --preview o --write")

    payload = []
    for number, pdf in chapter_pdfs():
        reader = PdfReader(str(pdf))
        text = clean("\n".join(page.extract_text() or "" for page in reader.pages))
        payload.append({"chapter": number, "pages": len(reader.pages), "chars": len(text), "text": text})
        print(f"CAP {number:03d}: {len(reader.pages)} páginas, {len(text)} caracteres")

    verbs = parse_verbs()
    print(f"Verbos 1–1000: {len(verbs)} entradas")

    if args.preview:
        for item in payload:
            print(f"\n===== CAP {item['chapter']:03d} =====")
            print(item["text"][:1800])
        print("\n===== VERBOS 1–20 =====")
        print(json.dumps(verbs[:20], ensure_ascii=False, indent=2))

    if args.write:
        OUT.mkdir(parents=True, exist_ok=True)
        for item in payload:
            path = OUT / f"doroga1-cap{item['chapter']:03d}.txt"
            path.write_text(item["text"] + "\n", encoding="utf-8")
            print(f"escrito {path.relative_to(ROOT)}")
        (OUT / "verbs-1000.json").write_text(
            json.dumps(verbs, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print(f"escrito {(OUT / 'verbs-1000.json').relative_to(ROOT)}")


if __name__ == "__main__":
    main()
