// Opens the built pages with the canvas runtime and clicks through the live 3D.
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs';
const S = '/home/claude/msia/', src = fs.readFileSync(S + 'r2/build.py', 'utf8');
const id = {}; for (const m of src.matchAll(/'(\w+)':'([0-9a-f]{32})'/g)) id[m[2]] = m[1];
const file = (k) => k === 'SCENE' ? S + 'scene/msia-scene.js' : k === 'LOGO' ? S + 'msia-logo.png' : k === 'JAMY' ? S + 'jamy.jpg' : k === 'ROBERT' ? S + 'robert.jpg' : fs.existsSync(S + 'stills/t-' + k + '.webp') ? S + 'stills/t-' + k + '.webp' : S + 'stills/' + k + '.webp';
const srv = http.createServer((q, r) => { const p = decodeURI(q.url.split('?')[0]); let f = p.startsWith('/_blob/') ? file(id[p.slice(7)]) : p.endsWith('support.js') ? '/opt/frame-emulator/run/type-v7e1c29s/artifact-type/dc-runtime.js' : S + 'project' + p;
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'image/webp' }); r.end(fs.readFileSync(f)); }).listen(8199);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const open = async (n, w = 1440, h = 960) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', (e) => console.log(n, 'ERR', e.message)); p.on('console', (m) => m.type() === 'error' && !/fonts|Failed to load/.test(m.text()) && console.log(n, m.text().slice(0, 200))); await p.goto('http://127.0.0.1:8199/' + n + '.dc.html'); await p.waitForTimeout(3500); return p; };
const shot = (p, n, full = false) => p.screenshot({ path: '/tmp/a/v-' + n + '.png', fullPage: full });
const only = process.argv[2] || 'all';
if (only !== 'phone') {
  let p = await open('Home'); await shot(p, 'home1'); await p.click('text="Cabin" >> nth=0'); await p.click('button:has-text("Colorado")'); await p.click('button:has-text("Car") >> nth=0'); await p.waitForTimeout(3500); await shot(p, 'home2');
  await p.click('text=Get a quote for this'); await p.waitForTimeout(4500); console.log(p.url()); await shot(p, 'q-carry'); console.log('H', await p.evaluate(() => document.documentElement.scrollHeight)); await p.close();
  p = await open('HomeInsurance'); await p.click('text=Your things'); await p.waitForTimeout(3500); await shot(p, 'hi-things'); await p.click('text=You can’t live there'); await p.waitForTimeout(3500); await shot(p, 'hi-away'); await p.close();
  p = await open('BuyingAHome'); await shot(p, 'b1'); await p.click('button:has-text("Inspection")'); await p.waitForTimeout(3500); await shot(p, 'b2'); await p.click('button:has-text("Keys")'); await p.waitForTimeout(4000); await shot(p, 'b5'); await p.close();
  p = await open('Quote', 1440, 900); await p.click('text=Manufactured home'); await p.click('text=Next'); await p.waitForTimeout(500); await p.click('text=A truck'); await p.click('text=Next'); await p.click('text=Colorado'); await p.fill('input', '80002'); await p.waitForTimeout(3000); await shot(p, 'q3'); await p.click('text=Next'); await p.fill('input >> nth=0', 'Sam Lee'); await p.fill('input >> nth=1', '7015550100'); await shot(p, 'q4'); await p.click('text=Ask for my quote'); await p.waitForTimeout(3500); await shot(p, 'q5'); await p.close();
}
for (const n of ['Home', 'HomeInsurance', 'BuyingAHome', 'Team', 'Quote']) { const p = await open(n, 390, 844); console.log(n, 'phone overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await shot(p, 'm-' + n, true); await p.close(); const d = await open(n, 1440, 900); console.log(n, 'height', await d.evaluate(() => document.documentElement.scrollHeight)); await d.close(); }
await b.close(); srv.close();
