"use strict";
/* calc.js — contas puras, sem DOM: tempo ativo, metas, totais e corrente de elos.
   Uma sessão conta no dia (fuso do aparelho) em que começou. */
{
  const { diaKey, somaDias, difDias } = U;

  // segundos ativos de uma sessão em andamento: (agora - início) - pausas; a pausa aberta vai até agora
  function segAtivos(a, agora) {
    if (!a) return 0;
    let pausa = 0;
    for (const p of a.pausas || []) pausa += (p.f == null ? agora : p.f) - p.i;
    return Math.max(0, (agora - a.inicio - pausa) / 1000);
  }
  function emPausa(a) { const p = (a && a.pausas) || []; return p.length > 0 && p[p.length - 1].f == null; }
  function segPausa(a, agora) {
    let t = 0;
    for (const p of (a && a.pausas) || []) t += (p.f == null ? agora : p.f) - p.i;
    return t / 1000;
  }

  // metas: [{desde:"AAAA-MM-DD", min}] em ordem; vale a última com desde <= dia
  function metaDoDia(hist, dia) {
    let m = hist && hist.length ? hist[0].min : 30;
    for (const h of hist || []) if (h.desde <= dia) m = h.min;
    return m;
  }

  function porDia(sessoes) {
    const t = new Map();
    for (const s of sessoes) t.set(s.dia, (t.get(s.dia) || 0) + (s.duracaoSeg || 0));
    return t;
  }

  // corrente desde o primeiro dia com sessão até hoje.
  // elo: tempo do dia >= meta do dia. Hoje sem meta cumprida fica "em aberto" (não quebra).
  function corrente(sessoes, hist, hoje = diaKey(), extraHojeSeg = 0) {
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

  function porDisciplina(sessoes, desde) {
    const m = new Map();
    for (const s of sessoes) {
      if (desde && s.dia < desde) continue;
      const x = m.get(s.disciplina) || { codigo: s.disciplina, seg: 0, n: 0, ultima: 0 };
      x.seg += s.duracaoSeg || 0; x.n++; x.ultima = Math.max(x.ultima, s.inicio);
      m.set(s.disciplina, x);
    }
    return [...m.values()].sort((a, b) => b.seg - a.seg);
  }

  function total(sessoes, de, ate) {
    let s = 0;
    for (const x of sessoes) if ((!de || x.dia >= de) && (!ate || x.dia <= ate)) s += x.duracaoSeg || 0;
    return s;
  }

  const api = { segAtivos, emPausa, segPausa, metaDoDia, porDia, corrente, porDisciplina, total };
  (typeof window !== "undefined" ? window : globalThis).Calc = api;
}
