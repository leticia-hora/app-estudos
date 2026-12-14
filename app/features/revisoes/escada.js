/* escada.js — Revisões de hoje (3.4, D21): a escada de 1, 3, 7, 14 e 30 dias, calculada a partir da loja
   "tentativas". O cartão é a questão; o histórico é a lista de tentativas dela, guardada inteira, então trocar pelo
   FSRS no futuro é trocar só esta conta. Lógica pura, sem DOM e sem rede, testada no Node. */
import { diaKey, somaDias, difDias, dia } from "../../core/util.js";

export const ESCADA = [1, 3, 7, 14, 30];

// tentativas → cartões { id, pacote, unidade, questao, degrau, proxima (AAAA-MM-DD), alcancou, historico }.
// Repassa as tentativas de cada questão em ordem: a primeira abre o cartão no degrau 0; um erro volta ao 0;
// um acerto no dia da revisão ou depois sobe um degrau (até 30 dias); um acerto antes do dia não muda nada.
// alcancou[d] é o instante (ms) em que o cartão chegou pela primeira vez ao degrau d; um erro depois não apaga
// (a árvore da constância conta como fruto a questão que já chegou aos 14 dias, 3.8)
export function cartoes(tentativas) {
  const porQuestao = new Map();
  for (const t of tentativas) {
    const id = `${t.pacote}:${t.questao}`;
    if (!porQuestao.has(id)) porQuestao.set(id, []);
    porQuestao.get(id).push(t);
  }
  return [...porQuestao].map(([id, ts]) => {
    ts.sort((a, b) => a.em - b.em);
    let degrau = null, proxima = "";
    const alcancou = [];
    for (const t of ts) {
      const dia = diaKey(t.em);
      if (degrau === null || !t.acertou) degrau = 0;
      else if (dia >= proxima) degrau = Math.min(degrau + 1, ESCADA.length - 1);
      else continue;
      alcancou[degrau] ??= t.em;
      proxima = somaDias(dia, ESCADA[degrau]);
    }
    const ultima = ts.at(-1);
    return { id, pacote: ultima.pacote, unidade: ultima.unidade, questao: ultima.questao, degrau, proxima, alcancou, historico: ts };
  });
}

// os cartões que vencem hoje ou já venceram, dos mais atrasados para os outros
export const paraHoje = (cs, hoje = diaKey()) => cs.filter(c => c.proxima <= hoje)
  .sort((a, b) => a.proxima.localeCompare(b.proxima) || a.id.localeCompare(b.id));

// a data da próxima revisão depois de hoje, ou null
export const proximaData = (cs, hoje = diaKey()) => cs.map(c => c.proxima).filter(d => d > hoje).sort()[0] ?? null;

// "amanhã (sáb, 12 de dez)" ou "em 3 dias (seg, 14 de dez)", para a próxima revisão
export const quando = (d, hoje = diaKey()) => { const n = difDias(hoje, d); return n === 1 ? `amanhã (${dia(d)})` : `em ${n} dias (${dia(d)})`; };
