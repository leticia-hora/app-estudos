/* rotas.js — rotas por hash (#nome/param…): o Pages é estático e o app mora numa subpasta.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H } from "./util.js";
import { montar as montarDados } from "../features/dados/tela.js";
import { montarEstudar, montarCatalogo } from "../features/disciplinas/tela.js";
import { montarCronometro, montarSessao } from "../features/cronometro/tela.js";
import { montarProgresso } from "../features/constancia/tela.js";
import { montarHoje } from "../features/hoje/tela.js";
import { montarUnidade } from "../features/leitor/tela.js";
import { montarResumo, montarLista } from "../features/blocos/tela.js";
import { montarRevisoes } from "../features/revisoes/tela.js";
import { montarPratica, montarErros } from "../features/revisoes/pratica-tela.js";
import { montarArvore } from "../features/arvore/tela.js";
import { montarNotas } from "../features/notas/tela.js";
import { montarDesempenho } from "../features/desempenho/tela.js";
import { montarResumos } from "../features/desempenho/resumos-tela.js";
import { montarFoco } from "../features/desempenho/foco-tela.js";
import { montarArea, montarCertificado } from "../features/areas/tela.js";
import { montarNivelamento, montarVocabulario } from "../features/idiomas/tela.js";
import { montarCompetencias } from "../features/competencias/tela.js";
import { montarMinhasTrilhas } from "../features/disciplinas/minhas-tela.js";
import { montarCantinho, INICIO } from "../features/cantinho/tela.js";
import { vitrine } from "../ui/componentes.js";

// as quatro abas do docs/DESIGN.md e as telas de dentro delas (`aba`); quem não tem `montar` ainda está em construção
export const rotas = {
  hoje: { titulo: "Hoje", montar: montarHoje },
  estudar: { titulo: "Estudar", montar: montarEstudar },  // #estudar/<CÓDIGO> abre a página da disciplina, ou a da trilha (AER-1)
  revisoes: { titulo: "Revisões", montar: montarRevisoes },
  pratica: { titulo: "Prática intercalada", aba: "revisoes", montar: montarPratica },
  erros: { titulo: "Caderno de erros", aba: "revisoes", montar: montarErros },  // #erros/<CÓDIGO> abre na disciplina
  progresso: { titulo: "Progresso", montar: montarProgresso },
  cronometro: { titulo: "Cronômetro", aba: "hoje", montar: montarCronometro },  // #cronometro/<CÓDIGO> já escolhe a disciplina
  sessao: { titulo: "Sessão", aba: "progresso", montar: montarSessao },  // #sessao/nova ou #sessao/<id>
  arvore: { titulo: "Sua árvore", aba: "progresso", montar: montarArvore },  // a árvore da constância (3.8)
  desempenho: { titulo: "Desempenho", aba: "progresso", montar: montarDesempenho },  // o acerto nas questões (4.2)
  resumos: { titulo: "Resumos", aba: "progresso", montar: montarResumos },  // #resumos/<dia|semana|mes>/<data> (4.3)
  foco: { titulo: "Tempo de foco ideal", aba: "progresso", montar: montarFoco },  // a duração que rende mais (4.5)
  competencias: { titulo: "Mapa de competências", aba: "progresso", montar: montarCompetencias },  // as competências-chave num só gráfico (5.5)
  dados: { titulo: "Seus dados", aba: "progresso", montar: montarDados },
  catalogo: { titulo: "Catálogo da EESC", aba: "estudar", montar: montarCatalogo },
  trilhas: { titulo: "Minhas trilhas", aba: "estudar", montar: montarMinhasTrilhas },  // as trilhas que aparecem no app (5.7)
  area: { titulo: "Área", aba: "estudar", montar: montarArea },  // #area/aeronautica (5.2), #area/softwares (5.3) e #area/idiomas (5.4)
  certificado: { titulo: "Certificado", aba: "estudar", montar: montarCertificado },  // #certificado/aeronautica (5.2)
  nivelamento: { titulo: "Teste de nivelamento", aba: "estudar", montar: montarNivelamento },  // #nivelamento/ID-1 (5.4)
  vocabulario: { titulo: "Vocabulário", aba: "estudar", montar: montarVocabulario },  // #vocabulario/ID-1: os cartões de hoje (5.4)
  unidade: { titulo: "Unidade", aba: "estudar", montar: montarUnidade },  // #unidade/<CÓDIGO>/<id da unidade>
  resumo: { titulo: "Resumo do bloco", aba: "estudar", montar: montarResumo },  // #resumo/<CÓDIGO>/<bloco> (3.9)
  lista: { titulo: "Lista do bloco", aba: "estudar", montar: montarLista },  // #lista/<CÓDIGO>/<bloco> (3.9)
  notas: { titulo: "Notas", aba: "estudar", montar: montarNotas },  // #notas/<CÓDIGO>: as avaliações e a média (4.1)
  componentes: { titulo: "Componentes", montar: vitrine },  // conferência do design, fora das abas
  // o Cantinho do Vitor (D45): um portal para outro mundo, com a paleta própria e sem as abas (data-mundo no <body>)
  vitor: { titulo: "Cantinho do Vitor", mundo: "vitor", montar: montarCantinho },  // #vitor/estudar e #vitor/trilha
};

// as telas que só mostram dados, sem formulário em curso: desenhadas de novo quando chegam dados de outro aparelho (5.6)
const REMONTAVEIS = new Set(["hoje", "estudar", "progresso", "desempenho", "resumos", "foco", "arvore", "competencias", "area"]);
let mostrarAtual = null;
export function remontar() {
  if (mostrarAtual && REMONTAVEIS.has(lerRota(location.hash).nome) && !document.activeElement?.matches?.("input, select, textarea")) mostrarAtual();
}

// "#nome/a/b" → { nome, params: ["a", "b"] }; vazio, desconhecido ou malformado → Hoje
export function lerRota(hash) {
  try {
    const [nome, ...params] = hash.replace(/^#/, "").split("/").map(decodeURIComponent);
    if (Object.hasOwn(rotas, nome)) return { nome, params };
  } catch { /* escape % malformado */ }
  return { nome: "hoje", params: [] };
}

// mostra a rota atual em `tela`, marca a aba ativa em `abas` e acompanha as trocas de hash. Uma rota com `mundo` troca
// a paleta e esconde as abas (data-mundo no <body>). Sem hash, abre onde este aparelho pediu ("Abrir o app no cantinho")
export function iniciarRotas(tela, abas) {
  try { const inicio = localStorage.getItem(INICIO); if (!location.hash && inicio && lerRota("#" + inicio).nome !== "hoje") history.replaceState(null, "", "#" + inicio); } catch { /* sem armazenamento local */ }
  const mostrar = () => {
    const { nome, params } = lerRota(location.hash), { titulo, texto, link, aba = nome, montar, mundo = "" } = rotas[nome];
    if (document.body.dataset.mundo !== mundo) { if (mundo) document.body.dataset.mundo = mundo; else delete document.body.dataset.mundo; }
    if (montar) montar(tela, params);
    else tela.innerHTML = H`<p class="nota">Em construção</p><h1>${titulo}</h1><p>${texto}</p>${link && H`<p><a class="link" href="${link[0]}">${link[1]}</a></p>`}`.s;
    for (const a of abas.querySelectorAll("a")) {
      if (a.hash === "#" + aba) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = `${titulo} · App de Estudos`;
  };
  mostrarAtual = mostrar;
  addEventListener("hashchange", () => { mostrar(); scrollTo(0, 0); tela.focus({ preventScroll: true }); });
  mostrar();
}
