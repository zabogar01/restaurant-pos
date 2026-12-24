# DESIGN-026 review: the day-level dashboard on BO-02

**Reviewed commit:** `58d09e5dcc397d6844d26af4f5ee73ef7c9a4ad0` on `agent/design-026`, against `development`.

## Verdict

**Findings.** There are six: two medium and four low. No boundary is broken by a sales figure, and Part A adds no live
sales query. Findings 1 and 2 should be settled before the drawing is used as a build authority. Finding 2 needs a
decision only if the owner wants Part B.

In the locations below, `today.js`, `today.css`, `today.html` and `today-reauth.js` are in
`docs/design/visual-directions/frost/back-office/`.

## Findings

### 1. Medium: first run also claims that nothing has been ordered

**Location:** `today.js:95` and `today.js:104-105`; `docs/design/SCREEN-INVENTORY.md:736-738`; the `empty` label in
`docs/design/visual-directions/manifest.js`.

**What is wrong.** One state, `empty`, now controls two independent facts. It means that no business day has closed, and
it also removes the open orders and says "Nothing has been ordered yet." DESIGN-016 used that sentence for a state called
"No trading yet", where it was true. This task renamed the state "First run — no closed days" and kept the sentence. The
inventory defines the state only by the absence of a report and does not say that the order list is independent.

**Authority.** FR-I1 (a business day is open before any has closed), FR-I2 and ruling I-2 (open orders are what this
landing is for), and Part A items 5 and 6 of the task.

**Failing scenario.** On the restaurant's first evening three tables are open and no day has closed. A builder who follows
`empty` hides the three orders and tells the manager that nothing has been ordered. Later that evening all the orders are
closed, and the page still says so. No gallery state shows a first run with trading in progress, so the checks cannot
catch this.

**Proposed fix.** Choose the order content from the open-orders read alone, and the report content from the stored-report
read alone. Draw `empty` with the ordinary outstanding orders, or add a first-run state that has them. With no open
orders, use the `ready` sentence, because this read cannot prove that nothing was ever ordered. State the independence in
the inventory.

### 2. Medium: Part B's comparison misleads for most of every day

**Location:** `today.js:84-93`, through the shared `comparison()` at `today.js:33-38`; the third bullet of the proposed
contract rules in the Handoff.

**What is wrong.** The proposal compares sales so far with a whole earlier day and gives the result a direction. With the
drawn figures the headline reads "Down −972.075 from Mon 5 Oct 2026" at 20:18. The line "Comparison with the full previous
business day" is accurate, but it is a separate muted line above the headline. The direction sits directly under the
figure and is what a manager will read. This answers the lead's third question: the disclosure is not enough.

**Authority.** Part B item 1 requires that nobody mistakes the panel for a report. PRD §8 and the 2026-12-02 ruling
exclude hourly reporting, so a like-for-like comparison at the same time of day is not available as a remedy. No
requirement grants the comparison, and the task asks Part B only for the same headline and tiles.

**Failing scenario.** Halfway through a day that will finish well ahead of yesterday, the page says "Down" and shows a
large negative amount. It stays that way until the day's net sales pass the previous day's total.

**Proposed fix.** Remove the signed comparison from Part B. If a reference is useful, show it without a direction, for
example "Last closed day, Mon 5 Oct 2026 (full day): 2.327.575". Replace the Handoff's sentence "Compare only with the
last complete stored report when one exists" with: "Show no direction or difference while the business day is open. The
last closed day's net sales may appear as a labelled full-day reference."

### 3. Low: two closed days with the same opening date cannot be told apart

**Location:** `docs/DESIGN.md:1386-1394` and `:1404-1421`; `docs/design/SCREEN-INVENTORY.md:715-721`; `today.js:33-38`
and `:57-64`.

**What is wrong.** The documents order reports by close and label each only by its opening WIB date. PRD §9 defines a
business day as running from one close to the next, so two can open on one date. The Handoff notices this for the link
identity and correctly requires the stored report identity. Neither design document says what the manager then sees or
hears.

**Authority.** FR-I1, FR-I3, the business-day naming rule in PRD §9, and acceptance criterion 4 (a builder can apply the
section without asking).

**Failing scenario.** A day opened at 08:00 on Monday 5 October is closed at 14:00, and the next day opens at once. After
the second close the trend has two rows reading "Mon 5 Oct". Their accessible names differ only by amount, and the
headline compares "Mon 5 Oct" with "Mon 5 Oct 2026".

**Proposed fix.** Add one rule to *Charts and figures*: when two displayed reports share an opening date, add the closing
time in WIB to each label, comparison and accessible name, for example "Mon 5 Oct, closed 14:00". BO-11 already shows a
closing time. Add a drawing of the case.

### 4. Low: M-6 over Today promises to keep changes that cannot exist

**Location:** `today-reauth.js:26-35` and `:65`; `docs/design/SCREEN-INVENTORY.md:752`, against `:1485` and `:1499`.

**What is wrong.** The inventory now says "Today has no draft of its own", yet M-6 over Today says "Your unsaved changes
are kept", the logout step says "Log out and discard your changes?", and the resumed notice says "Your changes are still
here." The designer copied the approved shared copy exactly, so this is a gap in the shared contract rather than a copying
error. It is still visible on this screen, and the Handoff does not list it as a question.

**Authority.** Acceptance criterion 6 (every question raised and not ruled is listed with a proposed answer). The exact
copy in the M-6 table assumes a draft and has no variant without one.

**Failing scenario.** A manager reads the dashboard, goes idle and returns. The page asks them to protect or discard work
they never started, and they go looking for it.

**Proposed fix.** The lead should rule on a variant without a draft for every read-only back-office screen. Proposed copy:
"Your session timed out" / "Continue as {username} to return to this page."; Log out acts without a discard step; the
resumed notice is only "Your session has resumed." Until that is ruled, list it as an open question.

### 5. Low: the drawing treats zero net sales as a day without orders

**Location:** `today.js:60`.

**What is wrong.** The trend link adds `state=emptyday` whenever `day.net===0n`. BO-11's `emptyday` drawing says "The day
was opened and closed with no orders" and that every figure is zero. Zero net sales do not establish that.

**Authority.** FR-I5 (gross sales and the order count include refunded orders) and FR-G11 (a zero-total order counts as an
order that reached `CLOSED`).

**Failing scenario.** Every order on a day was refunded. Net sales are zero, while gross sales, refunds and the order count
are not. The link opens a report saying there were no orders. In `prior-zero`, the 4 October sample carries no order count
at all, but its link makes the same claim.

**Proposed fix.** Choose the `emptyday` sample from an explicit no-orders fact on the sample. State in the inventory that
zero net sales are not the empty-day condition. The average already depends correctly on the order count (`today.js:41`).

### 6. Low: two rules still leave a builder guessing

**Location:** `docs/design/SCREEN-INVENTORY.md:742-748`; `docs/DESIGN.md:1396-1402`.

1. `partial` is defined only for a successful day and order read with failed reports. The opposite case, where the reports
   arrive and the order read fails, is undefined. A builder could show sales with the order section missing, which would
   hide the I-2 content without saying so. **Fix:** state that a failed day or order read uses the whole-page `error`
   state even if the reports arrived, or draw a second partial state with an explicit notice in the orders' place. Also
   say that a failed reports-only retry returns to `partial`.
2. The tile rule says "three columns" and then "At 360 use one tile per row". The drawing uses one column for the whole
   phone class, 360 to below 768 (`today.css:111`). **Fix:** replace "At 360" with "On phones".

**Authority.** Acceptance criteria 1 and 4, and Part A item 6 (a partial read must say what is withheld).

## The lead's five questions

1. **Figures.** They match FR-I5. A refund or discount reversal cannot arrive from an order closed on an earlier business
   day: an order belongs to the day in which it was created (FR-I1), that day cannot close while the order is open
   (FR-I2), and refunds against a closed day are blocked (FR-H7, B-9). The average is one exact integer division, rounded
   half up once for display, which satisfies FR-M3 and B-2. I recomputed 2.327.575 ÷ 9 as 258.619 and 1.355.500 ÷ 7 as
   193.643.
2. **Live reads and removal.** Part A reads the open day, open orders and print incidents, as BO-02 already did, plus
   stored reports. Part B can be removed without changing Part A's data or rendering. Removal also has to cover the
   manifest entry, the state in `design026.cjs` and its count of 90, the count of 156 in `design024.cjs`, the
   `.snapshot + .snapshot` rule, and the proposal lines in the inventory and sitemap. The Handoff names the function, the
   call and the review coverage, but not the CSS rule or the document lines.
3. **Partial day against full day.** It misleads. See finding 2.
4. **The check changes in `e1937dd`.** I found nothing that hides a product layout failure. The only `<details>` on Today
   is the review fixture outside the product, and its summary is still measured. The phone rail is not a disclosure, so it
   is still measured. Comparing both URLs after load is sound, and the requested state is asserted separately. The limit
   of the script is coverage: it checks only the states drawn, which is why findings 1, 3 and 5 pass.
5. **Charts and figures.** A builder can apply most of it. Findings 3 and 6 are the gaps.

## What I ran and what I did not

**Observed**

- `npm run verify` exited with code 0: typecheck passed, and **6,295 tests in 180 files** passed. It first waited for
  another server test run to release the database.
- The working tree was clean and `HEAD` was the commit above both during and after that run.
- `git diff --stat e1937dd HEAD` lists only the inventory, the sitemap and the task file, so the lead's browser runs cover
  the final drawings, `docs/DESIGN.md` and the check scripts.
- The branch changes nothing under `apps/`, `packages/`, `db/`, `e2e/` or `docs/design/tokens/`, and none of the four
  product documents.

**Inferred from reading the source**

- Every failing scenario above. I did not reproduce them in a browser.
- The three contrast ratios, which I calculated from the token values.

**Not done**

- I did not see any screen rendered. My one attempt to run headless Chrome was refused by the session's permissions, and I
  did not retry it. I make no independent claim about visual quality, clipping or the position of the fold.
- I did not run `design012.cjs` to `design026.cjs`. Their results are the lead's, as quoted in the task file.
- I made no mutation run. I tested no physical device and no screen reader.

## Cleared

- **Tiles and headline.** The six tiles are FR-I5 figures or the one stated derivation. The closed-day example agrees with
  BO-11's figures for net and gross sales, refunds, net discounts, orders and whole-order voids.
- **Scope.** There is no hourly, item, category, modifier, labour or tip figure, no date range, and no order command. The
  quick actions are routes only (FR-G12), and the open orders do not link to the POS (I-6).
- **Order of content.** Open orders come before sales in the document and on phones and tablets, and sit on the left on
  laptops. The emergency banner and receipt chip stay in the shared frame with different urgency (FR-E3, FR-E6).
- **Closed-day states.** One closed day, a zero day, an earlier day with zero sales, and unchanged sales each have correct
  words. An undefined average shows a dash, and a zero day keeps its point.
- **Read failures.** `loading` and `error` make no day, order or sales claim. `partial` withholds every report figure and
  retries the reports alone.
- **Chart.** Bars start at zero, their widths come from integer arithmetic, and the graphic is hidden from assistive
  technology. Each point is one native link with a full accessible name. Direction uses words and a sign, never colour
  alone. The stated contrasts of 10.8:1, 13.1:1 and 12.5:1 are correct.
- **Part B marking.** It appears only in `today-proposal`, says that it is not a report, adds no point to the trend and
  has no report link.
- **Earlier checks.** Exactly two earlier assertions changed, in `design016.cjs` and `design024.cjs`. Both are named in the
  Handoff and both are justified.
- **Style move.** The Today rules removed from `entry.css` were used by no other page.
- **Sitemap.** It matches the drawing and keeps ruling I-2.
