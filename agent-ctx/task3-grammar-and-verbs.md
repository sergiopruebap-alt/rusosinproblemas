# Task 3 — Grammar sections, 50+ new verbs, GrammarView

## Final status: DONE — Lint clean + Build successful

## Changes made

### PART 1: GRAMMAR_SECTIONS data
**File: `src/lib/russian-data.ts` (appended after FLASHCARDS section)**

- Added `GrammarSection` interface with fields: `id`, `title` (Russian), `titleEs` (Spanish), `icon` (lucide name), `content[]` (subtitle, explanation, examples[], optional table).
- Added `GRAMMAR_SECTIONS: GrammarSection[]` with **5 detailed sections** extracted from "Дорога в Россию 2 (Базовый Уровень)":
  1. `aspect-formation` — Образование видовых пар (Sparkles icon, 4 sub-blocks: prefixes, suffixes, vowel changes, suppletive verbs)
  2. `verbs-motion` — Глаголы движения (ArrowRight icon, 2 sub-blocks: unidirectional vs multidirectional + 10-row prefixed verbs table)
  3. `complex-sentences` — Сложные предложения (BookText icon, 5 sub-blocks: который/если/хотя/чтобы/direct-indirect speech; includes 6-case declension table for который)
  4. `numbers-time` — Числа и время (Trophy icon, 4 sub-blocks: number declension rules, time expressions table, telling time, time-with-cases)
  5. `possessive-svoy` — Местоимение «свой» (Users icon, 2 sub-blocks: свой vs. personal pronouns + declension table)

### PART 2: 50+ new verbs in ASPECT_PAIRS array
**File: `src/lib/russian-data.ts` (inserted before closing `];` of ASPECT_PAIRS)**

Verified against existing entries to avoid duplicates. Added **54 NEW aspect pairs** (none of them existed before):
- Motion verbs (12): возвращать(ся), оставать(ся), собирать(ся), находить, терять, уезжать, приезжать, уходить, приходить, приносить, уносить
- Cognition/emotion (11): прятать, вспоминать, обещать, благодарить, радовать, огорчать, удивлять, замечать, мечтать, любить, нравиться
- Action verbs (10): продавать, выбирать, изменять, класть, ловить, узнавать, лечить, спасать, защищать, мыть, строить
- Modal/auxiliary (8): разрешать, запрещать, мешать, провожать, ошибаться, стараться, пытаться, платить
- Verbal aspect pairs (5): начинаться, заканчиваться, кончать, продолжать
- Life verbs (4): умирать, рождаться, жить, работать, отдыхать, уставать

Each pair has full conjugations for both НСВ and СВ (yo/tu/el/nosotros/ellos) plus Spanish examples.

### PART 3: English translations
**File: `src/lib/i18n-data.ts`**

- Added 54 EN entries in `ASPECT_PAIRS_EN` matching each new nsv verb (translation + exampleNsv + exampleSv).
- Imported `GrammarSection` type from `russian-data`.
- Added new export `GRAMMAR_SECTIONS_EN` — full EN translations for all 5 grammar sections (titles, subtitles, explanations, examples, table headers).
- Added `pickGrammar(g, lang)` helper that returns localized title + content blocks (mirrors the existing `pickAspect`, `pickCase` pattern). Falls back to ES if EN not found.

### PART 4: GrammarView component
**File: `src/components/views/grammar-view.tsx` (NEW)**

- "use client" component, exports `GrammarView`.
- **Grid view**: shows a responsive 1/2/3-column grid of grammar topic cards. Each card has the lucide icon (from ICONS map), Russian title, Spanish/English subtitle, truncated explanation, and metadata badges (blocks count, tables count, examples count).
- **Detail view**: when a card is clicked, shows the section header with accent bar + icon + back button, then iterates over `loc.content` rendering:
  - Numbered block with subtitle + explanation
  - Examples in a 2-column grid (Russian in serif, Spanish/English in italic)
  - Tables with sticky header, max-h-96 scrollable body, accent-colored first column, Cyrillic-aware serif font for cells with Russian text
- **Per-section accent colors** (no indigo/blue):
  - aspect-formation: amber→rose
  - verbs-motion: emerald→teal
  - complex-sentences: rose→fuchsia
  - numbers-time: violet→fuchsia
  - possessive-svoy: teal→emerald
- Uses existing shadcn/ui: `Card`, `Badge`, `Button`, `Table` family.
- Same glassmorphism dark theme (`glass`, `glass-elevated`, `glow-soft`, `lift-on-hover`, `text-gradient-light`).

### PART 5: Wiring into page.tsx + i18n.ts

**File: `src/lib/i18n.ts`**
- Added new UI key `navGrammar` with `{ es: "Gramática", en: "Grammar" }` after `navAspects`.

**File: `src/app/page.tsx`**
- Added import: `import { GrammarView } from "@/components/views/grammar-view";`
- Added `"grammar"` to `ViewId` union type.
- Added new NavButton in sidebar between Aspects and Flashcards: `{ id: "grammar", labelKey: "navGrammar", icon: BookText }`.
- Added rendering branch: `{view === "grammar" && <GrammarView />}` between Aspects and Flashcards.

## Verification
- `bun run lint` — clean, no errors
- `npx next build` — ✓ Compiled successfully in 11.1s; static page generation completed
- `dev.log` shows healthy dev server (GET / 200)

## Notes
- Re-used existing BookText icon import in page.tsx (already imported).
- Did NOT add new VocabWord/SENTENCES/CONJUGATIONS entries — scope limited to ASPECT_PAIRS + GRAMMAR_SECTIONS as specified.
- Followed existing code conventions: file ordering, glass classes, accent color system, `pick*` localization helpers.
