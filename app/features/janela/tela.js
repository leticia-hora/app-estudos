/* tela.js — a janela da Letícia (D46): o card da cena na tela Hoje, a página #janela, com a cena grande e os sons para
   estudar, e o tocador pequeno, que fica sobre as abas enquanto um som toca em outra tela. */
import { H, raw, ic } from "../../core/util.js";
import { cenaJanela, periodoDe, descreverJanela } from "../../ui/janela.js";
import { ambiente, CANAIS, BINAURAIS, MISTURAS, nomeDaMistura } from "./som.js";

const IC = {
  som: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 7.6h2.9l4.1-3.4v11.6l-4.1-3.4H3.5z" fill="currentColor"/><path d="M13.4 7.2a3.9 3.9 0 0 1 0 5.6M15.6 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

const periodoAgora = () => periodoDe(new Date().getHours());
const tempoDaJanela = () => ambiente.prefs.chuvaNaJanela ? "chuva" : "ceu";
const pct = v => Math.round(v * 100);
const textoVolume = v => v > 0 ? `${pct(v)}%` : "desligado";

// o card da tela Hoje: a cena da hora, com o selo dos sons; leva à página da janela
export function cartaoJanela() {
  const periodo = periodoAgora(), tempo = tempoDaJanela();
  return H`<a class="janela-cartao" href="#janela" aria-label="${descreverJanela(periodo, tempo)} Abrir a sua janela e os sons para estudar.">
    ${cenaJanela({ periodo, tempo, id: "jhoje" })}
    <span class="janela-legenda">${raw(IC.som)}<span>${ambiente.tocando ? `Tocando: ${nomeDaMistura(ambiente.prefs)}` : "Sons para estudar"}</span>${raw(ic.avancar)}</span>
  </a>`;
}

// a página #janela
export function montarJanela(tela) {
  const p = ambiente.prefs;
  let periodo = periodoAgora();
  const cena = () => cenaJanela({ periodo, tempo: tempoDaJanela(), id: "jpag", vista: "janela", rotulo: descreverJanela(periodo, tempoDaJanela()) });
  tela.innerHTML = H`
    <a class="botao-icone" href="#hoje" aria-label="Voltar para Hoje">${raw(ic.voltar)}</a>
    <h1>Sua janela</h1>
    <div class="janela-vista" data-cena>${cena()}</div>
    <label class="janela-chave">
      <input type="checkbox" role="switch" data-chuva${p.chuvaNaJanela ? raw(" checked") : ""}>
      <span class="janela-chave-texto"><span class="janela-chave-titulo">Chuva na janela</span><span class="janela-chave-sub" data-chuva-sub></span></span>
    </label>
    <section class="janela-caixa" aria-labelledby="jsons">
      <h2 class="janela-caixa-titulo" id="jsons">Sons para estudar</h2>
      <div class="janela-caixa-corpo">
        <div class="janela-misturas" role="group" aria-label="Misturas prontas">${MISTURAS.map(m => H`<button type="button" class="janela-mistura" data-mistura="${m.id}" aria-pressed="false">${m.nome}</button>`)}</div>
        <button type="button" class="botao" data-tocar></button>
        <label class="janela-faixa"><span class="janela-faixa-nome">Volume geral <span class="janela-faixa-valor" data-valor="geral"></span></span>
          <input type="range" min="0" max="100" step="1" data-geral></label>
        <ul class="janela-canais">${CANAIS.map(c => H`<li>
          <label class="janela-faixa"><span class="janela-faixa-nome">${c.nome} <span class="janela-faixa-valor" data-valor="${c.id}"></span></span><span class="janela-faixa-sub">${c.sub}</span>
            <input type="range" min="0" max="100" step="1" data-canal="${c.id}"></label>
          ${c.id === "binaural" && H`<fieldset class="janela-binaural"><legend>Diferença entre os ouvidos</legend>
            <div class="janela-opcoes">${BINAURAIS.map(b => H`<label class="janela-opcao"><input type="radio" name="binaural" value="${b.id}"><span>${b.nome} · ${b.hz} Hz</span></label>`)}</div></fieldset>`}
        </li>`)}</ul>
        <p class="nota">As ondas binaurais pedem fone de ouvido: cada ouvido recebe um tom, e a pequena diferença entre os dois vira uma batida lenta. Os estudos sobre o efeito delas na concentração ainda não chegaram a um acordo; use se o som te agrada.</p>
        <p class="nota">Os sons são feitos pelo próprio app, sem internet, e continuam enquanto você estuda em outras telas. Para parar, toque em Pausar, aqui ou no tocador sobre as abas.</p>
      </div>
    </section>
    <a class="botao-2" href="#cronometro">Estudar agora</a>`.s;

  const $ = s => tela.querySelector(s);
  // mostra o estado do ambiente sem mexer no controle que a pessoa está arrastando
  const atualizar = () => {
    const pr = ambiente.prefs, ativo = document.activeElement;
    $("[data-tocar]").innerHTML = H`${raw(ambiente.tocando ? ic.pausa : ic.play)}${ambiente.tocando ? "Pausar" : "Tocar"}`.s;
    $("[data-tocar]").setAttribute("aria-pressed", String(ambiente.tocando));
    for (const b of tela.querySelectorAll("[data-mistura]")) b.setAttribute("aria-pressed", String(b.dataset.mistura === pr.mistura));
    const g = $("[data-geral]");
    if (g !== ativo) g.value = pct(pr.geral);
    g.setAttribute("aria-valuetext", `${pct(pr.geral)}%`);
    $('[data-valor="geral"]').textContent = `${pct(pr.geral)}%`;
    for (const c of CANAIS) {
      const r = $(`[data-canal="${c.id}"]`), v = pr.volumes[c.id];
      if (r !== ativo) r.value = pct(v);
      r.setAttribute("aria-valuetext", textoVolume(v));
      $(`[data-valor="${c.id}"]`).textContent = textoVolume(v);
      r.closest("li").classList.toggle("janela-canal-ligado", v > 0);
    }
    for (const r of tela.querySelectorAll('[name="binaural"]')) r.checked = r.value === pr.binaural;
    $("[data-chuva]").checked = pr.chuvaNaJanela;
    $("[data-chuva-sub]").textContent = pr.chuvaNaJanela ? "No pátio do aeroporto, com chuva no vidro." : "Desligada, o avião sobe acima das nuvens.";
  };
  const trocarCena = () => { $("[data-cena]").innerHTML = cena().s; };

  tela.addEventListener("click", e => {
    const m = e.target.closest("[data-mistura]");
    if (m) { ambiente.usarMistura(m.dataset.mistura); if (!ambiente.tocando) ambiente.tocar(); return; }
    if (e.target.closest("[data-tocar]")) ambiente.alternar();
  });
  tela.addEventListener("input", e => {
    const t = e.target;
    if (t.matches("[data-canal]")) ambiente.definirVolume(t.dataset.canal, t.value / 100);
    else if (t.matches("[data-geral]")) ambiente.definirGeral(t.value / 100);
  });
  tela.addEventListener("change", e => {
    const t = e.target;
    if (t.matches('[name="binaural"]')) ambiente.definirBinaural(t.value);
    else if (t.matches("[data-chuva]")) { ambiente.definirChuvaNaJanela(t.checked); trocarCena(); }
  });

  // o céu acompanha a hora enquanto a página está aberta
  const relogio = setInterval(() => { const agora = periodoAgora(); if (agora !== periodo) { periodo = agora; trocarCena(); } }, 60000);
  const parar = ambiente.ouvir(atualizar);
  addEventListener("hashchange", () => { parar(); clearInterval(relogio); }, { once: true });
  atualizar();
}

/* o tocador pequeno: aparece sobre as abas enquanto um som toca e a pessoa está em outra tela; some na página da janela.
   Entrar no Cantinho do Vitor pausa os sons, porque o cantinho tem a música dele (D45) */
export function vigiarSom(el, abas) {
  const medir = () => document.documentElement.style.setProperty("--altura-abas", `${abas.offsetHeight}px`);
  if (globalThis.ResizeObserver) new ResizeObserver(medir).observe(abas);
  medir();
  const atualizar = () => {
    if (document.body.dataset.mundo && ambiente.tocando) { ambiente.pausar(); return; }
    const visivel = ambiente.tocando && !location.hash.startsWith("#janela");
    el.hidden = !visivel;
    if (visivel) el.innerHTML = H`<div class="som-mini-pilula"><a class="som-mini-nome" href="#janela" aria-label="Sons tocando: ${nomeDaMistura(ambiente.prefs)}. Abrir a janela">${raw(IC.som)}<span>${nomeDaMistura(ambiente.prefs)}</span></a><button type="button" class="botao-icone" data-pausar aria-label="Pausar os sons">${raw(ic.pausa)}</button></div>`.s;
  };
  el.addEventListener("click", e => { if (e.target.closest("[data-pausar]")) ambiente.pausar(); });
  ambiente.ouvir(atualizar);
  addEventListener("hashchange", atualizar);
  atualizar();
}
