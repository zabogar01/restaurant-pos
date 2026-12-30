---
id: KIT-008
title: The rules a scan can check are checked by a test across every source folder
category: feature
touches: [money, boundaries]
depends_on: [KIT-006]
owns: [packages/rules/**, package.json, package-lock.json]
status: not-started
cycles: 0
---
# KIT-008 — Written rules that a test can enforce

**Approved by the owner 2026-12-29.** For the Sonnet builder, with a strong Codex review.
The owner waived the architect consult for this task only on 2026-12-30, because it adds tests and changes no application code.
The strong review and the owner's look before the merge still apply.

## Objective

Five rules that are only written down, or are checked in some folders and not others, fail `npm run verify` when broken
anywhere in the source. No application code changes.

## Facts (`development` at `eb29530`; exceptions rechecked at `f764218`)

The project already enforces rules with small tests that read the source, for example `apps/pos/test/money-display.test.ts`
(no `Number(` in the POS), `console-free.test.ts` and `no-invented-values.test.ts`. Keep that pattern. Do not add ESLint: it
brings a dependency and a configuration for five rules we can already express. The gaps:

- **Money conversion.** The POS is fully covered. The back office is covered folder by folder, so a new folder starts
  unchecked. The server and packages have no such scan.
- **Native `disabled` on a button.** Written in `roles/builder.md` only. A search found no button breaking it today.
- **`suppliedX ?? localX`.** Written only; the two matches today are comments.
- **SQL `now()` after a lock wait.** Written in `LESSONS.md` only. One reviewed use exists, `domain/session.ts:102`.
- **Import direction.** Written nowhere. Today apps import packages, `api-client` imports `contracts`, and nothing imports an app.

## What to build

A new workspace `packages/rules`, containing tests only, with one test file per rule:

1. **Doubles:** no `Number(`, `parseFloat`, `parseInt` or `toFixed` in any `apps/*/src` or `packages/*/src`.
2. **Buttons:** no native `disabled` on a `<button>` in either client; `aria-disabled` is allowed.
3. **One owner of state:** no `supplied… ?? …` in either client.
4. **Clock:** no bare `now()` in SQL under `apps/server/src`; `clock_timestamp()` is allowed. Migrations are out of scope.
5. **Imports:** no app imports another app, no package imports an app, and `src` never imports from `test` or `scripts`.

Each file lists its exceptions as file, exact text and reason. Known ones for rule 1, none of them money:
`tables/model.ts:111`, `staff/fit.ts:17`, `http/errors.ts:55`, `config.ts:24`, `http/origin.ts:26`, `domain/throttle.ts:48`
and `:82`, `domain/back-office-credential.ts:161` and `:201`. For rule 4: `domain/session.ts:102` and the `applied_at` default
in `db/migrate.ts:22`. An exception that no longer matches anything fails the test, so the list cannot go stale.

## Rules for the builder

- `packages/rules` gets a `package.json` and a `tsconfig.json` like `packages/money`, and joins the root `typecheck` script.
  The root Vitest config needs no change: its `client` project already picks up `packages/*/test`.
- Write each test first with an empty exception list, and record what it finds. If it finds anything not listed here, do not
  add an exception: report it under BLOCKED with the line.
- Comments and strings that only mention a rule must not trigger it, except SQL text for rule 4.
- Every scan proves that it found files, so a moved folder cannot turn it into an empty pass.
- Existing scan tests stay as they are. **Tests expected to change:** none.

## Acceptance criteria

1. `npm run verify` is green, and the new tests run in the `client` project without a database.
2. For each rule, a deliberate violation in a real source file turned the test red. The Handoff quotes the failure, and the change was reverted.
3. A new folder under `apps/back-office/src` containing `Number(` is caught with no change to the test. Shown red, then removed.
4. Deleting an excepted line makes the stale exception fail. Shown once.
5. `git diff` shows no change under any `src` folder.

## Handoff

_Not started._
