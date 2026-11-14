#!/usr/bin/env python3
"""Insert the generated new aspect pairs into russian-data.ts,
right before the closing '];' of ASPECT_PAIRS."""

DATA = "/home/z/my-project/src/lib/russian-data.ts"
NEW = "/home/z/my-project/scripts/extracted/new-aspect-pairs.ts"

new_entries = open(NEW, encoding="utf-8").read()

src = open(DATA, encoding="utf-8").read()

# The ASPECT_PAIRS array ends with the уносить/унести entry followed by '];'.
# We insert the new entries between that last '},' and '];'.
anchor = (
    '    conjugationSv: { yo: "унесу", tu: "унесёшь", el: "унесёт", '
    'nosotros: "унесём", ellos: "унесут" },\n'
    "  },\n"
    "];"
)

if anchor not in src:
    print("ERROR: anchor not found — ASPECT_PAIRS closing pattern changed.")
    raise SystemExit(1)

count_before = src.count("  {")  # rough entry count
replacement = (
    '    conjugationSv: { yo: "унесу", tu: "унесёшь", el: "унесёт", '
    'nosotros: "унесём", ellos: "унесут" },\n'
    "  },\n"
    + new_entries
    + "];"
)
src = src.replace(anchor, replacement, 1)

open(DATA, "w", encoding="utf-8").write(src)
print("Inserted 35 new aspect pairs into ASPECT_PAIRS.")
print(f"File now: {len(src.splitlines())} lines")
