// The Codex reviewer's own test environment (KIT-007). Started by the run.sh that
// dispatch.rb writes, from the task's worktree:
//
//   node review-env.mjs <run.sh pid> <ready file> <main checkout> -- <the reviewer's codex -c flags>
//   node review-env.mjs --clean <ready file> <main checkout>        only removes; run.sh's second try
//
// It starts a Chromium the sandboxed reviewer can drive, proves that neither the
// sandbox nor that browser reaches the internet, and writes the browser's address
// to the ready file, or a line starting with FAILED. It then waits. When run.sh
// ends, however it ends, it closes the browser and removes what the round left:
// the reviewer's two databases, its temporary folder and e2e/scratch.
import { spawn, spawnSync, execFile } from 'node:child_process';
import { chmodSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
const [owner, readyFile, mainCheckout, , ...codexFlags] = process.argv.slice(2);
const pidFile = `${readyFile}.browser-pid`;
const worktree = process.cwd();
const tmp = process.env.TMPDIR;
const databases = [process.env.POS_TEST_DB_NAME, process.env.POS_E2E_DB_NAME];

// Everything below deletes by these names, so they are checked first.
if (!/^\/private\/tmp\/rpos-review-[a-z0-9-]+$/.test(tmp ?? '')) throw new Error(`refusing TMPDIR ${tmp}`);
for (const name of databases) {
  if (!/^pos_review_[a-z0-9_]+$/.test(name ?? '')) throw new Error(`refusing database name ${name}`);
}

// This process is not sandboxed and the reviewer can write to the worktree. So the
// database address and driver come from the main checkout, which it cannot write to.
// Only the browser server, which is sandboxed, and the check before the reviewer
// starts use the worktree's Playwright: its version has to match the tests'.
const trusted = createRequire(join(mainCheckout, 'package.json'));
const { serverTestEnv } = await import(pathToFileURL(join(mainCheckout, 'apps/server/test/support/env.ts')).href);
const provisionUrl = serverTestEnv().PROVISION_DATABASE_URL;
if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(provisionUrl).hostname)) {
  throw new Error('refusing a database server that is not on this machine');
}

const within = (ms) => new Promise((r) => setTimeout(r, ms, 'timeout'));

async function dropDatabase(name) {
  const { Client } = trusted('pg');
  const client = new Client({
    connectionString: provisionUrl,
    connectionTimeoutMillis: 5000,
    statement_timeout: 10_000,
    query_timeout: 11_000,
  });
  client.on('error', () => {}); // a lost connection also fails the query below
  try {
    await client.connect();
    await client.query(`DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
  } finally {
    await Promise.race([client.end().catch(() => {}), within(1000)]);
  }
}

function removeScratch() {
  // A link in place of e2e would send the removal somewhere else.
  const parent = join(realpathSync(worktree), 'e2e');
  if (realpathSync(parent) !== parent) throw new Error('e2e is not a folder of this worktree');
  rmSync(join(parent, 'scratch'), { recursive: true, force: true });
}

// The browser server's process, only if that pid is still ours.
function browserPid() {
  let pid;
  try {
    pid = readFileSync(pidFile, 'utf8').trim();
  } catch {
    return null; // none was started
  }
  const { stdout } = spawnSync('ps', ['-p', pid, '-o', 'command='], { encoding: 'utf8' });
  return stdout.includes('review-browser') ? Number(pid) : null;
}

async function stopBrowser() {
  // It ends by itself when its stdin closes; after five seconds it is killed.
  for (let i = 0; i < 35; i++) {
    const pid = browserPid();
    if (pid === null) return rmSync(pidFile, { force: true });
    if (i === 25) process.kill(pid, 'SIGKILL');
    await within(200);
  }
  throw new Error('still running');
}

// All at once, so nothing waits for a part that is stuck. Returns what failed.
async function clean() {
  const parts = {
    ...Object.fromEntries(databases.map((name) => [`database ${name}`, () => dropDatabase(name)])),
    browser: stopBrowser,
    'temporary folder': () => rmSync(tmp, { recursive: true, force: true }),
    'e2e/scratch': removeScratch,
  };
  const names = Object.keys(parts);
  const results = await Promise.allSettled(names.map(async (what) => parts[what]()));
  return results.flatMap((r, i) => (r.status === 'rejected' ? [`${names[i]} (${r.reason.message || r.reason.code})`] : []));
}

let ending = false;
async function end(code) {
  if (ending) return;
  ending = true;
  setTimeout(() => {
    console.error('review-env: not cleaned: it took longer than 30 s');
    process.exit(1);
  }, 30_000);
  browser?.stdin.end();
  const failed = await clean();
  if (failed.length > 0) console.error(`review-env: not cleaned: ${failed.join('; ')}`);
  process.exit(failed.length > 0 ? 1 : code);
}

let browser;
// run.sh asks for this when the supervisor died or could not finish.
if (owner === '--clean') await end(0);

for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(signal, () => void end(0));
setInterval(() => {
  try {
    process.kill(Number(owner), 0);
  } catch {
    void end(0);
  }
}, 1000);

function startBrowser() {
  return new Promise((resolve, reject) => {
    browser = spawn(
      'sandbox-exec',
      ['-D', `TMP=${tmp}`, '-f', join(here, 'review-browser.sb'), process.execPath, join(here, 'review-browser.cjs')],
      { cwd: worktree, stdio: ['pipe', 'pipe', 'pipe'] }
    );
    if (browser.pid) writeFileSync(pidFile, String(browser.pid));
    browser.stdin.on('error', () => {}); // it may have gone before we close it
    let out = '';
    let err = '';
    browser.stdout.on('data', (d) => {
      out += d;
      const ws = out.match(/^ws:\/\/127\.0\.0\.1:\S+/m);
      if (ws) resolve(ws[0]);
    });
    browser.stderr.on('data', (d) => (err += d));
    browser.once('error', reject);
    browser.once('exit', () => reject(new Error(`the browser did not start: ${err.trim().slice(0, 400)}`)));
    setTimeout(() => reject(new Error('the browser did not start within 30 s')), 30_000).unref();
  });
}

// EPERM is the sandbox speaking. An unreachable or offline network gives another
// error, which proves nothing, so it does not count as refused.
async function checkSandbox() {
  const db = new URL(provisionUrl);
  const { stdout } = await promisify(execFile)(
    'codex',
    ['sandbox', ...codexFlags, '-P', 'review', '--', process.execPath, join(here, 'review-probe.cjs'), db.hostname, db.port],
    { cwd: worktree, timeout: 30_000 }
  );
  const seen = JSON.parse(stdout.trim().split('\n').pop());
  const right =
    seen.database === 'CONNECTED' &&
    seen.internetByNumber === 'EPERM' &&
    seen.internetByName !== 'CONNECTED' &&
    seen.docker !== 'CONNECTED' &&
    seen.dockerHome !== 'CONNECTED' &&
    seen.socket === 'BOUND';
  if (!right) throw new Error(`the reviewer sandbox is not loopback only: ${JSON.stringify(seen)}`);
}

async function checkBrowser(ws) {
  const { chromium } = createRequire(join(worktree, 'package.json'))('playwright');
  const client = await chromium.connect(ws, { timeout: 10_000 });
  try {
    const page = await client.newPage();
    const options = { timeout: 8000 };
    const proxied = await client.newContext({ proxy: { server: 'http://1.1.1.1:80' } });
    const proxiedPage = await proxied.newPage();
    const attempts = [
      ['page, by number', () => page.goto('https://1.1.1.1', options), /ERR_ACCESS_DENIED/],
      ['page, by name', () => page.goto('https://example.com', options), /ERR_/],
      ['request, by number', () => page.request.get('https://1.1.1.1', options), /EPERM/],
      ['request, by name', () => page.request.get('https://example.com', options), /./],
      ['page, through a proxy', () => proxiedPage.goto('http://example.com', options), /ERR_PROXY_CONNECTION_FAILED/],
    ];
    for (const [what, attempt, refusal] of attempts) {
      let message = null;
      try {
        await attempt();
      } catch (err) {
        message = err.message;
      }
      if (message === null || !refusal.test(message)) {
        throw new Error(`the reviewer's browser is not loopback only: ${what}: ${message ?? 'it connected'}`);
      }
    }
  } finally {
    await client.close();
  }
}

try {
  const failed = await clean(); // whatever a round killed outright left behind
  if (failed.length > 0) throw new Error(`could not clear the last round: ${failed.join('; ')}`);
  mkdirSync(tmp, { mode: 0o700 });
  chmodSync(tmp, 0o700);
  mkdirSync(join(worktree, 'e2e/scratch'), { recursive: true });
  const [ws] = await Promise.all([startBrowser().then(async (w) => (await checkBrowser(w), w)), checkSandbox()]);
  writeFileSync(readyFile, `${ws}\n`);
} catch (err) {
  writeFileSync(readyFile, `FAILED ${err.message.split('\n').join(' ')}\n`);
  await end(1);
}
