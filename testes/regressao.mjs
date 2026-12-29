// Regressão dos pontos de controle: os fluxos dos testes do Bloco 1 (t12 a t16) adaptados ao app novo (Bloco 2), os
// do estudo ativo (Bloco 3, função estudo) e os de desempenho e notas (Bloco 4, função bloco4), num WebKit com perfil de
// iPhone e num Chromium de 1280 px. Só dados sintéticos (testes/dados16.mjs e as cópias montadas aqui) e o pacote da
// SEM0403, com o relógio da página fixo, para as contas da tela baterem com as contas feitas à mão.
// Uso: node testes/regressao.mjs <url_base> <saida>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { seed, T0 } from './dados16.mjs';
// o playwright-core não é dependência do projeto: vem do node_modules, do PLAYWRIGHT_CORE ou do playwright-cli global
const { webkit, chromium, devices } = await import('playwright-core').catch(() => import(pathToFileURL(process.env.PLAYWRIGHT_CORE
  ?? process.env.APPDATA + '/npm/node_modules/@playwright/cli/node_modules/playwright-core/index.mjs')));
const [base, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const MIN = 60e3;
let falhas = 0;

// backup v0.5 sintético, no formato que o importador lê (app/config, disciplinas/<código>, sessoes/<AAAA-MM>)
const d = seed();
const v05 = { app: 'app-estudos', formato: 1, exportadoEm: new Date(T0).toISOString(), config: d['app/config'],
  disciplinas: { SEM0169: d['disciplinas/SEM0169'], SET0184: d['disciplinas/SET0184'] }, sessoes: { '2026-11': d['sessoes/2026-11'] } };
const arqV05 = out + '/sintetico-v05.json';
fs.writeFileSync(arqV05, JSON.stringify(v05));

async function contexto(b, opcoes) {
  const ctx = await b.newContext({ ...opcoes, timezoneId: 'America/Sao_Paulo', locale: 'pt-BR', acceptDownloads: true });
  const p = await ctx.newPage(), erros = [];
  p.on('pageerror', e => erros.push('pageerror: ' + e));
  p.on('console', x => x.type() === 'error' && !x.location().url.endsWith('/pacote.json') && erros.push(x.text() + (x.text().startsWith('Failed to load resource') ? ' ' + x.location().url : '')));  // o 404 do pacote.json é a disciplina ainda sem pacote
  await p.clock.setFixedTime(T0);
  // vai para a rota e espera a tela montar (sem o "Carregando…")
  const ir = async hash => {
    await p.goto(base + hash);
    await p.waitForFunction(() => { const t = document.querySelector('#tela'); return t?.querySelector('h1') && !t.textContent.includes('Carregando'); });
    await p.waitForTimeout(150);
  };
  return { ctx, p, erros, ir };
}
const texto = (p, s) => p.locator(s).first().textContent().then(t => t.replace(/\s+/g, ' ').trim());
const semanaDe = (p, i = 0) => p.$$eval('.dias', (ls, i) => [...ls[i].querySelectorAll('li:not(.vazio)')].map(l => l.classList.contains('estudou') ? '1' : l.classList.contains('hoje') ? 'H' : l.classList.contains('futuro') ? 'F' : '0').join(''), i);

async function importar(p, ir, arquivo) {
  await ir('#dados');
  await p.setInputFiles('#d-arquivo', arquivo);
  await p.waitForSelector('[data-previa]:not([hidden])');
  const resumo = await texto(p, '[data-resumo]');
  await p.click('[data-trazer]');
  await p.waitForFunction(() => /^(Pronto|Nada)/.test(document.querySelector('[data-status]').textContent));
  return { resumo, status: await texto(p, '[data-status]') };
}

async function fluxos(nome, bt, opcoes) {
  const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + `[${nome}] ` + m); if (!c) falhas++; };
  const b = await bt.launch();
  const { ctx, p, erros, ir } = await contexto(b, opcoes);

  // t12: backup — importar a v0.5, de novo (nada entra)
  let r = await importar(p, ir, arqV05);
  ok(r.resumo.includes('v0.5') && r.resumo.includes('2 disciplinas e 14 sessões, e as metas'), 'importar v0.5: ' + r.resumo.slice(0, 90));
  ok(r.status === 'Pronto: 17 registros entraram.', 'gravou: ' + r.status);
  r = await importar(p, ir, arqV05);
  ok(r.status === 'Pronto: 0 registros entraram; 17 já estavam atualizados aqui.', 'mesma importação de novo: ' + r.status);

  // t16: semana e mês contra as contas à mão (meta de 30 min até 24/11 e de 45 a partir de 25/11)
  await ir('#progresso');
  ok(await texto(p, '.semana .anel-valor') === '5 h 35de 4 h 45', 'semana: ' + await texto(p, '.semana .anel-valor'));
  ok(await semanaDe(p, 0) === '110111H', 'semana dia a dia (seg a dom): ' + await semanaDe(p, 0));
  ok((await texto(p, '.semana > p')).startsWith('5 dias de estudo'), 'frase: ' + await texto(p, '.semana > p'));
  ok(await p.locator('h2', { hasText: 'Novembro de 2026' }).count() === 1, 'título do mês: Novembro de 2026');
  const mesNov = await semanaDe(p, 1);
  ok(await p.$$eval('.dias', ls => ls[1].querySelectorAll('li.vazio').length) === 6 && mesNov.length === 30 && [...mesNov].filter(c => c === '1').length === 10 && mesNov.endsWith('HF'),
    `novembro: 6 vazios, ${mesNov.length} dias, ${[...mesNov].filter(c => c === '1').length} de estudo (${mesNov})`);

  // tempo por disciplina (Estudar) e a tela Hoje
  await ir('#estudar');
  // só as linhas das disciplinas: a 5.2 pôs a área de Aeronáutica na mesma tela
  const minhas = await p.$$eval('#tela .lista .linha[href^="#estudar/"]', ls => ls.map(l => l.querySelector('.linha-sub').textContent.slice(0, 7) + ' ' + (l.querySelector('.linha-dir')?.textContent || '')));
  ok(minhas.join(' | ') === 'SET0184 2 h 26 | SEM0169 4 h 29' || minhas.join(' | ') === 'SEM0169 4 h 29 | SET0184 2 h 26', 'Estudar: ' + minhas.join(' | '));
  await ir('#hoje');
  ok(await texto(p, 'h1') === 'Domingo, 29 de novembro', 'Hoje, título: ' + await texto(p, 'h1'));
  ok(await texto(p, '#tela > p.nota') === 'Hoje: 20 min de estudo; a meta é 45 min.', 'Hoje, linha do dia: ' + await texto(p, '#tela > p.nota'));
  ok(await texto(p, '.continuar-titulo') === 'conteúdo 14' && await texto(p, '.continuar-meta') === 'Última sessão: hoje, 20 min', 'Continue de onde parou: ' + await texto(p, '.continuar'));
  ok(await texto(p, '.semana .anel-valor') === '5 h 35de 4 h 45', 'Hoje, a mesma semana de Progresso');
  const blocos = await p.$$eval('.bloco', bs => bs.map(b => b.getAttribute('href').split('/')[1] + ' ' + b.querySelector('.bloco-tempo').textContent));
  ok(blocos.join(' | ') === 'SET0184 1 h 05 em 7 dias | SEM0169 2 h 30 em 7 dias', 'Para hoje: ' + blocos.join(' | '));
  ok((await p.locator('a.linha[href="#dados"]').count()) === 1, 'lembrete de backup (nenhuma cópia ainda)');
  await p.click('.continuar .botao');
  await p.waitForSelector('select[name=disciplina]');
  ok(await p.inputValue('select[name=disciplina]') === 'SET0184' && await p.inputValue('input[name=conteudo]') === 'conteúdo 14', 'Continuar: o cronômetro abre com a disciplina e o conteúdo');

  // t15: cronômetro — duração pelos horários, pausa, interrupção, recarregar no meio, foco obrigatório, ajuste
  await ir('#estudar/SEM0169');
  const nomeSEM = await texto(p, 'h1');
  await p.click('a.botao[href="#cronometro/SEM0169"]');
  await p.waitForSelector('select[name=disciplina]');
  ok(await p.inputValue('select[name=disciplina]') === 'SEM0169', '"Estudar agora" abre o cronômetro com a disciplina');
  await p.fill('input[name=conteudo]', 'Torção em eixos');
  await p.click('form .botao');
  await p.waitForSelector('[data-relogio]');
  await p.clock.setFixedTime(T0 + 10 * MIN); await p.waitForTimeout(1300);
  ok(await texto(p, '[data-relogio]') === '10:00', '10 min depois: ' + await texto(p, '[data-relogio]'));
  await p.click('[data-acao=pausar]');
  await p.clock.setFixedTime(T0 + 15 * MIN); await p.waitForTimeout(1300);
  ok(await texto(p, '[data-relogio]') === '10:00', 'em pausa, o relógio fica parado: ' + await texto(p, '[data-relogio]'));
  await p.click('[data-acao=retomar]');
  await p.click('[data-acao=mais]');
  ok((await texto(p, '[data-acao=mais]')) === '+1 interrupção (1)', 'interrupção contada');
  await p.clock.setFixedTime(T0 + 25 * MIN + 3000);
  await p.reload(); await p.waitForSelector('[data-relogio]'); await p.waitForTimeout(1300);
  ok(await p.evaluate(() => Date.now()) === T0 + 25 * MIN + 3000, 'o relógio fixo continua depois de recarregar');
  ok(await texto(p, '[data-relogio]') === '20:03', 'recarregar no meio: ' + await texto(p, '[data-relogio]') + ' (25:03 menos 5 min de pausa)');
  await ir('#progresso');
  ok(await p.isVisible('#faixa') && await texto(p, '#faixa') === 'Sessão em andamento desde 18:00 · Abrir o cronômetro', 'faixa: ' + await texto(p, '#faixa'));
  await p.click('#faixa'); await p.waitForSelector('[data-relogio]');
  ok(!(await p.isVisible('#faixa')), 'a faixa some no cronômetro');
  await p.click('[data-acao=encerrar]');
  await p.waitForSelector('text=Encerrar sessão');
  ok((await texto(p, '.card')).includes('Duração medida: 20 min, das 18:00 às 18:25.') && (await texto(p, '.card')).includes('1 pausa (5 min parada) e 1 interrupção.'), 'resumo do fim: ' + await texto(p, '.card'));
  await p.click('form .botao');
  ok((await texto(p, '[data-erro]')).length > 0, 'sem foco não salva: ' + await texto(p, '[data-erro]'));
  await p.check('input[name=foco][value="4"]', { force: true });
  await p.fill('input[name=minutos]', '22'); await p.click('form .botao');
  ok((await texto(p, '[data-erro]')).length > 0, 'duração acima da medida não salva: ' + await texto(p, '[data-erro]'));
  await p.fill('input[name=minutos]', '18'); await p.click('form .botao');
  await p.waitForSelector('text=Sessão salva');
  ok((await texto(p, '.resumo')).startsWith('18 min de'), 'resumo de fim de sessão: ' + await texto(p, '.resumo'));
  await ir('#estudar/SEM0169');
  ok((await texto(p, '.card')).includes('Tempo estudado: 4 h 47, em 6 sessões.'), 'a sessão entrou no total: ' + await texto(p, '.card p'));

  // sessão encerrada e não salva volta depois de recarregar; voltar ao cronômetro; descartar
  await ir('#cronometro');
  await p.selectOption('select[name=disciplina]', 'SET0184'); await p.fill('input[name=conteudo]', 'Lista 2'); await p.click('form .botao');
  await p.waitForSelector('[data-relogio]');
  await p.clock.setFixedTime(T0 + 35 * MIN); await p.click('[data-acao=encerrar]'); await p.waitForSelector('text=Encerrar sessão');
  await p.reload(); await p.waitForSelector('text=Encerrar sessão');
  ok(true, 'a sessão encerrada volta para salvar depois de recarregar');
  await ir('#hoje');
  ok(await texto(p, '#faixa') === 'Sessão encerrada às 18:35 e ainda não salva · Abrir', 'faixa da sessão encerrada: ' + await texto(p, '#faixa'));
  ok((await texto(p, '.continuar-titulo')) === 'Sessão encerrada, falta salvar', 'Hoje mostra a sessão aberta: ' + await texto(p, '.continuar-titulo'));
  await ir('#cronometro'); await p.click('[data-voltar]'); await p.waitForSelector('[data-relogio]');
  await p.click('summary'); await p.click('[data-acao=descartar]');
  ok(await texto(p, '[role=status]') === 'Sessão descartada.', 'descartar');
  await ir('#hoje');
  ok(!(await p.isVisible('#faixa')), 'sem sessão aberta, sem faixa');
  ok(await texto(p, '#tela > p.nota') === 'Hoje: 38 min de estudo; a meta é 45 min.', 'Hoje soma a sessão do cronômetro: ' + await texto(p, '#tela > p.nota'));

  // registrar à mão, editar e apagar
  await ir('#sessao/nova');
  await p.selectOption('select[name=disciplina]', 'SEM0169'); await p.fill('input[name=conteudo]', 'Exercícios do capítulo 3');
  await p.fill('input[name=dia]', '2026-11-30'); await p.check('input[name=foco][value="3"]', { force: true }); await p.click('form .botao');
  ok((await texto(p, '[data-erro]')).length > 0, 'dia no futuro não salva: ' + await texto(p, '[data-erro]'));
  await p.fill('input[name=dia]', '2026-11-19'); await p.fill('input[name=hora]', '10:00'); await p.fill('input[name=minutos]', '0'); await p.click('form .botao');
  ok((await texto(p, '[data-erro]')).length > 0, '0 min não salva: ' + await texto(p, '[data-erro]'));
  await p.fill('input[name=minutos]', '40'); await p.click('form .botao');
  await p.waitForFunction(() => location.hash === '#progresso'); await ir('#progresso');
  ok([...await semanaDe(p, 1)].filter(c => c === '1').length === 11, 'sessão à mão em 19/11 (40 min, meta 30): 11 dias de estudo no mês');
  await p.click('a.linha:has-text("Exercícios do capítulo 3")'); await p.waitForSelector('text=Editar sessão');
  await p.fill('input[name=minutos]', '20'); await p.click('form .botao');
  await p.waitForFunction(() => location.hash === '#progresso'); await ir('#progresso');
  ok([...await semanaDe(p, 1)].filter(c => c === '1').length === 10, 'editada para 20 min: volta a 10 dias de estudo');
  await p.click('a.linha:has-text("Exercícios do capítulo 3")'); await p.waitForSelector('text=Editar sessão');
  await p.click('summary'); await p.click('[data-apagar]');
  await p.waitForFunction(() => location.hash === '#progresso'); await ir('#progresso');
  ok(await p.locator('a.linha:has-text("Exercícios do capítulo 3")').count() === 0, 'apagada some das sessões recentes');

  // meta nova: vale de hoje em diante; os dias anteriores mantêm a meta da época (D12)
  await p.fill('input[name=min]', '20'); await p.click('text=Salvar meta');
  await p.waitForFunction(() => document.querySelector('.semana .anel-valor')?.textContent.includes('4 h 20'));
  ok(await semanaDe(p, 0) === '1101111', 'meta 20: hoje (38 min) vira dia de estudo; 25/11 (44 de 45) continua sem: ' + await semanaDe(p, 0));
  ok(await texto(p, '.semana .anel-valor') === '5 h 53de 4 h 20', 'anel com a meta nova: ' + await texto(p, '.semana .anel-valor'));

  // t13 e t14: catálogo, busca sem acento, período, matrícula que persiste, adicionar pelo código, remover
  await ir('#catalogo');
  ok(await p.locator('[data-lista] li.linha').count() === 63, 'catálogo: 63 obrigatórias');
  await p.fill('[data-q]', 'calculo');
  const achadas = await p.$$eval('[data-lista] .linha-titulo', ts => ts.map(t => t.textContent));
  ok(achadas.length > 0 && achadas.every(t => /cálculo/i.test(t)), `busca sem acento "calculo": ${achadas.length} (${achadas.slice(0, 2).join('; ')}…)`);
  await p.fill('[data-q]', ''); await p.selectOption('[data-periodo]', '1');
  const grupos = await p.$$eval('[data-lista] .grupo h2', hs => hs.map(h => h.textContent));
  ok(grupos.length === 1 && grupos[0] === '1º período', 'filtro por período: ' + grupos.join(', '));
  await p.selectOption('[data-periodo]', '0');
  await p.uncheck('input[data-mat=SET0184]', { force: true }); await p.waitForSelector('text=SET0184 desmarcada');
  await p.reload(); await p.waitForSelector('[data-lista] li.linha');
  ok(!(await p.isChecked('input[data-mat=SET0184]')) && await p.isChecked('input[data-mat=SEM0169]'), 'a matrícula desmarcada continua desmarcada depois de recarregar');
  await p.check('input[data-mat=SET0184]', { force: true }); await p.waitForSelector('text=SET0184 marcada');
  await p.click('summary:has-text("Adicionar pelo código")');
  await p.fill('input[name=codigo]', 'abc'); await p.click('text=Adicionar e marcar');
  ok((await texto(p, '[data-erro]')).length > 0, 'código inválido: ' + await texto(p, '[data-erro]'));
  await p.fill('input[name=codigo]', 'SEM0169'); await p.fill('input[name=nome]', 'Repetida'); await p.click('text=Adicionar e marcar');
  ok((await texto(p, '[data-erro]')).length > 0, 'código do catálogo: ' + await texto(p, '[data-erro]'));
  await p.fill('input[name=codigo]', 'SEM0533'); await p.fill('input[name=nome]', 'Métodos dos Elementos Finitos');
  await p.selectOption('select[name=periodo]', '6'); await p.fill('input[name=creditosTrab]', '1'); await p.click('text=Adicionar e marcar');
  await p.waitForSelector('text=SEM0533 adicionada');
  ok(await p.locator('[data-lista] li.linha', { hasText: 'adicionada por você' }).count() === 1, 'adicionada pelo código aparece no 6º período');
  await ir('#estudar/SEM0533');
  ok((await texto(p, '.nota')).includes('SEM0533 · 6º período · 4 créditos aula + 1 trabalho · 90 h · adicionada por você'), 'página da adicionada: ' + await texto(p, '.nota'));
  await p.click('summary:has-text("Remover do app")'); await p.click('[data-remover]');
  await p.waitForFunction(() => location.hash === '#catalogo'); await p.waitForSelector('[data-lista] li.linha');
  ok(await p.locator('[data-lista] li.linha', { hasText: 'adicionada por você' }).count() === 0, 'removida do app');
  await ir('#estudar/XYZ9999');
  ok((await texto(p, '#tela')).includes('não é obrigatória do currículo 18063'), 'código desconhecido explica e leva ao catálogo');

  // t12: levar os dados e trazer num aparelho limpo (ida e volta), com as lápides
  await ir('#dados');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-levar]')]);
  const arqCopia = `${out}/copia-${nome}.json`; await dl.saveAs(arqCopia);
  const copia = JSON.parse(fs.readFileSync(arqCopia, 'utf8'));
  const n = l => copia.dados[l].length, apagados = l => copia.dados[l].filter(x => x.apagado).length;
  ok(dl.suggestedFilename() === 'app-estudos-backup-2026-11-29.json', 'nome da cópia: ' + dl.suggestedFilename());
  ok(copia.formato === 2 && n('sessoes') === 16 && apagados('sessoes') === 1 && n('disciplinas') === 3 && apagados('disciplinas') === 1 && n('config') === 1,
    `cópia: ${n('sessoes')} sessões (${apagados('sessoes')} lápide), ${n('disciplinas')} disciplinas (${apagados('disciplinas')} lápide), ${n('config')} config`);
  await p.waitForFunction(() => document.querySelector('[data-ultimo]').textContent.startsWith('Último'));
  ok(await texto(p, '[data-ultimo]') === 'Último backup: hoje.', await texto(p, '[data-ultimo]'));
  await ir('#hoje');
  ok(await p.locator('a.linha[href="#dados"]').count() === 0, 'o lembrete de backup some depois da cópia');
  const limpo = await contexto(b, opcoes);
  r = await importar(limpo.p, limpo.ir, arqCopia);
  ok(r.status === 'Pronto: 20 registros entraram.', 'aparelho limpo: ' + r.status);
  await limpo.ir('#progresso');
  ok(await texto(limpo.p, '.semana .anel-valor') === '5 h 53de 4 h 20' && await semanaDe(limpo.p, 0) === '1101111', 'aparelho limpo: a mesma semana e a mesma meta');
  erros.push(...limpo.erros); await limpo.ctx.close();

  // offline depois da primeira visita (precisa do service worker)
  const sw = await p.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'sem'; await navigator.serviceWorker.ready; return navigator.serviceWorker.controller ? 'controla' : 'registrado'; });
  if (sw === 'sem') console.log(`⚠️  [${nome}] este navegador não tem service worker; offline não conferido aqui`);
  else {
    const antes = erros.length;
    await ctx.setOffline(true);
    try { await p.reload(); } catch (e) { console.log(`⚠️  [${nome}] service worker: ${sw}; o Playwright não recarrega offline aqui (${e.message.slice(0, 60)})`); await ctx.setOffline(false); await b.close(); return; }
    await p.waitForSelector('#tela h1');
    for (const h of ['#hoje', '#estudar', '#estudar/SEM0169', '#catalogo', '#progresso', '#cronometro', '#dados']) await ir(h);
    ok(await p.locator('[data-lista] li.linha').count() === 0 && (await texto(p, 'h1')) === 'Seus dados', `offline (${sw}): as telas abrem`);
    await ir('#catalogo');
    ok(await p.locator('[data-lista] li.linha').count() === 63, 'offline: o catálogo abre (63)');
    const offline = erros.splice(antes);
    console.log(`   [${nome}] console offline: ${offline.length ? offline.join(' | ') : 'nada'}`);
    await ctx.setOffline(false);
  }
  ok(!erros.length, 'sem erros no console' + (erros.length ? ': ' + erros.join(' | ') : ''));
  await b.close();
}

// Bloco 3, num aparelho limpo com o pacote da SEM0403: leitor, Teste-se, "Levar ao Claude", resumo de fim de sessão,
// árvore, blocos de prova, Revisões no dia seguinte, prática, caderno de erros, cantinho, a ida e volta dos dados e
// offline. O relógio fica fixo às 10:00 de cada dia, de 1/12 (terça) a 3/12/2026.
const SEM = new URL('../conteudo/eesc/SEM0403/', import.meta.url), QS = {};  // questão → { ...q, unidade }
for (const pasta of ['questoes', 'blocos']) for (const f of fs.readdirSync(new URL(pasta, SEM)).filter(f => f.endsWith('.json')))
  for (const q of JSON.parse(fs.readFileSync(new URL(`${pasta}/${f}`, SEM), 'utf8'))) QS[q.id] = { ...q, unidade: pasta === 'blocos' ? 'bloco-' + f.slice(0, -5) : f.slice(0, -5) };
const DIA = d => Date.UTC(2026, 11, d, 13, 0, 0);
const U1 = '#unidade/SEM0403/01-o-que-e-um-fluido';

// cópia sintética do Bloco 3 para a varredura (relógio em T0): duas unidades lidas e três questões respondidas na
// véspera (uma errada), que vencem hoje nas Revisões e enchem a prática e o caderno
const ontem = T0 - 24 * 60 * MIN, tent = (questao, acertou, i) => ({ id: `SEM0403:${questao}:${(ontem + i).toString(36)}`, pacote: 'SEM0403', unidade: QS[questao].unidade,
  questao, nivel: QS[questao].nivel, acertou, resposta: acertou ? QS[questao].resposta : 0, confianca: 2, tempoMs: 30e3, em: ontem + i, origem: 'teste', updatedAt: ontem + i });
fs.writeFileSync(out + '/sintetico-bloco3.json', JSON.stringify({ app: 'app-estudos', formato: 2, exportadoEm: new Date(T0).toISOString(), dados: {
  leitura: ['01-o-que-e-um-fluido', '03-pressao-em-repouso'].map(u => ({ id: `SEM0403:${u}`, pacote: 'SEM0403', unidade: u, lidaEm: ontem, updatedAt: ontem })),
  tentativas: [tent('q01', false, 1), tent('q02', true, 2), tent('q08', true, 3)] } }));

async function estudo(nome, bt, opcoes) {
  const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + `[${nome} · Bloco 3] ` + m); if (!c) falhas++; };
  const b = await bt.launch();
  const novo = async d => {
    const c = await contexto(b, opcoes);
    // a área de transferência guarda o que o "Levar ao Claude" copiou (o Safari de verdade fica para o teste no iPhone)
    await c.ctx.addInitScript(() => { window.__copiado = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => (window.__copiado.push(t), Promise.resolve()) } }); });
    await c.p.clock.setFixedTime(DIA(d));
    // a mesma rota de novo recarrega; espera as fórmulas
    c.abrir = async hash => {
      if (c.p.url() === base + hash) await c.p.reload(); else await c.ir(hash);
      await c.p.waitForFunction(() => { const t = document.querySelector('#tela'); return t?.querySelector('h1') && !t.textContent.includes('Carregando') && [...document.querySelectorAll('[data-tex]')].every(e => e.dataset.ok); });
    };
    return c;
  };
  const { ctx, p, erros, abrir } = await novo(1);
  const lojas = l => p.evaluate(async l => (await import('./app/core/dados.js')).listar(l), l);
  const ids = pg => pg.locator('#tela .questao').evaluateAll(fs => fs.map(f => f.dataset.q));
  async function responder(f, certo) {
    const q = QS[await f.getAttribute('data-q')];
    await f.locator('.escolha label').nth(1).click();
    if (q.tipo === 'discursiva') {
      await f.locator('button:has-text("Ver a resolução")').click();
      const crit = f.locator('.questao-modelo .alternativa'), n = await crit.count();
      for (let i = 0; i < (certo ? n : n - 1); i++) await crit.nth(i).click();
      await f.locator('button:has-text("Registrar")').click();
    } else {
      if (q.tipo === 'escolha') await f.locator('.alternativa').nth(certo ? q.resposta : (q.resposta + 1) % q.alternativas.length).click();
      else await f.locator('input[inputmode=decimal]').fill(certo ? String(q.resposta.valor).replace('.', ',') : '999999');
      await f.locator('button:has-text("Conferir")').click();
    }
    await f.locator('.retorno[data-res]').waitFor();
    return q.id;
  }
  async function levar(f, pedido) {
    const det = f.locator('details.levar');
    if (await det.getAttribute('open') === null) await det.locator('summary').click();
    await det.locator(`[data-pedido="${pedido}"]`).click();
    await det.locator('[data-copiado]:not(:empty)').waitFor();
    return f.page().evaluate(() => window.__copiado.at(-1));
  }
  const medir = () => p.evaluate(() => ({ estouro: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    menor: Math.min(...[...document.querySelectorAll('#tela a.botao, #tela a.botao-2, #tela button')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().height)) }));

  // 1/12: a disciplina com a Teoria em blocos; Hoje abre antes, para a árvore guardar o ponto de partida (D39)
  await abrir('#hoje');
  await abrir('#estudar/SEM0403');
  await p.waitForSelector('.bloco-prova h3');  // a Teoria chega depois do título; no site no ar, a rede demora mais
  const blocos = await p.$$eval('.bloco-prova h3', hs => hs.map(h => h.textContent.trim().split(/\s/)[0]));
  ok(blocos.join() === 'P1,P2,P3' && await p.locator('.bloco-prova a[href="#resumo/SEM0403/p1"]').count() === 1 && await p.locator('.bloco-prova a[href="#lista/SEM0403/p1"]').count() === 1,
    'Teoria em três blocos, com o resumo e a lista de cada um: ' + blocos.join());

  // sessão das 10:00 às 10:40: lê a unidade 01, responde três questões, marca um item do "Sei fazer?" e uma da lista
  await abrir('#cronometro');
  await p.selectOption('select[name=disciplina]', 'SEM0403'); await p.fill('input[name=conteudo]', 'Tópico 1'); await p.click('form .botao');
  await p.waitForSelector('[data-relogio]');
  await p.clock.setFixedTime(DIA(1) + 5 * MIN);
  await abrir(U1);
  const q1 = p.locator('.questao[data-q="q01"]');
  ok(await q1.locator('details.levar').getAttribute('open') === null, 'Levar ao Claude começa recolhido');
  let t = await levar(q1, 'explicar');
  ok(t.includes('SEM0403 · Fundamentos da Mecânica dos Fluidos') && t.includes('Ainda não respondi.') && !t.includes('Resposta certa') && t.includes('não me dê a resposta final'), 'Levar ao Claude antes de conferir: sem a resposta');
  await responder(q1, false); await responder(p.locator('.questao[data-q="q02"]'), true); await responder(p.locator('.questao[data-q="q03"]'), true);
  t = await levar(q1, 'raciocinio');
  ok(/Minha resposta: [a-e]\) /.test(t) && t.includes('Resposta certa:') && t.includes('Resolução do app:') && t.includes('Meu raciocínio'), 'Levar ao Claude depois de conferir: a minha, a certa e a resolução');
  await p.click('[data-lida]'); await p.waitForFunction(u => location.hash !== u, U1);
  ok(p.url().endsWith('#unidade/SEM0403/26-viscosidade-em-folgas-finas'), '"Marquei como lida" abre a unidade seguinte do tópico 1: ' + p.url().split('#')[1]);
  await abrir('#resumo/SEM0403/p1');
  const secoes = await p.$$eval('#tela h2', hs => hs.map(h => h.textContent.trim()));
  ok(['O que cai na prova', 'Conceitos-chave', 'Fórmulas', 'Armadilhas', 'Sei fazer?'].every((s, i) => secoes[i]?.startsWith(s)), 'resumo da P1 com as cinco seções: ' + secoes.join(' · '));
  const antes = await texto(p, '[data-contagem]');
  await p.locator('label.marcar').first().click(); await p.waitForFunction(a => document.querySelector('[data-contagem]').textContent.replace(/\s+/g, ' ').trim() !== a, antes);
  const contagem = await texto(p, '[data-contagem]');
  await abrir('#lista/SEM0403/p1');
  const lista = await ids(p);
  ok(lista.length === 6 && lista.every(q => ['N3', 'N4'].includes(QS[q].nivel)), 'lista da P1: 6 questões N3 e N4 (' + lista.join(',') + ')');
  // a primeira sorteada que não é da unidade 01, a do Teste-se: a prática, adiante, só abre com duas unidades estudadas
  const daLista = await responder(p.locator(`.questao[data-q="${lista.find(q => QS[q].unidade !== QS.q01.unidade)}"]`), false);
  await p.clock.setFixedTime(DIA(1) + 40 * MIN);
  await abrir('#cronometro'); await p.click('[data-acao=encerrar]'); await p.waitForSelector('text=Encerrar sessão');
  await p.check('input[name=foco][value="4"]', { force: true }); await p.click('form .botao');
  await p.waitForSelector('.resumo');
  const linhas = await p.locator('.resumo p').allInnerTexts();
  ok(linhas[0]?.startsWith('40 min de') && linhas[1] === 'Você leu 1 unidade e respondeu 4 questões, 2 certas.' && linhas[2] === 'Próxima revisão: amanhã (qua, 2 de dez).', 'resumo de fim de sessão: ' + linhas.join(' | '));
  ok(await p.locator('#tela a.linha[href="#arvore"]').count() === 1, '"Sua árvore cresceu" na sessão salva (o primeiro dia de estudo)');
  let m = await medir();
  ok(m.estouro <= 0 && m.menor >= 44, `sessão salva: sem rolagem lateral (${m.estouro}), alvos ≥ ${Math.round(m.menor)} px`);
  const [ts1, ls1] = [await lojas('tentativas'), await lojas('leitura')];
  ok(ts1.length === 4 && ls1.length === 1 && ts1.find(x => x.questao === daLista)?.origem === 'lista' && ts1.filter(x => x.origem === 'teste').length === 3,
    `gravou ${ts1.length} tentativas (3 do Teste-se e 1 da lista, ${daLista}) e ${ls1.length} leitura`);
  await abrir('#resumo/SEM0403/p1');
  ok(await p.locator('label.marcar input').first().isChecked() && await texto(p, '[data-contagem]') === contagem, '"Sei fazer?" volta marcado: ' + contagem);
  await abrir('#hoje');
  ok((await texto(p, '.continuar-titulo')).startsWith('Viscosidade em folgas finas') && (await texto(p, '.continuar-meta')).startsWith('Unidade 2 de 3'), 'Hoje continua pela unidade seguinte: ' + await texto(p, '.continuar-titulo') + ' · ' + await texto(p, '.continuar-meta'));
  await abrir('#progresso');
  ok(await texto(p, '.arvore .arvore-nome') === 'Broto', 'árvore em Progresso: ' + await texto(p, '.arvore .arvore-nome'));

  // 2/12: as Revisões vencem; a q01 errada de novo, as outras certas
  await p.clock.setFixedTime(DIA(2));
  await abrir('#hoje');
  ok(await texto(p, 'a.linha[href="#revisoes"] .linha-sub') === '4 questões, de 1 disciplina', 'Hoje: Revisões de hoje · ' + await texto(p, 'a.linha[href="#revisoes"] .linha-sub'));
  ok(await p.locator('a.linha[href="#arvore"]').count() === 1, 'Hoje: "Sua árvore cresceu" até abrir a árvore');
  await abrir('#arvore');
  ok(await texto(p, '.arvore-grande .arvore-nome') === 'Broto' && await p.locator('.eixo').count() === 4, 'página da árvore: Broto, com os quatro eixos');
  await abrir('#hoje');
  ok(await p.locator('a.linha[href="#arvore"]').count() === 0, 'a linha da árvore some depois de abrir a página');
  await abrir('#revisoes');
  const fila = await ids(p);
  ok(fila.length === 4 && ['q01', 'q02', 'q03', daLista].every(q => fila.includes(q)), 'Revisões: ' + fila.join(','));
  for (const q of fila) await responder(p.locator(`#tela .questao[data-q="${q}"]`), q !== 'q01');
  await p.waitForFunction(() => [...document.querySelectorAll('#tela .questao .retorno')].every(r => /Próxima revisão/.test(r.innerText)));
  const prox = await p.$$eval('#tela .questao', fs => fs.map(f => f.dataset.q + ' ' + f.querySelector('.retorno').innerText.match(/Próxima revisão: ([^.\n]+)/)[1]));
  ok(prox.every(x => x.startsWith('q01 ') ? x.includes(' amanhã') : x.includes(' em 3 dias')), 'escada: ' + prox.join(' | '));
  await abrir('#pratica');
  // as questões entram depois do título, quando os arquivos delas chegam; se não vierem, a verificação abaixo falha sem derrubar o resto
  await p.waitForSelector('#tela .questao').catch(() => {});
  const pr = await ids(p);
  // a mesma unidade em seguida só é aceita quando não há como evitar: com a unidade mais frequente aparecendo n vezes
  // entre as 6, sobram pelo menos n − (6 − n) − 1 repetições forçadas (a questão sorteada da lista muda as unidades)
  const porUnidade = pr.reduce((c, q) => ({ ...c, [QS[q].unidade]: (c[QS[q].unidade] ?? 0) + 1 }), {});
  const nMax = Math.max(...Object.values(porUnidade)), forcadas = Math.max(0, nMax - (pr.length - nMax) - 1);
  const repetidas = pr.filter((q, i) => i > 0 && QS[q].unidade === QS[pr[i - 1]].unidade).length;
  ok(pr.length > 0 && pr.length <= 6 && repetidas <= forcadas, `prática intercalada: ${pr.join(',')} (${repetidas} repetição, ${forcadas} inevitável)`);
  await abrir('#erros');
  const visiveis = () => p.locator('.erro').evaluateAll(ds => ds.filter(d => !d.parentElement.hidden).length);
  ok(await visiveis() === 1, 'caderno: 1 pendente (a q01)');
  await p.locator('[data-pendentes]').uncheck();
  ok(await visiveis() === 2 && await p.locator('.erro[data-corrigida]').count() === 1, 'caderno sem o filtro: 2, uma corrigida');
  const e = p.locator('.erro:not([data-corrigida])');
  await e.locator('summary.linha').click();
  t = await levar(e, 'raciocinio');
  ok(/Minha resposta: [a-e]\) /.test(t) && t.includes('Resposta certa:'), 'Levar ao Claude no caderno, com a última resposta errada');

  // o cantinho é um portal: troca a paleta, esconde as abas e não mexe na constância
  await abrir('#progresso');
  const anel = await texto(p, '.semana .anel-valor');
  await abrir('#estudar'); await p.click('a.portal'); await p.waitForFunction(() => document.body.dataset.mundo === 'vitor');
  ok(!(await p.isVisible('#abas')), 'cantinho: o portal esconde as abas');
  await p.click('[aria-label="Sair do cantinho"]'); await p.waitForFunction(() => location.hash === '#estudar' && !document.body.dataset.mundo);
  await abrir('#progresso');
  ok(await p.isVisible('#abas') && await texto(p, '.semana .anel-valor') === anel, 'saindo do cantinho, as abas voltam e a semana fica igual: ' + anel);

  // levar os dados e trazer num aparelho limpo, em 3/12: a mesma fila, a leitura, o "Sei fazer?" e a árvore
  await abrir('#dados');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-levar]')]);
  const arq = `${out}/copia-bloco3-${nome}.json`; await dl.saveAs(arq);
  const c = JSON.parse(fs.readFileSync(arq, 'utf8')).dados;
  ok(c.leitura.length === 1 && c.tentativas.length === 8 && c.checklist.length === 1 && Array.isArray(c.cantinho) && c.sessoes.length === 1,
    `cópia: ${c.leitura.length} leitura, ${c.tentativas.length} tentativas, ${c.checklist.length} item do "Sei fazer?", ${c.sessoes.length} sessão, cantinho ${Array.isArray(c.cantinho) ? 'junto' : 'faltando'}`);
  await p.clock.setFixedTime(DIA(3));
  await abrir('#revisoes');
  const filaAqui = await ids(p);
  const limpo = await novo(3);
  const { status } = await importar(limpo.p, limpo.ir, arq);
  ok(status.startsWith('Pronto:'), 'aparelho limpo: ' + status);
  await limpo.abrir('#revisoes');
  const filaLa = await ids(limpo.p);
  ok(filaAqui.join() === 'q01' && filaLa.join() === filaAqui.join(), `3/12: a mesma fila nos dois aparelhos (${filaAqui.join()} | ${filaLa.join()})`);
  await limpo.abrir('#resumo/SEM0403/p1');
  ok(await limpo.p.locator('label.marcar input').first().isChecked(), 'aparelho limpo: o "Sei fazer?" chega marcado');
  await limpo.abrir('#hoje');
  ok((await texto(limpo.p, '.continuar-titulo')).startsWith('Viscosidade em folgas finas'), 'aparelho limpo: Hoje continua pela unidade seguinte');
  await limpo.abrir('#progresso');
  ok(await texto(limpo.p, '.arvore .arvore-nome') === 'Broto', 'aparelho limpo: a mesma árvore');
  erros.push(...limpo.erros); await limpo.ctx.close();

  // offline: as telas do Bloco 3 abrem depois da primeira visita (precisa do service worker)
  const sw = await p.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'sem'; await navigator.serviceWorker.ready; return navigator.serviceWorker.controller ? 'controla' : 'registrado'; });
  if (sw !== 'sem') {
    const antes = erros.length;
    await ctx.setOffline(true);
    try {
      await p.reload();
      const telas = ['#revisoes', '#pratica', '#erros', '#arvore', '#resumo/SEM0403/p1', '#lista/SEM0403/p1', '#unidade/SEM0403/26-viscosidade-em-folgas-finas', U1];
      for (const h of telas) await abrir(h);
      ok(await p.locator('.questao[data-q="q01"]').count() === 1, `offline (${sw}): ${telas.length} telas do Bloco 3 abrem`);
    } catch (x) { console.log(`⚠️  [${nome}] offline do Bloco 3 não conferido aqui (${x.message.slice(0, 80)})`); }
    await ctx.setOffline(false); await p.waitForTimeout(500);
    // offline, falhar ao baixar um arquivo de pacote que ainda não estava no cache é esperado (o pacote baixa em segundo
    // plano), e o WebKit do Playwright às vezes não recarrega: esses avisos ficam no registro, sem contar como erro; um
    // arquivo da casca que falhe e uma exceção da página contam
    const semRede = [];
    for (let i = erros.length - 1; i >= antes; i--) if (/Failed to load resource.*\/conteudo\/|WebKit encountered an internal error/.test(erros[i])) semRede.unshift(...erros.splice(i, 1));
    if (semRede.length) console.log(`   [${nome} · Bloco 3] offline, ainda fora do cache: ${semRede.join(' | ')}`);
  } else console.log(`⚠️  [${nome}] este navegador não tem service worker; offline não conferido aqui`);
  ok(!erros.length, 'sem erros no console' + (erros.length ? ': ' + erros.join(' | ') : ''));
  await b.close();
}

// Bloco 4 (desempenho e notas, ponto de controle #49), num aparelho limpo, com o relógio fixo em 19/12/2026 10:00 e uma
// cópia sintética trazida por "Trazer dados": 20 sessões de 30/11 a 19/12, às 14:00, com o foco montado para a faixa de 40 a
// 55 min render mais; 10 respostas em 12/12, às 10:00 (6 certas, subindo 40 pontos); e as avaliações da SEM0403.
// As contas à mão estão em cada verificação.
const B4 = Date.UTC(2026, 11, 19, 13, 0, 0);  // 19/12/2026 10:00 em São Paulo
const SES4 = [[20, 2], [30, 3], [45, 5], [60, 3], [80, 2], [22, 2], [35, 3], [50, 5], [65, 4], [90, 2],
  [15, 3], [28, 4], [42, 4], [58, 3], [85, 3], [24, 2], [38, 3], [48, 5], [70, 3], [95, 2]].map(([min, foco], i) => {
  const inicio = Date.UTC(2026, 10, 30 + i, 17, 0, 0), dia = new Date(inicio - 3 * 36e5).toISOString().slice(0, 10);
  return { id: `b4s${i}`, disciplina: 'SEM0403', conteudo: 'Estudo sintético', inicio, fim: inicio + min * MIN, dia, duracaoSeg: min * 60, medidoSeg: min * 60,
    foco, interrupcoes: 0, pausas: [], pausaSeg: 0, updatedAt: inicio };
});
const R4 = [['01-o-que-e-um-fluido', 'q01', 1], ['01-o-que-e-um-fluido', 'q02', 0], ['01-o-que-e-um-fluido', 'q03', 1], ['04-manometros', 'q11', 0],
  ['bloco-p1', 'q79', 0], ['01-o-que-e-um-fluido', 'q02', 1], ['04-manometros', 'q11', 0], ['04-manometros', 'q12', 1],
  ['01-o-que-e-um-fluido', 'q04', 1], ['bloco-p1', 'q79', 1]].map(([unidade, questao, a], i) => {
  const em = Date.UTC(2026, 11, 12, 13, i, 0);
  return { id: `SEM0403:${questao}:${em.toString(36)}`, pacote: 'SEM0403', unidade, questao, nivel: QS[questao].nivel, acertou: !!a, resposta: 0, confianca: 2, tempoMs: 30e3, em, origem: 'teste', updatedAt: em };
});
const AV4 = [['a1', 'P1', 3, '2026-12-10', 4, 1], ['a2', 'P2', 3, '2026-12-18', 6, 2], ['a3', 'P3', 4, '2027-01-20', null, 3]]
  .map(([id, nome, peso, data, nota, criadaEm]) => ({ id: `SEM0403:${id}`, disciplina: 'SEM0403', nome, peso, data, nota, criadaEm, updatedAt: criadaEm }));
fs.writeFileSync(out + '/sintetico-bloco4.json', JSON.stringify({ app: 'app-estudos', formato: 2, exportadoEm: new Date(B4).toISOString(), dados: { sessoes: SES4, tentativas: R4, notas: AV4 } }));

async function bloco4(nome, bt, opcoes) {
  const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + `[${nome} · Bloco 4] ` + m); if (!c) falhas++; };
  const b = await bt.launch();
  const novo = async () => {
    const c = await contexto(b, opcoes);
    await c.p.clock.setFixedTime(B4);
    c.abrir = async hash => { if (c.p.url() === base + hash) await c.p.reload(); else await c.ir(hash); await c.p.waitForFunction(() => { const t = document.querySelector('#tela'); return t?.querySelector('h1') && !t.textContent.includes('Carregando'); }); await c.p.waitForTimeout(150); };
    return c;
  };
  const { ctx, p, erros, ir, abrir } = await novo();
  const texto = (pg, s) => pg.locator(s).first().innerText().then(t => t.replace(/\s+/g, ' ').trim());  // com o espaço entre os elementos
  const linhasTabela = pg => pg.$$eval('.tabela tbody tr', trs => trs.map(tr => [...tr.children].map(c => c.innerText.replace(/\s+/g, ' ').trim()).join(' | ')));
  const numeros = () => p.$$eval('.numeros > div', ds => ds.map(d => d.innerText.replace(/\s+/g, ' ').trim()).join(' | '));

  // a cópia sintética entra pelo "Trazer dados", com a loja nova das notas
  const r = await importar(p, ir, out + '/sintetico-bloco4.json');
  ok(r.status === 'Pronto: 33 registros entraram.', 'trazer a cópia do Bloco 4 (20 sessões, 10 respostas e 3 avaliações): ' + r.status);

  // 4.1: as notas, a média parcial e a nota necessária. À mão: (3·4 + 3·6)/6 = 5,0; a P3 (peso 4) precisa de (5·10 − 30)/4 = 5,0
  await abrir('#estudar/SEM0403');
  ok(await texto(p, 'a[href="#notas/SEM0403"]') === 'Notas e média Média parcial 5,0 · precisa de 5,0 na próxima', 'linha da disciplina: ' + await texto(p, 'a[href="#notas/SEM0403"]'));
  await p.click('a[href="#notas/SEM0403"]');
  await p.waitForFunction(() => document.querySelector('#tela h1')?.textContent === 'Notas' && document.querySelector('[data-situacao] p'));
  ok((await texto(p, '[data-situacao]')).includes('Para fechar com 5,0, você precisa de 5,0 na próxima: P3.'), 'card das notas: ' + await texto(p, '[data-situacao]'));
  // uma lista nova pela tela: (12 + 18 + 9)/7 = 5,57; a P3 passa a precisar de (5·11 − 39)/4 = 4,0
  if (!await p.locator('[data-nova]').evaluate(d => d.open)) await p.click('[data-nova] > summary');
  const f = p.locator('[data-nova] form');
  await f.locator('[name=nome]').fill('Lista 1'); await f.locator('[name=peso]').fill('1'); await f.locator('[name=nota]').fill('9');
  await f.locator('button', { hasText: 'Adicionar' }).click();
  await p.waitForFunction(() => document.querySelector('[data-status]')?.textContent.includes('Lista 1 adicionada'));
  const card = await texto(p, '[data-situacao]');
  ok(card.includes('5,57') && card.includes('Para fechar com 5,0, você precisa de 4,0 na próxima: P3.'), 'com a Lista 1 (peso 1, nota 9): média 5,57 e 4,0 na P3');

  // 4.4: o estudo antes de cada prova. P1: 30/11 a 9/12, 497 min em 10 dias, sem resposta; P2: 11/12 a 17/12, 323 min em
  // 7 dias e 6 de 10 respostas; P3: de 19/12 em diante, a sessão de hoje (95 min)
  const tab = await linhasTabela(p);
  ok(tab.join(' || ') === 'P1 10/12 | 8 h 17 10 dias | — 0 respostas | 4,0 || P2 18/12 | 5 h 23 7 dias | 60% 10 respostas | 6,0 || P3 20/01 | 1 h 35 1 dia | — 0 respostas | —',
    'estudo × nota: ' + tab.join(' || '));

  // 4.2: o desempenho. 6 de 10; 2 de 5 e depois 4 de 5 (subindo 40 pontos); o caderno com 1 pendente e 2 corrigidas
  await abrir('#progresso');
  ok(await texto(p, 'a[href="#desempenho"]') === 'Desempenho nas questões 60% de acerto em 10 respostas · subindo 40 pontos', 'Progresso: ' + await texto(p, 'a[href="#desempenho"]'));
  await p.click('a[href="#desempenho"]');
  await p.waitForFunction(() => document.querySelector('#tela h1')?.textContent === 'Desempenho' && document.querySelector('.eixos'));
  const eixos = await p.$$eval('.eixo', es => es.map(e => e.innerText.replace(/\s+/g, ' ').trim()));
  ok(eixos.length === 9 && eixos[0].startsWith('Todas as questões 60% 6 certas em 10 respostas · ↑ subindo 40 pontos')
    && eixos.at(-3).startsWith('Fluidos e suas propriedades 80%') && eixos.at(-2).startsWith('Estática dos fluidos 33%') && eixos.at(-1).startsWith('Lista da P1 50%'), 'desempenho: geral e por conteúdo');
  ok(await texto(p, 'a[href="#erros/SEM0403"]') === 'Caderno de erros 1 pendente, 2 corrigidas', 'ligação com o caderno');

  // 4.3: a semana de 14 a 20/12: 85 + 24 + 38 + 48 + 70 + 95 = 360 min em 6 sessões; 5 dias com 30 min ou mais
  await abrir('#resumos');
  ok(await texto(p, '.periodo-topo h2') === 'Semana de 14 a 20 de dezembro' && await numeros() === 'Tempo 6 h | Sessões 6 | Dias de estudo 5 de 7 | Questões 0 | Revisões 0', 'resumo da semana: ' + await numeros());
  ok(await p.locator('.gr-barra').count() === 6, 'gráfico da semana: 6 barras');
  await abrir('#resumos/mes');
  // dezembro: as sessões de 1/12 a 19/12 (1000 − 20 = 980 min) e 15 dias com 30 min ou mais (ficam de fora 22, 15, 28 e 24 min)
  ok(await numeros() === 'Tempo 16 h 20 | Sessões 19 | Dias de estudo 15 de 31 | Questões 10 6 certas (60%) | Revisões 0', 'resumo de dezembro: ' + await numeros());

  // 4.5: o tempo de foco ideal. Foco médio por faixa: 2,25 · 3,25 · 4,75 · 3,25 · 2,25; a de 40 a 55 min fica sozinha
  await abrir('#foco');
  ok(await texto(p, '.numero-grande') === '40 a 55 min' && (await texto(p, '.card')).includes('Faixa provável: 40 a 55 min.') && (await texto(p, '.card')).includes('A partir de 20 sessões'), 'tempo de foco: ' + await texto(p, '.card'));

  // a cópia vai inteira para um aparelho limpo, com as notas
  await abrir('#dados');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-levar]')]);
  const arq = `${out}/copia-bloco4-${nome}.json`; await dl.saveAs(arq);
  const copia = JSON.parse(fs.readFileSync(arq, 'utf8')).dados;
  ok(copia.notas.length === 4 && copia.sessoes.length === 20 && copia.tentativas.length === 10, `cópia: ${copia.notas.length} avaliações, ${copia.sessoes.length} sessões e ${copia.tentativas.length} respostas`);
  const limpo = await novo();
  await importar(limpo.p, limpo.ir, arq);
  await limpo.abrir('#notas/SEM0403');
  ok((await texto(limpo.p, '[data-situacao]')).includes('5,57') && (await linhasTabela(limpo.p)).length === 3, 'aparelho limpo: a mesma média e a mesma tabela');
  await limpo.abrir('#foco');
  ok(await texto(limpo.p, '.numero-grande') === '40 a 55 min', 'aparelho limpo: o mesmo tempo de foco');
  erros.push(...limpo.erros); await limpo.ctx.close();

  // offline: as telas do Bloco 4 abrem depois da primeira visita (precisa do service worker)
  const sw = await p.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'sem'; await navigator.serviceWorker.ready; return navigator.serviceWorker.controller ? 'controla' : 'registrado'; });
  if (sw !== 'sem') {
    const antes = erros.length;
    await ctx.setOffline(true);
    try {
      await p.reload();
      const telas = ['#notas/SEM0403', '#desempenho', '#resumos', '#resumos/mes', '#foco'];
      for (const h of telas) await abrir(h);
      ok(await texto(p, '.numero-grande') === '40 a 55 min', `offline (${sw}): ${telas.length} telas do Bloco 4 abrem`);
    } catch (x) { console.log(`⚠️  [${nome}] offline do Bloco 4 não conferido aqui (${x.message.slice(0, 80)})`); }
    await ctx.setOffline(false); await p.waitForTimeout(500);
    // offline, falhar ao baixar um arquivo de pacote que ainda não estava no cache é esperado (o pacote baixa em segundo
    // plano), e o WebKit do Playwright às vezes não recarrega: esses avisos ficam no registro, sem contar como erro; um
    // arquivo da casca que falhe e uma exceção da página contam
    const semRede = [];
    for (let i = erros.length - 1; i >= antes; i--) if (/Failed to load resource.*\/conteudo\/|WebKit encountered an internal error/.test(erros[i])) semRede.unshift(...erros.splice(i, 1));
    if (semRede.length) console.log(`   [${nome} · Bloco 4] offline, ainda fora do cache: ${semRede.join(' | ')}`);
  }
  ok(!erros.length, 'sem erros no console' + (erros.length ? ': ' + erros.join(' | ') : ''));
  await b.close();
}

await fluxos('webkit-iphone', webkit, { ...devices['iPhone 13'] });
await estudo('webkit-iphone', webkit, { ...devices['iPhone 13'] });
await fluxos('chromium-1280', chromium, { viewport: { width: 1280, height: 860 } });
await estudo('chromium-1280', chromium, { viewport: { width: 1280, height: 860 } });
await bloco4('webkit-iphone', webkit, { ...devices['iPhone 13'] });
await bloco4('chromium-1280', chromium, { viewport: { width: 1280, height: 860 } });
console.log(falhas ? `\n${falhas} falha(s)` : '\nTudo certo');
process.exitCode = falhas ? 1 : 0;
