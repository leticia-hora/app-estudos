// confere o Cantinho do Vitor (D45): o formato do cantinho e da trilha do repositório, o progresso, a estante, as sessões
// do cronômetro de lá, a cena em pixel art e as partituras da música (com a harmonia do prelúdio de Bach)
import fs from 'node:fs';
import { conferir, separar, progresso, estante, ESPACO, comecar, encerrar, guardar, marco, idMarco, totalSeg, horas, romano, recursos } from '../app/features/cantinho/trilha.js';
import { svgCena, descrever, larguraTexto, ZONAS, LARGURA, ALTURA } from '../app/features/cantinho/cena.js';
import { freq, midi, BACH, bachCompasso, NOTURNO, noturnoCompasso, PECAS, tempoDoPasso, duracaoPasso } from '../app/features/cantinho/musica.js';
import { lerRota } from '../app/core/rotas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const ler = p => JSON.parse(fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const OK_ID = /^[A-Za-z0-9_.~:@+-]{1,60}$/;

const cantinho = ler('conteudo/cantinhos/vitor/cantinho.json'), trilha = ler('conteudo/cantinhos/vitor/' + cantinho.disciplinas[0].arquivo);
const erros = conferir(cantinho, trilha);
ok(!erros.length, 'formato do cantinho e da trilha' + (erros.length ? `: ${erros.join('; ')}` : ''));
ok(cantinho.gato.nome === 'Nego Nei' && cantinho.gato.frases.length >= 3, 'o gato se chama Nego Nei e tem frases para o carinho');
ok(JSON.stringify(trilha.etapas.map(e => e.titulo)) === JSON.stringify(['Base de POO', 'Intuição de estruturas de dados', 'Domínio técnico', 'Domínio prático']), 'as quatro etapas, na ordem do roteiro da Letícia');
const ids = recursos(trilha).map(r => r.id);
ok(['mooc-java', 'refactoring-guru', 'hf-ooad', 'grokking', 'cs61b', 'princeton', 'a-mao', 'neetcode', 'leetcode', 'hf-dp', 'exercism', 'clrs'].every(i => ids.includes(i)), 'todas as referências do roteiro estão na trilha');
const porEtapa = trilha.etapas.map(e => e.recursos.reduce((t, r) => t + (r.marcos?.length || 0), 0));
ok(JSON.stringify(porEtapa) === '[29,13,15,34]', `marcos por etapa: ${porEtapa.join(', ')} (14 partes do MOOC.fi, 5 do Refactoring.Guru, 10 capítulos do OOA&D; 13 do Grokking; 15 estruturas; 18 temas do NeetCode, 4 contagens e 12 padrões)`);

// progresso: começa na Parte 1 do MOOC.fi; a etapa completa passa a vez para a próxima; tudo feito não tem próximo
const regs = (lista, extra = {}) => lista.map(([recurso, m]) => ({ ...marco('vitor', 'EDPOO', recurso, m, 1), ...extra }));
const todos = trilha.etapas.flatMap(e => e.recursos.flatMap(r => (r.marcos || []).map(m => [r.id, m.id])));
let p = progresso(trilha, separar([], 'vitor', 'EDPOO').feitos);
ok(p.atual === 1 && p.proximo?.recurso === 'mooc-java' && p.proximo.marco === 'p01' && p.feitos === 0 && p.total === 91, 'sem nada feito: etapa I, próximo marco é a Parte 1 do MOOC.fi');
const etapa1 = todos.slice(0, 29);
p = progresso(trilha, separar(regs(etapa1), 'vitor', 'EDPOO').feitos);
ok(p.atual === 2 && p.proximo?.recurso === 'grokking' && p.proximo.marco === 'c01' && p.etapas[0].completa, 'etapa I completa: a etapa atual vira a II, no capítulo 1 do Grokking');
p = progresso(trilha, separar(regs(todos), 'vitor', 'EDPOO').feitos);
ok(p.atual === 4 && p.proximo === null && p.feitos === 91, 'tudo feito: fica na etapa IV, sem próximo marco');

// separar: só o que é deste cantinho e desta disciplina, sem as lápides; as sessões da mais nova para a mais antiga
const mistura = [...regs([['mooc-java', 'p01']]), { id: 'vitor:EDPOO:mooc-java:p02', apagado: true, updatedAt: 2 }, ...regs([['mooc-java', 'p03']], { cantinho: 'outro' }),
  { id: 'vitor:s:a', tipo: 'sessao', cantinho: 'vitor', disciplina: 'EDPOO', inicio: 1, duracaoSeg: 60 }, { id: 'vitor:s:b', tipo: 'sessao', cantinho: 'vitor', disciplina: 'EDPOO', inicio: 5, duracaoSeg: 120 }];
const sep = separar(mistura, 'vitor', 'EDPOO');
ok(sep.feitos.size === 1 && sep.feitos.has('mooc-java:p01') && sep.sessoes.map(s => s.id).join() === 'vitor:s:b,vitor:s:a', 'separar: ignora a lápide e o outro cantinho; sessões da mais nova para a mais antiga');

// a estante: um livro por marco, na prateleira da etapa; atributos estáveis; a etapa completa cabe na prateleira
const est = estante(trilha, separar(regs([['mooc-java', 'p01'], ['grokking', 'c02'], ['hf-dp', 'state']]), 'vitor', 'EDPOO').feitos);
ok(est.map(x => x.livros.length).join() === '1,1,0,1' && est[3].livros[0].cor === 8, 'estante: cada marco vira um livro na prateleira da etapa, com a cor da referência');
const a1 = estante(trilha, separar(regs(todos.slice(0, 5)), 'vitor', 'EDPOO').feitos)[0].livros, a2 = estante(trilha, separar(regs(todos.slice(0, 6)), 'vitor', 'EDPOO').feitos)[0].livros;
ok(JSON.stringify(a1) === JSON.stringify(a2.slice(0, 5)), 'chegar um livro novo não muda a altura, a largura nem o enfeite dos que já estavam');
const cheia = estante(trilha, separar(regs(todos), 'vitor', 'EDPOO').feitos);
const larg = cheia.map(x => x.livros.reduce((t, l) => t + l.largura, 0));
ok(larg.every(w => w <= ESPACO + 10) && larg.every(w => w >= ESPACO * 0.7), `estante cheia: cada etapa completa enche a prateleira sem passar do espaço (${larg.join(', ')} px de ${ESPACO + 10})`);

// as sessões do cronômetro do cantinho
ok(comecar({ cantinho: 'vitor', disciplina: 'EDPOO', trilha, recurso: '' }).erro, 'começar sem referência pede a referência');
const c = comecar({ cantinho: 'vitor', disciplina: 'EDPOO', trilha, recurso: 'grokking', conteudo: '  ' }, Date.UTC(2026, 11, 17, 23, 30)).ativa;
ok(OK_ID.test(c.id) && c.id.startsWith('vitor:s:') && c.etapa === 2 && c.conteudo.startsWith('Grokking'), 'começar: id no padrão do backup, a etapa da referência e o título dela quando o conteúdo fica vazio');
const t0 = new Date(2026, 11, 17, 23, 30).getTime(), comPausa = { ...c, inicio: t0, pausas: [{ i: t0 + 10 * 60e3, f: t0 + 15 * 60e3 }] };
const rec = encerrar(comPausa, t0 + 40 * 60e3);
ok(rec.medidoSeg === 35 * 60 && rec.pausaSeg === 300 && rec.dia === '2026-12-17' && rec.tipo === 'sessao' && rec.recurso === 'grokking' && rec.etapa === 2, 'encerrar: as pausas ficam fora do tempo e a sessão conta no dia em que começou, mesmo passando da meia-noite');
ok(guardar(rec, { minutos: 36 }).erro && guardar(rec, { minutos: 0 }).erro, 'guardar: a duração vai de 1 min ao tempo medido');
const g = guardar(rec, { minutos: 30, obs: '  dúvida no cap. 3 ' }).registro;
ok(g.duracaoSeg === 1800 && g.ajustada && g.obs === 'dúvida no cap. 3' && guardar(rec, { minutos: 35 }).registro.duracaoSeg === 2100, 'guardar: a duração diminuída vira a duração, e a observação sai sem espaços');
ok(todos.every(([r, m]) => OK_ID.test(idMarco('vitor', 'EDPOO', r, m))), 'todo id de marco cabe no padrão do backup');
ok(totalSeg([g, { duracaoSeg: 600 }]) === 2400 && horas(0) === '0 min' && horas(2400) === '40 min' && horas(4800) === '1 h 20' && romano(4) === 'IV', 'horas do crachá e algarismos romanos');

// a cena: sem cor escrita, estável, com o texto do leitor de tela e as áreas tocáveis de 44 px
const svg = svgCena({ prateleiras: est, gato: cantinho.gato.nome });
ok(!/#[0-9a-fA-F]{3,8}\b/.test(svg.replace(/url\(#[^)]*\)/g, '')), 'cena: nenhuma cor escrita (só classes com tokens)');
ok(svg === svgCena({ prateleiras: est, gato: cantinho.gato.nome }), 'cena: o mesmo desenho a cada visita');
ok(svg.includes('role="img"') && descrever({ prateleiras: est }).includes('3 livros, em 3 de 4 prateleiras') && descrever({ prateleiras: estante(trilha, new Set()) }).includes('espera o primeiro livro'), 'cena: o leitor de tela ouve o gato, a estante e os números');
ok(svgCena({ prateleiras: est, recorte: [36, 92, 108, 84] }).includes('viewBox="36 92 108 84"'), 'cena: o recorte do cronômetro mostra só a mesa');
ok(larguraTexto('Nego Nei') === 33 && larguraTexto('Ñégo') === larguraTexto('Nego'), 'o nome bordado no pano: 33 pixels, sem acento');
const escala = (360 - 48) / LARGURA;
ok(Object.values(ZONAS).every(([x, y, w, h]) => x >= 0 && y >= 0 && x + w <= LARGURA && y + h <= ALTURA && w * escala >= 44 && h * escala >= 44), 'as áreas tocáveis cabem na cena e têm pelo menos 44 px no celular de 360 px');

// a música: notas, o prelúdio de Bach conferido acorde por acorde e o noturno com a melodia nas notas do acorde
ok(freq('A4') === 440 && Math.abs(freq('C4') - 261.6256) < 1e-3 && midi('Bb3') === 58 && midi('C#5') === 73, 'notas: lá 440 Hz, dó central, bemol e sustenido');
let invalida = false; try { midi('H2'); } catch { invalida = true; }
ok(invalida, 'nota inválida dá erro');
const cl = n => midi(n) % 12, NOMES = { C: 0, 'C#': 1, Db: 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
// a harmonia do prelúdio, compasso a compasso (C, Dm7/C, G7/B, C, Am/C, D7/C, G/B, Cmaj7/B, Am7, D7, G, Gº7, Dm/F, Fº7, C/E, Fmaj7/E, Dm7, G7, C)
const HARM = [['C', 'E', 'G'], ['D', 'F', 'A', 'C'], ['G', 'B', 'D', 'F'], ['C', 'E', 'G'], ['A', 'C', 'E'], ['D', 'F#', 'A', 'C'], ['G', 'B', 'D'], ['C', 'E', 'G', 'B'], ['A', 'C', 'E', 'G'], ['D', 'F#', 'A', 'C'],
  ['G', 'B', 'D'], ['G', 'Bb', 'C#', 'E'], ['D', 'F', 'A'], ['F', 'Ab', 'B', 'D'], ['C', 'E', 'G'], ['F', 'A', 'C', 'E'], ['D', 'F', 'A', 'C'], ['G', 'B', 'D', 'F'], ['C', 'E', 'G']].map(a => new Set(a.map(n => NOMES[n])));
const harmOk = BACH.every((notas, i) => notas.every(n => HARM[i].has(cl(n))) && [...HARM[i]].every(pc => notas.some(n => cl(n) === pc)));
ok(BACH.length === 19 && harmOk, 'Bach, BWV 846: os 19 compassos, cada um com as notas do acorde do compasso, e só elas');
ok(BACH.every((notas, i) => notas.every((n, k) => !k || midi(n) > midi(notas[k - 1]))), 'Bach: as cinco notas de cada compasso sobem, da mão esquerda para a direita');
const b0 = bachCompasso(1);
ok(b0.length === 16 && b0.map(e => e.passo).join() === [...Array(16).keys()].join() && b0.filter(e => e.passo % 8 >= 2).map(e => e.nota).slice(0, 6).join() === 'A4,D5,F5,A4,D5,F5', 'Bach: 16 semicolcheias por compasso, n3 n4 n5 n3 n4 n5 na mão direita');
const notOk = NOTURNO.every((c, i) => { const acorde = new Set(c.acorde.map(cl)), ev = noturnoCompasso(i).filter(e => e.voz === 'flauta'); return acorde.has(cl(ev[0].nota)) && c.melodia.reduce((t, [, d]) => t + d, 0) === 3; });
ok(NOTURNO.length === 16 && notOk, 'noturno: 16 compassos em 3/4, a primeira nota da flauta de cada compasso está no acorde');
ok(Object.entries(PECAS).every(([, pc]) => Array.from({ length: pc.compassos }, (_, n) => pc.compasso(n)).every(ev => ev.every(e => e.passo >= 0 && e.passo < pc.porCompasso && [].concat(e.notas || e.nota || []).every(x => freq(x) > 20 && freq(x) < 4200)))), 'todas as peças: passos dentro do compasso e notas audíveis');
const lofi = PECAS.lofi;
ok(tempoDoPasso(lofi, 1) > duracaoPasso(lofi) && tempoDoPasso(lofi, 2) === 2 * duracaoPasso(lofi), 'suingue: a colcheia de trás atrasa um pouco, a da frente fica no lugar');

ok(lerRota('#vitor/estudar').nome === 'vitor' && lerRota('#vitor/trilha').params[0] === 'trilha', 'rotas: #vitor, #vitor/estudar e #vitor/trilha');
