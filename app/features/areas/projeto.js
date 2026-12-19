/* projeto.js — as trilhas de projeto de Softwares (5.3, R25 a R36, AD03): os marcos de cada trilha (conteudo/softwares/<id>/
   trilha.json), feitos ou não, e os prompts genéricos do Copilot com o nome do documento que a pessoa escreve. Esse nome
   fica só na tela: não é salvo nem vai em "Levar meus dados" (C04). Lógica pura, sem DOM e sem rede. */

export const idMarco = (trilha, marco) => `${trilha}:${marco}`;

// os marcos da trilha com o registro de cada um (ou null), quantos estão feitos, o próximo a fazer e se a trilha acabou
export function progresso(trilha, registros) {
  const feitos = new Map(registros.filter(r => r.trilha === trilha.id && !r.apagado).map(r => [r.marco, r]));
  const marcos = trilha.marcos.map(m => ({ ...m, feito: feitos.get(m.id) ?? null }));
  const n = marcos.filter(m => m.feito).length;
  return { marcos, feitos: n, total: marcos.length, proximo: marcos.find(m => !m.feito) ?? null, completa: marcos.length > 0 && n === marcos.length };
}

// o registro de um marco feito, para a loja "marcos": { id: "<trilha>:<marco>", trilha, marco, feitoEm, link? }
export const registroMarco = (trilha, marco, em, link) => ({ id: idMarco(trilha, marco), trilha, marco, feitoEm: em, ...(link && { link }) });

// o prompt com o nome do documento entre aspas; sem nome, o lugar fica marcado para completar no Copilot
export const promptCom = (prompt, documento) => prompt.replaceAll("{documento}", String(documento ?? "").trim() ? `"${String(documento).trim()}"` : "[nome do documento]");
