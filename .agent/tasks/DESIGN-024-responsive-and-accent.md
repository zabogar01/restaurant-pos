---
id: DESIGN-024
title: Responsive rules for both clients, a new accent in place of Frost's blue, and the copy and idle updates
category: ui
touches: []
depends_on: [FE-038]
owns: [docs/design/**, docs/DESIGN.md]
status: not-started
cycles: 0
---
# DESIGN-024 — Responsive rules, a new accent, and the copy and idle updates

**Written** 2026-12-14 by the lead. **Owner:** a Codex designer on `gpt-6.3-astra`, effort high, opened in its own pane
(name `design024`). The review is Claude Opus's (the other family).
**Branch and place:** `agent/design-024`, cut from `development`, in the worktree `../restaurant-pos-wt/DESIGN-024`.
Touch nothing under `apps/`, `packages/`, `db/` or `e2e/`.

This is the first of three design tasks from the owner's 2026-11-18 feedback. The other two follow it and build on its
rules: DESIGN-025 (BO-03 as an item library, BO-08's tax, service-charge and idle settings, BO-05's seat count and its
mark on the POS floor) and DESIGN-026 (the day-level dashboard). Do not draw their screens here.

Abbreviations, as in earlier design tasks: `I` = `docs/design/SCREEN-INVENTORY.md`, `D` = `docs/DESIGN.md`, `S` =
`docs/design/SITEMAP.md`, `F/` = `docs/design/visual-directions/frost/`.

## Objective

When this task is done:

1. **The owner has chosen a new accent**, and `D`'s tokens carry it in place of the pale blue the owner dislikes.
2. **`D` states responsive rules for both clients** that a builder can apply to every screen without asking: the size
   classes, what each client's shell becomes in each, and how the recurring patterns (POS floor, menu and order panel,
   sheets and modals, settlement; back-office rail, data tables, forms, dialogs) reflow. The key screens are redrawn at
   the five sizes to prove the rules.
3. **`S` and `I` say what is now true**: "out of stock" for "86", the idle limits as a manager setting, no fixed device
   frame, and an idle countdown that suits a ten-minute limit.

## Why

The owner ruled on 2026-12-01 that both clients must work on a laptop, a tablet and a phone, and that the Phase 2 plan
keeps Frost's palette and theme except its blue accent, which the owner does not like (DECISIONS 2026-12-01). The
contract now says it (approved 2026-12-14): **NFR-6** — every screen of both clients adapts to the browser window, from
360 pixels wide (a phone, upright) to 1920 (a laptop or desktop), in either orientation, with no horizontal scrolling of
the page and every action reachable; the POS stays touch-first at every size — and **AC-38**, which tests every screen
at 360×740, 768×1024, 1024×768, 1280×800 and 1920×1080. Today `S:109` fixes the POS at 1280×800 and `S:258` fixes the
back office at 1440 wide, and every screen is drawn at that one size.

In the MVP these sizes are tested in a browser on the host; real phones and tablets connect only after the ROADMAP's
pre-production gate (NFR-1 is unchanged). Draw for real devices anyway: touch on a phone is touch.

## Required inputs

Read these, in this order.

1. The contract, for meaning: PRD §1 *Two clients, one server*, §2's client rows, NFR-5, **NFR-6**, **AC-38**,
   FR-A2, FR-A2b and FR-B1 (the idle limits), and PRODUCT.md's two client paragraphs.
2. `D` whole, above all *Colors* (`D:560-660`), the token front matter, *Keyboard focus* (`D:862`), and every rule that
   names a pixel width or the POS frame. `F/pos/` and `F/back-office/office.css`, `office.js`, `shell.html`,
   `patterns.html`.
3. `S` §2 and §3 headers (`S:107-122`, `S:255-262`) and `I`'s POS chrome, POS-01 to POS-03, settlement, BO-01, the
   back-office frame and M-6. `I:1340-1350` (sheets anchored left, below the 64px bar, beside the 460px order panel).
4. **FE-038's Handoff** (`.agent/tasks/FE-038-feedback-quick-fixes.md` on `development` once PR #186 is merged, or on
   `agent/fe-038`), its *Copy rows changed* paragraph: every wording the build now shows for "out of stock" and BO-04's
   two new help lines.
5. The Square research, for reference only: `.agent/reviews/RESEARCH-square.md` §6 (Square's point of sale on phone and
   tablet). The owner wants Square's ease, not its look.

## What to draw

### Part A — the accent (stop for the owner after it)

1. **Lead's reading of "the blue accent":** the pale **Grouping** blue (`--frost-group`, #e2f4ff), which Frost uses for
   table headers, fired-round headings, the grand-total band, solid tags, standard notices and hover on secondary
   controls. Spruce (#0b363b) reads as near-black green, not blue. If you read Frost differently, say so in the
   comparison page.
2. Draw **three candidate replacements** on one page, `F/accent-options.html`: each candidate applied to the same
   four excerpts (a POS order panel with a fired round and the grand total, a BO data table with its header, a standard
   notice, a secondary button's hover). Each candidate states its value(s), its contrast against text and muted text,
   and why it suits a restaurant floor. Keep the rest of Frost unchanged, the focus green included.
3. **Stop and report** (`herdr agent prompt lead "design024: accent options ready"`). The owner chooses. Apply nothing
   until the lead relays the choice.
4. After the choice: change the token(s) in `D`'s front matter and its *Colors* prose, and in `docs/design/tokens/`
   if the token lives there; the Frost artifacts follow through `office.css` and the POS styles. Do not rename tokens.

### Part B — responsive rules, in `D`, proved on key screens

1. **Size classes.** Name them (for example phone, tablet, laptop), give each its width range within 360-1920 and how
   orientation enters, and say which of AC-38's five sizes falls in which class.
2. **The POS at each class.** The shell (bar, actor and Release, banners and chips, idle countdown), the floor, the
   order screen (menu rail, tiles, order panel), sheets (today anchored left beside the 460px order panel: what replaces
   that on a phone), settlement, POS-01's PIN pad, and modals. Touch targets stay at least the size `D` requires today.
   The order total and the actor stay visible at every size, as `I:1340-1350` requires today.
3. **The back office at each class.** The shell and rail (what it becomes on a phone), data tables (what a dense table
   becomes on a phone: stacked rows, chosen columns, or horizontal scroll inside the table only — NFR-6 forbids it for
   the page), forms and the field grid, dialogs and M-6, BO-01.
4. **Redraw these at the five sizes**, each reachable by a `?size=` or equivalent control on the page: POS-01, POS-02
   (floor), POS-03 (order, with a sheet open), settlement; BO-01, the back-office shell with the rail, BO-05 (Tables, a
   data table with a form), BO-08 (Settings, as it stands today; DESIGN-025 adds its new controls). Every other screen
   follows the rules; list in the Handoff any screen that needs more than the rules say.
5. A `F/responsive.html` gallery that links every redrawn screen at every size.

### Part C — copy and idle updates in `S` and `I`

1. **"Out of stock".** Replace "86" in every copy row a person reads, matching FE-038's *Copy rows changed* exactly,
   and add BO-04's two help lines. Keep "86" where `I` or `S` names the function or the PRD term.
2. **Idle limits.** `S:109` and `S:258` and every `I` line that states 90 seconds or 30 minutes (among them `I:114`,
   `I:599`, `I:665`, `I:1254`, `I:1346`) say instead that the limit is a manager setting (FR-B1), 10 minutes at the POS
   and 60 at the back office by default.
3. **The POS idle countdown.** It was drawn for a 90-second limit. Say when it now appears (for example in the last
   30 or 60 seconds) and what it shows, so that a ten-minute limit does not mean ten minutes of countdown on screen.
   Keep the rule that background polling does not extend the session (AC-28).
4. **The fixed frames.** `S:109` and `S:258` stop naming one device size; they name the size classes from Part B.

## Constraints

- *Invent, revert, ask:* draw nothing the PRD, `I`, `S` or the rulings above do not grant. A behaviour change that a
  smaller screen seems to need (hiding an action, a new navigation step) is a question for the lead, not a design
  choice.
- Light only. No new features. Frost's palette, type and spacing stay except for the accent and what the sizes need.
- No raw colour, size or weight; any new token registered and listed. `npm run verify` green if anything under
  `docs/design/tokens/` changed; `packages/tokens/test/tokens.test.ts` must pass unchanged.
- Earlier checks must still pass (`docs/design/checks/design012.cjs` to `design023.cjs`). **The lead runs the check
  scripts**: ask through Herdr (`herdr agent prompt lead "design024: please run <script>"`) and wait. A new
  `design024.cjs` measures the redrawn screens at the five sizes (no horizontal page overflow, no clipped control).
- Evidence goes to `../restaurant-pos-wt/evidence/DESIGN-024/runN/`, outside the repository.

## Acceptance criteria

1. `F/accent-options.html` shows three candidates as Part A item 2 says, and the owner's choice is applied to `D` and
   the tokens with nothing else in the palette changed.
2. `D` has a *Responsive* section a builder can apply without asking: size classes, each client's shell per class,
   and each pattern in Part B items 2 and 3.
3. Every screen in Part B item 4 is drawn at the five sizes, linked from `F/responsive.html`, and `design024.cjs`
   reports no horizontal page overflow and no clipped control at any of them.
4. Part C is done: no "86" in a copy row a person reads, no fixed idle number stated as the limit, no fixed device
   frame in `S`, and the countdown rule stated.
5. The Handoff maps every item of Parts A to C to where it is, lists each screen that needs more than the rules, and
   lists every question raised and not ruled, each with a proposed answer.

## Out of scope

- BO-03's item library, BO-08's new switches and idle settings, BO-05's seat count, the floor's seat mark (DESIGN-025).
- The dashboard (DESIGN-026).
- Building anything. The builder tasks follow the review.

## Reporting

Commit on `agent/design-024` only, with path-scoped `git add`, and never push. Commit as you finish each part, so the
work survives an allowance limit. Write the Handoff below in full prose, ending with `DONE` or
`BLOCKED: <one question>`. Then run exactly one of:

    herdr agent prompt lead "design024: DESIGN-024 done — <one line>"
    herdr agent prompt lead "design024: BLOCKED — <question>"

## Lead ruling, 2026-12-15 (after Part A)

R1. **Go on with Part C, then Part B, while the owner chooses the accent.** The stop in Part A step 3 holds only for the
accent itself: change no colour token and no `--frost-group` value until the lead relays the owner's pick. Parts B and C
do not depend on it, because every artifact reads the grouping colour through the token, so the pick flows through
when it is applied (Part A step 4). Draw B with today's tokens; do not hard-code any candidate. When the pick arrives,
apply Part A step 4 at the next convenient point and say in the Handoff where you were.

R2. **No Release on POS-04 (settlement) in this task.** The existing drawing and the build (`SettlementScreen.tsx:780`,
`ActorChip` without `release`; PHASE1-S9 kept it out of scope) both omit it, although `S:120` lists Release as global
POS chrome. On POS-04 Release is a behaviour question, not a layout one: the screen holds a `CheckoutLease`, and
releasing the actor without the lease would leave the order locked until the lease expires (up to five minutes),
which FR-G14 says a cashier must not wait. Whether Release on POS-04 also releases the lease, is refused, or is absent
is for the Phase 2/4 plan and the owner. Draw POS-04 at every size with the actor and the idle countdown as today, no
Release, and add no new fixture state for it. Name the `S:120` versus POS-04 gap in the Handoff. The incidents screen
is the same.

## Handoff

(The designer writes this.)
