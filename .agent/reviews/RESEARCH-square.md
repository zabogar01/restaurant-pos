# RESEARCH-square: what Square's dashboard does, essentials first

- **Author:** lead, 2026-12-01.
- **Asked by:** the owner, 2026-12-01 (DECISIONS 2026-12-01: Phase 2's plan draws features and design
  choices from Square; the lead explores Square and returns an essentials-first list, BO-03 first).
- **Source:** the owner's Square account (`app.squareup.com/dashboard`, business "On The Grill"), signed in
  by the owner, explored read only through Chrome. Nothing was saved, applied, created or deleted: menus and
  editors were opened and closed with Escape or the close button.
- **Evidence:** 21 screenshots in `../restaurant-pos-wt/evidence/RESEARCH-square/` (named `01-library.jpg`
  to `21-metrics-panel.jpg`; cited below by number).

This is evidence for the owner and for the Phase 2 planner. It recommends; it decides nothing. Anything it
says "needs contract wording" is a change to `docs/PRD.md` or `docs/ROADMAP.md` that only the owner can make.

## What could and could not be seen

The account holds four sample items (Fettuchini, French Fries, Mineral Water, and Tomahawk Beef Steak with
four doneness variations), three categories, one 10% sales tax, and no sales. So:

- **Seen well:** the item library, the item editor, categories, the tax list and tax editor, the menu of
  item settings, the report catalogue and its metric definitions, the Home performance card (empty).
- **Seen only as empty states:** modifiers, discounts, dining options, comp and void reasons, every report.
- **Not seen at all:** Square's point of sale itself. Order capture (Phase 2's subject) happens in the
  Square POS app on a phone or tablet, not in the web dashboard; *Take payment* in the dashboard is a card
  terminal and was deliberately not opened. Section 6 covers the point of sale from Square's public help
  pages instead (owner, 12-01). Square's Staff section here shows only scheduling and time
  tracking, with no team-member list. Responsive behaviour was not tested, because resizing would change the
  owner's own browser window.

## 1. BO-03, the item library (the owner's first ask)

Square's item library (`01`) is one flat table, one row per item, under a toolbar. Compared with our BO-03,
which groups items under category headers with Move up and Move down, the differences that matter are:

| # | Square | Ours today | Recommendation |
|---|---|---|---|
| 1.1 | **Flat table**: image, item, reporting category, sold by, status, price, "…" (`01`) | Grouped by category, sticky headers | Adopt the flat table with a category column. Keep ordering on a separate screen (see 1.8), as Square does. **Designer.** |
| 1.2 | **Toolbar**: search, Category filter, Status filter defaulting to *Active* (archived hidden), *All filters* drawer (`01`, `07`) | No search or filter | Adopt search, category filter and status filter (Active / Archived / All). Skip the drawer: its filters are channels, inventory, item type, discount eligibility and stock, none of which we have. **Designer.** |
| 1.3 | **Status is a pill in the row** that opens *Available* / *Sold out* (`04`) | An 86 row action | Adopt: a row pill reading *Available* / *Out of stock* (the owner's 12-01 wording). Same function as today's 86. **Designer**; no contract change. |
| 1.4 | **Sold out can reset itself**: *Does not repeat*, *In 30 minutes*, *In 1 hour*, *Today at 6:00 PM*, *Tomorrow at 9:00 AM*, *Custom* (`05`) | Stays out until a manager changes it | Worth having: a kitchen that runs out at night is back in the morning without anyone remembering. **Needs contract wording** (a new FR-C line; AC-12's three-second rule then applies to a timed change too) and an architect check (who flips it, and the catalog version it advances). Not essential for Phase 2. |
| 1.5 | **Variations expand under their item** with their own status and price (`02`); *Expand all items* in Actions (`06`) | Variants shown only in BO-04 | Adopt the expandable row, read only. Whether a single variant can be out of stock is a **contract question**: FR-C5 makes availability a property of the item. |
| 1.6 | **Row "…" menu**: Edit, Duplicate, Update sales channels, Update categories, Set as non-taxable, Archive, Update low stock alert, Delete (`03`) | Edit and Archive as separate controls | Adopt the menu with **Edit, Duplicate, Archive** only. *Duplicate* is new and cheap (a create with copied fields). Skip channels, low stock and Delete (we archive, never delete, because orders keep snapshots). |
| 1.7 | **Bulk select**: a checkbox on every row and a select-all | None | Defer. Useful once a menu has hundreds of rows; the owner listed it as an open question. |
| 1.8 | **Categories are their own page** (`13`): a tree (Steak under Mains), item counts, search, *Rearrange*, *Create category*. An item may sit in several categories, one of them the *reporting* category (`09`) | Categories live inside BO-03; one category per item (FR-C1); no nesting | Move category management and ordering out of the item table into its own view, as Square does. **Keep one category per item and no nesting**: both would change FR-C1 and every report. |
| 1.9 | **Quick create**: an inline row at the top of the table (`01`) | *New item* opens BO-04 | Optional. Our item needs a category and a price before it is valid, which a one-line create can carry; low priority. |
| 1.10 | **Column chooser** (`08`): images, GTIN, SKU, reporting category, locations, sold by, availability, status, price, weight | Fixed columns | Skip. Most of those fields do not exist in our model. |
| 1.11 | **Import / Export library** (`06`) | None | Defer; the owner listed import as an open question. Export is the cheaper half. |

**Look.** Square's dashboard is near-monochrome: white surfaces, black text, **black pill-shaped primary
buttons**, green status pills, and colour almost only in charts. This bears on the owner's dislike of Frost's
blue: Square's answer is to drop a coloured accent for actions altogether and spend colour on status. That is
an option for the designer's new-accent task, not a decision.

## 2. BO-04, the item editor

One long page with a right-hand column (`09` to `11`). Top bar: close, *Actions*, *Save*.

- **Main column:** item type, name, **kitchen name**, price (or "change the price for each variation below"),
  description, images, taxes for this item, nutritional information, the **variations table** (drag to
  reorder, price, status, SKU per variation, *Add more*), units, **modifiers** (*Add*), custom attributes,
  discount eligibility, and two point-of-sale switches: **Automatically select first variation** and **Skip
  customization when possible**.
- **Right column:** status, categories, locations and channels, *Edit POS tile*.

Essentials for us:

- **Kitchen name** (a short name printed on kitchen tickets) is cheap and useful once tickets print (Phase 3).
  **Needs contract wording.**
- **Skip customization when possible** and **select the first variation by default** speed up order capture,
  which is Phase 2's subject. They change POS-03's add flow (M-2). **Needs contract wording and design**; a
  good candidate for the Phase 2 plan.
- **A help line under Variations and Modifiers**: Square's modifier section says "Allow customizations such as
  toppings, sides, or special requests" (`11`). This is the owner's quick follow-up item already queued.
- **Per-item tax exemption** (*Set as non-taxable*): see section 3.

## 3. Tax and service charge (the owner's switches)

**Tax.** Settings › Payments › Sales taxes (`15`) lists each tax with its locations, status (*Enabled*) and
rate. The tax editor (`16`) holds name, rate, locations, **apply to** (all current and future taxable items,
or chosen items), **apply to custom amounts** (a switch), **additive or inclusive** calculation, and exemption
rules. Its *Actions* menu offers **Disable tax** and **Delete tax**.

- The owner's 12-01 ruling (an on/off switch beside the rate) matches Square's *Enabled / Disabled* status.
  FR-B1 wording is already owed; this supports it.
- **Square lets the merchant choose additive or inclusive tax.** The owner already ruled on this on
  2026-09-10 (DECISIONS): the tax model is nett, with tax-inclusive prices and not Indonesian "++" (PRD §4,
  FR-C1). Square's choice does not reopen that ruling; it is noted only so that the owner knows the option
  exists. Changing it would change every total, the receipt and the money rules.
- Per-item exemption (*Set as non-taxable*) is a further option; defer unless the owner sells untaxed items.

**Service charge.** No settings page for service charges was found in this account; Square shows them only
as a report (Reports › Accounting › Service charges, `20`) and as a metric ("Service charges including auto
gratuity, surcharges and other fees", `21`). Where Square configures them was not established. Our own open
point stands: before a non-zero service charge is used, the owner rules on Pergub 35/2024 Pasal 8 (DECISIONS
2026-10-09 and 2026-10-20), and the new on/off switch does not change that.

## 4. Settings that shape the POS

The item settings menu lists **Item defaults, Dining options, Comp and void, Inventory, Adjustment reasons**.

- **Dining options** (`17`): "Create dining options which will be applied to kitchen tickets, receipts and
  reports." Ours are fixed (`DINE IN`, `COUNTER`). A configurable list is a **contract change**; keep fixed
  for the MVP unless the owner wants takeaway or delivery as distinct options.
- **Comp and void** (`18`): a configured list of reasons, with reports of comps and voids by team member.
  Compare with our void and refund reasons when the Phase 2 plan covers voids. A *comp* (an item given free,
  counted apart from a discount) is already outside the MVP: PRD's out-of-scope list names "Item-level
  discounts and comps", and ROADMAP Horizon 1 has "complimentary items". Square does not change that.

## 5. Reports and the dashboard (Phase 4-5, drawn now per the owner)

**Home** (empty, as no sales exist): a *Performance* card with a date, a comparison (*vs Prior day*) and a
*Checks: Closed* filter; net sales as the headline with a change badge; an hourly chart of today against the
comparison day; tiles for gross sales, transactions, labour as a share of net sales, average sale, comps and
discounts, and tips; and *Quick actions* (*Add item*).

**Reports** (`19`, `20`): Sales (summary, item sales, sales trends, category sales, modifier sales),
Accounting (sales taxes, fees, service charges, reconciliation), Payments, Operations, Custom. Each report
has a date stepper, a metric chooser, location, view, group-by and filter chips, and print and download.

**Metric definitions** (`21`) are the most reusable part, because they settle words our reports will need:

- **Gross sales:** item sales including modifiers and service charges.
- **Discounts & comps:** deductions for discounts and comps.
- **Returns:** itemised refunds.
- **Net sales:** gross sales minus returns, discounts and comps.
- **Taxes:** tax applied at the time of sale.
- **Total sales:** net sales plus taxes and tips.
- **Total payments collected,** **Fees,** **Net total:** collected minus fees.

For the dashboard, adopt the Home card's shape (headline net sales, a comparison, six tiles) with our own
metrics; drop labour and tips (tip capture is definitively excluded). Adopt the metric definitions as wording
for the Phase 4-5 report requirements, adjusted to our tax model (section 3).

**A conflict to settle before the dashboard is drawn:** the PRD's out-of-scope list excludes "Item-level,
labor, and hourly reporting" from the MVP (ROADMAP Horizon 2). Square's Home card is built around an hourly
chart, and its Sales reports are item, category and modifier sales. Drawing the dashboard "Square-like" with an
hourly chart or item sales would need the owner to move those out of Horizon 2. Without that, the dashboard
shows day-level figures only.

## 6. Square's point of sale, from its help pages (owner, 12-01: "use Square help pages")

The dashboard does not show order capture, so this section is drawn from Square's public help centre, read on
2026-12-01 (sources at the end). Square's help describes several app versions and regions; where articles
disagree or are silent, that is said. Each finding is placed against our contract: **Phase 2** (order capture
and totals, ROADMAP `:91`), a **later MVP phase**, or **outside the MVP** (PRD's out-of-scope list and ROADMAP's
horizons).

### 6.1 Opening a table

- **Flow:** on the floor plan, tap a table, **choose the number of guests**, then add items. A table counts as
  occupied as soon as a guest count is set, even with no items, and the check is saved.
- **Table timers:** the floor plan shows how long each check has been open; a manager sets when a table turns
  **yellow** and when it turns **red** (Dashboard › Modes › Checkout › Floor plans).
- **Seats:** optional seat tracking (count only, or count with optional or required seat positions); items can
  be moved between seats.

*Against ours:* opening a table and one open order per table are Phase 2 (FR-D1, D2). **A guest count
(covers) is not in our contract**; it is cheap to capture when a table opens and is the usual basis for
"average spend per guest". **Table timers are not in our contract** either; they would sit on the floor
(POS-02) and need a setting for the two thresholds. Seats belong with "bill splitting by guest", outside the
MVP (Horizon 1). *Recommendation:* offer guest count and table timers to the owner as Phase 2 additions; leave
seats out.

### 6.2 Adding items: the live cart

- **Layout:** tapping an item opens its details (variations, modifiers, notes) **beside an always-visible
  check** that updates as choices are made; on a small screen the details open full screen instead. A newer
  "item grid with visible cart" keeps categories, items and actions in one grid with the cart on screen.
- **Rules:** *Add to check* adds the item at once; staff cannot leave an item while a required choice is
  missing. Per item, **Skip customization when possible** sends an item with nothing to choose straight to the
  check, and **Automatically select first item variation** preselects the first variation (section 2). A
  default for new items lives in Item defaults.
- **The check:** tap a line to reopen its choices; swipe for quick actions; press and hold to multi-select,
  then **Comp, Void, Move to check, Move to seat, Repeat, Remove** in bulk, each under the same permissions as
  the single action.

*Against ours:* adding, editing and removing pending lines are Phase 2 (FR-D3, D5); POS-03 and M-2 are
built against fixtures. The live cart beside the item's choices is the layout question for M-2 that the
responsive work (owner, 12-01) has to answer anyway: beside the check on a laptop or tablet, full screen on
a phone, as Square does. **Repeat** (add the same line again) is cheap and useful; multi-select is not needed
while one order is small. *Recommendation:* the Phase 2 design pass takes the live-cart layout for M-2 and
Repeat on a pending line; the two speed switches are already on the list (item 4).

### 6.3 Sending to the kitchen

- **Send** sends the check and leaves it; **Stay** (an option, off by default) sends what has been entered so
  far and stays on the order, each batch reaching the kitchen as its own ticket under the same order.
- **Courses:** a check's items can be grouped in named courses, each **held** or **fired**; a held course
  does not print until someone fires it, and a fire cannot be undone.
- **Comp versus void:** a **void** is for an item entered wrongly and not yet made; a **comp** is for food
  already made or served. Both require a **reason** chosen from a list the business configures (Settings ›
  Comp and void, `18`). Voids do not appear on the customer's receipt.

*Against ours:* firing is Phase 3 (kitchen printing). Our fire already sends what is pending and keeps the
order open, which is Square's *Stay* behaviour without the extra button. **Courses are not in our contract**
and are not in any horizon; they are a real-service feature for multi-course dining. Voiding a pending line
or an unfired order is Phase 2 (FR-H2, H3); a fired-line void needs a manager PIN and a reason (FR-H4). Comps
stay outside the MVP (section 4). *Recommendation:* no change for Phase 2. Whether a void reason is free text
or chosen from a configured list is worth settling in the Phase 2 plan, because Square's list makes void
reports groupable by reason.

### 6.4 Managing checks

- **Move** an item to another course, a new check or an existing check; **move or merge** a whole check;
  on the floor plan, **drag a table onto another** to move it (empty target) or merge it (occupied target,
  after a confirmation). **Assign** a check to another clocked-in team member. Moving another person's check
  needs their passcode or a permission.
- **Split a check** by seat, by item (*Create New Check*), or evenly into a number of checks; a single item
  can be split into portions (higher plans). Item-level discounts and service charges move with their item;
  check-level ones stay on the original check.

*Against ours:* **table transfer, merge and split, and bill splitting by guest, are outside the MVP** (PRD's
out-of-scope list; ROADMAP Horizon 1, "the gaps real service will expose first"). Square confirms they are the
first things a restaurant reaches for. *Recommendation:* keep them out of Phase 2; when Horizon 1 is planned,
Square's drag-to-merge on the floor and split by item are the patterns to start from.

### 6.5 Paying, closing and reopening

- **Split tender:** a check is split into several payments **by amount, not by item**; the sale is not complete
  until no balance remains, and a split can be cancelled before it finishes (*Edit Split*).
- **Reopening a closed check:** a manager chooses, once, between **reopen and keep the payment method** and
  **reopen and remove the payment method** (the payment is refunded). Reopening is allowed **only until the
  day is closed** (close-of-day report or settlement); it needs the checkout permission.

*Against ours:* split tender is Phase 4 (FR-G2), and AC-7 already states Square's rule (a split leaving any
balance does not close the order). **Reopening a closed order is outside the MVP** (Horizon 1), but Square's
rule bears directly on PRD §9's open question 2, *post-close corrections* (before Phase 5): Square allows a
correction by reopening, only until the business day closes. That is one candidate answer for the owner when
that question is taken up.

## Essentials-first list

Ordered by value to the owner against cost, each with what it needs before a builder can start. The owner
accepted items 1-7's placement on 2026-12-01 (DECISIONS); items 8-10 come from section 6 and are proposals.

1. **BO-03 as an item library:** flat table, search, category and status filters, the status pill
   (*Available* / *Out of stock*), the row "…" menu with Edit, Duplicate and Archive, variations expanding
   under their item (1.1-1.3, 1.5, 1.6). *Needs:* the BO-03 designer task; no contract change.
2. **Categories on their own view**, with ordering moved there (1.8). *Needs:* the same designer task.
3. **Tax and service-charge on/off switches** (section 3; ruled 12-01). *Needs:* FR-B1 wording, drafted with
   this report; the nett tax model stays.
4. **POS speed switches:** select the first variation, skip customisation when nothing is required (sections
   2, 6.2). *Needs:* contract wording and a design pass; Phase 2 plan.
5. **Kitchen name** (section 2). *Needs:* contract wording; Phase 2 plan, used by Phase 3 tickets.
6. **Timed out-of-stock reset** (1.4). *Needs:* contract wording and an architect check; Phase 2 plan.
7. **Dashboard and report metrics** (section 5). *Needs:* design now, build in Phase 4-5; the hourly and
   item-level conflict settled first.
8. **Guest count when a table opens, and table timers on the floor** (6.1). *Needs:* the owner's yes, then
   contract wording; Phase 2 plan.
9. **The live-cart layout for M-2, and Repeat on a pending line** (6.2). *Needs:* the Phase 2 design pass;
   Repeat needs one FR-D line.
10. **Void reasons from a configured list** (6.3). *Needs:* a Phase 2 plan decision.
11. **Later or never:** bulk select, import and export, images, quick create, multiple or nested categories,
   per-item tax exemption, comps, configurable dining options, column chooser, channels and locations,
   courses, seats, transfer, merge, split checks, reopening closed orders.

## Questions this raises for the owner

1. Should **a single variant** (say, Medium Rare) be able to go out of stock on its own? Square allows it;
   FR-C5 makes availability a property of the whole item.
2. Should a table record **how many guests** it seated, and should the floor show **how long each table has
   been open**, turning yellow and then red after times a manager sets (6.1)?
3. The **dashboard**: day-level figures only, as the contract allows today, or move hourly and item-level
   reporting into the MVP so that it can look like Square's (section 5)?

**The owner's answers (2026-12-02):** 1, no (availability stays per item); 3, day-level figures only. On 2,
the owner wrote "maybe put recommended guest seat for now", read by the lead as a seat count on each table rather
than a guest count captured when a table opens, and table timers not now; that reading waits for the owner's
confirmation and is not yet a ruling.

## Sources (Square help centre and release notes, read 2026-12-01)

- [Take orders tableside with the restaurants mobile POS](https://squareup.com/help/us/en/article/8152-take-orders-tableside-with-square-for-restaurants-mobile-pos)
- [Set up and manage Real Time Check View](https://squareup.com/help/us/en/article/8633-set-up-and-manage-real-time-check-view-for-restaurants)
- [Item grid with visible cart (release notes)](https://squareup.com/us/en/release-notes/release-notes-september-10th)
- [Manage item details settings](https://squareup.com/help/us/en/article/8634-customize-item-details-settings)
- [Set up Send & Stay](https://squareup.com/help/us/en/article/8612-set-up-send-stay-for-your-restaurant)
- [Set up coursing for checks](https://squareup.com/help/us/en/article/7748-coursing-with-square-kds)
- [Manage checks (comp, void, move, merge, assign)](https://squareup.com/help/us/en/article/8166-comp-void-and-reassign-checks-with-square-for-restaurants)
- [Split a check by item or seat](https://squareup.com/help/us/en/article/6432-payments-with-square-for-restaurants)
- [Reopen a closed check](https://squareup.com/help/us/en/article/8164-reopen-a-check-with-square-for-restaurants)
- [Customize table management settings](https://squareup.com/help/us/en/article/8146-customize-table-management-settings) (table colours and seating, as summarised by a search; not opened)
