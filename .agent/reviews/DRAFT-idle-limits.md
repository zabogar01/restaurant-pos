# Draft: idle limits of 10 minutes at the POS and 60 minutes at the back office

- **Author:** lead, 2026-12-10. **Status: draft, waiting for the owner. The architect's check (B-13 and the ADR reasoning below) is proposed as part of the Phase 2 plan.**
- **Ruling it implements:** DECISIONS 2026-12-01, "Idle limits change: back office 60 minutes (was 30, FR-A2b), POS
  10 minutes (was 90 seconds, FR-A2)".
- **Also fixes:** ROADMAP Phase 6 still reads "AC-1 through AC-33"; the PRD now runs to AC-36.

## What the change costs (read this first)

**The POS limit protects attribution, not only privacy.** The POS is a shared till. A cashier who walks away without
pressing Release leaves the till signed in under their name. Whoever takes the till next acts as that cashier until the
session idles out, and the audit trail names the first cashier for everything done in that window. B-13 ("Every audited
action records a specific, identified actor") is still met in form, since every record names a person, but the person
it names can be the wrong one. At 90 seconds that window was short; at 10 minutes it covers a busy stretch of service.

What still holds at 10 minutes:

1. **Manager approval is unaffected.** Every void, refund or discount that needs a manager asks for the manager's
   PIN at that moment and authorises that one action only (B-14). A cashier left signed in never lends anyone manager
   authority.
2. **Release is one tap from every POS screen**, and a released till asks for a PIN before anything else.
3. **The back-office change carries no comparable risk.** The back office is a desk, signed in with a password, and its
   eight-hour absolute lifetime is unchanged.

What the owner accepts by approving this: in the worst case, up to ten minutes of ordinary cashier work (opening
orders, adding items, taking payment) is recorded under the cashier who walked away. If that is not acceptable, the
choices are a shorter POS limit (for example 3 or 5 minutes), or keeping 10 minutes and asking for a PIN again at every
payment; the second is a larger change and is not drafted here.

**Fixed values, or a setting?** The owner's original request (Square research item 7) asked for a setting; the
2026-12-01 answer gave two fixed values. This draft writes them as fixed. A manager-settable limit within bounds would
add two fields to Settings (FR-B1), a settings version for them, and a bound for each limit; it is a bigger change and
is drafted only if the owner asks for it.

## Proposed replacement wording

### 1. FR-A2 (PRD §3.A)

**Today:**

> - **FR-A2** On the POS client, cashiers and managers authenticate by PIN. A
>   correct PIN identifies the staff member and establishes a server-side actor
>   context that expires after 90 seconds of inactivity or on explicit release.

**Proposed:**

> - **FR-A2** On the POS client, cashiers and managers authenticate by PIN. A
>   correct PIN identifies the staff member and establishes a server-side actor
>   context that expires after 10 minutes of inactivity or on explicit release.

### 2. FR-A2b (PRD §3.A), first sentence only

**Today:**

> - **FR-A2b** On the back-office client, managers sign in with a username and a
>   password into a conventional session with a 30-minute idle timeout, an
>   eight-hour absolute lifetime, and explicit logout.

**Proposed:**

> - **FR-A2b** On the back-office client, managers sign in with a username and a
>   password into a conventional session with a 60-minute idle timeout, an
>   eight-hour absolute lifetime, and explicit logout.

The rest of FR-A2b is unchanged.

### 3. AC-20 (PRD §7)

**Today:**

> | AC-20 | A tender draft survives 90-second actor-session expiry in the same tab and requires re-authentication at close | FR-G9 |

**Proposed:**

> | AC-20 | A tender draft survives actor-session idle expiry in the same tab and requires re-authentication at close | FR-G9 |

The number is dropped rather than changed, so that AC-20 follows FR-A2 without repeating it.

### 4. AC-28 (PRD §7)

**Today:**

> | AC-28 | A POS actor context expires after 90 seconds idle; a back-office session survives 30 minutes idle and expires at 8 hours absolute. Background polling does not extend either | FR-A2, A2b |

**Proposed:**

> | AC-28 | A POS actor context expires after 10 minutes idle; a back-office session survives 60 minutes idle and expires at 8 hours absolute. Background polling does not extend either | FR-A2, A2b |

### 5. ROADMAP Phase 0, the session bullet

Phase 0 is finished and built the 90-second and 30-minute limits. The bullet keeps saying what Phase 0 delivered, and
the change is listed where it will be built.

**Today:**

> - Two session types with their own cookies and timeout policies: POS 90-second
>   idle, back office 30-minute idle and 8-hour absolute (FR-A2, A2b)

**Proposed:**

> - Two session types with their own cookies and timeout policies (FR-A2, A2b);
>   Phase 0 built them at POS 90-second idle and back office 30-minute idle and
>   8-hour absolute, changed in Phase 2

### 6. ROADMAP Phase 2, a new bullet

**Proposed**, beside the two bullets added on 2026-12-02:

> - Idle limits of 10 minutes at the POS and 60 minutes at the back office (FR-A2, A2b, AC-28)

### 7. ROADMAP Phase 6, the acceptance pass

**Today:**

> - Full acceptance pass, AC-1 through AC-33

**Proposed:**

> - Full acceptance pass, AC-1 through AC-36

## What else changes once approved (not contract text)

- **Server:** one policy constant (`apps/server/src/domain/session.ts:12-13`, `idleSeconds` 90 and 1800 become 600 and
  3600) and the tests that assert the old values. Clients hold no literal idle limit (ADR-011), so they follow.
- **Architecture:** `docs/ARCHITECTURE.md` states 90 seconds and 30 minutes (`:451`, `:562-564`), and two accepted ADRs
  use the 90 seconds in their reasoning: ADR-009 (`:251`, "A POS session lasts 90 seconds and a reset is rare") and
  ADR-011 (`:220`, `:715`, "an unreleased POS session dies within 90 seconds"). Accepted ADRs are never edited; the
  architect says whether the reasoning still holds at 10 minutes and how the documents record the change.
- **Design:** SITEMAP (`:109`, `:258`) and SCREEN-INVENTORY (`:114`, `:599`, `:665`, `:1254`, `:1346`) state the old
  values, and POS-01's idle countdown was drawn for 90 seconds. The designer updates them in the coming design task.

## Questions for the owner

1. Do you accept the attribution cost above: a till left signed in records up to ten minutes of cashier work under the
   cashier who walked away?
2. Fixed values as drafted, or a manager setting within bounds?
3. Approve the seven wordings as written, or say what to change?
