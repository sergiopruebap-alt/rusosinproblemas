"""Extraccion general de texto de PDFs para Flashcard (borrador)."""
from __future__ import annotations
import argparse, os, re
from pathlib import Path
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "extract" / "flashcard_draft"

PREFIX = {"doroga1": "doroga1", "doroga2": "doroga2",
          "doroga3": "doroga3", "sputnik": "sputnik"}

def book_dirs():
    """Directorios que contienen CAP 001.pdf, clasificados."""
    res = []
    for d in os.listdir(ROOT):
        p = ROOT / d
        if not p.is_dir():
            continue
        try:
            files = os.listdir(p)
        except OSError:
            continue
        if "CAP 001.pdf" in files:
            res.append((d, p))
    return res

def find_folder(book):
    dirs = book_dirs()
    if book == "sputnik":
        for d, p in dirs:
            if "SPUTNIK" in d.upper():
                return p
        return None
    # doroga: sort non-sputnik dirs, index by number
    nonsp = [(d, p) for d, p in dirs if "SPUTNIK" not in d.upper()]
    nonsp.sort(key=lambda x: x[0])
    idx = {"doroga1": 0, "doroga2": 1, "doroga3": 2}[book]
    if idx < len(nonsp):
        return nonsp[idx][1]
    return None

def find_pdf(folder, n):
    target = f"CAP {n:03d}.pdf"
    if target in os.listdir(folder):
        return folder / target
    for f in os.listdir(folder):
        if f.lower().endswith(".pdf") and re.search(rf"CAP\s*0*{n}\b", f, re.I):
            return folder / f
    return None

def clean(text):
    text = text.replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True, choices=list(PREFIX))
    ap.add_argument("--chapters", type=int, nargs="+", required=True)
    args = ap.parse_args()
    folder = find_folder(args.book)
    if folder is None:
        print("ERROR: no se encontro carpeta para", args.book); return
    print("Carpeta:", folder.name)
    for n in args.chapters:
        pdf = find_pdf(folder, n)
        if pdf is None:
            print("No se encontro PDF para cap", n); continue
        print("Extrayendo", pdf.name)
        r = PdfReader(str(pdf))
        t = "\n".join(p.extract_text() or "" for p in r.pages)
        t = clean(t)
        out = OUT / f"{PREFIX[args.book]}-cap{n:03d}.txt"
        out.write_text(t, encoding="utf-8")
        print("  ->", out.name, "chars", len(t))

if __name__ == "__main__":
    main()