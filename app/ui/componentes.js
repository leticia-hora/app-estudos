/* componentes.js — a marcação dos componentes que não são só CSS (docs/DESIGN.md §5) e a página #componentes.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw, ic } from "../core/util.js";
import { svgArvore } from "./arvore.js";

// segmentos de progresso; o texto ao lado ("Unidade 3 de 5") diz o mesmo, por isso aria-hidden
export const segmentos = (total, feitos) => H`<span class="segmentos" aria-hidden="true">${
  Array.from({ length: total }, (_, i) => H`<span class="${i < feitos ? "feito" : i === feitos ? "atual" : "resto"}"></span>`)}</span>`;

// anel até a meta: fracao de 0 a 1 (passou da meta, fica cheio); sem nada feito, só o trilho,
// porque a ponta redonda de um arco de tamanho zero desenharia um ponto
const R = 45, VOLTA = 2 * Math.PI * R;
export function anel(fracao, valor, meta) {
  const f = Math.min(1, Math.max(0, fracao || 0));
  return H`<div class="anel"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="trilho" cx="50" cy="50" r="${R}"/>${
    f > 0 && H`<circle class="feito" cx="50" cy="50" r="${R}" stroke-dasharray="${(f * VOLTA).toFixed(1)} ${VOLTA.toFixed(1)}"/>`
  }</svg><p class="anel-valor">${valor}<small>${meta}</small></p></div>`;
}

// os dias da semana (seg a dom) ou do mês: [{ nome: "segunda", rotulo?, estudou, hoje, futuro }]; no mês, `vazios`
// casas antes do dia 1. O rótulo visível é a inicial ou o número; o estado vai escrito para o leitor de tela
const estado = d => d.futuro ? "ainda não chegou" : d.estudou ? "estudou" : d.hoje ? "em aberto" : "sem estudo";
export const semana = (dias, vazios = 0) => H`<ol class="dias">${Array.from({ length: vazios }, () => H`<li class="vazio" aria-hidden="true"></li>`)}${dias.map(d => H`<li class="${[d.estudou && "estudou", d.hoje && "hoje", d.futuro && "futuro"].filter(Boolean).join(" ")}"><span class="oculto">${d.nome}${d.hoje ? " (hoje)" : ""}: ${estado(d)}</span><span aria-hidden="true">${d.rotulo ?? d.nome[0].toUpperCase()}</span></li>`)}</ol>`;

// escolha de 1 a 5, todas com o mesmo peso e nenhuma marcada de início (o foco no fim da sessão)
const FOCO = ["muito disperso", "disperso", "ok", "bom", "foco total"];
export const escolhaFoco = (valor = 0) => H`<fieldset class="escolha"><legend>Como foi o foco?</legend><div class="escolha-opcoes">${FOCO.map((r, i) => H`<label><input type="radio" name="foco" value="${i + 1}" aria-label="${i + 1}, ${r}"${i + 1 === valor ? raw(" checked") : ""}><span aria-hidden="true">${i + 1}</span></label>`)}</div><p class="escolha-legenda" aria-hidden="true"><span>1 muito disperso</span><span>5 foco total</span></p></fieldset>`;

// página de conferência do design: cada componente com dados de exemplo, fora das abas
const DIAS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
// os oito estágios da árvore da constância (3.8), com folhas, flores e frutos de exemplo
const ARVORES = [["Semente", 0, 0, 0], ["Broto", 2, 0, 0], ["Muda", 4, 0, 0], ["Arvoreta", 10, 2, 1], ["Árvore jovem", 18, 5, 3],
  ["Árvore", 28, 8, 5], ["Árvore adulta", 42, 12, 8], ["Árvore frondosa", 64, 16, 12]];
const PARA_HOJE = [
  ["eesc", "EESC", "Mecânica dos Sólidos II: torção em eixos", "25 min"],
  ["aeronautica", "Aeronáutica", "Aerodinâmica: sustentação e ângulo de ataque", "15 min"],
  ["softwares", "Softwares", "CATIA V5: esboço com restrições", "30 min"],
  ["idiomas", "Idiomas", "Inglês técnico: fraseologia de controle de tráfego aéreo", "20 min"],
];
export function vitrine(tela) {
  tela.innerHTML = H`
    <p class="nota">Página de conferência do docs/DESIGN.md, seção 5. Os dados são de exemplo.</p>
    <h1>Componentes</h1>
    <h2>Botões</h2>
    <button type="button" class="botao">Começar a estudar</button>
    <button type="button" class="botao-2">Escolher arquivo</button>
    <button type="button" class="botao-2" disabled>Indisponível por enquanto</button>
    <p><button type="button" class="botao-icone" aria-label="Voltar">${raw(ic.voltar)}</button><button type="button" class="botao-icone" aria-label="Fechar">${raw(ic.x)}</button></p>
    <h2>Linha tocável</h2>
    <ul class="lista">
      <li><a class="linha" href="#revisoes"><span class="linha-icone">${raw(ic.revisoes)}</span><span class="linha-texto"><span class="linha-titulo">Revisões de hoje</span><span class="linha-sub">4 cartões, de 2 disciplinas</span></span><span class="linha-dir">12 min</span></a></li>
      <li><a class="linha" href="#estudar/SEM0169"><span class="linha-texto"><span class="linha-titulo">Sistemas de Controle</span><span class="linha-sub">SEM0169 · 6º período</span></span><span class="linha-dir">4 h 29</span></a></li>
      <li class="linha"><a class="linha-texto" href="#estudar/SEM0169"><span class="linha-titulo">Sistemas de Controle</span><span class="linha-sub">SEM0169 · 4 créditos aula</span></a><label class="marcar"><input type="checkbox" checked><span class="oculto">Matriculada em Sistemas de Controle</span></label></li>
    </ul>
    <h2>Continue de onde parou</h2>
    <section class="continuar" data-area="eesc">
      <span class="pilula-area">Sistemas de Controle</span>
      <h3 class="continuar-titulo">Resposta ao degrau de um sistema de 1ª ordem</h3>
      ${segmentos(5, 2)}
      <p class="continuar-meta">Unidade 3 de 5 · cerca de 6 min</p>
      <a class="botao" href="#estudar">Continuar</a>
    </section>
    <h2>Unidade de estudo</h2>
    <article class="unidade" data-area="eesc">
      <header class="unidade-topo">
        <span class="pilula-area">Fundamentos da Mecânica dos Fluidos</span>
        ${segmentos(2, 1)}
        <p class="unidade-meta">Estática dos fluidos · Unidade 2 de 2 · cerca de 8 min</p>
        <h3>Barômetro e manômetros</h3>
      </header>
      <p>O texto da unidade vem em tamanho de leitura, com <strong>negrito</strong> nos conceitos e a figura logo antes do conceito que ela mostra.</p>
    </article>
    <h2>Teste-se</h2>
    <div class="card questao">
      <p class="questao-meta"><span>Questão 1 de 3 · N2, aplicação</span><span class="selo">verificada</span></p>
      <div class="questao-enunciado" id="ex-enun"><p>Qual é a pressão manométrica a 10 m de profundidade no mar? Dê a resposta em kPa.</p></div>
      <fieldset class="questao-resposta" aria-labelledby="ex-enun" disabled>
        <label class="campo">Sua resposta, em kPa<input inputmode="decimal" value="98,1"></label>
        <fieldset class="escolha"><legend>Quão seguro você está?</legend><div class="escolha-opcoes">${["Chutei", "Em dúvida", "Sabia"].map((c, i) => H`<label><input type="radio" name="ex-conf" value="${i + 1}"${i === 1 ? raw(" checked") : ""}><span>${c}</span></label>`)}</div></fieldset>
      </fieldset>
      <div class="retorno" data-res="ainda"><p class="retorno-titulo">Ainda não.</p><p><strong>Resposta certa:</strong> 100,55 kPa</p><p>Com a água do mar, ρ = 1025 kg/m³, e não 1000.</p></div>
    </div>
    <div class="retorno" data-res="certo"><p class="retorno-titulo">Certo!</p><p>A pressão depende só da profundidade e do fluido.</p></div>
    <h2>Resumo de fim de sessão</h2>
    <section class="card resumo"><p><strong>42 min</strong> de Fundamentos da Mecânica dos Fluidos. Hoje são 1 h 10, e a meta de 30 min está cumprida.</p><p>Você leu 2 unidades e respondeu 6 questões, 4 certas.</p><p>Próxima revisão: amanhã (sáb, 12 de dez).</p></section>
    <h2>Semana</h2>
    <section class="card semana">
      ${anel(190 / 300, "3 h 10", "de 5 h")}
      <p>3 dias de estudo. Pausas fazem parte.</p>
      ${semana(DIAS.map((nome, i) => ({ nome, estudou: [0, 1, 3].includes(i), hoje: i === 4, futuro: i > 4 })))}
    </section>
    <h2>Para hoje</h2>
    <div class="blocos">${PARA_HOJE.map(([area, nome, titulo, tempo]) => H`<a class="bloco" data-area="${area}" href="#estudar"><span class="bloco-area">${nome}</span><span class="bloco-titulo">${titulo}</span><span class="bloco-tempo">${tempo}</span></a>`)}</div>
    <h2>Pílulas de área</h2>
    <ul class="lista">${PARA_HOJE.map(([area, nome]) => H`<li class="pilula-area" data-area="${area}">${nome}</li>`)}</ul>
    <h2>Card</h2>
    <div class="card"><p>Um card comum: superfície, cantos de 20 px e sombra só no tema claro.</p></div>
    <h2>Escolha e relógio</h2>
    ${escolhaFoco()}
    <p class="relogio">25:07</p>
    <div class="acoes"><button type="button" class="botao-2">+1 interrupção (2)</button><button type="button" class="botao-2" aria-label="Desfazer uma interrupção">−1</button></div>
    <h2>Campos</h2>
    <label class="campo">Buscar disciplina<input type="search" placeholder="Nome ou código"></label>
    <label class="campo">Período<select><option>Todos</option><option>1º período</option><option>2º período</option></select></label>
    <label class="campo">Anotação<textarea rows="3"></textarea></label>
    <label class="marcar"><input type="checkbox" checked>Estou matriculada nesta disciplina</label>
    <h2>Caixa e nota</h2>
    <div class="caixa"><p>Backup da versão antiga (v0.5): 2 disciplinas e 2 sessões, e as metas.</p><button type="button" class="botao-2">Trazer estes dados</button></div>
    <p class="nota">Uma nota em texto secundário.</p>
    <h2>Árvore da constância</h2>
    <ol class="arvores">${ARVORES.map(([nome, folhas, flores, frutos], estagio) => H`<li>${svgArvore({ estagio, nome, folhas, flores, frutos })}<span>${nome}</span></li>`)}</ol>
    <section class="card eixos-exemplo"><ul class="eixos"><li class="eixo" data-eixo="foco"><p class="eixo-titulo"><span>Foco: as folhas</span><span class="eixo-valor">8 h 40</span></p><span class="barra" aria-hidden="true"><span style="width: 73%"></span></span><p class="nota">Faltam 1 h 20 de foco para chegar a 10 horas.</p></li></ul></section>`.s;
}
