# App de Estudos · Plano inicial e requisitos

Projeto: Engenheira Mecânica voltada para aviação Embraer
Dona: Letícia Jesus da Hora
Criado em 29/11/2026 · versão 1.2 (decisões até D13; cópia de referência no repositório)

## Como usar este documento

Este documento é a linha de base de todas as verificações do app. A seção A guarda o plano inicial exatamente como a Letícia escreveu, sem edição. A seção B traduz esse texto em requisitos numerados (R01 a R39), que o roadmap (02-roadmap.md) usa para rastrear o que cada sub-etapa entrega. Adições aprovadas que não estavam no texto original ficam em B7, com códigos AD. Um requisito só muda por decisão registrada na seção D.

## A. Plano inicial (texto original)

### A.1 Mensagem de 29/11/2026, 12h13

> Pensando no processo de me tornar uma engenheira com ênfase em aeronáutica de qualidade, com o peso de ser formada pela USP EESC, agora quero dar um passo além na forma que desenvolverei esse projeto. Quero desenvolver um aplicativo (que você desenvolva), mas antes de fazer, quero saber se é possível. Portanto, te passarei meus requisitos e o que idealizo desse aplicativo de estudos e área de desenvolvimento para ser uma engenheira mecânica com ênfase em aeronáutica, com competências e habilidades “de ouro” para ser uma profissional indispensável no mercado de trabalho. Quero um aplicativo de estudos baseado em neurociência (memória e aprendizado), baseado em performance (salvar e registrar os desempenhos de estudos), ver o hábito de estudo se formando, constância, ver o meu tempo de foco ideal, controlar tempo de estudo de cada matéria para estudar, de cada sessão, um campo onde eu consiga colocar a nota das provas ou trabalho se tiver trabalho na disciplina, pra eu ter noção se estou progredindo e aprendendo na graduação. Desempenho nas questões (tanto por conteúdo, quanto por matéria, com resumo do que foi feito no dia, semana e mês (gráfico de corrente de elo para demonstrar a constância). Penso em um aplicativo como o estilo do “responde aí”, onde cada conteúdo eu consigo ter acesso direto nas abas da disciplina, onde eu tenha acesso ao conteúdo teórico com o rigor que preciso aprender para me sair bem nas avaliações da USP de São Carlos, que os professores são extremamente criteriosos, então esse conteúdo teórico precisa ser profundo, mas ao mesmo tempo apresentado de um jeito muito didático e até mesmo em uma linguagem mais acessível para eu entender o complexo, além de questões separadas por níveis, do básico de conhecimento até o conteúdo contemplado pela complexidade que a USP exige. Pensando bem, pode não ser um aplicativo e sim um site ou html, o que for melhor de ser feito e menos demorado pra você executar essa tarefa. Eu quero centralizar a minha vida acadêmica nesse lugar, onde teoria, revisões, aprendizados, questões e tudo que quero me desenvolver na graduação eu ache lá e não precise ficar procurando em vários sites, vários canais do YouTube e afins. Inclusive, para cada disciplina, pode incluir uma playlist no YouTube de algum canal que ensine a matéria em português brasileiro, para caso eu não consiga entender a explicação escrita, eu assista a vídeo aula, como as da Univesp e consiga compreender melhor antes de partir para as questões. Quero que tenha uma área das disciplinas da engenharia mecânica na EESC USP (pode procurar todas as disciplinas obrigatórias), onde eu consigo escolher a qualquer momento as que eu tô matriculada, para que eu estude com profundidade e registre a minha evolução de aprendizado, parâmetro de notas nas avaliações também para perceber que tá funcionando. Além disso, quero disciplinas da aeronáutica também, não todas, apenas as mais essenciais para a minha “certificação especial” por conta própria, dado que na minha faculdade não tem uma certificação especial de engenharia mecânica com ênfase em aeronáutica, então farei isso de forma autodidata, logo quero disciplinas como aeronáutica, baseada no John D Anderson Jr, estruturas aeronáuticas, propulsão e termodinâmica e outras que julgue necessário. Quero outra área de aprendizado de software, como CATIA V5, FEA elementos finitos, CFD fluidos, programação em Python, matlab, com projetos para aplicar na prática e desenvolver modelos reais que criem e competências para o mercado de trabalho onde no CATIA eu aprenda Projeto de aeronaves, estruturas, peças, conjuntos, superfícies complexas, Modelagem de peças e conjuntos complexos.
> Estruturas de aeronaves.
> Superfícies e geometria aerodinâmica.
> Desenhos técnicos.
> Integração entre projeto e engenharia.
> Gestão de alterações de projeto e integração em ambientes PLM.
>
> Para FEA, com o Ansys mechanical:
> Tensões, deformações, análise modal, térmica, estruturas. Pré-processamento: geometria, simplificação, definição de materiais, malha.
> Condições de contorno: restrições, carregamentos e contatos.
> Tipos de elementos: sólidos, cascas, vigas.
> Análise estática: tensões, deformações, deslocamentos.
> Análise modal: frequências naturais e modos de vibração.
> Buckling: flambagem.
> Fadiga: comportamento sob carregamentos cíclicos.
> Validação: comparar resultados computacionais com cálculos analíticos e ensaios. E ter esses diferenciais: Um engenheiro que sabe utilizar ANSYS e consegue justificar por que a tensão encontrada é coerente, por que aquela malha foi escolhida e se as condições de contorno representam a realidade vale muito mais tecnicamente do que alguém que apenas sabe utilizar a interface.
> CFD Ansys Fluent:
>
> Pré-processamento e geometria.
> Geração e refinamento de malha.
> Qualidade de malha.
> Condições de contorno.
> Modelos de turbulência.
> Escoamentos incompressíveis e compressíveis.
> Convergência numérica.
> Análise de resultados.
> Validação de resultados.
>
> Python, Matlab:
>
> Automação, análise de dados, otimização, processamento de resultados;
>
> Cálculos, modelagem matemática, análise de engenharia
>
> Estudaria Python para resolver problemas de engenharia: Automatizar o cálculo de esforços em estruturas.
> Criar um programa de análise de vigas.
> Calcular propriedades geométricas de perfis aerodinâmicos.
> Plotar curvas de sustentação e arrasto.
> Automatizar a análise de resultados de FEA.
> Fazer análise de dados experimentais de um túnel de vento.
> Desenvolver algoritmos de otimização de peso de componentes.
>
> Matlab e Simulink: O MATLAB é muito útil para cálculos, análise de dados, modelagem matemática e implementação de algoritmos.
> O Simulink é particularmente importante para construir modelos de sistemas dinâmicos por blocos, simular sistemas de controle e representar sistemas complexos.
> Ou seja, resumidamente, essa região de softwares ficaria com os objetivos principais de:
> Para CATIA V5: Aprender modelagem paramétrica no CATIA.
> Modelar uma peça estrutural aeronáutica.
> Desenvolver uma montagem.
> Elaborar desenho técnico.
> Aplicar tolerâncias dimensionais e geométricas (GD&T).
> Documentar o projeto.
>
> FEA: Dimensionar uma estrutura simples.
> Fazer cálculos analíticos.
> Modelar a estrutura no ANSYS.
> Aplicar carregamentos e restrições.
> Realizar refinamento de malha.
> Comparar resultados analíticos e numéricos.
>
> CFD: Escolher um perfil NACA.
> Estudar seu comportamento em diferentes ângulos de ataque.
> Analisar sustentação e arrasto.
> Utilizar XFLR5.
> Desenvolver posteriormente a análise no Fluent ou OpenFOAM.
> Comparar resultados e explicar suas limitações.
>
> Python: Criar um programa de análise de perfis aerodinâmicos.
> Automatizar cálculos.
> Desenvolver gráficos.
> Analisar dados.
> Aplicar métodos numéricos.
> Documentar o código no GitHub.
>
> E uma aba de estudos e aprendizado de idiomas com as melhores técnicas de aprendizado e fixação. Quero o inglês e o mandarim. No inglês meu nível é A2 e quero chegar em pelo menos C1, e também com o objetivo de prova de proeficiencia e inglês técnico para o trabalho na área de engenharia mecânica voltado pra aviação. O inglês preciso desenvolver porque é universal, já o mandarim é por causa da ascensão da China e acho que será um idioma importante para se ter, e meu nível de mandarim é nulo. Quero praticar, aprender e evoluir
> Você consegue fazer isso usando o Opus 5.5 Max? Se sim, em quanto tempo? E quanto do meu limite diário e semanal ou até mesmo mensal usará ? Depois de obter essas informações eu decido se te faço pra fazer ou não

### A.2 Mensagens seguintes

> Pro

(29/11/2026, 12h25, sobre o plano do Claude)

> Decidir que quero fazer. Seguindo os módulos e etapas que você sugeriu, mas quero que você desmembre em mais etapas do desenvolvimento, e pra cada etapa concluída, cada sub etapa concluída, você verificasse se o que foi feito condiz com o meu plano inicial e caso não fosse, você me apresentasse opções e perguntasse como eu quero dali em diante

(29/11/2026, 17h14)

## B. Requisitos numerados

Objetivo geral: formar uma engenheira mecânica com ênfase em aeronáutica, com competências e habilidades "de ouro", indispensável no mercado de trabalho.

### B1. Plataforma e princípios
- **R01** App de estudos baseado em neurociência da memória e da aprendizagem.
- **R02** Baseado em desempenho: salvar e registrar o desempenho dos estudos.
- **R03** Pode ser site ou HTML em vez de aplicativo, o que for melhor e mais rápido de fazer.
- **R04** Centralizar a vida acadêmica: teoria, revisões, aprendizados e questões num só lugar, sem procurar em vários sites e canais.

### B2. Tempo, hábito e desempenho
- **R05** Ver o hábito de estudo se formando e a constância.
- **R06** Ver o tempo de foco ideal.
- **R07** Controlar o tempo de estudo de cada matéria e de cada sessão.
- **R08** Campo para a nota das provas e dos trabalhos (quando a disciplina tiver), para saber se está progredindo na graduação.
- **R09** Desempenho nas questões por conteúdo e por matéria.
- **R10** Resumo do que foi feito no dia, na semana e no mês.
- **R11** Gráfico de corrente de elos para mostrar a constância.
- **R12** Parâmetro de notas nas avaliações para perceber que o método está funcionando.

### B3. Disciplinas e conteúdo (estilo Responde Aí)
- **R13** Área com todas as disciplinas obrigatórias da Engenharia Mecânica da EESC-USP.
- **R14** Escolher a qualquer momento as disciplinas em que está matriculada.
- **R15** Cada conteúdo acessível direto nas abas da disciplina.
- **R16** Teoria profunda, no rigor das avaliações da USP São Carlos, apresentada de forma didática e em linguagem acessível.
- **R17** Questões separadas por níveis, do básico até a complexidade exigida pela USP.
- **R18** Uma playlist do YouTube em português brasileiro por disciplina (ex.: Univesp), para assistir antes das questões.
- **R19** Registrar a evolução do aprendizado em cada disciplina.

### B4. Aeronáutica ("certificação especial" autodidata)
- **R20** Disciplinas essenciais de aeronáutica (não todas) para uma certificação própria em ênfase aeronáutica.
- **R21** Aerodinâmica baseada em John D. Anderson Jr.
- **R22** Estruturas aeronáuticas.
- **R23** Propulsão e termodinâmica.
- **R24** Outras disciplinas que o Claude julgar necessárias.

### B5. Softwares (projetos práticos e competências de mercado)
- **R25** Área de aprendizado de software com projetos práticos que desenvolvam modelos reais e competências de mercado.
- **R26** CATIA V5, conteúdos: projeto de aeronaves; estruturas, peças, conjuntos e superfícies complexas; modelagem de peças e conjuntos complexos; estruturas de aeronaves; superfícies e geometria aerodinâmica; desenhos técnicos; integração entre projeto e engenharia; gestão de alterações de projeto e integração em ambientes PLM.
- **R27** CATIA V5, objetivos: modelagem paramétrica; modelar uma peça estrutural aeronáutica; desenvolver uma montagem; elaborar desenho técnico; aplicar GD&T; documentar o projeto.
- **R28** FEA no Ansys Mechanical, conteúdos: tensões, deformações, análise modal, térmica e estruturas; pré-processamento (geometria, simplificação, materiais, malha); condições de contorno (restrições, carregamentos, contatos); elementos sólidos, cascas e vigas; análise estática; análise modal; flambagem; fadiga; validação contra cálculos analíticos e ensaios.
- **R29** FEA, diferencial: saber justificar por que a tensão encontrada é coerente, por que a malha foi escolhida e se as condições de contorno representam a realidade.
- **R30** FEA, objetivos: dimensionar uma estrutura simples; fazer os cálculos analíticos; modelar no Ansys; aplicar carregamentos e restrições; refinar a malha; comparar resultados analíticos e numéricos.
- **R31** CFD no Ansys Fluent, conteúdos: pré-processamento e geometria; geração e refinamento de malha; qualidade de malha; condições de contorno; modelos de turbulência; escoamentos incompressíveis e compressíveis; convergência numérica; análise e validação de resultados.
- **R32** CFD, objetivos: escolher um perfil NACA; estudar o comportamento em diferentes ângulos de ataque; analisar sustentação e arrasto; usar o XFLR5; depois desenvolver a análise no Fluent ou no OpenFOAM; comparar resultados e explicar as limitações.
- **R33** Python e MATLAB: automação, análise de dados, otimização e processamento de resultados; cálculos, modelagem matemática e análise de engenharia.
- **R34** Python em problemas de engenharia: cálculo automatizado de esforços em estruturas; programa de análise de vigas; propriedades geométricas de perfis aerodinâmicos; curvas de sustentação e arrasto; análise automatizada de resultados de FEA; análise de dados experimentais de túnel de vento; algoritmos de otimização de peso de componentes.
- **R35** Python, objetivos: programa de análise de perfis aerodinâmicos; automatizar cálculos; desenvolver gráficos; analisar dados; aplicar métodos numéricos; documentar o código no GitHub.
- **R36** MATLAB e Simulink: cálculos, análise de dados, modelagem matemática e algoritmos; Simulink para modelos de sistemas dinâmicos por blocos, simulação de sistemas de controle e sistemas complexos.

### B6. Idiomas
- **R37** Aba de idiomas com as melhores técnicas de aprendizado e fixação.
- **R38** Inglês: do A2 até pelo menos o C1, com prova de proficiência e inglês técnico de engenharia mecânica voltada à aviação.
- **R39** Mandarim: do zero, para praticar, aprender e evoluir.

### B7. Adições aprovadas (fora do texto original, decisão D10)
- **AD01** Mapa de competências: o progresso em cada competência-chave num só gráfico, calculado a partir do que foi estudado e acertado.
- **AD02** Certificação aeronáutica autodidata, com critérios de conclusão por disciplina e um certificado ao final.
- **AD03** Prompts para o Copilot da Embraer na trilha CATIA, para estudar os documentos internos de padronização sem tirar nada da Embraer (C04). Os prompts são genéricos; a Letícia completa o nome do documento no Copilot.

## C. Restrições e contexto
- **C01** Plano Claude Pro: limite por sessão de 5 horas e limites semanais. Uma conversa nova por bloco ou pacote. Evitar dias úteis entre 5h e 11h do horário do Pacífico, quando a sessão acaba mais rápido (10h às 16h em Brasília até março de 2027; conferir quando os EUA mudarem o horário).
- **C02** Uso no iPhone (app do Claude) e no computador com Windows. Toda tela precisa funcionar bem no celular.
- **C03** A voz do Claude não funciona no iPhone (app ou Safari) e o ditado só funciona no Chrome ou no app do Claude para computador. Prática de fala por voz é no computador.
- **C04** Conteúdo da Embraer é confidencial: nada de DSM, MPA, PNs, desenhos ou dados internos no app. O que depender deles vira prompt para o Copilot, a IA autorizada da Embraer.
- **C05** Padrão de qualidade: todo resultado simbólico ou numérico do conteúdo curado é verificado em SymPy antes de entrar e recebe o selo "verificada".
- **C06** Método Raio-X: o nível de prova USP é calibrado com provas antigas e listas dos professores, enviadas pela Letícia.
- **C07** Sem máquina para CFD local: a trilha usa XFLR5 (leve), depois SimScale (nuvem) ou OpenFOAM, e o Fluent quando houver acesso.
- **C08** XFLR5 não é CFD de volumes finitos: usa método de painéis com camada-limite acoplada (XFOIL). Comparar com RANS faz parte do objetivo de explicar limitações (R32).
- **C09** O nível de inglês diverge entre as fontes (A1 na descrição do projeto, A2 em 29/11/2026, início de B1 em set/2026). O app começa com teste de nivelamento.
- **C10** Trilha CATIA já combinada: desafios progressivos, um por vez, com passos detalhados e apoio visual, sem pressupor conhecimento prévio. Curso básico de Part Design concluído; o Desafio 01 é suporte + bucha com design relacional.
- **C11** Rotina semanal atual: inglês todo dia às 21h; CATIA ter e qui às 19h; teoria Embraer seg e qua às 20h30; Anderson sáb às 10h; CFD + Python dom às 10h.
- **C12** Metas de prova de inglês já em vista: DET 115; Cambridge C1 Advanced; IELTS 6.0 ou TOEFL 80 (NPU); B1 (Politecnico di Milano).
- **C13** Regras da hospedagem (artifact): página publicada a partir de arquivos próprios; scripts só de CDNs permitidos (cdnjs, jsdelivr, unpkg e poucos outros); sem alert, confirm ou prompt; downloads só pela capacidade de downloads; dados que precisam durar ficam no banco do artifact, não no localStorage; rotas só por #nome simples, sem os nomes reservados (settings, downloads, sidebar, customize, upgrade).

## D. Decisões registradas
- **D01** (29/11) Formato: site publicado como artifact do Claude, com banco de dados; abre no iPhone e pode ser instalado no computador pelo app do Claude. Atende R03.
- **D02** (29/11) Duas fases. Fase 1: plataforma em 3 blocos. Fase 2: pacotes de conteúdo, começando pela disciplina com a prova mais próxima, com as trilhas extras nas férias.
- **D03** (29/11) Ritmo no Pro: um bloco ou pacote por conversa, em janelas de 5 horas diferentes; 2 a 3 pacotes por semana como ponto de partida, calibrado pelo medidor de uso; esforço máximo só na plataforma e nas disciplinas pesadas.
- **D04** (29/11) Questões geradas na hora pelo Claude entram com selo "não verificada"; o banco curado segue C05.
- **D05** (29/11) Playlists: só links conferidos. Quando não houver boa playlist em português, o app avisa em vez de indicar uma fraca.
- **D06** (29/11) Etapas mais desmembradas e verificação de cada sub-etapa e de cada etapa contra este documento. Havendo divergência, o Claude para, apresenta opções e pergunta como seguir (protocolo no roadmap).
- **D07** (29/11) Roadmap aprovado. O Bloco 1 começa numa conversa nova deste projeto.
- **D08** (29/11) Relato das verificações: o Claude só se manifesta na conversa quando houver divergência (⚠️ ou ❌), e então para, apresenta opções e pergunta. O resultado de toda sub-etapa fica no registro de verificações do roadmap.
- **D09** (29/11) Identidade visual "Instrumento de precisão": alumínio, preto e o laranja de sinalização aeronáutica, com leituras grandes como num painel; tema claro e escuro.
- **D10** (29/11) Adições aprovadas: AD01 mapa de competências, AD02 certificação aeronáutica e AD03 prompts para o Copilot. A agenda da semana foi oferecida e ficou de fora.
- **D11** (29/11) E01 resolvida: o catálogo usa a grade publicada hoje no Júpiter Web, currículo 18063 (reformulação do 18062, em vigor a partir de 01/01/2027, 63 obrigatórias). A grade 18062 não é mais pública. Disciplinas que só existem na grade do vínculo atual entram pelo código. Atende R13.
- **D12** (29/11) E02 resolvida: um elo da corrente é um dia com pelo menos 30 min de estudo registrado. A meta é editável no app e vale a partir do dia da mudança; os dias anteriores mantêm a meta que tinham. O dia de hoje só conta como quebrado depois que termina. Atende R05 e R11.
- **D13** (29/11) Fórmulas com KaTeX 0.16.11, escolhido na 1.1 depois do teste em WebKit com perfil de iPhone de 360 a 430 px. Atende a renderização prevista em R15 e R16.
- A partir de D14 (pivô para o repositório, 04/12/2026), as decisões ficam em docs/DECISOES.md.

## E. Pendências (decidir na etapa indicada)
- **E01** Grade curricular do catálogo: a vigente para quem ingressa em 2027 ou a do vínculo atual. Sub-etapa 1.3. Resolvida em D11.
- **E02** Critério de um elo da corrente (meta diária mínima). Proposta na 1.6. Resolvida em D12.
- **E03** Acesso a licenças de Ansys e MATLAB/Simulink. Antes dos pacotes SW-2 e SW-5. Resolvida em D32 (`docs/DECISOES.md`).
- **E04** Prova de proficiência principal (DET, C1 Advanced, IELTS ou TOEFL). Antes do pacote ID-1. Resolvida em D30 (`docs/DECISOES.md`).
- **E05** Lista final de disciplinas de aeronáutica (proposta no roadmap). Antes do primeiro pacote AER. Resolvida em D31 (`docs/DECISOES.md`).
- **E06** Meta de mandarim (nível HSK e se haverá prova). Antes do pacote ID-3. Resolvida em D33 (`docs/DECISOES.md`).
