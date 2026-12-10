// confere as funções puras (app/core/calc.js) com as contas feitas à mão. Migrado do Bloco 1 (t16calc.mjs).
import * as Calc from '../app/core/calc.js';
import { seed, mao } from './dados16.mjs';
process.env.TZ = 'America/Sao_Paulo';
const d = seed(), ses = Object.values(d['sessoes/2026-11'].sessoes), metas = d['app/config'].metas;
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const c = Calc.corrente(ses, metas, '2026-11-29');
ok(c.atual === mao.atual && c.recorde === mao.recorde && c.quebrados === mao.quebrados && c.fechados === mao.fechados && c.dias.length === mao.dias, `corrente: atual ${c.atual}, recorde ${c.recorde}, quebrados ${c.quebrados}, fechados ${c.fechados} de ${c.dias.length} dias`);
ok(c.dias.map(x => x.hoje ? 'H' : x.elo ? '1' : '0').join('') === '1100111110111H', 'dia a dia: ' + c.dias.map(x => x.hoje ? 'H' : x.elo ? '1' : '0').join(''));
const tudo = Object.fromEntries(Calc.porDisciplina(ses).map(x => [x.codigo, x.seg]));
ok(tudo.SEM0169 === mao.tudo.SEM0169 && tudo.SET0184 === mao.tudo.SET0184 && tudo['ID-1'] === mao.tudo['ID-1'] && Calc.total(ses) === mao.tudo.total, 'tempo por matéria (tudo) ' + JSON.stringify(tudo));
const sete = Object.fromEntries(Calc.porDisciplina(ses, '2026-11-23').map(x => [x.codigo, x.seg]));
ok(JSON.stringify(sete) === JSON.stringify({ SEM0169: 9000, 'ID-1': 7200, SET0184: 3900 }) && Calc.total(ses, '2026-11-23') === mao.sete.total, '7 dias ' + JSON.stringify(sete));
const c2 = Calc.corrente(ses, metas, '2026-11-29', 25 * 60);
ok(c2.atual === 4 && c2.hojeFeito, 'com mais 25 min hoje (45 = meta) o elo de hoje fecha: sequência 4');

// semana e mês da 2.5 (D22), com as mesmas contas à mão: meta de 30 min até 24/11 e de 45 a partir de 25/11
const s = Calc.semana(ses, metas, '2026-11-29');
ok(s.dias[0].dia === '2026-11-23' && s.dias[6].dia === '2026-11-29' && s.diasDeEstudo === 5 && s.seg === mao.sete.total && s.metaSeg === (2 * 30 + 5 * 45) * 60, `semana de 23 a 29/11: ${s.diasDeEstudo} dias de estudo, ${s.seg / 60} min de ${s.metaSeg / 60}`);
ok(s.dias.map(x => x.hoje ? 'H' : x.estudou ? '1' : '0').join('') === '110111H', 'semana dia a dia: ' + s.dias.map(x => x.hoje ? 'H' : x.estudou ? '1' : '0').join(''));
const m = Calc.mes(ses, metas, '2026-11-29');
ok(m.vazios === 6 && m.dias.length === 30 && m.diasDeEstudo === mao.fechados && m.dias[29].futuro && !m.dias[28].futuro, `novembro: começa no domingo (${m.vazios} vazios), ${m.dias.length} dias, ${m.diasDeEstudo} dias de estudo`);
const nm = Calc.novaMeta(metas, 60, '2026-12-01');
ok(Calc.metaDoDia(nm, '2026-11-30') === 45 && Calc.metaDoDia(nm, '2026-12-01') === 60 && Calc.metaDoDia(Calc.novaMeta(undefined, 20, '2026-12-01'), '2026-11-30') === 30, 'novaMeta: vale de hoje em diante; antes, a meta da época');
ok(Calc.novaMeta(nm, 50, '2026-12-01').filter(x => x.desde === '2026-12-01').length === 1, 'novaMeta: mudar duas vezes no mesmo dia fica com a última');
