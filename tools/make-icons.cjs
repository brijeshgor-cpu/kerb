// Renders tools/icon.html to the PNG icons: node tools/make-icons.cjs (needs Playwright).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); }).listen(8779);
(async () => {
  const b = await chromium.launch();
  for (const [n, name] of [[1024, 'icon-1024.png'], [512, 'icon-512.png'], [192, 'icon-192.png'], [180, 'apple-touch-icon.png'], [32, 'favicon-32.png']]) {
    const pg = await b.newPage();
    pg.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
    await pg.goto(`http://localhost:8779/tools/icon.html?size=${n}`); await pg.waitForFunction(() => document.title === 'ready');
    const png = await pg.evaluate(() => document.getElementById('c').toDataURL('image/png').split(',')[1]);
    fs.writeFileSync(path.join(root, 'icons', name), Buffer.from(png, 'base64')); console.log('icons/' + name); await pg.close();
  }
  await b.close(); srv.close();
})();
