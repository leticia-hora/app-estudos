// confere o leitor (app/features/leitor/pacote.js): o Markdown das unidades, a ordem e a próxima unidade.
// Pacote sintético e as unidades reais do repositório (que só são lidas, nunca escritas).
import fs from 'node:fs';
import { markdown, figuras, unidades, proxima, idLeitura } from '../app/features/leitor/pacote.js';
import { ultimaLeitura } from '../app/features/hoje/sugestoes.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

// cada regra do Markdown
const md = markdown([
  'Um **fluido** escoa, com $\\tau = \\mu\\,du/dy$ e <b>x</b> & "y".',
  'continua no mesmo parágrafo:',
  '- **descendo**, some $\\gamma h$;',
  '- subindo, subtraia.',
  '',
  '## Exemplo',
  '',
  '![Duas placas & um fluido](../figuras/placas.svg)',
  '',
  '$$p = p_0 + \\gamma h$$',
  '',
  '$$',
  'a < b',
  '$$',
].join('\r\n'));
// um nível de lista dentro de um item (os resumos dos blocos usam)
const aninhada = markdown(['- Fórmula $x$:', '  - **quando** a folga é fina;', '  - hipóteses.', '- Outra.', '', 'Depois.'].join('\n'));
ok(aninhada === '<ul><li>Fórmula <span class="tex-junto"><span class="tex" data-tex="x">$x$</span>:</span><ul><li><strong>quando</strong> a folga é fina;</li><li>hipóteses.</li></ul></li><li>Outra.</li></ul>\n<p>Depois.</p>', 'markdown: um nível de itens dentro de um item, com dois espaços antes');
ok(md.includes('<p>Um <strong>fluido</strong> escoa, com <span class="tex" data-tex="\\tau = \\mu\\,du/dy">') && md.includes('continua no mesmo parágrafo:</p>'), 'markdown: parágrafo em várias linhas, negrito e fórmula na linha');
ok(md.includes('&lt;b&gt;x&lt;/b&gt; &amp; &quot;y&quot;') && !md.includes('<b>'), 'markdown: HTML do texto vira texto (escape)');
ok(md.includes('<ul><li><strong>descendo</strong>, some <span class="tex-junto"><span class="tex" data-tex="\\gamma h">') && md.includes('<li>subindo, subtraia.</li></ul>'), 'markdown: lista logo depois do parágrafo, sem linha em branco');
ok(md.includes('<h2>Exemplo</h2>'), 'markdown: ## vira subtítulo');
ok(md.includes('<figure class="figura" role="img" aria-label="Duas placas &amp; um fluido" data-fig="placas.svg"></figure>'), 'markdown: figura com a descrição para o leitor de tela');
ok(md.includes('<div class="tex" data-tex="p = p_0 + \\gamma h" data-bloco>') && md.includes('data-tex="a &lt; b" data-bloco'), 'markdown: fórmula destacada numa linha e em várias');
ok(markdown('vale $x$, e $y$.').includes('<span class="tex-junto"><span class="tex" data-tex="x">$x$</span>,</span> e <span class="tex-junto"><span class="tex" data-tex="y">$y$</span>.</span>'), 'markdown: a pontuação logo depois da fórmula fica presa a ela');
ok(markdown('![x](../figuras/../../x.svg)').startsWith('<p>'), 'markdown: figura fora de figuras/ não vira <figure>');

// pacote sintético: ordem, "Unidade k de n" e a próxima
const pac = { id: 'XYZ0001', topicos: [
  { titulo: 'A', unidades: [{ id: '01-um', titulo: 'Um', minutos: 6 }, { id: '02-dois', titulo: 'Dois', minutos: 8 }] },
  { titulo: 'B', unidades: [] },
  { titulo: 'C', unidades: [{ id: '03-tres', titulo: 'Três', minutos: 5 }] },
] };
const us = unidades(pac);
ok(us.map(u => `${u.id} ${u.k}/${u.n} ${u.topico}`).join(', ') === '01-um 1/2 A, 02-dois 2/2 A, 03-tres 1/1 C', 'unidades: em ordem, com a posição dentro do tópico; tópico vazio não conta');
ok(proxima(pac, new Set()).id === '01-um' && proxima(pac, new Set(['01-um'])).id === '02-dois' && proxima(pac, new Set(['02-dois'])).id === '01-um', 'proxima: a primeira não lida, mesmo lendo fora de ordem');
ok(proxima(pac, new Set(['01-um', '02-dois', '03-tres'])) === null, 'proxima: tudo lido, nenhuma');
ok(idLeitura('XYZ0001', '01-um') === 'XYZ0001:01-um', 'idLeitura: pacote e unidade, no padrão de id do backup');

// Hoje: continua pela leitura só quando ela é mais nova que a última sessão
const l = (u, t) => ({ pacote: 'XYZ0001', unidade: u, lidaEm: t });
ok(ultimaLeitura([l('01-um', 5), l('02-dois', 9)], { inicio: 7 }).unidade === '02-dois', 'ultimaLeitura: a mais recente, mais nova que a sessão');
ok(ultimaLeitura([l('01-um', 5)], { inicio: 7 }) === null && ultimaLeitura([], null) === null && ultimaLeitura([l('01-um', 5)], null).unidade === '01-um', 'ultimaLeitura: sessão mais nova ou nenhuma leitura, nada; sem sessão, a leitura');

// as unidades reais: nenhum ** ou $ sobra fora das fórmulas, e toda figura citada é desenhada
const raiz = new URL('../conteudo/', import.meta.url);
for (const area of fs.readdirSync(raiz).filter(a => fs.statSync(new URL(a, raiz)).isDirectory())) {
  for (const cod of fs.readdirSync(new URL(area + '/', raiz))) {
    const base = new URL(`${area}/${cod}/`, raiz);
    if (!fs.existsSync(new URL('pacote.json', base))) continue;
    const p = JSON.parse(fs.readFileSync(new URL('pacote.json', base), 'utf8'));
    const ruins = [];
    for (const u of unidades(p)) {
      const texto = fs.readFileSync(new URL(`unidades/${u.id}.md`, base), 'utf8');
      const fora = markdown(texto).replace(/<(span|div) class="tex"[^>]*>[^<]*<\/\1>/g, '');
      if (/\*\*|\$/.test(fora)) ruins.push(`${u.id}: sobrou ** ou $`);
      if ((fora.match(/data-fig=/g) ?? []).length !== figuras(texto).length) ruins.push(`${u.id}: figura não desenhada`);
    }
    ok(!ruins.length, `${area}/${cod}: as ${unidades(p).length} unidades viram HTML sem sobras` + (ruins.length ? ` (${ruins.join('; ')})` : ''));
  }
}
