/* janela.js — a cena da janela da Letícia (D46): a vista de um assento na janela de um jato executivo, com a asa e o
   winglet, em SVG. Dois tempos: "chuva" (no pátio, chovendo, com a torre de controle, as luzes azuis da pista de táxi e as
   gotas no vidro) e "ceu" (em voo, acima das nuvens). O céu segue a hora do aparelho: madrugada, manhã, tarde, fim de tarde
   e noite. As cores vêm só das classes .jan-* (app/ui/janela.css), que leem os tokens --jan-* de tokens.css; o movimento
   (nuvens, chuva, luzes piscando, o avião ao longe) também é do CSS e desliga com prefers-reduced-motion.
   As estrelas e as gotas saem de um sorteio com semente fixa: a cena é a mesma a cada visita.
   Nada de DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw } from "../core/util.js";

export const PERIODOS = { madrugada: "de madrugada", manha: "de manhã", tarde: "à tarde", entardecer: "no fim da tarde", noite: "à noite" };
export const TEMPOS = { chuva: "chovendo no pátio do aeroporto", ceu: "em voo, acima das nuvens" };

// a hora do aparelho → o período do céu
export function periodoDe(h) {
  if (h >= 4 && h < 6) return "madrugada";
  if (h >= 6 && h < 11) return "manha";
  if (h >= 11 && h < 16) return "tarde";
  if (h >= 16 && h < 19) return "entardecer";
  return "noite";
}

// o texto para o leitor de tela: "A vista da janela, chovendo no pátio do aeroporto, à noite."
export const descreverJanela = (periodo, tempo) => `A vista da janela, ${TEMPOS[tempo] ?? TEMPOS.chuva}, ${PERIODOS[periodo] ?? PERIODOS.tarde}.`;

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

// a janela no desenho de 320 × 200: o vão do vidro, a moldura e a parede da cabine em volta
const V = { x: 100, y: 22, w: 120, h: 156, r: 52 };
const LARG = 160;  // a largura do padrão das nuvens e da chuva, que se repete para o movimento não ter emenda
const HALOS = ["vermelha", "branca", "azul", "sol", "lua"];  // um degradê por cor de luz, para os halos

// o mar de nuvens: a borda de cima em bolhas, de x0 até x0 + 2 × LARG, fechando embaixo; começa e termina na mesma altura
function mar(x0, y0, alturas, semente) {
  const r = sorteio(semente), bolhas = [];
  for (let x = 0; x < LARG;) {
    const w = 14 + r() * 18;
    bolhas.push([x, Math.min(w, LARG - x), alturas[0] + r() * (alturas[1] - alturas[0])]);
    x += w;
  }
  let d = `M${x0} 210V${y0}`;
  for (const k of [0, LARG]) for (const [x, w, h] of bolhas) d += `Q${n1(x0 + k + x + w / 2)} ${n1(y0 - h)} ${n1(x0 + k + x + w)} ${y0}`;
  return d + `V210Z`;
}

// as estrelas: [x, y, raio, pisca], só na metade de cima do vidro
function estrelas(n, semente) {
  const r = sorteio(semente), pts = [];
  while (pts.length < n) {
    const x = V.x + 6 + r() * (V.w - 12), y = V.y + 6 + r() * 62, raio = 0.5 + r() * 0.7;
    if (pts.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > 90)) pts.push([n1(x), n1(y), n1(raio), r() < 0.3]);
  }
  return pts;
}

// as gotas paradas no vidro: [x, y, raio, rastro]
function gotas(n, semente) {
  const r = sorteio(semente), pts = [];
  for (let i = 0; pts.length < n && i < 4000; i++) {
    const x = V.x + 4 + r() * (V.w - 8), y = V.y + 4 + r() * (V.h - 8), raio = 0.8 + r() ** 2 * 2.2;
    if (pts.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > 36)) pts.push([n1(x), n1(y), n1(raio), r() < 0.35 ? n1(3 + r() * 9) : 0]);
  }
  return pts;
}

// a chuva lá fora: riscos inclinados num ladrilho de LARG de altura, desenhado duas vezes para descer sem emenda
function riscos(n, semente) {
  const r = sorteio(semente), ls = [];
  for (let i = 0; i < n; i++) ls.push([n1(V.x - 10 + r() * (V.w + 20)), n1(r() * LARG), n1(5 + r() * 5)]);
  return ls;
}

// a asa esquerda, vista de cima, do assento: a raiz larga embaixo, o bordo de ataque à direita (para a frente) e o de fuga
// à esquerda, com os flaps, afinando até a ponta perto do horizonte, onde o winglet sobe. Na ponta, a luz de navegação
// vermelha (a da asa esquerda) e, no alto do winglet, o strobe branco, que pisca duas vezes
const ASA = "M124 119.2L127.6 116.4L246 171V214H150.6Z";
const ASA_BORDO = "M127.6 116.4L246 171V166.8L129.8 115.4Z";
const ASA_FLAP = "M131.6 122.4L157.4 214";
const ASA_CORTES = "M133.1 152.3L140.6 154.6M142.2 185.5L149.4 186.6";
const ASA_PAINEL = "M130 120.4L236 176";
const WINGLET = "M123.4 119.6C121.6 111.4 118.9 101.6 115.6 92.6C115.3 91.6 116.2 90.9 117 91.3L120 92.9C121.6 99.4 124.6 108.6 129 116.2Z";
const WINGLET_SOMBRA = "M123.4 119.6C121.6 111.4 118.9 101.6 115.6 92.6L118.2 93.8C120.2 101.2 122.6 110.4 125.8 118.4Z";
const GOTAS_ASA = [[158, 150, 1.7], [176, 160, 1.3], [195, 166, 1.9], [214, 176, 1.4], [168, 176, 1.6], [188, 186, 1.2], [149, 171, 1.1], [205, 191, 1.5], [228, 182, 1.2], [160, 192, 1.4]];

function asa(id, tempo) {
  return H`<g class="jan-asa-grupo">
    <path class="jan-asa" d="${ASA}"/>
    <path class="jan-asa-luz" d="${ASA_BORDO}"/>
    <path class="jan-asa-linha" d="${ASA_PAINEL}" fill="none" stroke-width="0.4"/>
    <path class="jan-asa-linha" d="${ASA_FLAP}" fill="none" stroke-width="0.8"/>
    <path class="jan-asa-linha" d="${ASA_CORTES}" fill="none" stroke-width="0.6"/>
    ${tempo === "chuva" && H`<g class="jan-asa-gotas">${GOTAS_ASA.map(([x, y, rx]) => H`<ellipse class="jan-gota" cx="${x}" cy="${y}" rx="${rx}" ry="${n1(rx * 0.5)}" opacity="0.5"/>`)}</g>`}
    <path class="jan-asa" d="${WINGLET}"/>
    <path class="jan-asa-sombra" d="${WINGLET_SOMBRA}"/>
    <circle class="jan-halo" cx="127.2" cy="116.6" r="7" fill="url(#${id}-h-vermelha)"/>
    <circle class="jan-luz-vermelha" cx="127.2" cy="116.6" r="1.4"/>
    <g class="jan-strobe"><circle class="jan-halo" cx="117.4" cy="91.6" r="9" fill="url(#${id}-h-branca)"/><circle class="jan-luz-branca" cx="117.4" cy="91.6" r="1.5"/></g>
  </g>`;
}

// em voo: o céu, o sol ou a lua, as estrelas, o avião ao longe e as duas camadas de nuvens, que andam para trás
function emVoo(id, periodo) {
  const noite = periodo === "noite", madrugada = periodo === "madrugada";
  const astro = {
    madrugada: H`<circle cx="196" cy="124" r="30" fill="url(#${id}-h-sol)"/><circle class="jan-sol" cx="196" cy="124" r="9"/>`,
    manha: H`<circle cx="190" cy="58" r="26" fill="url(#${id}-h-sol)"/><circle class="jan-sol" cx="190" cy="58" r="8"/>`,
    tarde: H`<circle cx="132" cy="50" r="26" fill="url(#${id}-h-sol)"/><circle class="jan-sol" cx="132" cy="50" r="8"/>`,
    entardecer: H`<circle cx="134" cy="120" r="36" fill="url(#${id}-h-sol)"/><circle class="jan-sol" cx="134" cy="120" r="11"/>`,
    noite: H`<circle cx="188" cy="54" r="18" fill="url(#${id}-h-lua)"/><circle class="jan-lua" cx="188" cy="54" r="7"/><circle class="jan-lua-sombra" cx="191.4" cy="51.6" r="6.2"/>`,
  }[periodo];
  return H`
    <rect class="jan-fundo" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" fill="url(#${id}-ceu)"/>
    ${(noite || madrugada) && H`<g class="jan-estrelas">${estrelas(noite ? 22 : 9, 1103).map(([x, y, r, p]) => H`<circle class="jan-estrela${p ? " jan-pisca" : ""}" cx="${x}" cy="${y}" r="${r}"/>`)}</g>`}
    ${astro}
    <g class="jan-longe">${noite
      ? H`<circle class="jan-luz-vermelha" cx="0" cy="0" r="0.9"/><circle class="jan-luz-branca jan-pisca-rapido" cx="-6" cy="0.4" r="0.8"/>`
      : H`<path class="jan-rastro" d="M1 0.2H44" stroke-width="1.1" fill="none"/><path class="jan-aviao-longe" d="M-6 0C-4 -1 3 -1 5 0C3 1 -4 1 -6 0ZM-1 -0.6L1.6 -3.4H2.6L1.6 -0.6ZM3.2 -0.4L4.4 -2.2H5L4.6 -0.3Z"/>`}</g>
    <path class="jan-nuvem-longe jan-anda-devagar" d="${mar(V.x - 12, 126, [3, 7], 21)}"/>
    <path class="jan-nuvem jan-anda" d="${mar(V.x - 12, 148, [5, 13], 57)}"/>
    <path class="jan-nuvem-luz jan-anda" d="${mar(V.x - 12, 150, [3, 9], 57)}"/>
  `;
}

// no pátio, chovendo: o céu fechado, o terminal com a torre de controle, a cauda de um avião no portão, a pista molhada
// com as luzes azuis da pista de táxi e os reflexos, um avião decolando ao longe e a chuva
function noPatio(id, periodo) {
  const azuis = [[166, 121.8, 1.1], [150, 124, 1.3], [125, 140, 1.7], [116, 152, 2], [106, 165, 2.4], [196, 123.6, 1.2], [210, 126.4, 1.4]];
  const brancas = [100, 112, 124, 136, 148, 160, 172, 184, 196, 208, 220].map(x => [x, 121.2]);
  const janelas = [];
  for (let x = 104; x < 186; x += 6) janelas.push(x);
  return H`
    <rect class="jan-fundo" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" fill="url(#${id}-ceu)"/>
    <path class="jan-terminal" d="M90 120V109H120V106H150V110H184V104H189V96H185.4V91.2H198.6V96H195V104H230V120Z"/>
    <path class="jan-torre-vidro" d="M186.4 92.2H197.6V95H186.4Z"/>
    <circle class="jan-farol jan-farol-gira" cx="192" cy="89.8" r="0.9"/>
    <g class="jan-janelas-terminal">${janelas.map(x => H`<rect class="jan-luz-quente" x="${x}" y="${x < 120 || x > 150 ? 113 : 114}" width="3" height="1.4"/>`)}</g>
    <path class="jan-cauda" d="M156 113L162.6 97H166.4L164.4 110.2L172 110.6V114.2H156Z"/>
    <circle class="jan-luz-vermelha jan-pisca-lento" cx="165.6" cy="97.6" r="0.9"/>
    <rect class="jan-pista" x="90" y="120" width="140" height="60" fill="url(#${id}-pista)"/>
    <g class="jan-pista-branca">${brancas.map(([x, y]) => H`<circle class="jan-luz-branca" cx="${x}" cy="${y}" r="0.45"/>`)}</g>
    <g class="jan-decola"><circle class="jan-halo" cx="0" cy="0" r="6" fill="url(#${id}-h-branca)"/><circle class="jan-luz-branca" cx="0" cy="0" r="1.1"/><circle class="jan-luz-vermelha jan-pisca-rapido" cx="2.4" cy="-1" r="0.6"/></g>
    <g class="jan-reflexos">${azuis.map(([x, y, r]) => H`<path class="jan-reflexo" d="M${x} ${n1(y + r)}V${n1(y + 7 * r)}" stroke-width="${n1(r * 1.2)}"/>`)}</g>
    <g class="jan-azuis">${azuis.map(([x, y, r]) => H`<circle class="jan-halo" cx="${x}" cy="${y}" r="${n1(r * 3.4)}" fill="url(#${id}-h-azul)"/><circle class="jan-luz-azul" cx="${x}" cy="${y}" r="${r}"/>`)}</g>
  `;
}

// as gotas no vidro (paradas e as que escorrem) e a chuva lá fora, por cima da asa
function chuva() {
  const ls = riscos(30, 211), gs = gotas(22, 307);
  const escorrem = [[118, 30, 9], [152, 26, 13], [181, 38, 7.5], [205, 30, 11]];
  const desenho = H`${ls.map(([x, y, c]) => H`<path d="M${x} ${y}l${n1(-c * 0.28)} ${c}" stroke-width="0.55"/>`)}`;
  return H`
    <g class="jan-chuva-fora"><g class="jan-cai">${desenho}<g transform="translate(0 ${-LARG})">${desenho}</g></g></g>
    <g class="jan-gotas">${gs.map(([x, y, r, rastro]) => H`${rastro && H`<path class="jan-gota-rastro" d="M${x} ${n1(y - rastro)}L${x} ${y}" stroke-width="${n1(r * 0.7)}"/>`}<circle class="jan-gota" cx="${x}" cy="${y}" r="${r}" opacity="0.3"/><circle class="jan-gota" cx="${n1(x - r * 0.35)}" cy="${n1(y - r * 0.35)}" r="${n1(r * 0.32)}" opacity="0.75"/>`)}</g>
    <g class="jan-escorrem">${escorrem.map(([x, y, s], i) => H`<g class="jan-escorre" style="--dur: ${s}s; --atraso: ${-i * 2.3}s"><path class="jan-gota-rastro" d="M${x} ${y - 14}L${x} ${y}" stroke-width="1.2"/><circle class="jan-gota" cx="${x}" cy="${y}" r="2.1" opacity="0.5"/><circle class="jan-gota" cx="${x - 0.7}" cy="${y - 0.7}" r="0.7" opacity="0.85"/></g>`)}</g>
  `;
}

/* a cena inteira: { periodo, tempo ("chuva" ou "ceu"), id (único na página, para os gradientes), vista ("cabine", a parede
   com a janela no meio, ou "janela", só a janela, de perto), rotulo (o texto para o leitor de tela; sem ele, a cena é só
   decoração) } */
const VISTAS = { cabine: "0 0 320 200", janela: "76 2 168 196" };
export function cenaJanela({ periodo = "tarde", tempo = "chuva", id = "jan", vista = "cabine", rotulo = "" } = {}) {
  if (!Object.hasOwn(PERIODOS, periodo)) periodo = "tarde";
  if (!Object.hasOwn(TEMPOS, tempo)) tempo = "chuva";
  const acessivel = rotulo ? H`role="img" aria-label="${rotulo}"` : raw('aria-hidden="true"');
  return H`<svg class="janela" viewBox="${VISTAS[vista] ?? VISTAS.cabine}" data-vista="${Object.hasOwn(VISTAS, vista) ? vista : "cabine"}" data-periodo="${periodo}" data-tempo="${tempo}" ${acessivel} focusable="false">
    <defs>
      <linearGradient id="${id}-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="jan-ceu-1"/><stop offset="0.6" class="jan-ceu-2"/><stop offset="1" class="jan-ceu-3"/></linearGradient>
      <linearGradient id="${id}-pista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="jan-pista-1"/><stop offset="1" class="jan-pista-2"/></linearGradient>
      <linearGradient id="${id}-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="jan-parede-1"/><stop offset="1" class="jan-parede-2"/></linearGradient>
      ${HALOS.map(c => H`<radialGradient id="${id}-h-${c}"><stop offset="0" class="jan-hc-${c}" stop-opacity="0.8"/><stop offset="1" class="jan-hc-${c}" stop-opacity="0"/></radialGradient>`)}
      <clipPath id="${id}-vidro"><rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="${V.r}"/></clipPath>
    </defs>
    <rect class="jan-parede" x="0" y="0" width="320" height="200" fill="url(#${id}-parede)"/>
    <path class="jan-emenda" d="M28 0V200M292 0V200" stroke-width="1"/>
    <rect class="jan-moldura-sombra" x="86" y="9" width="148" height="184" rx="64"/>
    <rect class="jan-moldura" x="88" y="10" width="144" height="180" rx="62"/>
    <rect class="jan-moldura-2" x="95" y="17" width="130" height="166" rx="57"/>
    <g clip-path="url(#${id}-vidro)">
      ${tempo === "ceu" ? emVoo(id, periodo) : noPatio(id, periodo)}
      ${asa(id, tempo)}
      ${tempo === "chuva" && chuva()}
      <path class="jan-reflexo-vidro" d="M108 178L162 22H184L130 178Z"/>
      <rect class="jan-cortina" x="${V.x}" y="${V.y - 4}" width="${V.w}" height="18"/>
      <path class="jan-cortina-borda" d="M${V.x} ${V.y + 14}H${V.x + V.w}" stroke-width="2"/>
    </g>
    <rect class="jan-borda-vidro" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="${V.r}" fill="none" stroke-width="2"/>
  </svg>`;
}
