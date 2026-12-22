# DESIGN-025 review

**Reviewer:** Claude Opus 5.5. **Work by:** Codex `gpt-6.3-astra` (design025).
**Reviewed at:** `d79b313` on `agent/design-025`, against `development`. **Date:** 2026-12-21.

Paths: `F/` = `docs/design/visual-directions/frost/`, `I` = `docs/design/SCREEN-INVENTORY.md`,
`D` = `docs/DESIGN.md`.

## 1. Verdict: findings

There are nine findings: four medium and five low. No drawing breaks a boundary. Parts A to E are all drawn. The four
medium findings should be settled before a builder task is cut from this design, because a builder would copy each one
as it stands. Findings 1, 3 and 4 are small changes to copy or drawing. Finding 2 mainly needs a question put to the
architect.

I found all nine by reading the code and documents. I could not run a browser (section 3).

## 2. Findings

### Finding 1 (medium): at a 0% service charge, the confirmation contradicts itself

**Where:** `F/back-office/settings.js:151`; `I:1046-1047`.

**What is wrong:** When the service charge is switched off and the previous rate was 0, the drawing appends "At 0% the
total stays the same." to the ordinary sentence. It does not replace that sentence. The dialog then reads: "Turning the
service charge off removes its line and lowers the total of new orders by the charge. At 0% the total stays the same."
The first sentence is false at 0%, and the second contradicts it.

**Authority:** Part C item 1 and acceptance criterion 3 require the confirmation to say plainly what the change does.
AC-36 defines the effect as "lower by that amount", which is nothing at 0%.

**Failing scenario:** This is the state the owner has chosen for this installation: "No service charge for now
(rate 0)" (DECISIONS 2026-10-09). A manager with a stored rate of 0% switches the service charge off and is told that
new orders will cost less. They will not. If the manager also types 5% in the same edit, the dialog lists "from 0% to
5%" and still says "At 0% the total stays the same", with nothing to say which rate it means.

`design025.cjs` tests this confirmation only at a previous rate of 5%, so the green run does not cover the case.

**Proposed fix:** At a previous rate of 0, replace the sentence: "The service charge was 0%, so turning it off does not
change the total of new orders." Make it an alternative row in the inventory table, not an addition, and assert it.

### Finding 2 (medium): two managers can silently overwrite each other's idle limits, and the Handoff does not raise it

**Where:** `F/back-office/settings.js:256-292`; `I:1051-1071`; the Handoff's "Decisions for later work".

**What is wrong:** Taking the idle limits out of the settings version, as the lead proposed, also takes them out of the
stale check that protects the rates. One Save always sends both limits, and nothing in the drawing, the inventory or
the Handoff says what happens if either changed after the form was opened. No "changed while you were editing" state is
drawn. The unknown-outcome state rereads the values and prints them, but offers no comparison and no choice before the
next Save.

**Authority:** ADR-012 rule 3 gives a settings change this protection, and FR-B1 places the idle limits in Settings.
However, ADR-012 rule 1's list of what a version holds predates them, and ARCHITECTURE §17.9 does not name session
settings. The rule is therefore missing rather than plainly broken. Acceptance criterion 7 requires every question
raised and not ruled to be listed. The Handoff asks only whether an idle change should advance the version, not how
conflicts are caught if it does not.

**Failing scenario:** Both limits stand at 10 and 60. Manager A opens the form. Manager B saves the back-office limit
as 30. A changes the POS limit to 5 and saves. The command carries 5 and 60, so B's change is undone and nobody is
told. The audit entry that FR-J3 and AC-37 require would then name A for moving the back-office limit from 30 to 60, a
change A never meant to make.

**Proposed fix:** Add the question to the Handoff for the architect's Phase 2 plan, with a proposed answer: the idle
command carries the values the form was read from, and the server refuses it if either has changed. If that is
accepted, draw one stale state that reuses the settings pattern (current values beside the draft, then Keep my changes
or Use current settings). Sending only the changed limit would narrow the problem but not remove it.

### Finding 3 (medium): after a failed reread, old idle limits are shown as current

**Where:** `F/back-office/settings.js:225-236` and `284-291`; `I:1067`.

**What is wrong:** When a save's outcome is unknown and the reread also fails, the notice correctly says the limits
"could not be read again". Three things are missing:

- `savedLimits` is left as it was and nothing marks it as unconfirmed. Once the form is discarded, the read view prints
  the old values as plain facts.
- There is no Try again control. The rates form directly above has one.
- The case has no review state. `idle-unknown` shows only the successful reread.

**Authority:** `D:1878-1880` says that when the reread fails, the form withholds the version facts ("nothing may claim
to be current") and offers Try again. That paragraph is written for versioned forms, but its reason applies here
equally.

**Failing scenario:** A manager saves a POS limit of 5. The write commits, but the answer and the reread are both lost.
The manager discards the draft, and the section reads "POS 10 minutes". The limit in force is 5, so the manager leaves
with the wrong belief about how long an unattended till stays signed in.

This is the shape the review method asks for: one view serves both the "read" and "could not be read" states, and hides
the one where it is wrong.

**Proposed fix:** Withhold both values after a failed reread, offer Try again (which repeats only the read), and
register the state as `idle-unknown-read-failed` in `settings.html` and the gallery manifest.

### Finding 4 (medium): New item silently picks a category the manager did not choose

**Where:** `F/back-office/menu.js:122-125`; `I:831-832`.

**What is wrong:** New item used to sit in a category's own header, so pressing it was the choice of category. It is now
one button for the whole view. If the category filter names an active category, that category is used. In every other
case the first active category is preselected without a word. That includes the case where the filter names an
*archived* category.

**Authority:** DESIGN-020 Part A has a new item open "in the category it was created from". With no category chosen
there is no such category, and the drawing supplies one. The Handoff states the default but not the
archived-filter case. The same Handoff takes the opposite approach twice: Duplicate from an archived category requires a
choice, and *Seats* starts blank because a guess "can put wrong guidance on every table".

**Failing scenario:** A manager filters to "Seasonal · Archived", presses New item, enters a name and price, and saves.
The item is created in Mains, active and available, and goes on sale at the POS under the wrong category. No screen
said so.

**Proposed fix:** Preselect only when the filter names an active category. Otherwise open with "Choose a category".
BO-04 already draws that option and its refusal, so only the opener and the inventory sentence change. In the fixture,
`item-editor.js:33` and `:36` fall back to `mains` when no category is given, so they must change too.

### Finding 5 (low): most of BO-03's item states were not measured below 1440 pixels

**Where:** `docs/design/checks/design025.cjs`, the `menu` state list; `docs/design/checks/design019.cjs:25`.

**What is wrong:** Acceptance criterion 1 asks for "every item state of Part A item 7, at the five sizes". Through the
gallery and its own list, `design025.cjs` measures these at the five sizes: default, expanded, availability choice, row
menu, empty, no-match, overflow, archived, and the two session gates. It does not measure:

- loading and read failure;
- the partial list (`items-partial`);
- item archived, item restored, and restore refused for a name in use;
- pending, definite failure and unknown outcome of an item command;
- marked out of stock, made available, and the Phase 4 refusal.

`design019.cjs` does visit those states, but only at 1440 and 1920.

**Failing scenario:** The longest messages on the screen, such as the restore refusal and the lease refusal, have no
layout evidence on a phone. I am not claiming they fail. I am saying that the green run does not show they pass.

**Proposed fix:** Add those states to the `menu` list, raise the expected measurement count to match, and have the lead
rerun the script.

### Finding 6 (low): the variant expander's spoken name leaves out its visible label

**Where:** `F/back-office/menu.js:65`.

**What is wrong:** The button shows "3 variants" but is named "Variants for Burger". A screen reader user is not told
the count, and a voice-control user who says "3 variants" does not reach the button.

**Authority:** The lead's ruling F6 in DESIGN-019: "accessible names begin with the visible label". The other new
controls I checked in the item rows contain their visible word.

**Proposed fix:** Name it "3 variants for Burger", and add it to the F6 assertion in `design019.cjs` or to
`design025.cjs`.

### Finding 7 (low): BO-05 shows only one of two field errors

**Where:** `F/back-office/tables.js:133-147`.

**What is wrong:** Save checks the label and returns at the first problem, so *Seats* is not checked until the label is
valid. BO-05 had one field until now, so this could not arise before.

**Failing scenario:** On a new table with both fields empty, Save reports only "Enter a table label." The manager
corrects it, saves again, and only then learns that a seat count is required.

**Authority:** BO-08's settings form and the new idle-limits form both report every invalid field at once and focus the
first. `D:2157-2159` states the same behaviour, although it is written for forms with child lists.

**Proposed fix:** Validate both fields, show both messages and focus the first invalid one. Add a state with both
fields empty.

### Finding 8 (low): turning the service charge on does not say that bills go up

**Where:** `F/back-office/settings.js:149`; `I:1048`.

**What is wrong:** Turning the charge off explains its effect on the total. Turning it on says only "Service charge will
use the stored rate on new orders." This is the direction in which customers pay more, and `D:1888-1896` justifies this
confirmation by the money that later orders will charge. The task fixed wording only for switching off, so this is a
gap in the design, not a missed instruction.

**Proposed fix:** "Turning the service charge on adds it to new orders and raises their total by the charge." For tax:
"Turning tax on shows the tax line on new orders. Prices include tax, so they do not go up." Neither suggests a legal
position. At a rate of 0, the service sentence needs the same exception as finding 1.

### Finding 9 (low): two loose ends in the documents

- **Filters after a visit to BO-04.** The drawing resets the search and filters when the manager returns from Edit, and
  `I` does not say whether the product should. A manager correcting several items under one search would have to repeat
  it each time. One sentence in `I` would settle it. I suggest keeping the filters, and focusing the named result when
  the row no longer matches, as `I:756-757` already does for row actions.
- **A stale fixture note.** `F/back-office/settings.html:115` still says "The Phase 1 rail shows Tables and Settings
  only", although the rail on that page also lists Menu. The same sentence was removed from `tables.html`.

## 3. What I ran and what I did not

**Observed:**

- `npm run verify` at `d79b313`: exit code 0. Typecheck passed, and 180 test files and 6,295 tests passed. This matches
  the designer's count. These tests do not exercise the drawings.
- The tree did not move. `git diff --stat` was empty before the end of that run, and `git status --short` was empty
  after it.
- The branch changes nothing under `apps/`, `packages/`, `db/`, `e2e/` or `docs/design/tokens/`, and none of the four
  product documents.

**Not run:**

- **No browser.** I tried one inline script in headless Chrome, to confirm the findings and measure the states in
  finding 5. The unattended session refused it for want of approval, and I did not look for a way round that. I have
  seen no screenshots. Findings 1 to 4 and 6 to 9 come from reading the code and documents, not from watching the
  screens. Finding 5 comes from reading the check scripts.
- **No design check script.** For `design012.cjs` to `design025.cjs` I rely on the lead's quoted runs.
- **No mutation run**, in memory or otherwise.

## 4. Cleared

- **Boundaries.** Currency and precision stay fixed text (FR-B1). The tax wording never suggests that tax is added to a
  price (B-4). Changes are stated as reaching later orders only (B-8, B-9). Nothing is seeded as configuration, and both
  rates start blank (B-24). Password fields start empty in the fixtures I read (B-12).
- **Items view (Part A).** The flat table, name order with a stated reason, three filters plus search, no-match kept
  separate from the empty menu, read-only variants with no availability of their own (FR-C5), and a row menu with only
  the three granted actions. The FE-038 sentences match `I`. An active item in an archived category shows why it is
  hidden, and the status help says where to find it.
- **Duplicate.** It opens an unsaved create and carries no source identity into the command. The name is shortened by
  code point to fit 64, active names are avoided across categories, and the screen says the copy starts available.
- **Categories view (Part B).** Category management and all ordering are here. Only the filter, the column and the route
  from the empty state remain in Items. The `CATALOG_CHANGED` choices survive, and a draft survives a switch of view.
- **BO-08 (Part C).** All four switch combinations are drawn, and a rate stays visible and editable while its switch is
  off. The switches save in the settings version and appear in the stale comparison. The idle bounds, the three
  refusals and the saved wording match AC-37, including the manager's own session. Nothing implies a legal position on
  the service charge.
- **Seats (Part D).** The field is blank and required, the range is 1 to 20, and the help line matches FR-B2. All 59
  tables across the four floor grids carry the mark and a spoken count after the label, in the same style whether free
  or open. The `dayclosed` behaviour was left alone, as instructed.
- **Changed assertions.** I compared every changed line in `design017.cjs`, `design019.cjs`, `design020.cjs` and
  `design024.cjs` with the Handoff. I found none loosened. The one dropped case, marking the archived Winter Stew out of
  stock, is superseded by Part A item 3 and replaced by a read-only check.
- **Documents.** "No seats" and "the current drawing predates them" are gone from `I`. `S` carries the new subtree. The
  tokens I looked up from the new CSS are all registered.
