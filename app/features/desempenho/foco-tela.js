/* foco-tela.js — o tempo de foco ideal (#foco, 4.5, R06), dentro da aba Progresso: a estimativa, com a faixa provável, e
   cada faixa de duração com o rendimento, as sessões, a nota de foco média e o acerto. */
import { H, raw, ic, plural, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { barra } from "../../ui/componentes.js";
import { focoIdeal, MINIMO, POR_FAIXA } from "./foco.js";
import { pct } from "./desempenho.js";

const voltar = H`<a class="botao-icone" href="#progresso" aria-label="Voltar para o Progresso">${raw(ic.voltar)}</a>`;
const uma = x => x.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// a estimativa numa frase (também a linha do Progresso)
export function fraseFoco(r) {
  if (!r.estimativa) return r.falta ? `Faltam ${plural(r.falta, "sessão", "sessões")} com nota de foco para a estimativa` : "Ainda não há 3 sessões em nenhuma faixa de duração";
  const e = r.estimativa;
  if (e.unica) return `Só a faixa de ${e.melhor.nome} tem 3 sessões ou mais por enquanto; registre sessões de outras durações para comparar`;
  return e.semDiferenca ? "Nenhuma duração se destaca ainda: o rendimento ficou parecido em todas as faixas com 3 sessões ou mais" : `Rende mais em sessões de ${e.melhor.nome} (faixa provável: ${e.faixa})`;
}

const faixa = (f, melhor) => H`<li class="eixo"><p class="eixo-titulo"><span>${f.nome}${f === melhor ? " · a melhor" : ""}</span><span class="eixo-valor">${f.n ? pct(f.rendimento) : "—"}</span></p>${barra(f.rendimento ?? 0)}
  <p class="nota">${f.n ? `${plural(f.n, "sessão", "sessões")}${f.n < POR_FAIXA ? " · poucas para comparar" : ""} · foco ${uma(f.foco)}${f.respostas ? ` · ${pct(f.acerto)} de acerto em ${plural(f.respostas, "resposta", "respostas")}` : ""}` : "Nenhuma sessão nesta faixa"}</p></li>`;

export async function montarFoco(tela) {
  const titulo = H`${voltar}<h1>Tempo de foco ideal</h1>`;
  const x = await esperar(tela, titulo, Promise.all([listar("sessoes"), listar("tentativas")]).then(([s, t]) => focoIdeal(s, t)), "Não consegui abrir o tempo de foco");
  if (!x) return;
  const e = x.estimativa, claro = e && !e.semDiferenca && !e.unica;
  tela.innerHTML = H`${titulo}
    <section class="card">
      ${claro ? H`<p class="rotulo-numero">O seu rendimento é maior em sessões de</p><p class="numero-grande">${e.melhor.nome}</p><p>Faixa provável: <strong>${e.faixa}</strong>. Com mais sessões, ela fica mais estreita.</p>` : H`<p>${fraseFoco(x)}.</p>`}
      <p class="nota">${x.sessoes ? `A partir de ${plural(x.sessoes, "sessão", "sessões")} com nota de foco.` : `A estimativa começa com ${MINIMO} sessões do cronômetro, com a nota de foco do fim de cada uma.`}</p>
    </section>
    <h2>Por duração</h2>
    <section class="card desempenho"><ul class="eixos">${x.faixas.map(f => faixa(f, claro ? e.melhor : null))}</ul></section>
    <p class="nota">O rendimento de cada sessão junta a nota de foco que você dá no fim (de 1 a 5) e, quando você respondeu 3 questões ou mais durante a sessão, o acerto nelas. A faixa provável vai da menor à maior duração que não dá para distinguir da melhor. É uma estimativa das suas próprias sessões, e não uma regra: o assunto, o horário e o cansaço também contam.</p>`.s;
}
