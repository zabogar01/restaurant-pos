---
id: DESIGN-026
title: The day-level dashboard on BO-02 Today, from stored day reports, with today's running figures drawn as a proposal
category: ui
touches: []
depends_on: [DESIGN-025]
owns: [docs/design/**, docs/DESIGN.md]
status: complete
cycles: 1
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

## Lead verification, for the reviewer (2026-12-24)

The reviewer cannot read `../restaurant-pos-wt/evidence/`, so the lead's runs are quoted here. All ran headless Chrome
159 on the host, on battery, under `caffeinate -dims`, against frozen `git archive` copies of the named commit. No
script timed out or was retried.

- **Final state of the drawings and checks:** `e1937dd`. After it only `I`, `S` and this file changed
  (`git diff --stat e1937dd 565a657`).
- **Run 3 on `e1937dd`:** `design026.cjs` 2281 checks (90 measurements), 0 failures; 016 955/955; 017 366/366;
  018 854/854; 022 692/692; 023 1947/1947; 024 87 measurements, 0 failures.
- **Run 4 on `e1937dd`:** 012 439 checks, 013 371, 014 287, 019 1083, 020 755, 021 543, 025 1221 (345 measurements);
  0 failures in each.
- **Run 2 on `eb7856d` failed:** `design026.cjs` reported 546 failures and 016 stopped early. The lead confirmed in the
  browser that the unlabelled elements were inside a closed `<details>`. The fix (`e1937dd`) mounts the idle dialog
  from a template only for M-6, excludes closed-details contents from `measure()`, and compares both URLs after load.
- **Changed earlier assertions, read by the lead:** 016 "no order command" (Try again allowed in `error` and `partial`
  only) and 024's gallery count (66 to 156, that is 18 cases at five sizes).
- **Looked at by the lead:** `default` at 360 and 1280, `today-proposal` at 1280. The other screenshots were not opened.
- `npm run verify`, run by the lead on `58d09e5` beside the review: exit 0, 180 files / 6295 tests.

Please look hardest at these, besides the acceptance criteria:

1. Whether every figure, label and derivation matches FR-I5's definitions, including refunds and discounts on an order
   closed on an earlier business day, and the rounding rule stated for the average sale against FR-M3 and B-2.
2. Whether Part A contains any live query beyond the open-orders read BO-02 already had, and whether Part B can really
   be deleted without touching Part A.
3. Part B compares a partial day with a full previous day, so it reads "Down" for most of any day. The page says the
   comparison is with the full day. Is that enough, or does it mislead?
4. Whether the changes to `design026.cjs` in `e1937dd` could hide a real layout failure.
5. Whether *Charts and figures* in `D` can be applied by a builder without asking.

## Lead review of round 2, 2026-12-24

A lead review instead of a re-review: every fix was ruled in detail (R1 to R6). The lead read the whole diff
`ca3a59d..598839b` and found each ruling done as written: R1 `showOrders` no longer looks at `empty`; R2 only
`showReports` calls `comparison`, and the proposal carries the full-day reference; R3 `dayLabel` and the `same-date`
state; R4 drawing unchanged, question listed; R5 `noOrders` selects `emptyday`; R6 both wordings. The changed
assertions in `design026.cjs` and `design024.cjs` are stricter or follow the new state's count.

Lead run 5 on `598839b`, all fourteen scripts, 0 failures, no retries: 012 439, 013 371, 014 287, 016 1011, 017 366,
018 854, 019 1083, 020 755, 021 543, 022 692, 023 1947, 024 87 measurements, 025 1221, 026 2496 (95 measurements).
Lead `npm run verify` on `598839b`: exit 0, 180 files / 6295 tests. The lead opened `same-date` at 360 and
`today-proposal` at 1280 from this run. Not tested: a physical device, a screen reader. Accepted: **complete.**

Carried to the owner: Part B (running figures for the open day) and R4 (an M-6 variant for a screen without a draft).
Carried to slice H: BO-11 still draws one fixed sample whatever `?report=` says.

## Lead rulings, 2026-12-24, round 2 (from `.agent/reviews/DESIGN-026-review.md`)

The review found six things (two medium, four low) and no broken boundary. R1 to R6 match its findings 1 to 6. Fix them
in one round, commit, add a *Round 2* section to the Handoff mapping each ruling to where it is, and report the commit
so the lead can rerun the scripts.

- **R1 (accept).** The order content comes from the open-orders read alone and the report content from the stored-report
  read alone. Draw `empty` with the ordinary outstanding orders, since the first evening of trading is the case that
  matters. With no open orders a first run uses the `ready` sentence; remove "Nothing has been ordered yet." from
  BO-02. State the independence of the two reads in `I`, and assert in `design026.cjs` that `empty` shows the orders.
- **R2 (accept).** Part B shows no direction and no difference while the day is open. In its place, a labelled
  reference without a direction: "Last closed day, Mon 5 Oct 2026 (full day): 2.327.575". Drop the separate
  "Comparison with the full previous business day." line. Replace the comparison sentence in the Handoff's draft rules
  with the review's wording, and assert that the panel contains neither "Up" nor "Down". Part A's comparison between two
  closed days stays. Part B remains a proposal for the owner.
- **R3 (accept).** Add the rule to *Charts and figures* in `D` and to `I`: when two displayed reports share an opening
  date, each of them adds its closing time in WIB to its label, comparison and accessible name ("Mon 5 Oct, closed
  14:00"). Draw it as one new state at the five sizes and check that the two names differ.
- **R4 (accept as an open question, no redraw).** M-6's copy is shared and already built, so it does not change in this
  task. Keep the drawing as it is. List in the Handoff, with the review's proposed copy, the question whether M-6 needs
  a variant for a screen without a draft. The lead takes it to the owner.
- **R5 (accept).** Choose BO-11's `emptyday` sample from an explicit no-orders fact, not from net sales of zero. State
  in `I` that zero net sales do not mean a day without orders. `prior-zero` must not link to `emptyday` unless its
  sample says it had no orders.
- **R6 (accept).** (1) In `I`: if the day or order read fails, the page uses `error` even when the reports arrived; a
  failed reports-only retry returns to `partial`. No new drawing. (2) In `D`, replace "At 360" with "On phones" in the
  tile rule.

Also list in the Handoff everything the removal of Part B touches: the function and its call, the manifest entry, the
state and counts in `design026.cjs` and `design024.cjs`, the `.snapshot + .snapshot` rule, and the lines in `I` and `S`.
Name every earlier assertion you change, including the counts that move with the new state.

## Handoff

### Delivery

I drew the Phase 4–5 landing on `agent/design-026`. The
[responsive gallery](../../docs/design/visual-directions/frost/responsive.html)
opens every case. The drawing uses local examples throughout. I changed no
application, service, database, product contract or token. The Phase 0 empty
frame and the sign-in fixture’s Phase 0 success path are intact.

### Part A — stored dashboard (0749999)

The [default drawing](../../docs/design/visual-directions/frost/back-office/today.html?size=window)
uses `today.html`, `today.js`, `today.css` and `today-reauth.js` beside the
shared office frame. `entry.css` now holds only the sign-in styles.
`manifest.js` supplies the Today states to both galleries and the fixture.

1. The headline shows the last closed business day by its opening WIB date.
   The example has 2.483.500 gross less 155.925 refunded, giving net sales
   of 2.327.575, up 310.075 from 2.017.500. Compare consecutive reports in
   close order. Use a signed amount and words even when the earlier net was
   zero (`prior-zero`). `same` says “Unchanged”. `one-day` explains why there
   is no comparison. `zero` shows the decrease to zero and keeps a real point.
2. Gross sales and Refunds explain the net. Orders counts every order that
   reached CLOSED, including subsequent refunds. Average sale divides net
   sales by that same count, which separates changes in volume from changes
   in spend. The tile names its calculation. Use integer minor units, round
   half up once for display (258.619 for nine orders here) and show “—” with
   “No closed orders” at zero orders. Net discounts shows what remains after
   reversals. Whole-order voids pairs the count with the total value just
   before void, keeping unpaid cancellations distinct from refunds. Leave
   included tax, service charge, tender movements and line voids in BO-11.
3. Seven closes give a compact run of trading days without assuming the
   restaurant closes once per calendar day. Only actual reports contribute.
   Each date and amount share one link. The example uses a distinct
   `?report=` key per point and BO-11’s `emptyday` state for the no-order
   sample. Production must use the stored report identity even when opening
   dates coincide. BO-11 currently draws one fixed date and ignores the key.
   The checks verify the selected key and destination. Rendering the matching
   snapshot belongs to slice H. BO-09 and BO-10 still open their wireframes.
4. The four quick links open End of day, Reports, Menu and Tables. No link
   passes a manager session into the POS. Under I-6 the manager switches
   clients, settles or voids there, and returns to End of day for the
   authoritative check. There is no order command on Today.
5. I-2 stays first. The shared frame keeps the day, persistent kitchen
   banner and lower-priority receipt chip outside the sales pane. `default`
   lists three orders, `overflow` lists 36, `ready` has no outstanding order,
   `incident` shows both alerts and `receipt` only the chip. Both alerts lead
   to BO-13. Open orders precede sales on narrow screens.
6. `empty` is first run with no report. `loading` and `error` make no day,
   order or sales claim. Try again rereads Today and focuses Open orders.
   `partial` retains the successful day and order read, withholds the whole
   report group and retries reports alone, focusing Last closed day on
   recovery. `reauth` holds the dashboard inert under M-6 and returns focus
   to End of day. `reauth-kitchen` keeps the emergency above the scrim and
   queues the incident route until sign-in. The success path is simulated.
   The shared shell remains the detailed error and cooldown fixture. The
   gallery links separately to BO-01 `session-ended-draft` for held work
   elsewhere. No draft or manager identity is revealed on that screen.
   `phase0` retains the empty frame.

### Part B — decision for the owner (5f6e4d5)

[Today so far](../../docs/design/visual-directions/frost/back-office/today.html?state=today-proposal&size=window)
alone calls `showProposal`. It adds the headline, six tiles, a WIB read time,
a labelled full-day reference and “Not a report.
The report is made at end of day.” No open-day point or report link exists.
Removing this state, its function and call and its review coverage leaves
Part A’s data and rendering intact.

**Should the contract grant running figures for the open business day?**
I propose approval only with the following explicit rules. The lead can
use these as draft wording. Until approval, implement Part A alone.

- Permit a manager-only read of the open business day’s identity, opening
  date, server as-of time and consistent FR-I5 aggregates as of that instant.
  Never persist this read as a report. If the day changes, discard responses
  for the earlier day and reload the day, open orders and stored reports.
- Read on entry, on return to a visible signed-in Today and after successful
  re-authentication. Refresh every 60 seconds while visible and authenticated.
  Background reads must not extend the session. Suppress live figures on
  failure or an incomplete read and offer Try again. Stored figures remain
  independent. No timer or live service runs in this drawing.
- Count orders created in this business day that reached CLOSED by the
  read instant, including those subsequently refunded. Use their order
  totals for gross sales. Deduct completed refunds once for net sales and
  reverse the associated discounts for net discounts. Divide net by that
  same closed count for the average. Only completed whole-order voids
  contribute to the void count and pre-void value. Exclude open orders,
  tender drafts and pending operations from sales. Show no direction or
  difference while the business day is open. The last closed day's net
  sales may appear as a labelled full-day reference.

For the existing draft questions I
recommend retaining the isolated BO-01 wording and leaving recovery and
disposal out of this drawing. It makes no new retention promise.

### Parts C and D — specification and evidence

[Charts and figures](../../docs/DESIGN.md#charts-and-figures) (1a66fbf)
specifies the tile hierarchy, comparison, chart scale, empty and single-day
cases, keyboard and assistive reading and phone arrangement. Spruce gives
10.8:1 against Lilac and 13.1:1 against white. No new tokens were needed.
[BO-02 in the inventory](../../docs/design/SCREEN-INVENTORY.md) and the
[sitemap](../../docs/design/SITEMAP.md) (3b9d2b3) retain I-2 and separate
the proposal. The inventory also records the incoming routes at BO-09–11.

The gallery and `design026.cjs` (eb7856d, corrected in e1937dd) exercise
17 Today states and the separate BO-01 drawing at all five AC-38 sizes.
Each case gets a fresh page. The check visits each quick action and every
point with Tab and Enter, traverses the trend backwards, retries both reads
and tests M-6 focus, resumption and the queued emergency. The stress amount
is 999.999.999.999 IDR, a test value only. At 360 its measured widths were
180.16px in the headline, 150.13px on a tile and 105.09px on a trend row.
With both alerts present the first order ended at 733.98, 522.27, 470.27,
490.56 and 470.27 CSS pixels from the top, in ascending review width order.
I inspected phone, tablet, laptop and 1440-wide screenshots. Physical
devices and a screen reader were not tested.

Exactly two previous assertions changed. DESIGN-016’s “no order command”
now requires exactly one “Try again” button in main for `error` and
`partial`, and no button in main otherwise. DESIGN-024’s gallery count and
uniqueness assertion now expects 156 links, the original 66 plus 90.
There is no `design015.cjs` in this worktree.

The lead ran the browser scripts. Evidence is outside the worktree under
`../evidence/DESIGN-026/`. Run 1 was the pre-edit baseline. Run 2 exposed
a duplicate emergency selector, closed review disclosures with layout
boxes and a premature comparison of URLs before `incident` adds
`alerts=both`. I mounted the dialog only for M-6, excluded hidden disclosure
contents while keeping their summary, and compared the final URLs of both
entry points. The original emergency measurement stays intact.

All fourteen scripts passed on e1937dd. Only documentation and this Handoff
changed between that run and the first review. I read the lead’s output in the following directories.

| Evidence | Checks or measurements with zero failures |
|---|---|
| `run3/` | DESIGN-016 passed 955, 017 passed 366, 018 passed 854, 022 passed 692 and 023 passed 1,947. DESIGN-024 recorded 87 measurements. DESIGN-026 passed 2,281 checks across 90 measurements. |
| `run4/` | DESIGN-012 passed 439, 013 passed 371, 014 passed 287, 019 passed 1,083, 020 passed 755, 021 passed 543 and 025 passed 1,221 with 345 measurements. |

The first sandboxed verification could not reach the local test database.
With loopback access, `npm run verify` passed twice, including typechecking
and 6,295 tests in 180 files. The existing Vite native loader and experimental
localStorage warnings were nonfatal. Syntax checks for the changed scripts
and `git diff --check` passed. Nothing was pushed.

### Round 2 — accepted findings R1 to R6

**R1.** In `today.js`, `showOrders` uses the same three open orders for
`empty` as for `default`. Only `showReports` selects the first-close message.
With no open orders the summary always reads “No open orders. Review the day
at End of day.” The BO-02 inventory states the independence of the reads.
The manifest names the first evening. DESIGN-026 now expects the table in
`empty`, checks its three rows and POS instruction, and checks the exact
`ready` copy.

**R2.** The proposal remains pending owner approval. In `today.js` only
`showReports` calls `comparison`. The note passed by `showProposal` reads
“Last closed day, Mon 5 Oct 2026 (full day): 2.327.575”. The separate
comparison line is gone. The inventory and the draft rules above now agree.
DESIGN-026 checks the exact reference, the absence of Up and Down throughout
the proposal and the unchanged closed-day comparison outside it.

**R3.** The new [same-date drawing](../../docs/design/visual-directions/frost/back-office/today.html?state=same-date&size=window)
shows two business days opened on Mon 5 Oct. The first closed at 14:00 WIB
and the second at 06:00 WIB the next day. The latter close opens Tue 6 Oct.
`historyFor` identifies shared opening dates and `dayLabel` adds each closing
time to the heading, comparison, visible trend label and accessible name
where applicable. The rule is in *Charts and figures* and BO-02. The manifest
adds the state to both galleries. DESIGN-026 checks the two labels, names,
times, headline and comparison and uses the keyboard to open both distinct
report keys at every size. Its identity assertion now compares opening dates
and keys separately. The original states retain their exact expected keys.

**R4 — owner question.** Should M-6 have a variant on a read-only screen
with no draft? I recommend “Your session timed out” / “Continue as {username}
to return to this page.” Log out should act without a discard step and the
resumed notice should say only “Your session has resumed.” The shared M-6
copy and drawing remain unchanged pending a ruling. For now they still
refer to unsaved changes on Today.

**R5.** The `zero` snapshot explicitly records `noOrders`. Only that fact
selects BO-11’s `emptyday` sample. The `prior-zero` sample has one order for
80.000, fully refunded. BO-02 explains why that zero still has an order.
DESIGN-026 checks both destinations. BO-11’s existing fixed example remains
outside this slice.

**R6.** BO-02 now specifies whole-page `error` on a failed day or orders read
even when reports arrive, and a return to `partial` if the reports-only retry
fails. *Charts and figures* specifies one tile per row on all phones.

**Counts and removal of Part B.** DESIGN-024’s gallery count and uniqueness
assertion rises from 156 to 161. DESIGN-026’s measurement count rises from
90 to 95 for 18 Today states plus BO-01 across five windows. The changes to
the outstanding orders, comparison and report identity checks are described
above. No other earlier assertion changed in this round. DESIGN-016 retains
Round 1’s exact Try again assertion.

If the owner declines Part B, remove `showProposal` and its call in
`today.js`, the `today-proposal` manifest entry and the `.snapshot + .snapshot`
rule in `today.css`. Remove the state, gallery ID exception and proposal
assertions in `design026.cjs` and return its count to 90. Return both counts
in `design024.cjs` to 156 and its description to 18 cases. The responsive
gallery reads the manifest automatically. Remove the proposal state and
pending-approval wording in the BO-02 inventory and the proposal line in
the sitemap. The ban on live sales in Part A stays.

**Round 2 verification.** `npm run verify` passed typechecking and all 6,295
tests in 180 files. `node --check` passed on `today.js`, `manifest.js`,
`design024.cjs` and `design026.cjs`. `git diff --check` passed. The lead runs
the browser checks against the committed drawing. The counts above for
e1937dd describe Round 1 only.

DONE
