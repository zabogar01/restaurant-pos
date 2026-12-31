# AGENTS.md

Shared rules for every agent in this repository, on every CLI: Claude Code,
Codex and OpenCode. Claude agents read this through `@AGENTS.md` in
[CLAUDE.md](CLAUDE.md), which adds what is specific to the lead.

Restaurant POS: two client applications (a touch-first POS and a desktop back
office) against one server, one database and one transaction boundary. The
MVP runs on the owner's local machine only: both clients share one HTTPS
origin on `localhost`, and the server listens on loopback only, never on
another interface. Currency IDR, minor-unit precision 0. Stack: TypeScript, Node ≥ 22, Fastify, React, Vite, PostgreSQL 16.

## Where things are

| Folder | What it is | Start at |
|---|---|---|
| `apps/pos` | The POS client | `src/main.tsx` |
| `apps/back-office` | The back-office client | `src/routes.ts` |
| `apps/server` | Domain rules (`src/domain`), HTTPS and routes (`src/http`), migrations runner (`src/db`) | `src/http/routes/` |
| `packages/money` | Exact monetary arithmetic | `src/index.ts` |
| `packages/contracts` | API error codes, session views, request schemas | `src/index.ts` |
| `packages/api-client` | The transport both clients use | `src/index.ts` |
| `packages/tokens` | Frost design tokens | `frost.css` |
| `packages/rules` | Tests that fail when a written code rule is broken | `test/` |
| `db/migrations` | The schema, in order | the highest number |
| `e2e` | Browser tests against the real server | `tests/` |

Some POS screens still run on fixtures and a client-side order store. What is
built and what is a stand-in is in the task file you were given.

**Commands:** `npm install` · `npm run db:up` · `npm run db:migrate` ·
`npm run dev -w apps/pos` · `npm run cert` once, then `npm run dev -w
apps/server` (`https://localhost:8443`) · `npm run verify` (typecheck and unit
tests; needs `db:up` first) · `npm run test:e2e` (Chromium) · `npm run
create-manager -w apps/server` reads only from a real terminal, so the owner
runs it at the host. PostgreSQL runs in Docker on `127.0.0.1:5433`.

## Working together

These apply to every role unless its role prompt says otherwise.

- **Workers** (builder, reviewer, designer or architect on a dispatched task)
  read **their task file only**, plus the documents it cites. Do not read
  `.agent/STATE.md`, `.agent/QUEUE.md` or `.agent/journal/`. If something you
  need is not in the task file, the task file is incomplete: write
  `BLOCKED: <question>` in your Handoff rather than going looking.
- **Report to the lead through Herdr** (the `herdr` skill) when you finish or
  block: `herdr agent prompt lead "<your name>: <task> done — <one line>"` or
  `herdr agent prompt lead "<your name>: BLOCKED — <question>"`. Herdr stores
  nothing: anything that must survive a closed pane goes in a file.
- **Every file another agent or the owner reads is full prose.** Caveman style
  (`.caveman.json`, Claude only) is for chat and status pings. Architect,
  designer and reviewer write full prose in chat too, and so does any agent on
  a task that matches `caveman_off_when` in agents.yaml.
- A **Handoff** tells the next agent what you did and why, what you found and
  did not fix, and what they need but do not have. "Done" is not a Handoff.
- Owner rulings are in [.agent/DECISIONS.md](.agent/DECISIONS.md), one per
  line. A ruling that is not there is not decided, however settled it sounded.

## Read further only when it applies

| When | Read |
|---|---|
| Any task touching behavior, money, identity, or audit | [docs/BOUNDARIES.md](docs/BOUNDARIES.md), the inviolable rules |
| Requirements, acceptance criteria | [docs/PRD.md](docs/PRD.md) |
| Purpose, users, principles | [docs/PRODUCT.md](docs/PRODUCT.md) |
| Phases, sequencing, deferred work | [docs/ROADMAP.md](docs/ROADMAP.md) |
| Technical structure, trade-offs | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/decisions/](docs/decisions/) |
| Visual system, tokens, screen sizes | [docs/DESIGN.md](docs/DESIGN.md) (Frost) |
| Screens, states, navigation | [docs/design/SITEMAP.md](docs/design/SITEMAP.md), [docs/design/SCREEN-INVENTORY.md](docs/design/SCREEN-INVENTORY.md) |
| Roles, gates, dispatch loop, task files | [.agent/WORKFLOW.md](.agent/WORKFLOW.md) |

## Ownership

One role owns a file; the exact globs, and each role's model, are in
[agents.yaml](.agent/agents.yaml). Need a change elsewhere? Ask its owner.

- **Lead:** `.agent/`, task files (all but each Handoff), this file, CLAUDE.md.
- **Architect:** `docs/ARCHITECTURE*.md`, `docs/decisions/`.
- **Designer:** `docs/design/`, `docs/DESIGN.md`.
- **Builder:** source, tests and root build files, plus the **Handoff** of its
  own task file, and nothing else.
- **Reviewer** (always the other model family from the builder): its review
  report only. A review is evidence; what it means is the lead's call.

## Contract, boundaries and architecture

- `docs/PRODUCT.md`, `docs/PRD.md`, `docs/ROADMAP.md` and `docs/BOUNDARIES.md`
  are the contract and change only by the owner's decision. An agent that finds
  a genuine problem raises it and proposes exact replacement wording. It never
  edits and reports afterwards.
- A boundary is not subject to agent judgement. If a task appears to require
  breaking one, the task is wrong: stop and raise it.
- `docs/ARCHITECTURE.md` and every accepted ADR are binding. A new ADR starts
  as `Proposed`; only the owner accepts it. Never edit an accepted ADR;
  supersede it with a new one. `docs/ARCHITECTURE_PROPOSAL.md` is history.
- PRD §9 lists open product questions. An implementer that needs one answered
  stops and raises it.

## Repository rules

- The integration branch is `development`. Agent branches are `agent/<task>`,
  cut from it. Never commit to `main` or `development`. Only the owner merges.
- **Commits:** a dispatch counts as asking. Workers commit only on their own
  `agent/<task>` branch, only after verify is green, and never push.
- Conventional Commits, ordinary prose, explaining *why*.
- Never report a check as passing without running it and reading the output.
  Name anything you skipped.
- Format by hand, matching the file you edit. There is no formatter config, so
  Prettier would rewrite a whole file to its defaults.
