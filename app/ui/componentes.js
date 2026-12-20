/* componentes.js — a marcação dos componentes que não são só CSS (docs/DESIGN.md §5) e a página #componentes.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw, ic } from "../core/util.js";
import { svgArvore } from "./arvore.js";
import { graficoSemana, mapaDeCalor, legendaCalor } from "./graficos.js";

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

// barra de progresso de 0 a 1, na cor da área (--area); o número escrito ao lado diz o mesmo, por isso aria-hidden
export const barra = f => H`<span class="barra" aria-hidden="true"><span style="width: ${Math.round(Math.min(1, Math.max(0, f)) * 100)}%"></span></span>`;

// os dias da semana (seg a dom) ou do mês: [{ nome: "segunda", rotulo?, estudou, hoje, futuro }]; no mês, `vazios`
// casas antes do dia 1. O rótulo visível é a inicial ou o número; o estado vai escrito para o leitor de tela
const estado = d => d.futuro ? "ainda não chegou" : d.estudou ? "estudou" : d.hoje ? "em aberto" : "sem estudo";
export const semana = (dias, vazios = 0) => H`<ol class="dias">${Array.from({ length: vazios }, () => H`<li class="vazio" aria-hidden="true"></li>`)}${dias.map(d => H`<li class="${[d.estudou && "estudou", d.hoje && "hoje", d.futuro && "futuro"].filter(Boolean).join(" ")}"><span class="oculto">${d.nome}${d.hoje ? " (hoje)" : ""}: ${estado(d)}</span><span aria-hidden="true">${d.rotulo ?? d.nome[0].toUpperCase()}</span></li>`)}</ol>`;

// escolha de 1 a 5, todas com o mesmo peso e nenhuma marcada de início (o foco no fim da sessão)
const FOCO = ["muito disperso", "disperso", "ok", "bom", "foco total"];
export const escolhaFoco = (valor = 0) => H`<fieldset class="escolha"><legend>Como foi o foco?</legend><div class="escolha-opcoes">${FOCO.map((r, i) => H`<label><input type="radio" name="foco" value="${i + 1}" aria-label="${i + 1}, ${r}"${i + 1 === valor ? raw(" checked") : ""}><span aria-hidden="true">${i + 1}</span></label>`)}</div><p class="escolha-legenda" aria-hidden="true"><span>1 muito disperso</span><span>5 foco total</span></p></fieldset>`;

// copia `texto` dentro do próprio toque, sem await antes, porque o Safari só copia assim (como o "Levar ao Claude", 3.7). Se não
// der, o texto aparece já selecionado em `area` (o textarea .levar-texto) e `aviso` explica; deu certo, `aviso` diz `ok`
export function copiar(texto, aviso, area, ok) {
  const falhou = () => { area.value = texto; area.hidden = false; area.focus(); area.select(); aviso.textContent = "Não consegui copiar sozinho. O texto está abaixo, já selecionado: toque e segure para copiar."; };
  aviso.textContent = ""; area.hidden = true;
  if (!navigator.clipboard?.writeText) return falhou();
  navigator.clipboard.writeText(texto).then(() => { aviso.textContent = ok; }, falhou);
}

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
// uma semana e um mês de exemplo para os gráficos dos resumos (4.3), em minutos por dia, com a meta de 30 min
const exDia = (i, min) => ({ dia: `2026-12-${String(i).padStart(2, "0")}`, seg: min * 60, meta: 30 });
const SEMANA_EX = [40, 0, 60, 25, 0, 90, 0].map((min, i) => exDia(14 + i, min));
const MES_EX = Array.from({ length: 31 }, (_, i) => exDia(i + 1, [0, 10, 20, 35, 70][i * 3 % 5]));
// a figura de exemplo da questão com figura: um tanque com uma comporta, só com currentColor e as cores da área
const FIG_EXEMPLO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" aria-hidden="true"><title>Tanque com comporta</title>
  <rect x="40" y="30" width="160" height="100" fill="var(--area-eesc-suave)"/>
  <path d="M40 10 V130 H200 V10" fill="none" stroke="currentColor" stroke-width="3"/>
  <path d="M40 30 H200" stroke="var(--area-eesc)" stroke-width="2"/>
  <rect x="36" y="60" width="8" height="55" fill="var(--area-eesc)"/>
  <path d="M20 30 V60 M14 30 H26 M14 60 H26" stroke="currentColor" stroke-width="1.5"/>
  <text x="8" y="49" font-size="12" fill="currentColor">1 m</text>
  <path d="M215 30 V130 M209 30 H221 M209 130 H221" stroke="currentColor" stroke-width="1.5"/>
  <text x="222" y="84" font-size="12" fill="currentColor">3 m</text>
</svg>`;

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
    <h2>Levar ao Claude (3.7)</h2>
    <details class="levar" open><summary class="botao-2">Levar ao Claude</summary>
      <p class="nota">Copia a questão, a sua resposta e um pedido, para colar numa conversa com o Claude.</p>
      <div class="acoes"><button type="button" class="botao-2">Explicar de outro jeito</button><button type="button" class="botao-2">Mais questões parecidas</button><button type="button" class="botao-2">Corrigir o raciocínio</button></div>
      <p class="nota">Copiado: "Explicar de outro jeito". Cole numa conversa com o Claude.</p>
    </details>
    <h2>Questão com figura (D43)</h2>
    <div class="card questao">
      <p class="questao-meta"><span>Lista da P1 · N4, nível de prova</span><span class="selo">verificada</span></p>
      <figure class="figura questao-figura" role="img" aria-label="Tanque com água até 3 m e uma comporta retangular na parede lateral, com a borda de cima a 1 m da superfície.">${raw(FIG_EXEMPLO)}</figure>
      <div class="questao-enunciado"><p>A comporta tem 2 m de altura e 1 m de largura. Qual é a força da água sobre ela, em kN?</p></div>
    </div>
    <h2>Blocos de prova (3.9)</h2>
    <div class="teoria">
      <section class="bloco-prova" aria-labelledby="ex-bloco">
        <h3 id="ex-bloco"><span class="bloco-prova-sigla">P1</span> Propriedades, estática e Bernoulli</h3>
        <h4>Estática dos fluidos</h4>
        <ul class="lista"><li><a class="linha" href="#componentes"><span class="linha-texto"><span class="linha-titulo">Força em superfícies planas submersas</span><span class="linha-sub">cerca de 9 min · lida</span></span></a></li></ul>
        <ul class="lista bloco-prova-fim">
          <li><a class="linha" href="#componentes"><span class="linha-texto"><span class="linha-titulo">Resumo da P1</span><span class="linha-sub">O que cai, fórmulas, armadilhas e o "Sei fazer?"</span></span></a></li>
          <li><a class="linha" href="#componentes"><span class="linha-texto"><span class="linha-titulo">Lista da P1</span><span class="linha-sub">As questões do bloco misturadas, como na prova</span></span></a></li>
        </ul>
      </section>
    </div>
    <h2>Resumo do bloco: "Sei fazer?"</h2>
    <p class="sei-contagem">1 de 2 itens que você já sabe fazer</p>
    <ul class="lista sei-fazer">
      <li class="sei-item"><label class="marcar"><input type="checkbox" checked><span>Achar a viscosidade de um pistão que cai dentro de um cilindro.</span></label><a class="sei-link" href="#componentes">Rever: O que é um fluido</a></li>
      <li class="sei-item"><label class="marcar"><input type="checkbox"><span>Calcular a força e o centro de pressão numa comporta inclinada.</span></label><a class="sei-link" href="#componentes">Rever: Força em superfícies planas submersas</a></li>
    </ul>
    <section class="fim-bloco" aria-labelledby="ex-fim"><h2 id="ex-fim">Fim da P1</h2><p>Antes de seguir, junte o bloco no resumo e treine com a lista, que mistura os assuntos como a prova.</p></section>
    <h2>Resumo de fim de sessão</h2>
    <section class="card resumo"><p><strong>42 min</strong> de Fundamentos da Mecânica dos Fluidos. Hoje são 1 h 10, e a meta de 30 min está cumprida.</p><p>Você leu 2 unidades e respondeu 6 questões, 4 certas.</p><p>Próxima revisão: amanhã (sáb, 12 de dez).</p></section>
    <h2>Softwares: marco e prompt (5.3)</h2>
    <ul class="lista"><li><details class="avaliacao marco" open><summary class="linha"><span class="linha-texto"><span class="linha-titulo">Modelagem paramétrica: suporte e bucha</span><span class="linha-sub">R27</span></span><span class="linha-dir">a fazer</span></summary><div class="avaliacao-corpo"><ul class="checklist"><li>Desenhar o esboço com restrições completas</li><li>Ligar o furo da bucha ao suporte por uma fórmula</li></ul><p><strong>Está pronto quando:</strong> mudar um parâmetro atualiza as duas peças.</p><p><strong>Guarde:</strong> o arquivo e um print da árvore.</p></div></details></li></ul>
    <ul class="lista prompts"><li class="card prompt"><p class="rotulo-numero">Visão geral do documento</p><p>Resuma o documento [nome do documento] em tópicos.</p><button type="button" class="botao-2">Copiar prompt</button></li></ul>
    <h2>Mapa de competências (5.5)</h2>
    <section class="card"><ul class="competencias">
      <li class="competencia" data-area="eesc"><details open><summary class="competencia-topo"><span class="eixo-titulo"><span>Fundamentos de engenharia</span><span class="eixo-valor">38%</span></span>${barra(0.375)}</summary><ul class="fontes"><li><p class="fonte-topo"><strong>Vibrações Mecânicas</strong><span>50%</span></p><p class="nota">SEM0172 · 2 de 4 unidades lidas e 3 de 6 questões com a última resposta certa</p></li></ul></details></li>
      <li class="competencia" data-area="aeronautica" data-vazia><details><summary class="competencia-topo"><span class="eixo-titulo"><span>Aerodinâmica</span><span class="eixo-valor">em preparação</span></span>${barra(0)}</summary></details></li>
      <li class="competencia" data-area="softwares"><details><summary class="competencia-topo"><span class="eixo-titulo"><span>CATIA</span><span class="eixo-valor">29%</span></span>${barra(2 / 7)}</summary></details></li>
    </ul></section>
    <h2>Idiomas: rotina e cartão de vocabulário (5.4)</h2>
    <ol class="lista rotina"><li class="card passo"><p class="passo-topo"><strong>Vocabulário</strong><span>8 min</span></p><p>As revisões de hoje e as palavras novas do dia.</p><p class="nota">4 revisões e 5 palavras novas.</p><a class="botao-2" href="#componentes">Estudar os 9 cartões de hoje</a></li></ol>
    <div class="card cartao-vocab"><p class="rotulo-numero">B1</p><p class="cartao-frente" lang="en">deadline</p><div class="cartao-verso"><p class="cartao-significado">prazo final</p><p class="cartao-exemplo" lang="en">The deadline for the project is next Friday.</p></div><div class="cartao-botoes"><button type="button" class="botao-2">Esqueci</button><button type="button" class="botao">Lembrei</button></div></div>
    <h2>Aeronáutica e certificado (5.2)</h2>
    <ul class="lista">
      <li class="linha criterio" data-ok><span class="linha-texto"><span class="linha-titulo">Teoria estudada</span><span class="linha-sub">12 de 12 unidades lidas</span></span><span class="linha-dir">feito</span></li>
      <li class="linha criterio"><span class="linha-texto"><span class="linha-titulo">Acerto de 70% em N3 e N4</span><span class="linha-sub">65% de acerto na última resposta de cada uma; 14 de 14 respondidas.</span></span><span class="linha-dir">falta</span></li>
    </ul>
    <article class="certificado" data-area="aeronautica"><p class="rotulo-numero">Certificado pessoal de estudos</p><h1>Engenharia Aeronáutica, por estudo próprio</h1><ul class="certificado-lista"><li><strong>Aerodinâmica</strong><span>concluída em 10/03/2027 · 42 h de estudo</span></li></ul><p class="nota">É um registro pessoal do seu estudo e não substitui um certificado oficial.</p></article>
    <h2>Vídeos (5.1)</h2>
    <a class="linha" href="#componentes" data-area="eesc"><span class="linha-icone">${raw(ic.play)}</span><span class="linha-texto"><span class="linha-titulo">Mecânica dos Fluidos - Graduação EESC - USP</span><span class="linha-sub">Playlist no YouTube · abre fora do app</span></span></a>
    <p>Ainda não indicamos uma playlist para esta disciplina.</p><p class="nota">As playlists em português que achamos não cobrem o programa com o rigor das provas.</p>
    <h2>Notas (4.1)</h2>
    <div class="card"><p class="rotulo-numero">Média parcial</p><p class="numero-grande">5,0</p><p>Para fechar com 5,0, você precisa de 5,0 na próxima: P3.</p><p class="nota">2 de 3 avaliações com nota · meta 5,0</p></div>
    <ul class="lista">
      <li><details class="avaliacao" open><summary class="linha"><span class="linha-texto"><span class="linha-titulo">P1</span><span class="linha-sub">peso 3</span></span><span class="nota-valor">4,0</span></summary><div class="avaliacao-corpo"><label class="campo">Nota<input inputmode="decimal" value="4"></label><button type="button" class="botao-2">Salvar P1</button></div></details></li>
      <li><details class="avaliacao"><summary class="linha"><span class="linha-texto"><span class="linha-titulo">P3</span><span class="linha-sub">peso 4</span></span><span class="linha-dir">sem nota</span></summary><div class="avaliacao-corpo"><p class="nota">A nota entra quando sair.</p></div></details></li>
    </ul>
    <h2>Estudo × nota (4.4)</h2>
    <section class="card"><table class="tabela">
      <caption class="oculto">O estudo antes de cada avaliação e a nota</caption>
      <thead><tr><th scope="col">Avaliação</th><th scope="col">Estudo</th><th scope="col">Acerto</th><th scope="col">Nota</th></tr></thead>
      <tbody><tr><th scope="row">P1<small>10/04</small></th><td>6 h 20<small>9 dias</small></td><td>72%<small>40 respostas</small></td><td>7,5</td></tr>
        <tr><th scope="row">P2<small>20/05</small></th><td>2 h<small>3 dias</small></td><td>—<small>0 respostas</small></td><td>—</td></tr></tbody>
    </table><p class="nota">Os números ficam lado a lado, mas não provam que um causou o outro.</p></section>
    <h2>Desempenho (4.2)</h2>
    <section class="card desempenho" data-area="eesc">
      <ul class="eixos">
        <li class="eixo"><p class="eixo-titulo"><span>Estática dos fluidos</span><span class="eixo-valor">80%</span></p>${barra(0.8)}<p class="nota">8 certas em 10 respostas · <span class="tendencia" data-sentido="sobe"><span aria-hidden="true">↑ </span>subindo 20 pontos</span></p></li>
        <li class="eixo"><p class="eixo-titulo"><span>Equação de Bernoulli</span><span class="eixo-valor">50%</span></p>${barra(0.5)}<p class="nota">5 certas em 10 respostas · <span class="tendencia" data-sentido="cai"><span aria-hidden="true">↓ </span>caindo 10 pontos</span></p></li>
      </ul>
      <a class="linha" href="#componentes"><span class="linha-texto"><span class="linha-titulo">Caderno de erros</span><span class="linha-sub">1 pendente, 2 corrigidas</span></span></a>
    </section>
    <h2>Resumos (4.3)</h2>
    <nav class="periodos" aria-label="Período"><a href="#componentes">Dia</a><a href="#componentes" aria-current="page">Semana</a><a href="#componentes">Mês</a></nav>
    <section class="card">
      <dl class="numeros"><div><dt>Tempo</dt><dd>3 h 35</dd></div><div><dt>Sessões</dt><dd>6</dd></div><div><dt>Dias de estudo</dt><dd>3<small>de 7</small></dd></div><div><dt>Questões</dt><dd>18<small>12 certas (67%)</small></dd></div></dl>
    </section>
    <section class="card">${graficoSemana(SEMANA_EX, "2026-12-19")}<p class="nota">A linha tracejada é a meta de cada dia.</p></section>
    <section class="card">${mapaDeCalor(MES_EX, "2026-12-27")}${legendaCalor}</section>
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
