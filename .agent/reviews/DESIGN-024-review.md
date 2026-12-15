# DESIGN-024 review — responsive rules, accent options, copy and idle updates

**Reviewer:** Claude Opus 5.5, 2026-12-15. **Branch:** `agent/design-024` at `ffc88ef` (work under review `8fc1c8b` to
`918b434`, per ruling R3). **Scope:** Parts B and C and Part A steps 1 to 3. Part A step 4 (applying the accent) is
outside this review because it waits on the owner.

## 1. Verdict

**findings.** Part C is done as the task asks. The responsive rules in `docs/DESIGN.md` are detailed enough that a builder
can apply them without asking. They break no boundary, and no action becomes unreachable at a smaller size. The accent
comparison does what Part A steps 1 to 3 ask, and its contrast figures hold up. The weakness is in the evidence. R3 asks
whether `design024.cjs` measures what Part B and AC-38 require, and it measures only part of it. It checks the size of
four kinds of POS target and lets every other minimum in D's touch table go unchecked. It never moves keyboard focus.
It never opens M-6 or any POS modal in a short window. The responsive stylesheet also builds its new sizes out of tokens
that belong to other components. One of those is the back-office report column token, and it now also sets the phone
menu grid. A later change to that token would shrink the menu tiles below their minimum, and the check would not see
it. The report has six findings: two medium, two low and two nits. None of them needs a ruling from the owner.

## 2. Findings

### F1 (medium) — `design024.cjs` does not measure most of the POS touch minima that Part B item 2 says must hold

**Location:** `docs/design/checks/design024.cjs:94-95`.

**What is wrong.** The check asserts a minimum size for only four kinds of target: `.key` and `.flow-stepper button`
(88 wide, and 72 or 88 high), plus `.flow-save`, `[data-cancel]`, `[data-option]` and `.floor-table` (72 high). D's
*POS touch targets* table (`docs/DESIGN.md:823-840`) lists many more minima, and none of them is measured:

- a menu tile, 150×96;
- a category row, 172×72;
- a payment-method button or Add, 56 high;
- a compact POS action, 48 high;
- a pending-line remove control, 56×56;
- the header back link, 48 high and 64 wide;
- a primary action, 72 high: Send, Settle, Discount, Void order, the floor actions and Release.

The floor cell is checked against 72, but D's new Responsive section (`docs/DESIGN.md:901`) says it starts at 144.
The check's other assertions do look at these elements, but only at position: "Clipped" tests whether they are cut off
and "Covered" tests whether something sits over them. None of that tests size.

**Authority.** The task's Part B item 2 says "Touch targets stay at least the size `D` requires today." AC-38 says
every action is usable at the five sizes, by touch on the POS. AC 3 of the task makes `design024.cjs` the evidence for
the redrawn screens.

**Failing scenario (reasoned from the code, not run).** Suppose `[data-layout="phone"] .menugrid` were changed to three
columns. At 360×740 each tile would be about 106 px wide, below the 150 minimum. No assertion would fail:

- `.tile` matches neither the "Small key" condition nor the "Small target" condition;
- the tile name ellipsizes by design, and `.served-tile-name` is excluded from the overflow test (`:55`);
- the default prices ("100.000") still fit, so nothing reports as clipped.

The check would still report "0 failures".

**Proposed fix.** Add one assertion for each row of D's touch table, scoped the way the table is:

- `.tile`: at least 150×96;
- `.cat`: at least 172×72;
- `.settlement-methods .btn` and the Add button: at least 56 high;
- `.pos__bar > a:first-child`: at least 64×48;
- `a.line__x`: at least 56×56;
- `.actions .btn`, `.floor-action` and Release: at least the row they belong to;
- `.floor-table`: at least 144 high.

Run it once with a deliberately narrowed grid to show it goes red.

### F2 (medium) — The check never tests keyboard reach, and never opens a dialog in a short window

**Location:** `docs/design/checks/design024.cjs:75-96` (control walk), `:153-160` (M-6), `:164-173` (rotation).

**What is wrong.** There are three gaps:

1. **Keyboard reach is never tested.** The check reaches each control with `scrollIntoView` and a hit test, and never
   moves focus. A back-office control left out of the tab order would pass, and so would one whose 6 px focus ring is
   cut off by its scroll container. D:Responsive (`docs/DESIGN.md:876-877`) forbids both. The rule for dense tables
   (a horizontal scroller inside the table that takes keyboard focus and is labelled by the caption) has no drawn
   example at all, so no measurement could cover it.
2. **M-6 is checked only for its buttons.** At the five sizes the M-6 check asks only whether the footer buttons sit
   inside the viewport. It does not run `measure()` with the dialog open. So the password field, its message and the
   dialog body are never tested for clipping, although D says "Keep the password and its message reachable"
   (`docs/DESIGN.md:1026`).
3. **The short-window dialog rules are never exercised.** The rotated pass at 740×360 runs `measure()` on each page as
   it loads, and opens no dialog. The rules written for short windows are therefore never run:
   `[data-short] .office-dialog[open] { overflow-y: auto }` (`responsive.css:235-236`), the POS modal height cap
   (`responsive.css:29-30`), and D's "let the whole dialog scroll" (`docs/DESIGN.md:963`). No POS modal, whether
   approval, cancel payment or reauthentication, is opened at any size.

**Authority.** AC-38 requires every action to be "reachable … by keyboard on the back office". The task's Part B item
3 covers "dialogs and M-6". R3 asks whether the check measures what Part B and AC-38 require.

**Failing scenario (reasoned, not run).** At 740×360, M-6's head, its fixed-username line, the password field, the
alternate-manager path and the footer together need more than the 336 px left after D's 12 px clearance. If the dialog
body were `overflow: hidden` instead of scrolling, the password message would be cut off and the run would still pass.
It passes because the rotated loop never clicks `#idle`.

**Proposed fix.**

- In the rotated loop, open M-6 on `shell` and run `measure()` with the dialog open.
- In the main loop, replace the footer-only M-6 check with a full `measure()`.
- At 360×740 and at 740×360, open one POS modal (settlement's Cancel payment, or the order's manager approval) and
  measure it. Approval keys are 72×72, so the "Small key" rule will need an exception for them.
- On the four back-office screens, walk Tab through the page. Assert that every enabled control receives focus, and
  that its focus ring, measured 6 px outside the control, stays inside its scroll owner.

### F3 (low) — The responsive layouts borrow tokens that belong to other components

**Location:** `docs/design/visual-directions/frost/responsive.css`, with D:Responsive's sentence "All measurements here
compose existing tokens" (`docs/DESIGN.md:879`).

**What is wrong.** To keep raw sizes out, the stylesheet builds new layout values from tokens named for something else:

| Token | It belongs to | Here it also sets |
|---|---|---|
| `--frost-report-columns` (`1fr 1fr`) | the back-office report detail | the phone menu grid, the phone floor grid, and the payment-method grid on phone and tablet (`responsive.css:51`, `:84`, `:106`) |
| `--frost-office-nav-width` (220 px) | the back-office rail | the width of a POS floor cell on a laptop (`:21`) |
| `--frost-category-width` (172 px) | a POS category row | the back-office rail on a tablet (`:182`) and the POS modal footer columns (`:31`) |
| `--frost-tile-height` + `--frost-action-compact-height` | a tile and a compact action | the 144 px floor-cell minimum (`:18`) |

D's prose gives the pixel values but does not name the token a builder should use. A builder therefore either
hard-codes 172, 220 and 144, or copies the borrowing. There is a second problem: `1fr 1fr` gives each column an
automatic minimum. D's own rule is "Give each flexible track a zero minimum" (`docs/DESIGN.md:872`).

**Authority.** The task's Constraints say "No raw colour, size or weight; any new token registered and listed." NFR-5
says touch components and data-table components stay independent, and a POS touch grid driven by a back-office report
token couples them. D:Responsive's zero-minimum rule applies too.

**Failing scenario.** DESIGN-026 (the dashboard) is the next task likely to edit report layout. If it sets
`--frost-report-columns` to three columns, the POS phone menu drops to tiles about 106 px wide, the phone floor goes to
three columns, and settlement methods go to three columns on phones and tablets. Nobody would have touched a POS file,
and F1 means `design024.cjs` would not notice.

**Proposed fix.** Register a few named responsive tokens in `docs/design/tokens/`, for example a phone grid of
`repeat(2, minmax(0, 1fr))`, a floor-cell minimum width and height, and a tablet office rail width. List them in
D:Responsive and use them in `responsive.css`. `npm run verify` and the unchanged `packages/tokens/test/tokens.test.ts`
must then stay green, as the Constraints require. If the designer prefers not to add tokens, D should at least state
the values as deliberate choices and say which component token each one mirrors.

### F4 (low) — `D` and the Frost drawings still show "86" to the reader, so `D` now contradicts `I`, and the "Out of stock" tag rule has no drawing

**Location:**

- D's component specs: `docs/DESIGN.md:1159` ("*86* and *Put back on* actions"), `:1172-1173` (the tile tag "reading
  *86*"), and `:2216` (BO-04's status "“86 · Unavailable”").
- The POS drawings: `frost/pos/order.html:202` and `:359`, plus `frost-served-catalog.js:177` and `:225` (the tag text,
  and the spoken label ", unavailable, 86").
- The back-office drawing: `frost/back-office/menu.js:54`, `:134` and `:154`.

**What is wrong.** Part C updated I and S to FE-038's wording, but these strings, which a person reads, still say "86".
POS-03's gallery drawing loads `frost-served-catalog.js`, so any unavailable tile drawn at the five sizes would say "86".
D:Responsive's new rule (`docs/DESIGN.md:926`) is: "Keep the 'Out of stock' tag readable next to the full price,
allowing two lines in the tag." No drawing at any size shows that tag. FE-038's lead verify asked for exactly this
("The designer revisits tile sizes in the responsive task"), after FE-038 found that the tag wraps to two lines on a
150 px tile at the largest price.

**Authority.** The task's Objective 3 and Part C item 1 name only S and I, so this does not fail acceptance criterion 4
in its strict reading. It does leave D, the visual authority, contradicting I on the same string. DECISIONS 2026-12-01
(as cited in FE-038) and FE-038's ruling 2 apply to both clients.

**Failing scenario.** A builder working on BO-04 reads D:2216 and finds the status “86 · Unavailable”. I's BO-04 entry
says "Out of stock". The production build, after FE-038, says "Out of stock". A phone tile at 164 px with the tag at the
largest price has never been drawn or measured.

**Proposed fix.**

- Change the three D sentences to FE-038's wording. Keep the token name `tag-86`.
- Change the visible and spoken "86" strings in the three Frost scripts. Leave identifiers and state names as they are.
- Add the `served-extremes-86` state of POS-03 at 360×740 to the gallery and to `design024.cjs`, so that the two-line
  tag rule is drawn and measured.

### F5 (nit) — On a phone, the price breakdown ends with "Includes tax" and no Total row above it

**Location:** `responsive.css:128-132`, with D at `docs/DESIGN.md:949` and `:975`.

**What is wrong.** On a phone, and in any short window, the grand row is hidden from the order and settlement price
breakdown, and the total appears only in the pinned strip. The breakdown then reads Subtotal, discount, Service charge,
"Includes tax 10%". The tax line, which sat under the Total it is part of, now sits under the service charge, where it
can be read as one more line to add. The word "Includes" still states the meaning, so no boundary is broken.

**Authority.** B-4 (the tax figure is derived and never added). This finding is about how the screen reads, not about
the arithmetic.

**Proposed fix.** Choose one:

- move "Includes tax" into the strip, directly under the Total;
- keep a muted "Total — shown above" row in the breakdown.

### F6 (nit) — Two wording losses in Part C

**Location:** `docs/design/SCREEN-INVENTORY.md:1224` and `docs/design/SITEMAP.md:120`.

**What is wrong.**

- **M-2.** When the new copy was added to M-2's state list, the parenthesis "this exact behaviour is specified, not a
  suggestion" was dropped. That note protected AC-12's rule (choices kept, Add disabled, change explained).
- **The sitemap.** Its node "Idle countdown / expiry takeover" became "Final 30 seconds / idle expiry". The word
  "countdown" and the expiry takeover are gone, so the node no longer says what is drawn there.

**Proposed fix.** Restore the M-2 parenthesis after "(FR-C6, AC-12". Name the sitemap node "Idle countdown (final 30
seconds) / expiry takeover".

## 3. What I ran and what I did not

**Observed:**

- I ran `npm run verify` on `ffc88ef`. The typecheck was clean, and 180 test files and 6295 tests passed (exit 0). This
  matches the lead's and the designer's counts.
- The tree did not move. `git status --porcelain` was empty, and `HEAD` was
  `ffc88ef05d51f59953d35fe6997dd22c2dc81ce4`, both before verify and after it.
- I read the full diff against `development`: D, I, S, `design024.cjs`, `responsive.css`, `responsive.js`,
  `responsive.html`, `accent-options.html`, and the one-line script hooks in the eight fixtures. I also read
  `settlement.html`, the relevant parts of `order.html`, `office.css`'s grouping uses, FE-038's task file on
  `development`, and PRD §1, §2, FR-A2, FR-A2b, FR-B1, NFR-5, NFR-6, AC-28, AC-37 and AC-38.
- I recomputed by hand the Lilac candidate's contrast against `--frost-text` (#032125) and `--frost-muted` (#354d51):
  13.86:1 and 7.42:1, matching the page. I did not recompute Oat or Eucalyptus.

**Not run:**

- No browser check. I did not run `design024.cjs` or the earlier `design012` to `design023`. As R3 says, the lead's run
  4 is the browser evidence.
- I could not read the run-4 files, because `../evidence/DESIGN-024/` is outside this session's permitted paths. My
  knowledge of them (68 measurements, 0 failures, 58 screenshots, and all earlier scripts exiting 0) comes from R3 and
  the Handoff, not from the files. The counts do agree with the code: 40 pages, plus 15 with the disclosure open, plus
  5 menus, plus 8 rotated pages, makes 68 measurements; 40 + 5 + 5 + 8 makes 58 screenshots.
- No mutation run. The failing scenarios in F1 and F2 are reasoned from the check's source, not run.

## 4. Cleared

- **Part A steps 1 to 3.**
  - `accent-options.html` shows Oat, Eucalyptus and Lilac on the four excerpts the task asked for. Each candidate states
    its value, its contrast against text and muted text, and why it suits a restaurant floor.
  - Every colour still comes from a token: the candidate values are applied only by overriding `--frost-group`.
  - The secondary hover matches `office.css:36`'s use of the grouping colour.
  - No colour token or `--frost-group` value changed (R1).
- **Part C, "out of stock".** Every copy row in I and S matches FE-038's *Copy rows changed*: BO-03's cell, action,
  accessible name, progress and result; BO-04's status, context sentence and both help lines; the POS tile and line
  tags; the spoken label; M-2's notice; and the three picker labels. The "86" that remains in I and S names the
  function, a state or a PRD term.
- **Part C, idle limits.** S and I no longer state 90 seconds, 30 minutes, 1280×800 or 1440 as a limit or a frame. The
  only exception is the historical "at 1280 x 800" in the narrative at `I:1388`. The ranges (POS 1–30 minutes, default
  10; back office 15–120, default 60) and the rule that a change applies only to later sign-ins match FR-B1 and AC-37.
  The eight-hour absolute lifetime is kept, and AC-28's polling rule is stated for both clients.
- **Part C, countdown.** Nothing is shown until 30 seconds remain. The countdown then runs "Idle 30s" to "Idle 1s"
  against the session deadline, including after a background tab resumes. Activity that extends the session clears
  the countdown, and polling never does.
- **R2.** POS-04 and POS-07 have no Release. The conflict with S:120 is recorded in the Handoff and in I's shared POS
  chrome.
- **Part B, D:Responsive.**
  - The width classes cover 360 to 1920. Width alone decides the class, so all five AC-38 sizes are assigned and a
    740×360 phone stays a phone. A short-window overlay applies below 640 px of height.
  - Each client's shell is specified for each class.
  - The POS rules cover the floor, the menu, the order panel, sheets, settlement, the PIN pad and modals. The
    back-office rules cover the rail, tables, forms, dialogs, M-6 and BO-01.
  - No rule hides an action or adds a navigation step. The phone rail wraps and scrolls, and on a phone sheet the
    order underneath stays inert, as it does on a laptop.
  - Reflow never sends a command, advances the idle deadline or dismisses a decision.
  - The total and the actor stay pinned at every class. This meets the requirement of `I:1340-1350` that the order
    stays readable while a sheet is open.
  - The phone settlement keeps change due, B-6's revenue sentence, Cancel payment and its explanation reachable.
- **`responsive.js`.** The strip shows the committed grand total. It uses the `.totals` block that `mockup.js` left
  visible, because `mockup.js` hides states with the `hidden` attribute and every `.totals` carries its own
  `data-when`. The sheet's draft amount never reaches the strip, and `design024.cjs:145-147` asserts that. Settlement's
  balance selection covers all 34 fixture states. Opened without the gallery or `?size=window`, the fixtures keep their
  original layouts.
- **What the check does test well.** It catches horizontal page overflow, horizontal overflow inside elements (allowing
  only the grand band's declared 8 px bleed), elements clipped by the viewport or an ancestor, controls covered by
  another element (tested on each line of a wrapped link), and pinned elements that move while the page scrolls. It
  measures the review disclosure open and closed, checks the 40 gallery links, and checks that each frame has the right
  dimensions. The measurement and screenshot counts agree with the code.
- **The Handoff.** It maps Parts A to C to their commits, lists the open question (the accent) as the closing BLOCKED,
  names the S:120 gap, and says that no other screen needs more than the rules.
