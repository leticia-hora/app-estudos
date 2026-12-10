// confere o catálogo e a matrícula (app/features/disciplinas/catalogo.js) com o catálogo do repositório e registros sintéticos
import fs from 'node:fs';
import { juntar, filtrar, porPeriodo, abreCaminho, matricula, novaManual } from '../app/features/disciplinas/catalogo.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const cat = JSON.parse(fs.readFileSync(new URL('../conteudo/catalogos/eesc-18063.json', import.meta.url), 'utf8')).disciplinas;
const regs = [
  { id: 'SEM0169', codigo: 'SEM0169', matriculada: true, desde: '2026-08-03', updatedAt: 1 },
  { id: 'SET0184', codigo: 'SET0184', matriculada: false, desde: '2026-03-01', updatedAt: 1 },
  { id: 'SEM0533', codigo: 'SEM0533', nome: 'Métodos dos Elementos Finitos', manual: true, matriculada: true, periodo: null, creditosAula: 4, creditosTrab: 0, updatedAt: 2 },
  { id: '7600005', codigo: '7600005', nome: 'Física I, adicionada à mão', manual: true, matriculada: true, updatedAt: 3 },
];
const lista = juntar(cat, regs);
ok(cat.length === 63 && lista.length === 64, 'juntar: as 63 obrigatórias e a adicionada');
ok(lista.filter(d => d.codigo === '7600005').length === 1 && lista.find(d => d.codigo === '7600005').nome === 'Física I', 'juntar: adicionada com código do catálogo não se repete');
ok(lista.filter(d => d.matriculada).map(d => d.codigo).sort().join() === '7600005,SEM0169,SEM0533', 'juntar: a matrícula vem dos registros');
ok(lista.find(d => d.codigo === 'SET0184').desde === '2026-03-01' && lista.find(d => d.codigo === 'SEM0533').origem === 'manual', 'juntar: o desde e a origem chegam à lista');

ok(filtrar(lista, { q: 'mecanica dos solidos ii' }).some(d => d.codigo === 'SET0184'), 'filtrar: a busca sem acento acha "Mecânica dos Sólidos II"');
ok(filtrar(lista, { q: ' sem0169 ' }).map(d => d.codigo).join() === 'SEM0169', 'filtrar: código sem diferença de maiúsculas');
const sexto = filtrar(lista, { periodo: 6 });
ok(sexto.length === 6 && sexto.every(d => d.periodo === 6), 'filtrar: só o 6º período');
ok(porPeriodo(lista).map(([p]) => p).join() === '1,2,3,4,5,6,7,8,9,10,0', 'porPeriodo: do 1º ao 10º, e sem período no fim');
ok(abreCaminho(cat, 'SET0183').some(d => d.codigo === 'SET0184'), 'abreCaminho: a SET0183 abre caminho para a SET0184');

const m1 = matricula(undefined, 'SEM0169', true, '2026-12-09');
ok(m1.id === 'SEM0169' && m1.matriculada && m1.desde === '2026-12-09', 'matricula: a primeira marcação ganha o desde');
const m2 = matricula(m1, 'SEM0169', false, '2026-12-10');
ok(!m2.matriculada && m2.desde === '2026-12-09', 'matricula: desmarcar mantém o desde');
ok(!('desde' in matricula(undefined, 'SEM0169', false)), 'matricula: desmarcar sem nunca ter marcado não inventa desde');
ok(matricula(regs[2], 'SEM0533', false).nome === 'Métodos dos Elementos Finitos', 'matricula: a adicionada guarda o nome e os créditos');

const erro = c => novaManual({ nome: 'Disciplina de teste', ...c }, lista).erro || '';
ok(erro({ codigo: 'SEM053' }).includes('7 letras'), 'novaManual: código com 6 caracteres');
ok(erro({ codigo: 'sem0169' }).includes('já está no catálogo: Sistemas de Controle'), 'novaManual: código do catálogo');
ok(erro({ codigo: 'SEM0533' }).includes('já foi adicionada'), 'novaManual: código já adicionado');
ok(erro({ codigo: 'SEM0999', nome: 'x' }).includes('nome'), 'novaManual: nome curto');
const nova = novaManual({ codigo: ' sem0999 ', nome: 'Optativa de teste', periodo: '7', creditosAula: '4', creditosTrab: '99' }, lista, '2026-12-09').registro;
ok(nova?.id === 'SEM0999' && nova.manual && nova.matriculada && nova.periodo === 7 && nova.creditosTrab === 30 && nova.ch === 4 * 15 + 30 * 30 && nova.desde === '2026-12-09', 'novaManual: registro certo, com créditos limitados a 30');
ok(novaManual({ codigo: 'SEM0998', nome: 'Sem período', periodo: '' }, lista).registro?.periodo === null, 'novaManual: sem período fica null');
