// confere as notas e a nota necessária (app/features/notas/notas.js, 4.1). Só dados sintéticos.
import { situacao, frases, ordenar, lerAvaliacao, lerMeta, metaDe, mostrarMedia, mostrarNecessaria, META_PADRAO } from '../app/features/notas/notas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const perto = (a, b) => Math.abs(a - b) < 1e-9;

// exemplo feito à mão: P1 (peso 3) = 4,0 e P2 (peso 3) = 6,0 → média parcial (12 + 18)/6 = 5,0.
// Falta a P3 (peso 4); para fechar com 5,0: (5 · 10 − 30)/4 = 5,0. Com 10 na P3, a média chega a (30 + 40)/10 = 7,0
const P = [{ nome: 'P1', peso: 3, nota: 4 }, { nome: 'P2', peso: 3, nota: 6 }, { nome: 'P3', peso: 4, nota: null }];
let s = situacao(P);
ok(META_PADRAO === 5 && perto(s.parcial, 5) && perto(s.necessaria, 5) && s.possivel && perto(s.maxima, 7) && s.final === null,
  `à mão: parcial 5,0, precisa de 5,0 na P3 e chega a 7,0 com 10 (${s.parcial}, ${s.necessaria}, ${s.maxima})`);
ok(frases(s).texto === 'Para fechar com 5,0, você precisa de 5,0 na próxima: P3.' && frases(s).curta === 'Média parcial 5,0 · precisa de 5,0 na próxima', 'frase com uma avaliação faltando: ' + frases(s).texto);
s = situacao(P, 7);  // (70 − 30)/4 = 10: no limite, ainda possível
ok(perto(s.necessaria, 10) && s.possivel, 'meta 7 pede 10 na P3, ainda possível');
s = situacao(P, 8);  // (80 − 30)/4 = 12,5: impossível
ok(perto(s.necessaria, 12.5) && !s.possivel, 'meta 8 pede 12,5: fora de alcance');
ok(frases(s, 8).texto === 'Mesmo com 10 na próxima (P3), a média fecha em 7,0, abaixo da meta de 8,0.', 'frase sem culpa quando não dá mais: ' + frases(s, 8).texto);

// duas faltando, pesos fracionários: T (0,2) = 9 → parcial 9; faltam P1 e P2 (0,4 cada): (5 − 1,8)/0,8 = 4,0
s = situacao([{ nome: 'P1', peso: 0.4, nota: null }, { nome: 'P2', peso: 0.4, nota: null }, { nome: 'Trabalho', peso: 0.2, nota: 9 }]);
ok(perto(s.parcial, 9) && perto(s.necessaria, 4) && frases(s).texto === 'Para fechar com 5,0, você precisa de 4,0 em média nas próximas: P1 e P2.', 'pesos 0,4 + 0,4 + 0,2: ' + frases(s).texto);

s = situacao([{ nome: 'P1', peso: 1, nota: 10 }, { nome: 'P2', peso: 1, nota: null }]);
ok(s.necessaria === 0 && frases(s).curta === 'Média parcial 10,0 · meta garantida', 'meta garantida: necessária 0, nunca negativa');
s = situacao([{ nome: 'P1', peso: 1, nota: null }, { nome: 'P2', peso: 1, nota: null }, { nome: 'P3', peso: 2, nota: null }]);
ok(s.parcial === null && perto(s.necessaria, 5) && frases(s).curta === 'Meta 5,0 · nenhuma nota ainda'
  && frases(s).texto.endsWith('nas próximas: P1, P2 e P3.'), 'sem nota ainda: precisa da meta em todas; ' + frases(s).texto);

// todas feitas: (2·4 + 3·6)/5 = 5,2
s = situacao([{ nome: 'P1', peso: 2, nota: 4 }, { nome: 'P2', peso: 3, nota: 6 }]);
ok(perto(s.final, 5.2) && s.atingiu && s.necessaria === undefined && frases(s).texto === 'Meta de 5,0 alcançada.' && frases(s).curta === 'Média final 5,2', 'todas feitas: ' + frases(s).texto);
ok(!situacao([{ nome: 'P1', peso: 1, nota: 4.9 }]).atingiu && frases(situacao([{ nome: 'P1', peso: 1, nota: 4.9 }])).texto === 'A meta era 5,0.', 'média final abaixo da meta');
ok(situacao([{ nome: 'P1', peso: 1, nota: 5 }]).atingiu, 'média igual à meta conta como alcançada');
ok(frases(situacao([])) === null && situacao([]).parcial === null, 'sem avaliações: sem frase');
ok(situacao([{ nome: 'X', peso: 0, nota: 3 }, { nome: 'P1', peso: 1, nota: 8 }]).final === 8, 'peso zero (registro estranho de um backup) fica de fora, sem dividir por zero');

// arredondamentos: a média corta, a necessária sobe
ok(mostrarMedia(4.999) === '4,99' && mostrarMedia(5.6) === '5,6' && mostrarMedia(5) === '5,0' && mostrarMedia(6.25) === '6,25', 'a média nunca aparece maior do que é');
ok(mostrarNecessaria(5.21) === '5,3' && mostrarNecessaria(5.2) === '5,2' && mostrarNecessaria(0.1 + 0.2) === '0,3', 'a nota necessária nunca aparece menor');

// o formulário
const r = lerAvaliacao({ nome: ' P1 ', peso: '3', data: '2027-04-10', nota: '7,5' }, 'SEM0172', undefined, 1000);
ok(r.registro && r.registro.nome === 'P1' && r.registro.peso === 3 && r.registro.nota === 7.5 && r.registro.data === '2027-04-10' && r.registro.criadaEm === 1000 && r.registro.disciplina === 'SEM0172', 'avaliação nova lida do formulário');
ok(/^SEM0172:[A-Za-z0-9]+$/.test(r.registro.id) && /^[A-Za-z0-9_.~:@+-]{1,60}$/.test(r.registro.id), 'id no padrão do backup: ' + r.registro.id);
const sem = lerAvaliacao({ nome: 'Lista 2', peso: '0,3', data: '', nota: '' }, 'SEM0172');
ok(sem.registro?.nota === null && sem.registro.peso === 0.3 && sem.registro.data === '', 'sem nota e sem data: nota null e peso com vírgula');
const ed = lerAvaliacao({ nome: 'P1', peso: '3', data: '', nota: '8' }, 'SEM0172', r.registro, 2000);
ok(ed.registro.id === r.registro.id && ed.registro.criadaEm === 1000 && ed.registro.nota === 8, 'editar guarda o id e a ordem de criação');
for (const [campos, motivo] of [[{ nome: '', peso: '1' }, 'sem nome'], [{ nome: 'P1', peso: '0' }, 'peso zero'], [{ nome: 'P1', peso: 'dois' }, 'peso que não é número'],
  [{ nome: 'P1', peso: '1', nota: '11' }, 'nota acima de 10'], [{ nome: 'P1', peso: '1', nota: '-1' }, 'nota negativa'], [{ nome: 'x'.repeat(41), peso: '1' }, 'nome longo'],
  [{ nome: 'P1', peso: '1', data: '10/04/2027' }, 'data fora do formato do campo']]) {
  const e = lerAvaliacao(campos, 'SEM0172');
  ok(!e.registro && e.erro?.length > 0, `barra ${motivo}: "${e.erro}"`);
}

// a ordem: com data primeiro, da mais antiga; sem data no fim, na ordem de criação
const ord = ordenar([{ nome: 'C', data: '', criadaEm: 1 }, { nome: 'B', data: '2027-05-01', criadaEm: 2 }, { nome: 'A', data: '2027-04-01', criadaEm: 3 }, { nome: 'D', data: '', criadaEm: 4 }]);
ok(ord.map(a => a.nome).join('') === 'ABCD', 'ordem das avaliações: ' + ord.map(a => a.nome).join(''));

// a meta
ok(lerMeta('7') === 7 && lerMeta('6,5') === 6.5 && lerMeta('0') === null && lerMeta('10,5') === null && lerMeta('') === null, 'meta de 0 a 10, com vírgula');
ok(metaDe(undefined) === 5 && metaDe({ notaMinima: 7 }) === 7 && metaDe({ id: 'SEM0172' }) === 5, 'meta da disciplina, com o padrão 5,0');
