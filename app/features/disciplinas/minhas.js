/* minhas.js — "Minhas trilhas" (5.7, D18, D35): cada pessoa escolhe as trilhas de conteudo/trilhas.json que aparecem no app. A
   escolha fica no registro "config" (a lista `trilhas`), que vai em "Levar meus dados" e na sincronização; sem escolha gravada,
   valem todas, e o app fica como sempre foi. Lógica pura, sem DOM e sem rede, testada no Node. */

// as trilhas escolhidas, na ordem do arquivo
export const escolhidas = (trilhas, config) => Array.isArray(config?.trilhas) ? trilhas.filter(t => config.trilhas.includes(t.codigo)) : trilhas;

// a configuração com uma trilha marcada ou desmarcada; a primeira mudança parte de "todas"
export function alternar(config, trilhas, codigo, marcar) {
  const atual = new Set(escolhidas(trilhas, config).map(t => t.codigo));
  if (marcar) atual.add(codigo); else atual.delete(codigo);
  return { ...config, id: "config", trilhas: trilhas.map(t => t.codigo).filter(c => atual.has(c)) };
}

// as áreas com pelo menos uma trilha escolhida (a linha da área em Estudar só aparece para elas)
export const areasEscolhidas = (trilhas, config) => new Set(escolhidas(trilhas, config).map(t => t.area));

// o mapa de competências só com as fontes escolhidas (e as disciplinas da EESC); a competência que fica sem fonte some
export function competenciasEscolhidas(def, trilhas, config) {
  const sim = new Set(escolhidas(trilhas, config).map(t => t.codigo));
  return { ...def, competencias: def.competencias.map(c => ({ ...c, fontes: c.fontes.filter(f => f === "eesc" || sim.has(f)) })).filter(c => c.fontes.length) };
}
