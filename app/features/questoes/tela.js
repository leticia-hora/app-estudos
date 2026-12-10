/* tela.js — o bloco Teste-se no fim da unidade (3.3, docs/DESIGN.md §5): a pergunta antes da resposta, a confiança
   antes do resultado, o retorno com a resolução e a tentativa gravada na loja "tentativas". */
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
        : H`<label class="campo">Sua resposta, em ${q.resposta.unidade}<input name="${q.id}" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`}
      ${confianca(q.id)}
      <button type="submit" class="botao-2">Conferir</button>
    </fieldset>
    <div class="retorno" role="status"></div>
  </form>`;

// desenha o Teste-se em `raiz`; não faz nada se a unidade não tem questões
export async function testeSe(raiz, { pacote, unidade, pasta }) {
  const qs = await carregarQuestoes(pasta, unidade);
  if (!qs.length) return;
  raiz.innerHTML = H`<h2>Teste-se</h2><p class="nota">Responda antes de ver a resolução. Errar aqui faz parte: é assim que a memória se firma.</p>${qs.map((q, i) => questao(q, i + 1, qs.length))}`.s;
  for (const form of raiz.querySelectorAll(".questao")) {
    const q = qs.find(x => x.id === form.dataset.q), retorno = form.querySelector(".retorno");
    let inicio = 0;  // o tempo conta do primeiro toque na questão
    form.addEventListener("focusin", () => { inicio ||= Date.now(); });
    form.onsubmit = async ev => {
      ev.preventDefault();
      const fim = Date.now(), f = new FormData(form);
      const resposta = q.tipo === "escolha" ? (f.has(q.id) ? Number(f.get(q.id)) : NaN) : lerNumero(f.get(q.id) ?? "");
      const conf = Number(f.get(`${q.id}-conf`));
      if (Number.isNaN(resposta) || !conf) {
        retorno.innerHTML = H`<p>${Number.isNaN(resposta) ? (q.tipo === "escolha" ? "Escolha uma alternativa" : "Escreva um número, como 12,5") : "Marque quão seguro você está"} e confira de novo.</p>`.s;
        return;
      }
      const certo = corrigir(q, resposta);
      form.querySelector(".questao-resposta").disabled = true;
      form.querySelector("[type=submit]").hidden = true;
      if (q.tipo === "escolha") form.querySelectorAll(".alternativa")[q.resposta].classList.add("certa");
      retorno.dataset.res = certo ? "certo" : "ainda";
      retorno.innerHTML = H`
        <p class="retorno-titulo">${certo ? "Certo!" : "Ainda não."}</p>
        ${!certo && H`<p><strong>Resposta certa:</strong> ${raw(linha(respostaCerta(q)))}</p>`}
        ${raw(markdown(q.resolucao))}
        ${!certo && H`<p>Refaça a conta seguindo a resolução e, se precisar, releia o trecho da unidade.</p>`}
        <p class="nota" data-salvo></p>`.s;
      retorno.tabIndex = -1;
      retorno.focus();  // o botão "Conferir" some; o foco vai para o retorno, e não para o topo da página
      try {
        await gravar("tentativas", tentativa({ pacote, unidade, q, resposta, confianca: conf, inicio: inicio || fim, fim }));
      } catch (e) { retorno.querySelector("[data-salvo]").textContent = `Esta tentativa não foi salva (${e?.message || "erro"}).`; }
      await desenharFormulas(retorno);
    };
  }
  await desenharFormulas(raiz);
}
