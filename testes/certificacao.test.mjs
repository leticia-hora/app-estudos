// confere a certificação de Aeronáutica (app/features/areas/certificacao.js, 5.2, D31): os critérios de cada disciplina e o
// certificado, que só sai com todos cumpridos. Só dados sintéticos; as disciplinas vêm do conteudo/trilhas.json.
import fs from 'node:fs';
import { criterios, certificado, cumpridos, obrigatoria, ACERTO_MINIMO } from '../app/features/areas/certificacao.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const trilhas = JSON.parse(fs.readFileSync(new URL('../conteudo/trilhas.json', import.meta.url), 'utf8')).trilhas.filter(t => t.area === 'aeronautica');
ok(trilhas.length === 8 && trilhas.map(t => t.codigo).join() === 'AER-1,AER-2,AER-3,AER-4,AER-5,AER-6,AER-7,AER-8', 'as 8 disciplinas da D31, de AER-1 a AER-8');
ok(trilhas.filter(obrigatoria).length === 7 && !obrigatoria(trilhas.find(t => t.codigo === 'AER-7')), 'a AER-7 (Compósitos) é opcional; as outras 7 são obrigatórias');
ok(['Aerodinâmica', 'Estruturas aeronáuticas', 'Propulsão e termodinâmica de turbinas a gás'].every(n => trilhas.some(t => t.nome === n)) && trilhas[0].base.startsWith('Anderson'),
  'as disciplinas do plano: aerodinâmica pelo Anderson, estruturas, propulsão e termodinâmica');
ok(ACERTO_MINIMO === 0.7, 'acerto mínimo proposto: 70%');

// um pacote sintético: duas unidades e quatro questões (duas N3/N4)
const pacote = (cod) => ({ id: cod, topicos: [{ titulo: 'T', unidades: [{ id: '01-a' }, { id: '02-b' }] }], projeto: { titulo: 'Projeto de teste' } });
const questoes = [{ id: 'q01', nivel: 'N1' }, { id: 'q02', nivel: 'N2' }, { id: 'q03', nivel: 'N3' }, { id: 'q04', nivel: 'N4' }];
const tudo = cod => ({
  pacote: pacote(cod), questoes,
  leituras: [{ pacote: cod, unidade: '01-a', lidaEm: 100 }, { pacote: cod, unidade: '02-b', lidaEm: 200 }],
  tentativas: [{ pacote: cod, questao: 'q03', acertou: false, em: 300 }, { pacote: cod, questao: 'q03', acertou: true, em: 400 }, { pacote: cod, questao: 'q04', acertou: true, em: 350 }],
  projeto: { feitoEm: 500 },
});
const t1 = trilhas[0];
let d = criterios({ trilha: t1, ...tudo('AER-1') });
ok(d.teoria.ok && d.teoria.em === 200 && d.acerto.ok && d.acerto.taxa === 1 && d.acerto.em === 400 && d.projeto.ok && d.ok && d.concluidaEm === 500 && cumpridos(d) === 3,
  'tudo cumprido: concluída no último critério (o projeto, em 500); vale a última resposta da q03');
d = criterios({ trilha: t1, ...tudo('AER-1'), leituras: [{ pacote: 'AER-1', unidade: '01-a', lidaEm: 100 }] });
ok(!d.teoria.ok && d.teoria.feitas === 1 && d.teoria.total === 2 && !d.ok && cumpridos(d) === 2, 'uma unidade sem ler: falta a teoria');
d = criterios({ trilha: t1, ...tudo('AER-1'), tentativas: [{ pacote: 'AER-1', questao: 'q03', acertou: true, em: 300 }] });
ok(!d.acerto.ok && d.acerto.respondidas === 1 && d.acerto.total === 2, 'uma N3/N4 sem responder: falta o acerto, mesmo com 100% nas respondidas');
d = criterios({ trilha: t1, ...tudo('AER-1'), tentativas: [{ pacote: 'AER-1', questao: 'q03', acertou: true, em: 300 }, { pacote: 'AER-1', questao: 'q04', acertou: false, em: 310 }] });
ok(!d.acerto.ok && d.acerto.taxa === 0.5, 'metade das N3/N4 certas (50%): abaixo dos 70%');
d = criterios({ trilha: t1, ...tudo('AER-1'), tentativas: [{ pacote: 'AER-1', questao: 'q03', acertou: true, em: 300 }, { pacote: 'AER-1', questao: 'q03', acertou: false, em: 320 }, { pacote: 'AER-1', questao: 'q04', acertou: true, em: 310 }] });
ok(!d.acerto.ok && d.acerto.taxa === 0.5, 'errar depois de acertar conta: vale a última resposta');
d = criterios({ trilha: t1, ...tudo('AER-1'), tentativas: [...tudo('AER-1').tentativas, { pacote: 'AER-2', questao: 'q03', acertou: false, em: 999 }, { pacote: 'AER-1', questao: 'q01', acertou: false, em: 999 }] });
ok(d.acerto.ok && d.acerto.taxa === 1, 'respostas de outra disciplina ou de N1/N2 não entram no acerto');
d = criterios({ trilha: t1, ...tudo('AER-1'), projeto: null });
ok(!d.projeto.ok && d.projeto.titulo === 'Projeto de teste' && !d.ok, 'projeto sem marcar: falta o projeto');
d = criterios({ trilha: t1 });
ok(!d.temPacote && !d.teoria.ok && !d.acerto.ok && d.teoria.total === 0 && cumpridos(d) === 0, 'disciplina sem pacote: nenhum critério cumprido');
// 7 de 10 é exatamente o mínimo
const dez = Array.from({ length: 10 }, (_, i) => ({ id: `q${i + 10}`, nivel: 'N3' }));
d = criterios({ trilha: t1, ...tudo('AER-1'), questoes: dez, tentativas: dez.map((q, i) => ({ pacote: 'AER-1', questao: q.id, acertou: i < 7, em: 400 + i })) });
ok(d.acerto.ok && Math.abs(d.acerto.taxa - 0.7) < 1e-9, '7 de 10 certas: exatamente os 70% passam');

// o certificado
const todas = trilhas.map(t => criterios({ trilha: t, ...tudo(t.codigo) }));
let c = certificado(todas);
ok(c.liberado && c.obrigatorias === 7 && c.concluidas.length === 8 && c.emitidoEm === 500, 'todas concluídas: o certificado sai');
const semOpcional = trilhas.map(t => criterios({ trilha: t, ...(t.codigo === 'AER-7' ? {} : tudo(t.codigo)) }));
c = certificado(semOpcional);
ok(c.liberado && c.concluidas.length === 7, 'sem a AER-7, que é opcional: o certificado sai assim mesmo');
for (const falta of ['teoria', 'acerto', 'projeto']) {
  const mexe = { teoria: { leituras: [] }, acerto: { tentativas: [] }, projeto: { projeto: null } }[falta];
  c = certificado(trilhas.map(t => criterios({ trilha: t, ...tudo(t.codigo), ...(t.codigo === 'AER-3' ? mexe : {}) })));
  ok(!c.liberado && c.faltam.map(x => x.codigo).join() === 'AER-3' && c.emitidoEm === null, `a AER-3 sem ${falta === 'acerto' ? 'o acerto' : falta === 'teoria' ? 'a teoria' : 'o projeto'}: o certificado não sai`);
}
ok(!certificado([]).liberado && !certificado(trilhas.map(t => criterios({ trilha: t }))).liberado, 'sem disciplinas ou sem nada feito: o certificado não sai');
