## Estándares EGM
Antes de crear planes, especificaciones o modificar código, lee y aplica las guías en `./egm-standards/`:
- `feature-spec-standard.md`
- `heilmeier-standard.md`
- `implementation-readiness-standard.md`
- `re-implementation-standard.md`
- `zoom-out-standard.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN: task-observer activation (do not remove) -->

(task-observer activation block — template of v3.13.0)
Before the first tool call of any session, the first turn after a
compaction included, and before writing or proposing a plan, invoke the
task-observer skill AND run its Session Start Protocol: loading alone
activates nothing, and a harness note not to re-execute earlier skills does
not cover this protocol. The task-observer skill for this project lives at
agent-ctx/task-observer/ (read its SKILL.md there: it is on disk but not in
the harness skill listing). The first call is one batch: an `ls` of the
workspace path below, the skill load and its per-skill lookup. A host that
requires its plan call first puts it in that batch, the protocol as its
first item, revised after the scan. Every turn with a tool call counts,
however simple it looks. Report a step you did not run in one line before
the answer when the user can act on it; every skipped step is recorded in
skill-observations/session-starts.log for the user.

After each task, list this session's observation records and append, in the
same turn, a one-line summary of it to skill-observations/checkpoints.log
(ids and titles, or "none logged" plus one line per user correction and per
incident, each with why it is not an observation), never from memory. The
reply names what was logged, or that nothing was, in one line; details are
in that file. It catches a skill that never ran.

The task-observer workspace for this project is:
  C:\Users\Sergio Grata\.zcode\cli\memories\projects\apprusosinproblemas-12fc784368bf81a6
Every path the skill uses derives from that root, never from the working
directory. A subagent dispatched by a session that runs this protocol does
not run it and does not write to the log; it reports its findings to its
caller.

The user's repositories live under:
  C:\Users\Sergio Grata\Desktop
Runs that cannot write here or get an approval answered write their output to:
  none
Findings about these skills also arrive through:
  none

<!-- END: task-observer activation -->

## Skills del proyecto (ECC)
Cuando mencione cualquiera de estas skills por su nombre o adjunte su `SKILL.md` con `@`, lee primero el archivo correspondiente en `./agent-ctx/` (y sus subcarpetas si las referencia) y aplica sus reglas antes de responder:
- `blueprint` -> `./agent-ctx/blueprint/SKILL.md`
- `frontend-a11y` -> `./agent-ctx/frontend-a11y/SKILL.md`
- `frontend-patterns` -> `./agent-ctx/frontend-patterns/SKILL.md`
- `i18n-sync` -> `./agent-ctx/i18n-sync/SKILL.md`
- `regex-vs-llm-structured-text` -> `./agent-ctx/regex-vs-llm-structured-text/SKILL.md`
- `verification-loop` -> `./agent-ctx/verification-loop/SKILL.md`