# Task 1 — Content expansion & improvements (Coordinator)

## Final status: ✅ ALL DONE — Lint clean

## Changes made

### 1. Exercises view (`src/components/views/exercises-view.tsx`)
- Added `inputMode` from `useSrs()` hook
- Added `typedAnswer` state and `submitTyped()` function
- Comparison is **case-insensitive** (`.trim().toLowerCase()`)
- Status check now uses lowercase comparison (works for both options and typing mode)
- When `inputMode === "typing"`: shows text input + "Check" button (uses `t("check2", lang)`)
  - On submit, shows the user's typed answer below
- When `inputMode === "options"`: shows the original 4 option buttons (unchanged behavior)
- Placeholder uses `t("typeAnswer", lang)` (existing key)

### 2. Spelling game (`src/components/games/spelling-game.tsx`)
- Bumped `TOTAL` from **10 → 20** words per session
- Added `inputMode` from `useSrs()`
- `Question` interface now includes `options: string[]` (4 options: correct + 3 distractors)
- `makeQuestions()` generates 4 options per question by shuffling correct word + 3 random distractors from other VOCAB entries
- Added `selected` state + `submitOption()` function for options mode
- `isCorrect` now handles both modes (typing: input vs target; options: selected vs target)
- When `inputMode === "typing"`: shows letter hint + text input + reveal-letter button (current behavior)
- When `inputMode === "options"`: shows 4 buttons in a 2-col grid (correct + 3 distractors)
- Reveal-letter button only shows in typing mode

### 3. Reading texts (added 4 — t7-t10)
**File: `src/lib/russian-data.ts` READING_TEXTS array**

| ID | Title | Level | Sentences | Topic |
|----|-------|-------|-----------|-------|
| t7 | Московский Кремль | A2 | 8 | Moscow Kremlin |
| t8 | Экскурсия в Суздаль | B1 | 13 | Excursion to Suzdal |
| t9 | Пушкин в Москве | B1 | 14 | Pushkin in Moscow |
| t10 | Интервью с Ильёй Лагутенко | B1-B2 | 16 | Interview with Ilya Lagutenko |

All texts are progressively longer (8-16 sentences), separated by `||` markers, with full ES translations and vocabulary arrays (12-16 words each).

**English translations added** in `src/lib/i18n-data.ts` READING_TEXTS_EN (t7-t10).

### 4. Theory — Cases (`src/lib/russian-data.ts` CASES + `src/lib/i18n-data.ts` CASES_EN)
Added **2 more uses** to each of the 5 non-nominative cases:

- **Genitive**: 1) Spelling rule (и instead of ы after г/к/х/ж/ч/ш/щ), 2) Irregular plurals & -мя nouns (друг→друзей, мать→матери, имя→имени)
- **Dative**: 1) Irregular forms (-мя nouns; мать→матери; дети→детям), 2) «по» for distribution/route
- **Accusative**: 1) Animate accusative = genitive rule, 2) «в» vs «на» for direction (enclosed vs activities/open)
- **Instrumental**: 1) Spelling rule (-ем/-ей after hushers when unstressed), 2) Irregular plurals (дети→детьми, люди→людьми)
- **Prepositional**: 1) «в» vs «на» for location (detailed usage), 2) Neuter -мя nouns (имя→имени, время→времени)

English translations added to CASES_EN in i18n-data.ts.

### 5. Mini-game content expansion (`src/lib/russian-data.ts`)
- **SENTENCES**: added s71-s90 (20 new) — covers all 6 cases with varied questions: Кто?, Что?, Куда?, Откуда?, Сколько?, Кому?, Кого?, С кем?, На чём?, Чем?, Где?, Чей?, О чём?, Сколько лет?, Кем?
- **ORDERING_SENTENCES**: added o36-o45 (10 new, 5-7 words each)
- **FILL_BLANKS**: added f40-f49 (10 new) covering prepositional, accusative, genitive (plural), dative, instrumental cases
- **CONJUGATIONS**: added c21-c30 (10 new verbs): звонить, курить, спать, лежать, стоять, сидеть, бежать, мочь, хотеть, есть (includes irregular verbs)
- **ASPECT_PAIRS**: added 5 new НСВ/СВ pairs with full conjugations: спать/поспать, лежать/полежать, стоять/постоять, сидеть/посидеть, бежать/побежать

### 6. English translations (`src/lib/i18n-data.ts`)
- SENTENCES_EN: added s71-s90
- ORDERING_EN: added o36-o45 (with translation + explanation)
- FILL_BLANKS_EN: added f40-f49
- CONJUGATIONS_EN: added c21-c30
- ASPECT_PAIRS_EN: added спать, лежать, стоять, сидеть, бежать

## Quality checks
- ✅ `bun run lint` passes with no errors or warnings
- ✅ No U+0301 combining acute accents in any new Russian text (verified with grep)
- ✅ No existing IDs changed — only ADDITIONS
- ✅ All Spanish translations accurate
- ✅ All English translations accurate
- ✅ Dev server compiled successfully after edits (dev.log shows `✓ Compiled` and `GET / 200`)

## Files modified
1. `src/components/views/exercises-view.tsx` — typing mode
2. `src/components/games/spelling-game.tsx` — options mode + TOTAL=20
3. `src/lib/russian-data.ts` — CASES uses, 4 reading texts, SENTENCES, ORDERING_SENTENCES, FILL_BLANKS, CONJUGATIONS, ASPECT_PAIRS
4. `src/lib/i18n-data.ts` — CASES_EN, READING_TEXTS_EN, SENTENCES_EN, ORDERING_EN, FILL_BLANKS_EN, CONJUGATIONS_EN, ASPECT_PAIRS_EN
