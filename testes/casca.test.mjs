// confere a casca do app: as rotas e os arquivos que o index.html, o service worker e o manifest pedem
import fs from 'node:fs';
import { lerRota } from '../app/core/rotas.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const casos = [
  ['', 'hoje', []], ['#revisoes', 'revisoes', []], ['#estudar/SEM0169/questoes', 'estudar', ['SEM0169', 'questoes']],
  ['#estudar/Revis%C3%A3o', 'estudar', ['Revisão']], ['#nada', 'hoje', []], ['#constructor', 'hoje', []], ['#estudar/%E0%A4%A', 'hoje', []],
];
for (const [hash, nome, params] of casos) {
  const r = lerRota(hash);
  ok(r.nome === nome && JSON.stringify(r.params) === JSON.stringify(params), `rota "${hash}" → ${r.nome} ${JSON.stringify(r.params)}`);
}

const raiz = new URL('../', import.meta.url);
const ler = p => fs.readFileSync(new URL(p, raiz), 'utf8');
const existe = p => fs.existsSync(new URL(p, raiz));
const casca = JSON.parse(ler('sw.js').match(/const CASCA = (\[[^\]]*\])/)[1]);
const faltam = casca.filter(p => !existe(p));
ok(!faltam.length, `sw.js: os ${casca.length} arquivos da casca existem` + (faltam.length ? ` (faltam: ${faltam.join(', ')})` : ''));
// tudo o que o index.html carrega, direto ou por import de outro módulo, precisa abrir offline: existe e está na casca
const refs = new Set([...ler('index.html').matchAll(/(?:href|src)="([^"#:]+)"|from "\.\/([^"]+)"/g)].map(m => m[1] ?? m[2]));
for (const p of refs) {  // o Set também percorre o que entra durante o laço
  if (!p.endsWith('.js') || !existe(p)) continue;
  for (const m of ler(p).matchAll(/from "(\.{1,2}\/[^"]+)"/g)) refs.add(new URL(m[1], 'http://r/' + p).pathname.slice(1));
}
const fora = [...refs].filter(p => !existe(p) || !casca.includes(p));
ok(!fora.length, `index.html: os ${refs.size} arquivos que ele carrega existem e estão na casca` + (fora.length ? ` (fora: ${fora.join(', ')})` : ''));
const icones = JSON.parse(ler('manifest.webmanifest')).icons.map(i => i.src).filter(p => !existe(p) || !casca.includes(p));
ok(!icones.length, 'manifest: os ícones existem e estão na casca' + (icones.length ? ` (fora: ${icones.join(', ')})` : ''));
