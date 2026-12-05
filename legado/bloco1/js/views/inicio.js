"use strict";
/* inicio.js — painel do dia: tempo de hoje contra a meta, controles do cronômetro, corrente recente e matriculadas */
{
  const { H, $, diaKey, somaDias, durH, dur, plural, relogio } = U;
  let esc = null, metaEsc = null;

  const ativaHoje = () => (S.ativa && diaKey(S.ativa.inicio) === diaKey()) ? Calc.segAtivos(S.ativa, U.agora()) : 0;
  function contas() {
    const hoje = diaKey(), ses = Store.sessoes(), extra = ativaHoje();
    return {
      hoje, extra,
      seg: Calc.total(ses, hoje, hoje) + extra,
      n: ses.filter(s => s.dia === hoje).length,
      meta: Calc.metaDoDia(Store.metas(), hoje),
      c: Calc.corrente(ses, Store.metas(), hoje, extra),
    };
  }
  function leituras(k) {
    const falta = Math.max(0, k.meta * 60 - k.seg);
    const sub = k.n ? plural(k.n, "sessão salva", "sessões salvas") + (S.ativa ? " e uma em andamento" : "") : S.ativa ? "sessão em andamento" : "nenhuma sessão ainda";
    return H`${UI.leitura("Hoje", durH(k.seg), sub, "mestre")}${UI.leitura("Meta do dia", H`${k.meta}<small>min</small>`, falta > 0 ? "faltam " + dur(falta + 59) : "elo de hoje fechado")}${UI.leitura("Sequência", H`${k.c.atual}<small>${k.c.atual === 1 ? "dia" : "dias"}</small>`, "recorde " + plural(k.c.recorde, "dia", "dias"))}`;
  }
  function controles() {
    if (!window.Timer) return UI.vazio("Cronômetro de estudo", "Sessões por disciplina e conteúdo, com pausa, contagem de interrupções e nota de foco no final.", "Chega na sub-etapa 1.5.");
    if (S.ativa) {
      const d = Store.disc(S.ativa.disciplina);
      return H`<a class="btn cheio gde" href="#cronometro"><span class="num" data-vivo="rel">${relogio(Calc.segAtivos(S.ativa, U.agora()))}</span><span>${d.codigo} · abrir cronômetro</span></a>`;
    }
    const mats = Store.matriculadas();
    return H`<button type="button" class="btn lar gde" data-iniciar="">${U.raw(U.ic.play)} Iniciar sessão</button>${mats.length ? H`<div class="chips" aria-label="Começar por uma matriculada">${mats.map(d => H`<button type="button" class="chip" data-iniciar="${d.codigo}">${d.nome}</button>`)}</div>` : ""}`;
  }
  function matriculadas() {
    const mats = Store.matriculadas();
    if (!mats.length) return UI.vazio("Nenhuma disciplina matriculada", "Marque as disciplinas deste semestre no catálogo; elas aparecem aqui com o tempo da semana.", "", H`<p class="quando"><a class="btn peq" href="#disciplinas">Abrir Disciplinas</a></p>`);
    const desde = somaDias(diaKey(), -6), por = new Map(Calc.porDisciplina(Store.sessoes(), desde).map(x => [x.codigo, x]));
    return H`<ul class="lista">${mats.map(d => { const x = por.get(d.codigo); return H`<li><a class="linha" href="#${d.codigo.toLowerCase()}"><span class="cod">${d.codigo}</span><span><span class="nome">${d.nome}</span><span class="det">${x ? "últimos 7 dias: " + dur(x.seg) : "sem sessões nos últimos 7 dias"}</span></span><span class="dir muted" aria-hidden="true">›</span></a></li>`; })}</ul>`;
  }

  V.inicio = {
    titulo: () => "Início",
    montar(el) {
      el.innerHTML = H`
<section class="wrap topo">
  <div class="cab"><h1 id="i-tit"></h1><a class="link small so-largo" href="#desempenho">Desempenho completo</a></div>
  <div class="leituras tres" id="i-leit"></div>
  <div class="escala" id="i-esc"></div>
  <div class="controles" id="i-ctl"></div>
  <div id="i-rasc"></div>
</section>
<section class="wrap sec duas">
  <div><div class="cab"><h2>Corrente</h2><span class="muted small" id="i-cor-t"></span></div><div id="i-cor"></div></div>
  <div><div class="cab"><h2>Matriculadas</h2><a class="link small" href="#disciplinas">Catálogo</a></div><div id="i-mat"></div></div>
</section>`.s;
      esc = null; metaEsc = null;
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-iniciar]");
        if (b && window.Timer) Timer.abrirInicio(b.dataset.iniciar || null);
      });
    },
    atualizar(el) {
      const k = contas();
      $("#i-tit").textContent = U.diaLongo(k.hoje);
      $("#i-leit").innerHTML = leituras(k).s;
      if (!esc || metaEsc !== k.meta) { esc = UI.escala($("#i-esc"), { valor: k.seg / 60, max: Math.max(60, k.meta * 2), meta: k.meta }); metaEsc = k.meta; }
      else esc.set(k.seg / 60);
      $("#i-ctl").innerHTML = controles().s;
      $("#i-rasc").innerHTML = window.Timer ? Timer.avisoRascunho().s : "";
      const dias = k.c.dias.slice(-14);
      $("#i-cor-t").textContent = dias.length > 1 ? "últimos " + dias.length + " dias" : dias.length ? "hoje" : "";
      if (dias.length) { $("#i-cor").innerHTML = '<div class="corrente"></div>' + UI.legendaCorrente().s; UI.corrente($("#i-cor .corrente"), dias); }
      else $("#i-cor").innerHTML = UI.vazio("A corrente começa na primeira sessão", "Cada dia em que o tempo de estudo alcança a meta fecha um elo. Dia sem meta cumprida vira elo quebrado.", "").s;
      $("#i-mat").innerHTML = matriculadas().s;
    },
    tique(el) {
      if (!S.ativa) return;
      const k = contas();
      $("#i-leit").innerHTML = leituras(k).s;
      if (esc) esc.set(k.seg / 60);
      const r = el.querySelector('[data-vivo="rel"]');
      if (r) r.textContent = relogio(Calc.segAtivos(S.ativa, U.agora()));
    },
  };
}
