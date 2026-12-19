/* graficos.js — os gráficos dos resumos (4.3): as barras da semana e o mapa de calor do mês, em SVG próprio, só com
   classes (as cores vêm dos tokens, em componentes.css). Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, plural, dur, dia, diaKey, deDia } from "../core/util.js";

const NOMES = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];

// o tom do dia no mapa de calor: 0 sem estudo, 1 até metade da meta, 2 abaixo da meta, 3 meta cumprida, 4 o dobro ou mais
export const tom = d => !d.seg ? 0 : d.seg < d.meta * 30 ? 1 : d.seg < d.meta * 60 ? 2 : d.seg < d.meta * 120 ? 3 : 4;

// as barras da semana (seg a dom): o tempo de cada dia e, tracejada, a meta daquele dia
export function graficoSemana(dias, hoje = diaKey()) {
  const passo = 320 / 7, larg = 26, base = 124, alto = 92;
  const max = Math.max(1, ...dias.map(d => Math.max(d.seg, d.meta * 60)));
  const rotulo = `Tempo de estudo por dia: ${dias.map((d, i) => `${NOMES[i]}, ${dur(d.seg)}`).join("; ")}.`;
  return H`<svg class="grafico" viewBox="0 0 320 150" role="img" aria-label="${rotulo}">${dias.map((d, i) => {
    const meio = i * passo + passo / 2, h = Math.round(d.seg / max * alto), ym = Math.round(base - d.meta * 60 / max * alto);
    return H`<g class="${d.dia === hoje ? "hoje" : d.dia > hoje ? "futuro" : ""}">
      ${h > 0 && H`<rect class="gr-barra" x="${meio - larg / 2}" y="${base - h}" width="${larg}" height="${h}" rx="4"/>`}
      <line class="gr-meta" x1="${meio - larg / 2 - 4}" x2="${meio + larg / 2 + 4}" y1="${ym}" y2="${ym}"/>
      ${d.seg > 0 && H`<text class="gr-valor" x="${meio}" y="${Math.min(base - h, ym) - 6}">${dur(d.seg)}</text>`}
      <text class="gr-dia" x="${meio}" y="${base + 20}">${NOMES[i]}</text>
    </g>`;
  })}</svg>`;
}

// o mapa de calor do mês, numa grade que começa na segunda: cada dia no tom do tempo estudado, com o número do dia
export function mapaDeCalor(dias, hoje = diaKey()) {
  const vazios = (deDia(dias[0].dia).getDay() + 6) % 7, lado = 38, vao = 6, topo = 22;
  const linhas = Math.ceil((vazios + dias.length) / 7), altura = topo + linhas * lado + (linhas - 1) * vao;
  const estudo = dias.filter(d => tom(d) >= 3).length;
  return H`<svg class="grafico calor" viewBox="0 0 ${7 * lado + 6 * vao} ${altura}" role="img" aria-label="${`Mapa de calor do mês: ${plural(estudo, "dia", "dias")} com a meta cumprida, de ${dias.length}.`}">
    ${NOMES.map((n, i) => H`<text class="gr-dia" x="${i * (lado + vao) + lado / 2}" y="14">${n[0].toUpperCase()}</text>`)}
    ${dias.map((d, i) => {
      const p = vazios + i, x = p % 7 * (lado + vao), y = topo + Math.floor(p / 7) * (lado + vao), t = d.dia > hoje ? "futuro" : tom(d);
      return H`<g><title>${dia(d.dia)}: ${d.dia > hoje ? "ainda não chegou" : dur(d.seg)}</title>
        <rect class="calor-${t}${d.dia === hoje ? " hoje" : ""}" x="${x}" y="${y}" width="${lado}" height="${lado}" rx="8"/>
        <text class="calor-num${t === "futuro" ? " depois" : t >= 3 ? " forte" : ""}" x="${x + lado / 2}" y="${y + lado / 2 + 4}">${Number(d.dia.slice(8))}</text></g>`;
    })}</svg>`;
}

export const legendaCalor = H`<svg class="grafico calor-legenda" viewBox="0 0 220 24" aria-hidden="true"><text class="gr-dia gr-inicio" x="0" y="16">menos</text>${
  [0, 1, 2, 3, 4].map(t => H`<rect class="calor-${t}" x="${54 + t * 24}" y="2" width="20" height="20" rx="5"/>`)}<text class="gr-dia gr-fim" x="220" y="16">mais</text></svg>`;
