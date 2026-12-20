// confere o backup (app/core/backup.js): formato, mesclagem, importador da v0.5 e arquivos inválidos. Só dados sintéticos.
import { lerBackup, mesclar, montarBackup, deV05 } from '../app/core/backup.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const ids = lista => lista.map(r => r.id).sort().join(',');

// ida e volta: o que sai em "Levar meus dados" volta igual em "Trazer dados"
const dados = {
  sessoes: [{ id: 's1', disciplina: 'SEM0169', inicio: 1, fim: 2, duracaoSeg: 1800, updatedAt: 10 }, { id: 's2', apagado: true, updatedAt: 11 }],
  disciplinas: [{ id: 'SEM0169', codigo: 'SEM0169', matriculada: true, updatedAt: 5 }],
  config: [{ id: 'config', metas: [{ desde: '0000-00-00', min: 30 }], updatedAt: 3 }],
  leitura: [{ id: 'XYZ0001:01-um', pacote: 'XYZ0001', unidade: '01-um', lidaEm: 7, updatedAt: 7 }],
  tentativas: [{ id: 'XYZ0001:q02:zz', pacote: 'XYZ0001', unidade: '01-um', questao: 'q02', nivel: 'N2', acertou: false, resposta: 98.1, confianca: 2, tempoMs: 45000, em: 8, updatedAt: 8 }],
  cantinho: [{ id: 'vitor:EDPOO:mooc-java:p01', tipo: 'marco', cantinho: 'vitor', disciplina: 'EDPOO', recurso: 'mooc-java', marco: 'p01', feitoEm: 9, updatedAt: 9 },
    { id: 'vitor:s:abc12', tipo: 'sessao', cantinho: 'vitor', disciplina: 'EDPOO', etapa: 1, recurso: 'mooc-java', duracaoSeg: 1500, updatedAt: 12 },
    { id: 'vitor:EDPOO:mooc-java:p02', apagado: true, updatedAt: 13 }],
  checklist: [{ id: 'XYZ0001:p1:1x2y3z', pacote: 'XYZ0001', bloco: 'p1', chave: '1x2y3z', unidade: '01-um', marcadoEm: 14, updatedAt: 14 },
    { id: 'XYZ0001:p1:9w8v7u', apagado: true, updatedAt: 15 }],
  notas: [{ id: 'XYZ0001:mabc12', disciplina: 'XYZ0001', nome: 'P1', peso: 3, data: '2027-04-10', nota: 7.5, criadaEm: 16, updatedAt: 16 },
    { id: 'XYZ0001:mabc34', disciplina: 'XYZ0001', nome: 'P2', peso: 3, data: '', nota: null, criadaEm: 17, updatedAt: 17 },
    { id: 'XYZ0001:mabc56', apagado: true, updatedAt: 18 }],
  projetos: [{ id: 'AER-1', trilha: 'AER-1', feitoEm: 19, link: 'https://github.com/exemplo/aerofolio', updatedAt: 19 }, { id: 'AER-2', apagado: true, updatedAt: 20 }],
  marcos: [{ id: 'SW-1:m01', trilha: 'SW-1', marco: 'm01', feitoEm: 21, updatedAt: 21 }, { id: 'SW-1:m02', apagado: true, updatedAt: 22 }],
  nivelamentos: [{ id: 'ID-1:mabc', trilha: 'ID-1', nivel: 'B1', acertos: { A1: 5, A2: 4, B1: 3, B2: 1, C1: 0 }, total: 25, em: 23, updatedAt: 23 }],
  vocabulario: [{ id: 'ID-1:v001:mabd', pacote: 'ID-1', questao: 'v001', acertou: true, em: 24, updatedAt: 24 }, { id: 'ID-1:v002:mabe', apagado: true, updatedAt: 25 }],
};
const volta = lerBackup(JSON.stringify(montarBackup(dados, 0)));
ok(JSON.stringify(volta.dados) === JSON.stringify(dados), 'ida e volta: o arquivo traz de volta os mesmos registros, com a lápide');
const semLeitura = lerBackup(JSON.stringify(montarBackup({ sessoes: [], disciplinas: [], config: [] }, 0)));
ok(Array.isArray(semLeitura.dados.leitura) && !semLeitura.dados.leitura.length, 'arquivo de antes da 3.2, sem a loja leitura: entra com a leitura vazia');
ok(Array.isArray(volta.dados.tentativas) && Array.isArray(semLeitura.dados.tentativas) && !semLeitura.dados.tentativas.length, 'arquivo de antes da 3.3, sem a loja tentativas: entra com as tentativas vazias');
ok(volta.dados.cantinho.length === 3 && Array.isArray(semLeitura.dados.cantinho) && !semLeitura.dados.cantinho.length, 'a loja cantinho (D45) vai e volta, com a lápide do marco desmarcado; um arquivo de antes dela entra com o cantinho vazio');
ok(volta.dados.checklist.length === 2 && Array.isArray(semLeitura.dados.checklist) && !semLeitura.dados.checklist.length, 'a loja checklist (3.9) vai e volta, com a lápide do item desmarcado; um arquivo de antes dela entra com a lista vazia');
ok(volta.dados.notas.length === 3 && volta.dados.notas[1].nota === null && Array.isArray(semLeitura.dados.notas) && !semLeitura.dados.notas.length, 'a loja notas (4.1) vai e volta, com a nota que ainda não saiu e a lápide da avaliação apagada; um arquivo de antes dela entra sem notas');
ok(volta.dados.projetos.length === 2 && Array.isArray(semLeitura.dados.projetos) && !semLeitura.dados.projetos.length, 'a loja projetos (5.2) vai e volta, com a lápide do projeto desmarcado; um arquivo de antes dela entra sem projetos');
ok(volta.dados.marcos.length === 2 && Array.isArray(semLeitura.dados.marcos) && !semLeitura.dados.marcos.length, 'a loja marcos (5.3) vai e volta, com a lápide do marco desmarcado; um arquivo de antes dela entra sem marcos');
ok(volta.dados.nivelamentos[0].acertos.B1 === 3 && volta.dados.vocabulario.length === 2 && Array.isArray(semLeitura.dados.nivelamentos) && !semLeitura.dados.nivelamentos.length && Array.isArray(semLeitura.dados.vocabulario) && !semLeitura.dados.vocabulario.length, 'as lojas nivelamentos e vocabulario (5.4) vão e voltam, com a lápide; um arquivo de antes delas entra sem testes e sem cartões');
ok(volta.resumo.sessoes === 1 && volta.resumo.disciplinas === 1 && volta.resumo.config, 'resumo conta só o que não está apagado');

// mesclagem registro a registro (D17)
const aqui = [{ id: 'a', updatedAt: 5 }, { id: 'b', updatedAt: 5 }, { id: 'c', updatedAt: 9 }];
const vem = [{ id: 'a', updatedAt: 6 }, { id: 'b', updatedAt: 5 }, { id: 'c', apagado: true, updatedAt: 1 }, { id: 'd', updatedAt: 1 }, { id: 'd', updatedAt: 2 }];
const novos = mesclar(aqui, vem);
ok(ids(novos) === 'a,d', 'mesclar: entra o mais novo e o que falta; o empate e o antigo ficam com o do aparelho');
ok(novos.find(r => r.id === 'd').updatedAt === 2, 'mesclar: registro repetido no arquivo, vale o mais novo');
ok(ids(mesclar([{ id: 'x', updatedAt: 1 }], [{ id: 'x', apagado: true, updatedAt: 2 }])) === 'x', 'mesclar: lápide mais nova apaga o registro');
ok(mesclar([], []).length === 0, 'mesclar: arquivo vazio não grava nada');

// importador da v0.5, no formato descrito no deV05 de app/core/backup.js (montado aqui, sintético)
const v05 = {
  app: 'app-estudos', formato: 1, exportadoEm: '2026-11-30T12:00:00.000Z',
  config: { metas: [{ desde: '0000-00-00', min: 30 }], em: 100 },
  disciplinas: {
    SEM0169: { codigo: 'SEM0169', matriculada: true, desde: '2026-08-03', em: 1 },
    SEM0533: { codigo: 'SEM0533', nome: 'Métodos dos Elementos Finitos', manual: true, matriculada: true, em: 2 },
  },
  sessoes: {
    '2026-10': { mes: '2026-10', sessoes: {
      m1: { id: 'm1', disciplina: 'SEM0169', inicio: 10, fim: 20, duracaoSeg: 600, criadoEm: 20, doc: '2026-10', apagada: true, movidaPara: '2026-11' },
      x1: { id: 'x1', disciplina: 'SEM0169', inicio: 30, fim: 40, duracaoSeg: 600, criadoEm: 40, editadoEm: 50, doc: '2026-10', apagada: true },
    } },
    '2026-11': { mes: '2026-11', sessoes: {
      m1: { id: 'm1', disciplina: 'SEM0169', inicio: 15, fim: 25, duracaoSeg: 600, criadoEm: 20, editadoEm: 30, doc: '2026-11', apagada: false },
      k1: { id: 'k1', disciplina: 'SEM0533', inicio: 60, fim: 70, duracaoSeg: 3000, criadoEm: 70, doc: '2026-11' },
    } },
  },
};
const antigo = lerBackup(JSON.stringify(v05));
const ses = Object.fromEntries(antigo.dados.sessoes.map(s => [s.id, s]));
ok(antigo.resumo.formato === 1 && antigo.resumo.disciplinas === 2 && antigo.resumo.sessoes === 2 && antigo.resumo.config, 'v0.5: 2 disciplinas, 2 sessões vivas e as metas');
ok(ses.m1 && !ses.m1.apagado && ses.m1.inicio === 15 && ses.m1.updatedAt === 30, 'v0.5: sessão movida de mês fica a viva, com o horário novo');
ok(ses.x1?.apagado === true && ses.x1.updatedAt === 50, 'v0.5: sessão apagada vira lápide');
ok(ses.k1.updatedAt === 70 && !('doc' in ses.k1) && !('apagada' in ses.k1), 'v0.5: updatedAt sai de criadoEm; os campos doc e apagada saem');
ok(antigo.dados.config[0].id === 'config' && antigo.dados.config[0].updatedAt === 100, 'v0.5: as metas viram o registro config');
ok(ids(deV05({ app: 'app-estudos', formato: 1 }).sessoes) === '', 'v0.5: backup sem nada não quebra');

// arquivos inválidos: a mensagem vai para a tela, nada é gravado
const falha = (texto, m) => { try { lerBackup(texto); ok(false, m); } catch (e) { ok(e instanceof Error && e.message.length > 0, `${m}: "${e.message}"`); } };
falha('{quebrado', 'JSON quebrado');
falha(JSON.stringify({ app: 'outro', formato: 2, dados: {} }), 'arquivo de outro app');
falha(JSON.stringify({ app: 'app-estudos', formato: 3, dados: {} }), 'formato desconhecido');
falha(JSON.stringify(montarBackup({ sessoes: [{ id: '../x', updatedAt: 1 }] })), 'id com barra');
falha(JSON.stringify(montarBackup({ sessoes: ['texto'] })), 'registro que não é objeto');
falha(JSON.stringify({ ...v05, disciplinas: { 'a/b': { em: 1 } } }), 'v0.5 com nome de documento inválido');
