/* tela.js — o desempenho nas questões (#desempenho, 4.2, R02, R09, R19), dentro da aba Progresso: o acerto geral, por
   nível e por disciplina, com os conteúdos de cada uma, a tendência e o caminho para o caderno de erros. */
import { H, raw, ic, plural, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { barra } from "../../ui/componentes.js";
import { carregarPacote } from "../leitor/tela.js";
import { painel, pct, fraseTendencia } from "./desempenho.js";

const voltar = H`<a class="botao-icone" href="#progresso" aria-label="Voltar para o Progresso">${raw(ic.voltar)}</a>`;
const SETA = { sobe: "↑", cai: "↓", estavel: "→" };

// um eixo: o nome, a porcentagem, a barra e a linha com as respostas e a tendência (com o detalhe, se pedido)
const eixo = (nome, g, detalhe = false) => {
  const t = fraseTendencia(g.tendencia);
  return H`<li class="eixo"><p class="eixo-titulo"><span>${nome}</span><span class="eixo-valor">${pct(g.taxa)}</span></p>${barra(g.taxa)}
    <p class="nota">${plural(g.certas, "certa", "certas")} em ${plural(g.n, "resposta", "respostas")}${t && H` · <span class="tendencia" data-sentido="${g.tendencia.sentido}"><span aria-hidden="true">${SETA[g.tendencia.sentido]} </span>${t.rotulo}</span>`}</p>
    ${detalhe && t && H`<p class="nota">${t.detalhe}.</p>`}</li>`;
};

const disciplina = d => H`<section class="card desempenho" data-area="${d.area}" aria-labelledby="des-${d.pacote}">
  <h3 id="des-${d.pacote}">${d.titulo}</h3>
  <ul class="eixos">${eixo("Todas as questões da disciplina", d)}</ul>
  <p class="nota niveis">Por nível: ${d.niveis.map((n, i) => H`${i ? " · " : ""}<span>${n.nivel} ${pct(n.taxa)}</span>`)}</p>
  <h4>Por conteúdo</h4>
  <ul class="eixos">${d.conteudos.map(c => eixo(c.titulo, c))}</ul>
  ${d.caderno.pendentes + d.caderno.corrigidas > 0 && H`<a class="linha" href="#erros/${d.pacote}"><span class="linha-texto"><span class="linha-titulo">Caderno de erros</span><span class="linha-sub">${[d.caderno.pendentes && plural(d.caderno.pendentes, "pendente", "pendentes"), d.caderno.corrigidas && plural(d.caderno.corrigidas, "corrigida", "corrigidas")].filter(Boolean).join(", ")}</span></span></a>`}
</section>`;

export async function montarDesempenho(tela) {
  const titulo = H`${voltar}<h1>Desempenho</h1>`;
  const x = await esperar(tela, titulo, (async () => {
    const tentativas = await listar("tentativas");
    const codigos = [...new Set(tentativas.map(t => t.pacote))];
    const pacotes = await Promise.all(codigos.map(c => carregarPacote(c).catch(() => null)));
    return painel(tentativas, new Map(codigos.map((c, i) => [c, pacotes[i]])));
  })(), "Não consegui abrir o desempenho");
  if (!x) return;
  if (!x.geral.n) {
    tela.innerHTML = H`${titulo}<p>Nenhuma questão respondida ainda.</p><p class="nota">Responda o Teste-se no fim de uma unidade, as Revisões ou a prática, e o seu acerto aparece aqui, por disciplina, conteúdo e nível.</p><a class="botao-2" href="#estudar">Ir para Estudar</a>`.s;
    return;
  }
  tela.innerHTML = H`${titulo}
    <p class="nota">O acerto nas questões do Teste-se, das Revisões, da prática e das listas dos blocos. Cada resposta conta, inclusive as repetidas nas Revisões. A tendência compara as últimas respostas com as anteriores, a partir de 8 respostas.</p>
    <section class="card desempenho" data-area="eesc"><ul class="eixos">${eixo("Todas as questões", x.geral, true)}</ul></section>
    <h2>Por nível</h2>
    <section class="card desempenho"><ul class="eixos">${x.niveis.map(n => eixo(`${n.nivel} · ${n.nome}`, n))}</ul></section>
    <h2>Por disciplina</h2>
    ${x.disciplinas.map(disciplina)}`.s;
}
