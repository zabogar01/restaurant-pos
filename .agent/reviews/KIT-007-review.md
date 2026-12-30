# KIT-007 reviewer environment

## Verdict

findings

## Findings

### 1. High — A browser server killed by a signal can hang the round indefinitely

At `.agent/bin/lib/review-env.mjs:53–58`, shutdown uses a null `exitCode` to decide that the child is alive. A child that has already exited by signal also has a null `exitCode`. If the Playwright server is killed before the reviewer finishes, `end()` subscribes to an exit event that has already fired. The timer sends another signal but never resolves the wait. The supervisor's interval keeps it alive, `run.sh` waits for it and neither database nor scratch cleanup runs. This breaks KIT-007 criterion 5 and the crash requirement in stage 2, item 4.

Record completion when spawning the child, including spawn errors and signal exits. Await that recorded result with a bounded shutdown timeout and ensure cleanup runs even if the child fails to stop. Test a server that has already died before shutdown starts.

### 2. High — The dispatcher can report success after losing cleanup

At `.agent/bin/lib/review-env.mjs:35–46`, a failed PostgreSQL connection or drop skips both directory removals. At `.agent/bin/lib/dispatch.rb:567–580`, a failed supervisor wait only prints a warning. The exit file still records the model's status. If PostgreSQL stops after tests pass, a successful review can close its pane with both databases and scratch files left behind. The Handoff also records that killing the supervisor leaves databases until another round. KIT-007 criterion 5 requires cleanup at the end of the round, even if there is no next review.

Make each cleanup operation independent. Have the runner retry cleanup if the supervisor dies or fails, persist any remaining failure in the log and return a nonzero status while resources remain. Cover both supervisor death and an unavailable database.

### 3. Medium — The required commands still connect to the development database for administration

At `.agent/bin/lib/review-env.mjs:32–38`, the supervisor connects using `PROVISION_DATABASE_URL`. In this launch its database path was `/pos`. The test helper at `apps/server/test/support/env.ts:91` preserves the original migration URL for provisioning. Both required suites also use that connection for their locks and provisioning (`apps/server/test/support/global-setup.ts:14–24` and `e2e/support/global-setup.ts:54–82`). This conflicts with the unconditional instruction at `.agent/roles/reviewer.md:43–44` to never connect to `pos`. The test and migration targets were separate. I found no evidence that a test reset or drop targeted development data.

Use a maintenance database for administration and coordinate the change across all runners so their advisory locks still contend on the same database. If the intended exception is existing harness administration, document that exception explicitly and keep the prohibition on direct reviewer connections and development test targets.

### 4. Low — Interactive Claude launches differ from development

At `.agent/bin/lib/dispatch.rb:349–353`, the dispatcher moves the prompt-file option and path to the end for every interactive Claude launch. Both fresh and resumed builder and docs-writer commands differ from development under KIT-007 criterion 6. The arguments themselves are preserved. The Handoff explains the Claude startup failure that motivated this change. Separate that fix from KIT-007 or record the approved exception to criterion 6 and test the required order.

## What I ran and what I did not

- In the dispatched Codex session, `npm run verify` passed typechecking and all 6,295 tests in 180 files, with zero failures. It waited for the server test lock. `npm run test:e2e` passed all 76 Chromium tests, matching the Handoff.
- `node .agent/bin/lib/review-probe.cjs 127.0.0.1 5433` reported a loopback connection, a successful socket bind, `EPERM` for the numeric internet address and both Docker sockets, and `ENOTFOUND` for the hostname. Both HTTPS HEAD requests through the configured proxy returned 403 with `blocked-by-allowlist`.
- I connected to the supplied Playwright endpoint. Navigation and API requests to example.com failed with `ERR_NAME_NOT_RESOLVED` and `ENOTFOUND`. For 1.1.1.1 they failed with `ERR_ACCESS_DENIED` and `EPERM`.
- I ran the actual `clean()` and `end()` bodies in memory with fake PostgreSQL, filesystem and child objects and a shortened timer. Normal shutdown attempted two drops and both removals. A connection failure attempted no removals. With an already signalled child, shutdown stayed pending after the timer fired. The runner's exit handling is a code inspection finding. I did not kill this live round or independently observe its post-exit cleanup.
- I compared the launch methods from development and HEAD in memory for both other dispatched roles, both modes and fresh and resumed sessions. I did not launch other agents. I checked scratch exclusion with `git check-ignore`. I did not write a scratch test, run WebKit or make a separate database login.
- Before and after the suites, `git diff --stat` was empty, HEAD was `a4b23a10d4ab279e54bf52fb1e6a3b9e2d799f2d` and `git diff --stat development...HEAD` showed 11 files, 440 insertions and 7 deletions. `git diff --check development...HEAD` passed.

## Cleared

The live launch demonstrated criteria 1–4 and 7. It supplied distinct `pos_review_kit_007_test` and `pos_review_kit_007_e2e` names. The profile is scoped to the Codex reviewer. One-shot builder and docs-writer launches matched development. Without the endpoint, the Playwright configuration retains the original projects and local launch behavior. The scratch project inherits the disabled trace, video and screenshot settings relevant to B-12. No product screen or transaction behavior changed.
