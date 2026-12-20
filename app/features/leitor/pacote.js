/* pacote.js — o pacote de conteúdo no leitor (3.2): o Markdown das unidades vira HTML, a ordem das unidades e a
   próxima a ler. Lógica pura, sem DOM e sem rede, testada no Node. Formato em conteudo/LEIAME.md. */
import { esc } from "../../core/util.js";

// a área de cada código: as trilhas do Bloco 5 (AER-1, SW-2, ID-3) pelo prefixo; as disciplinas da EESC, o resto (5.2)
const AREAS = { AER: "aeronautica", SW: "softwares", ID: "idiomas" };
export const areaDoCodigo = codigo => AREAS[String(codigo).split("-")[0]] ?? "eesc";
export const ehTrilha = codigo => areaDoCodigo(codigo) !== "eesc";
export const pastaPacote = codigo => `conteudo/${areaDoCodigo(codigo)}/${codigo}/`;

export const FIGURA = /^!\[([^\]]*)\]\(\.\.\/figuras\/([\w-]+\.svg)\)$/;

// texto de uma linha: $…$ vira fórmula (o código TeX fica como texto até o KaTeX desenhar); **…** vira negrito.
// A pontuação logo depois da fórmula fica presa a ela, para não começar a linha seguinte
export const linha = s => s.split(/(\$[^$]+\$[,.;:)]*)/).map((p, i) => {
  if (i % 2 === 0) return esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const fim = p.lastIndexOf("$"), tex = p.slice(0, fim + 1), pont = p.slice(fim + 1);
  const f = `<span class="tex" data-tex="${esc(tex.slice(1, -1))}">${esc(tex)}</span>`;
  return pont ? `<span class="tex-junto">${f}${esc(pont)}</span>` : f;
}).join("");

// só o pedaço de Markdown do conteudo/LEIAME.md: parágrafo, ## subtítulo, lista com "- " (e um nível dentro dela, com
// "  - "), **negrito**, $…$, $$…$$ e figura
export function markdown(texto) {
  const saida = [];
  let par = [], lista = [];  // lista: [{ texto, filhos: [texto] }]
  const fecharPar = () => { if (par.length) saida.push(`<p>${linha(par.join(" "))}</p>`); par = []; };
  const item = x => `<li>${linha(x.texto)}${x.filhos.length ? `<ul>${x.filhos.map(f => `<li>${linha(f)}</li>`).join("")}</ul>` : ""}</li>`;
  const fecharLista = () => { if (lista.length) saida.push(`<ul>${lista.map(item).join("")}</ul>`); lista = []; };
  const fechar = () => { fecharPar(); fecharLista(); };
  const linhas = texto.replace(/\r/g, "").split("\n");
  for (let i = 0; i < linhas.length; i++) {
    const l = linhas[i].trim();
    let m;
    if (lista.length && /^\s{2,}- /.test(linhas[i])) { lista.at(-1).filhos.push(l.slice(2)); continue; }  // item dentro do anterior
    if (!l) fechar();
    else if (l.startsWith("$$")) {  // fórmula destacada, numa linha ou em várias
      fechar();
      let tex = l.slice(2);
      while (!tex.trimEnd().endsWith("$$") && i + 1 < linhas.length) tex += "\n" + linhas[++i];
      tex = tex.trimEnd().slice(0, -2).trim();
      saida.push(`<div class="tex" data-tex="${esc(tex)}" data-bloco>${esc("$$" + tex + "$$")}</div>`);
    } else if (l.startsWith("## ")) { fechar(); saida.push(`<h2>${linha(l.slice(3))}</h2>`); }
    else if ((m = l.match(FIGURA))) { fechar(); saida.push(`<figure class="figura" role="img" aria-label="${esc(m[1])}" data-fig="${esc(m[2])}"></figure>`); }
    else if (l.startsWith("- ")) { fecharPar(); lista.push({ texto: l.slice(2), filhos: [] }); }
    else { fecharLista(); par.push(l); }
  }
  fechar();
  return saida.join("\n");
}

// as figuras que o texto usa
export const figuras = texto => texto.split("\n").map(l => l.trim().match(FIGURA)?.[2]).filter(Boolean);

// as unidades em ordem, com o tópico e a posição dentro dele ("Unidade k de n")
export const unidades = pacote => pacote.topicos.flatMap(t => t.unidades.map((u, i) => ({ ...u, topico: t.titulo, k: i + 1, n: t.unidades.length })));

// a primeira unidade ainda não lida, ou null; `lidas` é um Set com os ids das unidades
export const proxima = (pacote, lidas) => unidades(pacote).find(u => !lidas.has(u.id)) ?? null;

// o registro de leitura de uma unidade (loja "leitura"); o id junta o pacote e a unidade
export const idLeitura = (pacote, unidade) => `${pacote}:${unidade}`;
