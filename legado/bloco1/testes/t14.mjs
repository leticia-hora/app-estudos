// 1.4: matrícula persiste (inclusive em outro aparelho); página da disciplina com as 5 abas a 1 toque
import { webkit, chromium, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const base = 'http://localhost:8765';
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const docs = async () => (await (await fetch(base + '/__db/all')).json()).docs;
await fetch(base + '/__db/reset');
await fetch(base + '/__db/load', { method: 'POST', body: JSON.stringify({ 'disciplinas/SEM0533': { codigo: 'SEM0533', nome: 'Métodos dos Elementos Finitos', periodo: 6, creditosAula: 4, creditosTrab: 1, ch: 90, manual: true, matriculada: true, desde: '2026-08-03', em: 1 } }) });
const wk = await webkit.launch(), cr = await chromium.launch();
const ctx = await wk.newContext({ ...devices['iPhone 13'] }); await ctx.addInitScript(mock);
const p = await ctx.newPage(); const erros = []; p.on('pageerror', e => erros.push(String(e))); p.on('console', m => m.type() === 'error' && erros.push(m.text()));
await p.goto(base + '/#disciplinas'); await p.waitForTimeout(900);
await p.click('[data-modo="todas"]');
for (const c of ['SET0184', 'SEM0169', 'SEL0410', 'SMA0304']) { await p.click(`label:has(input[data-mat="${c}"])`); await p.waitForTimeout(250); }
let d = await docs();
ok(['SET0184', 'SEM0169', 'SEL0410', 'SMA0304'].every(c => d['disciplinas/' + c] && d['disciplinas/' + c].matriculada), 'quatro matrículas gravadas no banco');
await p.reload(); await p.waitForTimeout(900);
ok((await p.$$eval('#c-lista .cod', c => c.map(x => x.textContent))).sort().join() === 'SEL0410,SEM0169,SEM0533,SET0184,SMA0304', 'depois de recarregar: Matriculadas mostra as 5 (4 do catálogo + a adicionada)');
await p.click('[data-modo="todas"]'); await p.click('label:has(input[data-mat="SMA0304"])'); await p.waitForTimeout(400);
ok((await docs())['disciplinas/SMA0304'].matriculada === false, 'desmarcar a qualquer momento grava no banco');
// outro aparelho vê a seleção
const c2 = await cr.newContext({ viewport: { width: 1280, height: 860 } }); await c2.addInitScript(mock); const q = await c2.newPage();
await q.goto(base + '/#disciplinas'); await q.waitForTimeout(900);
ok((await q.$$eval('#c-lista .cod', c => c.map(x => x.textContent))).sort().join() === 'SEL0410,SEM0169,SEM0533,SET0184', 'computador mostra as mesmas matrículas');
// página da disciplina e abas
await p.goto(base + '/#disciplinas'); await p.waitForTimeout(600);
await p.click('[data-modo="todas"]'); await p.click('a.c-nome[href="#set0184"]'); await p.waitForTimeout(500);
ok((await p.textContent('#dd-t')) === 'Mecânica dos Sólidos II' && (await p.evaluate(() => location.hash)) === '#set0184', 'abre a página pela lista (#set0184)');
const abas = await p.$$eval('#dd-abas a', a => a.map(x => x.textContent));
ok(abas.join() === 'Teoria,Vídeos,Questões,Revisão,Notas', 'abas: ' + abas.join(', '));
ok((await p.getAttribute('#dd-abas a[aria-current]', 'href')) === '#set0184-teoria', 'abre em Teoria');
await p.evaluate(() => window.scrollTo(0, 400)); const y0 = await p.evaluate(() => scrollY);
for (const [k, t] of [['notas', 'Provas e trabalhos'], ['questoes', 'Questões por nível'], ['revisao', 'Revisão espaçada'], ['videos', 'Playlist em português'], ['teoria', 'Teoria em camadas']]) {
  await p.click(`#dd-abas a[href="#set0184-${k}"]`); await p.waitForTimeout(150);
  ok((await p.textContent('#dd-aba h3')) === t && (await p.evaluate(() => location.hash)) === '#set0184-' + k, `1 toque em ${k}: mostra "${t}"`);
}
ok((await p.evaluate(() => scrollY)) === y0, 'trocar de aba não pula para o topo');
await p.goto(base + '/#sem0169-questoes'); await p.waitForTimeout(500);
ok((await p.textContent('#dd-aba h3')) === 'Questões por nível', 'link direto #sem0169-questoes abre a aba certa');
ok((await p.$$eval('#dd-info a', a => a.map(x => x.textContent))).includes('SEM0232'), 'requisito de SEM0169 (SEM0232, fraco) aparece com link');
await p.goto(base + '/#set0184'); await p.waitForTimeout(400);
const dep = await p.$$eval('#dd-info .duas > div:last-child a', a => a.map(x => x.textContent));
ok(dep.join() === 'SEM0241,SET0185', 'abre caminho para SEM0241 e SET0185');
await p.click('label:has(#dd-mat)'); await p.waitForTimeout(400);
ok((await docs())['disciplinas/SET0184'].matriculada === false && (await p.textContent('label:has(#dd-mat) span')) === 'Não matriculada', 'chave na página da disciplina grava e atualiza o rótulo');
await p.click('label:has(#dd-mat)'); await p.waitForTimeout(300);
// código fora do catálogo
await p.goto(base + '/#sem9999'); await p.waitForTimeout(400);
ok(await p.getByText('Esta disciplina não está no catálogo').isVisible(), '#sem9999: avisa que não está no catálogo');
await p.click('#dd-add'); await p.waitForTimeout(200);
ok((await p.inputValue('#ad-cod')) === 'SEM9999', 'oferece adicionar com o código já preenchido');
await p.keyboard.press('Escape');
// disciplina adicionada: remover
await p.goto(base + '/#sem0533'); await p.waitForTimeout(400);
ok((await p.textContent('#dd-t')) === 'Métodos dos Elementos Finitos', 'página da adicionada abre');
await p.click('#dd-rem'); await p.waitForTimeout(200); await p.getByRole('button', { name: 'Remover', exact: true }).click(); await p.waitForTimeout(600);
ok(!((await docs())['disciplinas/SEM0533']) && (await p.evaluate(() => location.hash)) === '#disciplinas', 'remover tira do banco e volta ao catálogo');
ok(erros.length === 0, 'sem erros de console' + (erros.length ? ': ' + erros.join(' | ') : ''));
await wk.close(); await cr.close();
