// confere o Teste-se (app/features/questoes/teste.js): ler o número, corrigir e montar a tentativa.
// Questões sintéticas e as questões reais do repositório (que só são lidas, nunca escritas).
import fs from 'node:fs';
import { lerNumero, corrigir, respostaCerta, tentativa, verificada, CONFIANCA } from '../app/features/questoes/teste.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

// o número como se digita no Brasil, e também com ponto
ok(lerNumero('100,6') === 100.6 && lerNumero(' 100.6 ') === 100.6 && lerNumero('1.234,5') === 1234.5 && lerNumero('1 234,5') === 1234.5, 'lerNumero: vírgula, ponto, milhar com ponto ou espaço');
ok(lerNumero('-2,5e3') === -2500 && lerNumero(',5') === 0.5 && lerNumero('7') === 7, 'lerNumero: sinal, expoente, sem o zero e inteiro');
ok(['', 'abc', '1,2,3', '10 kPa', '1e', '.'].every(s => Number.isNaN(lerNumero(s))), 'lerNumero: texto que não é número dá NaN');

// corrigir: o índice na escolha; a tolerância relativa no número, com o limite incluído
const esc = { id: 'q01', nivel: 'N1', tipo: 'escolha', alternativas: ['a', 'b', 'c'], resposta: 2 };
const num = { id: 'q02', nivel: 'N2', tipo: 'numero', resposta: { valor: 100, unidade: 'kPa', tolerancia: 0.02 } };
const neg = { ...num, resposta: { valor: -50, unidade: 'kPa', tolerancia: 0.1 } };
ok(corrigir(esc, 2) && !corrigir(esc, 0) && !corrigir(esc, NaN), 'corrigir: escolha pelo índice');
ok(corrigir(num, 102) && corrigir(num, 98) && !corrigir(num, 102.01) && !corrigir(num, 97.9), 'corrigir: número dentro e fora da tolerância de 2%');
ok(corrigir(neg, -54) && !corrigir(neg, 54), 'corrigir: valor negativo, a tolerância vale para o módulo');
ok(respostaCerta(esc) === 'c' && respostaCerta({ ...num, resposta: { ...num.resposta, valor: 100.55 } }) === '100,55 kPa', 'respostaCerta: a alternativa ou o valor com vírgula e unidade');
const disc = { id: 'q03', nivel: 'N4', tipo: 'discursiva', criterios: ['hipóteses', 'equação', 'resultado'] };
ok(corrigir(disc, [2, 0, 1]) && !corrigir(disc, [0, 1]) && !corrigir(disc, []) && !corrigir(disc, [0, 0, 1]) && !corrigir(disc, [0, 1, 7]), 'corrigir: discursiva completa só com todos os critérios, sem contar repetido ou inexistente');
ok(verificada(num) && verificada(disc) && !verificada(esc), 'verificada: o selo vai nas numéricas e nas discursivas, com as contas no SymPy');
ok(CONFIANCA.join(', ') === 'Chutei, Em dúvida, Sabia', 'CONFIANCA: as três do docs/DESIGN.md §5');

// a tentativa: o registro da loja "tentativas"
const t = tentativa({ pacote: 'XYZ0001', unidade: '01-um', q: num, resposta: 101, confianca: 3, inicio: 1000, fim: 46000 });
ok(t.id === 'XYZ0001:q02:' + (46000).toString(36) && t.acertou && t.tempoMs === 45000 && t.em === 46000 && t.nivel === 'N2' && t.questao === 'q02' && t.confianca === 3, 'tentativa: id, acerto, tempo e nível');
ok(/^[A-Za-z0-9_.~:@+-]{1,60}$/.test(tentativa({ pacote: 'ABC1234', unidade: 'u', q: { ...esc, id: 'q99' }, resposta: 0, confianca: 1, inicio: 5, fim: Date.now() }).id), 'tentativa: o id passa no padrão do backup');
ok(tentativa({ pacote: 'X', unidade: 'u', q: esc, resposta: 0, confianca: 1, inicio: 9, fim: 5 }).tempoMs === 0, 'tentativa: tempo nunca negativo');

// as questões reais: a própria resposta corrige como certa, digitada com vírgula; e os dois tipos e os quatro níveis aparecem
const raiz = new URL('../conteudo/', import.meta.url);
for (const area of fs.readdirSync(raiz).filter(a => fs.statSync(new URL(a, raiz)).isDirectory())) {
  for (const cod of fs.readdirSync(new URL(area + '/', raiz))) {
    const pasta = new URL(`${area}/${cod}/questoes/`, raiz);
    if (!fs.existsSync(pasta)) continue;
    const qs = fs.readdirSync(pasta).flatMap(f => JSON.parse(fs.readFileSync(new URL(f, pasta), 'utf8')));
    const ruins = qs.filter(q => !corrigir(q, q.tipo === 'escolha' ? q.resposta : q.tipo === 'discursiva' ? q.criterios.map((c, i) => i) : lerNumero(String(q.resposta.valor).replace('.', ',')))).map(q => q.id);
    ok(!ruins.length, `${area}/${cod}: as ${qs.length} questões aceitam a própria resposta` + (ruins.length ? ` (${ruins.join(', ')})` : ''));
  }
}
const sem = new URL('eesc/SEM0403/questoes/', raiz);
const qs = fs.readdirSync(sem).flatMap(f => JSON.parse(fs.readFileSync(new URL(f, sem), 'utf8')));
ok(new Set(qs.map(q => q.tipo)).size >= 2 && new Set(qs.map(q => q.nivel)).size === 4, 'SEM0403: escolha e número, e os quatro níveis');
