/* tela.js — a árvore da constância (3.8, D39): o card no topo de Progresso, a página #arvore (os quatro eixos, o
   próximo marco de cada um e a história) e uma linha, em Hoje e no fim da sessão, quando ela cresceu desde a última visita.
   O único dado guardado é a lista dos marcos já mostrados neste aparelho (localStorage), só para essa linha. */
import { H, plural, dataCurta, diaKey, esperar } from "../../core/util.js";
import { listar, ler } from "../../core/dados.js";
import { ESTAGIOS, medidas, aparencia, alcancados, proximos, novos, falta, valorTexto, contagem } from "./crescimento.js";
import { svgArvore } from "../../ui/arvore.js";

const CHAVE = "arvore-vistos";
const lerVistos = () => { try { const v = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(v) ? v : null; } catch { return null; } };
const marcarVistos = lista => { try { localStorage.setItem(CHAVE, JSON.stringify(lista.map(x => x.id))); } catch { /* sem armazenamento: a linha volta na próxima visita */ } };

// os números da árvore a partir dos dados que Hoje, Progresso e o fim da sessão já carregam
export const medidasDe = (x, tentativas, hoje = diaKey()) => medidas({ sessoes: x.sessoes, metas: x.metas, tentativas }, hoje);

// o card de Progresso: a árvore, o estágio, os quatro números e quanto falta para o próximo estágio
export function cartaoArvore(m) {
  const a = aparencia(m);
  return H`<section class="card arvore">${svgArvore(a)}<div class="arvore-texto"><p class="arvore-nome">${a.nome}</p><p>${contagem(m)}.</p><p class="nota">${falta(proximos(m)[0], m)}</p><a class="link" href="#arvore">Como ela cresce</a></div></section>`;
}

// a linha de Hoje, só quando há marco novo; na primeira vez neste aparelho, guarda os atuais sem avisar
export function linhaArvore(m) {
  const lista = alcancados(m), vistos = lerVistos();
  if (!vistos) { marcarVistos(lista); return ""; }
  const n = novos(lista, vistos);
  if (!n.length) return "";
  const destaque = n.filter(x => x.eixo === "dias").at(-1) ?? n.at(-1);  // a mudança de estágio vem primeiro
  const mais = n.length > 1 ? `, e mais ${plural(n.length - 1, "marco", "marcos")}` : "";
  return H`<a class="linha" href="#arvore"><span class="linha-icone arvore-mini">${svgArvore(aparencia(m), { decorativa: true })}</span><span class="linha-texto"><span class="linha-titulo">Sua árvore cresceu</span><span class="linha-sub">${destaque.titulo}${mais}</span></span></a>`;
}

const barra = f => H`<span class="barra" aria-hidden="true"><span style="width: ${Math.round(Math.min(1, Math.max(0, f)) * 100)}%"></span></span>`;

// #arvore: a árvore grande, os eixos com o próximo marco, as regras em uma frase cada e a história, do mais novo ao
// mais antigo. Abrir a página marca os marcos como vistos, e a linha de Hoje some
export async function montarArvore(tela) {
  const topo = H`<h1>Sua árvore</h1>`;
  const x = await esperar(tela, topo, Promise.all([listar("sessoes"), ler("config", "config"), listar("tentativas")]));
  if (!x) return;
  const [sessoes, config, tentativas] = x;
  const m = medidas({ sessoes, metas: config?.metas || [], tentativas }, diaKey()), a = aparencia(m), lista = alcancados(m);
  const cresceu = novos(lista, lerVistos()).length > 0;
  tela.innerHTML = H`
    ${topo}
    <section class="card arvore arvore-grande">${svgArvore(a, { cresceu })}<div class="arvore-texto"><p class="arvore-nome">${a.nome}</p><p>${ESTAGIOS[a.estagio].frase}</p></div></section>
    <h2>Como ela cresce</h2>
    <ul class="eixos">${proximos(m).map(p => H`<li class="eixo" data-eixo="${p.id}"><p class="eixo-titulo"><span>${p.nome}: ${p.parte}</span><span class="eixo-valor">${valorTexto(p, m)}</span></p>${barra(p.fracao)}<p class="nota">${falta(p, m)}</p></li>`)}</ul>
    <p class="nota">Dia de estudo é o dia com a meta cumprida; os dias se somam, sem precisar de sequência. As horas de foco são o tempo do cronômetro, sem as pausas. Vale no máximo um acerto por questão por dia. Uma questão vira fruto quando você acerta nas revisões de 1, 3 e 7 dias.</p>
    <p class="nota">A árvore nunca murcha: um dia sem estudo não tira nada dela.</p>
    <h2>História</h2>
    ${lista.length
      ? H`<ol class="historia">${[...lista].reverse().map(x => H`<li><span>${x.titulo}</span><time datetime="${x.dia}">${dataCurta(x.dia)}</time></li>`)}</ol>`
      : H`<p class="nota">O primeiro marco chega com o primeiro dia de estudo.</p>`}`.s;
  marcarVistos(lista);
}
