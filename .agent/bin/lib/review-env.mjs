// The Codex reviewer's own test environment (KIT-007). Started by the run.sh that
// dispatch.rb writes, from the task's worktree:
//
//   node review-env.mjs <run.sh pid> <ready file> -- <the reviewer's codex -c flags>
//   node review-env.mjs --clean        only removes; run.sh's second try
//
// It starts a Chromium the sandboxed reviewer can drive, proves that neither the
// sandbox nor that browser reaches the internet, and writes the browser's address
// to the ready file, or a line starting with FAILED. It then waits. When run.sh
// ends, however it ends, it closes the browser and removes what the round left:
// the reviewer's two databases, its temporary folder and e2e/scratch.
import { spawn, execFile } from 'node:child_process';
import { chmodSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
const [owner, readyFile, , ...codexFlags] = process.argv.slice(2);
const worktree = process.cwd();
const require = createRequire(join(worktree, 'package.json'));
const tmp = process.env.TMPDIR;
const databases = [process.env.POS_TEST_DB_NAME, process.env.POS_E2E_DB_NAME];

// Everything below deletes by these names, so they are checked first.
if (!/^\/private\/tmp\/rpos-review-[a-z0-9-]+$/.test(tmp ?? '')) throw new Error(`refusing TMPDIR ${tmp}`);
for (const name of databases) {
  if (!/^pos_review_[a-z0-9_]+$/.test(name ?? '')) throw new Error(`refusing database name ${name}`);
}

// The tests' own reading of db/dev.env, which refuses the development database.
const { serverTestEnv } = await import(pathToFileURL(join(worktree, 'apps/server/test/support/env.ts')).href);
const provisionUrl = serverTestEnv().PROVISION_DATABASE_URL;

async function dropDatabases() {
  const pg = require('pg');
  const client = new pg.Client({ connectionString: provisionUrl, connectionTimeoutMillis: 5000 });
  client.on('error', () => {}); // a lost connection also fails the query below
  await client.connect();
  try {
    for (const name of databases) await client.query(`DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
  } finally {
    await client.end().catch(() => {});
  }
}

// Each part is tried whatever happened to the others; what failed is returned.
async function clean() {
  const parts = {
    databases: dropDatabases,
    'temporary folder': () => rmSync(tmp, { recursive: true, force: true }),
    'e2e/scratch': () => rmSync(join(worktree, 'e2e/scratch'), { recursive: true, force: true }),
  };
  const failed = [];
  for (const [what, remove] of Object.entries(parts)) {
    try {
      await remove();
    } catch (err) {
      failed.push(`${what} (${err.message || err.code})`);
    }
  }
  return failed;
}

async function cleanAndExit(code) {
  const failed = await clean();
  if (failed.length > 0) console.error(`review-env: not cleaned: ${failed.join('; ')}`);
  process.exit(failed.length > 0 ? 1 : code);
}

// run.sh asks for this when the supervisor died or could not finish.
if (owner === '--clean') await cleanAndExit(0);

let browser;
let browserGone; // settles once, however and whenever the browser server ends
const within = (ms) => new Promise((r) => setTimeout(r, ms));
let ending = false;
async function end(code) {
  if (ending) return;
  ending = true;
  if (browser) {
    browser.stdin.end();
    await Promise.race([browserGone, within(5000)]);
    browser.kill('SIGKILL'); // does nothing if it has gone
    await Promise.race([browserGone, within(2000)]);
  }
  await cleanAndExit(code);
}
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
    browserGone = new Promise((r) => browser.once('exit', r).once('error', r));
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
  const { chromium } = require('playwright');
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
