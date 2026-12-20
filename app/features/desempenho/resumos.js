/* resumos.js — o resumo do dia, da semana e do mês (4.3, R05, R10, D22): o tempo, as sessões, os dias de estudo, as
   questões com os acertos, as revisões e os conteúdos de cada período, a partir das sessões, das tentativas e das
   leituras. Lógica pura, sem DOM e sem rede. A sessão conta no dia em que começou (s.dia), como no resto do app. */
import { diaKey, somaDias, deDia } from "../../core/util.js";
import { metaDoDia } from "../../core/calc.js";

export const PERIODOS = { dia: "Dia", semana: "Semana", mes: "Mês" };
const fDiaMes = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long" });
const fMes = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const fLongo = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const maiuscula = s => s.charAt(0).toUpperCase() + s.slice(1);
const dataValida = k => /^\d{4}-\d{2}-\d{2}$/.test(k) && diaKey(deDia(k).getTime()) === k;
const segunda = k => somaDias(k, -((deDia(k).getDay() + 6) % 7));
const ultimoDoMes = m => `${m}-${String(new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate()).padStart(2, "0")}`;
const mesVizinho = (m, n) => { const d = new Date(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1); return diaKey(d.getTime()).slice(0, 7); };

// o período pedido na rota (#resumos/<periodo>/<chave>): { periodo, de, ate (inclusive), chave, anterior, proxima (null
// quando o seguinte ainda não começou), titulo }. Período desconhecido vira a semana; chave inválida ou no futuro, hoje
export function intervalo(periodo, chave = "", hoje = diaKey()) {
  if (!Object.hasOwn(PERIODOS, periodo)) periodo = "semana";
  let de, ate, anterior, proxima, titulo;
  if (periodo === "mes") {
    const m = /^\d{4}-\d{2}$/.test(chave) && dataValida(chave + "-01") && chave <= hoje.slice(0, 7) ? chave : hoje.slice(0, 7);
    de = m + "-01"; ate = ultimoDoMes(m); anterior = mesVizinho(m, -1); proxima = mesVizinho(m, 1);
    titulo = maiuscula(fMes.format(deDia(de)));
  } else {
    const k = dataValida(chave) && chave <= hoje ? chave : hoje;
    if (periodo === "dia") {
      de = ate = k; anterior = somaDias(k, -1); proxima = somaDias(k, 1);
      titulo = maiuscula(fLongo.format(deDia(k)));
    } else {
      de = segunda(k); ate = somaDias(de, 6); anterior = somaDias(de, -7); proxima = somaDias(de, 7);
      titulo = `Semana de ${de.slice(5, 7) === ate.slice(5, 7) ? Number(de.slice(8)) : fDiaMes.format(deDia(de))} a ${fDiaMes.format(deDia(ate))}`;
    }
  }
  const comeco = periodo === "mes" ? proxima + "-01" : proxima;
  return { periodo, de, ate, chave: periodo === "mes" ? de.slice(0, 7) : de, anterior, proxima: comeco > hoje ? null : proxima, titulo };
}

// o que aconteceu entre `de` e `ate`: o tempo e os dias (com a meta da época, D12), as sessões por disciplina, as questões,
// as revisões (as tentativas com origem "revisao") e os conteúdos (as unidades lidas ou respondidas, por pacote)
export function resumo({ sessoes = [], tentativas = [], leituras = [], metas = [] }, { de, ate }) {
  const dentro = k => k >= de && k <= ate;
  const ses = sessoes.filter(s => dentro(s.dia || diaKey(s.inicio)));
  const ts = tentativas.filter(t => dentro(diaKey(t.em)));
  const ls = leituras.filter(l => dentro(diaKey(l.lidaEm)));
  const dias = new Map();
  for (let k = de; k <= ate; k = somaDias(k, 1)) dias.set(k, { dia: k, seg: 0, meta: metaDoDia(metas, k), questoes: 0 });
  for (const s of ses) dias.get(s.dia || diaKey(s.inicio)).seg += s.duracaoSeg || 0;
  for (const t of ts) dias.get(diaKey(t.em)).questoes++;
  const disc = new Map();
  for (const s of ses) {
    const x = disc.get(s.disciplina) ?? { codigo: s.disciplina, seg: 0, n: 0 };
    x.seg += s.duracaoSeg || 0; x.n++;
    disc.set(s.disciplina, x);
  }
  const conteudos = new Map(), conteudo = (pacote, unidade) => {
    const k = `${pacote}:${unidade}`;
    if (!conteudos.has(k)) conteudos.set(k, { pacote, unidade, lida: false, n: 0, certas: 0 });
    return conteudos.get(k);
  };
  for (const l of ls) conteudo(l.pacote, l.unidade).lida = true;
  for (const t of ts) { const c = conteudo(t.pacote, t.unidade); c.n++; if (t.acertou) c.certas++; }
  const conta = xs => ({ n: xs.length, certas: xs.filter(t => t.acertou).length });
  const lista = [...dias.values()];
  return {
    seg: lista.reduce((s, d) => s + d.seg, 0), sessoes: ses.length, diasDeEstudo: lista.filter(d => d.seg > 0 && d.seg >= d.meta * 60).length,
    porDisciplina: [...disc.values()].sort((a, b) => b.seg - a.seg), questoes: conta(ts), revisoes: conta(ts.filter(t => t.origem === "revisao")),
    conteudos: [...conteudos.values()], dias: lista,
  };
}
