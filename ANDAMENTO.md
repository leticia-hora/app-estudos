# Andamento

Atualizado em 19/12/2026 · Fase: pacotes do semestre seguinte (#50 a #54); o Bloco 3 (estudo ativo) foi concluído em 19/12, com o teste da Letícia no iPhone e a regressão no site no ar; a SEM0172 (#50) começou pelo bloco P1, no PR #103, em rascunho; as cinco etapas do Bloco 4 estão nos PRs #105 a #109 (notas e média, desempenho nas questões, resumos, estudo × nota e tempo de foco ideal), esperando revisão, e o ponto de controle do Bloco 4 está em parte no #110; o Bloco 5 começou pela 5.1 (vídeos), no #111, pela 5.2 (Aeronáutica e certificado), no #112, e pela 5.3 (Softwares e prompts do Copilot), no #113

## Estado atual
- Repositório criado pela Letícia; o colega aceitou o convite em 04/12. Kit inicial no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- Configuração concluída em 05/12. O site está no ar em https://leticia-hora.github.io/app-estudos/ e é publicado de novo a cada merge na `main`. A `main` está protegida pela regra "main protegida": pull request com 1 aprovação, verificação `validar` passando, sem force push e sem exclusão. Merge só com squash, e a branch se apaga sozinha depois do merge (regra ajustada pela Letícia em 09/12).
- **D26 (05/12):** o colega assume todas as tarefas, inclusive as que eram da Letícia, e segue a fila abaixo, na ordem. A Letícia revisa e aprova os pull requests (ninguém aprova o próprio) e toma as decisões de produto.
- Backup da v0.5 exportado pela Letícia em 05/12 e guardado fora do repositório. A importação de verdade é no ponto de controle do Bloco 2, de dentro do app instalado no iPhone, com um backup novo da v0.5 exportado no dia.
- Casca do app pronta (2.1) e no ar: `index.html` com as quatro abas do `docs/DESIGN.md` (Hoje, Estudar, Revisões e Progresso), rotas por hash em `app/core/rotas.js`, `manifest.webmanifest`, ícones em `app/ui/icones/` e `sw.js` (abre offline a partir da primeira visita). `app/core/calc.js` e `util.js` já são módulos ES.
- Dados no aparelho (2.2): IndexedDB em `app/core/dados.js`. Em **Progresso → Seus dados**, "Levar meus dados" baixa uma cópia em JSON e "Trazer dados" mistura registro a registro (vale o mais novo); aceita também o backup da v0.5.
- Componentes de interface (2.3): `app/ui/componentes.css` e `app/ui/componentes.js`, a partir do `docs/DESIGN.md` §5. A página `#componentes` mostra cada um com dados de exemplo.
- Disciplinas (2.4): em **Estudar**, as matriculadas, com o tempo já estudado; o catálogo da EESC (as 63 obrigatórias do currículo 18063), com a matrícula em cada linha e "Adicionar pelo código"; a página de cada disciplina, com o tempo estudado, os requisitos e as sessões recentes.
- Cronômetro e constância (2.5): o cronômetro (`#cronometro`, pela aba Hoje ou por "Estudar agora" na disciplina) com pausa, interrupções, foco de 1 a 5 e duração ajustável no fim; uma faixa no topo das telas enquanto há sessão em andamento; registrar à mão, editar e apagar sessões; em **Progresso**, a semana (anel até a soma das metas diárias e os sete dias), o mês, a meta diária e as sessões recentes.
- Tela Hoje, versão 1 (2.7): "Continue de onde parou" a partir da última sessão, a semana, "Para hoje" com as matriculadas menos estudadas em 7 dias e o lembrete semanal de backup.
- Leitor de unidades (3.2): na página da disciplina com pacote, a seção Teoria lista os tópicos e as unidades; cada unidade (`#unidade/<código>/<id>`) mostra a área, os segmentos, "Unidade k de n", o texto, as figuras no tema e as fórmulas no KaTeX. "Marquei como lida" grava na loja `leitura` (banco na versão 2), que vai junto em "Levar meus dados"; a tela Hoje continua pela próxima unidade. O pacote abre offline depois da primeira visita à disciplina.
- Teste-se (3.3): no fim de cada unidade, as questões dela, uma por card, com o nível e o selo "verificada" nas numéricas. A pessoa responde, marca "Quão seguro você está?" (Chutei, Em dúvida ou Sabia) e confere; o retorno vem na hora, com a resolução. Cada tentativa vai para a loja `tentativas` (banco na versão 3), que vai junto em "Levar meus dados". Desde a D38, a questão discursiva (o N4 das provas dissertativas): a pessoa resolve no papel, vê a resolução-modelo e marca os critérios que cumpriu.
- Revisões de hoje (3.4): a aba Revisões traz as questões que vencem no dia, com a escada da D21 (1, 3, 7, 14 e 30 dias; um erro volta para 1 dia), calculada a partir da loja `tentativas`, que é o histórico completo. A tela Hoje mostra uma linha quando há revisão vencida. Na mesma aba (3.5): a prática intercalada (`#pratica`, 6 questões das unidades já estudadas, os erros primeiro, sem a mesma unidade em seguida) e o caderno de erros (`#erros`, por disciplina, com a resolução e as datas).
- Resumo de fim de sessão (3.6): ao salvar a sessão do cronômetro, um card com até três linhas: o tempo e a meta do dia, as unidades lidas e as questões respondidas durante a sessão, e a próxima revisão (ou as que esperam hoje), sem culpa (D22).
- "Copiar prompt" (3.7, D20, #42, PR #100, no ar desde 19/12): em cada questão (Teste-se, Revisões, prática e lista do bloco) e no caderno de erros, a seção recolhida "Levar ao Claude", com três pedidos (explicar de outro jeito, mais questões parecidas e corrigir o raciocínio). Cada um copia um texto com a disciplina, a unidade, o nível, a questão e a resposta dada; a resposta certa e a resolução só entram depois de conferir. Sem nenhuma chamada de rede; se a cópia falhar, o texto aparece selecionado.
- Árvore da constância (3.8, D39): uma árvore que cresce com o estudo, num card no topo de **Progresso** e na página `#arvore`. Os dias de estudo, somados, decidem o estágio (semente a árvore frondosa, em 1, 3, 7, 14, 30, 66 e 100 dias); as horas de foco dão folhas; os acertos, flores; e as questões que a escada já levou aos 14 dias, frutos. A tela Hoje e o fim da sessão mostram "Sua árvore cresceu" quando chega um marco novo. Nunca murcha e não grava nada novo: sai das sessões, das metas e das tentativas.
- **D40 a D44 (13/12):** a teoria, os resumos e as questões de cada pacote saem do livro do professor, que o colega anexa no Claude dele, numa pasta fora do projeto. Ele anexa também as provas antigas e as listas e faz o Raio-X das disciplinas novas; os seis já feitos ficam como base (D44). Cada pacote ganha blocos de prova, com um resumo em lista e uma lista de questões no fim de cada bloco (3.9, #92). A SEM0403 é revista com o Hibbeler antes dos próximos pacotes (#93). Os Raio-X completos ficam numa pasta privada do Drive da Letícia, compartilhada com o colega, com o link no `CLAUDE.md` (D42). Toda questão que dependa de uma geometria, de um sistema ou de um gráfico ganha figura (D43).
- **Blocos de prova (3.9, #92, D41 e D43, PR #97, no ar desde 18/12):** o pacote ganha os blocos (P1, P2, P3) no `pacote.json`, e cada bloco, um resumo (`blocos/<id>.md`) e questões só dele (`blocos/<id>.json`), que juntam assuntos como a prova. Na página da disciplina, a Teoria vem agrupada por bloco, com "Resumo da P1" e "Lista da P1" no fim de cada um; a última unidade de um bloco termina com o card "Fim da P1". O resumo (`#resumo/<CÓDIGO>/<bloco>`) traz o que cai na prova, os conceitos-chave, as fórmulas com quando usar e as hipóteses, as armadilhas e o "Sei fazer?", cujas marcas ficam na loja `checklist` (banco na versão 5), que vai junto em "Levar meus dados". A lista (`#lista/<CÓDIGO>/<bloco>`) mistura as questões N3 e N4 das unidades e as do bloco, 6 de cada vez, e as tentativas entram na escada das Revisões. Toda questão pode ter figura (D43), que aparece no Teste-se, nas Revisões, na prática, na lista e no caderno de erros. A validação confere os blocos, os resumos e as figuras. Um pacote sem blocos abre como antes.
- **SEM0403 em blocos (#93, PR #98, no ar desde 18/12):** a SEM0403 revista com o Hibbeler e organizada em blocos, a partir do acervo da disciplina que a Letícia trouxe: P1 (tópicos 1 a 3), P2 (4 e 5) e P3 (6 a 9), cada um com resumo e lista. Ganhou a unidade 26, de viscosidade em folgas finas, e 24 questões (q76 a q99, 21 delas só dos blocos), e passou a ter 26 unidades, 99 questões (21 discursivas) e 56 figuras, com figura em toda questão que depende de uma geometria, de um sistema ou de um gráfico (D43). A notação, as definições e as convenções seguem o livro, menos o rendimento, que continua $\eta$. O Raio-X da disciplina ganhou a edição 2, feita sobre o acervo maior: o completo na pasta do Drive (D42) e o público na #38.
- **SEM0172 em andamento (#50, PR #103, em rascunho, 19/12):** o Raio-X da disciplina ganhou a edição 2, sobre 21 provas das duas linhas de professor: o público na #50 e o completo, fora do repositório, para a pasta do Drive (D42). O pacote começou pelo bloco P1, de 1 grau de liberdade, escrito a partir do Rao (5ª ed.): 17 unidades, 69 questões (3 discursivas) e 41 figuras, com o resumo e a lista da P1. A P2 (N graus de liberdade, livre), a P3 (forçada e absorvedor dinâmico) e a Parte extra (sistemas contínuos) vêm a seguir, na mesma branch.
- **Cantinho do Vitor (D45, #95, PR #96, aprovado pelo Vitor em 17/12):** a área do Vitor, em que se entra pelo card "Cantinho do Vitor" em **Estudar**, como por um portal: a paleta muda e as abas somem. É uma biblioteca em pixel art, à noite, com o Nego Nei, preto e branco, dormindo sobre um livro aberto, com a coleira de plaquinha dourada e o nome bordado no pano da mesa; atrás dele, a estante, com uma prateleira por etapa e um livro por marco feito. A trilha de Estruturas de Dados e POO tem quatro etapas, com as referências do roteiro da Letícia e 91 marcos; o cronômetro do cantinho guarda as sessões como volumes; a música é gerada pelo app (lo-fi, Bach, noturno para flauta, bossa, chuva, lareira e ruído marrom). Os dados ficam na loja `cantinho` (banco na versão 4), fora da constância, da árvore e do Progresso. O cantinho é do Vitor: mudanças no Nego Nei, nas músicas ou na trilha entram por PR, como o resto do app.
- Ponto de controle do Bloco 2 concluído em 10/12: regressão do colega no site no ar e teste da Letícia no iPhone, instalado pelo ícone, que funcionou perfeitamente (issue #24).
- Formato do pacote fechado (3.1) e pacote da SEM0403 Fundamentos da Mecânica dos Fluidos em `conteudo/eesc/SEM0403/` (D28), completo desde a #38 e revisto com o Hibbeler na #93: os 9 tópicos da ementa em 26 unidades, organizadas em três blocos de prova, 99 questões de N1 a N4 (21 discursivas, calibradas pelo Raio-X), 56 figuras e o `verificacao.py`, que confere no SymPy as fórmulas, os exemplos, as respostas e as resoluções-modelo. Desde a 2.6, a validação de cada PR confere o formato de todo pacote e compila as fórmulas no KaTeX.  A regressão no navegador do fim de cada bloco está em `testes/` (`regressao.mjs` e `varredura.mjs`).
- **Ponto de controle do Bloco 3 concluído em 19/12 (#43, PR #101):** a regressão ganhou os fluxos do estudo ativo (186 verificações, 67 delas do Bloco 3), e a varredura passou a abrir as Revisões, a prática e o caderno cheios. O app inteiro foi comparado com o texto original da Letícia. A Letícia testou no iPhone, com o passo a passo da #43, e funcionou. Na mesma data, ela confirmou a opção A da divergência da D04: as questões que o Claude cria no "Mais questões parecidas" ficam na conversa de lá, e o banco do app continua só com questões conferidas no SymPy (D20). Ainda em 19/12, a regressão (186 verificações) e a varredura passaram no site no ar.
- **Notas e média (4.1, #44, PR #105, aguardando revisão):** na página de cada disciplina, a linha "Notas e média" abre `#notas/<CÓDIGO>`: as avaliações (provas, listas e trabalhos), com o peso, a data e a nota; a média parcial, ponderada pelos pesos; e a nota necessária nas que faltam para chegar à meta, que a pessoa escolhe (padrão 5,0, a média de aprovação). Quando a meta já não dá para alcançar, a frase diz até onde a média chega, sem culpa. As avaliações ficam na loja `notas` (banco na versão 6), que vai junto em "Levar meus dados"; a meta fica no registro da disciplina.
- **Desempenho nas questões (4.2, #45, PR #106, aguardando revisão):** em **Progresso**, a linha "Desempenho nas questões" abre `#desempenho`: o acerto geral, por nível (N1 a N4) e por disciplina, com os conteúdos de cada uma (os tópicos do pacote e as listas dos blocos), a partir de todas as respostas da loja `tentativas`. A tendência compara as últimas respostas com as anteriores (a partir de 8) e vem escrita, com a seta. Cada disciplina leva ao caderno de erros dela (`#erros/<CÓDIGO>`). Nada novo é gravado.
- **Resumos do dia, da semana e do mês (4.3, #46, PR #107, aguardando revisão):** em **Progresso**, a linha "Resumo do dia, da semana e do mês" abre `#resumos`, com a escolha do período e as setas para o anterior e o seguinte. Cada período traz o tempo, as sessões, os dias de estudo, as questões com os acertos, as revisões, o tempo por disciplina e os conteúdos (as unidades lidas ou respondidas, com o link). Na semana, as barras de cada dia com a meta tracejada; no mês, o mapa de calor, os dois em SVG próprio, só com tokens (`app/ui/graficos.js`). Dia sem estudo é neutro (D22). Nada novo é gravado.
- **Estudo × nota (4.4, #47, PR #108, aguardando revisão):** na página de notas de cada disciplina, a tabela "Estudo antes de cada avaliação": para cada avaliação com data, o tempo de estudo da disciplina (com os dias), o acerto nas questões e a nota, lado a lado. O estudo de cada avaliação vai do dia seguinte à anterior até a véspera; o dia da prova não entra. O texto abaixo diz que os números não provam causa e efeito.
- **Tempo de foco ideal (4.5, #48, PR #109, aguardando revisão):** em **Progresso**, a linha "Seu tempo de foco ideal" abre `#foco`: as sessões do cronômetro ficam em faixas de duração (até 25 min, 25 a 40, 40 a 55, 55 a 75, 75 a 100 e mais de 100), cada uma com o rendimento (a nota de foco e, com 3 respostas ou mais durante a sessão, o acerto), as sessões, o foco médio e o acerto. A partir de 15 sessões com nota de foco, a estimativa mostra a faixa que rende mais e a faixa provável (as que não dá para distinguir da melhor, com 2,58 erros-padrão). Quando nenhuma se destaca, a tela diz isso. Nada novo é gravado.
- **Ponto de controle do Bloco 4 (#49), em parte (PR #110):** a regressão ganhou os fluxos do Bloco 4 (219 verificações, 33 delas do Bloco 4), e a varredura passou a abrir as notas, o desempenho e o tempo de foco cheios. A comparação do app inteiro com o texto original da Letícia e o passo a passo do iPhone estão num comentário da #49. Faltam a auditoria dos pacotes do semestre seguinte (#50 a #54) e o teste da Letícia no iPhone, por isso a #49 continua aberta.
- **Vídeos (5.1, #55, PR #111, aguardando revisão):** o `pacote.json` ganhou o campo `playlist`, conferido pela validação: a playlist do YouTube em português, já conferida (só links `https://www.youtube.com/playlist?list=...`), ou `nenhuma`, com o motivo, quando não há uma boa. Na página da disciplina com pacote, a seção "Vídeos" vem antes da Teoria, com a playlist numa linha que abre fora do app. A SEM0403 tem a playlist das aulas gravadas que a Letícia indicou; a da SEM0172 entra depois do merge do #103.
- **Aeronáutica e certificado (5.2, #56, PR #112, aguardando revisão):** em **Estudar**, a seção "Áreas" leva à Aeronáutica (`#area/aeronautica`): as 8 disciplinas da D31, com quantos dos três critérios cada uma cumpriu, e o card do certificado. A página de cada trilha abre pelo `#estudar/AER-1`, com os critérios (a teoria com todas as unidades lidas, o acerto de 70% na última resposta de cada questão N3 e N4, com todas respondidas, e o projeto aplicado, que a pessoa marca como feito, com um link opcional), o projeto e a teoria. O certificado (`#certificado/aeronautica`) só sai com as 7 disciplinas obrigatórias concluídas (a AER-7 é opcional), leva o nome que a pessoa escreve e imprime sem a navegação. Os pacotes das trilhas ficam na pasta da área (`conteudo/aeronautica/AER-1/`), e o `pacote.json` de Aeronáutica precisa do `projeto`. Os projetos feitos ficam na loja `projetos` (banco na versão 7). Os 70% são a proposta da D31, para a Letícia confirmar no PR.
- **Softwares e prompts do Copilot (5.3, #57, PR #113, aguardando revisão):** em **Estudar → Áreas**, a linha de Softwares leva às 5 trilhas de projeto (`#area/softwares`), com o progresso de cada uma. Cada trilha fica em `conteudo/softwares/SW-n/trilha.json`, conferido pela validação: os marcos, um para cada objetivo do plano original, cada um com o checklist, o critério de validação e a evidência para guardar. A página da trilha (`#estudar/SW-1`) mostra os marcos em cartões que abrem (o próximo já vem aberto), e a pessoa marca cada um como feito, com um link opcional da evidência; os marcos feitos ficam na loja `marcos` (banco na versão 8). Na CATIA, os prompts genéricos para o Copilot da empresa (AD03): a pessoa escreve o nome do documento, que entra nos prompts na hora, nunca é guardado, e copia cada um. Nada da Embraer entra no app: a validação barra DSM, MPA e números de peça (C04).
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia até a importação no iPhone. O código dele saiu do repositório no ponto de controle e continua no histórico do Git (`git show 3957a73:legado/bloco1/<arquivo>`).
- **Issues (D29, 10/12):** cada etapa do plano, cada pacote e cada decisão da Letícia tem uma issue, com marco por bloco, rótulos por tipo e área e o detalhamento da entrega, do aceite e das dependências. As etapas feitas estão em issues fechadas (#17 a #26), ligadas aos PRs. A fila abaixo cita as issues, na ordem; issue com o rótulo "aguardando decisão" espera a issue de decisão citada nela.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público e D26 a D45. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia (revisa, aprova e decide)
1. Revisar e aprovar os pull requests do colega: **Files changed → Review changes → Approve**; depois **Squash and merge**. Divergências do plano chegam na seção "Divergências do plano" de cada PR.
2. Dar ao colega acesso às provas antigas e às listas de cada disciplina, as mesmas pastas do Drive que você mandou ao Claude do Projeto, para o Claude dele fazer o Raio-X das disciplinas novas (D44). O Raio-X das seis disciplinas do semestre seguinte já está nas issues dos pacotes (11/12). As datas de prova, quando saírem, entram só como ordem dos pacotes na #31: nada de data no GitHub.
3. Em cada ponto de controle (#49 e #62), testar no iPhone e contar como foi na issue. O do Bloco 3 (#43) passou em 19/12. A parte do Dia 2 do roteiro da #43 (passos 13 a 16: as Revisões do dia seguinte, o caderno, "Levar meus dados" e o modo avião) só dá para fazer no dia seguinte ao primeiro teste; se ainda não fez e algo falhar, conte numa issue nova.
4. A árvore (issue #90) está no ar desde 14/12: abrir **Progresso** no iPhone, no claro e no escuro, tocar em **Como ela cresce** e dizer se prefere outro símbolo (um bichinho, por exemplo): a troca é só no desenho. Se ela não aparecer, fechar o app e abrir de novo, que a versão nova entra.
5. Confirmar no Moodle o livro que o professor usa quando a issue do pacote pedir (por ora, a SEL0404, #52: o Chapman das aulas ou o Fitzgerald do programa) e contar ao Claude do Projeto quem é o professor da sua turma em cada disciplina do semestre seguinte, porque várias têm duas linhas de provas.
6. Salvar na pasta "2026-2 · semestre atual" do Drive (Raio-X da Letícia) os PDFs das conversas anteriores do Projeto, que o índice da pasta lista com o link de cada conversa (D42).
7. Abrir **Estudar → Cantinho do Vitor** no iPhone (se não aparecer, fechar o app e abrir de novo) e conferir a biblioteca, a estante, a música (com e sem a chave do silencioso) e o cronômetro do cantinho. Perguntar ao Vitor se o Nego Nei tem alguma marca própria, como uma mancha ou a ponta do rabo branca, para o desenho ficar igual a ele: a troca é só no desenho.
8. A SEM0403 em blocos está no ar desde 18/12: abrir **Estudar → Fundamentos da Mecânica dos Fluidos** no iPhone (se não aparecer, fechar o app e abrir de novo) e conferir a Teoria em blocos, a unidade 26, um resumo (o "Sei fazer?" marca e volta marcado) e uma lista; dizer se alguma figura ficou confusa no celular. As quatro escolhas da SEM0403 (a ordem dos tópicos, a letra do rendimento, uma unidade para Couette entre cilindros e a unidade 26) estão no PR #98: o app segue a opção A de cada uma até você decidir.
9. A SEM0172 está no PR #103, em rascunho: dá para olhar a P1 no celular antes do resto. As duas escolhas (o bloco "Parte extra" dos sistemas contínuos e a 5ª edição do Rao) estão no PR.
10. O Bloco 4 inteiro está nos PRs #105 a #109 (4.1 notas e média, 4.2 desempenho nas questões, 4.3 resumos, 4.4 estudo × nota e 4.5 tempo de foco ideal), empilhados sobre o #104, e os testes do ponto de controle estão no #110: aprove na ordem, do #104 ao #110. Depois dos merges, siga o passo a passo do iPhone que está num comentário da #49 e conte lá como foi.
11. A 5.1 (vídeos) está no PR #111, empilhado sobre o #110: aprove a lista de playlists do PR (por ora, a das aulas da SEM0403, que você indicou). Depois do merge, abra **Estudar → Fundamentos da Mecânica dos Fluidos** e toque na playlist, na seção "Vídeos": ela abre no YouTube. Depois dos merges, no iPhone: abra uma disciplina, toque em **Notas e média**, cadastre as avaliações com o peso e a data do programa e confira a nota necessária e, mais abaixo, o estudo antes de cada uma; em **Progresso → Desempenho nas questões**, confira o acerto por disciplina, conteúdo e nível; em **Progresso → Resumo do dia, da semana e do mês**, passe pelos três períodos; e abra **Progresso → Seu tempo de foco ideal** (a estimativa aparece a partir de 15 sessões com nota de foco). A escolha do #105 (a página de notas ou abas na página da disciplina) fica com você; o app segue a opção A até lá.
12. A 5.2 (Aeronáutica e certificado) está no PR #112, empilhado sobre o #111: confirme no PR o acerto mínimo de 70% nas questões N3 e N4 (a D31 pede que você confirme o valor). Depois do merge, abra **Estudar → Aeronáutica** e uma disciplina: os pacotes das 8 disciplinas ainda vão ser escritos (#63 a #69 e #79), por isso elas aparecem como "pacote em preparação".
13. A 5.3 (Softwares e prompts do Copilot) está no PR #113, empilhado sobre o #112. Os marcos de cada trilha saíram dos objetivos do plano: confira no PR se eles fazem sentido para você e se os prompts do Copilot servem para os documentos que você estuda. Depois do merge, abra **Estudar → Softwares → CATIA V5**, escreva o nome de um documento e copie um prompt para o Copilot.
14. Os pacotes de Aeronáutica (#63 a #69 e #79) saem dos livros de base (D40): o Anderson (*Fundamentals of Aerodynamics* e *Introduction to Flight*), o Megson (*Aircraft Structures*), o Raymer (*Aircraft Design*) e os das disciplinas sem livro ainda definido (propulsão, estabilidade e compósitos). Eles precisam chegar ao colega numa pasta fora do projeto, como o Rao da SEM0172; sem eles, esses pacotes esperam.

### Colega (executa tudo, nesta ordem; detalhes em cada issue)
**Pacotes EESC do semestre seguinte** (ordem da D28; muda com as datas de prova, #31)
1. #50 SEM0172 (em andamento: a P1 está no PR #103, em rascunho; faltam a P2, a P3 e a Parte extra) · #51 SEM0241 · #52 SEL0404 · #53 SEM0251 · #54 SME0320. Cada pacote sai do livro do professor, anexado no seu Claude e guardado fora do projeto (D40), e se organiza em blocos de prova (D41); o livro e os blocos de cada disciplina estão na issue. Toda questão que dependa de uma geometria, de um sistema ou de um gráfico tem figura (D43). Anexe também as provas antigas e as listas da disciplina, fora do projeto (D44). Antes de escrever, ler o Raio-X: o público nos comentários da issue (D37) e o completo na pasta do Drive (D42, link no `CLAUDE.md`); disciplina sem Raio-X, você faz um.

**Bloco 4 · Desempenho e notas**
2. #44 4.1 Notas e média (PR #105, aguardando revisão) · #45 4.2 Desempenho (PR #106, aguardando revisão) · #46 4.3 Resumos (PR #107, aguardando revisão) · #47 4.4 Estudo × nota (PR #108, aguardando revisão) · #48 4.5 Tempo de foco ideal (PR #109, aguardando revisão) · #49 Ponto de controle do Bloco 4 (em parte no PR #110; esperam a auditoria dos pacotes #50 a #54 e o teste da Letícia no iPhone).

**Bloco 5 · Trilhas e extras, com os pacotes de cada trilha**
3. #55 5.1 Vídeos (PR #111, aguardando revisão; a playlist da SEM0172 entra depois do merge do #103).
4. #56 5.2 Aeronáutica e certificação (PR #112, aguardando revisão), depois #63 a #69 e #79 (AER-1 a AER-8, D31; esperam os livros de base, passo 13 da Letícia).
5. #57 5.3 Softwares e prompts do Copilot (PR #113, aguardando revisão), depois #70 SW-1, #71 SW-2, #72 SW-3, #73 SW-4 e #74 SW-5 (D32), que completam cada trilha com os desafios detalhados e o apoio visual sobre os marcos da 5.3.
6. #58 5.4 Idiomas, depois #75 ID-1 (Duolingo English Test, D30), #76 ID-2 e #77 ID-3 (HSK 2 em 2027, D33).
7. #59 5.5 Mapa de competências · #60 5.6 Sincronização automática (D36) · #61 5.7 "Minhas trilhas" (D35) · #62 Ponto de controle final e versão 1.0.

## Bloqueios
- Nenhuma decisão em aberto: todas as issues de decisão foram respondidas em 10/12. Seguem abertos dois insumos da Letícia, que não travam etapas: #31 (datas de prova, para a ordem dos pacotes) e #32 (Raio-X: as seis disciplinas publicadas em 11/12; desde a D44, os próximos Raio-X são do colega).

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 19/12/2026 · Colega, com o Claude Code (5.3, Softwares e prompts do Copilot)
- Feito: Bloco 5.3, a área de Softwares com as trilhas de projeto e os prompts do Copilot (issue #57, AD03).
  - **Formato da trilha de projeto** (`conteudo/LEIAME.md`): `conteudo/softwares/SW-n/trilha.json`, que pode vir sem pacote, com o `objetivo` e os `marcos`. Cada marco tem o `requisito` do plano, o `checklist` (de 1 a 10 passos), a `validacao` (quando está pronto) e a `evidencia` (o que guardar). A CATIA tem também `copilot`, os prompts genéricos com `{documento}` no lugar do nome do documento.
  - **Validação** (`ferramentas/pacote.py` e `validar.py`): confere a trilha e barra referência a documento interno da Embraer (DSM, MPA e números de peça, C04). O `validar.py` passou a contar as trilhas de projeto, e o `validar_teste.py` barra 9 erros de trilha.
  - **As 5 trilhas**, com um marco para cada objetivo do plano original:
    - SW-1 CATIA V5: os 6 objetivos do R27, mais as superfícies do R26, num trecho de asa com perfil NACA, com o Desafio 01 (suporte e bucha com design relacional, C10) como o primeiro marco (7 marcos);
    - SW-2 FEA: os 6 objetivos do R30, com o diferencial do R29 (justificar a tensão, a malha e as condições de contorno);
    - SW-3 CFD: os 6 objetivos do R32, do XFLR5 ao SimScale ou OpenFOAM (C07), com as limitações do método de painéis (C08);
    - SW-4 Python: os objetivos do R34 e do R35;
    - SW-5 MATLAB e Simulink: os do R36.
  - **`app/features/areas/projeto.js`**, só lógica pura: o progresso de cada trilha (os feitos, o próximo marco e a trilha completa), o registro do marco feito e o prompt com o nome do documento.
  - **Telas** (`app/features/areas/softwares-tela.js`):
    - a área (`#area/softwares`), com as 5 trilhas e o progresso;
    - a página da trilha (`#estudar/SW-1`): os segmentos, os marcos em cartões que abrem (o próximo já aberto), com o checklist, "Está pronto quando:", "Guarde:" e "Marcar como feito", com o link opcional da evidência;
    - na CATIA, os prompts do Copilot: o campo do nome do documento, que atualiza os prompts na hora e fica só na memória da tela (não vai para o banco, para o backup nem para o armazenamento do navegador), e "Copiar prompt", que copia dentro do toque, como o "Levar ao Claude".
  - **Dados:** a loja `marcos` (banco na versão 8), no "Levar meus dados".
  - **Também:** a linha de Softwares em Estudar, o ícone de código em `app/core/util.js`, os módulos na `CASCA` do `sw.js`, o exemplo na vitrine, o `docs/DESIGN.md` §5 e as duas telas na varredura.
  - **Testes:** `projeto.test.mjs` (15 verificações: um marco para cada objetivo do plano, o requisito de cada marco, nada da Embraer, os prompts só na CATIA, o progresso e o prompt com o nome) e a loja nova no `backup.test.mjs`.
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 124 verificações:
    - a área e as 5 trilhas; a CATIA, com 7 marcos e o m01 aberto, o link fora do formato barrado, o m01 marcado (o m02 passa a vir aberto, e a área mostra 1 de 7) e desmarcado;
    - os 6 prompts, com o nome do documento entrando em todos na hora, a cópia com o aviso e a cópia recusada, com o texto selecionado;
    - o nome do documento fora do banco, do backup e do armazenamento do navegador, e o campo vazio depois de recarregar;
    - a FEA sem prompts; alvos de 44 px, nenhuma rolagem lateral e nenhum erro no console; a CATIA offline, no Chromium.

    A validação, o contraste, o teste do validador e os 25 arquivos de teste passam. A regressão passou nas 219 verificações. Numa rodada anterior, a do offline do Bloco 3 no Chromium acusou um recurso que falhou sem rede, sem dizer qual, e isso não se repetiu nas duas rodadas seguintes; a regressão passou a mostrar o endereço de cada recurso que falha e a tolerar offline só a falha de um arquivo de pacote ainda fora do cache (um arquivo da casca que falhe continua sendo erro). A varredura, nas 312 combinações (com as duas telas novas), achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R25 a R36, AD03, C04, C07, C08, C10, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - O nome do documento do Copilot não é guardado: ele só existe na tela, para nenhum nome de documento interno sair do aparelho num backup (C04).
  - Os marcos são a primeira versão de cada trilha, tirada dos objetivos do plano; os pacotes #70 a #74 completam cada uma com os desafios detalhados e o apoio visual.
  - Esta branch saiu da `feat/aeronautica` (#112).
- Próximo passo: a Letícia revisa o PR #113, depois da pilha. O colega segue com a 5.4 (#58).

### 19/12/2026 · Colega, com o Claude Code (5.2, Aeronáutica e certificado)
- Feito: Bloco 5.2, a área de Aeronáutica com a certificação autodidata (issue #56, D31).
  - **`app/features/areas/certificacao.js`**, só lógica pura:
    - os três critérios de cada disciplina: a teoria (todas as unidades do pacote lidas), o acerto (todas as questões N3 e N4 respondidas, com a última resposta de cada uma somando 70% ou mais) e o projeto aplicado (marcado como feito);
    - cada critério leva o dia em que foi cumprido, e a disciplina se conclui no último deles;
    - o certificado sai só com as disciplinas obrigatórias concluídas; a AER-7 (Compósitos) é opcional (D31).
  - **Telas** (`app/features/areas/tela.js`):
    - em Estudar, a seção "Áreas", com a linha da Aeronáutica;
    - a área (`#area/aeronautica`): as 8 disciplinas, com quantos critérios cada uma cumpriu, e o card do certificado, com os segmentos;
    - a página da trilha, pelo `#estudar/AER-1` (assim os "voltar" das unidades, dos resumos e das listas funcionam): o tempo estudado, os três critérios com "feito" ou "falta", o projeto aplicado com o link opcional (só `http` ou `https`) e a teoria;
    - o certificado (`#certificado/aeronautica`): trancado, ele diz o que falta em cada disciplina; liberado, traz as disciplinas concluídas, as datas, o tempo de estudo e o nome que a pessoa escreve (guardado no registro `config`), imprime sem a navegação e diz que é um registro pessoal, que não substitui um certificado oficial.
  - **Pacotes das trilhas:** o `pastaPacote` reconhece a área pelo prefixo do código (AER, SW e ID). O campo `projeto` (`titulo` e `descricao`) entrou no formato (`conteudo/LEIAME.md`) e é obrigatório nos pacotes de Aeronáutica; o `validar_teste.py` passou a barrar 46 erros e o pacote de Aeronáutica sem projeto.
  - **Dados:** a loja `projetos` (banco na versão 7), no "Levar meus dados".
  - **Também:** o ícone do avião em `app/core/util.js`, os módulos na `CASCA` do `sw.js`, o exemplo na vitrine e o `docs/DESIGN.md` §5.
  - **Testes:** `certificacao.test.mjs` (19 verificações) e a loja nova no `backup.test.mjs`.
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 130 verificações. Os pacotes de Aeronáutica ainda não existem, então o roteiro entregou pacotes sintéticos pela interceptação de rede (com o service worker desligado nesses contextos):
    - a área sem pacotes (8 disciplinas "em preparação", a AER-7 opcional e 0 de 7 no certificado);
    - a página da trilha com os critérios em falta, a teoria pela pasta da área, o link do projeto barrado fora do formato, o projeto marcado e desmarcado;
    - 6 de 7 concluídas, com o certificado trancado pela falta do projeto da AER-8; o projeto marcado pela tela e o certificado liberado, com as 7 disciplinas, o aviso e o nome, que continua depois de recarregar;
    - na impressão, só o certificado; alvos de 44 px, nenhuma rolagem lateral e nenhum erro no console; a área offline, no Chromium.

    A validação, o contraste, o teste do validador e os 24 arquivos de teste passam. A regressão passou em 218 das 219 verificações. A que falhou é a da prática intercalada no Chromium: ela ficou sem questões porque uma busca do pacote no servidor local falhou, e, rodado sozinho, o fluxo passou inteiro nos dois navegadores. A regressão também ganhou dois ajustes: a verificação da tela Estudar conta só as linhas das disciplinas, e a espera da prática não derruba mais o resto quando as questões não vêm. A varredura, nas 296 combinações (com as três telas novas), achou só o link "Júpiter Web", que já era permitido.
  - Comparado com R20 a R24, AD02, D31, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências. O acerto mínimo (70%) é a proposta que a D31 pede, para a Letícia confirmar no PR.
- Decisões:
  - Os 70% contam a última resposta de cada questão N3 e N4, com todas respondidas, para o critério medir o que a pessoa sabe agora.
  - A página da trilha usa o `#estudar/<código>`, e não uma rota nova.
  - O certificado é um registro pessoal e diz isso no texto.
  - Esta branch saiu da `feat/videos` (#111).
  - Os pacotes AER-1 a AER-8 esperam os livros de base (D40), que não estão com o colega (passo 13 da Letícia); a fila segue pela 5.3.
- Próximo passo: a Letícia confirma os 70% no PR #112. O colega segue com a 5.3 (#57).

### 19/12/2026 · Colega, com o Claude Code (5.1, vídeos)
- Feito: Bloco 5.1, os vídeos com playlists conferidas (issue #55).
  - **Formato do pacote** (`conteudo/LEIAME.md`): o campo `playlist` do `pacote.json`, opcional. Ou é a playlist conferida, com `titulo`, `url` (só `https://www.youtube.com/playlist?list=...`), `conferidaEm` e `nota` opcional, ou é `nenhuma`, com o motivo e a data, quando não há uma boa playlist em português: o aviso no lugar de uma fraca. Sem o nome do canal quando ele for o nome de uma pessoa, porque o repositório é público.
  - **Validação** (`ferramentas/pacote.py`): confere o campo. O `validar_teste.py` passou de 40 para 45 erros barrados (vídeo solto no lugar da playlist, sem título, data fora do formato, os dois campos juntos e o motivo vazio).
  - **`app/features/videos/videos.js`:** decide o que mostrar e desenha a seção "Vídeos", que entra antes da Teoria na página da disciplina com pacote, para assistir antes das questões (R18). A playlist fica numa linha com o ícone de play, que abre no YouTube, fora do app (`target="_blank"` e `rel="noopener"`). A tela confere o link de novo e nunca mostra um que não seja de playlist do YouTube. Sem o campo, diz que a playlist ainda não foi escolhida.
  - **SEM0403:** a playlist "Mecânica dos Fluidos - Graduação EESC - USP", das aulas gravadas da disciplina, que a Letícia indicou em 18/12 (comentário da #55). Ela foi conferida em 19/12 pelo oEmbed do YouTube: existe e está aberta. Fica no `pacote.json` e no `fontes.md`, sem o nome do canal.
  - **Também:** o aviso da página da disciplina sem pacote passou a citar os vídeos e some quando a disciplina tem pacote; o módulo na `CASCA` do `sw.js`, o exemplo na vitrine e o `docs/DESIGN.md` §5.
  - **Testes:** `videos.test.mjs` (13 verificações: o que a tela mostra, os links recusados, o escape do título, o link que abre fora do app e as playlists dos pacotes do repositório).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 58 verificações:
    - "Vídeos" antes da Teoria, o link e a linha da playlist, com alvo de 44 px, e o aviso que some;
    - a disciplina sem pacote, com o aviso novo;
    - nenhuma requisição ao YouTube, nenhuma rolagem lateral e nenhum erro no console;
    - a seção aparece offline (no Chromium); o vídeo em si precisa de internet.

    A validação, o contraste, o teste do validador e os 23 arquivos de teste passam. A regressão passou nas 219 verificações. A varredura, nas 272 combinações, achou só o link "Júpiter Web", que já era permitido.
  - **Ponto de atenção (não é desta etapa):** num aparelho limpo, se a rede cai nos primeiros segundos depois da primeira instalação do service worker, o `pacote.json` pode sumir do cache e a disciplina não abrir offline. Isso aconteceu em 1 de 10 rodadas de um diagnóstico. Depois que o app assenta (uma recarga e alguns segundos), abriu offline nas 10 rodadas. Ler a resposta inteira antes de guardar no cache não resolveu, então o `sw.js` ficou como estava. No iPhone da Letícia, com o app já instalado, não deve aparecer.
  - Comparado com R18, D05, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências. A "aba de vídeos" segue a mesma escolha das notas (#105): uma seção da página da disciplina.
- Decisões:
  - O campo é opcional, para não quebrar o #103; a playlist da SEM0172 entra depois do merge dele, combinado com a outra sessão.
  - Sem o número de vídeos: o oEmbed não informa e ele muda com o tempo.
  - Esta branch saiu da `test/ponto-controle-4` (#110).
- Próximo passo: a Letícia aprova a lista de playlists no PR #111, depois da pilha do Bloco 4. O colega segue com a 5.2 (#56).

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

### 19/12/2026 · Colega, com o Claude Code (regressão no ar e SEM0172: Raio-X e bloco P1)
- Feito: o passo 1 da fila (a regressão e a varredura no site no ar) e o começo da #50, a SEM0172 Vibrações Mecânicas.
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
    - **App:** os títulos passam a quebrar palavras longas (`overflow-wrap` e `hyphens` no `base.css`), porque "Transmissibilidade" não cabia no título a 360 px.
    - **Conferido:**
      - no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 116 verificações: as fórmulas, as figuras, as questões, nenhuma rolagem lateral, uma resposta gravada e o offline;
      - toda fórmula destacada cabe em 360 px;
      - a validação, o contraste e os testes passam, e a varredura com as telas novas achou só o link "Júpiter Web".
  - Comparado com o `docs/PLANO.md`, os requisitos (R13, R16, R17 e R19) e as D40 a D44: sem divergências. Duas escolhas da SEM0172 ficam no PR #103.
- Decisões:
  - A correção da regressão vai num PR à parte, para entrar logo. O #103 fica só com a SEM0172.
  - A passagem de bastão desta sessão vai neste PR, porque o #103 ainda vai ficar em rascunho por algumas sessões.
  - O pacote da SEM0172 cresce bloco a bloco na mesma branch: a validação pede que todo bloco tenha unidades, então os tópicos 5 a 8 entram junto com as unidades deles.
  - O isolamento fica na P1, junto da vibração forçada de 1 grau de liberdade, e o absorvedor dinâmico vai para a P3, como cobram as provas.
- Próximo passo: a Letícia aprova este PR. O colega segue no #103 com a P2, a P3 e a Parte extra e tira o PR do rascunho no fim. O Raio-X completo vai para a pasta do Drive quando o colega confirmar.
