import { webkit, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const b = await webkit.launch();
for (const w of [360, 390, 430]) {
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: w, height: 800 } }); await ctx.addInitScript(mock);
  const p = await ctx.newPage(); await p.goto('http://localhost:8765/#sem0169'); await p.waitForTimeout(700);
  const r = await p.$$eval('#dd-abas a', as => as.map(a => { const b = a.getBoundingClientRect(); return [a.textContent, Math.round(b.left), Math.round(b.right), Math.round(b.height)]; }));
  const dentro = r.every(([, l, rt, h]) => l >= 0 && rt <= w && h >= 44);
  console.log((dentro ? '✅ ' : '❌ ') + w + 'px: as 5 abas cabem na tela, alvos ≥ 44 px ' + JSON.stringify(r.map(x => x[0] + ':' + x[1] + '-' + x[2])));
  await ctx.close();
}
await b.close();
