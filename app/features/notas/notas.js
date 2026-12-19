/* notas.js — as notas das provas e dos trabalhos (4.1, R08, R12). Lógica pura: sem DOM e sem IndexedDB.
   Cada avaliação é um registro da loja "notas": { id: "<disciplina>:<uid>", disciplina, nome, peso, data, nota, criadaEm },
   com a data em AAAA-MM-DD (ou "") e a nota de 0 a 10 (ou null enquanto não sai). A meta de cada disciplina é o campo
   notaMinima do registro dela na loja "disciplinas" (padrão 5,0, a média de aprovação). */
import { uid } from "../../core/util.js";
import { lerNumero } from "../questoes/teste.js";

export const META_PADRAO = 5;
const EPS = 1e-9;
const lista = new Intl.ListFormat("pt-BR", { type: "conjunction" });
const fmt = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });

// a média nunca aparece maior do que é (corta na 2ª casa), e a nota necessária nunca aparece menor (sobe na 1ª casa)
export const numero = x => fmt.format(x);
export const mostrarMedia = x => fmt.format(Math.floor(x * 100 + EPS) / 100);
export const mostrarNecessaria = x => fmt.format(Math.ceil(x * 10 - EPS) / 10);

// a média ponderada das avaliações com nota; nas que faltam, a nota necessária (igual em todas) para a média final, pelos
// pesos de todas, chegar à meta, e a maior média final possível (10 em todas as que faltam)
// ponytail: só média ponderada; regras com condição ("se a média das provas passar de 5, …") ficam de fora
export function situacao(avaliacoes, meta = META_PADRAO) {
  const validas = avaliacoes.filter(a => Number.isFinite(a.peso) && a.peso > 0);
  const feitas = validas.filter(a => Number.isFinite(a.nota)), faltam = validas.filter(a => !Number.isFinite(a.nota));
  const soma = (xs, f) => xs.reduce((t, a) => t + f(a), 0);
  const pesoFeitas = soma(feitas, a => a.peso), pesoFaltam = soma(faltam, a => a.peso), pontos = soma(feitas, a => a.nota * a.peso);
  const parcial = feitas.length ? pontos / pesoFeitas : null;
  if (!faltam.length) return { feitas, faltam, parcial, final: parcial, atingiu: parcial !== null && parcial >= meta - EPS };
  const necessaria = Math.max(0, (meta * (pesoFeitas + pesoFaltam) - pontos) / pesoFaltam);
  return { feitas, faltam, parcial, final: null, necessaria, possivel: necessaria <= 10 + EPS, maxima: (pontos + 10 * pesoFaltam) / (pesoFeitas + pesoFaltam) };
}

// a frase do card da página de notas (abaixo da média em número grande) e a linha curta da página da disciplina;
// null quando não há avaliação
export function frases(s, meta = META_PADRAO) {
  if (!s.feitas.length && !s.faltam.length) return null;
  const m = numero(meta);
  if (s.final !== null) return { texto: s.atingiu ? `Meta de ${m} alcançada.` : `A meta era ${m}.`, curta: `Média final ${mostrarMedia(s.final)}` };
  const um = s.faltam.length === 1, prox = um ? "na próxima" : "nas próximas", nomes = lista.format(s.faltam.map(a => a.nome));
  const parcial = s.parcial === null ? `Meta ${m} · nenhuma nota ainda` : `Média parcial ${mostrarMedia(s.parcial)}`;
  if (!s.possivel) return { texto: `Mesmo com 10 ${prox} (${nomes}), a média fecha em ${mostrarMedia(s.maxima)}, abaixo da meta de ${m}.`, curta: `${parcial} · chega a ${mostrarMedia(s.maxima)} com 10 ${prox}` };
  if (s.necessaria === 0) return { texto: `Você já garantiu a meta de ${m}, mesmo com zero ${prox} (${nomes}).`, curta: `${parcial} · meta garantida` };
  const nec = mostrarNecessaria(s.necessaria);
  return { texto: `Para fechar com ${m}, você precisa de ${nec} ${um ? "na próxima" : "em média nas próximas"}: ${nomes}.`, curta: s.parcial === null ? parcial : `${parcial} · precisa de ${nec} ${prox}` };
}

// primeiro as que têm data, da mais antiga para a mais nova; as sem data no fim, na ordem em que foram criadas
export const ordenar = avaliacoes => [...avaliacoes].sort((a, b) => (a.data || "9999-99-99").localeCompare(b.data || "9999-99-99") || (a.criadaEm ?? 0) - (b.criadaEm ?? 0));

// o que a pessoa escreveu no formulário → { erro } com o que corrigir, ou { registro } pronto para gravar (`atual` na edição)
export function lerAvaliacao({ nome, peso, data, nota }, disciplina, atual, t = Date.now()) {
  const n = String(nome ?? "").trim(), p = lerNumero(peso), vazia = String(nota ?? "").trim() === "", x = vazia ? null : lerNumero(nota), d = String(data ?? "");
  if (!n) return { erro: "Dê um nome à avaliação, como P1 ou Lista 2." };
  if (n.length > 40) return { erro: "Use um nome mais curto, de até 40 letras." };
  if (!(p > 0 && p <= 100)) return { erro: "O peso é um número maior que zero, como 1, 2 ou 0,3." };
  if (!vazia && !(x >= 0 && x <= 10)) return { erro: "A nota vai de 0 a 10, com vírgula se precisar, como 7,5. Sem nota ainda, deixe em branco." };
  if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) return { erro: "Confira a data, ou deixe em branco." };
  return { registro: { ...atual, id: atual?.id ?? `${disciplina}:${uid()}`, disciplina, nome: n, peso: p, data: d, nota: vazia ? null : Math.round(x * 100) / 100, criadaEm: atual?.criadaEm ?? t } };
}

// a meta digitada: um número maior que zero e até 10, ou null
export const lerMeta = texto => { const x = lerNumero(texto); return x > 0 && x <= 10 ? Math.round(x * 100) / 100 : null; };
export const metaDe = d => Number.isFinite(d?.notaMinima) ? d.notaMinima : META_PADRAO;
