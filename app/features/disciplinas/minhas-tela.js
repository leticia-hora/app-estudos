/* minhas-tela.js — "Minhas trilhas" (5.7, D18, D35, #trilhas): as trilhas de conteudo/trilhas.json, por área, cada uma com uma
   caixa de marcar que grava na hora. O resto do app (as áreas em Estudar, as páginas das áreas, o mapa de competências e o
   seletor do cronômetro) mostra só as marcadas. */
import { H, raw, ic, esperar } from "../../core/util.js";
import { ler, gravar } from "../../core/dados.js";
import { carregarTrilhas } from "./catalogo.js";
import { escolhidas, alternar } from "./minhas.js";

const AREAS = [["aeronautica", "Aeronáutica"], ["softwares", "Softwares"], ["idiomas", "Idiomas"]];

export async function montarMinhasTrilhas(tela) {
  const voltar = H`<a class="botao-icone" href="#estudar" aria-label="Voltar para Estudar">${raw(ic.voltar)}</a>`;
  const x = await esperar(tela, H`${voltar}<h1>Minhas trilhas</h1>`, Promise.all([carregarTrilhas(), ler("config", "config")]), "Não consegui abrir as trilhas");
  if (!x) return;
  const [tr, config0] = x;
  let config = config0 ?? { id: "config" };
  const sim = new Set(escolhidas(tr.trilhas, config).map(t => t.codigo));
  document.title = "Minhas trilhas · App de Estudos";
  tela.innerHTML = H`${voltar}
    <h1>Minhas trilhas</h1>
    <p>Escolha as trilhas que aparecem no app: as áreas em Estudar, o mapa de competências e o cronômetro mostram só as marcadas. Nada do que você estudou se perde ao desmarcar uma trilha.</p>
    <p class="nota">As disciplinas da EESC você escolhe pela matrícula, no Catálogo.</p>
    ${AREAS.map(([area, nome]) => H`<fieldset class="escolher-trilhas" data-area="${area}"><legend>${nome}</legend>
      ${tr.trilhas.filter(t => t.area === area).map(t => H`<label class="marcar"><input type="checkbox" value="${t.codigo}"${sim.has(t.codigo) ? raw(" checked") : ""}><span><span class="linha-titulo">${t.nome.replace(/ \(opcional\)$/i, "")}</span><span class="linha-sub">${t.codigo}${t.base ? ` · ${t.base}` : ""}</span></span></label>`)}
    </fieldset>`)}
    <p class="nota" role="status" data-status></p>`.s;
  const status = tela.querySelector("[data-status]");
  tela.onchange = async e => {
    const caixa = e.target.closest('input[type="checkbox"]');
    if (!caixa) return;
    // a configuração muda já no toque, antes de gravar: com toques rápidos, cada gravação leva as marcas anteriores (o banco
    // grava na ordem dos pedidos)
    const anterior = config;
    config = alternar(config, tr.trilhas, caixa.value, caixa.checked);
    try { await gravar("config", config); status.textContent = `${caixa.checked ? "Marcada" : "Desmarcada"}: ${tr.trilhas.find(t => t.codigo === caixa.value).nome}.`; }
    catch (e2) { config = anterior; caixa.checked = !caixa.checked; status.textContent = `Não salvou (${e2?.message || "erro"}). Tente de novo.`; }
  };
}
