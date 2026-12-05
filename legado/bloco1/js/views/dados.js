"use strict";
/* dados.js — backup (exportar e importar JSON), teste de sincronização e diagnóstico de fórmulas */
{
  const { H, $, diaKey } = U;
  const TESTES = [
    { tex: "T(s)=\\dfrac{G(s)}{1+G(s)\\,H(s)}", leg: "Malha fechada (Sistemas de Controle)" },
    { tex: "\\begin{aligned}\\rho\\left(\\dfrac{\\partial \\mathbf{u}}{\\partial t}+(\\mathbf{u}\\cdot\\nabla)\\mathbf{u}\\right)&=-\\nabla p+\\mu\\nabla^{2}\\mathbf{u}\\\\&\\quad+\\rho\\,\\mathbf{g}\\end{aligned}", leg: "Navier–Stokes incompressível" },
    { tex: "\\begin{gathered}A=\\begin{bmatrix}2&1\\\\1&3\\end{bmatrix}\\\\[4pt]\\det(A-\\lambda I)=\\lambda^{2}-5\\lambda+5\\end{gathered}", leg: "Polinômio característico (Álgebra Linear)" },
    { tex: "\\Gamma=\\oint_{C}\\mathbf{V}\\cdot d\\mathbf{s},\\qquad L'=\\rho_\\infty V_\\infty\\,\\Gamma", leg: "Circulação e Kutta–Joukowski" },
    { tex: "\\begin{aligned}\\sigma_x&=\\dfrac{p\\,r}{2t}\\\\[8pt]\\sigma_\\theta&=\\dfrac{p\\,r}{t}\\end{aligned}", leg: "Vaso de pressão de parede fina (Mecânica dos Sólidos II)" },
  ];
  let downloads, dlPronto = false;
  const quando = iso => { if (!iso) return ""; const d = new Date(iso); return isNaN(d) ? String(iso) : U.dataCurta(diaKey(d.getTime())) + " às " + U.hora(d.getTime()); };
  const st = t => { const e = $("#d-bk-st"); if (e) e.textContent = t; };

  async function exportarArquivo() {
    const nome = "app-estudos-backup-" + diaKey() + ".json";
    try { await downloads.save({ filename: nome, data: Store.exportar() }); st("Backup salvo: " + nome + "."); }
    catch (e) { st(e && e.code === "declined" ? "Download cancelado." : "O download não funcionou aqui (" + ((e && e.code) || "erro") + "). Use Copiar JSON."); }
  }
  async function copiar() {
    const txt = Store.exportar();
    try { await navigator.clipboard.writeText(txt); st("JSON copiado (" + Math.max(1, Math.round(txt.length / 1024)) + " KB). Cole num arquivo e guarde."); }
    catch (e) {
      UI.folha({ titulo: "Copie o JSON", corpo: H`<p class="small muted">A cópia automática foi bloqueada. Selecione o texto abaixo e copie.</p><textarea id="d-json" rows="10" readonly style="margin-top:10px;font-size:13px"></textarea>`,
        aoMontar(el) { const t = el.querySelector("#d-json"); t.value = txt; t.focus(); t.select(); } });
    }
  }
  function importarArquivo(arq) {
    const r = new FileReader();
    r.onload = async () => {
      let lido;
      try { lido = Store.lerBackup(String(r.result)); } catch (e) { st(e.message); return; }
      const z = lido.resumo;
      const ok = await UI.confirmar("Restaurar este backup?", `Backup${z.exportadoEm ? " de " + quando(z.exportadoEm) : ""}: ${U.plural(z.disciplinas, "disciplina", "disciplinas")}, ${U.plural(z.sessoes, "sessão", "sessões")} em ${U.plural(z.meses, "mês", "meses")}${z.config ? " e as metas" : ""}. Cada documento do backup substitui o atual de mesmo nome; o que não está no backup fica como está.`, "Restaurar");
      if (!ok) { st("Importação cancelada."); return; }
      try { const n = await Store.importar(lido.o, (i, t) => st(`Restaurando ${i} de ${t}…`)); st(`Backup restaurado: ${U.plural(n, "documento", "documentos")}.`); UI.toast("Backup restaurado"); }
      catch (e) { st("A restauração parou no meio (" + ((e && (e.message || e.code)) || "erro") + "). Importe de novo para completar."); }
    };
    r.onerror = () => st("Não consegui ler o arquivo.");
    r.readAsText(arq);
  }

  V.dados = {
    area: "",
    titulo: () => "Dados e backup",
    montar(el) {
      el.innerHTML = H`
<section class="wrap topo">
  <div class="cab"><h1>Dados e backup</h1></div>
  <div class="leituras tres" id="d-leit"></div>
</section>
<section class="wrap sec">
  <div class="cab"><h2>Backup</h2></div>
  <p class="small muted" style="max-width:66ch">Um arquivo JSON com tudo o que está no banco: metas, disciplinas marcadas e todas as sessões. Vale guardar um de vez em quando fora do Claude.</p>
  <div class="controles">
    <button type="button" class="btn cheio" id="d-exp" hidden>Exportar backup (.json)</button>
    <button type="button" class="btn" id="d-cop">Copiar JSON</button>
    <label class="btn" for="d-arq">Importar backup</label>
    <input type="file" id="d-arq" accept="application/json,.json" class="sr">
  </div>
  <p class="small muted" id="d-bk-st" role="status" style="margin-top:10px;min-height:22px"></p>
</section>
<section class="wrap sec">
  <div class="cab"><h2>Teste de sincronização</h2><span class="tag">sub-etapa 1.2</span></div>
  <p class="small muted" style="max-width:66ch">O Claude gravou um registro direto no banco. Se ele aparece aqui no iPhone e no computador, e a marca de cada aparelho aparece para o Claude, os dados estão indo e voltando.</p>
  <div id="d-teste" style="margin-top:12px"></div>
  <div class="controles"><button type="button" class="btn" id="d-marca">Gravar marca deste aparelho</button></div>
</section>
<section class="wrap sec">
  <div class="cab"><h2>Diagnóstico de fórmulas</h2><span class="muted small" id="d-tex-st"></span></div>
  <p class="small muted" style="margin-bottom:12px">Fórmulas de teste renderizadas com KaTeX. Em linha: a função de transferência em malha fechada é <span data-tex="T(s)=\\frac{G(s)}{1+G(s)H(s)}"></span>.</p>
  <div class="placa">${TESTES.map(t => H`<div class="tex-bloco" data-tex="${t.tex}" data-bloco></div><p class="small muted" style="margin:-2px 0 10px">${t.leg}</p>`)}</div>
</section>
<section class="wrap sec">
  <h2>Sobre</h2>
  <p class="small muted" id="d-sobre" style="max-width:70ch;margin-top:8px"></p>
</section>`.s;
      Mat.render(el).then(n => { const s = $("#d-tex-st"); if (s) s.textContent = n < 0 ? "KaTeX não carregou" : "KaTeX 0.16.11 ok"; });
      $("#d-exp").onclick = exportarArquivo;
      $("#d-cop").onclick = copiar;
      $("#d-arq").onchange = e => { const f = e.target.files && e.target.files[0]; if (f) importarArquivo(f); e.target.value = ""; };
      $("#d-marca").onclick = () => Store.gravarTeste().then(() => UI.toast("Marca gravada"), UI.falha);
      if (!dlPronto) {
        dlPronto = true;
        const cl = window.claude;
        (cl && cl.use ? cl.use("downloads") : Promise.resolve(null)).then(d => { downloads = d; const b = $("#d-exp"); if (b) b.hidden = !d; }, () => {});
      } else $("#d-exp").hidden = !downloads;
    },
    atualizar() {
      const n = Store.sessoes().length, m = Object.values(S.disciplinas).filter(d => d.matriculada).length;
      const banco = S.modo === "db" ? "conectado" : S.modo === "local" ? "ausente" : "conectando";
      $("#d-leit").innerHTML = H`${UI.leitura("Banco de dados", banco, S.modo === "db" ? "só você lê e grava" : S.modo === "local" ? "nada fica salvo" : "")}${UI.leitura("Sessões salvas", String(n), "")}${UI.leitura("Matriculadas", String(m), "")}`.s;
      const t = S.teste || {}, ap = Object.entries(t.aparelhos || {}).sort((a, b) => String(b[1].em).localeCompare(String(a[1].em)));
      const eu = Store.chaveAparelho();
      $("#d-teste").innerHTML = (t.claude || ap.length) ? H`<ul class="lista">${t.claude ? H`<li class="linha"><span class="cod">Claude</span><span><span class="nome">${t.claude.texto || "registro de teste"}</span><span class="det">gravado ${quando(t.claude.em)}</span></span><span class="dir tag lar">no banco</span></li>` : ""}${ap.map(([k, v]) => H`<li class="linha"><span class="cod">${v.aparelho || "?"}</span><span><span class="nome">${k === eu ? "Este aparelho" : "Outro aparelho"}</span><span class="det">marca gravada ${quando(v.em)}</span></span><span class="dir tag">${k}</span></li>`)}</ul>`.s
        : UI.vazio(S.modo === "db" ? "Nenhum registro de teste ainda" : "Sem banco nesta visualização", S.modo === "db" ? "O registro do Claude aparece aqui assim que for gravado." : "Abra o app pelo Claude, com a sua conta, para testar.", "").s;
      $("#d-marca").disabled = S.modo !== "db";
      const f = S.fonte;
      $("#d-sobre").textContent = "App de Estudos v" + App.VERSAO + ". " + (f ? `Catálogo: ${f.nome}, ${f.curso}, currículo ${f.curriculo}, início ${f.inicio}, consultado em ${U.dataCurta(f.consultadoEm)}.` : "");
    },
  };
}
