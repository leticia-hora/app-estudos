// confere o resumo de fim de sessão (app/features/cronometro/resumo.js). Só dados sintéticos. Rodar com TZ=America/Sao_Paulo.
import { resumo, linhas } from '../app/features/cronometro/resumo.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const em = h => new Date(`2026-12-${h}-03:00`).getTime();   // "11T10:00" → 11/12/2026 10:00 em São Paulo
const hoje = '2026-12-11';

// sessão de 10:00 a 10:45, com a duração ajustada para 40 min
const s = { inicio: em('11T10:00'), fim: em('11T10:45'), dia: hoje, duracaoSeg: 2400 };
const leituras = [{ lidaEm: em('11T10:00') }, { lidaEm: em('11T10:45') }, { lidaEm: em('11T09:59') }, { lidaEm: em('11T10:46') }];
const t = (questao, acertou, h) => ({ pacote: 'P', unidade: 'u', questao, acertou, em: em(h) });
const dentro = [t('q1', true, '11T10:10'), t('q2', false, '11T10:20'), t('q3', true, '11T10:44')];
const texto = (r, nome = 'SEM0403') => linhas(r, nome, hoje).map(l => l.s.replace(/<[^>]+>/g, ''));

// a janela: bordas incluídas, o que está fora não conta
const r = resumo(s, { leituras, tentativas: [...dentro, t('q4', true, '08T09:00')], sessoes: [s] }, hoje);
ok(r.unidades === 2, 'leituras: as duas nas bordas contam, as de fora não');
ok(r.questoes === 3 && r.acertos === 2, 'tentativas: 3 dentro da sessão, 2 certas');
ok(r.tempoSeg === 2400, 'tempo: a duração ajustada, não a medida');

// o dia e a meta
ok(texto(r)[0] === '40 min de SEM0403. A meta de 30 min está cumprida.', 'meta cumprida só com esta sessão');
const outra = { dia: hoje, duracaoSeg: 1800 };
ok(texto(resumo(s, { sessoes: [s, outra] }, hoje))[0] === '40 min de SEM0403. Hoje são 1 h 10, e a meta de 30 min está cumprida.', 'com outra sessão no dia, o total do dia');
const curta = { ...s, duracaoSeg: 600 };
ok(texto(resumo(curta, { sessoes: [curta] }, hoje))[0] === '10 min de SEM0403. Faltam 20 min para a meta do dia.', 'meta não cumprida: quanto falta, sem culpa');
ok(texto(resumo(curta, { sessoes: [curta, outra], metas: [{ desde: '2026-01-01', min: 60 }] }, hoje))[0] === '10 min de SEM0403. Hoje são 40 min, e faltam 20 min para a meta do dia.', 'meta do histórico de metas');

// o que foi feito
ok(texto(r)[1] === 'Você leu 2 unidades e respondeu 3 questões, 2 certas.', 'linha do que foi feito');
ok(texto(resumo(s, { tentativas: [t('q2', false, '11T10:20')] }, hoje))[1] === 'Você respondeu 1 questão; as que ficaram voltam amanhã nas Revisões.', 'nenhuma certa: sem culpa');

// as revisões: vencida hoje, próxima data, nenhuma tentativa
ok(r.revisoes?.hoje === 1 && texto(r)[2] === '1 questão espera nas Revisões de hoje', 'questão de antes vencida hoje: link para as Revisões');
const so = resumo(s, { tentativas: dentro }, hoje);
ok(so.revisoes?.proxima === '2026-12-12' && /^Próxima revisão: amanhã \(/.test(texto(so)[2]), 'sem vencida: a próxima revisão é amanhã');

// sessão só com o tempo: uma linha
const nada = resumo(s, { sessoes: [s] }, hoje);
ok(nada.revisoes === null && texto(nada).length === 1, 'sem leitura nem questão: só a linha do tempo');
