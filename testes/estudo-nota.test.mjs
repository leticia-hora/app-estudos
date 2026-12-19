// confere o estudo antes de cada prova ao lado da nota (app/features/desempenho/estudo-nota.js, 4.4). Só dados sintéticos,
// com as contas à mão. Rodar com TZ=America/Sao_Paulo.
import { estudoPorProva } from '../app/features/desempenho/estudo-nota.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const em = k => new Date(`${k}T10:00:00-03:00`).getTime();

// três provas e uma lista da SEM0172; a lista sem data fica de fora, e a P2 cai no mesmo dia que o Trabalho
const avaliacoes = [
  { id: 'a1', disciplina: 'SEM0172', nome: 'P1', peso: 3, data: '2027-04-10', nota: 7.5, criadaEm: 1 },
  { id: 'a2', disciplina: 'SEM0172', nome: 'P2', peso: 3, data: '2027-05-20', nota: 5, criadaEm: 2 },
  { id: 'a3', disciplina: 'SEM0172', nome: 'Trabalho', peso: 1, data: '2027-05-20', nota: null, criadaEm: 3 },
  { id: 'a4', disciplina: 'SEM0172', nome: 'Lista 1', peso: 1, data: '', nota: 9, criadaEm: 4 },
  { id: 'a5', disciplina: 'SEM0403', nome: 'P1', peso: 1, data: '2027-04-08', nota: 8, criadaEm: 5 },
];
const s = (dia, min, disciplina = 'SEM0172') => ({ id: `${disciplina}${dia}${min}`, disciplina, dia, inicio: em(dia), duracaoSeg: min * 60 });
const sessoes = [
  s('2027-03-20', 60), s('2027-04-08', 90), s('2027-04-09', 30), s('2027-04-09', 45),  // antes da P1: 3 dias, 4 sessões, 3 h 45
  s('2027-04-10', 20),  // o dia da P1 não entra em nenhuma das duas: não dá para saber se foi antes ou depois da prova
  s('2027-05-19', 120), s('2027-05-20', 15),  // a P2: só a véspera; o dia da P2 fica de fora
  s('2027-04-09', 300, 'SEM0403'),  // outra disciplina
];
const t = (dia, acertou, pacote = 'SEM0172') => ({ id: `${pacote}:${dia}:${acertou}`, pacote, unidade: 'u', questao: 'q', nivel: 'N2', acertou, em: em(dia) });
const tentativas = [t('2027-04-01', true), t('2027-04-09', true), t('2027-04-09', false), t('2027-04-10', true), t('2027-05-01', false), t('2027-04-09', true, 'SEM0403')];

const r = estudoPorProva('SEM0172', avaliacoes, sessoes, tentativas);
ok(r.map(x => x.avaliacao.nome).join() === 'P1,P2,Trabalho', 'só as avaliações com data, na ordem: ' + r.map(x => x.avaliacao.nome).join());
const [p1, p2, tr] = r;
ok(p1.de === null && p1.ate === '2027-04-09' && p1.seg === 225 * 60 && p1.sessoes === 4 && p1.dias === 3, `P1: desde o começo até a véspera, 3 h 45 em 4 sessões e 3 dias (${p1.seg / 60} min)`);
ok(p1.n === 3 && p1.certas === 2 && Math.abs(p1.taxa - 2 / 3) < 1e-9, 'P1: 2 certas em 3 respostas (as da SEM0403 não entram)');
ok(p2.de === '2027-04-11' && p2.ate === '2027-05-19' && p2.seg === 120 * 60 && p2.sessoes === 1 && p2.dias === 1, `P2: do dia seguinte à P1 até a véspera da P2, 2 h em 1 sessão (${p2.seg / 60} min)`);
ok(p2.n === 1 && p2.certas === 0, 'P2: 0 certa em 1 resposta (a do dia da P1 não entra)');
ok(tr.de === p2.de && tr.ate === p2.ate && tr.seg === p2.seg, 'o Trabalho, no mesmo dia da P2, tem a mesma janela (não fica vazio)');
const vazio = estudoPorProva('SEM0172', [{ id: 'x', disciplina: 'SEM0172', nome: 'P1', peso: 1, data: '2027-04-10', nota: 6 }], [], []);
ok(vazio.length === 1 && vazio[0].seg === 0 && vazio[0].n === 0 && vazio[0].taxa === null, 'sem estudo registrado: tudo zero, sem acerto');
ok(estudoPorProva('SEM0172', [{ id: 'y', disciplina: 'SEM0172', nome: 'P1', peso: 1, data: '', nota: 6 }], sessoes, tentativas).length === 0, 'sem data: nada a mostrar');
