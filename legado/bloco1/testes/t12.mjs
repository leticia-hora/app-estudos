// 1.2: banco, persistência, outro aparelho, leitura "pelo Claude" (servidor) e backup exporta/restaura
import { webkit, chromium, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const base = 'http://localhost:8765';
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const db = async () => (await (await fetch(base + '/__db/all')).json()).docs;
const op = (o) => fetch(base + '/__db/op', { method: 'POST', body: JSON.stringify(o) }).then(r => r.json());
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
await fetch(base + '/__db/reset');
await op({ op: 'set', path: 'app/teste', data: { claude: { texto: 'Registro de teste gravado pelo Claude', em: '2026-11-29T18:30:00-03:00' } } });

const wk = await webkit.launch(), cr = await chromium.launch();
const ctxA = await wk.newContext({ ...devices['iPhone 13'] }); await ctxA.addInitScript(mock);
const ctxB = await cr.newContext({ viewport: { width: 1280, height: 860 } }); await ctxB.addInitScript(mock);
const A = await ctxA.newPage(), B = await ctxB.newPage();
const erros = []; for (const p of [A, B]) { p.on('pageerror', e => erros.push(String(e))); p.on('console', m => m.type() === 'error' && erros.push(m.text())); }

await A.goto(base + '/#dados'); await A.waitForTimeout(900);
ok(await A.getByText('Registro de teste gravado pelo Claude').isVisible(), 'iPhone vê o registro gravado pelo Claude');
ok((await A.locator('#sinc').getAttribute('data-s')) === 'db', 'indicador do banco: conectado');
await A.click('#d-marca'); await A.waitForTimeout(600);
ok(await A.getByText('Este aparelho', { exact: true }).isVisible(), 'iPhone grava a própria marca');
await A.reload(); await A.waitForTimeout(900);
ok(await A.getByText('Este aparelho', { exact: true }).isVisible(), 'marca do iPhone sobrevive a recarregar a página');

await B.goto(base + '/#dados'); await B.waitForTimeout(900);
ok(await B.getByText('Registro de teste gravado pelo Claude').isVisible(), 'computador vê o registro do Claude');
ok(await B.getByText('Outro aparelho', { exact: true }).first().isVisible(), 'computador vê a marca do iPhone (outro aparelho)');
await B.click('#d-marca'); await A.waitForTimeout(900);
ok((await A.getByText('Outro aparelho', { exact: true }).count()) >= 1, 'iPhone vê a marca do computador ao vivo');
const t = (await db())['app/teste'];
ok(t && Object.keys(t.aparelhos || {}).length === 2 && t.claude, 'leitura direta do banco (como o Claude lê): 2 aparelhos + registro do Claude');

// backup: dados de exemplo -> exporta -> estraga -> importa -> confere
await op({ op: 'set', path: 'disciplinas/SEM0169', data: { codigo: 'SEM0169', matriculada: true, desde: '2026-11-29', em: 1 } });
await op({ op: 'set', path: 'sessoes/2026-11', data: { mes: '2026-11', sessoes: { s1: { id: 's1', disciplina: 'SEM0169', conteudo: 'teste', inicio: 1764450000000, fim: 1764451800000, dia: '2026-11-29', duracaoSeg: 1800, pausas: [], pausaSeg: 0, interrupcoes: 1, foco: 4, doc: '2026-11' } } } });
await op({ op: 'set', path: 'app/config', data: { metas: [{ desde: '0000-00-00', min: 30 }], em: 1 } });
await A.waitForTimeout(700);
const antes = await db();
await A.click('#d-exp'); await A.waitForTimeout(400);
const dl = await A.evaluate(() => window.__downloads);
ok(dl.length === 1 && /^app-estudos-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl[0].filename), 'exporta arquivo ' + (dl[0] && dl[0].filename));
const bk = JSON.parse(dl[0].data);
ok(bk.sessoes['2026-11'].sessoes.s1.duracaoSeg === 1800 && bk.disciplinas.SEM0169.matriculada && bk.config.metas[0].min === 30, 'backup contém sessões, disciplinas e metas');
await op({ op: 'delete', path: 'sessoes/2026-11' });
await op({ op: 'set', path: 'disciplinas/SEM0169', data: { codigo: 'SEM0169', matriculada: false, em: 2 } });
await A.waitForTimeout(600);
await A.setInputFiles('#d-arq', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(dl[0].data) });
await A.waitForTimeout(400);
ok(await A.getByText('Restaurar este backup?').isVisible(), 'pede confirmação com o resumo do backup');
await A.getByRole('button', { name: 'Restaurar' }).click();
await A.waitForTimeout(1500);
const depois = await db();
for (const k of ['sessoes/2026-11', 'disciplinas/SEM0169', 'app/config']) ok(JSON.stringify(depois[k]) === JSON.stringify(antes[k]), 'restaurado igual ao original: ' + k);
ok(await A.getByText('Backup restaurado').first().isVisible(), 'avisa que restaurou');
// arquivo inválido
await A.setInputFiles('#d-arq', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"oi":1}') });
await A.waitForTimeout(300);
ok((await A.locator('#d-bk-st').textContent()).includes('não é um backup'), 'recusa arquivo que não é backup');
ok(erros.length === 0, 'sem erros de console' + (erros.length ? ': ' + erros.join(' | ') : ''));

// sem banco: aviso e botão desligado
const ctxC = await wk.newContext({ ...devices['iPhone 13'] }); await ctxC.addInitScript('window.__MOCK={db:false};' + mock);
const C = await ctxC.newPage(); await C.goto(base + '/#dados'); await C.waitForTimeout(700);
ok(await C.locator('#aviso').isVisible() && await C.locator('#d-marca').isDisabled(), 'sem banco: avisa e desliga a gravação');
await wk.close(); await cr.close();
