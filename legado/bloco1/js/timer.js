"use strict";
/* timer.js — cronômetro de estudo: iniciar (disciplina + conteúdo), pausa, interrupções, encerrar com nota de foco.
   O tempo sai dos horários gravados em app/ativa (início e pausas), nunca de contagem: bloquear o celular não muda nada. */
{
  const { H, $, relogio, dur, hora, diaKey, plural, agora } = U;
  const FOCO = ["muito disperso", "disperso", "ok", "bom", "foco total"];

  // ---- opções de disciplina para o seletor ----
  function opcoes(sel) {
    const mats = Store.matriculadas().filter(d => d.origem !== "trilha");
    const ms = new Set(mats.map(d => d.codigo));
    const outras = S.catalogo.filter(d => !ms.has(d.codigo));
    const op = d => H`<option value="${d.codigo}"${d.codigo === sel ? U.raw(" selected") : ""}>${d.codigo} · ${d.nome}</option>`;
    return H`${mats.length ? H`<optgroup label="Matriculadas">${mats.map(op)}</optgroup>` : ""}<optgroup label="Trilhas">${S.trilhas.map(op)}</optgroup><optgroup label="Outras obrigatórias">${outras.map(op)}</optgroup>`;
  }
  function conteudosDe(cod) {
    const vistos = [];
    for (const s of Store.sessoes()) if (s.disciplina === cod && s.conteudo && !vistos.includes(s.conteudo)) { vistos.push(s.conteudo); if (vistos.length === 8) break; }
    return vistos;
  }
  function padrao() {
    const ult = Store.sessoes()[0], mats = Store.matriculadas();
    return (ult && ult.disciplina) || (mats[0] && mats[0].codigo) || (S.catalogo[0] && S.catalogo[0].codigo) || "";
  }

  // ---- folha: iniciar sessão ----
  function abrirInicio(pre) {
    if (S.ativa) { location.hash = "#cronometro"; return; }
    if (S.modo === "carregando") { UI.toast("Conectando ao banco, tente em instantes."); return; }
    const sel = pre || padrao();
    UI.folha({
      titulo: "Iniciar sessão",
      corpo: H`<form id="ti-f" novalidate>
<div class="campo"><label for="ti-d">Disciplina ou trilha</label><select id="ti-d">${opcoes(sel)}</select></div>
<div class="campo"><label for="ti-c">Conteúdo desta sessão</label><input type="text" id="ti-c" list="ti-l" autocomplete="off" maxlength="120" placeholder="Ex.: diagrama de blocos, lista 3"><datalist id="ti-l"></datalist></div>
<p class="erro" id="ti-e" role="alert"></p>
<div class="acoes"><button type="button" class="btn" data-x>Cancelar</button><button type="submit" class="btn lar">${U.raw(U.ic.play)} Iniciar</button></div></form>`,
      aoMontar(el, fechar) {
        const d = el.querySelector("#ti-d"), c = el.querySelector("#ti-c");
        const sug = () => { const cs = conteudosDe(d.value); el.querySelector("#ti-l").innerHTML = H`${cs.map(x => H`<option value="${x}"></option>`)}`.s; c.placeholder = cs[0] ? "Ex.: " + cs[0] : "Ex.: diagrama de blocos, lista 3"; };
        sug(); d.addEventListener("change", sug);
        el.querySelector("[data-x]").onclick = fechar;
        el.querySelector("#ti-f").addEventListener("submit", e => {
          e.preventDefault();
          const cont = c.value.trim();
          if (cont.length < 2) { el.querySelector("#ti-e").textContent = "Diga o conteúdo, mesmo curto: “lista 3”, “revisão da P1”."; c.focus(); return; }
          Store.iniciarSessao(d.value, cont).then(() => {}, err => UI.falha(err));
          fechar();
          location.hash = "#cronometro";
        });
        setTimeout(() => c.focus(), 50);
      },
    });
  }

  // ---- folha: encerrar (o relógio para no toque em Encerrar) ----
  function abrirFim(recPronto) {
    if (!recPronto && !S.ativa) return;
    const rec = recPronto || Store.fecharAtiva(agora());
    Store.rascunho.gravar(rec);
    const d = Store.disc(rec.disciplina), medMin = Math.floor(rec.medidoSeg / 60), teto = Math.max(1, Math.ceil(rec.medidoSeg / 60));
    let foco = rec.foco || 0, salvo = false;
    UI.folha({
      titulo: "Encerrar sessão",
      corpo: H`<p class="muted"><b style="color:var(--ink)">${d.codigo}</b> · ${rec.conteudo}</p>
<div class="leituras tres" style="margin-top:12px">${UI.leitura("Duração", U.durH(rec.medidoSeg), hora(rec.inicio) + "–" + hora(rec.fim))}${UI.leitura("Pausas", String(rec.pausas.length), rec.pausaSeg ? dur(rec.pausaSeg) + " parado" : "")}${UI.leitura("Interrupções", String(rec.interrupcoes), "")}</div>
<div class="campo" style="margin-top:18px"><span class="rot" id="tf-fl">Como foi o foco?</span><div class="foco" role="group" aria-labelledby="tf-fl">${[1, 2, 3, 4, 5].map(n => H`<button type="button" data-foco="${n}" aria-pressed="${n === foco}" aria-label="${n}, ${FOCO[n - 1]}">${n}</button>`)}</div><div class="foco-leg"><span>1 muito disperso</span><span>5 foco total</span></div></div>
<div class="campos2"><div class="campo"><label for="tf-min">Duração em minutos</label><input type="number" id="tf-min" inputmode="numeric" min="1" max="${teto}" value="${medMin || 1}"></div><p class="small muted" style="align-self:center">Diminua se o cronômetro ficou ligado sem você estudar.</p></div>
<div class="campo"><label for="tf-obs">Observação (opcional)</label><textarea id="tf-obs" maxlength="500" placeholder="Dúvida que ficou, onde parou…">${rec.obs || ""}</textarea></div>
<p class="erro" id="tf-e" role="alert"></p>
<div class="acoes"><button type="button" class="btn" data-x>${recPronto ? "Fechar" : "Voltar ao cronômetro"}</button><button type="button" class="btn cheio" id="tf-ok">Salvar sessão</button></div>`,
      aoFechar() { if (!salvo && !recPronto) Store.rascunho.limpar(); },
      aoMontar(el, fechar) {
        el.querySelector(".foco").addEventListener("click", e => { const b = e.target.closest("[data-foco]"); if (!b) return; foco = Number(b.dataset.foco); el.querySelectorAll("[data-foco]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); el.querySelector("#tf-e").textContent = ""; });
        el.querySelector("[data-x]").onclick = fechar;
        el.querySelector("#tf-ok").onclick = async () => {
          const erro = el.querySelector("#tf-e");
          if (!foco) { erro.textContent = "Escolha uma nota de foco de 1 a 5."; return; }
          const m = parseInt(el.querySelector("#tf-min").value, 10);
          if (!(m >= 1 && m <= teto)) { erro.textContent = `A duração vai de 1 a ${teto} min (o tempo medido).`; return; }
          const final = { ...rec, foco, obs: el.querySelector("#tf-obs").value.trim() };
          if (m !== medMin) { final.duracaoSeg = m * 60; final.ajustada = true; } else { final.duracaoSeg = rec.medidoSeg; final.ajustada = false; }
          const b = el.querySelector("#tf-ok"); b.disabled = true; b.textContent = "Salvando…";
          try {
            await Store.encerrarSessao(final);
            salvo = true; Store.rascunho.limpar(); fechar();
            UI.toast(`Sessão salva: ${dur(final.duracaoSeg)} de ${d.codigo}`);
            if (location.hash === "#cronometro") location.hash = "#inicio";
          } catch (err) {
            b.disabled = false; b.textContent = "Salvar sessão";
            erro.textContent = "Não salvou (" + ((err && (err.message || err.code)) || "erro") + "). A sessão está guardada neste aparelho; toque em Salvar de novo.";
          }
        };
      },
    });
  }

  // aviso de sessão encerrada e não salva (fica neste aparelho até salvar ou descartar)
  function avisoRascunho() {
    const r = Store.rascunho.ler();
    if (!r || !S.pronto.sessoes || !S.pronto.ativa) return H``;
    if (Store.sessoes().some(s => s.id === r.id)) { Store.rascunho.limpar(); return H``; }
    const mesma = S.ativa && S.ativa.id === r.id;
    return H`<div class="placa" style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between"><span>${mesma ? H`Você tocou em Encerrar na sessão de <b>${r.disciplina}</b> às ${hora(r.fim)} e ela não foi salva.` : H`A sessão de <b>${r.disciplina}</b> encerrada às ${hora(r.fim)} ainda não foi salva.`}</span><span class="chips"><button type="button" class="btn cheio peq" data-rasc="salvar">${mesma ? "Salvar encerrada às " + hora(r.fim) : "Salvar agora"}</button><button type="button" class="btn peq" data-rasc="${mesma ? "continuar" : "descartar"}">${mesma ? "Continuar a sessão" : "Descartar"}</button></span></div>`;
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-rasc]"); if (!b) return;
    const r = Store.rascunho.ler(); if (!r) return;
    const k = b.dataset.rasc;
    if (k === "salvar") abrirFim(r);
    else if (k === "continuar") { Store.rascunho.limpar(); Store.mudou(); }
    else if (await UI.confirmar("Descartar a sessão?", `A sessão de ${r.disciplina} encerrada às ${hora(r.fim)} não vai para o histórico.`, "Descartar")) { Store.rascunho.limpar(); Store.mudou(); }
  });

  // ---- tela do cronômetro ----
  let esc = null, escMax = 0;
  function segHojeAntes() { const hoje = diaKey(); return Calc.total(Store.sessoes(), hoje, hoje); }
  function leituras(a, t) {
    const np = a.pausas.length, ps = Calc.segPausa(a, t);
    return H`${UI.leitura("Início", hora(a.inicio), a.aparelho ? "no " + a.aparelho : "")}${UI.leitura("Pausas", String(np), ps >= 60 ? dur(ps) + " parado" : np ? "menos de 1 min" : "")}${UI.leitura("Interrupções", String(a.interrupcoes || 0), "toque em +1 a cada uma")}`;
  }
  function desenharEscala(a, t) {
    const min = Calc.segAtivos(a, t) / 60;
    const max = min < 55 ? 60 : Math.ceil((min + 5) / 30) * 30;
    const meta = Calc.metaDoDia(Store.metas(), diaKey()), falta = (meta * 60 - segHojeAntes()) / 60;
    if (!esc || max !== escMax) { esc = UI.escala($("#cr-esc"), { valor: min, max, meta: falta > 0 && diaKey(a.inicio) === diaKey() ? Math.round(falta * 10) / 10 : null, rotMeta: "elo do dia" }); escMax = max; }
    else esc.set(min);
  }
  V.cronometro = {
    area: "inicio",
    titulo: () => "Cronômetro",
    montar(el) {
      esc = null; escMax = 0;
      el.innerHTML = H`<section class="wrap topo" id="cr"></section>`.s;
      el.addEventListener("click", async e => {
        const b = e.target.closest("[data-cr]"); if (!b) return;
        const k = b.dataset.cr;
        if (k === "pausa") Store.pausar().catch(UI.falha);
        else if (k === "retoma") Store.retomar().catch(UI.falha);
        else if (k === "int+") Store.interrupcao(1).catch(UI.falha);
        else if (k === "int-") Store.interrupcao(-1).catch(UI.falha);
        else if (k === "fim") abrirFim();
        else if (k === "iniciar") abrirInicio();
        else if (k === "editar") editarConteudo();
        else if (k === "descartar" && await UI.confirmar("Descartar esta sessão?", "O tempo desta sessão não vai para o histórico.", "Descartar")) Store.descartarSessao().then(() => UI.toast("Sessão descartada"), UI.falha);
      });
    },
    atualizar() {
      const a = S.ativa, t = agora(), box = $("#cr");
      if (!a) {
        esc = null;
        const hoje = diaKey(), seg = Calc.total(Store.sessoes(), hoje, hoje);
        box.innerHTML = H`<div class="cab"><h1>Cronômetro</h1></div><div class="relogio muted" aria-hidden="true">00:00</div><p class="muted" style="margin-top:10px">Nenhuma sessão em andamento. Hoje: ${dur(seg)} de estudo.</p><div class="controles"><button type="button" class="btn lar gde" data-cr="iniciar">${U.raw(U.ic.play)} Iniciar sessão</button></div>`.s;
        return;
      }
      const d = Store.disc(a.disciplina), p = Calc.emPausa(a);
      if (!$("#cr-esc")) {
        box.innerHTML = H`<div class="cab"><h1>Cronômetro</h1><span class="estado" id="cr-st"><i></i><span></span></span></div>
<p id="cr-oq" style="font-size:17px"></p>
<div class="relogio" id="cr-rel" role="timer" aria-live="off"></div>
<div class="escala" id="cr-esc"></div>
<div class="controles cr-ctl" id="cr-ctl"></div>
<div class="leituras tres compacta" id="cr-leit"></div>
<p style="margin-top:14px"><button type="button" class="link small" data-cr="descartar">Descartar sessão</button></p>`.s;
      }
      const st = $("#cr-st"); st.toggleAttribute("data-pausa", p); st.lastElementChild.textContent = p ? "pausada desde " + hora(a.pausas[a.pausas.length - 1].i) : "rodando";
      $("#cr-oq").innerHTML = H`<b>${d.codigo}</b> ${d.nome} · <button type="button" class="link" data-cr="editar" aria-label="Editar conteúdo">${a.conteudo || "sem conteúdo"}</button>`.s;
      $("#cr-ctl").innerHTML = H`${p ? H`<button type="button" class="btn lar gde" data-cr="retoma">${U.raw(U.ic.play)} Retomar</button>` : H`<button type="button" class="btn cheio gde" data-cr="pausa">${U.raw(U.ic.pausa)} Pausar</button>`}<button type="button" class="btn gde" data-cr="fim">${U.raw(U.ic.fim)} Encerrar</button><button type="button" class="btn gde" data-cr="int+">+1 interrupção <b class="num">${a.interrupcoes || 0}</b></button><button type="button" class="btn gde sem cr-menos" data-cr="int-" aria-label="Desfazer uma interrupção"${(a.interrupcoes || 0) ? "" : U.raw(" disabled")}>−1</button>`.s;
      this.tique();
    },
    tique() {
      const a = S.ativa; if (!a || !$("#cr-rel")) return;
      const t = agora();
      $("#cr-rel").textContent = relogio(Calc.segAtivos(a, t));
      $("#cr-leit").innerHTML = leituras(a, t).s;
      desenharEscala(a, t);
    },
  };
  function editarConteudo() {
    const a = S.ativa; if (!a) return;
    UI.folha({
      titulo: "Editar a sessão",
      corpo: H`<div class="campo"><label for="te-d">Disciplina ou trilha</label><select id="te-d">${opcoes(a.disciplina)}</select></div><div class="campo"><label for="te-c">Conteúdo</label><input type="text" id="te-c" maxlength="120" value="${a.conteudo || ""}"></div><div class="acoes"><button type="button" class="btn" data-x>Cancelar</button><button type="button" class="btn cheio" data-ok>Salvar</button></div>`,
      aoMontar(el, fechar) {
        el.querySelector("[data-x]").onclick = fechar;
        el.querySelector("[data-ok]").onclick = () => { const c = el.querySelector("#te-c").value.trim(); if (c.length < 2) return; Store.editarAtiva({ disciplina: el.querySelector("#te-d").value, conteudo: c }).catch(UI.falha); fechar(); };
      },
    });
  }

  // ---- barra do cronômetro em qualquer tela ----
  let assinatura = "";
  V.mini = function () {
    const m = $("#mini"), a = S.ativa, naTela = location.hash === "#cronometro";
    const mostrar = !!a && !naTela;
    document.body.classList.toggle("com-mini", mostrar);
    if (!mostrar) { if (!m.hidden) { m.hidden = true; m.innerHTML = ""; assinatura = ""; } return; }
    const p = Calc.emPausa(a), sig = [a.id, p, a.disciplina, a.conteudo].join("|");
    if (sig !== assinatura) {
      assinatura = sig; m.hidden = false;
      m.toggleAttribute("data-pausa", p);
      m.innerHTML = H`<div class="wrap"><span class="ponto" aria-hidden="true"></span><span class="rel" data-vivo="mini"></span><span class="oque">${a.disciplina} · ${a.conteudo}</span><button type="button" class="btn peq" data-mini="${p ? "retoma" : "pausa"}">${p ? "Retomar" : "Pausar"}</button><a class="btn peq" href="#cronometro">Abrir</a></div>`.s;
      m.querySelector("[data-mini]").onclick = e => (e.currentTarget.dataset.mini === "pausa" ? Store.pausar() : Store.retomar()).catch(UI.falha);
    }
    m.querySelector('[data-vivo="mini"]').textContent = relogio(Calc.segAtivos(a, agora()));
  };

  window.Timer = { abrirInicio, abrirFim, avisoRascunho, opcoes };
}
