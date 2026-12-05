// 1.5: cronômetro — duração exata pelos horários, pausa, interrupções, foco, ajuste, rascunho, outro aparelho
import { webkit, chromium, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const base = 'http://localhost:8765';
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const docs = async () => (await (await fetch(base + '/__db/all')).json()).docs;
const sessoes = async () => { const d = await docs(); const o = {}; for (const [k, v] of Object.entries(d)) if (k.startsWith('sessoes/')) Object.assign(o, v.sessoes); return o; };
const MIN = 60000, T0 = Date.UTC(2026, 10, 29, 21, 0, 0);   // 29/11/2026 18:00 em São Paulo
await fetch(base + '/__db/reset');
await fetch(base + '/__db/load', { method: 'POST', body: JSON.stringify({ 'disciplinas/SEM0169': { codigo: 'SEM0169', matriculada: true, em: 1 }, 'disciplinas/SET0184': { codigo: 'SET0184', matriculada: true, em: 1 } }) });
const wk = await webkit.launch(), cr = await chromium.launch();
const ctx = await wk.newContext({ ...devices['iPhone 13'], timezoneId: 'America/Sao_Paulo' });
await ctx.addInitScript(`window.__MOCK={db:true,relogioFixo:${T0}};` + mock);
const p = await ctx.newPage(); const erros = []; p.on('pageerror', e => erros.push(String(e))); p.on('console', m => m.type() === 'error' && erros.push(m.text()));
const av = ms => p.evaluate(x => window.__avancar(x), ms);
const rel = async () => (await p.textContent('#cr-rel')).trim();
const espera = (ms = 450) => p.waitForTimeout(ms);
await p.goto(base + '/#inicio'); await espera(900);
await p.click('[data-iniciar=""]'); await espera(250);
ok((await p.inputValue('#ti-d')) === 'SEM0169' || (await p.inputValue('#ti-d')) === 'SET0184', 'folha abre com uma matriculada escolhida');
await p.selectOption('#ti-d', 'SEM0169');
await p.click('#ti-f button[type=submit]'); await espera(200);
ok((await p.textContent('#ti-e')).includes('conteúdo'), 'conteúdo é obrigatório');
await p.fill('#ti-c', 'Diagrama de blocos'); await p.click('#ti-f button[type=submit]'); await espera(700);
ok((await p.evaluate(() => location.hash)) === '#cronometro' && (await rel()) === '00:00', 'inicia e abre o cronômetro em 00:00');
let a = (await docs())['app/ativa'];
ok(a && a.inicio === T0 && a.disciplina === 'SEM0169' && a.conteudo === 'Diagrama de blocos', 'sessão ativa gravada no banco com início, disciplina e conteúdo');
await av(25 * MIN); await espera(1200);
ok((await rel()) === '25:00', '25 min depois (sem nenhum tique no meio, como com o celular bloqueado): 25:00 → ' + await rel());
await p.click('[data-cr="pausa"]'); await espera();
ok((await p.textContent('#cr-st')).includes('pausada desde 18:25'), 'pausa: "pausada desde 18:25"');
await av(5 * MIN); await espera(1200);
ok((await rel()) === '25:00', 'pausada por 5 min: continua 25:00');
await p.click('[data-cr="retoma"]'); await espera();
await av(10 * MIN); await espera(1200);
ok((await rel()) === '35:00', 'retomada + 10 min: 35:00');
for (const k of ['int+', 'int+', 'int-', 'int+']) { await p.click(`[data-cr="${k}"]`); await espera(350); }
ok((await docs())['app/ativa'].interrupcoes === 2, 'interrupções: +1 +1 −1 +1 = 2 no banco');
// recarregar no meio (app fechado e aberto de novo)
await p.reload(); await espera(1200);
ok((await rel()) === '35:00', 'depois de recarregar a página a sessão continua: 35:00');
// barra em outras telas
await p.goto(base + '/#disciplinas'); await espera(700);
ok(await p.locator('#mini').isVisible() && (await p.textContent('#mini .rel')) === '35:00', 'barra do cronômetro aparece nas outras telas com o tempo');
// outro aparelho vê e pausa
const c2 = await cr.newContext({ viewport: { width: 1280, height: 860 }, timezoneId: 'America/Sao_Paulo' }); await c2.addInitScript(`window.__MOCK={db:true,relogioFixo:${T0 + 40 * MIN}};` + mock);
const q = await c2.newPage(); await q.goto(base + '/#cronometro'); await q.waitForTimeout(1200);
ok((await q.textContent('#cr-rel')).trim() === '35:00', 'computador vê a mesma sessão em 35:00');
await q.click('[data-cr="pausa"]'); await espera(900);
ok((await p.textContent('#mini')).includes('Retomar'), 'pausa feita no computador aparece no iPhone');
await q.click('[data-cr="retoma"]'); await espera(900);
await c2.close();
// encerrar
await p.goto(base + '/#cronometro'); await espera(500);
await p.click('[data-cr="fim"]'); await espera(300);
ok((await p.textContent('.folha .leituras')).includes('35min'), 'folha de encerrar mostra 35 min');
await p.click('#tf-ok'); await espera(200);
ok((await p.textContent('#tf-e')).includes('foco'), 'pede a nota de foco antes de salvar');
await p.click('[data-foco="4"]'); await p.click('#tf-ok'); await espera(900);
let ss = Object.values(await sessoes());
let s1 = ss.find(s => s.conteudo === 'Diagrama de blocos');
ok(s1 && s1.duracaoSeg === 2100 && s1.medidoSeg === 2100 && s1.pausaSeg === 300 && s1.pausas.length === 2, 'duração exata: 40 min de relógio − 5 min de pausa = 2100 s (' + (s1 && s1.duracaoSeg) + '; 2 pausas: a de 5 min e a de 0 s feita no computador)');
ok(s1 && s1.inicio === T0 && s1.fim === T0 + 40 * MIN && s1.dia === '2026-11-29', 'início 18:00, fim 18:40, dia 29/11');
ok(s1 && s1.disciplina === 'SEM0169' && s1.foco === 4 && s1.interrupcoes === 2 && !s1.ajustada, 'disciplina, foco 4 e 2 interrupções gravados');
ok(!(await docs())['app/ativa'] && (await p.evaluate(() => location.hash)) === '#inicio', 'sessão ativa some e volta ao Início');
ok((await p.textContent('#i-leit')).includes('35'), 'Início soma os 35 min de hoje');
// ajuste de duração (esqueceu ligado)
await p.click('[data-iniciar="SET0184"]'); await espera(250); await p.fill('#ti-c', 'Lista 2'); await p.click('#ti-f button[type=submit]'); await espera(600);
await av(90 * MIN); await espera(1100);
await p.click('[data-cr="fim"]'); await espera(300);
await p.fill('#tf-min', '0'); await p.click('[data-foco="2"]'); await p.click('#tf-ok'); await espera(200);
ok((await p.textContent('#tf-e')).includes('de 1 a 90'), 'duração fora de 1–90 min é recusada');
await p.fill('#tf-min', '60'); await p.click('#tf-ok'); await espera(900);
ss = Object.values(await sessoes()); const s2 = ss.find(s => s.conteudo === 'Lista 2');
ok(s2 && s2.duracaoSeg === 3600 && s2.medidoSeg === 5400 && s2.ajustada === true, 'ajuste: grava 60 min e guarda os 90 medidos (ajustada)');
// rascunho: tocou em Encerrar e o app fechou
await p.click('[data-iniciar="SEM0169"]'); await espera(250); await p.fill('#ti-c', 'Lugar das raízes'); await p.click('#ti-f button[type=submit]'); await espera(600);
await av(20 * MIN); await espera(1100);
await p.click('[data-cr="fim"]'); await espera(300);
await av(10 * MIN); await p.reload(); await espera(1300);
await p.goto(base + '/#inicio'); await espera(700);
ok(await p.getByText('Você tocou em Encerrar').isVisible(), 'Início avisa da sessão encerrada e não salva');
await p.click('[data-rasc="salvar"]'); await espera(300); await p.click('[data-foco="3"]'); await p.click('#tf-ok'); await espera(900);
ss = Object.values(await sessoes()); const s3 = ss.find(s => s.conteudo === 'Lugar das raízes');
ok(s3 && s3.duracaoSeg === 1200 && !(await docs())['app/ativa'], 'salva com 20 min (parou no toque em Encerrar, não no recarregar)');
// descartar
await p.click('[data-iniciar=""]'); await espera(250); await p.fill('#ti-c', 'teste descartar'); await p.click('#ti-f button[type=submit]'); await espera(600);
await p.click('[data-cr="descartar"]'); await espera(200); await p.getByRole('button', { name: 'Descartar', exact: true }).click(); await espera(700);
ok(!(await docs())['app/ativa'] && !Object.values(await sessoes()).some(s => s.conteudo === 'teste descartar'), 'descartar não grava nada');
ok(erros.length === 0, 'sem erros de console' + (erros.length ? ': ' + [...new Set(erros)].join(' | ') : ''));
await wk.close(); await cr.close();
