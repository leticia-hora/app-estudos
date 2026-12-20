/* tela.js — o cronômetro (#cronometro), registrar e editar sessões (#sessao/nova, #sessao/<id>) e a faixa da sessão em andamento */
import { H, raw, ic, relogio, dur, hora, diaKey, pad, plural, agora, esperar } from "../../core/util.js";
import { listar, ler, gravar, apagar } from "../../core/dados.js";
import { segAtivos, emPausa, metaDoDia, total } from "../../core/calc.js";
import { escolhaFoco } from "../../ui/componentes.js";
import { carregar, carregarTrilhas, juntar } from "../disciplinas/catalogo.js";
import { escolhidas } from "../disciplinas/minhas.js";
import { nova, pausar, retomar, fechar, concluir, registroManual } from "./sessao.js";
import { lerAtiva, gravarAtiva, limparAtiva } from "./ativa.js";
import { resumo, linhas } from "./resumo.js";
import { linhaArvore, medidasDe } from "../arvore/tela.js";

// disciplinas (catálogo e registros), trilhas, sessões e metas; Progresso usa também
export async function dadosDoEstudo() {
  const [cat, tr, regs, sessoes, config] = await Promise.all([carregar(), carregarTrilhas(), listar("disciplinas"), listar("sessoes"), ler("config", "config")]);
  const lista = juntar(cat.disciplinas, regs);
  return { lista, trilhas: tr.trilhas, minhas: escolhidas(tr.trilhas, config), sessoes, metas: config?.metas || [], nomes: new Map([...lista, ...tr.trilhas].map(d => [d.codigo, d.nome])) };
}

// seletor: as matriculadas, as trilhas e as outras disciplinas; sem escolha, a da última sessão ou a primeira matriculada
function seletor(x, sel) {
  sel ||= [...x.sessoes].sort((p, q) => q.inicio - p.inicio)[0]?.disciplina || x.lista.find(d => d.matriculada)?.codigo;
  const op = d => H`<option value="${d.codigo}"${d.codigo === sel ? raw(" selected") : ""}>${d.area ? d.nome : `${d.codigo} · ${d.nome}`}</option>`;
  const mats = x.lista.filter(d => d.matriculada), outras = x.lista.filter(d => !d.matriculada);
  const trilhas = x.trilhas.filter(t => x.minhas.includes(t) || t.codigo === sel);  // as de Minhas trilhas (5.7), mais a que já vem escolhida
  return H`<label class="campo">Disciplina ou trilha<select name="disciplina">${mats.length ? H`<optgroup label="Matriculadas">${mats.map(op)}</optgroup>` : ""}${trilhas.length ? H`<optgroup label="Trilhas">${trilhas.map(op)}</optgroup>` : ""}<optgroup label="Outras disciplinas">${outras.map(op)}</optgroup></select></label>`;
}
const nomeDe = (x, cod) => x.nomes.get(cod) || cod;
const falhou = e => `Não salvou (${e?.message || "erro"}).`;

// #cronometro/<CÓDIGO>/<conteúdo>: vindo da disciplina ou do "Continuar" de Hoje, já chega escolhido
export async function montarCronometro(tela, [codigo, conteudo] = []) {
  const x = await esperar(tela, H`<h1>Cronômetro</h1>`, dadosDoEstudo());
  if (!x) return;
  const a = lerAtiva();
  if (!a) comecar(tela, x, codigo?.toUpperCase(), "", conteudo);
  else if (a.fim) encerrada(tela, x, a);
  else rodando(tela, x, a);
}

function comecar(tela, x, codigo, aviso = "", conteudo = "") {
  const hoje = diaKey();
  tela.innerHTML = H`
    <h1>Cronômetro</h1>
    <p class="nota" role="status">${aviso}</p>
    <p>Hoje: ${dur(total(x.sessoes, hoje, hoje))} de estudo. A meta do dia é ${metaDoDia(x.metas, hoje)} min.</p>
    <form novalidate>
      ${seletor(x, codigo)}
      <label class="campo">Conteúdo desta sessão<input name="conteudo" list="cr-sugestoes" autocomplete="off" maxlength="120" placeholder="Ex.: lista 3, revisão da P1" value="${conteudo}"></label>
      <datalist id="cr-sugestoes"></datalist>
      <p class="nota" role="alert" data-erro></p>
      <button class="botao">Começar</button>
    </form>
    <p><a class="link" href="#sessao/nova">Registrar uma sessão que já aconteceu</a></p>`.s;
  const form = tela.querySelector("form"), sugestoes = tela.querySelector("#cr-sugestoes"), erro = tela.querySelector("[data-erro]");
  // os últimos conteúdos daquela disciplina, para não digitar de novo
  const sugerir = () => {
    const vistos = [...new Set(x.sessoes.filter(s => s.disciplina === form.disciplina.value && s.conteudo).sort((p, q) => q.inicio - p.inicio).map(s => s.conteudo))];
    sugestoes.innerHTML = H`${vistos.slice(0, 8).map(v => H`<option value="${v}"></option>`)}`.s;
  };
  form.disciplina.onchange = sugerir;
  sugerir();
  form.onsubmit = e => {
    e.preventDefault();
    const r = nova(form.disciplina.value, form.conteudo.value);
    if (r.erro) { erro.textContent = r.erro; return; }
    try { gravarAtiva(r.ativa); } catch (err) { erro.textContent = `Este navegador não deixou guardar a sessão (${err?.message || "erro"}).`; return; }
    rodando(tela, x, r.ativa);
  };
}

let tique = null;  // um relógio só: ele para sozinho quando a tela do cronômetro sai
function rodando(tela, x, a) {
  const hoje = diaKey(), meta = metaDoDia(x.metas, hoje), antes = total(x.sessoes, hoje, hoje);
  const atualizar = () => {
    const r = tela.querySelector("[data-relogio]");
    if (!r) { clearInterval(tique); return; }
    const s = segAtivos(a, agora());
    r.textContent = relogio(s);
    tela.querySelector("[data-hoje]").textContent = `Hoje, com esta sessão: ${dur(antes + (diaKey(a.inicio) === hoje ? s : 0))}. A meta do dia é ${meta} min.`;
  };
  const desenhar = () => {
    const p = emPausa(a);
    tela.innerHTML = H`
      <h1>Cronômetro</h1>
      <p>${nomeDe(x, a.disciplina)} · ${a.conteudo}</p>
      <p class="nota">${p ? `Pausada desde ${hora(a.pausas.at(-1).i)}` : `Rodando desde ${hora(a.inicio)}`}</p>
      <p class="relogio" role="timer" data-relogio></p>
      <p class="nota" data-hoje></p>
      <button type="button" class="botao" data-acao="${p ? "retomar" : "pausar"}">${p ? "Retomar" : "Pausar"}</button>
      <button type="button" class="botao-2" data-acao="encerrar">Encerrar</button>
      <div class="acoes"><button type="button" class="botao-2" data-acao="mais">+1 interrupção (${a.interrupcoes || 0})</button><button type="button" class="botao-2" data-acao="menos" aria-label="Desfazer uma interrupção"${a.interrupcoes ? "" : raw(" disabled")}>−1</button></div>
      <p class="nota" role="alert" data-erro></p>
      <details><summary class="botao-2">Descartar sessão</summary><div class="caixa"><p>O tempo desta sessão não vai para o histórico.</p><button type="button" class="botao-2" data-acao="descartar">Descartar</button></div></details>`.s;
    for (const b of tela.querySelectorAll("[data-acao]")) b.onclick = () => agir(b.dataset.acao);
    atualizar();
  };
  const agir = k => {
    if (k === "descartar") { limparAtiva(); comecar(tela, x, null, "Sessão descartada."); return; }
    const t = agora();
    const proxima = k === "pausar" ? pausar(a, t) : k === "retomar" ? retomar(a, t) : k === "encerrar" ? { ...a, fim: t }
      : { ...a, interrupcoes: Math.max(0, (a.interrupcoes || 0) + (k === "mais" ? 1 : -1)) };
    try { gravarAtiva(proxima); } catch (e) { tela.querySelector("[data-erro]").textContent = falhou(e); return; }
    a = proxima;
    if (a.fim) encerrada(tela, x, a); else desenhar();
  };
  desenhar();
  clearInterval(tique);
  tique = setInterval(atualizar, 1000);
}

function encerrada(tela, x, a) {
  const rec = fechar(a, a.fim), medido = Math.floor(rec.medidoSeg / 60), teto = Math.max(1, Math.ceil(rec.medidoSeg / 60));
  tela.innerHTML = H`
    <h1>Encerrar sessão</h1>
    <p>${nomeDe(x, rec.disciplina)} · ${rec.conteudo}</p>
    <div class="card">
      <p>Duração medida: <strong>${dur(rec.medidoSeg)}</strong>, das ${hora(rec.inicio)} às ${hora(rec.fim)}.</p>
      <p>${plural(rec.pausas.length, "pausa", "pausas")}${rec.pausaSeg >= 60 ? ` (${dur(rec.pausaSeg)} parada)` : ""} e ${plural(rec.interrupcoes, "interrupção", "interrupções")}.</p>
    </div>
    <form novalidate>
      ${escolhaFoco()}
      <label class="campo">Duração, em minutos<input name="minutos" type="number" inputmode="numeric" min="1" max="${teto}" value="${medido || 1}"></label>
      <p class="nota">Diminua se o cronômetro ficou ligado sem você estudar.</p>
      <label class="campo">Observação (opcional)<textarea name="obs" rows="3" maxlength="500" placeholder="Dúvida que ficou, onde parou…"></textarea></label>
      <p class="nota" role="alert" data-erro></p>
      <button class="botao">Salvar sessão</button>
    </form>
    <button type="button" class="botao-2" data-voltar>Voltar ao cronômetro</button>`.s;
  const form = tela.querySelector("form"), erro = tela.querySelector("[data-erro]");
  form.onsubmit = async e => {
    e.preventDefault();
    const r = concluir(rec, Object.fromEntries(new FormData(form)));
    if (r.erro) { erro.textContent = r.erro; return; }
    try { await gravar("sessoes", r.registro); }
    catch (err) { erro.textContent = `${falhou(err)} A sessão continua guardada neste aparelho; toque em Salvar de novo.`; return; }
    limparAtiva();
    x.sessoes.push(r.registro);
    await salva(tela, x, r.registro);
  };
  tela.querySelector("[data-voltar]").onclick = () => {
    const { fim, ...continua } = a;  // o tempo entre Encerrar e Voltar conta: a sessão nunca parou
    try { gravarAtiva(continua); } catch (err) { erro.textContent = falhou(err); return; }
    rodando(tela, x, continua);
  };
}

// o resumo de fim de sessão (3.6): até três linhas, a linha da árvore quando ela cresceu (3.8) e a próxima ação
async function salva(tela, x, s) {
  const hoje = diaKey();
  const [leituras, tentativas] = await Promise.all([listar("leitura"), listar("tentativas")]).catch(() => [[], []]);
  const r = resumo(s, { leituras, tentativas, sessoes: x.sessoes, metas: x.metas }, hoje);
  tela.innerHTML = H`
    <h1 tabindex="-1">Sessão salva</h1>
    <section class="card resumo" role="status">${linhas(r, nomeDe(x, s.disciplina), hoje).map(l => H`<p>${l}</p>`)}</section>
    ${linhaArvore(medidasDe(x, tentativas, hoje))}
    <div class="acoes">
      ${r.revisoes?.hoje ? H`<a class="botao" href="#revisoes">Ver as Revisões</a>` : H`<a class="botao" href="#hoje">Ir para Hoje</a>`}
      <button type="button" class="botao-2" data-nova>Nova sessão</button>
    </div>`.s;
  tela.querySelector("[data-nova]").onclick = () => comecar(tela, x);
  tela.querySelector("h1").focus();
}

// registrar à mão (#sessao/nova) ou editar (#sessao/<id>), no mesmo formulário
export async function montarSessao(tela, [id = "nova"] = []) {
  const voltar = H`<a class="botao-icone" href="#progresso" aria-label="Voltar para Progresso">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, voltar, dadosDoEstudo());
  if (!x) return;
  const base = id === "nova" ? null : x.sessoes.find(s => s.id === id);
  if (id !== "nova" && !base) { tela.innerHTML = H`${voltar}<h1>Sessão não encontrada</h1><p>Ela pode ter sido apagada.</p>`.s; return; }
  const ini = new Date(base ? base.inicio : agora() - 3600e3);
  tela.innerHTML = H`
    ${voltar}
    <h1>${base ? "Editar sessão" : "Registrar sessão"}</h1>
    ${base?.medidoSeg != null && H`<p class="nota">Medido pelo cronômetro: ${dur(base.medidoSeg)}${base.pausaSeg >= 60 ? `, com ${dur(base.pausaSeg)} de pausa` : ""}.</p>`}
    <form novalidate>
      ${seletor(x, base?.disciplina)}
      <label class="campo">Conteúdo<input name="conteudo" autocomplete="off" maxlength="120" value="${base?.conteudo || ""}"></label>
      <label class="campo">Dia<input name="dia" type="date" max="${diaKey()}" value="${diaKey(ini.getTime())}"></label>
      <label class="campo">Hora de início<input name="hora" type="time" value="${pad(ini.getHours())}:${pad(ini.getMinutes())}"></label>
      <label class="campo">Duração, em minutos<input name="minutos" type="number" inputmode="numeric" min="1" max="600" value="${base ? Math.round(base.duracaoSeg / 60) : 30}"></label>
      <label class="campo">Interrupções<input name="interrupcoes" type="number" inputmode="numeric" min="0" max="99" value="${base?.interrupcoes || 0}"></label>
      ${escolhaFoco(base?.foco)}
      <label class="campo">Observação (opcional)<textarea name="obs" rows="3" maxlength="500">${base?.obs || ""}</textarea></label>
      <p class="nota" role="alert" data-erro></p>
      <button class="botao">Salvar</button>
    </form>
    ${base && H`<details><summary class="botao-2">Apagar sessão</summary><div class="caixa"><p>A sessão sai do histórico e da constância.</p><button type="button" class="botao-2" data-apagar>Apagar</button></div></details>`}`.s;
  const form = tela.querySelector("form"), erro = tela.querySelector("[data-erro]");
  form.onsubmit = async e => {
    e.preventDefault();
    const r = registroManual(Object.fromEntries(new FormData(form)), base);
    if (r.erro) { erro.textContent = r.erro; return; }
    try { await gravar("sessoes", r.registro); location.hash = "#progresso"; }
    catch (err) { erro.textContent = `${falhou(err)} Tente de novo.`; }
  };
  const botaoApagar = tela.querySelector("[data-apagar]");
  if (botaoApagar) botaoApagar.onclick = async () => {
    try { await apagar("sessoes", base.id); location.hash = "#progresso"; }
    catch (err) { erro.textContent = `${falhou(err)} Tente de novo.`; }
  };
}

// faixa no topo das outras telas enquanto houver sessão em andamento (ou encerrada e ainda não salva)
export function vigiarFaixa(el) {
  const atualizar = () => {
    const a = lerAtiva(), aqui = location.hash.startsWith("#cronometro");
    el.hidden = !a || aqui;
    if (a && !aqui) el.textContent = a.fim ? `Sessão encerrada às ${hora(a.fim)} e ainda não salva · Abrir`
      : `Sessão ${emPausa(a) ? "pausada" : "em andamento"} desde ${hora(a.inicio)} · Abrir o cronômetro`;
  };
  addEventListener("hashchange", atualizar);
  atualizar();
}
