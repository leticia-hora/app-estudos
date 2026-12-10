/* tela.js — o leitor de unidades (3.2, R15, R16): #unidade/<CÓDIGO>/<id da unidade>, com o texto, a figura ao lado
   do conceito e as fórmulas no KaTeX. "Marquei como lida" grava na loja "leitura" e abre a unidade seguinte. */
import { H, raw, ic, esperar } from "../../core/util.js";
import { listar, gravar } from "../../core/dados.js";
import { desenharFormulas, KATEX } from "../../core/formulas.js";
import { segmentos } from "../../ui/componentes.js";
import { markdown, figuras, unidades, idLeitura } from "./pacote.js";
import { testeSe } from "../questoes/tela.js";

// ponytail: só a área EESC tem pacotes por enquanto; as outras trilhas chegam no Bloco 5
export const pastaPacote = codigo => `conteudo/eesc/${codigo}/`;
const valido = codigo => /^[A-Z0-9-]{3,12}$/.test(codigo);
const texto = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} em ${url}`); return r.text(); };

// pacote.json da disciplina, ou null se ela ainda não tem pacote
export async function carregarPacote(codigo) {
  if (!valido(codigo)) return null;
  const r = await fetch(pastaPacote(codigo) + "pacote.json");
  return r.ok ? r.json() : null;
}

// ids das unidades lidas do pacote
export const lidasDe = (leituras, codigo) => new Set(leituras.filter(l => l.pacote === codigo).map(l => l.unidade));

// baixa em segundo plano tudo o que o pacote usa, para o service worker guardar e o pacote abrir offline
export async function baixarPacote(codigo, pacote) {
  const base = pastaPacote(codigo);
  const css = await texto(KATEX + "katex.min.css");
  const fontes = [...css.matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map(m => KATEX + m[1]);
  const textos = await Promise.all(unidades(pacote).map(u => texto(`${base}unidades/${u.id}.md`)));
  await Promise.all(unidades(pacote).map(u => fetch(`${base}questoes/${u.id}.json`)));  // unidade sem questões dá 404, e tudo bem
  const figs = new Set(textos.flatMap(figuras).map(f => `${base}figuras/${f}`));
  await Promise.all([KATEX + "katex.min.js", ...fontes, ...figs].map(u => fetch(u)));
}

// o SVG de cada figura entra na página, para herdar as cores do tema; a descrição fica na <figure> (role="img")
async function desenharFiguras(raiz, base) {
  await Promise.all([...raiz.querySelectorAll("[data-fig]")].map(async f => {
    try {
      f.innerHTML = await texto(base + "figuras/" + f.dataset.fig);
      f.querySelector("svg")?.setAttribute("aria-hidden", "true");
    } catch { f.textContent = f.getAttribute("aria-label"); }
  }));
}

export async function montarUnidade(tela, [codigo = "", id = ""] = []) {
  codigo = codigo.toUpperCase();
  const voltar = H`<a class="botao-icone" href="#estudar/${codigo}" aria-label="Voltar para a disciplina">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, voltar, (async () => {
    const pacote = await carregarPacote(codigo);
    const lista = pacote ? unidades(pacote) : [];
    const i = lista.findIndex(u => u.id === id);
    return i < 0 ? { pacote } : { pacote, lista, i, md: await texto(`${pastaPacote(codigo)}unidades/${id}.md`) };
  })(), "Não consegui abrir esta unidade");
  if (!x) return;
  if (!x.md) {
    tela.innerHTML = H`${voltar}<h1>Unidade não encontrada</h1><p>${x.pacote ? "Esta unidade não está no pacote da disciplina." : "Esta disciplina ainda não tem teoria no app."}</p><a class="botao-2" href="#estudar/${codigo}">Abrir a disciplina</a>`.s;
    return;
  }
  const u = x.lista[x.i], seguinte = x.lista[x.i + 1];
  document.title = `${u.titulo} · App de Estudos`;
  tela.innerHTML = H`
    ${voltar}
    <article class="unidade" data-area="${x.pacote.area}">
      <header class="unidade-topo">
        <span class="pilula-area">${x.pacote.titulo}</span>
        ${segmentos(u.n, u.k - 1)}
        <p class="unidade-meta">${u.topico} · Unidade ${u.k} de ${u.n} · cerca de ${u.minutos} min</p>
        <h1>${u.titulo}</h1>
      </header>
      ${raw(markdown(x.md))}
    </article>
    <section class="teste-se" data-teste-se></section>
    <button type="button" class="botao" data-lida>${seguinte ? "Marquei como lida, próxima unidade" : "Marquei como lida, voltar à disciplina"}</button>
    <p class="nota" role="status" data-status></p>`.s;
  tela.querySelector("[data-lida]").onclick = async () => {
    try {
      await gravar("leitura", { id: idLeitura(codigo, u.id), pacote: codigo, unidade: u.id, lidaEm: Date.now() });
      location.hash = seguinte ? `#unidade/${codigo}/${seguinte.id}` : `#estudar/${codigo}`;
    } catch (e) { tela.querySelector("[data-status]").textContent = `Não salvou (${e?.message || "erro"}). Tente de novo.`; }
  };
  const artigo = tela.querySelector(".unidade");
  await Promise.all([
    desenharFiguras(artigo, pastaPacote(codigo)), desenharFormulas(artigo),
    testeSe(tela.querySelector("[data-teste-se]"), { pacote: codigo, unidade: u.id, pasta: pastaPacote(codigo) }).catch(() => {}),
  ]);
}

// a seção "Teoria" da página da disciplina: tópicos e unidades, cada unidade a um toque
export async function teoria(codigo) {
  const [pacote, leituras] = await Promise.all([carregarPacote(codigo).catch(() => null), listar("leitura")]);
  if (!pacote) return null;
  baixarPacote(codigo, pacote).catch(() => {});
  const lidas = lidasDe(leituras, codigo);
  return H`<h2>Teoria</h2>${pacote.topicos.filter(t => t.unidades.length).map(t => H`
    <h3>${t.titulo}</h3>
    <ul class="lista">${t.unidades.map(u => H`<li><a class="linha" href="#unidade/${codigo}/${u.id}"><span class="linha-texto"><span class="linha-titulo">${u.titulo}</span><span class="linha-sub">cerca de ${u.minutos} min${lidas.has(u.id) ? " · lida" : ""}</span></span></a></li>`)}</ul>`)}
    ${pacote.topicos.some(t => !t.unidades.length) && H`<p class="nota">Os outros tópicos da ementa chegam aos poucos: ${pacote.topicos.filter(t => !t.unidades.length).map(t => t.titulo).join("; ")}.</p>`}`;
}
