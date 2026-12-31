# KIT-009 review

**Verdict:** findings

## Findings

### 1. The startup instructions lost the loopback-only requirement

`AGENTS.md:9` and `AGENTS.md:18` retain the local machine and HTTPS, but the rewrite removes both “TLS on loopback” from the old map and “single host, loopback only” from the old `CLAUDE.md`. The example URL at `AGENTS.md:32` says how to connect, not which interfaces the server may listen on. A server running on the owner's machine and serving that URL could also listen on a LAN interface. PRD NFR-1 and ADR-010 §5 explicitly rule that out. KIT-009 criterion 5 requires the instructions to preserve that distinction.

Add “Both clients share one HTTPS origin on localhost. The server must reject any non-loopback listener.” to the opening paragraph and record the consolidation in the Handoff. The application itself did not change.

### 2. The dispatcher covers only part of two deleted lessons

`.agent/tasks/KIT-009-trim-instructions.md:90–91` classifies all of lessons 31 and 70 as enforced by script. Under KIT-009 step 2 and criterion 2, the reasons given to the owner need to account for both parts of each lesson.

- For 70, `.agent/bin/lib/dispatch.rb:260–261` supplies the report-only reminder. The one-shot completion path at lines 741–744 accepts the verdict without checking for other edits. A resumed reviewer could again change the builder's Handoff and return a valid report. The remaining `git status` instruction at `.agent/LESSONS.md:31` applies after builder `DONE`, before that edit could occur.
- For 31, `.agent/bin/lib/dispatch.rb:696–705` parses the current verdict forms. It does not test the parser against each CLI's real output. A future parser edit could drop support for a heading-style verdict without a failing regression test.

Keep the two manual steps in the lead instructions and narrow the Handoff claims. Before committing a review, check the worktree for edits outside the report. When changing the parser, test it against actual output from each CLI.

### 3. The cited review gate leaves a gap for small changes that encode a rule

`.agent/tasks/KIT-009-trim-instructions.md:120` says lesson 28 survives in `WORKFLOW.md`. The old lesson at `development:.agent/LESSONS.md:37` required independent review for any slice encoding a rule unless the owner waived it. The gate at `.agent/WORKFLOW.md:85–90` gives trivial changes to the lead. A ten-line change to an order interaction rule with no protected touch and green verification fits the 20-line threshold in `.agent/agents.yaml:222`. The new instructions allow that change to skip independent review without an owner waiver.

Under KIT-009 step 2 and criterion 2, preserve the exception in the lead prompt or review gate and point row 28 to it. If the intent is to retire that exception, show the owner that choice explicitly in the deletion table.

## What I ran and what I did not

- I compared all nine changed files against `development`. Before and after `npm run verify`, HEAD was `6d3b1a7`, development was `3fb6e68`, the worktree was clean and `git diff --stat development` showed 334 insertions and 300 deletions. Typechecking passed and all 6,413 tests in 185 files passed.
- `.agent/bin/dispatch.sh KIT-009 --role reviewer --dry-run` passed. `.agent/bin/dispatch.sh KIT-009 --role builder --dry-run` exited 2 with “task status: 'review'” and “fresh worktree and branch: worktree exists”. Both are expected at review time. I called the same Ruby preflight in memory with status `not-started` and unused branch and worktree names. All ten builder checks passed there. I did not reproduce a successful fresh builder shell run or launch a worker.
- I inspected the resumed reviewer prompt and ran the dispatcher verdict function with three in-memory report strings. It returned 0 for clean and findings and 3 for blocked. These were synthetic examples. I did not run live CLIs or change another file to simulate an unauthorized edit. The failure scenarios above are inferred from the instructions and code.
- I checked the folder map, document links, npm scripts, role configuration, dispatch and hook paths, and local CI workflow. I did not run setup or account-creation commands or query GitHub branch settings. `git diff --check development` reported a new blank line at the end of the task file at line 161.
- I skipped browser and scratch tests because the diff contains only instructions and the task file. There is no changed screen or design artifact.

## Cleared

The startup files total 166 lines (109 and 57), and `LESSONS.md` has 45. All 59 table entries have unique numbers matching the old lessons. The other 33 are condensed into 28 bullets. Both process documents carry the three Phase 2 habits. The designer's size guidance matches NFR-6, AC-38 and the five reference viewports in `docs/DESIGN.md`.

The IDR precision and money conversion rules, secret handling, audit and approval escalation, boundary stop, contract and ADR approval, PRD §9 stop, push permissions and owner-only merge rule remain intact. The contract, accepted ADRs, decisions and journal have no changes.
