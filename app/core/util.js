/* util.js — utilidades sem estado: HTML com escape, datas no fuso do aparelho, formatação */
export class R { constructor(s) { this.s = s; } toString() { return this.s; } }
export const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const val = v => v == null || v === false ? "" : v instanceof R ? v.s : Array.isArray(v) ? v.map(val).join("") : esc(v);
// H`...${x}...` escapa tudo que entra, exceto o que já é H`` (R)
export const H = (str, ...vs) => new R(str.reduce((a, s, i) => a + s + (i < vs.length ? val(vs[i]) : ""), ""));
export const raw = s => new R(String(s));
export const agora = () => Date.now();
export const pad = n => String(n).padStart(2, "0");
export const diaKey = (t = agora()) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const mesKey = t => diaKey(t).slice(0, 7);
export const deDia = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
export const somaDias = (k, n) => { const d = deDia(k); d.setDate(d.getDate() + n); return diaKey(d.getTime()); };
export const difDias = (a, b) => Math.round((deDia(b) - deDia(a)) / 864e5);
export const quandoFoi = (k, hoje = diaKey()) => { const n = difDias(k, hoje); return n <= 0 ? "hoje" : n === 1 ? "ontem" : `há ${n} dias`; };
export const relogio = s => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return h ? `${h}:${pad(m)}:${pad(x)}` : `${pad(m)}:${pad(x)}`;
};
// minutos sempre arredondados para baixo: 29:59 é "29 min", coerente com a meta
export const dur = s => {
  const m = Math.floor(Math.max(0, s) / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${pad(r)}` : `${h} h`;
};
// leitura grande: número com unidades menores
export const durH = s => {
  const m = Math.floor(Math.max(0, s) / 60);
  if (m < 60) return H`${m}<small>min</small>`;
  return H`${Math.floor(m / 60)}<small>h</small>${pad(m % 60)}<small>min</small>`;
};
const fDia = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "numeric", month: "short" });
const fLongo = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const fCurto = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const limpa = s => s.replace(/\./g, "");
export const dia = k => limpa(fDia.format(deDia(k)));
export const diaLongo = k => { const s = fLongo.format(deDia(k)); return s.charAt(0).toUpperCase() + s.slice(1); };
export const dataCurta = k => fCurto.format(deDia(k));
export const hora = t => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const uid = (p = "") => p + agora().toString(36) + Math.random().toString(36).slice(2, 7);
export const clone = x => x == null ? x : JSON.parse(JSON.stringify(x));
export const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
// o link que a pessoa escreve (o projeto aplicado da 5.2, a evidência de um marco da 5.3): só http ou https, senão null
export const linkSeguro = u => typeof u === "string" && /^https?:\/\/\S+$/.test(u) ? u : null;
export const semAcento = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// tela que depende de dados: mostra "Carregando…", espera e devolve os dados; devolve null se a pessoa já foi para
// outra tela (para não desenhar por cima dela) ou se deu erro (a mensagem fica na tela, abaixo de `topo`)
export async function esperar(tela, topo, promessa, erro = "Não consegui abrir esta tela") {
  const aqui = location.hash;
  tela.innerHTML = H`${topo}<p class="nota">Carregando…</p>`.s;
  try {
    const x = await promessa;
    return location.hash === aqui ? x : null;
  } catch (e) {
    if (location.hash === aqui) tela.innerHTML = H`${topo}<p class="nota">${erro} (${e?.message || "erro"}). Confira a internet e abra de novo.</p>`.s;
    return null;
  }
}
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// ícones de linha (stroke = currentColor)
export const ic = {
  play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4.5v11l9-5.5z" fill="currentColor"/></svg>',
  pausa: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.5v11M13.5 4.5v11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  fim: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="5" width="10" height="10" rx="1.5" fill="currentColor"/></svg>',
  x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  mais: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  voltar: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  codigo: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 6 3 10l4 4M13 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fala: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5H9.5L6 16.5V14H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  aviao: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5c.7 0 1.2.6 1.2 1.3v4.4l5.8 3.4v1.6l-5.8-1.8v3.5l1.8 1.4v1.3L10 16.8l-3 .8v-1.3l1.8-1.4v-3.5L3 13.2v-1.6l5.8-3.4V3.8c0-.7.5-1.3 1.2-1.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  avancar: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  revisoes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 0 1-13.2 4.9M4.5 12a7.5 7.5 0 0 1 13.2-4.9M17.7 3.5v3.6h-3.6M6.3 20.5v-3.6h3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
