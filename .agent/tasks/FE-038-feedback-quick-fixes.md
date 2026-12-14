---
id: FE-038
title: The owner's quick fixes from the 2026-11-18 feedback — "out of stock" for "86", BO-03's header with its rows, sign-in lands on Menu, a help line in BO-04
category: feature
touches: []
depends_on: []
owns: [apps/pos/src/**, apps/pos/test/**, apps/back-office/src/**, apps/back-office/test/**, e2e/**]
status: not-started
cycles: 0
---
# FE-038 — The owner's quick fixes from the 2026-11-18 feedback

**Written** 2026-12-14 by the lead. Source: the owner's feedback of 2026-11-18, sorted by the lead and accepted by the
owner on 2026-12-01 (`.agent/journal/2026-12-01.md`, items 1, 3, 4 and 5), and DECISIONS 2026-12-01 ("The interface
stays in English; the '86' wording becomes 'out of stock' (the function is unchanged)").

## Objective

Four small changes the owner asked for, none of which changes behavior, a route on the server or a contract:

1. **"86" becomes "out of stock" wherever a person reads it**, in both clients. "86" is restaurant slang that the
   owner's staff in Indonesia do not use. The function is unchanged: an item is still marked unavailable and made
   available again exactly as today.
2. **BO-03's column header sits with its rows.** Today BO-03 (Menu) draws the ITEM / BASE PRICE / AVAILABILITY / ACTIONS
   header once, above the first category group, apart from the rows it labels. The owner read it as belonging to
   nothing.
3. **Signing in to the back office lands on Menu (BO-03)**, not on the empty frame. Today the `landing` screen draws
   nothing (`apps/back-office/src/Screens.tsx:71-72`), so a manager who signs in sees a rail and a blank page.
4. **BO-04 (the item editor) explains variants and modifiers in one line each**, because the owner asked "What does a
   modifier do?" and the screen does not say.

## Required inputs

- `apps/back-office/src/menu/copy.ts` (`UNAVAILABLE`, `EIGHTY_SIX`, `eightySixName`, `eightySixing`, and the notice at
  `:153`), `apps/back-office/src/item/copy.ts` (`UNAVAILABLE` and the notice at `:29`, `VARIANTS_NOTE` and its modifier
  counterpart), `apps/pos/src/MenuRegion.tsx:319-341` (the tile's tag and its `aria-label`), and
  `apps/pos/src/OrderPanel.tsx:805` (the line's tag). These are where the lead found the strings; find the rest with a
  search for `86` in both clients' `src/`, and read every hit.
- `apps/back-office/src/routes.ts`, `router.ts` and `Screens.tsx` for the landing.
- BO-03's view in `apps/back-office/src/menu/` for the header.

## Lead rulings (2026-12-14)

1. **What changes, and what stays.** Change every string a person sees or hears: visible text, `aria-label`,
   `aria-describedby` targets, notices, button names, toasts and fixture labels shown in a picker. Keep code identifiers
   (`EIGHTY_SIX`, `tag-86`, `eightysix`, `sheet-item86`), CSS class names, comments, test names and the PRD's term:
   "86" stays the word the code and the contract use (PRD glossary), and renaming them is churn this task does not buy.
2. **The wording.** Use these, adjusting only capitalisation to the place:
   - the tag on a POS tile and on an order line: **"Out of stock"**;
   - the availability shown on BO-03 and BO-04 (today "86 · Unavailable"): **"Out of stock"**;
   - BO-03's action (today "Mark {name} 86"): **"Mark {name} out of stock"**, its progress "Marking {name} out of
     stock…", and its result "{name} is now out of stock." followed by the existing second sentence unchanged;
   - a spoken tile label (today "{name}, {price}, unavailable, 86"): **"{name}, {price}, out of stock"**;
   - any other "86" or "86'd" a person reads: the same idea in the same words ("out of stock", "marked out of stock").
3. **The tag must still fit.** "Out of stock" is longer than "86". On a POS tile and on an order line, the tag must not
   clip, overlap the price or push the remove control out of its place, at the POS's narrowest supported tile. If it
   cannot fit on one line without one of those, stop and write `BLOCKED:` with a screenshot; do not shrink the text
   below the token sizes in `packages/tokens`.
4. **The header.** Each category group on BO-03 carries its own header row directly above its own rows, below the
   category's name, and the single header above the first group is removed. The column names are unchanged. It must
   stay one table per group for a screen reader (a `<th>` per column, in the group's own table), and an empty category
   draws no header.
5. **The landing.** A signed-in manager on `/back-office/` or on a path that names no screen sees BO-03 at
   `/back-office/menu`, by replacing the URL, not by adding a history entry. The `landing` screen may go if nothing else
   needs it; if something does, report what and keep it. Sign-in, re-authentication (M-6) and logout behave exactly as
   today otherwise: a manager who signs in after M-6 returns to the screen they were on, not to Menu.
6. **The help line.** Under BO-04's Variants heading, after the existing note: "A variant is a choice the customer must
   make, such as size." Under Modifiers: "A modifier is an optional extra, such as extra cheese." Keep the existing notes
   and help lines unchanged.

## Acceptance criteria, each with its red proof

1. No user-visible "86" remains in either client. **Proof:** a test per client that renders the screens that showed it
   (BO-03 with an unavailable item, its action, progress and result; BO-04 with an unavailable item; a POS tile and an
   order line for an 86'd item) and asserts the new wording and the absence of `86` in the accessible text. Red: run it
   before the change and record the failure.
2. The tag fits (ruling 3). **Proof:** a screenshot of the narrowest POS tile and of an order line with the tag, saved
   under `evidence/FE-038/` in the worktree and named in the Handoff.
3. BO-03 draws one header per non-empty group, above its rows, and none above the first group alone. **Proof:** a test
   that counts header rows against non-empty groups, red before the change.
4. `/back-office/` and an unknown path, signed in, show BO-03 at `/back-office/menu` with no extra history entry; M-6
   returns to the screen the manager was on. **Proof:** a test for each, red before the change where it is new.
5. BO-04 shows the two help lines. **Proof:** a test, red before.
6. Everything else is unchanged: `npm run verify` and `npm run test:e2e:all` pass, with any test that asserted the old
   wording updated to the new wording and nothing else about it changed.

## Tests expected to change

The explorer's list (2026-12-14), as a starting point; search again, since it says it did not list every POS file:

- **POS "86":** `apps/pos/test/served-menu.test.tsx:122-125`, `menu-region.test.tsx:150-153` (and `:169`'s
  `aria-describedby`), `fire.test.tsx:57`, `:148`, `:257`, `served-item-sheet.test.tsx:220`, `:249` ("marked it 86"),
  and any other test reading `.tag-86`'s text. `off-actions.test.tsx:80`'s `reason: '86'` is a code value, not wording:
  keep it unless the reason is shown to a person.
- **Back office "86":** `apps/back-office/test/item.test.tsx:456`, `:475`; `menu.test.tsx:91`, `:115-122`, `:131-133`;
  `menu-availability.test.tsx:42`, `:90`, `:113`, `:128`; `menu-versions.test.tsx:201`, `:208`, `:217`.
- **End-to-end:** `e2e/tests/menu.spec.ts:236-238`, `e2e/tests/pos-catalog.spec.ts:92-93`, and the helper
  `e2e/support/catalog.ts:93-94`.
- **The landing:** `apps/back-office/test/menu.test.tsx:54-56` and `tables.test.tsx:62-67` (both expect no `h1` at
  `/back-office/`), and `routes.test.ts:12` if the `landing` screen goes.
- **The header:** `apps/back-office/test/menu.test.tsx:97-102` asserts the four header labels; it should still pass,
  per group.

Update expected wording, the landing's expectation and the header's count only. If a test needs more than that changed,
say why in the Handoff.

## Rules

- Touch only the paths in `owns`. Red first for each criterion.
- Format by hand, matching the file; there is no formatter config. One simple command per shell call; use the file
  tools, not `sed -i`, for edits.
- `docs/design/` is the designer's: SCREEN-INVENTORY's copy tables still say "86". Do not edit them; the designer
  updates them in the coming design task. List in the Handoff every copy row you changed, so the designer can match it.

## Baseline

`development` at `a7218cf` (PR #185 merged). Run `npm run verify` and `npm run test:e2e:all` before you start and
state the counts; state them again at the end.

## Out of scope

- BO-03 as an item library (search, filters, row status, a "…" menu): that is the coming designer task.
- Responsive layouts and the accent colour: the coming designer task.
- Renaming code identifiers, CSS classes or the PRD term (ruling 1).
- Anything on the server.

## Commit and report

Commit on `agent/fe-038` only, after verify and `test:e2e:all` are green, with path-scoped `git add`, and never push.
Check that `git status` is clean before you end. Write the Handoff below in full prose: what was done, how each ruling
is met, each criterion's red (the failure read and, for a mutation, reverted), the screenshots, the copy rows changed,
and the real `verify` and `test:e2e:all` output. End with `DONE` or `BLOCKED: <one question>`, then report to the lead
through Herdr as AGENTS.md says.

## Handoff

(The builder writes this.)
