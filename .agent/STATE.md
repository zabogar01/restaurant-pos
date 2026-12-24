# State

A rewritable snapshot of where the project stands, owned by the lead. It is rewritten at
each material change and never appended to; the cap is 150 lines (`bin/check-state.sh`).
Narrative and history live in the journal. The full pre-split record is the
[memory archive](journal/2026-09-29-memory-archive.md) and the
[roadmap archive](journal/2026-09-29-roadmap-archive.md); "L1234" below means that line of the
memory archive unless it says otherwise. Owner rulings live only in [DECISIONS.md](DECISIONS.md).

## Last updated

2026-12-24, second session. **DESIGN-026 complete**, PR #194 open. Claude roles moved to Opus 5.6 and
Sonnet 5.6 (owner; PR #193 open). `development` at `c121dc4` (#192). Lilac `#eee6f7` on trial.
Narrative: [journal/2026-12-24.md](journal/2026-12-24.md) (DESIGN-025, 12-18 to 12-24).

## Phase and gates

- **Phase 2 (order capture): not planned.** Before its plan: design task DESIGN-026 (dashboard; complete, not merged).
  DESIGN-024 merged 12-15, DESIGN-025 12-22 (owner, 12-01: follow-ups before the plan, so screens are not built twice).
  The plan takes Square as its reference. Entry conditions: ARCH-013 items 2-3, FR-M3/B-2, Pasal 8 (Q3).
- **Phase 2 scope added since 12-01** (contract merged): FR-B1 tax and service-charge switches (AC-36);
  FR-B2 recommended seat count 1-20; idle limits as a manager setting, POS 1-30 min (default 10), back office 15-120
  (default 60), changes apply to sessions signed in afterwards and are audited (FR-A2, A2b, B1, J3, AC-37); both
  clients responsive 360-1920 px (NFR-6, AC-38). Items 4-7 of RESEARCH-square go into the plan.
- **Phase 1: CLOSED 2026-12-01** (`.agent/reviews/PHASE1-gate.md`; S0-S10, #115-#181).
- **Architecture:** eleven accepted ADRs (001-007, 009-012); ADR-008 deferred. **Owed to the architect in the Phase 2
  plan:** the idle limits leave `apps/server/src/domain/session.ts:12-13`'s constants for settings (a session keeps the
  limit it signed in under); `docs/ARCHITECTURE.md` still states 90 s / 30 min (`:451`, `:562-564`) and
  tablet/desktop-shaped (`:201`, `:218`); ADR-009 `:251` and ADR-011 `:220`, `:408`, `:715` reason from 90 seconds.
  **From DESIGN-025 (R2), to confirm:** idle limits save on their own, separate from tax and service; the save carries
  the values it read and is refused if another manager changed them (drawn as a stale state, Keep mine / Use current).
  **Owed, not drafted:** ROADMAP Phase 1 users: role change (Q1c); tender: "reactivate" (OQ1).
- **Built:** POS-01 to POS-07; BO-01, M-6, BO-03 to BO-08. **Frost designed:** all but BO-09, BO-10, 11; BO-02 as a
  dashboard is DESIGN-026.
- **Implementation gate: OPEN since 2026-09-14.** **Last verify:** DESIGN-026's `598839b`, 180 files / 6295 tests,
  design012-026 green (run 5, 12-24); e2e:all last run 12-15 (152, DESIGN-024).

## Integration branch

- **`development`** at `c121dc4` (#192) on GitHub; the main checkout matches it (fast-forwarded 12-24). `main` and
  `development` are protected: PR required, 0 approvals, admins too. Only the owner merges.
- **At every `/lead` and after every merge:** `git fetch`, fast-forward the main checkout, then `npm ci` if the lockfile
  changed, `npm run db:migrate` if a migration landed, **before reporting or dispatching** (`dispatch.sh` cuts from the
  local `development`; LESSONS 12-14). No lockfile change since 10-26; dev `pos` at `0015`, matching.
- **Guard hooks** reinstalled 12-24 from `agent/lead-1224`; `--check` matches the kit, and reports stale from
  `development` until #193 merges and the main checkout is fast-forwarded.
- **Lead work: `../restaurant-pos-kit` on `agent/lead-1224`** (from `c121dc4`; PR #193 open): the model update, this
  STATE, the DESIGN-026 rulings and the running-figures draft. New lead branches: from `origin/development`, `--unset-upstream`.
- **Pushing needs the owner's word, every time** (LESSONS); `gh pr view <n> --json state` before any follow-up push.
- **Contract commits are the owner's:** the lead applies approved wording, then gives `! cd "<kit>" && ALLOW_CONTRACT=1
  git commit <files> -m "..."` to run **in the Claude prompt** (in plain zsh the `!` skips the commit, 12-09).
- **Task worktrees:** `wt/DESIGN-026` live (`agent/design-026` from `c121dc4`, task file first, `79d6390`). Left behind: `runs/PHASE1-S7a`,
  `runs/DESIGN-021`, `-023`; `wt/evidence/DESIGN-024` (Lilac screenshots) and `wt/evidence/DESIGN-025` (runs 1-12);
  `wt/ARCH-021`, `wt/DESIGN-021` (the owner's). Not ours: `restaurant-pos-design`, `keen-chebyshev-ccf255`.

## Running tasks and agents

- **Nothing running; the lead's agents are closed.** **DESIGN-026 complete, PR #194 open** on `agent/design-026` (drawings `598839b`): BO-02 as
  a dashboard from stored reports; Opus 5.6 review, six findings, all ruled and fixed; run 5 all 14 scripts green.
- **DESIGN-025 as merged** (#191): BO-03 Items and Categories views; BO-08 tax/service switches and idle limits with
  their own Save; BO-05 seats 1-20 and the POS-02 seat mark; five sizes; `design025.cjs`. Detail: journal 12-24.
- **DESIGN-024** (#188): phone 360-767, tablet 768-1279, laptop 1280-1920; Lilac `--frost-group`, read by the build.
- **Frontend tasks carry design rules:** BO-13 DESIGN-013's N1, N2, async focus; BO-12 DESIGN-014's C1, density. **Open
  ACs (stand-ins, server owes them):** FE-032 AC-11/14/18/25/34; FE-035 AC-8/9/18/21; FE-036 AC-3/10/11/18/21/22.

## Kit facts the next session needs

- **Dispatch:** `.agent/bin/dispatch.sh <ID> --dry-run`, then real with `run_in_background`, from the kit. Task file
  untracked in the kit, never committed on the lead branch; `status: not-started`. `max_builders` 1; STATE over cap refuses.
- **Task files** cite each path against today's code; ask the explorer for *Tests expected to change*; **spell out
  test-first** (red before the fix, recorded). **Reviewers cannot reach the database or a browser:** the lead's verify
  note is the evidence.
- **Dispatch the review at once; run the lead's verify beside it** (LESSONS 12-21). **Lead review instead of a
  re-review** for small or fully ruled fix rounds (FE-038 round 2, DESIGN-025 round 2).
- **Exit 4 is not always a stop:** read the pane first. **A waiter killed at two hours writes no `session` file**
  (LESSONS). **Builders still use heredocs** and stop on approval prompts (the owner's). **The pre-commit hook refuses
  `evidence/` for builders:** move screenshots to `../restaurant-pos-wt/evidence/<ID>/`.
- **The browser harness:** `npm run test:e2e:all`, not in `verify`. **The lead runs it before merging any task touching**
  `apps/`, `packages/api-client`, `packages/contracts` or `db/migrations`.
- **Design checks** (the designer asks, the lead runs): in the worktree after `npm ci`,
  `PLAYWRIGHT_MODULE="$PWD/node_modules/playwright" DESIGN_EVIDENCE_DIR=../evidence/<ID>/runN node docs/design/checks/designNNN.cjs`
  under `caffeinate -dims`. **Host timeouts are environmental:** retry once, baseline on `development` (LESSONS 12-24).
- **The lead cannot sign in to the back office:** a screen's look is the owner's. **Close panes once no round is expected.**
- **`max_fix_cycles` is 2** (three rounds; every resume counts): a round's ruling goes above the Handoff in the
  worktree, committed there, then `--resume --message`.
- **Codex reviews Claude-built work (strong: `gpt-6.3-astra`, light: `gpt-6-luna`); Claude Opus reviews Codex- or
  OpenCode-built work.** Codex's limit: wait for the reset its log names, then `--role reviewer --resume`.
- **Designers and architects are hand-opened; Codex interactive's folder trust is the owner's** (recipes: journal 10-24,
  11-03, 12-24): worktree from `development`, the task file as its first commit with `status: in-progress`, a Herdr pane
  running Codex `gpt-6.3-astra` effort high, `.agent/runs/<ID>/builder/meta.json` (cli codex) so the reviewer is Opus.
  **Reviewers cannot read `wt/evidence/`**: quote it in the task file. Never print `db/dev.env`. `ask.sh`: Haiku, luna.

## Live bugs and known defects

- **Money (ARCH-003, 9.6):** `closeOrder` takes any drafts; only Add keeps a card under the balance (B-5).
- **Must not become a guarantee:** optional `OrderLine.itemId` (C4 §5); the in-memory refund and change walk; S7b3's
  optional `DiscountChange.shown`; every POS store check is a stand-in (Phase 2).
- **Backend:** `session_replication_role` bypasses the append-only trigger (ADR-008); PIN timing (ARCH-013 §7). The
  schema check compares migration names, not contents (S0). One high npm advisory, development-only (PHASE0-008a).
  S8a: `reactivateUser` hashes a supplied PIN even for a no-op. **Flaky?** `apps/server/test/catalog.test.ts:161`
  timed out once at 5 s in FE-038's review, passed on re-run, unseen since (unchanged server code).
- **Lengths are code points** (zod 4.6.5, `char_length`), not the "UTF-16 units" comments (`tables.ts`, `settings.ts`,
  `users.ts`, `0010`, `0011`), `D:1607`, DESIGN-019 and two client checks say; the client refuses more, never less.
- **From S7b1:** other screens' `import.meta.env.DEV` fixture gates stay (Phase 2); `SessionStore.catalogReads` optional;
  the hidden-tab pause proved in jsdom only. DESIGN-021 R1's name collision (BO-04 hint) is the owner's.
- **Noted, not filed:** C1 §3.2's S5-5 line; stale "eleven" test titles; `item-editor.html`'s money facts; act warnings;
  `Menu.tsx` puts the category's controls inside each table's `<thead>` (FE-038; reviewer cleared it).

## Questions waiting for the owner

Nothing here is decided. Detail is where each line points.

- **Running figures on Today:** the idea is approved (DECISIONS 12-24); the **exact wording** (FR-I6, AC-39, ROADMAP Phases
  5-6) waits in `.agent/reviews/DRAFT-running-figures.md`. Until approved, build only the stored-report dashboard.
- **Accent:** Lilac `#eee6f7` applied "to try" and merged (DECISIONS 12-15); screenshots in
  `wt/evidence/DESIGN-024/run7/`. Keep it, or change the one token, once the owner has seen it in the app.
- **Which BO-03 extras** (bulk select, images, units, import; RESEARCH-square defers them; DESIGN-025 leaves them out)?
- **Later idea, not filed:** an idle-limit "synchronization option" that reaches POS sessions already signed in
  (DECISIONS 12-11, after the MVP). The AC-38 sizes are accepted "for now", untested by the owner (DECISIONS 12-14).
- **DESIGN-023 F3:** does a browser offer to save a PIN or another's password typed on Staff? Unverified; a headed
  Chrome/Firefox check; if a prompt appears, does the 2026-10-13 "does not fight the password manager" ruling extend?
- **Lead rulings since 10-30, yours to overturn**, each in its task file: DESIGN-021, -023, -025 (availability filter,
  BO-03 as two views, idle limits' own Save, R1-R9); ARCH-021's acceptances; S7b1 to S10; FE-038 rulings 1-6, round 2.
- **ARCH-013, *For the owner*** (lead: yes to each): (1) FR-J3/AC-18/FR-A5 wording; (2) best-effort cancel reports;
  (3) no Cancel while verifying (replaces POS-03 Q6); (4) accept the approval-entry flood and the PIN timing leak
  for §3.2; (5) commission an inline-approval ADR. 2 and 3 are needed before Phase 2.
- **ROADMAP `:50`** waits on ARCH-013 item 2, `:29` on FR-M3/B-2. **Receipt (PRD §9 q1):** RESEARCH-receipt A-E; lead: 1st.
- **PRD wording owed, not drafted:** report-print failure placement; FR-J3/AC-18 and FR-H3/AC-10 (DESIGN-014);
  FR-J3/AC-18 for a refused void; §9 question 2; C3's optional AC-18 sentence; ADR-012's optional FR-C7/FR-B1.
- **Pasal 8 (Pergub 35/2024):** the owner rules before a non-zero service charge is used on an order (DECISIONS 10-09).
- **Kit:** a push/PR permission rule; builder shell tools (heredocs keep stopping builders); dispatchable designers.
- **FR-M3 / B-2:** "half-up" below zero vs the code's half away from zero (before Phase 2). **Ten `conversation only` lines** in DECISIONS.

## Live conflicts

- **`floor.html:48`** draws `dayclosed` as *closed · 25 Sep*; the build follows 2026-09-30. Owed to the designer.
- **DESIGN-007 on `fireerror`** (`:365`/`:407` vs `:578`): you ruled `:578` (L349); the file is unchanged.
- **Release on POS-04 and incidents:** `S:120` makes Release global POS chrome; the drawing and the build omit it there.
  On POS-04 it meets the `CheckoutLease` (FR-G14): for the Phase 2/4 plan and the owner (DESIGN-024 R2, `6d9dd68`).
- **After a different manager signs in**, `OfficeApp.tsx` focuses Log out; DESIGN-022/023 say the screen's create control.

## Next up

1. **The owner merges #193 and #194;** then fast-forward the main checkout, `install-hooks.sh --check`, remove
   `wt/DESIGN-026` and `runs/DESIGN-026`.
2. **Then commission the Phase 2 plan** (architect, as ARCH-017), with Square, the scope above, AC-38 for the built
   clients, the Release-on-POS-04 conflict and the architecture items owed (idle settings and R2, ARCHITECTURE.md, ADRs).
3. **Small, between slices:** M-6 copy without a draft (QUEUE; designer first); the code-point cleanup; the frame focus (`OfficeApp.tsx`); the dialog and name-check
   extraction.
