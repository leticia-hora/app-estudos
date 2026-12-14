/* crescimento.js — a árvore da constância (3.8, D39): cresce com os dias de estudo, ganha folhas com as horas de
   foco, flores com os acertos e frutos com as questões que a escada de revisões já levou aos 14 dias.
   Tudo sai dos registros que já existem (sessões, metas e tentativas): nada novo é gravado, então a árvore viaja no
   "Levar meus dados" e é a mesma em qualquer aparelho. Os quatro números só somam, então ela nunca murcha (D22).
   Lógica pura, sem DOM e sem rede, testada no Node. */
import { diaKey, dur, plural } from "../../core/util.js";
import { porDia, metaDoDia } from "../../core/calc.js";
import { cartoes, ESCADA } from "../revisoes/escada.js";

// os estágios pelos dias de estudo (o dia com a meta cumprida, D12), somados, sem exigir sequência. Os 66 dias são a
// média que Lally e colegas (2010) mediram para um hábito novo ficar automático, com muita variação entre pessoas
export const ESTAGIOS = [
  { dias: 0, nome: "Semente", frase: "Uma semente plantada. O primeiro dia de estudo a faz germinar." },
  { dias: 1, nome: "Broto", frase: "Germinou! Cada dia de estudo faz o broto crescer." },
  { dias: 3, nome: "Muda", frase: "Virou muda. O estudo começa a ter lugar na sua semana." },
  { dias: 7, nome: "Arvoreta", frase: "Já é uma arvoreta: a primeira semana de dias de estudo ficou para trás." },
  { dias: 14, nome: "Árvore jovem", frase: "O tronco firmou: as duas primeiras semanas de estudo ficaram para trás." },
  { dias: 30, nome: "Árvore", frase: "A copa já faz sombra: o primeiro mês de dias de estudo ficou para trás." },
  { dias: 66, nome: "Árvore adulta", frase: "A marca da rotina: em média, um hábito novo fica automático por volta dos 66 dias." },
  { dias: 100, nome: "Árvore frondosa", frase: "Cem dias de estudo e contando. Daqui em diante, ela segue dando flores e frutos." },
];

// a questão vira fruto quando chega ao degrau de 14 dias: acertou nas revisões de 1, 3 e 7 dias
export const DEGRAU_FRUTO = ESCADA.indexOf(14);

// os eixos, na ordem da tela: o que muda na árvore e os marcos (dias, horas, acertos e frutos)
export const EIXOS = [
  { id: "dias", nome: "Constância", parte: "o tronco e os galhos", marcos: ESTAGIOS.slice(1).map(e => e.dias) },
  { id: "foco", nome: "Foco", parte: "as folhas", marcos: [1, 5, 10, 25, 50, 100, 200] },
  { id: "acertos", nome: "Acertos", parte: "as flores", marcos: [10, 50, 100, 250, 500, 1000] },
  { id: "frutos", nome: "Domínio", parte: "os frutos", marcos: [1, 5, 10, 25, 50, 100] },
];

// quanto cabe em cada estágio; semente, broto e muda ainda não dão flor nem fruto
export const CABE = [
  { folhas: 0, flores: 0, frutos: 0 }, { folhas: 2, flores: 0, frutos: 0 }, { folhas: 4, flores: 0, frutos: 0 },
  { folhas: 14, flores: 3, frutos: 2 }, { folhas: 24, flores: 6, frutos: 4 }, { folhas: 36, flores: 9, frutos: 6 },
  { folhas: 50, flores: 12, frutos: 9 }, { folhas: 64, flores: 16, frutos: 12 },
];

// os números da árvore até `hoje`, com as listas que datam cada marco:
// tempo: [dia, segundos] por dia, em ordem; diasEstudo, acertosDias e frutosDias: um dia por item, em ordem.
// Acerto vale no máximo um por questão por dia, para repetir a mesma questão não contar várias vezes
export function medidas({ sessoes = [], metas = [], tentativas = [] } = {}, hoje = diaKey()) {
  const tempo = [...porDia(sessoes)].filter(([dia, seg]) => dia <= hoje && seg > 0).sort(([a], [b]) => a.localeCompare(b));
  const diasEstudo = tempo.filter(([dia, seg]) => seg >= metaDoDia(metas, dia) * 60).map(([dia]) => dia);
  const ate = tentativas.filter(t => diaKey(t.em) <= hoje);
  const acertosDias = [...new Set(ate.filter(t => t.acertou).map(t => `${diaKey(t.em)} ${t.pacote}:${t.questao}`))].map(k => k.slice(0, 10)).sort();
  const frutosDias = cartoes(ate).map(c => c.alcancou[DEGRAU_FRUTO]).filter(em => em != null).map(em => diaKey(em)).sort();
  return {
    tempo, diasEstudo, acertosDias, frutosDias,
    dias: diasEstudo.length, focoSeg: tempo.reduce((s, [, seg]) => s + seg, 0), acertos: acertosDias.length, frutos: frutosDias.length,
  };
}

export const estagio = dias => ESTAGIOS.findLastIndex(e => dias >= e.dias);
const valor = (m, id) => id === "foco" ? m.focoSeg / 3600 : m[id];

// o que aparece no desenho: o estágio e quantas folhas, flores e frutos, até o que cabe nele.
// As folhas enchem a copa conforme os marcos de foco; cada 5 acertos dão uma flor; cada fruto é uma questão
export function aparencia(m) {
  const e = estagio(m.dias), cabe = CABE[e], foco = EIXOS[1].marcos;
  const nivel = foco.filter(h => m.focoSeg >= h * 3600).length;
  const folhas = e < 3 ? cabe.folhas : Math.round(cabe.folhas * (0.3 + 0.7 * nivel / foco.length));
  return { estagio: e, nome: ESTAGIOS[e].nome, folhas, flores: Math.min(cabe.flores, Math.floor(m.acertos / 5)), frutos: Math.min(cabe.frutos, m.frutos) };
}

export function tituloMarco(id, alvo) {
  if (id === "dias") return `${plural(alvo, "dia de estudo", "dias de estudo")}: virou ${ESTAGIOS.find(e => e.dias === alvo).nome.toLowerCase()}`;
  if (id === "foco") return `${plural(alvo, "hora de foco", "horas de foco")}: mais folhas`;
  if (id === "acertos") return `${alvo} acertos: mais flores`;
  return alvo === 1 ? "O primeiro fruto: uma questão acertada nas revisões de 1, 3 e 7 dias"
    : `${alvo} frutos: ${alvo} questões acertadas nas revisões de 1, 3 e 7 dias`;
}

// o dia em que o marco chegou: o n-ésimo dia de estudo, acerto ou fruto; no foco, o dia em que a soma passou do alvo
function diaDoMarco(m, id, alvo) {
  if (id === "foco") {
    let soma = 0;
    for (const [dia, seg] of m.tempo) if ((soma += seg) >= alvo * 3600) return dia;
    return null;
  }
  return { dias: m.diasEstudo, acertos: m.acertosDias, frutos: m.frutosDias }[id][alvo - 1] ?? null;
}

// os marcos alcançados, do mais antigo ao mais novo: { id: "dias-7", eixo, alvo, dia, titulo }
export function alcancados(m) {
  const lista = [];
  EIXOS.forEach((e, ordem) => {
    for (const alvo of e.marcos) {
      const dia = diaDoMarco(m, e.id, alvo);
      if (dia) lista.push({ id: `${e.id}-${alvo}`, eixo: e.id, alvo, dia, ordem, titulo: tituloMarco(e.id, alvo) });
    }
  });
  return lista.sort((a, b) => a.dia.localeCompare(b.dia) || a.ordem - b.ordem || a.alvo - b.alvo);
}

// o próximo marco de cada eixo e quanto do caminho até ele já foi feito (de 0 a 1); sem próximo, alvo é null
export const proximos = m => EIXOS.map(e => {
  const atual = valor(m, e.id), alvo = e.marcos.find(x => x > atual) ?? null, anterior = e.marcos.filter(x => x <= atual).at(-1) ?? 0;
  return { ...e, atual, alvo, anterior, fracao: alvo == null ? 1 : (atual - anterior) / (alvo - anterior) };
});

// os marcos que este aparelho ainda não mostrou; sem registro (a primeira vez), nenhum, para não chegar uma enxurrada
export const novos = (lista, vistos) => Array.isArray(vistos) ? lista.filter(x => !vistos.includes(x.id)) : [];

// textos curtos para a tela
const faltam = (n, um, varios) => n === 1 ? `Falta 1 ${um}` : `Faltam ${n} ${varios}`;
export function falta(p, m) {
  if (p.alvo == null) return p.id === "dias" ? "Já é frondosa. Os dias de estudo seguem somando." : "Todos os marcos deste eixo alcançados. Ela segue crescendo.";
  if (p.id === "dias") return `${faltam(p.alvo - m.dias, "dia de estudo", "dias de estudo")} para virar ${ESTAGIOS.find(e => e.dias === p.alvo).nome.toLowerCase()}.`;
  if (p.id === "foco") return `Faltam ${dur(Math.ceil((p.alvo * 3600 - m.focoSeg) / 60) * 60)} de foco para chegar a ${plural(p.alvo, "hora", "horas")}.`;
  if (p.id === "acertos") return `${faltam(p.alvo - m.acertos, "acerto", "acertos")} para ${p.alvo}.`;
  return `${faltam(p.alvo - m.frutos, "fruto", "frutos")} para ${p.alvo}.`;
}
export const valorTexto = (p, m) => p.id === "dias" ? plural(m.dias, "dia", "dias") : p.id === "foco" ? dur(m.focoSeg) : String(m[p.id]);
export const contagem = m => `${plural(m.dias, "dia de estudo", "dias de estudo")}, ${dur(m.focoSeg)} de foco, ${plural(m.acertos, "acerto", "acertos")} e ${plural(m.frutos, "fruto", "frutos")}`;
