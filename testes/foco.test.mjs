// confere o tempo de foco ideal (app/features/desempenho/foco.js, 4.5) com sessões simuladas: a estimativa precisa cair
// onde o rendimento foi montado para ser maior. Só dados sintéticos, com um gerador de semente fixa.
import { rendimento, sessoesAvaliadas, focoIdeal, nomeFaixa, MINIMO } from '../app/features/desempenho/foco.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const perto = (a, b) => Math.abs(a - b) < 1e-9;

// mulberry32: números entre 0 e 1, sempre os mesmos para a mesma semente
const gerador = semente => () => { semente |= 0; semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const T0 = Date.parse('2026-09-01T08:00:00-03:00');
// n sessões com a duração entre 10 e 130 min; o foco e a chance de acertar seguem `curva(min)` (de 0 a 1), com ruído
function simular(n, curva, semente) {
  const rnd = gerador(semente), sessoes = [], tentativas = [];
  for (let i = 0; i < n; i++) {
    const min = 10 + rnd() * 120, inicio = T0 + i * 864e5, c = curva(min);
    const foco = Math.min(5, Math.max(1, Math.round(1 + 4 * c + (rnd() - 0.5) * 1.2)));
    sessoes.push({ id: `s${i}`, inicio, fim: inicio + min * 6e4, duracaoSeg: Math.round(min * 60), foco });
    for (let k = 0; k < 4; k++) tentativas.push({ id: `t${i}-${k}`, em: inicio + (k + 1) * 6e4, acertou: rnd() < 0.2 + 0.7 * c });
  }
  return { sessoes, tentativas };
}

// o rendimento de uma sessão
ok(rendimento(5, []) === 1 && rendimento(1, []) === 0 && rendimento(3, []) === 0.5, 'só o foco: 5 vira 1, 1 vira 0, 3 vira 0,5');
ok(perto(rendimento(3, [{ acertou: true }, { acertou: false }, { acertou: true }, { acertou: false }]), 0.5) && rendimento(5, [{ acertou: false }, { acertou: false }]) === 1,
  'com 3 ou mais respostas, a média do foco com o acerto; com menos, só o foco');
const av = sessoesAvaliadas([{ id: 'a', inicio: 0, fim: 600000, duracaoSeg: 600, foco: 4 }, { id: 'b', inicio: 0, fim: 1, duracaoSeg: 600, foco: null }],
  [{ em: 0, acertou: true }, { em: 600000, acertou: true }, { em: 600001, acertou: false }]);
ok(av.length === 1 && av[0].min === 10 && av[0].respostas.length === 2, 'sessão sem nota de foco fica de fora; as respostas contam do começo ao fim da sessão');
ok(nomeFaixa([0, 25]) === 'até 25 min' && nomeFaixa([40, 55]) === '40 a 55 min' && nomeFaixa([100, Infinity]) === 'mais de 100 min' && nomeFaixa([0, Infinity]) === 'qualquer duração', 'nomes das faixas');

// com o pico montado perto de 47 min, a estimativa cai na faixa de 40 a 55 min
const pico = min => Math.max(0, 1 - Math.abs(min - 47) / 45);
let r = focoIdeal(...Object.values(simular(80, pico, 7)));
ok(r.sessoes === 80 && r.estimativa?.melhor.nome === '40 a 55 min', 'pico em 47 min: a melhor faixa é 40 a 55 min (' + r.estimativa?.melhor.nome + ')');
ok(r.estimativa.de <= 40 && r.estimativa.ate >= 55 && r.estimativa.de >= 25 && r.estimativa.ate <= 75, 'a faixa de incerteza contém a melhor e fica perto dela: ' + r.estimativa.faixa);
ok(r.faixas.reduce((t, f) => t + f.n, 0) === 80 && r.faixas.every(f => f.n === 0 || (f.foco >= 1 && f.foco <= 5)), 'toda sessão cai numa faixa só; a média do foco fica entre 1 e 5');
for (const semente of [1, 2, 3]) {
  const x = focoIdeal(...Object.values(simular(80, pico, semente)));
  ok(x.estimativa && x.estimativa.de <= 47 && x.estimativa.ate >= 47, `semente ${semente}: a faixa de incerteza contém os 47 min (${x.estimativa?.faixa})`);
}
// com o pico em sessões longas (curva crescente), a estimativa vai para as faixas longas
r = focoIdeal(...Object.values(simular(80, min => min / 130, 11)));
ok(r.estimativa.melhor.de >= 75, 'rendimento que cresce com a duração: a melhor faixa é longa (' + r.estimativa.melhor.nome + ')');
// sem pico (o mesmo rendimento em toda duração), todas as faixas comparáveis empatam: nenhuma se destaca
for (const semente of [5, 6, 7, 8]) {
  r = focoIdeal(...Object.values(simular(80, () => 0.5, semente)));
  ok(r.estimativa.semDiferenca, `sem pico, semente ${semente}: nenhuma duração se destaca (${r.estimativa.faixa})`);
}
// com uma só faixa com 3 sessões ou mais, não há com o que comparar
const sozinha = Array.from({ length: 15 }, (_, i) => ({ inicio: i * 864e5, fim: i * 864e5 + 45 * 6e4, duracaoSeg: 45 * 60, foco: 3 + (i % 3) - 1 }));
r = focoIdeal(sozinha, []);
ok(r.estimativa.unica && !r.estimativa.semDiferenca && r.estimativa.melhor.nome === '40 a 55 min', '15 sessões de 45 min: só uma faixa comparável, sem "melhor" de verdade');
ok(!focoIdeal(...Object.values(simular(80, pico, 7))).estimativa.semDiferenca, 'com o pico, a estimativa não é "qualquer duração"');

// o mínimo de sessões
r = focoIdeal(...Object.values(simular(MINIMO - 1, pico, 3)));
ok(MINIMO === 15 && r.estimativa === null && r.falta === 1 && r.sessoes === 14, '14 sessões: ainda falta 1 para estimar');
ok(focoIdeal([], []).falta === 15 && focoIdeal([], []).faixas.length === 6, 'sem sessões: faltam 15, com as 6 faixas vazias');
// a borda das faixas: 25 min exatos ficam na de 25 a 40
const borda = focoIdeal([{ inicio: 0, fim: 1500000, duracaoSeg: 1500, foco: 3 }], []);
ok(borda.faixas[1].n === 1 && borda.faixas[0].n === 0, '25 min exatos ficam na faixa de 25 a 40 min');
