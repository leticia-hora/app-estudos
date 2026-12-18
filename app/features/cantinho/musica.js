/* musica.js — a música do Cantinho do Vitor (D45), gerada pelo próprio app no Web Audio: sem arquivo de áudio, sem
   internet e sem direitos autorais. O Prelúdio em Dó maior, BWV 846, é de J. S. Bach (1722), em domínio público, tocado
   nota a nota a partir da partitura; o lo-fi, o noturno para flauta e a bossa são composições originais, com
   progressões de acordes comuns, que não têm dono. A chuva, a lareira e o ruído marrom são ruído filtrado.
   As partituras e as contas são puras (testadas no Node); só a Vitrola usa o AudioContext, e só depois de um toque. */

export const MUSICAS = [
  { id: "silencio", nome: "Silêncio", curto: "", desc: "Estudar sem música" },
  { id: "lofi", nome: "Lo-fi da estante", curto: "Lo-fi", desc: "Piano elétrico, chiado de vinil e batida mansa · composição original" },
  { id: "bach", nome: "Prelúdio em Dó maior", curto: "Bach", desc: "J. S. Bach, BWV 846, de 1722 · domínio público" },
  { id: "flauta", nome: "Noturno para flauta", curto: "Flauta", desc: "Flauta, harpa e cordas, bem devagar · composição original" },
  { id: "bossa", nome: "Bossa da varanda", curto: "Bossa", desc: "Violão de nylon no balanço da bossa, estilo MPB · composição original" },
];
export const AMBIENTES = [
  { id: "nenhum", nome: "Nenhum", curto: "", desc: "Só a música" },
  { id: "chuva", nome: "Chuva na janela", curto: "Chuva", desc: "Garoa suave no vidro" },
  { id: "lareira", nome: "Lareira", curto: "Lareira", desc: "A lenha estalando baixinho" },
  { id: "marrom", nome: "Ruído marrom", curto: "Ruído", desc: "Fundo grave e contínuo, para concentrar" },
];

// notas: "C4" é o dó central; # e b valem
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function midi(nota) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(nota);
  if (!m) throw new Error(`nota inválida: ${nota}`);
  return 12 * (Number(m[3]) + 1) + SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
export const freq = nota => 440 * 2 ** ((midi(nota) - 69) / 12);

// sorteio estável (mulberry32), para o "improviso" do lo-fi e os pingos da chuva variarem sem nunca repetir igual
export function sorteio(semente) {
  let a = semente >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* Bach, BWV 846, compassos 1 a 19: as cinco notas de cada compasso. Em cada meio compasso, a mão esquerda segura as
   duas mais graves e a direita toca as três de cima duas vezes: n1 n2 n3 n4 n5 n3 n4 n5, em semicolcheias. Harmonia:
   C, Dm7/C, G7/B, C, Am/C, D7/C, G/B, Cmaj7/B, Am7, D7, G, Gº7, Dm/F, Fº7, C/E, Fmaj7/E, Dm7, G7 e C. */
export const BACH = [
  ["C4", "E4", "G4", "C5", "E5"], ["C4", "D4", "A4", "D5", "F5"], ["B3", "D4", "G4", "D5", "F5"], ["C4", "E4", "G4", "C5", "E5"],
  ["C4", "E4", "A4", "E5", "A5"], ["C4", "D4", "F#4", "A4", "D5"], ["B3", "D4", "G4", "D5", "G5"], ["B3", "C4", "E4", "G4", "C5"],
  ["A3", "C4", "E4", "G4", "C5"], ["D3", "A3", "D4", "F#4", "C5"], ["G3", "B3", "D4", "G4", "B4"], ["G3", "Bb3", "E4", "G4", "C#5"],
  ["F3", "A3", "D4", "A4", "D5"], ["F3", "Ab3", "D4", "F4", "B4"], ["E3", "G3", "C4", "G4", "C5"], ["E3", "F3", "A3", "C4", "F4"],
  ["D3", "F3", "A3", "C4", "F4"], ["G2", "D3", "G3", "B3", "F4"], ["C3", "E3", "G3", "C4", "E4"],
];
// as 16 notas de um compasso do prelúdio: { passo (semicolcheia), nota, dur (em semicolcheias), vel }
export function bachCompasso(n) {
  const [n1, n2, n3, n4, n5] = BACH[n], ev = [];
  for (const m of [0, 8]) {
    ev.push({ passo: m, nota: n1, dur: 8, vel: 0.5 }, { passo: m + 1, nota: n2, dur: 7, vel: 0.42 });
    [n3, n4, n5, n3, n4, n5].forEach((nota, i) => ev.push({ passo: m + 2 + i, nota, dur: 2.5, vel: i % 3 === 0 ? 0.36 : 0.3 }));
  }
  return ev;
}

// lo-fi: Dm9, G13, Cmaj9 e Am9, um compasso cada; o baixo à parte e os acordes do piano elétrico em registro médio
export const LOFI = [
  { baixo: "D2", acorde: ["F3", "A3", "C4", "E4"] }, { baixo: "G2", acorde: ["F3", "B3", "E4", "A4"] },
  { baixo: "C2", acorde: ["E3", "G3", "B3", "D4"] }, { baixo: "A1", acorde: ["G3", "C4", "E4", "B4"] },
];
const PENTA = ["D5", "F5", "G5", "A5", "C6", "D6"];  // a pentatônica de ré menor, para o improviso calmo
// o que toca no compasso n do lo-fi, em colcheias (0 a 7) com suingue aplicado na hora de tocar
export function lofiCompasso(n, sorte = sorteio(n * 7919 + 13)) {
  const { baixo, acorde } = LOFI[n % LOFI.length], ev = [];
  ev.push({ voz: "ep", passo: 0, notas: acorde, dur: 7, vel: 0.22 }, { voz: "baixo", passo: 0, nota: baixo, dur: 3, vel: 0.5 }, { voz: "baixo", passo: 5, nota: baixo, dur: 2, vel: 0.35 });
  for (const p of [0, 5]) ev.push({ voz: "bumbo", passo: p, vel: p ? 0.45 : 0.6 });
  for (const p of [2, 6]) ev.push({ voz: "caixa", passo: p, vel: 0.22 });
  for (let p = 0; p < 8; p++) ev.push({ voz: "chimbal", passo: p, vel: p % 2 ? 0.05 : 0.08 });
  if (n % 2 === 1) {  // a cada dois compassos, duas ou três notas soltas por cima, nunca iguais
    const k = 2 + Math.floor(sorte() * 2);
    for (let i = 0; i < k; i++) ev.push({ voz: "sino", passo: 1 + Math.floor(sorte() * 6), nota: PENTA[Math.floor(sorte() * PENTA.length)], dur: 3, vel: 0.12 });
  }
  return ev;
}

// noturno para flauta (original): lá menor, 3/4, 16 compassos. A harmonia de cada compasso e a melodia em semínimas
export const NOTURNO = [
  { acorde: ["A2", "E3", "A3", "C4"], melodia: [["E5", 2], ["D5", 1]] }, { acorde: ["F2", "C3", "F3", "A3"], melodia: [["C5", 3]] },
  { acorde: ["C3", "G3", "C4", "E4"], melodia: [["E5", 1], ["G5", 1], ["E5", 1]] }, { acorde: ["G2", "D3", "G3", "B3"], melodia: [["D5", 3]] },
  { acorde: ["A2", "E3", "A3", "C4"], melodia: [["C5", 1], ["B4", 1], ["A4", 1]] }, { acorde: ["D3", "A3", "D4", "F4"], melodia: [["F5", 2], ["E5", 1]] },
  { acorde: ["E2", "B2", "D3", "G#3"], melodia: [["D5", 1], ["B4", 1], ["G#4", 1]] }, { acorde: ["A2", "E3", "A3", "C4"], melodia: [["A4", 3]] },
  { acorde: ["F2", "C3", "F3", "A3"], melodia: [["A4", 1], ["C5", 1], ["F5", 1]] }, { acorde: ["G2", "D3", "G3", "B3"], melodia: [["G5", 2], ["F5", 1]] },
  { acorde: ["E2", "B2", "E3", "G3"], melodia: [["E5", 1], ["G5", 1], ["B5", 1]] }, { acorde: ["A2", "E3", "A3", "C4"], melodia: [["A5", 2], ["G5", 1]] },
  { acorde: ["D3", "A3", "D4", "F4"], melodia: [["F5", 1], ["E5", 1], ["D5", 1]] }, { acorde: ["G2", "D3", "G3", "B3"], melodia: [["B4", 2], ["D5", 1]] },
  { acorde: ["C3", "G3", "B3", "E4"], melodia: [["E5", 1], ["C5", 1], ["B4", 1]] }, { acorde: ["E2", "B2", "D3", "G#3"], melodia: [["G#4", 2], ["B4", 1]] },
];
// o compasso n do noturno, em colcheias (0 a 5): a harpa sobe pelo acorde, as cordas seguram e a flauta canta
export function noturnoCompasso(n) {
  const { acorde, melodia } = NOTURNO[n % NOTURNO.length], ev = [];
  [0, 1, 2, 3, 2, 1].forEach((i, p) => ev.push({ voz: "harpa", passo: p, nota: acorde[i], dur: 5, vel: p ? 0.16 : 0.24 }));
  ev.push({ voz: "cordas", passo: 0, notas: acorde.slice(1), dur: 6, vel: 0.05 });
  let p = 0;
  for (const [nota, tempos] of melodia) { ev.push({ voz: "flauta", passo: p, nota, dur: tempos * 2 - 0.2, vel: 0.2 }); p += tempos * 2; }
  return ev;
}

// bossa (original): Dm9, G13, Cmaj9 e A7(b13), dois compassos cada. Em cada par de compassos, o polegar faz o baixo
// em 1 e 3 (tônica e quinta) e os dedos tocam o acorde no balanço sincopado da bossa
export const BOSSA = [
  { baixo: ["D2", "A2"], acorde: ["F3", "A3", "C4", "E4"] }, { baixo: ["G2", "D3"], acorde: ["F3", "B3", "E4", "A4"] },
  { baixo: ["C3", "G2"], acorde: ["E3", "G3", "B3", "D4"] }, { baixo: ["A2", "E2"], acorde: ["G3", "B3", "C#4", "F4"] },
];
const BATIDA = [0, 3, 6, 10, 13];  // as batidas do acorde em 16 colcheias (dois compassos)
export function bossaCompasso(n) {
  const { baixo, acorde } = BOSSA[Math.floor(n / 2) % BOSSA.length], ev = [], meio = n % 2;
  for (const p of [0, 4]) ev.push({ voz: "violao", passo: p, nota: baixo[p ? 1 : 0], dur: 3.5, vel: 0.5 });
  for (const b of BATIDA) if (Math.floor(b / 8) === meio) ev.push({ voz: "violao", passo: b % 8, notas: acorde, dur: 2.5, vel: 0.3, rasgo: 0.012 });
  for (let p = 0; p < 8; p++) ev.push({ voz: "ganza", passo: p, vel: p % 2 ? 0.035 : 0.06 });
  return ev;
}

// cada música: andamento (semínimas por minuto), passos por semínima, passos por compasso, compassos e o gerador
export const PECAS = {
  bach: { bpm: 66, porTempo: 4, porCompasso: 16, compassos: BACH.length + 1, compasso: n => n < BACH.length ? bachCompasso(n) : [{ passo: 0, nota: "C3", dur: 12, vel: 0.35 }, { passo: 0, nota: "G3", dur: 12, vel: 0.28 }, { passo: 0, nota: "C4", dur: 12, vel: 0.3 }, { passo: 0, nota: "E4", dur: 12, vel: 0.28 }] },
  lofi: { bpm: 74, porTempo: 2, porCompasso: 8, compassos: 8, compasso: lofiCompasso, suingue: 0.62 },
  flauta: { bpm: 58, porTempo: 2, porCompasso: 6, compassos: NOTURNO.length, compasso: noturnoCompasso },
  bossa: { bpm: 132, porTempo: 2, porCompasso: 8, compassos: 8, compasso: bossaCompasso, suingue: 0.53 },
};
// segundos de um passo e o deslocamento do suingue (a colcheia de trás atrasa um pouco)
export const duracaoPasso = peca => 60 / peca.bpm / peca.porTempo;
export const tempoDoPasso = (peca, passo) => {
  const d = duracaoPasso(peca);
  return passo * d + (peca.suingue && passo % 2 === 1 ? (peca.suingue - 0.5) * 2 * d : 0);
};

/* ---------- a parte de som: só roda no navegador, depois de um toque ---------- */

// as vozes: cada uma agenda nós do Web Audio no tempo t e se desliga sozinha
function envelope(ctx, destino, t, pico, ataque, queda, fim) {
  const g = ctx.createGain();
  g.gain.value = 0.0001;  // antes do primeiro evento o ganho vale 1: começa calado
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, pico), t + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(ataque + 0.01, queda));
  g.connect(destino);
  return { g, fim: t + Math.max(queda, fim) + 0.05 };
}
function osc(ctx, tipo, f, t, fim, destino, detune = 0) {
  const o = ctx.createOscillator();
  o.type = tipo; o.frequency.setValueAtTime(f, t); if (detune) o.detune.setValueAtTime(detune, t);
  o.connect(destino); o.start(t); o.stop(fim);
  return o;
}
const VOZES = {
  // piano macio: parciais com queda exponencial, mais longa nos graves
  piano(ctx, d, t, nota, dur, vel, passo) {
    const f = freq(nota), m = midi(nota), queda = Math.max(0.8, 4.2 - (m - 40) * 0.06), soltura = Math.min(queda, dur * passo + 0.9);
    const filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = Math.min(9000, 1800 + f * 3); filtro.connect(d);
    const { g, fim } = envelope(ctx, filtro, t, vel * 0.5, 0.006, soltura, soltura);
    [[1, 1], [2, 0.32], [3, 0.12], [4.01, 0.05]].forEach(([k, a]) => { const ga = ctx.createGain(); ga.gain.value = a; ga.connect(g); osc(ctx, "sine", f * k, t, fim, ga); });
  },
  // piano elétrico (FM, como um Rhodes) para o lo-fi, com o vibrato lento da fita
  ep(ctx, d, t, notas, dur, vel, passo, vibrato) {
    for (const nota of notas) {
      const f = freq(nota), soltura = dur * passo + 0.6;
      const t1 = t + Math.random() * 0.012, { g, fim } = envelope(ctx, d, t1, vel * 0.55, 0.012, soltura, soltura);
      const mod = ctx.createOscillator(), mg = ctx.createGain();
      mod.frequency.value = f; mg.gain.setValueAtTime(f * 1.1, t1); mg.gain.exponentialRampToValueAtTime(f * 0.12, t1 + 0.7);
      mod.connect(mg); mod.start(t1); mod.stop(fim);
      const o = osc(ctx, "sine", f, t1, fim, g);
      mg.connect(o.frequency);
      if (vibrato) vibrato.connect(o.detune);
    }
  },
  sino(ctx, d, t, nota, dur, vel, passo) {
    const f = freq(nota), { g, fim } = envelope(ctx, d, t, vel, 0.004, dur * passo + 1.4, dur * passo + 1.4);
    osc(ctx, "sine", f, t, fim, g); const g2 = ctx.createGain(); g2.gain.value = 0.25; g2.connect(g); osc(ctx, "sine", f * 4.01, t, fim, g2);
  },
  baixo(ctx, d, t, nota, dur, vel, passo) {
    const f = freq(nota), { g, fim } = envelope(ctx, d, t, vel * 0.6, 0.02, dur * passo + 0.2, dur * passo + 0.2);
    osc(ctx, "triangle", f, t, fim, g); osc(ctx, "sine", f * 2, t, fim, g);
  },
  // flauta: seno com um pouco de harmônico, sopro (ruído filtrado) no ataque e vibrato que chega depois
  flauta(ctx, d, t, nota, dur, vel, passo, _v, ruido) {
    const f = freq(nota), total = dur * passo, fim = t + total + 0.3, g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel * 0.5, t + 0.09); g.gain.setValueAtTime(vel * 0.5, t + Math.max(0.1, total - 0.12));
    g.gain.linearRampToValueAtTime(0.0001, t + total + 0.25); g.connect(d);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.006, t + 0.6);
    lfo.connect(lg); lfo.start(t); lfo.stop(fim);
    for (const [k, a] of [[1, 1], [2, 0.12], [3, 0.04]]) { const ga = ctx.createGain(); ga.gain.value = a; ga.connect(g); const o = osc(ctx, "sine", f * k, t, fim, ga); lg.connect(o.frequency); }
    if (ruido) {
      const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), sg = ctx.createGain();
      s.buffer = ruido; bp.type = "bandpass"; bp.frequency.value = f * 2; bp.Q.value = 1.4;
      sg.gain.setValueAtTime(vel * 0.25, t); sg.gain.exponentialRampToValueAtTime(vel * 0.04, t + 0.25); sg.gain.linearRampToValueAtTime(0.0001, t + total + 0.2);
      s.connect(bp); bp.connect(sg); sg.connect(d); s.start(t, Math.random()); s.stop(fim);
    }
  },
  harpa(ctx, d, t, nota, dur, vel, passo) { VOZES.piano(ctx, d, t, nota, dur, vel * 0.8, passo); },
  cordas(ctx, d, t, notas, dur, vel, passo) {
    const total = dur * passo, fim = t + total + 0.8;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.connect(d);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.8); g.gain.setValueAtTime(vel, t + total - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + total + 0.7); g.connect(lp);
    for (const nota of notas) for (const det of [-7, 7]) osc(ctx, "sawtooth", freq(nota), t, fim, g, det);
  },
  // violão de nylon: Karplus-Strong calculado uma vez por nota e guardado
  violao(ctx, d, t, notas, dur, vel, passo, _v, _r, cordas, rasgo = 0) {
    [].concat(notas).forEach((nota, i) => {
      const s = ctx.createBufferSource(), g = ctx.createGain(), tt = t + i * rasgo;
      s.buffer = cordas(nota); g.gain.setValueAtTime(vel, tt); g.gain.setTargetAtTime(0.0001, tt + dur * passo, 0.25);
      s.connect(g); g.connect(d); s.start(tt); s.stop(tt + dur * passo + 1.5);
    });
  },
  bumbo(ctx, d, t, vel) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); g.connect(d); o.start(t); o.stop(t + 0.35);
  },
  ruidoCurto(ctx, d, t, vel, ruido, tipo, f, q, queda) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = ruido; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q;
    g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + queda);
    s.connect(fl); fl.connect(g); g.connect(d); s.start(t, Math.random() * 1.5); s.stop(t + queda + 0.02);
  },
};

// os ruídos de base: branco e marrom, de 4 segundos, feitos uma vez
export function ruidos(ctx) {
  const n = ctx.sampleRate * 4, branco = ctx.createBuffer(1, n, ctx.sampleRate), marrom = ctx.createBuffer(1, n, ctx.sampleRate);
  const b = branco.getChannelData(0), m = marrom.getChannelData(0), sorte = sorteio(42);
  let ultimo = 0;
  for (let i = 0; i < n; i++) { const x = sorte() * 2 - 1; b[i] = x; ultimo = (ultimo + 0.02 * x) / 1.02; m[i] = ultimo * 3.5; }
  return { branco, marrom };
}
// a corda pinçada (Karplus-Strong): ruído suavizado que decai, como um violão de nylon
export function corda(ctx, f) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 2.4), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const p = Math.max(2, Math.round(sr / f)), anel = new Float32Array(p), sorte = sorteio(Math.round(f * 100));
  for (let i = 0; i < p; i++) anel[i] = sorte() * 2 - 1;
  for (let k = 0; k < 2; k++) for (let i = 0; i < p; i++) anel[i] = 0.5 * (anel[i] + anel[(i + 1) % p]);  // nylon: menos brilho
  let i = 0, pico = 0;
  for (let j = 0; j < n; j++) { const v = anel[i]; d[j] = v; anel[i] = 0.4985 * (v + anel[(i + 1) % p]); i = (i + 1) % p; pico = Math.max(pico, Math.abs(v)); }
  if (pico) for (let j = 0; j < n; j++) d[j] /= pico;
  return buf;
}

// agenda o compasso n da peça a partir do tempo t0, no destino; devolve quando acaba
export function agendarCompasso(ctx, destino, peca, n, t0, extras) {
  const d = duracaoPasso(peca);
  for (const e of peca.compasso(n)) {
    const t = t0 + tempoDoPasso(peca, e.passo), voz = e.voz || "piano";
    if (voz === "bumbo") VOZES.bumbo(ctx, destino, t, e.vel);
    else if (voz === "caixa") VOZES.ruidoCurto(ctx, destino, t, e.vel, extras.ruido.branco, "bandpass", 1800, 0.8, 0.18);
    else if (voz === "chimbal") VOZES.ruidoCurto(ctx, destino, t, e.vel, extras.ruido.branco, "highpass", 7000, 0.7, 0.04);
    else if (voz === "ganza") VOZES.ruidoCurto(ctx, destino, t, e.vel, extras.ruido.branco, "highpass", 5000, 0.7, 0.05);
    else if (voz === "violao") VOZES.violao(ctx, destino, t, e.notas || e.nota, e.dur, e.vel, d, null, null, extras.corda, e.rasgo);
    else if (voz === "ep") VOZES.ep(ctx, destino, t, e.notas, e.dur, e.vel, d, extras.vibrato);
    else if (voz === "cordas") VOZES.cordas(ctx, destino, t, e.notas, e.dur, e.vel, d);
    else if (voz === "flauta") VOZES.flauta(ctx, destino, t, e.nota, e.dur, e.vel, d, null, extras.ruido.branco);
    else VOZES[voz](ctx, destino, t, e.nota, e.dur, e.vel, d);
  }
  return t0 + d * peca.porCompasso;
}

// o som de fundo: a base contínua (ruído filtrado em laço) e os eventos soltos (pingos, estalos)
export function montarAmbiente(ctx, destino, id, ruido) {
  const nos = [];
  const laco = (buffer, filtros, ganho) => {
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buffer; s.loop = true; g.gain.value = ganho;
    let ultimo = s;
    for (const [tipo, f, q] of filtros) { const fl = ctx.createBiquadFilter(); fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; ultimo.connect(fl); ultimo = fl; nos.push(fl); }
    ultimo.connect(g); g.connect(destino); s.start(ctx.currentTime, Math.random() * 3); nos.push(s, g);
  };
  if (id === "chuva") { laco(ruido.branco, [["highpass", 500, 0.5], ["lowpass", 5200, 0.5]], 0.11); laco(ruido.marrom, [["lowpass", 700, 0.5]], 0.12); }
  if (id === "lareira") { laco(ruido.marrom, [["lowpass", 380, 0.6]], 0.5); laco(ruido.branco, [["bandpass", 2600, 0.6]], 0.006); }
  if (id === "marrom") laco(ruido.marrom, [["lowpass", 900, 0.5]], 0.42);
  return nos;
}
// os eventos do som de fundo numa janela de tempo: pingos na chuva, estalos na lareira
export function agendarAmbiente(ctx, destino, id, de, ate, ruido, sorte) {
  if (id === "chuva") {
    for (let t = de; t < ate; t += 0.01) if (sorte() < 0.28) VOZES.ruidoCurto(ctx, destino, t, 0.015 + sorte() * 0.05, ruido.branco, "bandpass", 1800 + sorte() * 4200, 3, 0.012 + sorte() * 0.02);
  }
  if (id === "lareira") {
    for (let t = de; t < ate; t += 0.01) if (sorte() < 0.045) {
      const k = sorte() < 0.25 ? 3 : 1;
      for (let i = 0; i < k; i++) VOZES.ruidoCurto(ctx, destino, t + i * 0.012, 0.06 + sorte() * 0.22, ruido.branco, "highpass", 1400 + sorte() * 2600, 0.8, 0.004 + sorte() * 0.01);
    }
  }
}

/* A Vitrola: uma música e um som de fundo por vez, com troca suave (1,2 s) e volume. O relógio do Web Audio agenda os
   compassos um pouco antes da hora (olhando 0,25 s à frente), para nada atrasar quando a tela trava um instante. */
export class Vitrola {
  constructor(aoMudar = () => {}) { this.ctx = null; this.musica = "silencio"; this.ambiente = "nenhum"; this.vol = 0.7; this.aoMudar = aoMudar; this.relogio = null; }
  // cria o som só no primeiro toque (o iPhone exige) e toca mesmo com a chave do silencioso ligada
  acordar() {
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch { /* navegador sem a Audio Session API */ }
      const C = globalThis.AudioContext || globalThis.webkitAudioContext;
      this.ctx = new C();
      const c = this.ctx;
      this.comp = c.createDynamicsCompressor(); this.comp.threshold.value = -18; this.comp.ratio.value = 3; this.comp.connect(c.destination);
      this.mestre = c.createGain(); this.mestre.gain.value = this.ganho(); this.mestre.connect(this.comp);
      this.ruido = ruidos(c);
      const cache = new Map();
      this.corda = nota => cache.get(nota) ?? cache.set(nota, corda(c, freq(nota))).get(nota);
      this.vibrato = c.createGain(); this.vibrato.gain.value = 7; const lfo = c.createOscillator(); lfo.frequency.value = 0.33; lfo.connect(this.vibrato); lfo.start();
      this.sorte = sorteio(Date.now() % 100000);
    }
    if (this.ctx.state !== "running") this.ctx.resume();
    return this.ctx;
  }
  ganho() { return 0.95 * this.vol * this.vol; }
  volume(v) { this.vol = Math.min(1, Math.max(0, v)); if (this.mestre) this.mestre.gain.setTargetAtTime(this.ganho(), this.ctx.currentTime, 0.05); }
  tocando() { return this.musica !== "silencio" || this.ambiente !== "nenhum"; }
  // troca suave: a faixa antiga desce e se desliga; a nova sobe
  trocar(antiga, nos = []) {
    if (!antiga) return;
    const t = this.ctx.currentTime;
    antiga.gain.cancelScheduledValues(t); antiga.gain.setValueAtTime(antiga.gain.value, t); antiga.gain.linearRampToValueAtTime(0, t + 1.2);
    setTimeout(() => { antiga.disconnect(); for (const n of nos) try { n.stop?.(); } catch { /* já parou */ } }, 1600);
  }
  escolherMusica(id) {
    if (!PECAS[id] && id !== "silencio") return;
    const c = this.acordar();
    this.trocar(this.faixa);
    this.faixa = null; this.musica = id;
    if (PECAS[id]) {
      this.faixa = c.createGain(); this.faixa.gain.setValueAtTime(0, c.currentTime); this.faixa.gain.linearRampToValueAtTime(1, c.currentTime + 1.2); this.faixa.connect(this.mestre);
      this.peca = PECAS[id]; this.compasso = 0; this.proximo = c.currentTime + 0.12;
    }
    this.vigiar(); this.aoMudar(this);
  }
  escolherAmbiente(id) {
    if (!AMBIENTES.some(a => a.id === id)) return;
    const c = this.acordar();
    this.trocar(this.fundo, this.fundoNos);
    this.fundo = null; this.fundoNos = []; this.ambiente = id;
    if (id !== "nenhum") {
      this.fundo = c.createGain(); this.fundo.gain.setValueAtTime(0, c.currentTime); this.fundo.gain.linearRampToValueAtTime(1, c.currentTime + 1.2); this.fundo.connect(this.mestre);
      this.fundoNos = montarAmbiente(c, this.fundo, id, this.ruido); this.fundoAte = c.currentTime;
    }
    this.vigiar(); this.aoMudar(this);
  }
  vigiar() {
    if (this.relogio || !this.tocando()) return;
    this.relogio = setInterval(() => this.passo(), 50);
  }
  passo() {
    if (!this.ctx || !this.tocando()) { clearInterval(this.relogio); this.relogio = null; return; }
    const agora = this.ctx.currentTime, frente = agora + 0.25;
    if (this.faixa && this.peca) {
      if (this.proximo < agora) this.proximo = agora + 0.05;  // a tela travou: recomeça do compasso atual, sem empilhar
      while (this.proximo < frente) {
        this.proximo = agendarCompasso(this.ctx, this.faixa, this.peca, this.compasso, this.proximo, this);
        this.compasso = (this.compasso + 1) % this.peca.compassos;
      }
    }
    if (this.fundo) { const de = Math.max(this.fundoAte, agora); agendarAmbiente(this.ctx, this.fundo, this.ambiente, de, frente, this.ruido, this.sorte); this.fundoAte = Math.max(de, frente); }
  }
  // parar tudo (ao sair do cantinho): desce o volume e suspende o som
  parar() {
    if (!this.ctx) return;
    this.trocar(this.faixa); this.trocar(this.fundo, this.fundoNos);
    this.faixa = this.fundo = null; this.fundoNos = []; this.musica = "silencio"; this.ambiente = "nenhum";
    clearInterval(this.relogio); this.relogio = null;
    const c = this.ctx; setTimeout(() => { if (!this.tocando() && c.state === "running") c.suspend(); }, 1500);
    this.aoMudar(this);
  }
}
