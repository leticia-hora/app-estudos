/* rotas.js — rotas por hash (#nome/param…): o Pages é estático e o app mora numa subpasta.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H } from "./util.js";
import { montar as montarDados } from "../features/dados/tela.js";
import { montarEstudar, montarCatalogo } from "../features/disciplinas/tela.js";
import { montarCronometro, montarSessao } from "../features/cronometro/tela.js";
import { montarProgresso } from "../features/constancia/tela.js";
import { montarHoje } from "../features/hoje/tela.js";
import { montarUnidade } from "../features/leitor/tela.js";
import { montarRevisoes } from "../features/revisoes/tela.js";
import { montarPratica, montarErros } from "../features/revisoes/pratica-tela.js";
import { montarArvore } from "../features/arvore/tela.js";
import { vitrine } from "../ui/componentes.js";

// as quatro abas do docs/DESIGN.md e as telas de dentro delas (`aba`); quem não tem `montar` ainda está em construção
export const rotas = {
  hoje: { titulo: "Hoje", montar: montarHoje },
  estudar: { titulo: "Estudar", montar: montarEstudar },  // #estudar/<CÓDIGO> abre a página da disciplina
  revisoes: { titulo: "Revisões", montar: montarRevisoes },
  pratica: { titulo: "Prática intercalada", aba: "revisoes", montar: montarPratica },
  erros: { titulo: "Caderno de erros", aba: "revisoes", montar: montarErros },
  progresso: { titulo: "Progresso", montar: montarProgresso },
  cronometro: { titulo: "Cronômetro", aba: "hoje", montar: montarCronometro },  // #cronometro/<CÓDIGO> já escolhe a disciplina
  sessao: { titulo: "Sessão", aba: "progresso", montar: montarSessao },  // #sessao/nova ou #sessao/<id>
  arvore: { titulo: "Sua árvore", aba: "progresso", montar: montarArvore },  // a árvore da constância (3.8)
  dados: { titulo: "Seus dados", aba: "progresso", montar: montarDados },
  catalogo: { titulo: "Catálogo da EESC", aba: "estudar", montar: montarCatalogo },
  unidade: { titulo: "Unidade", aba: "estudar", montar: montarUnidade },  // #unidade/<CÓDIGO>/<id da unidade>
  componentes: { titulo: "Componentes", montar: vitrine },  // conferência do design, fora das abas
};

// "#nome/a/b" → { nome, params: ["a", "b"] }; vazio, desconhecido ou malformado → Hoje
export function lerRota(hash) {
  try {
    const [nome, ...params] = hash.replace(/^#/, "").split("/").map(decodeURIComponent);
    if (Object.hasOwn(rotas, nome)) return { nome, params };
  } catch { /* escape % malformado */ }
  return { nome: "hoje", params: [] };
}

// mostra a rota atual em `tela`, marca a aba ativa em `abas` e acompanha as trocas de hash
export function iniciarRotas(tela, abas) {
  const mostrar = () => {
    const { nome, params } = lerRota(location.hash), { titulo, texto, link, aba = nome, montar } = rotas[nome];
    if (montar) montar(tela, params);
    else tela.innerHTML = H`<p class="nota">Em construção</p><h1>${titulo}</h1><p>${texto}</p>${link && H`<p><a class="link" href="${link[0]}">${link[1]}</a></p>`}`.s;
    for (const a of abas.querySelectorAll("a")) {
      if (a.hash === "#" + aba) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = `${titulo} · App de Estudos`;
  };
  addEventListener("hashchange", () => { mostrar(); scrollTo(0, 0); tela.focus({ preventScroll: true }); });
  mostrar();
}
