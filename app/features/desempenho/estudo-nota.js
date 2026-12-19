/* estudo-nota.js — o estudo antes de cada prova, ao lado da nota (4.4, R12, R19). Lógica pura, sem DOM e sem rede.
   Mostra o que aconteceu, lado a lado; não diz que um causou o outro (o texto da tela também não promete). */
import { diaKey, somaDias } from "../../core/util.js";
import { acerto } from "./desempenho.js";
import { ordenar } from "../notas/notas.js";

// cada avaliação com data da disciplina, com o estudo nos dias antes dela: da véspera para trás até o dia seguinte à
// avaliação anterior com outra data (ou desde o começo). O dia da prova não entra em nenhuma: não dá para saber se o estudo
// foi antes ou depois dela. → [{ avaliacao, de (ou null), ate, seg, sessoes, dias, n, certas, taxa }]
export function estudoPorProva(codigo, avaliacoes, sessoes, tentativas) {
  const datadas = ordenar(avaliacoes.filter(a => a.disciplina === codigo && a.data));
  return datadas.map(a => {
    const antes = datadas.filter(b => b.data < a.data).at(-1), de = antes ? somaDias(antes.data, 1) : null, ate = somaDias(a.data, -1);
    const dentro = k => (!de || k >= de) && k <= ate;
    const ses = sessoes.filter(s => s.disciplina === codigo && dentro(s.dia || diaKey(s.inicio)));
    const ts = tentativas.filter(t => t.pacote === codigo && dentro(diaKey(t.em)));
    return { avaliacao: a, de, ate, seg: ses.reduce((t, s) => t + (s.duracaoSeg || 0), 0), sessoes: ses.length, dias: new Set(ses.map(s => s.dia || diaKey(s.inicio))).size, ...acerto(ts) };
  });
}
