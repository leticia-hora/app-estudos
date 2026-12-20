# CLAUDE.md · App de Estudos

@ANDAMENTO.md

## What this is
A personal study app for Letícia (Mechanical Engineering at EESC-USP, aiming at aeronautics): EESC disciplines,
a self-taught aeronautics track, software tracks (CATIA V5, FEA, CFD, Python, MATLAB/Simulink) and languages
(English, Mandarin). Two people work on it, each with their own Claude Code and Claude Pro account:
**Colega** (her collaborator) builds it and **Letícia** reviews and decides (D26). This repository is the single
source of truth.

Scope (D18, D35): personal now; configurable for other people in 5.7 ("Minhas trilhas"). Tracks live in data
files (`conteudo/trilhas.json`, one folder per content pack). There is no track-picker screen yet; keep code
data-driven so it can be added in 5.7.

## Stack
- Static site: HTML, CSS and JavaScript ES modules. No build step, no framework, no runtime npm dependencies.
- PWA (manifest + service worker) so it installs on the iPhone and works offline.
- Hosted on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.
- Study data: IndexedDB in the browser + JSON export/import with per-record merge (id + updatedAt).
  Personal study data never goes into the repo.
- Math: KaTeX 0.16.11 vendored in `app/vendor/katex/` (offline). Fonts self-hosted in `app/vendor/fonts/`.
- Content tools: Python 3 + SymPy in `ferramentas/`.

## Folder map
- `index.html`, `manifest.webmanifest`, `sw.js`: app shell (Block 2.1).
- `app/core/`: router, storage, backup, sync, pure logic.
- `app/ui/`: `tokens.css` (design tokens), `fontes.css`, `base.css`, components.
- `app/features/<feature>/`: one folder per feature (hoje, cronometro, constancia, disciplinas, leitor, areas,
  questoes, revisoes, blocos, notas, desempenho, idiomas, competencias, dados, arvore, cantinho, janela).
- `conteudo/`: `catalogos/`, `trilhas.json`, `cantinhos/` (the Cantinho do Vitor, D45: one folder per person, with the
  corner and one file per discipline track), and one folder per pack in `eesc/`, `aeronautica/`, `softwares/`,
  `idiomas/`. `conteudo/indice.json` is generated at deploy; never commit it.
- `ferramentas/`: `validar.py` (with `pacote.py`, the pack-format check, and its test `validar_teste.py`), `contraste.py`,
  `gerar_indice.py`, `catalogo/` (catalog scripts from Block 1).
- `testes/`: Node tests (`*.test.mjs`).
- `docs/`: PLANO.md, DECISOES.md, DESIGN.md, historico.md, kickoff-colega.md, referencia/.

## Language rules
- Talk to the user in Brazilian Portuguese.
- Everything in the product is pt-BR: UI text, study content, questions, answer keys, README, ANDAMENTO.md,
  PR descriptions and commit descriptions.
- Code identifiers, code comments and this file may be in English.

## Roles (D26, since 05/12/2026)
- **Colega** builds everything, in the order of his queue in ANDAMENTO.md: shell, `app/core/`, `app/ui/`, every
  feature, `ferramentas/`, `.github/` and every content pack (EESC, aeronautica, CATIA, FEA, CFD, Python,
  MATLAB/Simulink, idiomas).
- **Letícia** reviews and approves every PR (`main` requires 1 approval and nobody approves their own PR) and owns
  product decisions: plan divergences, E03 to E06, which disciplines she is taking and their exam dates. Only she
  imports her real v0.5 backup and tests on her iPhone.
- Keep moving: while a PR waits for review, start the next independent task from `main`; if the next task
  depends on the open PR, branch from that PR's branch and say so in the new PR.
- A divergence from the plan blocks only the task it affects: stop that task, offer the user 2 to 4 options,
  record them under "Divergências do plano" in the PR for Letícia to decide, and go on with independent tasks.
- If the Colega hits the weekly Pro limit, Letícia may take the next task from ANDAMENTO.md.
- The original split (Letícia and Colega queues) is kept in docs/PLANO.md for reference only.

## Session ritual
- Start: `git pull`, read ANDAMENTO.md (imported above) and take the first open issue in its queue that is
  not labeled "aguardando decisão"; read it with `gh issue view <n>` (D29). Its checklist is the scope.
- Work: one issue = one branch (`feat/...`, `content/...`, `fix/...`, `docs/...`) = one PR whose description
  starts with `Resolve #<n>`, so the issue closes on merge; tick the issue's checklist as items are done.
  Small commits in Conventional Commits with a pt-BR description, e.g. `feat(hoje): card Continue de onde parou`.
- A new decision for Letícia becomes an issue labeled "tipo: decisão", assigned to her, in the milestone
  "Decisões e insumos da Letícia"; label the blocked issues "aguardando decisão". The repo is public: no exam
  dates, grades or personal data in issues.
- End: add a handoff entry at the TOP of the log in ANDAMENTO.md (date, who, what was done, decisions,
  next step); keep the last 10 entries and move older ones to `docs/historico.md`; update "Estado atual" and
  your own "Próximos passos"; commit, push, open a PR to `main`. Before the PR: `git pull --rebase origin main`;
  a conflict in ANDAMENTO.md is solved by keeping both entries.
- Never push directly to `main` (only exception: the initial kit commit).

## Quality rules
- Verify every formula and numeric answer with SymPy before it enters content: each pack has a
  `verificacao.py` that asserts its results; CI runs it.
- Mobile-first: test at 360 px and on desktop, light and dark; 44 px tap targets; `prefers-reduced-motion`.
- Use only tokens from `app/ui/tokens.css` (spec in docs/DESIGN.md); no hard-coded colors or fonts. The app's colors are
  Letícia's Raio-X palette (D46). The Cantinho do Vitor (D45) has its own palette, the `--vit-*` tokens, and its own direction
  (docs/DESIGN.md §8); the window scene and the study sounds (D46) use the `--jan-*` tokens (docs/DESIGN.md §9).
  Run `python3 ferramentas/contraste.py` after any color change (WCAG AA).
- Learning features follow docs/PLANO.md: "Teste-se" before the answer, immediate feedback, confidence rating,
  "Revisões de hoje" (1, 3, 7, 14, 30 days; a miss resets to 1), interleaved sets, a figure next to each key
  concept, 5 to 10 minute units, a gentle streak with no punishment. No neuromyths (e.g. learning styles).
- Figures (D43): every question whose statement depends on a geometry, a system or a graph (tank, gate, manometer,
  pipe system, control volume, circuit, mechanism, free-body diagram, curve) has a figure, and every unit has a figure
  next to each key concept. An issue that describes a screen or a flow carries a mockup or a diagram.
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

## Letícia's Raio-X (D37, D42, D44)
- A Raio-X is the reverse engineering of a discipline's past exams and problem lists: exam format, what each exam
  covers, level, traps and the professor's bibliography. The six already made by the Claude do Projeto (#38, #50 to
  #54) are the base. Since D44 the Colega makes the new ones: Letícia gives him access to the past exams and problem
  lists, which he attaches to his Claude together with the professor's book (D40), all kept in a folder outside the
  project. Never commit them: the validator does not block images, so exam photos must stay outside the project.
- Public version (no professor names, exam dates or exam text): a comment on each pack's issue. Full version, with
  the notes on the archive: Letícia's private Drive folder "Raio-X da Letícia · app de estudos", shared only with the
  Colega: https://drive.google.com/drive/folders/1fpZTVHA3Pl20eCh7fEI4m9-LkU9swkYO. Start at "00 · Índice dos Raio-X"; "Raio-X 2027-1 · texto completo para o Claude.md" has all six
  analyses of the next semester in one text file.
- Read the discipline's Raio-X before writing or revising a pack. For Claude Code to read it, download or sync the
  folder to a path outside the project. A new Raio-X or edition goes to that folder, and its public version to the
  pack's issue.
- Never copy anything from that folder into the repo, issues or PRs: the repo is public.

## Other docs (read when needed; not imported)
docs/PLANO.md · docs/DECISOES.md · docs/DESIGN.md · docs/referencia/01-plano-e-requisitos.md ·
conteudo/LEIAME.md · COMECE-AQUI.md · docs/kickoff-colega.md
