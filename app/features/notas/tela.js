/* tela.js — as notas da disciplina (#notas/<CÓDIGO>, 4.1, R08, R12): as avaliações com o peso, a data e a nota, a média
   parcial e a nota necessária nas que faltam para chegar à meta, que a pessoa escolhe (padrão 5,0), e o estudo antes de
   cada avaliação ao lado da nota (4.4). As avaliações ficam na loja "notas"; a meta, no registro da disciplina. */
import { H, raw, ic, plural, dur, dataCurta, esperar } from "../../core/util.js";
import { listar, ler, gravar, apagar } from "../../core/dados.js";
import { carregar, juntar } from "../disciplinas/catalogo.js";
import { situacao, frases, ordenar, lerAvaliacao, lerMeta, metaDe, numero, mostrarMedia } from "./notas.js";
import { estudoPorProva } from "../desempenho/estudo-nota.js";
import { pct } from "../desempenho/desempenho.js";

const simples = x => String(x).replace(".", ",");  // o número como a pessoa digitou: 3, 0,3, 7,25

// a linha "Notas e média" da página da disciplina
export function linhaNotas(codigo, avaliacoes, meta) {
  const f = frases(situacao(avaliacoes, meta), meta);
  return H`<a class="linha" href="#notas/${codigo}"><span class="linha-texto"><span class="linha-titulo">Notas e média</span><span class="linha-sub">${f ? f.curta : "Cadastre as provas e os trabalhos, com o peso de cada um"}</span></span></a>`;
}

const campos = (a = {}) => H`
  <label class="campo">Nome<input name="nome" maxlength="40" autocomplete="off" value="${a.nome ?? ""}" placeholder="P1, Lista 2, Projeto"></label>
  <label class="campo">Peso<input name="peso" inputmode="decimal" autocomplete="off" value="${a.peso === undefined ? "1" : simples(a.peso)}"></label>
  <label class="campo">Data<input name="data" type="date" value="${a.data ?? ""}"></label>
  <label class="campo">Nota<input name="nota" inputmode="decimal" autocomplete="off" value="${Number.isFinite(a.nota) ? simples(a.nota) : ""}" placeholder="Em branco até sair"></label>
  <p class="nota" role="alert" data-erro></p>`;

const cardSituacao = (avaliacoes, meta) => {
  const s = situacao(avaliacoes, meta), f = frases(s, meta);
  if (!f) return H`<p>Cadastre as avaliações da disciplina, com o peso de cada uma, como estão no programa. A média e a nota que falta para a meta aparecem aqui.</p>`;
  const media = s.final ?? s.parcial;
  return H`${media !== null && H`<p class="rotulo-numero">${s.final !== null ? "Média final" : "Média parcial"}</p><p class="numero-grande">${mostrarMedia(media)}</p>`}
    <p>${f.texto}</p>
    <p class="nota">${s.feitas.length} de ${plural(s.feitas.length + s.faltam.length, "avaliação", "avaliações")} com nota · meta ${numero(meta)}</p>`;
};

// o estudo antes de cada avaliação com data, ao lado da nota (4.4), sem prometer causa e efeito
const tabelaEstudo = linhas => linhas.length ? H`<table class="tabela">
    <caption class="oculto">O estudo antes de cada avaliação e a nota</caption>
    <thead><tr><th scope="col">Avaliação</th><th scope="col">Estudo</th><th scope="col">Acerto</th><th scope="col">Nota</th></tr></thead>
    <tbody>${linhas.map(l => H`<tr><th scope="row">${l.avaliacao.nome}<small>${dataCurta(l.avaliacao.data).slice(0, 5)}</small></th>
      <td>${dur(l.seg)}<small>${plural(l.dias, "dia", "dias")}</small></td>
      <td>${l.n ? pct(l.taxa) : "—"}<small>${plural(l.n, "resposta", "respostas")}</small></td>
      <td>${Number.isFinite(l.avaliacao.nota) ? numero(l.avaliacao.nota) : "—"}</td></tr>`)}</tbody>
  </table>
  <p class="nota">O estudo de cada avaliação vai do dia seguinte à anterior até a véspera; o dia da prova não entra. Os números ficam lado a lado para você perceber padrões no seu jeito de estudar, mas não provam que um causou o outro: a nota depende também da prova, do assunto e do dia.</p>`
  : H`<p class="nota">Dê uma data às avaliações para ver aqui o estudo antes de cada uma, ao lado da nota.</p>`;

const itemAvaliacao = a => H`<li><details class="avaliacao" data-id="${a.id}">
  <summary class="linha"><span class="linha-texto"><span class="linha-titulo">${a.nome}</span><span class="linha-sub">peso ${simples(a.peso)}${a.data ? ` · ${dataCurta(a.data)}` : ""}</span></span>${Number.isFinite(a.nota) ? H`<span class="nota-valor">${numero(a.nota)}</span>` : H`<span class="linha-dir">sem nota</span>`}</summary>
  <form class="avaliacao-corpo" novalidate>
    ${campos(a)}
    <button class="botao-2">Salvar ${a.nome}</button>
    <details><summary class="botao-2">Apagar avaliação</summary><div class="caixa"><p>A avaliação sai da média desta disciplina.</p><button type="button" class="botao-2" data-apagar>Apagar ${a.nome}</button></div></details>
  </form>
</details></li>`;

export async function montarNotas(tela, [codigo = ""] = []) {
  codigo = codigo.toUpperCase();
  const voltar = H`<a class="botao-icone" href="#estudar/${codigo}" aria-label="Voltar para a disciplina">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, voltar, Promise.all([carregar(), listar("disciplinas"), listar("notas"), listar("sessoes"), listar("tentativas")]), "Não consegui abrir as notas");
  if (!x) return;
  const [cat, regs, todas, sessoes, tentativas] = x, d = juntar(cat.disciplinas, regs).find(y => y.codigo === codigo);
  if (!d) {
    tela.innerHTML = H`${voltar}<h1>${codigo}</h1><p>Esta disciplina não é obrigatória do currículo 18063 e não foi adicionada por você. Se ela é da sua grade, adicione pelo código no catálogo.</p><a class="botao-2" href="#catalogo">Abrir o catálogo</a>`.s;
    return;
  }
  document.title = `Notas de ${d.nome} · App de Estudos`;
  let avaliacoes = todas.filter(a => a.disciplina === codigo), meta = metaDe(d);
  tela.innerHTML = H`
    ${voltar}
    <p class="nota">${d.nome} · ${codigo}</p>
    <h1>Notas</h1>
    <div class="card" data-situacao></div>
    <h2>Avaliações</h2>
    <ul class="lista" data-lista></ul>
    <details data-nova${avaliacoes.length ? "" : raw(" open")}>
      <summary class="botao-2">Adicionar avaliação</summary>
      <form class="caixa" novalidate>${campos()}<button class="botao-2">Adicionar</button></form>
    </details>
    <p class="nota" role="status" data-status></p>
    <h2>Estudo antes de cada avaliação</h2>
    <section class="card" data-estudo></section>
    <h2>Meta</h2>
    <label class="campo">Média que você quer alcançar<input data-meta inputmode="decimal" autocomplete="off" value="${numero(meta)}"></label>
    <p class="nota">O padrão é 5,0, a média de aprovação. A média usa o peso de cada avaliação, como no programa da disciplina.</p>`.s;
  const [card, lista, nova, status, campoMeta, estudo] = ["[data-situacao]", "[data-lista]", "[data-nova]", "[data-status]", "[data-meta]", "[data-estudo]"].map(s => tela.querySelector(s));
  const avisa = t => { status.textContent = t; };
  const desenhar = () => {
    card.innerHTML = cardSituacao(avaliacoes, meta).s;
    lista.innerHTML = (avaliacoes.length ? H`${ordenar(avaliacoes).map(itemAvaliacao)}` : H`<li class="nota">Nenhuma avaliação ainda.</li>`).s;
    estudo.innerHTML = tabelaEstudo(estudoPorProva(codigo, avaliacoes, sessoes, tentativas)).s;
  };

  // grava a avaliação do formulário (nova ou editada); se a gravação falhar, nada muda na tela
  async function salvar(form, atual) {
    const erro = form.querySelector("[data-erro]"), r = lerAvaliacao(Object.fromEntries(new FormData(form)), codigo, atual);
    if (r.erro) { erro.textContent = r.erro; return; }
    try {
      await gravar("notas", r.registro);
      avaliacoes = avaliacoes.filter(a => a.id !== r.registro.id).concat(r.registro);
      if (!atual) { form.reset(); nova.open = false; nova.querySelector("summary").focus(); }  // o foco não se perde com o formulário fechado
      desenhar();
      avisa(`${r.registro.nome} ${atual ? "salva" : "adicionada"}.`);
    } catch (e) { erro.textContent = `Não salvou (${e?.message || "erro"}). Tente de novo.`; }
  }
  nova.querySelector("form").onsubmit = e => { e.preventDefault(); salvar(e.target); };
  lista.onsubmit = e => { e.preventDefault(); salvar(e.target, avaliacoes.find(a => a.id === e.target.closest("[data-id]").dataset.id)); };
  lista.onclick = async e => {
    const b = e.target.closest("[data-apagar]");
    if (!b) return;
    const a = avaliacoes.find(y => y.id === b.closest("[data-id]").dataset.id);
    try {
      await apagar("notas", a.id);
      avaliacoes = avaliacoes.filter(y => y !== a);
      desenhar();
      avisa(`${a.nome} apagada.`);
    } catch (e2) { avisa(`Não apagou (${e2?.message || "erro"}). Tente de novo.`); }
  };
  campoMeta.onchange = async () => {
    const m = lerMeta(campoMeta.value);
    if (m === null) { avisa("A meta vai de 0 a 10, como 5,0 ou 7,0."); campoMeta.value = numero(meta); return; }
    try {
      await gravar("disciplinas", { ...await ler("disciplinas", codigo), id: codigo, codigo, notaMinima: m });
      meta = m; campoMeta.value = numero(m);
      desenhar();
      avisa(`Meta salva: ${numero(m)}.`);
    } catch (e) { avisa(`Não salvou a meta (${e?.message || "erro"}). Tente de novo.`); campoMeta.value = numero(meta); }
  };
  desenhar();
}
