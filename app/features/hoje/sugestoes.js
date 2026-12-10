/* sugestoes.js — o que a tela Hoje sugere: de onde continuar, o que estudar hoje e quando lembrar do backup (D17).
   Lógica pura, sem DOM, testada no Node. */
import { diaKey, somaDias, difDias } from "../../core/util.js";
import { porDisciplina } from "../../core/calc.js";

export const ultimaSessao = sessoes => sessoes.reduce((u, s) => !u || s.inicio > u.inicio ? s : u, null);

// a unidade lida mais recente, quando é mais nova que a última sessão: aí o card continua pela leitura (3.2)
export function ultimaLeitura(leituras, sessao) {
  const l = leituras.reduce((u, x) => !u || x.lidaEm > u.lidaEm ? x : u, null);
  return l && (!sessao || l.lidaEm > sessao.inicio) ? l : null;
}

// até 4 matriculadas, das menos estudadas nos últimos 7 dias para as mais estudadas; empate pelo nome
export function paraHoje(lista, sessoes, hoje = diaKey()) {
  const seg = new Map(porDisciplina(sessoes, somaDias(hoje, -6)).map(x => [x.codigo, x.seg]));
  return lista.filter(d => d.matriculada).map(d => ({ ...d, seteDiasSeg: seg.get(d.codigo) || 0 }))
    .sort((a, b) => a.seteDiasSeg - b.seteDiasSeg || a.nome.localeCompare(b.nome, "pt-BR")).slice(0, 4);
}

// lembrete semanal de backup: null quando não precisa; "nunca" sem nenhuma cópia; senão, os dias desde a última (7 ou mais)
export function lembreteBackup(ultimo, temDados, hoje = diaKey()) {
  if (!temDados) return null;
  if (!ultimo) return "nunca";
  const n = difDias(diaKey(ultimo), hoje);
  return n >= 7 ? n : null;
}
