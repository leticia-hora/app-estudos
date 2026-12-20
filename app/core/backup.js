/* backup.js — formato do arquivo "Levar meus dados", leitura com validação, importador da v0.5 e mesclagem.
   Lógica pura: sem DOM e sem IndexedDB, para os testes rodarem no Node. */

// cada registro tem id e updatedAt (ms); apagar vira lápide { apagado: true }, para a exclusão viajar na mesclagem
// leitura: as unidades lidas (3.2), { id: "<pacote>:<unidade>", pacote, unidade, lidaEm }
// tentativas: o Teste-se (3.3), { id: "<pacote>:<questão>:<fim em base 36>", pacote, unidade, questao, nivel, acertou,
// resposta, confianca (1 Chutei, 2 Em dúvida, 3 Sabia), tempoMs, em, origem ("teste" ou "revisao", 3.4) }.
// As Revisões de hoje (3.4) calculam a escada a partir delas: a loja é o histórico completo das revisões (D21)
// cantinho: o Cantinho do Vitor (D45), com os marcos feitos e as sessões do cronômetro de lá (formato em
// app/features/cantinho/trilha.js), separados das sessões e da constância do resto do app
// checklist: os itens do "Sei fazer?" que a pessoa marcou nos resumos dos blocos de prova (3.9), um registro por item
// ({ id: "<pacote>:<bloco>:<chave>", pacote, bloco, chave, unidade, marcadoEm }); desmarcar grava a lápide
// notas: as avaliações de cada disciplina, com o peso, a data e a nota (4.1; formato em app/features/notas/notas.js);
// a meta da média fica no registro da disciplina (notaMinima)
// projetos: o projeto aplicado de cada trilha com certificação (5.2, D31), marcado como feito:
// { id: "<trilha>", trilha, feitoEm, link }; desmarcar grava a lápide
// marcos: os marcos feitos das trilhas de projeto de Softwares (5.3): { id: "<trilha>:<marco>", trilha, marco, feitoEm, link };
// desmarcar grava a lápide. O nome do documento do Copilot nunca é gravado (C04)
// nivelamentos: cada teste de nivelamento feito numa trilha de Idiomas (5.4, C09): { id: "<trilha>:<em em base 36>", trilha,
// nivel (null antes do primeiro nível), acertos: { A1: 5, … }, total, em }; vale o mais recente
// vocabulario: as respostas aos cartões de vocabulário (5.4): { id: "<trilha>:<cartão>:<em em base 36>", pacote (a trilha),
// questao (o cartão), acertou, em }, os campos que a escada das Revisões (3.4) lê, longe das questões dos pacotes
export const LOJAS = ["sessoes", "disciplinas", "config", "leitura", "tentativas", "cantinho", "checklist", "notas", "projetos", "marcos", "nivelamentos", "vocabulario"];

const okId = /^[A-Za-z0-9_.~:@+-]{1,60}$/;  // o mesmo padrão da v0.5
const objeto = x => !!x && typeof x === "object" && !Array.isArray(x);
const exigeObjeto = x => { if (!objeto(x)) throw new Error("O backup tem um registro que não é um objeto."); return x; };

export const montarBackup = (dados, t = Date.now()) => ({ app: "app-estudos", formato: 2, exportadoEm: new Date(t).toISOString(), dados });

// backup da v0.5 (formato 1), da tela "Dados e backup" do app antigo, com os documentos do banco do artifact:
// config (app/config: as metas e `em`), disciplinas (disciplinas/<código>: a matrícula e `em`) e
// sessoes (sessoes/<AAAA-MM> = { mes, sessoes: { id: {...} } }, cada sessão com criadoEm, editadoEm e `doc`).
// o updatedAt sai de `em` ou, na sessão, de editadoEm, criadoEm ou fim; `doc` sai; `apagada: true` vira lápide
export function deV05(o) {
  const config = objeto(o.config) ? [{ ...o.config, id: "config", updatedAt: o.config.em }] : [];
  const disciplinas = Object.entries(objeto(o.disciplinas) ? o.disciplinas : {})
    .map(([codigo, d]) => ({ ...exigeObjeto(d), id: codigo, updatedAt: d.em }));
  const sessoes = new Map();
  for (const mes of Object.values(objeto(o.sessoes) ? o.sessoes : {})) {
    for (const [id, s] of Object.entries(objeto(mes) && objeto(mes.sessoes) ? mes.sessoes : {})) {
      const { doc, apagada, ...resto } = exigeObjeto(s);
      const r = { ...resto, id, updatedAt: s.editadoEm || s.criadoEm || s.fim, ...(apagada && { apagado: true }) };
      // sessão movida de mês aparece duas vezes: lápide no mês antigo e viva no novo; a viva vale
      const antes = sessoes.get(id);
      if (!antes || (antes.apagado && !r.apagado) || (!antes.apagado === !r.apagado && r.updatedAt > antes.updatedAt)) sessoes.set(id, r);
    }
  }
  return { sessoes: [...sessoes.values()], disciplinas, config };
}

// texto do arquivo → { dados: { loja: [registros] }, resumo }; erro com mensagem para a tela
export function lerBackup(texto) {
  let o;
  try { o = JSON.parse(texto); } catch { throw new Error("O arquivo não é um JSON válido."); }
  if (!objeto(o) || o.app !== "app-estudos" || (o.formato !== 1 && o.formato !== 2)) throw new Error("Este arquivo não é um backup do App de Estudos.");
  const bruto = o.formato === 1 ? deV05(o) : objeto(o.dados) ? o.dados : {};
  const dados = {};
  for (const loja of LOJAS) {
    const lista = bruto[loja] ?? [];
    if (!Array.isArray(lista)) throw new Error("O backup está com um formato inesperado.");
    dados[loja] = lista.map(r => {
      exigeObjeto(r);
      if (typeof r.id !== "string" || !okId.test(r.id) || r.id === "." || r.id === "..") throw new Error("Nome de registro inválido no backup: " + String(r.id).slice(0, 60));
      return { ...r, updatedAt: Number.isFinite(r.updatedAt) ? r.updatedAt : 0 };
    });
  }
  const vivos = loja => dados[loja].filter(r => !r.apagado).length;
  return { dados, resumo: { formato: o.formato, exportadoEm: o.exportadoEm || "", sessoes: vivos("sessoes"), disciplinas: vivos("disciplinas"), config: vivos("config") > 0 } };
}

// registros que chegam e devem ser gravados: os que o aparelho não tem e os mais novos; no empate, fica o do aparelho
export function mesclar(locais, chegando) {
  const aqui = new Map(locais.map(r => [r.id, r.updatedAt]));
  const novos = new Map();
  for (const r of chegando) if (!(aqui.get(r.id) >= r.updatedAt) && !(novos.get(r.id)?.updatedAt >= r.updatedAt)) novos.set(r.id, r);
  return [...novos.values()];
}
