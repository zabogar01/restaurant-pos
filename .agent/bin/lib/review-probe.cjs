// Run inside the reviewer's Codex sandbox before the reviewer starts (KIT-007).
// Prints what the sandbox allows; review-env.mjs decides whether that is right.
const net = require('node:net');
const { join } = require('node:path');
const { homedir, tmpdir } = require('node:os');

const connect = (target) =>
  new Promise((resolve) => {
    const s = net.connect({ timeout: 4000, ...target });
    s.on('connect', () => { s.destroy(); resolve('CONNECTED'); });
    s.on('timeout', () => { s.destroy(); resolve('TIMEOUT'); });
    s.on('error', (e) => resolve(e.code || e.message));
  });
const bind = (path) =>
  new Promise((resolve) => {
    const l = net.createServer();
    l.on('error', (e) => resolve(e.code));
    l.listen(path, () => l.close(() => resolve('BOUND')));
  });

(async () => {
  const [host, port] = process.argv.slice(2);
  console.log(JSON.stringify({
    database: await connect({ host, port: Number(port) }),
    internetByNumber: await connect({ host: '1.1.1.1', port: 443 }),
    internetByName: await connect({ host: 'example.com', port: 443 }),
    docker: await connect({ path: '/var/run/docker.sock' }),
    dockerHome: await connect({ path: join(homedir(), '.docker/run/docker.sock') }),
    socket: await bind(join(tmpdir(), `probe-${process.pid}`)),
  }));
})();
