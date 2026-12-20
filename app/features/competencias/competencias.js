/* competencias.js — o mapa de competências (5.5, AD01): o progresso em cada competência-chave, calculado a partir do que foi
   estudado e acertado. Cada competência junta as fontes dela (conteudo/competencias.json), e cada fonte dá uma fração de 0 a
   1, com a frase que diz de onde ela vem:
    - um pacote de disciplina (da EESC ou de Aeronáutica): a média entre as unidades lidas e as questões com a última resposta
      certa;
    - uma trilha de projeto (Softwares): os marcos feitos;
    - uma trilha de idioma com teste de nivelamento: o nível do último teste (o último nível é 100%); sem teste, as palavras que
      a escada das Revisões já levou aos 14 dias.
   A competência é a média das fontes que já estão no app; sem nenhuma, ela fica "em preparação". Lógica pura, sem DOM e sem
   rede, testada no Node. */
import { plural } from "../../core/util.js";
import { cartoes, ESCADA } from "../revisoes/escada.js";
import { ultimas } from "../areas/certificacao.js";
import { progresso } from "../areas/projeto.js";
import { ultimoTeste } from "../idiomas/idiomas.js";

const FIRME = ESCADA.indexOf(14);  // o degrau dos 14 dias: a palavra "firme", como o fruto da árvore (3.8)
const media = xs => xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null;

// a fonte que ainda não está no app (o pacote ou a trilha em preparação): não entra na média
export const fonteVazia = (codigo, nome) => ({ codigo, nome, fracao: null, texto: "em preparação" });

// um pacote de disciplina: as unidades do pacote e as questões dele ({ id }), das unidades e dos blocos
export function fontePacote(codigo, nome, pacote, questoes, leituras, tentativas) {
  const us = pacote.topicos.flatMap(t => t.unidades.map(u => u.id));
  const lidas = new Set(leituras.filter(l => l.pacote === codigo && !l.apagado).map(l => l.unidade));
  const nLidas = us.filter(u => lidas.has(u)).length, ids = new Set(questoes.map(q => q.id));
  const certas = ultimas(tentativas.filter(t => t.pacote === codigo && !t.apagado && ids.has(t.questao))).filter(t => t.acertou).length;
  const partes = [[nLidas, us.length], [certas, ids.size]].filter(([, total]) => total).map(([feitas, total]) => feitas / total);  // sem questões, só a teoria
  return { codigo, nome, fracao: media(partes) ?? 0, texto: `${nLidas} de ${plural(us.length, "unidade lida", "unidades lidas")} e ${certas} de ${plural(ids.size, "questão", "questões")} com a última resposta certa` };
}

// uma trilha de projeto: os marcos feitos
export function fonteProjeto(codigo, nome, trilha, registros) {
  const p = progresso(trilha, registros);
  return { codigo, nome, fracao: p.total ? p.feitos / p.total : 0, texto: `${p.feitos} de ${plural(p.total, "marco feito", "marcos feitos")}` };
}

// uma trilha de idioma: com teste, o nível do último teste; sem teste, as palavras firmes
export function fonteIdioma(codigo, nome, idioma, testes, tentativas) {
  const n = idioma.niveis;
  if (idioma.nivelamento) {
    const t = ultimoTeste(codigo, testes), k = t ? n.indexOf(t.nivel) + 1 : 0;
    const texto = !t ? "ainda sem o teste de nivelamento" : t.nivel ? `nível ${t.nivel} no último teste: ${k} de ${n.length} níveis, do ${n[0]} ao ${n.at(-1)}` : `antes do ${n[0]} no último teste`;
    return { codigo, nome, fracao: k / n.length, texto };
  }
  const ids = new Set(idioma.vocabulario.map(v => v.id));
  const firmes = cartoes(tentativas.filter(t => t.pacote === codigo && !t.apagado && ids.has(t.questao))).filter(c => c.alcancou[FIRME] != null).length;
  return { codigo, nome, fracao: ids.size ? firmes / ids.size : 0, texto: `${firmes} de ${plural(ids.size, "palavra firme", "palavras firmes")} (que chegaram aos 14 dias nas revisões)` };
}

// o mapa: cada competência de `def` com as fontes dela (`fontes`: o código da trilha → a fonte, e "eesc" → a lista das
// disciplinas da EESC) e a média das que já estão no app, ou null. A competência das disciplinas da EESC (porDisciplinas)
// fica em 0 enquanto a pessoa não cursa nem estudou nenhuma com pacote: o conteúdo existe, só falta começar
export const mapa = (def, fontes) => def.competencias.map(c => {
  const fs = c.fontes.flatMap(f => fontes[f] ?? []), porDisciplinas = c.fontes.includes("eesc");
  return { id: c.id, nome: c.nome, area: c.area, porDisciplinas, fontes: fs, fracao: media(fs.filter(f => f.fracao != null).map(f => f.fracao)) ?? (porDisciplinas ? 0 : null) };
});
