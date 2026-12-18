/* cena.js — a biblioteca do Cantinho do Vitor (D45) em pixel art: um SVG de 180 × 232 "pixels", feito só de
   retângulos. À noite, com a parede e a estante de madeira, a luz amarela da luminária, a janela com chuva, a hera,
   a flauta, a partitura e o clarinete, e o Nego Nei dormindo sobre um livro aberto, com a coleira de plaquinha dourada
   e o nome bordado no pano da mesa. A estante atrás dele tem uma prateleira por etapa da trilha, com um livro por marco.
   Sem cor escrita: cada classe .vc-* pinta com um token --vit-* (app/ui/cantinho.css). Lógica pura, testada no Node. */
import { esc, semAcento, plural } from "../../core/util.js";
import { semente, romano } from "./trilha.js";

export const LARGURA = 180, ALTURA = 232;
// as áreas tocáveis da cena, em pixels da cena: [x, y, largura, altura]
export const ZONAS = { estante: [42, 26, 98, 100], gato: [58, 126, 64, 42], vitrola: [146, 140, 34, 31] };

// pincel: cada retângulo vira um pedaço de <path>; retângulos seguidos da mesma cor viram um <path> só, e a ordem do
// desenho fica a ordem das camadas (o que vem depois fica na frente)
function pincel() {
  const partes = [];
  let atual = null;
  const r = (x, y, w, h, c) => {
    if (w <= 0 || h <= 0) return;
    if (!atual || atual.c !== c) partes.push(atual = { c, d: [] });
    atual.d.push(`M${x} ${y}h${w}v${h}h${-w}z`);
  };
  const corte = () => { atual = null; };  // força um <path> novo (para um grupo à parte)
  const svg = () => partes.map(p => `<path class="vc-${p.c}" d="${p.d.join("")}"/>`).join("");
  return { r, corte, svg };
}

// desenho por linhas de texto: cada caractere é uma cor do mapa; "." é vazio. Junta as corridas da mesma cor
function sprite(p, x0, y0, linhas, mapa) {
  linhas.forEach((linha, y) => {
    let i = 0;
    while (i < linha.length) {
      const ch = linha[i];
      let j = i;
      while (j < linha.length && linha[j] === ch) j++;
      if (mapa[ch]) p.r(x0 + i, y0 + y, j - i, 1, mapa[ch]);
      i = j;
    }
  });
}

// números pseudoaleatórios estáveis (mulberry32): a cena é a mesma em toda visita
function sorteio(n) {
  let a = n >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// a fonte do bordado: letras de 5 linhas, de 3 a 5 colunas
const LETRAS = {
  A: [".#.", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: [".##", "#..", "#..", "#..", ".##"],
  D: ["##.", "#.#", "#.#", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."],
  G: [".##.", "#...", "#.##", "#..#", ".##."], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
  J: ["..#", "..#", "..#", "#.#", ".#."], K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], O: [".##.", "#..#", "#..#", "#..#", ".##."],
  P: ["##.", "#.#", "##.", "#..", "#.."], Q: [".##.", "#..#", "#..#", "#.##", ".###"], R: ["##.", "#.#", "##.", "#.#", "#.#"],
  S: [".##", "#..", ".#.", "..#", "##."], T: ["###", ".#.", ".#.", ".#.", ".#."], U: ["#.#", "#.#", "#.#", "#.#", "###"],
  V: ["#.#", "#.#", "#.#", "#.#", ".#."], W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"], X: ["#.#", "#.#", ".#.", "#.#", "#.#"],
  Y: ["#.#", "#.#", ".#.", ".#.", ".#."], Z: ["###", "..#", ".#.", "#..", "###"],
};
// largura de um texto na fonte do bordado (espaço de 3 colunas, 1 coluna entre as letras)
export function larguraTexto(texto) {
  const cs = [...semAcento(texto).toUpperCase()].filter(c => c === " " || LETRAS[c]);
  return cs.reduce((w, c, i) => w + (c === " " ? 3 : LETRAS[c][0].length) + (i < cs.length - 1 && c !== " " && cs[i + 1] !== " " ? 1 : 0), 0);
}
function texto(p, x0, y0, t, cor) {
  let x = x0;
  const cs = [...semAcento(t).toUpperCase()].filter(c => c === " " || LETRAS[c]);
  cs.forEach((c, i) => {
    if (c === " ") { x += 3; return; }
    sprite(p, x, y0, LETRAS[c], { "#": cor });
    x += LETRAS[c][0].length + (i < cs.length - 1 && cs[i + 1] !== " " ? 1 : 0);
  });
}
// algarismos romanos de 3 linhas, para as plaquinhas das prateleiras
const ROMANOS = { I: ["#", "#", "#"], V: ["#.#", "#.#", ".#."], X: ["#.#", ".#.", "#.#"] };
const larguraRomano = s => [...s].reduce((w, c, i) => w + ROMANOS[c][0].length + (i ? 1 : 0), 0);
function numeral(p, x0, y0, s, cor) {
  let x = x0;
  for (const c of s) { sprite(p, x, y0, ROMANOS[c], { "#": cor }); x += ROMANOS[c][0].length + 1; }
}

// o Nego Nei: um gato preto e branco (frajola), dormindo de frente, com a coleira vermelha e a plaquinha dourada
const GATO = [
  ".................k....................k.................",
  "................kKK..................KKk................",
  "................kPKK................KKPk................",
  "...............kKPPKK..............KKPPKk...............",
  "...............kKPPPKK............KKPPPKk...............",
  "...............kKPPPKKkkkkkkkkkkkkKKPPPKk...............",
  "................kKKKKKKKKKKKKKKKKKKKKKKk................",
  "...............kKKKKKKKKKKKKKKKKKKKKKKKKk...............",
  "..............kKKKKKKKKKKKKKKKKKKKKKKKKKKk..............",
  "..............kKKKKKKKKKKKKWWKKKKKKKKKKKKk..............",
  "..............kKKKKKKKKKKKKWWKKKKKKKKKKKKk..............",
  "..............kKKKKKKKKKKKWWWWKKKKKKKKKKKk..............",
  "..............kKKKKKKeeKKKWWWWKKKeeKKKKKKk..............",
  "..............kKKKKKeKKeKWWWWWWKeKKeKKKKKk..............",
  "........kkkkkkkKKKKKKKKKWWWPPWWWKKKKKKKKKkkkkkkk........",
  ".....kkkKKKKKKkKKKKKKKKWWWWPPWWWWKKKKKKKKkKKKKKKkkk.....",
  "...kkKKKKKKKKKKKKKKKKKWWWWWwwWWWWWKKKKKKKKKKKKKKKKKkk...",
  "..kKKKKKKKKKKKKKKKKKKWWWWwwWWwwWWWWKKKKKKKKKKKKKKKKKKk..",
  ".kKKKKKKKKKKKKKKKeeeeWWWWWWWWWWWWWWeeeeKKKKKKKKKKKKKKKk.",
  ".KKKKKKKKKKKKKKKKKKKKWWWWWWWWWWWWWWKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKKWWWWWWWWWWWWKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKKKKWWWWWWWWWWKKKKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKRRRRRRRRRRRRRRRRRRRRRRKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKRRRRRRRRRRRRRRRRRRRRRRKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKWWWWWWWWYYWWWWWWWWKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKWWWWWWWYdYYWWWWWWWKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKKKKKKKWWWWWWYYdYWWWWWWKKKKKKKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKkKKKKKWWWWWWWYYWWWWWWWKKKKKkKKKKKKKKKKKKk.",
  ".KKKKKKKKKKKKKkKKKKKKWWWWWWWWWWWWWWKKKKKKkKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKkKKKKKKWWWWWWWWWWWWWWKKKKKKkKKKKKKKKKKKKK.",
  ".KKKKKKKKKKKKKkKKKKKKKWWWWWWWWWWWWKKKKKKKkKKKKKKKKKKKKK.",
  "..KKKKKKKKKKKKKKKKKKKKWWWWWWWWWWWWKKKKKKKKKKKKKKKKKKKKK.",
  "...KKKKKKKKKKWWWWWWWWKKWWWWWWWWWWKKWWWWWWWWKKKKKKKKKKKK.",
  "..kkKKKKKKKKKWWWWWWWWKKKKKKKKKKKKKKWWWWWWWWKKKKKKKKKKKK.",
  "..kkkkkkkkkKKKWWwWwWKKKKKKKKKKKKKKKKWwWwWWKKKKKKKKKKKKK.",
  "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKkkkkkkk.....",
  "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK........",
  "............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.............",
];
const GATO_MAPA = { K: "gato", k: "gato-brilho", e: "gato-olho", W: "gato-branco", w: "papel-sombra", P: "gato-rosa", R: "coleira", Y: "ouro", d: "ouro-escuro" };
const GX = 62, GY = 129;  // canto do Nego Nei na cena

function fundo(p) {
  p.r(0, 0, LARGURA, ALTURA, "parede");
  for (let x = 8; x < LARGURA; x += 9) p.r(x, 7, 1, 161, "parede-2");
  p.r(0, 0, LARGURA, 6, "madeira-escura");
  p.r(0, 6, LARGURA, 1, "madeira");
  for (const x of [30, 88, 146]) { p.r(x, 6, 6, 2, "madeira"); p.r(x + 1, 8, 4, 1, "madeira-escura"); }
}

// meia-largura do arco da janela em cada linha
const arco = (r, dy) => Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
const JX = 20, JTOPO = 22, JBASE = 132, JR = 16;  // centro, topo do arco, peitoril e raio externo
function janela(p) {
  for (let y = JTOPO; y <= JBASE; y++) {
    const dy = JTOPO + JR - y, hw = dy > 0 ? arco(JR, dy) : JR;
    if (hw > 0) p.r(JX - hw, y, hw * 2 + 1, 1, "madeira");
  }
  for (let y = JTOPO + 3; y <= JBASE - 2; y++) {
    const dy = JTOPO + JR - y, hw = dy > 0 ? arco(JR - 3, dy) : JR - 3;
    if (hw > 0) p.r(JX - hw, y, hw * 2 + 1, 1, "vidro");
  }
  // o luar no vidro: faixas diagonais mais claras
  for (let i = 0; i < 26; i++) { p.r(JX - 10 + Math.floor(i / 2), JTOPO + 14 + i * 3, 2, 2, "vidro-claro"); }
  for (let i = 0; i < 10; i++) p.r(JX + 4 + Math.floor(i / 2), JTOPO + 50 + i * 3, 1, 2, "vidro-claro");
  // os caixilhos
  p.r(JX, JTOPO + 3, 1, JBASE - JTOPO - 4, "madeira");
  for (const y of [58, 84, 108]) p.r(JX - 13, y, 27, 1, "madeira");
  p.r(JX - JR - 1, JBASE - 1, JR * 2 + 3, 2, "madeira-brilho");
  p.r(JX - JR - 1, JBASE + 1, JR * 2 + 3, 2, "madeira-escura");
}

// a chuva: traços que descem sem parar, recortados no vidro (o grupo é animado pelo CSS)
function chuva(id) {
  const p = pincel(), sorte = sorteio(3), alto = JBASE - JTOPO;
  for (let i = 0; i < 34; i++) {
    const x = JX - 12 + Math.floor(sorte() * 26), y = JTOPO + Math.floor(sorte() * alto), n = 3 + Math.floor(sorte() * 3), c = sorte() < 0.4 ? "chuva" : "chuva-2";
    p.r(x, y, 1, n, c);
    p.r(x, y - alto, 1, n, c);
  }
  const corte = [];
  for (let y = JTOPO + 3; y <= JBASE - 2; y++) {
    const dy = JTOPO + JR - y, hw = dy > 0 ? arco(JR - 3, dy) : JR - 3;
    if (hw > 0) corte.push(`M${JX - hw} ${y}h${hw * 2 + 1}v1h${-(hw * 2 + 1)}z`);
  }
  return `<clipPath id="${id}"><path d="${corte.join("")}"/></clipPath><g clip-path="url(#${id})"><g class="vc-chuva-cai">${p.svg()}</g></g>`;
}

// a hera: ramos que descem da viga, à esquerda e à direita
function hera(p) {
  const sorte = sorteio(11);
  for (const [x0, comp] of [[2, 46], [11, 30], [31, 38], [41, 18], [165, 30], [174, 44]]) {
    let x = x0;
    for (let y = 7; y < 7 + comp; y++) {
      p.r(x, y, 1, 1, "folha");
      if ((y - 7) % 4 === 2) {
        const lado = ((y >> 2) + x0) % 2 ? 1 : -2;
        p.r(x + lado, y - 1, 2, 2, sorte() < 0.5 ? "folha" : "folha-clara");
        p.r(x + lado + (lado > 0 ? 1 : 0), y - 1, 1, 1, "folha-clara");
      }
      if (sorte() < 0.18) x += sorte() < 0.5 ? -1 : 1;
    }
    p.r(x - 1, 7 + comp - 1, 3, 2, "folha-clara");
  }
}

const PRAT = [{ topo: 31, tabua: 60 }, { topo: 63, tabua: 92 }, { topo: 95, tabua: 124 }, { topo: 127, tabua: 156 }];
const LIVRO_X0 = 48, LIVRO_X1 = 134;  // onde os livros cabem, de ponta a ponta da prateleira
// os enfeites do fim de cada prateleira; somem quando os livros chegam até eles
const ENFEITES = [
  { w: 9, linhas: ["...f.f...", "..fFfFf..", ".fFf.fFf.", "..fffff..", "...fFf...", "..ooooo..", "..mmmmm..", "..mmmmm..", "...mmm..."] },
  { w: 7, linhas: ["mmmmmmm", ".s...s.", "..s.s..", "...s...", "..sos..", ".sooos.", "mmmmmmm"] },
  { w: 8, linhas: [".K...K..", ".KK.KK..", ".KKKKK..", ".KKKKK..", "..KWK...", "..KoK...", ".KWWWK..", ".KWWWKK.", "KKWWWKKK", "KKKKKKK.", "mmmmmmmm"] },
  { w: 7, linhas: ["...o...", "..mom..", "..mom..", ".mmomm.", ".mm.mm.", ".mmmmm.", "mmmmmmm", "mmmmmmm"] },
];
const ENFEITE_MAPA = { f: "folha", F: "folha-clara", o: "ouro", m: "madeira-clara", s: "papel-sombra", K: "gato", W: "gato-branco" };

function estanteDesenho(p, prateleiras) {
  // a moldura, o fundo e as tábuas
  p.r(40, 26, 102, 1, "madeira-brilho");
  p.r(40, 27, 102, 3, "madeira");
  p.r(40, 30, 102, 1, "madeira-escura");
  p.r(42, 31, 4, 128, "madeira");
  p.r(136, 31, 4, 128, "madeira");
  p.r(42, 31, 1, 128, "madeira-brilho");
  p.r(139, 31, 1, 128, "madeira-escura");
  p.r(46, 31, 90, 128, "estante-fundo");
  for (const { tabua } of PRAT) {
    p.r(46, tabua, 90, 1, "madeira-brilho");
    p.r(46, tabua + 1, 90, 1, "madeira");
    p.r(46, tabua + 2, 90, 1, "madeira-escura");
  }
  for (const { topo } of PRAT) p.r(46, topo, 90, 2, "noite");  // a sombra da tábua de cima
  p.r(40, 159, 102, 1, "madeira");
  p.r(40, 160, 102, 8, "madeira-escura");

  // os livros: um por marco feito, da esquerda para a direita, com a cor da referência
  PRAT.forEach(({ tabua }, i) => {
    const livros = prateleiras[i]?.livros || [];
    let x = LIVRO_X0;
    for (const l of livros) {
      if (x + l.largura > LIVRO_X1 + 1) break;  // não cabe mais: a lista completa fica na prateleira (folha)
      const h = 16 + l.altura, y = tabua - h, cor = `l${l.cor}`;
      p.r(x, y, l.largura, h, cor);
      p.r(x + l.largura - 1, y, 1, h, "lombada");
      if (l.enfeite === 1) { p.r(x, y + 2, l.largura - 1 || 1, 1, "ouro"); p.r(x, y + h - 4, l.largura - 1 || 1, 1, "ouro"); }
      if (l.enfeite === 2) p.r(x, y + Math.floor(h / 2) - 2, l.largura - 1 || 1, 4, "papel-sombra");
      if (l.enfeite === 3) p.r(x, y + 3, l.largura - 1 || 1, 2, "madeira-escura");
      x += l.largura;
    }
    const e = ENFEITES[i];
    if (x <= LIVRO_X1 - e.w) sprite(p, LIVRO_X1 - e.w + 1, tabua - e.linhas.length, e.linhas, ENFEITE_MAPA);
    // a plaquinha dourada com o número da etapa
    const n = romano(prateleiras[i]?.numero || i + 1), w = larguraRomano(n) + 4;
    p.r(90 - Math.floor(w / 2), tabua, w, 5, "ouro");
    numeral(p, 90 - Math.floor(w / 2) + 2, tabua + 1, n, "ouro-escuro");
  });

  // em cima da estante: o globo e a trompa
  sprite(p, 50, 13, [
    "...ooooo...", "..ottffto..", ".ottfftttt.", "otttttffft.", "ottffttfftt", "otfffttttto", ".ottttffto.", "..otttttto.", "...ooooo...",
    ".....m.....", "...mmmmm...", "..mmmmmmm..",
  ], { o: "ouro", t: "l2", f: "folha", m: "madeira-escura" });
  sprite(p, 104, 11, [
    "......ooooo.........", "....oo.....oo....ooo", "...o..ooooo..o..oood", "..o.oo.....oo.oooodd", "..o.o.......o.ooodd.",
    "..o.o..ddd..o.o.dd..", "..o.o..d.d..o.o.....", "..o.oo.ddd.oo.o.....", "...o..ooooo..o......", "....oo.....oo.......",
    "mm....ooooo.........", "mmmmmmmmmmmmmmmmm...",
  ], { o: "ouro", d: "ouro-escuro", m: "madeira-escura" });
}

// a flauta transversal na parede, a partitura emoldurada e o clarinete no suporte
function instrumentos(p) {
  p.r(148, 41, 2, 3, "madeira-escura"); p.r(172, 41, 2, 3, "madeira-escura");
  p.r(144, 37, 34, 1, "prata");
  p.r(144, 38, 34, 2, "prata-escura");
  p.r(144, 37, 2, 3, "prata");
  p.r(147, 38, 1, 1, "gato");
  for (let x = 155; x < 176; x += 3) p.r(x, 37, 2, 1, "luz-forte");
  p.r(143, 49, 16, 19, "madeira-clara");
  p.r(144, 50, 14, 17, "papel");
  for (const y of [53, 55, 57, 59, 61]) p.r(145, y, 12, 1, "tinta");
  for (const [x, y] of [[147, 56], [150, 54], [153, 58], [155, 52]]) { p.r(x, y, 2, 1, "gato"); p.r(x + 1, y - 3, 1, 3, "gato"); }
  p.r(145, 64, 12, 1, "papel-sombra");
  // o clarinete: boquilha, barrilete, corpo com as chaves de prata e a campana; o suporte de três pés
  p.r(166, 50, 2, 4, "gato-brilho");
  p.r(165, 54, 4, 4, "clarinete");
  p.r(165, 58, 4, 1, "prata");
  p.r(166, 59, 3, 62, "clarinete");
  p.r(165, 88, 4, 1, "prata");
  for (let y = 62; y < 118; y += 5) p.r(y % 10 ? 166 : 168, y, 1, 1, "prata");
  p.r(165, 121, 5, 3, "clarinete");
  p.r(164, 124, 7, 3, "clarinete");
  p.r(163, 127, 9, 1, "prata");
  p.r(167, 128, 1, 6, "madeira-escura");
  for (let i = 0; i < 6; i++) { p.r(166 - i, 128 + i, 1, 1, "madeira-escura"); p.r(168 + i, 128 + i, 1, 1, "madeira-escura"); }
}

// a luminária pendente e o cone de luz amarela (faixas cada vez mais largas, como luz em pixel art)
function luminaria(p) {
  p.r(89, 7, 1, 6, "madeira-escura");
  p.r(86, 13, 8, 1, "ouro");
  p.r(85, 14, 10, 1, "verde-claro");
  p.r(84, 15, 12, 2, "verde");
  p.r(82, 17, 16, 2, "verde-escuro");
  p.r(81, 19, 18, 1, "ouro");
  p.r(86, 20, 8, 1, "luz-forte");
}
function luz(p) {
  for (let i = 0; i < 37; i++) { const w = 12 + i * 2; p.r(90 - w / 2, 21 + i * 4, w, 4, "cone"); }
  p.r(80, 20, 20, 3, "brilho");
  p.r(84, 23, 12, 2, "brilho");
  // a poça de luz da luminária verde, na mesa
  for (const [x, y, w, h] of [[4, 150, 34, 4], [2, 154, 40, 6], [0, 160, 46, 8], [2, 168, 44, 4]]) p.r(x, y, w, h, "cone-forte");
}

// a mesa, o pano com o nome do Nego Nei, a luminária verde, os livros deitados, o livro aberto, a caneca e a vitrola
function mesa(p, nome) {
  p.r(0, 168, LARGURA, 1, "madeira-brilho");
  p.r(0, 169, LARGURA, 4, "mesa");
  p.r(0, 173, LARGURA, 2, "mesa-escura");
  p.r(0, 175, LARGURA, 57, "mesa-escura");
  for (const [x, w] of [[6, 58], [116, 58]]) {
    p.r(x, 182, w, 1, "madeira-escura"); p.r(x, 182, 1, 44, "madeira-escura");
    p.r(x, 226, w, 1, "mesa"); p.r(x + w - 1, 182, 1, 45, "mesa");
    p.r(x + Math.floor(w / 2) - 2, 202, 4, 2, "ouro"); p.r(x + Math.floor(w / 2) - 1, 204, 2, 1, "ouro-escuro");
  }
  // o pano: verde-escuro com borda dourada, o nome bordado e uma patinha
  const tw = larguraTexto(nome), pw = Math.max(36, tw + 8) | 1, px = 90 - Math.floor(pw / 2);
  p.r(px, 170, pw, 44, "verde-escuro");
  for (let i = 0; i < Math.ceil(pw / 2); i++) p.r(px + i, 214 + Math.floor(i / 2.4), pw - 2 * i, 1, "verde-escuro");
  p.r(px + 2, 172, pw - 4, 1, "ouro");
  p.r(px + 2, 172, 1, 40, "ouro"); p.r(px + pw - 3, 172, 1, 40, "ouro");
  texto(p, 90 - Math.floor(tw / 2), 180, nome, "ouro");
  sprite(p, 87, 192, [".o.o.", "o.o.o", ".ooo.", "ooooo", ".ooo."], { o: "ouro" });
  p.r(px + 2, 211, pw - 4, 1, "ouro");

  // a luminária verde, com a base dourada
  p.r(10, 164, 21, 4, "ouro"); p.r(10, 167, 21, 1, "ouro-escuro");
  p.r(19, 149, 2, 15, "ouro");
  p.r(13, 139, 15, 1, "verde-claro");
  p.r(11, 140, 19, 2, "verde-claro");
  p.r(9, 142, 23, 3, "verde");
  p.r(7, 145, 27, 3, "verde-escuro");
  p.r(6, 148, 29, 1, "ouro");
  p.r(12, 149, 17, 1, "luz-forte");
  // três livros deitados
  for (const [x, y, w, c] of [[33, 163, 16, "l4"], [35, 159, 13, "l1"], [34, 155, 12, "l3"]]) {
    p.r(x, y, w, 4, c); p.r(x, y + 3, w, 1, "lombada"); p.r(x + 2, y + 1, w - 4, 1, "ouro"); p.r(x + w - 2, y, 2, 3, "papel");
  }
  // o livro aberto onde o Nego Nei dorme, com a fita vermelha
  p.r(49, 168, 83, 1, "l8");
  p.r(50, 160, 40, 8, "papel"); p.r(91, 160, 40, 8, "papel");
  p.r(90, 160, 1, 8, "papel-sombra"); p.r(50, 167, 81, 1, "papel-sombra");
  for (const y of [162, 164, 166]) { p.r(52, y, 8, 1, "tinta"); p.r(121, y, 8, 1, "tinta"); }
  p.r(112, 168, 2, 10, "coleira"); p.r(112, 178, 1, 1, "coleira");
  // a caneca, com uma patinha desenhada
  p.r(134, 157, 9, 11, "papel"); p.r(142, 157, 1, 11, "papel-sombra");
  p.r(143, 159, 3, 1, "papel"); p.r(145, 159, 1, 5, "papel"); p.r(143, 163, 3, 1, "papel");
  sprite(p, 136, 160, ["k.k", ".k.", "kkk"], { k: "tinta" });
  p.r(134, 157, 9, 1, "madeira-escura");
  // a vitrola: caixa de madeira, disco preto com o selo vermelho e o braço dourado
  p.r(149, 160, 31, 1, "madeira-brilho");
  p.r(149, 161, 31, 7, "madeira");
  p.r(149, 166, 31, 2, "madeira-escura");
  p.r(151, 163, 3, 2, "ouro"); p.r(156, 163, 3, 2, "ouro");
  sprite(p, 151, 153, ["...kkkkkkkkkkk...", ".kkkkkkkkkkkkkkk.", "kkkkkkkrrrkkkkkkk", "kkkkkkrrprrkkkkkk", "kkkkkkkrrrkkkkkkk", ".kkkkkkkkkkkkkkk.", "...kkkkkkkkkkk..."],
    { k: "gato", r: "coleira", p: "prata" });
  p.r(175, 152, 3, 2, "prata");
  sprite(p, 166, 153, ["........o.", "......oo..", "....oo....", "..oo......", ".o........", "oo........"], { o: "ouro" });
}

// o brilho do disco girando (três quadros, animados só quando a música toca) e o vapor da caneca
function disco() {
  const quadros = [[[154, 154, 3, 1], [162, 158, 3, 1]], [[158, 154, 4, 1], [155, 158, 3, 1]], [[162, 155, 3, 1], [153, 157, 3, 1]]];
  return `<g class="vc-disco">${quadros.map((q, i) => `<path class="vc-prata-escura vc-quadro vc-quadro-${i}" d="${q.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join("")}"/>`).join("")}</g>`;
}
function vapor() {
  const p = pincel();
  sprite(p, 135, 143, [".k..k.", "k..k..", ".k..k.", "..k..k", ".k..k.", "k..k.."], { k: "vapor" });
  return `<g class="vc-vapor-sobe">${p.svg()}</g>`;
}

function gato(p) {
  sprite(p, GX, GY, GATO, GATO_MAPA);
}
// os "z" que sobem do Nego Nei
function zz() {
  const p = pincel();
  sprite(p, 106, 118, ["zzzz", "..z.", ".z..", "zzzz"], { z: "papel" });
  p.corte();
  sprite(p, 113, 110, ["zzz", ".z.", "zzz"], { z: "papel" });
  return `<g class="vc-zz">${p.svg()}</g>`;
}

// o texto do leitor de tela: o que a cena mostra, com os números da estante
export function descrever({ prateleiras = [], gato: nomeGato = "Nego Nei" } = {}) {
  const livros = prateleiras.reduce((s, x) => s + x.livros.length, 0), comLivros = prateleiras.filter(x => x.livros.length).length;
  const estante = livros
    ? `Atrás dele, a estante tem ${plural(livros, "livro", "livros")}, em ${comLivros} de ${prateleiras.length} prateleiras.`
    : `Atrás dele, a estante de ${prateleiras.length} prateleiras espera o primeiro livro.`;
  return `A biblioteca do cantinho, à noite, de madeira e luz amarela. O ${nomeGato} dorme sobre um livro aberto, com a coleira de plaquinha dourada e o nome bordado no pano da mesa. ${estante} Chove na janela; na parede, uma flauta, uma partitura e um clarinete.`;
}

// a cena inteira. `id` separa os recortes quando há mais de uma cena na página; `tocando` faz o disco girar;
// `recorte` ([x, y, largura, altura]) mostra só um pedaço, como o Nego Nei na mesa, no cronômetro
export function svgCena({ prateleiras = [], gato: nomeGato = "Nego Nei", tocando = false, id = "vc", recorte = null } = {}) {
  const atras = pincel(), mesaP = pincel(), gatoP = pincel(), luzP = pincel();
  fundo(atras); janela(atras); hera(atras); estanteDesenho(atras, prateleiras); instrumentos(atras); luminaria(atras);
  luz(luzP);
  mesa(mesaP, nomeGato);
  gato(gatoP);
  return `<svg class="vc-cena${tocando ? " vc-tocando" : ""}" viewBox="${recorte ? recorte.join(" ") : `0 0 ${LARGURA} ${ALTURA}`}" shape-rendering="crispEdges" role="img" aria-label="${esc(descrever({ prateleiras, gato: nomeGato }))}">`
    + `<defs><radialGradient id="${id}-vinheta" cx="50%" cy="42%" r="72%"><stop offset="58%" class="vc-vinheta-0"/><stop offset="100%" class="vc-vinheta-1"/></radialGradient></defs>`
    + atras.svg() + chuva(`${id}-vidro`) + mesaP.svg() + vapor() + disco()
    + `<g class="vc-respira">${gatoP.svg()}</g>` + zz()
    + `<g class="vc-luzes">${luzP.svg()}</g>`
    + (recorte ? "" : `<rect class="vc-vinheta" width="${LARGURA}" height="${ALTURA}" fill="url(#${id}-vinheta)"/>`) + "</svg>";
}

// a portinha do card de Estudar: um arco de madeira com a luz amarela e o Nego Nei sentado lá dentro
export function svgPortal() {
  const p = pincel();
  sprite(p, 0, 0, [
    "......mmmmmmmm......", "....mmllllllllmm....", "...mlllyyyyyylllm...", "..mllyyyyyyyyyyllm..", ".mllyyyyyyyyyyyyllm.",
    ".mlyyyyyyyyyyyyyylm.", "mllyyyyyyyyyyyyyyllm", "mlyybbbbyyyyyyyyylm.", "mlyybccbyyyyyyyyylm.", "mlyybbbbyyyyyyyyylm.",
    "mlyybccbyyykykyyylm.", "mlyybbbbyyykkkyyylm.", "mlyybccbyyykwkyyylm.", "mlyybbbbyykkwkkyylm.", "mlyybccbyykwwwkyylm.",
    "mlyybbbbyykkkkkyylm.", "mlyyyyyyyyyyyyyyylm.", "mmmmmmmmmmmmmmmmmmm.",
  ], { m: "madeira", l: "madeira-clara", y: "luz", b: "madeira-escura", c: "l1", k: "gato", w: "gato-branco" });
  return `<svg class="vc-portal" viewBox="0 0 20 18" shape-rendering="crispEdges" aria-hidden="true">${p.svg()}</svg>`;
}
