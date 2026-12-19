// confere os resumos do dia, da semana e do mês (app/features/desempenho/resumos.js) e os gráficos (app/ui/graficos.js), da 4.3.
// Só dados sintéticos. Rodar com TZ=America/Sao_Paulo.
import { intervalo, resumo } from '../app/features/desempenho/resumos.js';
import { graficoSemana, mapaDeCalor, tom } from '../app/ui/graficos.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const em = h => new Date(`2026-12-${h}-03:00`).getTime();  // "14T10:00" → 14/12/2026 10:00 em São Paulo
const hoje = '2026-12-19';  // sábado
const resumir = (o, x) => `${x.de}..${x.ate} ant ${x.anterior} prox ${x.proxima} · ${x.titulo}`;

// os períodos
let p = intervalo('semana', '', hoje);
ok(resumir(0, p) === '2026-12-14..2026-12-20 ant 2026-12-07 prox null · Semana de 14 a 20 de dezembro', 'semana atual: ' + resumir(0, p));
p = intervalo('semana', '2026-12-30', '2027-01-02');
ok(resumir(0, p) === '2026-12-28..2027-01-03 ant 2026-12-21 prox null · Semana de 28 de dezembro a 3 de janeiro', 'semana na virada do ano: ' + resumir(0, p));
p = intervalo('semana', '2026-12-09', hoje);
ok(p.de === '2026-12-07' && p.proxima === '2026-12-14', 'semana passada: segunda 7/12, a próxima é a atual');
p = intervalo('dia', '2026-12-18', hoje);
ok(resumir(0, p) === '2026-12-18..2026-12-18 ant 2026-12-17 prox 2026-12-19 · Sexta-feira, 18 de dezembro', 'dia: ' + resumir(0, p));
ok(intervalo('dia', '', hoje).proxima === null && intervalo('dia', '', hoje).de === hoje, 'hoje: sem o dia seguinte');
p = intervalo('mes', '2026-11', hoje);
ok(resumir(0, p) === '2026-11-01..2026-11-30 ant 2026-10 prox 2026-12 · Novembro de 2026' && p.chave === '2026-11', 'mês: ' + resumir(0, p));
ok(intervalo('mes', '', hoje).proxima === null && intervalo('mes', '', hoje).ate === '2026-12-31', 'mês atual: até 31, sem o seguinte');
ok(intervalo('mes', '2028-02', '2028-03-10').ate === '2028-02-29' && intervalo('mes', '2027-01', '2027-01-15').anterior === '2026-12', 'fevereiro bissexto e a volta do ano');
ok(intervalo('xyz', 'abc', hoje).periodo === 'semana' && intervalo('dia', '2026-02-31', hoje).de === hoje && intervalo('dia', '2027-01-05', hoje).de === hoje
  && intervalo('mes', '2027-03', hoje).chave === '2026-12', 'período desconhecido vira a semana; data inválida ou no futuro, hoje');

// o resumo da semana de 14 a 20/12, com a meta de 30 min
const metas = [{ desde: '0000-00-00', min: 30 }];
const sessoes = [
  { id: 's1', dia: '2026-12-14', inicio: em('14T09:00'), duracaoSeg: 1800, disciplina: 'SEM0403' },
  { id: 's2', dia: '2026-12-14', inicio: em('14T20:00'), duracaoSeg: 600, disciplina: 'SEM0172' },
  { id: 's3', dia: '2026-12-16', inicio: em('16T10:00'), duracaoSeg: 3600, disciplina: 'SEM0403' },
  { id: 's4', dia: '2026-12-13', inicio: em('13T10:00'), duracaoSeg: 1200, disciplina: 'SEM0403' },  // domingo da semana anterior
  { id: 's5', dia: '2026-12-19', inicio: em('19T10:00'), duracaoSeg: 900, disciplina: 'SEM0172' },
];
const tt = (pacote, unidade, questao, acertou, h, origem) => ({ id: `${pacote}:${questao}:${h}`, pacote, unidade, questao, nivel: 'N2', acertou, em: em(h), origem });
const tentativas = [
  tt('SEM0403', '01-o-que-e-um-fluido', 'q01', true, '14T10:00', 'teste'), tt('SEM0403', '01-o-que-e-um-fluido', 'q02', false, '14T10:05', 'teste'),
  tt('SEM0403', '01-o-que-e-um-fluido', 'q02', true, '15T09:00', 'revisao'), tt('SEM0403', '04-manometros', 'q11', false, '15T23:30', 'revisao'),
  tt('SEM0403', '04-manometros', 'q12', true, '21T09:00', 'teste'),  // fora da semana
];
const leituras = [{ id: 'SEM0403:01-o-que-e-um-fluido', pacote: 'SEM0403', unidade: '01-o-que-e-um-fluido', lidaEm: em('14T09:30') },
  { id: 'SEM0403:02-massa-especifica', pacote: 'SEM0403', unidade: '02-massa-especifica', lidaEm: em('01T09:30') }];
const dados = { sessoes, tentativas, leituras, metas };
const r = resumo(dados, intervalo('semana', '', hoje));
ok(r.seg === 6900 && r.sessoes === 4, `tempo: 30 + 10 + 60 + 15 min = 1 h 55 (${r.seg} s) em 4 sessões`);
ok(r.diasDeEstudo === 2, 'dias de estudo: 14/12 (40 min) e 16/12 (60 min); 19/12 (15 min) fica abaixo da meta');
ok(r.porDisciplina.map(d => `${d.codigo}:${d.seg}:${d.n}`).join() === 'SEM0403:5400:2,SEM0172:1500:2', 'por disciplina, do maior tempo para o menor');
ok(r.questoes.n === 4 && r.questoes.certas === 2 && r.revisoes.n === 2 && r.revisoes.certas === 1, 'questões: 4, 2 certas; revisões: 2, 1 certa (a das 23:30 conta no dia 15)');
ok(r.dias.map(d => `${d.dia.slice(8)}:${d.seg / 60}:${d.questoes}`).join(' ') === '14:40:2 15:0:2 16:60:0 17:0:0 18:0:0 19:15:0 20:0:0', 'os sete dias: ' + r.dias.map(d => `${d.dia.slice(8)}:${d.seg / 60}:${d.questoes}`).join(' '));
ok(r.conteudos.map(c => `${c.unidade}:${c.lida ? 'lida' : '-'}:${c.certas}/${c.n}`).join() === '01-o-que-e-um-fluido:lida:2/3,04-manometros:-:0/1', 'conteúdos: a unidade lida e respondida e a só respondida');
const vazio = resumo(dados, intervalo('dia', '2026-12-17', hoje));
ok(vazio.seg === 0 && vazio.sessoes === 0 && !vazio.questoes.n && !vazio.conteudos.length && vazio.dias.length === 1, 'dia sem nada: tudo zero');
ok(resumo({}, intervalo('dia', '', hoje)).seg === 0, 'sem dados: não quebra');
const metaNova = resumo({ sessoes, metas: [{ desde: '0000-00-00', min: 30 }, { desde: '2026-12-16', min: 90 }] }, intervalo('semana', '', hoje));
ok(metaNova.diasDeEstudo === 1, 'meta da época: a partir de 16/12 a meta é 90 min, e o dia 16 (60 min) deixa de contar');

// os tons do mapa de calor (meta de 30 min)
ok([0, 600, 899, 900, 1799, 1800, 3599, 3600].map(seg => tom({ seg, meta: 30 })).join('') === '01122334', 'tons: 0, até metade da meta, abaixo da meta, meta cumprida e o dobro');

// os gráficos: só classes (nenhuma cor escrita) e o texto para o leitor de tela
const semCor = s => !/#[0-9a-f]{3,8}\b|rgb\(|hsl\(|fill="(?!none)/i.test(s);
const g = graficoSemana(r.dias, hoje).s;
ok((g.match(/class="gr-barra"/g) ?? []).length === 3 && (g.match(/class="gr-meta"/g) ?? []).length === 7 && (g.match(/class="gr-dia"/g) ?? []).length === 7, 'semana: 3 barras (os dias com estudo), 7 metas e 7 dias');
ok(g.includes('aria-label="Tempo de estudo por dia: seg, 40 min; ter, 0 min; qua, 1 h') && g.includes('class="hoje"') && semCor(g), 'semana: o rótulo, o dia de hoje e nenhuma cor escrita');
const mes = resumo(dados, intervalo('mes', '', hoje)), c = mapaDeCalor(mes.dias, hoje).s;
ok((c.match(/<rect class="calor-/g) ?? []).length === 31 && c.includes('viewBox="0 0 302 236"'), 'mês: 31 dias numa grade de 5 semanas (dezembro de 2026 começa na terça)');
ok(c.includes('class="calor-3"') && c.includes('class="calor-4"') && (c.match(/calor-futuro/g) ?? []).length === 12 && c.includes('class="calor-2 hoje"'), 'mês: o dia 14 no tom 3, o 16 no tom 4, os 12 dias depois de hoje e o hoje (15 min) marcado');
ok(c.includes('aria-label="Mapa de calor do mês: 2 dias com a meta cumprida, de 31."') && semCor(c), 'mês: o rótulo e nenhuma cor escrita');
