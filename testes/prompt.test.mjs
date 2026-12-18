// confere o "Copiar prompt" (app/features/questoes/prompt.js): o texto para colar no Claude. Só dados sintéticos.
import { montarPrompt, PEDIDOS } from '../app/features/questoes/prompt.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const esc = { id: 'q01', nivel: 'N1', tipo: 'escolha', enunciado: 'A pressão num fluido parado depende de quê?', alternativas: ['Da forma do tanque', 'Da profundidade', 'Da área do fundo'], resposta: 1, resolucao: 'Só da profundidade: $p = \\rho g h$.' };
const num = { id: 'q02', nivel: 'N2', tipo: 'numero', enunciado: 'Qual é a pressão a 2 m de água?', resposta: { valor: 19.62, unidade: 'kPa', tolerancia: 0.02 }, resolucao: '$p = 1000 \\cdot 9{,}81 \\cdot 2$.' };
const dis = { id: 'q03', nivel: 'N4', tipo: 'discursiva', enunciado: 'Ache a força na comporta.', criterios: ['Escreve a pressão no centroide', 'Integra a pressão na área', 'Acha o centro de pressão'], resolucao: 'Modelo: $F = \\rho g h_c A$.' };
const base = { disciplina: 'XYZ0001 · Fluidos de teste', unidade: 'Estática' };
const p = (q, extra) => montarPrompt({ ...base, q, pedido: 'explicar', ...extra });

// antes de conferir: a questão sem a resposta certa e sem a resolução
const antes = p(esc);
ok(antes.includes('XYZ0001 · Fluidos de teste') && antes.includes('unidade "Estática"') && antes.includes('N1 (conceito)'), 'cabeçalho: disciplina, unidade e nível');
ok(antes.includes('a) Da forma do tanque\nb) Da profundidade\nc) Da área do fundo'), 'escolha: as alternativas com letras');
ok(antes.includes('Ainda não respondi.') && !antes.includes('Resposta certa') && !antes.includes('Resolução') && antes.includes('não me dê a resposta final'), 'antes de conferir: sem resposta certa nem resolução, e pede para não entregar');

// depois de conferir
const depois = p(esc, { resposta: 0, conferida: true });
ok(depois.includes('Minha resposta: a) Da forma do tanque') && depois.includes('Resposta certa: Da profundidade') && depois.includes('Resolução do app:\nSó da profundidade'), 'depois: a minha, a certa e a resolução');
ok(!depois.includes('não me dê a resposta final'), 'depois: sem o aviso de não entregar');
const n = p(num, { resposta: 18.5, conferida: true });
ok(n.includes('em kPa') && n.includes('Minha resposta: 18,5 kPa') && n.includes('Resposta certa: 19,62 kPa'), 'número: com vírgula e a unidade');
ok(p(num).includes('Ainda não respondi.') && p(num, { resposta: NaN }).includes('Ainda não respondi.'), 'número: sem resposta ou NaN é "ainda não respondi"');

// discursiva: os critérios cumpridos e os que faltaram, a resolução-modelo e nenhuma "resposta certa"
const d = p(dis, { resposta: [0, 2], conferida: true });
ok(d.includes('cumpri 2 de 3 critérios') && d.includes('Faltou:\n- Integra a pressão na área') && d.includes('Resolução-modelo do app') && !d.includes('Resposta certa'), 'discursiva: critérios, o que faltou e o modelo');
ok(!p(dis, { resposta: [0, 1, 2], conferida: true }).includes('Faltou'), 'discursiva completa: sem "Faltou"');

// os três pedidos
const textos = Object.keys(PEDIDOS).map(pedido => montarPrompt({ ...base, q: esc, pedido }));
ok(textos.length === 3 && new Set(textos).size === 3 && textos.every(t => t.includes('Pedido: ')), 'os três pedidos dão textos diferentes');
ok(textos[1].includes('3 questões parecidas') && textos[2].includes('Meu raciocínio: (escreva aqui)'), 'parecidas e raciocínio');
ok(textos.every(t => t.endsWith('Responda em português do Brasil.') && t.includes('LaTeX')), 'fecha pedindo português e avisando do LaTeX');
