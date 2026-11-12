#!/usr/bin/env python3
"""Add level and book fields to each AspectPair in russian-data.ts."""
import re
from pathlib import Path

FILE = Path("/home/z/my-project/src/lib/russian-data.ts")
src = FILE.read_text(encoding="utf-8")

# Classification based on verb difficulty and typical book appearance.
# A1 verbs = most basic daily actions (Дорога в Россию 1, lecciones 1-5)
# A2 verbs = common but slightly more specific (Дорога в Россию 1 final / Дорога в Россию 2 inicio)
# B1 verbs = intermediate, abstract or professional (Дорога в Россию 2 main)
# B2 verbs = advanced, formal, literary (Дорога в Россию 2 advanced)
A1_VERBS = {
    "читать", "писать", "делать", "говорить", "есть", "покупать", "смотреть",
    "слушать", "играть", "отвечать", "спрашивать", "брать", "давать", "готовить",
    "работать", "жить", "любить", "платить", "открывать", "закрывать", "менять",
    "звонить", "помогать", "понимать", "показывать", "рассказывать", "встречать",
    "искать", "решать", "повторять", "забывать", "приглашать", "танцевать",
    "начинать", "спать", "лежать", "стоять", "сидеть", "бежать", "думать",
    "учить", "переводить",
}
A2_VERBS = {
    "объяснять", "получать", "советовать", "петь", "рисовать",
    "фотографировать", "опаздывать", "посылать", "дарить", "выступать",
    "встречаться", "знакомиться", "продавать", "возвращать", "возвращаться",
    "оставлять", "оставаться", "собирать", "собираться", "находить",
    "терять", "прятать", "вспоминать", "обещать", "благодарить",
    "вставать", "заниматься", "советовать", "поздравлять", "выбирать",
    "изменять", "разрешать", "запрещать", "мешать", "провожать",
    "ошибаться", "стараться", "пытаться", "начинаться", "заканчиваться",
    "кончать", "продолжать", "ложить", "ловить", "узнавать",
    "уезжать", "приезжать", "уходить", "приходить", "мыть", "строить",
    "приносить", "уносить", "мечтать", "радовать", "огорчать", "удивлять",
    "замечать",
}
# B1-B2 verbs (not in A1 or A2 lists)
B_VERBS = {
    "лечить", "спасать", "защищать", "интересоваться", "гордиться",
    "умирать", "рождаться", "нравиться", "отдыхать", "уставать",
    "пытаться", "классифицировать",
}

def classify(nsv):
    if nsv in A1_VERBS:
        return ("A1", "Дорога в Россию 1")
    elif nsv in A2_VERBS:
        return ("A2", "Дорога в Россию 2")
    elif nsv in B_VERBS:
        return ("B1", "Дорога в Россию 2")
    else:
        # Default: intermediate level, book 2
        return ("B1", "Дорога в Россию 2")

# Find ASPECT_PAIRS array and add level/book after translation line
lines = src.split("\n")
new_lines = []
in_aspect_array = False
current_nsv = None

i = 0
while i < len(lines):
    line = lines[i]
    # Track when we're inside ASPECT_PAIRS
    if "export const ASPECT_PAIRS" in line:
        in_aspect_array = True
    elif in_aspect_array and line.strip() == "];":
        in_aspect_array = False

    # Detect nsv: "..." to know current pair
    nsv_match = re.match(r'^(\s*)nsv:\s*"([^"]+)"', line)
    if nsv_match and in_aspect_array:
        current_nsv = nsv_match.group(2)

    # After translation line, insert level and book (only if not already present)
    if in_aspect_array and current_nsv:
        trans_match = re.match(r'^(\s*)translation:\s*"', line)
        if trans_match:
            # Check if next line already has level (avoid double-insertion)
            next_line = lines[i+1] if i+1 < len(lines) else ""
            if "level:" not in next_line:
                indent = trans_match.group(1)
                level, book = classify(current_nsv)
                new_lines.append(line)
                new_lines.append(f'{indent}level: "{level}",')
                new_lines.append(f'{indent}book: "{book}",')
                i += 1
                continue

    new_lines.append(line)
    i += 1

FILE.write_text("\n".join(new_lines), encoding="utf-8")
print(f"Done. Added level+book to {sum(1 for l in new_lines if 'level:' in l and 'Дорога' in l)} pairs.")
