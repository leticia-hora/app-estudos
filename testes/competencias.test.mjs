// confere o mapa de competências (app/features/competencias/competencias.js, 5.5, AD01) com dados sintéticos e as contas feitas
// à mão: a fração de cada fonte (o pacote, a trilha de projeto e a de idioma, com e sem teste) e a média de cada competência.
import fs from 'node:fs';
import { fontePacote, fonteProjeto, fonteIdioma, fonteVazia, mapa } from '../app/features/competencias/competencias.js';
import { tentativaCartao } from '../app/features/idiomas/idiomas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const perto = (a, b) => Math.abs(a - b) < 1e-9;

// o arquivo do repositório: as 10 competências da issue #59, cada fonte "eesc" ou uma trilha do conteudo/trilhas.json
const ler = f => JSON.parse(fs.readFileSync(new URL(`../conteudo/${f}`, import.meta.url), 'utf8'));
const def = ler('competencias.json'), codigos = new Set(ler('trilhas.json').trilhas.map(t => t.codigo));
ok(def.competencias.map(c => c.nome).join() === 'Fundamentos de engenharia,Aerodinâmica,Estruturas,CATIA,FEA,CFD,Python,MATLAB,Inglês,Mandarim', 'as 10 competências da issue, na ordem');
ok(def.competencias.every(c => c.fontes.length && c.fontes.every(f => f === 'eesc' || codigos.has(f))), 'cada fonte é "eesc" ou uma trilha do conteudo/trilhas.json');

// um pacote: 4 unidades e 6 questões; lidas u1 e u2 (2 de 4); certas na última resposta q1, q2 (errou e acertou) e q4 (3 de 6)
const pacote = { topicos: [{ unidades: [{ id: 'u1' }, { id: 'u2' }] }, { unidades: [{ id: 'u3' }, { id: 'u4' }] }] };
const questoes = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].map(id => ({ id }));
const leituras = [{ pacote: 'XYZ0001', unidade: 'u1' }, { pacote: 'XYZ0001', unidade: 'u2' }, { id: 'XYZ0001:u3', apagado: true }, { pacote: 'ABC0001', unidade: 'u4' }];
const t = (questao, acertou, em, p = 'XYZ0001') => ({ pacote: p, questao, acertou, em });
const tentativas = [t('q1', true, 1), t('q2', false, 2), t('q2', true, 3), t('q3', true, 4), t('q3', false, 5), t('q4', true, 6), t('q5', true, 7, 'ABC0001'), t('q99', true, 8)];
const fp = fontePacote('XYZ0001', 'Disciplina X', pacote, questoes, leituras, tentativas);
ok(perto(fp.fracao, 0.5) && fp.texto === '2 de 4 unidades lidas e 3 de 6 questões com a última resposta certa', 'pacote: (2/4 + 3/6) / 2 = 50%, com a última resposta de cada questão');
const so = fontePacote('XYZ0002', 'Disciplina Y', pacote, [], [{ pacote: 'XYZ0002', unidade: 'u3' }], []);
ok(perto(so.fracao, 0.25), 'pacote sem questões: só a teoria, 1/4 = 25%');
ok(fontePacote('XYZ0003', 'Z', pacote, questoes, [], []).fracao === 0, 'pacote sem nada estudado: 0%');

// uma trilha de projeto: 7 marcos, 2 feitos (o desmarcado não conta)
const trilha = { id: 'SW-9', marcos: ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07'].map(id => ({ id })) };
const marcos = [{ trilha: 'SW-9', marco: 'm01' }, { trilha: 'SW-9', marco: 'm02' }, { trilha: 'SW-9', marco: 'm03', apagado: true }, { trilha: 'SW-8', marco: 'm04' }];
const fs9 = fonteProjeto('SW-9', 'Trilha', trilha, marcos);
ok(perto(fs9.fracao, 2 / 7) && fs9.texto === '2 de 7 marcos feitos', 'trilha de projeto: 2 de 7 marcos');

// uma trilha de idioma com teste (a de inglês do repositório): o nível do último teste
const ingles = ler('idiomas/ID-1/idioma.json');
const teste = (nivel, em) => ({ trilha: 'ID-1', nivel, em });
const b1 = fonteIdioma('ID-1', 'Inglês', ingles, [teste('A2', 1), teste('B1', 2)], []);
ok(perto(b1.fracao, 0.6) && b1.texto === 'nível B1 no último teste: 3 de 5 níveis, do A1 ao C1', 'idioma com teste: B1 é 3 de 5 níveis, 60% (vale o mais recente)');
ok(fonteIdioma('ID-1', 'Inglês', ingles, [teste('C1', 1)], []).fracao === 1, 'C1, o último nível: 100%');
ok(fonteIdioma('ID-1', 'Inglês', ingles, [teste(null, 1)], []).fracao === 0 && fonteIdioma('ID-1', 'Inglês', ingles, [teste(null, 1)], []).texto === 'antes do A1 no último teste', 'antes do A1: 0%');
ok(fonteIdioma('ID-1', 'Inglês', ingles, [], []).texto === 'ainda sem o teste de nivelamento', 'sem teste feito: 0%, e a frase diz que falta o teste');

// uma trilha de idioma sem teste: as palavras firmes, que a escada (1, 3, 7 e 14 dias) já levou aos 14 dias
const mandarim = { id: 'ID-9', niveis: ['HSK1', 'HSK2'], vocabulario: ['v001', 'v002', 'v003', 'v004'].map(id => ({ id })) };
const dia = d => new Date(2026, 11, d, 10).getTime();
const v = (c, d) => tentativaCartao('ID-9', c, true, dia(d));
const fi = fonteIdioma('ID-9', 'Mandarim', mandarim, [], [v('v001', 1), v('v001', 2), v('v001', 5), v('v001', 12), v('v002', 1), v('v002', 2), v('v009', 1)]);
ok(perto(fi.fracao, 0.25) && fi.texto === '1 de 4 palavras firmes (que chegaram aos 14 dias nas revisões)', 'idioma sem teste: a v001 chegou aos 14 dias (dias 1, 2, 5 e 12), a v002 não; 1 de 4 = 25%');

// o mapa: a média das fontes que já estão no app; sem nenhuma, "em preparação" (null)
const defT = { competencias: [
  { id: 'a', nome: 'A', area: 'eesc', fontes: ['eesc'] }, { id: 'b', nome: 'B', area: 'aeronautica', fontes: ['AER-1', 'AER-2'] },
  { id: 'c', nome: 'C', area: 'softwares', fontes: ['SW-9'] }, { id: 'd', nome: 'D', area: 'idiomas', fontes: ['ID-1', 'ID-2'] }, { id: 'e', nome: 'E', area: 'idiomas', fontes: ['ID-3'] }] };
const m = mapa(defT, { eesc: [fp, so], 'AER-1': fonteVazia('AER-1', 'Aero'), 'AER-2': fonteVazia('AER-2', 'Voo'), 'SW-9': fs9, 'ID-1': b1, 'ID-2': fonteVazia('ID-2', 'Técnico') });
ok(perto(m[0].fracao, 0.375) && m[0].fontes.length === 2, 'fundamentos: a média das duas disciplinas, (50% + 25%) / 2 = 37,5%');
ok(m[1].fracao === null && m[1].fontes.length === 2 && m[1].fontes.every(f => f.texto === 'em preparação'), 'sem nenhuma fonte no app: "em preparação", com as fontes listadas');
ok(perto(m[2].fracao, 2 / 7), 'uma fonte só: a fração dela');
ok(perto(m[3].fracao, 0.6) && m[3].fontes.length === 2, 'a fonte em preparação fica fora da média: inglês = 60%');
ok(m[4].fracao === null && m[4].fontes.length === 0, 'a fonte que nem aparece: sem fontes, "em preparação"');
const nada = mapa(defT, { eesc: [] })[0];
ok(nada.fracao === 0 && nada.porDisciplinas && !nada.fontes.length, 'fundamentos sem nenhuma disciplina cursada ou estudada: 0%, porque o conteúdo existe e só falta começar');
