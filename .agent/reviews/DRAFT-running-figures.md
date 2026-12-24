# Draft: running figures for the open business day on Today (BO-02)

- **Author:** lead, 2026-12-24. **Status: draft, waiting for the owner.** Nothing here is applied to the contract.
- **Ruling it implements:** DECISIONS 2026-12-24, the owner agrees that Today may show running figures for the open day.
- **Source:** DESIGN-026 Part B, drawn as `today-proposal` in
  `docs/design/visual-directions/frost/back-office/today.html` (PR #194), and the rules in that task's Handoff.
- **Built in:** Phase 5, with the reports. Until the wording is approved, only the stored-report dashboard may be built.

## Why the contract has to change

FR-I3 to FR-I5 describe only the immutable report made at end-of-day close. No requirement lets a screen read sales
figures while the day is still open. No boundary changes: B-9 protects a closed day's report, and these figures are
never stored as a report.

## Proposed wording

### 1. PRD §4 I, new FR-I6 after FR-I5

> - **FR-I6** A manager can see running figures for the open business day in
>   the back office: gross sales, refunds, net sales, order count, average
>   sale, net discounts, and whole-order void count and value. They use
>   FR-I5's definitions over the orders of the open business day, all read at
>   one instant, and show that time. Average sale is net sales divided by the
>   order count. Open orders and tender drafts do not count towards sales.
>   They are labelled as not a report, are never stored or printed as one,
>   and make no claim of being up or down against another day. If they cannot
>   be read completely, none are shown. They refresh every 60 seconds while
>   the screen is visible, and refreshing does not extend the session
>   (FR-A2b).

### 2. PRD §7, new AC-39 after AC-38

> | AC-39 | With one order closed, one closed and then refunded, one voided and one still open in the current business day, the back office's running figures match manual calculation and leave the open order out of sales. They show the time they were read and are labelled as not a report. A cashier cannot read them. After end-of-day close they start again from zero for the new day, and the closed day's report is unchanged by them *(integration tests)* | FR-I6 |

### 3. ROADMAP Phase 5, new bullet after the FR-I5 bullet

> - Running figures for the open business day on the back office's Today
>   screen, never stored as a report (FR-I6)

### 4. ROADMAP Phase 5, "Demonstrable"

**Today:** "**AC-15, AC-16** pass here."

**Proposed:** "**AC-15, AC-16, AC-39** pass here."

### 5. ROADMAP Phase 6

**Today:** "Full acceptance pass, AC-1 through AC-38"

**Proposed:** "Full acceptance pass, AC-1 through AC-39"

## Left to the design and the plan

The last closed day's net sales as a labelled full-day reference, the reload when the business day changes, and the
"Try again" behavior are in the drawing and need no contract wording.
