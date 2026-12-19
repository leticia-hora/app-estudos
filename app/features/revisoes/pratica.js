/* pratica.js — prática intercalada e caderno de erros (3.5, R01, R19). Lógica pura, sem DOM e sem rede, testada
   no Node. As tentativas da prática vão para a mesma loja "tentativas" da 3.3, com origem "pratica". */

// a última tentativa de cada questão ("<pacote>:<questao>")
function ultimas(tentativas) {
  const m = new Map();
  for (const t of tentativas) {
    const k = `${t.pacote}:${t.questao}`;
    if (!m.has(k) || t.em > m.get(k).em) m.set(k, t);
  }
  return m;
}

// n questões das candidatas ({ q, pacote, unidade }), na prioridade: errada na última vez, nunca respondida, acertada
// há mais tempo; empates pelo `sorteio`. Escolhe intercalando: evita a mesma unidade em seguida e, havendo outra
// disciplina, prefere trocar de disciplina. `excluir` tem as chaves "<pacote>:<questao>" já feitas nesta visita
export function sessao(candidatas, tentativas, n = 6, sorteio = Math.random, excluir = new Set()) {
  const ult = ultimas(tentativas);
  const fila = candidatas.filter(c => !excluir.has(`${c.pacote}:${c.q.id}`)).map(c => {
    const t = ult.get(`${c.pacote}:${c.q.id}`);
    return { c, grupo: !t ? 1 : t.acertou ? 2 : 0, em: t?.em ?? 0, s: sorteio() };
  }).sort((a, b) => a.grupo - b.grupo || (a.grupo === 2 ? a.em - b.em : 0) || a.s - b.s).map(x => x.c);
  const escolhidas = [];
  while (escolhidas.length < n && fila.length) {
    const ant = escolhidas.at(-1);
    const i = [c => c.unidade !== ant?.unidade && c.pacote !== ant?.pacote, c => c.unidade !== ant?.unidade, () => true]
      .map(ok => fila.findIndex(ok)).find(i => i >= 0);
    escolhidas.push(...fila.splice(i, 1));
  }
  return escolhidas;
}

// o caderno de erros: por disciplina, cada questão já errada, com o último erro e, se houve, o acerto depois dele.
// → [{ pacote, itens: [{ pacote, unidade, questao, errouEm, acertouEm | null }] }], os erros mais recentes primeiro
export function caderno(tentativas) {
  const porQuestao = new Map();
  for (const t of [...tentativas].sort((a, b) => a.em - b.em)) {
    const k = `${t.pacote}:${t.questao}`;
    const e = porQuestao.get(k) ?? { pacote: t.pacote, unidade: t.unidade, questao: t.questao, errouEm: 0, acertouEm: null };
    if (!t.acertou) Object.assign(e, { errouEm: t.em, acertouEm: null, resposta: t.resposta });
    else if (e.errouEm && !e.acertouEm) e.acertouEm = t.em;
    porQuestao.set(k, e);
  }
  const grupos = new Map();
  for (const e of [...porQuestao.values()].filter(e => e.errouEm).sort((a, b) => b.errouEm - a.errouEm)) {
    if (!grupos.has(e.pacote)) grupos.set(e.pacote, []);
    grupos.get(e.pacote).push(e);
  }
  return [...grupos].map(([pacote, itens]) => ({ pacote, itens }));
}
