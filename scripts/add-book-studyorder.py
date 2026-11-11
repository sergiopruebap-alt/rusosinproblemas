#!/usr/bin/env python3
"""
Add `book` and `studyOrder` fields to each GrammarSection in russian-data.ts.
For each section, find the line `icon: "X",` and insert two new lines after it:
    book: "...",
    studyOrder: N,
"""
import re
from pathlib import Path

FILE = Path("/home/z/my-project/src/lib/russian-data.ts")

# Mapping: section id -> (book, studyOrder)
# Ordered by the actual progression in the Дорога в Россию books.
MAPPING = {
    # Дорога в Россию 1 (Элементарный уровень) — order in the book
    "pronoun-system":       ("Дорога в Россию 1", 1),
    "verb-conjugation":     ("Дорога в Россию 1", 2),
    "verb-tenses":          ("Дорога в Россию 1", 3),
    "imperative-mood":      ("Дорога в Россию 1", 4),
    "reflexive-verbs":      ("Дорога в Россию 1", 5),
    "short-adjectives":     ("Дорога в Россию 1", 6),
    "numerals-system":      ("Дорога в Россию 1", 7),
    "basic-conjunctions":   ("Дорога в Россию 1", 8),
    "negation":             ("Дорога в Россию 1", 9),
    # Дорога в Россию 2 (Базовый уровень) — order in the book
    "aspect-formation":     ("Дорога в Россию 2", 10),
    "verbs-motion":         ("Дорога в Россию 2", 11),
    "complex-sentences":    ("Дорога в Россию 2", 12),
    "numbers-time":         ("Дорога в Россию 2", 13),
    "possessive-svoy":      ("Дорога в Россию 2", 14),
    "participles":          ("Дорога в Россию 2", 15),
    "gerunds":              ("Дорога в Россию 2", 16),
    "conditional-mood":     ("Дорога в Россию 2", 17),
    "word-formation":       ("Дорога в Россию 2", 18),
    "compound-conjunctions":("Дорога в Россию 2", 19),
    "reported-speech":      ("Дорога в Россию 2", 20),
}

src = FILE.read_text(encoding="utf-8")
lines = src.split("\n")

# Find the index range of the GRAMMAR_SECTIONS array
start_idx = None
end_idx = None
for i, line in enumerate(lines):
    if "export const GRAMMAR_SECTIONS: GrammarSection[] = [" in line:
        start_idx = i
    elif start_idx is not None and line.strip() == "];" and i > start_idx:
        end_idx = i
        break

if start_idx is None or end_idx is None:
    print("ERROR: could not locate GRAMMAR_SECTIONS array bounds")
    raise SystemExit(1)

print(f"GRAMMAR_SECTIONS spans lines {start_idx+1}..{end_idx+1}")

# Within the array, find each section block (delimited by `{ id: "xxx",` ... `},`)
# We'll track current section id and insert book+studyOrder after the `icon:` line.
section_pattern = re.compile(r'^\s*id:\s*"([^"]+)"\s*,?\s*$')
icon_pattern = re.compile(r'^\s*icon:\s*"([^"]+)"\s*,?\s*$')

current_id = None
insertions = []  # list of (line_index_to_insert_after, book, study_order)

for i in range(start_idx, end_idx):
    line = lines[i]
    m_id = section_pattern.match(line)
    if m_id:
        current_id = m_id.group(1)
        continue
    m_icon = icon_pattern.match(line)
    if m_icon and current_id is not None:
        if current_id not in MAPPING:
            print(f"WARNING: section '{current_id}' not in mapping — skipping")
            current_id = None
            continue
        book, order = MAPPING[current_id]
        insertions.append((i, book, order, current_id))
        current_id = None  # consume

print(f"Found {len(insertions)} icon lines to extend")

# Apply insertions in reverse order so indices remain valid
for line_idx, book, order, sid in reversed(insertions):
    # Insert two lines AFTER line_idx (so before line_idx+1)
    # Use the same indentation as the icon line
    icon_line = lines[line_idx]
    indent_match = re.match(r'^(\s*)', icon_line)
    indent = indent_match.group(1) if indent_match else "    "
    book_line = f'{indent}book: "{book}",'
    order_line = f"{indent}studyOrder: {order},"
    lines.insert(line_idx + 1, book_line)
    lines.insert(line_idx + 2, order_line)
    print(f"  + inserted book={book!r}, studyOrder={order} for section '{sid}' at line {line_idx+1}")

# Write back
new_src = "\n".join(lines)
FILE.write_text(new_src, encoding="utf-8")
print(f"\nDONE: wrote {len(new_src)} bytes to {FILE}")
