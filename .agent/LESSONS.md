# Lessons

Rules this project learned the hard way, one line each with the incident behind it, grouped
by who acts on them so the best can be promoted into role prompts. Edit freely: merge
duplicates, drop a rule once a test or hook enforces it. The stories are in the
[memory archive](journal/2026-09-29-memory-archive.md); "L1234" is a line there.

## Lead

- Walk every UI flow in a real browser before closing a UI task, because a green suite said nothing about the empty state (FE-014), the clipped keypad (F3b), the zero-balance add (F3b) or the swallowed removal (F3d), all found only by opening the screen.
- Count, do not recall or infer: callers of a seam, states in an artifact, buttons in a sheet, what the repo holds, because a seam claimed from one function (FE-014, 2026-09-22, L1575-1606) and a save button remembered from habit (L1608-1632) were both wrong.
- Write a task file from the code and the reviewed artifact, and count the screen before assigning it, because F2, F3 and A9 were each resized after counting (26 states; 21 states; one surface) and FE-015's routing problem only showed in the code (L1450-1474).
- State a premise as a premise, and give "X holds because Y" its own criterion, because FE-016's cash maximum rested on "Add is refused at zero" and no test checked it (2026-09-23, L388-400).
- Name the case that goes red in the criterion; "prove it red" is not enough, because FE-011's "returns to the order the notice was drawn over" could be met without being met (L1753-1772).
- When a task reverses a placeholder or adds to a component, grep the tests for the copy and the structural assertions (counts, exact lists) and name those tests in the task, because FE-026, FE-027 and FE-028 each blocked on tests the task never named (2026-09-25, L143, L197-201, L229-234).
- Slice by authority, not by component, because F2c was handed three gated discount sheets on the ungated side and correctly built three of seven (2026-09-18, L2291-2366).
- When two rulings come from different slices, add a criterion where they meet, because FE-016 rule 7 and FE-017 rule 8 each looked right and together cleared a notice with 27.800 still owed (L545-556).
- Go to the requirement, not the inventory's summary of it, because "gated by the whole transition" was over-read from SCREEN-INVENTORY when `FR-F8` is narrower (L2321-2348).
- The artifact can be wrong: check every drawn state against the boundaries, because Frost drew a live close on a stale balance (DESIGN-004), a live confirm during lockout (F2g) and a fireable 86'd item (`B-17`, F2h). A boundary wins, and the finding goes back to the designer.
- When a task adds an export to a package, put that package's `src/index.ts` in `owns`, because it re-exports by name and PHASE1-S5's builder met the commit hook for lack of it (journal 2026-10-28).
- In a task file, say "buttons and openers" when ruling out native `disabled`, never "controls", because fields use `disabled` while a save is pending (`D:1518`) and S4c2b's reviewer read the loose word as covering inputs (journal 2026-10-27).
- Report an action only after its tool call has returned, because the lead told the owner a ruling was committed and a builder resumed for PHASE1-S5 round 2 before either had happened (journal 2026-10-28).
- Ask the owner before every `git push` or `gh pr create`, because the auto-mode classifier refuses each as an external write without a fresh word from the owner, whatever DECISIONS 10-21 allows (journal 2026-10-27).
- A warning is not a test: when memory flags a two-path shape, the next task carries a criterion that exercises the real route, because "watch it" on F3a's optional `store` prop became a live regression (L453-474).
- When a safety property is bought with a default prop, pin the two paths together in the same slice, because FE-014's optional `order` prop made `empty` draw four rows on the real path and the panel's own tests never saw it (L1670-1724).
- Check `git log`, not the handoff, and read the whole handoff before trusting a "done", because a designer reported committing when nothing moved (L2854-2857) and codex wrote its handoff above the heading (L1216).
- Idle is not done: look for the empty handoff first, because `builder7` went idle with source on disk and a green suite but no tests written (2026-09-18, L2368-2379).
- After any interruption, run the suite and read which tests fail before prompting on, because machine sleep left a red-case mutation live in `tender.ts` (builder18, 2026-09-23, L405-409).
- Use path-scoped `git add` while any implementer is live, never `-A`, because one swept a mid-mutation tree into a docs commit (`261129d`, 2026-09-14, L2678-2683).
- Change an agent's model between slices, never inside one, because killing `builder13` nine files in would have left a half-mutated tree with no handoff (L1226-1230).
- After every `herdr agent prompt`, confirm `agent get` reads `working` before trusting the wait, because codex self-updated on start, dropped the brief and the wait woke on its exit (2026-09-25, L82-86). Answer *Skip*, never *Update now*, to a CLI update prompt (L1256).
- Confirm a suspected dead control with a direct DOM click before filing it, because synthetic clicks silently did nothing and nearly became a false regression (F3a, L1409-1424).
- A check that did not run is void, not passed, because hover emulation did not take and `builder6` declared it void rather than report a pass (L2452-2455).
- Rewrite STATE.md at every material change, not after the last commit, because MEMORY.md went confidently stale on 2026-09-10, 2026-09-14 and 2026-09-22 (L720-725, L697-702).
- A ruling exists only once written in DECISIONS.md, and one described as in progress does not land, because the tender-pad retyping was recorded as "in progress" and never done (DESIGN-004 finding 2, L2828-2834).
- Send a sandbox escalation to the owner and never answer it yourself, because widening an agent's sandbox is the owner's decision (designer3, 2026-09-24, L616-619; L49-52).
- Use an independent review on any slice that encodes a rule, because FE-010 and F2h reviews each caught a defect the lead's own criterion carried, which no implementer could see (L1990-2007, L1753). The owner may waive it, as for F3.
- Inject defects into a tree before handing it to a reviewer, or say so first, because the FE-010 reviewer watched `OrderPanel.tsx` mutate mid-run (L2037-2046).
- Leave a dispatched task file uncommitted on the lead's branch and edit only the worktree copy afterwards, because committing it in both places makes two PRs add the same file with different content (FE-029 pilot, journal/2026-09-29-kit-004.md).
- Parse a worker's verdict loosely and test the parser on each CLI's real output, because the Codex reviewer wrote `## Verdict: clean` where the dispatcher expected `**Verdict:**` (FE-029 pilot).
- Close a task's panes as soon as its review is in and no round is expected, not at merge, because the owner found FE-029's builder and reviewer panes still open after the clean review (owner feedback, KIT-005).
- When opening a Codex designer by hand in a worktree, pass `-c sandbox_workspace_write.writable_roots=["<main checkout>/.git"]` as the dispatcher does, because a worktree's index lock lives under the main checkout's `.git` and DESIGN-009's designer could not commit without it (2026-09-30).
- After a hand-opened task, write `.agent/runs/<ID>/builder/meta.json` with the author's `cli` before dispatching its review, because without it the dispatcher assumes the builder role's default CLI and picks a reviewer from the author's own family (DESIGN-009, 2026-09-30).
- Before dispatching a task that cites a consult report, make the report reachable from the task branch (merged into `development`, or committed on the task branch as an identical copy before the round that needs it), because PHASE0-003a's reviewer blocked on ARCH-006, which existed only uncommitted in the lead's worktree (2026-10-05).
- Commit a ruling in a separate call, only after the Edit that writes it has returned success, because on FE-037 the Edit was refused (the file had not been read) while the chained commit still ran and recorded only the builder's Handoff under a message claiming a ruling (journal 2026-10-30). **Never put the Edit and the commit in the same batch of parallel tool calls**, and Read a worktree's task file in the session before its first Edit: PHASE1-S7b3's lead note repeated the FE-037 failure that way, and the commit had to be amended before review (journal 2026-11-04, 11-05 entry).
- Count an interactive builder's resume-to-finish as a round when sizing what is left, because PHASE1-S6b's builder stopped on an approval prompt and went idle uncommitted; the resume that finished it was round 2, so the review's F1 had to be fixed in the last round (journal 2026-10-30).
- When a review finds a defect in a pattern a task copied from merged code, grep the source for the same pattern before closing, because S6b's F1 (merge by arrival order) was copied from BO-03's `menu/model.ts`, which had it too (FE-037, journal 2026-10-30).

- When an interactive dispatch's waiter dies at the two-hour limit, write `.agent/runs/<ID>/builder/session` from `herdr agent list`'s `agent_session.value` for that agent (check the `.jsonl` of that name exists under the worktree's `~/.claude/projects` folder) before any `--resume`, because the waiter records the session only when it exits normally; PHASE1-S7b2's waiter was killed while the builder sat on an approval prompt, and the round-2 resume was refused with "recorded session: none" (journal 2026-11-04).

- On an interactive dispatch's exit 4 ("idle without a verdict"), read the pane before resuming, because PHASE1-S8a's builder ended a turn to wait on its own background Monitors over a slow full vitest run; the dispatcher read the idle prompt as a stop, while the CLI would wake itself when a Monitor fired, and a `--resume` would have spent a round interrupting it (journal 2026-11-04, 11-05 entry).

## Builder

- Read the reviewed artifact and the contract, not only the task file, and follow them where they disagree, because seven slices running had a builder catch a wrong task file this way (L2206-2210, L2401-2416).
- Stop and raise instead of building on a wrong premise or scoping a rule back, because `builder16` and `builder19` stopped and `builder13` refused a per-state flag, each saving a rebuild (L1575, L453, L1880).
- Prove each guard red by making the mutation, reading the failure and reverting; the mutation must reproduce the real defect, because the first `I-12` injection hit a non-interactive branch and proved nothing (F2e, L2110-2112).
- Where production reads a fact, tests read the same fact, not a state name, because `TABLE_STATES` filtered by name was one rename from lying (FE-012, L1827-1838).
- Never call `Number()` on money and never fill in an unreviewed value, because `tsc` does not catch `Number()` on a bigint and an invented "applied by" note asserted a fact nobody recorded (L2471-2473, L2009-2022).
- Use `<button>` for acting and `<a>` for going, and `aria-disabled` rather than `disabled` on an off action, because Space does not activate a link (L2418-2441) and a `disabled` control drops out of Tab and out of the reason it is off (FE-024).
- Give each piece of state one owner, and never write `suppliedX ?? localX`, because it is two paths and two review defects (FE-019, L557-564).
- Never run Prettier, because there is no config and it rewrote 541 lines of `orderFixtures.ts` in silence; if it happens, say so (FE-011, L1936-1946).
- Tell the lead you have no browser and do not spend turns looking for one, because `builder17` burned two turns on it (L1212-1218).
- Write the handoff in its slot before reporting done, name every existing test you changed and why, and never loosen a test, because coverage that shrinks looks identical to coverage that held (FE-013, FE-028, L229-234).
- Do not reach into committed work outside the slice; report it, because `builder10` found the wrong-line void and did not touch F2a (L2076-2094).
- Run one simple command per shell call in an unattended run, because FE-029's builder lost five calls to compound commands the allowlist refused (FE-029 pilot).

## Reviewer

- Say what you ran and what you did not, and make no mutation-run claim you did not make, because the F2h reviewer separated "a blind guard" from "an observed bypass" and the lead could trust the rest (L1774-1783).
- Cite the authority that actually carries the rule, because the reviewer corrected `C-1` to `C-2` and `FR-E5` without changing the ruling (L1745-1751).
- Confirm the tree is not moving and note a diff hash either side of your last green run, because a reviewer cannot review a mutating tree (FE-010, L2037-2046).
- Look for one control or value shared across states, hiding the state where it is wrong, because it produced six defects in reviewed work (DESIGN-004, F2g, F2j, F3b, DESIGN-006, DESIGN-008; L2186-2195).
- Re-prove unproven red cases by mutating in memory, without editing a file, because the F3 review cleared F3c's debt that way (L545-550).
- Do not accept a green suite as evidence about the screen when the tests use a path production does not, because `empty` was tested only through the panel's own path (L1684-1689).

## Designer

- Invent, revert, ask: when a constraint and a need collide, draw nothing new and raise it, because DESIGN-005 built a BO-03 state, reverted it and asked (L1358-1367).
- Ship a rule as CSS or a test, not a comment, because A7's "an implementation should gate hover" fixed nothing until it became a media block and a test (L1340-1352, L2558-2566).
- Measure at 1280 by 800 in a browser, not by box-model arithmetic, because DESIGN-006 first clipped the keypad in two states and FE-020's takeover ran off the frame (L422-433, L665-671).
- Do not draw a state the contract forbids: a deactivated table cannot be open (`FR-C8`), and a confirm key cannot be live during lockout (`FR-A5`), because both reached review (L59-63, L2234-2242).
- Raise, do not rule, whether an action is audited or gated, and never make an acknowledgement implicit, because `FR-J3` and `FR-G14` are the owner's contract (DESIGN-006 review, L620-626).
- Give a link the destination its own caption promises, and check the fixture's own navigation across every state, because Try again, Leave payment and Reprint each went somewhere the copy denied (L627-637, L87-98).
- Do not invent a control the PRD does not grant, such as a line note, because DESIGN-007 left Square's note and taxes sections out for that reason (L309-312).
- When the owner reports a merged fix missing, check which commit their dev server serves before suspecting the code, and fast-forward the main checkout as soon as a merge lands, because the owner's Vite on port 5173 runs from the main checkout and on 2026-10-03 it was still serving the pre-FE-035 `development` (journal 2026-10-03).
- After a browser walk reaches a guard state (a sheet not drawn, a refusal, an empty address), keep operating the screen from it, because on FE-036 the walk stopped at "no sheet, frame live" and missed that every later tap also drew nothing; the strong review found it (journal 2026-10-03).
- Before dispatching a reviewer for a hand-opened designer, write `.agent/runs/<ID>/builder/meta.json` with the CLI that actually did the work, because with no recorded run the dispatcher resolves the default Claude builder and picks a reviewer from the designer's own family (DESIGN-012, journal 2026-10-06).
- Test a reviewer's "inferred" browser finding in Chrome before ruling on it, because on DESIGN-012 the reviewer's least certain finding (repeated Escape closes M-6) was real and the most serious, while a later inference of the same kind did not reproduce (journal 2026-10-06).
- Tell a resumed reviewer in its `--message` to write only its report, and check `git status` for any other file before committing the report, because on PHASE0-004 the re-reviewing Codex appended to the builder's Handoff, saying the user had asked (journal 2026-10-06).
- Run `npm ci` in the main checkout after a merge that changes `package-lock.json`, before verify, because after PHASE0-004 merged verify failed on the missing `@node-rs/argon2` (journal 2026-10-06).
- Start `dispatch.sh` only with the Bash tool's background mode, never with `&` inside a foreground command, because on PHASE0-006's round 2 the dispatcher died with the shell while the builder ran on, so nothing closed the pane or recorded the round (journal 2026-10-07).
- Check an architect's illustrative SQL for PostgreSQL's transaction-start `now()` wherever a statement can wait on a lock, because ARCH-007's sample put `now()` after a `FOR UPDATE` wait and the builder copied it (journal 2026-10-07).
- Give a backgrounded `dispatch.sh` the Bash tool's longest timeout (7200000 ms), because the default 30 minutes killed PHASE0-007's dispatcher while its builder sat on a permission prompt; the builder ran on, but nothing then closes the pane or records the run (journal 2026-10-07).
- Read secrets at a terminal on a readline interface of their own, closed before the next question, because one shared interface leaked a hidden PIN to a visible prompt twice, first through Up (history) and then through Ctrl+Y (the kill ring), and muting the output hides neither (PHASE0-007b, journal 2026-10-08).
- Make the lead's or reviewer's real-terminal run part of every task that adds an interactive prompt, because tests through the exported function passed while the prompts were unlabelled and leaked the PIN; only a TTY showed it (PHASE0-007b, journal 2026-10-08).
- Drive a script in a Herdr pane with `send-text` and literal control bytes (`$'\x15'` for Ctrl+U), and wait for each prompt before typing, because `send-keys C-u` is refused and the keystrokes after a failed step fell into the shell and its history (journal 2026-10-08).
- Watch an interactive builder's pane output for change, not only its `blocked` status, because PHASE0-009b's Claude lost its API connection mid red proof, retried ten times and then sat at its prompt for two hours with Herdr still reporting `working` and the mutation still in the source; the lead's watcher now also exits when the pane's text is unchanged for 20 minutes (file changes alone false-alarm during long test runs) (journal 2026-10-09).
- When `npm run verify` times out across many files, run it on `development` the same hour and read `sysctl vm.swapusage` before blaming the task, because PHASE0-009b failed twice in 150 to 990 s with `development` failing the same way on a host with full swap, and both were green in 44 s once the owner restarted Docker (journal 2026-10-09).
- After a `--resume` of an interactive builder, confirm the brief reached its transcript before trusting the round's verdict, because on PHASE1-S1b round 2 the prompt was sent while the resumed CLI was still loading, Herdr reported it idle, and the dispatcher read round 1's `DONE` as the new round's; it now refuses a verdict when the task file and HEAD are unchanged, and re-sends the brief once if the agent is not working within a minute (journal 2026-10-21).
- Copy a lock mode, a constraint or any other binding term into a task file from the accepted ADR's own text, never from memory or a consult's sketch, because PHASE1-S6a's ruling 10 named `FOR KEY SHARE`, the mode ADR-012 rule 14 forbids, and the builder copied it into code and its Handoff; Codex's review caught it (journal 2026-10-29).
- Write a CHECK that requires a column as `col IS NOT NULL AND col BETWEEN …`, because a CHECK passes on NULL and `BETWEEN` on a NULL is NULL; C1 §4.1's sketch and the lead's copy of it both accepted a preset with neither value, and only the builder's "neither" test caught it (PHASE1-S6a, journal 2026-10-29).
- After a builder's round ends `DONE`, read `git status` in the worktree before reviewing, because PHASE1-S6a's round 2 wrote `DONE` with its edits uncommitted and the dispatcher closed the pane; one more resume, only to commit, spent the last round (journal 2026-10-29).
- Spell out test-first in a builder's task file as "run each test against the code before your change and record the failure before writing production code", because S8b's and S8c1's builders wrote their code first under the plain "red first" rule and followed the order at once when a ruling said it this way (S8c1 round 2, S8c2) (journal 2026-11-09).
- Run the baseline `npm run verify` on `development` yourself before writing it into a task file, because S8c1's file quoted S8b's branch-tip counts and the builder's measurement on `development` was the right one (journal 2026-11-09).
- After a task's dependency merges, merge `origin/development` into the lead branch before the next dry run, because the kit reads `depends_on` from its own task files and S8c1's preflight failed with "no single task file for PHASE1-S8b" (journal 2026-11-09).
- When Codex stops on its usage limit, wait for the time its log names and resume the same reviewer session with `--role reviewer --resume`, because a fresh review would re-read everything and S8c2's resumed review kept its place (journal 2026-11-09).
- Fast-forward the main checkout's `development` after every merge and before any dispatch, because `dispatch.sh` cuts task branches from the local `development`, and FE-038 was cut from a `6bf52dc` two merges stale (journal 2026-12-14).
- Give the owner a contract-commit command only as one to run in the Claude prompt with `!`, and say so, because in the owner's own zsh a leading `!` negates the first command and `&&` silently skipped the commit (journal 2026-12-14).
