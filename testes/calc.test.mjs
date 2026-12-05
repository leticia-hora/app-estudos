// confere as funções puras (app/core/calc.js) com as contas feitas à mão. Migrado do Bloco 1 (t16calc.mjs).
import fs from 'node:fs'; import vm from 'node:vm';
import { seed, mao } from './dados16.mjs';
process.env.TZ = 'America/Sao_Paulo';
const ctx = { Intl, Date, Math, JSON, Map, Set, Number, String, Array, Object, document: {} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['util.js', 'calc.js']) vm.runInContext(fs.readFileSync(new URL('../app/core/' + f, import.meta.url), 'utf8'), ctx);
const Calc = ctx.Calc;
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
