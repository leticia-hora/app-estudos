// 1.6: corrente, totais e histórico editável na tela batem com a conta feita à mão
import { webkit, devices } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import { T0, seed, mao } from './dados16.mjs';
const base = 'http://localhost:8765';
const mock = fs.readFileSync(new URL('./mock-claude.js', import.meta.url), 'utf8');
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const docs = async () => (await (await fetch(base + '/__db/all')).json()).docs;
await fetch(base + '/__db/reset');
await fetch(base + '/__db/load', { method: 'POST', body: JSON.stringify(seed()) });
const b = await webkit.launch();
const ctx = await b.newContext({ ...devices['iPhone 13'], timezoneId: 'America/Sao_Paulo' });
await ctx.addInitScript(`window.__MOCK={db:true,relogioFixo:${T0}};` + mock);
const p = await ctx.newPage(); const erros = []; p.on('pageerror', e => erros.push(String(e))); p.on('console', m => m.type() === 'error' && erros.push(m.text()));
const esp = (ms = 500) => p.waitForTimeout(ms);
const leit = async () => Object.fromEntries(await p.$$eval('#p-leit .leitura', ls => ls.map(l => [l.querySelector('.rot').textContent, l.querySelector('.val').textContent.replace(/\s+/g, '')])));
const elos = () => p.$$eval('#p-cor .corrente svg rect', rs => rs.map(r => r.getAttribute('stroke') + '|' + (r.getAttribute('stroke-dasharray') || '')));
await p.goto(base + '/#desempenho'); await esp(1000);
let L = await leit();
ok(L['Sequência'] === '3dias' && L['Recorde'] === '5dias' && L['Elos quebrados'] === '3' && L['Meta diária'] === '45min', 'leituras: sequência 3, recorde 5, quebrados 3, meta 45 → ' + JSON.stringify(L));
ok((await p.textContent('#p-cor-t')) === '10 de 14 dias desde 16/11/2026', 'cabeçalho da corrente: ' + await p.textContent('#p-cor-t'));
let e = await elos();
ok(e.length === 14 && e.filter(x => x.startsWith('var(--ink)|')).length === 10 && e.filter(x => x === 'var(--linha)|7 5').length === 3 && e.filter(x => x === 'var(--lar)|3 3').length === 1, `corrente desenhada: 14 elos = 10 fechados, 3 quebrados, hoje em aberto`);
const barras = async () => Object.fromEntries(await p.$$eval('#p-mat .barras li', ls => ls.map(l => [l.querySelector('b').textContent, l.querySelector('.v').textContent])));
ok(JSON.stringify(await barras()) === JSON.stringify({ SEM0169: '2 h 30', 'ID-1': '2 h', SET0184: '1 h 05' }) && (await p.textContent('#p-mat p')).includes('5 h 35') && (await p.textContent('#p-mat p')).includes('7 sessões'), '7 dias: SEM0169 2 h 30, ID-1 2 h, SET0184 1 h 05; total 5 h 35 em 7 sessões');
await p.click('[data-jan="0"]'); await esp(200);
ok(JSON.stringify(await barras()) === JSON.stringify({ SEM0169: '4 h 29', SET0184: '2 h 26', 'ID-1': '2 h 15' }) && (await p.textContent('#p-mat p')).includes('9 h 10') && (await p.textContent('#p-mat p')).includes('14 sessões'), 'Tudo: 4 h 29, 2 h 26, 2 h 15; total 9 h 10 em 14 sessões');
const grupos = await p.$$eval('#p-hist .grupo', gs => gs.map(g => g.textContent.replace(/\s+/g, ' ').trim()));
ok(grupos.length === 13 && grupos[0].includes('20 min') && grupos[0].includes('em aberto') && grupos.some(g => g.includes('25 de nov') && g.includes('elo quebrado')) && grupos.some(g => g.includes('21 de nov') && g.includes('35 min') && g.includes('elo fechado')), 'histórico em 13 dias; 29/11 em aberto, 25/11 quebrado, 21/11 com 35 min fechado');
// editar: 25/11 de 44 para 45 min fecha o elo
await p.click('[data-sessao="s10"]'); await esp(250);
ok((await p.inputValue('#ed-min')) === '44' && (await p.inputValue('#ed-dia')) === '2026-11-25', 'edição abre com 44 min em 25/11');
await p.fill('#ed-min', '45'); await p.click('#ed-f button[type=submit]'); await esp(900);
L = await leit();
ok(L['Sequência'] === '9dias' && L['Recorde'] === '9dias' && L['Elos quebrados'] === '2', 'depois da edição (à mão: 20 a 28 = 9 seguidos, quebrados 18 e 19): ' + JSON.stringify(L));
// apagar e desfazer
await p.click('[data-sessao="s10"]'); await esp(250); await p.click('#ed-apagar'); await esp(900);
L = await leit();
ok(L['Sequência'] === '3dias' && L['Elos quebrados'] === '3', 'apagar a sessão de 25/11 volta a quebrar o elo');
await p.click('#toast button'); await esp(900);
L = await leit();
ok(L['Sequência'] === '9dias', 'desfazer devolve a sessão');
// registrar à mão: 19/11, 30 min
await p.click('#p-add'); await esp(250);
await p.selectOption('#ed-d', 'SEM0169'); await p.fill('#ed-c', 'Revisão para a P1'); await p.fill('#ed-dia', '2026-11-19'); await p.fill('#ed-h', '10:00'); await p.fill('#ed-min', '30');
await p.click('#ed-f [data-foco="3"]'); await p.click('#ed-f button[type=submit]'); await esp(900);
L = await leit();
ok(L['Sequência'] === '10dias' && L['Recorde'] === '10dias' && L['Elos quebrados'] === '1', 'sessão registrada em 19/11 (à mão: 19 a 28 = 10 seguidos, só 18 quebrado): ' + JSON.stringify(L));
const man = Object.values((await docs())['sessoes/2026-11'].sessoes).find(s => s.conteudo === 'Revisão para a P1');
ok(man && man.manual && man.dia === '2026-11-19' && man.duracaoSeg === 1800 && man.foco === 3, 'registro à mão gravado como manual, 19/11, 30 min, foco 3');
// dia no futuro é recusado
await p.click('#p-add'); await esp(250); await p.fill('#ed-c', 'x futuro'); await p.fill('#ed-dia', '2026-11-30'); await p.click('#ed-f button[type=submit]'); await esp(200);
ok((await p.textContent('#ed-e')).includes('depois de hoje'), 'dia depois de hoje é recusado'); await p.keyboard.press('Escape');
// meta: 20 min a partir de hoje fecha o elo de hoje sem mexer no passado
await p.fill('#p-min', '20'); await p.click('#p-meta button[type=submit]'); await esp(900);
L = await leit();
const cfg = (await docs())['app/config'];
ok(L['Meta diária'] === '20min' && L['Sequência'] === '11dias' && L['Elos quebrados'] === '1', 'meta 20 hoje: hoje fecha (20 min), sequência 11, passado intacto → ' + JSON.stringify(L));
ok(JSON.stringify(cfg.metas) === JSON.stringify([{ desde: '0000-00-00', min: 30 }, { desde: '2026-11-25', min: 45 }, { desde: '2026-11-29', min: 20 }]), 'histórico de metas gravado: 30 → 45 (25/11) → 20 (29/11)');
// mover sessão de mês
await p.click('[data-sessao="s1"]'); await esp(250); await p.fill('#ed-dia', '2026-10-31'); await p.click('#ed-f button[type=submit]'); await esp(900);
let d = await docs();
ok(d['sessoes/2026-10'] && d['sessoes/2026-10'].sessoes.s1 && d['sessoes/2026-11'].sessoes.s1.apagada === true, 'mudar a data para outubro move a sessão para sessoes/2026-10');
ok((await p.$$eval('[data-sessao="s1"]', x => x.length)) === 1, 'a sessão aparece uma vez só no histórico');
await p.click('[data-sessao="s1"]'); await esp(250); await p.fill('#ed-dia', '2026-11-16'); await p.click('#ed-f button[type=submit]'); await esp(900);
d = await docs();
ok(d['sessoes/2026-11'].sessoes.s1.apagada === false && d['sessoes/2026-10'].sessoes.s1.apagada === true && (await p.$$eval('[data-sessao="s1"]', x => x.length)) === 1, 'e volta para novembro sem duplicar');
// Início conta igual
await p.goto(base + '/#inicio'); await esp(700);
const li = await p.$$eval('#i-leit .val', v => v.map(x => x.textContent.replace(/\s+/g, '')));
ok(li[0] === '20min' && li[1] === '20min' && li[2] === '11dias', 'Início: hoje 20 min, meta 20, sequência 11 → ' + li.join(' | '));
ok((await p.$$eval('#i-cor .corrente svg rect', r => r.length)) === 14, 'Início mostra os últimos 14 elos');
ok(erros.length === 0, 'sem erros de console' + (erros.length ? ': ' + [...new Set(erros)].join(' | ') : ''));
await b.close();
