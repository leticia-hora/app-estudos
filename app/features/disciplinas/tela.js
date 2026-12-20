/* tela.js — Estudar: as disciplinas matriculadas, o catálogo da EESC (R13, R14, D11) e a página de cada disciplina */
import { H, raw, ic, plural, dur, dataCurta, diaKey, somaDias, hora, esperar } from "../../core/util.js";
import { listar, ler, gravar, apagar } from "../../core/dados.js";
import { total, porDisciplina } from "../../core/calc.js";
import { carregar, carregarTrilhas, juntar, filtrar, porPeriodo, abreCaminho, matricula, novaManual } from "./catalogo.js";
import { teoria } from "../leitor/tela.js";
import { cartaoPortal } from "../cantinho/tela.js";
import { linhaNotas } from "../notas/tela.js";
import { metaDe } from "../notas/notas.js";
import { montarTrilha } from "../areas/tela.js";
import { ehTrilha } from "../leitor/pacote.js";
import { areasEscolhidas } from "./minhas.js";

const jupiter = cod => "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=" + encodeURIComponent(cod);
const creditos = d => `${d.creditosAula || 0} créditos aula${d.creditosTrab ? ` + ${d.creditosTrab} trabalho` : ""}`;
const periodo = d => d.periodo ? `${d.periodo}º período` : "sem período";
const opcoesPeriodo = Array.from({ length: 10 }, (_, i) => H`<option value="${i + 1}">${i + 1}º período</option>`);
const diaDa = s => s.dia || diaKey(s.inicio);

// catálogo, registros, sessões e notas
async function carregarTudo() {
  const [cat, regs, sessoes, notas, tr, config] = await Promise.all([carregar(), listar("disciplinas"), listar("sessoes"), listar("notas"), carregarTrilhas(), ler("config", "config")]);
  return { cat, lista: juntar(cat.disciplinas, regs), sessoes, notas, areas: areasEscolhidas(tr.trilhas, config) };
}
const abrir = (tela, topo) => esperar(tela, topo, carregarTudo(), "Não consegui abrir as disciplinas");

// marca ou desmarca a matrícula; se a gravação falhar, a caixa volta como estava
async function marcar(caixa, d, avisa) {
  const sim = caixa.checked;
  try {
    await gravar("disciplinas", matricula(await ler("disciplinas", d.codigo), d.codigo, sim));
    d.matriculada = sim;
    avisa(`${d.codigo} ${sim ? "marcada como matriculada" : "desmarcada"}.`);
  } catch (e) {
    caixa.checked = !sim;
    avisa(`Não salvou (${e?.message || "erro"}). Tente de novo.`);
  }
}

export async function montarEstudar(tela, [codigo] = []) {
  if (codigo) return ehTrilha(codigo.toUpperCase()) ? montarTrilha(tela, codigo.toUpperCase()) : pagina(tela, codigo.toUpperCase());
  const x = await abrir(tela, H`<h1>Estudar</h1>`);
  if (!x) return;
  const tempo = new Map(porDisciplina(x.sessoes).map(t => [t.codigo, t.seg]));
  const minhas = x.lista.filter(d => d.matriculada).sort((a, b) => (a.periodo || 99) - (b.periodo || 99) || a.nome.localeCompare(b.nome, "pt-BR"));
  tela.innerHTML = H`
    <h1>Estudar</h1>
    <h2>Suas disciplinas</h2>
    ${minhas.length
      ? H`<ul class="lista">${minhas.map(d => H`<li><a class="linha" href="#estudar/${d.codigo}"><span class="linha-texto"><span class="linha-titulo">${d.nome}</span><span class="linha-sub">${d.codigo} · ${periodo(d)}</span></span>${tempo.get(d.codigo) ? H`<span class="linha-dir">${dur(tempo.get(d.codigo))}</span>` : ""}</a></li>`)}</ul>`
      : H`<p>Nenhuma disciplina marcada ainda. No catálogo, marque as deste semestre.</p>`}
    <a class="${minhas.length ? "botao-2" : "botao"}" href="#catalogo">Catálogo da EESC</a>
    <h2>Áreas</h2>
    <ul class="lista">${x.areas.has("aeronautica") && H`<li><a class="linha" href="#area/aeronautica" data-area="aeronautica"><span class="linha-icone">${raw(ic.aviao)}</span><span class="linha-texto"><span class="linha-titulo">Aeronáutica</span><span class="linha-sub">8 disciplinas, com a certificação autodidata</span></span></a></li>`}
      ${x.areas.has("softwares") && H`<li><a class="linha" href="#area/softwares" data-area="softwares"><span class="linha-icone">${raw(ic.codigo)}</span><span class="linha-texto"><span class="linha-titulo">Softwares</span><span class="linha-sub">CATIA V5, FEA, CFD, Python e MATLAB/Simulink, com marcos de projeto</span></span></a></li>`}
      ${x.areas.has("idiomas") && H`<li><a class="linha" href="#area/idiomas" data-area="idiomas"><span class="linha-icone">${raw(ic.fala)}</span><span class="linha-texto"><span class="linha-titulo">Idiomas</span><span class="linha-sub">Inglês e mandarim, com o teste de nivelamento e a rotina do dia</span></span></a></li>`}
      <li><a class="linha" href="#trilhas"><span class="linha-texto"><span class="linha-titulo">Minhas trilhas</span><span class="linha-sub">Escolha as trilhas que aparecem no app</span></span></a></li></ul>
    <h2>Portais</h2>
    ${cartaoPortal()}`.s;
}

const linhaCatalogo = d => H`<li class="linha"><a class="linha-texto" href="#estudar/${d.codigo}"><span class="linha-titulo">${d.nome}</span><span class="linha-sub">${d.codigo} · ${creditos(d)}${d.origem === "manual" ? " · adicionada por você" : ""}</span></a><label class="marcar"><input type="checkbox" data-mat="${d.codigo}"${d.matriculada ? raw(" checked") : ""}><span class="oculto">Matriculada em ${d.nome}</span></label></li>`;

export async function montarCatalogo(tela) {
  const x = await abrir(tela, H`<h1>Catálogo da EESC</h1>`);
  if (!x) return;
  const f = x.cat.fonte;
  tela.innerHTML = H`
    <h1>Catálogo da EESC</h1>
    <p>As ${f.totais.disciplinas} obrigatórias da Engenharia Mecânica, por período ideal. Marque as deste semestre.</p>
    <label class="campo">Buscar<input type="search" data-q placeholder="Nome ou código"></label>
    <label class="campo">Período<select data-periodo><option value="0">Todos</option>${opcoesPeriodo}</select></label>
    <p class="nota" role="status" data-status></p>
    <div data-lista></div>
    <details>
      <summary class="botao-2">Adicionar pelo código</summary>
      <form class="caixa" data-nova novalidate>
        <p>Para uma disciplina da sua grade atual que não está no currículo 18063.</p>
        <label class="campo">Código<input name="codigo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="7" placeholder="SEM0533"></label>
        <label class="campo">Nome<input name="nome" autocomplete="off" placeholder="Como aparece no Júpiter"></label>
        <label class="campo">Período ideal<select name="periodo"><option value="">Sem período</option>${opcoesPeriodo}</select></label>
        <label class="campo">Créditos aula<input name="creditosAula" type="number" inputmode="numeric" min="0" max="30" value="4"></label>
        <label class="campo">Créditos trabalho<input name="creditosTrab" type="number" inputmode="numeric" min="0" max="30" value="0"></label>
        <p class="nota" role="alert" data-erro></p>
        <button class="botao-2">Adicionar e marcar como matriculada</button>
      </form>
    </details>
    <p class="nota">Fonte: <a href="${f.url}" target="_blank" rel="noopener">Júpiter Web</a>, ${f.curso}, currículo ${f.curriculo}, em vigor a partir de ${f.inicio}; consultado em ${dataCurta(f.consultadoEm)}.</p>`.s;
  const [q, per, status, lista, form, erro] = ["[data-q]", "[data-periodo]", "[data-status]", "[data-lista]", "[data-nova]", "[data-erro]"].map(s => tela.querySelector(s));
  const avisa = t => { status.textContent = t; };
  const desenhar = () => {
    const grupos = porPeriodo(filtrar(x.lista, { q: q.value, periodo: Number(per.value) }));
    lista.innerHTML = (grupos.length
      ? H`${grupos.map(([p, ds]) => H`<section class="grupo"><h2>${p ? `${p}º período` : "Sem período"}</h2><ul class="lista">${ds.map(linhaCatalogo)}</ul></section>`)}`
      : H`<p>Nada com esse filtro. Tente outro termo ou o período "Todos".</p>`).s;
  };
  q.oninput = per.onchange = desenhar;
  lista.onchange = e => { const c = e.target.closest("[data-mat]"); if (c) marcar(c, x.lista.find(d => d.codigo === c.dataset.mat), avisa); };
  form.onsubmit = async e => {
    e.preventDefault();
    const r = novaManual(Object.fromEntries(new FormData(form)), x.lista);
    if (r.erro) { erro.textContent = r.erro; return; }
    try {
      await gravar("disciplinas", r.registro);
      x.lista.push({ ...r.registro, origem: "manual" });
      form.reset(); erro.textContent = ""; form.closest("details").open = false;
      avisa(`${r.registro.codigo} adicionada e marcada como matriculada.`);
      desenhar();
    } catch (e2) { erro.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; }
  };
  desenhar();
}

async function pagina(tela, codigo) {
  const voltar = H`<a class="botao-icone" href="#estudar" aria-label="Voltar para Estudar">${raw(ic.voltar)}</a>`;
  const x = await abrir(tela, voltar);
  if (!x) return;
  const d = x.lista.find(y => y.codigo === codigo);
  if (!d) {
    tela.innerHTML = H`${voltar}<h1>${codigo}</h1><p>Esta disciplina não é obrigatória do currículo 18063 e não foi adicionada por você. Se ela é da sua grade, adicione pelo código no catálogo.</p><a class="botao-2" href="#catalogo">Abrir o catálogo</a>`.s;
    return;
  }
  document.title = `${d.nome} · App de Estudos`;
  const ses = x.sessoes.filter(s => s.disciplina === codigo).sort((a, b) => b.inicio - a.inicio);
  const links = (itens, sub) => itens.length ? H`<ul class="lista">${itens.map(i => H`<li><a class="linha" href="#estudar/${i.codigo}"><span class="linha-texto"><span class="linha-titulo">${x.lista.find(y => y.codigo === i.codigo)?.nome || i.codigo}</span><span class="linha-sub">${i.codigo} · ${sub(i)}</span></span></a></li>`)}</ul>` : null;
  tela.innerHTML = H`
    ${voltar}
    <h1>${d.nome}</h1>
    <p class="nota">${d.codigo} · ${periodo(d)} · ${creditos(d)} · ${d.ch || 0} h${d.origem === "manual" ? " · adicionada por você" : ""}</p>
    <a class="botao" href="#cronometro/${d.codigo}">Estudar agora</a>
    <label class="marcar"><input type="checkbox" data-mat${d.matriculada ? raw(" checked") : ""}>Estou matriculada</label>
    <p class="nota" role="status" data-status></p>
    <div class="card">
      <p>Tempo estudado: <strong>${dur(total(ses))}</strong>${ses.length ? `, em ${plural(ses.length, "sessão", "sessões")}` : ""}.</p>
      <p>Nos últimos 7 dias: <strong>${dur(total(ses, somaDias(diaKey(), -6)))}</strong>.</p>
      <p>Última sessão: ${ses.length ? dataCurta(diaDa(ses[0])) : "nenhuma ainda"}.</p>
    </div>
    ${linhaNotas(codigo, x.notas.filter(a => a.disciplina === codigo), metaDe(d))}
    <p><a class="link" href="${jupiter(codigo)}" target="_blank" rel="noopener">Ementa no Júpiter</a></p>
    <div class="teoria" data-teoria></div>
    <p class="nota" data-falta>A teoria, as questões e os vídeos desta disciplina ainda não estão no app.</p>
    <h2>Requisitos</h2>
    ${links(d.requisitos || [], r => r.tipo === "forte" ? "requisito" : "requisito fraco") || H`<p class="nota">${d.origem === "manual" ? "Sem informação de requisitos." : "Nenhum requisito no Júpiter."}</p>`}
    <h2>Abre caminho para</h2>
    ${links(abreCaminho(x.cat.disciplinas, codigo), i => `${i.periodo}º período`) || H`<p class="nota">Nenhuma obrigatória depende desta.</p>`}
    <h2>Sessões recentes</h2>
    ${ses.length
      ? H`<ul class="lista">${ses.slice(0, 6).map(s => H`<li class="linha"><span class="linha-texto"><span class="linha-titulo">${s.conteudo || "Sem conteúdo anotado"}</span><span class="linha-sub">${dataCurta(diaDa(s))} · ${hora(s.inicio)} às ${hora(s.fim)}</span></span><span class="linha-dir">${dur(s.duracaoSeg)}</span></li>`)}</ul>`
      : H`<p class="nota">Nenhuma sessão desta disciplina ainda.</p>`}
    ${d.origem === "manual" && H`<details><summary class="botao-2">Remover do app</summary><div class="caixa"><p>A disciplina sai do app. As sessões já registradas continuam no histórico.</p><button type="button" class="botao-2" data-remover>Remover ${codigo}</button></div></details>`}`.s;
  const status = tela.querySelector("[data-status]");
  teoria(codigo).then(t => {
    if (!t || !tela.contains(status)) return;
    tela.querySelector("[data-teoria]").innerHTML = t.s;
    tela.querySelector("[data-falta]").hidden = true;
  }).catch(() => {});
  tela.querySelector("[data-mat]").onchange = e => marcar(e.target, d, t => { status.textContent = t; });
  const remover = tela.querySelector("[data-remover]");
  if (remover) remover.onclick = async () => {
    try { await apagar("disciplinas", codigo); location.hash = "#catalogo"; }
    catch (e) { status.textContent = `Não removeu (${e?.message || "erro"}). Tente de novo.`; }
  };
}
