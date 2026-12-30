# KIT-007 reviewer environment

## Verdict

findings

## Findings

I reviewed only `a4b23a1..47c8d33`. Three issues remain with cleanup and the retry.

### High — The retry runs worktree code outside the reviewer sandbox

At `.agent/bin/lib/dispatch.rb:573–574`, a failed supervisor triggers a fresh, unrestricted Node process in the review worktree. Before handling `--clean`, `.agent/bin/lib/review-env.mjs:20–38,73` imports the worktree's environment helper, reads the provisioning URL again and resolves `pg` from that same tree. Those inputs remain writable during the review. The original supervisor had already loaded them before the reviewer started.

If a test changes the worktree's migration URL during the round and the supervisor dies, the retry can contact a different server and apply the same database names there. A changed helper also runs outside the loopback policy. Even a missing helper prevents the retry from reaching either directory removal. This breaks the KIT-007 local-only objective and the ownership guarantee in stage 1, item 2. This is a code inspection finding. I did not change those inputs or attempt an external connection.

Run recovery from trusted code and dependencies outside the writable worktree. Preserve the validated loopback endpoint and exact round targets in dispatcher-owned state before launch. Restrict the recovery process to loopback and verify that the scratch parent still resolves inside the intended worktree before recursive removal.

### High — Browser shutdown can report success without an exit

At `.agent/bin/lib/review-env.mjs:79–88,106`, both timeout results are discarded and any child error settles `browserGone`. If the browser server fails to exit after the kill request, or the kill emits an error, successful database and directory cleanup still yields status 0. I reproduced both outcomes with a child double that never emitted exit. The runner then skips recovery. Even if the supervisor fails, `--clean` checks only databases and directories, so its success cannot confirm browser shutdown. This leaves KIT-007 criterion 5 open.

Distinguish confirmed exit, failed spawn, kill failure and timeout. Keep the bounded waits and run the other cleanup steps, but preserve a nonzero round status until the browser's exit is confirmed. A successful filesystem and database retry must not clear a browser failure.

### High — A stalled first database drop blocks all remaining cleanup

At `.agent/bin/lib/review-env.mjs:36–63`, the five-second timeout covers connection establishment. Once connected, a blocked `DROP DATABASE` can wait indefinitely. The second drop and both directory removals are behind that wait. The shell at `.agent/bin/lib/dispatch.rb:574` waits for the supervisor, so it never starts the retry in this case. If the first drop rejects instead, both attempts skip the second database even when it could be removed. Both cases conflict with criterion 5 and the Handoff's claim that each part is tried independently.

Bound each database operation, including disconnect, and make both drops independent. Remove the directories independently of database progress. Report each failed target by name and bound the runner's wait for the supervisor and recovery process.

## What I ran and what I did not

- I checked the requested diff, ran `git diff --check a4b23a1..47c8d33`, `node --check .agent/bin/lib/review-env.mjs` and `ruby -c .agent/bin/lib/dispatch.rb`. All passed. Before and after the checks, HEAD was `47c8d33178a3eb7796a57e966546f6168fe2463d`, `git diff --stat` was empty and the commit range covered five files with 120 insertions and 28 deletions.
- I ran the changed browser and cleanup functions in memory with a simulated child, PostgreSQL client, filesystem, process exit and shortened timers. Normal and previously signalled children reached both drops and both removals. A rejected connection still attempted both removals and returned 1. A failed temporary directory removal still attempted scratch removal. A pending first query stayed pending through the observation window with no other removal attempted. A rejected first drop skipped the second on both attempts. I checked the installed driver's separate connection and query timeouts.
- I rendered the resumed Codex runner in memory with file writes disabled. I inspected its wait, retry and exit-file logic. I did not execute the generated shell, kill live processes, change database settings or make a database connection. The live kill tests in the Handoff are the lead's evidence.
- I did not rerun the unchanged application suites. The first review at `a4b23a1` passed typechecking, 6,295 tests in 180 files and 76 Chromium tests. Its direct and browser internet probes were refused by name and number. Those results do not exercise the new recovery process.

## Cleared and disposition of the original findings

1. **Closed for the original hang.** The supervisor now records the browser exit at spawn. An earlier signal exit no longer strands shutdown. The new timeout outcome is covered above.
2. **Open.** Ordinary connection failures now allow folder cleanup. The runner retries after a failed supervisor and records a nonzero status if that retry fails. Browser exit confirmation and independent database cleanup remain unresolved.
3. **Closed by clarification.** The reviewer prompt at `.agent/roles/reviewer.md:43–45` permits harness administration and still forbids direct reviewer connections to `pos`.
4. **Closed by the lead's recorded exception.** The Handoff accepts the interactive Claude argument order required for startup. Criterion 6 remains an explicit exception for that order.

The resumed prompt now directs the reviewer to update only this report. The simulated cleanup used the two assigned KIT-007 database names, the assigned temporary directory and this worktree's scratch path.
