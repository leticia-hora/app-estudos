// confere a árvore da constância (3.8, D39): a lógica (app/features/arvore/crescimento.js), o desenho
// (app/ui/arvore.js) e o "alcancou" da escada de revisões. Datas simuladas, contas feitas à mão, só dados sintéticos.
import { ESTAGIOS, EIXOS, CABE, DEGRAU_FRUTO, medidas, estagio, aparencia, alcancados, proximos, novos, falta, tituloMarco, contagem } from '../app/features/arvore/crescimento.js';
import { svgArvore, descrever } from '../app/ui/arvore.js';
import { cartoes } from '../app/features/revisoes/escada.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const perto = (a, b) => Math.abs(a - b) < 1e-9;

// uma sessão num dia (segundos) e uma tentativa num dia e hora locais
const ms = (dia, h = 10) => { const [y, m, d] = dia.split('-').map(Number); return new Date(y, m - 1, d, h).getTime(); };
const s = (dia, seg, h = 10) => ({ dia, duracaoSeg: seg, inicio: ms(dia, h) });
const t = (dia, acertou, questao = 'q01', h = 10, pacote = 'XYZ0001') => ({ pacote, unidade: '01-um', questao, acertou, em: ms(dia, h) });
const HOJE = '2026-12-13';

// meta de 30 min até 9/12 e de 60 min desde 10/12 (D12: cada dia com a meta da época)
const metas = [{ desde: '0000-00-00', min: 30 }, { desde: '2026-12-10', min: 60 }];
const sessoes = [
  s('2026-12-01', 1800),                          // 30 min: conta
  s('2026-12-02', 1740),                          // 29 min: não conta
  s('2026-12-03', 1200), s('2026-12-03', 900, 15), // 20 + 15 = 35 min: conta
  s('2026-12-05', 2700),                          // 45 min: conta
  s('2026-12-10', 2700),                          // 45 min com meta de 60: não conta
  s('2026-12-11', 3600),                          // 60 min: conta
  s('2026-12-12', 5400),                          // 90 min: conta
  s('2026-12-14', 9999),                          // depois de hoje: fica fora
];
const tentativas = [
  t('2026-12-01', true), t('2026-12-01', true, 'q01', 11),     // a mesma questão duas vezes no dia: um acerto
  t('2026-12-02', true), t('2026-12-05', true), t('2026-12-12', true),  // 1, 3 e 7 dias: chega aos 14 dias em 12/12
  t('2026-12-13', false, 'q01', 9),                             // o erro depois não tira o fruto
  t('2026-12-03', false, 'q02'), t('2026-12-04', true, 'q02'),  // um acerto
  t('2026-12-13', true, 'q01', 10, 'ABC0002'),                  // q01 de outro pacote: outra questão
  t('2026-12-20', true, 'q03'),                                 // depois de hoje: fica fora
];
const m = medidas({ sessoes, metas, tentativas }, HOJE);

ok(m.dias === 5 && m.diasEstudo.join(',') === '2026-12-01,2026-12-03,2026-12-05,2026-12-11,2026-12-12', 'dias de estudo: só os dias com a meta da época cumprida, somados (5)');
ok(m.focoSeg === 20040, 'foco: 20040 s até hoje (5 h 34), contando também os dias abaixo da meta');
ok(m.acertos === 6, 'acertos: no máximo um por questão por dia, cada pacote à parte, nada depois de hoje (6)');
ok(m.frutos === 1 && m.frutosDias[0] === '2026-12-12', 'frutos: a q01 chegou aos 14 dias em 12/12, e o erro depois não tira o fruto');
const q01 = cartoes(tentativas.filter(x => x.pacote === 'XYZ0001' && x.questao === 'q01'))[0];
ok(DEGRAU_FRUTO === 3 && q01.degrau === 0 && q01.alcancou.map(x => new Date(x).getDate()).join(',') === '1,2,5,12', 'escada: alcancou guarda a primeira chegada a cada degrau (1, 2, 5 e 12/12); o degrau atual voltou a 0');

ok([0, 1, 2, 3, 6, 7, 13, 14, 29, 30, 65, 66, 99, 100, 500].map(estagio).join(',') === '0,1,1,2,2,3,3,4,4,5,5,6,6,7,7', 'estágios: viram em 1, 3, 7, 14, 30, 66 e 100 dias');
ok(ESTAGIOS.length === 8 && EIXOS[0].marcos.join(',') === '1,3,7,14,30,66,100' && CABE.length === 8, 'oito estágios; os marcos de constância são os dias dos estágios');

const a = aparencia(m);
ok(a.estagio === 2 && a.nome === 'Muda' && a.folhas === 4 && a.flores === 0 && a.frutos === 0, 'aparência com 5 dias: muda com 4 folhas, ainda sem flor nem fruto (a conta segue, o desenho espera a arvoreta)');

const lista = alcancados(m);
ok(lista.map(x => `${x.id}@${x.dia.slice(8)}`).join(' ') === 'dias-1@01 foco-1@03 dias-3@05 foco-5@12 frutos-1@12', 'marcos com a data: 1º dia em 1/12, 1 h em 3/12, 3 dias em 5/12, 5 h e o 1º fruto em 12/12');
ok(tituloMarco('dias', 66) === '66 dias de estudo: virou árvore adulta' && tituloMarco('foco', 1) === '1 hora de foco: mais folhas' && tituloMarco('frutos', 1).startsWith('O primeiro fruto'), 'títulos dos marcos');

const [pd, pf, pa, pr] = proximos(m);
ok(pd.alvo === 7 && pd.anterior === 3 && perto(pd.fracao, 0.5), 'próximo de constância: 7 dias, metade do caminho desde os 3');
ok(pf.alvo === 10 && pf.anterior === 5 && perto(pf.fracao, (20040 / 3600 - 5) / 5), 'próximo de foco: 10 h, a partir das 5 h');
ok(pa.alvo === 10 && perto(pa.fracao, 0.6) && pr.alvo === 5 && pr.fracao === 0, 'próximos de acertos (10, 60%) e de frutos (5, começando)');
ok(falta(pd, m) === 'Faltam 2 dias de estudo para virar arvoreta.', `falta, constância: "${falta(pd, m)}"`);
ok(falta(pf, m) === 'Faltam 4 h 26 de foco para chegar a 10 horas.', `falta, foco (minuto para cima): "${falta(pf, m)}"`);
ok(falta(pa, m) === 'Faltam 4 acertos para 10.' && falta(pr, m) === 'Faltam 4 frutos para 5.', 'falta, acertos e frutos');
ok(contagem(m) === '5 dias de estudo, 5 h 34 de foco, 6 acertos e 1 fruto', `contagem: "${contagem(m)}"`);

ok(novos(lista, null).length === 0, 'novidades: na primeira vez no aparelho, nenhuma (sem enxurrada)');
ok(novos(lista, ['dias-1', 'foco-1']).map(x => x.id).join(',') === 'dias-3,foco-5,frutos-1', 'novidades: os marcos ainda não vistos, em ordem');

// vazio: semente, o primeiro marco a um dia
const vazio = medidas({}, HOJE), pv = proximos(vazio)[0];
ok(vazio.dias === 0 && vazio.focoSeg === 0 && aparencia(vazio).estagio === 0 && !alcancados(vazio).length, 'sem dados: semente, sem marcos');
ok(pv.alvo === 1 && pv.fracao === 0 && falta(pv, vazio) === 'Falta 1 dia de estudo para virar broto.', 'sem dados: falta 1 dia para o broto');

// 70 dias de 1 h: árvore adulta, 70 h de foco (5 marcos), 120 acertos e 3 frutos
const longa = Array.from({ length: 70 }, (_, i) => s(`2026-${String(1 + Math.floor(i / 28)).padStart(2, '0')}-${String(1 + i % 28).padStart(2, '0')}`, 3600));
const muitos = { dias: 70, focoSeg: 70 * 3600, acertos: 120, frutos: 3 };
const ma = medidas({ sessoes: longa, metas }, HOJE);
ok(ma.dias === 70 && aparencia(ma).estagio === 6, '70 dias de estudo: árvore adulta (a marca dos 66 dias)');
ok(JSON.stringify(aparencia(muitos)) === JSON.stringify({ estagio: 6, nome: 'Árvore adulta', folhas: 40, flores: 12, frutos: 3 }), 'aparência: 40 folhas (5 de 7 marcos de foco), 12 flores (o máximo do estágio) e 3 frutos');
const fim = { dias: 150, focoSeg: 300 * 3600, acertos: 2000, frutos: 200 }, pfim = proximos(fim);
ok(pfim.every(p => p.alvo === null && p.fracao === 1) && falta(pfim[0], fim).startsWith('Já é frondosa'), 'depois do último marco: barra cheia e a frase de que ela segue crescendo');

// nunca murcha: mais estudo ou um erro não tiram nada
const depois = medidas({ sessoes: [...sessoes, s('2026-12-13', 600)], metas, tentativas: [...tentativas, t('2026-12-13', false, 'q02', 12)] }, HOJE);
ok(depois.dias >= m.dias && depois.focoSeg >= m.focoSeg && depois.acertos >= m.acertos && depois.frutos >= m.frutos, 'nunca murcha: uma sessão curta e um erro não tiram nada');
let antes = -1, cresce = true;
for (let h = 0; h <= 250; h += 5) { const f = aparencia({ dias: 120, focoSeg: h * 3600, acertos: 0, frutos: 0 }).folhas; cresce &&= f >= antes; antes = f; }
ok(cresce, 'folhas: só aumentam com as horas de foco');

// o desenho
for (let e = 0; e < 8; e++) {
  const ap = { estagio: e, nome: ESTAGIOS[e].nome, ...CABE[e] }, svg = svgArvore(ap).s, conta = re => (svg.match(re) || []).length;
  ok(conta(/class="arv-folha"/g) === ap.folhas && conta(/class="arv-flor"/g) === ap.flores && conta(/class="arv-fruto"/g) === ap.frutos,
    `desenho, ${ap.nome}: cabem ${ap.folhas} folhas, ${ap.flores} flores e ${ap.frutos} frutos`);
}
const cheia = svgArvore({ estagio: 7, nome: 'Árvore frondosa', ...CABE[7] }).s;
const coords = [...cheia.matchAll(/c([xy])="(-?[\d.]+)"/g)];
ok(coords.every(([, k, v]) => +v >= 0 && +v <= (k === 'x' ? 240 : 220)), 'desenho: tudo dentro da área de 240 × 220');
ok(!/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\s(fill|stroke)="/i.test(cheia), 'desenho: nenhuma cor escrita; as cores vêm das classes (tokens)');
ok(cheia === svgArvore({ estagio: 7, nome: 'Árvore frondosa', ...CABE[7] }).s, 'desenho: o mesmo resultado para a mesma árvore (posições estáveis)');
const menos = svgArvore({ estagio: 5, nome: 'Árvore', folhas: 20, flores: 3, frutos: 2 }).s, mais = svgArvore({ estagio: 5, nome: 'Árvore', folhas: 36, flores: 9, frutos: 6 }).s;
const posicoes = (svg, cls) => [...svg.matchAll(new RegExp(`class="${cls}" cx="([\\d.]+)" cy="([\\d.]+)"`, 'g'))].map(x => x[1] + ',' + x[2]);
ok(['arv-folha', 'arv-flor', 'arv-fruto'].every(c => posicoes(menos, c).every((p, i) => posicoes(mais, c)[i] === p)), 'desenho: ganhar folhas, flores e frutos não move os que já estavam');
ok(cheia.includes('role="img"') && cheia.includes(`aria-label="${descrever({ estagio: 7, nome: 'Árvore frondosa', ...CABE[7] })}"`) && cheia.includes('<title>'), 'desenho: role="img", rótulo e título para o leitor de tela');
ok(descrever({ estagio: 3, nome: 'Arvoreta', folhas: 9, flores: 1, frutos: 0 }) === 'Arvoreta, com 9 folhas e 1 flor.' && descrever({ estagio: 0, nome: 'Semente', folhas: 0, flores: 0, frutos: 0 }) === 'Semente plantada.', 'descrição em português, com plural e "e"');
const deco = svgArvore({ estagio: 4, nome: 'Árvore jovem', folhas: 10, flores: 2, frutos: 1 }, { decorativa: true, cresceu: true }).s;
ok(deco.includes('aria-hidden="true"') && !deco.includes('role="img"') && deco.includes('arvore-cresceu'), 'desenho decorativo: escondido do leitor de tela; "cresceu" liga o movimento');
ok(svgArvore({ estagio: 4, nome: 'Á"rv<ore', folhas: 1, flores: 0, frutos: 0 }).s.includes('Á&quot;rv&lt;ore'), 'desenho: o nome entra com escape');
