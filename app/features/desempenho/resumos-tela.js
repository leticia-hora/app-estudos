/* resumos-tela.js — o resumo do dia, da semana e do mês (#resumos/<periodo>/<chave>, 4.3, R05, R10, D22), dentro da aba
   Progresso: os números do período, o gráfico da semana ou o mapa de calor do mês (app/ui/graficos.js), o tempo por
   disciplina e os conteúdos. */
import { H, raw, ic, plural, dur, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { barra } from "../../ui/componentes.js";
import { graficoSemana, mapaDeCalor, legendaCalor } from "../../ui/graficos.js";
import { dadosDoEstudo } from "../cronometro/tela.js";
import { carregarPacote } from "../leitor/tela.js";
import { nomeDaUnidade, blocoDa } from "../blocos/blocos.js";
import { PERIODOS, intervalo, resumo } from "./resumos.js";
import { pct } from "./desempenho.js";

const SETAS = { dia: ["Dia anterior", "Próximo dia"], semana: ["Semana anterior", "Próxima semana"], mes: ["Mês anterior", "Próximo mês"] };

const numero = (rotulo, valor, sub) => H`<div><dt>${rotulo}</dt><dd>${valor}${sub && H`<small>${sub}</small>`}</dd></div>`;
const certas = c => c.n ? `${plural(c.certas, "certa", "certas")} (${pct(c.certas / c.n)})` : "";

export async function montarResumos(tela, [periodo = "", chave = ""] = []) {
  const voltar = H`<a class="botao-icone" href="#progresso" aria-label="Voltar para o Progresso">${raw(ic.voltar)}</a>`;
  const p = intervalo(periodo, chave);
  const x = await esperar(tela, H`${voltar}<h1>Resumos</h1>`, (async () => {
    const [d, tentativas, leituras] = await Promise.all([dadosDoEstudo(), listar("tentativas"), listar("leitura")]);
    const r = resumo({ sessoes: d.sessoes, tentativas, leituras, metas: d.metas }, p);
    const codigos = [...new Set(r.conteudos.map(c => c.pacote))];
    const pacotes = new Map(await Promise.all(codigos.map(async c => [c, await carregarPacote(c).catch(() => null)])));
    return { r, nomes: d.nomes, pacotes };
  })(), "Não consegui abrir os resumos");
  if (!x) return;
  const { r, nomes, pacotes } = x, nome = c => pacotes.get(c)?.titulo ?? nomes.get(c) ?? c;
  const maxDisc = Math.max(1, ...r.porDisciplina.map(d => d.seg)), [antes, depois] = SETAS[p.periodo];
  const nada = !r.seg && !r.questoes.n && !r.conteudos.length;
  tela.innerHTML = H`${voltar}
    <h1>Resumos</h1>
    <nav class="periodos" aria-label="Período">${Object.entries(PERIODOS).map(([k, n]) => H`<a href="#resumos/${k}"${k === p.periodo ? raw(' aria-current="page"') : ""}>${n}</a>`)}</nav>
    <div class="periodo-topo">
      <a class="botao-icone" href="#resumos/${p.periodo}/${p.anterior}" aria-label="${antes}">${raw(ic.voltar)}</a>
      <h2>${p.titulo}</h2>
      ${p.proxima ? H`<a class="botao-icone" href="#resumos/${p.periodo}/${p.proxima}" aria-label="${depois}">${raw(ic.avancar)}</a>` : H`<span class="botao-icone" aria-hidden="true"></span>`}
    </div>
    <section class="card">
      ${nada && H`<p>Nada registrado neste período. Pausas fazem parte.</p>`}
      <dl class="numeros">
        ${numero("Tempo", dur(r.seg))}
        ${numero("Sessões", r.sessoes)}
        ${p.periodo !== "dia" && numero("Dias de estudo", r.diasDeEstudo, `de ${r.dias.length}`)}
        ${numero("Questões", r.questoes.n, certas(r.questoes))}
        ${numero("Revisões", r.revisoes.n, certas(r.revisoes))}
      </dl>
    </section>
    ${p.periodo === "semana" && H`<section class="card">${graficoSemana(r.dias)}<p class="nota">A linha tracejada é a meta de cada dia.</p></section>`}
    ${p.periodo === "mes" && H`<section class="card">${mapaDeCalor(r.dias)}${legendaCalor}<p class="nota">Cada quadrado é um dia: quanto mais forte, mais tempo de estudo. Os dois tons mais fortes são os dias com a meta cumprida.</p></section>`}
    ${r.porDisciplina.length > 0 && H`<h3>Por disciplina</h3><section class="card desempenho"><ul class="eixos">${r.porDisciplina.map(d => H`<li class="eixo"><p class="eixo-titulo"><span>${nome(d.codigo)}</span><span class="eixo-valor">${dur(d.seg)}</span></p>${barra(d.seg / maxDisc)}<p class="nota">${plural(d.n, "sessão", "sessões")}</p></li>`)}</ul></section>`}
    ${r.conteudos.length > 0 && H`<h3>Conteúdos</h3><ul class="lista">${r.conteudos.map(c => {
      const b = blocoDa(c.unidade), destino = b ? `#lista/${c.pacote}/${b}` : `#unidade/${c.pacote}/${c.unidade}`;
      const partes = [nome(c.pacote), c.lida && "lida", c.n && `${plural(c.n, "questão", "questões")}, ${plural(c.certas, "certa", "certas")}`].filter(Boolean);
      return H`<li><a class="linha" href="${destino}"><span class="linha-texto"><span class="linha-titulo">${nomeDaUnidade(pacotes.get(c.pacote), c.unidade)}</span><span class="linha-sub">${partes.join(" · ")}</span></span></a></li>`;
    })}</ul>`}`.s;
}
