# CLAUDE.md · App de Estudos

@ANDAMENTO.md

## What this is
A personal study app for Letícia (Mechanical Engineering at EESC-USP, aiming at aeronautics): EESC disciplines,
a self-taught aeronautics track, software tracks (CATIA V5, FEA, CFD, Python, MATLAB/Simulink) and languages
(English, Mandarin). Two people build it in parallel, each with their own Claude Code and Claude Pro account:
**Letícia** and **Colega** (her collaborator). This repository is the single source of truth.

Scope (D18): personal now, configurable later. Tracks live in data files (`conteudo/trilhas.json`, one folder
per content pack). There is no track-picker screen yet; keep code data-driven so it can be added later.

## Stack
- Static site: HTML, CSS and JavaScript ES modules. No build step, no framework, no runtime npm dependencies.
- PWA (manifest + service worker) so it installs on the iPhone and works offline.
- Hosted on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.
- Study data: IndexedDB in the browser + JSON export/import with per-record merge (id + updatedAt).
  Personal study data never goes into the repo.
- Math: KaTeX 0.16.11 vendored in `app/vendor/katex/` (offline). Fonts self-hosted in `app/vendor/fonts/`.
- Content tools: Python 3 + SymPy in `ferramentas/`.
- Legacy note: `app/core/calc.js` and `util.js` come from Block 1 as classic scripts with globals; convert them
  to ES modules in Block 2.1 and keep `testes/calc.test.mjs` passing.

## Folder map
- `index.html`, `manifest.webmanifest`, `sw.js`: app shell (Block 2.1).
- `app/core/`: router, storage, backup, sync, pure logic.
- `app/ui/`: `tokens.css` (design tokens), `fontes.css`, `base.css`, components.
- `app/features/<feature>/`: one folder per feature (hoje, cronometro, constancia, disciplinas, leitor, areas,
  questoes, revisoes, notas, desempenho, idiomas, competencias).
- `conteudo/`: `catalogos/`, `trilhas.json`, and one folder per pack in `eesc/`, `aeronautica/`, `softwares/`,
  `idiomas/`. `conteudo/indice.json` is generated at deploy; never commit it.
- `ferramentas/`: `validar.py`, `contraste.py`, `gerar_indice.py`, `catalogo/` (catalog scripts from Block 1).
- `testes/`: Node tests (`*.test.mjs`).
- `legado/bloco1/`: read-only reference of the Block 1 app (artifact version). Port logic from here, then delete.
- `docs/`: PLANO.md, DECISOES.md, DESIGN.md, historico.md, kickoff-colega.md, referencia/.

## Language rules
- Talk to the user in Brazilian Portuguese.
- Everything in the product is pt-BR: UI text, study content, questions, answer keys, README, ANDAMENTO.md,
  PR descriptions and commit descriptions.
- Code identifiers, code comments and this file may be in English.

## Ownership
- Letícia: `app/ui/`, features hoje, cronometro, constancia, disciplinas, leitor, areas (aeronautics and
  software areas); packs EESC, aeronautica, CATIA, FEA, CFD.
- Colega: shell (`index.html`, manifest, `sw.js`), `app/core/`, features questoes, revisoes, notas, desempenho,
  idiomas, competencias; `ferramentas/`, `.github/`; packs Python, MATLAB/Simulink, idiomas.
- Shared files (`index.html`, `app/core/`, `app/ui/tokens.css`, `CLAUDE.md`, `conteudo/trilhas.json`): only the
  owner edits them; the other person opens a small, separate PR.
- If your owner hits the weekly Pro limit, the other person may take the next task from ANDAMENTO.md.

## Session ritual
- Start: `git pull`, read ANDAMENTO.md (imported above), find your next step and any blocker.
- Work: one task = one branch (`feat/...`, `content/...`, `fix/...`, `docs/...`); small commits in
  Conventional Commits with a pt-BR description, e.g. `feat(hoje): card Continue de onde parou`.
- End: add a handoff entry at the TOP of the log in ANDAMENTO.md (date, who, what was done, decisions,
  next step); keep the last 10 entries and move older ones to `docs/historico.md`; update "Estado atual" and
  your own "Próximos passos"; commit, push, open a PR to `main`. Before the PR: `git pull --rebase origin main`;
  a conflict in ANDAMENTO.md is solved by keeping both entries.
- Never push directly to `main` (only exception: the initial kit commit).

## Quality rules
- Verify every formula and numeric answer with SymPy before it enters content: each pack has a
  `verificacao.py` that asserts its results; CI runs it.
- Mobile-first: test at 360 px and on desktop, light and dark; 44 px tap targets; `prefers-reduced-motion`.
- Use only tokens from `app/ui/tokens.css` (spec in docs/DESIGN.md); no hard-coded colors or fonts.
  Run `python3 ferramentas/contraste.py` after any color change (WCAG AA).
- Learning features follow docs/PLANO.md: "Teste-se" before the answer, immediate feedback, confidence rating,
  "Revisões de hoje" (1, 3, 7, 14, 30 days; a miss resets to 1), interleaved sets, a figure next to each key
  concept, 5 to 10 minute units, a gentle streak with no punishment. No neuromyths (e.g. learning styles).
- Before every PR: `python3 ferramentas/validar.py`, `python3 ferramentas/contraste.py`, and
  `TZ=America/Sao_Paulo node testes/<file>.test.mjs` for each test.
- After each sub-stage, compare the result with docs/PLANO.md and the requirements
  (docs/referencia/01-plano-e-requisitos.md). Tell the user only when something diverges; then stop and
  offer 2 to 4 options. Record the outcome in the handoff entry.

## Guardrails
- Never commit Embraer proprietary material (DSM, MPA, PNs, drawings, internal data). The CATIA track uses
  public or academic examples; Embraer-specific study goes through prompts for Embraer's Copilot.
- Never commit copyrighted PDFs, professors' slides, past exams or third-party videos. Write in our own words
  and cite sources in each pack's `fontes.md`.
- No secrets, tokens or API keys anywhere in the repo. No paid services.
- No AI calls inside the app: use the "Copiar prompt" button pattern (D20).

## Other docs (read when needed; not imported)
docs/PLANO.md · docs/DECISOES.md · docs/DESIGN.md · docs/referencia/01-plano-e-requisitos.md ·
conteudo/LEIAME.md · legado/bloco1/LEIAME.md · COMECE-AQUI.md · docs/kickoff-colega.md
