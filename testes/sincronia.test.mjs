// confere a sincronização entre aparelhos (app/core/sincronia.js, 5.6, D17, D36) com um GitHub de mentira, na memória, e dois
// aparelhos simulados: a codificação do arquivo, o cliente da API de conteúdo, a mistura registro a registro e a convergência,
// inclusive quando os dois gravam ao mesmo tempo. Só dados sintéticos.
import { paraBase64, deBase64, github, sincronizar, REPO, ARQUIVO } from '../app/core/sincronia.js';
import { LOJAS, mesclar, montarBackup, lerBackup } from '../app/core/backup.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };
const lanca = async (f, trecho) => { try { await f(); return false; } catch (e) { return e.message.includes(trecho); } };

const texto = 'Letícia estudou Mecânica dos Fluidos: ação, coração e 💪';
ok(deBase64(paraBase64(texto)) === texto, 'o arquivo vai e volta em base64, com acentos e emoji (UTF-8)');
ok(deBase64(paraBase64(texto).replace(/(.{8})/g, '$1\n')) === texto, 'o base64 com quebras de linha, como o GitHub manda, também volta');
const grande = 'á'.repeat(100000);
ok(deBase64(paraBase64(grande)) === grande, 'um arquivo grande (200 kB em UTF-8) vai e volta, em pedaços');
ok(REPO.test('leticia-hora/app-estudos-dados') && !REPO.test('app-estudos-dados') && !REPO.test('a/b/c') && !REPO.test('https://github.com/a/b'), 'o repositório no formato dono/nome');

// o GitHub de mentira: o repositório "dona/dados", com um arquivo só, e o sha que muda a cada gravação
function gitHubFalso({ privado = true, push = true } = {}) {
  const g = { arquivo: null, sha: null, versao: 0, gravacoes: 0, urls: [], grande: false };
  const resp = (status, corpo) => ({ ok: status >= 200 && status < 300, status, json: async () => corpo, text: async () => corpo });
  g.fetch = async (url, op = {}) => {
    g.urls.push(url);
    if (op.headers?.Authorization !== 'Bearer tok') return resp(401, { message: 'Bad credentials' });
    if (url === 'https://api.github.com/repos/dona/dados') return resp(200, { private: privado, permissions: { push } });
    if (url !== `https://api.github.com/repos/dona/dados/contents/${ARQUIVO}`) return resp(404, { message: 'Not Found' });
    if (!op.method) {
      if (!g.arquivo) return resp(404, { message: 'Not Found' });
      if (op.headers.Accept === 'application/vnd.github.raw') return resp(200, g.arquivo);
      return resp(200, g.grande ? { sha: g.sha, encoding: 'none', content: '' } : { sha: g.sha, encoding: 'base64', content: paraBase64(g.arquivo).replace(/(.{60})/g, '$1\n') });
    }
    const corpo = JSON.parse(op.body);
    if ((corpo.sha ?? null) !== g.sha) return resp(409, { message: 'is at another sha' });
    g.arquivo = deBase64(corpo.content); g.sha = `sha${++g.versao}`; g.gravacoes++;
    return resp(g.versao === 1 ? 201 : 200, { content: { sha: g.sha } });
  };
  return g;
}

// um aparelho: as lojas na memória, com o exportar e o importar de dados.js (a mesma mesclagem do "Trazer dados")
function aparelho(inicial = {}) {
  const d = Object.fromEntries(LOJAS.map(l => [l, [...(inicial[l] ?? [])]]));
  return {
    d,
    exportar: async () => JSON.stringify(montarBackup(d)),
    importar: async chegando => {
      let entraram = 0;
      for (const l of LOJAS) for (const r of mesclar(d[l], chegando[l] ?? [])) {
        const i = d[l].findIndex(x => x.id === r.id);
        if (i >= 0) d[l][i] = r; else d[l].push(r);
        entraram++;
      }
      return { entraram };
    },
  };
}
const canonico = d => JSON.stringify(LOJAS.map(l => [...(d[l] ?? [])].sort((a, b) => a.id.localeCompare(b.id))));

// o cliente da API: conferir o repositório, ler e escrever o arquivo
const g0 = gitHubFalso(), cli0 = github({ repo: 'dona/dados', token: 'tok' }, g0.fetch);
ok(await cli0.ler() === null, 'sem o arquivo ainda: ler devolve null');
ok(await cli0.escrever('{"a":1}') && g0.sha === 'sha1' && await cli0.escrever('{"a":2}', 'sha0') === false && g0.arquivo === '{"a":1}', 'escrever cria o arquivo e é recusado (409) com um sha velho, sem estragar o que está lá');
const lido = await cli0.ler();
ok(lido.texto === '{"a":1}' && lido.sha === 'sha1', 'ler devolve o texto e o sha');
g0.grande = true;
ok((await cli0.ler()).texto === '{"a":1}', 'acima de 1 MB, o conteúdo vem à parte, cru');
ok(g0.urls.every(u => u.startsWith('https://api.github.com/repos/dona/dados')), 'só fala com a API do GitHub, no repositório de dados');
ok(await lanca(() => github({ repo: 'dona/dados', token: 'tok' }, gitHubFalso({ privado: false }).fetch).conferir(), 'é público'), 'um repositório público é recusado: os dados de estudo pedem um privado');
ok(await lanca(() => github({ repo: 'dona/dados', token: 'tok' }, gitHubFalso({ push: false }).fetch).conferir(), 'não tem permissão para gravar'), 'um token sem permissão de escrita é recusado');
ok(await lanca(() => github({ repo: 'dona/dados', token: 'outro' }, gitHubFalso().fetch).conferir(), 'O token não vale mais'), 'um token errado: a frase diz que o token não vale');
ok(await lanca(() => github({ repo: 'dona/outro', token: 'tok' }, gitHubFalso().fetch).conferir(), 'não existe, ou o token não tem acesso'), 'um repositório que não existe (ou sem acesso): a frase diz isso');
await github({ repo: 'dona/dados', token: 'tok' }, gitHubFalso().fetch).conferir();
ok(true, 'um repositório privado com permissão de escrita passa');

// dois aparelhos convergem
const g = gitHubFalso(), cli = github({ repo: 'dona/dados', token: 'tok' }, g.fetch);
const A = aparelho({ sessoes: [{ id: 's1', disciplina: 'SEM0403', updatedAt: 10 }] });
const B = aparelho({ sessoes: [{ id: 's2', disciplina: 'SEM0172', updatedAt: 20 }], tentativas: [{ id: 't1', questao: 'q01', acertou: true, updatedAt: 21 }] });
const r1 = await sincronizar(cli, A, lerBackup), r2 = await sincronizar(cli, B, lerBackup), r3 = await sincronizar(cli, A, lerBackup);
ok(r1.gravou && r1.entraram === 0, 'A, o primeiro: grava o arquivo');
ok(r2.gravou && r2.entraram === 1, 'B: recebe a sessão de A e grava as suas');
ok(!r3.gravou && r3.entraram === 2 && g.gravacoes === 2, 'A de novo: recebe as duas de B e não grava, porque não tem nada que lá não tenha');
ok(canonico(A.d) === canonico(B.d) && canonico(A.d) === canonico(lerBackup(g.arquivo).dados), 'os dois aparelhos e o arquivo ficam com os mesmos dados');
A.d.sessoes[0] = { ...A.d.sessoes[0], disciplina: 'SEM0241', updatedAt: 30 };
A.d.tentativas = [{ id: 't1', apagado: true, updatedAt: 31 }];
await sincronizar(cli, A, lerBackup); await sincronizar(cli, B, lerBackup);
ok(canonico(A.d) === canonico(B.d) && B.d.sessoes.find(s => s.id === 's1').disciplina === 'SEM0241' && B.d.tentativas[0].apagado, 'a edição e a exclusão (a lápide) de A chegam a B');

// os dois gravam ao mesmo tempo: B grava entre a leitura e a escrita de A; A lê de novo, mistura e grava
B.d.sessoes.push({ id: 's3', updatedAt: 40 });
A.d.sessoes.push({ id: 's4', updatedAt: 41 });
let primeira = true;
const cliA = { ler: () => cli.ler(), escrever: async (t, sha) => { if (primeira) { primeira = false; await sincronizar(cli, B, lerBackup); } return cli.escrever(t, sha); } };
const r4 = await sincronizar(cliA, A, lerBackup);
await sincronizar(cli, B, lerBackup);
const final = lerBackup(g.arquivo).dados.sessoes.map(s => s.id).sort().join();
ok(r4.gravou && final === 's1,s2,s3,s4' && canonico(A.d) === canonico(B.d), 'gravação cruzada: o GitHub recusa a de A, A mistura a de B e grava; no fim, os dois convergem com s3 e s4');
ok(!g.arquivo.includes('tok'), 'o token nunca vai no arquivo de dados');
