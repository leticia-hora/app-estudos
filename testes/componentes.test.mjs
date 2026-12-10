// confere a marcação dos componentes (app/ui/componentes.js): segmentos, anel da meta e os dias da semana
import { segmentos, anel, semana } from '../app/ui/componentes.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const conta = (s, re) => (s.match(re) || []).length;

const seg = segmentos(5, 2).s;
ok(conta(seg, /class="feito"/g) === 2 && conta(seg, /class="atual"/g) === 1 && conta(seg, /class="resto"/g) === 2, 'segmentos: 2 feitos, o atual e 2 restantes');
const cheio = segmentos(5, 5).s;
ok(conta(cheio, /class="feito"/g) === 5 && !cheio.includes('atual'), 'segmentos: tudo feito, sem atual');

const arco = s => Number(s.match(/class="feito"[^>]*stroke-dasharray="([\d.]+)/)?.[1]);
ok(!anel(0, '0 min', 'de 5 h').s.includes('class="feito"'), 'anel: sem nada feito, só o trilho (sem ponto solto)');
ok(Math.abs(arco(anel(0.5, '2 h 30', 'de 5 h').s) - Math.PI * 45) < 0.1, 'anel: metade da meta, meia volta');
ok(arco(anel(2, '10 h', 'de 5 h').s) === arco(anel(1, '5 h', 'de 5 h').s), 'anel: passou da meta, fica cheio');
ok(!anel(0 / 0, '0 min', 'de 0 min').s.includes('feito') && arco(anel(30 / 0, '30 min', 'de 0 min').s) > 0, 'anel: meta zero não quebra');

const nomes = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
const dias = semana(nomes.map((nome, i) => ({ nome, estudou: i < 2, hoje: i === 3, futuro: i > 3 }))).s;
ok(conta(dias, /<li/g) === 7, 'semana: sete dias');
ok(['segunda: estudou', 'quarta: sem estudo', 'quinta (hoje): em aberto', 'sexta: ainda não chegou'].every(t => dias.includes(t)), 'semana: o estado de cada dia escrito para o leitor de tela');
ok(semana([{ nome: 'quinta', estudou: true, hoje: true }]).s.includes('quinta (hoje): estudou'), 'semana: hoje com estudo');
const mesSaida = semana([{ nome: '1 de dezembro', rotulo: '1', estudou: true }, { nome: '2 de dezembro', rotulo: '2' }], 1).s;
ok(conta(mesSaida, /class="vazio"/g) === 1 && mesSaida.includes('>1</span>') && mesSaida.includes('1 de dezembro: estudou') && mesSaida.includes('2 de dezembro: sem estudo'), 'semana no mês: casa vazia antes do dia 1, o número como rótulo');
