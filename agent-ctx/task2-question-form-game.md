# Task: Formar Preguntas (Question Formation) mini-game

## Status: DONE — Lint clean, Build passes

## Summary
Created a NEW mini-game called "Formar Preguntas" where users arrange words (or type the question in Russian) to form the correct question that elicits a given answer sentence. This is distinct from the existing `question-game.tsx` which only matches question words (multiple choice).

## Files created

### 1. `src/lib/question-formation-data.ts` (NEW)
- `QuestionFormation` interface with id, level (A1/A2/B1), answerRu/Es/En, questionRu/Es/En, words[], hintEs/En
- `QUESTION_FORMATION` array of **30 exercises** extracted/adapted from the textbook "Дорога в Россию":
  - 10 A1 (basic Кто? Что? Где? Откуда? Чей? Когда?)
  - 10 A2 (Сколько лет? Кому? Кого? Чего? Кем? На чём? О чём?)
  - 10 B1 (Как часто? Сколько времени? Куда? Чем? etc. with prepositions)
- `pickQF(q, lang)` helper returns `{ answer, question, hint }` in the requested language (es/en), matching the existing `pickVocab`/`pickSentence`/`pickFill` pattern from `i18n-data.ts`

### 2. `src/components/games/question-form-game.tsx` (NEW)
- Uses `GameShell`, `GameResults`, `AnswerFeedback`, `shuffle` from `./_shared` (matches `order-game.tsx` pattern)
- Uses `useLang`, `t` from `@/lib/i18n`; uses `useSrs` for `recordGame("question-form", score)`, `recordMistake`, `inputMode`/`setInputMode`, `showTranslations`
- **10 questions per session** (TOTAL = 10), shuffled from the 30 pool
- Dark glassmorphism + amber accents matching other games; level badge color-coded (A1 emerald, A2 amber, B1 rose)
- **Game flow:**
  1. Answer sentence (Russian) shown with its ES/EN translation + level badge + hint toggle (Lightbulb)
  2. Instruction "Form the question that elicits this answer:"
  3. **Options mode**: word tiles arrangement (build zone with dashed border, pool of shuffled words, click to place / click placed to remove, color-coded correct/incorrect on submit) — pattern from `order-game.tsx`
  4. **Typing mode**: text input + `CyrillicKeyboard` (from `@/components/shared/cyrillic-keyboard`) + Check button — pattern from `fill-blank-game.tsx`
  5. "Check" validates against `current.questionRu`
  6. Feedback (correct/incorrect) shows correct question + ES/EN explanation gated by `showTranslations`
  7. Continue → next question; at end shows `GameResults`
- Mode toggle (Opciones / Escritura) inside the game using `inputMode` from store — same pattern as `fill-blank-game.tsx`
- Typing comparison normalizes via `normalize()` (lowercase, collapse spaces, strip trailing `?!.`) so missing punctuation is forgiven
- Records mistakes with `gameId: "question-form"` for the "Mis errores" view

## Files modified

### 3. `src/app/page.tsx`
- Added import: `import { QuestionFormGame } from "@/components/games/question-form-game";`
- Added `"game-question-form"` to the `ViewId` union type
- Added to `GAME_ITEMS` array: `{ id: "game-question-form", labelKey: "gameQuestionForm", icon: Trophy }` (placed right after the existing `game-question` entry)
- Added rendering branch: `{view === "game-question-form" && <QuestionFormGame />}`
- Sidebar progress circle uses `gameRecords["question-form"]` (id.replace("game-", "")) — matches the `recordGame("question-form", ...)` call. The default `gameMax = 10` covers this game.

### 4. `src/lib/i18n.ts`
Added 4 new keys to the `UI` dictionary:
- `gameQuestionForm`: ES "Formar Preguntas", EN "Form Questions" (nav label)
- `questionFormTitle`: ES "Formar Preguntas", EN "Form Questions" (game title)
- `questionFormDesc`: instructions for the game (ES/EN)
- `questionFormFeedback`: final-results tip about identifying missing info in the answer (ES/EN)

Inline ternaries used for small UI strings (Respuesta/Answer, Pista/Hint, "Forma la pregunta…", "Tu respuesta:") to match the existing pattern in `question-game.tsx`.

## Quality checks
- `bun run lint` — passes (no errors, no warnings)
- `npx next build` — ✓ Compiled successfully, static pages generated
- `npx tsc --noEmit` — only remaining error is a PRE-EXISTING duplicate `reviewed` key in `i18n.ts` (line 49 "repasadas" vs line 566 "repasado"); verified via `git stash` that this existed before my changes and is intentional (mistakes section uses singular). Not introduced by this task.
- Dev server (`bun run dev`) — responding `GET / 200`, compiles cleanly

## Notes
- The `agent-ctx/task1-coordinator.md` work record from a previous task was reviewed for patterns (input mode toggle, options/typing, mistake recording).
- Game ID `question-form` is unique and does not collide with existing `question` (the multiple-choice question-word game).
