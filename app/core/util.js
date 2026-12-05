"use strict";
/* util.js — utilidades sem estado: HTML com escape, datas no fuso do aparelho, formatação */
{
  class R { constructor(s) { this.s = s; } toString() { return this.s; } }
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const val = v => v == null || v === false ? "" : v instanceof R ? v.s : Array.isArray(v) ? v.map(val).join("") : esc(v);
  // H`...${x}...` escapa tudo que entra, exceto o que já é H`` (R)
  const H = (str, ...vs) => new R(str.reduce((a, s, i) => a + s + (i < vs.length ? val(vs[i]) : ""), ""));
  const agora = () => Date.now();
  const pad = n => String(n).padStart(2, "0");
  const diaKey = (t = agora()) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const mesKey = t => diaKey(t).slice(0, 7);
  const deDia = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const somaDias = (k, n) => { const d = deDia(k); d.setDate(d.getDate() + n); return diaKey(d.getTime()); };
  const difDias = (a, b) => Math.round((deDia(b) - deDia(a)) / 864e5);
  const relogio = s => {
    s = Math.max(0, Math.floor(s));
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return h ? `${h}:${pad(m)}:${pad(x)}` : `${pad(m)}:${pad(x)}`;
  };
  // minutos sempre arredondados para baixo: 29:59 é "29 min", coerente com a meta
  const dur = s => {
    const m = Math.floor(Math.max(0, s) / 60);
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60), r = m % 60;
    return r ? `${h} h ${pad(r)}` : `${h} h`;
  };
  // leitura grande: número com unidades menores
  const durH = s => {
    const m = Math.floor(Math.max(0, s) / 60);
    if (m < 60) return H`${m}<small>min</small>`;
    return H`${Math.floor(m / 60)}<small>h</small>${pad(m % 60)}<small>min</small>`;
  };
  const fDia = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "numeric", month: "short" });
  const fLongo = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  const fCurto = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const limpa = s => s.replace(/\./g, "");
  const dia = k => limpa(fDia.format(deDia(k)));
  const diaLongo = k => { const s = fLongo.format(deDia(k)); return s.charAt(0).toUpperCase() + s.slice(1); };
  const dataCurta = k => fCurto.format(deDia(k));
  const hora = t => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const uid = (p = "") => p + agora().toString(36) + Math.random().toString(36).slice(2, 7);
  const clone = x => x == null ? x : JSON.parse(JSON.stringify(x));
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
  const semAcento = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // ícones de linha (stroke = currentColor)
  const ic = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4.5v11l9-5.5z" fill="currentColor"/></svg>',
    pausa: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.5v11M13.5 4.5v11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    fim: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="5" width="10" height="10" rx="1.5" fill="currentColor"/></svg>',
    x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    mais: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    voltar: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  window.U = { R, H, esc, agora, pad, diaKey, mesKey, deDia, somaDias, difDias, relogio, dur, durH, dia, diaLongo, dataCurta, hora, uid, clone, plural, semAcento, $, $$, ic, raw: s => new R(String(s)) };
}
