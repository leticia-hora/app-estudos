/* tela.js — o mapa de competências (5.5, AD01, #competencias): as competências-chave num só gráfico, cada uma com o nome, a
   porcentagem e a barra na cor da área, e, ao tocar, as fontes de onde a porcentagem vem. */
import { H, raw, ic, esperar } from "../../core/util.js";
import { listar, ler } from "../../core/dados.js";
import { barra } from "../../ui/componentes.js";
import { carregarTrilhas } from "../disciplinas/catalogo.js";
import { carregarPacote } from "../leitor/tela.js";
import { areaDoCodigo, pastaPacote } from "../leitor/pacote.js";
import { questoesDo } from "../areas/tela.js";
import { pct } from "../desempenho/desempenho.js";
import { fontePacote, fonteProjeto, fonteIdioma, fonteVazia, mapa } from "./competencias.js";
import { competenciasEscolhidas } from "../disciplinas/minhas.js";

const json = async url => { const r = await fetch(url); return r.ok ? r.json() : null; };

// as competências com as fontes de cada uma: da EESC, as disciplinas matriculadas ou já estudadas (com leitura ou resposta)
// que têm pacote; as trilhas de Aeronáutica, Softwares e Idiomas citadas no conteudo/competencias.json
async function carregar() {
  const [def0, tr, leituras, tentativas, marcos, testes, vocabulario, disciplinas, config] = await Promise.all([json("conteudo/competencias.json"), carregarTrilhas(),
    listar("leitura"), listar("tentativas"), listar("marcos"), listar("nivelamentos"), listar("vocabulario"), listar("disciplinas"), ler("config", "config")]);
  if (!def0) throw new Error("faltou o conteudo/competencias.json");
  const def = competenciasEscolhidas(def0, tr.trilhas, config);  // só as trilhas escolhidas em Minhas trilhas (5.7)
  const nomes = new Map(tr.trilhas.map(t => [t.codigo, t.nome]));
  const doPacote = async (cod, nome) => {
    const pacote = await carregarPacote(cod).catch(() => null);
    return pacote && fontePacote(cod, nome ?? pacote.titulo, pacote, await questoesDo(cod, pacote), leituras, tentativas);
  };
  const eesc = [...new Set([...disciplinas.filter(d => d.matriculada && !d.apagado).map(d => d.codigo ?? d.id), ...leituras.map(l => l.pacote), ...tentativas.map(t => t.pacote)])]
    .filter(c => c && areaDoCodigo(c) === "eesc").sort();
  const fontes = { eesc: (await Promise.all(eesc.map(c => doPacote(c)))).filter(Boolean) };
  await Promise.all([...new Set(def.competencias.flatMap(c => c.fontes))].filter(f => f !== "eesc").map(async cod => {
    const nome = nomes.get(cod) ?? cod, area = areaDoCodigo(cod);
    if (area === "softwares") { const trilha = await json(pastaPacote(cod) + "trilha.json").catch(() => null); fontes[cod] = trilha ? fonteProjeto(cod, nome, trilha, marcos) : fonteVazia(cod, nome); }
    else if (area === "idiomas") { const idioma = await json(pastaPacote(cod) + "idioma.json").catch(() => null); fontes[cod] = idioma ? fonteIdioma(cod, nome, idioma, testes, vocabulario) : fonteVazia(cod, nome); }
    else fontes[cod] = (await doPacote(cod, nome)) || fonteVazia(cod, nome);
  }));
  return mapa(def, fontes);
}

const valor = f => f.fracao == null ? "em preparação" : pct(f.fracao);
const fonte = f => H`<li><p class="fonte-topo"><strong>${f.nome}</strong><span>${f.fracao == null ? "" : pct(f.fracao)}</span></p><p class="nota">${f.codigo} · ${f.texto}</p></li>`;
const competencia = c => H`<li class="competencia" data-area="${c.area}"${c.fracao == null ? raw(" data-vazia") : ""}><details>
  <summary class="competencia-topo"><span class="eixo-titulo"><span>${c.nome}</span><span class="eixo-valor">${valor(c)}</span></span>${barra(c.fracao ?? 0)}</summary>
  <ul class="fontes">${c.fontes.length ? c.fontes.map(fonte) : H`<li class="nota">${c.porDisciplinas ? "As disciplinas da EESC com pacote entram aqui quando você marca a matrícula ou estuda uma delas." : "Nenhuma fonte desta competência está no app ainda."}</li>`}</ul>
</details></li>`;

export async function montarCompetencias(tela) {
  const voltar = H`<a class="botao-icone" href="#progresso" aria-label="Voltar para Progresso">${raw(ic.voltar)}</a>`;
  const lista = await esperar(tela, H`${voltar}<h1>Mapa de competências</h1>`, carregar(), "Não consegui montar o mapa");
  if (!lista) return;
  document.title = "Mapa de competências · App de Estudos";
  tela.innerHTML = H`${voltar}
    <h1>Mapa de competências</h1>
    <p>O progresso em cada competência-chave, a partir do que você estudou e acertou. Toque numa competência para ver de onde vem a porcentagem.</p>
    <section class="card" aria-label="As competências"><ul class="competencias">${lista.map(competencia)}</ul></section>
    <h2>Como a conta é feita</h2>
    <p class="nota">Cada competência é a média das fontes dela que já estão no app. Num pacote de disciplina, vale a média entre as unidades lidas e as questões com a última resposta certa; numa trilha de projeto, os marcos feitos; numa trilha de idioma com teste de nivelamento, o nível do último teste (o último nível vale 100%) e, sem teste, as palavras que já chegaram aos 14 dias nas revisões. Fundamentos de engenharia junta as disciplinas da EESC que você cursa ou já estudou.</p>`.s;
}
