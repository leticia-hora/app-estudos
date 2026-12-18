// compila no KaTeX do repositório, no modo estrito, toda fórmula das unidades, das questões e dos blocos (resumos e
// questões só do bloco, 3.9) de todos os pacotes
import fs from 'node:fs';
import { createRequire } from 'node:module';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const raiz = new URL('../', import.meta.url);
const katex = createRequire(import.meta.url)('../app/vendor/katex/katex.min.js');
const lista = d => fs.existsSync(new URL(d, raiz)) ? fs.readdirSync(new URL(d, raiz)) : [];
const ler = p => fs.readFileSync(new URL(p, raiz), 'utf8');

// $$...$$ destacada e $...$ na linha
const formulas = texto => [...texto.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map(m => [m[1] ?? m[2], !!m[1]]);

let pacotes = 0;
for (const area of ['eesc', 'aeronautica', 'softwares', 'idiomas']) {
  for (const cod of lista(`conteudo/${area}/`)) {
    const base = `conteudo/${area}/${cod}/`;
    if (!fs.existsSync(new URL(base + 'pacote.json', raiz))) continue;
    pacotes++;
    const textos = lista(base + 'unidades/').filter(f => f.endsWith('.md')).map(f => [f, ler(base + 'unidades/' + f)]);
    for (const pasta of ['questoes/', 'blocos/'])
      for (const f of lista(base + pasta).filter(f => f.endsWith('.json')))
        for (const q of JSON.parse(ler(base + pasta + f)))
          textos.push([`${pasta}${f} ${q.id}`, [q.enunciado, q.resolucao, ...(q.alternativas ?? []), ...(q.criterios ?? [])].join('\n')]);
    for (const f of lista(base + 'blocos/').filter(f => f.endsWith('.md'))) textos.push([`blocos/${f}`, ler(base + 'blocos/' + f)]);
    let n = 0;
    const ruins = [];
    for (const [onde, texto] of textos) {
      // um $ sobrando deixa o resto do texto como fórmula; o número de $ fora de $$ tem de ser par
      if ((texto.replace(/\$\$/g, '').match(/\$/g) ?? []).length % 2) ruins.push(`${onde}: um $ sem par`);
      for (const [tex, destacada] of formulas(texto)) {
        n++;
        try { katex.renderToString(tex, { displayMode: destacada, strict: 'error', throwOnError: true }); }
        catch (e) { ruins.push(`${onde}: ${tex.slice(0, 50)} (${e.message.slice(0, 80)})`); }
      }
    }
    ok(!ruins.length, `${base}: as ${n} fórmulas compilam no KaTeX` + (ruins.length ? `\n   ${ruins.join('\n   ')}` : ''));
  }
}
ok(pacotes > 0, `${pacotes} pacote(s) conferido(s)`);
