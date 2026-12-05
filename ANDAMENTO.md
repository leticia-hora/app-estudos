# Andamento

Atualizado em 05/12/2026 · Fase: Bloco 2 (Fundação)

## Estado atual
- Repositório criado pela Letícia; o colega aceitou o convite em 04/12. Kit inicial no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- Configuração concluída em 05/12. O site está no ar em https://leticia-hora.github.io/app-estudos/ e é publicado de novo a cada merge na `main`. A `main` está protegida pela regra "main protegida": pull request com 1 aprovação, verificação `validar` passando, sem force push e sem exclusão. Merge com squash.
- **D26 (05/12):** o colega assume todas as tarefas, inclusive as que eram da Letícia, e segue a fila abaixo, na ordem. A Letícia revisa e aprova os pull requests (ninguém aprova o próprio) e toma as decisões de produto.
- Backup da v0.5 exportado pela Letícia em 05/12 e guardado fora do repositório. Ela mesma importa quando a 2.2 sair.
- O app ainda não existe nesta versão: o `index.html` é uma página "em construção".
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia. O código dele está em `legado/bloco1/` só como referência.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público, D26. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia (revisa, aprova e decide)
1. Mandar ao colega o link de `docs/kickoff-colega.md`.
2. Revisar e aprovar os pull requests do colega: **Files changed → Review changes → Approve**; depois **Squash and merge**. Divergências do plano chegam na seção "Divergências do plano" de cada PR.
3. Quando a 2.2 sair: importar o backup da v0.5. No fim do Bloco 2: instalar o app no iPhone e conferir (ponto de controle).
4. Responder ao colega quando ele pedir: disciplinas em curso e datas de prova (escolha do pacote-piloto e ordem dos pacotes) e as pendências E03 a E06.

### Colega (executa tudo, nesta ordem)
**Bloco 2 · Fundação**
1. Ler `CLAUDE.md`, este arquivo, `docs/PLANO.md`, `docs/DECISOES.md` e `docs/DESIGN.md`.
2. 2.1 Casca PWA (`index.html`, `manifest.webmanifest`, `sw.js`, rotas). Converter `app/core/calc.js` e `util.js` para ES modules, mantendo `testes/calc.test.mjs` passando.
3. Ajuste pequeno no `.github/`: o GitHub avisa que `actions/checkout@v4`, `actions/setup-python@v5` e `actions/configure-pages@v5` foram feitas para o Node 20, que está descontinuado. Hoje elas já rodam forçadas no Node 24 e nada quebra; basta trocar pelas versões feitas para o Node 24.
4. 2.2 Armazenamento em IndexedDB, "Levar meus dados" e "Trazer dados" com mesclagem registro a registro (D17) e importador do backup da v0.5. O formato antigo está em `legado/bloco1/LEIAME.md`; testar só com dados sintéticos, nunca com o backup real.
5. 2.3 Componentes de interface a partir do `docs/DESIGN.md`.
6. 2.4 Catálogo, matrícula e página da disciplina (catálogo em `conteudo/catalogos/eesc-18063.json`, D11).
7. 2.5 Cronômetro e constância sem punição (D12: dia de estudo com 30 min ou mais; D22).
8. 2.7 Tela Hoje, versão 1.
9. Ponto de controle do Bloco 2: verificação do bloco inteiro e teste de regressão; avisar a Letícia para importar o backup e instalar no iPhone. Depois, apagar `legado/bloco1/` (antes, levar o formato dos dados antigos para a documentação do importador).

**Bloco 3 · Estudo ativo**
10. 3.1 Formato do pacote e pacote-piloto (proposta no `docs/PLANO.md`, seção 7). O piloto é uma disciplina em curso com a prova mais próxima: perguntar à Letícia.
11. 2.6 Validação dos pacotes no formato da 3.1.
12. 3.2 Leitor de unidades de 5 a 10 min, com figura ao lado do conceito.
13. 3.3 Teste-se com retorno imediato e nota de confiança.
14. 3.4 Revisões de hoje (1, 3, 7, 14 e 30 dias; erro volta para 1; D21).
15. 3.5 Prática intercalada e caderno de erros.
16. 3.6 Resumo de fim de sessão.
17. 3.7 "Copiar prompt" (D20).

**Bloco 4 · Desempenho e notas**
18. 4.1 Notas e média com a nota necessária · 4.2 desempenho por conteúdo, matéria e nível · 4.3 resumos do dia, da semana e do mês · 4.4 estudo × nota · 4.5 tempo de foco ideal.

**Bloco 5 · Trilhas e extras**
19. 5.1 Vídeos com playlists conferidas (D05) · 5.2 Aeronáutica e certificação, AD02 (depende da E05) · 5.3 Softwares e prompts do Copilot, AD03 (prompts genéricos, sem nada da Embraer) · 5.4 Idiomas com nivelamento · 5.5 mapa de competências, AD01 · 5.6 sincronização opcional. A 5.7 ("Minhas trilhas") só se a Letícia decidir tornar o app configurável (D18).

**Pacotes de conteúdo**, a partir da 3.1, intercalados com os blocos
20. Disciplinas em curso, pela prova mais próxima (perguntar à Letícia); depois Aeronáutica (AER-1 a AER-7, depende da E05), Softwares (SW-1 a SW-5; SW-2 e SW-5 dependem da E03) e Idiomas (ID-1 a ID-3; ID-1 depende da E04 e ID-3 da E06). Cada pacote com `verificacao.py` em SymPy e `fontes.md`.

## Bloqueios
- Continuam abertas, e são decisões da Letícia: E03 (licenças de Ansys e MATLAB), E04 (prova de inglês principal), E05 (lista final de Aeronáutica) e E06 (meta de mandarim). Cada uma trava só os itens que dependem dela.

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 05/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia
- Feito: a Letícia ligou o Pages (site no ar), criou a regra "main protegida", apagou a branch do PR #2 e exportou o backup da v0.5. O Claude conferiu a regra pela API e apontou dois ajustes (1 aprovação e o check `validar`). Também atualizou este arquivo, o `CLAUDE.md`, o `docs/PLANO.md`, o `docs/DECISOES.md`, o `README.md` e a Parte 5 do `COMECE-AQUI.md`, e reescreveu o prompt de início do colega com a fila completa. Tirou do repositório público os números de documentos internos da Embraer que estavam na trilha CATIA.
- Decisões: D26, o colega assume todas as tarefas; a Letícia revisa, aprova e decide. Os PRs #1 e #2 entraram como merge commit; daqui em diante, merge com squash.
- Próximo passo: a Letícia manda o prompt de início ao colega; o colega começa pela 2.1 e segue a fila.

### 04/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia
- Feito: a Letícia criou o repositório, e o colega aceitou o convite. O Claude enviou o kit no primeiro commit, direto na `main` (a única exceção prevista); a verificação `validar` passou. A criação da regra de proteção da `main` foi recusada pelo acesso do Claude do Projeto ao GitHub, assim como a configuração do Pages. As correções deste arquivo e do `COMECE-AQUI.md` entraram por pull request.
- Decisões: o Pages e a proteção da `main` ficam com a Letícia (Partes 4 e 5 do `COMECE-AQUI.md`). Como o colega já entrou, a regra nasce com 1 aprovação obrigatória e merge só com squash, como pede o `docs/PLANO.md`.
- Próximo passo: Letícia liga o Pages, protege a `main` e manda o prompt de início ao colega; depois as duas filas do Bloco 2 começam.

### 04/12/2026 · Letícia, com o Claude do Projeto no claude.ai
- Feito: pivô do app para este repositório. Kit inicial montado e conferido: validação, contraste (60 combinações no WCAG AA) e o teste de cálculo do Bloco 1 passando na nova estrutura.
- Decisões: D14 a D25 em `docs/DECISOES.md` (escopo C, visual B, repositório público, entre outras). Ajuste técnico: as pastas e cores de área usam os mesmos nomes dos dados do Bloco 1 (`eesc`, `aeronautica`, `softwares`, `idiomas`).
- Próximo passo: Letícia segue o `COMECE-AQUI.md`; depois as duas filas do Bloco 2 começam em paralelo.
