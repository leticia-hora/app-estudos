// confere a janela da Letícia (D46): o período do céu pela hora, a cena em SVG (app/ui/janela.js) nos dois tempos e nos
// cinco períodos, só com classes e tokens, e as contas dos sons (app/features/janela/som.js): as preferências, as misturas,
// as frequências das ondas binaurais, os ruídos gerados (sem NaN, no pico certo e sem emenda no laço) e o lo-fi.
import fs from 'node:fs';
import { periodoDe, cenaJanela, descreverJanela, PERIODOS, TEMPOS } from '../app/ui/janela.js';
import {
  CANAIS, BINAURAIS, MISTURAS, PADRAO, lerPreferencias, misturaDe, nomeDaMistura, ativos, ganhoDe, binaural, emendar,
  ruidoMarrom, ruidoRosa, somChuva, somCabine, somMarrom, somVinil, sorteio, compassoLofi, tempoDaColcheia, freqMidi, LOFI, Ambiente,
} from '../app/features/janela/som.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

// o período do céu
const esperado = { 0: 'noite', 3: 'noite', 4: 'madrugada', 5: 'madrugada', 6: 'manha', 10: 'manha', 11: 'tarde', 15: 'tarde', 16: 'entardecer', 18: 'entardecer', 19: 'noite', 23: 'noite' };
ok(Object.entries(esperado).every(([h, p]) => periodoDe(+h) === p), 'o período pela hora: madrugada às 4, manhã às 6, tarde às 11, fim de tarde às 16 e noite às 19');
ok(descreverJanela('noite', 'chuva') === 'A vista da janela, chovendo no pátio do aeroporto, à noite.', 'o texto para o leitor de tela');

// a cena: os dois tempos e os cinco períodos
for (const tempo of Object.keys(TEMPOS)) for (const periodo of Object.keys(PERIODOS)) {
  const s = cenaJanela({ periodo, tempo, id: `t-${tempo}-${periodo}` }).s;
  const ids = [...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  const usados = [...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]);
  ok(s.startsWith('<svg class="janela"') && s.includes(`data-periodo="${periodo}"`) && s.includes(`data-tempo="${tempo}"`) && s.includes('aria-hidden="true"'), `${tempo}, ${periodo}: o SVG, com o período e o tempo, decorativo sem rótulo`);
  ok(!/#[0-9A-Fa-f]{3,8}\b/.test(s.replace(/url\(#[^)]+\)/g, '')) && !/\brgba?\(/.test(s), `${tempo}, ${periodo}: nenhuma cor fixa (só classes e tokens)`);
  ok(usados.every(u => ids.includes(u)) && new Set(ids).size === ids.length && ids.every(i => i.startsWith(`t-${tempo}-${periodo}-`)), `${tempo}, ${periodo}: os gradientes e o recorte usados existem e levam o id da cena`);
}
const chuva = cenaJanela({ periodo: 'noite', tempo: 'chuva', id: 'a' }).s, ceu = cenaJanela({ periodo: 'noite', tempo: 'ceu', id: 'b' }).s, dia = cenaJanela({ periodo: 'tarde', tempo: 'ceu', id: 'c' }).s;
ok(chuva.includes('jan-gotas') && chuva.includes('jan-escorre') && chuva.includes('jan-chuva-fora') && chuva.includes('jan-luz-azul') && chuva.includes('jan-terminal'), 'chovendo no pátio: as gotas no vidro, as que escorrem, a chuva lá fora, as luzes azuis da pista e o terminal');
ok(!ceu.includes('jan-gotas') && ceu.includes('jan-nuvem') && ceu.includes('jan-estrela') && ceu.includes('jan-lua'), 'em voo à noite: nuvens, estrelas e lua, sem gotas');
ok(!dia.includes('jan-estrela') && dia.includes('jan-sol') && dia.includes('jan-rastro'), 'em voo à tarde: o sol e o avião ao longe com o rastro, sem estrelas');
ok([chuva, ceu, dia].every(s => s.includes('jan-asa') && s.includes('jan-luz-vermelha') && s.includes('jan-strobe') && s.includes('jan-cortina')), 'sempre: a asa com o winglet, a luz vermelha, o strobe e a cortina');
ok(cenaJanela({ periodo: 'x', tempo: 'y' }).s.includes('data-periodo="tarde"') && cenaJanela({ periodo: 'x', tempo: 'y' }).s.includes('data-tempo="chuva"'), 'período ou tempo desconhecidos: tarde e chuva');
const rot = cenaJanela({ periodo: 'manha', tempo: 'ceu', vista: 'janela', rotulo: 'Vista <x>' }).s;
ok(rot.includes('role="img"') && rot.includes('aria-label="Vista &lt;x&gt;"') && !rot.includes('aria-hidden') && rot.includes('viewBox="76 2 168 196"'), 'com rótulo e de perto: role="img", o rótulo com escape e o recorte da janela');
ok(cenaJanela({ periodo: 'tarde', tempo: 'ceu', id: 's' }).s === cenaJanela({ periodo: 'tarde', tempo: 'ceu', id: 's' }).s, 'a mesma cena a cada visita (sorteio com semente)');

// as cores da cena estão no tokens.css e os estilos no janela.css
const tokens = fs.readFileSync(new URL('../app/ui/tokens.css', import.meta.url), 'utf8'), css = fs.readFileSync(new URL('../app/ui/janela.css', import.meta.url), 'utf8');
const pedidos = [...new Set([...css.matchAll(/var\((--jan-[\w-]+)\)/g)].map(m => m[1]))];
const faltam = pedidos.filter(t => !tokens.includes(`${t}:`));
ok(pedidos.length > 40 && !faltam.length, `o janela.css só usa tokens --jan-* que existem (${pedidos.length})` + (faltam.length ? `; faltam: ${faltam.join(', ')}` : ''));
ok(!/#[0-9A-Fa-f]{3,8}\b/.test(css), 'o janela.css não tem cor fixa');
ok(/prefers-reduced-motion: no-preference/.test(css) && /\.jan-longe, \.jan-decola \{ opacity: 0; \}/.test(css), 'o movimento só com prefers-reduced-motion: no-preference; sem ele, os aviões ao longe não aparecem');

// as preferências
const pad = lerPreferencias(null);
ok(pad.mistura === 'voo-noturno' && pad.geral === PADRAO.geral && pad.chuvaNaJanela === true && pad.binaural === 'alfa', 'sem nada guardado: o voo noturno, o volume geral e a chuva na janela');
const lido = lerPreferencias(JSON.stringify({ volumes: { chuva: 1.7, cabine: -2, lofi: 0.333, marrom: 'x' }, binaural: 'delta', geral: 0.5, chuvaNaJanela: false }));
ok(lido.volumes.chuva === 1 && lido.volumes.cabine === 0 && lido.volumes.lofi === 0.33 && lido.volumes.marrom === PADRAO.volumes.marrom, 'volumes fora da faixa ficam entre 0 e 1, arredondados; inválidos voltam ao padrão');
ok(lido.binaural === 'alfa' && lido.geral === 0.5 && lido.chuvaNaJanela === false && lido.mistura === null, 'onda desconhecida volta para alfa; a mistura ajustada à mão não tem nome');
ok(lerPreferencias('{quebrado').mistura === 'voo-noturno' && lerPreferencias('[1,2]').mistura === 'voo-noturno', 'texto quebrado ou que não é objeto: o padrão');
for (const m of MISTURAS) ok(misturaDe({ volumes: { ...m.volumes }, binaural: m.binaural }) === m.id && CANAIS.every(c => c.id in m.volumes), `a mistura "${m.nome}" se reconhece pelos volumes`);
ok(nomeDaMistura(lido) === 'Sua mistura' && nomeDaMistura(pad) === 'Voo noturno', 'o nome da mistura no tocador');
ok(ativos(pad).join() === 'cabine,lofi,binaural', 'os canais ligados no voo noturno');
ok(Math.abs(ganhoDe('lofi', 0.5) - 0.6 * 0.25) < 1e-12 && ganhoDe('chuva', 0) === 0 && Math.abs(ganhoDe('cabine', 1, 0.5) - 0.8 * 0.25) < 1e-12, 'o ganho é o quadrado do volume, vezes o ganho do canal e o geral ao quadrado');

// as ondas binaurais: a portadora menos e mais metade da diferença, que é a batida
for (const b of BINAURAIS) { const f = binaural(b.id); ok(f.direita - f.esquerda === b.hz && (f.direita + f.esquerda) / 2 === 200, `${b.nome}: ${f.esquerda} Hz num ouvido e ${f.direita} Hz no outro, diferença de ${b.hz} Hz`); }
ok(binaural('nada').hz === 10, 'onda desconhecida: alfa, 10 Hz');

// os ruídos
const finito = xs => xs.every(Number.isFinite), pico = xs => xs.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
const rms = xs => Math.sqrt(xs.reduce((s, x) => s + x * x, 0) / xs.length);
const m1 = ruidoMarrom(20000, sorteio(1)), r1 = ruidoRosa(20000, sorteio(1));
ok(finito(m1) && Math.abs(pico(m1) - 0.8) < 1e-6 && finito(r1) && Math.abs(pico(r1) - 0.8) < 1e-6, 'ruído marrom e rosa: finitos, com o pico em 0,8');
// o marrom tem mais grave: a diferença entre pontos vizinhos é bem menor que a do rosa
const passo = xs => rms(xs.slice(1).map((x, i) => x - xs[i]));
ok(passo(m1) < passo(r1) / 3, 'o marrom é mais grave que o rosa (varia menos de um ponto para o outro)');
const rampa = Float32Array.from({ length: 1000 }, (_, i) => i);
const e = emendar(rampa, 100);
ok(e.length === 900 && e[0] === 900 && e[899] === 899 && Math.abs(e[50] - (50 * Math.sin(Math.PI / 4) + 950 * Math.cos(Math.PI / 4))) < 1e-3, 'o laço sem emenda: o fim encontra o começo e as rampas se cruzam');
const taxa = 8000;
// o vinil é quase silêncio, com estalos de vez em quando: o mínimo de som dele é menor
for (const [nome, lados, seg, minimo] of [['chuva', somChuva(taxa), 9, 0.02], ['cabine', somCabine(taxa), 10, 0.02], ['ruído marrom', somMarrom(taxa), 8, 0.02], ['vinil', somVinil(taxa), 6, 0.002]]) {
  ok(lados.length === 2 && lados.every(l => l.length === taxa * seg && finito(l) && pico(l) <= 0.8001 && rms(l) > minimo), `${nome}: dois lados de ${seg} s, finitos, com pico até 0,8 e som de verdade`);
  ok(lados.every(l => Math.abs(l[l.length - 1] - l[0]) < 0.5), `${nome}: o laço volta ao começo sem salto grande`);
}
const [ce, cd] = somCabine(taxa);
ok(ce.some((x, i) => Math.abs(x - cd[i]) > 0.05), 'a cabine tem os dois ouvidos diferentes (som largo, não mono)');

// o lo-fi
ok(LOFI.acordes.length === 4 && LOFI.acordes.every(a => a.notas.length === 4), 'quatro acordes de quatro notas');
ok(Math.abs(freqMidi(69) - 440) < 1e-9 && Math.abs(freqMidi(57) - 220) < 1e-9, 'a nota MIDI 69 é o lá de 440 Hz');
const batida = 60 / LOFI.bpm;
ok(tempoDaColcheia(0) === 0 && Math.abs(tempoDaColcheia(1) - 0.6 * batida) < 1e-12 && Math.abs(tempoDaColcheia(2) - batida) < 1e-12 && Math.abs(tempoDaColcheia(7) - 3.6 * batida) < 1e-12, 'as colcheias em suingue: a do contratempo cai a 60% da batida');
const c0 = compassoLofi(0), c0b = compassoLofi(0);
ok(JSON.stringify(c0) === JSON.stringify(c0b), 'o mesmo compasso toca igual (sorteio com semente)');
ok(c0.filter(x => x.tipo === 'chimbal').length === 8 && c0.some(x => x.tipo === 'piano' && x.k === 0) && c0.some(x => x.tipo === 'baixo' && x.k === 0) && c0.filter(x => x.tipo === 'caixa').some(x => x.k === 6), 'o compasso: piano e baixo no tempo 1, oito chimbais e a caixa no 4');
let melodias = 0, foraDaFaixa = 0;
for (let n = 0; n < 40; n++) { const c = compassoLofi(n); melodias += c.filter(x => x.tipo === 'melodia').length; foraDaFaixa += c.filter(x => !(x.k >= 0 && x.k < 8 && x.forca > 0 && x.forca <= 1)).length; }
ok(foraDaFaixa === 0, '40 compassos: toda nota numa colcheia de 0 a 7, com força entre 0 e 1');
ok(melodias > 15 && melodias < 80, `a melodia é esparsa: ${melodias} notas em 40 compassos`);
ok(compassoLofi(1).find(x => x.tipo === 'baixo' && x.k === 0).notas[0] === LOFI.acordes[1].baixo, 'o baixo do compasso segue o acorde');

// o Ambiente não toca sozinho e não mexe no navegador ao ser criado
const amb = new Ambiente();
ok(amb.ctx === null && amb.tocando === false && amb.prefs.mistura === 'voo-noturno', 'o Ambiente começa parado, sem AudioContext, com as preferências do padrão');
let avisos = 0;
amb.ouvir(() => avisos++);
amb.usarMistura('foco-profundo');
ok(amb.prefs.mistura === 'foco-profundo' && amb.prefs.binaural === 'beta' && amb.prefs.volumes.marrom === 0.6 && avisos === 1, 'usar uma mistura troca os volumes e a onda, e avisa a tela');
amb.definirVolume('lofi', 0.3);
ok(amb.prefs.mistura === null && amb.prefs.volumes.lofi === 0.3, 'mexer num volume vira a sua mistura');
amb.definirChuvaNaJanela(false);
ok(amb.prefs.chuvaNaJanela === false && avisos === 3, 'a chuva na janela muda e avisa');
amb.pausar();
ok(avisos === 3 && amb.ctx === null, 'pausar parado não faz nada');
