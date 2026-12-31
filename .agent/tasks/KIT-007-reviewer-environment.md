---
id: KIT-007
title: The Codex reviewer can run the full test suite and a browser, with no internet access
category: feature
touches: []
depends_on: [KIT-006]
owns: [.agent/bin/**, .agent/agents.yaml, .agent/roles/reviewer.md, .agent/WORKFLOW.md, e2e/playwright.config.ts, .gitignore]
status: complete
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

Built by the lead on 2026-12-30 on `agent/kit-007`. Nothing is pushed.

**How it works.** `launch.codex.reviewer` in `agents.yaml` holds the loopback-only profile, for that launch only. The
`run.sh` of a Codex review starts `lib/review-env.mjs`, which starts Chromium, checks both sandboxes, and hands over the
browser's address. It removes everything when `run.sh` ends.

**Decisions**
- **The sandbox is tested before every round.** With `network_proxy` off, the same profile opens the whole internet and
  Docker's socket (measured). The round refuses to start unless a direct connection is refused with `EPERM`, so being
  offline does not pass for being sandboxed.
- **The whole Playwright server is sandboxed, not only Chromium.** `page.request` and context proxies connect from the
  server process, so Chromium flags alone would have left a way out. My first rule set still let a context proxy reach
  1.1.1.1; the final one does not, and the check before each round includes that case.
- **The two `migrate.test.ts` failures are gone.** The reviewer gets its own temporary folder, one of the two places where
  it may open a Unix socket. The other is tsx's own, `/private/tmp/tsx-<uid>`, for the harness server, which gets no `TMPDIR`.
- The reviewer no longer has write access to the shared Git directory. It never commits.

**Also changed, outside the objective.** KIT-008's builder could not start: Claude Code 2.1.358 refuses options that follow
a file name in a new folder. The interactive Claude launch now puts the role prompt's path last. The options are the same.

**Evidence, 2026-12-30**
- Inside the profile, through `codex sandbox`: `npm run verify` 180 files, 6,295 tests, 0 failures; `npm run test:e2e` 76
  passed; a scratch test passed. Both suites ran at once, 142 s in all.
- The browser refused 1.1.1.1 and example.com as a page, a request, through a proxy and as a WebSocket. Without the
  sandbox the same page and request attempts connected. TCP, UDP and a write into the worktree were refused too.
- Clean-up, through the real `run.sh` with a stand-in for the model, repeated on the final code. A normal end, a killed or
  frozen browser server, a killed supervisor and a killed `run.sh` each left no reviewer database, process, temporary folder
  or scratch file. With `DROP DATABASE` stalled, everything else went, the log named both databases, the round ended 1 after
  27 s, and the next round removed them. `pos`, `pos_test` and `pos_e2e` were untouched.
- With the worktree's `env.ts` and `pg` changed during the round so that loading either would crash, the retry still
  cleaned up. With `e2e` replaced by a link, nothing behind the link was removed and the round ended 1. A database address
  on another machine was refused before the start.
- With the sandbox deliberately open, the round stopped before the model started, exit 1.
- Dry runs before and after: identical for the builder and docs-writer one-shot launches; the interactive ones differ only
  in argument order.

**Known limits**
- The stated risk stands: the reviewer can reach the development database.
- WebKit is not available to the reviewer. The lead still runs `test:e2e:all`.
- Reviews by Claude (of Codex-built work) are unchanged.
- If PostgreSQL is unreachable when a round ends, or `run.sh` and the supervisor are both killed outright, the two
  databases stay until the task's next round.

**Codex review, 2026-12-30** (`.agent/reviews/KIT-007-review.md`). Its own runs, inside the new environment: 6,295 tests in
180 files and 76 browser tests, no failures. That proves criteria 1, 2, 3, 4 and 7. Four findings:
1. *High, fixed.* A browser server already dead could hang the clean-up. Its end is now recorded when it starts, and every wait is bounded.
2. *High, fixed.* A failed clean-up could be reported as success. Each part is now tried on its own, `run.sh` tries once
   more, and a round that leaves something behind ends non-zero.
3. *Medium, documented.* The test commands connect to `pos` for their lock and to create databases, as they always have.
   Moving that would let a checkout on older code miss the lock. The role prompt now names this one exception.
4. *Low, accepted by the lead.* Criterion 6 does not hold word for word: interactive Claude launches changed in argument
   order. Without it no Claude builder starts.

**Second round** (`47c8d33`). It closed findings 1, 3 and 4 and reported three more in the clean-up, all fixed:
- *High.* The retry ran code from the worktree, which the reviewer can write to, outside the sandbox. The supervisor and
  the retry now take the database address and driver from the main checkout and refuse a server on another machine.
- *High.* A browser that never exited could be reported as gone. Its process id is now recorded outside the worktree, and
  the clean-up succeeds only when that process is gone.
- *High.* A stalled drop blocked everything after it. All parts now run at once, each database on its own connection with
  its own limit, and the whole clean-up ends within 30 seconds.

**Third round** (`f612529`), the last the limit allows. The stalled drop was closed; three findings remained. The owner
decided on 2026-12-30 that the lead fixes and tests them **without another Codex review**, so no other model has checked
these last changes:
- *The retry could run a changed script* when the dispatcher is started from the reviewed worktree. The scripts now run from
  a copy in the run directory, which the reviewer's sandbox cannot write to (checked). A script changed mid-round did not run.
- *Browser identity.* The process record now carries an id that is also on the browser's command line. An unreadable record
  and a failed process lookup each ended the round 1 and kept the record; the next round cleared it. A record pointing at
  another review's browser left that browser running.
- *A host hidden in the database address.* `postgres://…@127.0.0.1/pos?host=…` is refused before the start, and `pg` gets the
  checked host as a value of its own instead of the whole address.

On the final code every earlier clean-up case was repeated, except the hang-up, the tampered `env.ts` and `pg`, and the
linked `e2e`, whose code did not change. Inside the reviewer sandbox: typecheck clean, 5,293 client and 1,002 server tests
and 76 browser tests passed.
