/* catalogo.js — as obrigatórias do currículo 18063 (D11), a matrícula e as disciplinas adicionadas pelo código.
   Lógica pura, sem DOM, para os testes rodarem no Node; só carregar() usa a rede. */
import { semAcento, diaKey } from "../../core/util.js";

// o catálogo e as trilhas vêm do repositório (conteudo/); o service worker guarda uma cópia para abrir offline
const pedidos = new Map();
const buscar = caminho => {
  if (!pedidos.has(caminho)) pedidos.set(caminho, fetch(caminho)
    .then(r => { if (!r.ok) throw new Error(`indisponível (${r.status})`); return r.json(); })
    .catch(e => { pedidos.delete(caminho); throw e; }));
  return pedidos.get(caminho);
};
export const carregar = () => buscar("conteudo/catalogos/eesc-18063.json");
export const carregarTrilhas = () => buscar("conteudo/trilhas.json");

// as obrigatórias com a matrícula dos registros, mais as adicionadas pelo código (registros com manual: true).
// Uma adicionada com código que está no catálogo não se repete: vale a do catálogo, com a matrícula do registro.
// A meta da média (notaMinima, 4.1) também vem do registro.
export function juntar(catalogo, registros) {
  const reg = new Map(registros.map(r => [r.id, r])), noCatalogo = new Set(catalogo.map(d => d.codigo));
  return catalogo.map(d => ({ ...d, origem: "catalogo", matriculada: !!reg.get(d.codigo)?.matriculada, desde: reg.get(d.codigo)?.desde, notaMinima: reg.get(d.codigo)?.notaMinima }))
    .concat(registros.filter(r => r.manual && !noCatalogo.has(r.id)).map(r => ({ ...r, codigo: r.id, origem: "manual", matriculada: !!r.matriculada })));
}

// busca por código ou nome, sem acento e sem diferença de maiúsculas; periodo 0 = todos
export function filtrar(lista, { q = "", periodo = 0 } = {}) {
  const busca = semAcento(q.trim());
  return lista.filter(d => (!periodo || d.periodo === periodo) && (!busca || semAcento(`${d.codigo} ${d.nome}`).includes(busca)));
}

// [[período, disciplinas], …] do 1º ao 10º; sem período (0) no fim
export const porPeriodo = lista => [...Map.groupBy(lista, d => d.periodo || 0)].sort(([a], [b]) => (a || 99) - (b || 99));

// as disciplinas que têm esta como requisito
export const abreCaminho = (catalogo, codigo) => catalogo.filter(d => (d.requisitos || []).some(r => r.codigo === codigo));

// registro da matrícula: o "desde" nasce na primeira marcação e fica quando ela desmarca
export function matricula(atual, codigo, sim, hoje = diaKey()) {
  const desde = atual?.desde || (sim ? hoje : null);
  return { ...atual, id: codigo, codigo, matriculada: sim, ...(desde && { desde }) };
}

// disciplina de outra grade, adicionada pelo código (D11): { erro } com o que corrigir, ou { registro } pronto para gravar
const COD = /^[A-Z0-9]{7}$/;
export function novaManual({ codigo, nome, periodo, creditosAula, creditosTrab }, lista, hoje = diaKey()) {
  const c = String(codigo ?? "").trim().toUpperCase(), n = String(nome ?? "").trim(), ja = lista.find(d => d.codigo === c);
  if (!COD.test(c)) return { erro: "O código tem 7 letras ou números, como SEM0533." };
  if (ja?.origem === "catalogo") return { erro: `${c} já está no catálogo: ${ja.nome}. Marque a matrícula na lista.` };
  if (ja) return { erro: `${c} já foi adicionada.` };
  if (n.length < 3) return { erro: "Escreva o nome da disciplina, como aparece no Júpiter." };
  const num = v => Math.max(0, Math.min(30, parseInt(v, 10) || 0)), p = parseInt(periodo, 10);
  const ca = num(creditosAula), ct = num(creditosTrab);
  return { registro: { id: c, codigo: c, nome: n, periodo: p >= 1 && p <= 10 ? p : null, creditosAula: ca, creditosTrab: ct, ch: ca * 15 + ct * 30, manual: true, matriculada: true, desde: hoje } };
}
