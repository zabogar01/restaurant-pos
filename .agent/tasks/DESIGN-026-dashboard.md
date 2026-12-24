---
id: DESIGN-026
title: The day-level dashboard on BO-02 Today, from stored day reports, with today's running figures drawn as a proposal
category: ui
touches: []
depends_on: [DESIGN-025]
owns: [docs/design/**, docs/DESIGN.md]
status: in-progress
cycles: 0
---
# DESIGN-026 — The day-level dashboard

**Written** 2026-12-21 by the lead. **Owner:** a Codex designer on `gpt-6.3-astra`, effort high, opened in its own pane
(name `design026`). The review is Claude Opus's (the other family).
**Branch and place:** `agent/design-026`, cut from `development` once DESIGN-025 is merged, in the worktree
`../restaurant-pos-wt/DESIGN-026`. Touch nothing under `apps/`, `packages/`, `db/` or `e2e/`.

The third and last design task from the owner's 2026-11-18 feedback. DESIGN-024 set the responsive rules; DESIGN-025
drew the item library and the new settings. This one draws the dashboard a manager lands on. **It is drawn now and
built in Phase 4-5**, once orders, payments and end-of-day close exist (owner, 2026-12-01).

Abbreviations, as in earlier design tasks: `I` = `docs/design/SCREEN-INVENTORY.md`, `D` = `docs/DESIGN.md`, `S` =
`docs/design/SITEMAP.md`, `F/` = `docs/design/visual-directions/frost/`, `R` = `.agent/reviews/RESEARCH-square.md`.

## Objective

When this task is done:

1. **BO-02 Today is the dashboard**: a headline net sales figure with a comparison, a small set of day-level tiles,
   a day-level trend, and quick actions, beside what BO-02 already holds (the open business day, open orders
   outstanding, print incidents, the route to end of day; ruling I-2).
2. **Its figures come from stored day reports** (FR-I3, FR-I5) and use FR-I5's definitions and words exactly.
3. **Today's running figures are drawn as a separate, marked proposal** (Part B), because the contract does not yet
   grant a live figure for the open day.
4. Every state is drawn at AC-38's five sizes under `D`'s *Responsive* rules, and `S` and `I` say what is now true.

## Why

- **The owner's ask** (feedback 2026-11-18, item 1; journal 2026-12-01): land on a dashboard after sign-in, not a
  blank page, like Square's Home — net and gross sales, transactions, average sale, discounts, a comparison with the
  prior day, quick actions. `R` §5 describes Square's Home card and its metric definitions.
- **The owner's limit** (DECISIONS 2026-12-02): **day-level figures only**. Hourly and item-level reporting stay
  outside the MVP (PRD out-of-scope list; ROADMAP Horizon 2). So no hourly chart, no item, category or modifier sales.
- **What the contract grants today.** FR-I3 stores an immutable report when a day closes; FR-I5 lists its figures. `I`
  BO-10 says reports are stored snapshots, not live queries, with no date-range picker that recomputes across days.
  A dashboard that *shows stored day reports* is within that. A figure for the day still open is a live query, which
  no requirement names: that is Part B, and the lead takes it to the owner.

## Required inputs

Read these, in this order.

1. The contract: FR-I1 to FR-I5, FR-E3, FR-E6, FR-G12, NFR-6, AC-38, and the PRD out-of-scope list (`docs/PRD.md`
   around `:596-600`); ROADMAP Horizon 2's reporting line.
2. `D` whole for the back office, above all *Responsive* (`D:853` onwards) and the shared back-office patterns.
   `D` has no chart rules yet: you write them (Part C).
3. **BO-02 as it stands:** `I:698-727` (ruling I-2, `I:1474`), `S:278`, `F/back-office/today.html`, `today.js`;
   DESIGN-016's Handoff (`.agent/tasks/` on `development`) for the landing's states.
4. `I` BO-09, BO-10, BO-11 (`I:1150-1234`) and `F/back-office/report-detail.html`: the report's figures and words.
   BO-09 to BO-11 are not yet drawn in Frost; link to them, do not draw them.
5. `R` §5, for reference only. Square's gross sales include service charges; **ours do not use Square's definitions**:
   FR-I5's govern every figure.

## What to draw

### Part A — the dashboard from stored day reports

1. **Headline:** net sales of the **last closed business day** (FR-I5: gross minus refunds), its date, and a
   comparison with the business day closed before it (amount and direction). Say what the comparison shows when the
   earlier day had no sales, and when there is only one closed day.
2. **Tiles, at most six,** each an FR-I5 figure or a plain derivation of two, named in FR-I5's words: propose the set
   and say why. Lead's starting set: gross sales; orders (count of orders that reached `CLOSED`); average sale (net
   sales divided by orders — a derivation: say so on the tile or in its help); net discounts; refunds; whole-order
   voids (count and value). Tax and service charge belong in the report, not the tiles, unless you argue otherwise.
3. **A day-level trend:** net sales per closed business day over the recent days (propose how many), each point a
   stored report. No hourly or within-day series. A point links to that day's report (BO-11).
4. **Quick actions:** routes only, to screens that exist or are designed: end of day (BO-09), reports (BO-10), Menu
   (BO-03), Tables (BO-05). No action that operates an order (FR-G12).
5. **What BO-02 already holds stays first** when it applies: open orders outstanding and the route to settle them at
   the POS (FR-I2), an emergency print incident (FR-E3, unmissable), the receipt warning chip (FR-E6), the business-day
   indicator. The dashboard must not push them below the fold at any size.
6. **States:** first run (no day has closed yet — the real starting state; B-24), one closed day only, a day closed
   with no orders (it still has a report: zero figures, not "no data"), loading, read failure with Try again, a partial
   read (say what is withheld), open orders outstanding, emergency incident, M-6 over the dashboard, BO-01 with a held
   draft elsewhere. Money in IDR at precision 0 with `D`'s money formatting.

### Part B — today's running figures (a proposal, pending the owner)

1. Draw, on a separate state reachable from the same page (`?state=today-proposal` or similar), a **"Today so far"**
   panel: the same headline and tiles for the business day still open, marked so that nobody mistakes it for a
   report ("so far — not a report; the report is made at end of day").
2. Keep Part A complete without it: if the owner says no, Part B is deleted and nothing else changes.
3. In the Handoff, list exactly what a builder would need that the contract does not grant (the live read, how often
   it refreshes, which orders count before close), so the lead can draft contract wording.

### Part C — chart and tile rules in `D`

1. Add a short *Charts and figures* section to `D`: the tile anatomy (label, figure, comparison, help), the trend
   chart (axis, labels, points, the empty and single-point cases, the keyboard and screen-reader reading of each
   point), and colour: Frost's palette with Lilac `--frost-group`; any chart colour a registered token with its
   contrast stated. A comparison never relies on colour alone (an arrow or a sign and words).
2. The chart must read at a phone's width: say what it becomes at 360.

### Part D — every size, and the documents

1. Draw Part A's states and Part B's panel at AC-38's five sizes, reachable with DESIGN-024's `?size=` control, and add
   them to `F/responsive.html`.
2. Update `I` BO-02 (purpose, states, requirements, must-not-invent: no live query in Part A; Part B marked as a
   proposal) and `S:278`. Do not drop ruling I-2.

## Constraints

- *Invent, revert, ask:* draw nothing the PRD, `I`, `S` or the rulings above do not grant, apart from Part B, which is
  drawn only as a marked proposal. No hourly, item, category, modifier, labour or tip figure. No date-range picker
  that recomputes across days (`I` BO-10). Square's look is not the goal; its ease is.
- Light only. Frost's palette (with Lilac), type and spacing stay. No raw colour, size or weight; any new token
  registered in `D`'s front matter and listed in the Handoff. `npm run verify` green if anything under
  `docs/design/tokens/` changed; `packages/tokens/test/tokens.test.ts` must pass unchanged.
- **Checks.** `docs/design/checks/design012.cjs` to `design025.cjs` must still pass; change an earlier assertion only
  where this task supersedes it on purpose (most likely `design016.cjs`, which covers `today.html`), and name every
  one. A new `design026.cjs` measures every state at the five sizes (no horizontal page overflow, no clipped control,
  no clipped figure at the longest IDR amount you choose) and walks the keyboard paths (quick actions, each trend
  point, Try again). Use a fresh page per case and record failures one by one, as `design025.cjs` does.
  **The lead runs the check scripts:** ask through Herdr (`herdr agent prompt lead "design026: please run <script>"`).
- Evidence goes to `../restaurant-pos-wt/evidence/DESIGN-026/runN/`, outside the repository.
- Stop for the owner only on a decision that is the owner's. Part B's yes or no is the owner's, but **do not wait for
  it**: draw Part B as a proposal and go on.

## Acceptance criteria

1. BO-02 shows Part A's headline, tiles, trend and quick actions with every state of Part A item 6, at the five sizes,
   with I-2's content first where it applies.
2. Every figure is an FR-I5 figure or a stated derivation of two, in FR-I5's words.
3. Part B is drawn on its own state, marked as not a report, and removable without touching Part A; the Handoff lists
   what the contract would need.
4. `D` has a *Charts and figures* section a builder can apply without asking.
5. `design026.cjs` passes on the lead's run; `design012.cjs` to `design025.cjs` pass, with every changed assertion
   named.
6. `S` and `I` match the drawings, and the Handoff maps every item of Parts A to D to where it is and lists every
   question raised and not ruled, each with a proposed answer.

## Out of scope

- BO-09, BO-10 and BO-11 themselves (design slices G and H).
- Any hourly, item-level, labour or tip reporting; any change to FR-I5's figures.
- Building anything. The dashboard is built in Phase 4-5.

## Reporting

Commit on `agent/design-026` only, with path-scoped `git add`, and never push. Commit as you finish each part. Write
the Handoff below in full prose, ending with `DONE` or `BLOCKED: <one question>`. Then run exactly one of:

    herdr agent prompt lead "design026: DESIGN-026 done — <one line>"
    herdr agent prompt lead "design026: BLOCKED — <question>"

## Handoff

*(The designer writes this.)*
