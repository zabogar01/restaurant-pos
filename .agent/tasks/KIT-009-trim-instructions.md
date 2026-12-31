---
id: KIT-009
title: The instructions agents read are current, short and not repeated
category: docs
touches: []
depends_on: [KIT-006, KIT-007, KIT-008]
owns: [AGENTS.md, CLAUDE.md, .agent/LESSONS.md, .agent/WORKFLOW.md, .agent/roles/**]
status: active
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

_Not started._
