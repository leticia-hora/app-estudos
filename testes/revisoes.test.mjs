// confere a escada das Revisões de hoje (app/features/revisoes/escada.js, D21) com datas simuladas e as contas feitas
// à mão. Só dados sintéticos.
import { ESCADA, cartoes, paraHoje, proximaData } from '../app/features/revisoes/escada.js';
import { tentativa } from '../app/features/questoes/teste.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

// uma tentativa num dia (hora local), certa ou errada
const t = (dia, acertou, questao = 'q01', h = 10) => {
  const [y, m, d] = dia.split('-').map(Number);
  return { pacote: 'XYZ0001', unidade: '01-um', questao, acertou, em: new Date(y, m - 1, d, h).getTime() };
};
const um = ts => cartoes(ts)[0];

ok(ESCADA.join(',') === '1,3,7,14,30', 'ESCADA: 1, 3, 7, 14 e 30 dias (D21)');

// a escada inteira, acertando sempre no dia: 1/12 +1 = 2/12; +3 = 5/12; +7 = 12/12; +14 = 26/12; +30 = 25/1; fica em 30
const subida = [t('2026-12-01', true)];
ok(um(subida).degrau === 0 && um(subida).proxima === '2026-12-02', 'primeira tentativa certa: revisão no dia seguinte');
subida.push(t('2026-12-02', true));
ok(um(subida).degrau === 1 && um(subida).proxima === '2026-12-05', 'acerto no dia: sobe para 3 dias (5/12)');
subida.push(t('2026-12-05', true));
ok(um(subida).proxima === '2026-12-12', 'acerto no dia: sobe para 7 dias (12/12)');
subida.push(t('2026-12-12', true));
ok(um(subida).proxima === '2026-12-26', 'acerto no dia: sobe para 14 dias (26/12)');
subida.push(t('2026-12-26', true));
ok(um(subida).degrau === 4 && um(subida).proxima === '2027-01-25', 'acerto no dia: sobe para 30 dias, virando o ano (25/1)');
subida.push(t('2027-01-25', true));
ok(um(subida).degrau === 4 && um(subida).proxima === '2027-02-24', 'no topo, fica em 30 dias (24/2)');

// um erro volta para 1 dia, em qualquer degrau
ok(um([...subida.slice(0, 4), t('2026-12-20', false)]).degrau === 0 && um([...subida.slice(0, 4), t('2026-12-20', false)]).proxima === '2026-12-21', 'erro no degrau de 14 dias: volta para 1 dia (21/12)');
ok(um([t('2026-12-01', false)]).proxima === '2026-12-02', 'primeira tentativa errada: revisão no dia seguinte');

// acerto antes do dia não sobe; acerto atrasado sobe a partir do dia em que aconteceu
const tres = subida.slice(0, 2);   // degrau 1, revisão em 5/12
ok(um([...tres, t('2026-12-03', true)]).proxima === '2026-12-05' && um([...tres, t('2026-12-03', true)]).degrau === 1, 'acerto antecipado (3/12): nada muda');
ok(um([...tres, t('2026-12-10', true)]).degrau === 2 && um([...tres, t('2026-12-10', true)]).proxima === '2026-12-17', 'acerto atrasado (10/12): sobe, contando de 10/12');
ok(um([...tres, t('2026-12-03', false)]).proxima === '2026-12-04', 'erro antecipado (3/12): volta para 1 dia');

// várias tentativas no mesmo dia, e fora de ordem
ok(um([t('2026-12-01', true, 'q01', 9), t('2026-12-01', true, 'q01', 15)]).proxima === '2026-12-02', 'dois acertos no mesmo dia: o segundo é antecipado');
ok(um([t('2026-12-01', false, 'q01', 9), t('2026-12-01', true, 'q01', 15)]).proxima === '2026-12-02', 'erro e acerto no mesmo dia: revisão no dia seguinte');
ok(um([t('2026-12-05', true), t('2026-12-02', true), t('2026-12-01', true)]).proxima === '2026-12-12', 'tentativas fora de ordem são ordenadas pelo horário');
ok(um([t('2026-12-01', true, 'q01', 23), t('2026-12-02', true, 'q01', 0)]).proxima === '2026-12-05', 'o dia é o do fuso do aparelho: 23 h e 0 h são dias diferentes');

// a fila de hoje e a próxima data
const cs = cartoes([t('2026-12-01', true, 'q01'), t('2026-12-03', true, 'q02'), t('2026-12-04', false, 'q03'), t('2026-12-01', true, 'q04'), t('2026-12-02', true, 'q04')]);
ok(cs.length === 4 && cs.every(c => c.historico.length >= 1), 'cartoes: um por questão, com o histórico inteiro');
ok(paraHoje(cs, '2026-12-04').map(c => c.questao).join(',') === 'q01,q02', 'paraHoje: os vencidos, do mais atrasado para o outro');
ok(paraHoje(cs, '2026-12-05').map(c => c.questao).join(',') === 'q01,q02,q03,q04', 'paraHoje: no dia seguinte entram o erro e o de 3 dias');
ok(proximaData(cs, '2026-12-04') === '2026-12-05' && proximaData([], '2026-12-04') === null, 'proximaData: a próxima depois de hoje, ou nenhuma');

// a tentativa grava de onde veio; as antigas, sem o campo, contam igual
const q = { id: 'q01', nivel: 'N1', tipo: 'escolha', alternativas: ['a', 'b'], resposta: 1 };
const nova = tentativa({ pacote: 'XYZ0001', unidade: '01-um', q, resposta: 1, confianca: 3, inicio: 1, fim: 2, origem: 'revisao' });
ok(nova.origem === 'revisao' && tentativa({ pacote: 'X', unidade: 'u', q, resposta: 1, confianca: 1, inicio: 1, fim: 2 }).origem === 'teste', 'tentativa: origem "revisao" ou "teste" (o padrão)');
ok(um([t('2026-12-01', true), { ...t('2026-12-02', true), origem: 'revisao' }]).proxima === '2026-12-05', 'tentativas antigas sem origem e as da revisão entram na mesma conta');
