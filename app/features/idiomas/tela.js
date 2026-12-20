/* tela.js — a área de Idiomas (5.4, R37 a R39): as trilhas (#area/idiomas); a página de cada uma (#estudar/ID-1), com o nível,
   a rotina de hoje e a prática de fala no computador (C03); o teste de nivelamento (#nivelamento/ID-1), que devolve o nível
   (C09); e o vocabulário de hoje, um cartão por vez, com a escada das Revisões (#vocabulario/ID-1). */
import { H, raw, ic, esc, plural, dur, dataCurta, diaKey, esperar } from "../../core/util.js";
import { listar, ler, gravar } from "../../core/dados.js";
import { total } from "../../core/calc.js";
import { segmentos, copiar } from "../../ui/componentes.js";
import { carregarTrilhas } from "../disciplinas/catalogo.js";
import { pastaPacote } from "../leitor/pacote.js";
import { teoria } from "../leitor/tela.js";
import { quando } from "../revisoes/escada.js";
import { escolhidas } from "../disciplinas/minhas.js";
import { ACERTO_NIVEL, nivelDoTeste, registroNivel, ultimoTeste, rotinaDo, tentativaCartao, vocabularioDeHoje, promptFala } from "./idiomas.js";

const carregarIdioma = async cod => { const r = await fetch(pastaPacote(cod) + "idioma.json"); return r.ok ? r.json() : null; };
const pilula = H`<span class="pilula-area" data-area="idiomas">Idiomas</span>`;
const voltarTrilha = cod => H`<a class="botao-icone" href="#estudar/${cod}" aria-label="Voltar para a trilha">${raw(ic.voltar)}</a>`;

// as trilhas de Idiomas do conteudo/trilhas.json, com o idioma.json de cada uma (ou null), o último teste, o vocabulário de
// hoje e o tempo estudado. Numa trilha com teste de nivelamento, a rotina e as palavras novas esperam o resultado (semTeste)
async function carregarIdiomas() {
  const [tr, testes, tentativas, sessoes] = await Promise.all([carregarTrilhas(), listar("nivelamentos"), listar("vocabulario"), listar("sessoes")]);
  return Promise.all(tr.trilhas.filter(t => t.area === "idiomas").map(async t => {
    const idioma = await carregarIdioma(t.codigo).catch(() => null), teste = ultimoTeste(t.codigo, testes), nivel = teste?.nivel ?? null;
    return { codigo: t.codigo, nome: t.nome, base: t.base ?? "", idioma, teste, nivel, semTeste: !!idioma?.nivelamento && !teste,
      hoje: idioma ? vocabularioDeHoje(idioma, tentativas, nivel) : null, seg: total(sessoes.filter(s => s.disciplina === t.codigo)) };
  }));
}

const nCartoes = h => h.revisar.length + h.novas.length;
const paraHoje = h => nCartoes(h) ? `${plural(nCartoes(h), "cartão", "cartões")} para hoje` : "nada para revisar hoje";
const detalhe = h => [h.revisar.length && plural(h.revisar.length, "revisão", "revisões"), h.novas.length && plural(h.novas.length, "palavra nova", "palavras novas")].filter(Boolean).join(" e ");
const vazio = h => `${h.restantes ? "As palavras novas de hoje já foram." : "Você já viu todas as palavras do seu nível em diante."}${h.proxima ? ` Próxima revisão ${quando(h.proxima)}.` : ""}`;
const resumoIdioma = x => !x.idioma ? "trilha em preparação" : x.semTeste ? "faça o teste de nivelamento"
  : [x.idioma.nivelamento && (x.nivel ? `nível ${x.nivel}` : "iniciante"), paraHoje(x.hoje)].filter(Boolean).join(" · ");

export async function montarAreaIdiomas(tela) {
  const voltar = H`<a class="botao-icone" href="#estudar" aria-label="Voltar para Estudar">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, H`${voltar}<h1>Idiomas</h1>`, Promise.all([carregarIdiomas(), ler("config", "config")]), "Não consegui abrir a área");
  if (!x) return;
  const lista = escolhidas(x[0], x[1]);  // só as escolhidas em Minhas trilhas (5.7)
  document.title = "Idiomas · App de Estudos";
  tela.innerHTML = H`${voltar}${pilula}
    <h1>Idiomas</h1>
    <p>Uma rotina curta por dia, do seu nível: o vocabulário com a mesma escada das Revisões, a escuta, a leitura, a escrita e a conversa por voz no computador.</p>
    ${!lista.length && H`<p>Nenhuma trilha desta área está entre as suas. Escolha em Minhas trilhas.</p>`}
    <ul class="lista" data-area="idiomas">${lista.map(x => H`<li><a class="linha" href="#estudar/${x.codigo}"><span class="linha-texto"><span class="linha-titulo">${x.nome}</span><span class="linha-sub">${x.codigo} · ${resumoIdioma(x)}</span></span></a></li>`)}</ul>`.s;
}

const secaoNivel = (cod, idioma, teste) => H`<h2>Seu nível</h2>${teste
  ? H`<div class="card"><p class="rotulo-numero">Nível estimado</p><p class="numero-grande">${teste.nivel ?? "Iniciante"}</p>
      <p>${teste.nivel ? "" : `Antes do ${idioma.niveis[0]}. `}Teste feito em ${dataCurta(diaKey(teste.em))}, com ${Object.values(teste.acertos).reduce((s, n) => s + n, 0)} de ${teste.total} acertos.</p></div>
    <a class="botao-2" href="#nivelamento/${cod}">Refazer o teste</a>`
  : H`<p>O teste tem ${idioma.nivelamento.length} questões, do ${idioma.niveis[0]} ao ${idioma.niveis.at(-1)}, e leva uns 10 minutos. A rotina, as palavras novas e os prompts de fala se ajustam ao resultado.</p>
    <a class="botao-2" href="#nivelamento/${cod}">Fazer o teste de nivelamento</a>`}`;

const secaoRotina = (cod, idioma, nivel, h) => {
  const rotina = rotinaDo(idioma, nivel), min = rotina.passos.reduce((s, p) => s + p.minutos, 0);
  return H`<h2>Rotina de hoje</h2>
    <p class="nota">${nivel ? `Para o nível ${nivel}: uns` : idioma.nivelamento ? "Para quem está começando: uns" : "Uns"} ${min} minutos.</p>
    <ol class="lista rotina">${rotina.passos.map(p => H`<li class="card passo"${p.acao ? raw(` data-acao="${esc(p.acao)}"`) : ""}>
      <p class="passo-topo"><strong>${p.titulo}</strong><span>${p.minutos} min</span></p>
      <p>${p.texto}</p>
      ${p.acao === "vocabulario" && (nCartoes(h)
        ? H`<p class="nota">${detalhe(h)}.</p><a class="botao-2" href="#vocabulario/${cod}">${nCartoes(h) === 1 ? "Estudar o cartão de hoje" : `Estudar os ${nCartoes(h)} cartões de hoje`}</a>`
        : H`<p class="nota">${vazio(h)}</p>`)}
    </li>`)}</ol>`;
};

const secaoFala = (idioma, nivel) => H`<h2>Prática de fala, no computador</h2>
  <p class="nota">A voz do Claude não funciona no iPhone: faça esta parte no computador. Abra o app do Claude para computador ou o claude.ai no Chrome, cole o prompt e responda falando.</p>
  <ul class="lista prompts">${idioma.fala.map((f, i) => H`<li class="card prompt"><p class="rotulo-numero">${f.titulo}</p><p>${promptFala(f.prompt, nivel)}</p><button type="button" class="botao-2" data-copiar="${i}">Copiar prompt</button></li>`)}</ul>
  <p class="nota" role="status" data-copiado></p>
  <textarea class="levar-texto" readonly hidden aria-label="Prompt para colar no Claude"></textarea>`;

// a página da trilha de idioma (#estudar/ID-1)
export async function montarTrilhaIdioma(tela, codigo) {
  const voltar = H`<a class="botao-icone" href="#area/idiomas" aria-label="Voltar para a área de Idiomas">${raw(ic.voltar)}</a>`;
  const lista = await esperar(tela, voltar, carregarIdiomas(), "Não consegui abrir a trilha");
  if (!lista) return;
  const x = lista.find(y => y.codigo === codigo);
  if (!x?.idioma) {
    tela.innerHTML = H`${voltar}<h1>${x?.nome ?? codigo}</h1><p>Esta trilha ainda não está no app.</p><a class="botao-2" href="#area/idiomas">Voltar para Idiomas</a>`.s;
    return;
  }
  const { idioma, nivel } = x;
  document.title = `${x.nome} · App de Estudos`;
  tela.innerHTML = H`${voltar}${pilula}
    <h1>${x.nome}</h1>
    <p class="nota">${codigo}${x.base ? ` · ${x.base}` : ""}</p>
    <a class="botao" href="#cronometro/${codigo}">Estudar agora</a>
    <div class="card"><p>Tempo estudado: <strong>${dur(x.seg)}</strong>.</p><p>${idioma.objetivo}</p></div>
    ${idioma.nivelamento && secaoNivel(codigo, idioma, x.teste)}
    ${!x.semTeste && secaoRotina(codigo, idioma, nivel, x.hoje)}
    ${!x.semTeste && idioma.fala && secaoFala(idioma, nivel)}
    <div class="teoria" data-teoria></div>`.s;
  const alvo = tela.querySelector("[data-teoria]");
  teoria(codigo).then(t => { if (t && tela.contains(alvo)) alvo.innerHTML = t.s; }).catch(() => {});
  const aviso = tela.querySelector("[data-copiado]"), area = tela.querySelector(".levar-texto");
  for (const b of tela.querySelectorAll("[data-copiar]")) b.onclick = () => {
    const f = idioma.fala[b.dataset.copiar];
    copiar(promptFala(f.prompt, nivel), aviso, area, `Copiado: "${f.titulo}". Cole no Claude, no computador, e responda falando.`);
  };
}

// a lacuna "___" do enunciado: o leitor de tela lê "lacuna", e não três sublinhados
const comLacuna = s => raw(s.split("___").map(esc).join('<span aria-hidden="true">___</span><span class="oculto" lang="pt-BR">(lacuna)</span>'));

// o teste de nivelamento (#nivelamento/ID-1): todas as questões numa página, com "Não sei" em cada uma
export async function montarNivelamento(tela, [cod = "ID-1"] = []) {
  const codigo = cod.toUpperCase(), topo = H`${voltarTrilha(codigo)}${pilula}<h1>Teste de nivelamento</h1>`;
  const x = await esperar(tela, topo, carregarIdioma(codigo).then(idioma => ({ idioma })), "Não consegui abrir o teste");
  if (!x) return;
  const { idioma } = x;
  if (!idioma?.nivelamento) {
    tela.innerHTML = H`${topo}<p>Esta trilha não tem teste de nivelamento.</p><a class="botao-2" href="#estudar/${codigo}">Voltar para a trilha</a>`.s;
    return;
  }
  const qs = idioma.nivelamento, lingua = idioma.lingua;
  document.title = "Teste de nivelamento · App de Estudos";
  tela.innerHTML = H`${topo}
    <p>${qs.length} questões de gramática, vocabulário e leitura, do ${idioma.niveis[0]} ao ${idioma.niveis.at(-1)}, sem consulta, em uns 10 minutos. Se não souber, marque "Não sei": o chute deixa o nível menos preciso.</p>
    <p class="nota">O resultado é uma estimativa para ajustar a rotina, não um certificado. Dá para refazer o teste quando quiser.</p>
    <form data-teste novalidate>
      <ol class="lista">${qs.map((q, i) => H`<li class="card questao" data-q="${q.id}">
        <p class="questao-meta" id="${q.id}-meta">Questão ${i + 1} de ${qs.length}</p>
        <div class="questao-enunciado" id="${q.id}-enun" lang="${lingua}"><p>${comLacuna(q.enunciado)}</p></div>
        <fieldset class="questao-resposta" aria-labelledby="${q.id}-meta ${q.id}-enun">
          ${q.alternativas.map((a, j) => H`<label class="alternativa"><input type="radio" name="${q.id}" value="${j}"><span lang="${lingua}">${a}</span></label>`)}
          <label class="alternativa"><input type="radio" name="${q.id}" value="-1"><span>Não sei</span></label>
        </fieldset>
      </li>`)}</ol>
      <p class="nota" role="alert" data-erro></p>
      <button class="botao">Ver meu nível</button>
    </form>`.s;
  const form = tela.querySelector("[data-teste]"), erro = form.querySelector("[data-erro]");
  form.onsubmit = async e => {
    e.preventDefault();
    const dados = new FormData(form), respostas = Object.fromEntries(qs.filter(q => dados.has(q.id)).map(q => [q.id, Number(dados.get(q.id))]));
    const faltam = qs.filter(q => !(q.id in respostas));
    if (faltam.length) {
      erro.textContent = `${faltam.length === 1 ? "Falta 1 questão" : `Faltam ${faltam.length} questões`}: a primeira é a ${qs.indexOf(faltam[0]) + 1}. Se não souber, marque "Não sei".`;
      form.querySelector(`[name="${faltam[0].id}"]`).focus();
      return;
    }
    const r = nivelDoTeste(idioma, respostas);
    try { await gravar("nivelamentos", registroNivel(codigo, r, Date.now())); }
    catch (e2) { erro.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; return; }
    resultado(tela, codigo, idioma, r);
  };
}

function resultado(tela, codigo, idioma, r) {
  const primeiro = idioma.niveis[0];
  tela.innerHTML = H`${voltarTrilha(codigo)}${pilula}
    <h1>Seu nível: ${r.nivel ?? "iniciante"}</h1>
    <p>${r.nivel ? `Você passou do ${primeiro} ao ${r.nivel}` : `Você ainda não passou no ${primeiro}`}, com ${r.acertos} de ${r.total} acertos. O nível é o mais alto em que você acertou pelo menos ${Math.round(ACERTO_NIVEL * 100)}% das questões, contando do ${primeiro} sem pular nenhum.</p>
    <ul class="lista" data-resultado>${r.porNivel.map(x => H`<li class="linha criterio"${x.passou ? raw(" data-ok") : ""}><span class="linha-texto"><span class="linha-titulo">${x.nivel}</span><span class="linha-sub">${x.acertos} de ${x.total}</span></span><span class="linha-dir">${x.passou ? "passou" : "ainda não"}</span></li>`)}</ul>
    <a class="botao" href="#estudar/${codigo}">Ver a rotina do seu nível</a>`.s;
  scrollTo(0, 0);
  tela.focus({ preventScroll: true });
}

// o vocabulário de hoje (#vocabulario/ID-1): as revisões vencidas e as palavras novas, um cartão por vez. Cada resposta vai
// para a loja "vocabulario" na hora, então sair no meio e voltar continua de onde parou. `feito` é o resumo da rodada que acabou
export async function montarVocabulario(tela, [cod = "ID-1"] = [], feito = null) {
  const codigo = cod.toUpperCase(), topo = H`${voltarTrilha(codigo)}${pilula}<h1>Vocabulário</h1>`;
  const lista = await esperar(tela, topo, carregarIdiomas(), "Não consegui abrir o vocabulário");
  if (!lista) return;
  const x = lista.find(y => y.codigo === codigo);
  if (!x?.idioma) {
    tela.innerHTML = H`${topo}<p>Esta trilha ainda não está no app.</p><a class="botao-2" href="#area/idiomas">Voltar para Idiomas</a>`.s;
    return;
  }
  if (x.semTeste) {
    tela.innerHTML = H`${topo}<p>Faça o teste de nivelamento primeiro: as palavras novas começam no seu nível.</p><a class="botao" href="#nivelamento/${codigo}">Fazer o teste de nivelamento</a>`.s;
    return;
  }
  document.title = `Vocabulário · ${x.nome} · App de Estudos`;
  const fila = [...x.hoje.revisar.map(v => ({ v, nova: false })), ...x.hoje.novas.map(v => ({ v, nova: true }))], lingua = x.idioma.lingua;
  if (!fila.length) {
    tela.innerHTML = H`${topo}
      ${feito && H`<div class="card" data-feito><p class="rotulo-numero">Pronto por hoje</p><p>${plural(feito.n, "cartão", "cartões")}, ${feito.lembrou === 1 ? "1 lembrado" : `${feito.lembrou} lembrados`}. Os que você esqueceu voltam amanhã.</p></div>`}
      <p>${feito ? "" : "Nada para hoje. "}${vazio(x.hoje)}</p>
      <a class="botao-2" href="#estudar/${codigo}">Voltar para a trilha</a>`.s;
    return;
  }
  let i = 0, lembrou = 0;
  const aqui = location.hash;
  const mostrar = () => {
    if (location.hash !== aqui) return;
    if (i >= fila.length) return montarVocabulario(tela, [codigo], { n: fila.length, lembrou });
    const { v, nova } = fila[i];
    tela.innerHTML = H`${topo}
      <p class="nota" data-posicao>Cartão ${i + 1} de ${fila.length} · ${nova ? "palavra nova" : "revisão"}</p>
      ${segmentos(fila.length, i)}
      <div class="card cartao-vocab" data-cartao="${v.id}">
        <p class="rotulo-numero">${v.nivel}</p>
        <p class="cartao-frente" lang="${lingua}">${v.frente}</p>
        <div class="cartao-verso" data-verso aria-live="polite"></div>
        <button type="button" class="botao" data-mostrar>Mostrar o significado</button>
        <div class="cartao-botoes" data-botoes hidden>
          <button type="button" class="botao-2" data-lembrou="0">Esqueci</button>
          <button type="button" class="botao" data-lembrou="1">Lembrei</button>
        </div>
      </div>
      <p class="nota" role="alert" data-erro></p>`.s;
    const mostrarBtn = tela.querySelector("[data-mostrar]"), botoes = tela.querySelector("[data-botoes]");
    mostrarBtn.focus({ preventScroll: true });
    mostrarBtn.onclick = () => {
      tela.querySelector("[data-verso]").innerHTML = H`<p class="cartao-significado">${v.verso}</p>${v.pronuncia && H`<p class="nota" lang="${lingua}">${v.pronuncia}</p>`}${v.exemplo && H`<p class="cartao-exemplo" lang="${lingua}">${v.exemplo}</p>`}`.s;
      mostrarBtn.hidden = true;
      botoes.hidden = false;
      botoes.querySelector("button").focus({ preventScroll: true });
    };
    botoes.onclick = async e => {
      const b = e.target.closest("[data-lembrou]");
      if (!b) return;
      const acertou = b.dataset.lembrou === "1";
      try { await gravar("vocabulario", tentativaCartao(codigo, v.id, acertou, Date.now())); }
      catch (e2) { tela.querySelector("[data-erro]").textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; return; }
      lembrou += acertou;
      i++;
      mostrar();
    };
  };
  mostrar();
}
