/* foco.js — o tempo de foco ideal (4.5, R06): a duração de sessão em que a nota de foco e o acerto rendem mais, a partir
   das sessões do cronômetro e das questões respondidas durante cada uma. Lógica pura, sem DOM e sem rede.
   É uma estimativa das suas próprias sessões, com a faixa de incerteza, e não uma regra geral. */

export const MINIMO = 15;  // sessões com nota de foco antes de estimar
export const POR_FAIXA = 3; // sessões numa faixa para ela entrar na comparação
const Z = 2.58;             // erros-padrão: 95% corrigido para as 5 comparações com a melhor (Bonferroni), dos dois lados
export const FAIXAS = [[0, 25], [25, 40], [40, 55], [55, 75], [75, 100], [100, Infinity]];
export const nomeFaixa = ([de, ate]) => !de && ate === Infinity ? "qualquer duração" : !de ? `até ${ate} min` : ate === Infinity ? `mais de ${de} min` : `${de} a ${ate} min`;

// o rendimento de uma sessão, de 0 a 1: a nota de foco (1 a 5) levada a 0..1 e, com 3 ou mais respostas durante a
// sessão, a média dela com o acerto
export function rendimento(foco, respostas) {
  const f = (foco - 1) / 4;
  if (respostas.length < 3) return f;
  return (f + respostas.filter(t => t.acertou).length / respostas.length) / 2;
}

// as sessões com nota de foco, cada uma com a duração (min), as respostas dadas entre o começo e o fim e o rendimento
export function sessoesAvaliadas(sessoes, tentativas) {
  return sessoes.filter(s => s.foco >= 1 && s.foco <= 5 && s.duracaoSeg > 0).map(s => {
    const respostas = tentativas.filter(t => t.em >= s.inicio && t.em <= s.fim);
    return { min: s.duracaoSeg / 60, foco: s.foco, respostas, r: rendimento(s.foco, respostas) };
  });
}

const media = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
// o erro-padrão da média (desvio-padrão amostral ÷ √n)
const erroPadrao = xs => xs.length < 2 ? Infinity : Math.sqrt(xs.reduce((a, x) => a + (x - media(xs)) ** 2, 0) / (xs.length - 1) / xs.length);

// cada faixa de duração com as sessões, a média do foco, o acerto das respostas, o rendimento médio e o erro-padrão; e a
// estimativa: a faixa de maior rendimento entre as que têm 3 sessões ou mais, com a faixa de incerteza, que vai da menor à
// maior faixa que não dá para distinguir da melhor (a diferença cabe em Z erros-padrão combinados). Quando todas as faixas
// comparáveis empatam, nenhuma duração se destaca (semDiferenca); com uma só comparável, não há com o que comparar (unica).
// Sem 15 sessões, falta.
export function focoIdeal(sessoes, tentativas) {
  const ss = sessoesAvaliadas(sessoes, tentativas);
  const faixas = FAIXAS.map(([de, ate], i) => {
    const dentro = ss.filter(s => s.min >= de && s.min < ate), respostas = dentro.flatMap(s => s.respostas), rs = dentro.map(s => s.r);
    return { i, de, ate, nome: nomeFaixa([de, ate]), n: dentro.length, foco: dentro.length ? media(dentro.map(s => s.foco)) : null,
      respostas: respostas.length, acerto: respostas.length ? respostas.filter(t => t.acertou).length / respostas.length : null,
      rendimento: dentro.length ? media(rs) : null, ep: erroPadrao(rs) };
  });
  if (ss.length < MINIMO) return { faixas, sessoes: ss.length, falta: MINIMO - ss.length, estimativa: null };
  const comparaveis = faixas.filter(f => f.n >= POR_FAIXA);
  if (!comparaveis.length) return { faixas, sessoes: ss.length, falta: 0, estimativa: null };
  const melhor = comparaveis.reduce((a, b) => b.rendimento > a.rendimento ? b : a);
  const iguais = comparaveis.filter(f => melhor.rendimento - f.rendimento <= Z * Math.hypot(f.ep, melhor.ep));
  const de = Math.min(...iguais.map(f => f.de)), ate = Math.max(...iguais.map(f => f.ate));
  return { faixas, sessoes: ss.length, falta: 0, estimativa: { melhor, de, ate, faixa: nomeFaixa([de, ate]),
    unica: comparaveis.length === 1, semDiferenca: comparaveis.length > 1 && iguais.length === comparaveis.length } };
}
