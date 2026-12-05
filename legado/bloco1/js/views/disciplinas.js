"use strict";
/* disciplinas.js — catálogo das obrigatórias (currículo 18063, Júpiter Web), matrícula e adição pelo código */
{
  const { H, $, $$, semAcento, plural } = U;
  const F = { modo: null, periodo: null, q: "" };   // filtros da tela (modo: todas | matriculadas | adicionadas)
  const COD = /^[A-Z0-9]{7}$/;
  const jupiter = cod => "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=" + encodeURIComponent(cod);
  const cred = d => `${d.creditosAula || 0} créd. aula${d.creditosTrab ? " + " + d.creditosTrab + " trab." : ""}`;

  function todas() {
    const man = Store.manuais().filter(m => !S.catalogo.some(c => c.codigo === m.codigo));
    return S.catalogo.map(d => ({ ...d, origem: "catalogo" })).concat(man);
  }
  function modo() {
    if (F.modo === null && S.pronto.disciplinas) F.modo = Store.matriculadas().some(d => d.origem !== "trilha") ? "matriculadas" : "todas";
    return F.modo || "todas";
  }
  function filtradas() {
    const q = semAcento(F.q.trim()), F_modo = modo();
    return todas().filter(d =>
      (F_modo !== "matriculadas" || Store.matriculada(d.codigo)) &&
      (F_modo !== "adicionadas" || d.origem === "manual") &&
      (!F.periodo || d.periodo === F.periodo) &&
      (!q || semAcento(d.codigo + " " + d.nome).includes(q)));
  }

  function linha(d) {
    const h = "#" + d.codigo.toLowerCase(), m = Store.matriculada(d.codigo);
    return H`<li class="linha c-lin"><a class="cod" href="${h}">${d.codigo}</a><a class="c-nome" href="${h}"><span class="nome">${d.nome}</span><span class="det">${cred(d)} · ${d.ch || 0} h${d.origem === "manual" ? H` · <span class="tag">adicionada</span>` : ""}</span></a><label class="chave-r" title="Matriculada"><span class="sr">Matriculada em ${d.nome}</span><input type="checkbox" class="chave" data-mat="${d.codigo}"${m ? U.raw(" checked") : ""}></label></li>`;
  }
  function lista() {
    const ds = filtradas();
    if (!S.catalogo.length) return UI.vazio("Catálogo indisponível", "O arquivo do catálogo não carregou. Recarregue a página.", "");
    if (!ds.length) return UI.vazio("Nada com esses filtros", modo() === "matriculadas" ? "Nenhuma disciplina marcada como matriculada neste recorte. Marque na chave ao lado de cada uma, em Todas." : modo() === "adicionadas" ? "Você ainda não adicionou disciplinas pelo código." : "Tente outro termo ou limpe os filtros.", "");
    const grupos = new Map();
    for (const d of ds) { const k = d.periodo || 0; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(d); }
    return H`${[...grupos.keys()].sort((a, b) => (a || 99) - (b || 99)).map(k => {
      const g = grupos.get(k), ca = g.reduce((s, d) => s + (d.creditosAula || 0), 0), ct = g.reduce((s, d) => s + (d.creditosTrab || 0), 0);
      return H`<div class="grupo"><h3>${k ? k + "º período" : "Sem período"}</h3><span class="muted small num">${plural(g.length, "disciplina", "disciplinas")} · ${ca} + ${ct} créd.</span></div><ul class="lista">${g.map(linha)}</ul>`;
    })}`;
  }
  // escala dos períodos 1 a 10: uma barrinha por disciplina; laranja = matriculada
  function periodos() {
    const ds = todas();
    return H`${Array.from({ length: 10 }, (_, i) => {
      const p = i + 1, g = ds.filter(d => d.periodo === p).sort((a, b) => Store.matriculada(b.codigo) - Store.matriculada(a.codigo));
      return H`<button type="button" class="per" data-p="${p}" aria-pressed="${F.periodo === p}" aria-label="${p}º período: ${plural(g.length, "disciplina", "disciplinas")}"><span class="pilha">${g.map(d => H`<i class="${Store.matriculada(d.codigo) ? "m" : ""}${d.origem === "manual" ? " x" : ""}"></i>`)}</span><span class="pn">${p}º</span></button>`;
    })}`;
  }
  function leituras() {
    const t = S.fonte ? S.fonte.totais : null, mats = Store.matriculadas().filter(d => d.origem !== "trilha");
    const ca = mats.reduce((s, d) => s + (d.creditosAula || 0), 0), ct = mats.reduce((s, d) => s + (d.creditosTrab || 0), 0);
    return H`${UI.leitura("Obrigatórias", t ? String(t.disciplinas) : "—", "currículo 18063")}${UI.leitura("Matriculadas", String(mats.length), ca + ct ? `${ca} créd. aula + ${ct} trab.` : "nenhuma marcada")}${UI.leitura("Créditos da grade", t ? H`${t.creditosAula}<small>aula</small>${t.creditosTrab}<small>trab.</small>` : "—", t ? `${t.ch.toLocaleString("pt-BR")} h no total` : "")}`;
  }
  function fonte() {
    const f = S.fonte;
    if (!f) return "";
    return H`<p class="small muted" style="max-width:74ch">Fonte: <a href="${f.url}">${f.nome}</a>, ${f.curso}, currículo ${f.curriculo}, em vigor a partir de ${f.inicio}; consultada em ${U.dataCurta(f.consultadoEm)}. Total conferido com o Júpiter: ${f.totais.disciplinas} disciplinas, ${f.totais.creditosAula} créditos aula e ${f.totais.creditosTrab} créditos trabalho (${f.totais.ch.toLocaleString("pt-BR")} h). Disciplinas só da sua grade atual entram pelo código.</p>`;
  }

  // folha "Adicionar pelo código"
  function abrirAdicionar(pre) {
    UI.folha({
      titulo: "Adicionar pelo código",
      corpo: H`<form id="ad-f" novalidate>
<div class="campo"><label for="ad-cod">Código</label><input type="text" id="ad-cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="7" placeholder="SEM0533" value="${pre || ""}"></div>
<div class="campo"><label for="ad-nome">Nome</label><input type="text" id="ad-nome" autocomplete="off" placeholder="Como aparece no Júpiter"></div>
<div class="campos2"><div class="campo"><label for="ad-per">Período ideal</label><select id="ad-per"><option value="">—</option>${Array.from({ length: 10 }, (_, i) => H`<option value="${i + 1}">${i + 1}º</option>`)}</select></div>
<div class="campo"><label for="ad-ca">Créditos aula</label><input type="number" id="ad-ca" inputmode="numeric" min="0" max="30" value="4"></div></div>
<div class="campos2"><div class="campo"><label for="ad-ct">Créditos trabalho</label><input type="number" id="ad-ct" inputmode="numeric" min="0" max="30" value="0"></div><div class="campo"><span class="rot">Ementa</span><a class="btn peq" id="ad-jup" href="${jupiter(pre || "")}">Abrir no Júpiter</a></div></div>
<p class="erro" id="ad-erro" role="alert"></p>
<div class="acoes"><button type="button" class="btn" data-x>Cancelar</button><button type="submit" class="btn cheio">Adicionar</button></div></form>`,
      aoMontar(el, fechar) {
        const cod = el.querySelector("#ad-cod"), erro = el.querySelector("#ad-erro");
        cod.addEventListener("input", () => { cod.value = cod.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); el.querySelector("#ad-jup").href = jupiter(cod.value); erro.textContent = ""; });
        el.querySelector("[data-x]").onclick = fechar;
        el.querySelector("#ad-f").addEventListener("submit", e => {
          e.preventDefault();
          const c = cod.value.trim(), nome = el.querySelector("#ad-nome").value.trim();
          const noCat = S.catalogo.find(d => d.codigo === c);
          if (!COD.test(c)) { erro.textContent = "O código tem 7 letras ou números, como SEM0533."; cod.focus(); return; }
          if (noCat) { erro.textContent = `${c} já está no catálogo: ${noCat.nome}. Marque a chave dela na lista.`; return; }
          if (S.disciplinas[c] && S.disciplinas[c].manual) { erro.textContent = `${c} já foi adicionada.`; return; }
          if (nome.length < 3) { erro.textContent = "Escreva o nome da disciplina."; el.querySelector("#ad-nome").focus(); return; }
          const num = id => Math.max(0, Math.min(30, parseInt(el.querySelector(id).value, 10) || 0));
          Store.addManual({ codigo: c, nome, periodo: parseInt(el.querySelector("#ad-per").value, 10) || null, creditosAula: num("#ad-ca"), creditosTrab: num("#ad-ct") })
            .then(() => { fechar(); UI.toast(`${c} adicionada e marcada como matriculada`); }, UI.falha);
        });
      },
    });
  }

  V.disciplinas = {
    titulo: () => "Disciplinas",
    montar(el) {
      el.innerHTML = H`
<section class="wrap topo">
  <div class="cab"><h1>Disciplinas</h1><button type="button" class="btn peq" id="c-add">${U.raw(U.ic.mais)} Adicionar pelo código</button></div>
  <p class="muted">Engenharia Mecânica · EESC-USP · obrigatórias por período ideal</p>
  <div class="leituras tres" id="c-leit"></div>
  <div class="pers" id="c-pers" role="group" aria-label="Filtrar por período ideal"></div>
  <div class="controles c-filtros">
    <input type="search" id="c-q" placeholder="Buscar por nome ou código" aria-label="Buscar disciplina" value="${F.q}">
    <div class="chips" id="c-modos" role="group" aria-label="Mostrar"></div>
  </div>
</section>
<section class="wrap" id="c-lista" aria-live="polite"></section>
<section class="wrap" style="padding-top:18px" id="c-fonte"></section>`.s;
      $("#c-q").addEventListener("input", e => { F.q = e.target.value; desenharLista(); });
      $("#c-add").onclick = () => abrirAdicionar("");
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-modo]"); if (b) { F.modo = b.dataset.modo; atualizarTudo(); return; }
        const p = e.target.closest(".per"); if (p) { const n = Number(p.dataset.p); F.periodo = F.periodo === n ? null : n; atualizarTudo(); }
      });
      el.addEventListener("change", e => {
        const c = e.target.closest("[data-mat]"); if (!c) return;
        const cod = c.dataset.mat, sim = c.checked;
        Store.setMatricula(cod, sim).then(() => UI.toast(`${cod} ${sim ? "marcada como matriculada" : "desmarcada"}`), err => { c.checked = !sim; UI.falha(err); });
      });
    },
    atualizar() { atualizarTudo(); },
  };
  function desenharLista() { const l = $("#c-lista"); if (l) l.innerHTML = lista().s; }
  function atualizarTudo() {
    if (!$("#c-leit")) return;
    $("#c-leit").innerHTML = leituras().s;
    $("#c-pers").innerHTML = periodos().s;
    const n = { todas: todas().length, matriculadas: todas().filter(d => Store.matriculada(d.codigo)).length, adicionadas: Store.manuais().length };
    $("#c-modos").innerHTML = H`${[["todas", "Todas"], ["matriculadas", "Matriculadas"], ["adicionadas", "Adicionadas"]].map(([k, r]) => H`<button type="button" class="chip" data-modo="${k}" aria-pressed="${modo() === k}">${r} <b>${n[k]}</b></button>`)}${F.periodo ? H`<button type="button" class="chip" data-p-limpa aria-pressed="true">${F.periodo}º período ✕</button>` : ""}`.s;
    const lp = $("[data-p-limpa]"); if (lp) lp.onclick = () => { F.periodo = null; atualizarTudo(); };
    desenharLista();
    $("#c-fonte").innerHTML = fonte().s;
  }
  window.Disc = { abrirAdicionar, jupiter, cred };
}
