// confere as sugestões da tela Hoje (app/features/hoje/sugestoes.js): última sessão, "Para hoje" e o lembrete de backup
import { ultimaSessao, paraHoje, lembreteBackup } from '../app/features/hoje/sugestoes.js';
process.env.TZ = 'America/Sao_Paulo';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const s = (id, disciplina, dia, min, inicio) => ({ id, disciplina, dia, duracaoSeg: min * 60, inicio });
const ses = [s('a', 'SEM0169', '2026-12-08', 40, 3), s('b', 'SET0184', '2026-12-01', 90, 1), s('c', 'SEM0169', '2026-12-09', 20, 5), s('d', 'SME0300', '2026-12-07', 10, 4)];
ok(ultimaSessao(ses).id === 'c' && ultimaSessao([]) === null, 'ultimaSessao: a mais recente, mesmo fora de ordem; sem sessões, nenhuma');

const lista = [
  { codigo: 'SEM0169', nome: 'Sistemas de Controle', matriculada: true },
  { codigo: 'SET0184', nome: 'Mecânica dos Sólidos II', matriculada: true },
  { codigo: 'SME0300', nome: 'Cálculo Numérico', matriculada: true },
  { codigo: 'SEM0533', nome: 'Métodos dos Elementos Finitos', matriculada: true },
  { codigo: 'SEM0104', nome: 'Desenho Técnico', matriculada: true },
  { codigo: '7600005', nome: 'Física I', matriculada: false },
];
const ph = paraHoje(lista, ses, '2026-12-09');
ok(ph.map(d => d.codigo).join() === 'SEM0104,SET0184,SEM0533,SME0300', 'paraHoje: as menos estudadas em 7 dias primeiro, empate pelo nome, no máximo 4');
ok(!ph.some(d => d.codigo === '7600005') && ph.find(d => d.codigo === 'SME0300').seteDiasSeg === 600 && ph.find(d => d.codigo === 'SET0184').seteDiasSeg === 0, 'paraHoje: só matriculadas; a sessão de 01/12 fica fora dos 7 dias');

const em = k => new Date(`${k}T12:00:00-03:00`).getTime();
ok(lembreteBackup(0, false, '2026-12-09') === null && lembreteBackup(em('2026-11-01'), false, '2026-12-09') === null, 'lembrete: sem dados, nada a lembrar');
ok(lembreteBackup(0, true, '2026-12-09') === 'nunca', 'lembrete: com dados e nenhuma cópia');
ok(lembreteBackup(em('2026-12-09'), true, '2026-12-09') === null && lembreteBackup(em('2026-12-03'), true, '2026-12-09') === null && lembreteBackup(em('2026-12-02'), true, '2026-12-09') === 7, 'lembrete: hoje e 6 dias não lembram; 7 dias lembram');
