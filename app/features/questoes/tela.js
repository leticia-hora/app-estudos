/* tela.js — o bloco Teste-se no fim da unidade (3.3, docs/DESIGN.md §5): a pergunta antes da resposta, a confiança
   antes do resultado, o retorno com a resolução e a tentativa gravada na loja "tentativas".
   A discursiva (N4, como na prova) vai em duas fases: resolver no papel e marcar a confiança; depois, ver a
   resolução-modelo e marcar os critérios que a resolução cumpriu (autoavaliação). */
import { H, raw } from "../../core/util.js";
import { gravar } from "../../core/dados.js";
import { desenharFormulas } from "../../core/formulas.js";
import { markdown, linha, pastaPacote } from "../leitor/pacote.js";
import { desenharFiguras } from "../leitor/figuras.js";
import { ehDoBloco, blocoDa, nomeDaUnidade } from "../blocos/blocos.js";
import { CONFIANCA, NIVEIS, verificada, lerNumero, corrigir, respostaCerta, tentativa } from "./teste.js";
import { PEDIDOS, montarPrompt } from "./prompt.js";

// as questões da unidade, ou [] se ela não tem; as questões só de um bloco (3.9) vêm de blocos/<id>.json
export async function carregarQuestoes(pasta, unidade) {
  const r = await fetch(ehDoBloco(unidade) ? `${pasta}blocos/${blocoDa(unidade)}.json` : `${pasta}questoes/${unidade}.json`);
  return r.ok ? r.json() : [];
}

// a figura da questão (D43), antes do enunciado; o SVG entra depois, com desenharFiguras
export const figuraDaQuestao = q => q.figura && H`<figure class="figura questao-figura" role="img" aria-label="${q.figura.descricao}" data-fig="${q.figura.arquivo}"></figure>`;

// "Levar ao Claude" (3.7, D20): os pedidos, cada um copia um texto pronto para colar numa conversa com o Claude
export const levar = H`<details class="levar"><summary class="botao-2">Levar ao Claude</summary>
  <p class="nota">Copia a questão, a sua resposta e um pedido, para colar numa conversa com o Claude.</p>
  <div class="acoes">${Object.entries(PEDIDOS).map(([k, v]) => H`<button type="button" class="botao-2" data-pedido="${k}">${v}</button>`)}</div>
  <p class="nota" role="status" data-copiado></p>
  <textarea class="levar-texto" readonly hidden aria-label="Texto para colar no Claude"></textarea>
</details>`;

// `texto(pedido)` monta o prompt na hora do toque, sem await antes de copiar: o Safari só copia dentro do toque
export function ligarLevar(caixa, texto) {
  const aviso = caixa.querySelector("[data-copiado]"), campo = caixa.querySelector(".levar-texto");
  for (const b of caixa.querySelectorAll("[data-pedido]")) b.onclick = () => {
    const t = texto(b.dataset.pedido);
    const falhou = () => {
      campo.value = t; campo.hidden = false; campo.focus(); campo.select();
      aviso.textContent = "Não consegui copiar sozinho. O texto está abaixo, já selecionado: toque e segure para copiar.";
    };
    aviso.textContent = ""; campo.hidden = true;
    if (!navigator.clipboard?.writeText) return falhou();
    navigator.clipboard.writeText(t).then(() => { aviso.textContent = `Copiado: "${PEDIDOS[b.dataset.pedido]}". Cole numa conversa com o Claude.`; }, falhou);
  };
}

const confianca = id => H`<fieldset class="escolha"><legend>Quão seguro você está?</legend><div class="escolha-opcoes">${CONFIANCA.map((c, i) => H`<label><input type="radio" name="${id}-conf" value="${i + 1}"><span>${c}</span></label>`)}</div></fieldset>`;

// `k` identifica a questão na página (pacote e id), porque a aba Revisões junta questões de pacotes diferentes
const questao = ({ q, pacote, cabeca }, k) => H`
  <form class="card questao" data-q="${q.id}" data-pacote="${pacote}" novalidate>
    <p class="questao-meta"><span>${cabeca} · ${q.nivel}, ${NIVEIS[q.nivel]}</span>${verificada(q) && H`<span class="selo" title="Resposta conferida no SymPy">verificada</span>`}</p>
    ${figuraDaQuestao(q)}
    <div class="questao-enunciado" id="${k}-enun">${raw(markdown(q.enunciado))}</div>
    <fieldset class="questao-resposta" aria-labelledby="${k}-enun">
      ${q.tipo === "escolha"
        ? q.alternativas.map((a, i) => H`<label class="alternativa"><input type="radio" name="${k}" value="${i}"><span>${raw(linha(a))}</span></label>`)
        : q.tipo === "discursiva" ? H`<p class="nota">Resolva no papel, como na prova: as hipóteses, a equação de partida e as contas.</p>`
        : H`<label class="campo">Sua resposta, em ${q.resposta.unidade}<input name="${k}" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`}
      ${confianca(k)}
      <button type="submit" class="botao-2">${q.tipo === "discursiva" ? "Ver a resolução" : "Conferir"}</button>
    </fieldset>
    ${q.tipo === "discursiva" && H`<div class="questao-modelo" hidden>
      <div class="questao-enunciado"><p><strong>Resolução-modelo</strong></p>${raw(markdown(q.resolucao))}</div>
      <fieldset class="questao-resposta"><legend>O que a sua resolução tem?</legend>
        ${q.criterios.map((c, i) => H`<label class="alternativa"><input type="checkbox" name="${k}-crit" value="${i}"><span>${raw(linha(c))}</span></label>`)}
        <button type="submit" class="botao-2">Registrar</button>
      </fieldset>
    </div>`}
    <div class="retorno" role="status"></div>
    ${levar}
  </form>`;

// desenha o Teste-se em `raiz`; não faz nada se a unidade não tem questões
export async function testeSe(raiz, { pacote, unidade, pasta }) {
  const qs = await carregarQuestoes(pasta, unidade);
  if (!qs.length) return;
  raiz.innerHTML = H`<h2>Teste-se</h2><p class="nota">Responda antes de ver a resolução. Errar aqui faz parte: é assim que a memória se firma.</p><div class="questoes" data-questoes></div>`.s;
  await montarQuestoes(raiz.querySelector("[data-questoes]"), qs.map((q, i) => ({ q, pacote, unidade, cabeca: `Questão ${i + 1} de ${qs.length}` })), { origem: "teste" });
}

// desenha as questões `itens` ({ q, pacote, unidade, cabeca }) em `raiz`, com a correção e a tentativa gravada.
// `aoGravar(item, retorno)` roda depois de gravar, para a tela acrescentar algo ao retorno (a próxima revisão)
export async function montarQuestoes(raiz, itens, { origem, aoGravar } = {}) {
  // os nomes da disciplina e da unidade para o "Levar ao Claude", carregados antes (o pacote já está no cache)
  const pacotes = new Map(await Promise.all([...new Set(itens.map(it => it.pacote))].map(async p =>
    [p, await fetch(pastaPacote(p) + "pacote.json").then(r => r.ok ? r.json() : null).catch(() => null)])));
  raiz.innerHTML = H`${itens.map(it => questao(it, `${it.pacote}-${it.q.id}`))}`.s;
  for (const [n, form] of [...raiz.querySelectorAll(".questao")].entries()) {
    const it = itens[n], { q, pacote, unidade } = it, k = `${pacote}-${q.id}`, retorno = form.querySelector(".retorno");
    let inicio = 0, fim = 0, conf = 0;  // o tempo conta do primeiro toque na questão até "Conferir" (ou "Ver a resolução")
    let dada = null;  // a resposta conferida, para o "Levar ao Claude"
    const pac = pacotes.get(pacote);
    ligarLevar(form.querySelector(".levar"), pedido => montarPrompt({ disciplina: pac?.titulo ? `${pacote} · ${pac.titulo}` : pacote,
      unidade: nomeDaUnidade(pac, unidade), q, resposta: dada, conferida: dada !== null, pedido }));
    form.addEventListener("focusin", () => { inicio ||= Date.now(); });
    form.onsubmit = async ev => {
      ev.preventDefault();
      const f = new FormData(form);
      conf = Number(f.get(`${k}-conf`)) || conf;  // na segunda fase da discursiva o campo já está desativado e fica fora do FormData
      if (q.tipo === "discursiva" && !fim) {  // primeira fase: abre a resolução-modelo e os critérios
        if (!conf) { retorno.innerHTML = H`<p>Marque quão seguro você está e veja a resolução.</p>`.s; return; }
        fim = Date.now();
        retorno.innerHTML = "";
        form.querySelector(".questao-resposta").disabled = true;
        form.querySelector("[type=submit]").hidden = true;
        const modelo = form.querySelector(".questao-modelo");
        modelo.hidden = false;
        await desenharFormulas(modelo);
        modelo.querySelector("input").focus();
        return;
      }
      const resposta = q.tipo === "escolha" ? (f.has(k) ? Number(f.get(k)) : NaN)
        : q.tipo === "discursiva" ? f.getAll(`${k}-crit`).map(Number) : lerNumero(f.get(k) ?? "");
      if (Number.isNaN(resposta) || !conf) {
        retorno.innerHTML = H`<p>${Number.isNaN(resposta) ? (q.tipo === "escolha" ? "Escolha uma alternativa" : "Escreva um número, como 12,5") : "Marque quão seguro você está"} e confira de novo.</p>`.s;
        return;
      }
      fim ||= Date.now();
      dada = resposta;
      const certo = corrigir(q, resposta), disc = q.tipo === "discursiva";
      for (const fs of form.querySelectorAll(".questao-resposta")) fs.disabled = true;
      for (const b of form.querySelectorAll("[type=submit]")) b.hidden = true;
      if (q.tipo === "escolha") form.querySelectorAll(".alternativa")[q.resposta].classList.add("certa");
      const faltou = disc ? q.criterios.filter((c, i) => !resposta.includes(i)) : [];
      retorno.dataset.res = certo ? "certo" : "ainda";
      retorno.innerHTML = H`
        <p class="retorno-titulo">${certo ? (disc ? "Completa!" : "Certo!") : "Ainda não."}</p>
        ${!certo && !disc && H`<p><strong>Resposta certa:</strong> ${raw(linha(respostaCerta(q)))}</p>`}
        ${!disc && raw(markdown(q.resolucao))}
        ${faltou.length > 0 && H`<p><strong>Faltou:</strong></p><ul>${faltou.map(c => H`<li>${raw(linha(c))}</li>`)}</ul>`}
        ${!certo && H`<p>${disc ? "Refaça a resolução com o que faltou, sem olhar o modelo." : "Refaça a conta seguindo a resolução e, se precisar, releia o trecho da unidade."}</p>`}
        <p class="nota" data-salvo></p>`.s;
      retorno.tabIndex = -1;
      retorno.focus();  // o botão some; o foco vai para o retorno, e não para o topo da página
      try {
        await gravar("tentativas", tentativa({ pacote, unidade, q, resposta, confianca: conf, inicio: inicio || fim, fim, origem }));
        await aoGravar?.(it, retorno).catch(() => {});
      } catch (e) { retorno.querySelector("[data-salvo]").textContent = `Esta tentativa não foi salva (${e?.message || "erro"}).`; }
      await desenharFormulas(retorno);
    };
  }
  await Promise.all([desenharFormulas(raiz), ...[...raiz.querySelectorAll(".questao")].map((f, n) => desenharFiguras(f, pastaPacote(itens[n].pacote)))]);
}
