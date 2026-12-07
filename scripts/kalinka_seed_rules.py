#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Seed src/data/kalinka/rules.json from the independent manifest.

This is a one-off authoring helper: it writes the rule row per exercise once.
After that, rules.json is edited by hand, never regenerated from the bank.
"""

from __future__ import annotations

import json
from collections import OrderedDict
from pathlib import Path

ROOT = Path("extract/kalinka")
OUT = Path("src/data/kalinka/rules.json")

CHAPTER_TITLES = {
    "nominative": ("Nominativo", "Nominative"),
    "genitive": ("Genitivo", "Genitive"),
    "dative": ("Dativo", "Dative"),
    "accusative": ("Acusativo", "Accusative"),
    "instrumental": ("Instrumental", "Instrumental"),
    "prepositional": ("Preposicional", "Prepositional"),
    "revision": ("Repaso", "Revision"),
}

ALL_CASES = [
    "nominative",
    "prepositional",
    "accusative",
    "dative",
    "instrumental",
    "genitive",
]

ES = {
    "Make questions using the words below": "Forma preguntas con las palabras de abajo",
    "Put the nouns in brackets in the accusative case": "Pon los sustantivos entre paréntesis en acusativo",
    "Put the nouns in brackets in the instrumental case": "Pon los sustantivos entre paréntesis en instrumental",
    "Put the nouns in brackets in the prepositional case": "Pon los sustantivos entre paréntesis en preposicional",
    "Put the words in brackets in the accusative case": "Pon las palabras entre paréntesis en acusativo",
    "Put the words in brackets in the dative case": "Pon las palabras entre paréntesis en dativo",
    "Put the words in brackets in the genitive case": "Pon las palabras entre paréntesis en genitivo",
    "Put the words in brackets in the instrumental case": "Pon las palabras entre paréntesis en instrumental",
    "Put the words in brackets in the prepositional case": "Pon las palabras entre paréntesis en preposicional",
    "Find one mistake in every sentence and correct it": "Encuentra un error en cada frase y corrígelo",
    "Put the nouns in brackets in the dative case": "Pon los sustantivos entre paréntesis en dativo",
    "Put the nouns in brackets in the genitive case": "Pon los sustantivos entre paréntesis en genitivo",
    "Put the words in brackets in the proper case": "Pon las palabras entre paréntesis en el caso correcto",
    "Put the words in the correct column": "Coloca las palabras en la columna correcta",
    "Combine: right preposition and word in brackets in genitive": "Combina: la preposición correcta y la palabra entre paréntesis en genitivo",
    "Compose sentences using the right case of the words": "Compón frases usando el caso correcto de las palabras",
    "Compose sentences using the words below": "Compón frases con las palabras de abajo",
    "Fill the gaps with pronouns below": "Rellena los huecos con los pronombres de abajo",
    "Fill the gaps with the prepositions “в” or “на”": "Rellena los huecos con las preposiciones «в» o «на»",
    "Fill the gaps with the right prepositions": "Rellena los huecos con las preposiciones correctas",
    "Find one mistake in every line": "Encuentra un error en cada línea",
    "Finish the sentences and ask questions to them": "Completa las frases y haz preguntas sobre ellas",
    "Finish the sentences choosing the right form": "Completa las frases eligiendo la forma correcta",
    "Make possessive pronouns from the words in brackets": "Forma pronombres posesivos con las palabras entre paréntesis",
    "Put the pronoun “э́тот” in the right form": "Pon el pronombre «э́тот» en la forma correcta",
    "Put the pronouns in brackets in the accusative case": "Pon los pronombres entre paréntesis en acusativo",
    "Put the pronouns in brackets in the dative case": "Pon los pronombres entre paréntesis en dativo",
    "Put the pronouns in brackets in the instrumental case": "Pon los pronombres entre paréntesis en instrumental",
    "Put the pronouns in brackets in the prepositional case": "Pon los pronombres entre paréntesis en preposicional",
    "Put the pronouns in brackets in the proper case": "Pon los pronombres entre paréntesis en el caso correcto",
    "Put the words below in dative plural": "Pon las palabras de abajo en dativo plural",
    "Put the words below in instrumental plural": "Pon las palabras de abajo en instrumental plural",
    "Underline the correct option": "Subraya la opción correcta",
    "Underline the correct plural form": "Subraya la forma plural correcta",
    "Underline the correct word": "Subraya la palabra correcta",
    "Write combinations changing the endings of pronouns (first": "Escribe combinaciones cambiando las terminaciones de los pronombres (primera",
    "Write the accusative plural of the words below": "Escribe el acusativo plural de las palabras de abajo",
    "Write the correct form of the adjectives for each noun": "Escribe la forma correcta de los adjetivos para cada sustantivo",
    "Write the dative form of the pronouns below": "Escribe la forma de dativo de los pronombres de abajo",
    "Write the nominative singular form of the words below": "Escribe la forma de nominativo singular de las palabras de abajo",
    "Write the plural form of the words below": "Escribe la forma plural de las palabras de abajo",
    "Write the preposition “c” where necessary": "Escribe la preposición «c» donde haga falta",
    "Write the prepositional form of the pronouns below": "Escribe la forma de preposicional de los pronombres de abajo",
    "Write the prepositional plural form of the words below": "Escribe la forma de preposicional plural de las palabras de abajo",
}

# The PDF wraps this instruction over two lines; the extractor keeps only the
# first. The full text is reconstructed from page 15 of the source PDF.
INSTRUCTION_OVERRIDES = {
    "Write combinations changing the endings of pronouns (first":
        "Write combinations changing the endings of pronouns (first column) and adjectives (second column). Multiple solutions are possible.",
}

INSTRUCTION_ES_OVERRIDES = {
    "Write combinations changing the endings of pronouns (first":
        "Escribe combinaciones cambiando las terminaciones de los pronombres (primera columna) y de los adjetivos (segunda columna). Hay varias soluciones posibles.",
}


def main() -> int:
    exercises = [json.loads(line) for line in (ROOT / "raw" / "a1a2.exercises.jsonl").open(encoding="utf-8") if line.strip()]
    manifest = [json.loads(line) for line in (ROOT / "manifest.jsonl").open(encoding="utf-8") if line.strip()]

    expected = {}
    for row in manifest:
        key = (row["chapter"], row["exercise"])
        expected[key] = expected.get(key, 0) + 1

    rules = []
    for exercise in exercises:
        chapter = exercise["chapter"]
        instruction = exercise["instruction"]
        full = INSTRUCTION_OVERRIDES.get(instruction, instruction)
        es = INSTRUCTION_ES_OVERRIDES.get(instruction, ES.get(instruction))
        if es is None:
            raise SystemExit(f"Missing Spanish translation: {instruction!r}")
        title_es, title_en = CHAPTER_TITLES[chapter]
        key = (chapter, exercise["exercise"])
        rules.append(OrderedDict([
            ("ruleRef", f"A1-A2|{chapter}|ex{exercise['exercise']}"),
            ("book", "A1-A2"),
            ("chapter", chapter),
            ("exercise", exercise["exercise"]),
            ("titleEs", f"{title_es} — Ejercicio {exercise['exercise']}"),
            ("titleEn", f"{title_en} — Exercise {exercise['exercise']}"),
            ("instructionEs", es),
            ("instructionEn", full),
            ("expectedItems", expected.get(key, 0)),
            ("caseIds", ALL_CASES if chapter == "revision" else [chapter]),
        ]))

    rules.sort(key=lambda r: (r["chapter"], r["exercise"]))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with OUT.open("w", encoding="utf-8", newline="\n") as fh:
        json.dump(rules, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print(f"wrote {len(rules)} rules to {OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
