/* arvore.js — o desenho da árvore da constância (3.8, D39), em SVG, a partir da aparência calculada em
   app/features/arvore/crescimento.js: { estagio (0 a 7), nome, folhas, flores, frutos }.
   As cores vêm só das classes .arv-* do componentes.css (tokens). As posições saem de um sorteio com semente fixa por
   estágio: a folha 5 está sempre no mesmo lugar, então ganhar folhas não embaralha a copa.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw, plural } from "../core/util.js";

const CX = 120, CHAO = 200;

// copa em círculos [cx, cy, r]; tronco com a largura na base e no topo e a altura do topo, da arvoreta em diante
const FORMAS = [null, null, null,
  { base: 7, topo: 3.5, y: 138, copa: [[120, 124, 26], [102, 134, 15], [138, 134, 15]] },
  { base: 10, topo: 5, y: 128, copa: [[120, 108, 32], [97, 122, 21], [143, 122, 21], [120, 90, 20]] },
  { base: 13, topo: 6, y: 120, copa: [[120, 98, 38], [90, 114, 25], [150, 114, 25], [104, 78, 23], [136, 78, 23]] },
  { base: 16, topo: 7, y: 114, copa: [[120, 90, 44], [84, 108, 29], [156, 108, 29], [98, 68, 28], [142, 68, 28], [120, 52, 22]] },
  { base: 19, topo: 8, y: 110, copa: [[120, 84, 50], [78, 104, 33], [162, 104, 33], [94, 60, 31], [146, 60, 31], [120, 42, 24], [58, 122, 19], [182, 122, 19]] },
];
// a "câmera" de cada estágio, na mesma proporção de 240 × 220 e com o chão no mesmo lugar: a semente aparece de perto
// e o enquadramento abre conforme a árvore cresce, para ela encher o card sem perder a ideia de crescimento
const VISTAS = ["72 124 96 88", "72 124 96 88", "60 102 120 110", "49 82 142 130", "37 60 166 152", "29 45 182 167", "16 22 208 190", "0 0 240 220"];
// flores e frutos dividem uma lista de vagas: o fruto k fica na vaga 2k e a flor k na vaga 2k + 1, então um não cai em
// cima do outro e ganhar uma flor não move os frutos. A lógica limita quantos aparecem (CABE em crescimento.js)
const VAGAS = 32;

// sorteio com semente (mulberry32): sempre a mesma sequência para a mesma semente
function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = v => Math.round(v * 10) / 10;
const dentro = (copa, x, y, folga) => copa.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= (r - folga) ** 2);
const longe = (pts, x, y, d) => pts.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 >= d * d);

// `quantos` pontos dentro da copa (a `folga` da borda), a pelo menos `dist` uns dos outros; para na tentativa 4000
function pontos(copa, quantos, semente, folga, dist) {
  const r = sorteio(semente), pts = [];
  const xs = copa.map(c => [c[0] - c[2], c[0] + c[2]]).flat(), ys = copa.map(c => [c[1] - c[2], c[1] + c[2]]).flat();
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  for (let i = 0; pts.length < quantos && i < 4000; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), giro = Math.round(r() * 180) - 90;
    if (dentro(copa, x, y, folga) && longe(pts, x, y, dist)) pts.push([n1(x), n1(y), giro]);
  }
  return pts;
}

const folha = ([x, y, g], rx = 5, ry = 2.6) => H`<ellipse class="arv-folha" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${g} ${x} ${y})"/>`;
const flor = ([x, y]) => H`<circle class="arv-flor" cx="${x}" cy="${y}" r="3.4"/><circle class="arv-miolo" cx="${x}" cy="${y}" r="1.3"/>`;
const fruto = ([x, y]) => H`<path class="arv-galho" stroke-width="1.2" d="M${x} ${n1(y - 4.4)}l1.2 -2.6"/><circle class="arv-fruto" cx="${x}" cy="${y}" r="4.6"/><circle class="arv-miolo" cx="${n1(x - 1.6)}" cy="${n1(y - 1.6)}" r="1.1"/>`;
// o chão cabe inteiro no enquadramento de cada estágio
const CHAO_RX = [40, 40, 50, 60, 66, 70, 74, 74];
const chao = e => H`<ellipse class="arv-chao" cx="${CX}" cy="${CHAO + 3}" rx="${CHAO_RX[e]}" ry="${n1(CHAO_RX[e] / 8.2)}"/>`;

// o texto para o leitor de tela: "Árvore jovem, com 18 folhas, 4 flores e 2 frutos."
export function descrever(a) {
  if (a.estagio === 0) return "Semente plantada.";
  const partes = [plural(a.folhas, "folha", "folhas"), a.flores && plural(a.flores, "flor", "flores"), a.frutos && plural(a.frutos, "fruto", "frutos")].filter(Boolean);
  return `${a.nome}, com ${partes.length > 1 ? `${partes.slice(0, -1).join(", ")} e ${partes.at(-1)}` : partes[0]}.`;
}

// o SVG; `cresceu` liga o movimento suave de crescimento (some com prefers-reduced-motion); `decorativa` esconde do
// leitor de tela, quando o texto ao lado já diz o mesmo
export function svgArvore(a, { cresceu = false, decorativa = false } = {}) {
  const e = Math.max(0, Math.min(7, a.estagio | 0)), f = FORMAS[e];
  const rotulo = descrever(a), acesso = decorativa ? raw(' aria-hidden="true" focusable="false"') : H` role="img" aria-label="${rotulo}"`;
  let corpo;
  if (e === 0) corpo = H`<ellipse class="arv-semente" cx="${CX}" cy="193" rx="8" ry="5.5" transform="rotate(-18 ${CX} 193)"/>${chao(0)}`;
  else if (e === 1) corpo = H`${chao(1)}<path class="arv-caule" stroke-width="2.6" d="M120 200C120 192 121 186 120 180"/>${[[113.5, 178, -28], [126.5, 178, 28]].slice(0, a.folhas).map(p => folha(p, 7, 3.6))}`;
  else if (e === 2) corpo = H`${chao(2)}<path class="arv-caule" stroke-width="3.2" d="M120 200C119 186 122 174 120 158"/>${[[112, 184, -30], [128, 176, 30], [112, 168, -35], [127, 160, 30]].slice(0, a.folhas).map(p => folha(p, 8, 4))}`;
  else {
    const { base, topo, y, copa } = f;
    const tronco = `M${CX - base / 2} ${CHAO}Q${CX - topo / 2 - 1} ${(CHAO + y) / 2} ${CX - topo / 2} ${y}L${CX + topo / 2} ${y}Q${CX + topo / 2 + 1} ${(CHAO + y) / 2} ${CX + base / 2} ${CHAO}Z`;
    const galhos = copa.slice(1).map(([cx, cy]) => H`<path class="arv-galho" stroke-width="${n1(topo * 0.7)}" d="M${CX} ${y + 12}L${cx} ${cy}"/>`);
    const vagas = pontos(copa, VAGAS, 900 + e, 5, 10), par = k => vagas.filter((_, i) => i % 2 === k);
    corpo = H`${chao(e)}<path class="arv-tronco" d="${tronco}"/>${galhos}${copa.map(([cx, cy, r]) => H`<circle class="arv-copa" cx="${cx}" cy="${cy}" r="${r}"/>`)}${
      pontos(copa, a.folhas, 500 + e, 3, 7).map(p => folha(p))}${par(1).slice(0, a.flores).map(flor)}${par(0).slice(0, a.frutos).map(fruto)}`;
  }
  return H`<svg class="arvore-svg${cresceu ? " arvore-cresceu" : ""}" viewBox="${VISTAS[e]}"${acesso}><title>${rotulo}</title>${corpo}</svg>`;
}
