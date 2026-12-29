---
id: KIT-006
title: Every pull request is checked by GitHub Actions, and development requires it
category: feature
touches: []
depends_on: []
owns: [.github/workflows/ci.yml]
status: complete
cycles: 0
---
# KIT-006 — Automatic checks on every pull request

**Approved by the owner 2026-12-29.** Built by the lead (the kit is the lead's), reviewed by Codex.

## Objective

A pull request into `development` or `main` cannot be merged until GitHub has run the typecheck, all unit and server
tests, and the Chromium browser tests on it, and all of them passed.

## Why

There is no `.github/` folder, and `development` requires a pull request but no checks. Build PRs add about 1,860 lines at
the median and merge about four minutes after opening, so the owner approves on the agents' word that tests passed.

## Facts (checked 2026-12-28, `development` at `eb29530`)

- `npm run verify` passes locally: 180 files, 6,295 tests, 132 s. The server project has 43 files and 1,002 tests and
  runs one file at a time against one database. The client project has 137 files and 5,293 tests.
- `e2e/tests` holds 73 tests. The harness needs built clients, PostgreSQL and `openssl`; it sets `retries: 0` and
  switches off traces, videos and screenshots on purpose (B-12).
- `npm run db:up` starts PostgreSQL 16 through Docker Compose using the committed `db/dev.env`. No GitHub secret is needed.
- Standard GitHub runners are free for public repositories, and this one is public.
- Current action releases: `actions/checkout` v7.0.1, `actions/setup-node` v7.2.0.
- The owner's machine runs Node 26; `package.json` allows 22 and later.
- Not known: how long the suites take on a GitHub runner, and whether every test passes on Linux. Both have only run on macOS.

## What to build

One workflow, `.github/workflows/ci.yml`:

1. **Triggers:** pull requests into `development` and `main`, and pushes to `development`. No path filter: a required
   check that is skipped can leave a PR waiting forever.
2. **Four jobs that run side by side:** typecheck; client tests (`npx vitest run --project client`); server tests
   (`db:up`, then `--project server`); browser tests (`db:up`, install Chromium with its system packages, `npm run test:e2e`).
3. **One final job named `ci`** that always runs and passes only if all four succeeded. A failed, cancelled or skipped
   job makes it fail. This is the only check the branch requires, so jobs can change later without touching the settings.
4. **Safety:** `permissions: contents: read`; no secrets; actions pinned to a commit hash with the version in a comment;
   a time limit on every job; a new push cancels the older run of the same PR.
5. **No uploaded test output and no retries.** The npm download cache is allowed (review finding 3). A flaky test is a finding. Browser artifacts could contain a typed PIN (B-12).

A test that fails only on Linux is reported and ruled on. It is never skipped or loosened to get a green run.

WebKit stays out. The lead still runs `npm run test:e2e:all` before a merge that touches the application.

## Acceptance criteria

1. The workflow runs on its own PR and `ci` is green. The Handoff records each job's time and test counts, and the counts
   match a local run on the same commit.
2. Proved red, on a scratch branch with a draft PR that is closed afterwards: a type error, a failing client test, a
   failing server test and a failing browser test each turn `ci` red.
3. The log contains no credential from `db/dev.env`: no user name, password, connection address or pepper. (Reworded by the
   lead after review finding 2; it said "no value", which the public database names broke.)
4. After the owner's step below, GitHub refuses to merge a PR whose `ci` is red or still running.

## The owner's part

- Approve the pushes this needs: the task branch and the scratch branch.
- After the first green run, make `ci` a required check on `development` and `main` (repository Settings, Branches). The
  lead gives the exact clicks. Leave "require branches to be up to date" off, because it would force a re-run of every
  waiting PR after each merge; the run on `development` catches a bad combination.

**What changes for you:** a PR can no longer be merged the moment it opens. You wait for `ci`, or turn on GitHub's auto-merge.

## Handoff

### First run (lead, 2026-12-29)

The workflow is in `.github/workflows/ci.yml`. Its first run, 52442549851 on PR #196, was green in 2 minutes 44 seconds:

| Job | Time on GitHub | Result | Local, same tests |
|---|---|---|---|
| typecheck | 35 s | passed | passed |
| client-tests | 97 s | 137 files, 5,293 tests | same |
| server-tests | 152 s | 43 files, 1,002 tests | same |
| browser-tests | 117 s | 76 tests | 76 tests |
| ci | 3 s | passed | |

- **Count corrected.** The Facts say 73 browser tests. That was a count of source lines; Playwright runs 76.
- **Node.** The runner used 26.15.0. The owner's machine has 26.10.0. The workflow names only the major version.
- **Log and secrets (criterion 3).** No user name, password, connection address or pepper from `db/dev.env` appears in the
  log. The database names `pos` and `pos_test` do; they are not secret.
- **Nothing failed only on Linux.** No test or application file was changed.

### Each job can fail (criterion 2)

Four commits on the temporary draft PR #197 each broke one thing. Every time, only that job and `ci` failed, and the other three
passed: typecheck (run 52443011028), client tests (52443396117), server tests (52443779205), browser tests (52444159038).
The PR is closed and its branch deleted.

### Review rulings (lead, 2026-12-29)

Codex reported three findings in `.agent/reviews/KIT-006-review.md`.

1. **Retargeting: accepted and fixed.** The workflow now also runs on `edited`. The cost is a rerun when a title or
   description changes. Skipping the jobs for those edits was rejected, because GitHub counts a skipped check as passed and a
   text edit could then hide a red result. Proved on PR #196: moving it to `main` and back started a run each time. That
   test also showed an edit cancelling a run on the same commit and leaving a red `ci` beside the green one, so only a new
   push now cancels an older run; an edit waits its turn.
2. **Database name in the log: no change.** The names are public in the repository. Criterion 3 is reworded to say credentials.
3. **npm cache: no change.** It holds public packages. The rule was about test output and now says so.

The reviewer's note on result order is also fixed: `ci` now names each result instead of joining them.

The lead checked these small fixes itself instead of asking for a second review. The run on `358c83f` (52444729722) was green
with the same test counts, and its log holds no credential.

Criterion 4 waits for the owner's setting, made after the merge.
