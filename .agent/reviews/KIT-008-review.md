# KIT-008 review

## Verdict

**findings** — I found six gaps in the scans. The unchanged branch passed verification. The examples below concern what future changes the tests would accept or reject. No application source changed.

## Findings

### 1. The server can still convert money through Node’s global Number function

At `packages/rules/test/doubles.test.ts:59–80`, the global receiver list omits Node’s `global`, and the element access check omits `Number`. KIT-008 rule 1 covers server source, and B-1 prohibits floating-point money at every layer.

I added a function returning `[global.Number(m), globalThis['Number'](m)]` for a bigint parameter to an in-memory copy of `apps/server/src/domain/throttle.ts`. The server typechecked. The detector reported only the two existing, excepted conversions. I observed `global.Number(9007199254740993n)` return `9007199254740992`.

Recognize `global` alongside the existing global receivers and check literal element access for the same global function. Add both examples to the detector tests and retain the negative case for `Number.isInteger`.

### 2. An escaped newline hides a live SQL clock call after a lock

At `packages/rules/test/clock.test.ts:35–38`, the regular expression runs on raw TypeScript source. In `SELECT\nnow()`, the character before the function name is the letter `n` in the escape sequence, so the word boundary fails. PostgreSQL receives whitespace followed by a call.

In an in-memory copy of `apps/server/src/domain/throttle.ts:39`, I changed the comparison after `FOR UPDATE` to `blocked_until > now()` and observed a finding. Changing it to `blocked_until > \nnow()` produced none. Both versions typechecked. This defeats KIT-008 rule 4 precisely where `.agent/LESSONS.md:93` warns that transaction-start time can be stale.

Scan the decoded SQL literal or template segments, preserving a mapping to the source line for diagnostics and exceptions. Add a regression for an escaped newline immediately before the function name.

### 3. A shared button helper can hide disabled behind a string index signature

At `packages/rules/test/buttons.test.ts:15–18`, the checker looks for a named property or `any`. A string index signature can carry `disabled` without declaring that name. KIT-008 rule 2 and `.agent/roles/builder.md:57–58` require off actions to use `aria-disabled`.

I added `disabled: inert` to `inertProps` at `apps/back-office/src/menu/Menu.tsx:174` in memory. The real client scan reported 12 button spreads. Adding only the return annotation `Record<string, unknown>` reduced that count to zero. Both variants passed TypeScript diagnostics. Each spread still passes the native property when the action is off.

Check each spread type for a string index signature that permits a disabling value. Treat an opaque spread like the existing `any` case or inspect the helper’s returned object. Test the annotated helper alongside the inferred one and keep a passing case for explicitly typed ARIA props.

### 4. The clock scan rejects ordinary messages and SQL comments

At `packages/rules/test/clock.test.ts:24–37`, every string is treated as executable SQL, and the surrounding TypeScript quotes enter the SQL comment parser. KIT-008’s builder instruction at `.agent/tasks/KIT-008-enforced-rules.md:56` exempts only SQL text from the rule against flagging mere mentions.

I observed findings for `const message = 'Use clock_timestamp() instead of now()'` and `query('SELECT 1 -- now()')`. The same query in double quotes passed. The single quotes cause the parser to preserve the entire string as a quoted SQL value. I also observed a finding for the JavaScript expression in ``query(`SELECT ${Date.now()}`)``.

Identify query arguments and SQL fragments used to build them, including standalone fragments such as `'now()'` used in a query. Scan only their SQL content, excluding TypeScript delimiters, interpolation expressions, SQL comments and quoted data. Test both quote styles, a plain explanatory message and a real SQL fragment.

### 5. A literal supplied property accessed with brackets escapes the state rule

At `packages/rules/test/state-owner.test.ts:14–22`, element access checks only the receiver. I observed a finding for `props.suppliedStore ?? localStore` and none for `props['suppliedStore'] ?? localStore`. The same caller-provided store competes with local state in both cases, contrary to KIT-008 rule 3 and `.agent/roles/builder.md:59`.

Check a literal element key for the same prefix as a dotted property and continue checking its receiver. Add the two equivalent forms as paired tests.

### 6. A type assertion hides a literal import of a test module

At `packages/rules/test/imports.test.ts:54–56`, the detector discards a dynamic import argument unless the outer node is itself a string literal. From `apps/pos/src/a.ts`, I observed a finding for `import('../test/served-harness.js')` and none for `import('../test/served-harness.js' as const)`. TypeScript resolved the path to the existing POS test harness and emitted identical JavaScript for both expressions. KIT-008 rule 5 forbids this dependency from `src`.

Unwrap parentheses and type-only expressions before testing the specifier. Cover both wrapped literals and direct literals for dynamic imports and `require`.

## What I ran and what I did not

- I ran `npm run verify`. Typechecking succeeded and **6,385 tests passed in 185 files** after the server suite waited for the shared database. I also ran `npm run test:unit -- --project client packages/rules` independently. **90 tests passed in five files** without the server project.
- Before and after verification, `git diff --stat development...HEAD` showed 11 files changed, 764 insertions and one deletion. The worktree was clean both times. The branch stayed at `afddc97`, development at `eeabce5`, and the merge base was `f764218`. `git diff --check development...HEAD` passed.
- I exercised the branch’s detector functions in memory, exposing them without registering the Vitest suites. I used the client and server TypeScript configurations for the Menu and throttle mutations. I simulated a new folder through in-memory filesystem reads and removed the excepted sort line from an in-memory source copy. I did not edit source files, run the full suite on mutations, or execute the altered SQL against PostgreSQL.
- I reviewed the builder’s recorded on-disk failures. I did not repeat those disk edits or run browser tests. The task has no screen or design artifact.

## Cleared

The workspace joins root typechecking and the existing client project without adding a dependency. The diff leaves all application sources and existing tests alone. With no exceptions applied, I counted exactly nine conversion lines and two SQL clock lines, all on the task’s list. The scans assert that they found sources. The simulated new back-office folder exposed `Number(m)`, removing the table sort line made its exception stale, and a second identical finding on a different line remained unexcused.
