/* ativa.js — a sessão em andamento, guardada só neste aparelho (localStorage): sobrevive ao app fechar no meio */
const CHAVE = "app-estudos:ativa";
export function lerAtiva() { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch { return null; } }
export const gravarAtiva = a => localStorage.setItem(CHAVE, JSON.stringify(a));  // pode falhar: quem chama mostra o erro
export function limparAtiva() { try { localStorage.removeItem(CHAVE); } catch { /* sem armazenamento local */ } }
