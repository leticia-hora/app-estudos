/* resumo.js — o resumo de fim de sessão (3.6, D22): o tempo, o que foi lido e respondido enquanto o cronômetro
   corria e a próxima revisão, em até três linhas positivas. Lógica pura, testada no Node. */
import { H, dur, plural } from "../../core/util.js";
import { total, metaDoDia } from "../../core/calc.js";
import { cartoes, paraHoje, proximaData, quando } from "../revisoes/escada.js";

// os números: leituras e tentativas contam se aconteceram entre o início e o fim da sessão (Encerrar)
export function resumo(sessao, { leituras = [], tentativas = [], sessoes = [], metas = [] } = {}, hoje) {
  const dentro = t => t >= sessao.inicio && t <= sessao.fim;
  const feitas = tentativas.filter(t => dentro(t.em));
  const cs = cartoes(tentativas), vencidas = paraHoje(cs, hoje).length, proxima = proximaData(cs, hoje);
  return {
    tempoSeg: sessao.duracaoSeg,
    diaSeg: total(sessoes, sessao.dia, sessao.dia),
    meta: metaDoDia(metas, sessao.dia),
    unidades: leituras.filter(l => dentro(l.lidaEm)).length,
    questoes: feitas.length,
    acertos: feitas.filter(t => t.acertou).length,
    revisoes: vencidas ? { hoje: vencidas } : proxima ? { proxima } : null,
  };
}

// as linhas do card, só as que têm o que dizer
export function linhas(r, nome, hoje) {
  const falta = r.meta - Math.floor(r.diaSeg / 60);
  const dia = r.diaSeg > r.tempoSeg ? `Hoje são ${dur(r.diaSeg)}` : "";
  const meta = falta <= 0 ? `a meta de ${r.meta} min está cumprida` : `faltam ${falta} min para a meta do dia`;
  const fez = [r.unidades && `leu ${plural(r.unidades, "unidade", "unidades")}`,
    r.questoes && `respondeu ${plural(r.questoes, "questão", "questões")}` + (r.acertos ? `, ${plural(r.acertos, "certa", "certas")}` : "; as que ficaram voltam amanhã nas Revisões")].filter(Boolean);
  return [
    H`<strong>${dur(r.tempoSeg)}</strong> de ${nome}. ${dia ? `${dia}, e ${meta}` : meta.charAt(0).toUpperCase() + meta.slice(1)}.`,
    fez.length && H`Você ${fez.join(" e ")}.`,
    r.revisoes?.hoje ? H`<a class="link" href="#revisoes">${plural(r.revisoes.hoje, "questão espera", "questões esperam")} nas Revisões de hoje</a>`
      : r.revisoes && H`Próxima revisão: ${quando(r.revisoes.proxima, hoje)}.`,
  ].filter(Boolean);
}
