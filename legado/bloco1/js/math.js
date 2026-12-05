"use strict";
/* math.js — fórmulas com KaTeX 0.16.11: JS do cdnjs, CSS com fontes embutidas como arquivo próprio.
   Uso: <span data-tex="..."></span> (em linha) ou <div data-tex="..." data-bloco></div> (destacada). */
{
  const JS = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/katex.min.js";
  let carregando = null;
  function carregar() {
    if (window.katex) return Promise.resolve(window.katex);
    if (carregando) return carregando;
    carregando = new Promise((ok, falha) => {
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "css/katex.css";
      document.head.appendChild(l);
      const s = document.createElement("script");
      s.src = JS; s.async = true;
      s.onload = () => window.katex ? ok(window.katex) : falha(new Error("KaTeX ausente"));
      s.onerror = () => { carregando = null; falha(new Error("KaTeX não carregou")); };
      document.head.appendChild(s);
    });
    return carregando;
  }
  async function render(raiz = document) {
    const els = [...raiz.querySelectorAll("[data-tex]:not([data-ok])")];
    if (!els.length) return 0;
    try {
      const k = await carregar();
      for (const e of els) {
        k.render(e.dataset.tex, e, { displayMode: e.hasAttribute("data-bloco"), throwOnError: false, output: "htmlAndMathml" });
        e.dataset.ok = "1";
      }
      return els.length;
    } catch (err) {
      for (const e of els) { e.textContent = e.dataset.tex; e.classList.add("tex-falhou"); }
      return -1;
    }
  }
  window.Mat = { render, carregar };
}
