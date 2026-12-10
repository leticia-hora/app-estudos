// confere a sessão de estudo (app/features/cronometro/sessao.js): pausas, encerrar, confirmar e registrar à mão
import { nova, pausar, retomar, fechar, concluir, registroManual } from '../app/features/cronometro/sessao.js';
process.env.TZ = 'America/Sao_Paulo';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const MIN = 60e3, T = Date.UTC(2026, 11, 9, 23, 0);  // 09/12 às 20:00 em São Paulo

ok(nova('SEM0169', 'x').erro?.includes('conteúdo') && nova('', 'Lista 3').erro?.includes('disciplina'), 'nova: pede disciplina e conteúdo');
let a = nova('SEM0169', ' Lugar das raízes ', T).ativa;
ok(a.conteudo === 'Lugar das raízes' && a.inicio === T && a.pausas.length === 0, 'nova: começa sem pausas');
a = pausar(a, T + 10 * MIN);
ok(pausar(a, T + 11 * MIN) === a, 'pausar: já pausada, nada muda');
a = retomar(a, T + 15 * MIN);
a = { ...pausar(a, T + 40 * MIN), interrupcoes: 2 };  // a segunda pausa fica aberta
const r = fechar(a, T + 50 * MIN);
ok(r.medidoSeg === 35 * 60 && r.pausaSeg === 15 * 60 && r.pausas.every(p => p.f != null), 'fechar: 50 min com 15 de pausa dão 35 min; a pausa aberta fecha no fim');
ok(r.dia === '2026-12-09' && r.fim === T + 50 * MIN && r.interrupcoes === 2, 'fechar: o fim é o toque em Encerrar');
const noite = fechar(nova('SEM0169', 'Revisão', Date.UTC(2026, 11, 10, 2, 30)).ativa, Date.UTC(2026, 11, 10, 3, 30));
ok(noite.dia === '2026-12-09' && noite.medidoSeg === 3600, 'fechar: das 23:30 à 00:30, conta no dia em que começou');

ok(concluir(r, { minutos: '35' }).erro?.includes('foco'), 'concluir: o foco é obrigatório');
ok(concluir(r, { minutos: '36', foco: '4' }).erro?.includes('35 min'), 'concluir: a duração não passa do medido');
const c1 = concluir(r, { minutos: '35', foco: '4', obs: ' parei no exemplo 3 ' }).registro;
ok(c1.duracaoSeg === r.medidoSeg && c1.ajustada === false && c1.foco === 4 && c1.obs === 'parei no exemplo 3', 'concluir: sem mudar, vale o medido');
const c2 = concluir(r, { minutos: '20', foco: '3' }).registro;
ok(c2.duracaoSeg === 20 * 60 && c2.ajustada === true, 'concluir: diminuir marca a sessão como ajustada');

const campos = { disciplina: 'SEM0169', conteudo: 'Lista 3', dia: '2026-12-08', hora: '21:30', minutos: '45', interrupcoes: '1', foco: '4', obs: '' };
const m1 = registroManual(campos, null, '2026-12-09').registro;
ok(m1.manual && m1.inicio === Date.UTC(2026, 11, 9, 0, 30) && m1.dia === '2026-12-08' && m1.duracaoSeg === 2700 && m1.fim - m1.inicio === 2700e3, 'registroManual: 08/12 às 21:30 em Brasília, 45 min');
const erro = c => registroManual({ ...campos, ...c }, null, '2026-12-09').erro || '';
ok(erro({ dia: '2026-12-10' }).includes('depois de hoje'), 'registroManual: dia no futuro');
ok(erro({ minutos: '0' }).includes('1 a 600') && erro({ minutos: '601' }).includes('1 a 600'), 'registroManual: duração fora de 1 a 600 min');
ok(erro({ conteudo: 'x' }).includes('conteúdo') && erro({ foco: '' }).includes('foco') && erro({ hora: '' }).includes('hora'), 'registroManual: conteúdo, foco e hora');
const e1 = registroManual({ ...campos, minutos: '35' }, c1, '2026-12-09').registro;
ok(e1.id === c1.id && e1.medidoSeg === c1.medidoSeg && !e1.manual && e1.ajustada === false && e1.duracaoSeg === c1.duracaoSeg, 'registroManual: editar guarda o id e o medido; sem mudar os minutos, não ajusta');
const e2 = registroManual({ ...campos, minutos: '30' }, c1, '2026-12-09').registro;
ok(e2.duracaoSeg === 1800 && e2.ajustada === true, 'registroManual: editar a duração marca ajustada');
