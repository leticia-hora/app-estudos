# Andamento

Atualizado em 20/12/2026 · Fase: pacotes do semestre seguinte (#51 a #54) e Bloco 5; o Bloco 3 (estudo ativo) foi concluído em 19/12, com o teste da Letícia no iPhone e a regressão no site no ar; a SEM0172 (#50, PR #103), as cinco etapas do Bloco 4 (PRs #105 a #109: notas e média, desempenho nas questões, resumos, estudo × nota e tempo de foco ideal) e a 5.1 (vídeos, PR #111) entraram no ar em 19/12; o ponto de controle do Bloco 4 (#49) está em parte no #110 e espera a auditoria dos pacotes e o teste da Letícia no iPhone; a 5.2 (Aeronáutica e certificado, PR #112) e a 5.3 (Softwares e prompts do Copilot, PR #113) também entraram no ar em 19/12; a 5.4 (Idiomas) está no PR #116, a 5.5 (mapa de competências), no #118, e a 5.6 (sincronização automática), no #119, esperando revisão; a playlist da SEM0172 está no #117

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
- **SEM0172 completa (#50, PR #103, no ar desde 19/12):** o Raio-X ganhou a edição 2, sobre 21 provas das duas linhas de professor: o público na #50 e o completo na pasta do Drive (D42). O pacote, escrito a partir do Rao (5ª ed.), tem 33 unidades em 4 blocos: a P1 (1 grau de liberdade), a P2 (N graus de liberdade, vibração livre), a P3 (vibração forçada de N graus de liberdade e absorvedor dinâmico) e a Parte extra (sistemas contínuos, que só uma das linhas cobra). São 148 questões (8 discursivas) e 70 figuras, e o `verificacao.py` confere 320 contas escritas e as 94 respostas numéricas.
- **Cantinho do Vitor (D45, #95, PR #96, aprovado pelo Vitor em 17/12):** a área do Vitor, em que se entra pelo card "Cantinho do Vitor" em **Estudar**, como por um portal: a paleta muda e as abas somem. É uma biblioteca em pixel art, à noite, com o Nego Nei, preto e branco, dormindo sobre um livro aberto, com a coleira de plaquinha dourada e o nome bordado no pano da mesa; atrás dele, a estante, com uma prateleira por etapa e um livro por marco feito. A trilha de Estruturas de Dados e POO tem quatro etapas, com as referências do roteiro da Letícia e 91 marcos; o cronômetro do cantinho guarda as sessões como volumes; a música é gerada pelo app (lo-fi, Bach, noturno para flauta, bossa, chuva, lareira e ruído marrom). Os dados ficam na loja `cantinho` (banco na versão 4), fora da constância, da árvore e do Progresso. O cantinho é do Vitor: mudanças no Nego Nei, nas músicas ou na trilha entram por PR, como o resto do app.
- Ponto de controle do Bloco 2 concluído em 10/12: regressão do colega no site no ar e teste da Letícia no iPhone, instalado pelo ícone, que funcionou perfeitamente (issue #24).
- Formato do pacote fechado (3.1) e pacote da SEM0403 Fundamentos da Mecânica dos Fluidos em `conteudo/eesc/SEM0403/` (D28), completo desde a #38 e revisto com o Hibbeler na #93: os 9 tópicos da ementa em 26 unidades, organizadas em três blocos de prova, 99 questões de N1 a N4 (21 discursivas, calibradas pelo Raio-X), 56 figuras e o `verificacao.py`, que confere no SymPy as fórmulas, os exemplos, as respostas e as resoluções-modelo. Desde a 2.6, a validação de cada PR confere o formato de todo pacote e compila as fórmulas no KaTeX.  A regressão no navegador do fim de cada bloco está em `testes/` (`regressao.mjs` e `varredura.mjs`).
- **Ponto de controle do Bloco 3 concluído em 19/12 (#43, PR #101):** a regressão ganhou os fluxos do estudo ativo (186 verificações, 67 delas do Bloco 3), e a varredura passou a abrir as Revisões, a prática e o caderno cheios. O app inteiro foi comparado com o texto original da Letícia. A Letícia testou no iPhone, com o passo a passo da #43, e funcionou. Na mesma data, ela confirmou a opção A da divergência da D04: as questões que o Claude cria no "Mais questões parecidas" ficam na conversa de lá, e o banco do app continua só com questões conferidas no SymPy (D20). Ainda em 19/12, a regressão (186 verificações) e a varredura passaram no site no ar.
- **Notas e média (4.1, #44, PR #105, no ar desde 19/12):** na página de cada disciplina, a linha "Notas e média" abre `#notas/<CÓDIGO>`: as avaliações (provas, listas e trabalhos), com o peso, a data e a nota; a média parcial, ponderada pelos pesos; e a nota necessária nas que faltam para chegar à meta, que a pessoa escolhe (padrão 5,0, a média de aprovação). Quando a meta já não dá para alcançar, a frase diz até onde a média chega, sem culpa. As avaliações ficam na loja `notas` (banco na versão 6), que vai junto em "Levar meus dados"; a meta fica no registro da disciplina.
- **Desempenho nas questões (4.2, #45, PR #106, no ar desde 19/12):** em **Progresso**, a linha "Desempenho nas questões" abre `#desempenho`: o acerto geral, por nível (N1 a N4) e por disciplina, com os conteúdos de cada uma (os tópicos do pacote e as listas dos blocos), a partir de todas as respostas da loja `tentativas`. A tendência compara as últimas respostas com as anteriores (a partir de 8) e vem escrita, com a seta. Cada disciplina leva ao caderno de erros dela (`#erros/<CÓDIGO>`). Nada novo é gravado.
- **Resumos do dia, da semana e do mês (4.3, #46, PR #107, no ar desde 19/12):** em **Progresso**, a linha "Resumo do dia, da semana e do mês" abre `#resumos`, com a escolha do período e as setas para o anterior e o seguinte. Cada período traz o tempo, as sessões, os dias de estudo, as questões com os acertos, as revisões, o tempo por disciplina e os conteúdos (as unidades lidas ou respondidas, com o link). Na semana, as barras de cada dia com a meta tracejada; no mês, o mapa de calor, os dois em SVG próprio, só com tokens (`app/ui/graficos.js`). Dia sem estudo é neutro (D22). Nada novo é gravado.
- **Estudo × nota (4.4, #47, PR #108, no ar desde 19/12):** na página de notas de cada disciplina, a tabela "Estudo antes de cada avaliação": para cada avaliação com data, o tempo de estudo da disciplina (com os dias), o acerto nas questões e a nota, lado a lado. O estudo de cada avaliação vai do dia seguinte à anterior até a véspera; o dia da prova não entra. O texto abaixo diz que os números não provam causa e efeito.
- **Tempo de foco ideal (4.5, #48, PR #109, no ar desde 19/12):** em **Progresso**, a linha "Seu tempo de foco ideal" abre `#foco`: as sessões do cronômetro ficam em faixas de duração (até 25 min, 25 a 40, 40 a 55, 55 a 75, 75 a 100 e mais de 100), cada uma com o rendimento (a nota de foco e, com 3 respostas ou mais durante a sessão, o acerto), as sessões, o foco médio e o acerto. A partir de 15 sessões com nota de foco, a estimativa mostra a faixa que rende mais e a faixa provável (as que não dá para distinguir da melhor, com 2,58 erros-padrão). Quando nenhuma se destaca, a tela diz isso. Nada novo é gravado.
- **Ponto de controle do Bloco 4 (#49), em parte (PR #110, no ar desde 19/12):** a regressão ganhou os fluxos do Bloco 4 (219 verificações, 33 delas do Bloco 4), e a varredura passou a abrir as notas, o desempenho e o tempo de foco cheios. A comparação do app inteiro com o texto original da Letícia e o passo a passo do iPhone estão num comentário da #49. Faltam a auditoria dos pacotes do semestre seguinte (#50 a #54) e o teste da Letícia no iPhone, por isso a #49 continua aberta.
- **Vídeos (5.1, #55, PR #111, no ar desde 19/12):** o `pacote.json` ganhou o campo `playlist`, conferido pela validação: a playlist do YouTube em português, já conferida (só links `https://www.youtube.com/playlist?list=...`), ou `nenhuma`, com o motivo, quando não há uma boa. Na página da disciplina com pacote, a seção "Vídeos" vem antes da Teoria, com a playlist numa linha que abre fora do app. A SEM0403 tem a playlist das aulas gravadas que a Letícia indicou; a da SEM0172 é o próximo passo do colega.
- **Aeronáutica e certificado (5.2, #56, PR #112, no ar desde 19/12):** em **Estudar**, a seção "Áreas" leva à Aeronáutica (`#area/aeronautica`): as 8 disciplinas da D31, com quantos dos três critérios cada uma cumpriu, e o card do certificado. A página de cada trilha abre pelo `#estudar/AER-1`, com os critérios (a teoria com todas as unidades lidas, o acerto de 70% na última resposta de cada questão N3 e N4, com todas respondidas, e o projeto aplicado, que a pessoa marca como feito, com um link opcional), o projeto e a teoria. O certificado (`#certificado/aeronautica`) só sai com as 7 disciplinas obrigatórias concluídas (a AER-7 é opcional), leva o nome que a pessoa escreve e imprime sem a navegação. Os pacotes das trilhas ficam na pasta da área (`conteudo/aeronautica/AER-1/`), e o `pacote.json` de Aeronáutica precisa do `projeto`. Os projetos feitos ficam na loja `projetos` (banco na versão 7). Os 70% são a proposta da D31, para a Letícia confirmar (passo 12 dela); o app segue com eles até lá.
- **Softwares e prompts do Copilot (5.3, #57, PR #113, no ar desde 19/12):** em **Estudar → Áreas**, a linha de Softwares leva às 5 trilhas de projeto (`#area/softwares`), com o progresso de cada uma. Cada trilha fica em `conteudo/softwares/SW-n/trilha.json`, conferido pela validação: os marcos, um para cada objetivo do plano original, cada um com o checklist, o critério de validação e a evidência para guardar. A página da trilha (`#estudar/SW-1`) mostra os marcos em cartões que abrem (o próximo já vem aberto), e a pessoa marca cada um como feito, com um link opcional da evidência; os marcos feitos ficam na loja `marcos` (banco na versão 8). Na CATIA, os prompts genéricos para o Copilot da empresa (AD03): a pessoa escreve o nome do documento, que entra nos prompts na hora, nunca é guardado, e copia cada um. Nada da Embraer entra no app: a validação barra DSM, MPA e números de peça (C04).
- **Idiomas (5.4, #58, PR #116, aguardando revisão):** em **Estudar → Áreas**, a linha de Idiomas leva às trilhas (`#area/idiomas`). Cada trilha fica em `conteudo/idiomas/ID-n/idioma.json`, conferido pela validação: os níveis, o teste de nivelamento (opcional), a rotina de cada faixa de nível, os prompts de fala e o vocabulário. O inglês (ID-1) começa pelo teste de nivelamento (C09, `#nivelamento/ID-1`): 25 questões do A1 ao C1, com "Não sei" em cada uma; o nível é o mais alto em que a pessoa acerta 60% das questões, contando do A1 sem pular nenhum. Com o nível, a página da trilha (`#estudar/ID-1`) mostra a rotina de hoje (de 23 a 30 minutos, com o vocabulário, a escuta, a leitura, a escrita e a conversa, conforme o nível), os prompts de fala com o nível, para colar no Claude no computador (C03), e o vocabulário do dia (`#vocabulario/ID-1`): um cartão por vez, com as revisões na escada da 3.4 e as palavras novas do nível para cima (5, 8 ou 10 por dia). Os testes ficam na loja `nivelamentos` e as respostas aos cartões, na `vocabulario` (banco na versão 9). O vocabulário inicial tem 40 palavras; o pacote ID-1 (#75) traz as unidades e amplia o vocabulário.
- **Mapa de competências (5.5, #59, PR #118, aguardando revisão):** em **Progresso**, a linha "Mapa de competências" abre `#competencias`: as 10 competências da issue (fundamentos de engenharia, aerodinâmica, estruturas, CATIA, FEA, CFD, Python, MATLAB, inglês e mandarim) num só gráfico, cada uma com a porcentagem e a barra na cor da área; ao tocar, as fontes de onde a conta vem. Num pacote de disciplina, vale a média entre as unidades lidas e as questões com a última resposta certa; numa trilha de projeto, os marcos feitos; numa trilha de idioma com teste, o nível do último teste e, sem teste, as palavras que já chegaram aos 14 dias nas revisões. A competência é a média das fontes que já estão no app; sem nenhuma, fica "em preparação". Fundamentos de engenharia junta as disciplinas da EESC que a pessoa cursa ou já estudou. A ligação de cada trilha a uma competência fica em `conteudo/competencias.json`, conferido pela validação. Nada novo é gravado.
- **Sincronização automática (5.6, #60, PR #119, aguardando revisão; D17 e D36):** em **Progresso → Seus dados**, a seção "Sincronização automática" conecta o aparelho a um repositório privado só de dados, no GitHub da Letícia, com um token de acesso só a ele, guardado só no aparelho (fora do banco e de "Levar meus dados"). Cada rodada lê o arquivo de lá, mistura aqui registro a registro, como o "Trazer dados", e grava a mistura de volta só quando há algo que lá não tem; se o outro aparelho gravou no meio, o GitHub recusa, e o app lê de novo, mistura e grava. A sincronização roda sozinha ao abrir o app, quando ele vai para o fundo e quando a internet volta; há também "Sincronizar agora" e "Desconectar este aparelho". Um repositório público é recusado. Sem repositório configurado, o app não fala com o GitHub.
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
9. A SEM0172 está no ar desde 19/12: abrir **Estudar → Vibrações Mecânicas** no iPhone (se não aparecer, fechar o app e abrir de novo) e olhar os quatro blocos. As duas escolhas do PR #103 (o bloco "Parte extra" e a 5ª edição do Rao) ficam com você: o app segue a opção A de cada uma até você decidir. No Drive, o índice e o "texto completo para o Claude" já estão com a edição 2 da SEM0172, que ganhou também um PDF (19/12).
10. O Bloco 4 está no ar desde 19/12 (PRs #105 a #110): siga o passo a passo do iPhone que está num comentário da #49 e conte lá como foi. A escolha do #105 (a página de notas ou abas na página da disciplina) fica com você; o app segue a opção A até lá.
11. A 5.1 (vídeos) está no ar desde 19/12 (PR #111): abra **Estudar → Fundamentos da Mecânica dos Fluidos** e toque na playlist, na seção "Vídeos": ela abre no YouTube.
12. A 5.2 (Aeronáutica e certificado) está no ar desde 19/12 (PR #112). Decida o acerto mínimo nas questões N3 e N4 (a D31 pede que você confirme o valor): o app usa 70%, a proposta do colega, e a troca é uma linha. Abra **Estudar → Aeronáutica** e uma disciplina: os pacotes das 8 disciplinas ainda vão ser escritos (#63 a #69 e #79), por isso elas aparecem como "pacote em preparação".
13. A 5.3 (Softwares e prompts do Copilot) está no ar desde 19/12 (PR #113). Os marcos de cada trilha saíram dos objetivos do plano: veja se eles fazem sentido para você e se os prompts do Copilot servem para os documentos que você estuda (a troca é no `trilha.json` de cada trilha). Abra **Estudar → Softwares → CATIA V5**, escreva o nome de um documento e copie um prompt para o Copilot.
14. A 5.4 (Idiomas) está no PR #116. No PR, confira o teste de nivelamento, as rotinas de cada nível e os prompts de fala, e decida a escolha dos botões do cartão de vocabulário (o app segue a opção A até lá). Depois do merge, no iPhone: **Estudar → Idiomas → Inglês geral → Fazer o teste de nivelamento**; com o resultado, veja a rotina de hoje e estude os cartões. A conversa por voz é no computador: copie um prompt da prática de fala e cole no app do Claude para computador ou no claude.ai, no Chrome.
15. A 5.5 (mapa de competências) está no PR #118, empilhado sobre o #116. No PR, confira a conta de cada competência e decida a escolha das trilhas de Aeronáutica que não cabem nas 10 competências (Propulsão, Projeto conceitual e Regulamentação); o app segue a opção A até lá. Depois dos merges, abra **Progresso → Mapa de competências** e toque numa competência para ver de onde vem a porcentagem.
16. A 5.6 (sincronização automática) está no PR #119, empilhado sobre o #118. Depois dos merges, configure uma vez só, com o passo a passo de **Progresso → Seus dados → Sincronização automática → Como configurar**: crie no GitHub um repositório **privado** e vazio (como `app-estudos-dados`) e um token "fine-grained" com acesso só a ele e a permissão "Contents: Read and write"; cole o repositório e o token no iPhone e, com outro token, no computador. Não mande o token a ninguém, nem ao colega.
17. Os pacotes de Aeronáutica (#63 a #69 e #79) saem dos livros de base (D40): o Anderson (*Fundamentals of Aerodynamics* e *Introduction to Flight*), o Megson (*Aircraft Structures*), o Raymer (*Aircraft Design*) e os das disciplinas sem livro ainda definido (propulsão, estabilidade e compósitos). Eles precisam chegar ao colega numa pasta fora do projeto, como o Rao da SEM0172; sem eles, esses pacotes esperam.

### Colega (executa tudo, nesta ordem; detalhes em cada issue)
**Pacotes EESC do semestre seguinte** (ordem da D28; muda com as datas de prova, #31)
1. #51 SEM0241 · #52 SEL0404 · #53 SEM0251 · #54 SME0320. Cada pacote sai do livro do professor, anexado no seu Claude e guardado fora do projeto (D40), e se organiza em blocos de prova (D41); o livro e os blocos de cada disciplina estão na issue. Toda questão que dependa de uma geometria, de um sistema ou de um gráfico tem figura (D43). Anexe também as provas antigas e as listas da disciplina, fora do projeto (D44). Antes de escrever, ler o Raio-X: o público nos comentários da issue (D37) e o completo na pasta do Drive (D42, link no `CLAUDE.md`); disciplina sem Raio-X, você faz um. Na SEM0172, o Raio-X diz 21 provas, e as contas por linha (14 da linha A e 8 da linha B) somam 22: conferir e corrigir onde estiver (a #50, o Drive e este arquivo).

**Bloco 4 · Desempenho e notas**
2. #49 Ponto de controle do Bloco 4 (em parte no PR #110; esperam a auditoria dos pacotes #50 a #54 e o teste da Letícia no iPhone). As etapas 4.1 a 4.5 estão no ar desde 19/12 (#105 a #109). Duas sugestões das revisões, que não bloqueiam: o texto do tempo de foco quando nenhuma faixa se destaca (#109) e o nome longo de disciplina no mês dos resumos (#107).

**Bloco 5 · Trilhas e extras, com os pacotes de cada trilha**
3. #55 5.1 Vídeos (no ar desde 19/12): falta a playlist da SEM0172, conferida, ou `nenhuma`, com o motivo.
4. #56 5.2 Aeronáutica e certificação (no ar desde 19/12, PR #112), depois #63 a #69 e #79 (AER-1 a AER-8, D31; esperam os livros de base, passo 13 da Letícia).
5. #57 5.3 Softwares e prompts do Copilot (no ar desde 19/12, PR #113), depois #70 SW-1, #71 SW-2, #72 SW-3, #73 SW-4 e #74 SW-5 (D32), que completam cada trilha com os desafios detalhados e o apoio visual sobre os marcos da 5.3.
6. #58 5.4 Idiomas (PR #116, aguardando revisão), depois #75 ID-1 (Duolingo English Test, D30), #76 ID-2 e #77 ID-3 (HSK 2 em 2027, D33), que trazem as unidades por nível e ampliam o vocabulário sobre o formato da 5.4.
7. #59 5.5 Mapa de competências (PR #118, aguardando revisão) · #60 5.6 Sincronização automática (D36; PR #119, aguardando revisão) · #61 5.7 "Minhas trilhas" (D35) · #62 Ponto de controle final e versão 1.0.

## Bloqueios
- Nenhuma decisão em aberto: todas as issues de decisão foram respondidas em 10/12. Seguem abertos dois insumos da Letícia, que não travam etapas: #31 (datas de prova, para a ordem dos pacotes) e #32 (Raio-X: as seis disciplinas publicadas em 11/12; desde a D44, os próximos Raio-X são do colega).

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 20/12/2026 · Colega, com o Claude Code (5.6, sincronização automática)
- Feito: Bloco 5.6, a sincronização automática entre o iPhone e o computador (issue #60, D17 e D36).
  - **`app/core/sincronia.js`:**
    - a configuração deste aparelho (o repositório e o token) no `localStorage`, fora do banco e de "Levar meus dados";
    - o cliente da API de conteúdo do GitHub para o arquivo `app-estudos.json`: confere que o repositório é privado e que o token pode gravar, lê o arquivo (acima de 1 MB, o conteúdo vem à parte) e grava com o `sha` lido, e o GitHub recusa a gravação se o outro aparelho gravou no meio; as respostas de erro viram frases em português, inclusive a falta de internet;
    - a rodada: lê o arquivo de lá, mistura aqui com o `importar` do "Trazer dados" (registro a registro, vale o mais novo, com as lápides) e grava a mistura de volta só quando há algo que lá não tem, para não encher o repositório de versões iguais; recusada, lê de novo e repete, até 3 vezes;
    - a sincronização automática: ao abrir o app, quando ele vai para o fundo e quando a internet volta, no máximo uma vez a cada 30 s, e uma rodada de cada vez.
  - **Tela** (`app/features/dados/tela.js`): em Seus dados, a seção "Sincronização automática". Sem conexão: o texto, o passo a passo recolhido ("Como configurar (uma vez só)", com 6 passos) e o formulário (o repositório, que aceita o endereço colado, e o token, num campo de senha). Conectado: o repositório, a última sincronização (ou o motivo da última tentativa que não deu certo), "Sincronizar agora" e "Desconectar este aparelho".
  - **Quando chegam dados do outro aparelho:** as telas que só mostram dados (Hoje, Estudar, Progresso e as do desempenho, por exemplo) são desenhadas de novo, sem mexer numa tela com um campo em uso (`remontar`, em `app/core/rotas.js`).
  - **Também:** o módulo na `CASCA` do `sw.js`, o `docs/DESIGN.md` §5, o README e o `testes/LEIAME.md`. A validação já barrava tokens do GitHub (`ghp_` e `github_pat_`) em qualquer arquivo.
  - **Testes:** `sincronia.test.mjs` (21 verificações, com um GitHub de mentira e dois aparelhos simulados): o arquivo em base64 (acentos, emoji e um arquivo grande), o cliente (a recusa com um `sha` velho, o arquivo acima de 1 MB, o repositório público, o token sem escrita, o token errado e o repositório sem acesso), a convergência (com a edição e a lápide), a gravação cruzada, em que o GitHub recusa a de um aparelho e ele mistura e grava de novo, e o token, que nunca vai no arquivo.
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, com dois aparelhos (dois contextos do navegador) e um GitHub de mentira interceptado na rede, em 126 verificações:
    - os avisos do formulário, o token errado, o repositório público (recusado, sem guardar nada) e a conexão com o endereço colado;
    - o aparelho B recebe a sessão do A e manda a sua; o A, ao abrir o app de novo, recebe a do B sozinho; "Sincronizar agora" com tudo igual não grava nada;
    - o token fora de "Levar meus dados" e do arquivo do repositório; a falta de internet, com a frase em português; desconectar, com o token saindo do aparelho; e um aparelho sem configuração, que não faz nenhum pedido ao GitHub;
    - alvos de 44 px, nenhuma rolagem lateral e nenhum erro no console; o foco visível pelo teclado e nenhuma animação com o movimento reduzido, em Seus dados.

    A validação, o contraste, o teste do validador e os 28 arquivos de teste passam. A regressão passou nas 219 verificações. A varredura, nas 456 combinações (com Seus dados e o passo a passo aberto), achou só o link "Júpiter Web", que já era permitido.
  - Comparado com D17, D36, o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões:
  - O token fica no `localStorage`, e não no banco, para nunca ir em "Levar meus dados"; desconectar apaga o token do aparelho, e ele continua valendo no GitHub até a Letícia apagá-lo lá.
  - Um repositório público é recusado, porque os dados de estudo são pessoais (D36).
  - A gravação só acontece quando há algo novo, então o histórico do repositório de dados guarda uma versão por mudança, e não uma por abertura do app.
  - Esta branch saiu da `feat/competencias` (#118), por causa do `ANDAMENTO.md`.
- Próximo passo: a Letícia revisa o #119, depois do #116 e do #118, e configura os dois aparelhos depois dos merges (passo 16 dela). O colega segue com a 5.7 (#61).

### 20/12/2026 · Colega, com o Claude Code (5.5, mapa de competências, e a playlist da SEM0172)
- Feito: Bloco 5.5, o mapa de competências (issue #59, AD01), e a playlist da SEM0172, que faltava na 5.1 (PR #117).
  - **`conteudo/competencias.json`:** as 10 competências da issue, na ordem da tela, cada uma com a área (a cor da barra) e as fontes: `eesc` (as disciplinas da EESC que a pessoa cursa ou já estudou, com pacote) ou o código de uma trilha. Aerodinâmica junta a AER-1, a AER-2 e a AER-5; Estruturas, a AER-3 e a AER-7; cada software, a trilha dele; Inglês, a ID-1 e a ID-2; Mandarim, a ID-3. A validação confere que cada fonte existe no `conteudo/trilhas.json`.
  - **`app/features/competencias/competencias.js`**, só lógica pura, com a fração de cada fonte e a frase de onde ela vem:
    - um pacote de disciplina: a média entre as unidades lidas e as questões com a última resposta certa (sem questões, só a teoria);
    - uma trilha de projeto: os marcos feitos;
    - uma trilha de idioma com teste: o nível do último teste (o último nível vale 100%); sem teste, as palavras que a escada já levou aos 14 dias;
    - a competência é a média das fontes que já estão no app; sem nenhuma, "em preparação". Fundamentos de engenharia fica em 0% enquanto a pessoa não cursa nem estudou nenhuma disciplina com pacote, porque o conteúdo existe e só falta começar.
  - **Tela** (`app/features/competencias/tela.js`): em Progresso, a linha "Mapa de competências"; a página `#competencias`, com um card de linhas que abrem (o nome, a porcentagem e a barra fina na cor da área) e, abaixo, "Como a conta é feita". Ao abrir, as fontes, recuadas com um fio na cor suave da área, cada uma com o nome, a porcentagem e a frase. O valor está sempre escrito, então a cor nunca carrega a informação sozinha.
  - **Também:** o `ultimas` da certificação e o `questoesDo` da área de Aeronáutica passaram a ser exportados e reaproveitados; os módulos e o `competencias.json` na `CASCA` do `sw.js`; o exemplo na vitrine; o `docs/DESIGN.md` §5; o `conteudo/LEIAME.md`; o README; a tela na varredura.
  - **Testes:** `competencias.test.mjs` (17 verificações, com as contas feitas à mão: o pacote com 2 de 4 unidades lidas e 3 de 6 questões certas dá 50%; a trilha com 2 de 7 marcos; o inglês no B1, 60%; 1 de 4 palavras firmes, 25%; e as médias).
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 70 verificações:
    - a linha em Progresso; o mapa num aparelho limpo, com 0% onde há conteúdo e "em preparação" onde não há, e o texto de como as disciplinas entram em Fundamentos;
    - com dados gravados (2 unidades lidas e 1 questão certa na SEM0403, 2 marcos da CATIA e o teste de inglês no B1): Fundamentos com (2/26 + 1/99) / 2 = 4%, CATIA com 29%, Inglês com 60% (a ID-2, em preparação, fica fora da média) e a fonte da SEM0403 com a frase;
    - a cor de cada barra pela área, alvos de 44 px, nenhuma rolagem lateral e nenhum erro no console; o mapa offline, no Chromium;
    - o foco visível pelo teclado e nenhuma animação com o movimento reduzido, no Progresso e no mapa.

    A validação (agora com o `competencias.json`), o contraste, o teste do validador e os 27 arquivos de teste passam. A regressão passou nas 219 verificações. A varredura, nas 456 combinações (57 telas, com o mapa), achou só o link "Júpiter Web", que já era permitido.
  - **Playlist da SEM0172 (PR #117, saiu da `main`):** "Vibrações Mecânicas", um curso de graduação aula a aula, aberto e em português, conferido pelo oEmbed do YouTube em 20/12. Ele cobre a P1, a P2 e a P3, com o isolamento e os absorvedores de vibração; não cobre os sistemas contínuos da Parte extra, o que a nota da playlist diz. Foi escolhido entre as playlists abertas da busca do YouTube, lidas no navegador local: das outras com um curso inteiro, uma cobre os sistemas contínuos mas não o absorvedor, e as demais não têm nem um nem outro. Sem o nome do canal, que é o de uma pessoa. Conferido no navegador em 24 verificações. O PR mexe só nas três linhas do `ANDAMENTO.md` que davam a playlist como pendente; esta entrada é a passagem de bastão dele.
  - Comparado com AD01, R19, R25, o `docs/PLANO.md` e o `docs/DESIGN.md`: uma escolha para a Letícia, no PR (as trilhas de Aeronáutica que não cabem nas 10 competências).
- Decisões:
  - A conta de cada fonte é uma fração simples, para dar para refazer à mão; a competência é a média das fontes, e uma fonte em preparação não puxa a média para baixo.
  - No idioma com teste, vale o nível, e não o vocabulário: um vocabulário pequeno, todo revisado, inflaria o inglês.
  - A linha do Progresso não faz a conta, para a tela abrir sem carregar os pacotes; o mapa carrega só os pacotes das disciplinas que a pessoa cursa ou estudou e os das trilhas citadas.
  - Esta branch saiu da `feat/idiomas-nivelamento` (#116), porque a 5.5 usa as trilhas de idioma da 5.4.
- Próximo passo: a Letícia revisa o #116 e depois o #118, e o #117, e decide as escolhas. O colega segue com a 5.6 (#60).

### 20/12/2026 · Colega, com o Claude Code (5.4, Idiomas)
- Feito: Bloco 5.4, a área de Idiomas, com o teste de nivelamento, a rotina por nível, o vocabulário com a escada das Revisões e a prática de fala no computador (issue #58, R37 a R39, C03, C09).
  - **Formato da trilha de idioma** (`conteudo/LEIAME.md`): `conteudo/idiomas/ID-n/idioma.json`, que pode vir sem pacote, com a `lingua`, os `niveis`, o `nivelamento` (opcional, com pelo menos 3 questões por nível), as `rotinas` (uma por faixa de nível, com as palavras novas por dia e os passos, cada um com os minutos e, no vocabulário e na fala, a ação), a `fala` (os prompts, com `{nivel}`) e o `vocabulario` (a frente, o verso e, opcionais, o exemplo e a pronúncia, para o pinyin do mandarim).
  - **Validação** (`ferramentas/pacote.py` e `validar.py`):
    - confere a trilha de idioma; o `validar.py` passou a contar as trilhas de idioma, e o `validar_teste.py` barra 12 erros dela;
    - a busca de referência da Embraer passou a olhar só as siglas em maiúsculas, para o MPa (megapascal), comum no inglês técnico, não ser barrado;
    - o `validar_teste.py` passou a terminar com erro quando um caso das trilhas falha: a saída com erro vinha antes desses casos.
  - **A trilha de inglês (ID-1)**, escrita por nós:
    - o teste de nivelamento: 25 questões de gramática, vocabulário e leitura, 5 por nível, do A1 ao C1;
    - as rotinas: até o A2, 23 minutos (o vocabulário, a escuta, repetir em voz alta e a conversa no computador); no B1 e no B2, 30 minutos, com a leitura e a escrita; no C1, 30 minutos, com as questões no formato do Duolingo English Test (meta 115, D30);
    - 4 prompts de fala: o dia a dia, uma entrevista de estágio, explicar um conceito de engenharia e a fala no formato do DET;
    - um vocabulário inicial de 40 palavras, do A2 ao C1, cada uma com um exemplo.
  - **`app/features/idiomas/idiomas.js`**, só lógica pura:
    - o nível do teste: o mais alto em que a pessoa acerta 60%, contando do primeiro nível sem pular nenhum, para um chute lá em cima não contar;
    - o registro do teste, o teste mais recente e a rotina do nível;
    - o vocabulário de hoje: as revisões vencidas, com a escada da 3.4 (`cartoes` e `paraHoje`), e as palavras novas do nível para cima, até a cota do dia.
  - **Telas** (`app/features/idiomas/tela.js`):
    - a área (`#area/idiomas`), com o nível e os cartões de hoje de cada trilha; a ID-2 e a ID-3 aparecem em preparação;
    - a página da trilha (`#estudar/ID-1`): "Seu nível" (antes do teste, só o convite, e a rotina e a fala esperam o resultado), "Rotina de hoje" e "Prática de fala, no computador";
    - o teste (`#nivelamento/ID-1`), nos cards do Teste-se, com "Não sei", o aviso das questões em branco (com o foco na primeira) e o resultado com os acertos de cada nível. O leitor de tela lê a lacuna como "lacuna", e o inglês leva `lang="en"`;
    - o vocabulário (`#vocabulario/ID-1`): um cartão por vez, com "Mostrar o significado", "Esqueci" e "Lembrei". Cada resposta é gravada na hora, então sair no meio e voltar continua de onde parou.
  - **Dados:** as lojas `nivelamentos` e `vocabulario` (banco na versão 9), no "Levar meus dados". As respostas aos cartões ficam longe das questões, para não entrarem nas Revisões, no desempenho nem na árvore.
  - **Também:**
    - a cópia do prompt passou para `app/ui/componentes.js` (`copiar`), usada pela 5.3 e pela 5.4;
    - o ícone do balão de fala, os módulos na `CASCA` do `sw.js`, o exemplo na vitrine, o `docs/DESIGN.md` §5 e o README;
    - as quatro telas na varredura, que trata o 404 do `idioma.json` como o do `pacote.json` (a trilha ainda sem arquivo);
    - os dois achados da revisão do #112 e do #113: o `linkSeguro` num lugar só (`app/core/util.js`) e o comentário dos 70% sem a confirmação que ainda não veio.
  - **Testes:** `idiomas.test.mjs` (25 verificações) e as lojas novas no `backup.test.mjs`.
  - **Conferido:** no WebKit com perfil de iPhone e no Chromium a 360 px, e no Chromium a 1280 px, claro e escuro, em 224 verificações:
    - a linha de Idiomas e a área; a trilha antes do teste e o vocabulário à espera do teste;
    - o teste: em branco ("Faltam 25 questões", com o foco na primeira), com uma em branco ("Falta 1 questão") e o resultado B1, com 18 de 25 acertos e os níveis, gravado na loja;
    - a trilha depois do teste: o nível, a rotina do B1 (30 minutos, 5 passos e 8 palavras novas), os 4 prompts com o nível, a cópia e a cópia recusada;
    - os cartões: mostrar, "Lembrei" e "Esqueci", a recarga no meio (continua com os 6 que faltam), o fim com o resumo e a próxima revisão, as 8 respostas gravadas e a trilha e a área atualizadas;
    - alvos de 44 px, nenhuma rolagem lateral e nenhum erro no console; a trilha e o teste offline, no Chromium;
    - o foco visível pelo teclado e nenhuma animação com o movimento reduzido, nas quatro telas, antes e depois do teste.

    A validação (com os 2 pacotes, as 5 trilhas de projeto e a trilha de idioma), o contraste, o teste do validador e os 26 arquivos de teste passam. A regressão passou nas 219 verificações. A varredura, nas 448 combinações (56 telas, com as quatro novas e as da SEM0172, e a trilha e o vocabulário já com um teste feito), achou só o link "Júpiter Web", que já era permitido. Na primeira rodada, uma combinação de cada largura teve uma busca que o servidor local deixou de responder (no certificado e na página da SEM0403, telas que a 5.4 não toca); a rodada seguinte passou limpa.
  - Comparado com R37 a R39, C03, C09, C12, D30, o `docs/PLANO.md` e o `docs/DESIGN.md`: uma escolha para a Letícia, no PR (os botões do cartão de vocabulário, diante da nota de confiança do plano).
- Decisões:
  - O nível conta do primeiro sem pular nenhum, com 60% de acerto (3 de 5), e cada questão tem "Não sei", para o chute não inflar o resultado.
  - Antes do teste, a rotina, a fala e as palavras novas esperam o resultado. Uma trilha sem teste (como a de mandarim, do zero) começa no primeiro nível.
  - O vocabulário usa a escada da 3.4, numa loja própria.
  - "Não lembrei" virou "Esqueci", porque quebrava em duas linhas a 360 px.
  - As etapas do Bloco 5 (5.5 a 5.7) vêm antes dos pacotes das trilhas (SW-1 a SW-5 e ID-1 a ID-3): cada pacote se apoia no formato da etapa dele, e assim a Letícia revisa os formatos antes dos conteúdos.
  - Esta branch saiu da `main`, depois do merge do #104 ao #113. A primeira versão, sobre a `feat/softwares`, ficou sem PR e foi refeita aqui, só com o commit da etapa.
  - O PR #115 (a janela da Letícia, D46), que a revisão do Claude do Projeto deixou para o colega, já estava aprovado pela conta do Vitor.
- Próximo passo: a Letícia revisa o PR #116 e decide a escolha. O colega segue com a 5.5 (#59).

### 19/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (revisão e merge do #112 e do #113)
- Feito: a revisão do #112 (5.2, Aeronáutica e certificado) e do #113 (5.3, Softwares e prompts do Copilot), que o colega abriu enquanto os nove anteriores eram revistos, e o merge dos dois, a pedido da Letícia.
  - **Conferido com os dois juntos sobre a main de agora** (com a SEM0172 e o Bloco 4): a validação (com as 5 trilhas de projeto), o contraste, o teste do validador e os 25 testes; a regressão, nas 112 verificações do Chrome a 1280 px; e a varredura, nas 52 telas a 360, 390 e 1280 px, claro e escuro, que achou só o "Júpiter Web", já permitido. As telas novas (a área de Aeronáutica, a página da trilha, o certificado, a área de Softwares e a CATIA) estão consistentes no claro e no escuro.
  - **Guarda da Embraer (C04):** os 6 prompts do Copilot na CATIA são genéricos, com o nome do documento só na memória da tela, e a validação barra DSM, MPA e números de peça; nada interno entrou.
  - **Merge:** a main entrou em cada branch por um commit de merge, sem reescrever nada; o app ficou igual à integração conferida, e o `ANDAMENTO.md` juntou o da main com o que cada PR trouxe. As issues #56 e #57 fecharam com os merges.
- Achados, que não bloquearam (estão nas revisões):
  - o comentário do `ACERTO_MINIMO` em `app/features/areas/certificacao.js` já diz que a Letícia confirmou os 70%, mas ela ainda vai decidir (passo 12 dela);
  - a função `linkSeguro` está repetida em `areas/tela.js` e em `areas/softwares-tela.js`.
- Decisões: nenhuma nova. Os 70% da 5.2 e os marcos e prompts da 5.3 ficam com a Letícia, valendo como estão até ela decidir.
- Próximo passo: a Letícia decide os 70% e confere os marcos e os prompts (passos 12 e 13). O colega revisa o PR #115 (a janela da Letícia, D46) e segue com a 5.4 (#58).

### 19/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia (revisão e merge do #103 ao #111)
- Feito: a revisão dos nove PRs do colega, procurando inconsistências, e o merge de todos, a pedido da Letícia.
  - **Conferido com os nove juntos, numa branch local:**
    - a validação, o contraste (128 combinações), o teste do validador (45 erros barrados), os 23 testes e os dois `verificacao.py`;
    - a regressão, nas 112 verificações do Chrome a 1280 px, com os fluxos do Bloco 4 (o WebKit não roda aqui);
    - a varredura, nas 47 telas a 360, 390 e 1280 px, claro e escuro, que achou só o "Júpiter Web", já permitido;
    - as telas novas uma a uma, a 360 px, claro e escuro, com as contas refeitas à mão: as notas, o desempenho, os resumos, o estudo × nota e o tempo de foco.
  - **SEM0172:** 8 questões numéricas sorteadas, refeitas à parte, batem (q20, q43, q48, q81, q85, q122, q123 e q142), e 7 de escolha estão com a alternativa certa. O Raio-X público da #50 segue a D37: sem nome de professor, data ou texto de prova.
  - **Merge**, na ordem #104, #105 a #111 e #103:
    - a main entrou em cada branch por um commit de merge, sem reescrever nada, e a árvore final foi conferida contra a da branch;
    - o commit da P2 da SEM0172 no `ANDAMENTO.md` (df9ef8a), que os PRs de cima não tinham, foi junto em cada merge;
    - as issues #44 a #48, #50 e #55 fecharam com os merges; a #49 continua aberta.
  - **Drive (D42):** o índice e o "texto completo para o Claude" passaram para a edição 2 da SEM0172, que ganhou também um PDF; as versões de 18/12 ficaram na pasta, com "(versão de 18-12, substituída)" no nome.
  - Este `ANDAMENTO.md` ficou com o estado depois dos merges, os passos 9 a 11 da Letícia e a fila do colega. O README ganhou a SEM0172 em "Conteúdo".
- Achados, que não bloquearam (estão nas revisões dos PRs):
  - o Raio-X da SEM0172 diz 21 provas, mas as contas por linha (14 da linha A e 8 da linha B) somam 22; o 21 aparece na #50, no Drive, no PR #103 e neste arquivo;
  - no tempo de foco ideal, "o rendimento ficou parecido em todas as faixas" soa contraditório quando as barras diferem e a conta só não consegue separá-las (#109);
  - no mês dos resumos, um nome longo de disciplina empurra o tempo para a linha de baixo (#107).
- Decisões: nenhuma nova. As escolhas do #98, do #103 e do #105 continuam com a Letícia, com a opção A valendo até lá.
- Próximo passo: a Letícia testa no iPhone com o passo a passo da #49 e decide as escolhas. O colega segue com a SEM0241 (#51), a playlist da SEM0172 e a 5.2 (#56). A Letícia pediu ao Claude do Projeto um app com a cara dela (uma paleta própria, uma cena com aviões e chuva e sons para concentração): vem num PR à parte, para o colega revisar.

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

### 19/12/2026 · Colega, com o Claude Code (SEM0172 completa: P3, Parte extra e o Raio-X no Drive)
- Feito: a #50 inteira, no PR #103, que sai do rascunho. A primeira parte desta sessão (a regressão no site no ar, o Raio-X edição 2, a P1 e a P2) está na entrada de mesmo dia do PR #104.
  - **Raio-X, edição 2, no Drive (D42):** o completo foi para a pasta "2027-1 · próximo semestre", com o consentimento do colega. O índice e o "texto completo para o Claude" são arquivos da Letícia, e o conector do Drive não pode editá-los: eles ainda citam a edição 1 (passo 9 da Letícia).
  - **Bloco P3 (tópicos 6 e 7), a partir do Rao (5.5, 5.6, 6.14, 6.15 e 9.11):**
    - 6 unidades: as coordenadas principais, a matriz de impedância, a receptância e a antirressonância, a resposta modal com amortecimento e impulso, o absorvedor dinâmico e o absorvedor na viga, o pêndulo e o absorvedor amortecido;
    - 30 questões (2 discursivas: o motor desbalanceado na ponta de uma viga, com o absorvedor, e o pêndulo absorvedor por Lagrange) e 8 figuras;
    - o resumo e a lista da P3.
  - **Parte extra (tópico 8), a partir do Rao (8.3, 8.5, 8.7 e 6.2):**
    - 3 unidades: a barra em vibração longitudinal, a resposta livre da barra e as vigas em flexão, com o método de Rayleigh e a discretização;
    - 18 questões (1 discursiva, a barra livre e livre) e 8 figuras;
    - o resumo e a lista da Parte extra.
  - **O pacote inteiro:** 33 unidades em 4 blocos, 148 questões (8 discursivas, 122 com figura) e 70 figuras. O `verificacao.py` confere 320 contas escritas, as 94 respostas numéricas e as 8 discursivas, inclusive as massas equivalentes das vigas, tiradas da energia.
  - **Conferido:**
    - no Chromium (360 e 1280 px) e no WebKit com perfil de iPhone, claro e escuro, em 226 verificações: as 33 unidades, os 4 resumos e as 4 listas, uma resposta gravada e o offline;
    - toda fórmula destacada cabe em 360 px;
    - a validação, o contraste e os 17 testes passam, e a varredura, com 41 telas, achou só o link "Júpiter Web";
    - a regressão passou em 185 das 186 verificações: a que falhou é a da prática intercalada, a mesma que o #104 corrige.
  - Comparado com o `docs/PLANO.md`, os requisitos e as D40 a D44: sem divergências novas. As duas escolhas do #103 (a Parte extra separada e a 5ª edição do Rao) continuam com a Letícia.
- Decisões:
  - O bloco dos sistemas contínuos tem o id `extra` e o título "Parte extra".
  - A playlist da SEM0172 (5.1, #55) fica para depois do merge do #103: a outra sessão do colega, que faz o Bloco 4 e a 5.1, cuida dela.
  - Esta entrada vai no #103, e não no #104, porque a outra sessão empilhou os PRs dela sobre o #104.
- Próximo passo: a Letícia revisa e aprova o #103 (passo 9 dela). No merge do segundo entre o #103 e o #104, a branch é refeita sobre a `main`, com as duas entradas deste dia mantidas e a entrada da 3.6 levada ao histórico uma vez só. O colega segue com a SEM0241 (#51).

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
