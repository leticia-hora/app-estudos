# Legado do Bloco 1 (somente consulta)

Cópia do app antigo (artifact "App de Estudos", v0.5) no que precisa ser refeito no formato novo. Não é carregado pelo app. Use para portar a lógica e apague esta pasta quando o Bloco 2 terminar.

| Arquivo | O que tinha | Onde vira código novo |
|---|---|---|
| `js/store.js` | banco do artifact e backup | 2.2 (IndexedDB, backup com mesclagem e importador) |
| `js/app.js` | rotas por `#nome` | 2.1 |
| `js/timer.js` | cronômetro pelo horário de início, pausas, interrupções, sessão não salva guardada | 2.5 |
| `js/views/disciplinas.js` e `disciplina.js` | catálogo, busca sem acento, matrícula, abas, requisitos do Júpiter | 2.4 |
| `js/views/inicio.js` | tela inicial | 2.7 (vira a tela Hoje) |
| `js/views/desempenho.js` | tempo por matéria e corrente | 2.5 e Bloco 4 |
| `js/views/areas.js` | tempo por área | 5.2 a 5.4 |
| `js/views/dados.js` | dados e backup | 2.2 |
| `js/ui.js`, `css/` | visual "Instrumento de precisão" | substituído pelo DESIGN.md (não portar) |
| `js/math.js` | carregamento do KaTeX | 3.2 (com o KaTeX de `app/vendor/katex/`) |
| `testes/` | testes de tela com o banco simulado do artifact | referência para os testes novos |

Formato dos dados antigos (para o importador da 2.2): `app/config` (metas da corrente), `disciplinas/<código>` (matrícula), `sessoes/<AAAA-MM>` com `{mes, sessoes: {id: {...}}}`; sessão apagada tem `apagada: true`. O backup JSON exportado pela tela "Dados e backup" da v0.5 traz esses mesmos documentos. O importador está em `app/core/backup.js` (`deV05`), com os casos conferidos em `testes/backup.test.mjs`.
