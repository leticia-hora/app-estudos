/* tela.js — o Cantinho do Vitor (D45): o portal (#vitor) com a biblioteca do Nego Nei, a estante, a música, a trilha
   (#vitor/trilha) e o cronômetro do cantinho (#vitor/estudar). Os dados ficam na loja "cantinho" (trilha.js), longe da
   constância, da árvore e do Progresso do resto do app. Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw, ic, relogio, dur, hora, dataCurta, plural, agora, esperar } from "../../core/util.js";
import { listar, gravar, apagar } from "../../core/dados.js";
import { segAtivos, emPausa } from "../../core/calc.js";
import { pausar, retomar } from "../cronometro/sessao.js";
import { LOJA, CHAVE_ATIVA, TIPOS, separar, progresso, estante, totalSeg, horas, romano, comecar, encerrar, guardar, marco, idMarco, recursoPorId, recursos } from "./trilha.js";
import { svgCena, svgPortal, ZONAS, LARGURA, ALTURA } from "./cena.js";
import { MUSICAS, AMBIENTES, Vitrola } from "./musica.js";

export const INICIO = "app-estudos:inicio";  // "vitor": este aparelho abre o app direto no cantinho
const BASE = "conteudo/cantinhos/vitor/";

// ícones de traço (currentColor)
const IC = {
  porta: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  estante: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3.5h16v17H4zM4 9.5h16M4 15h16M7 6v3.5M9.5 6.5v3M7.5 12v3M10 11.5v3.5M15 17v3.5"/></svg>',
  musica: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
  chuva: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15a4.5 4.5 0 1 1 1.2-8.8A6 6 0 0 1 19.5 9 3.5 3.5 0 0 1 18 15.7M8 18l-1 2.5M12 17l-1 3M16 18l-1 2.5"/></svg>',
  fogo: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c3.6 0 6-2.4 6-5.6 0-3.6-3-5.4-3.6-9.4-2 1.4-3 3.4-3 5.4-1-.8-1.6-2-1.6-3.4C7.6 9.8 6 12.2 6 15.4 6 18.6 8.4 21 12 21z"/></svg>',
  onda: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21 12h0"/></svg>',
  mudo: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',
  vinil: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5" stroke-linecap="round"/></svg>',
  flauta: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M3.5 18.5 19.5 2.5" stroke-width="2.4"/><path d="m6.6 13.6 2.2 2.2m.4-4.8 2.2 2.2m.4-4.8 2.2 2.2m.4-4.8 2.2 2.2" stroke-width="1.4"/></svg>',
  violao: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 9.5 6-6M18 3l3 3M9 9.5c-2.4-.6-5.5 1-5.5 4.6 0 3.6 3 6.4 6.4 6.4 3.6 0 5.2-3.1 4.6-5.5"/><circle cx="10" cy="14" r="1.8"/></svg>',
  piano: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3.5 5h17v14h-17zM8 5v14M12.5 5v14M16 5v14"/><path d="M6.5 5v7M10 5v7M14.5 5v7M18 5v7" stroke-width="2.4"/></svg>',
  seta: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  relogio: '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v4l2.5 2"/></svg>',
};
const ABRIR = { curso: "Abrir o curso", site: "Abrir o site", livro: "Ver o livro", pratica: "Abrir", referencia: "Ver o livro" };
const ICONE_SOM = { silencio: IC.mudo, lofi: IC.vinil, bach: IC.piano, flauta: IC.flauta, bossa: IC.violao, nenhum: IC.mudo, chuva: IC.chuva, lareira: IC.fogo, marrom: IC.onda };

// os arquivos do cantinho vêm do repositório; o service worker guarda uma cópia para abrir offline
const pedidos = new Map();
const buscar = caminho => {
  if (!pedidos.has(caminho)) pedidos.set(caminho, fetch(caminho)
    .then(r => { if (!r.ok) throw new Error(`indisponível (${r.status})`); return r.json(); })
    .catch(e => { pedidos.delete(caminho); throw e; }));
  return pedidos.get(caminho);
};
async function carregar() {
  const cantinho = await buscar(BASE + "cantinho.json"), trilha = await buscar(BASE + cantinho.disciplinas[0].arquivo);
  return { cantinho, trilha, ...separar(await listar(LOJA), cantinho.id, trilha.codigo) };
}

// a sessão em andamento do cantinho fica só neste aparelho (localStorage), separada da do cronômetro do app
function lerAtiva() { try { return JSON.parse(localStorage.getItem(CHAVE_ATIVA)); } catch { return null; } }
const gravarAtiva = a => localStorage.setItem(CHAVE_ATIVA, JSON.stringify(a));
function limparAtiva() { try { localStorage.removeItem(CHAVE_ATIVA); } catch { /* sem armazenamento local */ } }
const lerInicio = () => { try { return localStorage.getItem(INICIO); } catch { return null; } };

// uma vitrola só para o cantinho inteiro; sair do portal desliga a música
let vitrola = null, dentro = false;
const vit = () => vitrola ??= new Vitrola(v => {
  for (const s of document.querySelectorAll(".vc-cena")) s.classList.toggle("vc-tocando", v.musica !== "silencio");
  for (const b of document.querySelectorAll("[data-rotulo-musica]")) b.textContent = rotuloMusica(v);
});
// o rótulo do botão diz o que está tocando: "Música · Bach", "Música · Chuva"
const rotuloMusica = v => {
  if (!v || !v.tocando()) return "Música";
  const m = MUSICAS.find(x => x.id === v.musica)?.curto, a = AMBIENTES.find(x => x.id === v.ambiente)?.curto;
  return `Música · ${[m, a].filter(Boolean).join(" e ")}`;
};
function vigiarSaida() {
  if (vigiarSaida.feito) return;
  vigiarSaida.feito = true;
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#vitor")) { dentro = false; vitrola?.parar(); } });
}

// o card do portal, em Estudar: uma porta para o outro mundo
export const cartaoPortal = () => H`<a class="portal" href="#vitor">${raw(svgPortal())}<span><span class="portal-titulo">Cantinho do Vitor</span><span class="portal-sub">Estruturas de Dados e POO, com o Nego Nei, a estante do progresso e a música</span></span></a>`;

export async function montarCantinho(tela, [sub] = []) {
  vigiarSaida();
  const entrando = !dentro;
  dentro = true;
  if (sub === "estudar") return montarEstudar(tela, entrando);
  if (sub === "trilha") return montarTrilha(tela, entrando);
  return montarInicio(tela, entrando);
}

// a passagem pelo portal: a tela clareia e chega devagar (some com prefers-reduced-motion)
function entrar(tela, sim) {
  if (!sim) return;
  tela.classList.remove("cant-entra");
  void tela.offsetWidth;
  tela.classList.add("cant-entra");
  tela.addEventListener("animationend", () => tela.classList.remove("cant-entra"), { once: true });
}
const topo = (titulo, voltar, rotulo) => H`<header class="cant-topo"><a class="botao-icone" href="${voltar}" aria-label="${rotulo}">${raw(IC.porta)}</a><h1>${titulo}</h1></header>`;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const barra = (a, b) => H`<span class="barra" aria-hidden="true"><span style="width: ${pct(a, b)}%"></span></span>`;
const zona = ([x, y, w, h]) => `--x: ${(100 * x / LARGURA).toFixed(2)}%; --y: ${(100 * y / ALTURA).toFixed(2)}%; --w: ${(100 * w / LARGURA).toFixed(2)}%; --h: ${(100 * h / ALTURA).toFixed(2)}%`;
const falhou = e => `Não salvou (${e?.message || "erro"}). Tente de novo.`;

// #vitor: a biblioteca, a etapa de agora e os atalhos
async function montarInicio(tela, entrando) {
  const t = topo("Cantinho do Vitor", "#estudar", "Sair do cantinho");
  const x = await esperar(tela, t, carregar(), "Não consegui abrir o cantinho");
  if (!x) return;
  const desenhar = () => {
    const pr = progresso(x.trilha, x.feitos), prats = estante(x.trilha, x.feitos, x.sessoes), etapa = pr.etapas[pr.atual - 1];
    const livros = prats.reduce((s, p) => s + p.livros.length, 0), a = lerAtiva(), v = vitrola;
    tela.innerHTML = H`
      ${t}
      <section class="cant-cena" aria-label="A biblioteca">
        ${raw(svgCena({ prateleiras: prats, gato: x.cantinho.gato.nome, tocando: v?.musica && v.musica !== "silencio" }))}
        <span class="cant-chip">${livros ? `${plural(livros, "livro", "livros")} na estante` : "A estante espera o primeiro livro"}</span>
        <span class="cant-cracha"><strong>${x.cantinho.dono}</strong><span>${horas(totalSeg(x.sessoes))}</span></span>
        <button type="button" class="cant-toque" data-abrir="estante" style="${zona(ZONAS.estante)}" tabindex="-1" aria-hidden="true"></button>
        <button type="button" class="cant-toque" data-carinho style="${zona(ZONAS.gato)}" tabindex="-1" aria-hidden="true"></button>
        <button type="button" class="cant-toque" data-abrir="musica" style="${zona(ZONAS.vitrola)}" tabindex="-1" aria-hidden="true"></button>
      </section>
      <p class="cant-miau" role="status" data-miau>${x.cantinho.frase}</p>
      ${a ? H`<a class="linha" href="#vitor/estudar"><span class="linha-icone">${raw(IC.relogio)}</span><span class="linha-texto"><span class="linha-titulo">${a.fim ? "Sessão encerrada e ainda não guardada" : emPausa(a) ? "Sessão pausada" : "Estudando com o Nego Nei"}</span><span class="linha-sub">${a.conteudo} · desde ${hora(a.inicio)}</span></span><span class="cant-seta">${raw(IC.seta)}</span></a>` : ""}
      <section class="card cant-agora">
        <span class="pilula-area">Etapa ${romano(etapa.numero)} · ${etapa.titulo}</span>
        ${pr.proximo
          ? H`<h2>${pr.proximo.titulo}</h2><p class="nota">${pr.proximo.recursoTitulo} · ${etapa.feitos} de ${etapa.total} marcos da etapa</p>`
          : H`<h2>A trilha inteira está na estante.</h2><p class="nota">${pr.total} marcos, de ${pr.etapas.length} etapas. O Nego Nei está orgulhoso, do jeito quieto dele.</p>`}
        ${barra(etapa.feitos, etapa.total)}
        ${a ? "" : H`<a class="botao" href="#vitor/estudar">Estudar com o ${x.cantinho.gato.nome}</a>`}
      </section>
      <div class="cant-acoes">
        <button type="button" class="botao-2" data-abrir="estante">Estante</button>
        <button type="button" class="botao-2" data-abrir="musica" data-rotulo-musica>${rotuloMusica(v)}</button>
        <a class="botao-2" href="#vitor/trilha">Trilha</a>
      </div>
      <label class="marcar"><input type="checkbox" data-inicio${lerInicio() === "vitor" ? raw(" checked") : ""}>Abrir o app no cantinho, neste aparelho</label>
      <p class="nota" role="status" data-aviso></p>
      <dialog class="cant-folha" data-folha aria-labelledby="cant-folha-titulo"></dialog>`.s;
    ligar();
    entrar(tela, entrando);
    entrando = false;
  };
  const ligar = () => {
    const folha = tela.querySelector("[data-folha]");
    for (const b of tela.querySelectorAll("[data-abrir]")) b.onclick = () => abrir(b.dataset.abrir, b);
    tela.querySelector("[data-carinho]").onclick = () => {
      const fr = x.cantinho.gato.frases, el = tela.querySelector("[data-miau]");
      el.textContent = fr[(fr.indexOf(el.textContent) + 1 + Math.floor(Math.random() * (fr.length - 1))) % fr.length];
    };
    tela.querySelector("[data-inicio]").onchange = e => {
      try { if (e.target.checked) localStorage.setItem(INICIO, "vitor"); else localStorage.removeItem(INICIO); }
      catch { e.target.checked = !e.target.checked; }
      tela.querySelector("[data-aviso]").textContent = e.target.checked ? "Neste aparelho, o app agora abre aqui no cantinho." : "O app volta a abrir na tela Hoje.";
    };
    folha.addEventListener("close", () => { if (folha.dataset.mudou) { delete folha.dataset.mudou; const foco = abrir.de?.dataset.abrir; desenhar(); if (foco) tela.querySelector(`.cant-acoes [data-abrir="${foco}"]`)?.focus(); } else abrir.de?.focus(); });
  };
  // as folhas: estante → prateleira → volume, e a música
  const abrir = (qual, de) => {
    abrir.de = de?.classList.contains("cant-toque") ? tela.querySelector(`.cant-acoes [data-abrir="${qual}"]`) : de;
    const folha = tela.querySelector("[data-folha]");
    if (qual === "musica") folhaMusica(folha); else folhaEstante(folha, x);
    if (!folha.open) folha.showModal();
  };
  desenhar();
}

const cabecalhoFolha = (icone, titulo, sub, voltar) => H`<div class="cant-folha-topo">${voltar
  ? H`<button type="button" class="botao-icone" data-voltar aria-label="${voltar}">${raw(ic.voltar)}</button>`
  : H`<span class="cant-folha-icone">${raw(icone)}</span>`}<div><h2 id="cant-folha-titulo">${titulo}</h2><p>${sub}</p></div><button type="button" class="botao-icone" data-fechar aria-label="Fechar">${raw(ic.x)}</button></div>`;
function ligarFolha(folha, voltar) {
  folha.querySelector("[data-fechar]").onclick = () => folha.close();
  const v = folha.querySelector("[data-voltar]");
  if (v) v.onclick = voltar;
  (folha.querySelector("[data-foco]") || folha.querySelector("h2"))?.focus?.();
}

function folhaEstante(folha, x) {
  const prats = estante(x.trilha, x.feitos, x.sessoes), livros = prats.reduce((s, p) => s + p.livros.length, 0);
  folha.innerHTML = H`<div class="cant-folha-corpo">
    ${cabecalhoFolha(IC.estante, "A estante", `${plural(livros, "livro guardado", "livros guardados")} e ${plural(x.sessoes.length, "volume", "volumes")} de estudo`)}
    <p class="nota">Cada marco concluído vira um livro na prateleira da etapa. As sessões do cronômetro do cantinho ficam guardadas como volumes.</p>
    <ul class="cant-lista">${prats.map(p => H`<li><button type="button" class="cant-linha" data-prat="${p.numero}"><span class="cant-placa">${romano(p.numero)}</span><span class="cant-linha-texto"><span class="cant-linha-titulo">${p.titulo}</span><span class="cant-linha-sub">${p.livros.length} de ${p.total} livros · ${plural(p.volumes, "volume", "volumes")}</span></span><span class="cant-seta">${raw(IC.seta)}</span></button></li>`)}</ul>
  </div>`.s;
  for (const b of folha.querySelectorAll("[data-prat]")) b.onclick = () => folhaPrateleira(folha, x, +b.dataset.prat);
  ligarFolha(folha);
  folha.querySelector("[data-prat]")?.focus();
}

function folhaPrateleira(folha, x, n) {
  const e = x.trilha.etapas[n - 1], p = estante(x.trilha, x.feitos, x.sessoes)[n - 1], vols = x.sessoes.filter(s => s.etapa === n);
  const cor = id => recursoPorId(x.trilha, id)?.cor || 1;
  folha.innerHTML = H`<div class="cant-folha-corpo">
    ${cabecalhoFolha(null, `Prateleira ${romano(n)} · ${e.titulo}`, `${p.livros.length} de ${p.total} livros · ${plural(vols.length, "volume guardado", "volumes guardados")}`, "Voltar para a estante")}
    <p class="cant-secao">Livros</p>
    ${e.recursos.filter(r => r.marcos?.length).map(r => H`<div class="cant-caixa" data-cor="${r.cor}"><p class="cant-linha-titulo"><span class="cant-ponto"></span>${r.titulo}</p>${r.marcos.map(m => H`<label class="cant-marco"><input type="checkbox" data-marco="${r.id}:${m.id}"${x.feitos.has(`${r.id}:${m.id}`) ? raw(" checked") : ""}><span>${m.titulo}</span></label>`)}</div>`)}
    <p class="cant-secao">Volumes guardados</p>
    ${vols.length
      ? H`<ul class="cant-lista">${vols.map(s => H`<li><button type="button" class="cant-linha" data-vol="${s.id}" data-cor="${cor(s.recurso)}"><span class="cant-barra"></span><span class="cant-linha-texto"><span class="cant-linha-titulo">${recursoPorId(x.trilha, s.recurso)?.titulo || s.recurso}</span><span class="cant-linha-sub">${dataCurta(s.dia)} · ${dur(s.duracaoSeg)}</span></span><span class="cant-seta">${raw(IC.seta)}</span></button></li>`)}</ul>`
      : H`<p class="nota">Nenhum volume ainda. Estude com o Nego Nei e a sessão aparece aqui.</p>`}
    <p class="nota" role="status" data-aviso></p>
  </div>`.s;
  ligarMarcos(folha, x, () => { folha.dataset.mudou = "1"; const q = folha.querySelector(".cant-folha-topo p"), p2 = estante(x.trilha, x.feitos, x.sessoes)[n - 1]; q.textContent = `${p2.livros.length} de ${p2.total} livros · ${plural(vols.length, "volume guardado", "volumes guardados")}`; });
  for (const b of folha.querySelectorAll("[data-vol]")) b.onclick = () => folhaVolume(folha, x, n, b.dataset.vol);
  ligarFolha(folha, () => folhaEstante(folha, x));
  folha.querySelector("[data-voltar]").focus();
}

function folhaVolume(folha, x, n, id) {
  const s = x.sessoes.find(v => v.id === id), r = recursoPorId(x.trilha, s.recurso);
  folha.innerHTML = H`<div class="cant-folha-corpo" data-cor="${r?.cor || 1}">
    ${cabecalhoFolha(null, r?.titulo || s.recurso, `${dataCurta(s.dia)} · ${dur(s.duracaoSeg)}`, `Voltar para a prateleira ${romano(n)}`)}
    <p class="cant-caixa cant-caixa-ouro">Registrado no cronômetro do cantinho, das ${hora(s.inicio)} às ${hora(s.fim)}</p>
    <div class="cant-caixa"><p class="cant-secao">Conteúdo estudado</p><p>${s.conteudo}</p></div>
    ${s.obs ? H`<div class="cant-caixa"><p class="cant-secao">Observação</p><p>${s.obs}</p></div>` : ""}
    ${s.pausas?.length ? H`<p class="nota">${plural(s.pausas.length, "pausa", "pausas")}${s.pausaSeg >= 60 ? `, ${dur(s.pausaSeg)} parada` : ""}.</p>` : ""}
    <details><summary class="botao-2">Apagar este volume</summary><div class="caixa"><p>A sessão sai da estante e das horas do cantinho.</p><button type="button" class="botao-2" data-apagar>Apagar</button></div></details>
    <p class="nota" role="status" data-aviso></p>
  </div>`.s;
  folha.querySelector("[data-apagar]").onclick = async () => {
    try { await apagar(LOJA, s.id); x.sessoes = x.sessoes.filter(v => v.id !== s.id); folha.dataset.mudou = "1"; folhaPrateleira(folha, x, n); }
    catch (e) { folha.querySelector("[data-aviso]").textContent = falhou(e); }
  };
  ligarFolha(folha, () => folhaPrateleira(folha, x, n));
  folha.querySelector("[data-voltar]").focus();
}

// marcar e desmarcar os marcos (na folha da prateleira e na trilha); se a gravação falhar, a caixa volta como estava
function ligarMarcos(raiz, x, depois = () => {}) {
  for (const caixa of raiz.querySelectorAll("[data-marco]")) caixa.onchange = async () => {
    const [recurso, m] = caixa.dataset.marco.split(":"), sim = caixa.checked, aviso = raiz.querySelector("[data-aviso]");
    try {
      if (sim) await gravar(LOJA, marco(x.cantinho.id, x.trilha.codigo, recurso, m)); else await apagar(LOJA, idMarco(x.cantinho.id, x.trilha.codigo, recurso, m));
      if (sim) x.feitos.add(`${recurso}:${m}`); else x.feitos.delete(`${recurso}:${m}`);
      if (aviso) aviso.textContent = sim ? "Um livro novo na estante." : "O livro voltou para a pilha.";
      depois();
    } catch (e) { caixa.checked = !sim; if (aviso) aviso.textContent = falhou(e); }
  };
}

function folhaMusica(folha) {
  const v = vitrola, opcao = (nome, item, atual) => H`<label class="cant-som"><input type="radio" name="${nome}" value="${item.id}"${item.id === atual ? raw(" checked") : ""}>${raw(ICONE_SOM[item.id])}<span class="cant-som-texto"><strong>${item.nome}</strong><span>${item.desc}</span></span><span class="cant-som-marca" aria-hidden="true">${item.id === atual ? raw('<svg viewBox="0 0 24 24"><path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>') : ""}</span></label>`;
  folha.innerHTML = H`<div class="cant-folha-corpo">
    ${cabecalhoFolha(IC.musica, "Música do cantinho", "Feita na hora pelo próprio app, em laço · livre de direitos")}
    <fieldset class="cant-sons"><legend class="cant-secao">Música</legend>${MUSICAS.map(m => opcao("musica", m, v?.musica || "silencio"))}</fieldset>
    <fieldset class="cant-sons"><legend class="cant-secao">Som de fundo</legend>${AMBIENTES.map(a => opcao("ambiente", a, v?.ambiente || "nenhum"))}</fieldset>
    <label class="cant-volume">Volume<input type="range" min="0" max="100" step="5" value="${Math.round((v?.vol ?? 0.7) * 100)}" data-volume></label>
    <p class="nota">Nada toca sozinho. No iPhone, o som para quando a tela bloqueia, e toca mesmo com a chave do silencioso ligada.</p>
  </div>`.s;
  const marcar = () => {
    for (const l of folha.querySelectorAll(".cant-som")) {
      const i = l.querySelector("input"), m = l.querySelector(".cant-som-marca");
      m.innerHTML = i.checked ? '<svg viewBox="0 0 24 24"><path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "";
    }
  };
  for (const i of folha.querySelectorAll("input[type=radio]")) i.onchange = () => {
    if (i.name === "musica") vit().escolherMusica(i.value); else vit().escolherAmbiente(i.value);
    marcar();
  };
  folha.querySelector("[data-volume]").oninput = e => vit().volume(e.target.value / 100);
  ligarFolha(folha);
  (folha.querySelector("input[type=radio]:checked") || folha.querySelector("input[type=radio]")).focus();
}

// #vitor/trilha: as quatro etapas, com as referências, os links e os marcos
async function montarTrilha(tela, entrando) {
  const t = topo("Estruturas de Dados e POO", "#vitor", "Voltar para a biblioteca");
  const x = await esperar(tela, t, carregar(), "Não consegui abrir a trilha");
  if (!x) return;
  const pr = progresso(x.trilha, x.feitos), tr = x.trilha;
  const recurso = r => H`<div class="cant-recurso" data-cor="${r.cor}">
    <p class="cant-tipo"><span>${TIPOS[r.tipo]}</span><span>${r.gratis ? "gratuito" : "pago"}</span>${r.idioma ? H`<span>${r.idioma}</span>` : ""}</p>
    <h3>${r.titulo}</h3>
    ${r.autoria ? H`<p class="nota">${r.autoria}</p>` : ""}
    <p>${r.porque}</p>
    ${r.nota ? H`<p class="nota">${r.nota}</p>` : ""}
    ${r.url || r.links ? H`<div class="acoes">${r.url ? H`<a class="botao-2" href="${r.url}" target="_blank" rel="noopener">${ABRIR[r.tipo]}</a>` : ""}${(r.links || []).map(l => H`<a class="botao-2" href="${l.url}" target="_blank" rel="noopener">${l.rotulo}</a>`)}</div>` : ""}
    ${r.marcos?.length ? H`<details><summary class="botao-2">Marcos · ${r.marcos.filter(m => x.feitos.has(`${r.id}:${m.id}`)).length} de ${r.marcos.length}</summary>${r.marcos.map(m => H`<label class="cant-marco"><input type="checkbox" data-marco="${r.id}:${m.id}"${x.feitos.has(`${r.id}:${m.id}`) ? raw(" checked") : ""}><span>${m.titulo}</span></label>`)}</details>` : ""}
  </div>`;
  tela.innerHTML = H`
    ${t}
    <p>${tr.resumo}</p>
    <p class="nota">${tr.principio}</p>
    ${tr.etapas.map((e, i) => H`<section class="card cant-etapa">
      <div class="cant-etapa-topo"><span class="cant-placa">${romano(e.numero)}</span><div><h2>${e.titulo}</h2><p class="nota">${pr.etapas[i].feitos} de ${pr.etapas[i].total} marcos</p></div></div>
      ${barra(pr.etapas[i].feitos, pr.etapas[i].total)}
      <p>${e.objetivo}</p>
      <p class="cant-caixa cant-caixa-ouro">${e.como}</p>
      ${e.recursos.map(recurso)}
    </section>`)}
    <h2>Apoio</h2>
    <p class="nota">Para praticar em paralelo e para consultar sempre que precisar.</p>
    ${(tr.apoio || []).map(recurso)}
    <p class="nota">A ordem e as referências vêm do roteiro da Letícia; os links foram conferidos em ${dataCurta(tr.consultado)}. Os livros pagos ficam de fora do app: aqui estão só o título, a edição e o link.</p>
    <a class="botao" href="#vitor/estudar">Estudar com o ${x.cantinho.gato.nome}</a>
    <p class="nota" role="status" data-aviso></p>`.s;
  entrar(tela, entrando);
  ligarMarcos(tela, x, () => {
    for (const d of tela.querySelectorAll(".cant-recurso details")) {
      const cs = [...d.querySelectorAll("[data-marco]")];
      d.querySelector("summary").textContent = `Marcos · ${cs.filter(c => c.checked).length} de ${cs.length}`;
    }
    const p2 = progresso(x.trilha, x.feitos);
    tela.querySelectorAll(".cant-etapa").forEach((s, i) => {
      s.querySelector(".cant-etapa-topo .nota").textContent = `${p2.etapas[i].feitos} de ${p2.etapas[i].total} marcos`;
      s.querySelector(".barra > span").style.width = `${pct(p2.etapas[i].feitos, p2.etapas[i].total)}%`;
    });
  });
}

// #vitor/estudar: o cronômetro do cantinho. O tempo sai dos horários gravados, como no cronômetro do app
let tique = null;
async function montarEstudar(tela, entrando) {
  const x = await esperar(tela, topo("Estudar", "#vitor", "Voltar para a biblioteca"), carregar(), "Não consegui abrir o cronômetro do cantinho");
  if (!x) return;
  const t = topo(`Estudar com o ${x.cantinho.gato.nome}`, "#vitor", "Voltar para a biblioteca");
  const casca = corpo => H`${t}<section class="cant-cena cant-cena-mini" aria-label="O Nego Nei na mesa">${raw(svgCena({ prateleiras: estante(x.trilha, x.feitos, x.sessoes), gato: x.cantinho.gato.nome, tocando: vitrola?.musica && vitrola.musica !== "silencio", id: "vc-mini", recorte: [36, 92, 108, 84] }))}</section>${corpo}<dialog class="cant-folha" data-folha aria-labelledby="cant-folha-titulo"></dialog>`;
  const musica = H`<button type="button" class="botao-2" data-abrir-musica data-rotulo-musica>${rotuloMusica(vitrola)}</button>`;
  const ligarMusica = () => { const b = tela.querySelector("[data-abrir-musica]"); if (b) b.onclick = () => { const f = tela.querySelector("[data-folha]"); folhaMusica(f); f.showModal(); f.addEventListener("close", () => b.focus(), { once: true }); }; };
  const nomeRecurso = id => recursoPorId(x.trilha, id)?.titulo || id;

  const comecarTela = (aviso = "") => {
    const pr = progresso(x.trilha, x.feitos), ultimo = x.sessoes[0]?.recurso, padrao = pr.proximo?.recurso || ultimo || recursos(x.trilha)[0].id;
    const grupos = [...x.trilha.etapas.map(e => ({ rotulo: `Etapa ${romano(e.numero)} · ${e.titulo}`, rs: e.recursos })), { rotulo: "Apoio", rs: x.trilha.apoio || [] }];
    tela.innerHTML = H`${casca(H`
      <p class="nota" role="status">${aviso}</p>
      <form novalidate>
        <label class="campo">O que vai estudar<select name="recurso">${grupos.map(g => H`<optgroup label="${g.rotulo}">${g.rs.map(r => H`<option value="${r.id}"${r.id === padrao ? raw(" selected") : ""}>${r.titulo}</option>`)}</optgroup>`)}</select></label>
        <label class="campo">Conteúdo desta sessão<input name="conteudo" list="cant-sugestoes" autocomplete="off" maxlength="120" value="${pr.proximo && pr.proximo.recurso === padrao ? pr.proximo.titulo : ""}" placeholder="Ex.: Parte 3, cap. 5, lista ligada"></label>
        <datalist id="cant-sugestoes"></datalist>
        <p class="nota" role="alert" data-erro></p>
        <button class="botao">Começar</button>
      </form>
      ${musica}`)}`.s;
    const form = tela.querySelector("form"), lista = tela.querySelector("#cant-sugestoes");
    const sugerir = () => { const r = recursoPorId(x.trilha, form.recurso.value); lista.innerHTML = H`${(r?.marcos || []).filter(m => !x.feitos.has(`${r.id}:${m.id}`)).map(m => H`<option value="${m.titulo}"></option>`)}`.s; };
    form.recurso.onchange = () => { sugerir(); const r = recursoPorId(x.trilha, form.recurso.value); form.conteudo.value = (r?.marcos || []).find(m => !x.feitos.has(`${r.id}:${m.id}`))?.titulo || ""; };
    sugerir();
    form.onsubmit = e => {
      e.preventDefault();
      const r = comecar({ cantinho: x.cantinho.id, disciplina: x.trilha.codigo, trilha: x.trilha, recurso: form.recurso.value, conteudo: form.conteudo.value });
      if (r.erro) { tela.querySelector("[data-erro]").textContent = r.erro; return; }
      try { gravarAtiva(r.ativa); } catch (err) { tela.querySelector("[data-erro]").textContent = `Este navegador não deixou guardar a sessão (${err?.message || "erro"}).`; return; }
      rodando(r.ativa);
    };
    ligarMusica();
  };

  const rodando = a => {
    const atualizar = () => {
      const r = tela.querySelector("[data-relogio]");
      if (!r) { clearInterval(tique); return; }
      r.textContent = relogio(segAtivos(a, agora()));
    };
    const desenhar = () => {
      const p = emPausa(a);
      tela.innerHTML = H`${casca(H`
        <p class="cant-sessao"><span class="pilula-area">${nomeRecurso(a.recurso)}</span></p>
        <p style="text-align: center">${a.conteudo}</p>
        <p class="relogio cant-relogio" role="timer" data-relogio></p>
        <p class="nota" style="text-align: center">${p ? `Pausada desde ${hora(a.pausas.at(-1).i)}` : `Rodando desde ${hora(a.inicio)}`}</p>
        <button type="button" class="botao" data-acao="${p ? "retomar" : "pausar"}">${p ? "Retomar" : "Pausar"}</button>
        <div class="acoes"><button type="button" class="botao-2" data-acao="encerrar">Encerrar</button>${musica}</div>
        <p class="nota" role="alert" data-erro></p>
        <details><summary class="botao-2">Descartar sessão</summary><div class="caixa"><p>O tempo desta sessão não vai para a estante.</p><button type="button" class="botao-2" data-acao="descartar">Descartar</button></div></details>`)}`.s;
      for (const b of tela.querySelectorAll("[data-acao]")) b.onclick = () => agir(b.dataset.acao);
      ligarMusica();
      atualizar();
    };
    const agir = k => {
      if (k === "descartar") { limparAtiva(); comecarTela("Sessão descartada."); return; }
      const tt = agora(), prox = k === "pausar" ? pausar(a, tt) : k === "retomar" ? retomar(a, tt) : { ...a, fim: tt };
      try { gravarAtiva(prox); } catch (e) { tela.querySelector("[data-erro]").textContent = falhou(e); return; }
      a = prox;
      if (a.fim) encerrada(a); else desenhar();
    };
    desenhar();
    clearInterval(tique);
    tique = setInterval(atualizar, 1000);
  };

  const encerrada = a => {
    const rec = encerrar(a, a.fim), teto = Math.max(1, Math.ceil(rec.medidoSeg / 60)), r = recursoPorId(x.trilha, rec.recurso);
    const abertos = (r?.marcos || []).filter(m => !x.feitos.has(`${r.id}:${m.id}`));
    tela.innerHTML = H`${casca(H`
      <div class="card"><p><strong>${dur(rec.medidoSeg)}</strong> de ${nomeRecurso(rec.recurso)}, das ${hora(rec.inicio)} às ${hora(rec.fim)}.</p><p class="nota">${rec.conteudo}</p></div>
      <form novalidate>
        <label class="campo">Duração, em minutos<input name="minutos" type="number" inputmode="numeric" min="1" max="${teto}" value="${Math.floor(rec.medidoSeg / 60) || 1}"></label>
        <p class="nota">Diminua se o cronômetro ficou ligado sem você estudar.</p>
        ${abertos.length ? H`<fieldset class="cant-sons"><legend class="cant-secao">Terminou algum marco nesta sessão?</legend>${abertos.slice(0, 6).map(m => H`<label class="cant-marco"><input type="checkbox" name="marco" value="${m.id}"><span>${m.titulo}</span></label>`)}</fieldset>` : ""}
        <label class="campo">Observação (opcional)<textarea name="obs" rows="3" maxlength="500" placeholder="Dúvida que ficou, onde parou…"></textarea></label>
        <p class="nota" role="alert" data-erro></p>
        <button class="botao">Guardar na estante</button>
      </form>
      <button type="button" class="botao-2" data-voltar-cronometro>Voltar ao cronômetro</button>`)}`.s;
    const form = tela.querySelector("form"), erro = tela.querySelector("[data-erro]");
    form.onsubmit = async e => {
      e.preventDefault();
      const g = guardar(rec, { minutos: form.minutos.value, obs: form.obs.value });
      if (g.erro) { erro.textContent = g.erro; return; }
      const novos = [...form.querySelectorAll("input[name=marco]:checked")].map(c => c.value);
      try {
        await gravar(LOJA, g.registro);
        for (const m of novos) { await gravar(LOJA, marco(x.cantinho.id, x.trilha.codigo, rec.recurso, m)); x.feitos.add(`${rec.recurso}:${m}`); }
      } catch (err) { erro.textContent = `${falhou(err)} A sessão continua guardada neste aparelho.`; return; }
      limparAtiva();
      x.sessoes.unshift(g.registro);
      guardada(g.registro, novos.map(m => r.marcos.find(y => y.id === m).titulo));
    };
    tela.querySelector("[data-voltar-cronometro]").onclick = () => {
      const { fim, ...continua } = a;  // o tempo entre Encerrar e Voltar conta: a sessão nunca parou
      try { gravarAtiva(continua); } catch (err) { erro.textContent = falhou(err); return; }
      rodando(continua);
    };
  };

  const guardada = (s, livros) => {
    tela.innerHTML = H`${casca(H`
      <section class="card cant-agora" role="status">
        <h2 tabindex="-1">Um volume novo na prateleira ${romano(s.etapa || 1)}</h2>
        <p><strong>${dur(s.duracaoSeg)}</strong> de ${nomeRecurso(s.recurso)}. No total, ${horas(totalSeg(x.sessoes))} no cantinho.</p>
        ${livros.length ? H`<p>${livros.length === 1 ? "E um livro novo na estante:" : `E ${livros.length} livros novos na estante:`} ${livros.join("; ")}.</p>` : ""}
        <p class="nota">${x.cantinho.gato.nome} continua dormindo, mas uma orelha virou para o seu lado.</p>
      </section>
      <div class="acoes"><a class="botao" href="#vitor">Voltar à biblioteca</a><button type="button" class="botao-2" data-nova>Nova sessão</button></div>`)}`.s;
    tela.querySelector("[data-nova]").onclick = () => comecarTela();
    tela.querySelector("h2").focus();
  };

  const a = lerAtiva();
  if (!a) comecarTela(); else if (a.fim) encerrada(a); else rodando(a);
  entrar(tela, entrando);
}
