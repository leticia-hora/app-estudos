"use strict";
/* areas.js — Aeronáutica, Softwares e Idiomas: trilhas planejadas (roadmap, Fase 2) com o tempo já estudado em cada uma */
{
  const { H, $, diaKey, somaDias, dur, durH, plural } = U;
  const AREAS = {
    aeronautica: {
      titulo: "Aeronáutica",
      intro: "As disciplinas essenciais da certificação aeronáutica que você vai fazer por conta própria, com aerodinâmica pelo Anderson, estruturas, propulsão e termodinâmica.",
      etapa: "Progresso por disciplina, critérios de conclusão (teoria, acerto mínimo em N3 e N4, projeto aplicado) e o certificado chegam na sub-etapa 3.7.",
      nota: "Lista proposta no roadmap e ainda aberta (pendência E05): você confirma antes do primeiro pacote AER.",
      formula: { tex: "L = \\tfrac{1}{2}\\,\\rho_\\infty V_\\infty^{2}\\,S\\,C_L", leg: "Sustentação, o ponto de partida do AER-1 e do AER-2." },
    },
    softwares: {
      titulo: "Softwares",
      intro: "Trilhas de projeto para CATIA V5, FEA no Ansys, CFD, Python e MATLAB/Simulink, sempre terminando em um modelo real e validado.",
      etapa: "Marcos, checklists, critérios de validação e registro de progresso de cada trilha chegam na sub-etapa 3.8.",
      nota: "Nada da Embraer entra no app: o que depender de DSM, MPA ou dados internos vira prompt para o Copilot, dentro da trilha CATIA.",
    },
    idiomas: {
      titulo: "Idiomas",
      intro: "Inglês do A2 até pelo menos o C1, com prova de proficiência e inglês técnico de aviação, e mandarim desde o zero.",
      etapa: "Rotina diária, revisão espaçada de vocabulário e o teste de nivelamento de inglês chegam na sub-etapa 3.9.",
      nota: "Provas já em vista: DET 115, Cambridge C1 Advanced, IELTS 6.0 ou TOEFL 80 (NPU) e B1 (Politecnico di Milano). O nível de partida sai do teste de nivelamento.",
    },
  };

  function tela(nome) {
    const A = AREAS[nome];
    return {
      area: nome,
      titulo: () => A.titulo,
      montar(el) {
        el.innerHTML = H`
<section class="wrap topo">
  <div class="cab"><h1>${A.titulo}</h1></div>
  <p class="muted" style="max-width:64ch">${A.intro}</p>
  <div class="leituras tres" id="a-leit"></div>
  ${A.formula ? H`<div class="placa" style="margin-top:14px"><div class="tex-bloco" data-tex="${A.formula.tex}" data-bloco></div><p class="small muted">${A.formula.leg}</p></div>` : ""}
</section>
<section class="wrap sec">
  <div class="cab"><h2>Trilhas</h2><span class="tag">planejadas · Fase 2</span></div>
  <div id="a-lista"></div>
  <p class="small muted" style="margin-top:14px;max-width:70ch">${A.etapa} ${A.nota}</p>
</section>`.s;
        el.addEventListener("click", e => { const b = e.target.closest("[data-iniciar]"); if (b && window.Timer) Timer.abrirInicio(b.dataset.iniciar); });
      },
      atualizar() {
        const tr = S.trilhas.filter(t => t.area === nome);
        const cods = new Set(tr.map(t => t.codigo));
        const ses = Store.sessoes().filter(s => cods.has(s.disciplina));
        const sem = somaDias(diaKey(), -6);
        $("#a-leit").innerHTML = H`${UI.leitura("Trilhas", String(tr.length), "propostas no roadmap")}${UI.leitura("Tempo estudado", durH(Calc.total(ses)), plural(ses.length, "sessão", "sessões"))}${UI.leitura("Últimos 7 dias", durH(Calc.total(ses, sem)), "")}`.s;
        const por = new Map(Calc.porDisciplina(ses).map(x => [x.codigo, x]));
        $("#a-lista").innerHTML = tr.length ? H`<ul class="lista">${tr.map(t => { const x = por.get(t.codigo); return H`<li class="linha"><span class="cod">${t.codigo}</span><span><span class="nome">${t.nome}</span>${t.base ? H`<span class="det">${t.base}</span>` : ""}</span><span class="dir">${x ? H`<span class="num">${dur(x.seg)}</span>` : H`<span class="muted">—</span>`}${window.Timer && !S.ativa ? H` <button type="button" class="btn peq" data-iniciar="${t.codigo}" aria-label="Estudar ${t.nome}">Estudar</button>` : ""}</span></li>`; })}</ul>` : UI.vazio("Trilhas não carregaram", "Recarregue a página para ler a lista de trilhas.", "").s;
      },
    };
  }
  V.aeronautica = tela("aeronautica");
  V.softwares = tela("softwares");
  V.idiomas = tela("idiomas");
}
