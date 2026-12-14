# Draft: both clients responsive (laptop, tablet, phone), and PRODUCT's session sentence

- **Author:** lead, 2026-12-14. **Status: approved by the owner 2026-12-14 and applied** (DECISIONS 2026-12-14); the sizes accepted "for now", untested by the owner.
- **Ruling it implements:** DECISIONS 2026-12-01, "Both clients must work on a laptop, a tablet and a phone
  (responsive), replacing the fixed 1440px back office and the fixed POS device frame" ("needs design and contract
  wording (NFR-5 / DESIGN), not drafted").
- **Also fixes:** PRODUCT.md still says POS "Sessions expire in seconds", which the idle setting merged on 2026-12-14
  (PR #185) made untrue.

## What "responsive" can mean in the MVP (read this first)

The MVP runs only on the owner's machine. NFR-1 serves both clients on **localhost** and a startup guard refuses any
other listener, so **no phone or tablet can reach the MVP over the network**, however its screens are laid out. Making
it reachable from another device is the ROADMAP's pre-production gate ("None of it may be skipped before the application
is reachable from another device"): LAN HTTPS, terminal identity, a certificate authority. That gate is a security
boundary and this draft does not touch it.

So the MVP can deliver this, and the draft says exactly this: **every screen of both clients adapts to the size of the
browser window, from a phone's width to a wide laptop screen**, and is tested at those sizes in a browser on the host
(Chrome's device sizes, or a resized window). When the pre-production gate is passed, the same screens work on real
tablets and phones without a redesign. If the owner wants to use a real phone or tablet before that, it is a separate
ruling that moves part of the pre-production gate into the MVP, and needs the architect.

## Proposed replacement wording

### 1. PRD §1, "Two clients, one server" (first sentence)

**Today:**

> **Two clients, one server.** The POS client is touch-first and tablet-shaped;
> the back-office client is web and desktop-shaped.

**Proposed:**

> **Two clients, one server.** The POS client is touch-first; the back-office
> client is built for a manager at a desk. Both adapt to the screen they are
> shown on, from a phone to a laptop (NFR-6).

### 2. PRD §2, the two client rows

**Today:**

> | POS client | Touch-first tablet-shaped app at `/pos/`. Order entry through settlement |
> | Back-office client | Web desktop-shaped app at `/back-office/`. Configuration, history, reporting, end-of-day |

**Proposed:**

> | POS client | Touch-first app at `/pos/`, laid out for any screen from a phone to a laptop. Order entry through settlement |
> | Back-office client | Web app at `/back-office/`, laid out for any screen from a phone to a laptop. Configuration, history, reporting, end-of-day |

### 3. PRD §5, NFR-5's last sentence (clarified) and a new NFR-6

**Today (NFR-5's end):**

> A single
> responsive application that shows or hides navigation by role or viewport
> does not satisfy this requirement.

**Proposed (NFR-5's end):**

> A single
> application that shows or hides navigation by role or viewport does not
> satisfy this requirement; each client adapting its own layout to the screen
> (NFR-6) does not merge them.

**Proposed (new, after NFR-5):**

> - **NFR-6** Every screen of both clients adapts to the browser window it is
>   shown in, from 360 pixels wide (a phone, upright) to 1920 pixels wide (a
>   laptop or desktop), in either orientation, with no horizontal scrolling of
>   the page and every action reachable. The POS stays touch-first at every
>   size. In the MVP these sizes are tested in a browser on the host (NFR-1);
>   using them on another device waits for the ROADMAP's pre-production gate.

### 4. PRD §7, a new acceptance criterion (after AC-37)

> | AC-38 | Every POS and back-office screen, in its main states, is usable at 360×740, 768×1024, 1024×768, 1280×800 and 1920×1080: no horizontal page scroll, no clipped control, and every action reachable by touch on the POS and by keyboard on the back office *(browser tests)* | NFR-6 |

### 5. PRODUCT.md, the two client paragraphs

**Today:**

> **POS** — touch-first, tablet-shaped, used standing on the floor. Order entry,
> firing, discounts, tender, voids, refunds, receipt reprints, print recovery.
> Identity is per action: a staff member taps a PIN, does something, and the
> next person taps theirs. Sessions expire in seconds because the device is
> shared and unattended between uses.
>
> **Back office** — web, desktop-shaped, manager only.

**Proposed:**

> **POS** — touch-first, used standing on the floor, on whatever screen is to
> hand: a tablet, a phone or a laptop. Order entry, firing, discounts, tender,
> voids, refunds, receipt reprints, print recovery. Identity is per action: a
> staff member taps a PIN, does something, and the next person taps theirs.
> Sessions end after a few idle minutes, set by a manager, because the device
> is shared and unattended between uses.
>
> **Back office** — web, manager only, built for a desk but usable on a tablet
> or a phone.

The rest of both paragraphs is unchanged.

### 6. ROADMAP, "What the MVP is"

**Today:**

> touch-first POS and a desktop back office, sharing one server and one
> database.

**Proposed:**

> touch-first POS and a back office, each laid out for any screen from a phone
> to a laptop, sharing one server and one database.

### 7. ROADMAP Phase 2, a new bullet

> - Both clients responsive from 360 to 1920 pixels wide, the Phase 0 and
>   Phase 1 screens included (NFR-6, AC-38)

Phase 2's Demonstrable line adds AC-38, and Phase 6's acceptance pass becomes "AC-1 through AC-38".

## What it costs (for the owner's information, not contract text)

- **Design first, and it is the largest of the follow-ups.** Every screen drawn so far is drawn at one size: the POS
  in a 1280×800 tablet frame, the back office at 1440 wide. The designer sets the rules for each size (what the POS
  floor, order panel and menu become on a phone held upright; what a dense back-office table becomes on a phone), then
  redraws the screens Phase 2 builds on.
- **Then build:** the POS device frame and the back office's fixed 1440 frame give way to layouts that follow the
  window. The browser harness gains the five sizes.
- **No architecture change** within the MVP, because nothing is reachable from another device yet. ADR-011 and the
  design documents name the fixed sizes; the designer and the architect update their own documents.

## Questions for the owner

1. Do you accept that, in the MVP, "works on a phone and a tablet" means the screens adapt to those sizes on the host,
   and real devices connect only after the pre-production gate?
2. The sizes: from 360 to 1920 pixels wide, tested at the five sizes in AC-38. Keep, or change?
3. Approve the seven wordings as written, or say what to change?
