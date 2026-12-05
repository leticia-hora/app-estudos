// Verificação visual: rotas × larguras × temas; mede estouro horizontal e erros de console; gera pranchas.
// Uso: node visual.mjs <url_base> <saida> <rotas separadas por vírgula> [db=0|1] [seed.json]
import { webkit, chromium, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import sharp from '/opt/npm-tools/node_modules/sharp/dist/index.mjs';
import fs from 'node:fs';

const [base, out, rotasArg, dbArg = '1', seed] = process.argv.slice(2);
const rotas = rotasArg.split(',');
fs.mkdirSync(out, { recursive: true });
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const alvos = [
  { nome: 'wk360', bt: webkit, ctx: { ...devices['iPhone 13'], viewport: { width: 360, height: 740 } } },
  { nome: 'wk390', bt: webkit, ctx: { ...devices['iPhone 13'] } },
  { nome: 'wk430', bt: webkit, ctx: { ...devices['iPhone 13'], viewport: { width: 430, height: 932 } } },
  { nome: 'cr1280', bt: chromium, ctx: { viewport: { width: 1280, height: 860 } } },
];
const temas = ['light', 'dark'];
const problemas = [];
if (seed) await fetch(base + '/__db/load', { method: 'POST', body: fs.readFileSync(seed, 'utf8') });
for (const a of alvos) {
  const b = await a.bt.launch();
  for (const tema of temas) {
    const ctx = await b.newContext({ ...a.ctx, colorScheme: tema });
    await ctx.addInitScript(`window.__MOCK={db:${dbArg === '1'}};` + mock);
    const p = await ctx.newPage();
    const erros = [];
    p.on('pageerror', e => erros.push(String(e)));
    p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
    for (const r of rotas) {
      await p.goto(base + '/#' + r, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(700);
      const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight,
        largos: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > document.documentElement.clientWidth + 1 && !e.closest('.nav,.corrente,.abas,.tex-bloco,.scroll,.katex-mathml'); }).slice(0, 5).map(e => e.tagName + '.' + e.className) }));
      if (m.sw > m.cw || m.largos.length) problemas.push(`${a.nome}/${tema}/#${r}: estouro ${m.sw}>${m.cw} ${m.largos.join(' ')}`);
      await p.screenshot({ path: `${out}/${a.nome}-${tema}-${r}.png`, fullPage: true });
    }
    if (erros.length) problemas.push(`${a.nome}/${tema}: erros: ${[...new Set(erros)].join(' | ').slice(0, 600)}`);
    await ctx.close();
  }
  await b.close();
}
// pranchas: por rota, as 4 larguras lado a lado (claro em cima, escuro embaixo), reduzidas
for (const r of rotas) {
  const linhas = [];
  for (const tema of temas) {
    const ims = [];
    for (const a of alvos) {
      const f = `${out}/${a.nome}-${tema}-${r}.png`;
      const meta = await sharp(f).metadata();
      const alt = Math.min(meta.height, a.nome.startsWith('cr') ? 1400 : 2400);
      ims.push(await sharp(f).extract({ left: 0, top: 0, width: meta.width, height: alt }).resize({ width: a.nome.startsWith('cr') ? 640 : 300 }).png().toBuffer());
    }
    const ms = await Promise.all(ims.map(i => sharp(i).metadata()));
    const W = ms.reduce((s, m) => s + m.width + 12, 0), Hh = Math.max(...ms.map(m => m.height));
    let x = 0; const comp = ims.map((i, k) => { const c = { input: i, left: x, top: 0 }; x += ms[k].width + 12; return c; });
    linhas.push({ buf: await sharp({ create: { width: W, height: Hh, channels: 3, background: '#888' } }).composite(comp).png().toBuffer(), W, Hh });
  }
  const W = Math.max(...linhas.map(l => l.W)), Hh = linhas.reduce((s, l) => s + l.Hh + 12, 0);
  let y = 0; const comp = linhas.map(l => { const c = { input: l.buf, left: 0, top: y }; y += l.Hh + 12; return c; });
  await sharp({ create: { width: W, height: Hh, channels: 3, background: '#888' } }).composite(comp).png().toFile(`${out}/prancha-${r}.png`);
}
console.log(problemas.length ? 'PROBLEMAS:\n' + problemas.join('\n') : 'sem estouro horizontal nem erros de console');
