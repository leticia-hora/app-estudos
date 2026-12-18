/* trilha.js — o Cantinho do Vitor (D45): a trilha de uma disciplina, os marcos feitos, a estante (um livro por marco,
   uma prateleira por etapa) e as sessões do cronômetro do cantinho. Lógica pura, sem DOM, para os testes rodarem no Node.
   Os registros ficam na loja "cantinho" (banco na versão 4), separados das sessões e da constância do resto do app:
   marco  { id: "<cantinho>:<disciplina>:<recurso>:<marco>", tipo: "marco", cantinho, disciplina, recurso, marco, feitoEm }
   sessão { id: "<cantinho>:s:<uid>", tipo: "sessao", cantinho, disciplina, etapa, recurso, conteudo, inicio, fim, dia,
            medidoSeg, pausas, pausaSeg, duracaoSeg, ajustada, obs, criadoEm }
   Desmarcar um marco grava a lápide de sempre (dados.js), para a desmarcação viajar no "Levar meus dados". */
import { agora, uid, dur } from "../../core/util.js";
import { fechar } from "../cronometro/sessao.js";

export const LOJA = "cantinho";
export const CHAVE_ATIVA = "app-estudos:ativa-cantinho";  // a sessão em andamento do cantinho, só neste aparelho
export const TIPOS = { curso: "Curso", livro: "Livro", site: "Site", pratica: "Prática", referencia: "Referência" };
const OK_ID = /^[A-Za-z0-9_.~:@+-]{1,60}$/;  // o mesmo padrão do backup

export const idMarco = (cantinho, disciplina, recurso, marco) => `${cantinho}:${disciplina}:${recurso}:${marco}`;
const chave = (recurso, marco) => `${recurso}:${marco}`;

// todas as referências da disciplina, das etapas e do apoio, com a etapa de cada uma (0 no apoio)
export function recursos(trilha) {
  return [...trilha.etapas.flatMap(e => e.recursos.map(r => ({ ...r, etapa: e.numero }))), ...(trilha.apoio || []).map(r => ({ ...r, etapa: 0 }))];
}
export const recursoPorId = (trilha, id) => recursos(trilha).find(r => r.id === id);

// os registros da loja que são desta disciplina, separados em marcos feitos e sessões
export function separar(registros, cantinho, disciplina) {
  const daqui = registros.filter(r => r.cantinho === cantinho && r.disciplina === disciplina && !r.apagado);
  return {
    feitos: new Set(daqui.filter(r => r.tipo === "marco").map(r => chave(r.recurso, r.marco))),
    sessoes: daqui.filter(r => r.tipo === "sessao").sort((a, b) => b.inicio - a.inicio),
  };
}

// o progresso de cada etapa e de cada referência, a etapa atual (a primeira que não terminou) e o próximo marco dela
export function progresso(trilha, feitos) {
  const etapas = trilha.etapas.map(e => {
    const rs = e.recursos.map(r => {
      const marcos = r.marcos || [];
      return { id: r.id, titulo: r.titulo, feitos: marcos.filter(m => feitos.has(chave(r.id, m.id))).length, total: marcos.length };
    });
    const total = rs.reduce((s, r) => s + r.total, 0), f = rs.reduce((s, r) => s + r.feitos, 0);
    return { numero: e.numero, id: e.id, titulo: e.titulo, feitos: f, total, completa: total > 0 && f === total, recursos: rs };
  });
  const atual = etapas.find(e => !e.completa) ?? etapas.at(-1);
  let proximo = null;
  for (const r of trilha.etapas.find(e => e.numero === atual.numero).recursos) {
    const m = (r.marcos || []).find(x => !feitos.has(chave(r.id, x.id)));
    if (m) { proximo = { recurso: r.id, recursoTitulo: r.titulo, marco: m.id, titulo: m.titulo, etapa: atual.numero }; break; }
  }
  return { etapas, atual: atual.numero, proximo, feitos: etapas.reduce((s, e) => s + e.feitos, 0), total: etapas.reduce((s, e) => s + e.total, 0) };
}

// número estável a partir de um texto (FNV-1a), para a altura e o enfeite de cada livro não mudarem de uma visita para outra
export function semente(texto) {
  let h = 2166136261;
  for (const c of String(texto)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h;
}

// a estante: uma prateleira por etapa e, nela, um livro por marco feito, na ordem da trilha. O livro tem a cor da
// referência; altura, largura e enfeite saem do id dele, então chegar um livro novo não muda os que já estavam ali.
// A largura base divide o espaço da prateleira pelos marcos da etapa: a etapa completa enche a prateleira, seja
// ela de 13 ou de 34 marcos
export const ESPACO = 77;  // pixels de prateleira para os livros, sem o enfeite do canto
export function estante(trilha, feitos, sessoes = []) {
  return trilha.etapas.map(e => {
    const livros = [], total = e.recursos.reduce((t, r) => t + (r.marcos?.length || 0), 0);
    const base = Math.max(2, Math.min(5, Math.floor(ESPACO / Math.max(1, total))));
    for (const r of e.recursos) for (const m of r.marcos || []) {
      if (!feitos.has(chave(r.id, m.id))) continue;
      const s = semente(`${trilha.codigo}:${r.id}:${m.id}`), v = (s >>> 3) % 10;
      const largura = base === 2 ? (v < 6 ? 2 : 3) : base - (v < 3 ? 1 : 0);
      livros.push({ recurso: r.id, marco: m.id, titulo: m.titulo, cor: r.cor, altura: s % 7, largura, enfeite: (s >>> 7) % 4 });
    }
    const vol = sessoes.filter(x => x.etapa === e.numero);
    return { numero: e.numero, id: e.id, titulo: e.titulo, livros, total, volumes: vol.length, seg: vol.reduce((t, x) => t + (x.duracaoSeg || 0), 0) };
  });
}

export const totalSeg = sessoes => sessoes.reduce((t, s) => t + (s.duracaoSeg || 0), 0);
export const horas = seg => seg < 60 ? "0 min" : dur(seg);
export const romano = n => ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n] || String(n);

// começar a estudar com o Nego Nei: a referência e o que vai estudar (vazio vira o título da referência)
export function comecar({ cantinho, disciplina, trilha, recurso, conteudo }, t = agora()) {
  const r = recursoPorId(trilha, recurso);
  if (!r) return { erro: "Escolha a referência que vai estudar." };
  const c = (String(conteudo ?? "").trim() || r.titulo).slice(0, 120);
  return { ativa: { id: `${cantinho}:s:${uid()}`, tipo: "sessao", cantinho, disciplina, etapa: r.etapa, recurso: r.id, conteudo: c, inicio: t, pausas: [], interrupcoes: 0 } };
}

// encerrar: o relógio para no toque (a pausa aberta fecha ali) e a sessão conta no dia em que começou
export function encerrar(a, t = agora()) {
  const { interrupcoes, ...rec } = fechar(a, t);
  return { ...rec, tipo: "sessao", cantinho: a.cantinho, disciplina: a.disciplina, etapa: a.etapa, recurso: a.recurso };
}

// guardar na estante: a duração confirmada, de 1 min ao tempo medido (só diminui, para o cronômetro esquecido ligado),
// e a observação opcional
export function guardar(rec, { minutos, obs } = {}, t = agora()) {
  const teto = Math.max(1, Math.ceil(rec.medidoSeg / 60)), m = parseInt(minutos, 10);
  if (!(m >= 1 && m <= teto)) return { erro: `A duração vai de 1 a ${teto} min, o tempo medido.` };
  const ajustada = m !== Math.floor(rec.medidoSeg / 60);
  return { registro: { ...rec, duracaoSeg: ajustada ? m * 60 : rec.medidoSeg, ajustada, obs: String(obs ?? "").trim().slice(0, 500), criadoEm: t } };
}

// marcar ou desmarcar um marco: o registro a gravar ou o id da lápide
export const marco = (cantinho, disciplina, recurso, m, t = agora()) =>
  ({ id: idMarco(cantinho, disciplina, recurso, m), tipo: "marco", cantinho, disciplina, recurso, marco: m, feitoEm: t });

// confere o formato do cantinho e da trilha (o teste roda nos arquivos do repositório): ids únicos e curtos, links
// https, cores de 1 a 8, etapas em ordem e todo id de registro dentro do padrão do backup
export function conferir(cantinho, trilha) {
  const erros = [], ids = new Set();
  if (!cantinho?.id || !/^[a-z]+$/.test(cantinho.id)) erros.push("cantinho sem id em minúsculas");
  if (!cantinho?.gato?.nome) erros.push("cantinho sem o nome do gato");
  if (!trilha?.codigo || !/^[A-Z0-9]{2,12}$/.test(trilha.codigo)) erros.push("trilha sem código");
  (trilha?.etapas || []).forEach((e, i) => {
    if (e.numero !== i + 1) erros.push(`etapa ${e.id}: número ${e.numero}, esperado ${i + 1}`);
    if (!e.titulo || !e.objetivo || !e.como) erros.push(`etapa ${e.id}: falta título, objetivo ou como`);
  });
  for (const r of recursos(trilha || { etapas: [] })) {
    if (ids.has(r.id)) erros.push(`referência repetida: ${r.id}`);
    ids.add(r.id);
    if (!/^[a-z0-9-]{2,24}$/.test(r.id)) erros.push(`referência com id fora do padrão: ${r.id}`);
    if (!TIPOS[r.tipo]) erros.push(`${r.id}: tipo desconhecido (${r.tipo})`);
    if (!(r.cor >= 1 && r.cor <= 8)) erros.push(`${r.id}: cor fora de 1 a 8`);
    if (!r.titulo || !r.porque) erros.push(`${r.id}: falta título ou porquê`);
    for (const u of [r.url, ...(r.links || []).map(l => l.url)].filter(x => x !== undefined)) if (!/^https:\/\/[^\s"<>]+$/.test(u)) erros.push(`${r.id}: link sem https (${u})`);
    if (r.tipo !== "pratica" && !r.url) erros.push(`${r.id}: falta o link`);
    const ms = new Set();
    for (const m of r.marcos || []) {
      if (ms.has(m.id)) erros.push(`${r.id}: marco repetido ${m.id}`);
      ms.add(m.id);
      if (!m.titulo) erros.push(`${r.id}:${m.id}: marco sem título`);
      if (!OK_ID.test(idMarco(cantinho?.id || "x", trilha.codigo, r.id, m.id))) erros.push(`${r.id}:${m.id}: id de registro fora do padrão do backup`);
    }
    if (r.etapa === 0 && r.marcos?.length) erros.push(`${r.id}: o apoio não tem marcos`);
  }
  return erros;
}
