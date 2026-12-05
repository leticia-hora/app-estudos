"use strict";
/* store.js — camada de dados.
   Banco do artifact (claude.use("db")), só leitura e escrita da dona, fora de data/users:
     app/config         metas da corrente e preferências
     app/ativa          sessão do cronômetro em andamento (some ao encerrar)
     app/teste          registro de teste de sincronização (Claude e aparelhos)
     disciplinas/<cod>  matrícula e disciplinas adicionadas pelo código
     sessoes/<AAAA-MM>  sessões do mês: { mes, sessoes: { <id>: {...} } }
   Sem banco (fora do Claude ou sem login) o app roda em memória e avisa. */
{
  const { diaKey, mesKey, uid, clone, agora } = U;
  const S = window.S = {
    modo: "carregando", aviso: "", erroCatalogo: false,
    pronto: { config: false, ativa: false, disciplinas: false, sessoes: false, teste: false },
    config: null, ativa: null, teste: null, disciplinas: {}, meses: {},
    catalogo: [], fonte: null, trilhas: [], dono: null, versao: 0,
  };
  let db = null, user = null;
  const ouvintes = new Set();
  let marcado = false;
  function mudou() {
    S.versao++;
    if (marcado) return;
    marcado = true;
    setTimeout(() => { marcado = false; ouvintes.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }, 0);
  }

  // banco em memória com a mesma interface (usado só quando não há banco)
  function memdb() {
    const docs = new Map(), subs = new Set();
    const segs = p => p.split("/").length;
    const snap = p => { const d = docs.get(p); return { id: p.split("/").pop(), exists: d !== undefined, data: () => clone(d), metadata: { fromCache: false, hasPendingWrites: false } }; };
    const avisa = () => subs.forEach(f => f());
    const mescla = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) mescla(a[k], v); else a[k] = v; } return a; };
    const consulta = p => { const n = segs(p) + 1; const ds = [...docs.keys()].filter(k => k.startsWith(p + "/") && segs(k) === n).sort().map(snap); return { docs: ds, size: ds.length, empty: !ds.length, metadata: { fromCache: false, hasPendingWrites: false }, docChanges: () => [] }; };
    const doc = p => ({
      id: p.split("/").pop(), path: p,
      get: async () => snap(p),
      set: async d => { docs.set(p, clone(d)); avisa(); },
      update: async d => { const x = docs.get(p); if (x === undefined) throw { code: "invalid_argument", message: "documento inexistente" }; mescla(x, clone(d)); avisa(); },
      delete: async () => { docs.delete(p); avisa(); },
      onSnapshot: next => { const f = () => next(snap(p)); subs.add(f); setTimeout(f, 0); return () => subs.delete(f); },
    });
    const col = p => ({ path: p, doc: id => doc(p + "/" + (id || uid())), get: async () => consulta(p), onSnapshot: next => { const f = () => next(consulta(p)); subs.add(f); setTimeout(f, 0); return () => subs.delete(f); } });
    return { doc, collection: col };
  }

  // assinatura com prazo de 10 s para o primeiro dado confirmado
  function assinar(ref, chave, aplicar) {
    let confirmado = false;
    const prazo = setTimeout(() => { if (!confirmado) { S.aviso = "O banco ainda não respondeu. O que aparece pode estar desatualizado."; mudou(); } }, 10000);
    ref.onSnapshot(snap => {
      aplicar(snap);
      if (!snap.metadata || !snap.metadata.fromCache) {
        if (!confirmado) { confirmado = true; clearTimeout(prazo); }
        S.pronto[chave] = true;
        if (S.modo === "db" && Object.values(S.pronto).every(Boolean) && S.aviso.startsWith("O banco ainda")) S.aviso = "";
      }
      mudou();
    }, err => {
      clearTimeout(prazo); S.pronto[chave] = true;
      S.aviso = err && err.code === "revoked" ? "O acesso aos dados foi encerrado nesta visualização." : "Não foi possível ler os dados agora (" + ((err && err.code) || "erro") + ").";
      mudou();
    });
  }

  async function iniciar() {
    try {
      const [c, t] = await Promise.all([
        fetch("data/catalogo-18063.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
        fetch("data/trilhas.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
      ]);
      S.catalogo = c.disciplinas; S.fonte = c.fonte; S.trilhas = t.trilhas;
      indice = null;
    } catch (e) { S.erroCatalogo = true; }
    mudou();
    // o ambiente do Claude injeta window.claude; espera até 2 s antes de concluir que não há banco
    for (let i = 0; i < 20 && !(window.claude && window.claude.use); i++) await new Promise(r => setTimeout(r, 100));
    const cl = window.claude;
    try { db = cl && cl.use ? await cl.use("db") : null; } catch (e) { db = null; }
    try { user = cl && cl.use ? await cl.use("user") : null; } catch (e) { user = null; }
    if (db) {
      S.modo = "db";
      try { S.dono = user ? await user.isOwner() : null; } catch (e) { S.dono = null; }
    } else {
      S.modo = "local";
      S.aviso = "Sem banco de dados nesta visualização: o que você fizer agora não fica salvo.";
      db = memdb();
    }
    assinar(db.doc("app/config"), "config", s => { S.config = s.exists ? s.data() : null; });
    assinar(db.doc("app/ativa"), "ativa", s => { S.ativa = s.exists ? s.data() : null; });
    assinar(db.doc("app/teste"), "teste", s => { S.teste = s.exists ? s.data() : null; });
    assinar(db.collection("disciplinas"), "disciplinas", q => { const o = {}; q.docs.forEach(d => { o[d.id] = d.data(); }); S.disciplinas = o; });
    assinar(db.collection("sessoes"), "sessoes", q => { const o = {}; q.docs.forEach(d => { o[d.id] = d.data(); }); S.meses = o; });
    mudou();
  }

  // escrita: uma por documento de cada vez; uma nova tentativa se o banco estiver indisponível
  const filas = new Map();
  function escrever(path, fn) {
    if (!db) return Promise.reject({ code: "unavailable", message: "sem banco" });
    const antes = filas.get(path) || Promise.resolve();
    const p = antes.catch(() => {}).then(async () => {
      const ref = db.doc(path);
      try { return await fn(ref); }
      catch (e) {
        if (e && e.code === "unavailable") { await new Promise(r => setTimeout(r, 300 + Math.random() * 700)); return fn(ref); }
        throw e;
      }
    });
    filas.set(path, p);
    return p;
  }
  const criarOuMesclar = (campos, inicial) => async ref => { const s = await ref.get(); return s.exists ? ref.update(campos) : ref.set(inicial || campos); };

  // ---- disciplinas -------------------------------------------------------
  let indice = null;
  function disc(cod) {
    if (!indice) { indice = new Map(); S.catalogo.forEach(d => indice.set(d.codigo, { ...d, origem: "catalogo" })); S.trilhas.forEach(t => indice.set(t.codigo, { ...t, origem: "trilha" })); }
    const c = indice.get(cod);
    if (c) return c;
    const m = S.disciplinas[cod];
    if (m && m.manual) return { ...m, origem: "manual" };
    return { codigo: cod, nome: cod, origem: "desconhecida" };
  }
  const matriculada = cod => !!(S.disciplinas[cod] && S.disciplinas[cod].matriculada);
  function matriculadas() {
    return Object.values(S.disciplinas).filter(d => d.matriculada).map(d => disc(d.codigo))
      .sort((a, b) => (a.periodo || 99) - (b.periodo || 99) || a.codigo.localeCompare(b.codigo));
  }
  const manuais = () => Object.values(S.disciplinas).filter(d => d.manual).map(d => disc(d.codigo));
  function setMatricula(cod, sim) {
    const atual = S.disciplinas[cod] || { codigo: cod };
    const novo = { ...clone(atual), codigo: cod, matriculada: !!sim, em: agora() };
    if (sim && !atual.desde) novo.desde = diaKey();
    return escrever("disciplinas/" + cod, r => r.set(novo));
  }
  function addManual(d) {
    const novo = { codigo: d.codigo, nome: d.nome, periodo: d.periodo || null, creditosAula: d.creditosAula || 0, creditosTrab: d.creditosTrab || 0, ch: (d.creditosAula || 0) * 15 + (d.creditosTrab || 0) * 30, manual: true, matriculada: true, desde: diaKey(), em: agora() };
    return escrever("disciplinas/" + d.codigo, r => r.set(novo));
  }
  const removerManual = cod => escrever("disciplinas/" + cod, r => r.delete());

  // ---- sessões -----------------------------------------------------------
  let cacheV = -1, cacheL = [];
  function sessoes() {
    if (cacheV === S.versao) return cacheL;
    const m = new Map();
    for (const mes of Object.keys(S.meses).sort()) {
      const ss = (S.meses[mes] && S.meses[mes].sessoes) || {};
      for (const id in ss) { const s = ss[id]; if (s.apagada) { if (m.has(id) && m.get(id).doc === mes) m.delete(id); continue; } m.set(id, { ...s, doc: mes }); }
    }
    cacheL = [...m.values()].sort((a, b) => b.inicio - a.inicio);
    cacheV = S.versao;
    return cacheL;
  }
  function gravarSessao(rec) {
    const mes = mesKey(rec.inicio), r0 = { ...rec, doc: mes };
    return escrever("sessoes/" + mes, criarOuMesclar({ sessoes: { [rec.id]: r0 } }, { mes, sessoes: { [rec.id]: r0 } }));
  }
  async function salvarSessao(rec) {
    const destino = mesKey(rec.inicio);
    rec = { ...rec, dia: diaKey(rec.inicio), apagada: false, editadoEm: agora() };
    if (rec.doc && rec.doc !== destino) await escrever("sessoes/" + rec.doc, r => r.update({ sessoes: { [rec.id]: { apagada: true, movidaPara: destino } } }));
    return gravarSessao(rec);
  }
  const apagarSessao = (rec, sim = true) => escrever("sessoes/" + rec.doc, r => r.update({ sessoes: { [rec.id]: { apagada: sim, editadoEm: agora() } } }));

  // ---- cronômetro (estado em app/ativa; o tempo sai dos horários, não de contagem) ----
  const aparelho = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? "iPhone" : /iPad/.test(u) ? "iPad" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : "Outro"; };
  // se uma escrita da sessão falhar, volta ao que o banco tem
  const reler = e => db.doc("app/ativa").get().then(s => { S.ativa = s.exists ? s.data() : null; mudou(); }, () => {}).then(() => { throw e; });
  function iniciarSessao(disciplina, conteudo) {
    if (S.ativa) return Promise.reject({ code: "ativa", message: "Já há uma sessão em andamento." });
    const a = { id: uid("s"), disciplina, conteudo: conteudo || "", inicio: agora(), pausas: [], interrupcoes: 0, aparelho: aparelho() };
    S.ativa = a; mudou();
    return escrever("app/ativa", r => r.set(a)).catch(reler);
  }
  function alterarAtiva(f) {
    if (!S.ativa) return Promise.resolve();
    const a = clone(S.ativa); f(a); S.ativa = a; mudou();
    return escrever("app/ativa", r => r.set(a)).catch(reler);
  }
  const pausar = () => alterarAtiva(a => { if (!Calc.emPausa(a)) a.pausas.push({ i: agora(), f: null }); });
  const retomar = () => alterarAtiva(a => { const p = a.pausas[a.pausas.length - 1]; if (p && p.f == null) p.f = agora(); });
  const interrupcao = d => alterarAtiva(a => { a.interrupcoes = Math.max(0, (a.interrupcoes || 0) + d); });
  const editarAtiva = campos => alterarAtiva(a => Object.assign(a, campos));
  // fecha a sessão no instante t (o momento em que ela tocou em Encerrar)
  function fecharAtiva(t) {
    const a = clone(S.ativa);
    const p = a.pausas[a.pausas.length - 1];
    if (p && p.f == null) p.f = t;
    const pausaSeg = Math.round(a.pausas.reduce((s, x) => s + (x.f - x.i), 0) / 1000);
    const medido = Math.max(0, Math.round((t - a.inicio) / 1000) - pausaSeg);
    return { id: a.id, disciplina: a.disciplina, conteudo: a.conteudo, inicio: a.inicio, fim: t, dia: diaKey(a.inicio), duracaoSeg: medido, medidoSeg: medido, pausas: a.pausas, pausaSeg, interrupcoes: a.interrupcoes || 0, aparelho: a.aparelho, ajustada: false };
  }
  async function encerrarSessao(rec) {
    await gravarSessao({ ...rec, criadoEm: agora() });
    if (S.ativa && S.ativa.id === rec.id) await escrever("app/ativa", r => r.delete());   // só apaga a sessão que encerrou
  }
  const descartarSessao = () => escrever("app/ativa", r => r.delete());

  // ---- metas da corrente ---------------------------------------------------
  const metas = () => (S.config && S.config.metas && S.config.metas.length) ? S.config.metas : [{ desde: "0000-00-00", min: 30 }];
  function setMeta(min) {
    const hoje = diaKey();
    const hist = metas().filter(m => m.desde < hoje).concat({ desde: hoje, min });
    return escrever("app/config", r => r.set({ ...clone(S.config || {}), metas: hist, em: agora() }));
  }

  // ---- backup -------------------------------------------------------------
  function exportar() {
    return JSON.stringify({ app: "app-estudos", formato: 1, exportadoEm: new Date(agora()).toISOString(), config: S.config, disciplinas: S.disciplinas, sessoes: S.meses }, null, 1);
  }
  function lerBackup(txt) {
    let o;
    try { o = JSON.parse(txt); } catch (e) { throw new Error("O arquivo não é um JSON válido."); }
    if (!o || o.app !== "app-estudos" || o.formato !== 1) throw new Error("Este arquivo não é um backup do App de Estudos.");
    const disc = o.disciplinas && typeof o.disciplinas === "object" ? o.disciplinas : {};
    const ses = o.sessoes && typeof o.sessoes === "object" ? o.sessoes : {};
    const okId = /^[A-Za-z0-9_.~:@+-]{1,60}$/;
    for (const k of Object.keys(disc).concat(Object.keys(ses))) if (!okId.test(k) || k === "." || k === "..") throw new Error("Nome de documento inválido no backup: " + k);
    let n = 0; for (const m of Object.values(ses)) n += Object.keys((m && m.sessoes) || {}).length;
    return { o, resumo: { disciplinas: Object.keys(disc).length, meses: Object.keys(ses).length, sessoes: n, config: !!o.config, exportadoEm: o.exportadoEm || "" } };
  }
  // restaura: cada documento do backup substitui o de mesmo nome; os demais ficam como estão
  async function importar(o, progresso) {
    const ops = [];
    if (o.config) ops.push(["app/config", o.config]);
    for (const [k, v] of Object.entries(o.disciplinas || {})) ops.push(["disciplinas/" + k, v]);
    for (const [k, v] of Object.entries(o.sessoes || {})) ops.push(["sessoes/" + k, v]);
    let i = 0;
    for (const [p, v] of ops) {
      await escrever(p, r => r.set(v));
      progresso && progresso(++i, ops.length);
      await new Promise(r => setTimeout(r, 60));
    }
    return ops.length;
  }

  // ---- teste de sincronização (sub-etapa 1.2) -------------------------------------
  function chaveAparelho() {
    let k = null;
    try { k = localStorage.getItem("app-estudos:aparelho"); if (!k) { k = Math.random().toString(36).slice(2, 6); localStorage.setItem("app-estudos:aparelho", k); } } catch (e) { k = "x"; }
    return aparelho() + "-" + k;
  }
  function gravarTeste() {
    const k = chaveAparelho(), reg = { aparelho: aparelho(), em: new Date(agora()).toISOString() };
    return escrever("app/teste", criarOuMesclar({ aparelhos: { [k]: reg } }));
  }

  // rascunho de sessão encerrada mas ainda não salva (só neste aparelho)
  const RASC = "app-estudos:rascunho";
  const rascunho = {
    ler() { try { return JSON.parse(localStorage.getItem(RASC) || "null"); } catch (e) { return null; } },
    gravar(r) { try { localStorage.setItem(RASC, JSON.stringify(r)); } catch (e) { /* sem armazenamento local */ } },
    limpar() { try { localStorage.removeItem(RASC); } catch (e) { /* idem */ } },
  };

  window.Store = {
    iniciar, on: f => ouvintes.add(f), mudou, disc, matriculada, matriculadas, manuais, setMatricula, addManual, removerManual,
    sessoes, salvarSessao, apagarSessao, iniciarSessao, pausar, retomar, interrupcao, editarAtiva, fecharAtiva, encerrarSessao, descartarSessao,
    metas, setMeta, exportar, lerBackup, importar, gravarTeste, chaveAparelho, aparelho, rascunho,
    temBanco: () => S.modo === "db",
  };
}
