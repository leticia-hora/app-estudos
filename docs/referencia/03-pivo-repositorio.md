# App de Estudos · Pivô para um repositório no GitHub (Etapas 0 e 1)

Versão 1.0 · 04/12/2026. A partir desta data, este documento substitui o 02-roadmap.md como plano vigente. O 01-plano-e-requisitos.md continua como linha de base (R01 a R39 e AD01 a AD03); o que o pivô muda está na seção 3. Na Etapa 3, este conteúdo vira PLANO.md e DECISOES.md dentro do repositório.

## 1. Etapa 0 · Inventário do Bloco 1 (v0.5, artifact "App de Estudos")

Legenda: **manter** (vai como está), **migrar** (vai com ajuste), **refazer** (reescrever no formato novo), **descartar**.

| Item do Bloco 1 | O que é | Destino |
|---|---|---|
| data/catalogo-18063.json | 63 obrigatórias do currículo 18063, conferidas item por item com o Júpiter (D11) | migrar para conteudo/catalogos/ |
| data/trilhas.json | áreas e trilhas (Aeronáutica, Softwares, Idiomas) | migrar; vira o manifesto de trilhas |
| scripts/ (3 arquivos .py.txt) | geração e conferência do catálogo | migrar para ferramentas/ como .py |
| js/calc.js | contas puras (tempo, corrente, totais) | manter |
| js/util.js | utilitários | manter |
| js/timer.js | cronômetro pelo horário de início, pausa, interrupções, ajuste de duração | migrar (trocar só o armazenamento) |
| js/app.js | rotas por #nome | migrar |
| js/math.js e css/katex.css | KaTeX 0.16.11 com fontes embutidas (D13) | migrar; o JS do KaTeX passa a ficar no repositório, para abrir offline |
| js/store.js | banco do artifact e backup | refazer (IndexedDB, exportar e importar com mesclagem) |
| js/ui.js, css/base.css, css/ui.css | componentes e visual "Instrumento de precisão" (D09) | refazer com a direção escolhida na Etapa 2 |
| js/views/inicio.js | tela inicial | refazer como a tela "Hoje" |
| js/views/disciplinas.js e disciplina.js | catálogo, busca sem acento, matrícula, 5 abas, requisitos do Júpiter | migrar a lógica e refazer o visual |
| js/views/areas.js | áreas com tempo estudado | migrar a lógica e refazer o visual |
| js/views/desempenho.js | tempo por matéria e corrente | refazer (corrente sem punição, ver seção 3) |
| js/views/dados.js | tela de dados e backup | refazer |
| testes de lógica (t12 a t16, t16calc, dados16, seed-basico) | 110 verificações da regressão | migrar |
| testes/visual.mjs e server.mjs | telas em 360 a 1280 px, claro e escuro | migrar e adaptar |
| testes/mock-claude.js | simulação do banco do artifact | descartar |
| Seus dados no artifact (matrículas e sessões desde 29/11) | registros reais | migrar: exportar o backup JSON na v0.5 e importar no app novo com um importador |
| Teste de sincronização app/teste (o ⚠️ pendente da 1.2) | confirmação nos aparelhos | descartar (o banco do artifact sai de cena) |
| Funções extras do Bloco 1 (registro à mão, sessão não salva guardada, meta com histórico) | | manter como funções do app novo |
| Decisões | | manter D05, D06, D08, D10, D11 e D13; manter o critério da D12 com nova apresentação; D01, D03, D04 e D09 substituídas pelo pivô |
| 01-plano-e-requisitos.md e 02-roadmap.md | documentos do Projeto | migrar para docs/ (histórico) |

## 2. Etapa 1 · Novo plano para o repositório a dois

### 2.1 Stack

Recomendação: site estático (HTML, CSS e JavaScript em módulos, sem etapa de build), KaTeX dentro do repositório, instalável no iPhone como PWA (manifest e service worker, abre offline), publicado no GitHub Pages. Dados de estudo no navegador (IndexedDB), com exportar e importar JSON. Ferramentas de conteúdo em Python, com SymPy.

Comparação com o formato do Bloco 1:

| Critério | Artifact do Claude (Bloco 1) | GitHub Pages (novo) |
|---|---|---|
| Duas pessoas no mesmo código, cada uma com o próprio Claude Code | não: o artifact pertence à sua conta | sim |
| Histórico e revisão por pull request | não | sim |
| Sincronização entre iPhone e notebook | sim, automática | não (contorno abaixo) |
| IA dentro do app | sim | não, sem chave paga |
| Claude lendo seus dados | sim | só quando você exporta e anexa no chat |
| Abrir offline, com ícone no iPhone | não | sim |
| Colega usar com os próprios dados | complicado | sim, cada aparelho guarda os seus |
| Custo | grátis | grátis |

Conclusão: o GitHub Pages atende o objetivo do pivô. O preço é perder a sincronização automática, a IA dentro do app e a leitura direta dos dados pelo Claude; a seção 3 diz como contornar cada um.

**Público ou privado** (regras conferidas em 04/12/2026 na documentação do GitHub):
- No GitHub Free, o Pages só publica a partir de repositório público.
- No GitHub Pro, o Pages funciona também em repositório privado, assim como branch protegida e revisão obrigatória.
- O GitHub Pro é grátis enquanto a pessoa for estudante verificada no GitHub Education.
- Mesmo vindo de repositório privado, o site publicado é público. Site privado exige organização no GitHub Enterprise Cloud.
- Ações do GitHub (CI) são grátis em repositório público.

Recomendação: **repositório público**. Funciona no plano grátis das duas contas, sem esperar verificação de estudante; a validação automática roda sem cota; e o repositório vira portfólio (a trilha Python já pede código no GitHub). As regras do projeto já deixam de fora tudo que seria sensível: dados pessoais de estudo (ficam no aparelho), material da Embraer, provas e PDFs, senhas e chaves. Privado só compensa se quiserem esconder o código e o ANDAMENTO.md; nesse caso, a dona do repositório pede o GitHub Pro de estudante antes de ligar o Pages.

**Sincronização entre iPhone e notebook:**
- No iPhone, o app instalado na tela de início tem armazenamento separado do Safari: o que é registrado num não aparece no outro. Por isso, o app deve ser usado sempre pelo ícone.
- O app instalado na tela de início fica fora da regra que apaga dados de sites após 7 dias sem uso. Mesmo assim, backup é obrigatório.
- Contorno recomendado já na primeira versão (grátis, sem configuração): "Levar meus dados" gera um arquivo JSON e abre a folha de compartilhar do iPhone (salvar no iCloud Drive ou mandar por AirDrop); no outro aparelho, "Trazer dados" importa e mescla registro por registro, pelo id e pela data da última alteração, sem sobrescrever nada às cegas. Um lembrete semanal pede o backup.
- Opção para depois (grátis e automática): botão "Sincronizar" que guarda o JSON num repositório privado só de dados, um por pessoa, usando um token do GitHub restrito a esse repositório e salvo só no aparelho, nunca no código. Sem servidor e sem serviço pago.

**O vídeo das 14 peças aplicado ao app:**

| Peça do vídeo | No nosso app |
|---|---|
| Servidor | GitHub Pages, grátis e com HTTPS |
| Domínio | não precisa: o endereço do github.io basta |
| Banco | navegador, com backup e importação; sincronização opcional |
| Login e permissões | não precisa: os dados não saem do aparelho, então cada pessoa vê só os seus |
| API | não precisa |
| Gateway, webhook, mensalidade e e-mail | não se aplica (não há cobrança) |
| GitHub | sim, como fonte única da verdade |
| Senhas fora do código | regra do projeto; o token opcional fica só no aparelho |
| Alertas | a validação automática avisa no pull request quando algo quebra |
| Backup | exportação JSON para os dados e histórico do Git para o conteúdo |

O vídeo em si não entra no repositório: é conteúdo de terceiros.

### 2.2 Decisão da Letícia: pessoal ou configurável

| Opção | Como fica | A favor | Contra |
|---|---|---|---|
| A. Pessoal | Só as suas trilhas e o catálogo da Mecânica EESC | Menos telas e menos testes; foco total no seu plano | O colega constrói algo que não usa; menos motivo para ele cuidar do app |
| B. Configurável leve | Uma tela "Minhas trilhas" escolhe curso, disciplinas e trilhas entre os pacotes existentes; sem contas nem login | Os dois usam e testam o app todo dia; progresso separado sai de graça, porque cada aparelho guarda o seu; custo baixo (um módulo pequeno) | Os pacotes precisam seguir um formato comum; se o colega for de outro curso, os pacotes dele são trabalho a mais, feito por ele |
| C. Pessoal agora, configurável depois | Trilhas descritas em arquivos desde o início, sem a tela de escolha | Começa mais rápido e não fecha a porta | A troca para B no meio do caminho mexe em telas já prontas |

Recomendação do Claude: B. A diferença de custo para A é pequena, e um app usado pelos dois quebra menos e evolui mais rápido.

### 2.3 Estrutura do repositório (sem conflitos de merge)

```
/
├── index.html               casca do app
├── manifest.webmanifest     instalação no iPhone
├── sw.js                    service worker (offline)
├── app/                     código do app
│   ├── core/                rotas, armazenamento, backup, sincronização
│   ├── ui/                  tokens.css e componentes
│   ├── features/            uma pasta por função: hoje/, cronometro/, constancia/,
│   │                        disciplinas/, leitor/, questoes/, revisoes/, notas/,
│   │                        desempenho/, trilhas/, idiomas/
│   └── vendor/katex/        KaTeX copiado, para funcionar offline
├── conteudo/                pacotes de conteúdo, um por pasta
│   ├── catalogos/eesc-18063.json
│   ├── eesc/SEL0410/        pacote.json, unidades/*.md, questoes/*.json,
│   │                        figuras/*.svg, fontes.md
│   ├── aero/AER-1-aerodinamica/
│   ├── software/SW-4-python/
│   └── idiomas/ID-3-mandarim/
├── ferramentas/             Python: validar pacotes, conferir no SymPy, gerar índice
├── testes/                  testes do app
├── docs/                    PLANO.md, DECISOES.md, DESIGN.md, historico.md
├── .github/workflows/       validação nos pull requests e publicação no Pages
├── CLAUDE.md   ANDAMENTO.md   README.md   .gitignore
```

Regras que evitam conflito:
1. Cada pull request mexe em uma pasta de função ou em um pacote de conteúdo.
2. Arquivos compartilhados (index.html, app/core/, app/ui/tokens.css, CLAUDE.md) têm um dono; a outra pessoa muda por um pull request pequeno e separado.
3. O índice de pacotes é gerado pela publicação automática e nunca entra no repositório, então ninguém edita o mesmo índice.
4. No ANDAMENTO.md, cada pessoa edita só a própria seção e põe a entrada nova do registro no topo. Antes de abrir o pull request, `git pull --rebase`; um conflito ali se resolve mantendo as duas entradas.

### 2.4 Divisão de trabalho

Pesos: P (pequeno), M (médio), G (grande, uma ou mais conversas). Os módulos seguem a sequência da seção 2.5. Se uma pessoa bater o limite semanal do Pro, a outra puxa a próxima tarefa da fila do ANDAMENTO.md. Ajustem os donos pelo que cada um domina.

| Módulo | Dono | Peso |
|---|---|---|
| Kit inicial e migração do Bloco 1 (Etapa 3) | Letícia, neste Projeto | M |
| Casca PWA: index, manifest, service worker, rotas | Colega | M |
| Armazenamento, backup com mesclagem e importador da v0.5 | Colega | M |
| Validação automática nos pull requests (esquema, SymPy, testes) | Colega | M |
| Design em código: tokens e componentes | Letícia | M |
| Catálogo, matrícula e página da disciplina | Letícia | P |
| Cronômetro e constância sem punição | Letícia | P |
| Tela Hoje | Letícia | M |
| Formato do pacote e pacote-piloto | Letícia | M |
| Leitor de unidades curtas com fórmulas e figuras | Letícia | M |
| Teste-se: questões, feedback e confiança | Colega | M |
| Revisões de hoje e prática intercalada | Colega | M |
| Resumo de fim de sessão e "Copiar prompt" | Letícia | P |
| Notas, desempenho, resumos e tempo de foco ideal | Colega | M |
| Estudo × nota | Letícia | P |
| Áreas: Aeronáutica (certificação), Softwares (prompts do Copilot) | Letícia | M |
| Áreas: Idiomas (nivelamento) e mapa de competências | Colega | M |
| Minhas trilhas (se a escolha for B) e sincronização opcional | Colega | M |
| Pacotes EESC, Aeronáutica, CATIA, FEA e CFD | Letícia | G |
| Pacotes Python, MATLAB/Simulink e Idiomas | Colega | G |

### 2.5 Nova sequência a partir do Bloco 2

Duas filas em paralelo: L (Letícia) e C (colega). Os pacotes de conteúdo começam no Bloco 3, cada um na sua pasta.

**Bloco 2 · Fundação no repositório**
- 2.1 Casca PWA e rotas migradas (C)
- 2.2 Armazenamento local, backup com mesclagem e importador da v0.5 (C)
- 2.3 Design em código, a partir do DESIGN.md (L)
- 2.4 Catálogo, matrícula e página da disciplina no visual novo (L)
- 2.5 Cronômetro e constância sem punição (L)
- 2.6 Validação automática nos pull requests (C)
- 2.7 Tela Hoje, versão 1 (L)
- Checkpoint: app no ar no Pages, instalado no iPhone, com os seus dados importados.

**Bloco 3 · Estudo ativo**
- 3.1 Formato do pacote e pacote-piloto (L)
- 3.2 Leitor de unidades de 5 a 10 min, com fórmula e figura ao lado do conceito (L)
- 3.3 Teste-se com feedback imediato e confiança (C)
- 3.4 Revisões de hoje (C)
- 3.5 Prática intercalada e caderno de erros (C)
- 3.6 Resumo positivo de fim de sessão (L)
- 3.7 "Copiar prompt" para levar a questão ao Claude (L)

**Bloco 4 · Desempenho e notas** (antigo Bloco 2)
- 4.1 Notas e média, com a nota necessária (C)
- 4.2 Desempenho por conteúdo, matéria e nível (C)
- 4.3 Resumos do dia, da semana e do mês (C)
- 4.4 Estudo × nota (L)
- 4.5 Tempo de foco ideal (C)

**Bloco 5 · Trilhas e extras** (antigo Bloco 3, itens 3.6 a 3.10)
- 5.1 Vídeos com playlists conferidas (L)
- 5.2 Aeronáutica e certificação, AD02 (L)
- 5.3 Softwares e prompts do Copilot, AD03 (L)
- 5.4 Idiomas com nivelamento (C)
- 5.5 Mapa de competências, AD01 (C)
- 5.6 Minhas trilhas, se a escolha for B (C)
- 5.7 Sincronização opcional (C)

**Fase 2 · Pacotes**, em paralelo a partir do Bloco 3, na mesma ordem do roadmap anterior: disciplinas em curso pela prova mais próxima, depois Aeronáutica, Softwares e Idiomas.

### 2.6 Fluxo Git

1. A branch main é protegida: só recebe pull request aprovado e com a validação passando. O Pages publica a partir dela.
2. Uma tarefa, uma branch: `feat/hoje-continue`, `content/sel0410-unidade-1`, `fix/...`, `docs/...`.
3. Commits pequenos no padrão Conventional Commits, com a descrição em português: `feat(hoje): card Continue de onde parou`.
4. Pull request para a main com um modelo: o que mudou, como testou e a lista de conferência (celular em 360 px e computador; SymPy rodado; nada da Embraer, de PDFs, de provas ou de senhas; textos do produto em português; ANDAMENTO.md atualizado).
5. Revisão rápida da outra pessoa (aprovar ou pedir ajuste), merge com squash e branch apagada.
6. Ritual de sessão: começar com `git pull` e a leitura do ANDAMENTO.md; terminar com a entrada de passagem de bastão no ANDAMENTO.md, commit, push e pull request.

## 3. O que o pivô muda no plano (com a recomendação do Claude)

- **IA dentro do app (antiga 3.5, D04):** sem chave paga, um site estático não chama o Claude. Recomendado: botão "Copiar prompt", que monta a questão, a sua resposta e o contexto para colar no Claude. Alternativa descartada: manter um artifact só para a IA (duas versões do app para cuidar).
- **Claude lendo os seus dados:** passa a ser pelo arquivo exportado, anexado no chat quando você quiser uma análise.
- **Visual (D09):** substituído pela direção escolhida na Etapa 2.
- **Corrente (D12):** o critério continua (um dia com 30 min ou mais de estudo conta). A apresentação muda: meta de dias por semana, dias sem estudo em cinza neutro e nenhum "elo quebrado" em destaque.
- **Revisão espaçada (antiga 3.1):** a fila "Revisões de hoje" começa com a escada 1, 3, 7, 14 e 30 dias, a do seu exemplo, e um erro volta o cartão para 1 dia. O FSRS fica como melhoria futura; o histórico de revisões já é guardado para permitir a troca.
- **Provas antigas (C06):** continuam calibrando o nível USP, mas só nas conversas. No repositório entram apenas questões escritas por nós, com as fontes citadas.
- **Ritmo (D03):** um bloco por conversa continua valendo para cada pessoa; agora há duas filas em paralelo.

## 4. Pendências

- Escopo: A, B ou C (seção 2.2).
- Direção visual: uma das três da prévia da Etapa 2.
- Continuam abertas E03 (licenças de Ansys e MATLAB), E04 (prova de inglês), E05 (lista final de Aeronáutica) e E06 (meta de mandarim).
- Etapa 3: confirmar se este Projeto consegue ler o repositório.
