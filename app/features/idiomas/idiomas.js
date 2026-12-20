/* idiomas.js — a área de Idiomas (5.4, R37 a R39): o teste de nivelamento, que devolve um nível (C09), a rotina do dia para
   esse nível, o vocabulário com a escada das Revisões (3.4) e os prompts de fala, que são para o computador (C03). Cada trilha
   mora em conteudo/idiomas/<ID>/idioma.json. Lógica pura, sem DOM e sem rede, testada no Node. */
import { cartoes, paraHoje, proximaData } from "../revisoes/escada.js";
import { diaKey } from "../../core/util.js";

export const ACERTO_NIVEL = 0.6;  // passa no nível quem acerta 60% das questões dele (3 de 5)

// as respostas ({ id da questão: índice da alternativa, ou -1 para "Não sei" }) → os acertos de cada nível e o nível: o mais
// alto em que a pessoa passou, contando do primeiro sem pular nenhum (um acerto no chute lá em cima não conta), ou null
export function nivelDoTeste(idioma, respostas) {
  const porNivel = idioma.niveis.map(nivel => {
    const qs = idioma.nivelamento.filter(q => q.nivel === nivel), acertos = qs.filter(q => respostas[q.id] === q.resposta).length;
    return { nivel, acertos, total: qs.length, passou: qs.length > 0 && acertos >= Math.ceil(ACERTO_NIVEL * qs.length) };
  });
  const ate = porNivel.findIndex(x => !x.passou), passou = ate === -1 ? porNivel.length : ate;
  return { nivel: passou ? porNivel[passou - 1].nivel : null, porNivel, acertos: porNivel.reduce((s, x) => s + x.acertos, 0), total: idioma.nivelamento.length };
}

// o registro do teste, para a loja "nivelamentos": { id: "<trilha>:<em em base 36>", trilha, nivel, acertos: { A1: 5, … }, total, em }
export const registroNivel = (trilha, r, em) => ({ id: `${trilha}:${em.toString(36)}`, trilha, nivel: r.nivel, acertos: Object.fromEntries(r.porNivel.map(x => [x.nivel, x.acertos])), total: r.total, em });

// o teste mais recente da trilha, ou null se ainda não fez
export const ultimoTeste = (trilha, registros) => registros.filter(r => r.trilha === trilha && !r.apagado).sort((a, b) => b.em - a.em)[0] ?? null;

// a rotina do nível: a primeira cujo "ate" chega até ele; sem nível (antes do primeiro, ou trilha sem teste), a primeira
export const rotinaDo = (idioma, nivel) => idioma.rotinas.find(r => idioma.niveis.indexOf(r.ate) >= idioma.niveis.indexOf(nivel)) ?? idioma.rotinas.at(-1);

// a tentativa de um cartão, para a loja "vocabulario", com os campos que a escada lê: { id, pacote, questao, acertou, em }
export const tentativaCartao = (trilha, cartao, acertou, em) => ({ id: `${trilha}:${cartao}:${em.toString(36)}`, pacote: trilha, questao: cartao, acertou, em });

// os cartões de hoje: as revisões vencidas, na ordem da escada, e as palavras novas, na ordem do arquivo, do nível da pessoa
// para cima, até a cota da rotina menos as novas que ela já viu hoje. `restantes` conta as que ela ainda não viu desse nível
// para cima, para a tela distinguir "as novas de hoje já foram" de "já viu todas"
export function vocabularioDeHoje(idioma, tentativas, nivel, hoje = diaKey()) {
  const cs = cartoes(tentativas.filter(t => t.pacote === idioma.id && !t.apagado));
  const porId = new Map(idioma.vocabulario.map(v => [v.id, v])), vistos = new Set(cs.map(c => c.questao));
  const revisar = paraHoje(cs, hoje).map(c => porId.get(c.questao)).filter(Boolean);
  const cota = Math.max(0, rotinaDo(idioma, nivel).novasPorDia - cs.filter(c => diaKey(c.historico[0].em) === hoje).length);
  const desde = Math.max(0, idioma.niveis.indexOf(nivel));
  const naoVistas = idioma.vocabulario.filter(v => !vistos.has(v.id) && idioma.niveis.indexOf(v.nivel) >= desde);
  return { revisar, novas: naoVistas.slice(0, cota), proxima: proximaData(cs, hoje), restantes: naoVistas.length };
}

// o prompt de fala com o nível da pessoa
export const promptFala = (prompt, nivel) => prompt.replaceAll("{nivel}", nivel ?? "iniciante");
