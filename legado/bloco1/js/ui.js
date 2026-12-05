"use strict";
/* ui.js — componentes compartilhados: escala horizontal, corrente de elos, folhas, avisos */
{
  const { H, $, esc, ic } = U;
  const NS = "http://www.w3.org/2000/svg";
  const obs = new Set();   // observadores da tela atual (desligados ao trocar de tela)
  function limpar() { obs.forEach(o => o.disconnect()); obs.clear(); }

  /* Escala horizontal milimetrada com ponteiro laranja.
     op: {valor, max, meta, unidade:"min"}; valor e meta em minutos. Devolve {set(valor)}. */
  function escala(el, op) {
    let v = op.valor || 0;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    el.replaceChildren(svg);
    const desenhar = () => {
      const W = el.clientWidth, Hh = el.clientHeight;
      if (!W) return;
      const max = Math.max(op.max || 60, Math.ceil((v + 1) / 15) * 15);
      const m = 10, base = Hh - 24, x = t => m + (W - 2 * m) * Math.min(t, max) / max;
      const px = (W - 2 * m) / max;                     // pixels por minuto
      const passo = px >= 4 ? 1 : px >= 1.6 ? 5 : 10;   // menor divisão legível
      let rot = 15; while (rot * px < 52) rot *= 2;      // rótulos com folga
      let g = `<rect x="${m}" y="${base - 1}" width="${W - 2 * m}" height="1" fill="var(--ink)"/>`;
      for (let t = 0; t <= max; t += passo) {
        const maior = t % rot === 0, medio = t % 5 === 0;
        const h = maior ? 18 : medio ? 11 : 6;
        g += `<rect x="${(x(t) - .5).toFixed(1)}" y="${base - h}" width="1" height="${h}" fill="${maior ? "var(--ink)" : "var(--ink2)"}"/>`;
        if (maior) g += `<text x="${x(t).toFixed(1)}" y="${base + 17}" text-anchor="${t === 0 ? "start" : t === max ? "end" : "middle"}">${t}</text>`;
      }
      const xv = x(v);
      if (op.meta) {
        // rótulo da meta do lado oposto ao ponteiro, para nunca cruzar com ele
        const xm = x(op.meta), dir = xv <= xm ? xm < W - 110 : xm < 110;
        g += `<rect x="${(xm - 1.5).toFixed(1)}" y="${base - 30}" width="3" height="30" fill="var(--ink)"/>`;
        g += `<text class="meta-t" x="${(dir ? xm + 7 : xm - 7).toFixed(1)}" y="${base - 20}" text-anchor="${dir ? "start" : "end"}">${op.rotMeta || "meta " + op.meta}</text>`;
      }
      g += `<rect x="${m}" y="${base - 3}" width="${Math.max(0, xv - m).toFixed(1)}" height="4" fill="var(--lar)"/>`;
      g += `<g transform="translate(${xv.toFixed(1)} 0)"><rect x="-1.25" y="6" width="2.5" height="${base - 6}" fill="var(--lar)"/><path d="M-7 0h14l-7 9z" fill="var(--lar)"/></g>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
      svg.innerHTML = g;
    };
    const ro = new ResizeObserver(desenhar); ro.observe(el); obs.add(ro);
    return { set(n) { if (Math.floor(n) !== Math.floor(v)) { v = n; desenhar(); } else v = n; } };
  }

  /* Corrente de elos: um elo por dia, alternando elo de frente e elo de perfil.
     dias: [{dia, seg, meta, elo, hoje}] de Calc.corrente. */
  function corrente(el, dias) {
    const n = dias.length;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Corrente de ${n} dias: ${dias.filter(d => d.elo).length} elos fechados, ${dias.filter(d => !d.elo && !d.hoje).length} quebrados`);
    el.replaceChildren(svg);
    let ultimaL = -1;
    const desenhar = () => {
      const Wc = el.clientWidth;
      if (!Wc || Wc === ultimaL) return;
      ultimaL = Wc;
      // poucos dias numa tela larga: elos maiores (até 1,5×) e corrente encostada à esquerda; muitos: rola e mostra hoje na ponta
      const k = Math.max(1, Math.min(1.5, (Wc - 16) / (n * 24))), P = 24 * k, larg = n * P + 16;
      const W = Math.max(Wc, larg), alt = Math.round(54 * k + 30), y = 30 * k;
      const x0 = larg <= Wc ? 8 + P / 2 : W - 8 - n * P + P / 2;
      const f = v => (v * k).toFixed(1);
      let frente = "", perfil = "", txt = "";
      dias.forEach((d, i) => {
        const cx = x0 + i * P;
        const cor = d.hoje ? "var(--lar)" : d.elo ? "var(--ink)" : "var(--linha)";
        const tr = !d.elo ? (d.hoje ? ' stroke-dasharray="3 3"' : ' stroke-dasharray="7 5"') : "";
        if (i % 2 === 0) frente += `<rect x="${(cx - 14 * k).toFixed(1)}" y="${(y - 10 * k).toFixed(1)}" width="${f(28)}" height="${f(20)}" rx="${f(10)}" fill="none" stroke="${cor}" stroke-width="${f(4)}"${tr}/>`;
        else perfil += `<rect x="${(cx - 17 * k).toFixed(1)}" y="${(y - 3.5 * k).toFixed(1)}" width="${f(34)}" height="${f(7)}" rx="${f(3.5)}" fill="${d.elo ? cor : "none"}" stroke="${cor}" stroke-width="${d.elo ? 0 : f(2.5)}"${tr}/>`;
        const dd = Number(d.dia.slice(8));
        txt += `<text x="${cx.toFixed(1)}" y="${(y + 14 * k + 16).toFixed(1)}" text-anchor="middle">${dd}</text>`;
        if (dd === 1 || i === 0) txt += `<text class="mes" x="${(cx - 12 * k).toFixed(1)}" y="${(y - 14 * k - 4).toFixed(1)}">${esc(U.dia(d.dia).split(" ").pop())}</text>`;
      });
      svg.setAttribute("width", W); svg.setAttribute("height", alt); svg.setAttribute("viewBox", `0 0 ${W} ${alt}`);
      svg.style.height = alt + "px";
      svg.innerHTML = frente + perfil + txt;
      if (larg > Wc) el.scrollLeft = el.scrollWidth;
    };
    // desenha no quadro seguinte: mudar a altura do svg dentro do observador geraria um laço de redimensionamento
    const ro = new ResizeObserver(() => requestAnimationFrame(desenhar)); ro.observe(el); obs.add(ro);
  }
  const legendaCorrente = () => H`<div class="legenda">
    <span><svg viewBox="0 0 22 14"><rect x="2" y="2" width="18" height="10" rx="5" fill="none" stroke="var(--ink)" stroke-width="3"/></svg>meta cumprida</span>
    <span><svg viewBox="0 0 22 14"><rect x="2" y="2" width="18" height="10" rx="5" fill="none" stroke="var(--linha)" stroke-width="3" stroke-dasharray="5 4"/></svg>elo quebrado</span>
    <span><svg viewBox="0 0 22 14"><rect x="2" y="2" width="18" height="10" rx="5" fill="none" stroke="var(--lar)" stroke-width="3" stroke-dasharray="3 3"/></svg>hoje, em aberto</span></div>`;

  /* folha (diálogo) — corpo é H``; aoMontar(el, fechar); aoFechar() */
  function folha({ titulo, corpo, aoMontar, aoFechar }) {
    const antes = document.activeElement;
    const veu = document.createElement("div");
    veu.className = "veu";
    veu.innerHTML = H`<div class="folha" role="dialog" aria-modal="true" aria-labelledby="folha-t"><div class="folha-cab"><h2 id="folha-t">${titulo}</h2><button type="button" class="btn sem fechar" aria-label="Fechar">${U.raw(ic.x)}</button></div>${corpo}</div>`.s;
    document.body.appendChild(veu);
    document.body.classList.add("travado");
    let aberto = true;
    const fechar = () => {
      if (!aberto) return; aberto = false;
      veu.remove();
      if (!document.querySelector(".veu")) document.body.classList.remove("travado");
      aoFechar && aoFechar();
      antes && antes.focus && antes.focus({ preventScroll: true });
    };
    veu.addEventListener("click", e => { if (e.target === veu || e.target.closest(".fechar")) fechar(); });
    veu.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });
    const f = veu.querySelector(".folha");
    aoMontar && aoMontar(f, fechar);
    const alvo = f.querySelector("[autofocus]") || f.querySelector("input,select,textarea,button:not(.fechar)");
    alvo && alvo.focus({ preventScroll: true });
    return fechar;
  }
  function confirmar(titulo, texto, ok = "Confirmar") {
    return new Promise(res => {
      let r = false;
      folha({
        titulo, aoFechar: () => res(r),
        corpo: H`<p class="muted">${texto}</p><div class="acoes"><button type="button" class="btn" data-n>Cancelar</button><button type="button" class="btn cheio" data-s>${ok}</button></div>`,
        aoMontar(el, fechar) { el.querySelector("[data-s]").onclick = () => { r = true; fechar(); }; el.querySelector("[data-n]").onclick = fechar; },
      });
    });
  }

  let tt = null;
  function toast(msg, acao) {
    const t = $("#toast");
    t.innerHTML = H`<span>${msg}</span>${acao ? H`<button type="button" class="btn peq">${acao.rotulo}</button>` : ""}`.s;
    t.classList.add("on");
    if (acao) t.querySelector("button").onclick = () => { t.classList.remove("on"); acao.fn(); };
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("on"), acao ? 7000 : 3200);
  }
  const falha = e => toast("Não salvou: " + ((e && (e.message || e.code)) || "erro") + ". Tente de novo.");

  // estado vazio com ícone, explicação e quando chega
  const vazio = (titulo, texto, quando, extra = "") => H`<div class="vazio"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 6v4M34 20h-4M10 20H6M29.9 10.1l-2.8 2.8M10.1 10.1l2.8 2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M20 20l-6 6" stroke="var(--lar)" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="20" r="2.4" fill="currentColor"/></svg><div><h3>${titulo}</h3><p>${texto}</p>${quando ? H`<p class="quando muted">${quando}</p>` : ""}${extra}</div></div>`;

  const leitura = (rot, val, sub, cls = "") => H`<div class="leitura ${cls}"><span class="rot">${rot}</span><span class="val">${val}</span>${sub ? H`<span class="sub">${sub}</span>` : ""}</div>`;

  window.UI = { limpar, escala, corrente, legendaCorrente, folha, confirmar, toast, falha, vazio, leitura };
  window.V = {};   // telas: V.<rota> = { montar(el, r), atualizar(el, r), tique(el) }
}
