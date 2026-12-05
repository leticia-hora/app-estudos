"use strict";
/* app.js — rotas por #nome simples, navegação das seis áreas, relógio de 1 s e partida */
{
  const { $, $$, H } = U;
  const V = window.V;
  const VERSAO = "0.5";
  const fixas = ["inicio", "disciplinas", "aeronautica", "softwares", "idiomas", "desempenho", "dados", "cronometro"];
  const abas = ["teoria", "videos", "questoes", "revisao", "notas"];

  function rota() {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (!h) return { nome: "inicio" };
    if (fixas.includes(h)) return { nome: h };
    const m = h.match(/^([a-z0-9]{7})(?:-([a-z]+))?$/);
    if (m && (!m[2] || abas.includes(m[2]))) return { nome: "disciplina", codigo: m[1].toUpperCase(), aba: m[2] || "teoria" };
    return { nome: "inicio" };
  }

  let atual = null, chave = "";
  function montar() {
    const r = rota(), v = V[r.nome] || V.inicio;
    atual = { r, v };
    chave = r.nome + ":" + (r.codigo || "");
    UI.limpar();
    // uma tela nova a cada rota: os ouvintes da tela anterior vão embora com ela
    const el = document.createElement("div");
    el.className = "tela";
    $("#view").replaceChildren(el);
    atual.el = el;
    v.montar(el, r);
    atualizar();
    const area = v.area || r.nome;
    $$("#nav a").forEach(a => { if (a.dataset.r === area) { a.setAttribute("aria-current", "page"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); } else a.removeAttribute("aria-current"); });
    document.title = (v.titulo ? v.titulo(r) + " · " : "") + "App de Estudos";
  }
  function atualizar() {
    if (!atual) return;
    try { atual.v.atualizar && atual.v.atualizar(atual.el, atual.r); } catch (e) { console.error(e); }
    Mat.render(atual.el);
    barra();
  }
  // estado do banco na barra superior e faixa de aviso
  function barra() {
    const s = $("#sinc");
    const est = S.modo === "carregando" ? ["carregando", "conectando"] : S.modo === "local" ? ["local", "sem banco"] : S.aviso ? ["aviso", "sem resposta"] : ["db", "salvo"];
    s.dataset.s = est[0]; s.lastElementChild.textContent = est[1];
    const av = $("#aviso");
    const txt = S.aviso || (S.dono === false ? "Só a dona do app grava dados; você está vendo em modo leitura." : "") || (S.erroCatalogo ? "O catálogo de disciplinas não carregou. Recarregue a página." : "");
    av.hidden = !txt;
    if (txt) av.firstElementChild.textContent = txt;
    if (V.mini) V.mini();
  }

  // tique de 1 s: só atualiza textos e ponteiros ([data-vivo]); nunca grava no banco
  function tique() {
    if (atual && atual.v.tique) try { atual.v.tique(atual.el); } catch (e) { console.error(e); }
    if (V.mini) V.mini();
  }

  window.App = { rota, montar, atualizar, VERSAO, abas };
  window.addEventListener("hashchange", () => {
    const r = rota(), k = r.nome + ":" + (r.codigo || "");
    if (atual && k === chave) { atual.r = r; atualizar(); return; }   // só trocou a aba
    montar(); window.scrollTo(0, 0); $("#view").focus({ preventScroll: true });
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tique(); });
  Store.on(() => {
    const r = rota(), k = r.nome + ":" + (r.codigo || "");
    if (k !== chave) montar(); else atualizar();
  });
  $("#versao").textContent = "v" + VERSAO;
  montar();
  setInterval(tique, 1000);
  Store.iniciar();
}
