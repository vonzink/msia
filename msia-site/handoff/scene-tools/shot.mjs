// Renders stills. usage: node shot.mjs out.png w h '{"home":"house"}' [...]
import { chromium } from 'playwright-core';
import fs from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const jobs = JSON.parse(fs.readFileSync(process.argv[2]));
const js = fs.readFileSync('msia-scene.js', 'utf8');
for (const j of jobs) {
  const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
  await p.setContent(`<body style="margin:0"><div style="width:${j.w}px;height:${j.h}px"><canvas style="width:100%;height:100%;display:block"></canvas></div>`);
  await p.addScriptTag({ content: js });
  await p.evaluate((s) => { window.s = new MSIAScene(document.querySelector('canvas'), s); }, j.s);
  await p.waitForFunction(() => window.s.paint.done, null, { timeout: 900000 }); await p.waitForTimeout(100);
  await p.screenshot({ path: j.o, type: j.o.endsWith('jpg') ? 'jpeg' : 'png', ...(j.o.endsWith('jpg') ? { quality: 88 } : {}) });
  await p.close();
}
await b.close();
