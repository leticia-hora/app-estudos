/* desempenho.js — o desempenho nas questões (4.2, R02, R09, R19): o acerto por disciplina, por conteúdo e por nível,
   com a tendência, a partir da loja "tentativas" (Teste-se, Revisões, prática e listas dos blocos). Cada resposta conta,
   inclusive as repetidas nas Revisões: a evolução aparece justamente nelas. Lógica pura, sem DOM e sem rede. */
import { blocoDa } from "../blocos/blocos.js";
import { caderno } from "../revisoes/pratica.js";
import { NIVEIS } from "../questoes/teste.js";

// o acerto de um conjunto de tentativas: { n, certas, taxa (de 0 a 1, ou null sem tentativas) }
export const acerto = ts => { const certas = ts.filter(t => t.acertou).length; return { n: ts.length, certas, taxa: ts.length ? certas / ts.length : null }; };
export const pct = taxa => `${Math.round(taxa * 100)}%`;

// a tendência: o acerto das últimas k respostas contra o das k anteriores, com k = 10 (metade, com menos de 20); com
// menos de 8 respostas, não há tendência. Sobe ou cai a partir de 10 pontos percentuais de diferença
export function tendencia(ts) {
  const ord = [...ts].sort((a, b) => a.em - b.em), k = Math.min(10, Math.floor(ord.length / 2));
  if (k < 4) return null;
  const antes = acerto(ord.slice(-2 * k, -k)), depois = acerto(ord.slice(-k)), pontos = Math.round((depois.taxa - antes.taxa) * 100);
  return { k, antes, depois, pontos, sentido: pontos >= 10 ? "sobe" : pontos <= -10 ? "cai" : "estavel" };
}

// "subindo 20 pontos" e o detalhe ("5 de 6 nas últimas 6 respostas; 3 de 6 nas 6 anteriores"), ou null sem tendência
export function fraseTendencia(t) {
  if (!t) return null;
  const rotulo = t.sentido === "sobe" ? `subindo ${t.pontos} pontos` : t.sentido === "cai" ? `caindo ${-t.pontos} pontos` : "estável";
  return { rotulo, detalhe: `${t.depois.certas} de ${t.k} nas últimas ${t.k} respostas; ${t.antes.certas} de ${t.k} nas ${t.k} anteriores` };
}

// o conteúdo de uma unidade: o tópico do pacote; as questões só de um bloco ficam em "Lista da P1", depois dos tópicos
function conteudoDe(pacote, unidade) {
  const b = blocoDa(unidade), topicos = pacote?.topicos ?? [];
  if (b) {
    const i = pacote?.blocos?.findIndex(x => x.id === b) ?? -1;
    return { id: unidade, titulo: `Lista da ${pacote?.blocos?.[i]?.titulo ?? b.toUpperCase()}`, ordem: topicos.length + Math.max(i, 0) };
  }
  const i = topicos.findIndex(t => t.unidades.some(u => u.id === unidade));
  return i >= 0 ? { id: `t${i}`, titulo: topicos[i].titulo, ordem: i } : { id: unidade, titulo: unidade, ordem: 1e3 };
}

const porNivel = ts => Object.keys(NIVEIS).map(nivel => ({ nivel, nome: NIVEIS[nivel], ...acerto(ts.filter(t => t.nivel === nivel)) })).filter(x => x.n);
const grupo = ts => ({ ...acerto(ts), tendencia: tendencia(ts) });

// o painel: o geral, os níveis e as disciplinas (a estudada mais recentemente primeiro), cada uma com os níveis, os
// conteúdos na ordem do pacote e as questões pendentes no caderno de erros. `pacotes`: código → pacote.json (ou null)
export function painel(tentativas, pacotes = new Map()) {
  const pendentes = new Map(caderno(tentativas).map(g => [g.pacote, { pendentes: g.itens.filter(e => !e.acertouEm).length, corrigidas: g.itens.filter(e => e.acertouEm).length }]));
  const disciplinas = [...Map.groupBy(tentativas, t => t.pacote)].map(([pacote, ts]) => {
    const pac = pacotes.get(pacote) ?? null, conteudos = new Map();
    for (const t of ts) {
      const c = conteudoDe(pac, t.unidade);
      if (!conteudos.has(c.id)) conteudos.set(c.id, { ...c, ts: [] });
      conteudos.get(c.id).ts.push(t);
    }
    return {
      pacote, titulo: pac?.titulo ?? pacote, area: pac?.area ?? "eesc", ultima: Math.max(...ts.map(t => t.em)), ...grupo(ts), niveis: porNivel(ts),
      conteudos: [...conteudos.values()].sort((a, b) => a.ordem - b.ordem).map(({ ts: cts, ordem, ...c }) => ({ ...c, ...grupo(cts) })),
      caderno: pendentes.get(pacote) ?? { pendentes: 0, corrigidas: 0 },
    };
  }).sort((a, b) => b.ultima - a.ultima);
  return { geral: grupo(tentativas), niveis: porNivel(tentativas), disciplinas };
}

// a linha curta do Progresso
export function resumoGeral(g) {
  if (!g.n) return "As questões que você responder aparecem aqui, por disciplina, conteúdo e nível";
  const t = fraseTendencia(g.tendencia);
  return `${pct(g.taxa)} de acerto em ${g.n} ${g.n === 1 ? "resposta" : "respostas"}${t ? ` · ${t.rotulo}` : ""}`;
}
