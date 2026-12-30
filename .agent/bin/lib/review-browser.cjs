// Serves one Chromium on loopback for a sandboxed reviewer (KIT-007). Started by
// review-env.mjs under review-browser.sb. It lives as long as its stdin, so it
// goes when the supervisor goes, however that happens. Its one argument is not read
// here: it is the round's id, by which the clean-up knows this process.
const { createRequire } = require('node:module');
const { chromium } = createRequire(`${process.cwd()}/package.json`)('playwright');

chromium.launchServer({ host: '127.0.0.1' }).then(
  (server) => {
    const stop = () => server.close().finally(() => process.exit(0));
    process.stdin.on('end', stop).on('error', stop).resume();
    process.on('SIGTERM', stop);
    console.log(server.wsEndpoint());
  },
  (err) => {
    console.error(err.message);
    process.exit(1);
  }
);
