# KIT-007 reviewer environment

## Verdict

findings

## Findings

I reviewed only `47c8d33..f612529`. Three issues remain.

### 1. High — A retry can still execute the writable worktree's supervisor

At `.agent/bin/lib/dispatch.rb:560,574`, the dispatcher passes the main checkout as an argument but selects the script itself from Ruby's `__dir__`. When I rendered the runner using this task's dispatcher, the retry invoked `restaurant-pos-wt/KIT-007/.agent/bin/lib/review-env.mjs --clean` outside the sandbox. The database helper and driver now come from the main checkout, but that protection depends on the script being unchanged.

If dispatch runs from the reviewed worktree and that script changes during the review, a supervisor failure causes the runner to execute the changed file with host permissions. It could return success without removing anything or make an unrestricted connection. This leaves the round-two isolation finding open under KIT-007's local-only objective and criterion 5. The condition is specific to a dispatcher loaded from the writable checkout.

Use a trusted supervisor path outside the reviewer's writable roots for both invocations. For pre-merge testing, stage the reviewed supervisor and its companion files in a dispatcher-owned directory before the reviewer starts.

### 2. High — Browser identification can report success on inspection failure or stop another round's server

At `.agent/bin/lib/review-env.mjs:70–89`, every PID-file read error counts as absence. The process check uses only a command substring and ignores the status and diagnostics from `ps`. In memory, a PID-file I/O error and a failed process lookup with empty output each caused cleanup to remove the PID record and exit 0 without confirming the server had stopped. A frozen server can therefore survive a successful round.

The same check accepts another round's `review-browser.cjs`. If the original process dies and its recorded PID is reused by another reviewer before recovery, the retry can send that reviewer `SIGKILL`. I reproduced the signal decision using a simulated PID and a different task's command. Both outcomes violate KIT-007 criterion 5 and stage 2, item 4.

Record a unique round identifier and process start identity alongside the PID. Confirm ownership before signalling and use the child exit event when the supervisor still owns the child. Distinguish confirmed absence from failed inspection. Preserve the record and fail cleanup on uncertainty.

### 3. High — The loopback check can approve a different host from the one PostgreSQL uses

At `.agent/bin/lib/review-env.mjs:36–55`, the guard checks the URL hostname, then passes the entire connection string to `pg`. With the synthetic URL `postgres://127.0.0.1/?host=example.invalid`, the actual guard accepted `127.0.0.1` and the main checkout's client selected `example.invalid`. I inspected the client before connection. No request left the machine.

If the provisioning URL supplies a routable host in that option, the unsandboxed startup cleanup and retry can contact it and issue the drops there. This conflicts with the local-only objective and stage 1, item 2. Validate the effective driver destination before connecting, reject conflicting host options and pin the validated loopback endpoint for recovery.

## What I ran and what I did not

- `npm run verify` passed typechecking and all 6,295 tests in 180 files. `npm run test:e2e` passed all 76 Chromium tests. `git diff --check 47c8d33..f612529`, `node --check .agent/bin/lib/review-env.mjs` and `ruby -c .agent/bin/lib/dispatch.rb` passed.
- Before and after the suites, `git diff --stat` was empty, HEAD was `f612529ff4073309f64358795c49b16c2d42cbf2` and the reviewed range covered four files with 119 insertions and 71 deletions.
- I rendered the resumed runner in memory with writes disabled. I ran the changed cleanup functions with simulated PostgreSQL, process inspection, signals, filesystem operations and shortened timers. I also ran the hostname guard against synthetic URLs and compared its result with the main checkout's `pg` client configuration.
- I read the Handoff's live crash and network evidence. I did not execute a second runner, kill processes, change files to simulate failures, open a database connection myself or independently observe this round's post-exit cleanup. The effect of executing a changed script and the outcome of a real remote connection are inferred.

## Cleared and disposition

| Prior finding | Status | Evidence |
| --- | --- | --- |
| Round two 1, retry isolation | Open | The driver and environment helper moved to the main checkout. The script path and effective database host remain unprotected in the cases above. |
| Round two 2, browser shutdown | Open | A continuously visible server now causes failure after the kill deadline. An inspection error can still produce success. |
| Round two 3, stalled database drop | Closed | A rejected or pending first drop allowed the other drop and both directory removals to run. The pending case reached the overall deadline and returned 1. A stalled disconnect was bounded. |
| Original 2, success after incomplete cleanup | Open | The database failure paths improved, but browser inspection can still return 0 with cleanup unconfirmed, so the runner skips recovery. |

The normal and retry simulations targeted both assigned databases and the expected directories. A simulated link in place of the `e2e` parent prevented scratch removal and returned 1.
