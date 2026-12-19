// confere a prática intercalada e o caderno de erros (app/features/revisoes/pratica.js). Só dados sintéticos.
import { sessao, caderno } from '../app/features/revisoes/pratica.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

// candidatas: pacote A com as unidades a1 (q1 a q3) e a2 (q4 a q6); pacote B com b1 (q1 e q2)
const c = (pacote, unidade, id) => ({ q: { id }, pacote, unidade });
const cands = [c('A', 'a1', 'q1'), c('A', 'a1', 'q2'), c('A', 'a1', 'q3'), c('A', 'a2', 'q4'), c('A', 'a2', 'q5'), c('A', 'a2', 'q6'), c('B', 'b1', 'q1'), c('B', 'b1', 'q2')];
const t = (pacote, questao, acertou, em) => ({ pacote, unidade: '?', questao, acertou, em });
const fixo = () => 0.5;   // sorteio previsível: o empate fica na ordem original
const chaves = s => s.map(x => `${x.pacote}:${x.q.id}`);

// prioridade: errada na última vez, depois nunca respondida, depois acertada há mais tempo
const ts = [t('A', 'q2', true, 1), t('A', 'q2', false, 5), t('A', 'q4', true, 2), t('A', 'q1', true, 3), t('B', 'q2', false, 1), t('B', 'q2', true, 4)];
const todas = sessao(cands, ts, 8, fixo);
ok(todas.length === 8, 'sessao: com n maior que o que há, devolve todas');
ok(chaves(todas)[0] === 'A:q2', 'sessao: a errada na última tentativa vem primeiro');
const pos = k => chaves(todas).indexOf(k);
ok(['A:q3', 'A:q5', 'A:q6', 'B:q1'].every(k => pos(k) < pos('A:q4')), 'sessao: as nunca respondidas vêm antes das acertadas');
const acertadas = sessao([c('A', 'u1', 'q1'), c('B', 'u2', 'q2'), c('A', 'u3', 'q3')], [t('A', 'q1', true, 3), t('B', 'q2', true, 1), t('A', 'q3', true, 2)], 3, fixo);
ok(chaves(acertadas).join() === 'B:q2,A:q3,A:q1', 'sessao: entre as acertadas, a mais antiga primeiro');

// intercalação: nunca a mesma unidade em seguida, quando há outra; troca de disciplina quando dá
const seis = sessao(cands, [], 6, fixo);
ok(seis.every((x, i) => i === 0 || x.unidade !== seis[i - 1].unidade), 'sessao: nunca duas seguidas da mesma unidade');
ok(seis.slice(0, 3).map(x => x.pacote).join('') === 'ABA', 'sessao: alterna as disciplinas enquanto há das duas');
const umaUnidade = sessao(cands.filter(x => x.unidade === 'a1'), [], 6, fixo);
ok(umaUnidade.length === 3, 'sessao: com uma unidade só, repete a unidade em vez de parar');
ok(sessao([], ts, 6, fixo).length === 0, 'sessao: sem candidatas, nada');

// "mais 6": as já feitas nesta visita ficam de fora; o sorteio muda a ordem entre empatadas
ok(!chaves(sessao(cands, [], 6, fixo, new Set(['A:q1', 'B:q1']))).some(k => k === 'A:q1' || k === 'B:q1'), 'sessao: exclui as já feitas nesta visita');
let n = 0; const roda = () => (n = (n * 7 + 3) % 11) / 11;
ok(new Set(chaves(sessao(cands, [], 8, roda))).size === 8, 'sessao: com sorteio, sem repetir questão');

// caderno: pendente, corrigida e errada de novo depois de corrigir
const cad = caderno([
  t('A', 'q1', false, 10), t('A', 'q1', true, 20),               // corrigida em 20
  t('A', 'q2', false, 30),                                       // pendente
  t('A', 'q3', true, 5),                                         // nunca errou: fora
  t('B', 'q1', false, 1), t('B', 'q1', true, 2), t('B', 'q1', false, 40),  // errou de novo depois de corrigir
]);
ok(cad.map(g => g.pacote).join() === 'B,A' && cad.every(g => g.itens.length), 'caderno: por disciplina, a do erro mais recente primeiro');
const a = cad.find(g => g.pacote === 'A').itens;
ok(a.map(e => e.questao).join() === 'q2,q1' && !a.some(e => e.questao === 'q3'), 'caderno: só as que já errou, o erro mais recente primeiro');
ok(a[1].errouEm === 10 && a[1].acertouEm === 20 && a[0].acertouEm === null, 'caderno: corrigida com a data do acerto; pendente sem');
const b = cad.find(g => g.pacote === 'B').itens[0];
ok(b.errouEm === 40 && b.acertouEm === null, 'caderno: errou de novo depois de corrigir volta a pendente');
ok(caderno([t('A', 'q1', true, 9), t('A', 'q1', false, 3)])[0].itens[0].acertouEm === 9, 'caderno: tentativas fora de ordem são ordenadas');
ok(caderno([{ ...t('A', 'q1', false, 1), resposta: 0 }, { ...t('A', 'q1', false, 5), resposta: 2 }])[0].itens[0].resposta === 2, 'caderno: guarda a última resposta errada, para o "Levar ao Claude"');
