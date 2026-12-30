---
id: KIT-008
title: The rules a scan can check are checked by a test across every source folder
category: feature
touches: [money, boundaries]
depends_on: [KIT-006]
owns: [packages/rules/**, package.json, package-lock.json]
status: active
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

## Lead rulings, round 2 (2026-12-30)

On `.agent/reviews/KIT-008-review.md`. Write each regression case first and see it fail. No source file changes, and no new
exception: if a stricter scan finds a real line, stop and report it.

1. **Accepted.** Rule 1 also sees `global.Number(…)` and `globalThis['Number'](…)`. `Number.isInteger` stays allowed.
2. **Accepted.** Rule 4 reads the decoded text, so `\nnow()` is seen. The finding still names the right source line.
3. **Accepted.** Rule 2 treats a spread whose type has a string index signature like the `any` case. A spread typed with
   ARIA props only still passes.
4. **Accepted in part.** Fix the two false alarms: a SQL comment inside a single-quoted literal, and an interpolated
   expression such as `${Date.now()}` (only the template's own text is SQL). **Not accepted:** telling SQL from an ordinary
   message. Reading every string is the safer side, none is caught today, and one that ever is can be reworded or excepted.
5. **Accepted.** Rule 3 treats `props['suppliedStore']` like `props.suppliedStore`.
6. **Accepted.** Rule 5 looks through parentheses and type-only wrappers (`as`, `satisfies`, `!`) around a literal, for
   `import()` and `require()`.

Also add `CURRENT_TIMESTAMP`, `LOCALTIMESTAMP` and `transaction_timestamp()` to rule 4, as your Handoff offered: they are the
same clock. Do not chase further spellings beyond this list. These tests catch mistakes, not someone hiding one.

## Handoff

### What was done

Commit `9b671c1` on `agent/kit-008` adds the `packages/rules` workspace (`package.json`, `tsconfig.json`, one helper in
`test/source.ts`, and one test file per rule: `doubles`, `buttons`, `state-owner`, `clock`, `imports`). It also adds
`tsc -p packages/rules --noEmit` to the root `typecheck` script and the workspace link (seven lines) to
`package-lock.json`. A second commit holds only this Handoff. Nothing was pushed. No file under any `src` folder changed,
and no existing test changed.

### Decisions

- **Sources are parsed, not matched with regular expressions.** The tests use the TypeScript compiler API, which is
  already a root dependency. A comment or a string that mentions a rule is not a code node, so it cannot trigger one.
- **Folders are found on disk.** Every `apps/*` and `packages/*` is scanned at any depth, so a new folder or workspace is
  covered with no edit. Each file also asserts that the known workspaces yielded sources.
- **An exception excuses one line.** It names the file, the whole trimmed source line and a reason. A second identical line
  is still a finding, and an entry that matches nothing fails as stale.
- **Rule 2 uses the type checker.** The back office spreads shared props onto many buttons (`inertProps` in `Menu.tsx`,
  `Presets.tsx` and `Staff.tsx`), so a scan of the attribute name alone would miss the likeliest way to break the rule.
  A spread whose type has `disabled` is a finding, and so is a spread typed `any`, which the scan cannot read.
- **Rule 1 also flags `Number` passed as a value**, such as `.map(Number)`, because it is the same conversion. None exists.
- **Rule 4 reads every string and template in `apps/server/src` as SQL**, with SQL comments removed. Telling SQL from other
  text by keywords would miss fragments such as `'now()'`. The cost is that a non-SQL message containing `now()` would
  fail and need an exception. None exists.
- **Rule 5:** "no app imports an app" and "no package imports an app" cover whole workspaces, tests included; the
  `test`/`scripts` rule covers `src` only.

### Exceptions

Each scan was first run with an empty list. It found the nine lines named in the task for rule 1 and the two for rule 4,
and nothing else. Rules 2, 3 and 5 found nothing. No exception was added beyond the task's list.

### Shown red, then reverted

All in real source files:

- Rule 1: `apps/pos/src/money.ts:15: return m < 0n ? `−${idr.format(-m)}` : idr.format(Number(m));`, and
  `packages/money/src/mutation.ts:4: export const rounded = (amount: string) => parseFloat(amount).toFixed(0);`
- Acceptance 3, a new folder: `apps/back-office/src/mutation-new-folder/total.ts:3: export const total = (amount: string) => Number(amount);`
- Rule 2, literal: `apps/pos/src/PinPad.tsx:142: <button type="button" className="key" disabled={disabled} onClick={() => press('0')}>`
- Rule 2, spread (`disabled: inert` added to `inertProps`): twelve findings, the first
  `apps/back-office/src/menu/Menu.tsx:283: {...inertProps(read === 'loading' || busy)}`
- Rule 3: `apps/back-office/src/mutation-new-folder/total.ts:4: ... suppliedLabel ?? localLabel;`
- Rule 4: `apps/server/src/domain/throttle.ts:39: `SELECT blocked_until IS NOT NULL AND blocked_until > now() AS blocked,`
- Rule 5: `apps/back-office/src/mutation-new-folder/total.ts:1: import { formatAmount } from '../../../pos/src/money.js';`,
  `packages/money/src/mutation.ts:1` (a package importing an app) and `packages/money/src/mutation.ts:2: import { x } from '../test/codec.test.js';`
- Acceptance 4, the excepted line at `tables/model.ts:111` deleted: "every exception still matches a line" failed with
  `apps/back-office/src/tables/model.ts: Number(b.isActive) - Number(a.isActive) ||`

### Verify

`npm run verify` was green on the committed tree: typecheck clean, **185 test files passed, 6385 tests passed**. The five
new files run in the `client` project and need no database (`npx vitest run packages/rules` runs them alone in about
three seconds). The full run waited once for another server test run to release the database. It prints a Vite
`configLoader` warning from `vitest.config.ts`, which this task did not touch. The browser suite (`test:e2e`) was not run,
because no application code changed.

### Found and not fixed (limits of the scans)

- Rule 4 looks for `now()` only, as written. `CURRENT_TIMESTAMP`, `LOCALTIMESTAMP` and `transaction_timestamp()` have the
  same transaction-start meaning and would pass. None is in `apps/server/src` today; adding them is a one-line change if
  the lead wants it.
- Rule 2 does not see a button made with `createElement`, through a dynamic tag name, or disabled by a DOM assignment
  (`element.disabled = true`). No client does any of these on a button today.
- Rule 1 does not see unary `+` or arithmetic coercion of a string.
- The older per-folder scan tests overlap these and were left as they are.
- `AGENTS.md` ("What exists") does not list `packages/rules`. That file is the lead's.

DONE
