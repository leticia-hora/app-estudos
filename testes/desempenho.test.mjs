// confere o desempenho nas questões (app/features/desempenho/desempenho.js, 4.2). Só dados sintéticos, com as contas à mão.
import { acerto, pct, tendencia, fraseTendencia, painel, resumoGeral } from '../app/features/desempenho/desempenho.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const t = (pacote, unidade, questao, nivel, acertou, em) => ({ id: `${pacote}:${questao}:${em}`, pacote, unidade, questao, nivel, acertou, em });

// um pacote com dois tópicos e um bloco; outro sem pacote.json (a disciplina fica com o código e as unidades pelo id)
const XYZ1 = { id: 'XYZ0001', titulo: 'Disciplina Um', area: 'eesc',
  topicos: [{ titulo: 'Tópico Um', unidades: [{ id: '01-a' }, { id: '02-b' }] }, { titulo: 'Tópico Dois', unidades: [{ id: '03-c' }] }],
  blocos: [{ id: 'p1', titulo: 'P1', nome: 'Tudo', topicos: [1, 2] }] };
const T = [
  t('XYZ0001', '01-a', 'q01', 'N1', true, 1), t('XYZ0001', '01-a', 'q02', 'N2', false, 2), t('XYZ0001', '02-b', 'q03', 'N2', true, 3),
  t('XYZ0001', '03-c', 'q04', 'N3', false, 4), t('XYZ0001', 'bloco-p1', 'q90', 'N4', false, 5), t('XYZ0001', '01-a', 'q02', 'N2', true, 6),
  t('XYZ0001', '03-c', 'q04', 'N3', false, 7), t('XYZ0001', '02-b', 'q03', 'N2', true, 8),
  t('XYZ0002', '01-x', 'q01', 'N1', true, 9), t('XYZ0002', '01-x', 'q02', 'N1', false, 10),
];

ok(JSON.stringify(acerto(T.slice(0, 4))) === '{"n":4,"certas":2,"taxa":0.5}' && acerto([]).taxa === null, 'acerto: 2 de 4 é 0,5; sem respostas, null');
ok(pct(0.5) === '50%' && pct(2 / 3) === '67%' && pct(1) === '100%', 'porcentagem arredondada');

// a tendência
ok(tendencia(T.slice(0, 7)) === null, 'menos de 8 respostas: sem tendência');
let tt = tendencia(T);  // k = 5: respostas 1 a 5 com 2 certas (q01 e q03); 6 a 10 com 3 certas (q02, q03 e q01 da XYZ0002)
ok(tt.k === 5 && tt.antes.certas === 2 && tt.depois.certas === 3 && tt.pontos === 20 && tt.sentido === 'sobe', `10 respostas: as últimas 5 contra as 5 anteriores, +20 pontos (${tt.pontos})`);
ok(JSON.stringify(fraseTendencia(tt)) === JSON.stringify({ rotulo: 'subindo 20 pontos', detalhe: '3 de 5 nas últimas 5 respostas; 2 de 5 nas 5 anteriores' }), 'frase: ' + fraseTendencia(tt).rotulo + '; ' + fraseTendencia(tt).detalhe);
const serie = acertos => acertos.map((a, i) => t('X', 'u', `q${i}`, 'N1', !!a, i));
tt = tendencia(serie([1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1]));  // 25: só as 20 últimas contam
ok(tt.k === 10 && tt.antes.certas === 3 && tt.depois.certas === 9 && tt.pontos === 60, `25 respostas: as últimas 10 (9 certas) contra as 10 anteriores (3 certas): ${tt.pontos} pontos`);
tt = tendencia(serie([1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]));
ok(tt.sentido === 'cai' && fraseTendencia(tt).rotulo === 'caindo 30 pontos', 'caindo: 8 de 10 e depois 5 de 10');
ok(tendencia(serie([1, 0, 1, 0, 1, 0, 1, 0])).sentido === 'estavel' && fraseTendencia(tendencia(serie([1, 0, 1, 0, 1, 0, 1, 0]))).rotulo === 'estável', 'estável: 2 de 4 e 2 de 4');
ok(tendencia(serie([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0])).sentido === 'sobe', 'exatamente 10 pontos já conta como subindo');
ok(tendencia([...serie([0, 0, 0, 0, 1, 1, 1, 1])].reverse()).pontos === 100, 'a ordem é pelo instante da resposta, não pela ordem da lista');

// o painel
const p = painel(T, new Map([['XYZ0001', XYZ1], ['XYZ0002', null]]));
ok(p.geral.n === 10 && p.geral.certas === 5 && p.geral.tendencia.sentido === 'sobe', 'geral: 5 de 10, subindo');
ok(p.niveis.map(n => `${n.nivel}:${n.certas}/${n.n}`).join(' ') === 'N1:2/3 N2:3/4 N3:0/2 N4:0/1' && p.niveis[3].nome === 'nível de prova', 'por nível: ' + p.niveis.map(n => `${n.nivel}:${n.certas}/${n.n}`).join(' '));
ok(p.disciplinas.map(d => d.pacote).join() === 'XYZ0002,XYZ0001', 'a disciplina estudada mais recentemente vem primeiro');
const [d2, d1] = p.disciplinas;
ok(d1.titulo === 'Disciplina Um' && d1.n === 8 && d1.certas === 4 && d1.tendencia.pontos === 0 && d1.tendencia.sentido === 'estavel', 'XYZ0001: 4 de 8, estável (2 de 4 e 2 de 4)');
ok(d1.conteudos.map(c => `${c.titulo}:${c.certas}/${c.n}`).join(' | ') === 'Tópico Um:4/5 | Tópico Dois:0/2 | Lista da P1:0/1', 'por conteúdo, na ordem do pacote, com a lista do bloco no fim: ' + d1.conteudos.map(c => `${c.titulo}:${c.certas}/${c.n}`).join(' | '));
ok(d1.niveis.map(n => `${n.nivel}:${n.certas}/${n.n}`).join(' ') === 'N1:1/1 N2:3/4 N3:0/2 N4:0/1', 'XYZ0001 por nível');
ok(d1.caderno.pendentes === 2 && d1.caderno.corrigidas === 1, 'caderno de erros da XYZ0001: 2 pendentes (q04 e q90) e 1 corrigida (q02)');
ok(d2.titulo === 'XYZ0002' && d2.area === 'eesc' && d2.conteudos.map(c => c.titulo).join() === '01-x' && d2.caderno.pendentes === 1 && d2.tendencia === null, 'sem pacote.json: o código, as unidades pelo id e o caderno');
ok(painel([]).disciplinas.length === 0 && painel([]).geral.taxa === null, 'sem respostas: painel vazio');

// a linha do Progresso
ok(resumoGeral(p.geral) === '50% de acerto em 10 respostas · subindo 20 pontos', 'Progresso: ' + resumoGeral(p.geral));
ok(resumoGeral(acerto([T[0]])) === '100% de acerto em 1 resposta', 'uma resposta, sem tendência');
ok(resumoGeral(acerto([])).startsWith('As questões que você responder'), 'sem respostas: o convite');
