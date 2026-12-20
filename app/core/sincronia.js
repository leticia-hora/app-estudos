/* sincronia.js — a sincronização automática entre aparelhos (5.6, D17, D36): o arquivo de "Levar meus dados" mora num
   repositório privado só de dados, no GitHub da Letícia. Cada aparelho lê o arquivo de lá, mistura com os seus dados (registro a
   registro, vale o mais novo, como no "Trazer dados") e grava a mistura de volta só quando tem algo que lá não tem. O token fica
   só neste aparelho (localStorage), com acesso só ao repositório de dados: nunca vai para o repositório do app nem para "Levar
   meus dados". Sem DOM no topo do módulo, para os testes importarem no Node. */
import { LOJAS, mesclar, lerBackup } from "./backup.js";
import { exportar, importar } from "./dados.js";

const CHAVE = "app-estudos:sincronia";  // { repo: "dono/nome", token, ultima, erro }
export const ARQUIVO = "app-estudos.json";
export const REPO = /^[A-Za-z0-9-]{1,39}\/[A-Za-z0-9._-]{1,100}$/;

export const lerConfig = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || null; } catch { return null; } };
export const gravarConfig = c => { try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch { /* sem armazenamento local */ } };
export const esquecer = () => { try { localStorage.removeItem(CHAVE); } catch { /* sem armazenamento local */ } };

// base64 ⇄ texto em UTF-8, em pedaços: o btoa só aceita latin-1, e um arquivo grande estoura o limite de argumentos
export const paraBase64 = texto => {
  const b = new TextEncoder().encode(texto);
  let s = "";
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
};
export const deBase64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));

const MOTIVOS = { 401: "O token não vale mais, ou foi colado errado.", 403: "O token não tem permissão para gravar nesse repositório.", 404: "O repositório não existe, ou o token não tem acesso a ele." };
const erro = status => Object.assign(new Error(MOTIVOS[status] ?? `O GitHub respondeu ${status}. Tente de novo mais tarde.`), { status });

// a API de conteúdo do GitHub para o arquivo de dados. `conferir` exige um repositório privado; `ler` devolve { texto, sha } ou
// null, se o arquivo ainda não existe; `escrever` grava com o sha lido e devolve false se outro aparelho gravou no meio
export function github({ repo, token }, rede = fetch) {
  // sem internet, o navegador só diz "Failed to fetch" ou "Load failed": a frase vai em português
  const buscar = (...a) => rede(...a).catch(() => { throw new Error("Sem internet agora: a sincronização fica para quando ela voltar."); });
  const base = `https://api.github.com/repos/${repo}`, url = `${base}/contents/${ARQUIVO}`;
  const cab = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  return {
    async conferir() {
      const r = await buscar(base, { headers: cab, cache: "no-store" });
      if (!r.ok) throw erro(r.status);
      const j = await r.json();
      if (!j.private) throw new Error("Esse repositório é público: os dados de estudo precisam de um repositório privado.");
      if (j.permissions && !j.permissions.push) throw erro(403);
    },
    async ler() {
      const r = await buscar(url, { headers: cab, cache: "no-store" });
      if (r.status === 404) return null;
      if (!r.ok) throw erro(r.status);
      const j = await r.json();
      if (j.encoding === "base64" && j.content) return { texto: deBase64(j.content), sha: j.sha };
      // acima de 1 MB, o GitHub não manda o conteúdo junto: ele vem à parte, cru
      const cru = await buscar(url, { headers: { ...cab, Accept: "application/vnd.github.raw" }, cache: "no-store" });
      if (!cru.ok) throw erro(cru.status);
      return { texto: await cru.text(), sha: j.sha };
    },
    async escrever(texto, sha) {
      const r = await buscar(url, { method: "PUT", headers: { ...cab, "Content-Type": "application/json" }, body: JSON.stringify({ message: "dados: sincronização do App de Estudos", content: paraBase64(texto), ...(sha && { sha }) }) });
      if (r.status === 409 || r.status === 422) return false;
      if (!r.ok) throw erro(r.status);
      return true;
    },
  };
}

// uma rodada: lê o arquivo de lá, mistura aqui e, se aqui houver algum registro mais novo que lá, grava a mistura lá. Se outro
// aparelho gravou no meio, lê de novo e repete (até 3 vezes). `local` traz o exportar e o importar de dados.js; devolve
// quantos registros chegaram e se gravou
export async function sincronizar(remoto, local, lerBackup) {
  for (let vez = 0; vez < 3; vez++) {
    const lido = await remoto.ler(), dela = lido ? lerBackup(lido.texto).dados : null;
    const { entraram } = dela ? await local.importar(dela) : { entraram: 0 };
    const texto = await local.exportar(), aqui = JSON.parse(texto).dados;
    if (dela && !LOJAS.some(l => mesclar(dela[l] ?? [], aqui[l] ?? []).length)) return { entraram, gravou: false };
    if (await remoto.escrever(texto, lido?.sha)) return { entraram, gravou: true };
  }
  throw new Error("Outro aparelho gravou ao mesmo tempo várias vezes. Tente de novo daqui a pouco.");
}

// a rodada com o repositório deste aparelho: guarda a hora (ou o erro) na configuração. Sem configuração, sem internet ou com
// outra rodada há menos de 30 s (a não ser que a pessoa peça), não faz nada e devolve null; com uma em curso, espera por ela
let emCurso = null, ultimaVez = 0;
export function rodar({ agora = false } = {}) {
  if (emCurso) return emCurso;
  const cfg = lerConfig();
  if (!cfg || (!agora && (!navigator.onLine || Date.now() - ultimaVez < 30e3))) return Promise.resolve(null);
  ultimaVez = Date.now();
  const anotar = extra => { const atual = lerConfig(); if (atual?.repo === cfg.repo) gravarConfig({ ...atual, ...extra }); };  // desconectado no meio: não recria
  emCurso = sincronizar(github(cfg), { exportar, importar }, lerBackup)
    .then(r => { anotar({ ultima: Date.now(), erro: null }); return r; }, e => { anotar({ erro: e.message }); throw e; })
    .finally(() => { emCurso = null; });
  return emCurso;
}

// a sincronização automática: ao abrir o app, ao voltar a internet e quando o app vai para o fundo; avisa quando chegam dados
export function iniciarSincronia(aoChegar) {
  const vez = () => rodar().then(r => { if (r?.entraram) aoChegar(r); }, () => {});
  vez();
  addEventListener("online", vez);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") vez(); });
}
