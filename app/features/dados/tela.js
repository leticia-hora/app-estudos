/* tela.js — "Seus dados": levar uma cópia (backup), trazer dados de outro aparelho ou da v0.5 (D17) e a sincronização
   automática por um repositório privado só de dados (5.6, D36) */
import { H, plural, diaKey, dataCurta, quandoFoi, hora } from "../../core/util.js";
import { listar, exportar, importar } from "../../core/dados.js";
import { lerBackup } from "../../core/backup.js";
import { lerConfig, gravarConfig, esquecer, github, rodar, REPO } from "../../core/sincronia.js";

// data do último backup: só uma lembrança deste aparelho, por isso no localStorage; a tela Hoje lembra toda semana (D17)
const ULTIMO = "app-estudos:ultimoBackup";
export const lerUltimo = () => { try { return Number(localStorage.getItem(ULTIMO)) || 0; } catch { return 0; } };

// o passo a passo para criar o repositório de dados e o token, uma vez só
const COMO = H`<details class="caixa como"><summary>Como configurar (uma vez só)</summary><ol>
  <li>No GitHub, crie um repositório novo, <strong>privado</strong> e vazio, como <code>app-estudos-dados</code>.</li>
  <li>Em <strong>Settings → Developer settings → Personal access tokens → Fine-grained tokens</strong>, toque em <strong>Generate new token</strong>.</li>
  <li>Dê um nome (como "App de Estudos, iPhone") e uma validade. Em <strong>Repository access</strong>, escolha <strong>Only select repositories</strong> e marque só o repositório de dados.</li>
  <li>Em <strong>Repository permissions</strong>, dê <strong>Contents: Read and write</strong>; o resto fica sem acesso.</li>
  <li>Gere o token, copie e cole abaixo, com o repositório no formato <code>seu-usuario/app-estudos-dados</code>.</li>
  <li>No outro aparelho, faça o mesmo com outro token. Se um token vazar, apague-o no GitHub e gere outro.</li>
</ol></details>`;
const situacao = c => c.erro ? `A última tentativa não deu certo: ${c.erro}` : c.ultima ? `Última sincronização: ${quandoFoi(diaKey(c.ultima))}, às ${hora(c.ultima)}.` : "Ainda não sincronizou.";
const resultado = r => r.entraram
  ? `Pronto: ${plural(r.entraram, "registro chegou", "registros chegaram")} do outro aparelho${r.gravou ? ", e os daqui foram para lá" : ""}.`
  : r.gravou ? "Pronto: os dados daqui foram para o repositório." : "Pronto: está tudo igual nos dois lados.";

// a sincronização automática (5.6): sem conexão, o passo a passo e o formulário; conectado, a situação e os botões. Desenha
// só a própria caixa, para não perder um arquivo escolhido no "Trazer dados"
function sincronia(caixa, contar) {
  const c = lerConfig();
  caixa.innerHTML = H`<h2>Sincronização automática</h2>${c
    ? H`<p>Este aparelho está conectado ao repositório <strong>${c.repo}</strong>. Os dados passam sozinhos ao abrir o app e quando ele vai para o fundo.</p>
      <p class="nota" data-situacao>${situacao(c)}</p>
      <div class="acoes"><button type="button" class="botao-2" data-agora>Sincronizar agora</button><button type="button" class="botao-2" data-sair>Desconectar este aparelho</button></div>`
    : H`<p>Os dados passam sozinhos entre o iPhone e o computador por um repositório privado só de dados, no seu GitHub. O token fica só neste aparelho e não vai em "Levar meus dados".</p>
      ${COMO}
      <form data-conectar novalidate>
        <label class="campo">Repositório de dados<input name="repo" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="seu-usuario/app-estudos-dados"></label>
        <label class="campo">Token<input name="token" type="password" autocomplete="off" spellcheck="false"></label>
        <button class="botao-2">Conectar este aparelho</button>
      </form>`}
    <p class="nota" role="status" data-sinc-status></p>`.s;
  const avisa = t => { caixa.querySelector("[data-sinc-status]").textContent = t; };
  const depois = t => { sincronia(caixa, contar); avisa(t); contar(); };
  const form = caixa.querySelector("[data-conectar]"), agora = caixa.querySelector("[data-agora]"), sair = caixa.querySelector("[data-sair]");
  if (form) form.onsubmit = async e => {
    e.preventDefault();
    const d = new FormData(form), token = String(d.get("token") ?? "").trim();
    const repo = String(d.get("repo") ?? "").trim().replace(/^https:\/\/github\.com\//, "").replace(/(\.git|\/)$/, "");  // aceita o endereço colado
    if (!REPO.test(repo)) return avisa("Escreva o repositório no formato seu-usuario/nome.");
    if (!token) return avisa("Cole o token que você gerou no GitHub.");
    avisa("Conferindo o repositório…");
    try { await github({ repo, token }).conferir(); } catch (e2) { return avisa(e2.message); }
    gravarConfig({ repo, token });
    avisa("Conectado. Sincronizando…");
    try { depois(resultado(await rodar({ agora: true }))); } catch { depois("Conectado, mas a primeira sincronização não deu certo; veja o motivo acima."); }
  };
  if (agora) agora.onclick = async () => {
    agora.disabled = true;
    avisa("Sincronizando…");
    try { depois(resultado(await rodar({ agora: true }))); } catch { depois(""); }
  };
  if (sair) sair.onclick = () => { esquecer(); depois("Este aparelho foi desconectado. O token continua valendo no GitHub: apague-o lá se não for mais usar."); };
}

export function montar(tela) {
  tela.innerHTML = H`
    <h1>Seus dados</h1>
    <p>O que você estuda fica guardado só neste aparelho. Leve uma cópia de vez em quando e guarde fora dele; para usar em outro aparelho, traga a cópia lá. Na mistura, vale sempre o registro mais novo.</p>
    <p class="nota" data-conta></p>
    <button type="button" class="botao" data-levar>Levar meus dados</button>
    <p class="nota" data-ultimo></p>
    <h2>Trazer dados</h2>
    <p>Um arquivo do App de Estudos: deste app ou da versão antiga (v0.5).</p>
    <input type="file" id="d-arquivo" accept="application/json,.json" class="oculto">
    <label for="d-arquivo" class="botao-2">Escolher arquivo</label>
    <div class="caixa" data-previa hidden>
      <p data-resumo></p>
      <button type="button" class="botao-2" data-trazer>Trazer estes dados</button>
    </div>
    <p class="nota" role="status" data-status></p>
    <div class="sincronia" data-sincronia></div>`.s;
  // os elementos ficam guardados: se a tela mudar no meio de uma espera, a escrita cai em nós soltos, sem erro
  const [conta, levar, ultimo, arquivo, previa, resumo, trazer, status] =
    ["[data-conta]", "[data-levar]", "[data-ultimo]", "#d-arquivo", "[data-previa]", "[data-resumo]", "[data-trazer]", "[data-status]"].map(s => tela.querySelector(s));
  const avisa = t => { status.textContent = t; };
  let lido = null;

  async function contar() {
    const [ss, ds] = await Promise.all([listar("sessoes"), listar("disciplinas")]);
    conta.textContent = `Guardado aqui: ${plural(ds.length, "disciplina", "disciplinas")} e ${plural(ss.length, "sessão", "sessões")}.`;
    const u = lerUltimo();
    ultimo.textContent = u ? `Último backup: ${quandoFoi(diaKey(u))}.` : "Você ainda não levou uma cópia deste aparelho.";
  }

  levar.onclick = async () => {
    try {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([await exportar()], { type: "application/json" }));
      a.download = `app-estudos-backup-${diaKey()}.json`;  // "backup" no nome: o .gitignore barra *backup*.json, e a cópia nunca sobe para o repositório
      a.click();
      try { localStorage.setItem(ULTIMO, String(Date.now())); } catch { /* sem armazenamento local */ }
      avisa(`Cópia pronta: ${a.download}. Guarde o arquivo fora deste aparelho.`);
      contar();
    } catch (e) { avisa(`Não consegui fazer a cópia (${e?.message || "erro"}).`); }
  };

  arquivo.onchange = async () => {
    const f = arquivo.files?.[0];
    arquivo.value = "";
    previa.hidden = true; lido = null;
    if (!f) return;
    try { lido = lerBackup(await f.text()); } catch (e) { avisa(e.message); return; }
    const z = lido.resumo, data = Date.parse(z.exportadoEm);
    resumo.textContent = `${z.formato === 1 ? "Backup da versão antiga (v0.5)" : "Backup do App de Estudos"}${data ? ` de ${dataCurta(diaKey(data))}` : ""}: `
      + `${plural(z.disciplinas, "disciplina", "disciplinas")} e ${plural(z.sessoes, "sessão", "sessões")}${z.config ? ", e as metas" : ""}. `
      + "O que já estiver mais novo neste aparelho continua como está.";
    previa.hidden = false;
    avisa("");
  };

  trazer.onclick = async () => {
    if (!lido) return;
    try {
      const { entraram, ficaram } = await importar(lido.dados);
      avisa(`Pronto: ${plural(entraram, "registro entrou", "registros entraram")}`
        + (ficaram ? `; ${plural(ficaram, "já estava atualizado", "já estavam atualizados")} aqui.` : "."));
      previa.hidden = true; lido = null;
      contar();
    } catch (e) { avisa(`Nada foi gravado: a importação parou (${e?.message || "erro"}). Tente de novo.`); }
  };

  contar().catch(() => avisa("Este navegador não deixou o app guardar dados aqui."));
  sincronia(tela.querySelector("[data-sincronia]"), () => contar().catch(() => {}));
}
