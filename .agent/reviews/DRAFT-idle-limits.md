# Draft: idle limits as a manager setting (POS default 10 minutes, back office default 60 minutes)

- **Author:** lead, 2026-12-10; **revised 2026-12-11** after the owner's answers.
- **Status: round 2 approved by the owner 2026-12-11 and applied** (DECISIONS 2026-12-11), with two consequential
  edits the owner sees before committing: AC-35's "After a 30-minute idle timeout" becomes "After an idle timeout", and
  ROADMAP Phase 2's Demonstrable line adds AC-37. Earlier status: Round 1 drafted fixed values. On 2026-12-11 the owner accepted the
  attribution cost, asked for a manager setting instead of fixed values, and approved the wordings a setting does not
  change (DECISIONS 2026-12-11). Sections 1, 2, 4, 6, 8, 9 and 10 below are new or redrafted; sections 3, 5 and 7 are
  approved and only wait to be applied with the rest.
- **Rulings it implements:** DECISIONS 2026-12-01 (10 minutes at the POS, 60 at the back office) and 2026-12-11
  (a manager setting; the B-13 cost accepted).
- **Architecture:** the architect's check moves into the Phase 2 plan. A setting makes it larger than in round 1: the
  idle limit stops being a constant in the server's session policy and is read from the database (see the end).

## What a setting adds (read this first)

1. **Two limits, each with a default and a bound.** The POS limit is a whole number of minutes from 1 to 30, default 10.
   The back-office limit is a whole number of minutes from 15 to 120, default 60. The back office keeps its eight-hour
   absolute lifetime, which is not a setting. The bounds are the lead's proposal (question 1).
2. **A change applies to sessions signed in afterwards.** A session already signed in keeps the limit it started with,
   the same way an order keeps the settings version it opened with. Nobody is signed out mid-task because a manager
   shortened the limit, and nobody gains a longer session they did not sign in under. The alternative, applying a change
   to every session at once, is simpler to build but can end a cashier's session the moment a manager saves
   (question 2).
3. **The change is audited.** Lengthening the POS limit widens the attribution window the owner accepted on
   2026-12-11, up to 30 minutes at the top of the bound. The proposal records every change in the audit log, naming the
   manager and the old and new values, as user changes already are (FR-J3). Without it, the audit trail cannot say who
   set the till to 30 minutes (question 3).

## Proposed replacement wording

### 1. FR-A2 (PRD §3.A) — redrafted

**Today:**

> - **FR-A2** On the POS client, cashiers and managers authenticate by PIN. A
>   correct PIN identifies the staff member and establishes a server-side actor
>   context that expires after 90 seconds of inactivity or on explicit release.

**Proposed:**

> - **FR-A2** On the POS client, cashiers and managers authenticate by PIN. A
>   correct PIN identifies the staff member and establishes a server-side actor
>   context that expires after the POS idle limit passes without activity, or on
>   explicit release. The POS idle limit is a setting (FR-B1), 10 minutes unless
>   a manager changes it.

### 2. FR-A2b (PRD §3.A), first sentence only — redrafted

**Today:**

> - **FR-A2b** On the back-office client, managers sign in with a username and a
>   password into a conventional session with a 30-minute idle timeout, an
>   eight-hour absolute lifetime, and explicit logout.

**Proposed:**

> - **FR-A2b** On the back-office client, managers sign in with a username and a
>   password into a conventional session with an idle timeout set by the
>   back-office idle limit (FR-B1, 60 minutes unless a manager changes it), an
>   eight-hour absolute lifetime, and explicit logout.

The rest of FR-A2b is unchanged.

### 3. AC-20 (PRD §7) — approved 2026-12-11

> | AC-20 | A tender draft survives actor-session idle expiry in the same tab and requires re-authentication at close | FR-G9 |

### 4. AC-28 (PRD §7) — redrafted

**Today:**

> | AC-28 | A POS actor context expires after 90 seconds idle; a back-office session survives 30 minutes idle and expires at 8 hours absolute. Background polling does not extend either | FR-A2, A2b |

**Proposed:**

> | AC-28 | With the default limits, a POS actor context expires after 10 minutes idle; a back-office session survives 60 minutes idle and expires at 8 hours absolute. Background polling does not extend either | FR-A2, A2b |

### 5. ROADMAP Phase 0, the session bullet — approved 2026-12-11

> - Two session types with their own cookies and timeout policies (FR-A2, A2b);
>   Phase 0 built them at POS 90-second idle and back office 30-minute idle and
>   8-hour absolute, changed in Phase 2

### 6. ROADMAP Phase 2, a new bullet — redrafted

> - Idle limits as a manager setting, defaults 10 minutes at the POS and 60 minutes at the back office (FR-A2, A2b, B1, AC-28, AC-37)

### 7. ROADMAP Phase 6, the acceptance pass — approved 2026-12-11, range moved to AC-37

> - Full acceptance pass, AC-1 through AC-37

### 8. FR-B1 (PRD §3.B) — new

**Today** (as merged on 2026-12-10):

> - **FR-B1** Settings hold currency, minor-unit precision, tax rate, service
>   charge rate, a switch that turns tax on or off, a switch that turns the
>   service charge on or off, and the business details printed on receipts. This
>   installation's currency and minor-unit precision are fixed at IDR and 0; the
>   back office shows them and never offers to change them. A rate is kept while
>   its switch is off, so that turning the switch on again restores it. Changes
>   to either rate or either switch create a new settings version and affect
>   only orders opened afterwards.

**Proposed** (the last sentence is new):

> - **FR-B1** Settings hold currency, minor-unit precision, tax rate, service
>   charge rate, a switch that turns tax on or off, a switch that turns the
>   service charge on or off, and the business details printed on receipts. This
>   installation's currency and minor-unit precision are fixed at IDR and 0; the
>   back office shows them and never offers to change them. A rate is kept while
>   its switch is off, so that turning the switch on again restores it. Changes
>   to either rate or either switch create a new settings version and affect
>   only orders opened afterwards. Settings also hold the two idle limits: the
>   POS idle limit, a whole number of minutes from 1 to 30, and the back-office
>   idle limit, a whole number of minutes from 15 to 120. A change to either
>   affects only sessions signed in afterwards.

### 9. FR-J3 (PRD §3.J) — new clause

**Today** (the clause it follows):

> back-office reprint of a kitchen ticket (naming the actor, the order, and
> the round reprinted), a back-office change to a user's status, role or
> credentials (naming the acting manager and the user, and never a PIN or
> password), and every manager-approval outcome.

**Proposed:**

> back-office reprint of a kitchen ticket (naming the actor, the order, and
> the round reprinted), a back-office change to a user's status, role or
> credentials (naming the acting manager and the user, and never a PIN or
> password), a back-office change to either idle limit (naming the acting
> manager and the old and new values), and every manager-approval outcome.

### 10. A new acceptance criterion (PRD §7, after AC-36)

> | AC-37 | A manager sets the POS idle limit to 5 minutes: a POS session signed in afterwards expires after 5 minutes idle, while one signed in before keeps 10. A value outside 1 to 30 minutes for the POS, or 15 to 120 minutes for the back office, is refused. Each change is audited with the manager and the old and new values *(integration tests)* | FR-A2, A2b, B1, J3 |

## What else changes once approved (not contract text)

- **Server:** today the limits are constants (`apps/server/src/domain/session.ts:12-13`, 90 and 1800 seconds). They
  move into settings with a migration, the session row keeps the limit it was signed in under, the settings routes and
  contracts carry the two values with their bounds, and the change writes an audit entry. Clients hold no literal idle
  limit (ADR-011): the server already sends `idleSeconds`, so the clients follow.
- **Architecture:** `docs/ARCHITECTURE.md` states the old values (`:451`, `:562-564`). ADR-011 says `idleSeconds` "comes
  from the server's session policy and from nowhere else" (`:408`); a setting keeps it on the server but changes where
  the server reads it. ADR-009 (`:251`) and ADR-011 (`:220`, `:715`) use the 90 seconds in their reasoning. Accepted ADRs
  are never edited; the architect says whether that reasoning holds at up to 30 minutes and how the documents record
  the change, in the Phase 2 plan.
- **Design:** BO-08 gains the two limits beside the tax and service-charge switches, with their bounds. SITEMAP
  (`:109`, `:258`) and SCREEN-INVENTORY (`:114`, `:599`, `:665`, `:1254`, `:1346`) state the old values, and POS-01's idle
  countdown was drawn for 90 seconds. The designer covers both in the coming design task.

## Questions for the owner

1. Bounds: POS 1 to 30 minutes, back office 15 to 120 minutes. Keep, or name others?
2. A change applies to sessions signed in afterwards, not to sessions already signed in. Agree?
3. Audit every change to either limit (section 9)? Recommended, because a longer POS limit widens the window you
   accepted.
4. Approve the redrafted wordings (sections 1, 2, 4, 6, 8, 9, 10), or say what to change?
