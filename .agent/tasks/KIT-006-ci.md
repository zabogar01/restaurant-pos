---
id: KIT-006
title: Every pull request is checked by GitHub Actions, and development requires it
category: feature
touches: []
depends_on: []
owns: [.github/workflows/ci.yml]
status: active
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
5. **No uploads and no retries.** A flaky test is a finding. Browser artifacts could contain a typed PIN (B-12).

A test that fails only on Linux is reported and ruled on. It is never skipped or loosened to get a green run.

WebKit stays out. The lead still runs `npm run test:e2e:all` before a merge that touches the application.

## Acceptance criteria

1. The workflow runs on its own PR and `ci` is green. The Handoff records each job's time and test counts, and the counts
   match a local run on the same commit.
2. Proved red, on a scratch branch with a draft PR that is closed afterwards: a type error, a failing client test, a
   failing server test and a failing browser test each turn `ci` red.
3. The log contains no value from `db/dev.env`.
4. After the owner's step below, GitHub refuses to merge a PR whose `ci` is red or still running.

## The owner's part

- Approve the pushes this needs: the task branch and the scratch branch.
- After the first green run, make `ci` a required check on `development` and `main` (repository Settings, Branches). The
  lead gives the exact clicks. Leave "require branches to be up to date" off, because it would force a re-run of every
  waiting PR after each merge; the run on `development` catches a bad combination.

**What changes for you:** a PR can no longer be merged the moment it opens. You wait for `ci`, or turn on GitHub's auto-merge.

## Handoff

_Not started._
