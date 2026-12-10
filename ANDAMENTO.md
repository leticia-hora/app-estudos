# Andamento

Atualizado em 10/12/2026 · Fase: Bloco 3 (estudo ativo), começando pelo pacote-piloto; o ponto de controle do Bloco 2 espera o iPhone da Letícia

## Estado atual
- Repositório criado pela Letícia; o colega aceitou o convite em 04/12. Kit inicial no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- Configuração concluída em 05/12. O site está no ar em https://leticia-hora.github.io/app-estudos/ e é publicado de novo a cada merge na `main`. A `main` está protegida pela regra "main protegida": pull request com 1 aprovação, verificação `validar` passando, sem force push e sem exclusão. Merge só com squash, e a branch se apaga sozinha depois do merge (regra ajustada pela Letícia em 09/12).
- **D26 (05/12):** o colega assume todas as tarefas, inclusive as que eram da Letícia, e segue a fila abaixo, na ordem. A Letícia revisa e aprova os pull requests (ninguém aprova o próprio) e toma as decisões de produto.
- Backup da v0.5 exportado pela Letícia em 05/12 e guardado fora do repositório. A importação de verdade é no ponto de controle do Bloco 2, de dentro do app instalado no iPhone, com um backup novo da v0.5 exportado no dia.
- Casca do app pronta (2.1) e no ar: `index.html` com as quatro abas do `docs/DESIGN.md` (Hoje, Estudar, Revisões e Progresso; Revisões ainda "em construção"), rotas por hash em `app/core/rotas.js`, `manifest.webmanifest`, ícones em `app/ui/icones/` e `sw.js` (abre offline a partir da primeira visita). `app/core/calc.js` e `util.js` já são módulos ES.
- Dados no aparelho (2.2): IndexedDB em `app/core/dados.js`. Em **Progresso → Seus dados**, "Levar meus dados" baixa uma cópia em JSON e "Trazer dados" mistura registro a registro (vale o mais novo); aceita também o backup da v0.5.
- Componentes de interface (2.3): `app/ui/componentes.css` e `app/ui/componentes.js`, a partir do `docs/DESIGN.md` §5. A página `#componentes` mostra cada um com dados de exemplo.
- Disciplinas (2.4): em **Estudar**, as matriculadas, com o tempo já estudado; o catálogo da EESC (as 63 obrigatórias do currículo 18063), com a matrícula em cada linha e "Adicionar pelo código"; a página de cada disciplina, com o tempo estudado, os requisitos e as sessões recentes.
- Cronômetro e constância (2.5): o cronômetro (`#cronometro`, pela aba Hoje ou por "Estudar agora" na disciplina) com pausa, interrupções, foco de 1 a 5 e duração ajustável no fim; uma faixa no topo das telas enquanto há sessão em andamento; registrar à mão, editar e apagar sessões; em **Progresso**, a semana (anel até a soma das metas diárias e os sete dias), o mês, a meta diária e as sessões recentes.
- Tela Hoje, versão 1 (2.7): "Continue de onde parou" a partir da última sessão, a semana, "Para hoje" com as matriculadas menos estudadas em 7 dias e o lembrete semanal de backup.
- Ponto de controle do Bloco 2 (10/12): o bloco inteiro conferido de novo no site no ar, num WebKit com perfil de iPhone e num Chromium. Falta a parte da Letícia: instalar no iPhone, importar a v0.5 e conferir (passo 2 dela, abaixo).
- Formato do pacote fechado (3.1) e pacote-piloto da SEM0403 Fundamentos da Mecânica dos Fluidos em `conteudo/eesc/SEM0403/` (D28): 4 unidades dos dois primeiros tópicos, 12 questões de N1 a N4, 3 figuras e o `verificacao.py`. Desde a 2.6, a validação de cada PR confere o formato de todo pacote e compila as fórmulas no KaTeX. O app ainda não mostra os pacotes; o leitor chega na 3.2. A regressão no navegador do fim de cada bloco está em `testes/` (`regressao.mjs` e `varredura.mjs`).
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia até a importação no iPhone. O código dele saiu do repositório no ponto de controle e continua no histórico do Git (`git show 3957a73:legado/bloco1/<arquivo>`).
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público, D26 e D27. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia (revisa, aprova e decide)
1. Revisar e aprovar os pull requests do colega: **Files changed → Review changes → Approve**; depois **Squash and merge**. Divergências do plano chegam na seção "Divergências do plano" de cada PR.
2. **Ponto de controle do Bloco 2, no iPhone.** O app já está no ar; não precisa esperar o merge do PR do ponto de controle.
   1. Em **Ajustes → Geral → Sobre**, conferir a versão do iOS: precisa ser 17.5 ou mais nova. Se for mais antiga, avisar o colega antes de seguir.
   2. No Safari, abrir https://leticia-hora.github.io/app-estudos/ e tocar em **Compartilhar → Adicionar à Tela de Início**. Daí em diante, abrir sempre pelo ícone: o app do ícone guarda os dados separados do Safari.
   3. Na v0.5, em "Dados e backup", exportar um backup novo e salvar em **Arquivos** (iCloud Drive).
   4. No app instalado, em **Progresso → Seus dados → Escolher arquivo**, escolher esse backup, conferir o resumo (disciplinas, sessões e metas) e tocar em **Trazer estes dados**. Fazer isso antes de mudar a meta diária; senão as metas antigas não entram.
   5. Conferir com a v0.5: as matriculadas e o tempo de cada uma em **Estudar**, a semana e o mês em **Progresso**, a última sessão em **Hoje**.
   6. Daqui em diante, registrar só no app novo.
   7. Tocar em **Levar meus dados** e guardar a cópia no iCloud Drive; a tela Hoje lembra toda semana.
   8. Com o modo avião ligado, abrir o app pelo ícone: ele tem de abrir, com os dados.
   9. No Safari, abrir https://leticia-hora.github.io/app-estudos/#componentes, no claro e no escuro; ajustes de design entram por PR ou comentário.
   10. Contar ao colega como foi, com print do que estranhar. Uma correção publicada aparece na segunda vez que o app abre depois da publicação: a primeira abertura baixa a versão nova.
3. Quando saírem as datas de prova do próximo semestre, contar ao colega, para ajustar a ordem dos pacotes (D28, confirmada no merge do PR #15). Continuam abertas as pendências E03 a E06.

### Colega (executa tudo, nesta ordem)
**Bloco 2 · Fundação**
1. Ponto de controle do Bloco 2, fim: atender ao retorno da Letícia depois do iPhone (passo 2 dela); o que ela apontar vira correção antes de seguir.

**Bloco 3 · Estudo ativo**
2. 3.2 Leitor de unidades de 5 a 10 min, com figura ao lado do conceito.
3. 3.3 Teste-se com retorno imediato e nota de confiança.
4. 3.4 Revisões de hoje (1, 3, 7, 14 e 30 dias; erro volta para 1; D21).
5. 3.5 Prática intercalada e caderno de erros.
6. 3.6 Resumo de fim de sessão.
7. 3.7 "Copiar prompt" (D20).

**Bloco 4 · Desempenho e notas**
8. 4.1 Notas e média com a nota necessária · 4.2 desempenho por conteúdo, matéria e nível · 4.3 resumos do dia, da semana e do mês · 4.4 estudo × nota · 4.5 tempo de foco ideal.

**Bloco 5 · Trilhas e extras**
9. 5.1 Vídeos com playlists conferidas (D05) · 5.2 Aeronáutica e certificação, AD02 (depende da E05) · 5.3 Softwares e prompts do Copilot, AD03 (prompts genéricos, sem nada da Embraer) · 5.4 Idiomas com nivelamento · 5.5 mapa de competências, AD01 · 5.6 sincronização opcional. A 5.7 ("Minhas trilhas") só se a Letícia decidir tornar o app configurável (D18).

**Pacotes de conteúdo**, a partir da 3.1, intercalados com os blocos
10. Disciplinas: depois do piloto SEM0403, a SEM0172 Vibrações Mecânicas, a SEM0241 Elementos de Máquinas I, a SEL0404 Eletricidade II, a SEM0251 Refrigeração e Ar Condicionado e a SME0320 Estatística I (D28; a ordem muda com as datas de prova). Os tópicos 3 a 9 da SEM0403 entram quando o leitor e o Teste-se estiverem no ar, para o formato ser testado na tela. Depois, Aeronáutica (AER-1 a AER-7, depende da E05), Softwares (SW-1 a SW-5; SW-2 e SW-5 dependem da E03) e Idiomas (ID-1 a ID-3; ID-1 depende da E04 e ID-3 da E06). Cada pacote com `verificacao.py` em SymPy e `fontes.md`.

## Bloqueios
- Continuam abertas, e são decisões da Letícia: E03 (licenças de Ansys e MATLAB), E04 (prova de inglês principal), E05 (lista final de Aeronáutica) e E06 (meta de mandarim). Cada uma trava só os itens que dependem dela.

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 10/12/2026 · Colega, com o Claude Code (2.6)
- Feito: Bloco 2.6, a validação dos pacotes no formato da 3.1.
  - **`ferramentas/pacote.py`:** a função `conferir_pacote`, chamada pelo `validar.py` para todo pacote. Ela confere:
    - no `pacote.json`, o `id` igual ao da pasta, a `area` igual à da área, o título, o código, a ementa e os tópicos;
    - nas unidades, o id `NN-nome` único e os minutos de 5 a 10;
    - nenhum `.md` faltando ou sobrando, e nenhum `# título` no texto;
    - as figuras citadas, que precisam existir e ter descrição;
    - nas questões, o arquivo de uma unidade que existe, o id único no pacote, o nível N1 a N4, o tipo e o enunciado e a resolução preenchidos;
    - na questão de escolha, 2 ou mais alternativas e uma resposta que seja uma delas;
    - na questão numérica, o valor, a unidade e a tolerância de até 10%;
    - nas figuras, que sejam usadas, que tenham `role="img"` e `<title>` e que não tenham cor escrita;
    - o `fontes.md`.
  - **`ferramentas/validar_teste.py`:** monta um pacote sintético. O certo passa, e os 25 tipos de erro são barrados. Virou um passo do `validar.yml`.
  - **`testes/pacotes.test.mjs`:** compila no KaTeX do repositório, no modo estrito, toda fórmula das unidades e das questões, e acusa um `$` sem par. Foi conferido com uma fórmula quebrada de propósito e com um `$` a mais.
  - **SEM0403:** o `verificacao.py` ficou só com as contas, porque a estrutura passou para o validador.
  - **Documentação:** o `conteudo/LEIAME.md` e o `testes/LEIAME.md` dizem o que a validação confere sozinha.
  - Conferido com o `docs/PLANO.md` §7 e §8: sem divergências.
- Decisões:
  - A conferência do formato fica num módulo à parte (`ferramentas/pacote.py`), porque o `validar.py` roda tudo assim que é importado e não daria para testá-lo.
  - As fórmulas são conferidas no Node, com o mesmo KaTeX que o app usa, e não em Python.
  - Os PRs #14 e #15 entraram, e com o #15 a Letícia confirmou a D28.
- Próximo passo: a Letícia revisa este PR e faz o passo 2 dela, no iPhone. O colega segue com a 3.2, o leitor de unidades, começando pelo plano curto.

### 10/12/2026 · Colega, com o Claude Code (3.1 e regressão no repositório)
- Feito: a regressão no navegador entrou em `testes/` (PR #14): `regressao.mjs` (os fluxos do Bloco 1 no app novo, 119 verificações) e `varredura.mjs` (todas as telas × 4 larguras × 2 temas), sem os caminhos da minha máquina e fora da validação automática, porque precisam de navegador; o `testes/LEIAME.md` diz como rodar. Rodados contra a `main` com o #13: tudo certo. Bloco 3.1: o formato do pacote está fechado no `conteudo/LEIAME.md` e no `docs/PLANO.md` §7. O piloto é a SEM0403, em `conteudo/eesc/SEM0403/`:
  - a ementa da versão vigente do Júpiter (15/07/2024), em palavras nossas, com os 9 tópicos;
  - 4 unidades dos dois primeiros (o que é um fluido e viscosidade; massa específica e gases ideais; pressão em repouso; barômetro e manômetros);
  - 12 questões (3 de N1, 4 de N2, 3 de N3 e 2 de N4);
  - 3 figuras em SVG que seguem o tema;
  - o `fontes.md`;
  - o `verificacao.py`, que confere no SymPy as fórmulas, os 11 exemplos dos textos (e que o número está escrito no texto) e as 9 respostas numéricas.
  
  As 141 fórmulas compilam no KaTeX do repositório no modo estrito. As figuras foram conferidas no claro e no escuro.
- Decisões:
  - D28: as provas do semestre já passaram, então o piloto é a SEM0403, do próximo semestre, e as outras cinco do próximo semestre vêm depois. A Letícia confirma no merge; as datas de prova não entram no repositório.
  - O título da unidade fica só no `pacote.json`.
  - A resposta numérica tem tolerância relativa.
  - As figuras não têm cor escrita: o leitor coloca o SVG na página.
  - Os tópicos 3 a 9 esperam o leitor (3.2) e o Teste-se (3.3), para o formato ser provado na tela antes de escrever muito conteúdo.
- Próximo passo: a Letícia revisa o PR #14 e o da 3.1 e faz o passo 2 dela, no iPhone. O colega segue com a 2.6 (a validação dos pacotes no formato novo, no `validar.py`) e depois a 3.2.

### 10/12/2026 · Colega, com o Claude Code (ponto de controle do Bloco 2)
- Feito: ponto de controle do Bloco 2, com os PRs #8 a #12 na `main`. Regressão do bloco inteiro, no site no ar e na branch, num WebKit com perfil de iPhone e num Chromium de 1280 px, só com dados sintéticos e com o relógio da página fixo em 29/11/2026, para as contas da tela baterem com as contas à mão do `dados16.mjs`. Os fluxos que os testes do Bloco 1 (t12 a t16) conferiam foram refeitos no app novo, em 119 verificações: importar a v0.5 e de novo, sem duplicar; semana, mês, Estudar e Hoje; o cronômetro com pausa, interrupção, recarregar no meio, foco obrigatório, duração até o medido, sessão encerrada que volta, faixa e descartar; sessão à mão, editada e apagada; meta nova; o catálogo com as 63, busca sem acento, período, matrícula que persiste, adicionar e remover pelo código; a cópia e a ida e volta para um aparelho limpo, com as lápides; offline. A varredura das telas, como a do antigo `visual.mjs` (15 telas × 360, 390, 430 e 1280 px × claro e escuro, também com os `<details>` abertos), não achou rolagem lateral nem erro no console. Também conferido: uma versão publicada aparece na abertura seguinte. Consertos: três links sozinhos no parágrafo tinham 19 px de altura, e a classe `.link` dá os 44 px do `docs/DESIGN.md`; os ícones de 192 e 512 px do manifest entraram na `CASCA`, e o `casca.test.mjs` passou a cobrar. O formato do backup da v0.5 foi para o comentário do `deV05`, em `app/core/backup.js`, e o `legado/bloco1/` saiu; o `docs/PLANO.md` diz como consultar o código antigo no histórico do Git. A D27 registra a divergência da 2.3, aprovada no PR #9. A comparação com o texto original da Letícia e com os requisitos do bloco (R03, R05, R07, R11, R13, R14, R19 e C02) está no PR: sem divergências.
- Decisões: os scripts da regressão ficaram fora do repositório, porque o Playwright não é dependência do projeto. O iOS mínimo é o 17.5: todas as cores do `tokens.css` usam `light-dark()`, e o catálogo usa `Map.groupBy` (17.4); isso está no README e no passo 2 da Letícia. O WebKit do Playwright no Windows não recarrega offline, então o offline no iPhone fica com o teste do modo avião.
- Próximo passo: a Letícia revisa este PR e faz o passo 2 dela, no iPhone. O colega atende ao retorno dela e segue para a 3.1 quando souber as disciplinas em curso e as datas de prova.

### 09/12/2026 · Colega, com o Claude Code (2.7)
- Feito: Bloco 2.7, a tela Hoje, versão 1. `app/features/hoje/sugestoes.js`, só lógica pura: a última sessão, os blocos "Para hoje" (até 4 matriculadas, das menos estudadas nos últimos 7 dias para as mais estudadas) e o lembrete semanal de backup (nada sem dados; "nunca" sem nenhuma cópia; os dias, a partir de 7). `hoje/tela.js`: a data por extenso e o estudo de hoje contra a meta; "Continue de onde parou" com a disciplina na cor da área, o último conteúdo, "Última sessão: ontem, 40 min" e "Continuar", que abre o cronômetro já com a disciplina e o conteúdo (`#cronometro/<código>/<conteúdo>`); com sessão aberta, o card vira "Sessão em andamento"; sem nenhuma sessão, o botão principal é "Começar a estudar"; a Semana, o mesmo card de Progresso (função comum); "Para hoje" em blocos 2 × 2, que levam ao cronômetro; o lembrete de backup numa linha no fim. Também: `quandoFoi` no `util.js` ("hoje", "ontem", "há N dias"), usado por "Seus dados"; o cronômetro aceita o conteúdo na rota. Teste novo: `hoje.test.mjs` (6 casos). Conferido no Chrome, só com dados sintéticos: app vazio (convites e "Começar a estudar"), backup v0.5 importado ("Continuar" abriu o cronômetro com a disciplina e o conteúdo; "Para hoje" na ordem certa; a Semana idêntica à de Progresso; o card com sessão aberta; o lembrete some depois de "Levar meus dados"), offline, 360 px e 1280 px, claro e escuro. Conferido com o `docs/DESIGN.md` §5, a D17, a D22 e o `docs/PLANO.md`: sem divergências; a entrada mais antiga do registro foi para o `docs/historico.md`.
- Decisões: sem unidades de estudo, que chegam no Bloco 3, o card "Continue de onde parou" parte da última sessão; os cinco segmentos e o "Unidade 3 de 5" entram quando houver unidades. "Para hoje" usa os últimos 7 dias, e não a semana do calendário, para a segunda-feira não começar com tudo zerado. "Revisões de hoje" entra na 3.4. Observação para o ponto de controle: offline, o navegador avisa no console que não baixou o ícone de 192 px do manifest, que não está na casca desde a 2.1; o app abre normal.
- Próximo passo: a Letícia revisa e aprova, nesta ordem, os PRs #8, #9, #10, #11 e o desta etapa, que dependem um do outro. Com tudo na `main`, o colega faz o ponto de controle do Bloco 2 (verificação do bloco inteiro e teste de regressão) e avisa a Letícia para instalar no iPhone e importar o backup da v0.5.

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
