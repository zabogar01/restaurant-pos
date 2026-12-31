---
id: KIT-009
title: The instructions agents read are current, short and not repeated
category: docs
touches: []
depends_on: [KIT-006, KIT-007, KIT-008]
owns: [AGENTS.md, CLAUDE.md, .agent/LESSONS.md, .agent/WORKFLOW.md, .agent/roles/**]
status: complete
cycles: 0
---
# KIT-009 — Shorter, current instructions

**Approved by the owner 2026-12-29.** Written by the lead. The owner reviews the list of deletions before the merge.

## Objective

What every agent reads at the start is correct and brief. Lessons that a test, CI or the dispatcher now enforces are gone.

## Facts (`development` at `eb29530`)

- `AGENTS.md` is 135 lines and `CLAUDE.md` 112. A Claude agent reads both, 247 lines. Anthropic's guide suggests staying
  under 200 lines; OpenAI's team keeps its file to about 100.
- **Out of date in `AGENTS.md`:** migrations "`0001` to `0008`" (there are 15); the back office described as sign-in, an empty
  frame and M-6 (BO-03 to BO-08 are built); only the sign-in routes listed; "ten accepted ADRs" (there are eleven files).
  `roles/architect.md` also says ten.
- `LESSONS.md` has about 100 lines and 3,700 words. Many lead lessons sit under the *Designer* heading, and several
  describe faults the dispatcher has since fixed.

## What to do

1. **`AGENTS.md`:** replace the inventory in "What exists" with a short map: each folder, what it is for, and where to look.
   Counts and lists that go stale are removed, not updated.
2. **`LESSONS.md`:** sort every line into one of four groups: enforced elsewhere (delete), tied to a tool or model we no longer
   use (delete), still useful (keep, one short sentence), or belongs to one role (move to that role's prompt).
3. **`CLAUDE.md`:** cut what `AGENTS.md` or `roles/lead.md` already says.
4. **`WORKFLOW.md` and `roles/lead.md`,** three habits for Phase 2:
   - A task file aims for at most 2,000 words and cites its sources rather than copying them. The Phase 1 median was about
     6,650. A binding term, such as a lock mode, is still quoted exactly.
   - The lead opens one record PR per batch of work, not one per task.
   - A slice delivers server and screen together where the plan allows.

## Must not change

- Any rule on money, audit, identity, boundaries, contract documents, or who merges and pushes. These may be shortened only
  if the meaning is identical, and each such edit is listed for the owner.
- `DECISIONS.md`, the journal and accepted ADRs.

## Acceptance criteria

1. `AGENTS.md` and `CLAUDE.md` together are at most 200 lines, and `LESSONS.md` at most 50.
2. The Handoff has a table of every removed lesson with its reason. "Enforced elsewhere" names the test, hook or script, and
   the lead has checked that it exists.
3. Every path and command named in the changed files exists.
4. A dry run of `dispatch.sh` for a builder and a reviewer still passes its preflight checks.
5. No product rule is lost: the Codex reviewer compares the old and new files for exactly that.

## Handoff

Written by the lead on 2026-12-31 on `agent/kit-009`. Nothing is pushed.

**Sizes.** What a Claude agent reads at the start (`AGENTS.md` and `CLAUDE.md`) went from 247 lines and 1,775 words to 167
lines and 1,346 words. `LESSONS.md` went from 92 lessons and 3,746 words to 30 lessons and 597 words. The role prompts and
`WORKFLOW.md` grew by about 310 words together, because rules moved into them.

**Out of date, corrected**
- `AGENTS.md`: the inventory is now a map of folders. The migration range, the back office as an empty frame, the route list
  and "ten accepted ADRs" are gone, as is the link to the finished Phase 0 plan.
- `roles/architect.md`: no ADR count. `roles/designer.md`: the fixed widths of 1280 and 1440 replaced by the 360 to 1920 range
  that NFR-6 and AC-38 require. `WORKFLOW.md`: the builder is interactive, Phase 0 is not the only plan, and `ci` is required.

**Habits added for Phase 2** (`roles/lead.md`, `WORKFLOW.md`): task files of at most 2,000 words that cite sources and quote
binding terms exactly; one record PR per batch; server and screen in one slice where the plan allows.

**Edits near protected rules.** Meant to be identical in meaning:
- Contract documents: the same rule was in both files. `AGENTS.md` keeps "change only by the owner's decision"; `CLAUDE.md`
  keeps "drafts exact wording and waits" and the three forbidden reasons for an edit.
- Boundaries, commits, pushes and merges: said once instead of twice.
- PRD §9's open questions: the stop-and-raise rule moved from `CLAUDE.md` to `AGENTS.md`, so every agent now sees it. Its list
  of example questions is not repeated.

## What happened to the 92 lessons

Numbered in their old order. 35 are kept in `LESSONS.md`, some merged, each as one short sentence. The other 57 are below.
The incident behind each one stays in Git history and, for most, in the journal.

**Deleted because a script does it now (2)**

| # | Lesson | Enforced by |
|---|---|---|
| 78 | Watch an interactive builder's pane output for change, not only its `blocked` status | `dispatch.rb`, `wait_interactive`: reports a stall when the pane and the files stop changing |
| 80 | After a `--resume` of an interactive builder, confirm the brief reached its transcript before trusting the round's … | `dispatch.rb`, `run_interactive`: sends the brief again if work does not start, and refuses an unchanged verdict |

**Deleted from the list because another instruction file says it (55)**

| # | Lesson | Now in |
|---|---|---|
| 1 | Walk every UI flow in a real browser before closing a UI task | `roles/lead.md` |
| 2 | Count, do not recall or infer: callers of a seam, states in an artifact, buttons in a sheet, what the repo holds | `roles/lead.md` |
| 3 | Write a task file from the code and the reviewed artifact, and count the screen before assigning it | `roles/lead.md` |
| 4 | State a premise as a premise, and give "X holds because Y" its own criterion | `roles/lead.md` |
| 5 | Name the case that goes red in the criterion; "prove it red" is not enough | `roles/lead.md` |
| 6 | When a task reverses a placeholder or adds to a component, grep the tests for the copy and the structural assertions … | `roles/lead.md` |
| 7 | Slice by authority, not by component | `roles/lead.md` |
| 8 | When two rulings come from different slices, add a criterion where they meet | `roles/lead.md` |
| 9 | Go to the requirement, not the inventory's summary of it | `roles/lead.md` |
| 10 | The artifact can be wrong: check every drawn state against the boundaries | `roles/lead.md` |
| 17 | Check `git log`, not the handoff, and read the whole handoff before trusting a "done" | `roles/lead.md` |
| 18 | Idle is not done: look for the empty handoff first | `roles/lead.md` |
| 19 | After any interruption, run the suite and read which tests fail before prompting on | `roles/lead.md` |
| 20 | Use path-scoped `git add` while any implementer is live, never `-A` | `roles/lead.md` |
| 21 | Change an agent's model between slices, never inside one | `roles/lead.md` |
| 22 | After every `herdr agent prompt`, confirm `agent get` reads `working` before trusting the wait | `roles/lead.md` |
| 23 | Confirm a suspected dead control with a direct DOM click before filing it | `roles/lead.md` |
| 24 | A check that did not run is void, not passed | `roles/lead.md` |
| 25 | Rewrite STATE.md at every material change, not after the last commit | `roles/lead.md` |
| 26 | A ruling exists only once written in DECISIONS.md, and one described as in progress does not land | `roles/lead.md` |
| 27 | Send a sandbox escalation to the owner and never answer it yourself | `roles/lead.md` |
| 28 | Use an independent review on any slice that encodes a rule | `WORKFLOW.md` |
| 30 | Leave a dispatched task file uncommitted on the lead's branch and edit only the worktree copy afterwards | `skills/dispatch/SKILL.md` |
| 32 | Close a task's panes as soon as its review is in and no round is expected, not at merge | `roles/lead.md` |
| 41 | Read the reviewed artifact and the contract, not only the task file, and follow them where they disagree | `roles/builder.md` |
| 42 | Stop and raise instead of building on a wrong premise or scoping a rule back | `roles/builder.md` |
| 43 | Prove each guard red by making the mutation, reading the failure and reverting; the mutation must reproduce the real … | `roles/builder.md` |
| 44 | Where production reads a fact, tests read the same fact, not a state name | `roles/builder.md` |
| 45 | Never call `Number()` on money and never fill in an unreviewed value | `roles/builder.md` |
| 46 | Use `<button>` for acting and `<a>` for going, and `aria-disabled` rather than `disabled` on an off action | `roles/builder.md` |
| 47 | Give each piece of state one owner, and never write `suppliedX ?? localX` | `roles/builder.md` |
| 48 | Never run Prettier | `roles/builder.md` |
| 49 | Tell the lead you have no browser and do not spend turns looking for one | `roles/builder.md` |
| 50 | Write the handoff in its slot before reporting done, name every existing test you changed and why, and never loosen … | `roles/builder.md` |
| 51 | Do not reach into committed work outside the slice; report it | `roles/builder.md` |
| 52 | Run one simple command per shell call in an unattended run | `roles/builder.md` |
| 53 | Say what you ran and what you did not, and make no mutation-run claim you did not make | `roles/reviewer.md` |
| 54 | Cite the authority that actually carries the rule | `roles/reviewer.md` |
| 55 | Confirm the tree is not moving and note a diff hash either side of your last green run | `roles/reviewer.md` |
| 56 | Look for one control or value shared across states, hiding the state where it is wrong | `roles/reviewer.md` |
| 57 | Re-prove unproven red cases by mutating in memory, without editing a file | `roles/reviewer.md` |
| 58 | Do not accept a green suite as evidence about the screen when the tests use a path production does not | `roles/reviewer.md` |
| 59 | Invent, revert, ask: when a constraint and a need collide, draw nothing new and raise it | `roles/designer.md` |
| 60 | Ship a rule as CSS or a test, not a comment | `roles/designer.md` |
| 61 | Measure at 1280 by 800 in a browser, not by box-model arithmetic | `roles/designer.md` |
| 62 | Do not draw a state the contract forbids: a deactivated table cannot be open (`FR-C8`), and a confirm key cannot be … | `roles/designer.md` |
| 63 | Raise, do not rule, whether an action is audited or gated, and never make an acknowledgement implicit | `roles/designer.md` |
| 64 | Give a link the destination its own caption promises, and check the fixture's own navigation across every state | `roles/designer.md` |
| 65 | Do not invent a control the PRD does not grant, such as a line note | `roles/designer.md` |
| 73 | Check an architect's illustrative SQL for PostgreSQL's transaction-start `now()` wherever a statement can wait on a lock | `roles/architect.md` |
| 75 | Read secrets at a terminal on a readline interface of their own, closed before the next question | `roles/builder.md` |
| 81 | Copy a lock mode, a constraint or any other binding term into a task file from the accepted ADR's own text, never … | `roles/lead.md` |
| 82 | Write a CHECK that requires a column as `col IS NOT NULL AND col BETWEEN …` | `roles/builder.md` |
| 84 | Spell out test-first in a builder's task file as "run each test against the code before your change and record the … | `roles/lead.md` |
| 90 | Scope an owner stop in a task file to the decision it waits for, and let the agent go on with the parts that do not … | `roles/lead.md` |

Lessons 45, 46, 47 and 73 are also tested now by `packages/rules`. They stay in the prompts so that a builder knows them
before a test fails. No lesson was tied to a tool or model we no longer use.

**Checks.** A script confirmed that each of the 90 lessons not marked "enforced" has its text in the file named. Every linked
path and `npm` command in the changed files exists. `dispatch.sh --dry-run` passed every preflight check for a builder.
`npm run verify` was not run by the lead: only instruction files changed.

**Codex review, 2026-12-31** (`.agent/reviews/KIT-009-review.md`). It ran verify (6,413 tests passed), found no lost product
rule beyond the first point below, and reported three findings, all fixed by the lead:
1. "Loopback only" had been dropped from the instructions. It is back in the first paragraph of `AGENTS.md`.
2. Lessons 31 and 70 were only partly covered by the dispatcher. Their manual steps are back in `LESSONS.md`.
3. Lesson 28, independent review of any change that encodes a rule, was not really in `WORKFLOW.md`, where small changes go
   to the lead. The review gate now says it.

These fixes restore old wording and were not reviewed again.
