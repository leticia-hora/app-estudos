"use strict";
/* disciplina.js — página da disciplina: leituras, matrícula, abas (Teoria, Vídeos, Questões, Revisão, Notas) e requisitos */
{
  const { H, $, dur, durH, plural, dataCurta, hora } = U;
  const ABAS = {
    teoria: { rot: "Teoria", t: "Teoria em camadas", x: "Intuição, teoria rigorosa, exemplos resolvidos, armadilhas de prova e resumo, com perguntas de recuperação ativa no meio do texto e fórmulas renderizadas.", q: "O leitor chega na sub-etapa 3.2; a teoria desta disciplina vem no pacote dela, na Fase 2.", camadas: ["Intuição", "Teoria rigorosa", "Exemplos resolvidos", "Armadilhas de prova", "Resumo"] },
    videos: { rot: "Vídeos", t: "Playlist em português", x: "Uma playlist conferida de um canal que ensine a matéria em português, como a Univesp, para assistir antes das questões. Se não houver uma boa, o app avisa em vez de indicar uma fraca.", q: "A aba ganha forma na sub-etapa 3.6; a playlist vem no pacote da disciplina." },
    questoes: { rot: "Questões", t: "Questões por nível", x: "N1 básico, N2 intermediário, N3 avançado e N4 no nível de prova da USP, com múltipla escolha, resposta numérica e discursiva com resolução. As do banco curado levam o selo verificada (SymPy).", q: "Registro de tentativas na 2.2; banco por nível na 3.3 e no pacote da disciplina.", camadas: ["N1 básico", "N2 intermediário", "N3 avançado", "N4 prova USP"] },
    revisao: { rot: "Revisão", t: "Revisão espaçada", x: "Fila do dia com flashcards e as questões que você errou, no intervalo certo para não esquecer (algoritmo FSRS).", q: "Chega na sub-etapa 3.1; os flashcards vêm no pacote da disciplina." },
    notas: { rot: "Notas", t: "Provas e trabalhos", x: "Avaliações com peso e data, média parcial e a nota que falta nas próximas para chegar à meta (mínimo 5,0, ajustável).", q: "Chega na sub-etapa 2.1, no Bloco 2." },
  };

  function cabecalho(d) {
    const partes = [d.periodo ? d.periodo + "º período" : null, Disc.cred(d), (d.ch || 0) + " h", d.ext ? d.ext + " h de extensão" : null].filter(Boolean);
    return H`<p class="muted"><b class="num" style="color:var(--ink)">${d.codigo}</b> · ${partes.join(" · ")}</p>`;
  }
  function leituras(d) {
    const ses = Store.sessoes().filter(s => s.disciplina === d.codigo);
    const ult = ses[0];
    return H`${UI.leitura("Tempo estudado", durH(Calc.total(ses)), ses.length ? "em " + plural(ses.length, "sessão", "sessões") : "nenhuma sessão ainda")}${UI.leitura("Últimos 7 dias", durH(Calc.total(ses, U.somaDias(U.diaKey(), -6))), "")}${UI.leitura("Última sessão", ult ? dataCurta(ult.dia).slice(0, 5) : "—", ult ? (ult.conteudo || "") : "")}`;
  }
  function controles(d) {
    const m = Store.matriculada(d.codigo);
    return H`${window.Timer && !S.ativa ? H`<button type="button" class="btn lar" data-iniciar="${d.codigo}">${U.raw(U.ic.play)} Estudar agora</button>` : ""}${window.Timer && S.ativa && S.ativa.disciplina === d.codigo ? H`<a class="btn cheio" href="#cronometro">Sessão em andamento</a>` : ""}<label class="chave-r"><input type="checkbox" class="chave" id="dd-mat"${m ? U.raw(" checked") : ""}><span>${m ? "Matriculada" : "Não matriculada"}</span></label><a class="btn sem peq" href="${Disc.jupiter(d.codigo)}">Ementa no Júpiter ↗</a>`;
  }
  function abas(cod, atual) {
    return H`${Object.entries(ABAS).map(([k, a]) => H`<a href="#${cod.toLowerCase()}-${k}"${k === atual ? U.raw(' aria-current="page"') : ""}>${a.rot}</a>`)}`;
  }
  function painel(atual) {
    const a = ABAS[atual] || ABAS.teoria;
    return UI.vazio(a.t, a.x, a.q, a.camadas ? H`<div class="camadas">${a.camadas.map(c => H`<span class="tag">${c}</span>`)}</div>` : "");
  }
  function info(d) {
    const reqs = (d.requisitos || []).map(r => ({ ...r, d: Store.disc(r.codigo) }));
    const dep = S.catalogo.filter(x => (x.requisitos || []).some(r => r.codigo === d.codigo));
    const lnk = x => H`<a href="#${x.codigo.toLowerCase()}">${x.codigo}</a> ${x.nome}`;
    return H`<div class="duas">
<div><h2>Requisitos</h2>${reqs.length ? H`<ul class="lista" style="margin-top:10px">${reqs.map(r => H`<li class="linha" style="min-height:48px;grid-template-columns:minmax(0,1fr) auto"><span>${lnk(r.d)}</span><span class="tag">${r.tipo === "fraco" ? "requisito fraco" : "requisito"}</span></li>`)}</ul>` : H`<p class="muted" style="margin-top:8px">${d.origem === "catalogo" ? "Nenhum requisito no Júpiter." : "Sem informação de requisitos."}</p>`}</div>
<div><h2>Abre caminho para</h2>${dep.length ? H`<ul class="lista" style="margin-top:10px">${dep.map(x => H`<li class="linha" style="min-height:48px;grid-template-columns:minmax(0,1fr) auto"><span>${lnk(x)}</span><span class="muted small nw">${x.periodo}º per.</span></li>`)}</ul>` : H`<p class="muted" style="margin-top:8px">Nenhuma obrigatória depende desta.</p>`}</div></div>
${d.origem === "manual" ? H`<p class="small muted" style="margin-top:16px">Adicionada por você${d.desde ? " em " + dataCurta(d.desde) : ""}. <button type="button" class="link" id="dd-rem">Remover do app</button></p>` : ""}`;
  }
  function sessoes(d) {
    const ses = Store.sessoes().filter(s => s.disciplina === d.codigo).slice(0, 6);
    if (!ses.length) return H`<p class="muted">Nenhuma sessão desta disciplina ainda.</p>`;
    return H`<ul class="lista">${ses.map(s => H`<li class="linha" style="grid-template-columns:5.4em minmax(0,1fr) auto"><span class="cod">${dataCurta(s.dia).slice(0, 5)}</span><span><span class="nome">${s.conteudo || "sem conteúdo"}</span><span class="det">${hora(s.inicio)}–${hora(s.fim)}${s.foco ? " · foco " + s.foco + "/5" : ""}${s.interrupcoes ? " · " + plural(s.interrupcoes, "interrupção", "interrupções") : ""}</span></span><span class="dir num">${dur(s.duracaoSeg)}</span></li>`)}</ul>`;
  }

  V.disciplina = {
    area: "disciplinas",
    titulo: r => Store.disc(r.codigo).nome,
    montar(el, r) {
      el.innerHTML = H`
<section class="wrap topo">
  <a class="link small" href="#disciplinas">${U.raw(U.ic.voltar.replace('viewBox', 'style="width:14px;height:14px;vertical-align:-2px" viewBox'))} Disciplinas</a>
  <div id="dd-corpo"></div>
</section>`.s;
      el.addEventListener("change", e => {
        if (e.target.id !== "dd-mat") return;
        const cod = r.codigo, sim = e.target.checked;
        Store.setMatricula(cod, sim).then(() => UI.toast(`${cod} ${sim ? "marcada como matriculada" : "desmarcada"}`), err => { e.target.checked = !sim; UI.falha(err); });
      });
      el.addEventListener("click", async e => {
        const b = e.target.closest("[data-iniciar]");
        if (b && window.Timer) Timer.abrirInicio(b.dataset.iniciar);
        if (e.target.id === "dd-rem" && await UI.confirmar("Remover " + r.codigo + "?", "A disciplina sai do app. As sessões já registradas continuam no histórico.", "Remover")) {
          Store.removerManual(r.codigo).then(() => { UI.toast(r.codigo + " removida"); location.hash = "#disciplinas"; }, UI.falha);
        }
        if (e.target.id === "dd-add") Disc.abrirAdicionar(r.codigo);
      });
    },
    atualizar(el, r) {
      const d = Store.disc(r.codigo), corpo = $("#dd-corpo");
      if (!corpo) return;
      if (d.origem === "desconhecida" || d.origem === "trilha") {
        corpo.innerHTML = H`<div class="cab" style="margin-top:14px"><h1>${r.codigo}</h1></div>${UI.vazio(S.catalogo.length ? "Esta disciplina não está no catálogo" : "Carregando o catálogo", S.catalogo.length ? "Ela não é obrigatória do currículo 18063 e ainda não foi adicionada por você." : "", "", S.catalogo.length ? H`<p class="quando"><button type="button" class="btn peq" id="dd-add">Adicionar ${r.codigo} pelo código</button></p>` : "")}`.s;
        return;
      }
      if (!$("#dd-abas")) {
        corpo.innerHTML = H`<div class="cab" style="margin-top:14px"><h1 id="dd-t"></h1></div><div id="dd-cab"></div>
<div class="leituras tres" id="dd-leit"></div>
<div class="controles" id="dd-ctl"></div>
<nav class="abas" id="dd-abas" aria-label="Conteúdo da disciplina"></nav>
<div class="painel-aba" id="dd-aba"></div>
<div class="sec" style="margin-top:18px" id="dd-info"></div>
<div class="sec"><div class="cab"><h2>Sessões recentes</h2><a class="link small" href="#desempenho">Histórico completo</a></div><div id="dd-ses"></div></div>`.s;
      }
      $("#dd-t").textContent = d.nome;
      $("#dd-cab").innerHTML = cabecalho(d).s;
      $("#dd-leit").innerHTML = leituras(d).s;
      $("#dd-ctl").innerHTML = controles(d).s;
      $("#dd-abas").innerHTML = abas(d.codigo, r.aba).s;
      $("#dd-aba").innerHTML = painel(r.aba).s;
      $("#dd-info").innerHTML = info(d).s;
      $("#dd-ses").innerHTML = sessoes(d).s;
    },
  };
}
