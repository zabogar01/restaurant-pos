---
id: DESIGN-025
title: BO-03 as an item library with categories on their own view, BO-08's switches and idle limits, and BO-05's seat count with its mark on the POS floor
category: ui
touches: []
depends_on: [DESIGN-024]
owns: [docs/design/**, docs/DESIGN.md]
status: complete
cycles: 1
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

## Lead review of round 2, 2026-12-21

A lead review instead of a re-review: every fix was ruled in detail (R1 to R9). The Round 2 Handoff maps each ruling to
its place; spot-checked in the drawings: R1 and R8's sentences (`settings.js:150-156`), R4's blank "Choose a category"
(`item-editor.js:90`, `:123`), R9's stale rail note gone. The BO-04 responsive frame was agreed under Part A item 5,
with BO-04's fields, order and desktop layout unchanged. Lead run 12 on the final drawings (`dc6c68a` changed only
this file after it): `design025.cjs` 1221 checks, 345 measurements, 0 failures; `design020.cjs` 755/755;
`design024.cjs` 87 measurements, 0 failures. Run 11: `design017.cjs` 366, `design018.cjs` 853, `design019.cjs` 1083.
The remaining earlier scripts passed in runs 8 to 10 on this work. Lead `npm run verify` on the final tree: 180 files / 6295 tests green. Accepted: **complete.**

## Lead rulings, 2026-12-21, round 2 (from `.agent/reviews/DESIGN-025-review.md`)

The review found nine things (four medium, five low) and no broken boundary. Each is ruled below; R1 to R9 match the
review's findings 1 to 9. Fix all nine in one round, commit, add a *Round 2* section to the Handoff mapping each ruling
to where it is, and ask the lead to run `design025.cjs` and any earlier script you change.

- **R1 (accept).** At a previous service-charge rate of 0, *replace* the off sentence, do not append to it: "The service
  charge was 0%, so turning it off does not change the total of new orders." When the same edit also changes the rate,
  the sentence must say which rate it means. An alternative row in `I`, and an assertion in `design025.cjs`.
- **R2 (accept the proposal, for the architect to confirm).** The idle-limit command carries the two values the form
  was read from; the server refuses it if either has changed since. Draw one stale state reusing the settings pattern
  (current values beside the draft, then Keep my changes or Use current settings), register it, and add the question
  with this proposed answer to the Handoff's decisions for the Phase 2 plan. Keep sending both limits.
- **R3 (accept).** After an unknown outcome whose reread also fails, withhold both values everywhere (the read view
  included, after Discard), offer Try again that repeats only the read, and register `idle-unknown-read-failed` in
  `settings.html` and the manifest.
- **R4 (accept).** New item preselects a category only when the category filter names an *active* category; otherwise
  BO-04 opens on "Choose a category" with its existing refusal. Change `item-editor.js:33`, `:36`'s `mains` fallback
  and the `I` sentence to match.
- **R5 (accept).** Add the item states the review lists (loading, read failure, `items-partial`, item archived,
  restored and refused restore, pending, definite failure and unknown outcome of an item command, marked out of stock,
  made available, the Phase 4 refusal) to `design025.cjs`'s five-size `menu` list, with the measurement count raised.
- **R6 (accept).** The expander's accessible name begins with its visible label: "3 variants for Burger" (DESIGN-019
  F6). Assert it.
- **R7 (accept).** BO-05 validates both fields on Save, shows both messages and focuses the first invalid one; draw a
  state with both empty.
- **R8 (accept).** Switching on gets its effect stated too. Service charge on: "Turning the service charge on adds it to
  new orders and raises their total by the charge", with R1's exception at a rate of 0. Tax on: "Turning tax on shows
  the tax line on new orders. Prices include tax, so they do not go up." You may tighten the wording; keep the meaning
  and make no legal claim.
- **R9 (accept both).** Returning from BO-04 keeps the search and filters; when the edited row no longer matches, focus
  goes to its named result, as `I:756-757` does for row actions. State it in `I`. Remove the stale "Phase 1 rail" note
  at `settings.html:115`.

## Lead verification, for the reviewer (2026-12-21)

The reviewer cannot read `../restaurant-pos-wt/evidence/`, so the lead's runs are quoted here. All ran headless
Chrome on the host, on battery, under `caffeinate -dims`; the host was slow, which explains the timeouts below.

- **Committed drawings match the checked tree:** every file in `7870045` other than this task file was last modified
  before run 10 ended.
- **`design025.cjs`:** run 8, 826 checks, 0 failures; run 10, 831 checks (200 measurements), 0 failures.
- **Earlier scripts on this work:** run 8 passed 014 (287), 016 (399), 017 (362), 018 (837), 019 (1083), 021 (543),
  022 (691), 024 (87 measurements, 0 failures); 013 (371) and 020 (754) passed on a retry after a timeout. Run 9
  passed 012 (439); run 8's one 012 failure was the timing assertion "N3 lockout announcement does not tick", and
  012 also timed out on untouched `development` in run 9. Run 10 passed 018 (837) and 023 (1946); 023 had timed out
  in runs 7 to 9 and also on untouched `development` in run 8.
- **Check changes the lead read:** `design017.cjs` (label reads move to `.table-name`; creates fill Seats with 4) and
  `design019.cjs` (selectors follow the two views; sticky header scoped to `#item-table`); the Handoff names the
  rest. Judge for yourself whether any assertion was loosened.
- **`npm run verify`:** the designer reports 180 files / 6295 tests green; the lead's own run is in progress and its
  result: 180 files / 6295 tests green at `7870045` (lead, 2026-12-21).

## Handoff

### Changes and decisions

I worked as design025 on `agent/design-025`. The drawings under
`docs/design/visual-directions/frost/` use the existing Frost tokens and the
shared office frame. There are no new tokens, application changes, server
commands or stored credentials. All records are illustrative. As in DESIGN-020,
the local BO-04 links carry review snapshots. A builder should use authoritative
reads and answers in their place. These drawings exercise copy and interaction,
including the three-second consequence. They do not measure a live POS poll,
perform an audit write or establish a session deadline.

**A1–2, A6 (170a76e).** In `back-office/menu.html`, `menu.js` and `menu.css`,
Items sorts by name so a manager can look up an item without knowing its POS
position. Ties use stable identity. Category, item status and availability are
independent reading filters combined with a case-insensitive name search.
Active is the initial status. The other two filters start at All. The sticky
header remains over the scrolling records in `overflow`. The `no-match` state
keeps the filters available. The `empty` state instead directs the manager to
Categories. The first category enables New item on Items. An active category
filter supplies its initial category, otherwise the first active category in
display order does. The selector in BO-04 remains editable. An archived
category keeps its items under their own status, with the reason they are
hidden beside the category. The inventory lists the exact copy.

**A3–5.** Open `availability`, `expanded`, `row-menu` or `archived` from
`menu-states.js` and the matching gallery manifest. I used inline disclosures
because a choice below the subject can wrap without covering another control.
Escape returns to the opener. The current stock choice is disabled. Available
is the visible reverse choice requested here and “Make available {name}” is
its FE-038 accessible name. Both directions retain the pending and success
sentences, including the hidden-item exception. A3 explicitly supersedes
DESIGN-019’s archived-item toggle. An active item in an archived category still
has the pill. Variants have only names and changes in whole rupiah. The
expander disappears at zero.

Edit, Duplicate and Archive or Restore are the only row actions. The visible
Actions button takes return focus because Edit is inside the closed disclosure.
When a filter removes a changed row its named result takes focus instead.
Duplicate uses `item-editor.js` to open an unsaved create against a blank
original. It copies the base price, active category and both ordered lists
with fresh draft identities. An archived category requires an active choice.
The name takes the first free suffix “ (copy)”, “ (copy 2)” and so on after
shortening the source within 64 Unicode code points. Check active names across
categories, including hidden ones. BO-04 still handles a later name conflict.
A copy starts active and available on Save like an ordinary create because availability
is a separate item command. The draft says so before Save. Discard returns
to the source. Part E retains local source changes through that round trip so
a second copy sees the first name and a source marked out of stock stays so.

**A7.** `loading`, `error`, `items-partial`, `item-archived`, `item-restored`,
`duplicate-item-restore`, `eightysix`, `available` and `leaserejected` cover the
list, results and Phase 4 exception. A refused restore exposes both records
under All. The pending, failure, unknown and session prefixes still exercise
each state command. `items-reauth` and `items-ended` hold the item search at
the two gates. A category draft can also be held while viewing Items.

**B1–4 (eba85d7).** The two pressed buttons stay under Menu because neither
view needs a new rail destination or screen identity. `categories` shows
one flat list, with totals that include archived items and an active subtotal
where different. Categories owns New category, Rename, Archive, Restore,
Reorder categories and each active category’s Reorder items. The last opens
that category’s numbered active items directly. Both scopes keep the
two-record and complete-read requirements. Each item has one category.
The category, rename, invalid, duplicate, archive, restore, stale, departure
and session fixtures from DESIGN-019 remain registered. Try
`reorder-items-stale` and `reorder-categories-stale` for the two explicit
decisions after a refused Save order. Neither decision sends an order.

Switching views keeps a category draft in memory and marks the return button
“Categories · Draft”. This preserves DESIGN-019 F7 for an urgent availability
change while keeping the category editor off Items. The single command slot,
version continuity, pending lock, guard for scope changes, and decision before
departing remain in force.

**C1–4 (efc715e).** In `back-office/settings.*`, `edit`, `switches-off`,
`tax-off` and `service-off` show the four combinations. I kept both rates
editable while off so a manager can prepare a rate without applying it and
can complete the required blank rates at first run. `confirm-switches` shows
the order boundary, unchanged tax-inclusive prices and the service-charge
reduction. At a prior rate of zero the copy explains why the amount stays
the same. Both switches participate in validation context, dirty state,
pending, comparison, confirmation and the single versioned Save. The screen
makes no legal claim about service charge.

Idle limits have their own Change, Save and Cancel within the existing
one-form and one-command rules. See `idle-edit`, `idle-empty`, `idle-format`,
`idle-range`, `idle-pending`, `idle-saved`, `idle-unchanged`, `idle-failure`
and `idle-unknown`. Validate trimmed digits and inclusive bounds locally.
The inventory records all new wording. The saved result explicitly includes
the manager’s current session. `first-run` shows 10 and 60 minutes before
version 1, both switches on, rates blank and IDR with zero decimal places.

**D1–3 (b142413).** In `back-office/tables.*`, `create` starts with Seats
empty and required. `rename` and `rename-inactive` include the stored value.
The label cell carries the count to preserve the three-column phone layout.
`seats-empty`, `seats-format` and `seats-range` show the distinct local
refusals. The help line applies to new and open orders. I recommend keeping
the blank start. A guessed party size can put wrong guidance on every table.
In `pos/floor.html` all 59 links across the four table grids have a text
mark and a spoken count immediately after the label. Singular and plural
are distinct. The count wraps intact, carries no independent action or
occupancy colour and remains stable after close. I left day-closed behaviour
and the existing order figures alone.

**E1–3.** In `responsive.html`, the Items, availability, Categories, switches,
idle, Tables and floor links open all five AC-38 sizes. Each has a live
window link. Below 1024 the item table keeps Item, Availability and Actions.
The category, hidden reason and full price move below the name. The expanded
row spans those three columns. Phone row actions and expanders have at least
48px in each dimension. `docs/DESIGN.md` records the layout and interaction
rules. `SCREEN-INVENTORY.md` gives states, field bounds, results, copy and
return targets. `SITEMAP.md` puts the two views under BO-03 and updates BO-05,
BO-08 and POS-02.

### Earlier check changes

- In `design017.cjs`, the longest stored label, subject-correct editor,
  save to own row, Discard, explicit save after resumption, Stay with a held
  response, F4 session success and F5 unchanged longest label checks now
  read `.table-name`. The first cell also contains the count. The trimmed
  first create and the late create before and after Discard enter four seats
  to reach the same save paths. Their previous expectations stand.
- In `design019.cjs`, the per-row price and availability count uses one pill
  or one read-only value. The sticky header is scoped to the item table
  because the category table stays mounted. The every-row Edit identity,
  availability, reversal and archive/restore walks select All, open Actions
  or choose the enabled stock option. The archived case asserts no stock
  opener. F2 retains the hidden success check on Apple Pie. Winter Stew
  instead exercises the read-only rule. F6 tests the same spoken names on
  the two choices. The one-command assertion covers both tables.
- The same script now opens Categories for first category, minimum reorder
  scope, rename and cancel, reorder, category archive and restore, kitchen
  departure and F1’s contiguous and skipped answers. First item requires
  exactly one visible New item after switching back. F7 and round 3 use
  the switch and Actions for archive during a rename or after an unknown
  result. F7 also checks that Make available acts without opening a guard. The F7 draft
  assertion checks the retained value, hidden editor and visible Draft
  indicator, then returns to Categories and saves at the expected version.
- In `design020.cjs`, subject-correct Edit including archived rows, clean,
  saved and unchanged return, 64-character names and the overlong refusal
  now use the row menu. The three return-focus checks expect Actions.
  First creation goes through Categories and back to Items, then verifies
  Breakfast in the new row’s category cell. The clean Sides create uses the
  category filter to choose its host and returns to that New item opener.
- In `design024.cjs`, the exact total and unique gallery link counts both
  increase from 41 to 66 for five additional previews at five sizes. Tables
  and floor reuse their links. No other prior script changed.

### Evidence and outstanding decisions

The lead ran the browser scripts. Evidence is external under
`../evidence/DESIGN-025/` from this worktree. Run 1 exposed the ambiguous
header selector. Run 2 passed BO-03, run 3 passed BO-08 and run 4 passed
BO-05. Run 5 exposed the compact table reserving two extra columns and
the expander chevron extending beyond its button. I corrected both and
added a header-width check. The new script uses native keyboard type-ahead
for the selects and checks the open dialog itself. Run 6 cleared the geometry
errors but encountered timeouts. Each case now gets a fresh page, records
failures independently and closes in a finally block. The walks drive the
fixture’s pending and finish controls to observe both sides of a save without
waiting on a timer. Run 7 showed the gallery’s child frame could still be
navigating at the parent’s DOMContentLoaded. The check now waits for gallery
load and the visible child subject before reading the frame. Screenshots use
the live URL at the same size so the surrounding gallery cannot crop them.

Run 8 passed all 826 checks in `design025.cjs`, including 200 measurements
across the five sizes. I inspected the seven phone captures. The idle errors
were in the document but below the receipt rows on opening the direct link.
I made direct idle states scroll to their section on load and added a check
for both errors inside the viewport before scrolling through the controls.
The live capture now waits for load as well.

Run 8 also passed 013 (371), 014 (287), 016 (399), 017 (362), 018 (837),
019 (1,083), 020 (754), 021 (543), 022 (691) and 024 (87 measurements).
013 and 020 needed retries after timeouts. There is no 015 script. The 012
lockout timing assertion failed once and a retry timed out. Run 9 passed
all 439 checks in 012. The 023 script timed out at different steps in runs
7–9 and on untouched development in run 8.

Run 10 passed 025 (831 checks, 200 measurements), 018 (837 checks)
and 023 (1,946 checks). The 360×740 idle capture now shows both refusals
and the form actions together. No existing timeouts or checks were relaxed.
The only files changed during run 9 were `settings.js` and `design025.cjs`.
Neither is loaded by 012 or 023.

I ran `npm run verify`. It passed before the part commits. Two later runs
encountered worker or test timeouts while the host was intermittently asleep. The final run under
`caffeinate -dims` passed typechecking and all 6,295 tests in 180 files,
including the existing token tests. I did not run the application end-to-end
suite. The scope here is the Frost drawings.

**Decisions for later work.** Should a change to an idle limit advance the
order settings version? I recommend the separate Save drawn here, subject to
the architect confirming it in the Phase 2 plan. Idle limits take effect at
sign-in and leave every existing session intact. FR-J3 and AC-37 require an
audit entry naming the acting manager and the old and new values for a change.
The owner’s ruling on Pergub 35/2024 Pasal 8 is still pending. Keep
non-zero service charge off orders until the owner rules. Neither issue
requires a new owner decision to review these drawings.

### Round 2

Commit `81d53f3` addresses the nine review rulings together. The following
decisions supersede the corresponding passages above. Paths below refer to
the Frost back-office drawings, the screen inventory and the design checks.

- **R1.** In `settings.js`, `openConfirm` uses the previous service rate
  when switching off. At zero the unchanged-total sentence replaces the
  decrease sentence. If the rate also changes, the effect identifies the
  previous rate. BO-08 lists the alternatives. `walkSettings` checks the
  change from 0% to a kept 5% in the same edit.
- **R2.** `settings.html`, `settings.js`, `settings.css` and the manifest
  add `idle-stale`. The example compares a draft of 5 and 60 with current
  limits of 10 and 30. Save waits for a choice. Keep my changes takes the
  current pair as the new basis. Use current settings also replaces both
  fields. Neither sends a command. The same comparison follows an unknown
  outcome if the reread pair changed. `walkIdleRecovery` checks both paths.
- **R3.** In the same files, `idle-unknown-read-failed` simulates a committed
  change whose answer and reread were lost. The drawing clears the current
  facts, keeps the draft, disables Save and offers Try again. Discard leaves
  the read failure and retry in place. The walk checks both retry paths,
  counting reads and writes separately. The sitemap, inventory and design
  guidance describe the two recovery states.
- **R4.** `menu.js` supplies a category for New item only when the filter
  names an active category. `item-editor.js` opens without a fallback.
  The BO-04 inventory and `walkReturn` cover All, an archived category, the
  local refusal and a chosen active category. The first-create walk in
  `design020.cjs` now checks the blank choice first, explicitly selects
  Breakfast, then verifies the selected category and saved row as before.
- **R5.** `design025.cjs` adds the nine item read, result and refusal states
  and the pending, failure, unknown and session states for each of the four
  item commands. With both new idle states and the combined table refusal,
  the five-size expectation increases from 200 to 340 measurements.
- **R6.** `menu.js` uses the visible count and singular or plural noun in
  the expander name. The inventory gives both forms. `walkMenu` checks
  “3 variants for Burger”.
- **R7.** `tables.js` checks both fields before returning and focuses the
  first error. `tables.html` and the manifest register `both-empty`.
  BO-05 and `walkTables` cover both messages and focus. The label-only
  validation walk in `design017.cjs` fills four seats so its three original
  refusal and no-command assertions remain specific to the label.
- **R8.** `openConfirm` and the inventory distinguish showing included tax
  from adding a service charge. Switching on uses the resulting rate. At
  zero the total stays unchanged. `walkSettings` checks the positive and
  zero cases and the tax sentence.
- **R9.** `menu.js` and `item-editor.js` carry the search and three filters
  on the review links. BO-04 and the design guidance specify return focus.
  `walkReturn` renames Burger to Sandwich under a search for “bur” and checks
  all four values and focus on “Sandwich saved.” The outdated rail note is
  gone from `settings.html`.

**Phase 2 question for the architect.** If idle limits use a separate Save,
how should two managers avoid overwriting one another? I propose sending
both draft limits and both values originally read. The server should compare
both original values with the stored pair as part of the write and refuse
the entire change if either differs. Return both current values for the
decision above. This protects the untouched field and preserves the separate
order version. FR-J3 and AC-37 still govern auditing.

`npm run verify` under `caffeinate -dims` passed typechecking and all 6,295
tests in 180 files. The changed scripts also passed syntax checks.

The lead’s run 11 passed DESIGN-017 (366), 018 (853), 019 (1,083) and
020 (755). All 340 measurements ran. Three 360px keyboard checks in 025
exposed BO-04 still using the fixed desktop frame on a live BO-03 link.
With the lead’s agreement under Part A5, `item-editor.html` now loads the
shared responsive frame for those links. `item-editor.css` places option
actions after their fields on compact screens. `item-editor.js` centres
the initially focused name when the live frame loads. The field set, order
and desktop layout stay intact. The BO-04 state list and manifest now say
“New item — choose a category”. I kept the failing keyboard assertions and
added a measurement of the opened Duplicate form at every size, raising
the total to 345.

Run 12 passed DESIGN-025 with 1,221 checks across 345 measurements and
zero failures. DESIGN-020 passed 755 of 755 and DESIGN-024 passed all 87
measurements. Evidence is in `../evidence/DESIGN-025/run11/` and `run12/`.
I checked the 1440px captures for the conflict, failed read and simultaneous
table errors. These are fixture checks. The server conflict rule still needs
architecture confirmation and implementation.

DONE
