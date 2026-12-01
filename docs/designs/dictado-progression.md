# Dictado Progressive Unlock and Strictness

*   **Author:** Sergio Grata
*   **Status:** Proposed
*   **Date:** 2026-11-27
*   **Estado del desbloqueo:** superado por [dictado-desbloqueo-secuencial.md](./dictado-desbloqueo-secuencial.md). La cobertura del 25 % ya no abre textos; solo se muestra como dato informativo.
*   **Estado del corpus:** superado por [dictado-sources.md](./dictado-sources.md). El corpus vigente es contenido didáctico original; ya no se aplica la política de fidelidad a PDFs descrita en este documento histórico.
*   **Estado del vocabulario:** las cifras de este borrador (A1, 308 frases, 493 palabras únicas) son históricas. El curso vigente tiene 1172 frases y 520/550/580/600 palabras nuevas por nivel, con extensión 8/9/10/11.
*   **Estado de Escucha:** las referencias a su badge `borrador` y a `game-listening` son históricas. Escucha ya está implementada según [escucha.md](./escucha.md) y no muestra badge; Dictado no se reabrió ni cambió.

--------------------------------------------------------------------------------

## Overview

Dictado is a Russian dictation view with three internal states: catalog, exercise, and review. All three live under `ViewId "dictado"`; no new routes are added. This historical draft described only A1 with 34 texts, 308 phrases, and 493 unique words taken from PDF sources. The current corpus is original didactic content: 124 unidades en cuatro niveles, con IDs estables, orden declarado, foco y vocabulario objetivo.

Today the catalog is a flat list in book order. Every text can be started, the learner can pick any of three correction rules, and finishing an attempt changes no stored progress. The proposed change records approval of a text, uses words from approved texts to unlock other texts, groups the catalog into branches, and adds a stricter writing ladder. A separate mode repeats an approved text without changing progress. Dictado owns its progress store; SRS, cards, mistakes, game stats, export/import, and global reset are untouched.

The design is limited to A1 while A2, B1, and B2 stay hidden. The learner-facing goal is a path: pass a text, see which words are now available, and follow the current path to the next text. The system-facing goal is a single set of rules that can be tested without React or the browser.

## The Problem

A flat catalog gives no reason to return to an earlier text and no visible link between what was learned and what opens next. The user wants a knowledge tree: learning words in one text makes other branches available for study or reinforcement. A fixed book order does not show that relationship.

A single free rule selector also weakens accuracy. A learner can keep using the permissive rule after mastering it, and the displayed percentage does not distinguish a full-text pass from a pass with extra words. The current score is `correctWords / expectedWords`; a trailing extra word can leave the display at 100%. A failed higher-rule attempt must not undo a level already reached, while a genuinely worse attempt at the required rule must remove approval. Those two cases need one attempt table so the implementation cannot pick conflicting behavior.

There is no progress record to restore after a refresh and no way to explain why a text is unavailable. The final decision replaced the 25% vocabulary gate with a fixed approval chain: the next text stays locked until the previous one reaches 85%. Branches remain only as traceability information. The UI explains the predecessor's 85% requirement and shows the current step in the chain.

Finally, progress must not leak into the existing SRS and statistics systems. A second progress model needs its own storage key, version, and a placeholder for a later per-user profile with PIN, without adding a login screen now.

## Goals

*   Define one approval rule: sum `correctWords` and `expectedWords` over the whole text, then require `correct * 100 >= 85 * total` with no extra tokens and no phrase with invalid audio. Use raw counts for decisions and the rounded percentage only for display.
*   Define three accuracy steps: permissive, capital letters, and capital letters plus punctuation. Start a normal attempt at the required rule. Promote only on an exact normalized full text with no extra tokens. Keep the achieved rule after a failed higher-rule attempt.
*   Define "unique word" and "seen word" with `getUniqueWords`: lower case, `ё` = `е`, punctuation removed, digits kept, hyphens split. Count source words from approved texts as seen, even if the learner misspelled them.
*   Keep the first text, `a1-07`, always available. Open text `N+1` only when text `N` has a current approval. Derive unlocks from approvals after every progress change or content version mismatch. Coverage of seen words is informational only.
*   Derive one parent per text: the earlier approved text with matching content version that shares the most unique words, with fixed A1-order and ID tie-breaks, and no parent for zero overlap. Use it only as traceability information; it does not affect access or navigation.
*   Show the catalog as one ordered A1 list with numbered cards and a chain-progress panel. The `Siguiente dictado` navigation walks that fixed order among unlocked texts.
*   Add a reinforcement mode for approved texts that writes no approval, score, promotion, re-lock, seen word, or parent change. Keep the two attempt modes visually distinct.
*   Remove approval on a normal required-rule attempt below 85% or on a content version mismatch. Keep the earned rule record as history, recompute all derived values, and show "not approved" if coverage still unlocks the text.
*   Store progress under `dictado-progress:v1:local-default` with a schema version, a profile placeholder, approval records, and history. Re-read storage before a progress write and ignore corrupt or unknown entries.
*   Add all new labels in both `es` and `en` in `src/lib/i18n.ts`, correct the existing rule labels, and extend `scripts/check-dictado.mjs` with fixtures for scores, coverage, parents, traversal, reinforcement, and re-lock.

## Non-Goals

*   No writes to `useSrs`, `cards`, `mistakes`, `gameStats`, export/import, or `resetAll`. Reading the global voice setting for TTS is allowed.
*   No new routes or URLs for catalog, exercise, or review.
*   No PIN screen, user accounts, or real per-user profiles in this stage. The storage shape only leaves room for them.
*   No new Russian sentences. Content stays limited to the PDF-backed corpus and is not translated.
*   No fourth correction rule, and no change to `normalizeRussian` without a new decision.
*   No words counted as seen from failed attempts, reinforcement, or unlocked-but-unapproved texts.
*   No stored parent IDs, branch lists, lock flags, revoked flags, seen-word lists, selected text, attempt mode, or reinforcement scores.
*   No parent-controlled access and no coverage-controlled access. Only the fixed predecessor's approval grants access.
*   No replacement of fixed A1 order or stable IDs with branch order.
*   No activation of A2, B1, or B2 in the UI while their content is not replicated.

## Open Questions

*   None. The brief closed the rule wording, score formula, attempt table, re-lock trigger, parent rule, navigation order, reinforcement boundary, and storage shape. Two drafting details are fixed here: exercise answers stay temporary on refresh, and the validation script passes corpus data into pure progress functions instead of changing its TypeScript loader.

## Critical User Journeys (CUJs)

### CUJ 1: First approval opens a path

*   **Given**: A fresh learner with no stored progress. Only `a1-07` is available; the other 33 A1 cards are locked.
*   **When**: The learner completes `a1-07` in normal mode at the required rule, scores at least 85% on raw counts with no extra words and no invalid audio, and reviews the result.
*   **Then**: The approval is stored with its content version. Seen words come from `a1-07`. Unlocks are recomputed at 25% coverage. Parents, branches, and the navigation list are recomputed. The catalog shows the current best match and the path, with no claim that passing the parent itself opened a child.

### CUJ 2: Promotion and a failed higher attempt

*   **Given**: An approved text with the permissive rule as its required rule.
*   **When**: The learner writes the exact normalized full text with no extra tokens, then later attempts the capital-letter rule and scores below the promotion mark.
*   **Then**: The first attempt moves the required rule to capital letters. The failed attempt keeps that level, records no lower approval, and writes no re-lock.

### CUJ 3: Reinforcement does not change progress

*   **Given**: An approved text with a matching content version.
*   **When**: The learner opens it from the repeat button and scores below 85%.
*   **Then**: The view shows the score and review rows labeled as practice. No approval, score history, earned rule, seen word, parent, branch, or navigation change is stored. The text stays approved.

### CUJ 4: Re-lock and its visible state

*   **Given**: An approved text. Other approved texts still cover at least 25% of its unique words.
*   **When**: The learner repeats it in normal mode at the required rule and scores below 85% on raw counts.
*   **Then**: The approval is deleted, the earned rule stays in history, and all derived values are recomputed. The card stays accessible because of coverage, but its status is "not approved", with the re-lock notice and the seen-word count shown.

### CUJ 5: Next dictation follows the current path

*   **Given**: Several unlocked texts arranged in derived branches.
*   **When**: The learner presses "Next dictation" from either the phrase tab or the review tab.
*   **Then**: The view moves to the next unlocked text in the derived list: current branch first, then another branch, wrapping at the end. Locked texts are skipped. In reinforcement mode the list uses approved texts only, and the button is disabled when none remain.

## Technical Plan (Architecture)

The change adds one pure rules layer, one storage adapter, and view wiring. All progression decisions live in the pure layer so the validation script and the browser call the same functions with the same inputs. The corpus layer keeps stable IDs, `contentVersion`, and fixed A1 order; branch order never rewrites them.

```text
PDF-backed corpus (dictado-texts.ts)
  stable IDs | contentVersion | fixed A1 order | unique words
          |
          | injected as arguments
          v
Pure progress rules (new dictado-progress.ts)
  applyAttempt | collectSeenWords | computeUnlocks | chooseParent
  buildBranches | nextBranchTextId | recomputeAfterInvalidation
          ^                                  |
          | injected fixtures                | derived state
          |                                  v
check-dictado.mjs                  Storage adapter (new hook/module)
                                   key: dictado-progress:v1:local-default
                                   hydrate on mount | re-read before write
                                          |
                                          v
                              dictado-view.tsx
                              catalog | exercise | review
                              no routes | no SRS writes
```

**State split.** Stored data is limited to `schemaVersion`, `profileId: "local-default"`, approvals keyed by text ID, and history. Each approval holds `textId`, `contentVersion`, `achievedRuleIndex`, `latestPctByRule`, and `bestPctByRule`. Seen words, unlocks, parents, branches, navigation order, and status are derived on each recompute. No lock flag, revoked flag, parent ID, branch list, seen-word list, selected text, attempt mode, or reinforcement score is stored. Corrupt entries and unknown text IDs are ignored. Exercise answers and the selected tab stay temporary on refresh; stored progress is restored after mount.

**Attempt pipeline.** The view classifies the attempt before writing: reinforcement, normal below the required rule, normal at the required rule, or normal above the required rule (not offered). Invalid audio ends the attempt with no write. Raw totals decide 85% with `correct * 100 >= 85 * total`. Approval also requires no extra tokens. Promotion requires exact normalized full text with no extra tokens at the required rule; it advances the required rule from permissive to capital letters, then to capital letters plus punctuation. Extra tokens at 85% or above write nothing, leave any prior approval unchanged, and show a notice; they do not promote or re-lock. A normal required-rule attempt below 85% deletes the approval, keeps history, and runs one full recompute. The displayed rounded percentage never drives a decision.

**Coverage and branches.** `collectSeenWords` unions `getUniqueWords` over approved texts whose stored `contentVersion` matches the corpus. `computeUnlocks` uses `intersection * 100 >= 25 * targetUniqueCount` and always unlocks `a1-07`. `chooseParent` considers only approved texts with matching version that come earlier in fixed A1 order, picks the largest raw shared unique-word count, breaks ties by fixed order then stable ID, and returns no parent for zero overlap. `buildBranches` groups texts by derived root; roots and children are listed in fixed A1 order. Parent labels say "current best match" because approval removal can move a card to another branch.

**Navigation.** `nextBranchTextId` uses one derived list: roots in fixed order, then each root's children in fixed order, then descendants, skipping texts that are not unlocked. It wraps to the first item. If the current text is no longer unlocked, the list starts at `a1-07`; if only that text is unlocked, the button stays on it. Catalog cards and `goNext()` use the same unlock set and list. Reinforcement uses only approved texts with matching content versions.

**Storage boundary.** The adapter hydrates after mount, re-reads storage immediately before each progress write for the two-tab case, and writes only through the pure rules layer. It never imports or calls `useSrs`, cards, mistakes, game stats, export/import, or global reset. The global voice setting remains a read for TTS. A Dictado-only clear action in the catalog removes the Dictado key; global reset does not include this progress by design, and the UI says so near the clear action.

**Testing boundary.** `check-dictado.mjs` passes corpus texts and word sets into the pure functions. It checks score fixtures, extra words, invalid audio, 25% coverage, first-text unlock, parent ties and roots, traversal order, reinforcement no-writes, re-lock, and reachability of all 34 texts. A source check rejects forbidden store references in the new modules. An i18n check confirms every new key has non-empty `es` and `en` strings.

## Alternatives Considered

#### Chosen: 25% coverage from words in approved texts

*   **Pros**: Uses the existing corpus and gives a measurable unlock condition that can be checked in the validator.
*   **Cons**: The audit shows it opens only one more text after the first approval, although the iterative closure reaches all 34. 29% opens all 34 at once and 30% locks the chain after the first text.
*   **Reason for Selection**: The user chose it after seeing the 29% and 30% results. A reachability check is required so one corpus edit cannot silently close the path.

#### Chosen: Full-text score with exact-text promotion

*   **Pros**: One formula for all texts; extra tokens and promotion are separate explicit rules.
*   **Cons**: The displayed percentage can read 100% while an extra word blocks approval or promotion.
*   **Reason for Selection**: Promotion on token score alone would let a trailing word raise the required rule. The exact-text rule closes that case.

#### Chosen: Derived parent among earlier approved texts

*   **Pros**: No stored links to go stale; no cycles without a repair rule; the label can be explained as a current best match.
*   **Cons**: A better later match is ignored, and a parent can change after approval removal.
*   **Reason for Selection**: Allowing all approved texts as candidates creates mutual parents and unstable walks. Fixed A1 order gives a deterministic boundary and tie-break.

#### Chosen: Approval deletion instead of a stored lock

*   **Pros**: One source of truth: approvals. Unlocks, parents, branches, and navigation are derived every time.
*   **Cons**: After re-lock, coverage can still unlock the text, so the UI must distinguish "unlocked" from "approved".
*   **Reason for Selection**: A stored lock or revoked flag can go stale and would conflict with the closed rule that re-lock removes approval.

#### Chosen: Reinforcement as a separate no-write mode

*   **Pros**: A low practice score cannot undo earned progress; the learner can revisit approved texts safely.
*   **Cons**: Two buttons and two labels are needed, and a learner who always practises avoids re-lock.
*   **Reason for Selection**: Treating a repeat as a normal attempt contradicts the decision that achieved levels and scores stay stable during practice.

#### Chosen: Branch-first navigation with fixed order inside branches

*   **Pros**: Matches the requested knowledge path while keeping stable IDs and the fixed A1 order for catalog cards and tie-breaks.
*   **Cons**: Needs a derived parent map and more fixtures than a flat cycle.
*   **Reason for Selection**: A flat "next unlocked text" list ignores the confirmed branch request.

#### Chosen: Dedicated versioned local store

*   **Pros**: No writes to SRS, cards, mistakes, game stats, export/import, or global reset. The schema can carry a profile placeholder.
*   **Cons**: It is a second progress model; global reset and export will not include it by design.
*   **Reason for Selection**: Using the existing SRS store violates the stated boundary between Dictado and SRS.

#### Chosen: Inject corpus data into pure functions

*   **Pros**: The validation script keeps its current loader. Progress rules have no store or React imports. Fixture inputs are explicit.
*   **Cons**: The script and the view must pass the same corpus shape; a mismatch can hide a defect.
*   **Reason for Selection**: It changes less of the existing test harness than extending the loader.

#### Rejected: Keep the catalog open with manual rule choice

*   **Pros**: No new state or storage.
*   **Cons**: No approval, unlock, or reason to return to earlier texts.
*   **Reason for Rejection**: The user confirmed that progression is required.

#### Rejected: Approval badges without unlocking

*   **Pros**: Smallest safe fallback if the rules stay unclear.
*   **Cons**: No reason to track seen words or re-lock.
*   **Reason for Rejection**: It drops the confirmed unlock behavior.

#### Rejected: Unlock the next text after each approval

*   **Pros**: Simpler than a vocabulary gate.
*   **Cons**: Ignores the measured overlap in the corpus and gives up non-linear access.
*   **Reason for Rejection**: The user asked for branches based on shared vocabulary.

#### Rejected: 30% coverage threshold

*   **Pros**: Stricter gate.
*   **Cons**: The audit shows the chain locks after the first text.
*   **Reason for Rejection**: It blocks access before the learner can build vocabulary.

#### Rejected: 29% coverage threshold

*   **Pros**: Opens all 34 texts.
*   **Cons**: Leaves no margin above a corpus cliff at 30%.
*   **Reason for Rejection**: Kept as an audit upper bound, not as the chosen gate.

#### Rejected: Count only correctly written words as seen

*   **Pros**: Tighter link between spelling and unlocks.
*   **Cons**: Progress grows slowly and punishes a spelling mistake twice.
*   **Reason for Rejection**: The user chose source words from approved texts instead.

#### Rejected: Count words from every attempt

*   **Pros**: Easier to collect data.
*   **Cons**: Failed attempts and reinforcement could unlock content without approval.
*   **Reason for Rejection**: Only approved texts contribute seen words.

#### Rejected: Score phrase by phrase

*   **Pros**: Easier to show which phrase failed.
*   **Cons**: A learner could pass most phrases and fail the text, or the reverse.
*   **Reason for Rejection**: The user confirmed that the score is for the full text.

#### Rejected: Promote on token score alone

*   **Pros**: No extra state to compare.
*   **Cons**: Extra trailing words can produce 100%.
*   **Reason for Rejection**: Promotion requires an exact normalized full text with no extra tokens.

#### Rejected: Free rule choice for progress

*   **Pros**: Keeps the current selector unchanged.
*   **Cons**: Lower-rule practice could overwrite higher achievements.
*   **Reason for Rejection**: Practice and progress must be separated.

#### Rejected: Incremental re-lock cascade

*   **Pros**: Fewer derived values to rebuild after a failure.
*   **Cons**: Cycles and multiple parents give inconsistent results.
*   **Reason for Rejection**: Every unlock, parent, branch, and navigation value is recomputed from approvals.

#### Rejected: Sticky unlocks after first unlock

*   **Pros**: No access is ever lost.
*   **Cons**: Removes the confirmed re-lock behavior.
*   **Reason for Rejection**: Earned rule records stay visible instead; access follows current approvals and coverage.

#### Rejected: Stored parent links

*   **Pros**: Stable branches between recomputes.
*   **Cons**: Links go stale after approval removal, content version change, or a later profile.
*   **Reason for Rejection**: Parents are derived on each recompute.

#### Rejected: Parent by fixed A1 order alone

*   **Pros**: Deterministic and cheap.
*   **Cons**: Ignores the confirmed "most shared unique words" rule.
*   **Reason for Rejection**: Fixed order is used only as a candidate boundary and tie-break.

#### Rejected: Parent by shared percentage instead of shared count

*   **Pros**: Does not favour long texts.
*   **Cons**: Contradicts the stated parent rule.
*   **Reason for Rejection**: Raw count selects the parent; percentage is only an explanation in the UI.

#### Rejected: Parent among all approved texts

*   **Pros**: Finds the best overlapping text even if it is later in the book.
*   **Cons**: Two texts can choose each other and a walk can loop.
*   **Reason for Rejection**: Candidates are limited to earlier approved texts with a matching content version.

#### Rejected: Reinforcement as a replay of the normal attempt

*   **Pros**: No extra attempt mode.
*   **Cons**: A low score could approve, promote, or re-lock by accident.
*   **Reason for Rejection**: Reinforcement is an explicit no-write mode and takes precedence over the below-85% rule.

#### Rejected: Reinforcement navigation over all unlocked texts

*   **Pros**: One list for both modes.
*   **Cons**: It can send the learner to a text that is unlocked but not approved.
*   **Reason for Rejection**: Reinforcement uses only approved texts and disables the button when none remain.

#### Rejected: Extend the script loader to resolve local TypeScript imports

*   **Pros**: The script uses the exact modules the view uses, so inputs cannot drift.
*   **Cons**: The loader must handle more TypeScript syntax and may need changes later.
*   **Reason for Rejection**: It adds risk to a shared validator for a test-only benefit.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Storage isolation**: Dictado progress has its own versioned key. Export, import, and global reset do not include it; the catalog states this next to the clear action.
*   **Corrupt data**: Unknown IDs, wrong versions, and malformed records are ignored rather than throwing. Recompute always starts from the surviving approvals.
*   **Two tabs**: Re-read storage before a write so a stale tab does not overwrite a newer approval.
*   **No backend or privacy claim**: Storage is local only. The profile ID is a placeholder, not a login or a privacy boundary.
*   **Performance**: Recompute over 34 texts and 493 unique words on progress change and mount. No network requests are added.

--------------------------------------------------------------------------------

### Additional Resources

*   `concepts_brief.md`: source of all closed rules and staged fixtures.
*   `docs/designs/dictado.md`: existing functional decisions for Dictado.
*   `docs/designs/dictado-sources.md`: PDF provenance, pages, and cleaning notes.
*   `scripts/check-dictado.mjs`: existing corpus and correction validator.

### Future Improvements

*   Replace the local storage adapter with a per-user profile behind a PIN, without changing the pure progress rules.
*   Raise the 25% coverage threshold only after a fresh corpus audit; 29% is the current upper bound that still opens all 34 texts.
*   Decide whether strict writing should distinguish `ё` from `е`; the current shared normalization treats them as equal.

## Detailed Implementation Plan

### Target Files to Create/Modify

#### 1. `src/lib/dictado-progress.ts` (Create)

*   **Type / Scope**: Pure TypeScript rules module. No React, Zustand, browser globals, store imports, or corpus imports. It can be transpiled by the current `loadModule` helper.
*   **Proposed Changes**: Define local structural types, then export these functions with dependency injection:
    *   `readApprovals(state, deps)`: keep only records whose `textId` exists, whose `contentVersion` matches the corpus, and whose fields have valid types.
    *   `collectSeenWords(approvals, deps)`: union of `deps.getUniqueWords([text])` over valid approvals.
    *   `computeUnlocks(texts, seenWords, starterId)`: `intersection * 100 >= 25 * targetUniqueCount`, plus the always-unlocked starter.
    *   `chooseParent(targetId, approvals, deps)`: candidate is an approved text with matching version that appears earlier in the fixed A1 array; largest raw shared unique-word count wins; ties go to earlier fixed order, then smaller ID; zero overlap returns `null`.
    *   `buildBranches(texts, approvals, deps)`: returns roots, children per root in fixed A1 order, a parent map, and the traversal list: roots first, then each root's children, then descendants.
    *   `nextBranchTextId(order, currentId, unlockedIds)`: next unlocked ID with wrap; first starter when current is locked; `null` when only the starter is unlocked or the list is empty.
    *   `getAttemptFacts(rows, rule, deps)`: from review rows compute `correct`, `total`, `pct` (display only), `extraCount`, `invalidAudio`, and `exact`. `exact` means every phrase's normalized token array equals the source token array with no extras.
    *   `applyAttempt(state, facts, target, mode, deps)`: implement the attempt table. Normal required-rule attempts approve at `correct * 100 >= 85 * total` with `extraCount === 0` and no invalid audio; promote only when also `exact`; with extra tokens at or above 85% write nothing and show the extra-words notice, leaving any prior approval unchanged; delete approval and mark re-lock when raw score is below 85%; write nothing for reinforcement, lower-rule, invalid-audio, and above-required attempts.
    *   `recomputeAfterInvalidation(state, deps)`: remove affected approvals, then derive seen words, unlocks, parents, branches, navigation, and status in that order.
    *   `buildDebugSnapshot(state, derived, deps)`: schema version, profile ID, approval IDs and versions, attempt mode, required rule, raw counts, removal reason, seen/total counts, parent and tie-break inputs, unlocked IDs, and navigation IDs. No Russian text.
*   **Rationale**: One testable source of truth for approval, unlock, parent, traversal, and re-lock rules. The browser and the validator call the same functions with injected data.

#### 2. `src/lib/dictado-progress-store.ts` (Create)

*   **Type / Scope**: Browser storage adapter with no React and no Zustand import.
*   **Proposed Changes**: Export `PROGRESS_KEY = "dictado-progress:v1:local-default"`, `loadProgress()`, `saveProgress(state)`, and `clearProgress()`. Guard every access with a `window` check so server rendering does not read storage. Parse JSON into the versioned shape; return an empty state for corrupt data, unknown keys, or a wrong schema version. `saveProgress` writes the whole state after the caller re-reads storage. `clearProgress` removes only this key.
*   **Rationale**: Keeps Dictado progress outside `ruso-srs-store` and gives the view one narrow boundary for hydration, writes, and the Dictado-only clear action.

#### 3. `src/components/views/dictado-view.tsx` (Modify)

*   **Type / Scope**: Existing catalog, exercise, and review component; no new route or view ID.
*   **Proposed Changes**:
    *   `DictadoView`: hydrate progress after mount through the adapter, derive the progress view model in a memo, pass it into catalog and exercise, and replace the modulo `goNext()` with `nextBranchTextId`.
    *   `DictadoCatalog`: group cards by derived root in fixed A1 order; disable locked cards with a visible reason; show status, required rule, best match, path, seen-word count, and the Dictado-only clear action with a confirmation using the new labels. La procedencia histórica de libro/PDF quedó supersedida: la UI vigente muestra `Contenido didáctico original` y el tooltip `creado para práctica`.
    *   `DictadoExercise`: add props for attempt mode (`progress | reinforcement`), required rule, and an attempt callback. Start `rule` at the required rule; `restart()` restores that rule; normal mode offers only rules at or below the required rule, reinforcement offers only rules at or below the achieved rule. Include mode in the React key so answers reset when the mode changes. In `beginReview()`, pass `getAttemptFacts` output to `applyAttempt` through the callback and display the returned notice. Keep the existing `stop()` calls on phrase change, review, restart, and exit, and keep `Texto completo` locked until review.
    *   Add reinforcement entry only on approved cards with a matching content version. Show the attempt source next to the score.
*   **Rationale**: This is the only UI file that needs progression state. Audio, keyboard, correction rendering, and internal navigation states keep their current behavior.

#### 4. `src/lib/i18n.ts` (Modify)

*   **Type / Scope**: Single source of `UI` strings with `es` and `en` entries; `UIKey` is derived from it.
*   **Proposed Changes**: Correct `dictRuleIgnore` in both languages to say it ignores capitals and all punctuation. Add both-language entries with these fixed names and placeholder tokens replaced in the view by plain `String.replace`:
    *   `dictStatusAvailable`, `dictStatusLocked`, `dictStatusNotApproved`, `dictStatusApproved`, `dictRuleRequired`.
    *   `dictBestMatch` with `{title}`, `dictNoParent`, `dictAlwaysAvailable`, `dictPath` with `{titles}`, `dictLockedReason`.
    *   `dictRepeatPractice`, `dictPracticeNotice`, `dictAttemptPractice`, `dictAttemptNormal`, `dictPracticeUnavailable`.
    *   `dictRelockNotice` with `{title}`, `dictRelockKeptLevel`, `dictStillUnlocked`, `dictNoOtherChange`, `dictExtraWords`.
    *   `dictNextTitle` with `{title}`, `dictNoNextText`.
    *   `dictSeenProgress` with `{seen}` and `{total}`, `dictCorrectCount` with `{correct}` and `{total}`.
    *   `dictClearAction`, `dictClearConfirm`, `dictClearNotice`, `dictHelpSeen`, `dictHelpParent`.
*   **Rationale**: Every new visible state needs both languages before the UI can render it. The fixed key list prevents an implementer from inventing labels during coding.

#### 5. `scripts/check-dictado.mjs` (Modify)

*   **Type / Scope**: Existing reproducible corpus and correction validator; keep its `loadModule` helper unchanged.
*   **Proposed Changes**: Load `src/lib/dictado-progress.ts` with the existing helper and pass A1 texts plus functions from `src/lib/dictado-correction.ts` as dependencies. Add fixtures for: 17/20 approval, 169/200 failure, 199/200 display without promotion, 0/0 failure, extra tokens blocking approval and promotion without re-lock, invalid audio writing nothing, `ё/е` and punctuation normalization; 4/20 and 5/20 coverage; first-text unlock; parent tie and zero-overlap root; mutual overlap producing one stable parent; traversal `[S, A, A1, B, B1]` with wrap and locked-current start; reinforcement no-writes; re-lock with and without coverage keeping access; and a debug snapshot containing IDs and counts only. Add a reachability check over all 34 texts, an i18n check that every `UI` key has non-empty `es` and `en` strings, and a source check that the two new library files contain no forbidden store references.
*   **Rationale**: Extends the current validator instead of adding a second one, and proves that all 34 texts stay reachable at 25%.

#### 6. `docs/designs/dictado.md` (Modify)

*   **Type / Scope**: Existing functional design record for Dictado.
*   **Proposed Changes**: Add the closed progression rules: attempt table, score formula, promotion ladder, coverage gate, derived parent and branches, navigation order, reinforcement boundary, re-lock sequence, storage key, and clear action. State that A2, B1, and B2 stay hidden.
*   **Rationale**: Keeps the implementation record aligned with the behavior shipped in the view.

#### 7. `docs/designs/SITEMAP.md` (Modify)

*   **Type / Scope**: Index of design documents.
*   **Proposed Changes**: Add a row for `dictado-progression.md` with the final design date and a description of approval, branches, reinforcement, and re-lock.
*   **Rationale**: Makes the new design discoverable next to the existing Dictado documents.

#### 8. `docs/designs/dictado-progression.md` (Create at design finalization)

*   **Type / Scope**: Finalized copy of `design_draft.md` after section approvals.
*   **Proposed Changes**: Store the approved design in the existing design directory. This is a design artifact; implementation does not rewrite it except to record deviations.
*   **Rationale**: Gives the feature a stable document path for review and later changes.

#### Files deliberately unchanged

*   `src/lib/dictado-correction.ts`: `normalizeRussian` and the three rule names stay as they are; exactness is derived in the progress module from its functions.
*   `src/lib/dictado-texts.ts`: stable IDs, content versions, corpus, and fixed order stay as they are.
*   `src/hooks/use-tts.ts`, `src/app/api/tts/route.ts`, `src/components/shared/cyrillic-keyboard.tsx`: TTS manual playback and keyboard behavior stay as they are.
*   `src/lib/store.ts`, `src/hooks/use-hydrated-store.ts`, `src/app/page.tsx`: no writes to SRS, cards, mistakes, game stats, export/import, or global reset; the Dictado badge and the draft badges of Escucha, Lectura, and Flashcard stay as they are.
*   `docs/designs/dictado-sources.md`, `package.json`: no corpus or script changes.

### Verification Plan

*   **Corpus and rule checks**: `node scripts/check-dictado.mjs` must pass with the new fixtures and print 34 A1 texts, 308 phrases, 493 unique words, the 60% containment maximum, unlock count at 25%, parent assignments, branch count, and no unreachable text from `a1-07`.
*   **Type check**: `npx.cmd tsc --noEmit -p tsconfig.json`.
*   **Lint**: `npx.cmd eslint src/lib/dictado-progress.ts src/lib/dictado-progress-store.ts src/components/views/dictado-view.tsx src/lib/i18n.ts scripts/check-dictado.mjs`. Existing unrelated lint errors stay out of scope.
*   **Build**: `npx.cmd next build`. Do not use `npm run build`; its `cp` step fails on Windows.
*   **Browser checks**: From `http://localhost:3000`, confirm locked cards cannot start, the starter text can be approved, branches and best-match labels appear, "Next dictation" follows the derived list, a repeat writes nothing, a required-rule failure below 85% shows the re-lock or not-approved notice, and the browser console has no errors. Confirm `stop()` still runs on phrase change, review, restart, and exit, and that the Cyrillic keyboard and `Texto completo` lock remain unchanged.
*   **Regression checks**: Confirm TRKI official counts remain A1 124/160, A2 160/205, B1 221/265, B2 218/285; `Flashcards SRS`, `Lectura`, `Escucha`, and `Flashcard` behave as before; only A1 is visible in Dictado; `Dictado` has no draft badge while the other three keep theirs.

--------------------------------------------------------------------------------

*Drafted with EGM*
