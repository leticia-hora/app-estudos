/* rotas.js — rotas por hash (#nome/param…): o Pages é estático e o app mora numa subpasta.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H } from "./util.js";

// as quatro abas do docs/DESIGN.md; cada uma ganha a sua tela nas próximas etapas
export const rotas = {
  hoje: { titulo: "Hoje", texto: "O “Continue de onde parou”, a sua semana e o que estudar hoje." },
  estudar: { titulo: "Estudar", texto: "As disciplinas da EESC e as trilhas de Aeronáutica, Softwares e Idiomas." },
  revisoes: { titulo: "Revisões", texto: "As revisões do dia, em 1, 3, 7, 14 e 30 dias." },
  progresso: { titulo: "Progresso", texto: "Tempo de estudo, constância, notas e desempenho." },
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
    const { nome } = lerRota(location.hash), { titulo, texto } = rotas[nome];
    tela.innerHTML = H`<p class="em-construcao">Em construção</p><h1>${titulo}</h1><p>${texto}</p>`.s;
    for (const a of abas.querySelectorAll("a")) {
      if (a.hash === "#" + nome) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = `${titulo} · App de Estudos`;
  };
  addEventListener("hashchange", () => { mostrar(); scrollTo(0, 0); tela.focus({ preventScroll: true }); });
  mostrar();
}
