// confere a área de Idiomas (app/features/idiomas/idiomas.js, 5.4): o nível do teste de nivelamento, a rotina de cada nível, o
// vocabulário do dia pela escada das Revisões (3.4) e os prompts de fala, com a trilha do repositório (conteudo/idiomas/ID-1/) e
// tentativas sintéticas.
import fs from 'node:fs';
import { nivelDoTeste, registroNivel, ultimoTeste, rotinaDo, tentativaCartao, vocabularioDeHoje, promptFala } from '../app/features/idiomas/idiomas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const ingles = JSON.parse(fs.readFileSync(new URL('../conteudo/idiomas/ID-1/idioma.json', import.meta.url), 'utf8'));
const porNivel = n => ingles.nivelamento.filter(q => q.nivel === n);
ok(ingles.niveis.join() === 'A1,A2,B1,B2,C1' && ingles.niveis.every(n => porNivel(n).length === 5), 'o teste de inglês tem 5 questões em cada nível, do A1 ao C1');
ok(ingles.nivelamento.every(q => q.alternativas[q.resposta] !== undefined && new Set(q.alternativas).size === q.alternativas.length), 'cada questão tem a resposta entre as alternativas, sem alternativa repetida');

// respostas: as certas até um nível, e "Não sei" (ou erradas) depois; `extra` acerta algumas lá em cima, como um chute
const responder = (ate, extra = {}) => Object.fromEntries(ingles.nivelamento.map(q => [q.id, ingles.niveis.indexOf(q.nivel) <= ingles.niveis.indexOf(ate) ? q.resposta : -1]).concat(Object.entries(extra)));
ok(nivelDoTeste(ingles, responder('C1')).nivel === 'C1' && nivelDoTeste(ingles, responder('C1')).acertos === 25, 'tudo certo: C1, com 25 acertos');
ok(nivelDoTeste(ingles, responder('B1')).nivel === 'B1', 'certo até o B1 e "Não sei" depois: B1');
ok(nivelDoTeste(ingles, {}).nivel === null, 'nada respondido: antes do A1 (null)');
const quaseA2 = responder('A1', Object.fromEntries(porNivel('A2').slice(0, 2).map(q => [q.id, q.resposta])));
ok(nivelDoTeste(ingles, quaseA2).nivel === 'A1' && nivelDoTeste(ingles, quaseA2).porNivel[1].acertos === 2, '2 de 5 no A2 não passam: A1');
const tresA2 = responder('A1', Object.fromEntries(porNivel('A2').slice(0, 3).map(q => [q.id, q.resposta])));
ok(nivelDoTeste(ingles, tresA2).nivel === 'A2', '3 de 5 no A2 passam: A2');
const chute = responder('A2', Object.fromEntries(porNivel('C1').map(q => [q.id, q.resposta])));
ok(nivelDoTeste(ingles, chute).nivel === 'A2', 'acertar o C1 inteiro sem passar no B1 não pula níveis: A2');

const r = nivelDoTeste(ingles, responder('B1')), reg = registroNivel('ID-1', r, 1766150000000);
ok(reg.id === 'ID-1:' + (1766150000000).toString(36) && reg.nivel === 'B1' && reg.acertos.B1 === 5 && reg.acertos.B2 === 0 && reg.total === 25, 'o registro do teste guarda o nível, os acertos de cada nível e o total');
const regs = [{ ...reg, em: 1 }, { id: 'ID-1:b', trilha: 'ID-1', nivel: 'B2', em: 3 }, { id: 'ID-1:c', trilha: 'ID-1', apagado: true, em: 5 }, { id: 'ID-3:a', trilha: 'ID-3', nivel: null, em: 9 }];
ok(ultimoTeste('ID-1', regs).nivel === 'B2' && ultimoTeste('ID-2', regs) === null, 'vale o teste mais recente da trilha, sem as lápides; trilha sem teste: null');

ok(rotinaDo(ingles, null).ate === 'A2' && rotinaDo(ingles, 'A1').ate === 'A2' && rotinaDo(ingles, 'A2').ate === 'A2', 'antes do A1, no A1 e no A2: a rotina até o A2');
ok(rotinaDo(ingles, 'B1').ate === 'B2' && rotinaDo(ingles, 'B2').ate === 'B2' && rotinaDo(ingles, 'C1').ate === 'C1', 'no B1 e no B2, a rotina até o B2; no C1, a do C1');
ok(ingles.rotinas.every(rt => rt.passos.filter(p => p.acao === 'vocabulario').length === 1 && rt.passos.some(p => p.acao === 'fala')), 'toda rotina tem o vocabulário e a conversa no computador (C03)');
ok(ingles.rotinas.map(rt => rt.novasPorDia).join() === '5,8,10', 'as palavras novas por dia crescem com o nível (5, 8 e 10)');

// o vocabulário do dia, com a escada de 1, 3, 7, 14 e 30 dias (3.4)
const dia = (d, h = 10) => new Date(2026, 11, d, h).getTime();
const novasB1 = vocabularioDeHoje(ingles, [], 'B1', '2026-12-19');
ok(novasB1.revisar.length === 0 && novasB1.novas.length === 8 && novasB1.novas[0].id === 'v011' && novasB1.novas.every(v => v.nivel === 'B1'), 'no B1, sem histórico: 8 palavras novas, a partir das do B1');
ok(vocabularioDeHoje(ingles, [], null, '2026-12-19').novas.map(v => v.id).join() === 'v001,v002,v003,v004,v005', 'antes do A1: 5 palavras novas, desde as primeiras do arquivo');
const t = [tentativaCartao('ID-1', 'v011', true, dia(18)), tentativaCartao('ID-1', 'v012', false, dia(18)), tentativaCartao('ID-1', 'v013', true, dia(16)),
  tentativaCartao('ID-1', 'v014', true, dia(19, 8)), tentativaCartao('ID-1', 'v999', true, dia(10)), tentativaCartao('ID-3', 'v015', true, dia(19, 8))];
ok(t[0].pacote === 'ID-1' && t[0].questao === 'v011' && t[0].id.startsWith('ID-1:v011:'), 'a tentativa do cartão usa os campos da escada (pacote e questao)');
const hoje = vocabularioDeHoje(ingles, t, 'B1', '2026-12-19');
ok(hoje.revisar.map(v => v.id).join() === 'v013,v011,v012', 'as revisões vencidas: as de ontem (acerto e erro, 1 dia) e a de 3 dias atrás, a mais atrasada primeiro; a palavra que saiu do pacote não volta');
ok(hoje.novas.length === 7 && !hoje.novas.some(v => ['v011', 'v012', 'v013', 'v014'].includes(v.id)), 'a palavra nova vista hoje gasta a cota: 7 novas, sem as já vistas; a tentativa de outra trilha não conta');
ok(hoje.proxima === '2026-12-20' && hoje.restantes === 26, 'a próxima revisão é amanhã (a de hoje); faltam ver 26 das 30 palavras do B1 para cima');
const depois = vocabularioDeHoje(ingles, [...t, tentativaCartao('ID-1', 'v011', true, dia(19, 20))], 'B1', '2026-12-19');
ok(!depois.revisar.some(v => v.id === 'v011'), 'revisada hoje, a palavra sai da lista e sobe para 3 dias');
const tudoVisto = ingles.vocabulario.map((v, i) => tentativaCartao('ID-1', v.id, true, dia(1) + i));
ok(vocabularioDeHoje(ingles, tudoVisto, 'B1', '2026-12-19').novas.length === 0 && vocabularioDeHoje(ingles, tudoVisto, 'B1', '2026-12-19').restantes === 0, 'com todas as palavras vistas, não há novas nem restantes');

ok(ingles.fala.length >= 3 && ingles.fala.every(f => f.prompt.includes('{nivel}')), 'os prompts de fala têm o lugar do nível');
ok(promptFala('Meu nível é {nivel}.', 'B1') === 'Meu nível é B1.' && promptFala('Meu nível é {nivel}.', null) === 'Meu nível é iniciante.', 'o prompt de fala leva o nível, ou "iniciante"');
ok(!JSON.stringify(ingles).match(/\b(DSM|MPA)\b|\bPN\s*\d/), 'nenhuma referência a documento interno da Embraer (C04)');
