/* blocos.js — os blocos de prova (3.9, D41): cada pacote se organiza em blocos (P1, P2, P3), e no fim de cada um vêm
   o resumo do bloco e a lista do bloco. Lógica pura, sem DOM e sem rede, testada no Node. Formato em conteudo/LEIAME.md. */
import { H } from "../../core/util.js";

// as seções do resumo, nesta ordem (o validar.py confere)
export const SECOES = ["O que cai na prova", "Conceitos-chave", "Fórmulas", "Armadilhas", "Sei fazer?"];

// as questões só do bloco ficam em blocos/<id>.json e, nas tentativas, com a unidade "bloco-<id>"
export const unidadeDoBloco = id => `bloco-${id}`;
export const ehDoBloco = unidade => typeof unidade === "string" && unidade.startsWith("bloco-");
export const blocoDa = unidade => ehDoBloco(unidade) ? unidade.slice(6) : null;

// os blocos do pacote, com os tópicos (e o número de cada um, a partir de 1) e as unidades; null se não tem blocos
export function blocosDe(pacote) {
  if (!Array.isArray(pacote?.blocos) || !pacote.blocos.length) return null;
  return pacote.blocos.map(b => {
    const topicos = b.topicos.map(n => ({ ...pacote.topicos[n - 1], numero: n }));
    return { ...b, topicos, unidades: topicos.flatMap(t => t.unidades.map(u => u.id)) };
  });
}

// o bloco a que a unidade pertence, ou null
export const blocoDaUnidade = (pacote, unidade) => blocosDe(pacote)?.find(b => b.unidades.includes(unidade)) ?? null;

// o nome da unidade para o cabeçalho de uma questão: o título da unidade ou "Lista da P1", para as questões do bloco
export function nomeDaUnidade(pacote, unidade) {
  const b = blocoDa(unidade);
  if (b) return `Lista da ${pacote?.blocos?.find(x => x.id === b)?.titulo ?? b.toUpperCase()}`;
  return pacote?.topicos?.flatMap(t => t.unidades).find(u => u.id === unidade)?.titulo ?? unidade;
}

// FNV-1a de 32 bits, em base 36: a chave curta e estável de um item do "Sei fazer?"
export function chave(texto) {
  let h = 0x811c9dc5;
  for (const c of String(texto)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}

// um item do "Sei fazer?": "- [05-forca-em-superficies-planas] Calcular a força numa comporta inclinada."
export const ITEM = /^- \[(\d{2}-[a-z0-9-]+)\]\s+(.+)$/;

// o resumo em seções: [{ titulo, md }], e os itens do "Sei fazer?": [{ unidade, texto, chave }]
export function lerResumo(md) {
  const secoes = [];
  for (const l of md.replace(/\r/g, "").split("\n")) {
    if (l.startsWith("## ")) secoes.push({ titulo: l.slice(3).trim(), linhas: [] });
    else secoes.at(-1)?.linhas.push(l);
  }
  const lista = secoes.map(s => ({ titulo: s.titulo, md: s.linhas.join("\n").trim() }));
  const sei = lista.find(s => s.titulo === "Sei fazer?");
  const itens = (sei?.md ?? "").split("\n").map(l => l.trim().match(ITEM)).filter(Boolean)
    .map(([, unidade, texto]) => ({ unidade, texto, chave: chave(`${unidade}|${texto}`) }));
  return { secoes: lista.filter(s => s !== sei), itens };
}

// a marca de um item do "Sei fazer?" na loja "checklist"
export const idMarca = (pacote, bloco, chaveItem) => `${pacote}:${bloco}:${chaveItem}`;
export const marca = (pacote, bloco, item, em) => ({ id: idMarca(pacote, bloco, item.chave), pacote, bloco, chave: item.chave, unidade: item.unidade, marcadoEm: em });

// os itens já marcados de um bloco (Set de chaves)
export const marcados = (registros, pacote, bloco) => new Set(registros.filter(r => r.pacote === pacote && r.bloco === bloco).map(r => r.chave));

// as candidatas da lista do bloco: as N3 e N4 das unidades, na ordem do pacote, e todas as questões só do bloco.
// porUnidade: Map(unidade → questões); doBloco: as questões de blocos/<id>.json
export function candidatasDaLista(pacote, bloco, porUnidade, doBloco = []) {
  const titulo = id => nomeDaUnidade(pacote, id);
  const dasUnidades = bloco.unidades.flatMap(u => (porUnidade.get(u) ?? [])
    .filter(q => q.nivel === "N3" || q.nivel === "N4")
    .map(q => ({ q, pacote: pacote.id, unidade: u, cabeca: titulo(u) })));
  const unidade = unidadeDoBloco(bloco.id);
  return [...dasUnidades, ...doBloco.map(q => ({ q, pacote: pacote.id, unidade, cabeca: titulo(unidade) }))];
}

// as figuras que as questões usam
export const figurasDasQuestoes = qs => qs.map(q => q.figura?.arquivo).filter(Boolean);

// a seção de um bloco na Teoria da página da disciplina: o título (P1 e o nome), os tópicos e, no fim, o resumo e a lista
export const secaoDoBloco = (codigo, b, topicos) => H`<section class="bloco-prova" aria-labelledby="bloco-${b.id}">
  <h3 id="bloco-${b.id}"><span class="bloco-prova-sigla">${b.titulo}</span> ${b.nome}</h3>
  ${topicos}
  <ul class="lista bloco-prova-fim">
    <li><a class="linha" href="#resumo/${codigo}/${b.id}"><span class="linha-texto"><span class="linha-titulo">Resumo da ${b.titulo}</span><span class="linha-sub">O que cai, fórmulas, armadilhas e o "Sei fazer?"</span></span></a></li>
    <li><a class="linha" href="#lista/${codigo}/${b.id}"><span class="linha-texto"><span class="linha-titulo">Lista da ${b.titulo}</span><span class="linha-sub">As questões do bloco misturadas, como na prova</span></span></a></li>
  </ul>
</section>`;
