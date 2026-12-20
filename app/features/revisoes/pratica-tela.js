/* pratica-tela.js — a prática intercalada (#pratica) e o caderno de erros (#erros), dentro da aba Revisões (3.5).
   A prática usa as unidades já lidas ou respondidas, de qualquer pacote; cada resposta grava uma tentativa com
   origem "pratica", que também entra na escada das Revisões. */
import { H, raw, ic, diaKey, dia, plural, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { desenharFormulas } from "../../core/formulas.js";
import { carregarPacote, pastaPacote } from "../leitor/tela.js";
import { markdown, linha } from "../leitor/pacote.js";
import { carregarQuestoes, montarQuestoes, figuraDaQuestao, levar, ligarLevar } from "../questoes/tela.js";
import { montarPrompt } from "../questoes/prompt.js";
import { desenharFiguras } from "../leitor/figuras.js";
import { blocosDe, unidadeDoBloco } from "../blocos/blocos.js";
import { respostaCerta } from "../questoes/teste.js";
import { sessao, caderno } from "./pratica.js";

const voltar = H`<a class="botao-icone" href="#revisoes" aria-label="Voltar para as Revisões">${raw(ic.voltar)}</a>`;
// o título de cada unidade e, das questões só de um bloco (3.9), "Lista da P1"
const titulos = pac => new Map([...(pac?.topicos.flatMap(t => t.unidades).map(u => [u.id, u.titulo]) ?? []),
  ...(blocosDe(pac) ?? []).map(b => [unidadeDoBloco(b.id), `Lista da ${b.titulo}`])]);

// as questões das unidades já lidas ou respondidas, de todos os pacotes
async function estudadas() {
  const [leituras, tentativas] = await Promise.all([listar("leitura"), listar("tentativas")]);
  const porPacote = new Map();
  for (const r of [...leituras, ...tentativas]) porPacote.set(r.pacote, (porPacote.get(r.pacote) ?? new Set()).add(r.unidade));
  const listas = await Promise.all([...porPacote].map(async ([p, us]) => {
    const nomes = titulos(await carregarPacote(p).catch(() => null));
    const unidades = [...us].filter(u => nomes.has(u));
    const qs = await Promise.all(unidades.map(u => carregarQuestoes(pastaPacote(p), u).catch(() => [])
      .then(lista => lista.map(q => ({ q, pacote: p, unidade: u, cabeca: `${p} · ${nomes.get(u)}` })))));
    return qs.flat();
  }));
  const candidatas = listas.flat();
  return { tentativas, candidatas, unidades: new Set(candidatas.map(c => `${c.pacote}/${c.unidade}`)).size };
}

// as questões já feitas nesta visita, para "Mais 6 questões" não repetir
const feitas = new Set();

export async function montarPratica(tela, params, continuar = false) {
  if (!continuar) feitas.clear();
  const titulo = H`${voltar}<h1>Prática intercalada</h1>`;
  const x = await esperar(tela, titulo, estudadas());
  if (!x) return;
  if (x.unidades < 2) {
    tela.innerHTML = H`${titulo}<p>A prática mistura questões de unidades diferentes, e por isso precisa de pelo menos duas unidades estudadas.</p><p class="nota">Leia mais uma unidade na Teoria de uma disciplina e volte aqui.</p><a class="botao-2" href="#estudar">Estudar</a>`.s;
    return;
  }
  const itens = sessao(x.candidatas, x.tentativas, 6, Math.random, feitas);
  if (!itens.length) {
    tela.innerHTML = H`${titulo}<p>Você já fez todas as questões das unidades estudadas nesta visita.</p><button type="button" class="botao-2" data-de-novo>Começar de novo</button>`.s;
    tela.querySelector("[data-de-novo]").onclick = () => montarPratica(tela, params);
    return;
  }
  for (const it of itens) feitas.add(`${it.pacote}:${it.q.id}`);
  tela.innerHTML = H`${titulo}
    <p class="nota">${plural(itens.length, "questão", "questões")} de unidades diferentes, primeiro as que você errou da última vez. Misturar os assuntos dá mais trabalho agora e fixa melhor.</p>
    <div class="questoes" data-questoes></div>
    <div class="acoes"><button type="button" class="botao-2" data-mais>Mais 6 questões</button><a class="botao-2" href="#revisoes">Voltar às Revisões</a></div>`.s;
  tela.querySelector("[data-mais]").onclick = () => { montarPratica(tela, params, true); scrollTo(0, 0); };
  await montarQuestoes(tela.querySelector("[data-questoes]"), itens, { origem: "pratica" });
}

// o caderno: por disciplina, as questões já erradas, com o enunciado, a resposta certa e a resolução
async function dadosDoCaderno() {
  const grupos = caderno(await listar("tentativas"));
  const arquivos = new Map();
  const questoes = (p, u) => arquivos.get(`${p}/${u}`) ?? arquivos.set(`${p}/${u}`, carregarQuestoes(pastaPacote(p), u).catch(() => [])).get(`${p}/${u}`);
  return Promise.all(grupos.map(async g => {
    const pac = await carregarPacote(g.pacote).catch(() => null), nomes = titulos(pac);
    const itens = await Promise.all(g.itens.map(async e => ({ ...e, q: (await questoes(e.pacote, e.unidade)).find(q => q.id === e.questao), unidadeTitulo: nomes.get(e.unidade) ?? e.unidade })));
    return { pacote: g.pacote, titulo: pac?.titulo ?? g.pacote, itens: itens.filter(e => e.q) };
  }));
}

const erro = e => H`<li><details class="erro"${e.acertouEm ? raw(" data-corrigida") : ""}>
  <summary class="linha"><span class="linha-texto"><span class="linha-titulo">${e.unidadeTitulo} · ${e.q.nivel}</span><span class="linha-sub">Errou em ${dia(diaKey(e.errouEm))}${e.acertouEm ? `; acertou em ${dia(diaKey(e.acertouEm))}` : " · pendente"}</span></span></summary>
  <div class="erro-corpo">
    ${figuraDaQuestao(e.q)}
    <div class="questao-enunciado">${raw(markdown(e.q.enunciado))}</div>
    ${e.q.tipo !== "discursiva" && H`<p><strong>Resposta certa:</strong> ${raw(linha(respostaCerta(e.q)))}</p>`}
    <div class="questao-enunciado"><p><strong>Resolução</strong></p>${raw(markdown(e.q.resolucao))}</div>
    ${levar}
  </div>
</details></li>`;

export async function montarErros(tela, [pacote] = []) {
  const titulo = H`${voltar}<h1>Caderno de erros</h1>`;
  const grupos = await esperar(tela, titulo, dadosDoCaderno());
  if (!grupos) return;
  const com = grupos.filter(g => g.itens.length);
  if (!com.length) {
    tela.innerHTML = H`${titulo}<p>Nenhum erro registrado ainda.</p><p class="nota">As questões que você errar no Teste-se, nas Revisões ou na prática aparecem aqui, com a resolução e a data.</p>`.s;
    return;
  }
  tela.innerHTML = H`${titulo}
    <p class="nota">Cada questão que você já errou, com a resolução. As corrigidas são as que você acertou depois do último erro.</p>
    <label class="marcar"><input type="checkbox" data-pendentes checked>Só as pendentes</label>
    ${com.map(g => { const pend = g.itens.filter(e => !e.acertouEm).length; return H`<section class="grupo" data-pacote="${g.pacote}">
      <h2>${g.titulo}</h2>
      <p class="nota">${plural(pend, "pendente", "pendentes")}, ${plural(g.itens.length - pend, "corrigida", "corrigidas")}</p>
      <ul class="lista">${g.itens.map(erro)}</ul>
    </section>`; })}`.s;
  const filtro = tela.querySelector("[data-pendentes]");
  const aplicar = () => { for (const d of tela.querySelectorAll(".erro[data-corrigida]")) d.parentElement.hidden = filtro.checked; };
  // "Levar ao Claude" com a última resposta errada
  const erros = com.flatMap(g => g.itens.map(e => ({ ...e, disciplina: g.titulo === g.pacote ? g.pacote : `${g.pacote} · ${g.titulo}` })));
  for (const [n, caixa] of [...tela.querySelectorAll(".erro .levar")].entries()) {
    const e = erros[n];
    ligarLevar(caixa, pedido => montarPrompt({ disciplina: e.disciplina, unidade: e.unidadeTitulo, q: e.q, resposta: e.resposta, conferida: true, pedido }));
  }
  filtro.onchange = aplicar;
  aplicar();
  if (pacote) tela.querySelector(`.grupo[data-pacote="${CSS.escape(pacote)}"]`)?.scrollIntoView();
  await Promise.all([desenharFormulas(tela), ...[...tela.querySelectorAll(".grupo[data-pacote]")].map(s => desenharFiguras(s, pastaPacote(s.dataset.pacote)))]);
}
