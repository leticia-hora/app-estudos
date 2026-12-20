/* som.js — os sons para estudar da janela (D46): chuva, cabine do avião, ruído marrom, lo-fi e ondas binaurais, gerados
   no próprio aparelho com o Web Audio, sem arquivo de áudio e sem internet. Dá para tocar vários juntos, cada um com o seu
   volume, e o som continua enquanto a pessoa anda pelo app.
   As contas (os ruídos, a música, as frequências e as preferências) são puras e testadas no Node; só o Ambiente usa o
   AudioContext, e só depois de um toque: nada toca sozinho.
   As ondas binaurais são um tom em cada ouvido, com uma diferença pequena de frequência. A pesquisa sobre o efeito delas
   na atenção ainda não chegou a um acordo, e a tela diz isso (docs/DESIGN.md §1: sem promessas sem evidência).
   Nada de DOM no topo do módulo, para os testes importarem no Node. */

export const CANAIS = [
  { id: "chuva", nome: "Chuva", sub: "chuva fina batendo na janela", ganho: 0.9 },
  { id: "cabine", nome: "Cabine do avião", sub: "o ronco grave e constante do voo", ganho: 0.8 },
  { id: "marrom", nome: "Ruído marrom", sub: "um chiado grave, que abafa o barulho em volta", ganho: 0.7 },
  { id: "lofi", nome: "Lo-fi", sub: "piano elétrico, baixo e batida suave", ganho: 0.6 },
  { id: "binaural", nome: "Ondas binaurais", sub: "precisa de fone de ouvido", ganho: 0.22 },
];
// a diferença entre os dois ouvidos, com os nomes das faixas de frequência; o tom de base é PORTADORA
export const BINAURAIS = [
  { id: "teta", nome: "Teta", hz: 6 },
  { id: "alfa", nome: "Alfa", hz: 10 },
  { id: "beta", nome: "Beta", hz: 15 },
  { id: "gama", nome: "Gama", hz: 40 },
];
export const PORTADORA = 200;
// as misturas prontas: o volume de cada canal (0 desliga) e a onda binaural
export const MISTURAS = [
  { id: "voo-noturno", nome: "Voo noturno", volumes: { chuva: 0, cabine: 0.7, marrom: 0, lofi: 0.45, binaural: 0.5 }, binaural: "alfa" },
  { id: "chuva-na-janela", nome: "Chuva na janela", volumes: { chuva: 0.75, cabine: 0.3, marrom: 0, lofi: 0.4, binaural: 0 }, binaural: "alfa" },
  { id: "foco-profundo", nome: "Foco profundo", volumes: { chuva: 0, cabine: 0, marrom: 0.6, lofi: 0, binaural: 0.55 }, binaural: "beta" },
  { id: "so-lofi", nome: "Só lo-fi", volumes: { chuva: 0.25, cabine: 0, marrom: 0, lofi: 0.7, binaural: 0 }, binaural: "alfa" },
];
export const CHAVE = "app-estudos:janela";
export const PADRAO = { mistura: "voo-noturno", volumes: { ...MISTURAS[0].volumes }, binaural: "alfa", geral: 0.8, chuvaNaJanela: true };

const limitar = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const num = (x, padrao) => Number.isFinite(x) ? limitar(Math.round(x * 100) / 100) : padrao;

// as preferências guardadas (um texto JSON, ou nada) → preferências válidas, com o que faltar no padrão
export function lerPreferencias(texto) {
  let p = {};
  try { p = JSON.parse(texto) ?? {}; } catch { p = {}; }
  if (typeof p !== "object" || Array.isArray(p)) p = {};
  const volumes = {};
  for (const c of CANAIS) volumes[c.id] = num(p.volumes?.[c.id], PADRAO.volumes[c.id]);
  const prefs = {
    volumes,
    binaural: BINAURAIS.some(b => b.id === p.binaural) ? p.binaural : PADRAO.binaural,
    geral: num(p.geral, PADRAO.geral),
    chuvaNaJanela: typeof p.chuvaNaJanela === "boolean" ? p.chuvaNaJanela : PADRAO.chuvaNaJanela,
  };
  return { mistura: misturaDe(prefs), ...prefs };
}

// a mistura pronta que bate com os volumes e a onda de agora, ou null quando a pessoa ajustou à mão
export function misturaDe(prefs) {
  return MISTURAS.find(m => CANAIS.every(c => Math.abs((m.volumes[c.id] ?? 0) - prefs.volumes[c.id]) < 0.005) && (m.volumes.binaural === 0 || m.binaural === prefs.binaural))?.id ?? null;
}
export const nomeDaMistura = prefs => MISTURAS.find(m => m.id === misturaDe(prefs))?.nome ?? "Sua mistura";
export const ativos = prefs => CANAIS.filter(c => prefs.volumes[c.id] > 0).map(c => c.id);

// o volume que o ouvido percebe cresce mais devagar que a amplitude: o ganho é o quadrado do volume, vezes o do canal
export const ganhoDe = (canal, volume, geral = 1) => (CANAIS.find(c => c.id === canal)?.ganho ?? 1) * volume ** 2 * geral ** 2;

// a frequência de cada ouvido: a portadora menos e mais metade da diferença
export function binaural(id, portadora = PORTADORA) {
  const hz = BINAURAIS.find(b => b.id === id)?.hz ?? BINAURAIS[1].hz;
  return { hz, esquerda: portadora - hz / 2, direita: portadora + hz / 2 };
}

// sorteio com semente (mulberry32): sempre a mesma sequência para a mesma semente
export function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// deixa o pico em `alvo`
function normalizar(xs, alvo = 0.8) {
  let pico = 0;
  for (const x of xs) pico = Math.max(pico, Math.abs(x));
  if (pico > 0) for (let i = 0; i < xs.length; i++) xs[i] *= alvo / pico;
  return xs;
}

// um laço sem emenda: os últimos m pontos entram no começo com uma rampa de potência constante, e o resultado tem
// xs.length − m pontos. O fim do laço encontra o começo no mesmo valor
export function emendar(xs, m) {
  const n = xs.length - m, out = new Float32Array(n);
  out.set(xs.subarray(0, n));
  for (let i = 0; i < m; i++) {
    const t = i / m, entra = Math.sin(t * Math.PI / 2), sai = Math.cos(t * Math.PI / 2);
    out[i] = xs[i] * entra + xs[n + i] * sai;
  }
  return out;
}

// ruído marrom: o branco integrado, com um vazamento para não fugir do zero
export function ruidoMarrom(n, r) {
  const xs = new Float32Array(n);
  let b = 0;
  for (let i = 0; i < n; i++) { b = (b + 0.02 * (r() * 2 - 1)) / 1.02; xs[i] = b; }
  return normalizar(xs);
}

// ruído rosa: o filtro de Paul Kellet sobre o branco
export function ruidoRosa(n, r) {
  const xs = new Float32Array(n);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < n; i++) {
    const w = r() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
    xs[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362; b6 = w * 0.115926;
  }
  return normalizar(xs);
}

// filtros de um polo, no lugar: passa-baixa e passa-alta com o corte em Hz
export function passaBaixa(xs, corte, taxa) {
  const a = 1 - Math.exp(-2 * Math.PI * corte / taxa);
  let y = 0;
  for (let i = 0; i < xs.length; i++) { y += a * (xs[i] - y); xs[i] = y; }
  return xs;
}
export function passaAlta(xs, corte, taxa) {
  const a = Math.exp(-2 * Math.PI * corte / taxa);
  let x0 = 0, y = 0;
  for (let i = 0; i < xs.length; i++) { y = a * (y + xs[i] - x0); x0 = xs[i]; xs[i] = y; }
  return xs;
}

// o ruído marrom de cada ouvido, independentes, num laço de `seg` segundos
export function somMarrom(taxa, seg = 8, semente = 5) {
  const n = Math.round(taxa * seg), m = Math.round(taxa * 0.5);
  return [1, 2].map(k => emendar(ruidoMarrom(n + m, sorteio(semente * 31 + k)), m));
}

// a cabine: o ronco grave (marrom), o sopro do ar em volta da fuselagem (rosa abafado) e um zumbido baixo dos motores,
// que oscila devagar. Os tons fecham ciclos inteiros em `seg` segundos, então o laço não tem emenda
export function somCabine(taxa, seg = 10, semente = 7) {
  const n = Math.round(taxa * seg), m = Math.round(taxa * 0.5);
  return [1, 2].map(k => {
    const r = sorteio(semente * 31 + k), grave = ruidoMarrom(n + m, r), sopro = passaBaixa(ruidoRosa(n + m, r), 900, taxa);
    const xs = new Float32Array(n + m);
    for (let i = 0; i < n + m; i++) {
      const t = i / taxa, onda = 1 + 0.25 * Math.sin(2 * Math.PI * 0.1 * t + k);
      xs[i] = 0.75 * grave[i] + 0.45 * sopro[i] + onda * (0.035 * Math.sin(2 * Math.PI * 112 * t) + 0.018 * Math.sin(2 * Math.PI * 224 * t + k));
    }
    return emendar(normalizar(xs, 0.8), m);
  });
}

// a chuva: o chiado das gotas ao longe (rosa, sem os graves e sem os agudos demais), que sobe e desce devagar, e as gotas
// que batem no vidro, perto: senoides curtas que somem depressa, cada uma de um lado
export function somChuva(taxa, seg = 9, semente = 11) {
  const n = Math.round(taxa * seg), m = Math.round(taxa * 0.6), total = n + m, r = sorteio(semente);
  const lados = [1, 2].map(k => {
    const xs = passaBaixa(passaAlta(ruidoRosa(total, sorteio(semente * 31 + k)), 400, taxa), 6000, taxa);
    let lento = 0.5, alvo = 0.5;
    for (let i = 0; i < total; i++) {
      if (i % 2048 === 0) alvo = 0.35 + r() * 0.3;
      lento += (alvo - lento) * 0.0002;
      xs[i] *= 0.55 + lento;
    }
    return xs;
  });
  const gotas = Math.round(seg * 38);
  for (let g = 0; g < gotas; g++) {
    const t0 = Math.floor(r() * total), f = 1300 * 3 ** r(), tau = (0.004 + r() * 0.014) * taxa, a = 0.08 + r() ** 3 * 0.55, lado = r();
    const ge = Math.cos(lado * Math.PI / 2), gd = Math.sin(lado * Math.PI / 2), dur = Math.min(total - t0, Math.round(tau * 6));
    for (let i = 0; i < dur; i++) {
      const v = a * Math.exp(-i / tau) * Math.sin(2 * Math.PI * f * (1 + 0.5 * Math.exp(-i / tau)) * i / taxa);
      lados[0][t0 + i] += v * ge; lados[1][t0 + i] += v * gd;
    }
  }
  return lados.map(xs => emendar(normalizar(xs, 0.8), m));
}

// o chiado e os estalos do vinil do lo-fi
export function somVinil(taxa, seg = 6, semente = 13) {
  const n = Math.round(taxa * seg), m = Math.round(taxa * 0.3), r = sorteio(semente);
  const xs = passaBaixa(ruidoRosa(n + m, sorteio(semente + 1)), 3000, taxa);
  for (let i = 0; i < n + m; i++) xs[i] *= 0.05;
  for (let k = 0; k < seg * 9; k++) {
    const t0 = Math.floor(r() * (n + m - 40)), a = 0.15 + r() * 0.5;
    for (let i = 0; i < 30; i++) xs[t0 + i] += a * Math.exp(-i / 5) * (r() * 2 - 1);
  }
  const um = emendar(normalizar(xs, 0.5), m);
  return [um, um];
}

/* O lo-fi: quatro acordes em fá maior (IV, iii, ii e V), um por compasso, a 74 batidas por minuto, com as colcheias em
   suingue. Piano elétrico em FM, baixo, bumbo, caixa e chimbal suaves e uma melodia esparsa na pentatônica, sorteada por
   compasso (o compasso k é sempre o mesmo). Composição do app, para o app */
export const LOFI = {
  bpm: 74,
  suingue: 0.6,
  acordes: [
    { baixo: 46, notas: [62, 65, 69, 72] },  // si bemol maior com sétima e nona
    { baixo: 45, notas: [60, 64, 67, 71] },  // lá menor com sétima e nona
    { baixo: 43, notas: [58, 62, 65, 69] },  // sol menor com sétima e nona
    { baixo: 48, notas: [58, 64, 69, 74] },  // dó com sétima e décima terceira
  ],
  pentatonica: [77, 79, 81, 84, 86],  // fá, sol, lá, dó e ré
};
export const freqMidi = n => 440 * 2 ** ((n - 69) / 12);
// o tempo de cada colcheia no compasso (0 a 7), em segundos desde o começo do compasso, com o suingue
export function tempoDaColcheia(k, bpm = LOFI.bpm, suingue = LOFI.suingue) {
  const batida = 60 / bpm;
  return Math.floor(k / 2) * batida + (k % 2 ? suingue * batida : 0);
}
// o que toca no compasso n: [{ k (colcheia), tipo, notas?, forca, dur (em batidas) }]
export function compassoLofi(n) {
  const r = sorteio(n * 7919 + 101), ac = LOFI.acordes[n % 4], ev = [];
  ev.push({ k: 0, tipo: "piano", notas: ac.notas, forca: 0.8, dur: 3.2 });
  if (r() < 0.6) ev.push({ k: 3, tipo: "piano", notas: ac.notas.slice(1), forca: 0.45, dur: 1.2 });
  ev.push({ k: 0, tipo: "baixo", notas: [ac.baixo], forca: 0.9, dur: 1.4 });
  ev.push({ k: 5, tipo: "baixo", notas: [ac.baixo + (r() < 0.5 ? 7 : 12)], forca: 0.6, dur: 0.8 });
  ev.push({ k: 0, tipo: "bumbo", forca: 1 }, { k: 3, tipo: "bumbo", forca: 0.6 }, { k: 4, tipo: "caixa", forca: 0.8 });
  if (r() < 0.3) ev.push({ k: 7, tipo: "bumbo", forca: 0.45 });
  ev.push({ k: 2, tipo: "caixa", forca: 0.55 }, { k: 6, tipo: "caixa", forca: 0.85 });
  for (let k = 0; k < 8; k++) ev.push({ k, tipo: "chimbal", forca: k % 2 ? 0.35 + r() * 0.2 : 0.6 });
  const notas = r() < 0.75 ? 1 + Math.floor(r() * 2) : 0;
  for (let i = 0; i < notas; i++) ev.push({ k: 1 + Math.floor(r() * 7), tipo: "melodia", notas: [LOFI.pentatonica[Math.floor(r() * 5)]], forca: 0.5 + r() * 0.3, dur: 1.5 });
  return ev;
}

/* O Ambiente: o AudioContext, um nó de ganho por canal, o ganho geral e um compressor na saída. Cada canal só é montado
   (e o ruído dele gerado) quando a pessoa o liga. Guarda as preferências neste aparelho (localStorage) e avisa as telas a
   cada mudança. */
export class Ambiente {
  constructor() { this.ctx = null; this.tocando = false; this.canais = {}; this.ouvintes = new Set(); this._prefs = null; this.relogio = null; }

  get prefs() {
    if (!this._prefs) {
      let texto = null;
      try { texto = globalThis.localStorage?.getItem(CHAVE) ?? null; } catch { /* sem armazenamento local */ }
      this._prefs = lerPreferencias(texto);
    }
    return this._prefs;
  }
  salvar() { try { globalThis.localStorage?.setItem(CHAVE, JSON.stringify(this.prefs)); } catch { /* sem armazenamento local */ } }
  ouvir(fn) { this.ouvintes.add(fn); return () => this.ouvintes.delete(fn); }
  avisar() { for (const fn of [...this.ouvintes]) { try { fn(this); } catch { /* a tela já saiu */ } } }

  // o primeiro toque cria o contexto; no iPhone, a sessão de áudio "playback" toca mesmo com a chave do silencioso
  montar() {
    if (this.ctx) return this.ctx;
    try { if (globalThis.navigator?.audioSession) navigator.audioSession.type = "playback"; } catch { /* navegador sem a Audio Session API */ }
    const C = globalThis.AudioContext || globalThis.webkitAudioContext;
    const ctx = this.ctx = new C();
    this.saida = ctx.createDynamicsCompressor();
    this.saida.threshold.value = -14; this.saida.ratio.value = 3; this.saida.attack.value = 0.01; this.saida.release.value = 0.3;
    this.geral = ctx.createGain(); this.geral.gain.value = 0;
    this.geral.connect(this.saida).connect(ctx.destination);
    globalThis.document?.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && this.tocando && ctx.state !== "running") ctx.resume().catch(() => {}); });
    return ctx;
  }

  laco(lados) {
    const ctx = this.ctx, buf = ctx.createBuffer(2, lados[0].length, ctx.sampleRate);
    buf.copyToChannel(lados[0], 0); buf.copyToChannel(lados[1], 1);
    const fonte = ctx.createBufferSource();
    fonte.buffer = buf; fonte.loop = true;
    return fonte;
  }

  // monta o canal (só na primeira vez em que ele toca)
  canal(id) {
    if (this.canais[id]) return this.canais[id];
    const ctx = this.ctx, taxa = ctx.sampleRate, ganho = ctx.createGain();
    ganho.gain.value = 0; ganho.connect(this.geral);
    const c = { ganho };
    if (id === "chuva" || id === "cabine" || id === "marrom") {
      // o ruído leva uns décimos de segundo para ser gerado: fica para a próxima volta, depois que a tela respondeu ao toque
      setTimeout(() => {
        c.fonte = this.laco(id === "chuva" ? somChuva(taxa) : id === "cabine" ? somCabine(taxa) : somMarrom(taxa));
        c.fonte.connect(ganho); c.fonte.start();
      }, 0);
    } else if (id === "binaural") {
      const f = binaural(this.prefs.binaural), junta = ctx.createChannelMerger(2);
      c.esq = ctx.createOscillator(); c.dir = ctx.createOscillator();
      c.esq.frequency.value = f.esquerda; c.dir.frequency.value = f.direita;
      c.esq.connect(junta, 0, 0); c.dir.connect(junta, 0, 1); junta.connect(ganho);
      c.esq.start(); c.dir.start();
    } else if (id === "lofi") {
      c.barra = ctx.createBiquadFilter(); c.barra.type = "lowpass"; c.barra.frequency.value = 4200;
      c.barra.connect(ganho);
      c.vinil = this.laco(somVinil(taxa)); const v = ctx.createGain(); v.gain.value = 0.25;
      c.vinil.connect(v).connect(c.barra); c.vinil.start();
      const r = sorteio(17), branco = new Float32Array(taxa);
      for (let i = 0; i < taxa; i++) branco[i] = r() * 2 - 1;
      c.ruido = ctx.createBuffer(1, taxa, taxa); c.ruido.copyToChannel(branco, 0);
      c.compasso = 0; c.inicio = ctx.currentTime + 0.1;
    }
    return this.canais[id] = c;
  }

  // aplica os volumes (e liga o relógio do lo-fi quando ele está no volume); rampas curtas, sem estalo
  aplicar() {
    if (!this.ctx) return;
    const p = this.prefs, t = this.ctx.currentTime;
    this.geral.gain.setTargetAtTime(this.tocando ? p.geral ** 2 * 0.9 : 0, t, 0.08);
    for (const c of CANAIS) {
      const v = p.volumes[c.id];
      if (!v && !this.canais[c.id]) continue;
      this.canal(c.id).ganho.gain.setTargetAtTime(ganhoDe(c.id, v), t, 0.12);
    }
    const b = this.canais.binaural;
    if (b) { const f = binaural(p.binaural); b.esq.frequency.setTargetAtTime(f.esquerda, t, 0.2); b.dir.frequency.setTargetAtTime(f.direita, t, 0.2); }
    const lofi = this.tocando && p.volumes.lofi > 0;
    if (lofi && !this.relogio) { const c = this.canal("lofi"); c.inicio = Math.max(c.inicio, t + 0.1); this.relogio = setInterval(() => this.agendar(), 50); this.agendar(); }
    if (!lofi && this.relogio) { clearInterval(this.relogio); this.relogio = null; }
  }

  async tocar() {
    const ctx = this.montar();
    this.tocando = true;
    try { await ctx.resume(); } catch { /* o navegador recusou: tenta no próximo toque */ }
    this.aplicar(); this.avisar();
  }
  pausar() {
    if (!this.tocando) return;
    this.tocando = false; this.aplicar(); this.avisar();
    const ctx = this.ctx;
    setTimeout(() => { if (!this.tocando && ctx?.state === "running") ctx.suspend().catch(() => {}); }, 400);
  }
  alternar() { return this.tocando ? this.pausar() : this.tocar(); }

  mudar(f) { f(this.prefs); this.prefs.mistura = misturaDe(this.prefs); this.salvar(); this.aplicar(); this.avisar(); }
  definirVolume(id, v) { this.mudar(p => { p.volumes[id] = num(v, 0); }); }
  definirBinaural(id) { if (BINAURAIS.some(b => b.id === id)) this.mudar(p => { p.binaural = id; }); }
  definirGeral(v) { this.mudar(p => { p.geral = num(v, PADRAO.geral); }); }
  usarMistura(id) {
    const m = MISTURAS.find(x => x.id === id);
    if (m) this.mudar(p => { p.volumes = { ...m.volumes }; p.binaural = m.binaural; });
  }
  definirChuvaNaJanela(sim) { this.prefs.chuvaNaJanela = !!sim; this.salvar(); this.avisar(); }

  // agenda as colcheias que caem nos próximos 300 ms
  agendar() {
    const c = this.canais.lofi, ctx = this.ctx;
    if (!c || !ctx) return;
    const compasso = 4 * 60 / LOFI.bpm;
    while (c.inicio < ctx.currentTime + 0.3) {
      for (const e of compassoLofi(c.compasso)) this.nota(c, e, c.inicio + tempoDaColcheia(e.k) + (e.tipo === "piano" || e.tipo === "melodia" ? (sorteio(c.compasso * 13 + e.k)() - 0.5) * 0.024 : 0));
      c.compasso++; c.inicio += compasso;
    }
  }

  // um evento do lo-fi no tempo t
  nota(c, e, t) {
    const ctx = this.ctx, batida = 60 / LOFI.bpm;
    if (t < ctx.currentTime) return;
    const env = (destino, pico, ataque, queda, fim) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pico, t + ataque);
      g.gain.setTargetAtTime(0, t + ataque, queda); g.connect(destino);
      setTimeout(() => g.disconnect(), (fim - ctx.currentTime + 0.5) * 1000);
      return g;
    };
    if (e.tipo === "piano" || e.tipo === "melodia") {
      for (const n of e.notas) {
        const f = freqMidi(n), fim = t + e.dur * batida + 1.2, g = env(c.barra, e.forca * (e.tipo === "melodia" ? 0.09 : 0.055), 0.008, e.dur * batida * 0.45, fim);
        const port = ctx.createOscillator(), mod = ctx.createOscillator(), indice = ctx.createGain();
        port.frequency.value = f; mod.frequency.value = f;
        indice.gain.setValueAtTime(f * 1.1, t); indice.gain.setTargetAtTime(f * 0.25, t, 0.25);
        mod.connect(indice).connect(port.frequency); port.connect(g);
        port.start(t); mod.start(t); port.stop(fim); mod.stop(fim);
      }
    } else if (e.tipo === "baixo") {
      const f = freqMidi(e.notas[0]), fim = t + e.dur * batida + 0.6, g = env(c.barra, e.forca * 0.22, 0.012, e.dur * batida * 0.5, fim);
      const o = ctx.createOscillator(), filtro = ctx.createBiquadFilter();
      o.type = "triangle"; o.frequency.value = f; filtro.type = "lowpass"; filtro.frequency.value = 420;
      o.connect(filtro).connect(g); o.start(t); o.stop(fim);
    } else if (e.tipo === "bumbo") {
      const fim = t + 0.5, g = env(c.barra, e.forca * 0.55, 0.004, 0.11, fim), o = ctx.createOscillator();
      o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(46, t + 0.12);
      o.connect(g); o.start(t); o.stop(fim);
    } else {
      const caixa = e.tipo === "caixa", fim = t + (caixa ? 0.35 : 0.1), g = env(c.barra, e.forca * (caixa ? 0.16 : 0.035), 0.002, caixa ? 0.06 : 0.018, fim);
      const s = ctx.createBufferSource(), filtro = ctx.createBiquadFilter();
      s.buffer = c.ruido; filtro.type = caixa ? "bandpass" : "highpass"; filtro.frequency.value = caixa ? 1800 : 7000; filtro.Q.value = caixa ? 0.8 : 0.7;
      s.connect(filtro).connect(g); s.start(t, Math.random() * 0.5); s.stop(fim);
    }
  }
}

// um só ambiente no app: o som continua quando a pessoa troca de tela
export const ambiente = new Ambiente();
