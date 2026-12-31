# Lessons

The lead's rules learned the hard way that no role prompt, test, hook or script already carries. One short sentence each,
with the task or date to look up in `journal/`. Drop a line once something enforces it; move it to a role prompt once it
belongs there.

## Writing a task file

- When a task adds an export to a package, put that package's `src/index.ts` in `owns` (PHASE1-S5).
- Rule out native `disabled` for "buttons and openers", never "controls": a field may use it while a save is pending (S4c2b).
- When a safety rests on a default or optional prop, add a criterion that exercises the real route, not a note to watch it (F3a, FE-014).
- A consult report the task cites must be reachable from the task branch (PHASE0-003a).
- Any task that adds an interactive prompt needs a run in a real terminal by the lead or reviewer (PHASE0-007b).
- Take baseline test counts from your own run on `development` (S8c1).

## Dispatching

- Start `dispatch.sh` with the Bash tool's background mode and its longest timeout, never with `&` (PHASE0-006, PHASE0-007).
- After every merge and before any dispatch, fast-forward the main checkout, and run `npm ci` there if the lockfile changed (FE-038, PHASE0-004).
- After a dependency merges, merge `origin/development` into the lead branch before the next dry run (S8c1).
- If the waiter dies, write `.agent/runs/<ID>/builder/session` from `herdr agent list` before `--resume` (PHASE1-S7b2).
- On exit 4, read the pane before resuming: the agent may be waiting on its own background run (PHASE1-S8a).
- A resume that only finishes an interrupted round still counts as a round (PHASE1-S6b).
- When Codex hits its usage limit, wait for the time in its log, then `--role reviewer --resume` (S8c2).
- After changing the dispatcher's verdict parser, test it on real output from each CLI (FE-029).
- A designer opened by hand on Codex needs the main checkout's `.git` in `writable_roots` to commit (DESIGN-009).
- After hand-opened work, write `.agent/runs/<ID>/builder/meta.json` with the author's `cli`, or the reviewer comes from the same family (DESIGN-009, DESIGN-012).

## Reviewing and verifying

- Dispatch the review as soon as the work is ready; run your own verify beside it, not before it (owner, 2026-12-21).
- After `DONE`, read `git status` in the worktree: the last edits may be uncommitted (PHASE1-S6a).
- Before committing a review, check `git status` for edits outside the report (PHASE0-004).
- Never change a tree a reviewer is reading, and say so first if you inject defects (FE-010).
- Try a reviewer's inferred browser finding in a browser before ruling on it (DESIGN-012).
- When a review finds a defect in a copied pattern, search the source for the original (FE-037).
- After a walk reaches a guard state, keep operating the screen from there (FE-036).
- When many tests or design checks time out, run the same ones on `development` before blaming the task (PHASE0-009b, DESIGN-025).
- When the owner reports a merged fix missing, check which commit their dev server serves (2026-10-03).
- Drive a script in a Herdr pane with `send-text` and literal control bytes, waiting for each prompt (2026-10-08).

## Reporting and recording

- Report an action only after its tool call has returned (PHASE1-S5).
- Ask the owner before every `git push` or `gh pr create` (2026-10-27).
- Commit a ruling in a separate call, after the edit that writes it has succeeded (FE-037, PHASE1-S7b3).
- Give the owner a contract commit only as a command to run in the Claude prompt with `!` (2026-12-14).
