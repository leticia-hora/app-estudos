/* tela.js — o bloco Teste-se no fim da unidade (3.3, docs/DESIGN.md §5): a pergunta antes da resposta, a confiança
   antes do resultado, o retorno com a resolução e a tentativa gravada na loja "tentativas".
   A discursiva (N4, como na prova) vai em duas fases: resolver no papel e marcar a confiança; depois, ver a
   resolução-modelo e marcar os critérios que a resolução cumpriu (autoavaliação). */
import { H, raw } from "../../core/util.js";
import { gravar } from "../../core/dados.js";
import { desenharFormulas } from "../../core/formulas.js";
import { markdown, linha } from "../leitor/pacote.js";
import { CONFIANCA, NIVEIS, verificada, lerNumero, corrigir, respostaCerta, tentativa } from "./teste.js";

// as questões da unidade, ou [] se ela não tem
export async function carregarQuestoes(pasta, unidade) {
  const r = await fetch(`${pasta}questoes/${unidade}.json`);
  return r.ok ? r.json() : [];
}

const confianca = id => H`<fieldset class="escolha"><legend>Quão seguro você está?</legend><div class="escolha-opcoes">${CONFIANCA.map((c, i) => H`<label><input type="radio" name="${id}-conf" value="${i + 1}"><span>${c}</span></label>`)}</div></fieldset>`;

const questao = (q, n, total) => H`
  <form class="card questao" data-q="${q.id}" novalidate>
    <p class="questao-meta"><span>Questão ${n} de ${total} · ${q.nivel}, ${NIVEIS[q.nivel]}</span>${verificada(q) && H`<span class="selo" title="Resposta conferida no SymPy">verificada</span>`}</p>
    <div class="questao-enunciado" id="${q.id}-enun">${raw(markdown(q.enunciado))}</div>
    <fieldset class="questao-resposta" aria-labelledby="${q.id}-enun">
      ${q.tipo === "escolha"
        ? q.alternativas.map((a, i) => H`<label class="alternativa"><input type="radio" name="${q.id}" value="${i}"><span>${raw(linha(a))}</span></label>`)
        : q.tipo === "discursiva" ? H`<p class="nota">Resolva no papel, como na prova: as hipóteses, a equação de partida e as contas.</p>`
        : H`<label class="campo">Sua resposta, em ${q.resposta.unidade}<input name="${q.id}" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`}
      ${confianca(q.id)}
      <button type="submit" class="botao-2">${q.tipo === "discursiva" ? "Ver a resolução" : "Conferir"}</button>
    </fieldset>
    ${q.tipo === "discursiva" && H`<div class="questao-modelo" hidden>
      <div class="questao-enunciado"><p><strong>Resolução-modelo</strong></p>${raw(markdown(q.resolucao))}</div>
      <fieldset class="questao-resposta"><legend>O que a sua resolução tem?</legend>
        ${q.criterios.map((c, i) => H`<label class="alternativa"><input type="checkbox" name="${q.id}-crit" value="${i}"><span>${raw(linha(c))}</span></label>`)}
        <button type="submit" class="botao-2">Registrar</button>
      </fieldset>
    </div>`}
    <div class="retorno" role="status"></div>
  </form>`;

// desenha o Teste-se em `raiz`; não faz nada se a unidade não tem questões
export async function testeSe(raiz, { pacote, unidade, pasta }) {
  const qs = await carregarQuestoes(pasta, unidade);
  if (!qs.length) return;
  raiz.innerHTML = H`<h2>Teste-se</h2><p class="nota">Responda antes de ver a resolução. Errar aqui faz parte: é assim que a memória se firma.</p>${qs.map((q, i) => questao(q, i + 1, qs.length))}`.s;
  for (const form of raiz.querySelectorAll(".questao")) {
    const q = qs.find(x => x.id === form.dataset.q), retorno = form.querySelector(".retorno");
    let inicio = 0, fim = 0, conf = 0;  // o tempo conta do primeiro toque na questão até "Conferir" (ou "Ver a resolução")
    form.addEventListener("focusin", () => { inicio ||= Date.now(); });
    form.onsubmit = async ev => {
      ev.preventDefault();
      const f = new FormData(form);
      conf = Number(f.get(`${q.id}-conf`)) || conf;  // na segunda fase da discursiva o campo já está desativado e fica fora do FormData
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
      const resposta = q.tipo === "escolha" ? (f.has(q.id) ? Number(f.get(q.id)) : NaN)
        : q.tipo === "discursiva" ? f.getAll(`${q.id}-crit`).map(Number) : lerNumero(f.get(q.id) ?? "");
      if (Number.isNaN(resposta) || !conf) {
        retorno.innerHTML = H`<p>${Number.isNaN(resposta) ? (q.tipo === "escolha" ? "Escolha uma alternativa" : "Escreva um número, como 12,5") : "Marque quão seguro você está"} e confira de novo.</p>`.s;
        return;
      }
      fim ||= Date.now();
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
        await gravar("tentativas", tentativa({ pacote, unidade, q, resposta, confianca: conf, inicio: inicio || fim, fim }));
      } catch (e) { retorno.querySelector("[data-salvo]").textContent = `Esta tentativa não foi salva (${e?.message || "erro"}).`; }
      await desenharFormulas(retorno);
    };
  }
  await desenharFormulas(raiz);
}
