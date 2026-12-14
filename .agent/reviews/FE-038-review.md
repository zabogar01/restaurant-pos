# FE-038 review

## Verdict

**findings** — one medium-priority finding against the landing requirement. The final verification run passed.

Reviewed `agent/fe-038` at `a59381e03c4c9111cc5f71683e94a47ce1c1f8f3` against `development` at `6bf52dc118c3ee9fd9ceee37ad0dbd28a36dc412`, using the task's rulings and acceptance criteria. I also read the relevant PRD requirements, all 24 boundaries, the referenced screen-inventory material, and both saved screenshots.

## Findings

### F1 — P2: The Menu fallback applies only when the router starts

**Location:** `apps/back-office/src/router.ts:48`, with the unnormalised history path at `apps/back-office/src/router.ts:52`.

`start()` replaces the landing or an unknown path with Menu, but `onPop` still reads either as `landing`. With no dirty work, the menu's guard proceeds to that destination and `Screens` renders nothing. The shared `landing` value therefore has different behaviour at startup and on a history arrival. The new tests exercise startup only; existing departure tests still explicitly expect a blank page after returning to `/back-office/`.

**Authority:** FE-038 lead ruling 5 and acceptance criterion 4 require a signed-in manager on `/back-office/` or an unknown path to see BO-03 at `/back-office/menu`, using replacement. The permission to retain the `landing` screen does not explicitly exempt history arrivals from that requirement.

**Failing scenario and evidence:** With a prior same-document `/back-office/` history entry, mount the real signed-in screens at `/back-office/menu`, then call browser Back. An in-memory test using the existing session harness and actual `history.back()` observed `/back-office/` and no `h1`. The equivalent unknown-path case also ended at the blank landing. Both tests failed the expected Menu-path assertion. This is a conditional history case: the current rail does not create new landing entries. I did not establish a complete served-browser upgrade sequence that produces such retained history; the browser probe was prevented by sandbox restrictions. Fresh startup and fresh form sign-in both pass.

**Proposed fix:** Apply the same fallback when a history destination is accepted, replacing its URL with Menu while preserving the existing unsaved-work decision and M-6 behaviour. Add history-arrival coverage, including Stay and Discard, and update the departure tests to use a real destination instead of requiring a blank landing. If the intended requirement is startup-only, the lead should explicitly narrow ruling 5 and criterion 4.

## What I ran and what I did not

I ran `npm run verify` twice without changing any source or test file. Both runs passed typechecking. The first finished with **179 test files passed, one failed; 6,288 tests passed, one failed**. The failure was the unchanged `apps/server/test/catalog.test.ts:161` test, “answers UNCHANGED with the current version and writes nothing,” reporting a 5,000 ms timeout. The second run passed **180 test files and 6,289 tests**, with exit status 0. I have not diagnosed the first timeout and do not attribute it to this change.

Before and after the final green run, `git diff --stat` was empty, the worktree was clean, and both branch hashes above were identical. The branch comparison remained **29 files changed, 448 insertions, 114 deletions**. `git diff --check development...agent/fe-038` also passed. This report is the only repository file I wrote.

I used temporary Vite transforms in memory for three focused runs; nothing was written into the source or tests:

- Replacing the startup `replaceState` with `pushState` made both existing landing tests fail with `expected 1 to be 0`; 31 other tests were skipped. This independently proves the history-entry guard missing from the builder's mutation evidence.
- Two added history-arrival tests failed as described in F1; 33 existing tests were skipped. The application source was unmodified in this run.
- Two added fresh-sign-in tests passed, with 33 existing tests skipped. They began with an unauthenticated `/me`, submitted the actual username/password form, received the mocked login response, and rendered the real Menu screen at `/back-office/menu` from both the root and unknown starting paths. The committed “signing in” test instead restores an already authenticated session, so I checked this separate path explicitly.

I inspected the supplied tile and order-line screenshots at `../evidence/FE-038/`. I did not take new screenshots, run a screen reader, or rerun `npm run test:e2e:all`; its reported 152 passes remain builder evidence, with a lead rerun planned in the task. Attempts at a separate browser-history probe did not execute the scenario: an initial attempt lacked `esbuild`, a local server attempt was denied `listen` with `EPERM`, and an intercepted-page attempt was denied Chromium's Mach-port registration. These are not browser validation results. I did not rerun the builder's whole pre-change mutation or recover a clean pre-change baseline.

## Cleared

The source search found no remaining interface wording using “86”; remaining hits are comments, identifiers, class names, or unrelated numbers. BO-03 action, progress and result copy, BO-04 status and context, POS tile names and descriptions, order tags, served-sheet notices and fixture labels use the requested wording. Archive and availability remain separate facts. The unchanged availability guards and tests continue to enforce B-17, FR-C5, FR-C6 and FR-E4; no money, audit or server implementation changed.

I checked the shared-wording hazard explicitly: an available BO-03 row contains an “Out of stock” action, while an unavailable row contains that status. The source still chooses status and action from opposite branches of `isAvailable`. The revised end-to-end helper targets `.menu-availability`, and the version tests distinguish the resulting action state, avoiding a row-wide negative assertion that the action would invalidate.

Each category has its own table named by its heading, with four scoped column headers below that heading when it contains items, and none when empty. Changing the global caption to an ordinary introductory paragraph is acceptable here because each table now has its own accessible name. The short indentation in `Menu.tsx` is a readability issue, not a functional or semantic finding.

The screenshots show the longer tile tag wrapping without clipping or price overlap and the order-line tag clear of the amount and remove control. This matches the lead's explicit wrap ruling; token sizes are unchanged. Both BO-04 explanations appear after the existing notes with the requested text. Existing Menu and Settings re-authentication tests passed and retain unsaved work, consistent with FR-A2b and AC-35.
