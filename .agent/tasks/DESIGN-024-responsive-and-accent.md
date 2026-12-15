---
id: DESIGN-024
title: Responsive rules for both clients, a new accent in place of Frost's blue, and the copy and idle updates
category: ui
touches: []
depends_on: [FE-038]
owns: [docs/design/**, docs/DESIGN.md]
status: complete
cycles: 1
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

R3. **Review scope and the lead's evidence (for the reviewer).** This review covers Parts B and C and Part A steps 1-3
(`8fc1c8b` to `918b434`). Part A step 4, the accent, waits on the owner; the Handoff's closing BLOCKED is that
question and nothing else, and step 4 gets its own look once applied. The reviewer cannot reach a browser, so the
lead's runs are the evidence: run 4 on `f903dc1` with a clean tree, `design024.cjs` exit 0, 68 measurements, 0 failures,
58 screenshots, in `../restaurant-pos-wt/evidence/DESIGN-024/run4/` (`design024.json`); the earlier suite on the same
commit, design012 to design023, all exit 0 with no failures (`run4/earlier/`, one log per script). Runs 1 to 3 are
beside it and show how the check was corrected. Lead's `npm run verify` on `918b434`: 180 files, 6295 tests passed.
Judge whether `design024.cjs` measures what Part B and AC-38 require, not only whether it passed.

## Lead rulings, 2026-12-15, round 2 (from `.agent/reviews/DESIGN-024-review.md`)

All six findings are accepted; fix each, then re-run `npm run verify` if anything under `docs/design/tokens/` changed,
and ask the lead to run `design024.cjs` (new run directory) and the earlier suite on the new commit.

R4 (F1). Add one size assertion per row of D's *POS touch targets* table, scoped as the table is, with the floor cell at
144 as D:Responsive says. Prove it goes red once (for example a three-column phone menu grid), record that in the
Handoff, then restore.
R5 (F2). In `design024.cjs`: a full `measure()` with M-6 open at every size and in the rotated pass; open one POS modal
(settlement's Cancel payment or the order's manager approval) at 360x740 and 740x360 and measure it, with an exception
for the approval keys; on the four back-office screens, Tab through every enabled control and assert it takes focus and
its focus ring stays inside its scroll owner. Draw one dense-table example with the contained horizontal scroller (the
rule at D:876-877) so it can be measured, or say in D that no screen in this task has one and name where it first
appears.
R6 (F3). Register named responsive tokens in `docs/design/tokens/` (the phone grid as `repeat(2, minmax(0, 1fr))`, the
floor-cell minimum, the tablet office rail width, and any other borrowed value in the review's table), list them in
D:Responsive, and use them in `responsive.css`. Do not rename existing tokens. `npm run verify` green and
`packages/tokens/test/tokens.test.ts` unchanged.
R7 (F4). D's three sentences and the visible and spoken "86" strings in the Frost scripts take FE-038's wording;
identifiers, state names and the token `tag-86` stay. Add POS-03's `served-extremes-86` state at 360x740 to the gallery
and to `design024.cjs`, so the two-line tag rule is drawn and measured.
R8 (F5). Put "Includes tax" in the pinned strip directly under the Total on a phone and in a short window, so the tax
line stays under the figure it is part of (B-4). If the strip cannot hold it at 360x740 without clipping, keep a muted
Total row in the breakdown instead, and say which in D.
R9 (F6). Restore M-2's parenthesis after "(FR-C6, AC-12" and name the sitemap node "Idle countdown (final 30 seconds) /
expiry takeover".

R10. **Round 2 accepted by lead review, 2026-12-15** (a fully ruled fix round, no re-review). Evidence the lead ran or
read: the R4 red run (`evidence/DESIGN-024/red/`: three 107x96 tiles fail "Small tile" with the mutation); run6 on clean
`4c242c0`, `design024.cjs` 87 measurements and 45 keyboard walks with 0 failures, and design012 to design023 all green
(design019 998/998, design020 754/754); `caffeinate -i npm run verify` on `4c242c0`, 180 files and 6295 tests passed;
no path outside `owns`, `packages/tokens` unchanged; the four changed expectations stay exact matches; R8 seen in
`run6/settlement-360.png`. Parts B and C are complete. The task stays open only for Part A step 4, the owner's accent.

R11. **The owner's pick, 2026-12-15: try Lilac, `#eee6f7`,** in place of the grouping blue `#e2f4ff` ("okay try lilac";
DECISIONS 2026-12-15). Apply Part A step 4 now, as your Handoff lists it: D's front matter, colour roles and contrast
entries, the registry and generated CSS, and `visual-directions/visual.css`'s Frost grouping rules and literal fills.
Keep the historical comparison's reference blue on `accent-options.html`, and mark Lilac there as the owner's pick.
"Try" means the owner will look at it and may change it, so change the value in one place wherever possible and name
every file that carries it. `npm run verify` under `caffeinate -i`; then ask the lead for run7 and the earlier suite.
Earlier checks that assert the old blue may change only that expected value, listed in the Handoff, as R7's were.

R12. **Part A step 4 accepted by lead review, 2026-12-15; task complete.** `a9616c9` changes `--frost-group` to Lilac
`#eee6f7` in the registry and generated CSS, with D's colour prose and `visual.css`'s Frost fills. Lead evidence: run7 on
clean `a9616c9`, `design024.cjs` 87 measurements with 0 failures and design012 to design023 all green; a colour sweep of
every Frost POS and back-office fixture at 360 and 1280 (`evidence/DESIGN-024/run7/lilac/spot.txt`) finds Lilac on every
grouping surface and the old blue only on `accent-options.html`'s reference swatch; no `#e2f4ff` literal in `apps/`,
`packages/` or `e2e/`. Because both clients import `docs/design/tokens/frost.css` through `@pos/tokens`, this task also
recolours the built POS and back office: `npm run test:e2e:all` on `a9616c9`, 152 passed. The owner's pick is "to try"
and may be revisited after the owner sees it.

## Handoff

**Part A, steps 1–3.** I agree that the accent under review is Grouping. In
`8fc1c8b`, `F/accent-options.html` compares Oat, Eucalyptus and Lilac on
the same fired order, grand total, menu table, notice and secondary button.
Each preview states its hex value and the two measured text contrasts. The
lead checked the renders at 360, 1280 and 1440 wide and received the requested
Herdr notice. My recommendation is Lilac (#eee6f7). It keeps the fired band
distinct from pending green and leaves the two alert hues alone. The preview
uses the order line's reserved empty slot, so its price sits one slot and a
gap to the left of the subtotal.

**Part A, step 4.** The lead relayed the owner's choice to try Lilac
after the round 2 acceptance of B and C. I applied it in `a9616c9` under
R11. The owner can review it in the [comparison](../../docs/design/visual-directions/frost/accent-options.html)
and the [responsive gallery](../../docs/design/visual-directions/frost/responsive.html).

The three design files carrying the literal trial value are listed below.
This task file records the decision and its history.

- `docs/design/tokens/frost.tokens.json` is the editable source. Change
  the value of `--frost-group` there to try another accent.
- `docs/design/tokens/frost.css` is generated from the registry in order.
- `docs/DESIGN.md` mirrors the value in `colors.group`. Its colour roles
  and contrast table describe the trial. For another colour, update the
  mirror, the colour name and the ratios. I measured 13.86:1 for text,
  7.42:1 for muted text, 10.78:1 for Spruce and 3.23:1 for the control
  border against Lilac.

`docs/design/visual-directions/visual.css` imports the generated properties.
The Frost alias at line 44 feeds the POS, including the three former literal
fills on the prefilled amount, grand total and table header. Paper retains
its own Grouping value. `F/back-office/office.css` and `F/responsive.css`
already consume the token. The screen inventory names the POS
notice by role.
`F/accent-options.html` keeps the original blue swatch, Oat and Eucalyptus
local to the comparison. The owner's pick inherits the shared fill and
reads its hex from the same property. If the pick changes, move that
treatment and the label to the new pick and keep Lilac as a local sample.

I compared the registry with the previous commit. Only the Grouping
record changed, including its source alias. All 182 generated declarations
match the registry in order. No earlier check asserted the old blue, so
R11 changed no check. I ran `caffeinate -i npm run verify`. Typechecking
and all 6,295 tests in 180 files passed.

I read the lead's `../evidence/DESIGN-024/run7/` reports on `a9616c9`.
All 87 measurements, 45 keyboard walks and eleven earlier scripts passed.
The counts matched run 6. The lead's `run7/lilac/spot.txt` covers the
Frost pages at 360 and 1280. It shows Lilac on the fired headings,
grand totals, prefilled amount, solid tags, open table, closed-order
list header, settings group labels and office headers. The original blue
appears there only in the comparison's reference swatch. I checked the
screenshots of the comparison, order and payment strips, menu and Tables.
The phone strip keeps the included tax directly under Total.

I retained the blue swatch in `docs/design/visual-directions/review.css:22`
as history. It represents the original Frost proposal in the direction
picker. Open the comparison or responsive gallery above for the current
trial. The lead confirmed that both applications import the generated
stylesheet through `packages/tokens`. Rebuilding both clients therefore
picks up Lilac without any application or package edits.

**Part C.** In `f20407a`, S §§2–3 and I's two client introductions replace
the single device targets with phone, tablet and laptop. I's POS-03, M-2,
BO-03, BO-04 and C-3 entries carry FE-038's tags, spoken names, statuses,
picker labels and both option explanations. Technical names and requirements
retain the term 86. I's shared POS chrome, POS-01, POS-04, office frame,
BO-01, M-6 and BO-08 record the manager-set limits, with defaults of 10 and
60 minutes and changes applying only to later sign-ins. The POS reserves
the idle slot and shows seconds only in the last 30 seconds. Polls do not
extend either session. Part B aligns M-4 and the sheet notes with the same
layouts and records the Release exception.

**Part B.** In `f903dc1`, D's Responsive section defines width classes,
orientation and short-window rules, each shell, touch minima, scroll owners,
sheets, settlement, sign-in, forms, data tables, dialogs and M-6.
The phone layout covers widths from 360 to below 768 CSS pixels (360×740).
The tablet layout covers 768 to below 1280 (768×1024 and 1024×768).
The laptop layout covers 1280 through 1920 (1280×800 and 1920×1080).
Width determines the class in either orientation. Below 640 pixels high,
the short-window rules also apply.

`F/responsive.html` has all 40 links. The screen and size parameters select
a real viewport. The live link uses `?size=window`. The eight existing
fixtures opt into `F/responsive.js` and `F/responsive.css` for this review.
Without the review parameter or frame they retain their historical layouts.
The POS examples are POS-01's PIN pad, POS-02's floor, POS-03 with the
item sheet open and POS-04 during partial settlement. The office examples
are BO-01, the shell with its rail, BO-05 with an active table label edit
and BO-08 before DESIGN-025. The drawings add no route, product control
or application code.

On the phone the order actions precede the menu. During a sheet the total
stays pinned, order lines are read-only below the choices and Cancel and
Add stay visible. Settlement retains its inline tender panel and shows the
total and balance once, above the scrolling content. The office navigation
keeps the current page and the existing departure guard. These are drawings
of the named states. The countdown shows a sample second. The prototypes
do not implement a live session timer or prove every application state.

**Exceptions and open decisions.** The global Release entry at S:120 conflicts with
the existing POS-04 and POS-07 drawings. R2 resolves this design task by
leaving Release absent there. On POS-04, releasing the actor alone could
leave the order locked for up to five minutes while the checkout lease
expires, contrary to FR-G14. For the owner and the Phase 2/4 plan, I
recommend retaining that omission until the actor and lease outcome is
defined. Cancel payment retains its existing meaning. No other screen needs
a new navigation step or an exception to the responsive patterns identified
here. In particular, POS-05/06 use the list, summary and sheet rules, and
wide reports and audit tables use the contained table scroller. DESIGN-025
and DESIGN-026 still own their new content.

**Evidence.** I ran `npm run verify` with local PostgreSQL access. Typechecking
and all 6,295 tests in 180 files passed. The lead ran the browser checks.
The first two runs exposed three measurement errors. The corrected check
allows the specified total bleed only inside its parent, measures closed
and expanded review controls separately, and hit-tests each text fragment
of a wrapped link. I removed the repeated phone figures. I read the lead's
run 4 report for `f903dc1` in `../evidence/DESIGN-024/run4/design024.json`.
All 68 measurements passed, including the 740×360 rotation. It checks
page overflow, scroll reachability, target bounds, fixed elements and the
sheet's committed total. The 58 captures also include M-6 and the menu
after Cancel.

I reviewed the lead's rerun on the same commit in
`../evidence/DESIGN-024/run4/earlier/`. All eleven earlier scripts and
`design024.cjs` exited 0 with no errors or failures. The counts below
give the number of checks each earlier script completed.

| Script | Checks | Script | Checks |
| --- | ---: | --- | ---: |
| design012 | 421 | design019 | 998 |
| design013 | 371 | design020 | 754 |
| design014 | 287 | design021 | 543 |
| design016 | 399 | design022 | 691 |
| design017 | 350 | design023 | 1,946 |
| design018 | 733 | | |

These are Chromium checks on the host.
Physical devices, production end-to-end tests and the future layout of
every undrawn state were outside this pass.

### Round 2

**R4.** In `6503e17`, `design024.cjs` measures each row of D's POS touch
table at all five widths. It also checks the 144px floor minimum, the
quantity keys and the empty reserved line slot. A separate pending order
exercises Remove. The lead's deliberate failure run is in
`../evidence/DESIGN-024/red/`. The test temporarily forced three columns
on the 360px menu. It caught three 107×96 tiles against 150×96. I removed
that override. Of 68 measurements, 17 failed in that run, including two
findings independent of the mutation.

First, I had applied the 72px standard minimum to compact actions. As the
lead confirmed, D assigns 48px to Release and secondary floor actions and
72px to New quick sale. Second, the lead measured the existing laptop
category on development at 1280×800. The rail's 1px divider left only
171px inside the 172px box. The responsive drawing now paints the divider
over the edge and checks the full 172×72 target.

**R5.** The check measures M-6 with its password message visible and the
manager approval modal with all twelve 72px keys at the five review sizes
and 740×360. It scrolls through each dialog's text and actions. On all
four office drawings and M-6 it also walks the enabled controls by Tab,
using arrow keys within the native radio group. It checks the focus ring
and its 6px clearance against the viewport and clipping ancestors. The rail
leaves space on both sides. Centring every newly focused button during a
pointer press displaced the M-6 opener on the phone in the first preflight.
I restricted centring to visible keyboard focus. In `preflight2/`, the
lead recorded 87 measurements and 45 keyboard walks with no failures.
None of these eight drawings requires a horizontal table scroller. D names
BO-12's audit table as the first example requiring one. This pass does not
certify that future layout.

**R6.** D lists six geometry tokens with their uses. The registry and
generated CSS now provide two zero-minimum POS columns, minimum floor
width and height, the tablet office rail, the POS modal action minimum
and the tender amount minimum. All 176 previous records are unchanged.
The token tests are unchanged.

**R7.** The POS order and served menu, BO-03, BO-04 and their fixture
pickers now use FE-038's wording, including the spoken tile name and
the two option explanations. I checked the Frost fixture sources for
the old strings. None remains in visible or spoken copy. State IDs,
command values and `tag-86` still identify the same states. The 41st
gallery link opens `served-extremes-86` at 360×740. The 164×96 tile
showed 99.999.999 beside a two-line “Out of stock” tag.

Only four earlier expectations changed. The selectors, state IDs and
assertions are intact.

| File and line | Previous expectation | Current expectation |
|---|---|---|
| `design019.cjs:149` | {name} is now marked 86. It stays hidden from the POS while it or its category is archived. | {name} is now out of stock. It stays hidden from the POS while it or its category is archived. |
| `design019.cjs:163` | Mark Steak 86 | Mark Steak out of stock |
| `design020.cjs:32` | 86 | Out of stock |
| `design020.cjs:118` | Archived item · 86 · Unavailable | Archived item · Out of stock |

The third row replaces one complete action label in the anchored list
of commands that BO-04 must omit.

**Gallery correction after run 5.** On `d729b96` the lead measured 87
layouts and completed 45 keyboard walks with no failures. The 66 captures
are in `../evidence/DESIGN-024/run5/`. I missed the separate captions in
the main gallery manifest. Both `design019` (997/998) and `design020`
(753/754) failed only “every state registered in gallery”. The other nine
earlier checks passed. I corrected the following Frost captions in
`docs/design/visual-directions/manifest.js` without changing a check.
I evaluated both versions and compared the arrays. The two office lists
match their fixture lists exactly, the changed POS entries match their
picker, and every state ID, position and Paper caption is unchanged.
The last three replacements run after Paper keeps the original pairs.

| Manifest line | Previous caption | Frost caption |
|---|---|---|
| 25 | Served menu — Nasi Goreng 86 | Served menu — Nasi Goreng out of stock |
| 37 | Served M-2 — 86 while open | Served M-2 — out of stock while open |
| 66 | Served pending lines — plural 86 refusal | Served pending lines — multiple out-of-stock lines |
| 71 | Served menu — largest price with 86 tag | Served menu — largest price with Out of stock tag |
| 504 | Item marked 86 | Item marked out of stock |
| 536 | Phase 4 only — 86 refused during quick-sale payment | Phase 4 only — Out of stock refused during quick-sale payment |
| 540 | 86 — pending | Out of stock — pending |
| 544 | 86 — unknown | Out of stock — unknown |
| 548 | 86 — failure | Out of stock — failure |
| 552 | 86 — session | Out of stock — session |
| 1370 | Editing an archived, 86’d item | Editing an archived item that is out of stock |
| 1838 | Item 86’d — disabled in place | Item out of stock — disabled in place |
| 1839 | Fire blocked — 86’d pending line | Fire blocked — out-of-stock pending line |
| 1840 | Sheet — item 86’d mid-selection | Sheet — item out of stock mid-choice |

**R8 and R9.** The phone and short-window strip holds “Includes tax”
immediately under Total. Both figures come from the committed breakdown.
The 360px and rotated captures show that the strip fits, so the scrolling
breakdown omits both rows. I restored the AC-12 parenthesis in I's M-2
and the countdown and expiry takeover in S.

**Verification.** The host slept during two attempts at `npm run verify`.
The lead ran the same command with `caffeinate -i` on the tree committed
as `6503e17`. I read `../evidence/DESIGN-024/verify-caffeinate.log`.
Typechecking and all 6,295 tests in 180 files passed in 104 seconds.

I reviewed the lead's round 2 browser results for `4c242c0` in
`../evidence/DESIGN-024/run6/`. All 87 measurements and 45 keyboard
walks passed. The run produced 66 screenshots. All eleven earlier scripts
reported no errors or failures, with the same counts as run 4. Both
gallery comparisons passed after the caption correction. The full
`design019` result was 998/998 and `design020` was 754/754.

DONE
