# State

A rewritable snapshot of where the project stands, owned by the lead. It is rewritten at
each material change and never appended to; the cap is 150 lines (`bin/check-state.sh`).
Narrative and history live in the journal. The full pre-split record is the
[memory archive](journal/2026-09-29-memory-archive.md) and the
[roadmap archive](journal/2026-09-29-roadmap-archive.md); "L1234" below means that line of the
memory archive unless it says otherwise. Owner rulings live only in [DECISIONS.md](DECISIONS.md).

## Last updated

2026-12-15. Since 12-02: FR-B1 switches and FR-B2 seats (#184), idle limits as a manager setting (#185), FE-038 quick
feedback fixes (#186), the responsive contract NFR-6/AC-38 and DESIGN-024's groundwork (#187, merged 12-15) are all on
`development`. The designer now runs on Codex `gpt-6.3-astra` (owner, 12-15; on `agent/lead-1215`).
DESIGN-024 running (Part A). Narrative: [journal/2026-12-14.md](journal/2026-12-14.md).

## Phase and gates

- **Phase 2 (order capture): not planned.** Before its plan: design tasks DESIGN-024 to -026 (owner, 12-01: follow-ups
  before the plan, so screens are not built twice). The plan takes Square as its reference. Entry conditions: ARCH-013
  items 2-3, FR-M3/B-2, Pasal 8 (Q3).
- **Phase 2 scope added since 12-01** (contract merged or in the lead PR): FR-B1 tax and service-charge switches (AC-36);
  FR-B2 recommended seat count 1-20; idle limits as a manager setting, POS 1-30 min (default 10), back office 15-120
  (default 60), changes apply to sessions signed in afterwards and are audited (FR-A2, A2b, B1, J3, AC-37); both
  clients responsive 360-1920 px (NFR-6, AC-38). Items 4-7 of RESEARCH-square go into the plan.
- **Phase 1: CLOSED 2026-12-01** (`.agent/reviews/PHASE1-gate.md`; S0-S10, #115-#181).
- **Architecture:** eleven accepted ADRs (001-007, 009-012); ADR-008 deferred. **Owed to the architect in the Phase 2
  plan:** the idle limits leave `apps/server/src/domain/session.ts:12-13`'s constants for settings (a session keeps the
  limit it signed in under); `docs/ARCHITECTURE.md` still states 90 s / 30 min (`:451`, `:562-564`) and
  tablet/desktop-shaped (`:201`, `:218`); ADR-009 `:251` and ADR-011 `:220`, `:408`, `:715` reason from 90 seconds.
  **Owed, not drafted:** ROADMAP Phase 1 users: role change (Q1c); tender: "reactivate" (OQ1).
- **Built:** POS-01 to POS-07; BO-01, M-6, BO-03 to BO-08. **Frost designed:** all but BO-09, BO-10, 11.
- **Implementation gate: OPEN since 2026-09-14.** **Last verify:** FE-038's final tree (now `e064dc5`) 180 files / 6295
  tests, e2e:all 152 (lead, 12-14).

## Integration branch

- **`development`** at `22cb02e` (#187) on GitHub; the main checkout matches it (fast-forwarded 12-15). `main` and
  `development` are protected: PR required, 0 approvals, admins too. Only the owner merges.
- **At every `/lead` and after every merge:** `git fetch`, fast-forward the main checkout, then `npm ci` if the lockfile
  changed, `npm run db:migrate` if a migration landed, **before reporting or dispatching** (`dispatch.sh` cuts from the
  local `development`; LESSONS 12-14). No lockfile change since 10-26; dev `pos` at `0015`, matching.
- **Guard hooks** reinstalled 12-15 from the kit's `agents.yaml` (designer model); the main checkout's `--check` reads stale until `agent/lead-1215` merges.
- **Lead work: `../restaurant-pos-kit` on `agent/lead-1215`** (from `22cb02e`; unpushed): the designer model change. New lead branches: from `origin/development`, `--unset-upstream`.
- **Pushing needs the owner's word, every time** (LESSONS); `gh pr view <n> --json state` before any follow-up push.
- **Contract commits are the owner's:** the lead applies approved wording, then gives `! cd "<kit>" && ALLOW_CONTRACT=1
  git commit <files> -m "..."` to run **in the Claude prompt** (in plain zsh the `!` skips the commit, 12-09).
- **Task worktrees:** none live. Left behind: `runs/PHASE1-S7a`, `runs/DESIGN-021`, `-023`, `wt/evidence/*`;
  `wt/ARCH-021`, `wt/DESIGN-021` (the owner's). Not ours: `restaurant-pos-design`, `keen-chebyshev-ccf255`.

## Running tasks and agents

- **DESIGN-024 running** (12-15): worktree `../restaurant-pos-wt/DESIGN-024` on `agent/design-024` (task file committed
  `2b71d35`; kit copy deleted), Herdr pane `w2:pAR` named `design024`, Codex `gpt-6.3-astra` high. Briefed for Part A
  A done (`8fc1c8b`: Oat `#f3e9d8`, Eucalyptus `#d9eee7`, Lilac `#eee6f7` for the grouping blue `#e2f4ff`; lead
  recommends Lilac). **The pick is the owner's.** R1 (`3d7b296`): C and B went ahead with today's tokens; C `f20407a`,
  B `f903dc1`. Lead run4 on `f903dc1`: design024.cjs 68/0 failures, design012-023 all green (`wt/evidence/DESIGN-024/run4`).
  Handoff `918b434` (BLOCKED on the pick only); lead verify 180/6295. **Review** (Claude Opus): 6 findings, all accepted,
  report and rulings R4-R9 `496c53c`; **round 2 running** in pane `design024` (cycles 1). The reviewer could not read
  `wt/evidence/` (outside its permitted paths): kit gap, not filed.
- **FE-038 as built** (#186): "out of stock" for users (ids, `tag-86`, the PRD term stay "86"); BO-03 one table per
  category; `router.ts` `read()` sends unnamed paths to Menu; `landing` removed; BO-04 help lines (journal 12-14).
- **Frontend tasks carry design rules:** BO-13 DESIGN-013's N1, N2, async focus; BO-12 DESIGN-014's C1, density. **Open
  ACs (stand-ins, server owes them):** FE-032 AC-11/14/18/25/34; FE-035 AC-8/9/18/21; FE-036 AC-3/10/11/18/21/22.

## Kit facts the next session needs

- **Dispatch:** `.agent/bin/dispatch.sh <ID> --dry-run`, then real with `run_in_background`, from the kit. Task file
  untracked in the kit, never committed on the lead branch; `status: not-started`. `max_builders` 1; STATE over cap refuses.
- **Task files** cite each path against today's code; ask the explorer for *Tests expected to change*; **spell out
  test-first** (red before the fix, recorded). **Reviewers cannot reach the database or a browser:** the lead's verify
  note is the evidence.
- **Lead review instead of a re-review:** small or fully ruled fix rounds (FE-038 round 2, 12-14).
- **Exit 4 is not always a stop:** read the pane first. **A waiter killed at two hours writes no `session` file**
  (LESSONS). **Builders still use heredocs** and stop on approval prompts (the owner's). **The pre-commit hook refuses
  `evidence/` for builders:** move screenshots to `../restaurant-pos-wt/evidence/<ID>/`.
- **The browser harness:** `npm run test:e2e:all`, not in `verify`. **The lead runs it before merging any task touching**
  `apps/`, `packages/api-client`, `packages/contracts` or `db/migrations`. Design checks:
  `PLAYWRIGHT_MODULE="$PWD/node_modules/playwright" node docs/design/checks/designNNN.cjs` in a worktree after `npm ci`.
- **The lead cannot sign in to the back office:** a screen's look is the owner's. **Close panes once no round is expected.**
- **`max_fix_cycles` is 2** (three rounds; every resume counts): a round's ruling goes above the Handoff in the
  worktree, committed there, then `--resume --message`.
- **Codex reviews Claude-built work; Claude Opus reviews Codex- or OpenCode-built work.** Codex's limit: wait for the
  reset its log names, then `--role reviewer --resume`.
- **Designers and architects are hand-opened; Codex interactive's folder trust is the owner's** (recipes: journal 10-24,
  11-03). For DESIGN-024: worktree `../restaurant-pos-wt/DESIGN-024` on `agent/design-024` from `development`, the task
  file as its first commit, then a Herdr pane `design024` running Codex `gpt-6.3-astra` effort high.
- Evidence: `../restaurant-pos-wt/evidence/<ID>/`. Never print `db/dev.env`. `ask.sh`: Haiku, then luna.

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

- **Which blue is "the blue accent"?** DESIGN-024 assumes the pale grouping blue `#e2f4ff`; confirm before or at the
  accent pick.
- **Owner feedback 11-18, still open:** BO-03 as an item library after Square (DESIGN-025), a day-level dashboard drawn
  now and built once sales exist (DESIGN-026; Phase 4-5). **Which BO-03 extras** (bulk select, images, units, import:
  RESEARCH-square defers them)?
- **Later idea, not filed:** an idle-limit "synchronization option" that reaches POS sessions already signed in
  (DECISIONS 12-11, after the MVP). The AC-38 sizes are accepted "for now", untested by the owner (DECISIONS 12-14).
- **DESIGN-023 F3:** does a browser offer to save a PIN or another's password typed on Staff? Unverified; a headed
  Chrome/Firefox check; if a prompt appears, does the 2026-10-13 "does not fight the password manager" ruling extend?
- **Lead rulings since 10-30, yours to overturn**, each in its task file: DESIGN-021, -023; ARCH-021's acceptances;
  S7b1 to S10; FE-038 rulings 1-6 and round 2 (12-14).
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
- **Design documents behind the build and the contract:** `docs/design/` says "86", 90 s / 30 min idle and fixed
  1280×800 / 1440 frames (DESIGN-024 Part C fixes them).

## Next up

1. **Push `agent/lead-1215` and open its PR** (owner's word); the owner merges.
2. **DESIGN-024 Part A:** relay the accent options to the owner; the designer applies only the owner's pick, then B and C.
3. **Then write DESIGN-025** (BO-03 item library per RESEARCH-square items 1-2; BO-08 tax/service switches and the two
   idle limits with bounds; BO-05 seat count 1-20 and its mark on the POS floor) and **DESIGN-026** (day-level dashboard).
4. **Then commission the Phase 2 plan** (architect, as ARCH-017), with Square, the scope above and the architecture
   items owed (idle settings, ARCHITECTURE.md, ADR reasoning).
5. **Small, between slices:** the code-point cleanup; the frame focus (`OfficeApp.tsx`); the dialog and name-check
   extraction.
