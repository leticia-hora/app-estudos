# Decisões

Registro das decisões do projeto, em ordem. Começa no pivô para este repositório (D14); as decisões D01 a D13 ficaram no Projeto do claude.ai e as que continuam valendo estão resumidas no fim. Nova decisão: próximo número, data, o que foi decidido, por quê e a consequência.

## D14 · 04/12/2026 · O projeto passa a viver num repositório no GitHub
- **Decisão:** o app sai do artifact do Claude e passa a ser desenvolvido neste repositório, em paralelo pela Letícia e pelo colega, cada um com o próprio Claude Code e a própria conta Pro.
- **Por quê:** o artifact pertence a uma conta só; o repositório dá fonte única da verdade, histórico e revisão por pull request.
- **Consequência:** o Bloco 1 foi inventariado e migrado (`legado/bloco1/` guarda o que será refeito).

## D15 · 04/12/2026 · Stack: site estático, PWA, GitHub Pages e IndexedDB
- **Decisão:** HTML, CSS e JavaScript em módulos, sem build; instalável no iPhone (PWA); publicado no GitHub Pages; dados de estudo no navegador, com exportar e importar JSON.
- **Por quê:** é a opção mais simples que funciona para duas pessoas em paralelo, sem serviço pago.
- **Consequência:** perdemos a sincronização automática, a IA dentro do app e a leitura direta dos dados pelo Claude que o artifact oferecia (ver D17 e D20).

## D16 · 04/12/2026 · Repositório público
- **Decisão:** repositório público.
- **Por quê:** no GitHub Free, o Pages só publica a partir de repositório público; o site publicado seria público de qualquer forma; as Actions são grátis em repositório público; o código vira portfólio.
- **Consequência:** nada sensível entra no repositório (dados de estudo, Embraer, provas, segredos). Se um dia mudar para privado, a dona precisa do GitHub Pro de estudante para manter o Pages.

## D17 · 04/12/2026 · Sincronização entre aparelhos
- **Decisão:** "Levar meus dados" e "Trazer dados" (arquivo JSON com mesclagem registro a registro). Sincronização automática fica opcional para depois, com um repositório privado só de dados e um token guardado só no aparelho.
- **Por quê:** o navegador não sincroniza iPhone e notebook, e o app instalado no iPhone tem armazenamento separado do Safari.
- **Consequência:** lembrete semanal de backup no app; o app no iPhone deve ser usado sempre pelo ícone.

## D18 · 04/12/2026 · Escopo C: pessoal agora, configurável depois
- **Decisão:** o app nasce com as trilhas da Letícia, descritas em arquivos de dados, sem a tela de escolha de trilhas.
- **Por quê:** começa mais rápido sem fechar a porta para o colega usar com as próprias trilhas.
- **Consequência:** o código lê trilhas e pacotes de `conteudo/`; a tela "Minhas trilhas" fica fora do núcleo.

## D19 · 04/12/2026 · Visual B, "Pastel sereno"
- **Decisão:** direção B da prévia: fundo claro levemente lavanda, cor por área em tons pastel (lavanda, céu, menta e pêssego), cantos arredondados, Fraunces nos títulos e Figtree no texto, com tema escuro.
- **Por quê:** escolha da Letícia entre as três direções da prévia.
- **Consequência:** `docs/DESIGN.md` e `app/ui/tokens.css` são a referência visual dos dois Claudes; substitui a D09 ("Instrumento de precisão"). Ajuste em relação à prévia: os pontos de cor de céu, menta e pêssego ficaram um pouco mais escuros para passar no contraste mínimo de 3:1.

## D20 · 04/12/2026 · Sem IA dentro do app: botão "Copiar prompt"
- **Decisão:** em vez de chamar uma IA, o app monta a questão, a resposta da Letícia e o contexto num texto para colar no Claude.
- **Por quê:** um site estático não chama IA sem chave paga, e o repositório não pode ter segredos.
- **Consequência:** substitui a antiga sub-etapa 3.5 e a D04. Para análises dos dados, a Letícia exporta o JSON e anexa no chat. Confirmado pela Letícia em 19/12, no ponto de controle do Bloco 3 (opção A do PR #101): as questões que o Claude cria no "Mais questões parecidas" (3.7) ficam na conversa de lá, e o banco do app continua só com questões conferidas no SymPy.

## D21 · 04/12/2026 · Revisões de hoje com a escada 1, 3, 7, 14 e 30 dias
- **Decisão:** cada cartão sobe na escada a cada acerto; um erro volta para 1 dia.
- **Por quê:** é simples de conferir e é o exemplo dado pela Letícia.
- **Consequência:** o histórico de revisões é guardado completo, para trocar pelo FSRS no futuro sem perder nada.
- **Como ficou na 3.4 (11/12/2026):** o cartão é a questão. O histórico é a loja `tentativas` (cada resposta do Teste-se ou da aba Revisões, com `origem`), e a escada é recalculada a partir dela em `app/features/revisoes/escada.js`: a primeira tentativa abre o cartão em 1 dia; um acerto no dia da revisão ou depois sobe um degrau; um erro, em qualquer dia, volta para 1 dia; um acerto antes do dia não muda nada. Trocar pelo FSRS é trocar só essa conta.

## D22 · 04/12/2026 · Constância sem punição
- **Decisão:** o critério da D12 continua (um dia com 30 min ou mais de estudo conta). A tela mostra a semana e o mês, com dias sem estudo em cinza neutro, sem "elo quebrado" em destaque, sem vermelho e sem excesso de medalhas.
- **Por quê:** motivação sem ansiedade.
- **Consequência:** a corrente do Bloco 1 é refeita na 2.5.

## D23 · 04/12/2026 · Provas antigas, PDFs, slides e vídeos fora do repositório
- **Decisão:** provas e listas dos professores continuam calibrando o nível USP, mas só nas conversas. No repositório entram apenas resumos e questões escritos por nós, com as fontes citadas.
- **Por quê:** direitos autorais e repositório público.
- **Consequência:** a validação recusa PDF, slides e vídeo.

## D24 · 04/12/2026 · Duas filas de trabalho e fluxo Git
- **Decisão:** a divisão de módulos do `docs/PLANO.md`, uma branch por tarefa, pull request para a `main`, revisão rápida da outra pessoa e `main` protegida.
- **Por quê:** trabalhar ao mesmo tempo sem editar os mesmos arquivos e sem esgotar o limite do Pro de uma pessoa só.
- **Consequência:** o ritual de sessão (começa com `git pull`, termina com a passagem de bastão no ANDAMENTO.md) está no CLAUDE.md.

## D25 · 04/12/2026 · Código em ES modules, sem build
- **Decisão:** todo código novo é módulo ES; as funções puras do Bloco 1 (`app/core/calc.js` e `util.js`) são convertidas na 2.1.
- **Por quê:** funciona direto no navegador e no Node, sem ferramenta de build.
- **Consequência:** `testes/calc.test.mjs` precisa continuar passando depois da conversão.

## D26 · 05/12/2026 · O colega assume as tarefas da Letícia
- **Decisão:** a pedido da Letícia, o colega passa a executar todas as tarefas de desenvolvimento e de conteúdo, inclusive as que eram dela na divisão do `docs/PLANO.md`, e avança na ordem da fila do `ANDAMENTO.md`. A Letícia revisa e aprova os pull requests e toma as decisões de produto.
- **Por quê:** a Letícia quer que o app avance o máximo possível com o colega à frente do desenvolvimento.
- **Consequência:** substitui as duas filas da D24 por uma só; o fluxo Git da D24 continua igual. O ritmo passa a ser o do limite semanal do Pro do colega. Continuam com a Letícia: aprovar os pull requests (a `main` exige 1 aprovação e ninguém aprova o próprio), decidir as divergências do plano e as pendências E03 a E06, informar as disciplinas em curso e as datas de prova, importar o backup real da v0.5 e testar no iPhone. Uma divergência trava só a tarefa afetada; o colega segue com as tarefas independentes enquanto a Letícia decide. Se o colega bater o limite semanal, a Letícia pode puxar a próxima tarefa.

## D27 · 09/12/2026 · Componentes do estudo ativo entram com as telas que os usam
- **Decisão:** a Unidade de estudo, o Teste-se e o Resumo de fim de sessão (`docs/DESIGN.md` §5) entram na 3.2, na 3.3 e na 3.6, junto das telas que os usam, e não na 2.3. Foi a opção 1 da divergência registrada no PR #9, que a Letícia aprovou no merge.
- **Por quê:** esses componentes dependem do formato do pacote, que só fecha na 3.1; feitos antes, corriam o risco de ser refeitos.
- **Consequência:** a página `#componentes` mostra por enquanto só os componentes do Bloco 2; cada um dos outros entra nela na etapa em que for feito.

## D28 · 10/12/2026 · Pacote-piloto: SEM0403, do semestre seguinte
- **Decisão:** proposta pelo colega com as disciplinas que a Letícia passou em 10/12; ela confirma no merge do PR da 3.1. O pacote-piloto é a SEM0403 Fundamentos da Mecânica dos Fluidos. Depois dele, os pacotes das outras disciplinas do semestre seguinte: SEM0172 Vibrações Mecânicas, SEM0241 Elementos de Máquinas I, SEL0404 Eletricidade II, SEM0251 Sistemas de Refrigeração e Condicionamento de Ar e SME0320 Estatística I.
- **Por quê:** a regra era começar pela disciplina em curso com a prova mais próxima, mas todas as provas do semestre já tinham passado (a última foi em 08/12). Preparar o semestre seguinte deixa o conteúdo pronto antes das aulas. A Mecânica dos Fluidos é a base da aerodinâmica e do CFD, e tem muita conta para o SymPy conferir.
- **Consequência:** a ordem dos outros cinco pode mudar quando saírem as datas de prova; as datas não entram no repositório. A Letícia marca as matrículas no próprio app.

## D29 · 10/12/2026 · Etapas em issues do GitHub
- **Decisão:** a pedido da Letícia, cada etapa do plano, cada pacote e cada decisão ou insumo dela tem uma issue, com marco por bloco, rótulos por tipo e área e o detalhamento da entrega, do aceite e das dependências. As etapas já feitas ficaram em issues fechadas (#17 a #26), ligadas aos PRs. O PR de cada etapa traz `Resolve #` com o número da issue, que fecha sozinha no merge.
- **Por quê:** deixar o projeto organizado, descritivo e auditável, etapa por etapa.
- **Consequência:** a fila do `ANDAMENTO.md` cita as issues, na ordem; o estado vivo e a passagem de bastão continuam no `ANDAMENTO.md`. Issue com o rótulo "aguardando decisão" espera a issue de decisão citada nela. Decisão nova vira issue com o rótulo "tipo: decisão", atribuída à Letícia. O repositório é público: datas de prova, notas e dados pessoais não entram em issues.

## D30 · 10/12/2026 · Prova de inglês principal: Duolingo English Test (E04)
- **Decisão:** a trilha de inglês geral (ID-1) prepara primeiro para o Duolingo English Test, com meta 115.
- **Por quê:** escolha da Letícia na issue #28; a meta de 115 já estava no plano (C12).
- **Consequência:** a ID-1 (#75) deixa de esperar decisão. As outras provas do C12 podem entrar depois, como preparação extra.

## D31 · 10/12/2026 · Lista final de Aeronáutica e critério da certificação (E05)
- **Decisão:** as 7 disciplinas propostas continuam, com a AER-7 Compósitos opcional, e entra a AER-8 Regulamentação e certificação aeronáutica. Cada disciplina se conclui com a teoria estudada, um acerto mínimo em N3 e N4 e um projeto aplicado; o certificado sai só com todos os critérios cumpridos.
- **Por quê:** escolha da Letícia na issue #29.
- **Consequência:** os pacotes AER-1 a AER-7 (#63 a #69) deixam de esperar decisão, e a AER-8 ganhou a issue #79 e a linha no `conteudo/trilhas.json`. O valor do acerto mínimo é proposto na 5.2 (#56) e confirmado pela Letícia no PR. A AER-8 usa só regulamentos públicos, nada de processo interno da Embraer (C04).

## D32 · 10/12/2026 · Licenças de Ansys e MATLAB: versões de estudante ou da universidade (E03)
- **Decisão:** a prática de FEA e de MATLAB/Simulink usa versões de estudante ou licenças da universidade; as trilhas SW-2 e SW-5 seguem o plano original, com Ansys Mechanical e MATLAB/Simulink.
- **Por quê:** escolha da Letícia na issue #27.
- **Consequência:** a SW-2 (#71) e a SW-5 (#74) deixam de esperar decisão; o caminho só com ferramentas gratuitas sai do escopo delas.

## D33 · 10/12/2026 · Meta de mandarim: HSK 2 em 2027, com prova (E06)
- **Decisão:** a trilha de mandarim (ID-3) mira o HSK 2 em 2027, com prova.
- **Por quê:** escolha da Letícia na issue #30.
- **Consequência:** a ID-3 (#77) deixa de esperar decisão e segue o formato do HSK 2, com simulados. Com a E06, todas as pendências E01 a E06 estão resolvidas.

## D34 · 10/12/2026 · Ícone novo; contraste da EESC e meta da semana mantidos
- **Decisão:** o ícone do app muda para um mais bonito, que lembre um app de estudos universitário. Os segmentos da EESC continuam como estão (2,95:1 no claro, só como reforço do texto), e a meta da semana continua sendo a soma das metas diárias.
- **Por quê:** escolhas da Letícia na issue #33.
- **Consequência:** issue #80, com 2 ou 3 propostas de ícone para a Letícia escolher no PR; sem logotipo ou marca da USP, da EESC ou de terceiros. No PR #82, ela escolheu a B: capelo de formatura em branco sobre a cor primária.

## D35 · 10/12/2026 · App configurável para outras pessoas
- **Decisão:** a 5.7 "Minhas trilhas" entra no escopo: cada pessoa escolhe as próprias trilhas.
- **Por quê:** escolha da Letícia na issue #34, que completa o "configurável depois" da D18.
- **Consequência:** a 5.7 (#61) entra na fila, no fim do Bloco 5, antes do ponto de controle final.

## D36 · 10/12/2026 · Sincronização automática entre aparelhos
- **Decisão:** a 5.6 entra no escopo: os dados sincronizam sozinhos entre o iPhone e o computador, com um repositório privado só de dados e um token guardado só no aparelho (D17).
- **Por quê:** escolha da Letícia na issue #35.
- **Consequência:** a 5.6 (#60) entra na fila. Na hora, a Letícia cria o repositório privado e o token com acesso só a ele, com um passo a passo; o "Levar/Trazer dados" continua como reserva.

## D37 · 10/12/2026 · Raio-X e datas de prova passam pelo Claude do Projeto
- **Decisão:** a Letícia manda as provas antigas, as listas, a bibliografia e as datas de prova só ao Claude do Projeto, no claude.ai, que é privado. O Claude faz o Raio-X de cada disciplina e publica num comentário da issue do pacote só a análise, em palavras nossas: tópicos mais cobrados, tipos e estrutura das questões, nível, armadilhas comuns e a bibliografia (título, edição e capítulos), sem reproduzir questões e sem nome de professor. Das datas, publica só a ordem dos pacotes, na #31.
- **Por quê:** o repositório é público; esses materiais têm direitos autorais (D23) ou são dados pessoais (D28).
- **Consequência:** o material em si nunca entra no GitHub. O colega lê os comentários da issue do pacote antes de escrever o N4. A #32 marca as disciplinas com Raio-X publicado.
- **Atualização (D44, 13/12):** o colega também recebe as provas antigas e as listas e faz o Raio-X das disciplinas novas. Continua valendo que nada desse material entra no GitHub.

## D38 · 11/12/2026 · Questão discursiva com autoavaliação no Teste-se
- **Decisão:** o pacote ganha o tipo `discursiva`, com a resolução-modelo e de 2 a 6 critérios. A pessoa resolve no papel, marca a confiança, vê o modelo e marca os critérios que cumpriu; a tentativa conta como certa quando cumpre todos. O selo "verificada" vale para a numérica e para a discursiva, cujas contas o `verificacao.py` confere.
- **Por quê:** o Raio-X da SEM0403 e o da SEL0404 (#38 e #52) mostram provas dissertativas, em que parte da nota vem do método (hipóteses, equação de partida, volume de controle). Só escolha e número não treinam isso. Era a divergência 2 do PR #83; o colega escolheu a opção 1 em 11/12, e a Letícia confirma no merge.
- **Consequência:** o N4 dos pacotes com prova dissertativa usa a discursiva, a começar pela SEM0403 (#38). Sem issue própria: entra num PR que prepara a #38.

## D39 · 13/12/2026 · Árvore da constância
- **Decisão:** o app ganha uma árvore que cresce com o estudo (issue #90, 3.8). Os dias de estudo (D12), somados, sem exigir sequência, decidem o estágio: semente, broto, muda, arvoreta, árvore jovem, árvore, árvore adulta e árvore frondosa, em 1, 3, 7, 14, 30, 66 e 100 dias. As horas de foco (o tempo do cronômetro, sem as pausas) dão as folhas; os acertos (no máximo um por questão por dia) dão as flores; e cada questão que a escada de revisões já levou ao degrau de 14 dias (D21) dá um fruto. Ela aparece num card no topo de Progresso, na página `#arvore`, com os quatro eixos, o próximo marco e a história, e numa linha, em Hoje e na tela "Sessão salva" do fim da sessão (3.6), quando cresceu. Feita pelo Claude do Projeto, a pedido da Letícia; o colega revisa.
- **Por quê:** a Letícia pediu algo que ajude no compromisso e na motivação (R05, ver o hábito se formando). Os 66 dias marcam a rotina: é a média que Lally e colegas (2010) mediram para um hábito novo ficar automático, com variação de 18 a 254 dias; no mesmo estudo, perder um dia não atrapalhou a formação do hábito, o que apoia somar dias em vez de cobrar sequência.
- **Consequência:** a árvore segue a D22 e o `docs/DESIGN.md` §1: nunca murcha, não perde nada com dias sem estudo, sem confete, sem vermelho e sem medalhas avulsas; o crescimento aparece num movimento suave que some com `prefers-reduced-motion`. Nada novo é gravado: ela sai das sessões, das metas e das tentativas, então viaja no "Levar meus dados". Só a lista de marcos já mostrados fica no aparelho. Um bichinho no lugar da árvore troca só o desenho (`app/ui/arvore.js`).

## D40 · 13/12/2026 · Conteúdo a partir do livro do professor
- **Decisão:** a teoria, os resumos e as questões de cada pacote são escritos a partir do livro do professor da disciplina: o principal do programa no Júpiter ou, quando o professor da turma usa outro em aula, esse outro, que a Letícia confirma no Moodle. O colega anexa o livro no Claude dele, guardado numa pasta fora do projeto, e o Claude lê só os capítulos do bloco em que está trabalhando. Do livro vêm a notação, as definições, as convenções, a ordem e a profundidade; o texto, os exemplos, as figuras e as questões são nossos. Onde não houver livro definido, vale o conteúdo usual dos cursos de engenharia mecânica. A engenharia reversa de como cada professor cobra é o Raio-X, publicado na issue de cada pacote; desde a D44, o colega o faz com as provas antigas e as listas. A SEM0403, escrita antes desta decisão, é revista com o Hibbeler antes dos próximos pacotes (#93).
- **Por quê:** a Letícia quer o conteúdo no jeito do professor, porque é assim que a prova cobra. Até aqui, o livro entrava só como referência de capítulo no `fontes.md`, e o texto saía do conhecimento geral do modelo.
- **Consequência:** nenhum livro entra no repositório (D23): nem arquivo, nem trecho, nem figura, nem exercício. Como proteção extra, o `.gitignore` ignora a pasta `livros/` e os formatos de e-book, e a validação barra os e-books, como já barrava PDF (um livro dentro do projeto faz a validação falhar). Nenhum link para arquivo de livro no repositório ou nas issues, que são públicos. O `fontes.md` de cada pacote traz a edição usada e o capítulo e a seção de cada unidade.

## D41 · 13/12/2026 · Blocos de prova, com resumo e lista no fim
- **Decisão:** cada pacote se organiza em blocos de prova (P1, P2, P3), tirados do Raio-X, ou em blocos por tema quando a disciplina não tem prova, como a SME0320. No fim de cada bloco, depois da teoria e das questões das unidades, vêm o resumo do bloco, em lista (o que cai, conceitos-chave, fórmulas com quando usar e as hipóteses, armadilhas e um checklist com link para cada unidade), e a lista do bloco, com as questões N3 e N4 das unidades misturadas, como um simulado. A etapa nova é a 3.9 (#92).
- **Por quê:** pedido da Letícia em 13/12. A prova cobre um bloco inteiro: o resumo junta o que está espalhado nas unidades, e a lista treina a troca de assunto que a prova exige.
- **Consequência:** o formato do pacote (3.1) ganha os blocos e um resumo por bloco, e a validação passa a conferir os dois. As fórmulas dos resumos entram no `verificacao.py`. A etapa 4.3 continua sendo o resumo do que foi estudado no dia, na semana e no mês (R10).

## D42 · 13/12/2026 · Raio-X numa pasta privada do Drive, para o colega
- **Decisão:** os Raio-X ficam também numa pasta do Drive da Letícia, "Raio-X da Letícia · app de estudos", com um índice. Lá estão os seis do semestre seguinte, em PDF e num arquivo de texto, com as notas do acervo, e os materiais de estudo das conversas anteriores do Projeto, que a Letícia salva ali. A pasta é privada e compartilhada só com o colega; o `CLAUDE.md` traz o link, para o Claude dele saber o que são os Raio-X da Letícia e onde estão.
- **Por quê:** pedido da Letícia em 13/12. A issue do pacote traz só a versão pública; assim o Claude do colega lê a análise completa sem que nada dela vá para o repositório público.
- **Consequência:** a D37 continua valendo para o repositório e as issues: nada da pasta é copiado para eles, nem nome de professor, nem data de prova. Cada edição nova de um Raio-X vai para a pasta e, na versão pública, para a issue do pacote; desde a D44, quem faz é o colega.

## D43 · 13/12/2026 · Figura em toda questão e explicação que precisar
- **Decisão:** toda questão cujo enunciado dependa de uma geometria, de um sistema ou de um gráfico (tanque, comporta, manômetro, tubulação, volume de controle, circuito, mecanismo, diagrama de corpo livre, curva) traz uma figura, e toda unidade tem a figura ao lado de cada conceito-chave, como o plano já pedia. O resumo do bloco também pode ter figuras. As issues de tela ou de fluxo trazem uma maquete ou um diagrama.
- **Por quê:** pedido da Letícia em 13/12: a figura faz ver o problema e entender a teoria. Nas provas de Fluidos, quase toda questão vem com figura (Raio-X da #38), e hoje nenhuma das 75 questões da SEM0403 tem figura, e 5 das 25 unidades estão sem.
- **Consequência:** o formato da questão ganha o campo da figura, e a validação confere que ela existe e tem descrição (3.9, #92). A SEM0403 recebe as figuras que faltam (#93), e os pacotes #50 a #54 já nascem com elas. As figuras seguem as regras de sempre: desenhadas por nós em SVG, sem cor escrita e com descrição para o leitor de tela.

## D44 · 13/12/2026 · O colega anexa as provas antigas e as listas e faz o Raio-X
- **Decisão:** além do livro do professor (D40), o colega anexa no Claude dele as provas antigas e as listas de exercícios de cada disciplina, guardadas numa pasta fora do projeto. O Claude dele passa a fazer a engenharia reversa, o Raio-X: como é a prova, o que cada prova cobra, o nível e as armadilhas. Com o livro e o Raio-X, ele escreve a teoria, os resumos, as listas dos blocos e o N4 no jeito do professor. Os seis Raio-X já feitos pelo Claude do Projeto (#38 e #50 a #54) ficam como base. Cada Raio-X novo, ou edição nova, vai para a pasta do Drive (D42), e a versão pública, sem nome de professor nem data de prova, para a issue do pacote.
- **Por quê:** pedido da Letícia em 13/12: quem escreve o conteúdo lê direto o livro, as provas e as listas, sem intermediário.
- **Consequência:** muda a D37, em que só o Claude do Projeto recebia esse material. As regras do repositório público continuam: nada de prova, lista, foto de prova ou questão reproduzida no repositório ou nas issues, e as questões do app continuam escritas por nós. As fotos de prova ficam fora do projeto, porque a validação não barra imagens (os ícones do app são PNG); como proteção extra, o `.gitignore` ignora as pastas `provas/` e `listas/`. A Letícia dá ao colega acesso ao material, as pastas do Drive com as provas e as listas.

## D45 · 17/12/2026 · Cantinho do Vitor, um portal dentro do app
- **Decisão:** o app ganha um apêndice para o Vitor, o colega que constrói o app com a Letícia: o Cantinho do Vitor (issue #95). Entra-se por um portal, o card "Cantinho do Vitor" em Estudar, como num outro mundo: a paleta muda e a barra das abas some. É uma biblioteca em pixel art, à noite, com a personalidade dele, calma, serena e quieta: leitura, música e o gato, o Nego Nei, preto e branco, que dorme sobre um livro aberto, com a coleira de plaquinha dourada e o nome bordado no pano da mesa. Atrás dele, a estante mostra o progresso: uma prateleira por etapa da trilha e um livro por marco concluído. Por enquanto, uma disciplina, Estruturas de Dados e POO, em quatro etapas (Base de POO, Intuição de estruturas de dados, Domínio técnico e Domínio prático), com as referências e a ordem do roteiro da Letícia, os links conferidos e os marcos de cada referência. O cantinho tem um cronômetro próprio, que guarda as sessões como volumes da estante, e música livre de direitos gerada pelo próprio app: lo-fi, bossa no estilo MPB e um noturno para flauta, compostos para o app, e o Prelúdio em Dó maior, BWV 846, de Bach, em domínio público, além de chuva, lareira e ruído marrom. No aparelho do Vitor, o app pode abrir direto no cantinho. Feito pelo Claude do Projeto, a pedido da Letícia; o Vitor revisa.
- **Por quê:** pedido da Letícia em 17/12: o app vinha sendo feito ao gosto dela e com as disciplinas dela, e o Vitor ganha um espaço com a cara dele. A estante como progresso, o selo, o crachá com as horas e a lista de músicas vêm da referência visual que ela mandou.
- **Consequência:** antecipa, para uma pessoa e uma disciplina, a ideia da 5.7 "Minhas trilhas" (D35), sem a tela de escolha: o cantinho é descrito em arquivos (`conteudo/cantinhos/vitor/`), e outra disciplina entra como mais um arquivo da trilha. Os dados ficam na loja `cantinho` (banco na versão 4), que vai no "Levar meus dados", e não entram na constância, na árvore nem no Progresso. O visual é uma direção própria, "Biblioteca aconchegante" (`docs/DESIGN.md` §8): madeira escura, luz amarela e dourado, a mesma nos dois temas, com os tokens `--vit-*` e contraste AA. O movimento é lento e contínuo (chuva, vapor e a respiração do gato) e some com `prefers-reduced-motion`; nada toca sozinho. Teoria e questões próprias de Estruturas de Dados e POO, no formato de pacote, ficam para depois, se o Vitor quiser (D40).

## D46 · 19/12/2026 · A janela da Letícia: as cores dos Raio-X, aviões, chuva e sons para estudar
- **Decisão:** o resto do app ganha a personalidade da Letícia (issue #114), como o cantinho tem a do Vitor; o cantinho continua como está. As cores passam a ser as dos Raio-X dela: tinta azul-marinho sobre papel claro, caixas em azul-gelo e as áreas em tons pastel (lilás, azul-céu, menta e ocre), com pouca cor de uma vez; no escuro, um voo noturno. No topo da tela Hoje, a janela de um avião, com a asa e o winglet, chovendo no pátio do aeroporto ou acima das nuvens, com o céu da hora do aparelho. A página da janela traz os sons para estudar, gerados pelo app: chuva, cabine do avião, ruído marrom, lo-fi e ondas binaurais, com volumes e misturas prontas; o som continua pelo app, num tocador pequeno sobre as abas. Substitui as cores da direção B (D19), que continua na tipografia, no espaço e no movimento.
- **Por quê:** pedido da Letícia em 19/12: o app ainda parecia genérico. Ela gosta de cores pastel como as dos Raio-X, sem colorir demais; aviões são essenciais; ela gosta de chuva; e queria um ambiente com sons para estudar, sobretudo ondas binaurais (a referência foi um vídeo de estudo com ondas binaurais). A cena ficou a critério do Claude do Projeto, para ela dizer depois o que fica e o que muda.
- **Consequência:** as ondas binaurais entram sem promessa: a tela diz que pedem fone e que os estudos sobre o efeito delas na concentração ainda não chegaram a um acordo (docs/DESIGN.md §1). As preferências de som ficam no aparelho, fora do backup. A cena e os sons têm a seção §9 do `docs/DESIGN.md` e os tokens `--jan-*`; o `contraste.py` continua conferindo todos os pares das cores do app.

## Herdadas do Projeto (continuam valendo)
- **D05** Playlists só com links conferidos; quando não houver uma boa em português, o app avisa.
- **D06 e D08** Cada sub-etapa é conferida com o plano; a Letícia só é avisada quando algo diverge, e aí recebe opções.
- **D10** Adições aprovadas: mapa de competências (AD01), certificação aeronáutica com critérios e certificado (AD02) e prompts para o Copilot na trilha CATIA (AD03).
- **D11** Catálogo: currículo 18063 do Júpiter Web, 63 obrigatórias; disciplinas de outra grade entram pelo código.
- **D12** Um dia de estudo é um dia com 30 min ou mais registrados; a meta é editável e vale a partir do dia da mudança.
- **D13** Fórmulas com KaTeX 0.16.11, agora copiado dentro do repositório.

Substituídas pelo pivô: D01 (artifact), D03 (ritmo de uma pessoa só), D04 (IA dentro do app) e D09 (visual "Instrumento de precisão").
