---
id: KIT-007
title: The Codex reviewer can run the full test suite and a browser, with no internet access
category: feature
touches: []
depends_on: [KIT-006]
owns: [.agent/bin/**, .agent/agents.yaml, .agent/roles/reviewer.md, .agent/WORKFLOW.md, e2e/playwright.config.ts, .gitignore]
status: in-progress
cycles: 0
---
# KIT-007 — A reviewer that can test for itself

**Approved by the owner 2026-12-29.** Built by the lead, reviewed by the strong Codex reviewer. Not dispatched.

## Objective

A dispatched Codex reviewer runs `npm run verify` and the browser tests itself, against its own databases, and can try the
running app. Its commands reach this machine only, never the internet.

## Why

At least 9 of the 25 Phase 1 review reports say the sandbox refused the database, so the reviewer had to rely on the lead's
results. That weakens the point of an independent review.

## Facts (probed 2026-12-28 with `codex sandbox`, codex-cli 0.180.0)

| Setting | Database | Internet | Chromium inside |
|---|---|---|---|
| Today (`workspace-write`) | refused | refused | does not start |
| `network_access=true` | works | **open** | does not start |
| Permission profile with `network.enabled` and `allow_local_binding` | works | refused | not tried; WebKit did not start |

- Under that profile the typecheck and all 5,293 client tests passed, and 1,000 of 1,002 server tests. The two failures are
  in `apps/server/test/migrate.test.ts`: `tsx` may not open its socket file in the temporary folder (`listen EPERM`).
- A Chromium started **outside** the sandbox by Playwright's `launchServer` was driven successfully from inside it.
- The profile was tested through `codex sandbox -P` with its own config folder. It has **not** been tested through
  `codex exec` with `-c` options, which is how the dispatcher launches a reviewer.
- `POS_TEST_DB_NAME` and `POS_E2E_DB_NAME` can already be overridden from the shell, and the test code refuses the
  development database by name. The two advisory locks are shared, so a reviewer's run and the lead's wait for each other.

## What to build

**Stage 1, the database.**
1. `agents.yaml` gives the Codex **reviewer** the loopback-only profile, for that launch only. No global Codex file is
   edited, and `ask.sh` and every other role keep their current sandbox.
2. The dispatcher gives the reviewer its own two database names and drops only those databases when the round ends.
3. Fix the two `migrate.test.ts` failures through the environment if possible. If not, the role prompt names them as the only accepted failures.

**Stage 2, the browser.**
4. The dispatcher starts Chromium outside the sandbox, on loopback, and closes it when the round ends, including after a
   crash. `playwright.config.ts` connects to it when an environment variable gives its address; without the variable nothing changes.
5. That browser must not become a way around the network rule: it opens `localhost` only.
6. The reviewer may write throwaway browser tests in `e2e/scratch/`, which Git ignores and the dispatcher empties.
7. `roles/reviewer.md` says what is now available, and that "blocked by the sandbox" is no longer an expected result.

## Stop and ask

If `codex exec` cannot apply the loopback-only profile, stop. Do not fall back to `network_access=true`: that opens the whole
internet and is a separate decision for the owner.

## Acceptance criteria

1. From a real `codex exec` reviewer launch: the database connects, and an internet address is refused both by name and by number.
2. `npm run verify` completes in the sandbox, with 0 failures or only the two named above.
3. `npm run test:e2e` completes from the sandbox with the same test count as the lead's run.
4. The outside browser refuses an internet address, by name and by number.
5. After a normal end and after a killed round, no reviewer database, browser process or scratch file is left. The
   development, `pos_test` and harness databases are untouched.
6. A dry run for every other role prints the same launch command as before.
7. The next real review reports its own full test counts.

## The owner's part

This widens an agent's sandbox. The owner approved it on 2026-12-29, with this remaining risk stated: the reviewer can reach every service on
this machine, including the development database, whose login is in the committed `db/dev.env`. The Claude builder already
has that access. The tests refuse that database, but nothing stops a deliberate connection.

## Handoff

_Not started._
