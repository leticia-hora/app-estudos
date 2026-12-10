/* tela.js — "Seus dados": levar uma cópia (backup) e trazer dados de outro aparelho ou da v0.5 (D17) */
import { H, plural, diaKey, dataCurta, difDias } from "../../core/util.js";
import { listar, exportar, importar } from "../../core/dados.js";
import { lerBackup } from "../../core/backup.js";

// data do último backup: só uma lembrança deste aparelho, por isso no localStorage
const ULTIMO = "app-estudos:ultimoBackup";
const lerUltimo = () => { try { return Number(localStorage.getItem(ULTIMO)) || 0; } catch { return 0; } };
const quando = t => { const n = difDias(diaKey(t), diaKey()); return n <= 0 ? "hoje" : n === 1 ? "ontem" : `há ${n} dias`; };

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
    <div class="previa" data-previa hidden>
      <p data-resumo></p>
      <button type="button" class="botao-2" data-trazer>Trazer estes dados</button>
    </div>
    <p class="nota" role="status" data-status></p>`.s;
  // os elementos ficam guardados: se a tela mudar no meio de uma espera, a escrita cai em nós soltos, sem erro
  const [conta, levar, ultimo, arquivo, previa, resumo, trazer, status] =
    ["[data-conta]", "[data-levar]", "[data-ultimo]", "#d-arquivo", "[data-previa]", "[data-resumo]", "[data-trazer]", "[data-status]"].map(s => tela.querySelector(s));
  const avisa = t => { status.textContent = t; };
  let lido = null;

  async function contar() {
    const [ss, ds] = await Promise.all([listar("sessoes"), listar("disciplinas")]);
    conta.textContent = `Guardado aqui: ${plural(ds.length, "disciplina", "disciplinas")} e ${plural(ss.length, "sessão", "sessões")}.`;
    const u = lerUltimo();
    ultimo.textContent = u ? `Último backup: ${quando(u)}.` : "Você ainda não levou uma cópia deste aparelho.";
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
}
