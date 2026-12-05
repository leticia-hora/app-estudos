"use strict";
/* desempenho.js — corrente de elos (meta configurável, sequência, recorde, elos quebrados), tempo por matéria e histórico editável */
{
  const { H, $, diaKey, somaDias, dur, durH, plural, hora, dia, dataCurta, agora, pad } = U;
  const P = { janela: 7, limite: 60 };   // janela do tempo por matéria (0 = tudo); quantas sessões listar
  const FOCO = ["muito disperso", "disperso", "ok", "bom", "foco total"];

  function leituras(c, meta) {
    return H`${UI.leitura("Sequência", H`${c.atual}<small>${c.atual === 1 ? "dia" : "dias"}</small>`, c.hojeFeito ? "contando hoje" : c.dias.length ? "hoje ainda em aberto" : "sem sessões ainda")}${UI.leitura("Recorde", H`${c.recorde}<small>${c.recorde === 1 ? "dia" : "dias"}</small>`, c.fechados ? plural(c.fechados, "elo fechado", "elos fechados") + " no total" : "")}${UI.leitura("Elos quebrados", String(c.quebrados), c.inicio ? "desde " + dataCurta(c.inicio).slice(0, 5) : "")}${UI.leitura("Meta diária", H`${meta}<small>min</small>`, "para fechar um elo")}`;
  }
  function metas() {
    const hs = Store.metas(), atual = Calc.metaDoDia(hs, diaKey());
    const hist = hs.length > 1 ? hs.map(m => `${m.min} min ${m.desde === "0000-00-00" ? "no começo" : "desde " + dataCurta(m.desde).slice(0, 5)}`).join(" · ") : "";
    return H`<form class="controles" id="p-meta" novalidate style="margin-top:14px"><label for="p-min" class="small muted">Meta diária</label><input type="number" id="p-min" inputmode="numeric" min="5" max="600" step="5" value="${atual}" style="width:110px"><span class="small muted">min</span><button type="submit" class="btn peq">Salvar meta</button><span class="small muted" style="flex-basis:100%">Vale a partir de hoje; os dias anteriores mantêm a meta da época.${hist ? " Histórico: " + hist + "." : ""}</span></form>`;
  }
  function porMateria(ses) {
    const desde = P.janela ? somaDias(diaKey(), -(P.janela - 1)) : null;
    const xs = Calc.porDisciplina(ses, desde), max = xs.length ? xs[0].seg : 1, tot = Calc.total(ses, desde);
    const chips = H`<div class="chips" role="group" aria-label="Período">${[[7, "7 dias"], [30, "30 dias"], [0, "Tudo"]].map(([k, r]) => H`<button type="button" class="chip" data-jan="${k}" aria-pressed="${P.janela === k}">${r}</button>`)}</div>`;
    if (!xs.length) return H`${chips}<p class="muted" style="margin-top:12px">Nenhuma sessão neste período.</p>`;
    return H`${chips}<p class="small muted" style="margin:12px 0">Total: <b class="num" style="color:var(--ink)">${dur(tot)}</b> em ${plural(xs.reduce((s, x) => s + x.n, 0), "sessão", "sessões")}</p><ul class="barras">${xs.map(x => { const d = Store.disc(x.codigo); return H`<li><span><b class="num">${x.codigo}</b> ${d.nome !== x.codigo ? d.nome : ""}</span><span class="v">${dur(x.seg)}</span><span class="b"><i style="width:${Math.max(2, Math.round(x.seg / max * 100))}%"></i></span></li>`; })}</ul>`;
  }
  function historico(ses, c) {
    if (!ses.length) return UI.vazio("Nenhuma sessão registrada", "As sessões do cronômetro aparecem aqui, agrupadas por dia. Também dá para registrar uma sessão à mão.", "");
    const lista = ses.slice(0, P.limite), porDia = new Map(), estado = new Map(c.dias.map(d => [d.dia, d]));
    for (const s of lista) { if (!porDia.has(s.dia)) porDia.set(s.dia, []); porDia.get(s.dia).push(s); }
    const totalDia = new Map(); for (const s of ses) totalDia.set(s.dia, (totalDia.get(s.dia) || 0) + (s.duracaoSeg || 0));
    return H`${[...porDia.entries()].map(([k, g]) => { const e = estado.get(k); const sel = !e ? "" : e.elo ? "elo fechado" : e.hoje ? "em aberto" : "elo quebrado";
      return H`<div class="grupo"><h3>${dia(k)}</h3><span class="small nw"><b class="num">${dur(totalDia.get(k))}</b>${sel ? H` · <span class="${e.elo ? "" : "muted"}">${sel}</span>` : ""}</span></div><ul class="lista">${g.map(s => { const d = Store.disc(s.disciplina); return H`<li><button type="button" class="linha h-lin" data-sessao="${s.id}"><span class="cod">${hora(s.inicio)}</span><span><span class="nome">${s.disciplina} · ${s.conteudo || "sem conteúdo"}</span><span class="det">${d.nome !== s.disciplina ? d.nome + " · " : ""}${s.foco ? "foco " + s.foco + "/5" : "sem nota de foco"}${s.interrupcoes ? " · " + plural(s.interrupcoes, "interrupção", "interrupções") : ""}${s.ajustada ? " · ajustada" : ""}${s.manual ? " · registrada à mão" : ""}</span></span><span class="dir num">${dur(s.duracaoSeg)}</span></button></li>`; })}</ul>`; })}${ses.length > P.limite ? H`<p style="margin-top:14px"><button type="button" class="btn peq" id="p-mais">Mostrar mais ${Math.min(60, ses.length - P.limite)}</button></p>` : ""}`;
  }

  // folha de edição (ou registro à mão) de uma sessão
  function editar(rec) {
    const novo = !rec, t = agora();
    const r = rec || { id: U.uid("m"), disciplina: (Store.sessoes()[0] || {}).disciplina || (Store.matriculadas()[0] || {}).codigo || (S.catalogo[0] || {}).codigo, conteudo: "", inicio: t - 3600e3, duracaoSeg: 1800, interrupcoes: 0, foco: 0, obs: "", pausas: [], pausaSeg: 0, manual: true };
    const d0 = new Date(r.inicio);
    let foco = r.foco || 0;
    UI.folha({
      titulo: novo ? "Registrar sessão" : "Editar sessão",
      corpo: H`<form id="ed-f" novalidate>
<div class="campo"><label for="ed-d">Disciplina ou trilha</label><select id="ed-d">${Timer.opcoes(r.disciplina)}</select></div>
<div class="campo"><label for="ed-c">Conteúdo</label><input type="text" id="ed-c" maxlength="120" value="${r.conteudo || ""}"></div>
<div class="campos2"><div class="campo"><label for="ed-dia">Dia</label><input type="date" id="ed-dia" value="${diaKey(r.inicio)}" max="${diaKey()}"></div><div class="campo"><label for="ed-h">Início</label><input type="time" id="ed-h" value="${pad(d0.getHours())}:${pad(d0.getMinutes())}"></div></div>
<div class="campos2"><div class="campo"><label for="ed-min">Duração (min)</label><input type="number" id="ed-min" inputmode="numeric" min="1" max="600" value="${Math.max(1, Math.round((r.duracaoSeg || 0) / 60))}"></div><div class="campo"><label for="ed-int">Interrupções</label><input type="number" id="ed-int" inputmode="numeric" min="0" max="99" value="${r.interrupcoes || 0}"></div></div>
<div class="campo"><span class="rot" id="ed-fl">Foco</span><div class="foco" role="group" aria-labelledby="ed-fl">${[1, 2, 3, 4, 5].map(n => H`<button type="button" data-foco="${n}" aria-pressed="${n === foco}" aria-label="${n}, ${FOCO[n - 1]}">${n}</button>`)}</div></div>
<div class="campo"><label for="ed-obs">Observação</label><textarea id="ed-obs" maxlength="500">${r.obs || ""}</textarea></div>
${!novo && r.medidoSeg ? H`<p class="small muted">Medido pelo cronômetro: ${dur(r.medidoSeg)}${r.pausaSeg ? ", com " + dur(r.pausaSeg) + " de pausa" : ""}.</p>` : ""}
<p class="erro" id="ed-e" role="alert"></p>
<div class="acoes">${novo ? "" : H`<button type="button" class="btn sem" id="ed-apagar" style="margin-right:auto">Apagar</button>`}<button type="button" class="btn" data-x>Cancelar</button><button type="submit" class="btn cheio">Salvar</button></div></form>`,
      aoMontar(el, fechar) {
        el.querySelector(".foco").addEventListener("click", e => { const b = e.target.closest("[data-foco]"); if (!b) return; foco = Number(b.dataset.foco); el.querySelectorAll("[data-foco]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); });
        el.querySelector("[data-x]").onclick = fechar;
        const ap = el.querySelector("#ed-apagar");
        if (ap) ap.onclick = () => { fechar(); Store.apagarSessao(rec).then(() => UI.toast("Sessão apagada", { rotulo: "Desfazer", fn: () => Store.apagarSessao(rec, false).catch(UI.falha) }), UI.falha); };
        el.querySelector("#ed-f").addEventListener("submit", e => {
          e.preventDefault();
          const erro = el.querySelector("#ed-e"), diaV = el.querySelector("#ed-dia").value, hV = el.querySelector("#ed-h").value;
          const min = parseInt(el.querySelector("#ed-min").value, 10), it = parseInt(el.querySelector("#ed-int").value, 10) || 0, cont = el.querySelector("#ed-c").value.trim();
          if (!/^\d{4}-\d{2}-\d{2}$/.test(diaV) || !/^\d{2}:\d{2}$/.test(hV)) { erro.textContent = "Preencha o dia e o horário de início."; return; }
          if (diaV > diaKey()) { erro.textContent = "O dia não pode ser depois de hoje."; return; }
          if (!(min >= 1 && min <= 600)) { erro.textContent = "A duração vai de 1 a 600 min."; return; }
          if (cont.length < 2) { erro.textContent = "Escreva o conteúdo da sessão."; return; }
          const [y, mo, dd] = diaV.split("-").map(Number), [hh, mm] = hV.split(":").map(Number);
          const inicio = new Date(y, mo - 1, dd, hh, mm).getTime();
          const duracaoSeg = (rec && Math.round(rec.duracaoSeg / 60) === min) ? rec.duracaoSeg : min * 60;
          const novoRec = { ...r, disciplina: el.querySelector("#ed-d").value, conteudo: cont, inicio, duracaoSeg, fim: inicio + (duracaoSeg + (r.pausaSeg || 0)) * 1000, interrupcoes: Math.max(0, it), foco: foco || null, obs: el.querySelector("#ed-obs").value.trim() };
          if (!novo) novoRec.editado = true;
          Store.salvarSessao(novoRec).then(() => { fechar(); UI.toast(novo ? "Sessão registrada" : "Sessão atualizada"); }, err => { erro.textContent = "Não salvou: " + ((err && (err.message || err.code)) || "erro"); });
        });
      },
    });
  }

  let ultimoIni = null;
  V.desempenho = {
    titulo: () => "Desempenho",
    montar(el) {
      P.limite = 60; ultimoIni = null;
      el.innerHTML = H`
<section class="wrap topo">
  <div class="cab"><h1>Desempenho</h1><a class="link small" href="#dados">Dados e backup</a></div>
  <div class="leituras" id="p-leit"></div>
  <div class="cab" style="margin:22px 0 0"><h2>Corrente de elos</h2><span class="small muted" id="p-cor-t"></span></div>
  <div id="p-cor"></div>
  <div id="p-meta-box"></div>
</section>
<section class="wrap sec"><div class="cab"><h2>Tempo por matéria</h2></div><div id="p-mat"></div></section>
<section class="wrap sec"><div class="cab"><h2>Histórico</h2><button type="button" class="btn peq" id="p-add">${U.raw(U.ic.mais)} Registrar sessão</button></div><div id="p-hist"></div></section>`.s;
      $("#p-add").onclick = () => editar(null);
      el.addEventListener("click", e => {
        const j = e.target.closest("[data-jan]"); if (j) { P.janela = Number(j.dataset.jan); $("#p-mat").innerHTML = porMateria(Store.sessoes()).s; return; }
        const s = e.target.closest("[data-sessao]"); if (s) { const rec = Store.sessoes().find(x => x.id === s.dataset.sessao); if (rec) editar(rec); return; }
        if (e.target.id === "p-mais") { P.limite += 60; V.desempenho.atualizar(); }
      });
      el.addEventListener("submit", e => {
        if (e.target.id !== "p-meta") return;
        e.preventDefault();
        const v = parseInt($("#p-min").value, 10);
        if (!(v >= 5 && v <= 600)) { UI.toast("A meta vai de 5 a 600 minutos."); return; }
        Store.setMeta(v).then(() => UI.toast(`Meta de ${v} min a partir de hoje`), UI.falha);
      });
    },
    atualizar() {
      const ses = Store.sessoes(), hoje = diaKey();
      const extra = S.ativa && diaKey(S.ativa.inicio) === hoje ? Calc.segAtivos(S.ativa, agora()) : 0;
      const c = Calc.corrente(ses, Store.metas(), hoje, extra), meta = Calc.metaDoDia(Store.metas(), hoje);
      $("#p-leit").innerHTML = leituras(c, meta).s;
      $("#p-cor-t").textContent = c.dias.length ? `${c.fechados} de ${plural(c.dias.length, "dia", "dias")} desde ${dataCurta(c.inicio)}` : "";
      if (c.dias.length) { $("#p-cor").innerHTML = '<div class="corrente"></div>' + UI.legendaCorrente().s; UI.corrente($("#p-cor .corrente"), c.dias); }
      else $("#p-cor").innerHTML = UI.vazio("A corrente começa na primeira sessão", "Cada dia com tempo de estudo igual ou maior que a meta fecha um elo; dia abaixo da meta vira elo quebrado. Hoje só conta como quebrado depois que acabar.", "").s;
      if (!$("#p-meta") || document.activeElement !== $("#p-min")) $("#p-meta-box").innerHTML = metas().s;
      $("#p-mat").innerHTML = porMateria(ses).s;
      $("#p-hist").innerHTML = historico(ses, c).s;
    },
  };
}
