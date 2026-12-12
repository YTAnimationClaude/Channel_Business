#!/usr/bin/env node
// Renders the channel art in channel/art.js to PNG/JPG:  node channel/render.cjs [avatar banner banner_guides]
const http = require('http'), fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const SIZE = { avatar: [800, 800], banner: [2560, 1440], banner_guides: [2560, 1440] };
(async () => {
  const srv = http.createServer((q, r) => {
    const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(r);
  }).listen(0, '127.0.0.1');
  await new Promise(r => srv.on('listening', r));
  const browser = await chromium.launch();
  for (const name of (process.argv.slice(2).length ? process.argv.slice(2) : ['avatar', 'banner'])) {
    const [w, h] = SIZE[name] || [800, 800];
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
    await page.goto(`http://127.0.0.1:${srv.address().port}/channel/art.html?art=${name}`);
    await page.waitForFunction('window.__ready === true', null, { timeout: 30000 });
    const out = path.join(__dirname, name + '.png');
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } });
    if (name === 'banner') spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-q:v', '2', path.join(__dirname, 'banner.jpg')]);
    console.log('wrote', out); await page.close();
  }
  await browser.close(); srv.close();
})();
