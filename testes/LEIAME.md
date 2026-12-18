# Testes

Cada arquivo `*.test.mjs` roda com Node e termina com erro se algo falhar. A validação automática roda todos nos pull requests.

```
TZ=America/Sao_Paulo node testes/calc.test.mjs
```

- `calc.test.mjs`: as contas puras de `app/core/calc.js` (corrente, tempo por matéria, totais, e a semana, o mês e a meta diária da 2.5) contra contas feitas à mão. Veio do Bloco 1 (`t16calc.mjs`) com os dados em `dados16.mjs`.
- `casca.test.mjs`: as rotas (`app/core/rotas.js`) e os arquivos da casca: tudo o que o `index.html` carrega, direto ou pelos `import` dos módulos, existe e está na lista do `sw.js`, para o app abrir offline, e os ícones do manifest existem.
- `backup.test.mjs`: o backup de `app/core/backup.js`: ida e volta do arquivo (com a loja `leitura` da 3.2, a `tentativas` da 3.3 e a `cantinho` da D45; um arquivo de antes delas entra com elas vazias), mesclagem registro a registro (vale o mais novo, e a lápide de um registro apagado também viaja), o importador da v0.5 e arquivos inválidos. Só dados sintéticos.
- `componentes.test.mjs`: a marcação de `app/ui/componentes.js`: os segmentos (feitos, o atual e os restantes), o anel da meta (fica entre vazio e cheio, sem quebrar com meta zero) e os dias da semana, com o estado de cada dia escrito para o leitor de tela.
- `disciplinas.test.mjs`: o catálogo e a matrícula de `app/features/disciplinas/catalogo.js`, com o catálogo do repositório e registros sintéticos: a junção das obrigatórias com as adicionadas, a busca sem acento, os períodos, "abre caminho para", a matrícula (com o `desde`) e a conferência da disciplina adicionada pelo código.
- `cronometro.test.mjs`: a sessão de estudo de `app/features/cronometro/sessao.js`: pausas fora do tempo medido, a pausa aberta que fecha no fim, a sessão que conta no dia em que começou, o foco obrigatório e a duração que só diminui no fim, e o registro à mão e a edição (dia no futuro, duração de 1 a 600 min, editar guarda o id).
- `hoje.test.mjs`: as sugestões da tela Hoje em `app/features/hoje/sugestoes.js`: a última sessão, os blocos "Para hoje" (só matriculadas, as menos estudadas em 7 dias primeiro, no máximo 4) e o lembrete semanal de backup.
- `leitor.test.mjs`: o leitor de `app/features/leitor/pacote.js`: cada regra do Markdown das unidades (com o escape e a pontuação presa à fórmula), a ordem das unidades e "Unidade k de n", a próxima não lida, a escolha da tela Hoje entre a leitura e a última sessão, e as unidades reais dos pacotes viram HTML sem sobrar `**` ou `$`.
- `arvore.test.mjs`: a árvore da constância (3.8, D39): os dias de estudo com a meta da época, o foco, os acertos (um por questão por dia) e os frutos pela escada de revisões, com datas simuladas e contas à mão; os estágios, os marcos datados, o próximo marco e o texto do que falta, as novidades, e que ela nunca murcha. No desenho de `app/ui/arvore.js`: o que cabe em cada estágio, nenhuma cor escrita, posições estáveis e o texto para o leitor de tela.
- `cantinho.test.mjs`: o Cantinho do Vitor (D45). O formato do cantinho e da trilha do repositório (as quatro etapas, as referências e os marcos de cada uma); o progresso (a etapa atual e o próximo marco); a estante (um livro por marco, atributos estáveis, a etapa completa cabendo na prateleira); as sessões do cronômetro do cantinho (pausas, dia, duração que só diminui, ids no padrão do backup); a cena em pixel art (nenhuma cor escrita, o texto do leitor de tela e as áreas tocáveis de 44 px); e as partituras da música, com o Prelúdio de Bach conferido acorde por acorde e a melodia do noturno nas notas do acorde.
- `pratica.test.mjs`: a prática intercalada e o caderno de erros de `app/features/revisoes/pratica.js`: a prioridade (errada da última vez, nunca respondida, acertada há mais tempo), a intercalação (nunca a mesma unidade em seguida, alternando as disciplinas), as já feitas na visita que ficam de fora, e o caderno por disciplina, com a pendente, a corrigida e a que voltou a errar.
- `revisoes.test.mjs`: a escada das Revisões de hoje em `app/features/revisoes/escada.js` (D21), com datas simuladas e as contas feitas à mão: a subida inteira até 30 dias (virando o ano), o erro que volta para 1 dia, o acerto antecipado que não sobe e o atrasado que sobe a partir do dia em que aconteceu, várias tentativas no mesmo dia, o dia no fuso do aparelho, a fila do dia e a próxima data, e a `origem` da tentativa.
- `resumo.test.mjs`: o resumo de fim de sessão de `app/features/cronometro/resumo.js`: a janela da sessão (com as bordas), a duração ajustada, o total do dia com a meta cumprida e a não cumprida, as unidades lidas e as questões com os acertos, e as revisões (vencida hoje, próxima data ou nenhuma), com as frases do card.
- `teste-se.test.mjs`: o Teste-se de `app/features/questoes/teste.js`: ler o número digitado (vírgula, ponto, milhar), corrigir a escolha pelo índice, o número pela tolerância relativa (com o limite incluído e valor negativo) e a discursiva pelos critérios marcados, o selo "verificada", o registro da tentativa (id no padrão do backup, tempo nunca negativo) e as questões reais dos pacotes, que aceitam a própria resposta digitada com vírgula.
- `pacotes.test.mjs`: toda fórmula das unidades e das questões de todos os pacotes compila no KaTeX do repositório (`app/vendor/katex`), no modo estrito, sem `$` sobrando. O formato dos pacotes é conferido pelo `ferramentas/validar.py`, e o próprio validador tem um teste: `ferramentas/validar_teste.py`, que monta um pacote sintético e confere que cada tipo de erro é barrado.

## Regressão no navegador (fim de bloco)
Dois scripts que abrem o app de verdade, num WebKit (o motor do Safari) com perfil de iPhone e num Chromium. Não são `*.test.mjs`: a validação automática não roda, porque precisam de navegador. Rodam no ponto de controle de cada bloco, só com dados sintéticos (`dados16.mjs`) e com o relógio da página fixo em 29/11/2026 18:00, para a tela bater com as contas à mão.

- `regressao.mjs`: os fluxos que os testes do Bloco 1 (t12 a t16) conferiam, no app novo: importar a v0.5 e de novo, sem duplicar; semana, mês, Estudar e Hoje; o cronômetro (pausa, interrupção, recarregar no meio, foco obrigatório, duração, sessão encerrada que volta, faixa, descartar); sessão à mão, editada e apagada; meta nova; o catálogo e a matrícula; a cópia e a ida e volta para um aparelho limpo; offline (só no Chromium).
- `varredura.mjs`: todas as telas × 360, 390 e 430 px (WebKit) e 1280 px (Chromium) × claro e escuro, também com os `<details>` abertos. Aponta rolagem lateral, erro no console e alvo menor que 44 px (o link no meio de uma frase é marcado como "dentro do texto" e pode ficar). Guarda um print de cada tela em 360 e 1280 px, na pasta `telas/` da saída. A regressão termina com erro se uma verificação falhar; a varredura só lista o que achou. Os dois ignoram o 404 do `pacote.json`: é como a página da disciplina descobre que ela ainda não tem pacote.

Pré-requisito: o Playwright com o WebKit e o Chromium instalados (`npx playwright install webkit chromium`). O `playwright-core` vem do `node_modules`, da variável `PLAYWRIGHT_CORE` (caminho do `index.mjs`) ou do `@playwright/cli` instalado com `npm i -g`. Para rodar, sirva o app e passe uma pasta de saída fora do repositório:

```
python3 -m http.server 8000
TZ=America/Sao_Paulo node testes/regressao.mjs http://localhost:8000/ ../saida-regressao
TZ=America/Sao_Paulo node testes/varredura.mjs http://localhost:8000/ ../saida-regressao wk360
```

A varredura usa o backup v0.5 sintético que a regressão grava na pasta de saída, então rode a regressão antes. O último argumento escolhe uma largura (`wk360`, `wk390`, `wk430` ou `cr1280`); sem ele, faz todas, o que demora. Rode um script por vez: vários navegadores ao mesmo tempo contra o `http.server` deram arquivos pela metade. O WebKit do Playwright no Windows não recarrega offline, por isso o offline fica no Chromium e no iPhone, com o modo avião.

Os testes de tela do Bloco 1 dependiam do banco do artifact. Eles saíram do repositório junto com o `legado/bloco1/`, no ponto de controle do Bloco 2, e continuam no histórico do Git (`git show 3957a73:legado/bloco1/testes/<arquivo>`).
