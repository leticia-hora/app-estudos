/* tela.js — o resumo do bloco (#resumo/<CÓDIGO>/<bloco>) e a lista do bloco (#lista/<CÓDIGO>/<bloco>), da 3.9 (D41).
   O resumo junta o que está espalhado nas unidades, na ordem: o que cai na prova, conceitos-chave, fórmulas com quando
   usar e as hipóteses, armadilhas e o "Sei fazer?", que fica marcado na loja "checklist". A lista mistura as questões
   N3 e N4 das unidades e as do bloco, como a prova, 6 de cada vez; as tentativas entram na escada das Revisões. */
import { H, raw, ic, plural, esperar } from "../../core/util.js";
import { listar, gravar, apagar } from "../../core/dados.js";
import { desenharFormulas } from "../../core/formulas.js";
import { markdown, linha, pastaPacote } from "../leitor/pacote.js";
import { desenharFiguras } from "../leitor/figuras.js";
import { carregarPacote } from "../leitor/tela.js";
import { carregarQuestoes, montarQuestoes } from "../questoes/tela.js";
import { sessao } from "../revisoes/pratica.js";
import { blocosDe, lerResumo, marca, marcados, idMarca, candidatasDaLista, unidadeDoBloco } from "./blocos.js";

const texto = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} em ${url}`); return r.text(); };
const voltarPara = codigo => H`<a class="botao-icone" href="#estudar/${codigo}" aria-label="Voltar para a disciplina">${raw(ic.voltar)}</a>`;

// o pacote e o bloco pedidos, ou o motivo de não haver
async function abrirBloco(codigo, id) {
  const pacote = await carregarPacote(codigo);
  const b = (blocosDe(pacote) ?? []).find(x => x.id === id);
  return { pacote, b };
}

const naoAchou = (tela, voltar, codigo, { pacote }) => {
  tela.innerHTML = H`${voltar}<h1>Bloco não encontrado</h1><p>${pacote ? "Este bloco não está no pacote da disciplina." : "Esta disciplina ainda não tem teoria no app."}</p><a class="botao-2" href="#estudar/${codigo}">Abrir a disciplina</a>`.s;
};

export async function montarResumo(tela, [codigo = "", id = ""] = []) {
  codigo = codigo.toUpperCase();
  const voltar = voltarPara(codigo);
  const x = await esperar(tela, voltar, (async () => {
    const r = await abrirBloco(codigo, id);
    if (!r.b) return r;
    const [md, regs] = await Promise.all([texto(`${pastaPacote(codigo)}blocos/${id}.md`), listar("checklist")]);
    return { ...r, resumo: lerResumo(md), feitos: marcados(regs, codigo, id) };
  })(), "Não consegui abrir este resumo");
  if (!x) return;
  if (!x.b) return naoAchou(tela, voltar, codigo, x);
  const { pacote, b, resumo, feitos } = x;
  const titulos = new Map(pacote.topicos.flatMap(t => t.unidades).map(u => [u.id, u.titulo]));
  document.title = `Resumo da ${b.titulo} · App de Estudos`;
  const contagem = () => `${feitos.size} de ${plural(resumo.itens.length, "item", "itens")} que você já sabe fazer`;
  tela.innerHTML = H`
    ${voltar}
    <article class="resumo-bloco" data-area="${pacote.area}">
      <header class="unidade-topo">
        <span class="pilula-area">${pacote.titulo}</span>
        <p class="unidade-meta">${b.titulo} · ${b.nome} · ${plural(b.unidades.length, "unidade", "unidades")}</p>
        <h1>Resumo da ${b.titulo}</h1>
      </header>
      ${resumo.secoes.map(s => H`<section class="resumo-secao"><h2>${s.titulo}</h2>${raw(markdown(s.md))}</section>`)}
      <section class="resumo-secao" aria-labelledby="sei-fazer">
        <h2 id="sei-fazer">Sei fazer?</h2>
        <p class="nota">Marque o que você já consegue fazer sem olhar. O que falta tem o link da unidade.</p>
        <p class="sei-contagem" data-contagem>${contagem()}</p>
        <ul class="lista sei-fazer">${resumo.itens.map(i => H`<li class="sei-item">
          <label class="marcar"><input type="checkbox" data-chave="${i.chave}"${feitos.has(i.chave) ? raw(" checked") : ""}><span>${raw(linha(i.texto))}</span></label>
          <a class="sei-link" href="#unidade/${codigo}/${i.unidade}">Rever: ${titulos.get(i.unidade) ?? i.unidade}</a>
        </li>`)}</ul>
      </section>
    </article>
    <a class="botao" href="#lista/${codigo}/${b.id}">Fazer a lista da ${b.titulo}</a>
    <p class="nota" role="status" data-status></p>`.s;
  const status = tela.querySelector("[data-status]"), cont = tela.querySelector("[data-contagem]");
  tela.querySelector(".sei-fazer").onchange = async e => {
    const caixa = e.target.closest("[data-chave]");
    if (!caixa) return;
    const item = resumo.itens.find(i => i.chave === caixa.dataset.chave), sim = caixa.checked;
    try {
      if (sim) { await gravar("checklist", marca(codigo, b.id, item, Date.now())); feitos.add(item.chave); }
      else { await apagar("checklist", idMarca(codigo, b.id, item.chave)); feitos.delete(item.chave); }
      cont.textContent = contagem();
      status.textContent = "";
    } catch (e2) {
      caixa.checked = !sim;
      status.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`;
    }
  };
  const artigo = tela.querySelector(".resumo-bloco");
  await Promise.all([desenharFormulas(artigo), desenharFiguras(artigo, pastaPacote(codigo))]);
}

// as questões já feitas nesta visita, por bloco, para "Mais 6 questões" não repetir
const feitas = new Map();

export async function montarLista(tela, [codigo = "", id = ""] = [], continuar = false) {
  codigo = codigo.toUpperCase();
  const chaveVisita = `${codigo}/${id}`;
  if (!continuar || !feitas.has(chaveVisita)) feitas.set(chaveVisita, new Set());
  const ja = feitas.get(chaveVisita), voltar = voltarPara(codigo);
  const x = await esperar(tela, voltar, (async () => {
    const r = await abrirBloco(codigo, id);
    if (!r.b) return r;
    const pasta = pastaPacote(codigo);
    const [listas, doBloco, tentativas] = await Promise.all([
      Promise.all(r.b.unidades.map(u => carregarQuestoes(pasta, u).catch(() => []))),
      carregarQuestoes(pasta, unidadeDoBloco(id)).catch(() => []),
      listar("tentativas"),
    ]);
    const porUnidade = new Map(r.b.unidades.map((u, i) => [u, listas[i]]));
    return { ...r, candidatas: candidatasDaLista(r.pacote, r.b, porUnidade, doBloco), doBloco: doBloco.length, tentativas };
  })(), "Não consegui abrir esta lista");
  if (!x) return;
  if (!x.b) return naoAchou(tela, voltar, codigo, x);
  const { b, candidatas } = x;
  document.title = `Lista da ${b.titulo} · App de Estudos`;
  const titulo = H`${voltar}<h1>Lista da ${b.titulo}</h1>`;
  if (!candidatas.length) {
    tela.innerHTML = H`${titulo}<p>A ${b.titulo} ainda não tem questões de nível de prova.</p><a class="botao-2" href="#resumo/${codigo}/${b.id}">Ver o resumo da ${b.titulo}</a>`.s;
    return;
  }
  const itens = sessao(candidatas, x.tentativas, 6, Math.random, ja);
  if (!itens.length) {
    tela.innerHTML = H`${titulo}<p>Você fez as ${candidatas.length} questões da lista nesta visita.</p><p class="nota">As que você errou voltam amanhã nas Revisões, e aparecem primeiro da próxima vez que abrir a lista.</p><button type="button" class="botao-2" data-de-novo>Começar de novo</button><a class="botao-2" href="#resumo/${codigo}/${b.id}">Ver o resumo da ${b.titulo}</a>`.s;
    tela.querySelector("[data-de-novo]").onclick = () => montarLista(tela, [codigo, id]);
    return;
  }
  for (const it of itens) ja.add(`${it.pacote}:${it.q.id}`);
  const faltam = candidatas.length - ja.size;
  tela.innerHTML = H`${titulo}
    <p class="nota">${plural(candidatas.length, "questão", "questões")}: as de nível N3 e N4 das unidades da ${b.titulo}${x.doBloco ? H` e ${plural(x.doBloco, "questão que junta", "questões que juntam")} assuntos, como a prova` : ""}. Primeiro as que você errou da última vez, sem a mesma unidade em seguida.</p>
    <p class="sei-contagem">${ja.size} de ${candidatas.length} nesta visita</p>
    <div class="questoes" data-questoes></div>
    <div class="acoes">${faltam > 0 && H`<button type="button" class="botao-2" data-mais>Mais ${Math.min(6, faltam)} ${faltam === 1 ? "questão" : "questões"}</button>`}<a class="botao-2" href="#resumo/${codigo}/${b.id}">Ver o resumo da ${b.titulo}</a></div>`.s;
  const mais = tela.querySelector("[data-mais]");
  if (mais) mais.onclick = () => { montarLista(tela, [codigo, id], true); scrollTo(0, 0); };
  await montarQuestoes(tela.querySelector("[data-questoes]"), itens, { origem: "lista" });
}
