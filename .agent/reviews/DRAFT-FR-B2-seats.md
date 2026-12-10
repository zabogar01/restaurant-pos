# Draft: a recommended seat count per table (FR-B2), and two ROADMAP lines

- **Author:** lead, 2026-12-02. **Status: approved by the owner 2026-12-02 (bound 1 to 20 accepted) and applied to
  `docs/PRD.md` and `docs/ROADMAP.md` exactly as written** (DECISIONS 2026-12-02).
- **Ruling it implements:** DECISIONS 2026-12-02, a recommended seat count per table, set in BO-05 and shown on the
  floor; no guest count when a table opens; no table timers for now.
- **Today:** a table has a label and an active flag only. Migration `0010` says so on purpose: "There is no seat
  count and no area."

## 1. FR-B2 (PRD §3.B)

**Today:**

> - **FR-B2** Manage tables: create, edit, deactivate and reactivate.

**Proposed:**

> - **FR-B2** Manage tables: create, edit, deactivate and reactivate. Each
>   table carries a recommended seat count, a whole number from 1 to 20, which
>   the POS floor shows on the table. It is guidance for seating guests only: it
>   never limits an order, and changing it does not affect an open order.

The bound 1 to 20 is the lead's proposal; the owner may name another.

## 2. ROADMAP, Phase 2 (two new bullets and AC-36 in "Demonstrable")

Phase 1 is closed, so both changes are built in Phase 2, which already touches settings (the settings version an
order captures) and the floor (opening a table order).

**Proposed new bullets**, after "`SettingsVersion` captured when an order opens (FR-B1)":

> - Tax and service-charge switches, captured with the settings version
>   (FR-B1)
> - A recommended seat count on each table, set in the back office and shown
>   on the floor (FR-B2)

**Proposed change to Phase 2's "Demonstrable"**, today:

> worked example exactly. **AC-4, AC-8, AC-9, AC-10, AC-24, AC-26, AC-31** pass

**Proposed:**

> worked example exactly. **AC-4, AC-8, AC-9, AC-10, AC-24, AC-26, AC-31, AC-36** pass

## Building it (for the owner's information, not contract text)

A migration adds a seat-count column to `dining_table` with the bound as a check; the table routes and contracts
carry it; BO-05 gains one field; the floor (POS-02) shows the number on each table. The designer draws the field
and the floor mark in the coming design task. Existing tables need a value when the column arrives: the lead
proposes 4, to be corrected in BO-05.
