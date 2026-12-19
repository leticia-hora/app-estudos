/* prompt.js — "Copiar prompt" (3.7, D20): sem IA dentro do app, a questão, a resposta dada e o contexto viram um texto
   para colar no Claude. Lógica pura, sem DOM e sem rede, testada no Node. */
import { NIVEIS, respostaCerta } from "./teste.js";

export const PEDIDOS = {
  explicar: "Explicar de outro jeito",
  parecidas: "Mais questões parecidas",
  raciocinio: "Corrigir o raciocínio",
};

const letra = i => String.fromCharCode(97 + i);
const numero = v => String(v).replace(".", ",");

// a resposta dada, em texto; null quando ainda não respondeu
function dada(q, resposta) {
  if (resposta == null || Number.isNaN(resposta)) return null;
  if (q.tipo === "escolha") return `${letra(resposta)}) ${q.alternativas[resposta]}`;
  if (q.tipo === "numero") return `${numero(resposta)} ${q.resposta.unidade}`;
  const cumpri = q.criterios.filter((c, i) => resposta.includes(i)), faltou = q.criterios.filter((c, i) => !resposta.includes(i));
  return `resolvi no papel e, comparando com a resolução-modelo, cumpri ${cumpri.length} de ${q.criterios.length} critérios.` +
    (faltou.length ? `\nFaltou:\n${faltou.map(c => `- ${c}`).join("\n")}` : "");
}

const pedidos = {
  explicar: respondeu => `Explique o conceito por trás desta questão de outro jeito, com outra abordagem ou um exemplo concreto, em poucos parágrafos.${respondeu ? "" : " Ainda não respondi: não me dê a resposta final."}`,
  parecidas: () => "Crie 3 questões parecidas, do mesmo nível e sobre o mesmo conceito, com números diferentes. Ponha as respostas e as resoluções todas no fim, separadas, para eu tentar antes de olhar.",
  raciocinio: respondeu => `Confira o meu raciocínio passo a passo e aponte onde ele falha, sem refazer tudo de uma vez.${respondeu ? "" : " Ainda não respondi: não me dê a resposta final."}\n\nMeu raciocínio: (escreva aqui)`,
};

// o texto do prompt. `resposta` é a do registro da tentativa (índice, número ou critérios); `conferida` libera a
// resposta certa e a resolução, que antes de conferir estragariam o Teste-se
export function montarPrompt({ disciplina, unidade, q, resposta, conferida = false, pedido }) {
  const minha = dada(q, resposta), partes = [
    `Estou estudando ${disciplina}, unidade "${unidade}". Esta é uma questão ${q.nivel} (${NIVEIS[q.nivel]}) do meu app de estudos.`,
    `Questão:\n${q.enunciado}`,
  ];
  if (q.tipo === "escolha") partes.push(`Alternativas:\n${q.alternativas.map((a, i) => `${letra(i)}) ${a}`).join("\n")}`);
  if (q.tipo === "numero") partes.push(`A resposta é um número, em ${q.resposta.unidade}.`);
  if (q.tipo === "discursiva") partes.push("É uma questão discursiva, como na prova: vale o método (hipóteses, equação de partida e contas).");
  partes.push(minha ? `Minha resposta: ${minha}` : "Ainda não respondi.");
  if (conferida) {
    if (q.tipo !== "discursiva") partes.push(`Resposta certa: ${respostaCerta(q)}`);
    partes.push(`${q.tipo === "discursiva" ? "Resolução-modelo" : "Resolução"} do app:\n${q.resolucao}`);
  }
  partes.push(`Pedido: ${pedidos[pedido](conferida)}`);
  return partes.join("\n\n") + "\n\nAs fórmulas estão em LaTeX. Responda em português do Brasil.";
}
