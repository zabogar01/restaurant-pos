# Draft: tax and service-charge switches (FR-B1, money rules, one new AC)

- **Author:** lead, 2026-12-01. **Status: approved by the owner 2026-12-02 and applied to `docs/PRD.md` exactly as
  written** (DECISIONS 2026-12-02). Still owed: which ROADMAP phase lists AC-36 (lead's proposal: Phase 2, beside
  "`SettingsVersion` captured when an order opens"), which is ROADMAP wording for the owner.
- **Ruling it implements:** DECISIONS 2026-12-01, "Tax and service charge each get an on/off switch in
  Settings, besides the rate", and the same day's placement of RESEARCH-square item 3 ("drafted as FR-B1
  wording now").
- **Reference:** Square keeps each tax with an *Enabled / Disabled* status and its rate
  (`.agent/reviews/RESEARCH-square.md` section 3).

## What a switch does under our tax model (read this first)

Our prices are tax-inclusive (PRD §4, the "nett" model, owner 2026-09-10). The tax line is derived from what
the customer already pays and never added to it. Two consequences follow, and the owner should accept them
before approving the wording:

1. **Turning tax off does not change what a customer pays.** An order still totals the same; it simply shows
   no tax line, and reports record no tax for it. A menu price of Rp 55,000 is Rp 55,000 with tax on or off.
2. **Turning the service charge off does lower the total**, because the service charge is added on top of the
   discounted subtotal (PRD §4, step 6).

If the owner instead expects "tax off" to make orders cheaper, that is a change to the nett model itself, not a
switch, and this draft should not be approved as written.

The owner's open point on Pergub 35/2024 Pasal 8 (DECISIONS 2026-10-09, 2026-10-20) is unchanged: before a
non-zero service charge is used on an order, the owner rules on it. The switch does not settle it.

## Proposed replacement wording

### 1. FR-B1 (PRD §3.B)

**Today:**

> - **FR-B1** Settings hold currency, minor-unit precision, tax rate, service
>   charge rate, and the business details printed on receipts. This
>   installation's currency and minor-unit precision are fixed at IDR and 0; the
>   back office shows them and never offers to change them. Changes to tax
>   or service-charge rates create a new settings version and affect only
>   orders opened afterwards.

**Proposed:**

> - **FR-B1** Settings hold currency, minor-unit precision, tax rate, service
>   charge rate, a switch that turns tax on or off, a switch that turns the
>   service charge on or off, and the business details printed on receipts. This
>   installation's currency and minor-unit precision are fixed at IDR and 0; the
>   back office shows them and never offers to change them. A rate is kept while
>   its switch is off, so that turning the switch on again restores it. Changes
>   to either rate or either switch create a new settings version and affect
>   only orders opened afterwards.

### 2. Money rules (PRD §4), after "Order of operations, with `r` = tax rate and `s` = service-charge rate:"

**Today:**

> Order of operations, with `r` = tax rate and `s` = service-charge rate:

**Proposed:**

> Order of operations, with `r` = tax rate and `s` = service-charge rate, each
> taken from the settings version the order captured when it opened. Where that
> version has tax switched off, `r` is 0 and the order shows no tax line; where it
> has the service charge switched off, `s` is 0 and the order shows no service
> charge line.

### 3. A new acceptance criterion (PRD §7, after AC-35)

**Proposed:**

> | AC-36 | A manager switches tax off in the back office: an order opened afterwards shows no tax line and its total is unchanged, while an order opened before keeps its tax line. A manager switches the service charge off: an order opened afterwards carries no service charge and its total is lower by that amount. Switching either back on restores the stored rate for orders opened afterwards *(integration tests)* | FR-B1, FR-M4 |

## What it costs to build (for the owner's information, not contract text)

- **Server:** a new migration adds two boolean columns to `settings_version` (today it holds
  `tax_rate_ppm` and `service_rate_ppm`, migration `0011`), the settings routes and contracts carry them, and
  the totals calculation reads them. Small; it fits the Phase 2 slice that captures the settings version when
  an order opens.
- **Back office:** BO-08's settings section gains two switches beside the rates; the designer draws them in the
  BO-08 part of the coming design task.
- **POS:** no new control. Orders opened while a switch is off show no tax or service-charge line; the
  settlement and receipt layouts must handle the missing line (receipt content is still PRD §9 question 1).
- **Architecture:** no ADR change expected. The architect confirms this when the Phase 2 plan is written.

## Questions for the owner

1. Do you accept that, with our tax-inclusive prices, turning tax off removes the tax line but does not lower
   the price (above, point 1)?
2. Approve the three wordings as written, or say what to change?
