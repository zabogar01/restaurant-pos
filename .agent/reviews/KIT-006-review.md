# KIT-006 review

## Verdict

**findings**. The aggregate rejected every unsuccessful input I tested. A retargeted PR can miss the workflow. The green run also logged a database name and uploaded a dependency cache.

## Findings

1. **Medium. Retargeting a pull request can leave it waiting for `ci`.** `.github/workflows/ci.yml:11–12` filters the base branch but uses GitHub's [default pull request events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request). Open a PR against a feature branch and change its base to `development` without pushing a commit. The original opening was out of scope and the [base change is an edit](https://github.com/octokit/webhooks/blob/main/payload-schemas/api.github.com/pull_request/edited.schema.json). No subscribed event starts the required check. This misses KIT-006 build item 1 (`.agent/tasks/KIT-006-ci.md:41–42`). Set `types: [opened, synchronize, reopened, edited]` under `pull_request` and verify the base change on a draft PR. This simple fix also reruns CI on title or body edits.

2. **Low. Database provisioning prints the test database name.** Both `npm run db:up` steps at `.github/workflows/ci.yml:75` and `:90` printed `provisioned pos_app and pos_test` in [the green run](https://github.com/zabogar01/restaurant-pos/actions/runs/52442549851). The exact `POS_TEST_DB_NAME` value violates KIT-006 criterion 3 (`.agent/tasks/KIT-006-ci.md:61`). This is independent of incidental `pos` matches in repository paths. B-12 covers PINs and passwords, so a database name alone establishes no B-12 breach. Suppress the provisioning success output in both jobs while preserving failure status and recheck the logs, or obtain an owner ruling that permits public database identifiers.

3. **Low. A cold run uploads the npm cache.** `.github/workflows/ci.yml:44`, `:58`, `:72` and `:88` enable `cache: npm`. In [the typecheck post-step](https://github.com/zabogar01/restaurant-pos/actions/runs/52442549851/job/162228919113), setup-node sent 51,639,982 bytes and confirmed a cache save. This conflicts with the literal “No uploads” in KIT-006 build item 5 (`.agent/tasks/KIT-006-ci.md:49`). The upload was a dependency cache. I saw no browser artifact upload and did not inspect the cache contents. Remove the explicit cache entries and [disable automatic npm caching](https://github.com/actions/setup-node#caching-global-packages-data) with `package-manager-cache: false`, or clarify that the restriction covers test artifacts only.

## What I ran and what I did not

I reviewed `git diff development...HEAD` and B-12. Before and after my green `npm run verify`, `development` was `eb29530`, `HEAD` was `8096083`, `git diff --stat` was empty and the branch diff was two files with 200 insertions. Typecheck passed and Vitest passed **6,295 tests in 180 files** in 122.72 seconds.

I checked PR #196 run `52442549851` at `a00d8e0`. Only the task file changed between that commit and my local run. The job durations matched the Handoff. The logs showed 5,293 client tests in 137 files, 1,002 server tests in 43 files and 76 Chromium tests. I did not run Playwright locally.

I checked the logs of [draft PR #197](https://github.com/zabogar01/restaurant-pos/pull/197). The deliberate type error (`52443011028`), client failure (`52443396117`), server failure (`52443779205`) and Chromium failure (`52444159038`) each failed the intended job and `ci` while the other three jobs passed. GitHub showed the PR closed without merging. This completes the evidence for criterion 2.

I ran the Bash comparison at `.github/workflows/ci.yml:106` with substituted result strings. It returned zero for four successes and one for each of 12 cases with one failure, cancellation or skip in each position. This tested the comparison locally. I did not cancel or skip live jobs, change PR targets, push mutations, change settings or attempt a merge. The retargeting finding follows from the event definitions. Both branches were protected with required checks off and no active ruleset checks when queried. Criterion 4 awaits the owner's configuration and a merge refusal check.

## Cleared

The four jobs run independently with timeouts. The normal PR and development push triggers have no path filter. The concurrency key groups PR updates by number and separates development commits by SHA. The workflow uses read-only contents access, disables credential persistence and references no repository secrets. I matched the checkout and setup-node hashes to the stated release tags. The browser script builds both clients and selects Chromium. Retries, traces, video and screenshots are off. Comparing the logs against `db/dev.env` found no exact matches for its username, passwords, URLs or pepper.

The gate requires all four successes regardless of result order. For diagnostics at `.github/workflows/ci.yml:103–105`, [GitHub does not guarantee wildcard order](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions#object-filters). Printing each named result directly would keep the labels accurate if the order changes.
