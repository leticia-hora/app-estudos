// confere "Minhas trilhas" (app/features/disciplinas/minhas.js, 5.7, D18, D35) com as trilhas do repositório e configurações
// sintéticas: duas configurações diferentes mostram cada uma só as próprias trilhas, e sem escolha valem todas.
import fs from 'node:fs';
import { escolhidas, alternar, areasEscolhidas, competenciasEscolhidas } from '../app/features/disciplinas/minhas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const ler = f => JSON.parse(fs.readFileSync(new URL(`../conteudo/${f}`, import.meta.url), 'utf8'));
const { trilhas } = ler('trilhas.json'), def = ler('competencias.json');
const codigos = xs => xs.map(t => t.codigo).join();

ok(escolhidas(trilhas, undefined).length === trilhas.length && escolhidas(trilhas, { id: 'config', metas: [] }).length === trilhas.length, 'sem escolha gravada: todas as trilhas, como o app sempre foi');
const leticia = { id: 'config', trilhas: ['AER-1', 'AER-3', 'SW-1', 'ID-1'] }, vitor = { id: 'config', trilhas: ['SW-4', 'ID-3'] };
ok(codigos(escolhidas(trilhas, leticia)) === 'AER-1,AER-3,SW-1,ID-1' && codigos(escolhidas(trilhas, vitor)) === 'SW-4,ID-3', 'duas configurações: cada uma mostra só as próprias trilhas');
ok([...areasEscolhidas(trilhas, leticia)].join() === 'aeronautica,softwares,idiomas' && [...areasEscolhidas(trilhas, vitor)].join() === 'softwares,idiomas', 'as áreas com trilha escolhida (a Aeronáutica some para quem não escolheu nenhuma)');
ok(escolhidas(trilhas, { id: 'config', trilhas: [] }).length === 0 && areasEscolhidas(trilhas, { id: 'config', trilhas: [] }).size === 0, 'tudo desmarcado: nenhuma trilha e nenhuma área');

const primeira = alternar({ id: 'config', metas: [{ desde: '2026-12-01', minutos: 60 }] }, trilhas, 'AER-7', false);
ok(primeira.trilhas.length === trilhas.length - 1 && !primeira.trilhas.includes('AER-7') && primeira.metas.length === 1, 'a primeira mudança parte de "todas": desmarcar a AER-7 deixa as outras, e as metas continuam');
ok(codigos(escolhidas(trilhas, alternar(vitor, trilhas, 'AER-2', true))) === 'AER-2,SW-4,ID-3', 'marcar uma trilha a mais: ela entra na ordem do arquivo');
ok(alternar(vitor, trilhas, 'SW-4', false).trilhas.join() === 'ID-3', 'desmarcar tira só aquela');

// o mapa de competências: só as fontes escolhidas (e as disciplinas da EESC); a competência sem fonte some
const nomes = d => d.competencias.map(c => c.nome).join();
ok(nomes(competenciasEscolhidas(def, trilhas, undefined)) === nomes(def), 'sem escolha: as 10 competências');
const cV = competenciasEscolhidas(def, trilhas, vitor);
ok(nomes(cV) === 'Fundamentos de engenharia,Python,Mandarim', 'para quem escolheu Python e mandarim: Fundamentos, Python e Mandarim');
const cL = competenciasEscolhidas(def, trilhas, leticia);
ok(cL.competencias.find(c => c.id === 'aerodinamica').fontes.join() === 'AER-1' && cL.competencias.find(c => c.id === 'ingles').fontes.join() === 'ID-1', 'uma competência fica só com as fontes escolhidas (Aerodinâmica com a AER-1; Inglês com a ID-1)');
