/* sessao.js — a sessão de estudo: começar, pausar, retomar, encerrar e conferir o que a pessoa confirma ou registra à mão.
   O tempo sai dos horários gravados, nunca de contagem: bloquear o celular não muda nada. Lógica pura, testada no Node. */
import { uid, diaKey, agora } from "../../core/util.js";
import { segAtivos, segPausa, emPausa } from "../../core/calc.js";

const CONTEUDO = "Diga o conteúdo, mesmo curto: “lista 3”, “revisão da P1”.";

// { erro } com o que corrigir, ou { ativa } pronta para o cronômetro
export function nova(disciplina, conteudo, t = agora()) {
  const c = String(conteudo ?? "").trim();
  if (!disciplina) return { erro: "Escolha a disciplina ou a trilha." };
  if (c.length < 2) return { erro: CONTEUDO };
  return { ativa: { id: uid("s"), disciplina, conteudo: c, inicio: t, pausas: [], interrupcoes: 0 } };
}
export const pausar = (a, t = agora()) => emPausa(a) ? a : { ...a, pausas: [...a.pausas, { i: t, f: null }] };
export const retomar = (a, t = agora()) => emPausa(a) ? { ...a, pausas: a.pausas.map((p, k) => k === a.pausas.length - 1 ? { ...p, f: t } : p) } : a;

// encerrar: o relógio para no toque e a pausa aberta fecha ali; a sessão conta no dia em que começou
export function fechar(a, t = agora()) {
  const b = retomar(a, t);
  return { id: b.id, disciplina: b.disciplina, conteudo: b.conteudo, inicio: b.inicio, fim: t, dia: diaKey(b.inicio),
    medidoSeg: Math.round(segAtivos(b, t)), pausas: b.pausas, pausaSeg: Math.round(segPausa(b, t)), interrupcoes: b.interrupcoes || 0 };
}

// o que a pessoa confirma no fim: foco de 1 a 5 e a duração, que só diminui (cronômetro esquecido ligado)
export function concluir(rec, { minutos, foco, obs } = {}, t = agora()) {
  const teto = Math.max(1, Math.ceil(rec.medidoSeg / 60)), m = parseInt(minutos, 10), f = parseInt(foco, 10);
  if (!(f >= 1 && f <= 5)) return { erro: "Escolha a nota de foco, de 1 a 5." };
  if (!(m >= 1 && m <= teto)) return { erro: `A duração vai de 1 a ${teto} min, o tempo medido.` };
  const ajustada = m !== Math.floor(rec.medidoSeg / 60);
  return { registro: { ...rec, duracaoSeg: ajustada ? m * 60 : rec.medidoSeg, ajustada, foco: f, obs: String(obs ?? "").trim(), criadoEm: t } };
}

// registrar à mão ou editar (base): dia até hoje, hora de início e duração. Editar guarda o id e o que o cronômetro mediu;
// sem mudar os minutos, a duração fica a mesma de antes
export function registroManual({ disciplina, conteudo, dia, hora, minutos, interrupcoes, foco, obs } = {}, base = null, hoje = diaKey()) {
  const c = String(conteudo ?? "").trim(), m = parseInt(minutos, 10), f = parseInt(foco, 10);
  if (!disciplina) return { erro: "Escolha a disciplina ou a trilha." };
  if (c.length < 2) return { erro: CONTEUDO };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dia ?? "") || !/^\d{2}:\d{2}$/.test(hora ?? "")) return { erro: "Preencha o dia e a hora de início." };
  if (dia > hoje) return { erro: "O dia não pode ser depois de hoje." };
  if (!(m >= 1 && m <= 600)) return { erro: "A duração vai de 1 a 600 min." };
  if (!(f >= 1 && f <= 5)) return { erro: "Escolha a nota de foco, de 1 a 5." };
  const [y, mo, d] = dia.split("-").map(Number), [h, mi] = hora.split(":").map(Number), inicio = new Date(y, mo - 1, d, h, mi).getTime();
  const seg = base && m === Math.round(base.duracaoSeg / 60) ? base.duracaoSeg : m * 60;
  const comum = { disciplina, conteudo: c, inicio, fim: inicio + seg * 1000, dia, duracaoSeg: seg, interrupcoes: Math.max(0, parseInt(interrupcoes, 10) || 0), foco: f, obs: String(obs ?? "").trim() };
  return { registro: base
    ? { ...base, ...comum, ajustada: base.medidoSeg != null ? seg !== base.medidoSeg : base.ajustada }
    : { id: uid("m"), ...comum, pausas: [], pausaSeg: 0, manual: true, criadoEm: agora() } };
}
