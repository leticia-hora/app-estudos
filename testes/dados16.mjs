// Conjunto de teste da 1.6 (dias em São Paulo, UTC-3) e as contas feitas à mão
export const T0 = Date.UTC(2026, 10, 29, 21, 0, 0);   // hoje: 29/11/2026 18:00
const ses = [
  ['2026-11-16', 'SEM0169', 2400], ['2026-11-17', 'SET0184', 1800], ['2026-11-18', 'SEM0169', 1799], ['2026-11-20', 'SEM0169', 3000],
  ['2026-11-21', 'SET0184', 1200], ['2026-11-21', 'ID-1', 900], ['2026-11-22', 'SET0184', 1860], ['2026-11-23', 'ID-1', 1800],
  ['2026-11-24', 'SEM0169', 3600], ['2026-11-25', 'ID-1', 2640], ['2026-11-26', 'SET0184', 2700], ['2026-11-27', 'SEM0169', 5400],
  ['2026-11-28', 'ID-1', 2760], ['2026-11-29', 'SET0184', 1200],
];
export function seed() {
  const o = {}; let i = 0;
  for (const [dia, disc, seg] of ses) {
    const [y, m, d] = dia.split('-').map(Number), h = 9 + (i % 3) * 4;          // 9h, 13h, 17h locais
    const inicio = Date.UTC(y, m - 1, d, h + 3, 0, 0), id = 's' + (++i);
    o[id] = { id, disciplina: disc, conteudo: 'conteúdo ' + i, inicio, fim: inicio + seg * 1000, dia, duracaoSeg: seg, medidoSeg: seg, pausas: [], pausaSeg: 0, interrupcoes: i % 3, foco: 1 + (i % 5), doc: '2026-11' };
  }
  return { 'sessoes/2026-11': { mes: '2026-11', sessoes: o }, 'app/config': { metas: [{ desde: '0000-00-00', min: 30 }, { desde: '2026-11-25', min: 45 }], em: 1 },
    'disciplinas/SEM0169': { codigo: 'SEM0169', matriculada: true, em: 1 }, 'disciplinas/SET0184': { codigo: 'SET0184', matriculada: true, em: 1 } };
}
// à mão: elos 16✓ 17✓(30 exato) 18✗(29:59) 19✗(nada) 20✓ 21✓ 22✓ 23✓ 24✓ 25✗(44<45) 26✓(45 exato) 27✓ 28✓ 29 em aberto (20 de 45)
export const mao = {
  atual: 3, recorde: 5, quebrados: 3, fechados: 10, dias: 14,
  tudo: { SEM0169: 16199, SET0184: 8760, 'ID-1': 8100, total: 33059, sessoes: 14 },      // 4 h 29, 2 h 26, 2 h 15; 9 h 10
  sete: { SEM0169: 9000, 'ID-1': 7200, SET0184: 3900, total: 20100, sessoes: 7 },         // 2 h 30, 2 h, 1 h 05; 5 h 35
};
