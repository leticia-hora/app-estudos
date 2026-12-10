/* formulas.js — desenha as fórmulas com o KaTeX 0.16.11 de app/vendor/katex/, carregado só quando a tela tem fórmula.
   Marcação: <span class="tex" data-tex="…"> na linha, ou <div class="tex" data-tex="…" data-bloco> destacada.
   Se o KaTeX não carregar, fica o código TeX escrito. Nada de DOM no topo do módulo. */
export const KATEX = "app/vendor/katex/";

let carregando = null;
function carregar() {
  return carregando ??= new Promise((ok, falha) => {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = KATEX + "katex.min.css";
    const s = document.createElement("script");
    s.src = KATEX + "katex.min.js";
    s.onload = () => window.katex ? ok(window.katex) : falha(new Error("KaTeX ausente"));
    s.onerror = () => { carregando = null; s.remove(); falha(new Error("KaTeX não carregou")); };
    document.head.append(l, s);
  });
}

export async function desenharFormulas(raiz) {
  const els = [...raiz.querySelectorAll("[data-tex]:not([data-ok])")];
  if (!els.length) return;
  try {
    const k = await carregar();
    for (const e of els) {
      k.render(e.dataset.tex, e, { displayMode: e.hasAttribute("data-bloco"), throwOnError: false, output: "htmlAndMathml" });
      e.dataset.ok = "1";
    }
  } catch { /* fica o TeX escrito */ }
}
