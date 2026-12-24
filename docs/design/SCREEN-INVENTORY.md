# Screen inventory

Status: **confirmed by the product lead.** All seven conflicts and the implied list
are ruled on below; the rulings are built in [prototype/](prototype/).
Companion: [SITEMAP.md](SITEMAP.md). Source of truth: [PRD.md](../PRD.md),
[BOUNDARIES.md](../BOUNDARIES.md).

Every screen in both clients. For each: purpose, who reaches it and from
where, the states it must express, the requirements it satisfies, and the
decisions already fixed by the PRD that a designer must not re-open.

**"Must not invent" is the load-bearing column.** Everything listed there is
already decided. A prototype that contradicts one of those lines is wrong even
if it looks better.

## Conventions

- **States** are listed for every screen: `empty`, `loading`, `error`,
  `permission-denied`, `overflow`, plus screen-specific states. Where a
  standard state genuinely cannot occur, it says so and why — that is a
  finding, not an omission.
- **Overflow** describes how content stays reachable at every window size.
  Use the phone, tablet and laptop classes in [Responsive](../DESIGN.md#responsive)
  for both clients (NFR-6, AC-38).
- **Permission-denied** on the POS is rarely a blank wall. The POS has two
  authenticating roles and almost every POS action is cashier-permitted; the
  denial surface is the manager-approval modal failing, not a locked screen.
- `[RULED IN]` screens were not named by any requirement and have been ruled into
  the MVP by the product lead. `[MY CALL]` marks a choice the requirements leave
  open that the designer made. See §"Implied — rulings".

---

# POS client — 7 screens

On a phone, tablet or laptop the cashier works by touch, often one-handed
and mid-conversation. The cashier will not read a confirmation dialog — every
destructive path is either ungated by design (FR-H2) or gated by a PIN that
cannot be dismissed by muscle memory (FR-A6).

**Shared POS chrome.** Keep the actor visible throughout signed-in work.
Keep Release beside the actor wherever the screen already offers it. POS-04
and POS-07 retain their existing omission pending a ruling (DESIGN-024 R2).
A manager sets the POS idle limit in BO-08, from 1 to 30 whole minutes,
defaulting to 10. Each session keeps the limit in force at sign-in (FR-A2,
FR-B1, AC-37). Reserve space beside the actor but show nothing there until
30 seconds remain. Show “Idle 30s”, then the remaining whole seconds rounded
up through “Idle 1s”. Use the session deadline, including after a background
tab resumes. At expiry clear the chip and follow the screen's existing expiry
path, including POS-04's draft recovery. Activity that extends the session
clears the countdown until the next final 30 seconds. Background polling
never extends either client's session (AC-28). The payment lease has its own
label and deadline.

---

## POS-01 — Lock / PIN entry

**Purpose.** Identify the staff member for the next stretch of work, on a
device that is shared and unattended between uses.

**Reached by / from.** Cold start; expiry at the configured POS idle limit;
explicit release; session invalidation from the back office (FR-B3). It is the
POS's default state, not an exception.

**States and exact copy — DESIGN-015 (awaiting review).** Title and body are
separate strings. `{wait}` is the remaining server cooldown, formatted as
`{minutes} min {seconds} s` when both parts are nonzero (for example,
`4 min 12 s`), `{minutes} min` at exact minutes, and `{seconds} s` below one
minute. Never show a zero part or an attempt count.
Use `retryAfterSeconds` from the response to establish the deadline; count down
to zero without restarting it on render. A later server response replaces that
deadline. A supplied zero, or a countdown reaching zero, means the cooldown
has ended: remove its notice and enable entry, without submitting anything. A cooldown
response without valid `retryAfterSeconds` uses the general failure state;
never invent a duration.

| State | Trigger | Exact copy / presentation |
|---|---|---|
| Empty / resting | Cold start, explicit release, or `SESSION_IDLE` | “Enter PIN” / “Six digits”. No idle notice. |
| Short PIN | Locally, zero to five digits | Same resting copy. Confirm is disabled (`requireFull`); Enter does nothing and sends no request. Digits and backspace remain usable. Six digits enable Confirm; a seventh is ignored. |
| Loading | Sign-in request in flight | “VERIFYING”. Disable entry and repeat submission. |
| Error | `INVALID_CREDENTIALS` without cooldown details | “PIN not recognised” / “Enter your six-digit PIN again. Ask a manager if you need help.” |
| Throttled | `INVALID_CREDENTIALS` with `retryAfterSeconds`, or `THROTTLED` | “Sign-in locked for {wait}” / “Sign-in is cooling down. Wait for the countdown to finish, then enter your PIN.” Disable the whole pad until zero. |
| Session invalidated | `UNAUTHENTICATED` on a held session | “Your session has ended” / “Sign in again. Ask a manager for help if your PIN no longer works.” Do not infer the cause. |
| Unavailable | `UNAVAILABLE`, or no response | Shared general-state copy below, on the lock screen. |
| Something went wrong | General failure group below | Shared general-state copy below, on the lock screen. |
| Tender draft waiting | A payment draft exists in this tab, not an error code | “Payment in progress on this tab” / “{order label} — {outstanding} outstanding, {tender count} tenders drafted. Sign in to continue. Nothing has been recorded yet.” Use “1 tender drafted” for one. Figures come from the tab's draft store; the artifact is illustrative. |
| Emergency print incident present | Future incident presence signal | “Kitchen printer needs attention” / “Tap to sign in and view. No order details are shown before sign-in.” No Phase 0 state: no incident route exists. Keep the future fixture for C-6. |
| Overflow | The notice and pad exceed the window height | Scroll vertically to reach every key at full size. |

A fresh `UNAUTHENTICATED` response to the initial session lookup means resting,
not “Your session has ended”. There is no separate permission refusal at PIN
sign-in: the server provides only the same credential failure. Clear the PIN
after every response, including success; error notices remain until editing or
a new submission. Session notices and a local draft notice may coexist.

### Shared general failures — both clients, including POS-01, BO-01 and M-6

| State | Trigger | Exact title | Exact body | Action |
|---|---|---|---|---|
| Unavailable | `UNAVAILABLE`, or no response at all | “The system is unavailable” | “Wait a moment, then try again.” | “Try again” |
| Something went wrong | `INTERNAL`, unparseable failure, `VALIDATION_FAILED`, `CSRF_REFUSED` after the single permitted retry, `ORIGIN_REFUSED`, `NOT_FOUND`, `PAYLOAD_TOO_LARGE`, `UNSUPPORTED_MEDIA_TYPE`, or an unexpected code on this surface | “Something went wrong” | “Try again. If the problem continues, ask a manager for help.” | “Try again” |

Use the existing notice above the form or pad (the Grouping fill at the POS,
amber at the office), with `role="alert"` on arrival. Do not use the kitchen
emergency treatment, expose raw codes, or claim that a request had no effect.
The same sentences serve different requests; choose recovery by the operation,
not only by the error code:

| Operation | Failure placement | Exact copy and recovery |
|---|---|---|
| Initial session lookup, either client | POS-01 or BO-01, with the credential controls disabled until the lookup resolves. Never reveal the protected screen on a failed lookup. | The applicable shared title/body above and “Try again”. The action repeats the session lookup, not a credential request. On `UNAUTHENTICATED`, enable the resting sign-in; on an active session, enter its working area; on `SESSION_IDLE`, use that client's idle behavior. |
| Credential submission, POS-01 / BO-01 / either M-6 form | Above the pad or inside the current form; retain M-6 over inert work. | The applicable shared title/body and “Try again”. Clear the secret, preserve username and protected draft, then return focus to PIN entry or Password for fresh entry. Never resend a secret automatically. An active account cooldown still disables verification. |
| Back-office Log out | Stay in the existing frame. In Phase 0 put an amber notice as the first item in the empty scrolling content pane, below the top bar; keep the manager identity visible. If M-6 was open, keep the notice inside its logout confirmation, above the actions, with work inert. | The applicable shared title/body, followed by “Sign-out has not been confirmed.” Action “Try again” repeats Log out. Disable duplicate requests while in flight. Do not show BO-01 until the server confirms sign-out; an unconfirmed attempt must not look signed out. |
| POS Release | Always go to POS-01, regardless of success, error or no response (ARCH-014 question 5, lead ruling for round 2). Remove the on-screen actor immediately. | No notice and no retry action. The cashier who pressed Release must never remain signed in on screen. |

For other commands use the screen's existing reconciliation/read path, never
automatically repeat a command with an unknown outcome. `CSRF_REFUSED` during
the one recovery attempt has no separate visible error; only a failed recovery
uses the general state. Local empty/oversize checks use the copy below; a server
`VALIDATION_FAILED` is unexpected and uses the general state.

**Requirements.** FR-A2, FR-A5, FR-A7, FR-B3, FR-G9.

**Must not invent.**
- Six digits, numeric (FR-A1). Not a password, not a username field, not a
  staff picker followed by a PIN.
- No "remember me", no biometric, no stay-signed-in. The manager sets the
  idle limit, which defaults to 10 minutes (FR-A2, FR-B1, AC-28).
- No PIN value is ever echoed, logged, or partially revealed (FR-J4, B-12).
  Masked entry only; no "show PIN" toggle.
- PIN throttling is per class across the installation (FR-A5). A successful cashier login here
  does **not** clear a manager-approval cooldown (FR-A5, AC-19).
- Background polling does not extend the session (FR-A2b, AC-28) — an idle POS
  that is quietly polling the catalog still expires.

---

## POS-02 — Floor (tables and quick sale)

**Purpose.** Pick the thing to work on: an existing open table order, a new
table order, or a quick sale.

**Reached by / from.** Cashier or manager, immediately after PIN entry
(POS-01). Returned to after close, void, or abandoning an order.

**States.**
- *empty* — no tables configured yet (a real state before Phase 1 data
  exists); and separately, tables configured but none occupied.
- *loading* — floor state fetch.
- *error* — floor state unavailable.
- *permission-denied* — not reachable; both authenticating roles may open
  orders (FR-D1, D2).
- *overflow* — more tables than fit in the window. Must scroll, never shrink
  targets below touch size.
- *table occupied* — table holds an OPEN order; it opens that order rather
  than starting a new one (FR-D1).
- *table deactivated* — a table deactivated in the back office is gone from
  the floor, but not if it holds an open order (FR-C8).
- *business day closed* — standing banner (**ruling I-4**); new orders belong to
  the next day, and orders on the closed day can no longer be voided or refunded.

**Seat mark.** Every table reads “{label}, {n} seats recommended,” followed by
its existing action. Use “1 seat” for one. Keep the same mark on free and open
tables, after Close, on a closed day, with alerts and throughout overflow.
It is guidance only. It never measures occupancy or limits an order.

**Requirements.** FR-B2, FR-D1, FR-D2, FR-C8, FR-I1.

**Must not invent.**
- A table holds **at most one** open order (FR-D1). No second tab per table,
  no per-guest checks, no bill splitting (out of scope).
- Quick sale is a **variant of the same order model**, not a separate mode or
  a fake table (PRODUCT purpose, FR-D2). It must not look like a different
  product.
- No table transfer, merge, or split (out of scope, Horizon 1).
- The table list is configuration owned by the back office (FR-B2). No
  create-table affordance here.

---

## POS-03 — Order workspace

**Purpose.** Build and correct an order, fire it in rounds, discount it, void
it. The screen the cashier spends the shift on.

**Reached by / from.** POS-02, by opening a table or starting a quick sale.
Also re-entered after settlement is abandoned.

Two variants of one screen — `table` and `quick_sale` — differing in
affordances only.

**States.**
- *empty* — order open, no lines. The most common first state.
- *loading* — catalog fetch, line commit in flight.
- *error* — command rejected by the server; order left exactly as it was
  (B-20).
- *permission-denied* — the gated actions are free-form discount (FR-F3),
  fired-line void (FR-H4), and fired-order void (FR-H4). Denial is the
  approval modal being cancelled or failing, never a hidden control.
- *overflow* — long order (up to 99 per line, many lines) and long menu
  category. The order list and the menu browser scroll independently; the
  totals panel never scrolls out of view.
- *served catalog* — DESIGN-021 closes G6: first read loading; first read
  failed with Try again; successful empty catalog; held catalog possibly out
  of date after two failed checks, still usable. Reads affect only the menu;
  existing order work remains live. Initial failure retries in the background
  without flicker. A successful current check clears the stale notice. Round 2
  reserves the status band at all times; availability text survives unchanged
  polls until the next change, stale warning or departure. Empty-order actions
  remain inert in place under C-1, with a read-neutral reason when no menu is held.
- *served menu extremes* — one or many categories, one or many items, an active
  category with no items, 64-code-point names, 0 and 99.999.999 prices. The rail
  and grid scroll independently. Tile names clamp at two lines with a full
  accessible name and M-2 heading; prices never clamp. Order-line names wrap
  in full. Empty categories stay in the rail; a removed selected category
  falls back to the first. Only an 86 preserves its slot; projection removals,
  additions and reorder reflow at refresh. Price changes have no tile badge
  and never change a line snapshot. Round 2 draws the maximum price beside
  an “Out of stock” tag and several blocked lines for one item; refusal counts lines and
  deduplicates item names. Wrapped category names grow beyond the 72px minimum.
- *line states* — PENDING, FIRED, VOIDED must be distinguishable at a glance
  in greyscale (FR-D5, E1, H4). **Ruling I-12:** the distinction is carried by
  the line's trailing slot, not only by its typography. A PENDING line has a
  remove control there; a FIRED line reserves the same slot and leaves it
  empty; a VOIDED line is struck through and inert.
- *round grouping* — lines grouped by fire round; a second fire sends only new
  lines (FR-E2, B-16). The cashier must be able to answer "did this go to the
  kitchen?" without asking anyone.
- *86'd item* — item unavailable within 3 seconds of a back-office toggle
  (FR-C6, AC-12). **Ruling C-3: disabled in place, never removed** — the tile keeps
  its position, greys, and carries the “Out of stock” tag. Its accessible
  name is “{name}, {price}, out of stock”. The affected pending order line
  also carries “Out of stock”. The fixture picker reads “Item out of stock —
  disabled in place”, “Sheet — item out of stock mid-choice” and “Fire
  blocked — out-of-stock pending line”.
- *fire blocked* — a PENDING line holds an 86'd item. Fire is refused and the
  offending lines are named; resolution is voiding the line or restoring the
  item (FR-E4, B-17).
- *CATALOG_CHANGED* — a command was built on stale catalog data, rejected,
  client refreshes; no line was added at the stale price (FR-C7, AC-31).
- *discount applied* — at most one, showing its snapshotted name (FR-F1, F4).
- *settlement lock, your own draft* — a tender draft is active in this tab
  (FR-G12, AC-21). **Ruling C-5:** reads as "finish this payment first" — the
  cashier's own doing, recoverable by them.
- *settlement lock, another client's lease* — the same five actions disabled by a
  server-held lease (FR-G13). **Ruling C-5:** reads as "another client is settling
  this order" — not recoverable by this cashier. **Never the same string.**
- *menu browser under either lock* — **absent.** Add-line is one of the five
  blocked actions (AC-21, AC-29) and the menu grid is the surface that performs
  it. Unlike the order lines it holds nothing the cashier is entitled to read
  while locked, so it is removed rather than left inert — an intact menu grid
  under a lock is an invitation to tap it. The lock notice takes the space and
  carries the route out.
- *order lines under either lock* — **void is one of the five blocked actions,
  and FR-H1 defines void as applying to an OPEN order _or to lines on one_.**
  AC-3 calls removing an unfired line "voiding an unfired line", so the
  per-line remove control is a void and is blocked with the rest. Under either
  lock **every trailing slot is empty and no row is interactive**. This is
  ruling I-12 holding, not a fourth line signature: the slot means "removable
  now", and under a lock nothing is removable now. **Inert, not absent** — see
  I-12. The rows stay, because FR-G13 blocks no reads and the lines are what
  the cashier is still entitled to read.
- *pending line held under a lock* — a draft or lease may exist against a table
  order that still holds a PENDING line; FR-G10 refuses the **close**, not the
  draft. This is the case FR-G10 exists to catch, and it is drawn on both
  sides: the locked order workspace and POS-04's *table order with PENDING
  lines* refusal.
- *fire result* — QUEUED (sending, delivery unconfirmed), PRINTED, FAILED,
  or UNKNOWN. FAILED/UNKNOWN escalates to the global emergency banner (FR-E3).
  **DESIGN-007 / ARCH-002, owner ruled 2026-09-24:** one press sends every
  pending line; no confirmation dialog. The control counts **lines**, not the
  sum of their quantities. The pending group is the review before sending.
  The new round receives focus, the pending group disappears, and a polite
  status says “Round 3 sent to the kitchen”. Sending never claims paper and
  never blocks Settle. The fire control stays inert in place with no pending
  lines; adding a new pending group restores it.
  FAILED reads “FAILED · not printed”; UNKNOWN reads “UNKNOWN · may have
  printed” and tells the cashier to check with the kitchen before reprinting.
  Both use the emergency banner and POS-07 recovery route; neither enables a
  resend. Delivery text and the manager tag occupy separate heading columns,
  including Round 12 at 23:59. These are states of the existing fire-result
  inline node, not new screens or modals.
- *item configuration / quantity commit* — DESIGN-007 supplies twelve named
  `sheet-item-<id>` design examples; the application fixture catalog has fourteen
  tiles (C4), and a served catalog has no fixed item count. `sheet-item` remains Burger's
  alias, `sheet-item86` remains its unavailable state, and Soda has no option
  groups. These are illustrative option sets, not a production catalogue.
  Quantity keys (88px) sit beside Add to order. Pending-line editors use the
  same footer beside “Update to n”, disabled when unchanged. Back/Cancel
  discard; Add/Update commits. Minus at 1 and plus at 99 are disabled, with a
  visible bound. Remove line stays separate. Fired lines have no stepper.
  DESIGN-021 adds one data-driven M-2 for served items: fixed Variant and
  Modifiers labels, no default choices, required variant when present, flat
  modifier choices and a zero floor. Every tile opens that sheet before Add.
  The existing twelve fixture pictures and aliases remain. Add and pending
  Update use the same line/order monetary ceilings; Plus stops before an
  increase would exceed them. The quantity editor retains snapshot prices.
  Draft totals are labeled unsaved inside the sheet; order-panel figures stay
  committed until Update. Table and counter variants both have changed and
  maximum-quantity fixtures. See DESIGN-007's handoff for states and arithmetic.
- *blocked-line recovery* — DESIGN-007 keeps the notice and totals fixed,
  scrolls the 86’d pending Steak into view initially, and provides Show Steak
  to scroll/focus it again after browsing older rounds. It never changes a
  line or asks for a confirmation.
- *zero-total* — a 100% discount leaves a zero total that is still closable
  (FR-G11).

**Requirements.** FR-D3, D4, D5, D6, FR-C1–C7, FR-E1–E5, FR-F1–F8, FR-H2, H3,
H4, FR-G10, G12, FR-M4.

**Must not invent.**
- **Fire sends only lines not previously fired** (FR-E2, B-16). No "reprint
  the whole order to kitchen" control. Ever.
- A quick-sale order fires **at close**, not from this screen (FR-E5).
  **Ruling C-2: there is no fire control at all on a quick sale.** Settling fires
  it, and the settle button says so. One control that means "send to kitchen" on a
  table order and nothing on a quick sale teaches the cashier the button is
  unreliable, and that lesson transfers to the table order where it matters.
- Removing a PENDING line requires **no approval and is not audited**
  (FR-H2, AC-3). No confirmation dialog. This is deliberate: the cashier will
  not read one, and there is nothing to protect. **Ruling I-12: it is a
  control on the line itself**, not only a button inside the line-editor
  sheet.
- Voiding a FIRED line requires a manager PIN **and a reason**, and emits
  exactly one cancellation ticket containing only the cancelled work
  (FR-H4, AC-22, B-16). **Ruling I-12: it is never reached from the line's
  trailing slot.** The row body opens the void sheet; the trailing slot stays
  empty on a fired line. A gated action never occupies the position an
  ungated one has already taught. **Under a settlement lock neither control
  exists**, because void — line-level included, per FR-H1 and AC-3 — is one of
  the five actions FR-G12 and FR-G13 block.
- The line-editor sheet is retained for **quantity** (FR-D5, FR-M5), which has
  nowhere else to live. It keeps a Remove control as the exit from that sheet;
  the per-line control is the fast path, not a replacement.
- **The line editor has a table form and a quick form**, as POS-03 itself has
  two variants. They differ only in the return target: the quick form returns
  to the quick workspace. A shared sheet returned to the table workspace, which
  carries a Send to kitchen control — a control a quick sale must never show at
  all (**C-2**, FR-E5). A variant that differs only in affordances is exactly
  what the two POS-03 variants already are.
- Void here applies to an OPEN order or its lines. **Refund never appears on
  this screen** (FR-H1, B-19).
- One discount per order (FR-F1, B-22). A preset applies with no prompt
  (FR-F2); free-form requires a manager PIN (FR-F3). Discounts are
  order-level only — no item-level discount control (out of scope).
- The approval gate covers the **whole transition** (FR-F8): removing or
  replacing a free-form discount is gated even when the replacement is a
  preset.
- No discount applies itself (FR-F7, B-21). No auto-apply, no suggestion, no
  "best discount" affordance.
- Totals follow the fixed order of operations (§4 money rules). Tax is
  **derived and display-only**, never added (B-4, FR-M4). The totals panel
  shows subtotal, discount, service charge, total, and an "includes tax" line
  — in that relationship.
- Prices are snapshots. Editing the menu later never changes this order
  (FR-D4, B-8).
- Quantity is a whole number, max 99 (FR-M5).
- Modifiers are flat — no nested groups (FR-C4).

---

## POS-04 — Settlement

**Purpose.** Collect money and close the order exactly.

**Reached by / from.** POS-03, by the cashier or manager. Its own route:
entering acquires a server-side CheckoutLease (FR-G13); the draft it holds is
client-side and tab-local until close (FR-G9).

**States.**
- *empty* — no tenders drafted; full balance outstanding. **Ruling I-13:** the
  tender amount field is **prefilled with the remaining balance** for every
  method, and is editable in place. The tender pad itself is a persistent
  `[INLINE]` panel beside the summary or below it on a phone (M-4, retyped
  2026-09-14).
- *tender prefilled* — a method is chosen and the amount is already correct.
  The ordinary payment is method, Add, Close, with nothing keyed.
- *loading* — close command in flight. Idempotent; must not be double-fired.
- *error* — close rejected (stale version, lease lost, precondition failed).
  No partial state; the draft survives for correction (B-20). **The balance
  shown is the changed order's balance, the draft is not marked fully
  allocated, and the close control is refused until the balance is zero
  again (B-18).** A rejected close is the one state where the total may have
  moved under the draft, so it never re-offers the close it just refused
  (DESIGN-004, finding 1).
- *permission-denied* — a manager takeover displaced this client, and its
  close is rejected (FR-G14, AC-30).
- *overflow* — many split tenders. The draft list scrolls; balance and total
  stay pinned.
- *partially tendered* — balance remaining shown; close disabled (FR-G5,
  B-18).
- *non-cash over balance* — rejected, with the maximum acceptable amount
  offered (FR-G3, AC-6, B-5). **A rejected amount cannot be added at all**: the
  Add control is disabled, not merely warned against, and the drafted lines are
  left exactly as they were (B-20).
- *cash over balance* — accepted; change computed as cash minus remaining
  balance (FR-G4, AC-5).
- *change ceiling exceeded* — validated **before** commit, with the maximum
  acceptable cash shown (FR-M5). **That maximum is the remaining balance plus
  the 9,999,999 change limit, capped by the 99,999,999 single-tender limit** —
  not the bare change limit, which is not an amount of cash the sale can take.
  Add is disabled here too, and the draft is unchanged.
- *the tender walk* — every Add lands on the state that adding **that** amount
  produces, so the three settlement paths are walkable end to end rather than
  merely described: exact cash in full; card in full (the I-13 headline); and
  **AC-7** — 10.00 card keyed against a 15.59 balance, added, leaving 5.59
  which the cash pad then arrives prefilled with, closing the order. **AC-5**
  walks the same way through a 20.00 cash tender and 4.41 change.
- *exact settlement* — close enabled (FR-G5).
- *zero-total* — closes with no Tender records, still produces a receipt
  (FR-G11, AC-24).
- *table order with PENDING lines* — close rejected (FR-G10).
- *actor expired, draft alive* — the manager-set POS idle limit elapsed; the
  draft survives in this tab and re-authentication is required before close
  (FR-G9, AC-20).
- *lease held / renewing / expiring* — the lease renews in 5-minute
  increments, expires within 5 minutes of the client ceasing to renew, and
  cannot exceed 15 minutes without renewed actor authentication (FR-G14).
- *receipt print failed* — the order is closed regardless (FR-G8, B-15).

**DESIGN-006 settlement fixtures (2026-09-24).** These are states of POS-04
and its existing overlays, not new routes, panels or modals. Frost now has 34
named settlement states (21 existing + 13 new); screen/modal counts remain
7 POS / 13 back office / 6 modals. The six lead rulings are drawn as proposed
for the following design review, not marked approved by this artifact.

- `cardover`, `ceiling`, `ceiling-single`: amount and its message above a
  full-size keypad, with refusal notice and caption beside the keypad. Cash
  `ceiling-single` shows the binding 99.999.999 single-tender cap against a
  94.500.000 balance; Add stays inert.
- `pending`: includes the pending Steak, total/balance/prefill 382.725.
  `pending-paid` has Cash 382.725 drafted and balance zero, but Close remains
  inert, named **Close order & print receipt**, described by the pending notice.
- `zero-pending`: zero-total composition, with the pending Burger notice below
  **Nothing to collect**; no tender pad and no payment lines. Close remains
  inert with the same pending description (FR-G10 takes precedence over G11).
- `error-keyed` → `error-partial` → `error-settled` → `error-removed`: Card
  10.000 keyed against 37.800; adding it leaves 27.800 and updates the existing
  rejection notice. Adding Cash 27.800 clears the notice at zero balance.
  Removing that cash brings back balance 27.800, without reviving the notice.
- `cancel-empty`, existing `cancel`, `cancel-multi`: the existing modal omits
  the draft-count sentence for zero lines, says “One drafted payment line
  will be discarded.” for one, and “2 drafted payment lines will be
  discarded.” for two. Round 2 also opens it with `state=<source>&cancel=1`:
  the source order, drafts, amount and notices stay beneath it; a read-only
  draft list and its actual count appear inside it (including three in
  `error-settled` and six in `overflow`). Change given is listed but is not
  counted as a drafted tender. Keep collecting returns to that same source.
  The three named examples return to `empty`, `exact` and `exactsplit`.
- Round 2 checks all 34 states' method choices. Only `empty` ↔ `card` has
  a drawn alternate method preserving its full context. Other alternate
  choices are inert and marked **Not drawn**, a fixture limitation rather
  than a product restriction. Selecting the current method cannot reset it.
- `pending`, `pending-paid`, `zero-pending`: the notice instructs Cancel
  payment before sending or voiding, because **payment in progress blocks
  both**, and opens the source-specific cancel modal. `pending-paid` also
  states that cancellation discards the Cash 382.725 draft.
- `cashsplit` → `partialcash` → `exactcashsplit`: Cash 100.000 keyed against
  155.925 uses the same split caption as card; adding leaves 55.925. Adding
  the remaining cash shows two cash drafts rather than silently merging them.
- `change-mixed`: Card 100.000 + Cash 100.000, change 44.075. The revenue
  sentence compares total 155.925 with **all** tendered money, 200.000.
- `reauth`: Leave payment returns to `order.html?state=lock-draft`.
  `takeover`: **I understand** explicitly acknowledges the external-charge
  warning before revealing the masked manager PIN and M-1's twelve-key
  72×72 grid (`state=takeover&ack=1`). The unacknowledged step has no active
  PIN controls. Continue submits the PIN for this one takeover; Cancel
  leaves the existing lease intact. Like M-1, this is a navigable drawing,
  not implemented authentication.

**Requirements.** FR-G1–G14, FR-M5, FR-E5, FR-A2.

**Must not invent.**
- **No Tender record exists before close** (FR-G9). The draft is client-side.
  A design that shows tenders "saved so far" as server records is wrong.
- **This screen may say nothing was _recorded_; it may never say nothing was
  _taken_.** FR-G1 has no gateway and no terminal integration, and FR-G14
  explicitly contemplates a card charge already in progress elsewhere. The POS
  cannot know whether money moved, only whether it wrote anything down.
- **Exact settlement only** (FR-G5, B-18). No tolerance, no "close anyway",
  no rounding allowance at the boundary.
- Revenue is the order total, never the amount tendered (FR-G6, B-6). Change
  is not revenue and must not be presented as part of takings.
- Cash may exceed balance; card and custom tenders may not (FR-G3, G4, B-5).
  The two pads are therefore not the same component with a different label.
  **Ruling I-13:** for card and custom the prefilled balance is simultaneously
  the default *and* the ceiling, so B-5 holds by construction. For cash the
  same prefill is a default only. The caption under the field states which,
  because a rule that is only true is not yet legible.
- **Ruling I-13: there is no split mode, tab, or toggle.** Keying an amount
  below the balance *is* the split (FR-G2); the remainder stays on the balance
  and the pad is ready for the next method. A mode the cashier must remember
  to enter is a mode they forget mid-transaction, and B-18 is checked against
  the balance, never against a mode.
- Prefilling does **not** remove the over-balance rejection (FR-G3, AC-6). A
  cashier can still key past the maximum, and the refusal naming the maximum
  is a requirement, not a fallback.
- **No tips. Definitively excluded** (PRD §8). No tip line, no rounding-up
  prompt, no suggested amounts.
- No gateway, no terminal integration — every tender is recorded manually
  (FR-G1).
- Splitting is by tender, not by guest (FR-G2; bill splitting out of scope).
- **Ruling I-5:** an explicit "Cancel payment" releases the lease and returns to the
  order, ungated — releasing a lease you hold moves no money (FR-G13).
- **Ruling I-9:** custom payment-method names come from back-office settings, never
  free text typed here (FR-G1, B-24).
- A quick sale fires **and** prints its receipt at close (FR-E5).
- Manager takeover requires acknowledging that an external charge may already
  be in progress, is audited, and rejects the displaced client's close
  (FR-G14, FR-J3).

---

## POS-05 — Closed orders `[RULED IN — I-1]`

**Purpose.** Find a closed order in order to reprint its receipt or refund it.

**Reached by / from.** Cashier or manager, from POS-02. Not named by any
requirement; required by FR-G7 ("reprintable on demand") and FR-H5 (refund
targets a CLOSED order), neither of which states how the order is found.

**States.** *empty* (no closed orders this business day) · *loading* · *error*
· *permission-denied* (not applicable; both roles may reach it — the refund
gate is at the action, not the screen) · *overflow* (a full trading day of
orders; scoped to the open business day) · *refunded* orders marked distinctly
(FR-H6).

**Requirements.** FR-G7, FR-H5, FR-H6, FR-H7.

**Must not invent.** Search is by **table, time and amount** (ruling I-1).
**Not by receipt number** — the numbering format is PRD Open Question 2, and a
search built on an unsettled key would have to be redone.

---

## POS-06 — Closed order detail `[RULED IN — I-1]`

**Purpose.** Read what was charged, reprint the receipt, and — separately —
refund the order.

**Reached by / from.** POS-05.

**States.**
- *loading* / *error* — order fetch, reprint, refund command.
- *empty* — not applicable; a closed order always has content.
- *permission-denied* — refund requires a manager PIN at the moment of the
  action (FR-H5, A6). Cancelled approval leaves the order untouched (B-20).
- *overflow* — long orders; receipt figures pinned.
- *reprint result* — PRINTED / FAILED / UNKNOWN, at receipt urgency only
  (FR-G7, G8, E6).
- *refund available* — CLOSED, business day open.
- *already refunded* — REFUNDED is terminal; a second refund is rejected
  (FR-H6, AC-14, B-10).
- *business day closed* — void and refund blocked (FR-H7, B-9).

**Requirements.** FR-G7, G8, FR-H1, H5, H6, H7, FR-A6, FR-J2, J3.

**Must not invent.**
- **Refunds are full-order only** (FR-H5, B-23). No line selection, no partial
  amount field.
- **Ruling C-1: a zero-total order is not refundable, and the Refund action is
  absent, not disabled.** It took no money, so there is nothing to return; a
  disabled control invites a manager to hunt for an override that does not exist
  (FR-G11, H5).
- Default allocation reproduces each original tender's **effective
  contribution** — amount tendered minus change given. A 20.00 cash sale with
  4.41 change defaults to a 15.59 cash refund allocation, not 20.00 (FR-H5,
  AC-25).
- Allocations must sum **exactly** to the order total (FR-H5).
- Refund requires a manager PIN **and a reason** and produces one combined
  audit entry naming actor and approver (FR-H5, J2, J3, AC-11).
- A reprint shows **identical figures** to the original (FR-G7, AC-13). No
  recomputation from current settings.
- Refund and void are **never the same control** (FR-H1, B-19). This screen
  has no void action; POS-03 has no refund action.

---

## POS-07 — Print incidents (POS)

**Purpose.** Show unresolved print failures and offer reprint, without ever
blocking the floor.

**Reached by / from.** The global emergency banner or the receipt warning
chip, from any POS screen. Application-wide, not per-actor-session (FR-E3).

**States.**
- *empty* — no incidents. Must be reachable and legible when empty, so the
  cashier can confirm nothing is outstanding.
- *loading* / *error* — incident list; reprint dispatch.
- *permission-denied* — not specified; reprint is not listed as a gated action
  (FR-J3 does not audit it).
- *overflow* — many incidents; emergency class always sorts and renders above
  receipt class.
- *emergency: kitchen work ticket* — FAILED or UNKNOWN (FR-E3).
- *emergency: cancellation ticket* — FAILED or UNKNOWN (FR-H4). Distinct from
  a work ticket (B-16) and never presented as a reissue of the original work.
- *warning: receipt* — FAILED or UNKNOWN, lower urgency (FR-E6).
- *UNKNOWN specifically* — the operator must check the printer before
  reprinting; UNKNOWN is not the same as FAILED (PRD §6).
- *reprint result*.

**Requirements.** FR-E3, FR-E6, FR-H4, FR-G8, FR-B15/B-15, AC-23, AC-33.

**Must not invent.**
- Kitchen and receipt failures are **two urgency classes** and must never be
  presented identically (FR-E6, AC-23). In greyscale that difference is
  carried by persistence, placement, size, and whether clearing requires an
  explicit action.
- Kitchen incidents are **persistent** until acted on, and appear in **both**
  clients (FR-E3, AC-33). Not a toast. Not auto-dismissing.
- Printing never gates anything (B-15, FR-E3). No incident may block order
  entry, fire, close, or navigation.
- A cancellation ticket is a correction, never a fire (B-16). Reprinting one
  must not be describable as "send to kitchen again".

---

# Back-office client — 13 screens (12 specified, 1 ruled in; BO-14 deferred)

The phone, tablet and laptop layouts retain the manager identity and Log out.
A manager sets the idle limit in BO-08, from 15 to 120 whole minutes, defaulting
to 60. Each session keeps its sign-in limit. The absolute limit stays at eight
hours (FR-A2b, FR-B1). Background polling does not extend the session (AC-28).

---

## BO-01 — Login

**Purpose.** Establish a conventional desk session for a manager.

**Reached by / from.** Cold start; absolute 8-hour expiry; explicit logout.
Idle expiry uses the re-authentication modal instead, so unsaved form state is
preserved (FR-A2b).

**States and exact copy — DESIGN-015 (reviewed).** This table remains the
copy specification. The complete [Frost BO-01 composition](visual-directions/frost/back-office/login.html)
is drawn by DESIGN-016 for design review, using DESIGN-012's stacked 40px native
fields, persistent labels, primary office button and amber notice. The page
heading is “Back office”; helper text is “Sign in with your manager username
and password.” Labels are “Username” and “Password”; the primary action is
“Sign in”. No password reveal, remember-me or recovery control.

| State | Trigger | Exact copy / presentation |
|---|---|---|
| Empty / resting | Cold start, explicit logout, or initial `me` returns `UNAUTHENTICATED` | Heading, helper and labels above; no error. |
| Local invalid input | Missing username / missing password | “Enter your username.” / “Enter your password.” Place beside its field and focus the first invalid field. Send no request. |
| Local oversize input | Username exceeds 256 UTF-16 units or password exceeds 1024 UTF-16 units | Reuse Error: “Sign-in failed” / “Check your username and password, then try again.” Send no request; clear the password and focus the oversized field. Do not truncate either value. |
| Loading | Sign-in request in flight | Primary action “Signing in…”; disable fields and duplicate submission. |
| Error | `INVALID_CREDENTIALS` without cooldown details | “Sign-in failed” / “Check your username and password, then try again.” Do not identify which credential failed. |
| Throttled | `INVALID_CREDENTIALS` with `retryAfterSeconds`, or `THROTTLED` | “This username is locked for {wait}” / “This username is cooling down. Other managers can sign in with their own usernames.” Use POS-01's duration format. Disable password and Sign in for the submitted username; keep Username editable. As soon as the edited username no longer matches the locked account (compare trimmed, lower-case usernames), remove that notice and enable Password and Sign in unless the new account has its own known wait. Switching back restores the original remaining wait; editing never resets it. |
| Session ended | `UNAUTHENTICATED` on a held session, including M-6 after eight hours | “Your session has ended” / “Sign in again to continue.” No claim about the cause. Do not place a retained-draft sentence in Phase 0; see the deferred copy below. |
| Session ended with an isolated draft — DESIGN-016 proposal for review | Eight-hour expiry with unsaved work in this tab; absent in Phase 0 | Keep Session ended’s title and body, then add: “The previous session’s unsaved changes are stored on this tab and are not submitted automatically.” Show no manager identity or draft contents before sign-in, and promise no restoration to the unknown reader. |
| Access refused | `FORBIDDEN` on an authenticated back-office request, including M-6 | “Manager access required” / “This account cannot use the back office. Sign in with a manager account.” Remove the protected working area; show this notice on BO-01 with the ordinary form. Do not claim that the account was disabled or explain why its role changed. |
| Unavailable / something went wrong | Shared general-failure triggers | Use the exact shared title, body and “Try again” action above. |
| Success | Successful sign-in | No success sentence; enter the Phase 0 frame described at BO-02. |
| Idle | `SESSION_IDLE` on a held session | No BO-01 state; open M-6 over the preserved work. |
| Overflow | Content or text exceeds the available height | Let the form page scroll; never clip the error or Sign in action. No extra sentence. |

There is no credential-level permission-denied state: sign-in returns the same
`INVALID_CREDENTIALS` for all refused credentials. `APPROVAL_FAILED` and
`APPROVAL_THROTTLED` are POS approval signals, not office states; if received
unexpectedly here, use the general failure. Clear the password after every
response, including success. Keep the username after a failure. On `FORBIDDEN`
or session loss, do not leave the old work editable or reveal it to a different
manager. At absolute expiry the local draft stays isolated and is never resent;
whether the same manager gets it back after a new sign-in is an owner question,
not a client choice. **Do not place a retained-draft sentence in Phase 0** (its
pane has no draft). Deferred wording, for review with the owner’s recovery
answer: “The previous session’s unsaved changes are stored on this tab and are
not submitted automatically.” This identifies the prior session, not the
unknown reader; it promises neither restoration nor disposal. Do not implement
a recovery flow from this sentence.

The office sign-in and both M-6 forms validate only the shared request shape:
nonempty strings with upper bounds of 256 username / 1024 password UTF-16 units.
A nonempty credential within those bounds goes to the server even if it fails
the domain's creation policy. Do not duplicate the 3–32 username rule or 8–128
password rule in the client; a seven-character password must reach verification.
Do not trim or transform a password. Server `INVALID_CREDENTIALS` follows the
ordinary error/cooldown mapping, including counted failures.

**Requirements.** FR-A2b, FR-A2c, FR-A5b, FR-A7, FR-B preamble, AC-35.

**Must not invent.**
- Manager only (FR-B preamble, PRODUCT). No cashier back-office view.
- A back-office session is never accepted on a POS route and never satisfies a
  POS approval (FR-A2c, AC-27).
- The manager sets the idle limit, which defaults to 60 minutes. The eight-hour
  absolute limit and explicit logout still apply (FR-A2b, FR-B1, AC-28).
- Idle expiry **preserves unsaved form state behind re-authentication**
  (FR-A2b) — that is a modal over the work, not a bounce to this screen.

---

## BO-02 — Today [I-2, kept]

**Purpose.** The manager lands on [Today](visual-directions/frost/back-office/today.html?size=window)
after sign-in or returns from the rail. Keep the open business day, kitchen
emergency, receipt warning and outstanding work first. Beside that work, show
the last closed business day and a short history of stored reports. DESIGN-026
is a drawing for Phases 4–5. The Phase 0 exception below still applies.

**Open day.** Show “Business day open” with the opening WIB date. A kitchen
emergency stays in the shared red banner and a failed receipt stays in the
amber chip. Both lead to BO-13. Show the count and “Settle or void them at
the POS before closing the day.” List table or order, area, opening time in
WIB and whole IDR total. Put area below the name on a phone. The manager
switches clients independently (I-6). Quick actions are links to End of day
(BO-09), Reports (BO-10), Menu (BO-03) and Tables (BO-05). Only BO-09 checks
authoritative order state at close. Choose the order list and its summary
from the open-orders read alone. Choose the sales section from the stored
reports read alone. With no open orders, always say “No open orders. Review
the day at End of day.” This applies even before the first close.

**Stored dashboard.** Order reports by close sequence. Label each by the WIB
date on which the business day opened. Net sales equal gross sales less
refunds. Compare the latest net sales with the preceding close by signed IDR
difference and words, including from zero. Show up to seven closed days,
oldest first. Each point opens that exact BO-11 snapshot by report identity.
When displayed reports share an opening date, add the closing time in WIB
to each affected heading, comparison, trend label and accessible name.
See [Charts and figures](../DESIGN.md#charts-and-figures) for layout,
comparison copy and keyboard behavior.

| Tile | Source and reading |
|---|---|
| Gross sales | Sum of order totals for all orders that reached CLOSED, including those later refunded. |
| Orders | Count of all orders that reached CLOSED, including those later refunded. |
| Average sale | Divide net sales by Orders and round half up once for display. This is a derivation. With zero orders show “—” and “No closed orders”. |
| Net discounts | Stored net after the refund reversal of discounts. |
| Refunds | Separate total deducted from gross sales. |
| Whole-order voids | Show count and value together. Use the order total immediately before each void. |

**States** in the [five-size gallery](visual-directions/frost/responsive.html)

- `default` shows outstanding orders. `overflow` keeps a long list, full
  amounts and sticky headers. `ready` shows “No open orders” with history.
- `empty` shows the first evening with three open orders. Say “No closed
  business days yet” and explain that the first close produces the report.
  Omit sales figures and trend. `one-day` has one linked point and no
  comparison. `zero` is a real closed day with no orders and stored zeros.
  Only an explicit absence of orders selects
  BO-11’s `emptyday` sample. Zero net sales alone cannot establish that.
  In `prior-zero` the previous day’s only order was fully refunded and
  remains in the order count. `same` shows “Unchanged”. `same-date` shows
  two days opened on Mon 5 Oct, closed at 14:00 WIB and 06:00 WIB next day.
- `loading` and `error` withhold the day, orders and reports. If either
  the business day or open-orders read fails, use the whole-page `error`
  state even if the stored reports arrived. Keep quick routes, manager,
  logout and any known print alerts. Try again repeats the read and
  returns focus to Open orders. In `partial` only
  the day and orders succeeded. Withhold all report figures, including
  comparison and trend. Retry only the reports and focus the recovered
  Last closed day heading. If that retry fails, return to `partial`.
  Never fill a missing snapshot with zeros.
- `incident` shows both alerts and `receipt` the warning alone. `reauth`
  locks the dashboard under M-6. `reauth-kitchen` repeats the emergency
  above the scrim and defers the incident route until re-authentication.
  Absolute expiry with a held draft elsewhere uses
  [BO-01](visual-directions/frost/back-office/login.html?state=session-ended-draft&size=window).
  Keep the protected work isolated. Today has no draft of its own.
- [Today so far](visual-directions/frost/back-office/today.html?state=today-proposal&size=window)
  is a **proposal pending owner approval**. Only this drawing adds the open
  day's figures with an as-of time and an explicit warning that the report
  is made at end of day. Show the last closed day’s net sales as a labelled
  full-day reference when available. Show no direction or difference for
  the open day. Keep the open day out of the trend.

**Requirements.** FR-A2b, FR-E3, FR-E6, FR-G12, FR-I1–I5, B-1, B-2, B-9,
NFR-6, AC-15, AC-16, AC-33 and AC-38. I-2 keeps this landing.

**Phase 0 frame — accepted for PHASE0-011d (DESIGN-015).** Keep the Frost
220px rail and 64px top bar, with an empty navigation rail and empty scrolling
content pane. The top bar says “Back office”, shows the real session's manager
name and offers “Log out”. No loading skeleton or empty-data message: this is
a shell with no landing content yet. No navigation entries, business-day
indicator, incident banner or receipt chip until their destinations and routes
exist. This is a Phase 0 exception to the populated DESIGN-012 fixture, not a
replacement for I-2. DESIGN-016 supplies the named
[Phase 0 frame](visual-directions/frost/back-office/today.html?state=phase0),
alongside [Frost sign-in](visual-directions/frost/back-office/login.html). This
empty-content allowance does not suppress errors: a failed Log out uses the
notice placement and repeat-logout action in the shared failures table above.

**Must not invent.** The back office observes orders; it never operates them
(FR-G12). No settle, void, fire or refund control appears here. Use stored
reports only for Part A. No live sales query, recomputed range, within-day
series, item, category, modifier, labour or tip figure. Do not implement
the open-day proposal without an owner decision.

---

## BO-03 — Menu: items and categories

**Purpose.** See and manage the whole menu and change availability quickly.

**Reached by / from.** A manager opens Menu in the rail. Items and Categories
are two views of BO-03. Both have loading, read failure with Try again, overflow
and the partial-list warning “The menu list may be out of date”. Withhold counts
until the complete read succeeds. Try again repeats only the read. An empty
installation says “No menu yet” and “Create a category first, then add your
first item.” Go to Categories opens that view. With categories but no items,
show “No items yet” and “Use New item to add your first item.” If all categories
are archived, say “Create or restore a category in Categories first.”

**Items.** Search by item name matches a substring without regard to case.
Combine Category (All or one category, including archived ones), Status
(Active by default, Archived, All) and Availability (All, Available, Out of
stock). With no matches say “No matching items” and “Change your search or
filters.” The status explanation reads “Status follows the item. Active items
in archived categories stay under Active, hidden from the POS.” Such items
carry “Hidden from the POS · category archived”. The item’s own archive flag
alone puts it under Archived. All includes both. Search and filtering never
send a command.

Show name, category, whole tax-inclusive price, availability and Actions in
name order. A variant count expands a read-only list of names and signed
price changes in the editor’s order. The accessible name starts with the
visible count, as in “3 variants for Burger” or “1 variant for Burger”.
Omit the expander at zero. Only the item
has availability. The row disclosure “Actions for {name}” contains Edit,
Duplicate and Archive or Restore. After a successful action, focus that
opener if the row still matches, otherwise focus the named page result.
Restore refused for a name in use shows both rows under All and directs the
manager to Edit, save the renamed archived item, then explicitly Restore it.

**Availability copy (FE-038).** The pill names the current value followed by
“· Change availability for {name}”. Archived items show the value as text.
For active items show both choices, with the current value disabled. Escape
closes the choice and returns focus. “Changes reach the POS within three
seconds. Existing orders keep their saved names and prices.”

| Choice | Accessible action | Pending | Success |
|---|---|---|---|
| Out of stock | Mark {name} out of stock | Marking {name} out of stock… | {name} is now out of stock. At the POS it is disabled in place, not removed. |
| Available | Make available {name} | Making {name} available… | {name} is available again. |

For a hidden item use “It stays hidden from the POS while it or its category
is archived.” as the second sentence in either direction. The Phase 4 refusal
names the quick-sale order and ends “Try again when payment is no longer in
progress.” (FR-G13, AC-29). S5 does not build that refusal.

**Categories.** Active categories precede archived categories in stored order.
Each row names its status, count, Rename and Archive or Restore. Archiving
hides the items from the POS and keeps their status and availability. New
category and Rename open the non-modal editor. Trim before checking. Empty
gets “Enter a name”, more than 32 UTF-16 units gets “Use 32 characters or
fewer.” and a control gets “Remove control characters from the name.”
Typing clears the refusal. Keep the name-in-use refusals for create, rename
and restore. Reorder categories and an active category’s Reorder items
open one numbered scope. Move up and Move down edit that draft. Save order
sends the complete active scope. A stale rename or reorder
(`CATALOG_CHANGED`) saves nothing. Keep the draft, reread once and require
Keep my changes or Use current menu before another Save. Switching views
keeps the draft behind “Categories · Draft” so urgent availability changes
can proceed. Archive, Restore and departures retain the draft decision.

**Shared results.** Pending, saved, definite refusal, unknown outcome with
a successful or failed reread, same-manager recovery through M-6 or BO-01,
and a different manager’s clean start follow the shared configuration rules.
The item search can be held at either gate. The category editor also shows
unchanged, unknown with a newer menu, stale comparison unavailable and
departure while pending or uncertain.

A category create and the state commands never carry the catalog version and
cannot be refused for a stale catalog. An item create (BO-04) carries none either,
but is refused `CATALOG_CHANGED` when its category has been archived (C1 §2.3). Every committed catalog write, including 86, archive and
restore, advances the version. The [Frost BO-03 composition](visual-directions/frost/back-office/menu.html)
and the DESIGN-019 and DESIGN-025 Handoffs supply the copy and walks.

**Requirements.** FR-B4, FR-B6, FR-C1, FR-C2, FR-C5, FR-C6, FR-C7, FR-C8, FR-G13, AC-12.

**Must not invent.**
- The 86 toggle is here, in the back office, and its effect must reach the POS
  within three seconds (FR-B6, C6, AC-12). There is no POS-side 86 control.
- Menu changes advance a catalog version, which can reject in-flight POS
  commands (FR-C7). The manager must be able to understand that their edit has
  a floor-side consequence.
- Archiving or materially changing an item never alters existing order
  snapshots (FR-C8, B-8).
- No menu, price, or category is hard-coded, including in demo seed data
  (B-24). The empty state is real and must be designed.

---

## BO-04 — Item editor

**Purpose.** Define one item: category, tax-inclusive base price, variants,
modifiers.

**Availability and help (FE-038).** The status reads “Out of stock”. Begin
the context with “Out of stock. Saving does not make it available.” and
keep the rest of the explanation. After the existing note under Variants,
add “A variant is a choice the customer must make, such as size.” After the
note under Modifiers, add “A modifier is an optional extra, such as extra cheese.”

**Reached by / from.** BO-03 Items opens Edit for one item. New item preselects
only an active category named by the filter. With All or an archived category,
show “Choose a category” even if only one category is active. Save without a
choice gives “Choose a category.” Returning from BO-04 preserves the search,
Category, Status and Availability. A clean return from New item focuses New
item. For Edit or a saved item focus its Actions button if the row matches.
Otherwise focus the named page result, for example “Sandwich saved.”

Duplicate opens New item with a dirty draft. It copies price,
category and both ordered option lists with fresh identities. If the source
category is archived, require a choice of active category. Suggest “{name}
(copy)”, then “{name} (copy 2)” and so on until free among active items.
Shorten the source name by code point to fit the suffix within 64. The
ordinary name-in-use refusal still applies. Show “Copy of {name}. Saving
creates an active, available item.” Append “Choose an active category first.”
when needed. No command precedes Save. Discard returns to the source row.

**States.** *duplicate* (unsaved copy as above) · *new item* (empty, in the
selected active category if any, no variant or modifier, nothing that implies a saved item) · *loading* · *read failure
with Try again* · *permission-denied* (n/a) · *an item with variants and
modifiers*, and *with none* · *archived item being edited* (archived shown as a
fact; saving does not restore it) · *86'd item being edited* (unavailable shown
as a fact) · *overflow* (many variants and modifiers, the longest names, the
largest prices; Save and every option control reachable) · *a negative variant
whose price floors at zero* · *local invalid input* on the item name, base
price, variant name and price change, modifier name and price change (empty,
too long, control character, not a whole number, out of bounds, a negative
base price or modifier change, a duplicate option name within the item) ·
*option removal pending, and undone* · *options reordered* (Move up, Move
down) · *saving, saved, unchanged, definite failure* · *outcome unknown* (same
version, newer version, reread failed) · *name in use* on create and rename,
including a name held by an item in an archived category · *catalog changed on
an edit* (`CATALOG_CHANGED`: nothing saved, draft and option rows kept, item
reread, current values beside the draft, Keep my changes or Use current item
before Save), including a changed option removed meanwhile and a kept option
whose name is now taken · *create refused because its category was archived
meanwhile* (choose another category) · *move to a category archived meanwhile
refused* · *departure decision* (with pending and unknown copy) · *M-6 over the
editor* · *BO-01 with the draft held*.

**Fixed currency context** (owner, Q5): currency and decimal places are
installation constants, IDR at 0 decimal places, shown as plain text above the
price fields and never editable. Every price is whole rupiah, grouped with dots,
without a currency symbol.

**Rules settled by DESIGN-020.** Item names 1–64 code points, unique among
active items across the whole menu, case-insensitively (an item in an archived
category still holds its name); variant and modifier names 1–32 code points,
unique among the item's active variants or active modifiers, refused locally.
All names trimmed, no control character. Base price 0–99.999.999; variant
change −99.999.999 to 99.999.999; modifier change 0–99.999.999. One Save sends
every change on the screen as one command; an edit carries the catalog version
the editor read, a create carries none. A removed option is set inactive on
Save and cannot be restored; adding the name again makes a new option. A new
option goes last in its list. 86, available again, archive and restore are
BO-03's row actions; BO-04 shows availability and archived status as facts and
offers none of them. The [Frost BO-04 composition](visual-directions/frost/back-office/item-editor.html)
and DESIGN-020 Handoff supply the exact copy, rules and walks, pending design
review.

**Requirements.** FR-B1, FR-B4, FR-C1, FR-C2, FR-C3, FR-C4, FR-C7, FR-C8,
FR-M1, FR-M5.

**Must not invent.**
- Prices are **tax-inclusive** (§4). The editor asks for the price the
  customer pays. There is no ex-tax field.
- Variants are **single-select** with a positive or negative delta; modifiers
  are **multi-select** with a delta of zero or more (FR-C2, C3). Two different
  structures — not one "options" concept.
- Resolved unit price floors at zero; a negative variant delta snapshots zero,
  never a negative (FR-C2, AC-26).
- **No nested modifier groups** (FR-C4, PRD §8). No modifier-of-a-modifier
  affordance.
- No link between modifiers and stock (FR-C4). No inventory field.

---

## BO-05 — Tables

**Purpose.** Define the floor: create, edit, deactivate and reactivate tables.

**Reached by / from.** Manager, from navigation. The [Frost BO-05 composition](visual-directions/frost/back-office/tables.html)
(DESIGN-017 and DESIGN-025) supplies every form state and its exact copy.

**States.** *empty* (no tables — a real starting state, B-24) · *loading* ·
*error* (read failed or command failure, draft kept) · *permission-denied* (n/a) ·
*overflow* · *label in use — create, rename or reactivation refused* (FR-B2) ·
*deactivated table retained for history* · *reactivated table* · *deactivation
rejected — table holds an OPEN order* (FR-C8, AC-32; arrives with Phase 2's
orders, Q13; not built in S1b). Forms also show local validation, pending,
saved, outcome unknown, stay-or-discard and the retained draft through M-6 / BO-01.

**Requirements.** FR-B2, FR-C8, FR-A2b, AC-35.

**Seats (recommended).** Show “{n} seats” beside each label, including inactive
tables. Use “1 seat” for one. Create starts blank and requires a count. Edit
opens with the saved count. “Enter a whole number from 1 to 20. This guides
seating and never limits an order. Changing it does not affect open orders.”
On Save, show every error and focus the first invalid field. With both
fields empty (`both-empty`), show “Enter a table label.” and the seat count
error together and focus Table label. Empty Seats gets “Enter a seat count from 1 to 20.”
Non-digits get “Use a whole number from 1 to 20.” Outside the bounds use
“Use 1 to 20 seats.” Changing just Seats makes a draft and saves with the
label. Existing activation, refusal and session rules apply.

**Must not invent.** Rows show label, seats, status and actions. Omit area,
current order and timestamps. Labels are 1–32 characters after
trimming, without control characters, and unique among active tables without
regard to case. Inactive tables may share labels and may be renamed. A table
holding an OPEN order cannot be deactivated (FR-C8) — the Phase 2 rejection
must name the order, because the manager's next step is to settle it at the POS.
No table merge, transfer, or split (out of scope).

---

## BO-06 — Users

**Purpose.** Manage staff: create, assign a role or the kitchen classification, change it, set and reset PINs, set a manager's username and password and reset the password, change one's own password and PIN, deactivate and reactivate.

**Reached by / from.** Manager, from navigation.

**States.** *only the signed-in manager* (empty is unreachable in a manager-only session) ·
*loading* · *failed to load* · *permission-denied* (n/a) · *overflow* ·
*active and inactive staff* · *kitchen staff listed without a PIN* ·
*create by classification* · *six classification moves, including a former manager* ·
*reset another person's PIN or password* · *own password and own PIN* ·
*local invalid input* · *saving and saved* · *PIN or username in use — refused* ·
*own account — deactivation and role change refused* · *user changed meanwhile — reread* ·
*not found* · *current password wrong or throttled* ·
*warning before every session-ending command* · *deactivation confirmation and result* ·
*deactivation invalidates that person's sessions (POS, and back office for a manager) on their next authenticated request* ·
*reactivating and reactivated* · *reactivation needs a new PIN* ·
*general failure with draft kept* · *outcome unknown, reread, no resend* ·
*departure decision* · *M-6 over inert work* · *BO-01 with isolated draft* ·
*same-manager return with credential fields empty* · *success while the list read still fails*.
The [Frost BO-06 artifact](visual-directions/frost/back-office/users.html) and
DESIGN-023's Handoff specify the exact words and focus targets.

**Requirements.** FR-A1, FR-A3, FR-A4, FR-B3, FR-J3, FR-J4, AC-32.

**Must not invent.**
- Two authenticating roles only: cashier and manager. **Kitchen is a
  non-authenticating classification** with no PIN and no permissions (FR-A1).
  Waiter is deferred — no waiter option.
- PINs are six digits and unique among active users, because an audit actor must be
  unambiguous (FR-A1, A4, B-13).
- A PIN is **never displayed, echoed, or recoverable** — set and reset only,
  never "view" (FR-A3, J4, B-11, B-12). No masked-reveal control.
- Deactivation, every role change, and another person’s PIN or password reset
  end every session that person has (a cashier's POS sessions; a manager's POS
  and back-office sessions) on their next action. Own PIN and own password
  changes end every other session of the manager, POS and back office; this
  back-office session continues (FR-B3). Explain the effect
  before the command. Kitchen staff have no sign-in sessions to end.
- A name cannot be corrected and a username cannot be changed or reused.
  The own row offers neither deactivation nor a role change. No last-manager rule.

---

## BO-07 — Discount presets

**Purpose.** Define the named discounts staff may apply without approval.

**Reached by / from.** Manager, from navigation.

**States.** *empty* · *loading* · *failed read with Try again* · *overflow* ·
*create and edit — percentage or fixed amount, including a kind switch* ·
*invalid name, percentage or fixed amount* · *saving* · *saved* · *unchanged* ·
*name in use — create, active edit or reactivation* · *stale draft refused
(CATALOG_CHANGED), including after M-6 and when only the menu changed* ·
*deactivation confirmation* · *deactivated preset — hidden from the POS picker
but still readable on orders carrying it* (FR-F5, AC-17) · *reactivated* (Q10) ·
*inactive edit* · *definite failure with draft kept* · *outcome unknown with a
reread and no resend* · *success while the list read stands failed*. Forms also
show the departure decision, M-6 over inert work and BO-01 with the draft held.

The Frost artifact is `visual-directions/frost/back-office/presets.html`;
DESIGN-022's Handoff fixes its words, focus targets and testable field rules.

**Requirements.** FR-B5, FR-F2, FR-F4, FR-F5.

**Must not invent.**
- A preset is the **constrained common path**: any authenticating staff member
  applies it with no prompt (FR-F2, principle 3). Presets are not approval-gated
  here or at the POS.
- Percentages accept 0–100%, up to four decimal places. Fixed amounts accept
  0–99.999.999 whole rupiah; the subtotal cap applies when the discount is
  applied to an order, not when the preset is stored; no order reaches a
  negative total (FR-M5).
- **No scheduling, no auto-apply, no date or time triggers** (FR-F7, B-21).
  This is the promotions boundary; a "valid from / valid to" field crosses it.
- One discount per order (B-22) — no stacking rules, no precedence editor.
- Applying snapshots name, kind, and value onto the order (FR-F4, B-8); later
  edits here never change past orders.

---

## BO-08 — Settings

**Purpose.** Show the fixed currency and precision. Set tax, service charge
and the five receipt details as one order settings version. Set idle limits
separately. Manage cash and card as fixed methods and create, rename,
deactivate or reactivate custom methods (I-9).

**Rates and switches (FR-B1, AC-36).** The read view pairs On or Off with the
stored rate. Change opens both switches alongside editable rates. “Off keeps
the rate for next time. You can still edit it.” Both switches start on before
version 1, with both rates blank. Draw both on, both off, Tax off alone and
Service charge off alone. Save includes the flags in the same version as both
rates and all receipt details. The stale comparison includes changed flags.

A switch change or a change to a kept rate opens “Save rate settings?”
List each change from old to new with the retained percent. “Only orders
opened after you save use these settings. Orders already open keep their
original settings. Closed orders and day reports never change.” Add the
applicable sentences below. Back to editing starts focused. Save rate
settings commits. Keep the existing rate-only wording when both stay on.

| Change | Confirmation copy |
|---|---|
| Tax off | Turning tax off removes the tax line from new orders. Prices include tax, so they do not go down. |
| Tax on | Turning tax on shows the tax line on new orders. Prices include tax, so they do not go up. |
| Service charge off, previous rate above zero | Turning the service charge off removes its line and lowers the total of new orders by the charge. |
| Service charge off, previous rate zero | The service charge was 0%, so turning it off does not change the total of new orders. |
| Service charge on, resulting rate above zero | Turning the service charge on adds it to new orders and raises their total by the charge. |
| Service charge on, resulting rate zero | The new service charge is 0%, so turning it on does not change the total of new orders. |
| Rate edited while off | {Tax or Service charge} stays off. The new rate is kept for next time. |

Choose exactly one service-charge sentence. When the same edit changes the
rate, use the previous rate for Off and the resulting rate for On. For a
non-zero amount, precede that sentence with “The previous rate was {n}%.”
or “The new rate is {n}%.” respectively.

**Idle limits (FR-B1, AC-37).** “Each limit applies to sign-ins after you
save.” Change opens the two fields together with a separate Save and Cancel.
POS idle limit (minutes) has range 1 to 30, default 10. Back-office idle
limit (minutes) has range 15 to 120, default 60. Show both defaults before
version 1. In the copy below, {range} is “1 to 30” or “15 to 120”.

| State | Copy |
|---|---|
| Empty | Enter an idle limit of {range} minutes. |
| Non-whole | Use a whole number from {range} minutes. |
| Outside bounds | Use {range} minutes. |
| Pending | Saving idle limits… Wait for the result. Your draft is kept. |
| Saved | Idle limits saved. The new limits apply to sign-ins after saving. Everyone already signed in, including you, keeps the limit they signed in under. |
| Unchanged | Nothing changed. The idle limits are unchanged. |
| Definite failure | Something went wrong. Nothing was saved. Your draft is kept. Press Save to try again. |
| Unknown | Outcome not confirmed. The idle limits were read again. POS {n} min · Back office {m} min. Your draft is kept. Nothing was sent again. |
| Unknown, values changed on reread | Append “The limits changed. Choose which to keep.” |
| Failed reread (`idle-unknown-read-failed`) | Outcome not confirmed. The idle limits could not be read again. Nothing was sent again. |
| Draft during failed reread | Your draft is kept. Try again to read the limits before saving. |
| Stale (`idle-stale`) | Idle limits changed while you were editing. Nothing was saved. Compare the current values with your draft and choose which to keep. |
| Field comparison | Current value: {n} minutes (use “1 minute” for one) |
| Keep my changes | Your draft is kept. Press Save to apply it to the current limits. |
| Use current settings | The form now shows the current limits. Nothing was sent. |

The separate Save and conflict check are proposals for the Phase 2 architect.
Send both draft values and both values read when opening the form. Refuse
the whole change if either opening value has since changed. Show both current
values alongside the draft and disable Save until the manager chooses. Keep
my changes retains the draft against the latest pair. Use current settings
replaces both fields. Neither choice submits. Repeat this comparison if an
unknown outcome reads back a changed pair, even when it matches the draft.

If the reread fails, withhold both current values through Discard. Leave the
draft editable, disable Save, and withhold Change on the read view. Try again
repeats only the read and remains available after Discard. A successful read
restores the facts without claiming the earlier write succeeded.
A change is audited with the manager and the old and new values (FR-J3).
Only one form or command is active on this screen at a time.

**Reached by / from.** Manager, from navigation. The [Frost BO-08 composition](visual-directions/frost/back-office/settings.html)
(DESIGN-018 and DESIGN-025) supplies the settings and payment-method states.

**States.** *first run* (no settings version: every rate and detail empty,
currency and precision still shown; saving creates version 1 — a real starting
state, B-24) · *loading* · *error* (read failed; command failure with the
draft kept) · *permission-denied* (n/a) · *overflow* (n/a for the settings; a
long payment-method list) · *invalid input* (each rate refusal; each
business-detail refusal) · *rate change confirmation — the new version applies
only to orders opened afterwards* (FR-B1) · *saved — a new version in force* ·
*unchanged — nothing differed, no version written* (ADR-012 rule 4) ·
*settings changed — `SETTINGS_CHANGED`: a save built on an older version is
refused, the draft kept beside the current values, and the manager decides*
(ADR-012 rule 3; most often after M-6) · *no custom payment methods* (cash and
card still listed) · *name in use — create, rename or reactivation refused*
(FR-B7) · *deactivated method retained* · *reactivated method*. Forms also show
local validation, pending, outcome unknown, stay-or-discard and the retained
draft through M-6 / BO-01.

**Requirements.** FR-B1, FR-B7, FR-M1, FR-M5, FR-A2, FR-A2b, FR-J3, AC-35, AC-36, AC-37 and ADR-012.

**Must not invent.**
- Currency and minor-unit precision are **fixed** for the installation at IDR
  and 0 (FR-B1, FR-M1; owner Q5, 2026-10-20). They are shown as plain facts in
  every state, the first run included, and are never offered for change: no
  field, no lock symbol, no warning.
- Every change to a rate, switch or business detail makes a new immutable
  version and is **never retroactive** (FR-B1, B-8, B-9; ADR-012 rule 4). No
  "apply to open orders" option.
- One tax rate. Tax-inclusive. Service charge untaxed (§4, B-3, B-4). No tax
  groups, no per-item rates, no jurisdiction packs (out of scope).
- Each rate is **0–100%** at a precision of one part per million (FR-M5; owner
  Q2). The manager types a percent with at most four decimal places. Zero is a
  valid rate, and neither rate is pre-filled at the first run.
- The business details are the outlet name, address, phone, an optional NPWPD
  and a footer line (owner Q12), all typed by the manager and none seeded.
  Nothing else of the receipt is set here: the rest of its content is PRD §9
  question 1.
- Cash and card are fixed and always offered; only custom methods are created,
  renamed, deactivated and reactivated (FR-B7; ARCH-019 §8). A custom method
  has a name and an active state and nothing else. Its use in tendering is
  Phase 4 (FR-G1).

---

## BO-09 — End of day

**Purpose.** Close the business day and produce the immutable report.

**Reached by / from.** Manager, from navigation or BO-02.

**States.**
- *empty* — not applicable; a business day is always open (FR-I1).
- *loading* — the close command runs its own authoritative transaction
  (FR-I2).
- *error* — command failure.
- *permission-denied* — n/a; manager-only client.
- *overflow* — the refusal list of still-open orders can be long.
- *refused — orders still OPEN*, listed (FR-I2, AC-15). The manager's next
  action is at the POS, not here.
- *ready to close*.
- *closed — report stored, next day opened* (FR-I3).
- *already closed — second close rejected, report still reprintable* (FR-I4).

**Requirements.** FR-I1, FR-I2, FR-I3, FR-I4, FR-H7.

**Must not invent.**
- Close is **refused while any order is OPEN**, and lists them (FR-I2). No
  force-close, no "close anyway", no auto-void of stragglers.
- A closed day is **immutable** (B-9, FR-I4). Its report never changes; voids
  and refunds against it are blocked (FR-H7).
- The resolution path crosses clients: settle or void at the POS, then retry
  (FR-I2). See implied item I-6 — whether that list links anywhere is
  unspecified.
- Post-close corrections are Open Question 3. Do not design an adjustment
  flow.

---

## BO-10 — Reports: business day list

**Purpose.** Find a stored day report.

**Reached by / from.** Manager, from navigation or BO-02. Read surface.

**States.** *empty* (no day has closed yet) · *loading* · *error* ·
*permission-denied* (n/a) · *overflow* (grows one row per trading day).

**Requirements.** FR-I3, FR-I4, FR-I5.

**Must not invent.** Reports are stored snapshots, not live queries (FR-I3,
B-9). No date-range picker that recomputes across days; no ad-hoc reporting.

---

## BO-11 — Report detail

**Purpose.** Read one immutable end-of-day snapshot; reprint it.

**Reached by / from.** BO-10 or a closed day on BO-02. Read surface.

**States.** *empty* (a day with no orders still produces a report) · *loading*
· *error* · *permission-denied* (n/a) · *overflow* (the figure set below is
long; dense table, no truncation of money) · *reprint result*.

**Requirements.** FR-I4, FR-I5.

**Must not invent.** The figure set is fixed by FR-I5 and must appear in full:
- Gross sales — every order that reached CLOSED, **including orders later
  refunded**.
- Refunds as a **separate** total; net = gross − refunds.
- Gross, refund-reversal, and net figures for included tax, service charge,
  and discounts.
- Gross effective tender, refund allocation, and net movement **by tender
  type**.
- Order count for every order that reached CLOSED, with refunded-order count
  shown **separately**.
- Whole-order void count and value, valued at the order total immediately
  before the void.
- Fired-line void count, tax-inclusive line snapshot value, **and** the
  before/after reduction in order total — these differ whenever a percentage
  discount or service charge applies, and both must be shown.

A refunded order's original discount stays in gross discounts and appears
again as a refund reversal (FR-I5). Gross / reversal / net is the structural
spine of this screen; a designer must not collapse it into single figures.
No item-level, hourly, or labor breakdown (out of scope).

---

## BO-12 — Audit viewer

**Purpose.** Answer "why is the till short?" the next morning.

**Reached by / from.** Manager, from navigation. Read surface, strictly.

**States.** *empty* (no entries yet, or none match the filter — two different
empties) · *loading* · *error* · *permission-denied* (n/a) · *overflow* (the
log only grows; needs paging and filtering) · *approved action* (one combined
entry naming actor **and** approver) · *failed or cancelled approval* (one
entry naming the actor, approver null) · *entry detail with before/after
amounts and business reason*.

**Requirements.** FR-J1, FR-J2, FR-J3, FR-J4.

**Must not invent.**
- **Append-only. No edit, no delete, no soft-delete, no hide** (FR-J1, B-7).
  A designer must not draw a row action menu here.
- Audited actions are exactly: whole-order void, fired-line void, discount
  apply/replace/remove, refund, manager takeover of a CheckoutLease, back-office reprint of a kitchen ticket, a cancellation ticket included (owner, 2026-10-06), and every
  manager-approval outcome (FR-J3). Removing a PENDING line is **not** audited
  (FR-H2) and must not appear.
- A successful approved action is **one combined entry**, not two (FR-J3,
  AC-18).
- An approved refund or void that the server then refuses is one `REFUSED` entry naming actor and approver, with the
  refusal code and no amounts (FR-J3, AC-18; the void by owner ruling, 2026-10-06). A manager
  approval refused by the cooldown is an audit entry naming the actor, approver null (owner,
  2026-10-06); the cooldown itself stays security telemetry.
- Every entry names a specific human actor — no "system" actor, no
  terminal-attributed action (B-13).
- **No PIN value appears here in any form, including partially masked**
  (FR-J4, B-12).
- Unauthenticated PIN failures and throttle cooldowns are **security
  telemetry, not audit entries** (FR-J3) — they do not belong on this screen.

---

## BO-13 — Print incidents (back office)

**Purpose.** Make sure a manager sitting at a desk cannot miss a failed
kitchen ticket.

**Reached by / from.** The global emergency banner or warning chip, from any
back-office screen.

**States.** Same set as POS-07: *empty* · *loading* · *error* ·
*permission-denied* (n/a) · *overflow* · *emergency: kitchen work* ·
*emergency: cancellation ticket* · *warning: receipt* · *UNKNOWN vs FAILED
distinction* · *reprint result*.

**Requirements.** FR-E3, FR-E6, FR-H4, FR-G8, AC-23, AC-33.

**Must not invent.**
- The incident is **application-wide, not session-specific** (FR-E3). Both
  clients show the same incident; resolving it in one resolves it in both.
- The same two urgency classes, with the same never-identical rule (FR-E6,
  AC-23).
- This is a **data-table** rendering of the same domain object the POS renders
  as touch cards. Independent components, one meaning (NFR-5).
- A back-office reprint of a kitchen ticket is audited and not gated (FR-J3, I-8). The screen makes no claim about what is recorded.

---

---

# Load-bearing modals and sheets

Not screens. Listed because each carries a requirement that a design tool will
otherwise flatten into a page.

## M-1 — Manager approval prompt `[MODAL]` — POS only

**Purpose.** Authorise **one** specific action, at the moment it is attempted.

**Reached by / from.** Free-form discount (FR-F3), discount removal or
replacement under the whole-transition gate (FR-F8), fired-line void (FR-H4),
fired-order void (FR-H4), refund (FR-H5), lease takeover (FR-G14). It appears
over POS-03, POS-04, and POS-06 — over whatever screen triggered it.

**States.** *empty* (awaiting PIN) · *loading* · *error* (approval failed) ·
*overflow* (n/a) · *throttled* (MANAGER_APPROVAL class across the installation,
survives restart, FR-A5, AC-19) · *cancelled — the triggering action does not
happen and no partial state is written* (B-20) · *no manager available —
blocked, nothing written* (PRD §6).

| State | Trigger | Exact title | Exact body |
|---|---|---|---|
| Error (`approval-error`; `approval-denied` retained only as a review alias of this same state) | `APPROVAL_FAILED` without cooldown details | “Manager PIN not recognised” | “Ask a manager to enter their PIN again.” |
| Throttled (`approval-throttled`) | `APPROVAL_FAILED` with `retryAfterSeconds`, or `APPROVAL_THROTTLED` | “Manager approvals locked for {wait}” | “Wait for the countdown to finish. Signing in at the POS does not end this cooldown.” |

Use POS-01's duration format. Clear the PIN after each response; disable the
pad and confirmation until the cooldown reaches zero. Cancel remains available.
There is no distinct cashier-versus-unknown-PIN refusal and no displayed failure
count. No production M-1 state is wired in Phase 0: no command takes approval yet.
`APPROVAL_FAILED` and `APPROVAL_THROTTLED` at POS-01 are likewise unexpected,
not sign-in states, and use the general failure if ever received there.

**Requirements.** FR-A6, FR-A2c, FR-A5, FR-F3, FR-F8, FR-H4, FR-H5, FR-G14,
FR-J3, B-14, B-20.

**Must not invent.**
- It is a **modal over the triggering screen**, never a route, never a mode,
  never a session (FR-A6, B-14). There is no "manager is here now" state.
- A manager already holding a back-office session **still enters a PIN here**
  (FR-A2c, AC-27).
- The approval authorises one action and does not persist to the next one
  (B-14) — no "approve all", no remaining-time indicator, no re-use.
- Where the PRD requires a reason (fired-line void FR-H4, refund FR-H5), the
  reason is captured with the approval and is required, not optional.
- Cancelling writes an audit entry naming the actor with approver null
  (FR-J3, AC-18) — the cancel path is evidence, not a no-op.
- Failed manager approvals are **audit** entries; unauthenticated login
  failures are **telemetry** (FR-A5, J3). Different stores.

## M-2 — Item configuration sheet `[SHEET]` — POS-03

**States.** *empty* (no selections) · *loading* · *error* · *overflow* (many
modifiers) · **item 86'd while the sheet is open**: the user's choices are
preserved, the item is marked unavailable, Add is disabled, and the change is
explained with “A manager marked it out of stock.” (FR-C6, AC-12, this exact behaviour is specified, not a suggestion) · *resolved unit price floors at zero* (FR-C2, AC-26).

DESIGN-021 served states: *no options*, *variants only*, *modifiers only*,
*both*, *many options*, *long names and extreme deltas*, *variant required*,
*zero floor*, *86 then available again*, *no longer on the menu then
reappearing*, *item name/price/option delta changed*, *selected variant
removed*, *selected modifier removed*, *new or reordered options*, and
*line/order ceiling, including a choice at quantity 1*. Round 2 also draws
*selected modifier removed at the end of a long scrolled list*. The live notice
and line total stay between body and footer; the reason always has a reserved
line. Served commit and quantity controls retain focus through aria-disabled.
The sheet stays open;
choices survive by identity except removed options. Figures update before
Add. Availability restoration clears its notice; the item-change notice
persists until close. New options and reorder have no notice. M-2 uses the
held catalog; it has no independent first-read request in served mode. Its
loading/read-failure entry is therefore POS-03's menu state, with no sheet
opener until an item is known. CATALOG_CHANGED remains a Phase 2 fixture.

**Requirements.** FR-C2, FR-C3, FR-C4, FR-C5, FR-C6, FR-D4, FR-M5.

## M-3 — Discount sheets `[SHEET]` — POS-03

Three distinct nodes, not one: preset picker (ungated, FR-F2), free-form entry
(gated, FR-F3), and remove/replace (gated by the whole transition, FR-F8).
Deactivated presets are absent from the picker but readable on orders holding
them (FR-F5). Each successful change writes one audit entry with before and
after values (FR-F8).

DESIGN-021 adds the served picker's *loading*, *first read unavailable*,
*unexpected first-read failure* (round 2), *no active
presets*, *both kinds and zero*, *four-decimal percentage*, *maximum fixed
amount*, *long name and overflow*, *deactivated while open* and *edited while
open* states. The picker shares the menu’s first-read outcome and always opens
on its heading. Other amount stays offered during loading, failure and emptiness.
Presets keep server order (oldest created first), use decimal commas for
percentages, and show fixed values as stored; the cap is reflected at
application in order totals. Poll updates are silent, never suggested or
preselected; a removed focused entry yields focus to the preset heading.
These drawings follow C4's recommended real-preset path pending its owner ruling.

## M-4 — Tender pads `[INLINE]` — POS-04

**Retyped 2026-09-14, applying the owner's ruling of 2026-09-10.** Not a sheet.
On POS-04 the persistent tender panel sits to the right of the summary on
tablets and laptops and below the summary on phones. Choosing a method replaces
the pad's content in place, and the only ways off it are Cancel payment or a
successful close, both of which leave POS-04. It keeps its `M-4` number so the
references here and in EXTERNAL-HANDOFF.md stay stable; it is no longer an
overlay. Same change in SITEMAP.md and EXTERNAL-HANDOFF.md (DESIGN-004,
finding 2).

Cash and non-cash are **different components with different rules** (FR-G3,
G4, B-5): cash may exceed the balance and produces change with a validated
ceiling (FR-M5); card and custom may not exceed the remaining balance and are
rejected with the maximum offered (AC-6). A custom tender is a named method
recorded manually (FR-G1) — see implied item I-9 on where that name comes
from.

## M-5 — Refund allocation sheet `[SHEET]` — POS-06

Defaults to each original tender's effective contribution (FR-H5, AC-25),
must sum exactly to the order total, is full-order only (B-23), and requires
manager PIN plus reason (FR-H5).

## M-6 — Back-office re-authentication `[MODAL]`

At the manager-set idle limit (60 minutes by default), `SESSION_IDLE`
preserves unsaved form state behind this modal (FR-A2b, FR-B1). The default form fixes the idled manager's username
and asks only for Password. Same-manager re-authentication restores focus,
selection, validation and values without submitting the draft. Escape and an
outside click cannot close M-6; the work stays inert. The keyboard-reachable
“Sign in as a different manager” choice is inside M-6 in every interactive
same-manager state, including cooldown; Log out remains a separate choice.
While a verification is pending, disable form switching and duplicate submission.

| State | Trigger | Exact copy / presentation |
|---|---|---|
| Re-authenticate | `SESSION_IDLE` | “Your session timed out” / “Your unsaved changes are kept. Continue as {username} to resume them.” Labels “Username”, “Password”; actions “Sign in as a different manager”, “Log out”, “Continue”. |
| Choose another manager (`reauth-other-confirm`) | Local choice inside M-6 | “Sign in as a different manager?” / “The current manager’s unsaved changes will not be available to the manager signing in.” Initial focus “Stay with current manager”; second action “Continue to sign-in”. The first returns to the prior form with its draft and remaining cooldown untouched. This acknowledgement promises neither draft disposal nor later restoration. |
| Other manager (`reauth-other`) | Continue to sign-in after the acknowledgement | “Sign in as a different manager” / “Enter your own username and password. The current manager’s unsaved changes will not be available to you.” Editable “Username” and “Password”; actions “Back to {idled username}”, “Log out”, “Sign in”. Username starts empty each time the form opens from this choice. Back clears both username and secret and returns to the fixed-username form without changing its draft, focus/selection snapshot or cooldown. `r.ayu` is only a typed sample for the fixture's response states, never the form's starting value. |
| Local empty input, either form | Empty username (other form) / empty password | “Enter your username.” / “Enter your password.” No request; focus the empty field. |
| Local oversize input | Username over 256 UTF-16 units (other form) or password over 1024 UTF-16 units | No request. Default form: “Incorrect password. Try again.” Other form: “Sign-in failed” / “Check your username and password, then try again.” Clear the password; focus the oversized field. No other local credential-policy check. |
| Verifying | Credential request in flight | Default Continue: “Verifying…”. Other-manager Sign in: “Signing in…”. Disable repeat submission and switching while pending. |
| Same-manager error (`reauth-error`) | `INVALID_CREDENTIALS` without cooldown details | “Incorrect password. Try again.” Clear Password and return focus there. |
| Other-manager error (`reauth-other-error`) | Ordinary sign-in returns `INVALID_CREDENTIALS` without cooldown details | BO-01 copy: “Sign-in failed” / “Check your username and password, then try again.” Preserve Username; clear Password. |
| Same-manager throttled | `INVALID_CREDENTIALS` with details, or `THROTTLED` | “This username is cooling down. Try again in {wait}. You can sign in as a different manager or log out.” Disable Password and Continue, not the different-manager choice or Log out. |
| Other-manager throttled (`reauth-other-throttled`) | Ordinary sign-in returns `INVALID_CREDENTIALS` with details, or `THROTTLED` | BO-01 copy: “This username is locked for {wait}” / “This username is cooling down. Other managers can sign in with their own usernames.” Username stays editable; apply BO-01's username-editing rule. Back and Log out remain available. |
| Logout during cooldown | Local Log out from the fixed-username form while the idled manager's account has a wait | Append to the existing discard confirmation: “This username is locked for {wait}. Logging out does not end its cooldown. Other managers can sign in with their own usernames. Waiting here keeps your draft.” Key this wait to the idled account. From the other-manager form append nothing, even if either account has a wait; use the plain discard confirmation. |
| Session ended | `UNAUTHENTICATED`, including eight-hour expiry | Close M-6 and use BO-01's Session ended state, with no retained-draft sentence in Phase 0. Keep the draft locally, isolated and never resent under the existing ruling; restoration after a new sign-in remains an owner question. |
| Access refused | `FORBIDDEN` | Close M-6, remove protected work and show BO-01's Access refused state. |
| Unavailable / something went wrong | Shared general-failure triggers | Keep the current M-6 form over inert work; use the shared title/body and credential retry rule. Preserve the draft; clear the password. |
| Resumed | Successful same-manager re-authentication | “Your session has resumed.” / “Your changes are still here. Nothing has been submitted.” |
| Other manager signed in (`other-signed-in`) | Successful ordinary sign-in from the other form | No success sentence. Enter that manager's separate working area; the old draft is not visible, editable or submitted. The fixture shows an empty office frame and does not simulate whether old draft storage is destroyed or retained. |

M-6 and BO-01 share **one per-account password cooldown** (FR-A5b, ADR-009 §4),
independent of PIN classes. The fixed-username form counts on the idled account.
The editable form is ordinary sign-in and counts on the submitted account,
never automatically on the idled account. Returning between forms or changing
usernames resets neither account's wait. `reauth-other` is the other-manager
choice, not an error alias. The owner's 2026-10-06 refinement grants that choice
inside M-6; the Log out/discard/BO-01 path remains available alongside it.

**Owner questions (lead raised both on 2026-10-14).** Is the old draft destroyed
or retained for its manager after a different manager signs in? Does the same
manager get the draft back after signing in again beyond eight hours? Neither
answer is implied by the acknowledgement, the separate working area or the
deferred BO-01 sentence. Await the recorded answers before designing retention,
disposal or recovery behavior.


---

# Implied — rulings

The product lead has ruled on each. Nothing below is open.

| # | Item | Ruling |
|---|---|---|
| I-1 | POS closed-order lookup and detail | **Kept** as POS-05 / POS-06. Search by **table, time and amount**. Not by receipt number — the numbering format is an open product question and a search built on an unsettled key would have to be redone. |
| I-2 | Back-office landing (BO-02 Today) | Designer's call. **Kept.** FR-I2 makes "which orders are still open?" the manager's most frequent question and FR-E3 requires a kitchen incident to be unmissable here. |
| I-3 | Security telemetry viewer (BO-14) | **Out of scope for the MVP. Dropped.** The store is written to by design this release; nothing reads it. Left in this inventory as deferred so the omission is visible rather than looking like an oversight. |
| I-4 | POS awareness that the business day is closed | Designer's call. A standing banner on POS-02 **and** a refusal at the moment of the attempt on POS-06 — so a cashier learns it before promising a customer a refund, not after. |
| I-5 | Deliberate lease release | **Yes.** An explicit "Cancel payment" on POS-04 releases the lease and returns to the order. Releasing a lease you already hold moves no money and needs no approval. A cashier must never wait five minutes because a customer changed their mind. |
| I-6 | Whether BO-09's open-order list links into the POS | Designer's call. **It does not link.** Two separately bootstrapped clients with separate sessions cannot hand an actor context to each other (NFR-5, FR-A2c), so a link would be a lie. A "Check again" control re-reads authoritative server state instead. |
| I-7 | Fire-round history on POS-03 | Designer's call. **Lines are grouped by fire round**, with the round's time and print status in the group header, so the cashier can answer "did this go to the kitchen?" without asking anyone. |
| I-8 | Back-office reprint of a kitchen ticket | **Audited** (owner, 2026-09-24; FR-J3): the entry names the actor, the order and the round reprinted. No gate is added: none is granted, and I-11 keeps PIN gates on the POS. Drawn on BO-13. |
| I-9 | Where a custom payment-method name comes from | **Back-office configuration**, a new area under BO-08 Settings. B-24 forbids inventing configuration as free text on the fastest, most error-prone screen in the product. |
| I-10 | Voiding several orders in sequence at end of day | Designer's call. **No bulk void.** Each void is a deliberate, separately reasoned act (FR-H3/H4); a batch control would make the rare path routine, against principle 3. |
| I-11 | Confirmation dialogs | Designer's call, now a standing rule: **confirmations on the back office, PIN gates on the POS, nothing in between.** The back-office reader is seated and the action irreversible (B-9); the POS reader will not read a dialog, so protection there is a PIN or nothing (FR-H2). |
| I-12 | Where a per-line removal control lives on POS-03 | Raised by the product owner in DESIGN-002. **Applied, with the gated twin deliberately kept out of the same slot.** A PENDING line carries a remove control in its trailing slot: one tap, no prompt, nothing written (FR-H2, AC-3). A FIRED line **reserves the same slot and leaves it empty** — absent, not disabled, the same reasoning as C-1 — and its void is reached by tapping the row body, which opens the reason-and-PIN sheet (FR-H4). A single control that is silent on one row and PIN-gated on the row above it teaches a reflex that is correct most of the time, and B-16 means paper cannot be un-printed. The empty slot also keeps the money column aligned across row types. The group header, not each row, carries the marker, because the panel's first job is being read. The line-editor sheet is kept for quantity (FR-D5, M5), which has no other home. **Under a settlement lock neither control exists** — void is one of the five actions FR-G12 and FR-G13 block, and FR-H1 scopes void to an open order *or to lines on one*, so line removal is a void too. Every slot is empty there, which is this ruling holding rather than a fourth signature. Chosen **inert, not absent**: C-1 removes a control that is permanently impossible, whereas a lock is temporary and each variant has a real route out, so naming it points at something that exists — and FR-G13 blocks no reads, so the rows themselves must stay legible. |
| I-13 | Whether a card tender should require keying an amount | Raised by the product owner in DESIGN-002. **Applied as a prefill, not as a mode.** Every tender arrives with the remaining balance already in the field, editable in place. For card and custom that value is also the maximum, so B-5 holds by construction and the most error-prone screen in the product loses a keying step. An explicit split mode or tab was **declined**: keying less than the balance already *is* the split, a new structural node would have to be added to three documents including a settled external brief, and a mode the cashier must remember to enter is a mode they forget with a customer waiting. B-18 is enforced by the balance, not by a mode. The over-balance rejection (AC-6) stays drawn, because a cashier can still key past the maximum. |

---

# Conflicts — rulings

| # | Conflict | Ruling |
|---|---|---|
| C-1 | Refunding a zero-total order: FR-G11 stores no tenders, FR-H5 demands "one or more allocations" | **Not refundable.** A 100%-discounted comp took no money, so there is nothing to return. FR-H5 keeps its wording; zero-total orders are excluded from the refund path entirely. On POS-06 the Refund action is **absent, not disabled** — a disabled control invites a manager to hunt for an override that does not exist. |
| C-2 | Fire on a quick-sale order | **No fire control at all on a quick sale.** Settling fires it, and the settle button says so. One visible control that means "send to kitchen" on a table order and does nothing on a quick sale teaches the cashier the button is unreliable, and that lesson transfers to the table order where it matters. |
| C-3 | "Removes or disables" an 86'd item | **Disable in place, never remove.** The tile keeps its position, greys, becomes unselectable, and carries a visible “Out of stock” tag. Removal reflows the grid under a finger already travelling toward a target. This now matches the dialog rule the PRD already specifies, so the behaviour is uniform everywhere an item can be selected. |
| C-4 | Asymmetric 86 rejection under a checkout lease | **Not a conflict — do not "fix" it.** FR-G10 rejects closing a table order with pending lines, so a table order at settlement has nothing left to fire and an 86 cannot invalidate it. The rejection rule is correctly quick-sale-only. Noted on BO-03 so nobody later "corrects" it. |
| C-5 | FR-G12 tab guard and FR-G13 lease disable the same five actions | **Two causes, two messages. Never the same string.** The tab guard reads as "finish this payment first" — the cashier's own doing, recoverable by them. The lease reads as "another client is settling this order" — someone else's doing, not recoverable by them. |
| C-6 | Print incident on the locked POS | **Presence pre-authentication, detail behind a PIN.** The lock screen carries an unmissable "kitchen printer needs attention" indicator with no order information on it; tapping it prompts for a PIN and then opens POS-07. Un-missable without leaking order data to a room. |
| C-7 | AC-22's "FR-B16" | Not an error. AC-22 cites **"FR-H4, B-16"** — a requirement and a boundary, two references. |

---

# What the drawing exposed that the sitemap did not

Found by building it, not by listing it. Each is already applied in the prototype.

**1. A sheet that covers the order is the wrong shape.** The sitemap defined a
`[SHEET]` as "not obscuring the order context", then the first draft drew it as a
right-hand panel that covered the order panel completely. Configuring an item,
choosing a discount, or writing a void reason are all judgements *about the order*,
and hiding it while making them is wrong. On a laptop the sheet sits to
the left of the 460 px order panel below the 64 px POS bar. At every size keep the actor, running total
and final 30 seconds of the manager-set idle limit visible during the decision.
The [responsive sheet rules](../DESIGN.md#responsive) preserve that context
when the panels stack.

**2. Settlement has two columns of meaning, not two columns of layout.** The first
draft put the drafted payment lines beside the keypad, and at 1280 x 800 the pad
pushed them under the close bar. What is owed, what has been drafted against it,
and the change due belong together on the left; the right column is one payment
line being entered. This is the only screen where the PRD's "nothing recorded
until close" (FR-G9) has to be legible at a glance, and it now is. The owner
ruled on 2026-09-10 that this right column is a persistent panel and not a
`[SHEET]`; M-4 was retyped to match on 2026-09-14.

**3. FR-E4's fire refusal cannot live in the scrolling line list.** The explanation
of *why* the kitchen button is dead was drawn inside the order list, where a long
order scrolls it out of sight — leaving a disabled button with no reason. It is now
pinned between the list and the totals, adjacent to the control it explains.

**4. Two empties on the audit viewer, not one.** "Nothing has been recorded yet"
(a new installation) and "no entries match this filter" (a bad search) are
different facts with different next actions. Drawing them exposed that the
inventory had listed a single *empty* state.

**5. The “Out of stock” tag has to survive being drawn.** In greyscale, a "disabled" tile
and a "low emphasis" tile look identical. The 86 state needs an explicit textual
marker on the tile, not just a lighter treatment — a note for whoever assigns the
visual direction downstream.

**6. The two print-urgency classes survive greyscale, but only structurally.**
AC-23 is satisfied here by border weight, size, placement, section order, and
whether clearing requires an explicit action — never by colour. Downstream must
preserve those differences and not collapse them into two colours of the same
component.

---

# Deferred, recorded so it is visible

**BO-14 — Security telemetry viewer.** Cut by ruling I-3. FR-A5 and FR-J3
deliberately keep unauthenticated PIN failures and throttle cooldowns out of the
audit log; that store exists and is written to in the MVP, and nothing reads it
this release. If it is ever built: no PIN value in any form (FR-J4, B-12), and it
must be structurally distinct from BO-12 so the two stores are never confused.
