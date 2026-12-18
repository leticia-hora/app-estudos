/* figuras.js — o SVG de cada figura entra na página, para herdar as cores do tema (claro ou escuro); a descrição fica
   na <figure role="img">. Usado pelo leitor (3.2), pelas questões (D43) e pelos resumos dos blocos (3.9). */
const texto = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} em ${url}`); return r.text(); };

// desenha as figuras [data-fig] ainda vazias de `raiz`, buscando em <base>figuras/; sem rede e sem cache, fica a descrição
export async function desenharFiguras(raiz, base) {
  await Promise.all([...raiz.querySelectorAll("[data-fig]:empty")].map(async f => {
    try {
      f.innerHTML = await texto(base + "figuras/" + f.dataset.fig);
      f.querySelector("svg")?.setAttribute("aria-hidden", "true");
    } catch { f.textContent = f.getAttribute("aria-label"); }
  }));
}
