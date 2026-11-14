#!/usr/bin/env python3
"""Extract and clean the 1000 Russian verbs from the Глаголы OCR dump.

The PDF is a Russian↔Azerbaijani verb dictionary, frequency-ordered.
We want only the Russian infinitives (the Azerbaijani translations use
characters like ə ü ö ı ğ ş that never appear in Russian).

Strategy:
  1. Normalize Latin homoglyphs → Cyrillic (the OCR mixed them).
  2. Keep only tokens ending in a Russian infinitive suffix
     (-ть -ти -чь -сть -сти -ться -тись -чься -стись).
  3. Reject any line containing Azerbaijani/Turkish-only chars.
  4. Track the frequency number (1..1000) when we can parse it.
  5. Dedupe, keeping the first (lowest) frequency rank.
"""
import re
import json
from pathlib import Path

RAW = Path("/home/z/my-project/scripts/extracted/glagoly-raw.txt")
OUT_DIR = Path("/home/z/my-project/scripts/extracted")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# --- OCR normalization: Latin homoglyphs that should be Cyrillic ---
# Only applied to letters that are visually identical (homoglyphs).
# We do NOT touch genuinely-Latin letters that carry meaning (none here
# since the text is Russian).
HOMOGLYPHS = {
    'a': 'а', 'e': 'е', 'o': 'о', 'p': 'р', 'c': 'с', 'y': 'у',
    'x': 'х', 'H': 'Н', 'B': 'В', 'A': 'А', 'E': 'Е', 'O': 'О',
    'P': 'Р', 'C': 'С', 'X': 'Х', 'M': 'М', 'T': 'Т', 'K': 'К',
    'i': 'и', 'I': 'И',
}

# Azerbaijani / Turkish characters that NEVER appear in Russian.
# If a line contains any of these, it's Azerbaijani — reject.
AZ_CHARS = set('əüöıİğşçŞÇĞƏÜÖ')


def normalize(line: str) -> str:
    """Convert Latin homoglyphs to Cyrillic, preserve real Cyrillic."""
    out = []
    for ch in line:
        out.append(HOMOGLYPHS.get(ch, ch))
    return ''.join(out)


def clean_token(s: str) -> str:
    """Strip digits, stray OCR marks, whitespace; normalize."""
    s = normalize(s)
    # Remove leading/trailing digits and common OCR noise chars
    s = re.sub(r'^[\d\sоиdтm\-—.]+', '', s)
    s = re.sub(r'[\d\s\-—.]+$', '', s)
    return s.strip()


# Russian infinitive endings (longest first for matching)
RU_ENDINGS = ('ться', 'тись', 'чься', 'стись', 'сть', 'сти', 'ть', 'ти', 'чь')

# Verbs we definitely know are valid Russian infinitives even if short
VERBS = {}  # verb -> freq rank (lowest seen)
current_rank = None

with RAW.open(encoding='utf-8', errors='replace') as f:
    for raw_line in f:
        line = raw_line.strip()
        if not line:
            continue

        # Try to parse a leading frequency number (e.g. "3", "д4"=24, "1з"=13)
        # OCR turns digits into look-alikes: 0→о, 1→1, 2→д, 3→з, 4→4, 5→б,
        # 6→б, 7→т, 8→8, 9→д.  We look for pure-digit-ish tokens.
        digit_like = re.sub(r'[оOdзбтm\s]', '', line)
        if digit_like.isdigit():
            try:
                rank = int(digit_like)
                if 1 <= rank <= 1000:
                    current_rank = rank
            except ValueError:
                pass
            continue

        # Skip lines that are clearly Azerbaijani
        if any(ch in AZ_CHARS for ch in line):
            continue

        # Normalize and try to extract a clean verb token
        # A line may contain "3 сказать" or "сказать" or "д4 говорить"
        # Split on whitespace, try each piece.
        for piece in line.split():
            tok = clean_token(piece)
            if not tok or len(tok) < 3:
                continue
            # Must end in a Russian infinitive suffix
            if not tok.endswith(RU_ENDINGS):
                continue
            # Reject if still contains Latin or digits
            if re.search(r'[a-zA-Z0-9]', tok):
                continue
            # Reject Azerbaijani chars (double-check after normalize)
            if any(ch in AZ_CHARS for ch in tok):
                continue
            # Looks like a valid Russian infinitive
            if tok not in VERBS:
                VERBS[tok] = current_rank
            # keep lowest rank


# Sort by frequency rank (None → 1001 so unmapped go last)
ranked = sorted(VERBS.items(), key=lambda kv: (kv[1] if kv[1] else 1001, kv[0]))

print(f"Extracted {len(ranked)} unique Russian verb infinitives")
print(f"With frequency rank: {sum(1 for _, r in ranked if r)}")
print(f"Without rank: {sum(1 for _, r in ranked if not r)}")

# Show distribution by rank band
bands = [(1, 100, "A1"), (101, 300, "A2"), (301, 600, "B1"), (601, 1000, "B2")]
for lo, hi, lvl in bands:
    n = sum(1 for _, r in ranked if r and lo <= r <= hi)
    print(f"  {lvl} (rank {lo}-{hi}): {n} verbs")

# Save clean list
out_txt = OUT_DIR / "verbs-clean.txt"
with out_txt.open('w', encoding='utf-8') as f:
    for verb, rank in ranked:
        f.write(f"{rank or '?'}\t{verb}\n")
print(f"\nSaved → {out_txt}")

# Save as JSON for downstream processing
out_json = OUT_DIR / "verbs-clean.json"
with out_json.open('w', encoding='utf-8') as f:
    json.dump([{"verb": v, "rank": r} for v, r in ranked], f,
              ensure_ascii=False, indent=2)
print(f"Saved → {out_json}")

# Show first 50 and last 10
print("\n=== First 50 (most frequent) ===")
for v, r in ranked[:50]:
    print(f"  {r or '?':>4}  {v}")
print("\n=== Last 10 ===")
for v, r in ranked[-10:]:
    print(f"  {r or '?':>4}  {v}")
