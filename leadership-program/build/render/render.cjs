// Renders the architectural studies in scenes.html to PNGs in ../../assets.
// Usage: node render/render.cjs   (from the build directory)
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(ROOT, '..', 'assets');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };

const SHOTS = [
  { scene: 'tower', w: 1200, h: 1500 },
  { scene: 'colonnade', w: 1400, h: 1500 },
];

(async () => {
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  }).listen(0);
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  fs.mkdirSync(OUT, { recursive: true });
  for (const s of SHOTS) {
    const page = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    page.on('console', m => console.log(`[${s.scene}]`, m.text()));
    page.on('pageerror', e => console.log(`[${s.scene}] error`, e.message));
    await page.goto(`http://localhost:${port}/render/scenes.html?scene=${s.scene}&w=${s.w}&h=${s.h}`);
    await page.waitForFunction(() => window.__done === true, null, { timeout: 120000 });
    const file = path.join(OUT, `render-${s.scene}.png`);
    await page.locator('canvas').screenshot({ path: file });
    console.log('wrote', file);
    await page.close();
  }
  await browser.close();
  server.close();
})();
