/* teste.js — o Teste-se (3.3, R09, R17): corrige a resposta e monta o registro da tentativa (loja "tentativas").
   Lógica pura, sem DOM e sem rede, testada no Node. Formato das questões em conteudo/LEIAME.md. */

// "Quão seguro você está?", gravada como 1, 2 e 3 (docs/DESIGN.md §5)
export const CONFIANCA = ["Chutei", "Em dúvida", "Sabia"];
export const NIVEIS = { N1: "conceito", N2: "aplicação", N3: "várias etapas", N4: "nível de prova" };

// o selo "verificada" (C05): as contas da numérica e da resolução-modelo da discursiva passam pelo verificacao.py do
// pacote, no SymPy; a de escolha é conceitual
export const verificada = q => q.tipo !== "escolha";

// número digitado: "100,6", "100.6", "1.234,5", "-2,5e3"; com vírgula, o ponto é o separador de milhar. NaN se não for número
export function lerNumero(texto) {
  let s = String(texto).trim().replace(/\s/g, "");
  s = s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : s;
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? Number(s) : NaN;
}

// resposta: o índice da alternativa (escolha), o número já lido (numero, com tolerância relativa) ou os índices dos
// critérios que a pessoa cumpriu (discursiva, autoavaliação: acerta quem cumpriu todos)
export const corrigir = (q, resposta) => q.tipo === "escolha" ? resposta === q.resposta
  : q.tipo === "discursiva" ? new Set(resposta.filter(i => q.criterios[i] !== undefined)).size === q.criterios.length
  : Math.abs(resposta - q.resposta.valor) <= q.resposta.tolerancia * Math.abs(q.resposta.valor);

// a resposta certa, escrita para o retorno
export const respostaCerta = q => q.tipo === "escolha"
  ? q.alternativas[q.resposta]
  : `${String(q.resposta.valor).replace(".", ",")} ${q.resposta.unidade}`;

// o registro de uma tentativa; o id junta o pacote, a questão e o fim em base 36, para cada tentativa ficar com o seu;
// origem: "teste" (no fim da unidade) ou "revisao" (na aba Revisões); as gravadas antes da 3.4 não têm o campo
export const tentativa = ({ pacote, unidade, q, resposta, confianca, inicio, fim, origem = "teste" }) => ({
  id: `${pacote}:${q.id}:${fim.toString(36)}`, pacote, unidade, questao: q.id, nivel: q.nivel,
  acertou: corrigir(q, resposta), resposta, confianca, tempoMs: Math.max(0, fim - inicio), em: fim, origem,
});
