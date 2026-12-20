/* certificacao.js — a certificação autodidata de Aeronáutica (5.2, R20 a R24, AD02, D31): os três critérios de cada disciplina
   (a teoria estudada, o acerto mínimo nas questões N3 e N4 e o projeto aplicado) e o certificado, que só sai com todos os
   critérios das disciplinas obrigatórias cumpridos. A AER-7 (Compósitos) é opcional (D31). Lógica pura, sem DOM e sem rede. */

export const ACERTO_MINIMO = 0.7;  // a proposta da 5.2, que vale até a Letícia decidir o valor (D31)
export const obrigatoria = trilha => !/\(opcional\)/i.test(trilha.nome);

// a última resposta de cada questão (o mapa de competências, 5.5, usa também)
export function ultimas(tentativas) {
  const m = new Map();
  for (const t of tentativas) if (!m.has(t.questao) || t.em > m.get(t.questao).em) m.set(t.questao, t);
  return [...m.values()];
}

// os critérios de uma disciplina (uma trilha do conteudo/trilhas.json), a partir do pacote dela (ou null, se ainda não foi
// escrito), das questões do pacote ({ id, nivel }), das leituras, das tentativas e do projeto marcado como feito (ou null):
//  - teoria: todas as unidades do pacote lidas;
//  - acerto: todas as questões N3 e N4 respondidas, com a última resposta de cada uma somando ACERTO_MINIMO ou mais;
//  - projeto: o projeto aplicado do pacote marcado como feito.
// Cada critério leva o instante em que foi cumprido; a disciplina se conclui no último deles
export function criterios({ trilha, pacote = null, questoes = [], leituras = [], tentativas = [], projeto = null }) {
  const cod = trilha.codigo;
  const unidades = pacote ? pacote.topicos.flatMap(t => t.unidades.map(u => u.id)) : [];
  const lidaEm = new Map(leituras.filter(l => l.pacote === cod).map(l => [l.unidade, l.lidaEm]));
  const lidas = unidades.filter(u => lidaEm.has(u));
  const teoria = { feitas: lidas.length, total: unidades.length, ok: unidades.length > 0 && lidas.length === unidades.length };
  teoria.em = teoria.ok ? Math.max(...lidas.map(u => lidaEm.get(u))) : null;

  const n34 = new Set(questoes.filter(q => q.nivel === "N3" || q.nivel === "N4").map(q => q.id));
  const ult = ultimas(tentativas.filter(t => t.pacote === cod && n34.has(t.questao)));
  const certas = ult.filter(t => t.acertou).length;
  const acerto = { respondidas: ult.length, total: n34.size, certas, taxa: ult.length ? certas / ult.length : null };
  acerto.ok = n34.size > 0 && ult.length === n34.size && acerto.taxa >= ACERTO_MINIMO - 1e-9;
  acerto.em = acerto.ok ? Math.max(...ult.map(t => t.em)) : null;

  const proj = { titulo: pacote?.projeto?.titulo ?? null, ok: Number.isFinite(projeto?.feitoEm), em: Number.isFinite(projeto?.feitoEm) ? projeto.feitoEm : null };
  const ok = teoria.ok && acerto.ok && proj.ok;
  return { codigo: cod, nome: trilha.nome, base: trilha.base ?? "", obrigatoria: obrigatoria(trilha), temPacote: !!pacote, teoria, acerto, projeto: proj, ok,
    concluidaEm: ok ? Math.max(teoria.em, acerto.em, proj.em) : null };
}

// o certificado: liberado só quando todas as disciplinas obrigatórias estão concluídas; emitido no dia da última delas
export function certificado(disciplinas) {
  const obrig = disciplinas.filter(d => d.obrigatoria), faltam = obrig.filter(d => !d.ok);
  const liberado = obrig.length > 0 && !faltam.length;
  return { liberado, faltam, concluidas: disciplinas.filter(d => d.ok), obrigatorias: obrig.length, emitidoEm: liberado ? Math.max(...obrig.map(d => d.concluidaEm)) : null };
}

// quantos dos três critérios a disciplina já cumpriu, para a linha da área
export const cumpridos = d => [d.teoria.ok, d.acerto.ok, d.projeto.ok].filter(Boolean).length;
