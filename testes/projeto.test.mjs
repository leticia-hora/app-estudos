// confere as trilhas de projeto de Softwares (app/features/areas/projeto.js, 5.3): o progresso pelos marcos e os prompts do
// Copilot, com as trilhas do repositório (conteudo/softwares/) e registros sintéticos.
import fs from 'node:fs';
import { progresso, registroMarco, idMarco, promptCom } from '../app/features/areas/projeto.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const raiz = new URL('../conteudo/', import.meta.url);
const trilhas = JSON.parse(fs.readFileSync(new URL('trilhas.json', raiz), 'utf8')).trilhas.filter(t => t.area === 'softwares');
const arquivos = Object.fromEntries(trilhas.map(t => [t.codigo, JSON.parse(fs.readFileSync(new URL(`softwares/${t.codigo}/trilha.json`, raiz), 'utf8'))]));
ok(trilhas.map(t => t.codigo).join() === 'SW-1,SW-2,SW-3,SW-4,SW-5' && Object.values(arquivos).every(a => a.marcos.length >= 6), 'as 5 trilhas de Softwares, cada uma com 6 marcos ou mais');

// cada objetivo do plano original (R27, R30, R32, R35 e R36) vira um marco da trilha correspondente
const objetivos = {
  'SW-1': ['paramétrica', 'estrutural aeronáutica', 'Montagem', 'Desenho técnico', 'GD&T', 'Documentar'],
  'SW-2': ['Dimensionar', 'analíticos', 'Ansys', 'Carregamentos', 'malha', 'analítico e o numérico'],
  'SW-3': ['NACA', 'XFLR5', 'Sustentação e arrasto', 'volumes finitos', 'Comparar', 'limitações'],
  'SW-4': ['perfis aerodinâmicos', 'Automatizar', 'Gráficos', 'dados de ensaio', 'Métodos numéricos', 'GitHub'],
  'SW-5': ['modelagem matemática', 'Análise de dados', 'Algoritmos', 'sistema dinâmico', 'controle', 'mais complexo'],
};
for (const [cod, lista] of Object.entries(objetivos)) {
  const titulos = arquivos[cod].marcos.map(m => m.titulo).join(' | ');
  ok(lista.every(o => titulos.includes(o)), `${cod}: um marco para cada objetivo do plano (${lista.length})`);
}
ok(Object.values(arquivos).every(a => a.marcos.every(m => /^R\d{2}$/.test(m.requisito))), 'cada marco cita o requisito do plano');
ok(!JSON.stringify(arquivos).match(/\b(DSM|MPA)\b|\bPN\s*\d/i), 'nenhuma referência a documento interno da Embraer (C04)');
ok(arquivos['SW-1'].copilot?.length === 6 && arquivos['SW-1'].copilot.every(c => c.prompt.includes('{documento}')) && Object.entries(arquivos).every(([c, a]) => c === 'SW-1' || !a.copilot),
  'os prompts do Copilot ficam só na trilha CATIA, todos com o lugar do documento');

// o progresso
const sw1 = arquivos['SW-1'];
let p = progresso(sw1, []);
ok(p.feitos === 0 && p.total === 7 && p.proximo.id === 'm01' && !p.completa, 'sem nada feito: 0 de 7, o próximo é o m01');
const regs = [registroMarco('SW-1', 'm01', 100, 'https://exemplo.com/peca'), registroMarco('SW-1', 'm03', 200), registroMarco('SW-2', 'm02', 300), { id: idMarco('SW-1', 'm02'), apagado: true, trilha: 'SW-1', marco: 'm02' }];
p = progresso(sw1, regs);
ok(p.feitos === 2 && p.proximo.id === 'm02' && p.marcos[0].feito.link === 'https://exemplo.com/peca' && p.marcos[2].feito.feitoEm === 200, '2 de 7 (m01 e m03); o próximo é o m02; marco de outra trilha ou apagado não conta');
p = progresso(sw1, sw1.marcos.map((m, i) => registroMarco('SW-1', m.id, i)));
ok(p.completa && p.proximo === null && p.feitos === 7, 'todos feitos: a trilha acabou');
ok(registroMarco('SW-1', 'm01', 5).id === 'SW-1:m01' && !('link' in registroMarco('SW-1', 'm01', 5)) && /^[A-Za-z0-9_.~:@+-]{1,60}$/.test(registroMarco('SW-1', 'm01', 5).id), 'o registro do marco, com o id no padrão do backup e sem link vazio');

// os prompts do Copilot
ok(promptCom('Resuma o documento {documento}.', '') === 'Resuma o documento [nome do documento].', 'sem nome: o lugar marcado para completar');
ok(promptCom('Resuma o documento {documento} e compare com {documento}.', '  Norma de exemplo  ') === 'Resuma o documento "Norma de exemplo" e compare com "Norma de exemplo".', 'com nome: entre aspas, em todos os lugares');
