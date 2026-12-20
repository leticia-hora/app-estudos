/* dados.js — os dados de estudo no IndexedDB deste aparelho (D15, D17). Nunca vão para o repositório.
   Banco "app-estudos", versão 9 (a 2 trouxe a loja "leitura", na 3.2; a 3, "tentativas", na 3.3; a 4, "cantinho", com o
   Cantinho do Vitor, D45; a 5, "checklist", com o "Sei fazer?" dos resumos dos blocos, na 3.9; a 6, "notas", na 4.1; a 7,
   "projetos", na 5.2; a 8, "marcos", na 5.3; a 9, "nivelamentos" e "vocabulario", na 5.4): as lojas de backup.js, todas com keyPath "id". */
import { LOJAS, montarBackup, mesclar } from "./backup.js";

const pedido = r => new Promise((ok, falha) => { r.onsuccess = () => ok(r.result); r.onerror = () => falha(r.error); });
const concluir = tx => new Promise((ok, falha) => { tx.oncomplete = () => ok(); tx.onerror = tx.onabort = () => falha(tx.error); });

let banco = null;
export function abrir() {
  return banco ??= new Promise((ok, falha) => {
    const p = indexedDB.open("app-estudos", 9);
    p.onupgradeneeded = () => { for (const loja of LOJAS) if (!p.result.objectStoreNames.contains(loja)) p.result.createObjectStore(loja, { keyPath: "id" }); };
    p.onsuccess = () => {
      navigator.storage?.persist?.().catch(() => {});  // pede para o navegador (o iPhone, sobretudo) não apagar os dados sozinho
      ok(p.result);
    };
    p.onerror = () => { banco = null; falha(p.error); };
  });
}

const todos = async loja => pedido((await abrir()).transaction(loja).objectStore(loja).getAll());
export const listar = async loja => (await todos(loja)).filter(r => !r.apagado);
export async function ler(loja, id) {
  const r = await pedido((await abrir()).transaction(loja).objectStore(loja).get(id));
  return r && !r.apagado ? r : undefined;
}

// ponytail: updatedAt é o relógio do aparelho; relógios muito errados entre aparelhos podem fazer o mais antigo vencer
export async function gravar(loja, rec) {
  const tx = (await abrir()).transaction(loja, "readwrite");
  tx.objectStore(loja).put({ ...rec, updatedAt: Date.now() });
  return concluir(tx);
}
export const apagar = (loja, id) => gravar(loja, { id, apagado: true });

// o arquivo leva as lápides, para a exclusão chegar ao outro aparelho
export async function exportar() {
  const dados = {};
  for (const loja of LOJAS) dados[loja] = await todos(loja);
  return JSON.stringify(montarBackup(dados));
}

// mescla registro a registro numa transação só: ou entra tudo, ou nada
export async function importar(dados) {
  const tx = (await abrir()).transaction(LOJAS, "readwrite"), fim = concluir(tx);
  let entraram = 0, ficaram = 0;
  for (const loja of LOJAS) {
    const store = tx.objectStore(loja), chegando = dados[loja] ?? [];
    const novos = mesclar(await pedido(store.getAll()), chegando);
    for (const r of novos) store.put(r);
    entraram += novos.length;
    ficaram += chegando.length - novos.length;
  }
  await fim;
  return { entraram, ficaram };
}
