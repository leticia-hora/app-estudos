/* tela.js — a área de Aeronáutica com a certificação autodidata (5.2, R20 a R24, AD02, D31): a área (#area/aeronautica), com
   as 8 disciplinas e o progresso de cada uma; a página de cada trilha (#estudar/AER-1), com os três critérios de conclusão,
   o projeto aplicado e a teoria; e o certificado (#certificado/aeronautica), que só sai com todos os critérios cumpridos. */
import { H, raw, ic, plural, dur, dataCurta, diaKey, esperar, linkSeguro } from "../../core/util.js";
import { listar, ler, gravar, apagar } from "../../core/dados.js";
import { total } from "../../core/calc.js";
import { segmentos } from "../../ui/componentes.js";
import { carregarTrilhas } from "../disciplinas/catalogo.js";
import { carregarPacote, pastaPacote, teoria } from "../leitor/tela.js";
import { unidades } from "../leitor/pacote.js";
import { carregarQuestoes } from "../questoes/tela.js";
import { blocosDe, unidadeDoBloco } from "../blocos/blocos.js";
import { pct } from "../desempenho/desempenho.js";
import { criterios, certificado, cumpridos, ACERTO_MINIMO } from "./certificacao.js";
import { montarAreaSoftwares, montarTrilhaProjeto } from "./softwares-tela.js";
import { montarAreaIdiomas, montarTrilhaIdioma } from "../idiomas/tela.js";
import { areaDoCodigo } from "../leitor/pacote.js";
import { escolhidas } from "../disciplinas/minhas.js";

const NOMES = { aeronautica: "Aeronáutica" };
const minimo = pct(ACERTO_MINIMO);
const data = t => dataCurta(diaKey(t));

// as questões do pacote ({ id, nivel }), das unidades e dos blocos; [] sem pacote
export async function questoesDo(codigo, pacote) {
  if (!pacote) return [];
  const pasta = pastaPacote(codigo), us = [...unidades(pacote).map(u => u.id), ...(blocosDe(pacote) ?? []).map(b => unidadeDoBloco(b.id))];
  const listas = await Promise.all(us.map(u => carregarQuestoes(pasta, u).catch(() => [])));
  return listas.flat().map(q => ({ id: q.id, nivel: q.nivel }));
}

// as disciplinas da área com os critérios de cada uma, o tempo estudado e o certificado
async function carregarArea(area) {
  const [tr, leituras, tentativas, projetos, sessoes, config] = await Promise.all([carregarTrilhas(), listar("leitura"), listar("tentativas"), listar("projetos"), listar("sessoes"), ler("config", "config")]);
  const disciplinas = await Promise.all(tr.trilhas.filter(t => t.area === area).map(async t => {
    const pacote = await carregarPacote(t.codigo).catch(() => null);
    const d = criterios({ trilha: t, pacote, questoes: await questoesDo(t.codigo, pacote), leituras, tentativas, projeto: projetos.find(p => p.id === t.codigo) ?? null });
    return { ...d, pacote, registro: projetos.find(p => p.id === t.codigo) ?? null, seg: total(sessoes.filter(s => s.disciplina === t.codigo)) };
  }));
  return { disciplinas, cert: certificado(disciplinas), config };
}

const resumoDisciplina = d => [d.base, !d.temPacote ? "pacote em preparação" : `${cumpridos(d)} de 3 critérios`, !d.obrigatoria && "opcional"].filter(Boolean).join(" · ");
const linhaDisciplina = d => H`<li><a class="linha" href="#estudar/${d.codigo}"><span class="linha-texto"><span class="linha-titulo">${d.nome.replace(/ \(opcional\)$/i, "")}</span><span class="linha-sub">${d.codigo} · ${resumoDisciplina(d)}</span></span>${d.ok && H`<span class="linha-dir">concluída</span>`}</a></li>`;

export async function montarArea(tela, [area = "aeronautica"] = []) {
  if (area === "softwares") return montarAreaSoftwares(tela);
  if (area === "idiomas") return montarAreaIdiomas(tela);
  const voltar = H`<a class="botao-icone" href="#estudar" aria-label="Voltar para Estudar">${raw(ic.voltar)}</a>`;
  if (!Object.hasOwn(NOMES, area)) {
    tela.innerHTML = H`${voltar}<h1>Área</h1><p>Esta área ainda não está no app.</p><a class="botao-2" href="#estudar">Voltar para Estudar</a>`.s;
    return;
  }
  const x = await esperar(tela, H`${voltar}<h1>${NOMES[area]}</h1>`, carregarArea(area), "Não consegui abrir a área");
  if (!x) return;
  document.title = `${NOMES[area]} · App de Estudos`;
  const { cert } = x, feitas = cert.obrigatorias - cert.faltam.length;
  // só as escolhidas em Minhas trilhas (5.7); o certificado continua contando as obrigatórias, escolhidas ou não
  const disciplinas = escolhidas(x.disciplinas, x.config), semEscolha = x.disciplinas.some(d => d.obrigatoria && !disciplinas.includes(d));
  tela.innerHTML = H`${voltar}
    <span class="pilula-area" data-area="${area}">${NOMES[area]}</span>
    <h1>${NOMES[area]}</h1>
    <p>A certificação autodidata em ênfase aeronáutica: cada disciplina se conclui com a teoria estudada, o acerto mínimo de ${minimo} nas questões N3 e N4 e um projeto aplicado. O certificado sai quando as ${cert.obrigatorias} disciplinas obrigatórias estiverem concluídas.</p>
    ${semEscolha ? H`<p class="nota">O certificado pede as ${cert.obrigatorias} disciplinas obrigatórias. Para acompanhá-lo aqui, marque todas em Minhas trilhas.</p><a class="botao-2" href="#trilhas">Minhas trilhas</a>` : H`<section class="card" data-area="${area}">
      <p class="rotulo-numero">Certificado</p>
      ${segmentos(cert.obrigatorias, feitas)}
      <p>${cert.liberado ? "Todas as disciplinas obrigatórias estão concluídas." : `${feitas} de ${plural(cert.obrigatorias, "disciplina obrigatória concluída", "disciplinas obrigatórias concluídas")}.`}</p>
      <a class="${cert.liberado ? "botao" : "botao-2"}" href="#certificado/${area}">${cert.liberado ? "Ver o certificado" : "Como o certificado sai"}</a>
    </section>`}
    <h2>Disciplinas</h2>
    ${disciplinas.length ? H`<ul class="lista" data-area="${area}">${disciplinas.map(linhaDisciplina)}</ul>` : H`<p>Nenhuma disciplina desta área está entre as suas trilhas.</p>`}`.s;
}

// um critério de conclusão: o nome, a situação escrita e "feito" ou "falta"
const criterio = (nome, ok, texto) => H`<li class="linha criterio"${ok ? raw(" data-ok") : ""}><span class="linha-texto"><span class="linha-titulo">${nome}</span><span class="linha-sub">${texto}</span></span><span class="linha-dir">${ok ? "feito" : "falta"}</span></li>`;

const textoAcerto = a => !a.total ? "O pacote ainda não tem questões N3 e N4."
  : `${a.taxa === null ? "Nenhuma respondida ainda" : `${pct(a.taxa)} de acerto na última resposta de cada uma`}; ${a.respondidas} de ${a.total} respondidas. O mínimo é ${minimo}, com todas respondidas.`;

const secaoProjeto = d => {
  if (!d.pacote?.projeto) return H`<p class="nota">O projeto aplicado chega com o pacote da disciplina.</p>`;
  const r = d.registro, link = linkSeguro(r?.link);
  return H`<section class="card" data-projeto>
    <p class="rotulo-numero">Projeto aplicado</p>
    <h3>${d.pacote.projeto.titulo}</h3>
    <p>${d.pacote.projeto.descricao}</p>
    ${d.projeto.ok
      ? H`<p><strong>Feito em ${data(d.projeto.em)}.</strong>${link && H` <a href="${link}" target="_blank" rel="noopener">Ver o projeto</a>`}</p><button type="button" class="botao-2" data-desmarcar>Desmarcar o projeto</button>`
      : H`<form data-feito novalidate><label class="campo">Link do projeto (opcional)<input name="link" type="url" inputmode="url" autocomplete="off" placeholder="https://github.com/…"></label><p class="nota" role="alert" data-erro></p><button class="botao-2">Marcar o projeto como feito</button></form>`}
  </section>`;
};

// a página da trilha (#estudar/AER-1), aberta pela página de Estudar quando o código é de uma trilha; as de Softwares
// (#estudar/SW-1) são trilhas de projeto, com marcos (softwares-tela.js)
export async function montarTrilha(tela, codigo) {
  if (areaDoCodigo(codigo) === "softwares") return montarTrilhaProjeto(tela, codigo);
  if (areaDoCodigo(codigo) === "idiomas") return montarTrilhaIdioma(tela, codigo);
  const voltar = H`<a class="botao-icone" href="#area/aeronautica" aria-label="Voltar para a área de Aeronáutica">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, voltar, carregarArea("aeronautica"), "Não consegui abrir a disciplina");
  if (!x) return;
  const d = x.disciplinas.find(y => y.codigo === codigo);
  if (!d) {
    tela.innerHTML = H`${voltar}<h1>${codigo}</h1><p>Esta trilha ainda não está no app.</p><a class="botao-2" href="#estudar">Voltar para Estudar</a>`.s;
    return;
  }
  const nome = d.nome.replace(/ \(opcional\)$/i, "");
  document.title = `${nome} · App de Estudos`;
  tela.innerHTML = H`${voltar}
    <span class="pilula-area" data-area="aeronautica">Aeronáutica</span>
    <h1>${nome}</h1>
    <p class="nota">${codigo}${d.base ? ` · ${d.base}` : ""}${d.obrigatoria ? "" : " · opcional para o certificado"}</p>
    <a class="botao" href="#cronometro/${codigo}">Estudar agora</a>
    <div class="card"><p>Tempo estudado: <strong>${dur(d.seg)}</strong>.</p>${d.ok && H`<p><strong>Disciplina concluída em ${data(d.concluidaEm)}.</strong></p>`}</div>
    <h2>Critérios de conclusão</h2>
    <ul class="lista">
      ${criterio("Teoria estudada", d.teoria.ok, d.temPacote ? `${d.teoria.feitas} de ${plural(d.teoria.total, "unidade lida", "unidades lidas")}` : "A teoria chega com o pacote da disciplina.")}
      ${criterio(`Acerto de ${minimo} em N3 e N4`, d.acerto.ok, textoAcerto(d.acerto))}
      ${criterio("Projeto aplicado", d.projeto.ok, d.projeto.titulo ?? "O projeto chega com o pacote da disciplina.")}
    </ul>
    <div data-projeto-area>${secaoProjeto(d)}</div>
    <p class="nota" role="status" data-status></p>
    <div class="teoria" data-teoria></div>
    ${!d.temPacote && H`<p class="nota">O pacote desta disciplina ainda está sendo escrito: a teoria, as questões e o projeto chegam com ele.</p>`}`.s;
  const status = tela.querySelector("[data-status]");
  if (d.temPacote) teoria(codigo).then(t => { if (t && tela.contains(status)) tela.querySelector("[data-teoria]").innerHTML = t.s; }).catch(() => {});
  const feito = tela.querySelector("[data-feito]"), desmarcar = tela.querySelector("[data-desmarcar]");
  if (feito) feito.onsubmit = async e => {
    e.preventDefault();
    const link = String(new FormData(feito).get("link") ?? "").trim(), erro = feito.querySelector("[data-erro]");
    if (link && !linkSeguro(link)) { erro.textContent = "O link começa com https://, ou deixe em branco."; return; }
    try { await gravar("projetos", { id: codigo, trilha: codigo, feitoEm: Date.now(), ...(link && { link }) }); montarTrilha(tela, codigo); }
    catch (e2) { erro.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; }
  };
  if (desmarcar) desmarcar.onclick = async () => {
    try { await apagar("projetos", codigo); montarTrilha(tela, codigo); }
    catch (e) { status.textContent = `Não desmarcou (${e?.message || "erro"}). Tente de novo.`; }
  };
}

export async function montarCertificado(tela, [area = "aeronautica"] = []) {
  const voltar = H`<a class="botao-icone" href="#area/${area}" aria-label="Voltar para a área">${raw(ic.voltar)}</a>`;
  if (!Object.hasOwn(NOMES, area)) { tela.innerHTML = H`${voltar}<h1>Certificado</h1><p>Esta área ainda não tem certificado.</p>`.s; return; }
  const x = await esperar(tela, H`${voltar}<h1>Certificado</h1>`, carregarArea(area), "Não consegui abrir o certificado");
  if (!x) return;
  const { cert, config, disciplinas } = x;
  if (!cert.liberado) {
    tela.innerHTML = H`${voltar}<h1>Certificado</h1>
      <p>O certificado sai quando as ${cert.obrigatorias} disciplinas obrigatórias estiverem concluídas, cada uma com a teoria estudada, o acerto de ${minimo} nas questões N3 e N4 e o projeto aplicado.</p>
      ${segmentos(cert.obrigatorias, cert.obrigatorias - cert.faltam.length)}
      <h2>Ainda faltam</h2>
      <ul class="lista">${cert.faltam.map(d => H`<li><a class="linha" href="#estudar/${d.codigo}"><span class="linha-texto"><span class="linha-titulo">${d.nome}</span><span class="linha-sub">Falta: ${[!d.teoria.ok && "a teoria", !d.acerto.ok && "o acerto", !d.projeto.ok && "o projeto"].filter(Boolean).join(", ")}</span></span></a></li>`)}</ul>`.s;
    return;
  }
  const nome = config?.nomeCertificado ?? "", horas = disciplinas.filter(d => d.ok).reduce((t, d) => t + d.seg, 0);
  tela.innerHTML = H`${voltar}
    <article class="certificado" data-area="${area}">
      <p class="rotulo-numero">Certificado pessoal de estudos</p>
      <h1>Engenharia Aeronáutica, por estudo próprio</h1>
      <p>Este certificado registra que <strong data-nome-certificado>${nome || "(o seu nome)"}</strong> concluiu, por estudo próprio, as disciplinas abaixo, cada uma com a teoria estudada, o acerto de pelo menos ${minimo} nas questões de nível de prova (N3 e N4) e um projeto aplicado.</p>
      <ul class="certificado-lista">${cert.concluidas.map(d => H`<li><strong>${d.nome.replace(/ \(opcional\)$/i, "")}</strong><span>concluída em ${data(d.concluidaEm)} · ${dur(d.seg)} de estudo</span></li>`)}</ul>
      <p>${dur(horas)} de estudo registradas no App de Estudos. Emitido em ${data(cert.emitidoEm)}.</p>
      <p class="nota">É um registro pessoal do seu estudo e não substitui um certificado oficial.</p>
    </article>
    <div class="sem-impressao">
      <label class="campo">Nome no certificado<input data-nome autocomplete="name" value="${nome}"></label>
      <p class="nota" role="status" data-status></p>
      <button type="button" class="botao" data-imprimir>Imprimir ou salvar em PDF</button>
    </div>`.s;
  const campo = tela.querySelector("[data-nome]"), status = tela.querySelector("[data-status]");
  campo.onchange = async () => {
    const novo = campo.value.trim().slice(0, 80);
    try {
      await gravar("config", { ...await ler("config", "config"), id: "config", nomeCertificado: novo });
      tela.querySelector("[data-nome-certificado]").textContent = novo || "(o seu nome)";
      status.textContent = "Nome salvo neste aparelho.";
    } catch (e) { status.textContent = `Não salvou o nome (${e?.message || "erro"}). Tente de novo.`; }
  };
  tela.querySelector("[data-imprimir]").onclick = () => print();
}
