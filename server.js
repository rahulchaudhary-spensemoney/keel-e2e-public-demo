const http = require('node:http');

const PORT = Number(process.env.PORT || 3080);
const RELEASE = 'v3';

const server = http.createServer((req, res) => {
  if (req.url === '/health' || req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ok: true,
      app: 'keel-e2e-public-demo',
      visibility: 'public',
      release: RELEASE,
      banner: process.env.APP_BANNER || null,
      port: PORT,
      timestamp: new Date().toISOString(),
    }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>Keel Public Repo E2E</title></head>
  <body style="font-family:system-ui,sans-serif;padding:40px;max-width:680px;margin:0 auto">
    <h1>Keel Public GitHub Repo — Live (${RELEASE})</h1>
    <p>Repository: <code>https://github.com/rahulchaudhary-spensemoney/keel-e2e-public-demo</code></p>
    <p>Visibility: <strong>Public</strong> · Health endpoint: <a href="/health">/health</a></p>
  </body>
</html>`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`keel-e2e-public-demo (${RELEASE}) listening on 0.0.0.0:${PORT}`);
});
