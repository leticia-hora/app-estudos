// confere os blocos de prova (app/features/blocos/blocos.js, 3.9): os blocos do pacote, o resumo e o "Sei fazer?",
// os nomes das questões do bloco e as candidatas da lista. Só dados sintéticos.
import { blocosDe, blocoDaUnidade, nomeDaUnidade, chave, lerResumo, marca, idMarca, marcados, candidatasDaLista,
  unidadeDoBloco, ehDoBloco, blocoDa, figurasDasQuestoes, secaoDoBloco, SECOES } from '../app/features/blocos/blocos.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const u = (id, titulo) => ({ id, titulo, minutos: 6 });
const pacote = {
  id: 'XYZ0001', titulo: 'Teste', area: 'eesc',
  topicos: [
    { titulo: 'Propriedades', unidades: [u('01-um', 'Um'), u('02-dois', 'Dois')] },
    { titulo: 'Estática', unidades: [u('03-tres', 'Três')] },
    { titulo: 'Volume de controle', unidades: [u('04-quatro', 'Quatro')] },
  ],
  blocos: [
    { id: 'p1', titulo: 'P1', nome: 'Propriedades e estática', topicos: [1, 2] },
    { id: 'p2', titulo: 'P2', nome: 'Volume de controle', topicos: [3] },
  ],
};

// os blocos
const bs = blocosDe(pacote);
ok(bs.length === 2 && bs[0].unidades.join() === '01-um,02-dois,03-tres' && bs[1].unidades.join() === '04-quatro', 'blocosDe: as unidades de cada bloco, na ordem dos tópicos');
ok(bs[0].topicos.map(t => t.numero).join() === '1,2' && bs[0].topicos[1].titulo === 'Estática', 'blocosDe: cada tópico com o número dele, a partir de 1');
ok(blocosDe({ ...pacote, blocos: undefined }) === null && blocosDe({ ...pacote, blocos: [] }) === null && blocosDe(null) === null, 'blocosDe: pacote sem blocos continua como antes (null)');
ok(blocoDaUnidade(pacote, '03-tres').id === 'p1' && blocoDaUnidade(pacote, '04-quatro').id === 'p2' && blocoDaUnidade(pacote, '09-nada') === null, 'blocoDaUnidade: o bloco de cada unidade');

// as questões só do bloco
ok(unidadeDoBloco('p1') === 'bloco-p1' && ehDoBloco('bloco-p1') && !ehDoBloco('01-um') && blocoDa('bloco-p2') === 'p2' && blocoDa('01-um') === null, 'a unidade "bloco-<id>" das questões só do bloco');
ok(nomeDaUnidade(pacote, '03-tres') === 'Três' && nomeDaUnidade(pacote, 'bloco-p2') === 'Lista da P2' && nomeDaUnidade(pacote, '09-nada') === '09-nada', 'nomeDaUnidade: o título, "Lista da P2" ou o próprio id');

// o resumo
const md = [
  '## O que cai na prova', '- Viscosidade em todas as P1.', '',
  '## Conceitos-chave', '- Tensão de cisalhamento.', '',
  '## Fórmulas', '- $\\tau = \\mu\\,du/dy$, quando a folga é fina.', '',
  '## Armadilhas', '- A rotação relativa.', '',
  '## Sei fazer?', '- [01-um] Achar a viscosidade de um pistão caindo.', '- [03-tres] Calcular a força numa comporta.', '- item fora do formato', '',
].join('\n');
const r = lerResumo(md);
ok(r.secoes.map(s => s.titulo).join('|') === SECOES.slice(0, 4).join('|') && r.secoes[2].md.includes('\\tau'), 'lerResumo: as quatro seções de texto, sem o "Sei fazer?"');
ok(r.itens.length === 2 && r.itens[0].unidade === '01-um' && r.itens[1].texto === 'Calcular a força numa comporta.', 'lerResumo: os itens do "Sei fazer?" com a unidade; o que está fora do formato fica de fora');
ok(chave('a') === chave('a') && chave('a') !== chave('b') && /^[0-9a-z]{1,7}$/.test(r.itens[0].chave) && r.itens[0].chave !== r.itens[1].chave, 'chave: estável, curta e diferente para itens diferentes');

// a marca do "Sei fazer?" (loja checklist)
const m = marca('XYZ0001', 'p1', r.itens[0], 99);
ok(m.id === idMarca('XYZ0001', 'p1', r.itens[0].chave) && /^[A-Za-z0-9_.~:@+-]{1,60}$/.test(m.id) && m.unidade === '01-um' && m.marcadoEm === 99, 'marca: o registro, com o id no padrão do backup');
ok([...marcados([m, { ...m, id: 'x', bloco: 'p2' }, { ...m, id: 'y', pacote: 'OUTRO' }], 'XYZ0001', 'p1')].join() === r.itens[0].chave, 'marcados: só os itens do pacote e do bloco pedidos');

// a lista do bloco
const q = (id, nivel, figura) => ({ id, nivel, tipo: 'numero', enunciado: 'E', resolucao: 'R', resposta: { valor: 1, unidade: 'm', tolerancia: 0.02 }, ...(figura ? { figura: { arquivo: figura, descricao: 'd' } } : {}) });
const porUnidade = new Map([['01-um', [q('q01', 'N1'), q('q02', 'N3', 'a.svg')]], ['02-dois', [q('q03', 'N4')]], ['03-tres', [q('q04', 'N2')]]]);
const cands = candidatasDaLista(pacote, bs[0], porUnidade, [q('q20', 'N4', 'b.svg')]);
ok(cands.map(c => c.q.id).join() === 'q02,q03,q20', 'candidatasDaLista: as N3 e N4 das unidades do bloco e todas as questões só do bloco');
ok(cands[2].unidade === 'bloco-p1' && cands[2].cabeca === 'Lista da P1' && cands[0].cabeca === 'Um' && cands.every(c => c.pacote === 'XYZ0001'), 'candidatasDaLista: a unidade "bloco-p1" e o cabeçalho de cada questão');
ok(candidatasDaLista(pacote, bs[1], porUnidade).length === 0, 'candidatasDaLista: bloco sem questões de prova fica vazio');
ok(figurasDasQuestoes([...porUnidade.get('01-um'), q('q20', 'N4', 'b.svg')]).join() === 'a.svg,b.svg', 'figurasDasQuestoes: as figuras que as questões usam (D43)');

// a seção do bloco na Teoria
const html = secaoDoBloco('XYZ0001', bs[0], []).s;
ok(html.includes('href="#resumo/XYZ0001/p1"') && html.includes('href="#lista/XYZ0001/p1"') && html.includes('Resumo da P1') && html.includes('Propriedades e estática'), 'secaoDoBloco: o título do bloco e, no fim, o resumo e a lista');
