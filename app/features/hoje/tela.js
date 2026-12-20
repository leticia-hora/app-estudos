/* tela.js — Hoje, versão 1: de onde continuar, as revisões de hoje (3.4), a linha da árvore quando ela cresceu (3.8), a
   semana, o que estudar hoje e o lembrete semanal de backup (D17).
   "Continue de onde parou" parte da próxima unidade a ler (3.2) ou, se a última sessão é mais recente, da sessão. */
import { H, dur, diaKey, diaLongo, quandoFoi, esperar } from "../../core/util.js";
import { listar } from "../../core/dados.js";
import { segmentos } from "../../ui/componentes.js";
import { carregarPacote, lidasDe } from "../leitor/tela.js";
import { proxima } from "../leitor/pacote.js";
import { total, metaDoDia, emPausa } from "../../core/calc.js";
import { dadosDoEstudo } from "../cronometro/tela.js";
import { lerAtiva } from "../cronometro/ativa.js";
import { cartaoSemana } from "../constancia/tela.js";
import { lerUltimo } from "../dados/tela.js";
import { ultimaSessao, ultimaLeitura, paraHoje, lembreteBackup } from "./sugestoes.js";
import { linhaRevisoes } from "../revisoes/tela.js";
import { linhaArvore, medidasDe } from "../arvore/tela.js";
import { cartaoJanela } from "../janela/tela.js";

const area = (x, cod) => x.trilhas.find(t => t.codigo === cod)?.area || "eesc";
const nome = (x, cod) => x.nomes.get(cod) || cod;

// a próxima unidade do pacote da leitura mais recente, se ela for mais nova que a última sessão e ainda faltar unidade
async function proximaLeitura(leituras, u) {
  const l = ultimaLeitura(leituras, u);
  const pacote = l && await carregarPacote(l.pacote).catch(() => null);
  const p = pacote && proxima(pacote, lidasDe(leituras, l.pacote));
  return p && { pacote, u: p };
}

// o card principal: a sessão aberta, a próxima unidade, a última sessão ou, sem nada ainda, só o botão de começar
function continuar(x, a, u, p) {
  if (a) return H`<section class="continuar" data-area="${area(x, a.disciplina)}" aria-label="Sessão aberta"><span class="pilula-area">${nome(x, a.disciplina)}</span><h2 class="continuar-titulo">${a.fim ? "Sessão encerrada, falta salvar" : emPausa(a) ? "Sessão pausada" : "Sessão em andamento"}</h2><p class="continuar-meta">${a.conteudo}</p><a class="botao" href="#cronometro">Abrir o cronômetro</a></section>`;
  if (p) return H`<section class="continuar" data-area="${p.pacote.area}" aria-label="Continue de onde parou"><span class="pilula-area">${p.pacote.titulo}</span><h2 class="continuar-titulo">${p.u.titulo}</h2>${segmentos(p.u.n, p.u.k - 1)}<p class="continuar-meta">Unidade ${p.u.k} de ${p.u.n} · cerca de ${p.u.minutos} min</p><a class="botao" href="#unidade/${p.pacote.id}/${p.u.id}">Continuar</a></section>`;
  if (!u) return H`<a class="botao" href="#cronometro">Começar a estudar</a>`;
  return H`<section class="continuar" data-area="${area(x, u.disciplina)}" aria-label="Continue de onde parou"><span class="pilula-area">${nome(x, u.disciplina)}</span><h2 class="continuar-titulo">${u.conteudo || "Continue de onde parou"}</h2><p class="continuar-meta">Última sessão: ${quandoFoi(u.dia || diaKey(u.inicio))}, ${dur(u.duracaoSeg)}</p><a class="botao" href="#cronometro/${encodeURIComponent(u.disciplina)}/${encodeURIComponent(u.conteudo || "")}">Continuar</a></section>`;
}

export async function montarHoje(tela) {
  const hoje = diaKey(), titulo = H`<h1>${diaLongo(hoje)}</h1>`;
  const x = await esperar(tela, titulo, dadosDoEstudo().then(async x => ({ ...x, p: await proximaLeitura(await listar("leitura"), ultimaSessao(x.sessoes)), tentativas: await listar("tentativas") })));
  if (!x) return;
  const sugestoes = paraHoje(x.lista, x.sessoes, hoje);
  const lembrete = lembreteBackup(lerUltimo(), x.sessoes.length > 0 || x.lista.some(d => d.matriculada), hoje);
  tela.innerHTML = H`
    ${titulo}
    ${cartaoJanela()}
    <p class="nota">Hoje: ${dur(total(x.sessoes, hoje, hoje))} de estudo; a meta é ${metaDoDia(x.metas, hoje)} min.</p>
    ${continuar(x, lerAtiva(), ultimaSessao(x.sessoes), x.p)}
    ${linhaRevisoes(x.tentativas, hoje)}
    ${linhaArvore(medidasDe(x, x.tentativas, hoje))}
    <h2>Semana</h2>
    ${cartaoSemana(x, hoje)}
    <h2>Para hoje</h2>
    ${sugestoes.length
      ? H`<div class="blocos">${sugestoes.map(d => H`<a class="bloco" data-area="eesc" href="#cronometro/${d.codigo}"><span class="bloco-area">EESC</span><span class="bloco-titulo">${d.nome}</span><span class="bloco-tempo">${d.seteDiasSeg ? dur(d.seteDiasSeg) : "nada"} em 7 dias</span></a>`)}</div>`
      : H`<p>Marque no catálogo as disciplinas deste semestre. Elas aparecem aqui, das menos estudadas para as mais estudadas.</p><a class="botao-2" href="#catalogo">Catálogo da EESC</a>`}
    ${lembrete && H`<a class="linha" href="#dados"><span class="linha-texto"><span class="linha-titulo">${lembrete === "nunca" ? "Leve uma cópia dos seus dados" : `Faz ${lembrete} dias desde a última cópia dos seus dados`}</span><span class="linha-sub">Guarde a cópia fora do aparelho, para nada se perder.</span></span></a>`}`.s;
}
