/* tela.js — a aba Revisões (3.4, D21, D22): as questões que vencem hoje, respondidas como no Teste-se. Cada resposta
   grava mais uma tentativa (origem "revisao"), e a escada recalcula a próxima data. Sem nada vencido, a data da
   próxima revisão, sem culpa. */
import { H, raw, ic, diaKey, difDias, dia, plural, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { carregarPacote, pastaPacote } from "../leitor/tela.js";
import { carregarQuestoes, montarQuestoes } from "../questoes/tela.js";
import { cartoes, paraHoje, proximaData } from "./escada.js";

const quando = (d, hoje) => { const n = difDias(hoje, d); return n === 1 ? `amanhã (${dia(d)})` : `em ${n} dias (${dia(d)})`; };
const disciplinas = cs => new Set(cs.map(c => c.pacote)).size;

// a prática intercalada e o caderno de erros (3.5), no fim da aba
const mais = H`<h2>Praticar mais</h2><ul class="lista">
  <li><a class="linha" href="#pratica"><span class="linha-texto"><span class="linha-titulo">Prática intercalada</span><span class="linha-sub">6 questões misturadas, de unidades e disciplinas diferentes</span></span></a></li>
  <li><a class="linha" href="#erros"><span class="linha-texto"><span class="linha-titulo">Caderno de erros</span><span class="linha-sub">As questões que você errou, com a resolução</span></span></a></li>
</ul>`;

// a linha da tela Hoje, ou nada se não há revisão vencida
export function linhaRevisoes(tentativas, hoje = diaKey()) {
  const cs = paraHoje(cartoes(tentativas), hoje);
  return cs.length > 0 && H`<a class="linha" href="#revisoes"><span class="linha-icone">${raw(ic.revisoes)}</span><span class="linha-texto"><span class="linha-titulo">Revisões de hoje</span><span class="linha-sub">${plural(cs.length, "questão", "questões")}, de ${plural(disciplinas(cs), "disciplina", "disciplinas")}</span></span></a>`;
}

// as questões dos cartões vencidos; a que não está mais no pacote fica de fora
async function itens(vencidos) {
  const pacotes = new Map(), arquivos = new Map();
  const de = (mapa, chave, f) => mapa.get(chave) ?? mapa.set(chave, f().catch(() => null)).get(chave);
  const lista = await Promise.all(vencidos.map(async c => {
    const [pacote, qs] = await Promise.all([de(pacotes, c.pacote, () => carregarPacote(c.pacote)), de(arquivos, `${c.pacote}/${c.unidade}`, () => carregarQuestoes(pastaPacote(c.pacote), c.unidade))]);
    const q = qs?.find(x => x.id === c.questao);
    const u = pacote?.topicos.flatMap(t => t.unidades).find(x => x.id === c.unidade);
    return q && { q, pacote: c.pacote, unidade: c.unidade, cabeca: `${c.pacote} · ${u?.titulo ?? c.unidade}` };
  }));
  return lista.filter(Boolean);
}

export async function montarRevisoes(tela) {
  const hoje = diaKey(), titulo = H`<h1>Revisões de hoje</h1>`;
  const x = await esperar(tela, titulo, listar("tentativas").then(async ts => {
    const cs = cartoes(ts), vencidos = paraHoje(cs, hoje);
    return { cs, vencidos, itens: await itens(vencidos) };
  }));
  if (!x) return;
  if (!x.itens.length) {
    const prox = proximaData(x.cs, hoje);
    tela.innerHTML = H`${titulo}
      <p>Nada para revisar hoje.</p>
      <p class="nota">${prox ? `A próxima revisão é ${quando(prox, hoje)}.` : "As questões que você responder no Teste-se, no fim de cada unidade, voltam aqui no dia certo: 1, 3, 7, 14 e 30 dias depois."}</p>
      <a class="botao-2" href="#estudar">Estudar</a>
      ${mais}`.s;
    return;
  }
  tela.innerHTML = H`${titulo}
    <p class="nota">${plural(x.itens.length, "questão", "questões")}, de ${plural(new Set(x.itens.map(i => i.pacote)).size, "disciplina", "disciplinas")}. Cada acerto afasta a próxima revisão (1, 3, 7, 14 e 30 dias); um erro traz a questão de volta amanhã.</p>
    <div class="questoes" data-questoes></div>
    ${mais}`.s;
  // depois de cada resposta, a próxima data daquela questão, já com a tentativa nova
  const aoGravar = async (it, retorno) => {
    const c = cartoes(await listar("tentativas")).find(c => c.id === `${it.pacote}:${it.q.id}`);
    if (c) retorno.querySelector("[data-salvo]").insertAdjacentHTML("beforebegin", H`<p><strong>Próxima revisão:</strong> ${quando(c.proxima, hoje)}.</p>`.s);
  };
  await montarQuestoes(tela.querySelector("[data-questoes]"), x.itens, { origem: "revisao", aoGravar });
}
