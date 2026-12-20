/* tela.js — Progresso: a árvore da constância (3.8), a semana e o mês de estudo, sem punição (D12, D22), o desempenho
   nas questões (4.2), os resumos do dia, da semana e do mês (4.3), o tempo de foco ideal (4.5), a meta diária e as sessões
   recentes */
import { H, plural, dur, hora, dataCurta, diaKey, deDia, esperar } from "../../core/util.js";
import { ler, gravar, listar } from "../../core/dados.js";
import { semana, mes, metaDoDia, novaMeta } from "../../core/calc.js";
import { anel, semana as dias } from "../../ui/componentes.js";
import { dadosDoEstudo } from "../cronometro/tela.js";
import { cartaoArvore, medidasDe } from "../arvore/tela.js";
import { painel, resumoGeral } from "../desempenho/desempenho.js";
import { intervalo, resumo } from "../desempenho/resumos.js";
import { focoIdeal } from "../desempenho/foco.js";
import { fraseFoco } from "../desempenho/foco-tela.js";

const NOMES = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
const fMes = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const fDia = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long" });

// o card da semana: anel até a soma das metas diárias, a frase gentil e os sete dias (Progresso e Hoje)
export function cartaoSemana(x, hoje = diaKey()) {
  const s = semana(x.sessoes, x.metas, hoje), meta = metaDoDia(x.metas, hoje);
  const frase = s.diasDeEstudo ? `${plural(s.diasDeEstudo, "dia de estudo", "dias de estudo")}. Pausas fazem parte.` : `A semana está começando. Um dia com ${meta} min ou mais já conta.`;
  return H`<section class="card semana">${anel(s.seg / s.metaSeg, dur(s.seg), `de ${dur(s.metaSeg)}`)}<p>${frase}</p>${dias(s.dias.map((d, i) => ({ ...d, nome: NOMES[i] })))}</section>`;
}

export async function montarProgresso(tela) {
  const x = await esperar(tela, H`<h1>Progresso</h1>`, Promise.all([dadosDoEstudo(), listar("tentativas")]).then(([d, tentativas]) => ({ ...d, tentativas })));
  if (!x) return;
  const hoje = diaKey(), m = mes(x.sessoes, x.metas, hoje), meta = metaDoDia(x.metas, hoje);
  const titulo = fMes.format(deDia(hoje)), recentes = [...x.sessoes].sort((p, q) => q.inicio - p.inicio).slice(0, 20);
  const r = resumo({ sessoes: x.sessoes, tentativas: x.tentativas, metas: x.metas }, intervalo("semana", hoje, hoje));
  tela.innerHTML = H`
    <h1>Progresso</h1>
    <h2>Sua árvore</h2>
    ${cartaoArvore(medidasDe(x, x.tentativas, hoje))}
    <h2>Semana</h2>
    ${cartaoSemana(x, hoje)}
    <h2>${titulo[0].toUpperCase() + titulo.slice(1)}</h2>
    <section class="card">
      ${dias(m.dias.map(d => ({ ...d, nome: fDia.format(deDia(d.dia)), rotulo: String(Number(d.dia.slice(8))) })), m.vazios)}
      <p class="nota">${plural(m.diasDeEstudo, "dia de estudo", "dias de estudo")} no mês. Conta como dia de estudo o dia com a meta cumprida.</p>
    </section>
    <h2>Questões</h2>
    <a class="linha" href="#desempenho"><span class="linha-texto"><span class="linha-titulo">Desempenho nas questões</span><span class="linha-sub">${resumoGeral(painel(x.tentativas).geral)}</span></span></a>
    <h2>Resumos</h2>
    <a class="linha" href="#resumos"><span class="linha-texto"><span class="linha-titulo">Resumo do dia, da semana e do mês</span><span class="linha-sub">Esta semana: ${dur(r.seg)}, ${plural(r.sessoes, "sessão", "sessões")} e ${plural(r.questoes.n, "questão", "questões")}</span></span></a>
    <h2>Foco</h2>
    <a class="linha" href="#foco"><span class="linha-texto"><span class="linha-titulo">Seu tempo de foco ideal</span><span class="linha-sub">${fraseFoco(focoIdeal(x.sessoes, x.tentativas))}</span></span></a>
    <h2>Competências</h2>
    <a class="linha" href="#competencias"><span class="linha-texto"><span class="linha-titulo">Mapa de competências</span><span class="linha-sub">As competências-chave num só gráfico, a partir do que você estudou e acertou</span></span></a>
    <h2>Meta diária</h2>
    <form novalidate>
      <label class="campo">Minutos por dia<input name="min" type="number" inputmode="numeric" min="5" max="600" step="5" value="${meta}"></label>
      <p class="nota">Vale a partir de hoje; os dias anteriores mantêm a meta da época.</p>
      <p class="nota" role="status" data-status></p>
      <button class="botao-2">Salvar meta</button>
    </form>
    <h2>Sessões recentes</h2>
    ${recentes.length
      ? H`<ul class="lista">${recentes.map(r => H`<li><a class="linha" href="#sessao/${r.id}"><span class="linha-texto"><span class="linha-titulo">${r.conteudo || "Sem conteúdo anotado"}</span><span class="linha-sub">${dataCurta(r.dia || diaKey(r.inicio))} · ${hora(r.inicio)} · ${x.nomes.get(r.disciplina) || r.disciplina}</span></span><span class="linha-dir">${dur(r.duracaoSeg)}</span></a></li>`)}</ul>`
      : H`<p class="nota">Nenhuma sessão ainda. O cronômetro fica na aba Hoje e na página de cada disciplina.</p>`}
    <a class="botao-2" href="#sessao/nova">Registrar sessão à mão</a>
    <p><a class="link" href="#dados">Seus dados: levar e trazer backup</a></p>`.s;
  const form = tela.querySelector("form"), status = tela.querySelector("[data-status]");
  form.onsubmit = async e => {
    e.preventDefault();
    const min = parseInt(form.min.value, 10);
    if (!(min >= 5 && min <= 600)) { status.textContent = "A meta vai de 5 a 600 min."; return; }
    try {
      const config = await ler("config", "config");
      await gravar("config", { ...config, id: "config", metas: novaMeta(config?.metas, min, hoje) });
      montarProgresso(tela);
    } catch (err) { status.textContent = `Não salvou (${err?.message || "erro"}). Tente de novo.`; }
  };
}
