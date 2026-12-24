---
name: Restaurant POS — Frost
description: The Frost light direction, chosen 2026-09-14, stated as values an implementation can consume. 170 tokens trace to a reviewed Frost artifact. Twelve are designed, including six responsive dimensions and layouts under DESIGN-024.
colors:
  surface: "#fafafa"
  elevated: "#ffffff"
  text: "#032125"
  muted: "#354d51"
  border: "#ebebeb"
  control-border: "#718487"
  primary: "#0b363b"
  primary-text: "#ffffff"
  primary-hover: "#032125"
  selected: "#032125"
  selected-text: "#ffffff"
  group: "#eee6f7"
  pending-surface: "#eafde8"
  pending-text: "#032125"
  destructive: "#9b352c"
  destructive-soft: "#fff2ee"
  destructive-hover: "#822b24"
  emergency: "#a12622"
  emergency-text: "#ffffff"
  emergency-secondary: "#fff2ee"
  warning: "#83611c"
  warning-surface: "#fff5da"
  focus: "#abffae"
  unavailable: "#ebebeb"
  unavailable-text: "#60696b"
  unavailable-border: "#90999a"
  unavailable-tag-surface: "#60696b"
  disabled-border: "#c2c8c9"
  void-surface: "#fafafa"
  lock-surface: "#fffcf6"
  key-surface: "#fffcf6"
  key-continue: "#032125"
  invalid: "#83611c"
typography:
  body-pos:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  body-office:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "20px"
    fontWeight: 500
    letterSpacing: "-0.2px"
  headline:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "30px"
    fontWeight: 500
    letterSpacing: "-0.4px"
  overlay-heading:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "18px"
    fontWeight: 500
  group-label:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0"
  table-header:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.06em"
  overlay-heading-office:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "16px"
    fontWeight: 500
  body-office-modal:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  tag:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.025em"
  round-tag:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0"
  field-message:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "12px"
    fontWeight: 400
  key:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "26px"
    fontWeight: 400
  figure-total:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "24px"
    fontWeight: 500
  figure-balance:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "32px"
    fontWeight: 600
rounded:
  flat: "0"
  surface: "2px"
  button: "9999px"
  indicator: "50%"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "20px"
  s6: "24px"
  s8: "32px"
  s10: "40px"
  s12: "48px"
  keypad-gap: "10px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "72px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.primary-text}"
  button-secondary:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "72px"
  button-secondary-hover:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text}"
  button-compact:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "48px"
  button-destructive:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.destructive}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "72px"
  button-destructive-hover:
    backgroundColor: "{colors.destructive-soft}"
    textColor: "{colors.destructive}"
  button-destructive-final:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "72px"
  button-destructive-final-hover:
    backgroundColor: "{colors.destructive-hover}"
    textColor: "{colors.primary-text}"
  button-disabled:
    backgroundColor: "{colors.unavailable}"
    textColor: "{colors.unavailable-text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "72px"
  button-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.selected-text}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "56px"
  button-office:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "36px"
  button-office-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "36px"
  button-office-small:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 9px"
    height: "28px"
  menu-tile:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "12px"
    width: "150px"
    height: "96px"
  menu-tile-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.selected-text}"
    rounded: "{rounded.surface}"
    padding: "12px"
    width: "150px"
    height: "96px"
  menu-tile-unavailable:
    backgroundColor: "{colors.unavailable}"
    textColor: "{colors.unavailable-text}"
    rounded: "{rounded.surface}"
    padding: "12px"
    width: "150px"
    height: "96px"
  category-row:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.flat}"
    padding: "0 16px"
    width: "172px"
    height: "72px"
  category-row-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.selected-text}"
    rounded: "{rounded.flat}"
    padding: "0 16px"
    width: "172px"
    height: "72px"
  order-line:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.flat}"
    padding: "10px 16px"
  order-line-void:
    backgroundColor: "{colors.void-surface}"
    textColor: "{colors.unavailable-text}"
    rounded: "{rounded.flat}"
    padding: "10px 16px"
  order-line-remove:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.destructive}"
    rounded: "{rounded.surface}"
    width: "56px"
    height: "56px"
  order-line-remove-hover:
    backgroundColor: "{colors.destructive-soft}"
    textColor: "{colors.destructive}"
  round-header:
    backgroundColor: "{colors.group}"
    textColor: "{colors.muted}"
    typography: "{typography.group-label}"
    rounded: "{rounded.flat}"
    padding: "0 16px"
    height: "32px"
  round-header-pending:
    backgroundColor: "{colors.pending-surface}"
    textColor: "{colors.pending-text}"
    typography: "{typography.group-label}"
    rounded: "{rounded.flat}"
    padding: "0 16px"
    height: "32px"
  pin-key:
    backgroundColor: "{colors.key-surface}"
    textColor: "{colors.text}"
    typography: "{typography.key}"
    rounded: "{rounded.surface}"
    width: "88px"
    height: "88px"
  pin-key-continue:
    backgroundColor: "{colors.key-continue}"
    textColor: "{colors.primary-text}"
    rounded: "{rounded.surface}"
    width: "88px"
    height: "88px"
  tender-key:
    backgroundColor: "{colors.key-surface}"
    textColor: "{colors.text}"
    typography: "{typography.key}"
    rounded: "{rounded.surface}"
    width: "88px"
    height: "72px"
  approval-key:
    backgroundColor: "{colors.key-surface}"
    textColor: "{colors.text}"
    typography: "{typography.key}"
    rounded: "{rounded.surface}"
    width: "72px"
    height: "72px"
  amount-field-prefilled:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text}"
    typography: "{typography.key}"
    rounded: "{rounded.surface}"
    padding: "0 14px"
    height: "56px"
  amount-field-keyed:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.key}"
    rounded: "{rounded.surface}"
    padding: "0 13px"
    height: "56px"
  field:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "0 14px"
    height: "56px"
  field-small:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "0 14px"
    height: "40px"
  field-invalid:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "0 14px 0 13px"
    height: "56px"
  field-small-invalid:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "0 14px 0 13px"
    height: "40px"
  field-message:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.invalid}"
    typography: "{typography.field-message}"
    rounded: "{rounded.flat}"
    padding: "4px 0 0"
  modal:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.body-pos}"
    rounded: "{rounded.surface}"
    padding: "20px"
    width: "560px"
  modal-office:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.body-office-modal}"
    rounded: "{rounded.surface}"
    padding: "20px"
    width: "640px"
  data-table-header:
    backgroundColor: "{colors.group}"
    textColor: "{colors.muted}"
    typography: "{typography.table-header}"
    rounded: "{rounded.flat}"
    padding: "12px 12px"
  data-table-row:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.body-office}"
    rounded: "{rounded.flat}"
    padding: "15px 12px"
  data-table-row-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  data-table-row-tight:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.body-office}"
    rounded: "{rounded.flat}"
    padding: "9px 12px"
  card:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "20px"
  incident-emergency:
    backgroundColor: "{colors.emergency}"
    textColor: "{colors.emergency-text}"
    rounded: "{rounded.surface}"
    padding: "16px"
  incident-warning:
    backgroundColor: "{colors.warning-surface}"
    textColor: "{colors.warning}"
    rounded: "{rounded.surface}"
    padding: "12px"
  emergency-banner:
    backgroundColor: "{colors.emergency}"
    textColor: "{colors.emergency-text}"
    rounded: "{rounded.flat}"
    padding: "12px 20px"
  warning-chip:
    backgroundColor: "{colors.warning-surface}"
    textColor: "{colors.warning}"
    rounded: "{rounded.surface}"
    padding: "4px 10px"
  tag:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.tag}"
    rounded: "{rounded.surface}"
    padding: "2px 5px"
  tag-solid:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text}"
    typography: "{typography.tag}"
    rounded: "{rounded.surface}"
    padding: "2px 5px"
  tag-86:
    backgroundColor: "{colors.unavailable-tag-surface}"
    textColor: "{colors.primary-text}"
    typography: "{typography.tag}"
    rounded: "{rounded.surface}"
    padding: "2px 5px"
  nav-item:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.text}"
    typography: "{typography.body-office}"
    rounded: "{rounded.flat}"
    padding: "10px 24px"
  nav-item-hover:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text}"
  nav-item-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.selected-text}"
    typography: "{typography.body-office}"
    rounded: "{rounded.flat}"
    padding: "10px 24px"
  notice:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "12px 16px"
  notice-soft:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.surface}"
    padding: "12px 16px"
  empty-state:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.surface}"
    padding: "40px"
---

# Design System: Restaurant POS — Frost

**Status.** Frost is the product's visual direction, chosen by the owner on
2026-09-14 from the two light directions built under
[DESIGN-001](../.agent/tasks/DESIGN-001-external-visual-direction.md). This
document records the reviewed values and the later design decisions.
On 2026-12-15 the owner chose to try Lilac for Grouping (DESIGN-024 R11).
The [comparison](design/visual-directions/frost/accent-options.html)
retains the original colour for reference. The [token registry](design/tokens/)
records each source or design decision.

**Sources, in order of authority.** Plus one that is not a source at all,
listed last so it cannot be mistaken for one.

1. `docs/design/visual-directions/visual.css` — the reviewed Frost stylesheet,
   scoped as `html[data-direction="frost"]` over a shared `:root`.
2. `docs/design/visual-directions/structure.css` — the geometry the direction
   was styled over. It is byte-identical to the behavioral wireframe's
   `prototype/wireframe.css`, so every size here is also the wireframe's size.
3. The six Frost screens under `docs/design/visual-directions/frost/` and
   `mockup.js`, for the handful of values authored inline.
4. `docs/design/visual-directions/DESIGN.md` — the comparison document's
   frontmatter and prose. Where it disagrees with the stylesheet, the
   stylesheet wins, because the stylesheet is what was reviewed. Each
   disagreement is listed in the DESIGN-003 conversion note.
5. `docs/design/visual-directions/frost-states.css` — **designed, not
   reviewed.** Three states the Frost artifacts do not contain (pressed on
   touch, field invalid, the round-heading tag at a legible size), designed
   under [DESIGN-005](../.agent/tasks/DESIGN-005-a7-three-missing-states.md)
   on 2026-09-14 and awaiting `design-reviewer`. The Frost fixtures load it
   after `visual.css`. DESIGN-024 changes only the Grouping colour in that stylesheet.

**Tokens.** `docs/design/tokens/frost.tokens.json` is the registry;
`docs/design/tokens/frost.css` is generated from it. Every `--frost-*` name in
this document exists in both under that name. **Two provenance shapes, never
mixed.** 170 tokens were read from a reviewed artifact and carry `source`
with a path, line, selector, property and the authored value. Two geometry tokens,
`--frost-closed-list-columns` and `--frost-allocation-field-width`, were
registered by DESIGN-010 after the fact. Their source cites the declaration
that consumes them, so the authored value there is the token itself; the
values were first authored in DESIGN-009 round 1 (`06f3a25`, `closed.css:12`
and `:17`) and approved by the lead's ruling on round 2's question 4.
The Grouping record likewise cites its consumer. The registry holds the
owner's trial value. The generated stylesheet supplies `--frost-group` to
the office and to the Frost `--group` alias in `visual.css`. The portable
`colors.group` above mirrors that value.

Twelve tokens are designed. Four were
designed under DESIGN-005 — `--frost-pressed-ring`, `--frost-invalid`,
`--frost-invalid-border`, `--frost-round-tag-size` — and carry `source: null`
and a `designed` block naming the task, the date, the author, the review
status, the stylesheet that holds the rule, the fixture states that show it,
and why. The fifth, `--frost-office-form-columns`, was designed under DESIGN-012
with the same null-source provenance; see the shared back-office supplement.
DESIGN-016 added the sixth, `--frost-office-login-width`. DESIGN-024 adds the
six geometry tokens listed under Responsive, pending review.
A designed token never cites a file and line as if it had been read
there; a null is the honest answer. The frontmatter above is the
same values in the portable DESIGN.md schema, for tools that read it. That
schema has no *minimum* height, so the order line (72px minimum) and the
emergency banner (80px minimum) carry no `height` there at all; the minimums
are stated in Layout and Components and in the registry. A fixed height on
either would clip a long item name or shrink the banner's coverage.

**Completeness, stated honestly.** This system is complete for the six
reviewed screens: every value they use is here, read from the artifacts. For **Phase 0's two client
shells** it now also carries the pressed/active touch state and the field
invalid state they need — designed under DESIGN-005, shown in the fixtures,
and **not yet reviewed**: an implementation may apply them, and `A7` closes
when `design-reviewer` passes them. The portable frontmatter above cannot
express the pressed ring (its schema has no stroke or shadow field), so that
state exists only as the token, the stylesheet rule and the prose in
*Elevation & Depth*. The list at the end says what else is inherited,
unreviewed, or absent.

**What this document does not decide.** Behavior, structure and copy belong to
[design/SITEMAP.md](design/SITEMAP.md) and
[design/SCREEN-INVENTORY.md](design/SCREEN-INVENTORY.md). Anything the Frost
artifacts do not contain is listed at the end under
*Open — not present in the Frost artifacts* rather than filled in.

## Overview

**Creative North Star: "Spruce ink on paper"**

The direction translates the owner's Customer.io reference — spruce ink, calm
sans type, flat surfaces, narrow corners, pill actions — onto an operating
interface whose geometry was already fixed. Frost is the cooler of the two
readings: a light neutral canvas, white chrome for navigation and action
bands, Lilac for grouping, and a solid dark ink for whatever is selected.
It is built for a room, not a screenshot. A cashier reads pending work and a
remaining balance while standing; a manager reconciles unchanged numeric
tables while sitting. Nothing moves, nothing casts a shadow, and colour is
spent almost entirely on state.

Two alerts carry the only saturated colour in the system, and they are
deliberately unequal. A kitchen ticket that did not print is an emergency: a
solid red field with white text, the largest recovery control on the screen.
A receipt that did not print is a customer-service matter: amber text on a
pale amber field with a compact control. They must be tellable apart across
a room without reading a word, and the treatment is sized so they are.

**Key Characteristics:**
- Flat surfaces separated by 1px rules and background changes; no shadows, no
  motion.
- Two corner languages only: 2px on surfaces, full pill on actions.
- Selection is a solid ink fill with white text, never a tint.
- Emergency and warning differ in coverage, size, and hue at once.
- Figures are tabular lining numerals in whole rupiah, aligned right.
- The POS is 15px and 72px-tall; the back office is 14px and 36px-tall. The
  two clients share type identity and differ in density.

## Colors

Cool neutrals, one dark spruce for action and selection, one bright green
reserved for focus, and two alert hues that never share a treatment.

### Primary
- **Spruce** (`--frost-primary`, #0b363b): filled primary actions and their
  1px border, links, overlay boundaries, the keyboard-focus outline, the
  filled PIN dot, and report total figures. Hover on a filled primary deepens
  to **Ink** (`--frost-primary-hover`, #032125). Text on spruce is white
  (`--frost-primary-text`).
- **Ink** (`--frost-selected`, #032125): the selected category, the selected
  navigation item, the selected payment method and the selected menu tile,
  all with white text (`--frost-selected-text`). It is the same value as body
  text; selection in Frost is text colour turned inside out. The Continue key
  on the PIN pad uses it too (`--frost-key-continue`).

### Neutral
- **Canvas** (`--frost-surface`, #fafafa): the POS body, the menu area, the
  category rail's parent, the back-office content area, overlay heads and
  feet, soft notices, empty states, and table row hover.
- **White** (`--frost-elevated`, #ffffff): working panels, tiles, tables,
  cards, buttons at rest, overlays, and — specific to Frost — the POS header,
  the category rail, the action band, the back-office navigation and top bar.
- **Text** (`--frost-text`, #032125): primary text and figures.
- **Muted** (`--frost-muted`, #354d51): secondary descriptions, labels,
  round-group headings, the POS actor, tile prices. Measured contrast on
  canvas is 8.6:1.
- **Divider** (`--frost-border`, #ebebeb): quiet 1px structural rules. It
  reads as a rule, not a stroke, at 1.1:1 against canvas.
- **Control border** (`--frost-control-border`, #718487): the visible 1px
  edge of inputs, tiles, keys, buttons at rest, tags, and the order panel's
  left edge.
- **Grouping** uses Lilac (`--frost-group`) for fired-round headings, table
  headers, the prefilled tender amount, the grand-total band, the pinned
  total strip, solid tags, standard notices and hover on secondary buttons
  and navigation items. Pending rounds keep their pale green fill.
- **Pending** (`--frost-pending-surface`, #eafde8 with `--frost-pending-text`
  #032125): the pending-round heading only. Shared with Paper; not a Frost
  override.
- **Cream** (`--frost-lock-surface` and `--frost-key-surface`, #fffcf6): the
  lock screen canvas and every numeric key. The one warm surface in Frost.
- **Unavailable** (`--frost-unavailable` #ebebeb, `--frost-unavailable-text`
  #60696b, dashed `--frost-unavailable-border` #90999a): the 86'd tile. The
  86 tag itself is filled `--frost-unavailable-tag-surface` #60696b with
  white text. Struck-through void lines use the same grey text on
  `--frost-void-surface` #fafafa.
- **Disabled control** (`--frost-unavailable` on `--frost-unavailable-text`,
  dashed `--frost-disabled-border` #c2c8c9): a button with no enabled action.

### Destructive
- **Brick** (`--frost-destructive`, #9b352c): text and 1px border of remove
  and void controls on a white fill. Hover fills `--frost-destructive-soft`
  #fff2ee. A *final* destructive action may fill brick with white text; its
  hover is `--frost-destructive-hover` #822b24. Ordinary cancel and back are
  not destructive.

### Emergency and warning — separately
- **Emergency red** (`--frost-emergency`, #a12622, text
  `--frost-emergency-text` white, supporting text `--frost-emergency-secondary`
  #fff2ee): the solid field of a kitchen-ticket incident and the locked-screen
  presence banner. Controls inside it are white with red text.
- **Warning amber** (`--frost-warning`, #83611c on `--frost-warning-surface`
  #fff5da, with a 1px amber border): a receipt-print warning. Text and border
  are amber; the field is pale. Controls inside it are outlined amber on the
  pale field.

**The Two Alarms Rule.** Emergency is a *solid* saturated field with light
text; warning is *dark text on a pale field*. Coverage differs (a red block
versus an amber outline), size differs (an 80px minimum banner with an 18px
title, and a 72px reprint action in the incident block, versus a chip-sized
marker and a 48px action), and hue
differs (red at 7.2:1 against canvas versus amber at 5.2:1 on its own field).
Any one of the three tells them apart; the treatment uses all three. A
receipt warning never inherits the red field, and a kitchen incident is never
reduced to an outline.

**Invalid — designed under DESIGN-005.** A refused field value uses the same
amber as warning under its own name, `--frost-invalid` (#83611c): a 2px
border on a white field and a one-line message beneath it. It is *not* the
receipt warning — the field never takes the pale amber fill, so it is never a
warning chip — and it is not brick, because brick means an action destroys
something and a refused keystroke destroys nothing. Red stays the kitchen's.
5.69:1 on white.

- **Focus** (`--frost-focus`, #abffae): the outer 6px ring of keyboard focus
  and the text-selection background. It appears nowhere else.
- **Scrollbar** (`--frost-scrollbar`, #a1c2c6 thumb on a transparent track):
  the reference's pale spruce, kept off text.

### Measured contrast

Computed from the token values during conversion, not certified by the Frost
review. Text pairs are listed for the reader who has to decide whether a
smaller size is safe.

| Pair | Ratio |
|---|---|
| Text on canvas / on white / on grouping | 16.1 / 16.8 / 13.9 |
| Muted on canvas / on white / on grouping | 8.6 / 9.0 / 7.4 |
| White on spruce / on ink | 13.1 / 16.8 |
| Brick on white | 7.1 |
| White on emergency red | 7.5 |
| Emergency secondary (#fff2ee) on red | 6.8 |
| Amber on amber surface | 5.2 |
| Unavailable text on unavailable surface | 4.7 |
| White on the 86 tag | 5.6 |
| Control border against white / against grouping (non-text) | 3.9 / 3.2 |
| Spruce against grouping | 10.8 |
| Invalid amber on white / on canvas (designed) | 5.7 / 5.5 |
| Invalid 2px border against white (non-text) | 5.7 |
| Pressed ring — ink on white / on cream / on grouping (designed) | 16.8 / 16.4 / 13.9 |
| Pressed ring — white on spruce / on ink / on brick | 13.1 / 16.8 / 7.1 |
| Pressed ring — brick on white (outlined destructive) | 7.1 |
| Round tag at 13px — muted on grouping / ink on pending | 7.4 / 15.8 |

### Inherited mapping inside the six screens

Only six screens were styled and reviewed, and only they load `visual.css`.
The other fourteen wireframes load `wireframe.css`
(`prototype/pos/floor.html:5`) and render greyscale; nothing restyles them.
Within the six, `visual.css` remaps the wireframe's greyscale variables so
that every rule written for the structure sheet renders in Frost's palette
(`visual.css` lines 24–35): `--ink` →
text, `--ink2` and `--ink3` → muted, `--ink4` → #60696b, `--line` → control
border, `--line2` and `--line3` → divider, `--bg` → white, `--bg2` → canvas,
`--bg3` → grouping, `--bg4` → pending, `--bg5` → #a1c2c6. That is how the
skeleton bars, the category modal's text field and the inline fixture rules
get their colour. The mapping is sourced; what it produces was not
individually reviewed. An unstyled screen that later loads `visual.css` will
inherit the same way, and that is a starting point, not a specification.

## Typography

**Family:** `"Helvetica Neue", Helvetica, Arial, sans-serif`
(`--frost-font`) for everything. Helvetica Neue is the explicitly permitted
substitute for the reference's Saans, which the repository does not have and
does not claim. There is no monospace face; figures use
`font-variant-numeric: tabular-nums lining-nums` (`--frost-numeric-variant`)
on the body, so every numeral in every face is tabular.

**Weights:** 400 regular (`--frost-weight-regular`) carries reading; 500
medium (`--frost-weight-medium`) carries item names, actions, headings and
table first columns; 600 semibold (`--frost-weight-semibold`) carries emphasis,
selected navigation, notice titles, the emergency title, and report
reconciliation totals (`--frost-weight-regular`, `-medium`, `-semibold`). No
rendered text uses 700: the stylesheet coerces the fixtures' inline 700 to
600, so the balance, change-due and incident titles that read as bold are
600.

**Character:** plain, even, and quiet. The type does no branding work; the
density of the two clients is the only difference between them.

### Hierarchy

Line height is 1.45 (`--frost-leading-body`) unless stated. POS body is 15px
(`--frost-text-15`); back-office body is 14px (`--frost-text-14`).

| Role | Size | Weight | Tracking | Where |
|---|---|---|---|---|
| Settlement balance | 32px `--frost-text-32` | 600 | normal | The remaining balance on POS-04; its label sits at 18px 400 |
| Lock headline, back-office page headline | 30px `--frost-text-30` | 500 | −0.4px `--frost-tracking-headline` | "Enter PIN"; "Items" |
| Numeric key, tender amount | 26px `--frost-text-26` | 400 | normal | PIN, tender and approval keys; the amount field |
| Order grand total | 24px `--frost-text-24` | 500 | normal | The total band of the order panel |
| Change due | 22px `--frost-text-22` | 600 | normal | Its label at 16px 400 |
| POS page title, back-office app title, base numeric field | 20px `--frost-text-20` | 500 | −0.2px `--frost-tracking-title` on the POS title | Header `h1`; brand block; `.field` |
| Overlay heading, card title, emergency title, report section | 18px `--frost-text-18` | 500; emergency title 600 | normal | Card titles are spruce in Frost |
| Kitchen-incident title inside a detailed block | 17px `--frost-text-17` | 600 | normal | POS-07 only |
| Order-panel heading, back-office modal heading | 16px `--frost-text-16` | 500 | normal | |
| POS body, tile name and price, order line name/quantity/amount, standard buttons | 15px `--frost-text-15` | 400 reading; 500 names, amounts, buttons | normal | |
| Back-office body, table cells, navigation items, POS totals and notices | 14px `--frost-text-14` | 400; first table column 500 | normal | |
| POS actor, compact POS actions, back-office top bar, report figures, page subtitle | 13px `--frost-text-13` | 400; compact actions 500 | normal | Back-office modal body is also 13px |
| Modifiers, field labels, secondary totals, idle chip, report notes, small office actions | 12px `--frost-text-12` | 400 | normal | Report notes at 1.5 `--frost-leading-report-note` |
| Round-group heading, table column header, navigation section label | 11px `--frost-text-11` | 500 | round 0 `--frost-tracking-round`; table 0.06em `--frost-tracking-table` uppercase `--frost-table-head-case`; nav 0.04em `--frost-tracking-nav` | Round headings are sentence case; table headers are uppercase; nav sections are as authored |
| Tag | 10px `--frost-text-10` | 500 | 0.025em `--frost-tracking-tag`, 1.3 `--frost-leading-tag` | Inside a round heading a tag loses its tracking and its border, and is set larger — see the next row |
| Round-heading tag (designed, DESIGN-005) | 13px `--frost-round-tag-size` | 500 | 0, 1.3 | *MANAGER TO VOID*, *REMOVE FREELY*, *FINISH PAYMENT FIRST*, *ANOTHER CLIENT* — the one statement of what a tap on the rows below does |
| Field message (designed, DESIGN-005) | 14px `--frost-text-14`; 13px `--frost-text-13` in a back-office modal | 500 | normal | The one line under an invalid field naming the rule and the limit |

**The Supplement Rule.** The 10px and 11px sizes label things that are
already readable at a larger size beside them — a round heading over 15px
lines, a column header over 14px cells. They are not a licence to set
critical text small. Nothing a cashier must act on is below 13px. The one
exception the Frost screens carried — the 10px `MANAGER TO VOID` tag, the
only visible statement that a fired row opens a PIN-gated path because the
trailing slot is deliberately empty — is closed by DESIGN-005: every tag
inside a round heading is 13px (`--frost-round-tag-size`), so the tag now
outweighs the 11px heading it sits in. That is the right order — the heading
names the group, the tag tells the hand what it may do — and it holds ruling
`I-12` intact: no control enters the slot and the row's affordance is not
state-conditional. Designed, not sourced; awaiting review.

### Money

Whole rupiah, precision 0, period thousands grouping, no fractional digits:
`155.925`, `1.183.500`. Currency is labelled once per monetary group — the
grand-total row reads `Total · Rp`, the menu price column reads `Price · Rp`,
the report top bar carries `· IDR` — and is not repeated before every aligned
figure. Figures are right-aligned in tabular numerals so a column of them can
be reconciled downward. A negative adjustment uses the minus sign: `−16.500`.
On the tender keypad the position a decimal key would occupy is blank, not
removed, so the keypad does not rearrange.

## Layout

The dimensions below record the original review windows. They provide the
component measurements for [Responsive](#responsive), which governs both
clients at every width. A frame token names a reference size only.

**POS — 1280×800 landscape** (`--frost-pos-width`, `--frost-pos-height`).
A 64px header (`--frost-pos-header-height`); a 172px category rail
(`--frost-category-width`) of 72px rows (`--frost-category-height`); a menu
grid of four 150px columns (`--frost-menu-columns`) with 8px gaps
(`--frost-menu-gap`) inside 12px padding (`--frost-menu-padding`), tiles
150×96px (`--frost-tile-height`) in fixed slots; a 460px running-order panel
(`--frost-order-panel-width`) with a 56px head (`--frost-order-head-height`),
32px round-group bands (`--frost-round-height`), lines at a 72px minimum
(`--frost-line-min-height`) with `10px 16px` padding (`--frost-line-padding`)
and 12px internal gap (`--frost-line-gap`), a 28px quantity column
(`--frost-line-quantity-width`), and a 56×56px trailing slot
(`--frost-line-slot-width`, `--frost-line-slot-height`) that grows the line to
76px when it holds a control. Totals and the action band use `12px 16px`
(`--frost-totals-padding`, `--frost-actions-padding`) with an 8px gap between
actions (`--frost-actions-gap`).

**Settlement.** A 560px left summary panel (`--frost-settlement-summary-width`)
holds the totals and the balance; the tender panel is the remaining width on
the right and is persistent, never a sheet. Payment-method and Add actions
are 56px (`--frost-tender-action-height`); the numeric keys are 88×72px
(`--frost-tender-key-height` in the 88px keypad columns); the keypad gap is
10px (`--frost-keypad-gap`), the one retained exception to the spacing scale.
The amount-and-keypad region scrolls when a long error message needs the
height, so no key shrinks.

**Overlays.** The scrim covers the screen (`--frost-scrim`). The manager
dialog is 560px wide (`--frost-modal-width`) over the triggering screen; its
keypad is three 72px columns (`--frost-approval-columns`) of 72px keys
(`--frost-approval-key-height`). The item sheet sits below the 64px header
(`--frost-sheet-top`) and leaves the 460px order panel uncovered
(`--frost-sheet-right`); its head is 64px (`--frost-sheet-header-height`).
Overlay heads and feet use `16px 20px` (`--frost-overlay-head-padding`,
`--frost-overlay-foot-padding`); bodies use 20px
(`--frost-overlay-body-padding`).

**Lock screen.** A 420px centred box (`--frost-lock-box-width`) on the cream
canvas; PIN keys 88×88px in three 88px columns (`--frost-pin-key-height`,
`--frost-pin-columns`); PIN dots 20px (`--frost-pin-dot-size`).

**Back office — 1440 wide** (`--frost-office-width`). A 220px navigation
(`--frost-office-nav-width`) with a 64px brand block
(`--frost-office-header-height`), items at `10px 24px`
(`--frost-nav-item-padding`) and section labels at `20px 24px 6px`
(`--frost-nav-section-padding`); a 64px top bar; 24px content padding
(`--frost-office-content-padding`); cards at 20px (`--frost-card-padding`);
report detail in two columns (`--frost-report-columns`) with a 16px gap
(`--frost-report-column-gap`); the back-office modal 640px
(`--frost-office-modal-width`). The back office has no fixed height: the
review gallery framed it at 900px, that value is not a product limit and no
token carries it; the report reaches about 946px and scrolls.
The signed-in frame fills the window even above `--frost-office-width`.
The sign-in column stays centred.

**Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48px (`--frost-space-1`,
`--frost-space-2`, `--frost-space-3`, `--frost-space-4`, `--frost-space-5`,
`--frost-space-6`, `--frost-space-8`, `--frost-space-10`, `--frost-space-12`). The same spacing scale applies across all size classes.

### POS touch targets

Logical pixels at actual size. Identical to the wireframe's, because the
stylesheet the direction was built on is the wireframe's stylesheet.

| Target | Size |
|---|---|
| Primary / standard action | 72px high (`--frost-action-height`); width as laid out |
| Compact POS action | 48px high (`--frost-action-compact-height`) |
| Payment-method / Add action | 56px high (`--frost-tender-action-height`) |
| Menu tile | 150×96px |
| Category row | 172×72px |
| Pending-line remove | 56×56px |
| Reserved fired / void / locked slot | 56×56px, empty, **not a target** |
| Lock-screen PIN key | 88×88px |
| Tender numeric key | 88×72px |
| Manager-approval key | 72×72px |
| Header back link | 48px minimum height, 64px minimum width |

Inline text links inherited from the wireframe are not certified for
production touch use. They are retained as wireframe affordances pending
device testing, and nothing is moved or merged to compensate.

## Responsive

Use these rules for both clients from 360 to 1920 CSS pixels wide (NFR-5,
NFR-6 and AC-38). They supersede the original frame dimensions and any
single-width placement in the component notes. The [Frost gallery](design/visual-directions/frost/responsive.html)
opens the review drawings at all five sizes. “Fit this window”
uses the actual browser window. The surrounding review area can pan across
a larger drawing. The client inside it never scrolls sideways.

### Window classes

| Class | Browser width in CSS pixels | AC-38 review windows |
|---|---|---|
| Phone | 360 to below 768 | 360×740 |
| Tablet | 768 to below 1280 | 768×1024 and 1024×768 |
| Laptop | 1280 to 1920 inclusive | 1280×800 and 1920×1080 |

Use the current available width in either orientation. At 1024 the tablet
gains a menu column and space for two settings columns. Below 640 pixels
of available **height**, apply the short-window rules as well. A rotated
740×360 phone remains a phone. Reflow on rotation, resizing, zoom or a
keyboard reducing the available space. Retain the route, chosen options,
typed values, current order, focused control, selection range and draft.
Reflow alone never sends a command, advances an idle deadline or dismisses
a decision. Scroll the focused control and its message into view again.

Use the available dynamic viewport height. Give each flexible track a zero
minimum so its contents can wrap or scroll. Keep tabular amounts and times
whole, let text wrap, and break a long unspaced name within its column.
Nothing at a window edge may cut off a control or its focus indicator.
Leave room for the 6px focus ring inside scroll owners. Keep keyboard focus
in reading order, including when an editor moves above its list. The spacing,
type, colours, focus treatment and POS touch minima above apply at every
size. The registry now holds 182 entries. These six geometry tokens keep
the responsive layouts independent of unrelated component sizes.

| Token | Value | Use |
|---|---|---|
| `--frost-compact-columns` | `repeat(2, minmax(0, 1fr))` | The phone floor, narrow menu and phone and tablet tender methods use two equal tracks. |
| `--frost-floor-cell-min-width` | 220px | This sets the minimum laptop floor column. |
| `--frost-floor-cell-min-height` | 144px | Every floor cell starts at this height. |
| `--frost-office-tablet-nav-width` | 172px | This sets the tablet office rail width. |
| `--frost-modal-action-min-width` | 172px | POS modal actions stack when two columns no longer fit. |
| `--frost-tender-amount-min-width` | 180px | Add wraps below the tender amount before the field narrows further. |

### POS shell and floor

- **All sizes.** Keep the signed-in actor, idle slot and existing Release
  together in the visible header. POS-04 and POS-07 have no Release in
  these drawings (DESIGN-024 R2). Keep the independently labelled lease on
  POS-04. The manager-set idle limit defaults to ten minutes. Reserve the
  slot without displaying a clock until the last 30 seconds, then show
  “Idle 30s” through “Idle 1s” as specified in the
  [inventory](design/SCREEN-INVENTORY.md#pos-client--7-screens). The gallery
  shows the first visible second. Polling never extends the deadline.
- **Laptop and tablet.** Start with a 64px bar. Put Back, the title and type
  on the left and the actor group on the right. Grow the bar for a wrapped
  identity. Keep the floor tools above the scrolling grid. The laptop grid
  fits as many equal columns as will take 220px each with 12px gaps. The
  tablet has three columns, four from 1024. Keep the 20px outer inset.
- **Phone.** Put identity and the actions on the next line under the title
  when needed. Use 12px horizontal insets, 8px gaps and two floor columns.
  Keep the header pinned while the tools, open quick sale and tables scroll
  together. Wrap the tools and the bottom of a table before shortening a
  label or amount. All floor cells start at 144px tall and grow with text.
  Keep the full-size quick sale action available even on an empty floor.
- **Alerts.** Reserve a separate full-width emergency row. Keep the square
  mark, title, identity allowed on this screen and recovery action together.
  On a phone wrap the action below the text. Keep the receipt chip and its
  action together on the next available line. Preserve the different
  urgency treatments and the locked screen's redaction. Neither alert may
  cover the actor, total, decision buttons or the first reachable row. Give
  long detail its own vertical scroll space if needed. In a short window
  the floor tools scroll with the tables and the actor stays pinned.

### POS order entry and sheets

| Pattern | Phone | Tablet | Laptop |
|---|---|---|---|
| Menu | Put categories and then two tile columns below the order actions. | Put categories above two tile columns, three from 1024. | Keep the 172px category rail on the left and four equal tile columns beside it. |
| Order | Put the committed total under the actor. Scroll the order and menu vertically beneath it. | Give the order the right half of the window up to 460px. | Keep 460px on the right and give remaining space to the menu. |
| Open sheet | Fill the space below the actor and total. Include the committed lines after the options as read-only context. | Replace the left menu area with the sheet, leaving the order visible. | Cover the rail and menu from the lower edge of the bar to the bottom. Leave the order uncovered. |
| Quantity and decision | Centre the stepper above Cancel and Add or Update. | Use the same two rows as on the phone. | Keep the stepper beside the commit action. Cancel stays in the footer. |

**Menu and lines.** Use 12px grid padding, 8px gaps, tiles at least 150×96
and categories at least 172×72. Draw the rail divider over its edge so the
button keeps the entire width. Where categories move above the tiles,
wrap them into as many columns as fit, with up to two rows visible and
vertical scrolling beyond that. Preserve the selected category, the
reserved menu status band, and the unavailable tile's slot. Keep the
“Out of stock” tag readable next to the full price, allowing two lines in
the tag. The gallery shows the 99.999.999 price beside this tag at
360×740. Order names wrap fully. Round headings grow around the trailing
instruction. Keep the 56px slot outside the line target and empty on fired
and locked lines. On a phone bound the line list at two minimum lines plus
two round headings (208px), then scroll it. The totals breakdown and two
columns of actions precede the categories. A cashier reaches Send and
Settle without scrolling through the menu. Keep a blocking reason with its
action outside the line scroller. On larger windows scroll lines, tiles
and categories independently, with totals and actions below the lines.

**Sheets.** Opening a sheet never unlocks an order underneath it. On the
phone, scroll choices and read-only line context together. Include each
round and its lines without an active row or remove target. Preserve the
committed total above the sheet through every edit. Show the unit price
and draft line total separately. The ordinary sheet body scrolls between
its heading and its summary and footer. Reserve the inline reason even
when empty. Quantity controls remain 88px, options and decisions at least
72px high. Keep Cancel and the commit action visible and restore the opener
when the sheet closes. The same placement applies to discounts, line edits,
void reasons and refund allocations. Retain each sheet's own confirmation
and gating rules.

**Pinned figures.** On a phone and in any short window, show the committed
Total in the strip below the actor. Put “Includes tax” and its amount
directly beneath Total in muted text. Omit both rows from the scrolling
breakdown so the included tax stays with its parent figure (B-4).

**Short windows.** Scroll the heading, quantity controls, options and
summary within the sheet above
a sticky decision row. Let the reason wrap below the buttons. Reserve the
footer's height as scroll padding. If an unusually long name or notice would
leave less than one complete option visible, use this same arrangement.

### Lock, dialogs and settlement

**PIN and modals.** Centre the lock box up to 420px with at least 16px
side clearance. Scroll from the top when notices and keys exceed the height.
Use three 88px columns with 10px gaps. Keep the existing confirmation and
cooldown states. For every POS modal cap the 560px width at the window
minus 12px on each side. Leave the same clearance vertically, let the body
scroll between heading and actions and wrap action labels. Keep approval
keys at 72×72. In a short window let the whole dialog scroll if its fixed
parts would crowd out a full control. Keep the background inert, preserve
the original focus loop and return focus to the initiating control.

**Settlement.** Keep M-4 inline. On tablet and laptop give the summary 45%
of the window up to 560px and put the tender panel on the right. Stack
method buttons into two columns on tablet and four on laptop. Allow the
amount and Add to wrap. The draft list and tender body scroll separately,
with total, balance and Close fixed. Keep the 56px methods and Add, the
88×72 keys, the blank decimal position and the whole remaining balance as
the prefill.

On a phone put Total with its included tax on the left of the pinned strip
and Balance on the right. Retain the itemised calculation, change due, draft lines,
Cancel payment and its explanation in the scroller, followed by the two
columns of methods, amount, Add, guidance and centred keypad. Keep Close
in its own full-width bottom row. The strip uses the committed order total
and remaining balance, never tendered cash or a draft line amount. Wrap
the labels above large figures before any figure breaks. On a short window
use the same strip and scroll the panels vertically. Outstanding amounts,
refusals, pending lines and zero totals keep their existing rules.

### Back-office shell, tables and forms

- **Laptop.** Keep the 220px rail, 64px top bar and 24px content padding.
  Use the whole window, including at 1920. Keep the rail and content
  independently scrollable. The table and non-modal editor divide the
  available content 3:2 with a 24px gap. The editor stays in view and
  scrolls inside its available height.
- **Tablet.** Use a 172px rail with 16px link insets. Keep the same top
  bar and content padding, allowing the bar to grow. Stack the open
  non-modal editor above the collection and keep both in the content
  scroller. Settings groups use one column below 1024 and two from 1024.
  On both larger classes use the one-third and two-thirds field grid,
  retaining stacked fields inside editors and dialogs.
- **Phone.** Wrap the existing rail links and section names above the top
  bar with 8px insets. Cap the list at a quarter of the available height
  and scroll it vertically. Keep the current-page fill, accessible name,
  link order and unsaved-change guard. Wrap day, identity, alerts and
  Log out in the bar. Use 12px content padding, stack labels above
  full-width 40px fields, and keep the editor above the list. Stack
  settings groups, putting the value below its term and the Change action
  to their right. Keep Save and Cancel together and wrap their row if needed.
  No phone-only navigation step is required.

**Tables.** Keep native headers, captions, status text and named row actions.
Stick headings at the top of the scrolling content, accounting for its inset.
On phones the three BO-05 and payment-method columns share the width equally,
use 12px vertical and 8px horizontal padding, and stack row actions against
the right edge with 8px gaps. Wrap names and status. Where a denser table
cannot fit its full figures, headers and controls, contain horizontal
scrolling in a keyboard-focusable region labelled by the table caption.
Keep the subject visible while comparing amounts, preserve every column,
and scroll the focused action fully into view. BO-03 fits without this
scroller. Below 1024 keep Item,
Availability and Actions. Put category, any hidden reason and the full price
under the name, followed by the variant count. Give detail rows the same
three-column span. On a phone give the pill, expander and Actions at least
48px in each dimension. At 1024 and above use five columns with Category
and Price between Item and Availability. The first dense example is the BO-12 audit table,
where the time, action, outcome, actor, approver, order, summary and detail
columns need to stay together. Reports stack figure groups in reading order.
For an editor with children, stack name, amount,
validation and move controls within each numbered row. Stack a stale
comparison after its draft and keep both decisions together.

**BO-01 and M-6.** Centre a single sign-in column up to 420px, with 16px
phone margins and 24px otherwise. Scroll the full page when necessary.
Office dialogs stay centred up to 640px with 24px clearance, reduced to
12px at the sides on a phone. Stack fields and wrap the action row. Scroll
the body, or the entire dialog when height is insufficient. Keep the
password and its message reachable. Preserve the M-6 lock, emergency,
alternate-manager acknowledgement, cooldown and draft restoration on
resize. Keep logout and other-manager paths reachable by keyboard. Neither
rotation nor a change of class counts as a choice.

## Elevation & Depth

No shadows (`--frost-overlay-shadow: none`) and no motion. Depth is carried by
1px rules and by background steps: canvas, white, grouping. The order panel
stands off the menu by a 1px control-border rule on its left; the totals block
by a 1px control-border rule on its top; everything else by divider rules.
Overlays sit on a scrim of `rgb(0 25 28 / 38%)` (`--frost-scrim`) and are
bounded by a 1px spruce line (`--frost-overlay-border`), not a shadow.

**Strokes:** `--frost-control-stroke` (1px #718487) for anything a hand or a
cursor acts on; `--frost-divider-stroke` (1px #ebebeb) for structure. The
amount field, once keyed by hand, thickens to a 2px spruce border
(`--frost-amount-keyed-border`) and pulls its left padding to 13px
(`--frost-amount-keyed-padding-left`) so the text does not shift.

**Keyboard focus:** `outline: 2px solid #0b363b; outline-offset: 2px;
box-shadow: 0 0 0 6px #abffae` (`--frost-focus-outline`,
`--frost-focus-offset`, `--frost-focus-ring`). The dark outline is the visible
boundary on light surfaces; the green ring is emphasis. Links underline at a
3px offset (`--frost-link-underline-offset`).

**Touch pressed — designed under DESIGN-005.** On the POS the finger covers
what it presses, so the proof that a tap landed has to be visible outside the
contact patch. While a finger is down, every enabled **boxed** control — a
tile, button, key, rail row, nav item, order-line body or remove control, or
the header back link, anything with a border, a fill or a reserved box — draws
a **2px ring inside its own edge in its own text colour**
(`--frost-pressed-ring`: `inset 0 0 0 2px currentColor`). *Selection fills;
pressing strokes.* The ring is a stroke so it cannot be read as the solid ink
fill that means selected; it is inside the edge so it never collides with the
keyboard focus ring, which is outside and green, and so it moves no layout;
and it takes `currentColor` so one rule reads on every ground — ink on a
cream key, a white tile, a white button and a white rail row; white on the
spruce primary, the ink selected fill and the brick final action; brick on an
outlined destructive button — and the ring's contrast is the text's contrast,
already measured. No fill change, no shadow, no scale, no transition, because
a pressed state that is only a transition does not exist on a slow device.
Its lineage is the keyed amount field, whose 1px→2px spruce thickening
already means *a hand touched this*. On an order line the ring encloses only
the tap target — quantity, name, amount — drawn 8px out from the text inside
the row's own padding, and stops short of the trailing slot, which is a
sibling (`I-12`): the ring shows exactly what was pressed. A disabled or 86'd
control has no pressed state, because nothing happened. Inline text links —
a tender line's *Remove*, the totals' *change*, links inside notices — get no
ring: they are not certified as touch targets (open list, item 8), and an
inset ring on an unboxed run of text would hug the glyphs and mean nothing;
whatever device testing makes of them will be a box, and the box will ring.
The rule applies to PIN keys too; the lock screen was not blocked on it because every key there
already reports through the dots (FE-001), so applying it there is a
follow-up, not a fix.

**Hover is a mouse fact.** Touch browsers synthesise `:hover` on tap and
hold it after the finger lifts, and Frost's tile hover is the ink selected
fill — so a tapped tile would be left looking selected once the ring goes,
the exact confusion the pressed state exists to prevent. `frost-states.css`
therefore puts every hover rule in `visual.css` and `structure.css` back to
its rest appearance under `@media (hover: none), (pointer: coarse)`, with
selected things staying selected; `visual.css` is not edited. An
implementation writes its own hover rules inside `@media (hover: hover)` and
needs no such block.

**The Flat Floor Rule.** A surface never lifts. State is shown by fill and
stroke, never by shadow, scale, or transition.

## Shapes

Three radii and one circle (`--frost-radius-flat` 0, `--frost-radius-surface`
2px, `--frost-radius-button` 9999px, `--frost-radius-indicator` 50%).

- **0** for structural bands: headers, rails, round-group headings, order
  lines, table rows, the emergency banner.
- **2px** for every surface a person reads or touches as a rectangle: tiles,
  keys, fields, cards, overlays, tags, notices, the pending-line remove
  control, incident blocks, the idle chip.
- **Pill** for action buttons on both clients, filled or outlined.
- **Circle** only for semantic indicators: the 20px PIN dot and the 10px
  receipt-warning marker. The emergency marker is a 28px 2px-radius square
  (`--frost-emergency-marker-size`), so the two alert marks differ in shape
  as well as colour.

Borders are 1px everywhere; the keyed amount field's 2px spruce border is the
one designed exception. Three anonymous inline `2px solid var(--ink)` rules
survive in the settlement fixture (summary panel right edge, below the
balance block, and the close band of the tender panel), shared by Paper and
Frost alike and overridden by neither. They are wireframe residue that the
stylesheet's own boundaries — every named one normalised to 1px — did not
reach, not a Frost decision; an implementation draws them at 1px control
border. Dashed borders mean *not available*: the 86'd tile, the disabled
button, the empty state.

Icons are inline SVG on a 24 grid, `stroke="currentColor"`, stroke width 1.8
(`--frost-icon-stroke`), round caps and joins, drawn at 20px
(`--frost-icon-size`) or 24px inside keys and the remove control
(`--frost-key-icon-size`). Four exist: arrow (Continue), back arrow
(delete last digit), close (remove line), and alert (emergency mark).

## Components

Each entry names the frontmatter component and the tokens that compose it.
Behavior and copy are the screen inventory's; only presentation is stated.

### Buttons (POS)
- **Shape:** pill, 1px border, 500 weight, 15px, `0 16px` padding
  (`--frost-button-padding`), 72px high. Compact actions are 48px at 13px.
- **Primary** (`button-primary`): spruce fill, white text, spruce border.
  Hover: ink fill.
- **Secondary** (`button-secondary`): white fill, text colour, control border.
  Hover: grouping fill, spruce border.
- **Destructive** (`button-destructive`): white fill, brick text and border.
  Hover: soft brick fill. Applied to *Void order*, *Cancel payment*, *Remove
  line*. A **final** destructive action (`button-destructive-final`) fills
  brick with white text; hover deepens to #822b24.
- **Selected** (`button-selected`): ink fill, white text, spruce border — the
  chosen payment method.
- **Disabled** (`button-disabled`): grey fill, grey text, dashed #c2c8c9
  border; carries `aria-disabled`.
- **Inside an emergency field:** white fill, red text, white border.
- **Inside a warning field:** amber text and border on the pale field.
- **Pressed** (designed): any of the above with `--frost-pressed-ring`; the
  ring is white on primary, selected and final-destructive fills, ink on a
  secondary, brick on an outlined destructive. Never on disabled.

### Buttons (back office)
- `button-office`: pill, 36px high (`--frost-office-action-height`), `0 14px`
  (`--frost-office-button-padding`), 13px text, white fill, control border.
- `button-office-primary`: spruce fill, white text.
- `button-office-small`: 28px (`--frost-office-action-small-height`),
  `0 9px` (`--frost-office-button-small-padding`), 12px text — the row-level
  *Out of stock* and *Make available* actions.
- Hover and disabled as the POS.

### Menu tile
- **Available** (`menu-tile`): white, 1px control border, 2px corners, 12px
  padding (`--frost-tile-padding`), 150×96px. Name 15px 500 in text colour at
  the top; price 15px 400 in muted at the bottom. Hover applies the selected
  treatment.
- **Selected** (`menu-tile-selected`): ink fill, white name *and* price,
  spruce border. Same box.
- **Pressed** (designed): the available tile with an ink ring inside its
  edge (`--frost-pressed-ring`); the selected tile with a white one. The
  tile does not fill on press — a fill is selection.
- **Unavailable / 86'd** (`menu-tile-unavailable`): grey fill, grey name and
  price, dashed #90999a border, a filled grey `tag-86` reading *Out of stock*. Same
  150×96px box, same grid position, `aria-disabled`. It is never removed and
  never reflows.

### Category row
- 172×72px, 15px 400, `0 16px`, divider rule below, on the white rail.
  Selected (`category-row-selected`): ink fill, white text, 600 weight.

### Order line
- **Geometry, all signatures:** 72px minimum, `10px 16px`, 12px gaps, a 28px
  quantity column, name 15px 500, modifiers 12px at 1.45, quantity 15px muted,
  amount 15px 500 no-wrap, and a **56×56px trailing slot that is always a
  sibling of the tap target, never its child**. The tap target has a 52px
  minimum height (`--frost-line-body-min-height`); hover underlines the name.
- **Pending** (`order-line` + `order-line-remove`): white line; the trailing
  slot holds a 56×56px 2px-radius control, white fill, 1px brick border, a
  24px close icon in brick at line-height 1 (`--frost-leading-remove`).
  Hover: soft brick fill. It removes with no prompt.
- **Fired** (`order-line`): identical reading hierarchy; the trailing slot is
  present, the same size, and **empty** — no border, no fill, no icon. Void is
  reached from the row's own action, behind the manager PIN.
- **Pressed** (designed, pending or fired): the tap target alone takes the
  ink ring, 8px out from its text and short of the slot; the pending remove
  control, when pressed, takes a brick ring of its own.
- **Voided** (`order-line-void`): canvas-grey fill, name and amount struck
  through in #60696b, modifiers #60696b, empty slot, inert.
- **Locked order** (payment in progress, or another client holds the lease):
  every row keeps normal contrast, no row is a control, every trailing slot
  is empty, the menu and category rail are absent, and the round heading
  carries the reason as a tag: *FINISH PAYMENT FIRST* or *ANOTHER CLIENT*.

**The Empty Slot Rule.** The trailing slot carries exactly one meaning, and
that meaning is *remove now, unrecorded*. Where that is not what the slot
would do, it is empty — not disabled, not relabelled, not an icon for a
different action.

### Round-group heading
- 32px band, `0 16px`, 11px 500 muted, sentence case, no tracking, divider
  below. Fired groups use the Grouping fill (`round-header`). Pending uses
  pale green with ink text (`round-header-pending`). A trailing tag inside the
  band is **13px** (`--frost-round-tag-size`, designed under DESIGN-005; it
  was 10px) with `2px 4px` padding (`--frost-round-tag-padding`), no border,
  no tracking, colour inherited from the band; 23px tall, it fits the band.
  Meaning appears once per group, never as per-line badges.

### Order totals
- Rows at 14px with `3px 0` between; the grand total 24px 500 with a divider
  above, and in Frost a Grouping band bleeding 8px past the row on each
  side (`--frost-grand-total-bleed`). The *includes tax* row is 12px muted.
  The label reads `Total · Rp`.

### PIN pad key
- `pin-key`: 88×88px, cream fill, 1px control border, 2px corners, 26px 400
  numeral. Delete-last-digit is the same key with a 24px back icon.
- `pin-key-continue`: ink fill, white 24px arrow icon, spruce border.
- **Pressed** (designed): cream keys take an ink ring, Continue a white one.
- PIN dots: 20px circles, 1px control border; filled spruce when entered.
- The same key on the tender pad is 88×72px (`tender-key`) and on the
  approval dialog 72×72px (`approval-key`), both cream.

### Numeric field
- `field`: 56px (`--frost-field-height`), 1px control border, 2px corners,
  white, `0 14px` (`--frost-field-padding`), 500 weight, 20px. `field-small`:
  40px (`--frost-field-small-height`), 14px.
- **Tender amount — prefilled** (`amount-field-prefilled`): the same field at
  26px on the Grouping fill with a 1px spruce border. It shows the balance
  and remains editable in place.
- **Tender amount — keyed** (`amount-field-keyed`): white, 2px spruce border,
  13px left padding, with the existing *KEYED BY HAND* label.
- **Invalid** (`field-invalid`, `field-small-invalid`, designed under
  DESIGN-005): the field holds a value the system refused. White fill, 2px
  `--frost-invalid` border (`--frost-invalid-border`), left padding 13px
  (`--frost-amount-keyed-padding-left`) so the figure does not shift, and a
  **message** (`field-message`) directly under it: one line, 14px 500 in
  `--frost-invalid`, 4px above (`--frost-space-1`); 13px inside a
  back-office modal. The message names the rule and the limit — *Card
  maximum 155.925* — so `AC-6` is met at the field, not only in a notice.
  Three cases that are not the same: an **empty required field on submit**
  is invalid with a message naming what is missing (*Enter a name*); a
  **rejected value** is invalid with the limit; a **fine value whose action
  failed** is *not* invalid — the field stays keyed or prefilled and the
  failure is a `notice` beside it, because the field is not wrong. A field at
  rest that happens to be empty is at rest. The existing notice above the
  tender field is kept; the field's own line is the short form.

### Modal and sheet
- White, 2px corners, 1px spruce boundary, no shadow, on the 38% scrim. Head
  and foot on canvas with a divider between; heading 18px 500
  (`overlay-heading`), body at POS size. The 640px back-office modal is 13px
  (`body-office-modal`) with a 16px 500 heading (`overlay-heading-office`).
  `modal` 560px; `modal-office` 640px. The item sheet occupies the region left of the order panel and below
  the header, and scrolls its body. Modals carry `role="dialog"`,
  `aria-modal`, and are labelled by their heading.

### Closed orders and refund allocation — DESIGN-009 supplement

The POS-05 and POS-06 Frost artifacts illustrate the 1280×800 reference
layout. These are design fixtures awaiting review, not production screens
or accepted implementation guidance. Their source is
`design/visual-directions/frost/pos/closed-orders.html`, `closed-order.html`,
`closed.css` and `closed.js`. DESIGN-010 registers the two layout values
first authored in DESIGN-009 round 1 (`06f3a25`, `closed.css:12` and `:17`)
and approved by the lead's ruling on round 2's question 4. Their source cites
the declaration that consumes them, where the authored value is the token
itself. The registered tokens replace the temporary flexible stand-ins.

- **Closed-order list.** White rows have a 72px minimum height, divider
  rules, right-aligned tabular totals and a visible REFUNDED tag where
  applicable. The list scrolls beneath fixed filters and column headings.
  Table, closing-time and exact-amount filters open touch sheets, and
  *Apply filter* filters the list at once; there is no separate search
  step. The four columns use `--frost-closed-list-columns`: 88px for
  *Closed at*, 172px for *Order*, the remaining width for *Payment taken*,
  and 180px for *Total*. Under the closed-day banner the open day's orders
  list first and the closed day follows as its own group, reprint only.
- **Closed-order detail.** Charged items and original payments scroll on
  the left. The white 460px figures panel keeps the stored subtotal,
  discount, service charge, total and actions visible on the right. The
  total uses the Grouping band. Receipt warnings retain the pale amber
  treatment.
- **Refund sheet.** The 820px left sheet begins below the 64px header and
  leaves the figures panel visible. Its body scrolls, including the
  six-tender custom-name fixture and required reasons, while its heading
  and footer stay fixed. The existing compact controls have a 48px minimum; footer cancellation
  stretches to match the adjacent 72px primary action. Numeric keys are
  72px.
- **Allocation editing.** Each original tender has its own editable amount,
  initially its effective contribution after change. Editing opens a touch
  keypad inside the sheet; it changes how the full total is returned.
  There is no line selection or partial-refund amount. A mismatch states
  the exact shortfall or excess and blocks Continue. A required reason
  precedes the existing Manager PIN modal over the detail; cancelling that
  modal restores the allocation sheet with its amounts and reason kept.
  Allocations use the order's original tenders only, and only their sum is
  checked. A row set to 0 reads *not refunded* and is left out of the
  refund. Each allocation amount field uses
  `--frost-allocation-field-width` (180px); the amount-filter and allocation-editor
  outputs continue to fill their available row. The modal's subject lists the
  allocation after the
  reason, and carries an ALLOCATION EDITED tag when it differs from the
  default.

DESIGN-010 derives the edited examples from the selected order's original
tender rows in their original order, starting from their effective contributions.
Single-tender
exact-sum examples retain the default allocation. In `sheet-zero`, a sole
tender is 0, the full total is shown as unallocated, and Continue is disabled;
with multiple tenders the first row is 0 and its amount moves to the last row.
`sheet-invalid` is short by 20.000 for every eligible order. The gallery
example `refund-error-cash` shows Table 7 retaining Cash 155.925 after a
definite rejection; it is also reachable with `refund-error&order=cash`.

Behavior, fixture arithmetic and recommendations awaiting review are recorded
in the [DESIGN-009 Handoff](../.agent/tasks/DESIGN-009-closed-orders-and-refund.md#handoff).

### Data table
- `data-table-header`: 11px 500 muted, uppercase at 0.06em, `12px 12px`
  (`--frost-table-head-padding`), Grouping fill, 1px control-border rule
  below.
- `data-table-row`: white, 14px at 1.45, `15px 12px`
  (`--frost-table-cell-padding`), first column 500, numeric columns
  right-aligned and no-wrap, divider between rows. Hover: canvas fill.
  Links in cells are 500.
- `data-table-row-tight`: `9px 12px` (`--frost-table-cell-tight-padding`) for
  the overflow fixture.

### Report figures
- 13px tabular, `2px 12px` grid gap (`--frost-report-figure-gap`), `8px 0` row
  padding (`--frost-report-figure-padding`), 11px sentence-case headers on a
  control-border rule, values right-aligned. A section total is 600 with 14px
  top padding (`--frost-report-total-padding-top`) and a control-border rule;
  the total *figure* is spruce. Gross, reversal and net stay separate rows.
- **Card** (`card`): white, 1px divider border, 2px corners, 20px padding,
  18px 500 spruce title with 16px below. The page's first card is a flat
  header: canvas fill, no border, a divider rule under it, 24px below.

### Charts and figures

[BO-02 Today](design/visual-directions/frost/back-office/today.html?size=window)
puts open orders first. On laptops divide the content 2:3 with a 24px gap,
orders on the left and stored sales on the right. Stack them on tablets and
phones. Keep the current business day and incidents in the shared frame.

**Summary.** Give each group an 18px medium heading with the opening date
and IDR once. After 12px place Net sales in a Lilac total band with 12px
vertical and 16px horizontal padding. Pair its 18px label with the right-aligned
32px semibold spruce figure (24px on phones). Wrap the amount intact onto its
own line if necessary. Below it put the comparison in 14px muted text. Use
“Up +310.075 from Sun 4 Oct 2026”, “Down −…” or “Unchanged” and the date.
Compare consecutive closes, even across a calendar gap. Show the absolute
change from zero with “(net sales 0)”. With one report say “First closed day.
No earlier report to compare.” Colour carries no direction.

When displayed reports share an opening date, append each report’s closing
time in WIB to its heading, comparison, trend label and accessible name.
For example, the two rows read “Mon 5 Oct, closed 14:00 WIB” and
“Mon 5 Oct, closed 06:00 WIB next day”. Keep the year in the heading,
comparison and accessible name. Link by stored report identity.

**Tiles.** Use a definition list on white with divider rules, three columns
and 12px insets. Each tile pairs a 14px medium term with a 20px medium
tabular value and 12px muted help directly below. Help stays visible and
names the calculation or scope. Only the headline carries a comparison.
On phones use one tile per row, 8px vertical padding, label and help on the
left and the whole value on the right. Use an em dash and “No closed orders”
for an undefined average. Zero is a value everywhere else.

**Trend.** Use up to seven stored closes in chronological order down the
page. Each horizontal bar starts at zero and spans its share of the largest
net sales figure displayed. Leave zero bars unfilled, including an all-zero
series. Label each row with its underlined opening date and exact amount
aligned right. On phones put the bar below those labels across the row.
Use an 8px track in Lilac (`--frost-group`) and a flat spruce
(`--frost-primary`) bar, 10.8:1 against Lilac and 13.1:1 against white
(`--frost-elevated`). Use the same spruce for link text, 12.5:1 on canvas
(`--frost-surface`) on hover or focus. The track is decorative.

Each point is one native BO-11 link at least 36px high with 8px padding.
Tab and Shift+Tab traverse the rows in reading order and reverse. Enter
opens the selected report. Use the shared focus outline with 8px clearance.
Hide the graphic from assistive technology. Announce each link once, for
example “Mon 5 Oct 2026, net sales 2.327.575 IDR, open report”. Keep a lone
point as one labelled link. Before the first close replace the entire
summary and chart with the empty state. An incomplete read gets a notice
and retry in place of all report figures.

### Incident banner and incident block
- **Emergency banner** (`emergency-banner`): solid red, white text, 80px
  minimum (`--frost-emergency-min-height`), `12px 20px`
  (`--frost-emergency-padding`), 1px red rule below; 18px 600 title, #fff2ee
  supporting text, a 28px white square mark with a red alert icon, and a
  white compact 48px action at the trailing edge (180px *Sign in to view* on
  the lock screen, 200px *Open incidents* on the order screen). The 72px
  recovery action belongs to the incident block, not the banner. On the
  locked POS the banner announces that a kitchen problem exists and shows no
  table, round, amount or line.
- **Emergency block** (`incident-emergency`): solid red, 2px corners, 16px
  padding, 17px 600 title, #fff2ee detail, a white 200px
  (`--frost-incident-reprint-width`) 72px *Reprint ticket* action. A nested
  confirmation notice inside it is white with text colour.
- **Warning block** (`incident-warning`): pale amber, 1px amber border, 2px
  corners, 12px padding, amber text at body size, a 10px amber circle
  (`--frost-warning-marker-size`) as its mark, and an outlined amber 180px
  (`--frost-receipt-reprint-width`) 48px *Reprint receipt* action.
- **Warning chip** (`warning-chip`): pale amber, amber text and 1px border,
  `4px 10px` (`--frost-warning-chip-padding`), for the inline receipt
  warning on the POS.

### Tags and chips
- `tag`: 10px 500 at 0.025em, `2px 5px` (`--frost-tag-padding`), 1px control
  border, 2px corners, white. `tag-solid`: grouping fill. `tag-86`: #60696b
  fill, white text. The idle chip (`--frost-idle-chip-padding`, `4px 8px`) is
  12px on white with a divider border.

### Navigation (back office)
- White rail, divider rule on the right, 64px brand block at 20px 500 with a
  divider below. Section labels 11px 500 muted at 0.04em. Items 14px at
  `10px 24px`, no left accent bar. Hover: grouping fill. Selected
  (`nav-item-selected`): ink fill, white text, 600, and it **keeps** both
  colours on hover — the finding the review corrected.
- The POS header is white with a divider below, 20px 500 title at −0.2px, the
  actor in muted 13px, and a back link of 48px minimum height.

### Notices and empty states
- `notice`: grouping fill, 1px control border, 2px corners, `12px 16px`, 600
  title. `notice-soft`: canvas fill. `empty-state`: canvas, dashed control
  border, muted text, 40px padding (60px in the fixtures' larger empties).

## Do's and Don'ts

### Do:
- **Do** keep emergency and warning different in coverage, size and hue at
  once: solid red with a 72px action against pale amber with a 48px action.
- **Do** keep the trailing slot of every order line the same 56×56px, and
  leave it empty wherever its one meaning does not apply.
- **Do** keep an 86'd tile at its exact coordinates in its exact box, greyed,
  dashed, and tagged.
- **Do** set every figure in tabular lining numerals, whole rupiah, period
  grouped, right-aligned, with the currency labelled once per group.
- **Do** use 72px for a standard POS action, 88px for a PIN key, 56px for a
  tender method — never smaller than this table.
- **Do** fill spruce only for the one terminal action of a surface — the
  control that ends the task the surface exists for: *Close order & print
  receipt*, *Settle*, *Add to order*, *Apply*, *Remove line* in the line
  editor, *Continue* on a PIN pad, *Sign in*, *Create*. Every other
  state-changing control is outlined: *Send to kitchen*, *Add card*, *Add
  cash*, *Discount*, *Void order* on the action band, and both *Reprint*
  commands. Ink, not spruce, fills what is selected.
- **Do** keep the POS chrome white, the canvas #fafafa, and the lock screen and
  keys cream.
- **Do** show a press as a 2px inset ring in the control's own text colour, on
  every enabled boxed touch control, and write every hover rule inside
  `@media (hover: hover)`.
- **Do** mark a refused value on the field itself — 2px amber border, white
  fill, one amber line under it naming the limit — and leave a field whose
  value was fine alone when the action fails.

### Don't:
- **Don't** add a shadow, a transition, or a hover that moves anything.
- **Don't** fill a control to show it is pressed, or ring one to show it is
  selected. Selection fills; pressing strokes.
- **Don't** paint an invalid field brick or red, or give it the pale amber
  fill of a receipt warning.
- **Don't** use a radius other than 0, 2px or pill on a rectangle, or a circle
  on anything but the PIN dot and the warning marker.
- **Don't** let a receipt warning take the red field, or reduce a kitchen
  incident to an outline.
- **Don't** put a control in a fired, voided or locked line's trailing slot,
  or make a void reachable from the position a remove occupies.
- **Don't** use 700 weight, a monospace face, or a font the repository does
  not have.
- **Don't** repeat the group's meaning as a badge on each line.
- **Don't** render a decimal, a currency symbol per figure, or a
  non-tabular numeral anywhere money appears.
- **Don't** read the frontmatter of the comparison document
  (`design/visual-directions/DESIGN.md`) as authority; it is superseded here.

## Open — not present in the Frost artifacts

Three different claims, kept apart because they are different: **absent**
(no Frost artifact contains it), **inherited** (it renders in a Frost screen
only through rules written for the greyscale wireframe), and **unreviewed**
(it exists but the finish review did not cover it). Each is a question for
the owner or the lead, not a gap for an implementer to fill. **Accounting for
DESIGN-005:** this list held eleven items on 2026-09-14 and holds nine. The
two removed were the pressed/active touch state and the field invalid state.
The third gap DESIGN-005 closed — the 10px round-heading tag — was never an
item here; it was recorded as the one exception under the Supplement Rule,
and is closed there. All three are now *designed and unreviewed*, a fourth
claim beside absent, inherited and unreviewed, and are marked as such
wherever they appear.

1. **Dark palette.** The MVP ships light only; the dark palette is deferred.
   No dark value exists and none is proposed here.
2. **Form controls — mixed coverage (updated by DESIGN-012, awaiting review).**
   Native text, secret, select and radio controls now have shared Frost fixtures
   in `frost/back-office/patterns.html`, including focus, invalid, read-only and
   disabled states. DESIGN-025 adds two switches in BO-08 and a disclosure
   pill for availability in BO-03. Category creation uses the non-modal
   panel and its shared 40px field. The checkbox pattern remains open.
3. **Success and informational colour.** There is no success green and no
   neutral informational hue. Confirmations use the Grouping fill. If a
   confirmed close or a successful reprint needs its own colour, none is
   sourced.
4. **Icons.** BO-03 adds an ellipsis for the named Actions disclosure and
   chevrons for availability and variants to the original arrow, back,
   close and alert marks.
5. **Screens outside the original six — mixed coverage.** Floor plan now
   has a Frost artifact at `frost/pos/floor.html`. DESIGN-009 adds
   `frost/pos/closed-orders.html` and `frost/pos/closed-order.html`, including
   touch filters and refund allocation; these additions await design review
   and do not establish production implementation or acceptance. **Updated by
   DESIGN-012, awaiting review:** the shared back-office frame, alerts and M-6
   now have Frost artifacts in `frost/back-office/shell.html` and `patterns.html`.
   For later screen-specific coverage, including the DESIGN-026 dashboard,
   see the screen inventory. Shared coverage alone does not complete a screen. The
   sheets and modals *inside* the six screens — item configuration, line
   editor in both forms including the quick-sale form
   (`frost/pos/order.html`, state `quick-line`), discount picker and
   free-form entry, void line, void order, manager approval, re-auth,
   cancel, lease lost, takeover — are rendered in Frost and were among the
   146 fixture states the finish review's verification covered.
6. **Loading and skeleton treatment — inherited.** `.skel` and
   `.loadinglabel` render in the Frost order and lock screens through the
   structure sheet's rules and the variable remap (skeleton bars in
   the Grouping fill, label in muted). Nothing in `visual.css` addresses them;
   they were not restyled and not called out in review.
7. **Printed output — absent, and load-bearing.** Kitchen tickets,
   cancellation tickets and receipts are paper. Nothing in Frost designs
   them. `B-16` requires a cancellation ticket to be unmistakable from a new
   work ticket, and that is a property of the printed artifact, so this
   system cannot claim `B-16` is met. Printed output must be designed and
   reviewed before Phase 3 prints anything.
8. **Inline text links as touch targets.** Retained from the wireframe,
   explicitly not certified. Device testing decides them.
9. **Assistive-technology, dim-floor and real-device checks.** The finish
   review certified screenshots and two browser hover checks, nothing
   physical. The contrast table above is arithmetic on the token values,
   not a measurement on hardware. The three DESIGN-005 states were checked
   the same way — rendered in Chrome at actual size and measured — and not
   on a touch device; whether a 2px ring is enough under a real finger on
   a real floor is a device-test question.

## Shared back-office patterns — DESIGN-012 (designed, awaiting review)

The desktop operating surface now has a shared stylesheet,
`design/visual-directions/frost/back-office/office.css`, and a fixture runtime,
`office.js`. The runtime owns navigation destinations, current business-day
context, manager/logout placement, incident identity and dialog focus handling.
The shell and patterns artifacts consume these directly. The existing menu and
report also import the stylesheet and runtime; their content remains for slices
D and H. These shared patterns await review and do not complete those screen slices.

At the 1440-wide desktop target, the frame fills the viewport without fixing a
900px product height. The 220px navigation rail and 64px top bar remain in place;
only `.bocontent` scrolls, with 24px padding and 14px body. The navigation may
scroll independently when the viewport is shorter than its entries. A kitchen
banner sits between the top bar and content, never inside the scrolling pane.
The current day is labelled by its opening WIB date: “Business day · Tue 6 Oct”.
It carries no opening or closing time. A stored report’s historical content is
separate from this current-day indicator.

Desktop kitchen emergencies reuse the solid red field, white text, 18px title
and 80px minimum banner. Their action is 36px high; the receipt chip’s action is
28px high, amber on pale amber. These are the existing office action tokens,
not the POS recovery dimensions. The banner identifies one failed ticket for
Table 1, round 2, sent at 19:58; the chip identifies one failed receipt for
Table 1 at 20:14. Neither clears an incident. Both open BO-13. The `alerts`
query parameter carries the fixture identity between Frost pages; the remaining
prototype destinations have not adopted the new frame and await their slices.

M-6 is a native modal dialog, 640px wide, with the idled manager’s username
read-only and one field labelled Password (ADR-009). It cannot be dismissed with
Escape or a click outside: `closedby="none"`, Escape keydown prevention and a
close-event guard retain the dialog while re-authentication is required.
Tab and Shift+Tab remain inside; the underlying form
is inert through the native modal top layer. Values, selected options, radio
choice, validation, focused field and text selection remain in the same DOM
form. Success restores them without submitting. A different manager cannot
resume the draft. Explicit logout requires discard confirmation, with keeping
the draft as the initial focus. The default form uses “Incorrect password.
Try again.” The owner's 2026-10-06 refinement also grants a visible, keyboard
reachable “Sign in as a different manager” choice inside M-6, including during
the idled account's cooldown. It first acknowledges that the current manager's
unsaved changes will not be available to the manager signing in; initial focus
stays with the current manager. Continuing opens editable Username and Password
inside M-6 (`reauth-other`), with BO-01's ordinary sign-in failure and cooldown
copy. Username starts empty each time this choice opens the form; Back clears
both username and secret. Failures count on the submitted account. Back returns
to the fixed idled username without changing its draft or remaining wait. Log out remains a
separate path. Neither the acknowledgement nor the separate working area
promises that the old draft is destroyed or recoverable: both that retention
question and restoration after absolute expiry are with the owner.
M-6 and BO-01 share one per-account password cooldown under FR-A5b and ADR-009 §4,
independent of the POS PIN classes. Continue is disabled during the wait and
Log out and the other-manager choice remain available. Both the modal and
logout confirmation show the remaining duration from `retryAfterSeconds`,
omitting zero minute/second parts and removing the cooldown at zero. Only logout
from the fixed-username form appends the idled account's wait, explaining that
logging out does not end that cooldown and other managers can still sign in.
Logout from the other-manager form uses the plain discard confirmation with
no cooldown sentence, even if either account has a wait.
Timeout captures the actual active element and text selection, including focus
outside the draft, and success restores them. These are local demonstrations,
not implemented authentication or persisted server throttling; the artifact's
five-failure transition and five-minute timer are sample responses only, not
client rules. Production clients neither count failures nor invent a duration.

**DESIGN-015 copy update (awaiting review).** The exact code-to-state mappings
for POS-01, BO-01, M-1 and M-6 are in
[SCREEN-INVENTORY.md](design/SCREEN-INVENTORY.md). They supersede older copy in
historical drawings, including the rejected Paper direction. The POS requires
six digits before confirmation; a short entry never reaches the server. It
shows no credential permission distinction or failure count. M-1's
`approval-denied` remains only as a review alias of the generic approval failure.
Session-loss copy claims only that the session ended. Both clients use the
shared unavailable and unexpected-failure sentences. For an `UNAUTHENTICATED`
response at M-6, including absolute expiry, close the modal and show BO-01's
session-ended notice; the draft stays local, isolated and is never resent.
`FORBIDDEN` removes the protected office work and shows BO-01's manager-access
notice. No other manager receives the old draft. Whether its original manager can
restore it after a new sign-in is unresolved; BO-01’s retained-draft sentence
is deferred and is not placed in Phase 0.

BO-01's Frost composition remains provisional: PHASE0-011d places the inventory's
copy table using these native fields, stacked form pattern, primary button and
amber notice. No new value or token is introduced. **The Phase 0 empty rail and
empty content pane are accepted.** Keep the 220px rail and 64px top bar; show
“Back office”, the real manager name and Log out, with no navigation, business
day or incident UI until the corresponding destinations and routes exist.
The empty pane is not a no-data result and needs no resting message. A failed
Log out stays in the frame and places its notice first in the content pane,
with “Sign-out has not been confirmed.” and a Try again action that repeats
logout. Initial session-lookup failures use the sign-in shell with disabled
credential controls and a Try again that repeats lookup. POS Release always
returns to POS-01 without a notice, whatever the response. Slice B still owns
the full BO-01 and BO-02 compositions; I-2 is unchanged.

When a kitchen failure arrives during M-6, a solid red emergency section lives
inside the modal, above its scrolling body and therefore above the scrim. It
repeats the same incident identity. Its action queues opening print incidents
after the same manager resumes; it does not bypass authentication. Navigation
away from the unsaved fixture then asks whether to keep or discard the draft.
The logout confirmation keeps the emergency visible as well. This makes the
emergency unmistakable without making the background reachable.

Native text and secret inputs and selects use the 40px small field. Labels sit
in a one-third column, values in two-thirds; each invalid field names its error
with `aria-describedby` and an existing amber border/message. Radio groups use
native inputs and a labelled fieldset. Text read-only states use `readonly`;
select/radio read-only fixtures retain focus and their value while suppressing
mouse and keyboard changes, because HTML has no native readonly attribute for
those controls. Their explanation is visible. Disabled controls use native
`disabled`, neutral disabled colors and a dashed border. A production component
must preserve those semantics rather than silently submitting a changed choice.

Dialogs use the existing 640px width, scrim, border, radius and office type.
Their maximum height is `calc(100dvh - 2 * var(--frost-space-6))`; their bodies
scroll, while headings and actions stay visible. An overflowing body is a focusable
region labelled by the dialog title, reachable in the focus loop and scrollable
with Page Down. Ordinary dialogs close on
Escape and return focus to the opener. Destructive confirmations name their
subject, start focus on the keep action and use a 36px final destructive action.
They contain no POS approval control.

The shared reading states retain the collection context while withholding
unread counts and rows; empty means zero samples and offers creation, and a
failed read offers Try again. Command results distinguish pending, saved,
definitely refused with edits kept, and outcome unknown. **Updated by DESIGN-017,
awaiting review:** the command's unknown outcome remains unknown after a list
reread; the client never infers success from a matching row. The draft and form
stay open, with Save and Cancel available after pending ends, and no “send again”
control. The earlier neutral `patterns.html` sample's “Check saved sample” and
`reconciled` state remain historical demonstrations, not the configuration-form
contract. C2 and the BO-05 rules below govern every configuration form. Results
use Grouping and neutral surfaces. General failures use the shared amber
notice. No page state makes the kitchen action, receipt chip or Log out
inert. While a modal decision is open, the emergency is repeated inside it and
its action is deferred until the decision is made; no other state may defer it.
Pending/unknown navigation opens a leave decision explaining that the save
may or may not have succeeded and leaving never resends it. Stay retains the
request/result context; Leave without resending follows the chosen destination
in the historical DESIGN-012 sample. Configuration forms use **Discard**, with
the no-resend departure body specified in DESIGN-017 below. Navigation with
unsaved edits otherwise offers stay or explicit discard.

The sample table uses native table headers, sticky at the scroll owner's visible
edge by offsetting the existing content padding with its negative token value.
Rows cannot show through a gap above the header. It retains the existing
cell/header padding. A wrapping subject column
absorbs long names; time, whole-rupiah figures and named row actions remain
legible. Paging changes both rows and the displayed range. No menu-specific
column recipe or report figure recipe is established by this table.

### Configuration forms — DESIGN-017 / consult C2 (awaiting review)

The following are **binding behaviour for every configuration form**, from C2
§2, §6 and §7. BO-05's wording and layout choices follow separately; they do not
turn a fixture into a new server contract.

**Part B — working-area dialogs and identity.** A modal dialog inside the working
area is open only while the frame is shown. When the session leaves `signed-in`
or `idle` for BO-01, close it with `close()`, keep its mounted state, and do not
treat that close event as Cancel. When the same manager signs in again, reopen
it with `showModal()` before restoring focus. Under M-6 it stays open behind
M-6, visible and inert. A different manager's sign-in destroys it with the
working-area key. A different manager's working area starts with no pending
command; the previous manager's command is never announced or focused in it.
A non-modal form is hidden at BO-01 and shown again only for
the same manager; its label receives focus with the unsaved value. This also
applies to BO-05's modal departure decision. Never hide a live modal behind
BO-01's fields. These C2 and owner rulings supersede the earlier unresolved
retention wording in this supplement: the same manager recovers the draft
through M-6 or BO-01; a different manager destroys it. Reload destroys it.

**Validation and refusal.** Validate before sending, after the form's permitted
normalisation. Place the designed error directly below its field, mark
`aria-invalid`, associate it through `aria-describedby`, and focus the first
invalid field. Clear a field's obsolete error and reference when edited. Do not
copy server or schema messages, issue keys or submitted values into error copy.
A `DUPLICATE` is a definite refusal on the label, with the draft kept and a list
reread so the holder is visible. Focus the label. `NOT_FOUND` and server
`VALIDATION_FAILED` use BO-05’s definite general failure, keeping the draft;
`NOT_FOUND` also rereads. A local transport validation disagreement also uses
the general failure. Read failure offers Try again to repeat only the read.

**Command results.** Permit one command at a time. During pending, Save is
inert and fields are disabled so the submitted draft cannot change under it;
Cancel and global departures remain available through the leave decision.
Move focus to the form's focusable Saving status during pending. New table and
all record actions are inert while any command is pending; after an unknown
outcome they are live again. Opening another record then goes through the draft's
departure decision. An inert Edit opener may receive programmatic focus after
Discard, but cannot start another command until the pending one settles.
While a discarded save is still outstanding, the page status reads “Waiting for
an earlier save to finish. Nothing will be sent again.” It clears silently when
the answer settles.
An authoritative success inserts or replaces only the returned record, closes
the form, announces the named result and focuses that row's Edit control (New
table if that opener no longer exists). Success does not trigger a list reread.
A fault or unavailable command means outcome unknown: keep the form and draft,
reread once, then describe the uncertainty beside the draft. A reread failure
must say that the list could not be refreshed; never claim it is current. Try
again on that failed list repeats the read only. A later successful reread still
does not establish the command's outcome. Save becomes available when pending
ends, as does Cancel. There is no automatic resend or separate resend action.
After a definite failure or an unknown outcome, focus the label. Clear the page
result and its Phase 2 annotation when a form opens or another command is sent,
so an earlier success cannot accompany a later uncertainty. M-6 or BO-01 recovery
never resubmits or discards an in-flight command. Hold an answer behind an active
session gate and present it under C2's result table after the same manager resumes;
`SESSION_IDLE` is a definite refusal with the draft kept, never an unknown outcome.
A known answer received before the gate clears is not a reason to send again.

**Status commands.** Deactivate and Reactivate open no form or panel and have no
Save or resend control. Pending disables the row action and places focus on the
page status: “Deactivating {label}…” or “Reactivating {label}…”. On an unknown
outcome, reread once and show “{label}: the outcome could not be confirmed. The
list has been refreshed. Nothing was sent again.” If that read fails, replace
“The list has been refreshed.” with “The list could not be refreshed.” The row's
ordinary action reflects the reread record and is the only explicit command path.
There is no unsaved draft to discard for a status command, so navigation stays
live without a draft decision. A definite status-command failure says “Something
went wrong. {label} was not changed. Use its row action to try again.” When a
status command is refused by a session refusal, after the same manager resumes
the page status reads “{label} was not changed. Use its row action to try
again.” Success
uses the named page result and returns focus to the affected row's Edit.

**Departure.** Dirty means the current draft differs from its opening value
(empty for create). Cancel, Escape, another record, a rail entry, browser Back
or Forward and incident navigation require Stay or Discard when dirty. Log out
from the top bar or M-6 instead reuses the built logout confirmation verbatim:
“Log out and discard your changes?” / “The unsaved changes to this draft will
be lost. Anyone signing in next starts a separate session.” Its actions are
“Keep this draft” and “Discard changes and log out”. For pending/unknown only,
append “The save may or may not have succeeded. Leaving does not send it again.”
as separate request context; the built body and actions remain unchanged. A pending or unknown command requires that decision even if the draft
is otherwise unchanged. Stay retains the draft and request/result context;
Discard drops the local draft and follows the selected destination. Neither
cancels an already-sent server command nor submits another command. The pending
and unknown wording says the save may or may not have succeeded and “Leaving
does not send it again.” Default focus is Stay; Escape means Stay. No
`beforeunload` prompt. A modal decision repeats the kitchen emergency while
its action is deferred under N2. The table form itself does not defer it or
Log out. A settled response arriving while the decision is open must not
silently choose Discard or navigate; keep the decision until acknowledged.
After Discard, even a late authoritative answer still inserts or replaces its
record in the list, silently: it does not reopen the form, move focus or announce.
Discard closes the form once and returns focus to its opener, just as clean Cancel
does. Dropping a draft never drops an already-sent command's answer.

**BO-05 choices and copy.** `frost/back-office/tables.html` is the first concrete
consumer, with exact copy and accessible names in DESIGN-017's Handoff. Its
form is a non-modal, named dialog panel beside the list, with native 40px fields
and shared 36px Save/Cancel actions. It uses a 3:2 fractional split within the
existing content width. The panel's form scrolls if needed, and the list header
sticks at the content edge. This preserves F1: the rail, Log out and incident
actions remain reachable while editing. Only the departure decision is modal;
no extension of N2 to a routine form is needed. Focus goes to Table label on
open, validation, duplicate refusal and same-manager resumption; after save it
goes to the affected row's Edit, and after Cancel or Discard to the opener. Staying
in a departure decision returns focus to the label. A restored departure
decision instead focuses Stay until the manager resolves it.

BO-05 lists active then inactive tables in one table, labels in natural,
case-insensitive order within each status, stable id order for ties. Counts
are computed from all rows. Label, Status and Actions are the only columns;
show the recommended seats beside the label and keep area, order and
timestamp fields absent. Require 1 to 20 whole seats, blank at creation.
Repeat the count as plain text after each POS-02 label, aligned to its
baseline on the right when space permits. Wrap the count as a unit.
The tile remains the only target. Empty is a first-run state,
not seeded configuration. The configuration rail is shared with Menu and Settings.
BO-05 suppresses the business-day indicator, which arrives in Phase 5. A duplicate
holder has the visible text “Label in use” in its label cell, available to assistive
technology; it is not underlined or presented as a link.

The label remains 1–32 UTF-16 units after trimming and rejects Unicode control
characters. Validation runs on Save, with no maxlength truncation; pasted
control characters that survive native input sanitisation are rejected. Active
labels are unique without regard to case; inactive labels may repeat. Reactivation
refusal opens that inactive table's editable label and explains “Rename this
inactive table, save, then reactivate it.” Save only renames; the manager then
presses the row's Reactivate. Deactivate and Reactivate have no confirmation:
both are reversible, and Phase 2's server refuses an OPEN order. The page-level
status-command pattern above applies. The OPEN-order refusal names the
table and order, and is marked Phase 2 in the gallery and artifact.

BO-05's definite form-failure body is “Nothing was saved. Your draft is kept.
Press Save to try again.” There is no dismiss-only Try again button. The title
remains “Something went wrong”; the shared inventory failure row is unchanged.
M-6's existing titles, bodies and controls are copied verbatim from DESIGN-015 /
`apps/back-office/src/copy.ts` and DESIGN-012's shell. The different-manager
acknowledgement and sign-in form retain their distinct reviewed headings.

No new token is introduced. The fixture's row state, ids and response selector
exist for review only; S1b must use C2's authoritative records and responses.

### Configuration forms — DESIGN-018 additions (awaiting review)

DESIGN-018 (BO-08 Settings and payment methods) adds the rules below for every
later configuration form. Each is marked **behaviour** (binding on every form
that meets the case) or **BO-08 copy and layout** (BO-08's own words and
composition, which a later screen replaces with its own). No rule above is
changed; each addition applies them to a case they did not yet meet.

**The stale-draft refusal — behaviour.** A command built on a version that is no
longer current (`SETTINGS_CHANGED` now, `CATALOG_CHANGED` on BO-04 and BO-07)
is a definite refusal: nothing was written. Keep the form open and the draft
as typed, read the current record once, and show beside each field the current
value wherever it differs from the draft; when nothing differs, say that the
current record has the same values. Name the version that is now current and,
when the read carries them, who saved it and when. Then the manager decides,
between exactly two explicit choices, and Save stays disabled, with a visible
reason, until one is made:

- *keep the draft*: the form now builds on the version just read. Nothing is
  sent; Save is the next explicit step, and it carries the new version;
- *take the current values*: the fields are replaced by the values just read,
  the form is clean against them, and nothing is sent.

Nothing is resent, merged field by field or chosen for the manager. Focus moves
to the refusal notice on arrival, to Save after *keep*, and to the first field
after *take*. Any confirmation the form requires (below) compares the draft
with the version it now builds on, so a draft that undoes another manager's
change shows that change being undone. **The version a draft builds on changes
only three ways:** an authoritative success (the version it names), an
"unchanged" answer (the version it names), or the manager's choice here. A
reread alone never moves it, because a draft silently rebased onto a reread
would overwrite whatever that reread contains, which is the last-write-wins
ADR-012 rule 3 forbids. This is the expected state after M-6, when a manager
returns to a draft opened half an hour earlier (ADR-012 *Consequences*); it is
drawn the same way there, and the copy holds when the manager who saved the
newer version is the same person in another tab. The facts line always names
the version most recently read or answered, the one in force, never the version
the draft builds on. In the stale and unknown-with-newer-version states it names
the newer version, as the notice does.

**An unknown outcome on a versioned form — behaviour.** The rule above for an
unknown outcome holds: keep the draft, reread once, never resend, never infer
success. When the reread shows the same version the draft builds on, show the
plain uncertainty. When it shows a newer version, show the uncertainty together
with the stale-draft comparison and its two choices, and say that the newer
version may be this save; never say that it is. When the reread fails, withhold
the version facts (nothing may claim to be current) and offer Try again, which
repeats the read only.

**"Unchanged" — behaviour.** A versioned form offers Save even when the draft
equals the record it was opened from: the save still proves the draft is not
stale, and the server's no-op answer (ADR-012 rule 4) closes the form with a
result that names the version still in force. No version is claimed to have
been written.

**The version-change confirmation — behaviour.** Before a save that changes a
rate or its switch, a modal decision names each changed rate or switch,
from and to, and states exactly which orders the change reaches: only
those opened afterwards; open orders keep theirs; closed orders and day reports
never change (FR-B1, B-8, B-9). It is not shown at the first run (there is no
earlier rate) or for a save that changes only business details: those reach
only later orders too (ADR-012 rule 4), and the form's standing context sentence
says so, but a wrong phone number moves no money, and a confirmation spent on it
teaches the manager to click through the one that does (PRODUCT principle 3).
Initial focus is the keep action; Escape means keep; keeping returns focus to
the first changed rate or switch. It is a working-area modal: closed with its state kept
at BO-01 and reopened for the same manager before focus is restored; under M-6
it stays open, visible and inert. While it is open it repeats the kitchen
emergency and defers its action (N2), with its own sentence. BO-07's percentage
preset needs no such confirmation: a preset changes no rate an order has
captured.

**The rate field — behaviour; BO-07's percentage preset reuses it.** The manager
types a percent. Before checking: trim; remove one trailing `%` and trim again.
Accepted: digits, with at most one decimal separator, either `,` or `.`, and at
least one digit in all; leading zeros (`05`), a leading separator (`,5`), a
trailing separator (`10.`) and trailing zeros (`10,50`) are accepted. At most
four digits after the separator, counted as typed (`10,50000` is refused);
four places of a percent are exactly one part per million. The client converts
exactly: `,` becomes `.`, leading zeros of the whole part are dropped (one zero
kept), an empty whole part becomes `0`, an empty fraction is dropped, and the
result goes to `rateFromPercent`, whose parts per million are then checked to
be at most 1,000,000. No float is used, and the server never parses a percent.
Refusals, checked in this order, each placed on the field before anything is
sent: empty; a negative number (a leading `-`); anything else that is not such
a number (letters, a second separator, a sign `+`, an exponent, grouping
spaces, a Unicode minus); more than four decimal places; more than 100. A
stored rate is shown with the decimal comma, without trailing zeros and with
`%` after it in the read view (`11%`, `10,5%`, `0,0001%`); the field is filled
with the same text without `%`, which sits beside the field. The comma matches
the money convention, where `.` groups thousands (`155.925`): a rate written
`10.000` beside an amount would read as ten thousand.

**A read-only installation fact — behaviour.** A value the installation fixes
(currency and minor-unit precision) is plain text in a term-and-value row, in
the read view, in the form and at the first run alike. It is never an input,
a disabled or read-only control, a lock symbol or a warning, and it has no
Change action. It comes from the read, like any other value: it is withheld
while the read is loading or failed.

**Two forms on one screen — behaviour.** One form is open at a time on a
screen, and one command is in flight at a time on a screen. Every opener on the
screen (each Change, New, Edit, Deactivate and Reactivate) goes through the
departure decision of the form that is open when that form is dirty or its
save pending or unknown, and simply closes a clean one. While any command on
the screen is pending, a discarded save still outstanding included, every
opener on the screen is inert and the waiting sentence appears in the status of
the part that sent it; after an unknown outcome they are live again. The
departure decision therefore never holds two drafts, and its copy is unchanged.
Log out, the rail and incident actions stay live, as for any non-modal form
(F1). In code, the screen registers one work guard whose status is the open
form's.

**A success while the list read stands failed — behaviour, revising S1b's F4
composition.** Draw the rows the client knows with the answered record applied,
announce the named result and focus that row's Edit, keep New live and withhold
the counts, as S1b's F4 ruling did. Replace the read-failure alert above those
rows: "could not be loaded" is untrue of a list that is drawn. Its title and
body say instead that the list may be out of date, that the rows are the ones
this page knows including the latest change, and that Try again reads the full
list; Try again still repeats the read only. BO-05 should adopt the same alert
(its wording in DESIGN-018's Handoff) in a later change.

**BO-08 copy and layout.** `frost/back-office/settings.html` is the consumer;
its exact copy, accessible names and focus targets are in DESIGN-018's
Handoff. DESIGN-025 adds Idle limits between the two original sections. *Rates and receipt details* is a read view
in two columns: Money (currency and decimal places, with "Fixed for this
installation.") and Rates on the left, Receipt details on the right ("These
details are printed on receipts."). Each group is a bordered white group with
the data-table header's tinted band as its label, and each editable row has its
own small Change action, which opens the whole set in one non-modal form in
place with focus in that row's field. The form is one bordered panel, with the
same two columns as plain labelled regions (never boxes within the panel), the
shared 40px fields, a rate field with `%` beside it, a three-row address
textarea, and Save and Cancel in the shared footer. *Payment methods* follows
below with BO-05's list and non-modal panel (it reuses `tables.css`): cash and
card first, labelled "Always offered" and without actions, then custom methods,
active before inactive, names in natural order. The configuration rail is shared with Menu and Tables. The business-day
indicator is suppressed, as on BO-05. No new token is introduced.

**BO-08 additions (DESIGN-025).** Show the On or Off state beside each rate.
In the editor use a 40px switch with an explicit label and checked state.
Off retains the editable rate. The confirmation compares switches and
rates together against the draft’s base. Idle limits use an independent
Save in the shared settings form layout. They govern later sign-ins.
The proposed conflict check compares the original pair with the current
limits. Reuse the inline current values and the two settings choices for
a conflict. On a failed reread withhold both facts even after Discard.
Try again repeats only the read.
Keep the shared one-command, draft, departure and identity rules across
all three sections.

### One new designed token

`--frost-office-form-columns: minmax(0, 1fr) minmax(0, 2fr)` is registered with
`source: null` and a DESIGN-012 `designed` record, awaiting review. It is used
by `.office-fieldrow` in shell and patterns; dialogs stack labels above fields.
The registry now has 175 entries: 170 sourced and five designed. No color,
weight, fixed viewport height, custom radio mark, skeleton recipe, login width,
large-empty padding or incident-action size token is added. All other values
compose the existing registry.

### Desktop sign-in width — DESIGN-016 (designed, awaiting review)

`--frost-office-login-width: 420px` is registered with `source: null` and a
DESIGN-016 designed record. `entry.css` uses it for the BO-01 form column,
including its stacked 40px fields and full-width amber notices. The column
centres within the viewport with 24px outer padding and scrolls at short heights.
It is a desktop width, independent of the POS lock-box token. At DESIGN-016 the registry
had 176 entries, 170 sourced and six designed. No new colour or weight is added.

### Configuration forms — DESIGN-019 additions (awaiting review)

**A reorder without dragging — behaviour.** Reordering is an editable draft of
one complete scope: the active categories, or the active items in one category.
The list has numbered positions and named Move up / Move down buttons. The
first row's Move up and last row's Move down are disabled. A scope with fewer
than two active records has no order to change, so its opener (Reorder
categories, or a category's Reorder items) is disabled. A reorder needs a complete
read: its openers are disabled while the list is loading, failed or partial. After a move, focus
stays on that record's move control, or its other move control when it reaches
the end. Save order sends the entire ordered scope once, carrying the catalog
version read when the draft opened. Cancel, departure, pending, uncertainty and
identity follow the configuration-form rules above. Archived records keep their
stored order and remain outside the active reorder scope. A new record goes last
in its scope. Restore retains its stored order; ties use case-insensitive name,
then stable identity. This is a scope and ordering rule for S4a and S4c, not a
new drag-only interaction.

**Catalog changed during a list edit — behaviour.** A category rename and either
reorder are edits under ADR-012 rule 13. A stale refusal writes nothing, keeps
the draft and rereads the menu once. Show the current category name or complete
current order beside the draft, with the newly read version in the notice.
Keep my changes and Use current menu are explicit decisions; Save / Save order
stays disabled with an explanation until a choice is made. Keeping changes
updates only the draft's base version; taking the current values also replaces
the draft. Neither sends a command. An unknown outcome with a newer version
uses the same comparison but says that version may include this save. A failed
reread withholds the comparison and offers a read-only Try again. Focus is on
the notice, then Save after Keep, or the name / first enabled move control after
Use current. Reordering does not grant a silent merge of a changed scope.
BO-03 keeps the version its list stands at. A full read sets it. A command
answer advances it to the answered version only when that version is exactly the
standing version plus one, or equal to it for an unchanged answer. Otherwise the
list keeps its standing version, so the next edit opened from it is refused
`CATALOG_CHANGED` and rereads. An editor carries the list's standing version at
the moment it opens. (Clarified by the lead's ruling on DESIGN-020's Question 4:
this sentence is about BO-03's inline editors. BO-04, a screen of its own, builds
on its own read of the item and the catalog version when it opens.)

**State commands on the two Menu views (DESIGN-025).** Availability, Archive
and Restore open no form and carry no catalog version. Category creation
also carries no version. Each committed change advances the version.
Archiving a category changes only the category flag. Active items in that
category remain under Active with a hidden reason. An archived item has
read-only availability. Restore into a held name is refused at page level; the ordinary
Rename category or Edit item action is the recovery path. Saving a new name
never implicitly restores a record. Pending, unknown and definite failure focus
the page status; success focuses the affected category’s Rename or item’s Actions. If the
row no longer matches, focus the result instead.
No archive confirmation is added: these actions are reversible, and the named
category control and result explain their scope.
Out of stock and Make available act at once while an editor holds unsaved changes: no
departure decision, and the draft is kept. They change availability only, which
never changes a rename or a reorder scope. Their answer, when it is the list's
standing version plus one, is the page's own write and nothing else, so the open
editor's base advances with the list and the draft does not go stale; when the
answer skips a version, the editor keeps its base and meets `CATALOG_CHANGED` on
Save. Archive and Restore of an item or a category change scopes, so they keep
going through the departure decision, whose body then reads “Your edits have not
been saved. Stay to keep editing, or discard them to continue.” When the draft's
own save is unknown, that body reads “The save may or may not have succeeded. Continuing does not send it again. Stay to keep the draft, or discard it to continue.”
While a save of
the draft is pending, the one-command-per-screen rule holds. Out of stock is inert until
the answer arrives.

**BO-03 copy and composition (DESIGN-025).** Use two grouped buttons with
pressed state under Menu. Items searches a flat list in case-insensitive
natural name order with stable identity for ties. Categories holds every
POS ordering action. Switching views retains any category draft, with
“Categories · Draft” on the return button. Reorder items opens a category’s
active items in the non-modal editor. Stack a stale comparison below the
draft on tablet and phone. The Items toolbar has search, category, status
and availability in two equal columns below 1024 and a single row from 1024.
Match the office field and action sizes. Keep native table headers sticky.
In-row disclosures expand below their subject and wrap actions before any
label clips. Escape returns focus to the opener. Duplicate opens a dirty
BO-04 create. The inventory specifies copy, defaults and validation.

Category names are trimmed before validation, 1–32 UTF-16 units, with no Unicode
Cc control character. Active names are unique case-insensitively; archived names
may repeat and may be renamed. No maxlength silently truncates input. The empty
refusal remains “Enter a name”; editing clears the obsolete error and enables
Create for a fresh validation. Exact copy and focus targets are in DESIGN-019's
Handoff. The partial-list title is “The menu list may be out of date”. The
quick-sale lease refusal is marked Phase 4 and says “Try again when payment is
no longer in progress.” BO-04 links carry item identity; DESIGN-020 consumes
that identity and owns the visible editor and return walk.

### Configuration forms — DESIGN-020 additions (awaiting review)

DESIGN-020 (BO-04 Item editor) adds the rules below for every later
configuration form. Each is marked **behaviour** (binding on every form that
meets the case) or **BO-04 copy and layout** (BO-04's own words and
composition). One rule above gains a lead-ruled exception, for child rows only:
DESIGN-018's “Nothing is resent, merged field by field or chosen for the
manager” (see *The stale-draft refusal over a form with child rows*). Every other
rule above is unchanged; each addition applies them to a case they did not yet
meet.

**The money input — behaviour; BO-07's fixed-amount preset reuses it.** The
manager types whole minor units of the installation currency (whole rupiah
for IDR at precision 0). Before checking, trim surrounding spaces. Accepted:
ASCII digits only (`10000`, leading zeros allowed: `00010`), or digits grouped
with `.` exactly as the display groups them: one to three digits, then groups
of exactly three (`10.000`, `99.999.999`). A field that allows a negative value
(a variant's price change) also accepts one ASCII `+` or `-` directly before the
digits. Refusals, checked in this order, each placed on the field before
anything is sent:

| Order | Input | Refused when |
|---|---|---|
| 1 | Any | empty after trimming |
| 2 | A field that allows no negative value | it starts with `-` |
| 3 | Any | anything else that is not such a number: letters, a space inside, a `,`, a decimal part (`10.00`, `1000.5`), a group that is not three digits (`1.00.000`), a `+` where no sign is allowed, an exponent, a Unicode minus `−`, a space between the sign and the digits, a non-ASCII digit |
| 4 | Any | outside the field's bounds |

The client converts exactly, on strings: remove every `.`, drop a `+`, drop
leading zeros (keeping one `0`), and write `-0` as `0`. The result is the
canonical base-10 integer string that crosses the API (C1 §0); a bound is
checked on that string as an integer (BigInt, or by length and then digit by
digit), never through a float (B-1). The field shows a stored or accepted value
grouped with `.` every three digits from the right, `-` directly before a
negative change, no `+`, no currency symbol (`100.000`, `-10.000`, `0`). A
refused value stays exactly as typed; the form never regroups text it has
refused. The field sits under a read-only installation fact (above) that names
the currency and its decimal places. Bounds are the field's own (BO-04 below;
BO-07's preset sets its own).

**A form with two child lists in one save — behaviour.** A record that owns
child rows of two kinds (an item's variants and modifiers) edits them as two
separate, named lists inside the one form, never as one mixed list. Every child
row is a real editable row with its own labelled fields and inline errors.

- *Add.* Each list has its own Add action. A new row goes last in its list,
  is marked as not saved, and takes focus in its first field.
- *Remove.* Removing a saved row marks it pending removal: the row collapses to
  its name, says it will be removed when the form is saved, and offers Undo,
  which returns it to its place with its draft values and focuses its first
  field. A pending-removal row leaves the list's validation and order. Removing
  a new, unsaved row deletes it at once (nothing was saved, and Add makes it
  again) and focuses the list's Add action. Removal takes effect only on Save;
  the saved row is then set inactive and leaves the form when the save is
  answered. A removed row is never restored; adding the same name again later
  makes a new row. **No confirmation:** before Save, Undo reverses it; after
  Save, what the floor can sell is restored by adding the row again, and
  existing orders keep their own snapshots (B-8). Only the row's identity is
  not restored, which nobody sees (ARCH-002's test).
- *Order.* Rows are numbered by position among the active rows of their list.
  Move up and Move down change the draft only, as DESIGN-019's reorder without
  dragging: the first row's Move up and the last row's Move down are disabled,
  and focus stays on the moved row's control, or its other move control at an
  end. The row Move was pressed on counts as touched (below). The order of each
  list is part of the one save.
- *Names and labels.* A row's fields are labelled by kind and position
  (“Variant 2 name”), and its controls are named the same way (“Remove variant
  2”), so a name never goes stale while the manager types. A pending-removal
  row, which has no position and cannot be edited, is named by its saved name.
- *Validation.* On Save, every field of the record and of every active child
  row is checked; the first invalid field in reading order takes focus (the
  record's fields, then each list top to bottom, name before amount). A name
  that must be unique within its list is checked locally, case-insensitively,
  after trimming, among the list's active rows; the refusal is placed on the
  later row's name. A pending-removal row's name is free for another row in the
  same save. A duplicate refusal belongs to its list, not to one field: any name
  edit, removal or Undo in the list re-runs the duplicate check over the list's
  active rows and clears each duplicate refusal that no longer holds, so the
  conflict can be resolved through either row. This adds no new refusal before
  Save; Save validates afresh.
- *One save.* Save sends one command for everything on the screen. A create
  sends the record with both lists in order and carries no version. An edit
  carries the version the form builds on and an explicit list of what changed
  (C1 §2.3), never a replacement: the record's changed fields; for each list,
  the rows added (in order), the rows edited (by id, only their changed
  fields), the rows removed (by id), and the complete new order of the list's
  active rows whenever it differs from the opening order, which includes any
  add or removal. Dirty means the draft differs from its opening value in any
  field, row or order. Pending disables every field, Add, Remove, Undo and move
  control, as it disables the fields of any form.

**The stale-draft refusal over a form with child rows — behaviour.** DESIGN-018's
stale-draft refusal holds as written, with these additions for the child lists
(lead ruling, DESIGN-020).

- *The comparison* shows the current record's fields, marking each that
  differs from the draft, and each current list in its current order. Every
  row the draft's base had that the current record no longer has is listed as
  removed from the current record.
- *Keep my changes* follows one principle, a **lead-ruled exception to
  DESIGN-018's “nothing is merged” sentence, for child rows only** (DESIGN-020,
  round 2): *a row the draft touched keeps the draft's values, whole; a row the
  draft did not touch follows the current record.* The record's own fields are
  one row, which the draft always touches, so they stay the draft's, whole, as
  DESIGN-018 says. A child row is touched only if the manager added it, edited
  its name or amount, removed it, or pressed Move up or Move down on it; a row
  whose position shifted because another row was added, removed or moved is not
  touched. Nothing is merged field by field inside a row. Each list is rebuilt
  from the current record's list:
  (a) an untouched row takes the current record's values; if it was removed
  meanwhile, it leaves the draft under either choice, and the notice does not
  mention it;
  (b) a touched row removed meanwhile is added back as a new, unsaved row with
  no old identity, sent as an added row by the next Save, and the notice says so
  before the choice, naming the row by its saved name; a touched row that still
  exists keeps all the draft's values (a row the draft edited keeps its name and
  amount even if the current record changed either); a row the draft marked for
  removal stays pending removal if it still exists, and leaves if it was removed
  meanwhile; a new draft row stays new;
  *order:* if the draft moved no row in that list, the list takes the current
  order, with the draft's added rows last in the order they were added; if the
  draft moved any row in it, the list takes the draft's order for the rows it
  holds, with rows the current record added last. A row pending removal keeps its
  place in that order, so Undo returns it in place and is not a reorder. The
  next Save's order is exactly this order;
  (c) the local checks run again over the result, so a row whose name an active
  row of the current record now holds is refused on that field, and Save stays
  held, with focus on that field, until it is fixed.
- *Use current* replaces the fields and both lists with the record just read;
  the form is clean against it.
- (d) Neither choice sends anything. Save, the next explicit step, carries the
  version just read.

**A create refused because its parent was archived — behaviour.** A create
carries no version, but a create into a parent archived meanwhile is refused
`CATALOG_CHANGED` (C1 §2.3). Nothing is written, the draft is kept, and the
parent field is marked with the refusal while still showing the archived parent,
so the draft is unchanged. Save is held, with a visible reason, until an active
parent is chosen; focus goes to the parent field. An edit that moves a record
into a parent archived meanwhile is the ordinary stale-draft refusal, with the
parent field refused after either choice until an active parent is chosen.

**Name lengths count code points.** BO-04's lengths below are counted in Unicode
code points, as zod and PostgreSQL count them. (The UTF-16 wording in the BO-05
and BO-03 rules above is being corrected separately; this addition does not
change those rules.)

**BO-04 copy and layout.** `frost/back-office/item-editor.html` is the consumer;
its exact copy, accessible names, focus targets and rules tables are in
DESIGN-020's Handoff. BO-04 is its own screen in the Phase 1 frame (Menu
current), not a panel on BO-03. One bordered form holds *Item details* (the
read-only currency and decimal places, Item name, Category, Base price), then
*Variants* and *Modifiers* as two sections, each with its Add action, then a
sticky footer with the save hint, Cancel and Save. In the stale state the form
narrows to two thirds and *Current item* sits beside it. The heading is the
item's name with its status as plain facts: “Archived item · ” when archived,
then “Available” or “Out of stock”, then “ · Hidden from the POS · category
archived” when its category is archived (BO-03's wording); or “New item” with
“Not saved yet”. BO-04 omits Out of stock, Make available, Archive and Restore because
they are BO-03's row actions. It reads the item and the catalog version itself
when it opens, and its draft builds on that read (lead ruling, DESIGN-020
Question 4). On return to BO-03 keep the search and all three filters.
Announce the save result and focus the row’s Actions button if it still
matches. Otherwise focus the named result. Item names are
1–64 code points; variant and modifier names 1–32; base price 0 to 99.999.999;
a variant's change −99.999.999 to 99.999.999; a modifier's change 0 to
99.999.999. No new token is introduced.

### Configuration forms — DESIGN-022 additions (awaiting review)

**Switching between value kinds — behaviour.** A form whose record has one of
several value kinds keeps one local typed value per kind while the form stays
open. Switching kind changes the visible value field and focuses it; the first
visit to another kind starts empty. Returning to a kind restores its exact typed
text. It never converts a percentage into money or money into a percentage.
Only the selected kind and its value are validated and sent. Switching clears
obsolete value-field errors; Save validates the newly selected kind afresh.
Dirty compares the name, selected kind and selected value with the opening
record; an unused local value is not part of that record. Cancel on a clean
form, or explicit Discard on a dirty one, drops both local value buffers.
Reopening starts from the saved record. A same-manager session recovery keeps
both buffers. Use current replaces the whole draft and clears the unused buffer;
Keep my changes keeps both and sends nothing, as the stale-draft rule requires.

**BO-07's standing list version — behaviour.** BO-07's list, like BO-03's, keeps
the version its rows stand at and follows DESIGN-019's standing-version rule
(*Catalog changed during a list edit*, `D:1818-1823`): a full read sets it, a
command answer advances it only when the answered version is exactly the
standing version plus one, or equal to it for an unchanged answer, and an
editor opened from the list carries it.

**BO-07 copy and composition.** `frost/back-office/presets.html` uses the shared
list and non-modal panel, with native radio choices for Percentage and Fixed
amount. The list places active presets first and inactive presets second,
preserving the server's creation order within each status. It exposes no
reordering. The column titled Discount shows the value above its kind; the
caption labels fixed amounts as IDR. Counts include every row and are withheld
when the read fails. The name is trimmed, 1–32 Unicode code points, with no
Unicode Cc character. Active names must differ case-insensitively; inactive
names may repeat. Both value fields accept zero without a warning, because it
is in the permitted range. The percentage field uses DESIGN-018 unchanged;
the fixed amount uses DESIGN-020's unsigned money input, bounded 0–99.999.999.
The amount hint explains that the subtotal cap applies when chosen on an order,
so a manager does not mistake that cap for a preset-storage limit. The currency
and precision beside the fixed-amount field are input-format context taken from
the shared-code constants (ADR-012 rule 5), not values of the preset read, so,
unlike BO-08's installation facts (`D:1721-1726`), they are not withheld while
that read is loading or has failed.

BO-07 confirms deactivation because it removes a choice from the POS picker.
The confirmation names the preset, starts on Keep active, and explains that
orders already carrying it keep its name and value. Reactivation has no
confirmation. A refused reactivation opens the inactive preset's editor on its
name, as the payment-method precedent does; saving does not reactivate it.
No preset edit has a rate-change confirmation or approval prompt. The editor
says changes reach only discounts chosen afterwards. The stale title names the
catalog, because an unrelated menu change can cause it; the no-difference case
adds “The current preset has the same values as your draft.” The copy is the
same after M-6. The exact words and focus targets are in DESIGN-022's Handoff.
No token is added or changed.


### DESIGN-021 additions — served POS catalog

Round 2: a served category row uses 72px as its minimum height and grows to show a wrapped name in full, with registered spacing tokens.

These rules apply the existing Frost geometry to the served POS catalog. They
add no screen, navigation path, token, color, type size or weight.

**A held read becoming uncertain.** A non-blocking notice with the
Grouping fill at the bottom of the menu region says “The menu may be out of date. You can keep taking
orders.” It appears after two consecutive failed checks and clears when a check
leaves the client current. It is a polite status, never the emergency banner.
The menu stays usable. In round 2, a fixed 72px band is reserved at the menu’s
bottom edge, including when idle, and its live region always stays in the
accessibility tree. Neither showing nor clearing text changes the grid height
or the positions of tiles at its scroll end. An open sheet does not duplicate
this notice or lose its choices. “Menu availability updated.” stays until the
next changed projection, the out-of-date warning, or leaving POS-03. An unchanged
successful poll retains it, so a two-second poll cannot erase it before it is
read. Each accepted changed projection ends an out-of-date period.

**Names within targets.** A menu tile is at least 150×96. Its name wraps and
ellipsizes after two lines; its price remains complete on its separate bottom
line. The full name is its accessible name (followed by price and availability)
and the sheet heading. Every item, including one with no options, opens M-2
before Add. Long order-line names wrap in full beside the existing quantity,
amount and reserved trailing slot. Two names with the same visible prefix can
look identical on tiles: full M-2 headings distinguish them before Add. Category
and option names wrap without shrinking their type.

**The data-driven sheet.** An item supplies at most two flat lists, labelled
“Variant — choose one” and “Modifiers — choose any”. Empty lists draw nothing.
Nothing is preselected on opening. If variants exist, Add waits for a choice.
The sheet body owns option scrolling. In round 2, its always-present live notice
band and line total sit outside that scroll owner, between body and footer.
A notice can shrink the body without changing its top or scrollTop. The quantity
keys and Add remain in the fixed footer, which always reserves one line for its
disabled reason so clearing that reason cannot move the controls. Options grow vertically for wrapped names and keep a minimum
72px target. The header grows for a full item name; quantity keys retain 88px.
Selected options use the existing ink selection treatment. Figures show the
resolved unit price, floored at zero, and its multiplication by quantity.

An 86 preserves the draft and disables Add; becoming available clears that
notice. The quantity stepper stays visible and usable within the quantity and
money bounds, even while the item is 86’d or no longer on the menu. Only the
commit is blocked; restoration does not require choosing quantity again. An item no longer in the projection preserves its last-known details
and choices, with its own notice and disabled Add. A changed name, price or
option delta updates in place and leaves one change notice until close. A
removed selected option is named and deselected; a removed variant makes Add
wait for another choice. Added or reordered options need no notice and retain
selection by option identity. Polls do not steal focus: a removed focused
option returns focus to its group heading; a removed focused preset returns
focus to the preset heading. Existing controls otherwise retain focus. In round 2, served Add, Update and
quantity keys use aria-disabled with guarded activation, so becoming off never
drops keyboard focus or loses Escape.

**Monetary ceilings.** Add and Update to n use the same ceiling check: line
amount and the order's resulting total, including its discount and service,
must each be at most 99.999.999. Options remain selectable, even if a choice
exceeds a limit at quantity 1; the commit control explains its disabled state.
Plus stops before the next quantity would exceed either limit. Minus remains
available above 1. The visible reason names the limit, never a calculated
excess. These rules are presentation in Phase 1; server enforcement follows.

**Served preset rows.** The picker follows server order, not value or benefit.
It shows zero values, whole-rupiah fixed amounts, and percentages with a decimal
comma and up to four places, without trailing zeros. Fixed amounts are shown
as stored; the subtotal cap belongs to application and the order's totals.
The list scrolls above Cancel. Loading, read failure and no active presets
retain Other amount. Changed rows update and removed rows leave without a
notice. Existing order snapshots retain their own name and value.

### Configuration forms — DESIGN-023 additions (awaiting review)

**Credentials inside a configuration form — behaviour.** Use native,
uncontrolled inputs, read once on submit. New PINs and new passwords have
`type="password"` and `autocomplete="new-password"`; the current password
has `autocomplete="current-password"`. PIN entry additionally has
`inputmode="numeric"`. A new username has `autocomplete="username"`,
`autocapitalize="none"` and spellchecking off. These are the standard hints
for a new or current secret; whether a browser offers to save a PIN or another
person's password after the form is submitted is unverified, and is not claimed
as their effect. No reveal, text echo or value attribute is drawn. A stored username is public account
identity, displayed as text; a fixed username in a session-gate input is set
through its property, never its attribute (ADR-011 rule 25).

Credential fields are emptied after every response, including success and
refusal; on Cancel, Discard and unmount; when the form's classification or
move changes; on entry to a session gate and every change of M-6 mode; and
before the same manager's draft is restored. A local validation failure is
not a response: the uncontrolled input keeps its typed value for correction.
Neither the credential nor an alternate-kind buffer survives a classification
switch. Non-credential name and classification choices stay. This is the
credential-specific case of DESIGN-022's kind switch, not a change to its
ordinary amount buffers. A held answer is presented only after the same
manager resumes; clearing credentials does not discard or resend the command.
No form uses GET: declare `method="post"`, prevent submission and apply
`form-action 'none'` as ADR-011 requires.

**Session-ending warnings — behaviour.** Place the warning with the commit
controls so the manager sees it at the moment of acting. Name the person,
the affected surfaces, and the timing: the person's next action. For an own
change, explicitly say that this back-office session continues. A kitchen
person has no sessions or PIN to end; describe the classification change or
inactive state without inventing either. A reversible credential reset or
role change needs no additional acknowledgement: its named form and warning
already make the effect explicit. Deactivating a person uses a modal
confirmation because it can interrupt floor work. Initial focus is Keep active; Escape
keeps the person active. Reactivation alone needs no confirmation.

**BO-06 copy and composition.** The Staff rail entry opens `users.html`.
The list places active people before inactive people, preserving the read's
creation order (server ties by identity) within each status. No sort or
reorder control is offered. The own row says “You · Signed in” and offers
only Change my password and Change my PIN. A former manager's retained
username is shown with “No back-office access”, so promotion's fixed username
is understandable before opening its form. Kitchen is a classification, not
an authenticating role. The signed-in manager makes an empty list unreachable;
the one-person state shows that manager and Add person.

BO-06 reuses the shared table and 3:2 non-modal panel. Its maximum height is
the measured space from the panel's top to the content pane's bottom, minus
that pane's existing bottom padding. The field body scrolls inside it; heading,
session warning and commit controls remain visible. This is responsive geometry,
not a new fixed size token. The 40px credential
fields are stacked like BO-01, but fill the configuration panel rather than
BO-01's 420px page column. New passwords validate 8–128 Unicode code points;
current passwords are verified as typed, with only the request schema's bound,
1–1024 characters (code points). There is no new-password confirmation field: a reset is
reversible and the warning already states its consequence. A name is trimmed,
1–64 code points and free of control characters; a username is trimmed and
ASCII-lowercased, then checked against `^[a-z0-9][a-z0-9._-]{2,31}$`. A PIN
is exactly six ASCII digits. Passwords are never trimmed. Names and usernames
cannot be corrected after creation. No secret is displayed after saving.

`DUPLICATE` uses the server's field name, focuses that field and names no PIN
holder. `INVALID_CREDENTIALS` sits on Current password; when it carries
`retryAfterSeconds`, that failure started the cooldown and is drawn exactly as
`THROTTLED`, as BO-01 and POS-01 read the same answer. `THROTTLED` sits on
that field with the remaining wait, in the sign-in duration format, disables verification, and focuses a
focusable notice because the field is disabled. `OWN_ACCOUNT`, `USER_CHANGED`
and `NOT_FOUND` are named form-level refusals; USER_CHANGED and NOT_FOUND
reread the list. These forms keep their non-secret choices, disable Save and
offer Return to staff list, through the ordinary departure decision if dirty.
The manager explicitly chooses a current row action; a reread never silently
changes the command's origin classification. A read failure offers only a
read retry. No version comparison or credential fact is inferred from UserView.

A plain Reactivate is the existing immediate status command. Its PIN conflict
opens that inactive person's non-modal form, focuses an empty New PIN and
provides “Reactivate with new PIN”. This is C3's credential-bearing reactivation:
one explicit submission sets the new PIN and reactivates together. It does
not use the rename-then-reactivate path of BO-05 or BO-07. Kitchen reactivation
never opens a PIN field. Unknown reset outcomes never claim sessions ended;
unknown own-password copy explains that a list read cannot establish which
password now verifies, and tells the manager to try the newly chosen password
as Current password first at the next change, then the previous one if refused,
with the existing cooldown consequence stated. Nothing resends automatically.

Exact copy, command-field matrix, focus destinations and state coverage are in
DESIGN-023's Handoff. No token is added or changed. The desired focus after a
different manager signs in is Add person on the new manager's clean Staff
screen; the shared frame's final policy remains the lead's decision.
