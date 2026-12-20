# Plano do App de Estudos

Versão 1.0 · 04/12/2026. Linha de base dos requisitos: `docs/referencia/01-plano-e-requisitos.md` (texto original da Letícia, requisitos R01 a R39 e adições AD01 a AD03). Decisões: `docs/DECISOES.md`. Visual: `docs/DESIGN.md`. A análise completa do pivô está em `docs/referencia/03-pivo-repositorio.md`.

## 1. Objetivo
Centralizar a vida acadêmica da Letícia num app de estudos baseado em ciência da aprendizagem e em desempenho: disciplinas obrigatórias da Mecânica EESC com teoria profunda e questões por nível (do básico ao nível de prova USP), uma certificação aeronáutica autodidata, trilhas de software com projetos práticos (CATIA V5, FEA, CFD, Python, MATLAB/Simulink) e idiomas (inglês até C1 com inglês técnico de aviação; mandarim do zero), com registro de tempo, constância, notas e desempenho.

## 2. Onde estamos
- Bloco 1 concluído no formato antigo (artifact do Claude, v0.5): catálogo 18063, matrícula, página da disciplina, cronômetro e corrente. O que servia foi migrado para cá, e o resto foi refeito no Bloco 2.
- O código antigo saiu do repositório no ponto de controle do Bloco 2 e continua no histórico do Git, para consulta: `git show 3957a73:legado/bloco1/<arquivo>`. Ainda podem servir o `js/views/desempenho.js` (Bloco 4) e o `js/views/areas.js` (5.2 a 5.4).
- O app novo está no ar desde o Bloco 2; o andamento fica no `ANDAMENTO.md`.

## 3. Stack
Site estático em HTML, CSS e JavaScript (módulos ES, sem build), instalável no iPhone como PWA, publicado no GitHub Pages pela Action `pages.yml`. Dados de estudo no IndexedDB do navegador, com "Levar meus dados" e "Trazer dados" (JSON com mesclagem). KaTeX e fontes servidos pelo próprio app. Ferramentas de conteúdo em Python com SymPy.

## 4. Estrutura e regras contra conflito
```
/
├── index.html, manifest.webmanifest, sw.js   casca do app
├── app/core/          rotas, armazenamento, backup, lógica pura
├── app/ui/            tokens.css, fontes.css, base.css, componentes
├── app/features/      uma pasta por função
├── app/vendor/        KaTeX e fontes
├── conteudo/          catalogos/, trilhas.json, cantinhos/ (D45) e um pacote
│                      por pasta em eesc/, aeronautica/, softwares/, idiomas/
├── ferramentas/       validar.py, contraste.py, gerar_indice.py, catalogo/
├── testes/            testes do app (*.test.mjs)
└── docs/              este plano, decisões, design, histórico
```
1. Cada pull request mexe em uma pasta de função ou em um pacote.
2. Arquivos compartilhados (`index.html`, `app/core/`, `app/ui/tokens.css`, `CLAUDE.md`, `conteudo/trilhas.json`) têm um dono; a outra pessoa muda por um pull request pequeno e separado.
3. O índice de pacotes é gerado na publicação e nunca entra no repositório.
4. No ANDAMENTO.md, cada pessoa edita só a própria seção e põe a entrada nova do registro no topo; antes do pull request, `git pull --rebase origin main`.

## 5. Divisão de trabalho
Pesos: P (pequeno), M (médio), G (grande, uma ou mais sessões). Se alguém bater o limite semanal do Pro, a outra pessoa puxa a próxima tarefa da fila do ANDAMENTO.md.

Desde 05/12/2026 (D26), o Colega executa todas as linhas da tabela, inclusive as da Letícia, que revisa, aprova e decide. A coluna "Dono" mostra a divisão original.

| Módulo | Dono | Peso |
|---|---|---|
| Kit inicial e migração do Bloco 1 | Letícia, com o Claude do Projeto | M (feito) |
| Casca PWA: index, manifest, service worker, rotas | Colega | M |
| Armazenamento, backup com mesclagem e importador da v0.5 | Colega | M |
| Validação automática dos pacotes | Colega | M |
| Componentes de interface a partir do DESIGN.md | Letícia | M |
| Catálogo, matrícula e página da disciplina | Letícia | P |
| Cronômetro e constância sem punição | Letícia | P |
| Árvore da constância (D39) | Claude do Projeto | P |
| Blocos de prova, com resumo e lista (D41) | Colega | P |
| Cantinho do Vitor (D45) | Claude do Projeto | M |
| A janela da Letícia (D46) | Claude do Projeto | M |
| Tela Hoje | Letícia | M |
| Formato do pacote e pacote-piloto | Letícia | M |
| Leitor de unidades com fórmulas e figuras | Letícia | M |
| Teste-se: questões, retorno e confiança | Colega | M |
| Revisões de hoje e prática intercalada | Colega | M |
| Resumo de fim de sessão e "Copiar prompt" | Letícia | P |
| Notas, desempenho, resumos e tempo de foco ideal | Colega | M |
| Estudo × nota | Letícia | P |
| Áreas de Aeronáutica (certificação) e Softwares (prompts do Copilot) | Letícia | M |
| Área de Idiomas (nivelamento) e mapa de competências | Colega | M |
| Sincronização opcional e "Minhas trilhas" (fora do núcleo, D18) | Colega | M |
| Pacotes EESC, Aeronáutica, CATIA, FEA e CFD | Letícia | G |
| Pacotes Python, MATLAB/Simulink e Idiomas | Colega | G |

## 6. Sequência (L = Letícia, C = Colega, na divisão original)

Desde a D26, uma fila só, executada pelo Colega na ordem do ANDAMENTO.md. A 2.6 vem logo depois da 3.1, porque depende do formato do pacote.

**Bloco 2 · Fundação.** 2.1 casca PWA e rotas (C) · 2.2 armazenamento, backup com mesclagem e importador da v0.5 (C) · 2.3 componentes de interface (L) · 2.4 catálogo, matrícula e página da disciplina (L) · 2.5 cronômetro e constância sem punição (L) · 2.6 validação dos pacotes (C) · 2.7 tela Hoje, versão 1 (L). Ponto de controle: app no ar, instalado no iPhone, com os dados da v0.5 importados.

**Bloco 3 · Estudo ativo.** 3.1 formato do pacote e pacote-piloto (L) · 3.2 leitor de unidades de 5 a 10 min com figura ao lado do conceito (L) · 3.3 Teste-se com retorno e confiança (C) · 3.4 Revisões de hoje (C) · 3.5 prática intercalada e caderno de erros (C) · 3.6 resumo de fim de sessão (L) · 3.7 "Copiar prompt" (L) · 3.8 árvore da constância (Claude do Projeto, a pedido da Letícia, D39) · 3.9 blocos de prova, com resumo e lista no fim de cada bloco (C, D41).

**Bloco 4 · Desempenho e notas.** 4.1 notas e média com a nota necessária (C) · 4.2 desempenho por conteúdo, matéria e nível (C) · 4.3 resumos do dia, da semana e do mês (C) · 4.4 estudo × nota (L) · 4.5 tempo de foco ideal (C).

**Bloco 5 · Trilhas e extras.** 5.1 vídeos com playlists conferidas (L) · 5.2 Aeronáutica e certificação, AD02 (L) · 5.3 Softwares e prompts do Copilot, AD03 (L) · 5.4 Idiomas com nivelamento (C) · 5.5 mapa de competências, AD01 (C) · 5.6 sincronização opcional (C) · 5.7 "Minhas trilhas" (C; no escopo desde a D35).

**Apêndice · Cantinho do Vitor (D45, #95).** A área do Vitor, em que se entra por um portal: a biblioteca em pixel art com o Nego Nei, a estante que mostra o progresso, a trilha de Estruturas de Dados e POO em quatro etapas, o cronômetro do cantinho e a música livre de direitos. Feito pelo Claude do Projeto, a pedido da Letícia, fora da fila dos blocos.

**Apêndice · A janela da Letícia (D46, #114).** O resto do app com a cara da Letícia: as cores dos Raio-X dela, a janela de um avião no topo da tela Hoje (chovendo no pátio ou acima das nuvens, com o céu da hora) e os sons para estudar, gerados pelo app (chuva, cabine do avião, ruído marrom, lo-fi e ondas binaurais). Feito pelo Claude do Projeto, a pedido da Letícia, fora da fila dos blocos.

**Pacotes de conteúdo**, em paralelo a partir do Bloco 3: disciplinas em curso pela prova mais próxima e, entre um semestre e outro, as do semestre seguinte (D28); depois Aeronáutica (AER-1 a AER-8, D31), Softwares (SW-1 a SW-5) e Idiomas (ID-1 a ID-3). Lista completa em `conteudo/trilhas.json`. Desde a D40, cada pacote é escrito a partir do livro do professor, anexado no Claude do colega e fora do repositório, e organizado em blocos de prova, com resumo e lista (D41). A SEM0403 é revista com o Hibbeler antes dos próximos (#93).

## 7. Formato do pacote (fechado na 3.1)
Uma pasta por pacote, por exemplo `conteudo/eesc/SEM0403/`, o piloto:
- `pacote.json`: id, título, área, ementa e tópicos, com as unidades de cada um e os minutos de cada unidade;
- `unidades/*.md`: teoria em unidades de 5 a 10 min, num Markdown pequeno com fórmulas para o KaTeX e a figura antes do conceito;
- `questoes/*.json`: uma lista por unidade, com nível de N1 a N4, escolha ou resposta numérica com tolerância, e a resolução;
- `figuras/*.svg`: só com `currentColor` e as cores da área, para os temas claro e escuro;
- `fontes.md`;
- `verificacao.py`: no SymPy, as fórmulas, os exemplos dos textos e toda resposta numérica; a validação roda esse arquivo.

A 3.9 (#92) acrescentou os blocos de prova, com um resumo e uma lista por bloco (D41), e a figura nas questões (D43). Os detalhes estão no `conteudo/LEIAME.md`.

## 8. Verificação de cada etapa
1. Entregar funcionando.
2. Comparar com os requisitos da etapa (`docs/referencia/01-plano-e-requisitos.md`), com este plano e com as decisões. Conferir de verdade: celular em 360 px e computador, claro e escuro, dados de teste, contas no SymPy.
3. Tudo certo: registrar na passagem de bastão e seguir.
4. Divergência: parar, avisar a Letícia com 2 a 4 opções (ajustar agora, aceitar com ressalva, adiar, mudar o plano) e registrar a escolha em `docs/DECISOES.md`.
5. No fim de cada bloco: verificação do bloco inteiro e teste de regressão. A cada bloco e a cada 5 pacotes: comparar o app inteiro com o texto original da Letícia.

## 9. Fluxo Git
1. A `main` é protegida: só recebe pull request aprovado e com a validação passando. O Pages publica a partir dela.
2. Cada etapa tem uma issue (D29). Uma issue, uma branch, um PR: `feat/hoje-continue`, `content/sel0410-unidade-1`, `fix/...`, `docs/...`; o PR traz `Resolve #` com o número da issue.
3. Commits pequenos no padrão Conventional Commits, com descrição em português: `feat(hoje): card Continue de onde parou`.
4. Pull request com o modelo do repositório; revisão rápida da outra pessoa; merge com squash; branch apagada.
5. Ritual de sessão: começar com `git pull` e o ANDAMENTO.md; terminar com a passagem de bastão, commit, push e pull request.

## 10. Ritmo no plano Pro
Uma sessão por sub-etapa ou pacote, em janelas de 5 horas diferentes. Dias úteis entre 5h e 11h do horário do Pacífico gastam a janela mais rápido (10h às 16h em Brasília até março de 2027). Com duas filas em paralelo, o limite de cada pessoa rende o dobro de trabalho no total. Desde a D26, a fila é uma só e o ritmo é o do limite semanal do colega.

## 11. Pendências
Nenhuma das pendências E01 a E06: as últimas foram resolvidas em 10/12/2026, E03 (D32), E04 (D30), E05 (D31) e E06 (D33). As decisões e os insumos em aberto da Letícia estão no marco "Decisões e insumos da Letícia" das issues.
