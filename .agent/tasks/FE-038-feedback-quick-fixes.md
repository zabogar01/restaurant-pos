---
id: FE-038
title: The owner's quick fixes from the 2026-11-18 feedback — "out of stock" for "86", BO-03's header with its rows, sign-in lands on Menu, a help line in BO-04
category: feature
touches: []
depends_on: []
owns: [apps/pos/src/**, apps/pos/test/**, apps/back-office/src/**, apps/back-office/test/**, e2e/**]
status: complete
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

## Lead verify (2026-12-14)

- `npm run verify` in this worktree: 180 files, 6289 tests passed. The builder's `test:e2e:all` (152 passed) is taken
  from the Handoff and is re-run by the lead before merge.
- **Ruling on the open question:** the tag wrapping to two lines on the narrowest tile at the largest price, with no
  clip and no overlap (screenshot read), meets ruling 3. The designer revisits tile sizes in the responsive task.
- The two screenshots were moved out of the repository to `../restaurant-pos-wt/evidence/FE-038/`.
- For the reviewer: the builder notes `Menu.tsx`'s table body is one indentation level short after the restructure,
  and that the list caption became a `<p>` above several tables. Judge both.

## Round 2 (lead rulings, 2026-12-14), from the review

The review is `.agent/reviews/FE-038-review.md`. Its one finding, F1, is accepted.

1. **F1 — history arrivals.** Ruling 5 covers every arrival, not only the first load: a signed-in manager who reaches
   `/back-office/` or a path that names no screen by Back or Forward also sees BO-03 at `/back-office/menu`, with the URL
   replaced, not pushed. The unsaved-work decision and M-6 behave exactly as for any other departure: the decision is
   asked first, and only an accepted departure lands on Menu. Stay keeps the screen and its URL as today. Add tests for
   a history arrival at `/back-office/` and at an unknown path, each with no unsaved work, with Stay, and with Discard.
   The departure tests that push `/back-office/` to prove a Back to a blank screen change to expect Menu (or to use a
   real screen as the destination, whichever keeps what each test was proving); list each one you change. Keep the
   `landing` screen only if something still needs it after this; say which.
2. **Indentation.** Re-indent `Menu.tsx`'s table body to match the file, by hand, as its own commit, so the review can
   read the logic diff apart from whitespace.
3. **Red first** for item 1: run the new history tests against the current router and record the failures.
4. Verify and `test:e2e:all` green again; state the counts. The reviewer saw one run of
   `apps/server/test/catalog.test.ts:161` time out at 5,000 ms and pass on a re-run, on unchanged server code; if you
   see it, report it and do not fix it.

Append a *Round 2* section to the Handoff and end it with `DONE` or `BLOCKED: <one question>`.

## Lead verify, round 2 (2026-12-14)

- The lead reviewed round 2 directly (about 100 changed lines outside whitespace, no `touches` flag): `read()` replaces a
  path that names no screen with Menu's on the first load and on Back and Forward; the `landing` screen is gone and the
  compiler confirms nothing else named it. Discard after a held Back reaching Menu by restore-then-push is accepted: it
  is how every other discarded Back behaves, which is what round 2's ruling 1 asked for.
- `npm run verify`: 180 files, 6295 tests passed. `npm run test:e2e:all`: 152 passed (Chromium and WebKit), which walks
  the new wording on BO-03 and on the POS menu in a real browser. The lead did not walk the screens by hand.
- F1 closed. Status complete.

## Handoff

**What I did.** All four changes, on `agent/fe-038`, in one commit (the hash is in `git log`; I cannot write it into this
file before the commit exists).

1. **"86" becomes "out of stock"** wherever a person reads it. Back office: `apps/back-office/src/menu/copy.ts`
   (`UNAVAILABLE` = "Out of stock", `EIGHTY_SIX` = "Out of stock", `eightySixName` = "Mark {name} out of stock",
   `eightySixing` = "Marking {name} out of stock…", `eightySixed` = "{name} is now out of stock. " plus the unchanged second
   sentence) and `apps/back-office/src/item/copy.ts` (`UNAVAILABLE` and `CONTEXT_EIGHTYSIX`, both now begin "Out of
   stock"), plus the comment in `item/facts.ts`. POS: the tile tag and its spoken label in `MenuRegion.tsx` ("{name},
   {price}, out of stock"), the order line's tag in `OrderPanel.tsx`, the sheet notice in `catalog/menuCopy.ts` and in
   `menuFixtures.ts` ("A manager marked it out of stock…"), and three fixture-picker labels in `orderFixtures.ts`
   ("Item out of stock — disabled in place", "Sheet — item out of stock mid-choice", "Fire blocked — out-of-stock pending
   line"). Code identifiers, CSS classes (`tag-86`), comments and test names are untouched, as ruling 1 says.
2. **BO-03 header.** `apps/back-office/src/menu/Menu.tsx` now draws one `<table>` per category group, inside
   `#menu-list > #menu-rows`. Each table's `<thead>` holds the category-name row, then the four-column header row, so the
   header is directly under the name and above its own rows; an empty category draws no header row. Each table is named by
   its `<h2>` (`aria-labelledby`). The single header above the first group is gone. The list caption (`LIST_CAPTION`)
   could not stay a `<caption>` with several tables, so it is a `<p className="menu-caption">` above them (CSS in
   `office.css`). I kept the `#menu-list` and `#menu-rows` ids so the existing helpers still find rows.
3. **Landing.** `apps/back-office/src/router.ts`: `start()` now replaces `/back-office/` and a path that names no screen
   with `/back-office/menu` using `replaceState`, so there is no history entry. I kept the `landing` screen: nine
   departure tests (tables, settings, methods, presets, staff, menu) push `/back-office/` mid-session to prove a Back to a
   screen that draws nothing, and the rail comment says Back can reach it. Only the first load changes. A signed-out
   visitor's URL is replaced too (the router starts before sign-in), so a later sign-in lands on Menu, and M-6 returns to the
   screen the manager was on because nothing in that path was touched (the existing departure and reauth tests, for example
   `menu-departure.test.tsx` "SESSION_IDLE on Save opens M-6…", still pass).
4. **BO-04 help lines.** `OptionSections.tsx` adds a second `<p>` under each heading after the existing note, with
   `VARIANTS_EXPLAINED` and `MODIFIERS_EXPLAINED` in `item/copy.ts`.

**Decisions.** (a) BO-03's availability button label is "Out of stock" (visible) with the label "Mark {name} out of
stock": the visible text stays inside the accessible name, as "86" was. (b) I chose the router, not the sign-in path, for
the landing because it is one place and it satisfies "replace, don't push". (c) Per-group tables instead of a header row
inside a shared `<tbody>`, because ruling 4 says "in the group's own table".

**Red proof.** I stashed only `apps/*/src` (`git stash push -- apps/pos/src apps/back-office/src`, popped afterwards) and
ran `npx vitest run apps/pos apps/back-office` against the updated tests. 42 tests failed, among them every new guard:
`menu.test.tsx` "signing in at the landing…" and "a path that names no screen is replaced by Menu, with no history entry"
(pathname stayed `/back-office/`), "draws one column header per non-empty group…" (`expected [] to have a length of 4`),
the caption/headers test, `item-options.test.tsx` "says what a variant and a modifier are…", `menu-region.test.tsx`
"says out of stock, never 86…", `fire.test.tsx` "tags the pending Steak line “Out of stock”…", the tables and settings
landing tests, and every renamed wording assertion. After the pop the same tests passed. The history-entry guard counts
calls to `pushState` made after the harness's own (`openCounting` in `menu.test.tsx`); I did not run a separate mutation that
makes `start()` push instead of replace, so that one guard is red only against the old router, not against that mutation.

**Existing tests changed, and why.** Wording only, unless noted: `apps/pos/test/{served-menu,menu-region,fire,
served-item-sheet,sheets,off-actions}.test.tsx` ("Out of stock" for "86", the spoken label, the sheet notice;
`off-actions.test.tsx:80`'s `reason: '86'` is the text the test looks for inside the described-by target, which is shown to a
person, so it became `'Out of stock'` — task text said to keep it unless shown; it is shown). `apps/back-office/test/
{menu,item,menu-availability,menu-versions}.test.tsx`. Beyond wording: (1) `menu-versions.test.tsx:208,217` asserted
`not.toContain('86 · Unavailable')` on a row; the row now holds the available item's "Out of stock" button, so it asserts
`not.toContain('Make available')` instead (same intent: the row shows the read's record, not the 86 answer). (2) `menu.test.tsx`
caption/header test: `caption` became `.menu-caption`, and headers are checked per group (12 `th` over three groups);
the "press on Menu from the landing" test became a landing test. (3) `tables.test.tsx` and `settings.test.tsx` start at
`/back-office/` and asserted no `h1`; they now assert `Menu`, and `tables.test.tsx` expects the menu's catalog read before
its own list read (`MENU_READ`); `tables.test.tsx:62`'s test now expects `/back-office/menu`. These two files were not
in the task's list for the landing (only `tables.test.tsx:62-67` and `menu.test.tsx:54-56` were); they failed for the same
reason. `routes.test.ts` is unchanged because `landing` stays. E2E: `menu.spec.ts`, `pos-catalog.spec.ts`,
`support/catalog.ts` (wording; the helper asserts the row's `.menu-availability` span, because the available row's own
button now also says "Out of stock").

**Screenshots (ruling 3).** `evidence/FE-038/pos-tile-out-of-stock.png` (the 150px tile with the largest price,
99.999.999) and `evidence/FE-038/pos-order-line-out-of-stock.png` (an order line), taken by a throwaway Playwright spec
that I deleted. The pre-commit hook refuses `evidence/` for the builder role (not in its owned paths), so the two files are
left untracked in the worktree and `git status` is not clean by exactly that directory; the lead should commit or move them. Measured: the tag stays inside the tile and does not overlap the price. The order line's tag sits on one
line, clear of the amount and the 56px remove slot. **Open question for the lead:** on the narrowest tile with the largest
price the tag does not fit on one line; it wraps to two ("Out of / stock", 45 by 32px inside the 96px tile) with no clip
and no overlap. I read ruling 3's three failures (clip, overlap, pushed control) as the test and did not block; if one line
is required, the tile needs a design decision (a shorter word, or a taller tile), which is the designer's. With ordinary
prices such as 240.000 I did not measure.

**Copy rows changed (for the designer's SCREEN-INVENTORY).** BO-03 availability: "86 · Unavailable" to "Out of stock". BO-03
action button: "86" to "Out of stock"; its name "Mark {name} 86" to "Mark {name} out of stock". BO-03 progress "Marking {name}
86…" to "Marking {name} out of stock…". BO-03 result "{name} is now marked 86. …" to "{name} is now out of stock. …". BO-04
status "86 · Unavailable" to "Out of stock"; BO-04 context sentence "86 · Unavailable. Saving does not make it
available. …" to "Out of stock. Saving …". BO-04 new: variants "A variant is a choice the customer must make, such as size."
and modifiers "A modifier is an optional extra, such as extra cheese.". POS tile tag and order-line tag "86" to "Out of
stock"; POS tile spoken label "{name}, {price}, unavailable, 86" to "{name}, {price}, out of stock"; POS M-2 notice "A
manager marked it 86." to "A manager marked it out of stock.". Three fixture picker labels (listed above).

**Found, not fixed.** (1) The indentation of the table body in `Menu.tsx` is one level short after the restructure; I did
not re-indent about 120 lines of unchanged markup, to keep the diff readable. (2) `docs/design/` still says "86" (the
designer's). (3) A signed-out visitor at `/back-office/` has the URL replaced with `/back-office/menu` before sign-in; harmless
but worth knowing. (4) The first baseline `npm run verify` run overlapped my first source edits, so its 6284 tests are not a
clean baseline (it passed: 180 files, 6284 tests); I did not run `test:e2e:all` before changing anything either.

**Verification.** `npm run verify`: typecheck clean; 180 test files passed, 6289 tests passed (the 5 extra are my new tests).
`npm run test:e2e:all`: 152 passed (chromium and webkit), 0 failed. No formatter was run.

**Next agent needs:** the lead's ruling on the two-line tag on the narrowest tile at the largest price; the designer to
update the copy rows above.

## Round 2

**What I did.** Two commits on `agent/fe-038`: `3e6a265` (F1, the logic) and `b689940` (the re-indent of BO-03's table
body; `git diff -w` for it is empty). This section and its commit follow them.

**F1.** In `apps/back-office/src/router.ts`, `read()` now replaces (never pushes) a path that names no screen,
`/back-office/` among them, with `/back-office/menu`. Both `start()` and the `popstate` handler go through it, so first
load, Back and Forward behave the same. In `popstate` the replacement happens before the unsaved-work guard is asked, and
the guard is then treated as for any other departure: Stay pushes the shown screen's path back, as before, and Discard
goes to Menu. One consequence to judge: after a held decision, Discard reaches Menu through the router's existing
restore-then-push mechanism (the header comment of `router.ts`), so that one path does add a history entry, as every
other discarded Back does. With no unsaved work nothing is pushed.

**The `landing` screen is removed**, because nothing reaches it any more: `routes.ts` (type and `PATHS`), the case in
`Screens.tsx`, and the comments in `Rail.tsx`, `Screens.tsx`, `OfficeApp.tsx` and `e2e/tests/staff.spec.ts`.

**New tests** (`tables-departure.test.tsx`, run for both `/back-office/` and `/back-office/nowhere`): no unsaved work
(URL replaced, no push by the client, Menu shown), Stay (decision first, screen, URL and draft kept), Discard (Menu).

**Red proof.** Against the round 1 router, 4 of the 6 failed: the no-unsaved-work and Discard cases at both paths
(`expected '/back-office/' to be '/back-office/menu'`). The two Stay cases passed, as expected, since Stay already kept
the screen. Mutation: changing `replaceState` to `pushState` in `read()` failed 4 tests (`expected 1 to be 0`): the two new
no-unsaved-work cases and both first-load tests in `menu.test.tsx`; reverted. This also closes the round 1 gap where the
no-history-entry guard had no mutation.

**Existing tests changed.**
- `menu-departure.test.tsx`, "browser Back with a dirty editor…": it starts on Menu, so a blank path would now lead back
  to Menu and prove nothing. It now goes Back to `/back-office/tables` and expects Tables after Discard.
- `tables-departure.test.tsx`: "browser Back with a dirty form…", "browser Back with a clean form leaves without asking"
  and "a status command has no draft…" now expect Menu at `/back-office/menu` in place of no `h1`.
- `settings-departure.test.tsx`, "browser Back with a dirty form…": the same.
- `tables-round2.test.tsx`: the rename case and the every-visit-reads case expect Menu in place of no `h1`; one test
  name and one comment said "landing" and now say "Menu".
- `routes.test.ts`: `landing` left the manifest list and its name, and `/back-office/` joined the paths that name no
  screen.
- Where a test now arrives on Menu I added `await h.settle()`, because Menu reads its catalog when it mounts.
- Other tests that push `/back-office/` as a place to leave to are unchanged and pass.

**Verification** (on the final tree, after the re-indent): `npm run verify`: typecheck clean, 180 test files and 6295
tests passed. `npm run test:e2e:all`: 152 passed. The `apps/server/test/catalog.test.ts` timeout the reviewer saw did not
appear in my runs. No formatter was run.

**Found, not fixed.** Nothing new. The e2e suite has no case for Back onto `/back-office/`; the new cases are jsdom
tests that dispatch `popstate`, not a real browser's history.

DONE
