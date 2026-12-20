# Histórico de passagens de bastão

Entradas antigas do registro do `ANDAMENTO.md`, da mais recente para a mais antiga. O ANDAMENTO.md guarda só as 10 últimas.

### 19/12/2026 · Colega, com o Claude Code (ponto de controle do Bloco 4, em parte)
- Feito: a parte do ponto de controle do Bloco 4 (issue #49) que não depende dos pacotes do semestre seguinte.
  - **`testes/regressao.mjs`:** a função `bloco4`, num aparelho limpo, com o relógio fixo em 19/12, às 10:00:
    - uma cópia sintética trazida pelo "Trazer dados": 20 sessões com nota de foco, 10 respostas e as avaliações da SEM0403;
    - as notas: a linha da disciplina, a média parcial 5,0, a nota necessária de 5,0 na P3 e, com uma lista nova pela tela, a média 5,57 e 4,0 na P3;
    - o estudo antes de cada prova: P1 com 8 h 17 em 10 dias, P2 com 5 h 23 em 7 dias e 60% em 10 respostas, P3 com 1 h 35;
    - o desempenho, com 60% de acerto subindo 40 pontos, os conteúdos e o caderno; a semana (6 h, 6 sessões e 5 dias de estudo) e dezembro (16 h 20, 19 sessões e 15 dias de estudo) nos resumos; o tempo de foco ideal em 40 a 55 min;
    - a cópia levada a um aparelho limpo, com a mesma média, a mesma tabela e o mesmo tempo de foco;
    - as 5 telas do Bloco 4 offline (no Chromium).
  - **`testes/varredura.mjs`:** importa também a cópia do Bloco 4, para as notas, o desempenho e o tempo de foco aparecerem cheios; a tela de notas passou a ser a da SEM0403.
  - **`testes/LEIAME.md`:** descreve os fluxos novos.
  - **Correção achada pela varredura:** no cronômetro e na sessão nova, com uma disciplina de nome longo escolhida no seletor (a SEM0403, a da última sessão), a página rolava 43 px de lado no WebKit a 360 px, apesar do `overflow-x: clip` do `body`: o texto da opção vazava do campo. `contain: paint` no `<select>` resolve, sem cortar o contorno de foco. O defeito era antigo e só apareceu agora, com a cópia do Bloco 4.
  - **Conferido:** a regressão passou nas 219 verificações, no WebKit com perfil de iPhone e no Chromium de 1280 px (33 do Bloco 4); o offline do Bloco 4 fica no Chromium, porque o WebKit do Playwright no Windows não recarrega offline. A varredura, nas 272 combinações, achou só o link "Júpiter Web", que já era permitido, depois da correção do seletor. A validação, o contraste e os testes passam.
  - **Comparação com o texto original da Letícia** (seção A e R01 a R39), num comentário da #49 e no PR: com o Bloco 4, ficam feitos R02, R06, R08, R09, R10, R12 e R19; o que falta tem etapa marcada no Bloco 5 e nos pacotes.
  - **Passo a passo do iPhone:** num comentário da #49.
- Decisões:
  - Os fluxos do Bloco 4 rodam num aparelho limpo, com uma cópia sintética, para as contas serem feitas à mão.
  - A única mudança no app é a correção do seletor; o resto do PR são testes e documentação. Ele cita a #49 sem fechá-la, como o #101 fez com a #43.
  - Esta branch saiu da `feat/foco` (#109).
- Próximo passo: a Letícia revisa do #104 ao #110 e testa no iPhone com o passo a passo da #49. O colega segue com o Bloco 5, a começar pela 5.1 (#55); a auditoria dos pacotes entra quando a outra sessão terminar o #50 a #54.

### 19/12/2026 · Colega, com o Claude Code (4.5, tempo de foco ideal)
- Feito: Bloco 4.5, a duração de sessão em que o foco e o acerto rendem mais (issue #48).
  - **`app/features/desempenho/foco.js`**, só lógica pura:
    - o rendimento de cada sessão vai de 0 a 1: a nota de foco do fim (1 a 5) e, com 3 respostas ou mais durante a sessão, a média dela com o acerto;
    - as sessões com nota de foco ficam em seis faixas de duração, com o rendimento médio e o erro-padrão de cada uma;
    - a partir de 15 sessões, a estimativa aponta a faixa de maior rendimento entre as que têm 3 sessões ou mais e a faixa provável: da menor à maior faixa que não dá para distinguir da melhor (a diferença cabe em 2,58 erros-padrão combinados, os 95% corrigidos para as 5 comparações);
    - quando todas as faixas comparáveis empatam, nenhuma se destaca; com uma só comparável, a tela diz que não há com o que comparar.
  - **O critério foi escolhido por simulação** (30 sementes, com 40 e com 80 sessões). Com 2 erros-padrão e só as faixas vizinhas, os dados sem pico davam uma faixa estreita e enganosa. Com 2,58:
    - com o pico montado em 47 min, a faixa provável contém os 47 min em todas as rodadas e nunca diz que nenhuma se destaca;
    - sem pico, todas empatam em 21 de 30 rodadas com 40 sessões e em 27 de 30 com 80.
  - **Tela:**
    - em Progresso, a linha "Seu tempo de foco ideal", com a estimativa numa frase;
    - a página `#foco`, com a faixa que rende mais em número grande, a faixa provável, as seis faixas nos eixos do desempenho ("a melhor" escrito no nome da faixa; "poucas para comparar" nas que têm menos de 3 sessões) e o texto que lembra que é uma estimativa das próprias sessões, e não uma regra.
  - **Também:** as classes do número grande com o rótulo ganharam nomes genéricos (`.numero-grande` e `.rotulo-numero`), porque as notas e o tempo de foco usam; os módulos na `CASCA` do `sw.js`, o `docs/DESIGN.md` §5, o README e a tela na varredura.
  - **Testes:** `foco.test.mjs` (20 verificações, com sessões simuladas por um gerador de semente fixa).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 64 verificações:
    - sem sessões, faltam 15;
    - com 40 sessões simuladas e o pico em 47 min, a estimativa "40 a 55 min" na linha do Progresso e no card, uma faixa marcada como a melhor e as faixas com as sessões, o foco e o acerto;
    - com 80 sessões sem pico, "nenhuma duração se destaca", sem número grande;
    - nenhuma rolagem lateral, alvos de 44 px e nenhum erro no console; o offline, no Chromium.

    A validação, o contraste, o teste do validador e os 22 arquivos de teste passam. A regressão passou nas 186 verificações. A varredura, nas 272 combinações (com a tela nova), achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R06, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências. O mínimo de 15 sessões é o proposto na issue.
- Decisões:
  - A estimativa usa as faixas de duração, e não uma curva, para ser fácil de explicar e de conferir.
  - O critério da faixa provável é 2,58 erros-padrão, escolhido por simulação.
  - Esta branch saiu da `feat/estudo-nota` (#108). Depois de cada merge da pilha, a seguinte é refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: a Letícia revisa na ordem #104 a #109. O colega segue com o ponto de controle do Bloco 4 (#49), na parte que não depende dos pacotes do semestre seguinte (#50 a #54, com a outra sessão do colega).

### 19/12/2026 · Colega, com o Claude Code (4.4, estudo × nota)
- Feito: Bloco 4.4, o estudo antes de cada prova ao lado da nota (issue #47).
  - **`app/features/desempenho/estudo-nota.js`**, só lógica pura: `estudoPorProva` pega cada avaliação com data da disciplina e soma o estudo nos dias antes dela, do dia seguinte à avaliação anterior com outra data (ou desde o começo) até a véspera: as horas, as sessões, os dias com estudo e o acerto nas questões da disciplina. O dia da prova não entra em nenhuma, porque não dá para saber se o estudo foi antes ou depois dela; duas avaliações no mesmo dia ficam com a mesma janela.
  - **Tela:** na página de notas, a seção "Estudo antes de cada avaliação", com uma tabela de verdade (a avaliação com a data, o estudo com os dias, o acerto com as respostas e a nota), que acompanha a edição das avaliações. O texto abaixo explica a janela e diz que os números ficam lado a lado para perceber padrões, mas não provam que um causou o outro. Sem avaliação com data, um convite para dar a data.
  - **Também:** a tabela no `componentes.css`, o módulo na `CASCA` do `sw.js`, o exemplo na vitrine, o `docs/DESIGN.md` §5 e o README.
  - **Testes:** `estudo-nota.test.mjs` (8 verificações, com as contas à mão).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 46 verificações, com o relógio fixo em 19/12, 6 sessões, 6 respostas e 4 avaliações sintéticas (P1 em 10/12: 3 h em 3 dias e 50% em 2 respostas; P2 e Trabalho em 18/12: 2 h em 1 dia e 50% em 4 respostas; P3 em 20/01, ainda sem estudo):
    - a tabela vazia e cheia, a legenda e os cabeçalhos com `scope`, o texto sem causa e efeito e a tabela que muda quando a P3 ganha nota;
    - nenhuma rolagem lateral, a tabela dentro do card e nenhum erro no console; o offline, no Chromium.

    A validação, o contraste, o teste do validador e os 21 arquivos de teste passam. A regressão passou nas 186 verificações. A varredura, nas 264 combinações, achou só o link "Júpiter Web", que já era permitido; numa rodada, a primeira tela teve um erro de conexão com o servidor local, que não se repetiu na rodada seguinte.
  - Comparado com R12, R19, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - A tabela fica na página de notas de cada disciplina, junto das avaliações.
  - O dia da prova não entra no estudo dela nem no da seguinte.
  - Esta branch saiu da `feat/resumos` (#107). Depois de cada merge da pilha, a seguinte é refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: a Letícia revisa na ordem #104 a #108. O colega segue com a 4.5 (#48).

### 19/12/2026 · Colega, com o Claude Code (4.3, resumos do dia, da semana e do mês)
- Feito: Bloco 4.3, os resumos de cada período (issue #46).
  - **`app/features/desempenho/resumos.js`**, só lógica pura:
    - `intervalo`: o dia, a semana de segunda a domingo e o mês pedidos na rota, com o anterior e o seguinte (que some enquanto o período não começa), a data inválida ou no futuro trocada por hoje e o título ("Semana de 14 a 20 de dezembro");
    - `resumo`: o tempo, as sessões, os dias de estudo com a meta da época (D12), o tempo por disciplina, as questões, as revisões (as tentativas com origem "revisao") e os conteúdos (as unidades lidas ou respondidas), contados no dia do aparelho.
  - **`app/ui/graficos.js`:** as barras da semana, com a meta de cada dia tracejada, e o mapa de calor do mês, com o número do dia e cinco tons (sem estudo, até metade da meta, abaixo da meta, meta cumprida e o dobro), o hoje com contorno e os dias por vir só com o contorno. SVG próprio, só com classes; o texto para o leitor de tela fica no `aria-label`.
  - **Tela:** em Progresso, a linha "Resumo do dia, da semana e do mês" ("Esta semana: 1 h 55, 4 sessões e 4 questões"); a página `#resumos/<dia|semana|mes>/<data>`, com a escolha do período, as setas, os números, o gráfico, o tempo por disciplina e os conteúdos, cada um com o link para a unidade ou a lista do bloco. Período vazio: "Nada registrado neste período. Pausas fazem parte." (D22).
  - **Também:**
    - o ícone de avançar em `app/core/util.js`;
    - um par novo no `contraste.py` (o número do dia no tom mais forte do mapa; 128 combinações);
    - os módulos na `CASCA` do `sw.js`, o exemplo na vitrine, o `docs/DESIGN.md` §5, o README e as três telas na varredura.
  - **Testes:** `resumos.test.mjs` (24 verificações, com as contas à mão, a virada do ano, fevereiro bissexto e a resposta das 23:30 no dia certo).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 106 verificações, com o relógio fixo em 19/12 e 5 sessões, 4 respostas e 1 leitura sintéticas:
    - a linha do Progresso; a semana (1 h 55, 4 sessões, 2 dias de estudo de 7, 4 questões com 2 certas e 2 revisões com 1 certa), sem a seta da semana seguinte, com 3 barras e 7 metas, o tempo por disciplina e os 2 conteúdos com os links;
    - a semana anterior, o dia de hoje (15 min, sem gráfico), o dia vazio com a frase sem culpa e o mês (2 h 15, 5 sessões e o mapa com 31 dias, 12 por vir e o hoje marcado);
    - alvos de 44 px, foco visível pelo teclado, nenhuma rolagem lateral e nenhum erro no console; o offline, no Chromium.

    A validação, o contraste, o teste do validador e os 20 arquivos de teste passam. A regressão passou nas 186 verificações; a da prática intercalada passou a esperar as questões, que entram depois do título (numa rodada, ela leu a lista ainda vazia). A varredura, nas 264 combinações (com as três telas novas), achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R05, R10, D22, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - A semana vai de segunda a domingo, como no resto do app, e a sessão conta no dia em que começou.
  - Os gráficos ficam em `app/ui/graficos.js`, como a árvore em `app/ui/arvore.js`, para a vitrine mostrá-los sem import circular.
  - Esta branch saiu da `feat/desempenho` (#106). Depois de cada merge da pilha, a seguinte é refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: a Letícia revisa na ordem #104, #105, #106 e #107. O colega segue com a 4.4 (#47).

### 19/12/2026 · Colega, com o Claude Code (4.2, desempenho nas questões)
- Feito: Bloco 4.2, o desempenho por conteúdo, matéria e nível (issue #45).
  - **`app/features/desempenho/desempenho.js`**, só lógica pura:
    - `acerto` e `tendencia`: a tendência compara as últimas k respostas com as k anteriores (k = 10, ou a metade com menos de 20; nada com menos de 8) e sobe ou cai a partir de 10 pontos;
    - `painel`: o geral, por nível e por disciplina (a estudada mais recentemente primeiro), com os conteúdos na ordem do pacote (os tópicos e, no fim, as listas dos blocos) e as pendentes do caderno de erros;
    - cada resposta conta, inclusive as repetidas nas Revisões, porque é nelas que a evolução aparece.
  - **Tela:**
    - em Progresso, a linha "Desempenho nas questões" ("60% de acerto em 10 respostas · subindo 40 pontos");
    - a página `#desempenho`, com os eixos (a porcentagem, a barra e as respostas) e a tendência escrita com a seta, em verde quando sobe e em âmbar quando cai; em cada disciplina, a linha do caderno de erros dela.
  - **Caderno de erros:** `#erros/<CÓDIGO>` abre na disciplina.
  - **Também:**
    - o `barra` da árvore passou para `app/ui/componentes.js`, para as duas telas usarem;
    - dois pares novos no `contraste.py` (a tendência sobre o card; 126 combinações);
    - os módulos na `CASCA` do `sw.js`, o exemplo na vitrine, o `docs/DESIGN.md` §5, o README e a tela na varredura.
  - **Testes:** `desempenho.test.mjs` (22 verificações, com as contas à mão).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 98 verificações. Os dados foram 10 respostas sintéticas na SEM0403, com as contas à mão: 6 de 10, subindo 40 pontos; N2 com 25%; "Fluidos e suas propriedades" com 80%, "Estática dos fluidos" com 33% e a "Lista da P1" com 50%; 1 pendente e 2 corrigidas no caderno.
    - o Progresso e o desempenho, vazios e cheios; as barras, a tendência e o caderno aberto pela disciplina;
    - alvos de 44 px, foco visível pelo teclado (no Chromium: no Safari, a tecla Tab só passa pelos links com Option+Tab), nenhuma rolagem lateral e nenhum erro no console; o offline, no Chromium.

    Com uma disciplina só, a página do caderno é curta e não chega a rolar até ela; a rolagem aparece quando houver erros em mais de uma disciplina. A validação, o contraste, o teste do validador e os 19 arquivos de teste passam. A regressão passou nas 186 verificações, e a varredura, nas 240 combinações, achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R02, R09, R19, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - O conteúdo é o tópico do pacote; as questões só de um bloco ficam em "Lista da P1".
  - Nada novo é gravado: o painel sai da loja `tentativas`.
  - Esta branch saiu da `feat/notas-e-media` (#105), que saiu da `fix/regressao-no-ar` (#104). Depois de cada merge, a seguinte é refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: a Letícia revisa na ordem #104, #105 e #106. O colega segue com a 4.3 (#46).

### 19/12/2026 · Colega, com o Claude Code (4.1, notas e média)
- Feito: Bloco 4.1, as notas e a média com a nota necessária (issue #44). A SEM0172 segue na outra sessão do colega (PR #103), e esta pegou o Bloco 4, para as duas não se cruzarem.
  - **`app/features/notas/notas.js`**, só lógica pura:
    - `situacao`: a média ponderada das avaliações com nota; nas que faltam, a nota necessária (igual em todas) para a média final chegar à meta e a maior média possível, com 10 em todas;
    - `frases`: a frase do card e a linha curta da página da disciplina, sem culpa quando a meta já não dá para alcançar;
    - a média nunca aparece maior do que é (corta na segunda casa), e a nota necessária nunca aparece menor (sobe na primeira casa);
    - `lerAvaliacao`: lê o formulário (número com vírgula, nota em branco até sair, data opcional) e diz o que corrigir.
  - **Tela:**
    - na página da disciplina, a linha "Notas e média", com a situação numa frase ("Média parcial 5,0 · precisa de 5,0 na próxima");
    - a página `#notas/<CÓDIGO>`: a média em número grande, a frase da nota necessária, as avaliações (cada uma abre para editar ou apagar), "Adicionar avaliação" e a meta, que grava ao sair do campo.
  - **Dados:** a loja `notas` (banco na versão 6), no "Levar meus dados". A meta fica no registro da disciplina (`notaMinima`), e o `juntar` do catálogo passa a trazê-la.
  - **Também:**
    - o aviso da página da disciplina, que ainda dizia que as questões e as revisões chegavam no Bloco 3, agora fala só dos vídeos (Bloco 5);
    - os dois módulos na `CASCA` do `sw.js`, o exemplo na vitrine `#componentes`, o `docs/DESIGN.md` §5, o README e a tela na varredura.
  - **Testes:** `notas.test.mjs` (29 verificações, com o exemplo feito à mão: P1 = 4,0 e P2 = 6,0, de peso 3, pedem 5,0 na P3, de peso 4) e a loja nova no `backup.test.mjs`.
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 124 verificações:
    - três avaliações, uma sem nota; a meta 7 (precisa de 10,0), a 8 (fora de alcance) e uma inválida; a nota 11 barrada;
    - editar, apagar e recarregar; a cópia com as notas, a lápide e a meta; a linha da disciplina;
    - alvos de 44 px, foco visível pelo teclado, nenhuma rolagem lateral e nenhum erro no console; o offline, no Chromium.

    A validação, o contraste (122 combinações), o teste do validador e os 18 arquivos de teste passam. A regressão passou em 185 das 186 verificações: a que falhou é a da prática intercalada que o #104 corrige (a unidade 01 aparecia 4 vezes em 6, e a repetição era inevitável). A varredura, a 360 e a 1280 px, achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R08, R12, o `docs/PLANO.md` e o `docs/DESIGN.md`: uma escolha para a Letícia, no PR (a página de notas no lugar de uma aba).
- Decisões:
  - A meta é de cada disciplina, com o padrão 5,0.
  - A média é ponderada pelos pesos. Uma regra com condição (como a nota dos trabalhos só entrar com a média das provas acima de 5) fica de fora até uma disciplina pedir.
  - Esta branch saiu da `fix/regressao-no-ar` (#104), por causa do `ANDAMENTO.md` e do `docs/historico.md`. Depois do merge do #104, ela é refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: a Letícia revisa o #104 e depois este PR, e decide a escolha. O colega segue com a 4.2 (#45).

### 19/12/2026 · Colega, com o Claude Code (regressão no ar e SEM0172: Raio-X e blocos P1 e P2)
- Feito: o passo 1 da fila (a regressão e a varredura no site no ar) e as duas primeiras partes da #50, a SEM0172 Vibrações Mecânicas.
  - **No site no ar**, depois do merge do #100, do #101 e do #102:
    - a regressão passou em 184 das 186 verificações na primeira rodada. As duas falhas eram do próprio teste:
      - a Teoria lida antes de chegar pela rede;
      - a prática intercalada cobrada sem repetir a unidade, mesmo quando a questão sorteada da lista deixava só duas unidades e a repetição era inevitável;
    - corrigidas no `testes/regressao.mjs` (este PR), a regressão passou nas 186;
    - a varredura, a 360 e a 1280 px, achou só o link "Júpiter Web", que já era permitido.
  - **SEM0172, no PR #103, em rascunho:**
    - **Fontes (D40 e D44), todas fora do projeto:** o Rao, *Mechanical Vibrations*, 5ª ed., e a pasta de Vibrações do acervo "Ciclo final" que a Letícia trouxe.
    - **Raio-X, edição 2:** feito sobre 21 provas das duas linhas de professor, de 2007 a 2025, mais a lista, o projeto e o formulário. O público está na #50; o completo, fora do repositório, vai para a pasta do Drive (D42). Achados novos:
      - a linha mais recente é a do primeiro semestre, com duas ou três provas;
      - o absorvedor dinâmico está em 4 das 6 segundas e terceiras provas dessa linha;
      - dois arquivos do acervo estavam na pasta da outra linha.
    - **Bloco P1 (1 grau de liberdade), tópicos 1 a 4:**
      - 17 unidades, 69 questões (3 discursivas) e 41 figuras;
      - o resumo e a lista da P1;
      - o `fontes.md` e o `verificacao.py`, que confere no SymPy 172 contas escritas e as 47 respostas numéricas.
    - **Bloco P2 (N graus de liberdade, vibração livre), tópico 5, a partir dos cap. 5 e 6 do Rao:**
      - 7 unidades: as equações do movimento e o acoplamento, Lagrange, as frequências e os modos, o modo de corpo rígido, a resposta livre com a ortogonalidade, os autovalores complexos e o amortecimento proporcional, e o que os modos dizem (nós, excitação e medição);
      - 31 questões (2 discursivas) e 13 figuras novas;
      - o resumo e a lista da P2;
      - o `verificacao.py` passou a conferir também a P2: as matrizes tiradas das energias, a equação do pêndulo sem linearizar, a ortogonalidade, o sistema solto, os autovalores complexos e o amortecimento proporcional. Agora são 222 contas escritas, 63 respostas numéricas e 5 discursivas.
    - **App:** os títulos passam a quebrar palavras longas (`overflow-wrap` e `hyphens` no `base.css`), porque "Transmissibilidade" não cabia no título a 360 px.
    - **Conferido:**
      - no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 161 verificações, nas 24 unidades e nos resumos e listas dos dois blocos: as fórmulas, as figuras, as questões, nenhuma rolagem lateral, uma resposta gravada e o offline;
      - toda fórmula destacada cabe em 360 px;
      - a validação, o contraste e os testes passam; na branch do #103, a regressão passou nas 186 verificações, e a varredura, com 35 telas, achou só o link "Júpiter Web".
  - Comparado com o `docs/PLANO.md`, os requisitos (R13, R16, R17 e R19) e as D40 a D44: sem divergências. Duas escolhas da SEM0172 ficam no PR #103.
- Decisões:
  - A correção da regressão vai num PR à parte, para entrar logo. O #103 fica só com a SEM0172.
  - A passagem de bastão desta sessão vai neste PR, porque o #103 ainda vai ficar em rascunho por algumas sessões.
  - O pacote da SEM0172 cresce bloco a bloco na mesma branch: a validação pede que todo bloco tenha unidades, então os tópicos 6 a 8 entram junto com as unidades deles.
  - O isolamento fica na P1, junto da vibração forçada de 1 grau de liberdade, e o absorvedor dinâmico vai para a P3, como cobram as provas.
- Próximo passo: a Letícia aprova este PR. O colega segue no #103 com a P3 e a Parte extra e tira o PR do rascunho no fim. O Raio-X completo vai para a pasta do Drive quando o colega confirmar.

### 19/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (ponto de controle do Bloco 3 concluído)
- Feito: o fechamento do ponto de controle do Bloco 3.
  - **Teste no iPhone:** a Letícia testou com o passo a passo da #43 e contou que funcionou. A #43 foi fechada, e os critérios de aceite da #42 e da #43 foram marcados.
  - **D04:** a Letícia escolheu a opção A, que o app já seguia: as questões que o Claude cria ficam na conversa de lá. A confirmação entrou na D20, que já substituía a D04, e o passo 9 dela saiu da lista.
  - **README:** o "A seguir" ficou sem o teste do ponto de controle.
  - Este `ANDAMENTO.md`: a fase passa a ser a dos pacotes do semestre seguinte; o passo 3 da Letícia lembra a parte do Dia 2 do roteiro, e o passo 1 do colega fica só com a regressão no site no ar.
- Decisões: a opção A da D04, da Letícia.
- Próximo passo: o colega revisa e aprova este PR, roda a regressão e a varredura no site no ar e segue com a SEM0172 (#50).

### 19/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (revisão do #99, do #100 e do #101)
- Feito: a revisão e o merge dos três PRs do colega, a pedido da Letícia, procurando inconsistências antes de aprovar.
  - **Conferido:** a validação, o contraste, o teste do validador e os 17 testes; a regressão nova inteira no Chrome a 1280 px (os fluxos do Bloco 2 e do Bloco 3, com o offline); a varredura nas 28 telas a 360, 390 e 1280 px, claro e escuro, que achou só o link "Júpiter Web", já permitido; e o "Levar ao Claude" à mão a 360 px, claro e escuro. Nenhum erro no app.
  - **#100 (3.7):** aprovado e mesclado como estava.
  - **#101 (ponto de controle):** refeito sobre a `main` depois do merge do #100, com `git rebase --onto`, sem mudar o conteúdo. Mesclado sem fechar a #43, que espera o teste da Letícia no iPhone. Este `ANDAMENTO.md` ficou com o estado depois dos merges, o passo 3 da Letícia sem o "só aprove depois do teste" e a divergência da D04 como passo 9 dela.
  - **#99 (README):** ganhou o "Levar ao Claude" e o Cantinho do Vitor no que já está pronto, o "A seguir" sem a 3.7, os testes no "Como contribuir" e o endereço e o iPhone em parágrafos separados.
- Decisões: o #101 entrou antes do teste no iPhone, a pedido da Letícia; por isso o PR passou a citar a #43 sem fechá-la.
- Próximo passo: a Letícia testa no iPhone com o roteiro da #43 e decide a D04 (passo 9 dela). O colega corrige o que ela apontar e segue com a SEM0172 (#50).

### 18/12/2026 · Colega, com o Claude Code (ponto de controle do Bloco 3)
- Feito: o ponto de controle do Bloco 3 (issue #43).
  - **`testes/regressao.mjs`:** a função `estudo`, num aparelho limpo, com o pacote da SEM0403 e o relógio fixo às 10:00 de 1/12 a 3/12:
    - a Teoria em três blocos;
    - uma sessão do cronômetro em que a pessoa lê a unidade 01, responde três questões (uma errada), usa o "Levar ao Claude" antes e depois de conferir, marca um item do "Sei fazer?" e responde uma questão da lista;
    - o card "Sessão salva", com os números batendo com os registros, e "Sua árvore cresceu";
    - no dia seguinte, a linha das Revisões em Hoje, as 4 questões com a escada (a errada amanhã e as outras em 3 dias), a prática intercalada, o caderno com a pendente e a corrigida e o "Levar ao Claude" no caderno;
    - o portal do cantinho, que esconde as abas e não mexe na semana;
    - a cópia num aparelho limpo, com a mesma fila em 3/12, o "Sei fazer?" marcado, a leitura e a árvore;
    - 8 telas do Bloco 3 abrindo offline.

    A regressão grava também uma cópia sintética do Bloco 3, com leituras e tentativas da véspera.
  - **`testes/varredura.mjs`:** importa essa cópia depois da v0.5, para as Revisões, a prática, o caderno e a árvore aparecerem cheios nas 28 telas.
  - **`testes/LEIAME.md`:** descreve os fluxos novos.
  - **Conferido:**
    - a regressão passou nas 186 verificações, no WebKit com perfil de iPhone e no Chromium de 1280 px (119 do Bloco 2 e 67 do Bloco 3);
    - a varredura, em 224 combinações, achou só o link "Júpiter Web", que já era permitido;
    - a validação, o contraste e os 17 testes passam.

    O offline fica no Chromium, porque o WebKit do Playwright no Windows não recarrega offline.
  - **Comparação com o texto original da Letícia** (seção A e R01 a R39), item por item, num comentário da #43 e no PR:
    - o Bloco 3 cobre o que prometia;
    - o que falta tem etapa marcada nos Blocos 4 e 5 e nos pacotes.
  - **Passo a passo do iPhone:** num comentário da #43.
- Decisões:
  - Os fluxos do Bloco 3 rodam num aparelho limpo, separados dos do Bloco 2, para as contas da escada e do resumo serem feitas à mão.
  - Nenhuma mudança no app: o PR só traz testes e documentação.
  - Divergência nova, no PR, para a Letícia decidir: a D04 previa que as questões geradas pelo Claude entrassem no app com o selo "não verificada"; desde a D20, elas ficam na conversa do Claude.
  - Esta branch saiu da `feat/copiar-prompt` (#100), porque a regressão confere o "Levar ao Claude".
- Próximo passo: a Letícia pediu o merge do #99, do #100 e deste PR em 19/12, antes do teste no iPhone; a #43 fica aberta até ela testar com o passo a passo e contar como foi. O colega corrige o que ela apontar, roda a regressão no site no ar e segue com a SEM0172 (#50).

### 18/12/2026 · Colega, com o Claude Code (3.7 e README)
- Feito: Bloco 3.7, o "Copiar prompt" (issue #42), e o README atualizado (PR #99).
  - **`app/features/questoes/prompt.js`**, só lógica pura: `montarPrompt` escreve o texto para colar no Claude:
    - a disciplina, a unidade, o nível, o enunciado e as alternativas (ou a unidade da resposta);
    - a resposta dada: a alternativa, o número com vírgula ou, na discursiva, os critérios cumpridos e os que faltaram;
    - a resposta certa e a resolução, só depois de conferir; antes, o texto pede para o Claude não entregar a resposta final;
    - um dos três pedidos da issue, e o aviso de que as fórmulas estão em LaTeX.
  - **Tela:** a seção recolhida "Levar ao Claude", no fim de cada card de questão (pelo `montarQuestoes`: Teste-se, Revisões, prática e lista do bloco) e de cada questão do caderno de erros, que agora guarda a última resposta errada.
    - A cópia acontece no próprio toque, sem `await` antes, porque o Safari só copia assim; os nomes da disciplina e da unidade são carregados quando as questões abrem.
    - O retorno "Copiado: …" fica num `role="status"`. Se a cópia falhar, o texto aparece num campo já selecionado.
  - Exemplo na vitrine `#componentes`; `prompt.js` na `CASCA` do `sw.js`.
  - **Testes:** `prompt.test.mjs` (12 casos) e um caso novo no `pratica.test.mjs`.
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 86 verificações:
    - recolhido no início, nenhuma chamada de rede ao copiar e o retorno visível;
    - o texto antes de conferir, sem a resposta, e depois, com a certa e a resolução, na escolha, no número e na discursiva;
    - o caderno com a última resposta errada;
    - a cópia recusada, com o texto selecionado;
    - alvos de 44 px, nenhuma rolagem lateral e o caderno offline.

    A regressão passou nas 119 verificações, e a varredura achou só o link "Júpiter Web", que já era permitido. A cópia de verdade no iPhone fica para a Letícia, como pede o aceite.
  - Comparado com R04, R17, D20 e o `docs/DESIGN.md` §5: sem divergências.
- Decisões:
  - Três pedidos fixos, sem campo de pedido livre: o texto copiado pode ser editado no Claude antes de enviar.
  - A seção fica recolhida, para não pesar no card.
- Próximo passo: a Letícia aprovou o #99 e este PR em 19/12; a cópia no iPhone, no Safari e no app instalado, está nos passos 4 a 6 do roteiro da #43. O colega segue com o ponto de controle do Bloco 3 (#43).

### 18/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (SEM0403 em blocos, #93)
- Feito: a #93, a SEM0403 revista com o Hibbeler e organizada em blocos de prova, a partir do acervo da disciplina que a Letícia trouxe (provas, listas e testes antigos, o livro e a playlist das aulas).
  - **Raio-X, edição 2:** feito sobre o acervo maior; o completo na pasta do Drive (D42), com o índice e o texto para o Claude atualizados, e o público na #38.
  - **Blocos** no `pacote.json`: P1 (tópicos 1 a 3), P2 (4 e 5) e P3 (6 a 9). Os resumos `blocos/p1.md` a `p3.md` seguem o Raio-X; as listas `blocos/p1.json` a `p3.json` têm 21 questões novas (q79 a q99), que juntam assuntos como a prova, 6 delas discursivas.
  - **Unidade 26**, viscosidade em folgas finas (pistão, mancal, disco, embreagem e cone e placa), no tópico 1, com as questões q76 a q78: o Raio-X mostra esse assunto em todas as P1.
  - **Notação do livro:**
    - $S$ para a densidade relativa;
    - $\bar h$, $\bar y$, $\bar I_x$ e o centro de pressão $P$;
    - $h_{\text{bomba}}$ e $h_{\text{turb}}$, e $V_{f/sc}$ no volume de controle móvel;
    - $F_A$ e $C_A$ de arrasto, $F_S$ e $C_S$ de sustentação, $A_p$ e $C_{Af}$;
    - $M$ para o torque, e sen e tg.

    O rendimento continua $\eta$ (o livro escreve $\varepsilon$, que no pacote é a rugosidade); a unidade 14 e o resumo da P2 avisam.
  - **Unidades revistas:**
    - 13: a série de pás, a potência máxima e a velocidade no fim da queima do foguete;
    - 23: o atrito numa placa com a camada limite turbulenta;
    - 02, 06 e 19: os nomes no livro, as linhas de energia e piezométrica e o elemento de fluido;
    - 24 e 25: a notação do arrasto e da sustentação.
  - **Figuras (D43):** 38 novas, 56 ao todo. Ganharam figura as 32 questões das unidades que dependiam de uma geometria, de um sistema ou de um gráfico, as questões dos blocos que pedem figura e as 5 unidades que estavam sem. Os rótulos das figuras antigas seguem a notação nova.
  - **Leitor:** um nível de lista dentro de um item, para o resumo mostrar, em cada fórmula, quando usar e as hipóteses. Entrou no #97, que é a base desta branch.
  - **`verificacao.py`:** lê também as questões dos blocos. Confere no SymPy as fórmulas da unidade 26 (com o perfil da coroa resolvido), das pás, do foguete e do viscosímetro de cilindros, as fórmulas escritas nos resumos e as respostas novas: 140 contas escritas, 52 respostas numéricas e 21 discursivas.
  - **`fontes.md`:** a edição do Hibbeler, a seção de cada unidade, a notação e os blocos.
  - **Varredura:** ganhou a unidade 26, os resumos da P1 e da P3 e a lista da P2.
  - **Conferido:** no Chrome a 360 px (claro e escuro) e a 1280 px:
    - as 26 unidades e as 51 questões das listas com as figuras desenhadas, as fórmulas sem erro e nenhuma rolagem lateral (nos resumos e nas listas, também a 320 px);
    - uma questão da P1 respondida, gravada como `bloco-p1` com origem `lista`;
    - offline, depois da primeira visita à disciplina, os resumos, as listas e a unidade 26 abrem com as figuras.

    A validação, o contraste, o teste do validador e todos os testes passam. A regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
- Decisões:
  - A ordem dos tópicos segue o programa e as provas (Bernoulli na P1), e não a do livro (Bernoulli no cap. 5).
  - O rendimento continua $\eta$.
  - Couette entre cilindros e as duas camadas entre placas, que o Raio-X mostra na P3, entram por enquanto numa questão (q94) e no resumo. Uma unidade própria fica para a Letícia decidir, no PR.
  - A playlist das aulas ficou na #55 (5.1, vídeos).
  - Esta branch saiu da `feat/blocos-de-prova` (#97). Depois do merge do #97 (squash, em 18/12), foi refeita sobre a `main` com `git rebase --onto`, sem mudar o conteúdo.
- Próximo passo: o Vitor aprovou o #97 e este PR em 18/12, e o Claude do Projeto fez o merge dos dois, a pedido da Letícia. A Letícia confere no iPhone e decide as quatro escolhas do PR #98 (passo 8 dela). O colega segue com a 3.7 (#42).

### 18/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (3.9)
- Feito: a 3.9, os blocos de prova (issue #92, D41 e D43). A Letícia trouxe o acervo da disciplina e pediu a aba da SEM0403 feita a partir dele; a 3.9 vem primeiro, porque a #93 usa o formato.
  - **Formato** (`conteudo/LEIAME.md`): `blocos` no `pacote.json` (`id`, `titulo`, `nome` e os números dos `topicos`); o resumo em `blocos/<id>.md`, com as seções "O que cai na prova", "Conceitos-chave", "Fórmulas", "Armadilhas" e "Sei fazer?", nesta ordem, e os itens `- [<unidade>] texto`; as questões só do bloco em `blocos/<id>.json`; e o campo `figura` (`arquivo` e `descricao`) em qualquer questão.
  - **`app/features/blocos/blocos.js`**, só lógica pura: os blocos do pacote, o bloco de cada unidade, o resumo em seções e os itens do "Sei fazer?" (com uma chave estável, FNV-1a do texto), a marca na loja `checklist`, as candidatas da lista e a seção do bloco na Teoria. As questões só do bloco gravam a unidade `bloco-<id>` e aparecem como "Lista da P1" nas Revisões, na prática e no caderno.
  - **`app/features/blocos/tela.js`:** `#resumo/<CÓDIGO>/<bloco>` e `#lista/<CÓDIGO>/<bloco>`. A lista usa a `sessao` da 3.5 (primeiro as erradas da última vez, sem a mesma unidade em seguida), 6 de cada vez, com origem `"lista"`.
  - **Também:**
    - a Teoria agrupada por bloco e o card "Fim da P1" no leitor (`leitor/tela.js`);
    - o `pastaPacote` passou para `leitor/pacote.js`, e o desenho das figuras, para `leitor/figuras.js`, que as questões também usam;
    - o `baixarPacote` baixa os resumos, as questões dos blocos e as figuras das questões, para abrir offline;
    - a loja `checklist` (banco na versão 5) no backup;
    - os três módulos na `CASCA` do `sw.js`; um par novo no `contraste.py` (122 combinações);
    - exemplos na vitrine `#componentes`; o `docs/DESIGN.md` §5.
  - **Validação** (`ferramentas/pacote.py`): os blocos (todo tópico em um bloco só), o resumo (as cinco seções na ordem, as figuras e os itens apontando para unidades do bloco), as questões só do bloco e as figuras das questões. O `validar_teste.py` passou de 27 para 40 erros barrados e confere também o pacote sem blocos.
  - **Testes:** `blocos.test.mjs` (16 verificações); a loja nova no `backup.test.mjs`; o `pacotes.test.mjs` compila também as fórmulas dos blocos.
  - **Conferido:** no Chrome a 360 px (claro e escuro) e a 1280 px, com um pacote sintético (a SEM0403 com blocos só na resposta do servidor):
    - a Teoria em três blocos com os links;
    - o resumo com as cinco seções, as fórmulas e a figura;
    - o "Sei fazer?" marcando, voltando marcado e desmarcando;
    - a lista com 10 questões, a do bloco com figura, a resposta gravada como `bloco-p1` com origem `lista` e "Mais 4";
    - o "Fim da P1" na última unidade da P1;
    - nenhuma rolagem lateral, alvos de 44 px e nenhum erro no console.
  - Comparado com a D21, a D22, a D27, a D41, a D43 e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - O resumo é um arquivo por bloco, `blocos/<id>.md`, com as seções fixas, para o colega escrever no mesmo Markdown das unidades e a validação conferir a ordem.
  - O "Sei fazer?" guarda as marcas numa loja nova, e não no aparelho, para irem junto no backup.
  - A lista mostra 6 questões de cada vez, como a prática, e não o bloco inteiro numa página.
- Próximo passo: o Vitor aprovou este PR em 18/12, e o merge entrou junto com o da #93.

### 17/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (Cantinho do Vitor)
- Feito: o Cantinho do Vitor (issue #95, D45), a pedido da Letícia: uma área do Vitor como um apêndice, em que se entra como por um portal para outro mundo, com a personalidade dele (calmo, sereno e quieto), leitura, música e o gato, o Nego Nei.
  - **Portal:** o card "Cantinho do Vitor" em **Estudar** leva a `#vitor`. Uma rota com `mundo` põe `data-mundo` no `<body>`: os tokens do app apontam para a paleta do cantinho e a barra das abas some (`app/core/rotas.js`). "Abrir o app no cantinho, neste aparelho" faz o app abrir ali quando não há hash.
  - **`app/features/cantinho/cena.js`:** a biblioteca em pixel art, um SVG de 180 × 232 pixels só de retângulos. Madeira, a luminária pendente com o cone de luz amarela, a janela em arco com a chuva, a hera, o globo e a trompa, a flauta na parede, a partitura, o clarinete, a luminária verde, os livros deitados, a caneca com vapor e a vitrola. O Nego Nei (frajola) dorme sobre o livro aberto, com a coleira vermelha, a plaquinha dourada e o nome bordado no pano da mesa, a partir dos dados. A estante atrás dele tem uma prateleira por etapa, com a plaquinha do número, e um livro por marco feito; a largura dos livros divide a prateleira pelos marcos da etapa.
  - **`app/features/cantinho/trilha.js`**, só lógica pura: o progresso (a etapa atual e o próximo marco), a estante, as sessões do cronômetro do cantinho (começar, pausar, encerrar e guardar, com a duração que só diminui) e a conferência do formato.
  - **`app/features/cantinho/musica.js`:** a música gerada no Web Audio, sem arquivo nem internet: lo-fi (piano elétrico FM, chiado e batida), o Prelúdio em Dó maior, BWV 846, de Bach (compassos 1 a 19, domínio público), um noturno para flauta e uma bossa de violão de nylon (Karplus-Strong), compostos para o app, mais chuva, lareira e ruído marrom; troca suave, volume e `navigator.audioSession.type = "playback"` para o iPhone tocar mesmo no silencioso. Nada toca sozinho, e sair do portal desliga o som.
  - **`app/features/cantinho/tela.js`:** `#vitor` (a cena com o selo de livros e o crachá com as horas, áreas tocáveis na estante, no gato e na vitrola, o card "Agora" e os atalhos), as folhas da estante, da prateleira (marcos e volumes), do volume e da música; `#vitor/trilha` (as quatro etapas, com as referências, os links e os marcos) e `#vitor/estudar` (o cronômetro do cantinho, que pergunta no fim se algum marco terminou).
  - **Conteúdo:** `conteudo/cantinhos/vitor/` com o `cantinho.json`, a trilha `EDPOO.json` (4 etapas, 12 referências e 91 marcos, com os links e as edições conferidos em 17/12) e o `fontes.md`.
  - **Dados:** a loja `cantinho` (banco na versão 4), no "Levar meus dados", separada da constância, da árvore e do Progresso.
  - **Visual:** a direção "Biblioteca aconchegante" (`docs/DESIGN.md` §8), com os tokens `--vit-*` em `tokens.css` e os estilos em `app/ui/cantinho.css`. O `contraste.py` passou a ler as cores de um valor só e ganhou 18 pares do cantinho (120 combinações).
  - **Testes:** `cantinho.test.mjs` (34 verificações, com a harmonia do prelúdio conferida compasso a compasso) e a loja nova no `backup.test.mjs`; a casca do `sw.js` ganhou os 7 arquivos, e a varredura, as três telas.
  - **Conferido:** no Chrome a 360 e a 1280 px, claro e escuro: o fluxo inteiro (portal, estante, três marcos, música, trilha, sessão de 25 min com um marco, crachá e saída do portal) passou, e o Progresso continua sem a sessão do cantinho. Cada música e cada som de fundo, renderizados offline por 10 s: picos de 0,10 a 0,51, sem silêncio no meio e sem valor inválido. A regressão passou (61 verificações), e a varredura achou nas telas novas só alvos de 44 px medidos durante a animação de entrada, que agora não muda mais o tamanho. O WebKit não roda neste ambiente: a conferência no iPhone fica com a Letícia.
  - Comparado com o pedido da Letícia, o `docs/PLANO.md` e o `docs/DESIGN.md`: a área nova, a paleta própria e o movimento contínuo são decisões dela, registradas na D45.
- Decisões:
  - D45.
  - O estudo do cantinho fica no mundo dele: não entra na constância, na árvore nem no Progresso.
  - A música é gerada pelo app, em vez de arquivos de áudio: não pesa no repositório, abre offline e não tem direitos autorais. Como "MPB sem direitos" não existe, a bossa é uma composição original no estilo.
  - A marca do Nego Nei, por enquanto, é a coleira vermelha com a plaquinha dourada e o nome bordado no pano; se o Nego Nei de verdade tiver outra marca, a troca é só no desenho.
- Próximo passo: o Vitor aprovou o PR #96 em 17/12; a Letícia faz o merge e confere no iPhone (passo 7 dela). O colega segue com a 3.7 (#42).

### 13/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (livros, provas, blocos, Raio-X e figuras)
- Feito: as decisões da Letícia sobre de onde vem o conteúdo dos pacotes e como ele se organiza.
  - **De onde veio a teoria da SEM0403:** do conhecimento geral do modelo, na ordem do programa do Júpiter, com o livro só como referência de capítulo no `fontes.md`; o N4 calibrado pelo Raio-X.
  - **D40:** o conteúdo passa a sair do livro do professor, que o colega anexa no Claude dele, guardado fora do projeto. O `.gitignore` ignora `livros/` e os formatos de e-book, e o `validar.py` barra os e-books, como já barrava PDF.
  - **D41:** blocos de prova, com o resumo em lista e a lista do bloco no fim de cada um. Etapa nova: 3.9 (#92).
  - **Issues:** a #92 (3.9) e a #93 (a SEM0403 revista com o Hibbeler, em blocos). As #50 a #54 ganharam o livro do professor e os blocos de cada disciplina, pelo Raio-X, sem link para arquivo de livro.
  - **D42:** a pasta privada "Raio-X da Letícia · app de estudos", no Drive da Letícia, com o índice, os seis Raio-X do semestre seguinte em PDF e um arquivo de texto com os seis, para o Claude ler de uma vez, com as notas do acervo. Os materiais das conversas anteriores (SET0184, SEM0169, SEL0410 e SMA0304) estão listados no índice; a Letícia salva os PDFs. O `CLAUDE.md` traz o link e as regras.
  - **D43:** figura em toda questão que dependa de uma geometria, de um sistema ou de um gráfico. A #92 ganhou o campo da figura na questão e um diagrama dos blocos; a #93, as figuras da SEM0403 (nenhuma das 75 questões tem, e 5 unidades estão sem); as #50 a #54, o critério e o link da pasta.
  - **D44:** o colega anexa também as provas antigas e as listas, fora do projeto, e faz o Raio-X das disciplinas novas; os seis já feitos ficam como base. O `.gitignore` ignora `provas/` e `listas/`, e o `CLAUDE.md` avisa que fotos de prova ficam fora do projeto, porque a validação não barra imagens.
  - **Correção:** o Raio-X da #38 dizia que o Potter e Wiggert não estava no programa. Está, como complementar, junto com o Brunetti; o comentário foi corrigido, e os dois entraram no `fontes.md` da SEM0403.
  - **Conferido:** a validação e o teste do validador passam. Comparado com o `docs/PLANO.md` e os requisitos: a 4.3 continua sendo o resumo de atividade (R10); o resumo do bloco é novo, por isso a D41.
- Decisões:
  - D40, D41, D42, D43 e D44.
  - Este PR saiu da branch do #91, por causa do `ANDAMENTO.md` e do `docs/DECISOES.md`. Depois do merge do #91 (squash, em 14/12), foi refeito sobre a `main` com `git rebase --onto`, sem mudar o conteúdo: os conflitos vinham só do commit do #91, que a `main` já tinha pelo squash.
- Próximo passo: o colega revisa e aprova este PR; depois segue com a #42, a #92 e a #93. A Letícia confere a árvore no iPhone, dá ao colega acesso às provas e listas, confirma no Moodle o livro da SEL0404, diz o professor da turma em cada disciplina e salva os PDFs antigos na pasta do Drive (passos 2, 4, 5 e 6 dela).

### 13/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (3.8)
- Feito: a árvore da constância (issue #90, D39), a pedido da Letícia: algo que ajude no compromisso e na motivação, com um broto que vira árvore e dá frutos conforme a constância, o foco e os acertos.
  - **`app/features/arvore/crescimento.js`**, só lógica pura:
    - os dias de estudo (D12, com a meta da época), somados, sem exigir sequência, decidem o estágio: semente, broto (1), muda (3), arvoreta (7), árvore jovem (14), árvore (30), árvore adulta (66) e árvore frondosa (100);
    - as horas de foco (o tempo do cronômetro) dão folhas, com marcos em 1, 5, 10, 25, 50, 100 e 200 h;
    - os acertos, no máximo um por questão por dia, dão flores (marcos em 10, 50, 100, 250, 500 e 1000);
    - cada questão que a escada de revisões já levou ao degrau de 14 dias dá um fruto (marcos em 1, 5, 10, 25, 50 e 100);
    - os marcos com o dia em que chegaram, o próximo marco de cada eixo, o texto do que falta e os marcos ainda não vistos.
  - **`app/ui/arvore.js`:** o desenho em SVG, com os oito estágios. As folhas, flores e frutos ficam em posições sorteadas com semente fixa, então ganhar uma folha não move as outras. Só classes `.arv-*` com tokens; rótulo para o leitor de tela.
  - **`app/features/arvore/tela.js`:** o card no topo de Progresso; a página `#arvore`, com a árvore, os quatro eixos com a barra até o próximo marco, as regras e a história; e a linha "Sua árvore cresceu", em Hoje e na tela "Sessão salva" da 3.6, que some quando a página é aberta.
  - **`app/features/revisoes/escada.js`:** cada cartão passa a dizer quando chegou pela primeira vez a cada degrau (`alcancou`), para o fruto ficar mesmo depois de um erro.
  - **Também:** a rota `#arvore` (e na varredura), os três módulos na `CASCA` do `sw.js`, os oito estágios na vitrine `#componentes`, dois pares novos no `contraste.py` (o tronco sobre o card e as folhas sobre a copa), a D39 e a 3.8 no `docs/PLANO.md` e no `docs/DESIGN.md`.
  - **Testes:** `arvore.test.mjs`, com 42 verificações e contas à mão.
  - **Conferido:** no Chrome a 360 e a 1280 px, claro e escuro, com dados sintéticos: a vitrine, Progresso, `#arvore` e a linha em Hoje, sem rolagem lateral e sem erro no console. Num aparelho limpo, uma sessão de 40 min com a meta de 30 mostra "1 dia de estudo: virou broto" na tela "Sessão salva"; a linha continua até abrir `#arvore` e depois some, ali e em Hoje. A validação, o contraste e todos os testes passam. A regressão passou no Chromium a 1280 px (61 verificações), e a varredura, que ganhou a página `#arvore`, achou no Chrome a 360 e a 1280 px só o link "Júpiter Web", que já era permitido. O WebKit não roda neste ambiente: a conferência no iPhone fica com a Letícia.
  - Comparado com o R05, a D12, a D21, a D22 e o `docs/DESIGN.md` §1: sem divergências. A árvore nunca murcha, não cobra sequência e não usa confete nem medalhas avulsas.
- Decisões:
  - D39.
  - Nada novo é gravado, além da lista dos marcos já mostrados neste aparelho, que serve só à linha de Hoje.
  - Na primeira vez num aparelho, os marcos que já existem ficam como vistos, para não chegar uma enxurrada de avisos.
  - O enquadramento abre conforme a árvore cresce, para ela encher o card desde a semente.
- Próximo passo: o colega revisa e aprova o PR #91. A Letícia confere no iPhone (passo 4 dela). O colega segue com a 3.7 (#42).

### 11/12/2026 · Colega, com o Claude Code (3.6)
- Feito: Bloco 3.6, o resumo de fim de sessão (issue #41).
  - **`app/features/cronometro/resumo.js`**, só lógica pura:
    - `resumo` conta o que aconteceu entre Começar e Encerrar: as unidades marcadas como lidas e as tentativas, com os acertos, de qualquer pacote;
    - junta o total do dia e a meta (`total` e `metaDoDia`, do `calc.js`) e as revisões (as vencidas hoje ou a próxima data, pela escada da 3.4);
    - `linhas` escreve as até três frases do card, só as que têm o que dizer.
  - **Cronômetro:** depois de "Salvar sessão", a tela "Sessão salva" mostra o card, com "Ir para Hoje" (ou "Ver as Revisões", quando há revisão vencida) e "Nova sessão". Antes, voltava para a tela de começar com um aviso de uma linha.
    - Com a meta ainda não cumprida, o card diz quanto falta.
    - Sem nenhum acerto, diz que as questões voltam amanhã nas Revisões.
  - O `quando` ("amanhã (sáb, 12 de dez)") passou da tela das Revisões para a `escada.js`, para as duas telas usarem a mesma frase.
  - Exemplo na vitrine `#componentes`. A regressão passou a conferir o card no lugar do aviso antigo.
  - **Testes:** `resumo.test.mjs` (12 casos).
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, com o relógio da página fixo, em 68 verificações:
    - uma sessão só com o tempo, que fica com uma linha;
    - uma sessão com a leitura da unidade 01 da SEM0403 e 3 questões, uma errada, em que os números batem com os registros;
    - no dia seguinte, as 3 questões vencidas, com o link e "Ver as Revisões";
    - o foco no título, alvos de 44 px, nenhuma rolagem lateral e o cronômetro offline.

    A regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R05, R10, D22, D27 e o `docs/DESIGN.md` §5 e §6: sem divergências.
- Decisões:
  - O resumo conta o que foi feito durante a sessão em qualquer disciplina, e não só na disciplina escolhida no cronômetro.
  - A sessão registrada à mão não mostra o resumo, porque não houve uma janela de estudo no app.
  - Esta branch saiu da `fix/pratica-rotas` (#89), que devolve a prática ao app.
- Próximo passo: a Letícia revisa o #89 (correção da 3.5) e depois este PR. O colega segue com a 3.7 (#42), começando pelo plano curto.

### 11/12/2026 · Colega, com o Claude Code (correção da 3.5)
- Feito: devolvidas as rotas `#pratica` e `#erros`, a seção "Praticar mais" da aba Revisões, os dois módulos na `CASCA` do `sw.js`, a linha do `pratica.test.mjs` no `testes/LEIAME.md` e a entrada da 3.5 neste registro.
  - **Por quê:** no PR #87, o "Merge main into feat/pratica" feito no GitHub ficou com a versão da `main` desses arquivos. A verificação passou, porque nada quebrava na importação, mas a prática e o caderno de erros ficaram fora do app depois do merge.
  - Os 6 arquivos voltaram ao estado conferido na 3.5 (88 verificações no navegador).
- Decisões: um PR curto só com a correção, para entrar logo; o #88 (3.6) vai por cima dele.
- Próximo passo: a Letícia aprova e faz o merge deste PR e depois do #88. Nos PRs do colega, ela não usa "Update branch" nem "Resolve conflicts": avisa o colega, que refaz a branch.

### 11/12/2026 · Colega, com o Claude Code (3.5)
- Feito: Bloco 3.5, a prática intercalada e o caderno de erros (issue #40).
  - **`app/features/revisoes/pratica.js`**, só lógica pura:
    - `sessao` escolhe 6 questões das unidades já lidas ou respondidas, na prioridade: errada da última vez, nunca respondida, acertada há mais tempo;
    - ela intercala, evitando a mesma unidade em seguida e trocando de disciplina quando dá;
    - `caderno` agrupa por disciplina as questões já erradas, com o último erro e o acerto depois dele.
  - **`app/features/revisoes/pratica-tela.js`:**
    - `#pratica`: com o `montarQuestoes` da 3.4; "Mais 6 questões" não repete as da visita; com menos de duas unidades estudadas, a tela explica o motivo;
    - `#erros`: cada questão numa linha que abre o enunciado, a resposta certa e a resolução, com "Só as pendentes" ligado no início.
    - As duas entram no fim da aba Revisões, em "Praticar mais".
  - As tentativas da prática vão para a loja `tentativas` com `origem: "pratica"`, e a escada da 3.4 as conta.
  - **Testes:** `pratica.test.mjs` (15 casos). A varredura ganhou as duas telas.
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 88 verificações:
    - os estados vazios;
    - a sessão mista com a errada primeiro e as unidades alternadas;
    - "Mais 6";
    - as tentativas da prática;
    - o caderno com uma pendente e uma corrigida;
    - offline, alvos de 44 px e nenhuma rolagem lateral.

    A regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R01, R19 e o `docs/DESIGN.md` §1: sem divergências.
- Decisões:
  - A prática usa as unidades já estudadas de qualquer pacote, e não as disciplinas matriculadas, para a SEM0403 entrar antes do semestre.
  - Uma sessão tem 6 questões, sem configuração.
  - Esta branch saiu da `feat/revisoes` (#86).
- Próximo passo: a Letícia revisa os PRs na ordem #84, #85, #86 e este. O colega segue com a 3.6 (#41), começando pelo plano curto.

### 11/12/2026 · Colega, com o Claude Code (3.4)
- Feito: Bloco 3.4, as Revisões de hoje (issue #39).
  - **`app/features/revisoes/escada.js`**, só lógica pura: a escada da D21 recalculada a partir da loja `tentativas`, repassando as tentativas de cada questão em ordem:
    - a primeira abre o cartão em 1 dia;
    - um acerto no dia da revisão ou depois sobe um degrau (1, 3, 7, 14 e 30 dias, e fica em 30);
    - um erro, em qualquer dia, volta para 1 dia;
    - um acerto antes do dia não muda nada.

    Também a fila do dia (as mais atrasadas primeiro) e a próxima data.
  - **`app/features/revisoes/tela.js`:** a aba Revisões deixa de estar "em construção".
    - Mostra as questões vencidas, de todos os pacotes, nos mesmos cards do Teste-se, com o pacote e a unidade no cabeçalho.
    - Depois de cada resposta, aparece "Próxima revisão: em N dias".
    - Sem nada vencido: "Nada para revisar hoje", com a próxima data, sem culpa (D22).
    - A tela Hoje ganha a linha "Revisões de hoje · N questões, de M disciplinas" quando há revisão vencida.
  - **`app/features/questoes/tela.js`:** o desenho das questões virou `montarQuestoes`, usado pelo Teste-se e pela aba Revisões. Cada questão ganhou uma chave com o pacote, para duas questões `q01` de pacotes diferentes não se misturarem. A tentativa grava `origem` (`"teste"` ou `"revisao"`).
  - **Testes:** `revisoes.test.mjs`, com 22 casos e as datas conferidas à mão: a escada inteira até 30 dias, virando o ano, o erro, o acerto antecipado e o atrasado, o mesmo dia, o fuso e a fila.
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, com o relógio da página avançado dia a dia de 1/12 a 6/12, em 86 verificações:
    - as datas batem com a conta à mão;
    - a linha na tela Hoje;
    - "Trazer dados" num aparelho limpo dá a mesma fila;
    - a aba abre offline;
    - alvos de 44 px e nenhuma rolagem lateral.

    A regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R01, D21, D22 e o `docs/DESIGN.md` §1: sem divergências.
- Decisões:
  - O cartão é a questão, e o histórico é a própria loja `tentativas`, sem loja nova: "Levar meus dados" já leva tudo, e trocar pelo FSRS é trocar só a conta. Registrado na D21.
  - Um acerto com "Chutei" sobe o degrau, como diz a D21; fica no PR a opção de tratá-lo como erro, para a Letícia decidir.
  - Esta branch saiu da `feat/discursiva` (#84), porque mexe no mesmo `questoes/tela.js`.
- Próximo passo: a Letícia revisa o #84, o #85 e este PR. No iPhone, responde um Teste-se e confere no dia seguinte a aba Revisões e a linha na tela Hoje. O colega segue com a 3.5 (#40), começando pelo plano curto.

### 11/12/2026 · Colega, com o Claude Code (SEM0403 completa)
- Feito: o pacote da SEM0403 inteiro (issue #38), com os tópicos 3 a 9 e uma unidade nova no tópico 2, pelo plano revisado com o Raio-X.
  - **Unidades 05 a 25**, de 7 a 10 min cada:
    - força em superfícies planas e centro de pressão;
    - Bernoulli; Pitot, Venturi e jatos; o cilindro no escoamento potencial;
    - Lagrange e Euler; aceleração e vazão;
    - transporte de Reynolds e massa; quantidade de movimento; volume de controle móvel; energia;
    - Reynolds e Darcy; Moody e perdas localizadas; sistemas de tubulações;
    - continuidade diferencial; Navier-Stokes; Couette, Poiseuille e o filme;
    - análise dimensional; modelos e semelhança;
    - camada limite; arrasto; sustentação.
  - **63 questões novas** (q13 a q75): cada tópico de N1 a N4, com 14 discursivas N4 que cobram as hipóteses e a equação de partida, como a prova. As armadilhas do Raio-X estão nas questões: absoluta e manométrica, o manômetro com mercúrio, as forças de pressão na curva, a velocidade relativa, o rendimento na bomba e na turbina, o paralelo, a temperatura na semelhança e o vento contrário.
  - **15 figuras novas**, no tema.
  - **`verificacao.py`:** passa a conferir também as contas das resoluções-modelo das discursivas, com o trecho exato no texto. As soluções de Navier-Stokes saem do `dsolve`, a fórmula de Haaland é conferida contra Colebrook, e os grupos Pi, pela matriz de dimensões. São 113 contas escritas, 35 respostas numéricas e 14 discursivas.
  - **`fontes.md`:** os capítulos de cada tópico no Hibbeler e no Fox, a calibração pelo Raio-X e os valores de tabela novos.
  - **`ferramentas/validar.py`:** a mensagem de erro do `verificacao.py` chegava como `None` no Windows (acento fora do UTF-8); agora chega certa.
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, as 25 unidades e as 75 questões, respondidas certas e erradas, em 856 verificações:
    - fórmulas sem erro do KaTeX e figuras desenhadas;
    - nenhuma rolagem lateral;
    - as 75 tentativas gravadas;
    - a última unidade offline.

    A regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
  - Comparado com a ementa e com o Raio-X: os 9 tópicos cobertos.
- Decisões: a unidade da força em comportas entrou no tópico 2, fora da faixa "tópicos 3 a 9" da issue, porque o Raio-X a põe em todas as P1. Os ids seguem a ordem de leitura (`05-…` a `25-…`), e os do piloto não mudaram, para não perder leituras e tentativas já gravadas. Esta branch saiu da `feat/discursiva` (PR #84), porque os N4 usam o tipo novo.
- Próximo passo: a Letícia revisa o #84 e depois este PR; no iPhone, faz o Teste-se de uma unidade com discursiva. O colega segue com a 3.4 (#39), começando pelo plano curto.

### 11/12/2026 · Colega, com o Claude Code (questão discursiva, D38)
- Feito: o tipo de questão `discursiva`, que prepara a #38.
  - **Por quê:** o Raio-X das seis disciplinas chegou em 11/12, nos comentários das issues dos pacotes (#38 e #50 a #54). O da SEM0403 e o da SEL0404 mostram provas dissertativas, em que parte da nota vem do método.
  - **Formato** (`conteudo/LEIAME.md`): `tipo: "discursiva"`, sem `resposta`, com a `resolucao` como resolução-modelo e `criterios`, de 2 a 6 frases. O `ferramentas/pacote.py` confere, e o `validar_teste.py` barra os dois erros novos (27 ao todo); o `pacotes.test.mjs` compila as fórmulas dos critérios.
  - **Teste-se:** a discursiva vai em duas fases. Primeiro, "Resolva no papel", a confiança e "Ver a resolução"; depois, a resolução-modelo e "O que a sua resolução tem?", com os critérios em caixas de marcar, e "Registrar". O retorno é "Completa!" ou "Ainda não.", com o que faltou. A tentativa grava os critérios marcados; o tempo conta até "Ver a resolução".
  - **Testes:** a correção da discursiva (todos os critérios, sem contar repetido ou inexistente) e o selo no `teste-se.test.mjs`.
  - **Conferido:** com uma discursiva sintética injetada na resposta do servidor, no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 78 verificações:
    - o aviso sem confiança;
    - o modelo escondido até "Ver a resolução", com o foco no primeiro critério;
    - os alvos de 44 px e a largura;
    - a tentativa completa e a incompleta gravadas.
    
    As 212 verificações da 3.3 continuam passando.
- Decisões: D38. O selo "verificada" vale também para a discursiva, cujas contas da resolução-modelo o `verificacao.py` do pacote confere (C05). Sem issue própria, a pedido do colega; a Letícia confirma no merge.
- Próximo passo: a Letícia revisa este PR. O colega segue com a #38, pelo plano revisado com o Raio-X:
  - a força em superfície submersa no tópico 2;
  - o escoamento potencial no cilindro;
  - a energia com bomba e turbina no tópico 5;
  - mais unidades em tubulações, Navier-Stokes e arrasto;
  - N4 discursivas, que cobram as hipóteses e a equação de partida.

### 10/12/2026 · Colega, com o Claude Code (3.3)
- Feito: Bloco 3.3, o Teste-se (issue #37).
  - **`app/features/questoes/teste.js`**, só lógica pura: lê o número digitado (vírgula, ponto e milhar), corrige a escolha pelo índice e o número pela tolerância relativa do pacote, e monta o registro da tentativa.
  - **`app/features/questoes/tela.js`:** o bloco Teste-se no fim da unidade, no lugar da nota "chega na próxima etapa".
    - cada questão num card, com "Questão k de n", o nível (N1 conceito a N4 nível de prova) e o selo "verificada" nas numéricas, que o `verificacao.py` confere no SymPy (C05);
    - escolha com as alternativas em linhas de 44 px ou mais; número num campo que aceita vírgula, com a unidade no rótulo;
    - "Quão seguro você está?", com Chutei, Em dúvida e Sabia, nenhuma marcada, antes do resultado;
    - "Conferir" sem resposta ou sem confiança pede o que falta e não grava;
    - o retorno vem na hora: "Certo!" em `--cor-sucesso` ou "Ainda não." em `--cor-atencao`, nunca vermelho, com a resposta certa, a resolução e a próxima ação; o foco vai para o retorno.
  - **Dados:** a loja `tentativas` (`{ id: "SEM0403:q09:<fim>", pacote, unidade, questao, nivel, acertou, resposta, confianca, tempoMs, em }`), com o banco na versão 3; vai junto em "Levar meus dados", e um arquivo de antes dela entra com a lista vazia. O tempo conta do primeiro toque na questão até "Conferir". O importador da v0.5 não mudou.
  - **Também:** a página da disciplina baixa as questões junto do pacote, para o Teste-se abrir offline; a fórmula longa dentro de uma frase quebra linha depois do = e do + (antes, presa à pontuação, passava da tela no WebKit); exemplo em `#componentes`; dois pares novos no `contraste.py` (texto sobre o fundo do retorno).
  - **Testes:** `teste-se.test.mjs` (14 casos, com as 12 questões reais da SEM0403) e a loja nova no `backup.test.mjs`.
  - **Conferido:** no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, no claro e no escuro, com `prefers-reduced-motion`, as 12 questões, dos dois tipos e dos quatro níveis, respondidas certas e erradas:
    - o aviso sem resposta, o retorno, o foco, os alvos de 44 px e nenhuma rolagem lateral;
    - as 12 tentativas gravadas e de volta num aparelho limpo por "Trazer dados";
    - a unidade 4 com o Teste-se offline;
    - a regressão passou, e a varredura achou só o link "Júpiter Web", que já era permitido.
  - Comparado com o `docs/PLANO.md`, R09, R17, C05, D27 e o `docs/DESIGN.md` §5: duas divergências, no PR para a Letícia decidir (a escala de confiança e as questões discursivas).
- Decisões:
  - A confiança tem três opções, Chutei, Em dúvida e Sabia (gravadas como 1, 2 e 3), como no `docs/DESIGN.md` §5; a issue pedia de 1 a 5. É a divergência 1 do PR.
  - O selo "verificada" vai só nas questões numéricas, as que têm conta no SymPy; as de escolha são conceituais.
  - Sem discursivas: o formato da 3.1 tem só escolha e número. É a divergência 2 do PR.
  - Cada tentativa é um registro novo; a fila de revisão (3.4) e o caderno de erros (3.5) vão ler a loja `tentativas`.
- Próximo passo: a Letícia revisa o PR e decide as duas divergências; no iPhone, responde o Teste-se de uma unidade da SEM0403, no claro e no escuro. O colega segue com a #38 (SEM0403, tópicos 3 a 9), lendo antes os comentários da issue (Raio-X, D37).

### 10/12/2026 · Colega, com o Claude Code (ícone novo)
- Feito: o ícone novo (issue #80, D34). No PR #82 saíram três propostas, com prévia numa tela de início com papel de parede claro e escuro; a Letícia escolheu a **B · Capelo**:
  - um capelo de formatura em branco, com a borla em pêssego, sobre a cor primária;
  - contraste do símbolo com o fundo de 5,2:1 a 6,1:1.
  
  O `app/ui/icones/icone.svg` mudou, e os PNG de 180, 192 e 512 px foram gerados de novo, no Chromium do Playwright. Entrou o `icone-maskable-512.png`, com o símbolo menor para caber na zona segura do Android; o `manifest` e a `CASCA` do `sw.js` apontam para ele. A pasta das propostas saiu.
- Decisões: o PNG maskable fica num arquivo próprio, e não é mais o mesmo de 512 px.
- Próximo passo: a Letícia confere no iPhone, nesta ordem:
  1. toca em **Levar meus dados**;
  2. remove o app da tela de início e adiciona de novo pelo Safari, porque o iPhone pode apagar os dados do app que sai da tela de início;
  3. traz a cópia de volta em **Progresso → Seus dados**.
  
  O colega segue com a 3.3 (#37), começando pelo plano curto.

### 10/12/2026 · Colega, com o Claude Code (3.2)
- Feito: Bloco 3.2, o leitor de unidades (issue #36).
  - **`app/features/leitor/pacote.js`**, só lógica pura: o Markdown das unidades (o pedaço do `conteudo/LEIAME.md`) vira HTML com escape; a pontuação logo depois de uma fórmula fica presa a ela, para não começar a linha seguinte. Também a ordem das unidades, "Unidade k de n" dentro do tópico e a próxima não lida.
  - **`app/features/leitor/tela.js`:** a unidade em `#unidade/<código>/<id>`, com voltar, pílula da área, segmentos, o texto em tamanho de leitura, as figuras (o SVG entra na página e herda o tema; a descrição fica na `<figure>`) e as fórmulas. "Marquei como lida" grava e abre a seguinte; na última, volta para a disciplina. A página da disciplina ganhou a seção Teoria, com cada unidade a um toque, e baixa o pacote inteiro em segundo plano (unidades, figuras, o KaTeX e as fontes dele), para o service worker guardar.
  - **`app/core/formulas.js`:** o `math.js` antigo, agora com o KaTeX de `app/vendor/katex/`, carregado só nas telas com fórmula. A fórmula destacada larga rola dentro dela, sem rolagem lateral na página.
  - **Progresso:** a loja `leitura` (`{ id: "SEM0403:01-…", pacote, unidade, lidaEm }`), com o banco na versão 2; vai junto em "Levar meus dados", e um arquivo de antes dela entra com a leitura vazia.
  - **Hoje:** "Continue de onde parou" aponta para a próxima unidade, com os segmentos e "Unidade k de n", quando a última leitura é mais recente que a última sessão; senão, fica como antes.
  - **Testes:** `leitor.test.mjs` (15 casos, com as 4 unidades reais da SEM0403) e a loja nova no `backup.test.mjs`. A varredura ganhou as telas do pacote e das unidades. A regressão e a varredura ignoram o 404 do `pacote.json`, que é a disciplina ainda sem pacote.
  - **Conferido:**
    - no Chromium (360 px) e no WebKit com perfil de iPhone, no claro e no escuro, as 4 unidades, com as 75 fórmulas desenhadas, sem erro do KaTeX, e as 3 figuras;
    - sem rolagem lateral, com o botão de 48 px;
    - marcar as quatro como lidas, a tela Hoje apontando para a próxima, "Levar meus dados" com a leitura e a unidade 4 abrindo offline;
    - a regressão passou nas 119 verificações, e a varredura (360 e 1280 px) achou só o link "Júpiter Web", que já era permitido.
  - Comparado com o `docs/PLANO.md`, R15, R16, D13 e D27: sem divergências. O bloco Teste-se dentro da unidade é da 3.3.
- Decisões:
  - Um pacote é achado pelo `conteudo/eesc/<código>/pacote.json`; a resposta 404 quer dizer "ainda sem pacote", e o `conteudo/indice.json` continua só na publicação.
  - Os segmentos e "Unidade k de n" contam as unidades do tópico.
  - O card Hoje escolhe entre a leitura e a sessão pela mais recente.
  - Este PR saiu da branch do #78, por causa do `ANDAMENTO.md`. Depois do merge do #78, o colega refaz a base na `main`.
- Próximo passo: a Letícia revisa o #78 e depois este PR; no iPhone, abre a SEM0403 em **Estudar → Catálogo → SEM0403**, lê uma unidade no claro e no escuro e confere com o modo avião. O colega segue com o ícone novo (#80) e depois a 3.3 (#37).

### 10/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia
- Feito: registrado o teste da Letícia no iPhone, que funcionou perfeitamente, no PR #13 e na issue #24; com ele, o ponto de controle do Bloco 2 está concluído. Criadas 63 issues (#17 a #77, #79 e #80) em 6 marcos: 10 fechadas com as etapas já feitas, ligadas aos PRs #1 a #16; 44 do colega (Blocos 3 a 5 e pacotes, com a AER-8 e o ícone novo); 9 de decisão ou insumo da Letícia, 7 delas já respondidas. Rótulos por tipo e área, e "aguardando decisão" nas que ainda esperam resposta. A fila deste arquivo passa a citar as issues; o `CLAUDE.md`, o `docs/PLANO.md`, o modelo de PR e o prompt de início do colega dizem como usá-las.
- Decisões: D29, cada etapa em uma issue, e o PR traz `Resolve #` com o número dela. Respostas da Letícia: D30 (prova de inglês: Duolingo English Test, meta 115), D31 (Aeronáutica: as 7 disciplinas mais a AER-8 Regulamentação e certificação, com o critério de conclusão proposto) e D32 (licenças: versões de estudante ou da universidade). Depois: D33 (mandarim: HSK 2 em 2027, com prova), D34 (ícone novo, issue #80; contraste da EESC e meta da semana mantidos), D35 (app configurável: a 5.7 entra) e D36 (sincronização automática: a 5.6 entra) e D37 (provas antigas, listas, bibliografia e datas de prova vão só para o Claude do Projeto, que publica o Raio-X em palavras nossas nas issues dos pacotes e só a ordem dos pacotes na #31). No Raio-X, haverá material de algumas disciplinas. Ordem proposta depois do Bloco 3: os cinco pacotes EESC antes do Bloco 4, para o conteúdo estar pronto antes das aulas.
- Próximo passo: o colega segue com a #36 (3.2) e o ícone novo (#80). A Letícia reúne as datas de prova (#31) e o material do Raio-X (#32) e manda ao Claude do Projeto.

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
