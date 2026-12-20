// Varredura das telas (como o visual.mjs do Bloco 1): rotas × larguras × temas, no WebKit com perfil de iPhone
// (360, 390 e 430 px) e no Chromium (1280 px). Mede rolagem lateral, erros no console e alvos menores que 44 px,
// também com os <details> abertos. Só dados sintéticos. Uso: node testes/varredura.mjs <url_base> <saida>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { T0 } from './dados16.mjs';
// o playwright-core não é dependência do projeto: vem do node_modules, do PLAYWRIGHT_CORE ou do playwright-cli global
const { webkit, chromium, devices } = await import('playwright-core').catch(() => import(pathToFileURL(process.env.PLAYWRIGHT_CORE
  ?? process.env.APPDATA + '/npm/node_modules/@playwright/cli/node_modules/playwright-core/index.mjs')));
const [base, out, so] = process.argv.slice(2);  // so: uma largura só (wk360, wk390, wk430 ou cr1280)
fs.mkdirSync(out + '/telas', { recursive: true });
// gerados pelo regressao.mjs: a v0.5 sintética, a cópia do Bloco 3 (leituras e tentativas que vencem hoje) e a do Bloco 4
// (sessões com nota de foco, respostas e as avaliações da SEM0403)
const arqV05 = out + '/sintetico-v05.json', arqB3 = out + '/sintetico-bloco3.json', arqB4 = out + '/sintetico-bloco4.json';

const ativa = { id: 'a1', disciplina: 'SEM0169', conteudo: 'Torção em eixos', inicio: T0 - 25 * 60e3, pausas: [{ i: T0 - 15 * 60e3, f: T0 - 10 * 60e3 }], interrupcoes: 2 };
const rotas = [
  ['hoje', '#hoje'], ['estudar', '#estudar'], ['disciplina', '#estudar/SEM0169'], ['desconhecida', '#estudar/XYZ9999'],
  ['catalogo', '#catalogo'], ['cronometro', '#cronometro'], ['sessao-nova', '#sessao/nova'], ['sessao-editar', '#sessao/s1'],
  ['pacote', '#estudar/SEM0403'], ['unidade', '#unidade/SEM0403/04-manometros'], ['unidade-figura', '#unidade/SEM0403/01-o-que-e-um-fluido'],
  ['unidade-folgas', '#unidade/SEM0403/26-viscosidade-em-folgas-finas'], ['resumo-p1', '#resumo/SEM0403/p1'], ['resumo-p3', '#resumo/SEM0403/p3'], ['lista-p2', '#lista/SEM0403/p2'],
  ['vibracoes', '#estudar/SEM0172'], ['vibracoes-isolamento', '#unidade/SEM0172/16-transmissibilidade-e-isolamento'], ['vibracoes-resumo-p1', '#resumo/SEM0172/p1'], ['vibracoes-lista-p1', '#lista/SEM0172/p1'], ['vibracoes-resposta-livre', '#unidade/SEM0172/22-resposta-livre'], ['vibracoes-resumo-p2', '#resumo/SEM0172/p2'], ['vibracoes-lista-p2', '#lista/SEM0172/p2'], ['vibracoes-absorvedor', '#unidade/SEM0172/29-absorvedor-dinamico'], ['vibracoes-resumo-p3', '#resumo/SEM0172/p3'], ['vibracoes-lista-p3', '#lista/SEM0172/p3'], ['vibracoes-barra', '#unidade/SEM0172/32-resposta-livre-da-barra'], ['vibracoes-resumo-extra', '#resumo/SEM0172/extra'], ['vibracoes-lista-extra', '#lista/SEM0172/extra'],
  ['progresso', '#progresso'], ['arvore', '#arvore'], ['dados', '#dados'], ['revisoes', '#revisoes'], ['pratica', '#pratica'], ['erros', '#erros'], ['componentes', '#componentes'],
  ['cantinho', '#vitor'], ['cantinho-trilha', '#vitor/trilha'], ['cantinho-estudar', '#vitor/estudar'],
  ['rodando', '#cronometro', ativa], ['encerrada', '#cronometro', { ...ativa, fim: T0 }], ['hoje-sessao-aberta', '#hoje', ativa],
  ['notas', '#notas/SEM0403'], ['desempenho', '#desempenho'], ['resumos-dia', '#resumos/dia'], ['resumos-semana', '#resumos'], ['resumos-mes', '#resumos/mes'], ['foco', '#foco'],  // Bloco 4
  ['area', '#area/aeronautica'], ['trilha', '#estudar/AER-1'], ['certificado', '#certificado/aeronautica'], ['softwares', '#area/softwares'], ['trilha-catia', '#estudar/SW-1'],  // Bloco 5
  ['idiomas', '#area/idiomas'], ['trilha-ingles', '#estudar/ID-1'], ['nivelamento', '#nivelamento/ID-1'], ['vocabulario', '#vocabulario/ID-1'], ['competencias', '#competencias'], ['minhas-trilhas', '#trilhas'],
];
const alvos = [
  ['wk360', webkit, { ...devices['iPhone 13'], viewport: { width: 360, height: 740 } }],
  ['wk390', webkit, { ...devices['iPhone 13'] }],
  ['wk430', webkit, { ...devices['iPhone 13'], viewport: { width: 430, height: 932 } }],
  ['cr1280', chromium, { viewport: { width: 1280, height: 860 } }],
];

function medir() {
  const vw = document.documentElement.clientWidth, peq = [];
  const sel = 'a[href], button, select, textarea, summary, input:not([type=hidden]):not([type=radio]):not([type=checkbox]):not([type=file]), .escolha label, label.marcar, label[for]';
  for (const e of document.querySelectorAll(sel)) {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (!r.width || !r.height || cs.visibility === 'hidden' || (r.width >= 44 && r.height >= 44)) continue;
    const noTexto = e.tagName === 'A' && cs.display === 'inline';
    peq.push(`${e.tagName.toLowerCase()}${e.classList[0] ? '.' + e.classList[0] : ''} "${(e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 34)}" ${Math.round(r.width)}×${Math.round(r.height)}${noTexto ? ' (link dentro do texto)' : ''}`);
  }
  return { estouro: Math.max(0, document.documentElement.scrollWidth - vw), peq };
}

const achados = new Map();  // problema → onde aconteceu
const anota = (problema, onde) => { console.log(`· ${problema} — ${onde}`); if (!achados.has(problema)) achados.set(problema, new Set()); achados.get(problema).add(onde); };
for (const [alvo, bt, opcoes] of alvos.filter(a => !so || a[0] === so)) {
  const b = await bt.launch();
  for (const tema of ['light', 'dark']) {
    const ctx = await b.newContext({ ...opcoes, colorScheme: tema, timezoneId: 'America/Sao_Paulo', locale: 'pt-BR' });
    const p = await ctx.newPage(), erros = [];
    p.on('pageerror', e => erros.push('pageerror: ' + e));
    p.on('console', x => x.type() === 'error' && !/\/(pacote|idioma)\.json$/.test(x.location().url) && erros.push(x.text()));  // o 404 do pacote.json (ou do idioma.json) é a disciplina (ou a trilha de idioma) ainda sem arquivo
    await p.clock.setFixedTime(T0);
    for (const arq of [arqV05, arqB3, arqB4]) {
      await p.goto(base + '#dados'); await p.reload(); await p.waitForSelector('#d-arquivo');
      await p.setInputFiles('#d-arquivo', arq); await p.waitForSelector('[data-previa]:not([hidden])'); await p.click('[data-trazer]');
      await p.waitForFunction(() => document.querySelector('[data-status]').textContent.startsWith('Pronto'));
    }
    // um teste de nivelamento feito ontem, para a trilha de inglês mostrar a rotina e a fala, e o vocabulário, um cartão (5.4)
    await p.evaluate(async () => { const { gravar } = await import('./app/core/dados.js'); await gravar('nivelamentos', { id: 'ID-1:sintetico', trilha: 'ID-1', nivel: 'B1', acertos: { A1: 5, A2: 4, B1: 3, B2: 2, C1: 1 }, total: 25, em: Date.now() - 864e5 }); });
    for (const [nome, hash, a] of rotas) {
      await p.evaluate(a => a ? localStorage.setItem('app-estudos:ativa', JSON.stringify(a)) : localStorage.removeItem('app-estudos:ativa'), a || null);
      const t0 = Date.now();
      if (p.url() === base + hash) await p.reload(); else await p.goto(base + hash);  // a mesma rota de novo: recarrega para montar
      await p.waitForFunction(() => { const t = document.querySelector('#tela'); return t?.querySelector('h1') && !t.textContent.includes('Carregando'); });
      await p.waitForTimeout(250);
      const onde = `${nome} ${alvo} ${tema === 'light' ? 'claro' : 'escuro'}`;
      console.log(`  ${onde}: ${Date.now() - t0} ms`);
      if (alvo === 'wk360' || alvo === 'cr1280') await p.screenshot({ path: `${out}/telas/${nome}-${alvo}-${tema}.png`, fullPage: true, scale: 'css' });
      for (const [quando, abrir] of [['', false], [' (com os details abertos)', true]]) {
        if (abrir) await p.evaluate(() => document.querySelectorAll('#tela details').forEach(d => { d.open = true; }));
        const m = await p.evaluate(medir);
        if (m.estouro) anota(`rolagem lateral de ${m.estouro} px${quando}`, onde);
        for (const x of m.peq) anota(`alvo pequeno${quando}: ${x}`, onde);
      }
      for (const e of erros.splice(0)) anota('console: ' + e, onde);
    }
    await ctx.close();
  }
  await b.close();
}
const linhas = [...achados].map(([problema, ondes]) => `${problema}\n    em ${[...ondes].length} combinações: ${[...ondes].slice(0, 6).join('; ')}${ondes.size > 6 ? '…' : ''}`);
console.log(linhas.length ? linhas.join('\n') : 'Nada a apontar: sem rolagem lateral, sem erros no console e sem alvos menores que 44 px.');
console.log(`\n${rotas.length} telas × ${alvos.length} larguras × 2 temas = ${rotas.length * alvos.length * 2} combinações`);
