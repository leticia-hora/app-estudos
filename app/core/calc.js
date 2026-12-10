/* calc.js — contas puras, sem DOM: tempo ativo, metas, totais e corrente de elos.
   Uma sessão conta no dia (fuso do aparelho) em que começou. */
import { diaKey, somaDias, difDias, deDia } from "./util.js";

// segundos ativos de uma sessão em andamento: (agora - início) - pausas; a pausa aberta vai até agora
export function segAtivos(a, agora) {
  if (!a) return 0;
  let pausa = 0;
  for (const p of a.pausas || []) pausa += (p.f == null ? agora : p.f) - p.i;
  return Math.max(0, (agora - a.inicio - pausa) / 1000);
}
export function emPausa(a) { const p = (a && a.pausas) || []; return p.length > 0 && p[p.length - 1].f == null; }
export function segPausa(a, agora) {
  let t = 0;
  for (const p of (a && a.pausas) || []) t += (p.f == null ? agora : p.f) - p.i;
  return t / 1000;
}

// metas: [{desde:"AAAA-MM-DD", min}] em ordem; vale a última com desde <= dia
export function metaDoDia(hist, dia) {
  let m = hist && hist.length ? hist[0].min : 30;
  for (const h of hist || []) if (h.desde <= dia) m = h.min;
  return m;
}

// meta nova a partir de hoje (D12): os dias anteriores mantêm a meta da época; sem histórico, antes valia 30 min
export function novaMeta(hist, min, hoje = diaKey()) {
  const antes = (hist || []).filter(h => h.desde !== hoje);
  return [...(antes.length ? antes : [{ desde: "0000-00-00", min: 30 }]), { desde: hoje, min }].sort((a, b) => a.desde.localeCompare(b.desde));
}

// constância sem punição (D22): um dia é dia de estudo quando o tempo alcança a meta daquele dia (D12)
const umDia = (t, hist, dia, hoje) => {
  const seg = t.get(dia) || 0, meta = metaDoDia(hist, dia);
  return { dia, seg, meta, estudou: seg >= meta * 60, hoje: dia === hoje, futuro: dia > hoje };
};
// a semana de segunda a domingo que contém `hoje`; a meta da semana é a soma das metas dos sete dias
export function semana(sessoes, hist, hoje = diaKey()) {
  const t = porDia(sessoes), inicio = somaDias(hoje, -((deDia(hoje).getDay() + 6) % 7));
  const dias = Array.from({ length: 7 }, (_, i) => umDia(t, hist, somaDias(inicio, i), hoje));
  return { dias, seg: dias.reduce((s, d) => s + d.seg, 0), metaSeg: dias.reduce((s, d) => s + d.meta * 60, 0), diasDeEstudo: dias.filter(d => d.estudou).length };
}
// o mês de `hoje` numa grade de sete colunas que começa na segunda: `vazios` vêm antes do dia 1
export function mes(sessoes, hist, hoje = diaKey()) {
  const t = porDia(sessoes), primeiro = hoje.slice(0, 8) + "01", n = new Date(+hoje.slice(0, 4), +hoje.slice(5, 7), 0).getDate();
  const dias = Array.from({ length: n }, (_, i) => umDia(t, hist, somaDias(primeiro, i), hoje));
  return { dias, vazios: (deDia(primeiro).getDay() + 6) % 7, diasDeEstudo: dias.filter(d => d.estudou).length };
}

export function porDia(sessoes) {
  const t = new Map();
  for (const s of sessoes) t.set(s.dia, (t.get(s.dia) || 0) + (s.duracaoSeg || 0));
  return t;
}

// corrente desde o primeiro dia com sessão até hoje.
// elo: tempo do dia >= meta do dia. Hoje sem meta cumprida fica "em aberto" (não quebra).
export function corrente(sessoes, hist, hoje = diaKey(), extraHojeSeg = 0) {
  const t = porDia(sessoes);
  if (extraHojeSeg > 0) t.set(hoje, (t.get(hoje) || 0) + extraHojeSeg);
  const chaves = [...t.keys()].filter(k => k <= hoje && t.get(k) > 0).sort();
  const vazio = { dias: [], atual: 0, recorde: 0, quebrados: 0, fechados: 0, inicio: null, hojeFeito: false };
  if (!chaves.length) return vazio;
  const inicio = chaves[0], n = difDias(inicio, hoje) + 1, dias = [];
  let corrida = 0, recorde = 0, quebrados = 0, fechados = 0;
  for (let i = 0; i < n; i++) {
    const dia = somaDias(inicio, i), seg = t.get(dia) || 0, meta = metaDoDia(hist, dia);
    const elo = seg >= meta * 60, ehHoje = dia === hoje;
    dias.push({ dia, seg, meta, elo, hoje: ehHoje });
    if (elo) { corrida++; fechados++; if (corrida > recorde) recorde = corrida; }
    else if (!ehHoje) { corrida = 0; quebrados++; }
  }
  let atual = 0;
  for (let i = dias.length - 1; i >= 0; i--) {
    if (dias[i].elo) atual++;
    else if (dias[i].hoje) continue;
    else break;
  }
  return { dias, atual, recorde, quebrados, fechados, inicio, hojeFeito: dias[dias.length - 1].elo };
}

export function porDisciplina(sessoes, desde) {
  const m = new Map();
  for (const s of sessoes) {
    if (desde && s.dia < desde) continue;
    const x = m.get(s.disciplina) || { codigo: s.disciplina, seg: 0, n: 0, ultima: 0 };
    x.seg += s.duracaoSeg || 0; x.n++; x.ultima = Math.max(x.ultima, s.inicio);
    m.set(s.disciplina, x);
  }
  return [...m.values()].sort((a, b) => b.seg - a.seg);
}

export function total(sessoes, de, ate) {
  let s = 0;
  for (const x of sessoes) if ((!de || x.dia >= de) && (!ate || x.dia <= ate)) s += x.duracaoSeg || 0;
  return s;
}
