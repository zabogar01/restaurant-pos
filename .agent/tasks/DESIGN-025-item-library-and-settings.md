---
id: DESIGN-025
title: BO-03 as an item library with categories on their own view, BO-08's switches and idle limits, and BO-05's seat count with its mark on the POS floor
category: ui
touches: []
depends_on: [DESIGN-024]
owns: [docs/design/**, docs/DESIGN.md]
status: in-progress
cycles: 0
---
# DESIGN-025 — The item library, the new settings, and the seat count

**Written** 2026-12-18 by the lead. **Owner:** a Codex designer on `gpt-6.3-astra`, effort high, opened in its own pane
(name `design025`). The review is Claude Opus's (the other family).
**Branch and place:** `agent/design-025`, cut from `development` (at `ebe69d2` or later), in the worktree
`../restaurant-pos-wt/DESIGN-025`. Touch nothing under `apps/`, `packages/`, `db/` or `e2e/`.

This is the second of three design tasks from the owner's 2026-11-18 feedback. DESIGN-024 (merged as PR #188) set the
responsive rules and the Lilac grouping colour; this task draws new content under those rules from the start.
DESIGN-026 (the day-level dashboard) follows; do not draw it here.

Abbreviations, as in earlier design tasks: `I` = `docs/design/SCREEN-INVENTORY.md`, `D` = `docs/DESIGN.md`, `S` =
`docs/design/SITEMAP.md`, `F/` = `docs/design/visual-directions/frost/`, `R` = `.agent/reviews/RESEARCH-square.md`.

## Objective

When this task is done:

1. **BO-03 is an item library** after Square's: one flat table of items with a category column, a toolbar with search
   and filters, an availability pill in each row, a row menu, and variants that expand under their item. **Categories,
   and all ordering, live on their own view.** Every state BO-03 has today survives, moved to where it now belongs.
2. **BO-08 carries the new settings**: a tax switch and a service-charge switch beside their rates, and the two idle
   limits with their bounds.
3. **BO-05 carries each table's recommended seat count**, and **the POS floor (POS-02) shows it on every table**.
4. Every new or changed screen is drawn at AC-38's five sizes under `D`'s *Responsive* rules, and `S` and `I` say what
   is now true.

## Why

- **BO-03.** The owner asked for BO-03 to work like Square's item library (feedback 2026-11-18). The owner accepted
  `R`'s essentials order on 2026-12-01 (DECISIONS): items 1 and 2 — the item library and categories on their own view
  — belong to this task, with no contract change. `R` §1 holds the comparison row by row (1.1-1.3, 1.5, 1.6, 1.8) and
  the screenshots it cites are in `../restaurant-pos-wt/evidence/RESEARCH-square/`.
- **BO-08.** FR-B1 now holds a switch that turns tax on or off and one that turns the service charge on or off, beside
  the rates (approved 2026-12-02), and the two idle limits: POS 1-30 minutes (default 10), back office 15-120 minutes
  (default 60) (approved 2026-12-11). AC-36 and AC-37 test them. `I:972-973` says the current drawing predates them.
- **BO-05 and POS-02.** FR-B2 now gives each table a recommended seat count, a whole number from 1 to 20, which the
  POS floor shows on the table; it is guidance only, never limits an order, and changing it does not affect an open
  order (approved 2026-12-02). `I:870` still says rows show "no seats"; that line is now wrong.

## Required inputs

Read these, in this order.

1. The contract, for meaning: FR-B1, FR-B2, FR-B4, FR-B6, FR-C1 to FR-C8, FR-A2, FR-A2b, FR-J3, AC-12, AC-35, AC-36,
   AC-37, AC-38, NFR-6, and the money-rules sentence on `r` and `s` added with FR-B1 (`docs/PRD.md`).
2. **`D`'s *Responsive* section** (`D:853` onwards) whole, and `F/responsive.html`, `responsive.css`, `responsive.js`:
   the size classes and patterns you must apply. Also `D`'s *Colors* (Lilac `--frost-group`) and the shared
   back-office patterns (`D:1544` onwards).
3. **BO-03 as it stands:** `I:724-776`, `S:279-291`, `F/back-office/menu.html`, `menu.js`, `menu-states.js`,
   `menu.css`, and the Handoff and rulings in `.agent/tasks/DESIGN-019-menu.md`. BO-04 (`I:777` onwards,
   `F/back-office/item-editor.*`) only where Duplicate opens it.
4. **BO-08:** `I:962` onwards, `S:330` onwards, `F/back-office/settings.*`, `.agent/tasks/DESIGN-018-settings-and-tenders.md`.
5. **BO-05 and POS-02:** `I:853-880`, `S:304` onwards, `F/back-office/tables.*`, `.agent/tasks/DESIGN-017-tables.md`;
   `I:140` onwards (POS-02) and `F/pos/floor.html`.
6. **DESIGN-024's Handoff** (`.agent/tasks/DESIGN-024-responsive-and-accent.md`, from `## Handoff`): what the
   responsive drawings of BO-05, BO-08 and POS-02 already settled.
7. `R` §1 (BO-03) and §3 (tax and service charge), for reference. The owner wants Square's ease, not its look.

## What to draw

### Part A — BO-03, the item library (Items view)

1. **Flat table** (`R` 1.1): one row per item — name, category, price, availability, and the row menu. No image
   column (we have no images). Sort is by name unless you find a reason the category order reads better; say which
   and why. A long menu must stay usable: the table header stays visible while scrolling.
2. **Toolbar** (`R` 1.2): search by item name; a category filter; a status filter reading *Active* (default),
   *Archived*, *All*; an availability filter (*All*, *Available*, *Out of stock*) — lead's ruling: a reading filter
   only, no new function. No "All filters" drawer. Draw the no-match state (search or filters leave nothing), distinct
   from the true empty menu.
3. **Availability pill** (`R` 1.3): the row's availability is a pill that opens a choice of *Available* and *Out of
   stock*, replacing today's row action. It is the same function as today's (FR-B6, C5, C6) with FE-038's copy
   exactly (`I:728-733`): keep the accessible names, the pending and success sentences, and the three-second
   consequence for the floor. Archived items show their availability but cannot change it (as today).
4. **Variants expand under their item** (`R` 1.5), read only: each variant's name and its price delta as BO-04 shows
   it. **No availability per variant** (owner, 2026-12-02: availability stays a property of the whole item, FR-C5).
   An item without variants has no expander.
5. **Row menu** (`R` 1.6): *Edit*, *Duplicate*, *Archive* (*Restore* for an archived item). Nothing else.
   **Duplicate** opens BO-04's create with the item's fields, variants and modifiers copied and a name you propose
   that respects BO-04's name rules (length, *name in use*). Nothing is written until the manager saves in BO-04; the
   departure guard applies as in any create. Say how the copied item's availability starts.
6. **Archived categories.** An item in an archived category is hidden from the POS without its own status or
   availability changing (`I:744-746`). The flat table must make that visible on the item's row, and the status
   filter must say where such items appear.
7. **Every existing BO-03 state that concerns items** survives here: empty (B-24, now "create a category first" with
   a route to the Categories view), loading, read failure with Try again, overflow, the archive and restore walks with
   *name in use*, pending, saved, definite failure, outcome unknown, *partial list — may be out of date*, M-6 over an
   inert view, BO-01 with a draft held, and the Phase 4 refusal note (FR-G13).

### Part B — BO-03, the Categories view

1. **Categories on their own view** (`R` 1.8), reached from BO-03 without a new rail entry. Lead's ruling: BO-03
   keeps its screen ID and becomes two views, *Items* and *Categories*, under the rail's *Menu*; propose the switch
   between them (tabs, a segmented control, or another pattern already in `D`). If you find this cannot work without
   a new screen ID, stop and ask before drawing one.
2. The view lists categories with their item counts and status, and holds **category create, rename, archive and
   restore** with every state they have today (local invalid name, *name in use*, archived categories retained).
3. **All ordering moves here**: category order, and item order within a category (the order the POS menu shows),
   with Move up, Move down and Save order, and the *catalog changed* walk (`CATALOG_CHANGED`: nothing saved, draft
   kept, Keep my changes or Use current menu) as today. Say how a manager reaches one category's items to reorder
   them.
4. **One category per item, no nesting** (FR-C1; `R` 1.8). No category tree, no multiple categories.

### Part C — BO-08, the switches and the idle limits

1. **Tax and service-charge switches** beside their rates (FR-B1). A rate is kept while its switch is off and comes
   back when the switch is turned on: draw how an off switch shows its kept rate (still visible, not editable, or
   editable — choose and say why). The switches save with the rates as one new settings version (FR-B1), so they join
   the existing rate change confirmation. That confirmation must say plainly what the owner accepted on 2026-12-02:
   **turning tax off removes the tax line from orders opened afterwards but does not lower their prices** (the nett
   model: prices include tax), and **turning the service charge off lowers the total of orders opened afterwards**.
   Orders already open keep what they opened with (AC-36). Draw both switches off, both on, and one of each.
2. **Do not imply a legal position on the service charge.** The owner rules on Pergub 35/2024 Pasal 8 before a
   non-zero service charge is used on an order (DECISIONS 2026-10-09); nothing on BO-08 may say or suggest the
   setting is compliant or required.
3. **The two idle limits** in their own section (FR-B1, AC-37): POS idle limit in whole minutes, 1-30, default 10;
   back-office idle limit in whole minutes, 15-120, default 60. Local refusals for empty, not a whole number and out
   of range, each naming the range. The saved state must say that **the new limit applies to sign-ins after saving**
   and that sessions already signed in — the manager's own included — keep the limit they signed in under.
   **Lead's proposal, for the architect to confirm in the Phase 2 plan:** the idle limits are not part of the
   settings version (they govern sessions, not orders), so draw them with their own Save and their own pending,
   saved, unchanged, failure and outcome-unknown states. If you see a reason they should save with the rates, say so
   in the Handoff; draw the separate section either way.
4. The first-run state (`I:978`, no settings version) now also shows the switches and idle limits: draw what they
   show before version 1 exists (lead's reading of FR-B1: the switches start on, the idle limits show their
   defaults).

### Part D — BO-05's seat count and the POS floor's mark

1. **BO-05:** the create and edit form gains *Seats* (recommended), a whole number from 1 to 20, with local refusals
   naming the range. The table list shows the seat count beside the label. Replace `I:870`'s "no seats" with what is
   now true. The contract gives no default: draw the create form with the field empty and required, and propose in
   the Handoff whether a prefilled value would be better.
2. **The form says it is guidance:** a short help line that the count never limits an order and that changing it does
   not affect an order already open (FR-B2).
3. **POS-02:** every table on the floor shows its seat count, in every table state the floor draws (free, open, after
   close, day closed, overflow), at the five sizes, without crowding out the label or an open order's figures. It is a
   mark, not a control, not a warning, and it never changes colour with how many people are seated (no guest count is
   captured; owner, 2026-12-02). Give it an accessible name that reads naturally after the table's label.

### Part E — every size, and the documents

1. Draw at AC-38's five sizes (360×740, 768×1024, 1024×768, 1280×800, 1920×1080), reachable with DESIGN-024's
   `?size=` control: BO-03's Items view (with a row expanded and with the availability choice open), BO-03's
   Categories view (reordering), BO-08 (the switches with the confirmation open; the idle-limits section with a
   refusal), BO-05 (the form with *Seats*), POS-02 (the floor with seat marks). Add them to `F/responsive.html`.
2. On a phone, the item table follows `D`'s rule for dense tables; say which columns a phone row keeps and where the
   rest go. The availability pill and the row menu stay reachable with touch-size targets.
3. Update `S` (BO-03's subtree, BO-05, BO-08, POS-02 where needed) and `I` (BO-03, BO-05, BO-08, POS-02) so that each
   new state and copy row is listed, and nothing they say contradicts the drawings.

## Constraints

- *Invent, revert, ask:* draw nothing the PRD, `I`, `S`, `R` items 1-2 or the rulings above do not grant. A behaviour
  change a screen seems to need is a question for the lead, not a design choice. **Out of the BO-03 drawings, until
  the owner rules otherwise:** bulk select, images, units, import and export, quick create, a column chooser, a
  timed out-of-stock reset (`R` 1.4, Phase 2 plan), kitchen name and the POS speed switches (`R` items 4-5).
- Light only. Frost's palette (with Lilac `--frost-group`), type and spacing stay. No raw colour, size or weight; any
  new token registered in `D`'s front matter and listed in the Handoff. `npm run verify` green if anything under
  `docs/design/tokens/` changed; `packages/tokens/test/tokens.test.ts` must pass unchanged.
- **Checks.** `docs/design/checks/design012.cjs` to `design024.cjs` must still pass, except assertions this task
  supersedes on purpose (most likely in `design017.cjs`, `design018.cjs` and `design019.cjs`): change such an
  assertion only to match the new drawing, name every one you change and why in the Handoff, and never loosen an
  unrelated assertion. A new `design025.cjs` measures the screens in Part E at the five sizes (no horizontal page
  overflow, no clipped control, touch targets at `D`'s minimum) and walks the new keyboard paths (the view switch,
  search and filters, the availability choice, the expander, the row menu, the switches, the idle fields, *Seats*).
  **The lead runs the check scripts:** ask through Herdr
  (`herdr agent prompt lead "design025: please run <script>"`) and wait.
- Evidence goes to `../restaurant-pos-wt/evidence/DESIGN-025/runN/`, outside the repository.
- Stop for the owner only on a decision that is the owner's (a contract question, a behaviour no ruling grants).
  Anything else you decide, say why, and list in the Handoff.

## Acceptance criteria

1. BO-03's Items view has the flat table, toolbar, availability pill, expandable read-only variants and row menu of
   Part A, with every item state of Part A item 7, at the five sizes.
2. BO-03's Categories view holds category management and all ordering with every state of Part B, and no category
   control remains in the Items view other than the category filter and column.
3. BO-08 draws both switches with the confirmation wording of Part C item 1, the idle limits with their bounds,
   refusals and saved wording, and the first-run state, at the five sizes.
4. BO-05's form and list carry *Seats* with its range and help line; POS-02 shows the seat mark on every table in
   every floor state, at the five sizes.
5. `design025.cjs` passes on the lead's run; `design012.cjs` to `design024.cjs` pass, with every changed assertion
   named.
6. `S` and `I` match the drawings; `I:870`'s "no seats" is gone; `I:972-973`'s "the current drawing predates them" is
   gone.
7. The Handoff maps every item of Parts A to E to where it is, and lists every question raised and not ruled, each
   with a proposed answer.

## Out of scope

- The dashboard (DESIGN-026). BO-09, BO-10 and BO-11.
- BO-04's own fields and layout, beyond Duplicate opening its create.
- The POS speed switches, kitchen name and the timed out-of-stock reset (Phase 2 plan, `R` items 4-6).
- The live conflicts in `.agent/STATE.md` (`floor.html:48`'s `dayclosed`, Release on POS-04): leave `floor.html`'s
  existing states as they are apart from the seat mark.
- Building anything. The builder tasks follow the review.

## Reporting

Commit on `agent/design-025` only, with path-scoped `git add`, and never push. Commit as you finish each part, so the
work survives an allowance limit. Write the Handoff below in full prose, ending with `DONE` or
`BLOCKED: <one question>`. Then run exactly one of:

    herdr agent prompt lead "design025: DESIGN-025 done — <one line>"
    herdr agent prompt lead "design025: BLOCKED — <question>"

## Handoff

*(The designer writes this.)*
