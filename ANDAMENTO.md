# Andamento

Atualizado em 11/12/2026 · Fase: Bloco 3 (estudo ativo); 3.4 Revisões de hoje (#39) em revisão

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
- Leitor de unidades (3.2): na página da disciplina com pacote, a seção Teoria lista os tópicos e as unidades; cada unidade (`#unidade/<código>/<id>`) mostra a área, os segmentos, "Unidade k de n", o texto, as figuras no tema e as fórmulas no KaTeX. "Marquei como lida" grava na loja `leitura` (banco na versão 2), que vai junto em "Levar meus dados"; a tela Hoje continua pela próxima unidade. O pacote abre offline depois da primeira visita à disciplina.
- Teste-se (3.3): no fim de cada unidade, as questões dela, uma por card, com o nível e o selo "verificada" nas numéricas. A pessoa responde, marca "Quão seguro você está?" (Chutei, Em dúvida ou Sabia) e confere; o retorno vem na hora, com a resolução. Cada tentativa vai para a loja `tentativas` (banco na versão 3), que vai junto em "Levar meus dados". Desde a D38, a questão discursiva (o N4 das provas dissertativas): a pessoa resolve no papel, vê a resolução-modelo e marca os critérios que cumpriu.
- Revisões de hoje (3.4): a aba Revisões traz as questões que vencem no dia, com a escada da D21 (1, 3, 7, 14 e 30 dias; um erro volta para 1 dia), calculada a partir da loja `tentativas`, que é o histórico completo. A tela Hoje mostra uma linha quando há revisão vencida.
- Ponto de controle do Bloco 2 concluído em 10/12: regressão do colega no site no ar e teste da Letícia no iPhone, instalado pelo ícone, que funcionou perfeitamente (issue #24).
- Formato do pacote fechado (3.1) e pacote da SEM0403 Fundamentos da Mecânica dos Fluidos em `conteudo/eesc/SEM0403/` (D28), completo desde a #38: os 9 tópicos da ementa em 25 unidades, 75 questões de N1 a N4 (14 discursivas, calibradas pelo Raio-X), 18 figuras e o `verificacao.py`, que confere no SymPy as fórmulas, os exemplos, as respostas e as resoluções-modelo. Desde a 2.6, a validação de cada PR confere o formato de todo pacote e compila as fórmulas no KaTeX.  A regressão no navegador do fim de cada bloco está em `testes/` (`regressao.mjs` e `varredura.mjs`).
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia até a importação no iPhone. O código dele saiu do repositório no ponto de controle e continua no histórico do Git (`git show 3957a73:legado/bloco1/<arquivo>`).
- **Issues (D29, 10/12):** cada etapa do plano, cada pacote e cada decisão da Letícia tem uma issue, com marco por bloco, rótulos por tipo e área e o detalhamento da entrega, do aceite e das dependências. As etapas feitas estão em issues fechadas (#17 a #26), ligadas aos PRs. A fila abaixo cita as issues, na ordem; issue com o rótulo "aguardando decisão" espera a issue de decisão citada nela.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público e D26 a D38. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia (revisa, aprova e decide)
1. Revisar e aprovar os pull requests do colega: **Files changed → Review changes → Approve**; depois **Squash and merge**. Divergências do plano chegam na seção "Divergências do plano" de cada PR.
2. Mandar ao Claude do Projeto, no claude.ai, as datas de prova do semestre seguinte, quando saírem, e o material que ainda faltar (D37). O Raio-X das seis disciplinas já está nas issues dos pacotes (11/12). Nada disso vai para o GitHub: o Claude publica só o Raio-X, em palavras nossas, na issue de cada pacote, e a ordem dos pacotes na #31.
3. Em cada ponto de controle (#43, #49 e #62), testar no iPhone e contar como foi na issue.

### Colega (executa tudo, nesta ordem; detalhes em cada issue)
**Bloco 3 · Estudo ativo**
1. #40 3.5 Prática intercalada e caderno de erros · #41 3.6 Resumo de fim de sessão · #42 3.7 "Copiar prompt" · #43 Ponto de controle do Bloco 3.

**Pacotes EESC do semestre seguinte** (ordem da D28; muda com as datas de prova, #31)
2. #50 SEM0172 · #51 SEM0241 · #52 SEL0404 · #53 SEM0251 · #54 SME0320. Antes de escrever o N4 de cada pacote, inclusive o da SEM0403 (#38), ler os comentários da issue: o Raio-X da disciplina chega ali (D37).

**Bloco 4 · Desempenho e notas**
3. #44 4.1 Notas e média · #45 4.2 Desempenho · #46 4.3 Resumos · #47 4.4 Estudo × nota · #48 4.5 Tempo de foco ideal · #49 Ponto de controle do Bloco 4.

**Bloco 5 · Trilhas e extras, com os pacotes de cada trilha**
4. #55 5.1 Vídeos.
5. #56 5.2 Aeronáutica e certificação, depois #63 a #69 e #79 (AER-1 a AER-8, D31).
6. #57 5.3 Softwares e prompts do Copilot, depois #70 SW-1, #71 SW-2, #72 SW-3, #73 SW-4 e #74 SW-5 (D32).
7. #58 5.4 Idiomas, depois #75 ID-1 (Duolingo English Test, D30), #76 ID-2 e #77 ID-3 (HSK 2 em 2027, D33).
8. #59 5.5 Mapa de competências · #60 5.6 Sincronização automática (D36) · #61 5.7 "Minhas trilhas" (D35) · #62 Ponto de controle final e versão 1.0.

## Bloqueios
- Nenhuma decisão em aberto: todas as issues de decisão foram respondidas em 10/12. Seguem abertos dois insumos da Letícia, que não travam etapas: #31 (datas de prova, para a ordem dos pacotes) e #32 (Raio-X: as seis disciplinas publicadas em 11/12; fecha quando ela disser que não há mais nada a mandar).

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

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
