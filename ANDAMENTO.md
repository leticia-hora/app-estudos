# Andamento

Atualizado em 09/12/2026 · Fase: Bloco 2 (Fundação)

## Estado atual
- Repositório criado pela Letícia; o colega aceitou o convite em 04/12. Kit inicial no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- Configuração concluída em 05/12. O site está no ar em https://leticia-hora.github.io/app-estudos/ e é publicado de novo a cada merge na `main`. A `main` está protegida pela regra "main protegida": pull request com 1 aprovação, verificação `validar` passando, sem force push e sem exclusão. Merge só com squash, e a branch se apaga sozinha depois do merge (regra ajustada pela Letícia em 09/12).
- **D26 (05/12):** o colega assume todas as tarefas, inclusive as que eram da Letícia, e segue a fila abaixo, na ordem. A Letícia revisa e aprova os pull requests (ninguém aprova o próprio) e toma as decisões de produto.
- Backup da v0.5 exportado pela Letícia em 05/12 e guardado fora do repositório. A importação de verdade é no ponto de controle do Bloco 2, de dentro do app instalado no iPhone, com um backup novo da v0.5 exportado no dia.
- Casca do app pronta (2.1) e no ar: `index.html` com as quatro abas do `docs/DESIGN.md` (Hoje, Estudar, Revisões e Progresso, ainda "em construção"), rotas por hash em `app/core/rotas.js`, `manifest.webmanifest`, ícones em `app/ui/icones/` e `sw.js` (abre offline a partir da primeira visita). `app/core/calc.js` e `util.js` já são módulos ES.
- Dados no aparelho (2.2): IndexedDB em `app/core/dados.js`. Em **Progresso → Seus dados**, "Levar meus dados" baixa uma cópia em JSON e "Trazer dados" mistura registro a registro (vale o mais novo); aceita também o backup da v0.5.
- Componentes de interface (2.3): `app/ui/componentes.css` e `app/ui/componentes.js`, a partir do `docs/DESIGN.md` §5. A página `#componentes` mostra cada um com dados de exemplo.
- Disciplinas (2.4): em **Estudar**, as matriculadas, com o tempo já estudado; o catálogo da EESC (as 63 obrigatórias do currículo 18063), com a matrícula em cada linha e "Adicionar pelo código"; a página de cada disciplina, com o tempo estudado, os requisitos e as sessões recentes.
- Cronômetro e constância (2.5): o cronômetro (`#cronometro`, pela aba Hoje ou por "Estudar agora" na disciplina) com pausa, interrupções, foco de 1 a 5 e duração ajustável no fim; uma faixa no topo das telas enquanto há sessão em andamento; registrar à mão, editar e apagar sessões; em **Progresso**, a semana (anel até a soma das metas diárias e os sete dias), o mês, a meta diária e as sessões recentes.
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia. O código dele está em `legado/bloco1/` só como referência.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público, D26. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia (revisa, aprova e decide)
1. Revisar e aprovar os pull requests do colega: **Files changed → Review changes → Approve**; depois **Squash and merge**. Divergências do plano chegam na seção "Divergências do plano" de cada PR.
2. Se quiser, testar a importação no computador: **Progresso → Seus dados → Escolher arquivo**, com o backup da v0.5; a tela mostra o resumo antes de gravar. A importação de verdade é no ponto de controle do Bloco 2, no iPhone, de dentro do app instalado pelo ícone: lá o app guarda os dados separados do Safari. Importe antes de mudar a meta diária no app novo; senão as metas antigas não entram.
3. Depois do merge da 2.3, conferir o visual em https://leticia-hora.github.io/app-estudos/#componentes no iPhone, no claro e no escuro; ajustes de design entram por PR ou comentário.
4. Responder ao colega quando ele pedir: disciplinas em curso e datas de prova (escolha do pacote-piloto e ordem dos pacotes) e as pendências E03 a E06.

### Colega (executa tudo, nesta ordem)
**Bloco 2 · Fundação**
1. 2.7 Tela Hoje, versão 1.
2. Ponto de controle do Bloco 2: verificação do bloco inteiro e teste de regressão; avisar a Letícia para importar o backup e instalar no iPhone. Depois, apagar `legado/bloco1/` (antes, levar o formato dos dados antigos para a documentação do importador).

**Bloco 3 · Estudo ativo**
3. 3.1 Formato do pacote e pacote-piloto (proposta no `docs/PLANO.md`, seção 7). O piloto é uma disciplina em curso com a prova mais próxima: perguntar à Letícia.
4. 2.6 Validação dos pacotes no formato da 3.1.
5. 3.2 Leitor de unidades de 5 a 10 min, com figura ao lado do conceito.
6. 3.3 Teste-se com retorno imediato e nota de confiança.
7. 3.4 Revisões de hoje (1, 3, 7, 14 e 30 dias; erro volta para 1; D21).
8. 3.5 Prática intercalada e caderno de erros.
9. 3.6 Resumo de fim de sessão.
10. 3.7 "Copiar prompt" (D20).

**Bloco 4 · Desempenho e notas**
11. 4.1 Notas e média com a nota necessária · 4.2 desempenho por conteúdo, matéria e nível · 4.3 resumos do dia, da semana e do mês · 4.4 estudo × nota · 4.5 tempo de foco ideal.

**Bloco 5 · Trilhas e extras**
12. 5.1 Vídeos com playlists conferidas (D05) · 5.2 Aeronáutica e certificação, AD02 (depende da E05) · 5.3 Softwares e prompts do Copilot, AD03 (prompts genéricos, sem nada da Embraer) · 5.4 Idiomas com nivelamento · 5.5 mapa de competências, AD01 · 5.6 sincronização opcional. A 5.7 ("Minhas trilhas") só se a Letícia decidir tornar o app configurável (D18).

**Pacotes de conteúdo**, a partir da 3.1, intercalados com os blocos
13. Disciplinas em curso, pela prova mais próxima (perguntar à Letícia); depois Aeronáutica (AER-1 a AER-7, depende da E05), Softwares (SW-1 a SW-5; SW-2 e SW-5 dependem da E03) e Idiomas (ID-1 a ID-3; ID-1 depende da E04 e ID-3 da E06). Cada pacote com `verificacao.py` em SymPy e `fontes.md`.

## Bloqueios
- Continuam abertas, e são decisões da Letícia: E03 (licenças de Ansys e MATLAB), E04 (prova de inglês principal), E05 (lista final de Aeronáutica) e E06 (meta de mandarim). Cada uma trava só os itens que dependem dela.

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 09/12/2026 · Colega, com o Claude Code (2.5)
- Feito: Bloco 2.5, com o escopo da v0.5. `app/features/cronometro/sessao.js`, só lógica pura: começar, pausar, retomar e encerrar (o tempo sai dos horários gravados, nunca de contagem; a pausa aberta fecha no fim; a sessão conta no dia em que começou), a confirmação do fim (foco de 1 a 5 obrigatório, duração que só diminui) e o registro à mão ou a edição. A sessão em andamento fica só no aparelho (`ativa.js`, no `localStorage`): sobrevive ao app fechar no meio, e "Encerrar" grava o fim antes de salvar. `cronometro/tela.js`: o cronômetro (`#cronometro`; `#cronometro/<código>` vem de "Estudar agora", na página da disciplina), `#sessao/nova` e `#sessao/<id>` (registrar, editar e apagar, que vira lápide) e a faixa no topo das outras telas. `constancia/tela.js`: a aba Progresso, com a semana (anel e sete dias), o mês em grade, a meta diária e as sessões recentes. No `calc.js`: `semana`, `mes` e `novaMeta`. Componentes novos: escolha de 1 a 5 (a confiança do Teste-se vai usar), ações lado a lado, relógio e faixa; os dias da semana servem também ao mês. Também: um `esperar()` no `util.js` para as telas que carregam dados (a 2.4 passou a usar); formulários em coluna no `base.css`; o campo dentro de uma caixa ganhou fundo branco, porque sumia no formulário "Adicionar pelo código" da 2.4. Testes: `cronometro.test.mjs` (16 casos) e semana, mês e meta no `calc.test.mjs`, com as contas à mão da 1.6. Conferido no Chrome, só com dados sintéticos: começar pela disciplina, pausar, retomar, interrupções, recarregar no meio (o tempo continua certo), encerrar (foco obrigatório, duração até o medido), fechar o app com a sessão encerrada (ela volta para salvar), salvar, faixa, descartar, editar, registrar à mão (dia no futuro e 0 min recusados), apagar (lápide no arquivo), meta nova (a segunda com 40 min continuou dia de estudo com a meta antiga), tudo offline; 360 px e 1280 px, claro e escuro, alvos de 44 px. Conferido com R05, R07, R11, D12, D22 e o `docs/PLANO.md`: sem divergências.
- Decisões: a meta do anel da semana é a soma das metas diárias da semana (7 × 30 min = 3 h 30), sem configuração nova. Um dia é dia de estudo quando cumpre a meta daquele dia (D12); sem estudo, o quadradinho fica com contorno neutro (D22). A faixa diz desde quando a sessão está aberta, sem relógio correndo. Mudar a meta grava o registro `config`: por isso, no ponto de controle, a Letícia importa o backup da v0.5 antes de mexer na meta no app novo, senão as metas antigas não entram (vale o registro mais novo).
- Próximo passo: a Letícia revisa os PRs #8, #9 e #10 e depois este, que depende do #10. O colega segue com a 2.7 (tela Hoje), começando pelo plano curto.

### 09/12/2026 · Colega, com o Claude Code (2.4)
- Feito: Bloco 2.4, em `app/features/disciplinas/`. `catalogo.js`, só lógica pura: carrega o catálogo (`conteudo/catalogos/eesc-18063.json`), junta as 63 obrigatórias com a matrícula dos registros e com as disciplinas adicionadas pelo código, busca sem acento, agrupa por período, acha o que cada disciplina "abre caminho para" e confere a disciplina adicionada (código de 7 letras ou números, nome, período e créditos). `tela.js`: Estudar mostra as matriculadas, com o tempo já estudado; o catálogo (`#catalogo`) tem busca, filtro por período, a caixa "matriculada" em cada linha e "Adicionar pelo código"; a página da disciplina (`#estudar/<código>`) mostra a matrícula, o tempo estudado (total, últimos 7 dias e última sessão), os requisitos, o que ela abre caminho para, as sessões recentes e, nas adicionadas, "Remover do app". Os registros seguem o formato da v0.5, então a matrícula importada aparece direto. O catálogo, o `calc.js` e os módulos novos entraram na `CASCA`. Teste novo: `testes/disciplinas.test.mjs` (19 casos, com o catálogo do repositório e registros sintéticos). Conferido no Chrome, só com dados sintéticos: backup v0.5 importado (as matriculadas e o tempo aparecem em Estudar); marcar e desmarcar no catálogo e na página (continua depois de recarregar e sai no arquivo de "Levar meus dados", com o `desde`); adicionar pelo código (inválido, do catálogo e certo); remover a adicionada (vira lápide); código desconhecido; tudo offline; 360 px e 1280 px, claro e escuro, alvos de 44 px. Conferido com R13, R14, D11 e o `docs/PLANO.md`: sem divergências.
- Decisões: a matrícula se marca direto na linha do catálogo, como na v0.5, para o começo de semestre ser rápido; a página tem a mesma caixa. "Adicionar pelo código" e "Remover do app" abrem num `<details>`, sem janela. As abas de conteúdo da disciplina (teoria, questões, revisões, vídeos e notas) ainda são uma nota: chegam nos Blocos 3 e 4. O voltar da página leva a Estudar.
- Próximo passo: a Letícia revisa os PRs #8 e #9 e depois este, que depende do #9. O colega segue com a 2.5 (cronômetro e constância), começando pelo plano curto.

### 09/12/2026 · Colega, com o Claude Code (2.3)
- Feito: Bloco 2.3. `app/ui/componentes.css`, só com tokens: botões principal, secundário e de ícone; linha tocável; card; pílula de área; segmentos; card "Continue de onde parou"; Semana (anel até a meta, sete dias e a frase); "Para hoje" 2 × 2; campos; caixa. `app/ui/componentes.js`: a marcação dos que não são só CSS (`segmentos`, `anel` e `semana`) e a página `#componentes`, com dados de exemplo e fora das abas. Os estilos provisórios saíram do `index.html`; o tamanho dos títulos e a cor dos links foram para o `base.css`, junto de um `[hidden]` que vale mesmo em componente com `display` próprio (o tropeço da caixa da 2.2). Teste novo: `testes/componentes.test.mjs` (9 casos). Par novo no contraste: a cor de cada área sobre `cor-superficie` (72 combinações). Conferido no Chrome em 360 px e 1280 px, claro e escuro: sem rolagem lateral, alvos de 44 px ou mais (o principal com 48), foco visível, "Seus dados" igual a antes, tudo abre offline. À parte, no PR #8: a cópia de "Levar meus dados" volta a se chamar `app-estudos-backup-AAAA-MM-DD.json`, que o `.gitignore` barra (`*backup*.json`); com o nome da 2.2, uma cópia salva na pasta do repositório podia subir. A Letícia ajustou a regra da `main` em 09/12: até então ela não exigia aprovação nem o `validar`; agora são 1 aprovação, `validar` e merge só com squash, e as branches se apagam depois do merge.
- Decisões: Unidade de estudo, Teste-se e Resumo de fim de sessão (§5) ficam para a 3.2, a 3.3 e a 3.6, onde ganham dados; é divergência do plano, registrada no PR para a Letícia decidir. A cor da área entra por `data-area` no componente. O segmento atual é a cor da área com transparência. A cor da EESC sobre o fundo suave da EESC dá 2,95:1 no claro, abaixo dos 3:1 de marca gráfica; os segmentos ficam só como reforço (`aria-hidden`), porque o texto "Unidade 3 de 5" diz o mesmo.
- Próximo passo: a Letícia revisa o PR #8 e o da 2.3; depois do merge, confere `#componentes` no iPhone. O colega segue com a 2.4, começando pelo plano curto.

### 07/12/2026 · Colega, com o Claude Code (2.2)
- Feito: Bloco 2.2. `app/core/dados.js` guarda os dados no IndexedDB do aparelho (banco `app-estudos`, versão 1, com as lojas `sessoes`, `disciplinas` e `config`); todo registro tem `id` e `updatedAt`, e apagar grava uma lápide, para a exclusão também viajar no arquivo. `app/core/backup.js`, só lógica pura: formato do arquivo (formato 2), leitura com validação, mesclagem registro a registro (vale o `updatedAt` maior; no empate, fica o do aparelho) e importador da v0.5 (sessão movida de mês: vale a viva). Tela "Seus dados" (`#dados`, dentro de Progresso): "Levar meus dados" baixa `app-estudos-AAAA-MM-DD.json`; "Trazer dados" mostra o resumo do arquivo, grava tudo numa transação só e diz quantos registros entraram. Testes: `testes/backup.test.mjs` (18 casos, só dados sintéticos), e o `casca.test.mjs` agora segue os `import` dos módulos. Conferido no Chrome: v0.5 sintético importado (5 registros), a mesma importação de novo (nenhum entra), cópia baixada, banco apagado e cópia trazida de volta (5 registros), tudo offline também; 360 px e 1280 px, claro e escuro, alvos de 44 e 48 px, foco visível. Conferido com o `docs/PLANO.md` e a D17: sem divergências.
- Decisões: a data do último backup fica no `localStorage` do aparelho, e não no registro `config`; no `config`, um "Levar meus dados" feito antes de importar a v0.5 deixaria o `config` novo mais recente que as metas antigas, e elas não entrariam. A tela fica em Progresso, sem aba nova (o `docs/DESIGN.md` prevê quatro abas). Os botões `.botao` e `.botao-2` do `index.html` são provisórios, até os componentes da 2.3. O app pede ao navegador para não apagar os dados sozinho (`navigator.storage.persist()`). Par novo no contraste: `cor-primaria` sobre `cor-superficie-2` (64 combinações).
- Próximo passo: a Letícia revisa; se quiser, testa a importação no computador. O lembrete semanal de backup (D17) entra na tela Hoje, na 2.7, a partir da data do último backup. O colega segue com a 2.3.

### 07/12/2026 · Colega, com o Claude Code
- Feito: saiu do `CLAUDE.md` a "Legacy note" sobre `calc.js` e `util.js`, que já são módulos ES desde a 2.1. Conferido depois do merge do PR #5: o "Publicar no Pages" e o `validar` passaram sem o aviso do Node 20.
- Decisões: nenhuma nova.
- Próximo passo: a Letícia revisa e aprova. O colega segue com a 2.2, começando por um plano curto.

### 05/12/2026 · Colega, com o Claude Code
- Feito: Actions nas versões feitas para o Node 24. Desde que o Pages passou a publicar, o aviso do Node 20 cita cinco Actions, e não três: além de `checkout@v4`, `setup-python@v5` e `configure-pages@v5`, também `upload-pages-artifact@v4` (que usa o `upload-artifact` por dentro) e `deploy-pages@v4`. Agora são `checkout@v7`, `setup-python@v7`, `configure-pages@v6`, `upload-pages-artifact@v5` e `deploy-pages@v5`; as notas de versão não trazem mudança que afete os nossos workflows. Conferi a casca no ar: o service worker fica no escopo `/app-estudos/`, guarda os 13 arquivos da `CASCA`, e o app abre e troca de aba sem internet. A entrada da 2.1, logo abaixo, voltou para o registro: ela se perdeu na resolução do conflito do `ANDAMENTO.md` no PR #4, junto com a linha da casca em "Estado atual" e o item da "Legacy note" na fila.
- Decisões: cada Action foi para a versão mais nova, e não para a primeira feita para o Node 24, para adiar o próximo ajuste. Quando um PR do colega ficar com conflito, o próprio colega atualiza a branch, para nenhuma entrada se perder.
- Próximo passo: a Letícia revisa e aprova. A verificação do PR só roda o `validar`; o "Publicar no Pages" roda com as versões novas no merge e tem de passar sem o aviso. O colega segue com o PR da "Legacy note" e com a 2.2.

### 05/12/2026 · Colega, com o Claude Code
- Feito: Bloco 2.1. `calc.js` e `util.js` viraram módulos ES, com o teste de cálculo igual e passando. Casca PWA: `index.html` com as quatro abas do `docs/DESIGN.md` e telas "em construção"; rotas por hash (`#nome/param`) em `app/core/rotas.js`; `manifest.webmanifest`; ícones em `app/ui/icones/` (proposta: quatro quadradinhos das áreas sobre a cor primária); `sw.js`. Teste novo: `testes/casca.test.mjs`. Conferido no Chrome em 360 px e 1280 px, claro e escuro: abas de 86 × 57 px, foco visível, sem rolagem lateral, abre offline num navegador limpo depois de uma visita, manifest sem erros e app instalável. Conferido com o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões: o service worker responde do cache e confere no servidor em segundo plano (com `no-cache`, para não ficar preso ao cache HTTP de 10 min do Pages); por isso uma publicação nova aparece na abertura seguinte do app. Na instalação, só a casca vai para o cache; o resto entra no primeiro uso, e os pacotes offline ficam para a 3.2. Todo arquivo novo que o `index.html` carregar entra na lista `CASCA` do `sw.js` (o teste cobra). As cores do manifest, do `theme-color` e do ícone são escritas por extenso, porque esses arquivos não leem os tokens; os valores são os do `tokens.css`.
- Próximo passo: a Letícia revisa o PR e aprova ou veta o ícone; a instalação no iPhone fica para o ponto de controle do Bloco 2. O colega segue com o ajuste das Actions para o Node 24 e com a 2.2.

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
