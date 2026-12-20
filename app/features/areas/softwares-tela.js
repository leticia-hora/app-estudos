/* softwares-tela.js — a área de Softwares (5.3, R25 a R36, AD03): as trilhas de projeto (#area/softwares), cada uma com os
   marcos (checklist, critério de validação e evidência) e, na trilha CATIA, os prompts genéricos do Copilot. A página de cada
   trilha abre pelo #estudar/SW-1, como as de Aeronáutica (areas/tela.js). */
import { H, raw, ic, plural, dur, dataCurta, diaKey, esperar } from "../../core/util.js";
import { listar, gravar, apagar } from "../../core/dados.js";
import { total } from "../../core/calc.js";
import { segmentos } from "../../ui/componentes.js";
import { carregarTrilhas } from "../disciplinas/catalogo.js";
import { pastaPacote } from "../leitor/pacote.js";
import { teoria } from "../leitor/tela.js";
import { progresso, registroMarco, idMarco, promptCom } from "./projeto.js";

const data = t => dataCurta(diaKey(t));
const linkSeguro = u => typeof u === "string" && /^https?:\/\/\S+$/.test(u) ? u : null;
const carregarTrilha = async cod => { const r = await fetch(pastaPacote(cod) + "trilha.json"); return r.ok ? r.json() : null; };
let documento = "";  // o nome do documento do Copilot: só na memória desta visita, nunca no banco nem no backup (C04)

// as trilhas de Softwares do conteudo/trilhas.json, com o trilha.json de cada uma (ou null), o progresso e o tempo estudado
async function carregarSoftwares() {
  const [tr, registros, sessoes] = await Promise.all([carregarTrilhas(), listar("marcos"), listar("sessoes")]);
  return Promise.all(tr.trilhas.filter(t => t.area === "softwares").map(async t => {
    const trilha = await carregarTrilha(t.codigo).catch(() => null);
    return { codigo: t.codigo, nome: t.nome, base: t.base ?? "", trilha, p: trilha ? progresso(trilha, registros) : null, seg: total(sessoes.filter(s => s.disciplina === t.codigo)) };
  }));
}

const resumoTrilha = x => !x.p ? "trilha em preparação" : `${x.p.feitos} de ${plural(x.p.total, "marco", "marcos")}${x.p.proximo ? ` · próximo: ${x.p.proximo.titulo}` : " · concluída"}`;

export async function montarAreaSoftwares(tela) {
  const voltar = H`<a class="botao-icone" href="#estudar" aria-label="Voltar para Estudar">${raw(ic.voltar)}</a>`;
  const lista = await esperar(tela, H`${voltar}<h1>Softwares</h1>`, carregarSoftwares(), "Não consegui abrir a área");
  if (!lista) return;
  document.title = "Softwares · App de Estudos";
  tela.innerHTML = H`${voltar}
    <span class="pilula-area" data-area="softwares">Softwares</span>
    <h1>Softwares</h1>
    <p>Trilhas de projeto: cada objetivo do plano é um marco, com o checklist, o critério para dizer que está pronto e a evidência para guardar no portfólio.</p>
    <ul class="lista" data-area="softwares">${lista.map(x => H`<li><a class="linha" href="#estudar/${x.codigo}"><span class="linha-texto"><span class="linha-titulo">${x.nome}</span><span class="linha-sub">${x.codigo} · ${resumoTrilha(x)}</span></span>${x.p?.completa && H`<span class="linha-dir">concluída</span>`}</a></li>`)}</ul>`.s;
}

// um marco: abre para mostrar o checklist, o critério e a evidência; o próximo a fazer já vem aberto
const marco = (m, aberto) => {
  const link = linkSeguro(m.feito?.link);
  return H`<li><details class="avaliacao marco" data-marco="${m.id}"${m.feito ? raw(" data-feito") : ""}${aberto ? raw(" open") : ""}>
    <summary class="linha"><span class="linha-texto"><span class="linha-titulo">${m.titulo}</span><span class="linha-sub">${m.requisito}${m.feito ? ` · feito em ${data(m.feito.feitoEm)}` : ""}</span></span><span class="linha-dir">${m.feito ? "feito" : "a fazer"}</span></summary>
    <div class="avaliacao-corpo">
      <ul class="checklist">${m.checklist.map(c => H`<li>${c}</li>`)}</ul>
      <p><strong>Está pronto quando:</strong> ${m.validacao}</p>
      <p><strong>Guarde:</strong> ${m.evidencia}</p>
      ${m.feito
        ? H`${link && H`<p><a href="${link}" target="_blank" rel="noopener">Ver a evidência</a></p>`}<button type="button" class="botao-2" data-desfazer="${m.id}">Desmarcar o marco</button>`
        : H`<form data-feito="${m.id}" novalidate><label class="campo">Link da evidência (opcional)<input name="link" type="url" inputmode="url" autocomplete="off" placeholder="https://…"></label><p class="nota" role="alert" data-erro></p><button class="botao-2">Marcar como feito</button></form>`}
    </div>
  </details></li>`;
};

const secaoCopilot = prompts => H`<h2>Prompts para o Copilot</h2>
  <p class="nota">Prompts genéricos para estudar os documentos de padronização da empresa no Copilot dela. Escreva o nome do documento: ele fica só nesta tela, não é salvo e não vai em "Levar meus dados" (C04).</p>
  <label class="campo">Nome do documento<input data-documento autocomplete="off" spellcheck="false" value="${documento}"></label>
  <ul class="lista prompts">${prompts.map((c, i) => H`<li class="card prompt"><p class="rotulo-numero">${c.titulo}</p><p data-texto="${i}">${promptCom(c.prompt, documento)}</p><button type="button" class="botao-2" data-copiar="${i}">Copiar prompt</button></li>`)}</ul>
  <p class="nota" role="status" data-copiado></p>
  <textarea class="levar-texto" readonly hidden aria-label="Prompt para colar no Copilot"></textarea>`;

// a página da trilha de projeto (#estudar/SW-1)
export async function montarTrilhaProjeto(tela, codigo) {
  const voltar = H`<a class="botao-icone" href="#area/softwares" aria-label="Voltar para a área de Softwares">${raw(ic.voltar)}</a>`;
  const lista = await esperar(tela, voltar, carregarSoftwares(), "Não consegui abrir a trilha");
  if (!lista) return;
  const x = lista.find(y => y.codigo === codigo);
  if (!x?.trilha) {
    tela.innerHTML = H`${voltar}<h1>${x?.nome ?? codigo}</h1><p>Esta trilha ainda não está no app.</p><a class="botao-2" href="#area/softwares">Voltar para Softwares</a>`.s;
    return;
  }
  const { trilha, p } = x;
  document.title = `${x.nome} · App de Estudos`;
  tela.innerHTML = H`${voltar}
    <span class="pilula-area" data-area="softwares">Softwares</span>
    <h1>${x.nome}</h1>
    <p class="nota">${codigo}${x.base ? ` · ${x.base}` : ""}</p>
    <a class="botao" href="#cronometro/${codigo}">Estudar agora</a>
    <div class="card"><p>Tempo estudado: <strong>${dur(x.seg)}</strong>.</p><p>${trilha.objetivo}</p></div>
    <h2>Marcos</h2>
    ${segmentos(p.total, p.feitos)}
    <p class="nota">${p.completa ? "Todos os marcos feitos." : `${p.feitos} de ${plural(p.total, "marco feito", "marcos feitos")}.`}</p>
    <ul class="lista" data-marcos>${p.marcos.map(m => marco(m, m === p.proximo))}</ul>
    <p class="nota" role="status" data-status></p>
    ${trilha.copilot && secaoCopilot(trilha.copilot)}
    <div class="teoria" data-teoria></div>`.s;
  const status = tela.querySelector("[data-status]");
  teoria(codigo).then(t => { if (t && tela.contains(status)) tela.querySelector("[data-teoria]").innerHTML = t.s; }).catch(() => {});

  const marcos = tela.querySelector("[data-marcos]");
  marcos.onsubmit = async e => {
    e.preventDefault();
    const f = e.target, link = String(new FormData(f).get("link") ?? "").trim(), erro = f.querySelector("[data-erro]");
    if (link && !linkSeguro(link)) { erro.textContent = "O link começa com https://, ou deixe em branco."; return; }
    try { await gravar("marcos", registroMarco(codigo, f.dataset.feito, Date.now(), link)); montarTrilhaProjeto(tela, codigo); }
    catch (e2) { erro.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; }
  };
  marcos.onclick = async e => {
    const b = e.target.closest("[data-desfazer]");
    if (!b) return;
    try { await apagar("marcos", idMarco(codigo, b.dataset.desfazer)); montarTrilhaProjeto(tela, codigo); }
    catch (e2) { status.textContent = `Não desmarcou (${e2?.message || "erro"}). Tente de novo.`; }
  };

  if (!trilha.copilot) return;
  const campo = tela.querySelector("[data-documento]"), aviso = tela.querySelector("[data-copiado]"), area = tela.querySelector(".levar-texto");
  campo.oninput = () => {
    documento = campo.value;
    for (const t of tela.querySelectorAll("[data-texto]")) t.textContent = promptCom(trilha.copilot[t.dataset.texto].prompt, documento);
  };
  // copia dentro do próprio toque, sem await antes, porque o Safari só copia assim (como o "Levar ao Claude", 3.7)
  for (const b of tela.querySelectorAll("[data-copiar]")) b.onclick = () => {
    const c = trilha.copilot[b.dataset.copiar], texto = promptCom(c.prompt, documento);
    const falhou = () => { area.value = texto; area.hidden = false; area.focus(); area.select(); aviso.textContent = "Não consegui copiar sozinho. O texto está abaixo, já selecionado: toque e segure para copiar."; };
    aviso.textContent = ""; area.hidden = true;
    if (!navigator.clipboard?.writeText) return falhou();
    navigator.clipboard.writeText(texto).then(() => { aviso.textContent = `Copiado: "${c.titulo}". Cole no Copilot da empresa.`; }, falhou);
  };
}
