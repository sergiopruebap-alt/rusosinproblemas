#!/usr/bin/env python3
"""
Quita todos los signos de acentuación (tildes) del texto ruso.
"""

import os

ACCENT_CHARS = [
    '\u0301',  # combining acute accent
    '\u0300',  # combining grave accent
    '\u02DD',  # double acute
    '\u00B4',  # acute accent
    '\u0341',  # combining acute tone mark
]

def strip_accents(text):
    for char in ACCENT_CHARS:
        text = text.replace(char, '')
    return text

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    new_content = strip_accents(content)
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        return True
    return False

files = [
    'src/lib/russian-data.ts',
    'src/lib/redkalinka-data.ts',
    'src/lib/i18n-data.ts',
]

base = '/home/z/my-project'
changed = 0
for f in files:
    filepath = os.path.join(base, f)
    if os.path.exists(filepath):
        if process_file(filepath):
            changed += 1
            print(f"OK: {f}")
        else:
            print(f"SKIP: {f}")
    else:
        print(f"MISS: {f}")

print(f"\nTotal: {changed} files modified")
