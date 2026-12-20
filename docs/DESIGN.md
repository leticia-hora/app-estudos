# Design · Direção B, com a paleta dos Raio-X (D46)

Um app que dá vontade de abrir todo dia: calmo, claro, sem bagunça e com a cara da Letícia. Papel claro e tinta azul-marinho, como nos Raio-X dela, caixas em azul-gelo, uma cor pastel por área, cantos arredondados e uma única ação forte por tela. À noite, o mesmo desenho num voo noturno, azul-escuro. No topo da tela Hoje, a janela de um avião, com chuva ou acima das nuvens (§9).

A direção B (D19) continua valendo na tipografia, no espaço e no movimento; as cores são as da D46, tiradas dos Raio-X que a Letícia já usa para estudar.

Os valores ficam em `app/ui/tokens.css`. Use só esses tokens; nada de cor, fonte ou medida fixa no código. Quem muda o design é a dona de `app/ui/` (Letícia), por pull request, rodando `python3 ferramentas/contraste.py`.

A prévia que originou esta direção está no canvas "App de Estudos · Direções visuais" da Letícia no claude.ai (coluna B).

## 1. Princípios (ciência da aprendizagem, sem neuromitos)

| Princípio | Como aparece na tela |
|---|---|
| Pouca carga cognitiva | Uma ação principal por tela; detalhes só quando pedidos (revelação progressiva); muito espaço em branco; duas famílias de fonte; paleta curta |
| Atenção pela hierarquia | Cor forte, tamanho e contraste só onde está a próxima ação |
| Prática de recuperação | "Teste-se" antes de mostrar a resposta; retorno imediato; nota de confiança depois de cada resposta |
| Repetição espaçada | Fila "Revisões de hoje" (1, 3, 7, 14 e 30 dias) |
| Intercalação | Conjuntos de questões que misturam conteúdos e áreas |
| Codificação dupla | Uma figura ou diagrama ao lado de cada conceito-chave |
| Blocos curtos | Unidades de 5 a 10 min, com o tempo estimado visível |
| Motivação sem ansiedade | Card "Continue de onde parou"; progresso que enche até uma meta; constância que não pune dias sem estudo; resumo curto e positivo no fim da sessão; nada de confete, excesso de medalhas ou vermelho alarmante |

Não usar: "estilos de aprendizagem", cores "que ativam o cérebro" ou qualquer promessa sem evidência.

## 2. Cores

Cada token é `light-dark(claro, escuro)`. O tema segue o aparelho, ou o `data-tema="claro|escuro"` no `<html>`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--cor-fundo` | #F6F8FB | #0E1A2B | fundo da página (o papel dos Raio-X; no escuro, o céu de um voo noturno) |
| `--cor-superficie` | #FFFFFF | #15243A | cards |
| `--cor-superficie-2` | #EDF2F8 | #1C2F4A | campos, áreas neutras (o azul-gelo das caixas dos Raio-X) |
| `--cor-linha` | #E1E8F1 | #253C5C | divisórias |
| `--cor-texto` | #1A2B42 | #E7EEF7 | texto principal (a tinta azul-marinho) |
| `--cor-texto-2` | #55667D | #A9B9CD | texto secundário |
| `--cor-primaria` | #1F4E79 | #9DC3EC | a ação principal da tela (o azul dos títulos dos Raio-X) |
| `--cor-primaria-texto` | #FFFFFF | #0E1A2B | texto sobre a primária |
| `--cor-primaria-suave` | #E4EDF7 | #1E3758 | fundo de destaque leve |
| `--cor-sucesso` / `-suave` | #1A6E42 / #E4F3EA | #8FD9B2 / #163628 | resposta certa |
| `--cor-atencao` / `-suave` | #8A560E / #FAF0DF | #F0C47F / #3A2C17 | "ainda não" e avisos; nunca vermelho |

**Cores por área** (pistas de memória, sempre com o nome da área escrito ao lado; a cor nunca é o único sinal). O nome do token é o mesmo código de área dos dados (`conteudo/trilhas.json`), então o código pode usar `var(--area-${area})`.

| Área | Ponto ou barra | Fundo suave | Texto sobre o fundo |
|---|---|---|---|
| `eesc` (disciplinas) | #8C6BBF · #BBA5E3 | #F0EAF7 · #2B2548 | #5B3E8A · #DCCFF5 |
| `aeronautica` | #3A86C4 · #8EC3EE | #E3EFF9 · #1A3352 | #1F5C91 · #C4E0F8 |
| `softwares` | #33936A · #84D4AB | #E4F3EA · #183A2B | #1A6E42 · #AFE6C9 |
| `idiomas` | #B9822B · #E9C07A | #FAF0DF · #3B2E17 | #87530E · #F5DDB1 |

Formato: claro · escuro. Tokens: `--area-<área>`, `--area-<área>-suave`, `--area-<área>-texto`. São as cores das caixas dos Raio-X (lilás, azul-céu, menta e ocre), em tons pastel; o vermelho das caixas de "erros que custam pontos" fica de fora, como sempre.

## 3. Tipografia
- Títulos: **Fraunces** 600 (`--fonte-titulo`). Texto: **Figtree** 400, 600 e 700 (`--fonte-texto`). As duas são servidas pelo app (`app/vendor/fonts/`, licença OFL).
- Chinês: a pilha do texto cai em PingFang SC (iPhone), Hiragino Sans GB, Noto Sans SC ou Microsoft YaHei (Windows). O pinyin com tons (nǐ hǎo) é coberto pelo latin-ext da Figtree.
- Fórmulas: KaTeX, com a fonte matemática própria dele.
- Escala: 13 px (mínimo absoluto), 14, 16 (corpo), 18 (leitura de teoria), 20, 26 e 40 px. Altura de linha 1,6 no texto e 1,15 nos títulos. Linhas de leitura com 60 a 75 caracteres (`--largura-leitura: 68ch`).

## 4. Espaço, cantos, sombra, toque e movimento
- Espaço em múltiplos de 4 px: `--esp-1` (4) a `--esp-10` (40). Margem lateral da tela: 24 px.
- Cantos: 12 (campos e botões pequenos), 16, 20 (cards), 24 (card principal) e pílula (999).
- Sombra só no claro (`--sombra-card`); no escuro, os cards se separam pela cor da superfície.
- Toque: alvo mínimo de 44 × 44 px.
- Movimento: 150 a 200 ms, curva suave (`--curva`). Uma animação com propósito por tela, no máximo. Tudo desliga com `prefers-reduced-motion`.

## 5. Componentes
Os componentes prontos ficam em `app/ui/componentes.css`; os que pedem marcação, em `app/ui/componentes.js`. A página `#componentes` do app mostra cada um com dados de exemplo, para conferir no celular, no claro e no escuro.

- **Botão principal:** pílula com `--cor-primaria`, texto `--cor-primaria-texto`, 48 px de altura, largura total no celular. Um por tela.
- **Botão secundário:** contorno de 1,5 px ou linha tocável (ícone, título, subtítulo e tempo à direita), como o de "Revisões de hoje".
- **Card "Continue de onde parou":** fundo suave da área, pílula branca com o ponto da área, título em Fraunces, cinco segmentos de progresso (feito em cor da área, atual em tom médio, restante em branco), "Unidade 3 de 5 · cerca de 6 min" e o botão principal.
- **Semana:** anel de progresso até a meta (por exemplo 3 h 10 de 5 h), sete quadradinhos com seg a dom (estudado em cor, sem estudo com contorno neutro, hoje com contorno da primária, futuro em cinza claro) e uma frase gentil, como "3 dias de estudo. Pausas fazem parte."
- **Para hoje:** blocos 2 × 2 com fundo suave da área, nome da área, título em duas linhas e o tempo.
- **Unidade de estudo:** cabeçalho com voltar, área e segmentos; título; texto curto; figura ao lado do conceito; fórmula; e o bloco Teste-se.
- **Teste-se:** pergunta, campo da resposta da Letícia, retorno (acerto em `--cor-sucesso` com o porquê; "ainda não" em `--cor-atencao` com a dica da próxima ação) e "Quão seguro você estava?" com Chutei, Em dúvida e Sabia, todos com o mesmo peso visual (nenhum pré-selecionado).
- **Navegação:** quatro abas (Hoje, Estudar, Revisões, Progresso), ícone em traço e rótulo; a ativa com pílula suave atrás do ícone.
- **Blocos de prova (3.9, D41):** na Teoria da disciplina, cada bloco com a sigla (P1) numa pílula suave e o nome em Fraunces, os tópicos e as unidades, e, no fim, "Resumo da P1" e "Lista da P1" em linhas de fundo `--cor-primaria-suave`. A última unidade de um bloco termina com o card "Fim da P1", com os mesmos dois links.
- **Resumo do bloco:** cabeçalho como o da unidade; as seções "O que cai na prova", "Conceitos-chave", "Fórmulas" e "Armadilhas" em listas, com fórmulas no KaTeX e figuras; e o "Sei fazer?": um card por item, com a caixa de marcar, o texto e o link "Rever" para a unidade. O item marcado ganha o fundo `--cor-sucesso-suave`, e a contagem ("3 de 9 itens que você já sabe fazer") fica acima. O botão principal leva à lista.
- **Lista do bloco:** as questões N3 e N4 das unidades e as do bloco, misturadas como na prática intercalada, nos cards do Teste-se, 6 de cada vez, com a contagem da visita.
- **Figura na questão (D43):** a figura vem logo depois da linha do nível e antes do enunciado, sem fundo próprio, dentro do card.
- **Softwares (5.3):** a área com as 5 trilhas de projeto e o progresso de cada uma ("2 de 6 marcos · próximo: …"). Na página da trilha, os segmentos dos marcos e cada marco num card que abre (o próximo a fazer já vem aberto), com o checklist em lista, "Está pronto quando:", "Guarde:" e o botão para marcar como feito, com o link da evidência opcional; "feito" em `--cor-sucesso`, "a fazer" em texto secundário. Na trilha CATIA, os prompts do Copilot em cards, com o campo do nome do documento, que atualiza o texto na hora e não é guardado, e "Copiar prompt" em cada um.
- **Aeronáutica e certificado (5.2):** em Estudar, a seção "Áreas", com a linha da Aeronáutica. Na área, a pílula da área, o texto dos critérios, um card do certificado com os segmentos (uma disciplina obrigatória por segmento) e as 8 disciplinas em linhas, com quantos dos três critérios cada uma cumpriu. Na página da trilha, os critérios em linhas, com "feito" em `--cor-sucesso` e "falta" em texto secundário (nunca vermelho), o card do projeto aplicado e a Teoria. O certificado é um card com a borda na cor da área, o nome em Fraunces e as disciplinas concluídas; na impressão, saem a navegação e os controles. Ele diz que é um registro pessoal e não substitui um certificado oficial.
- **Vídeos (5.1):** na página da disciplina com pacote, a seção "Vídeos", antes da Teoria, para assistir antes das questões: a playlist numa linha tocável, com o ícone de play no fundo suave da área, o título e "Playlist no YouTube · abre fora do app" (o link abre numa aba nova). Quando não há uma boa playlist em português, o aviso em texto, com o motivo, sem link.
- **Notas (4.1):** na página da disciplina, a linha "Notas e média" com a situação numa frase curta ("Média parcial 6,2 · precisa de 5,5 nas próximas"). Na página de notas, um card com a média em Fraunces grande (parcial ou final), a frase com a nota necessária nas avaliações que faltam e a contagem; abaixo, as avaliações como linhas que abrem para editar, com a nota em Fraunces à direita (ou "sem nota", em texto secundário), "Adicionar avaliação" e a meta. Quando a meta já não dá para alcançar, a frase diz até onde a média chega, sem vermelho e sem culpa.
- **Tempo de foco ideal (4.5):** em Progresso, a linha "Seu tempo de foco ideal", com a estimativa numa frase. Na página, um card com a faixa que rende mais num número grande em Fraunces (o mesmo das notas), a faixa provável e de quantas sessões ela vem; abaixo, as faixas de duração nos eixos do desempenho, com o rendimento, as sessões, o foco médio e o acerto, e "a melhor" escrito no nome da faixa; a faixa com menos de 3 sessões diz "poucas para comparar". Antes de 15 sessões, ou quando nenhuma duração se destaca, o card diz isso em texto, sem número. O texto do fim lembra que é uma estimativa das próprias sessões, e não uma regra.
- **Estudo × nota (4.4):** na página de notas, um card com uma tabela de verdade (cabeçalho e linhas com `scope`): a avaliação com a data, o tempo de estudo antes dela com os dias, o acerto com as respostas e a nota em Fraunces à direita; os detalhes em texto secundário embaixo de cada número. Logo abaixo, o texto que explica a janela do estudo e diz que os números não provam causa e efeito.
- **Desempenho (4.2):** em Progresso, a linha "Desempenho nas questões", com o acerto geral e a tendência. Na página, cards com eixos (o nome, a porcentagem em Fraunces, a barra na cor da área e "8 certas em 10 respostas"): o geral, por nível e por disciplina; em cada disciplina, os conteúdos (os tópicos do pacote, com as listas dos blocos no fim) e a linha do caderno de erros, com fundo `--cor-primaria-suave`. A tendência vem escrita, com a seta: "subindo 20 pontos" em `--cor-sucesso`, "caindo 10 pontos" em `--cor-atencao` (nunca vermelho) e "estável" em texto secundário.
- **Resumos (4.3):** a escolha do período (Dia, Semana e Mês) numa pílula `--cor-superficie-2`, com a opção atual em `--cor-superficie` e texto `--cor-primaria`; abaixo, o título do período entre as setas do anterior e do seguinte. Os números em Fraunces, com o detalhe em texto secundário embaixo ("12 certas"). Os gráficos são SVG próprio, só com classes (`app/ui/graficos.js`): na semana, as barras do tempo em `--cor-primaria`, com a meta de cada dia tracejada em `--cor-texto-2`; no mês, o mapa de calor numa grade de segunda a domingo, com o número do dia e cinco tons (sem estudo em `--cor-superficie-2`, até metade da meta e abaixo da meta em `--cor-primaria` translúcida, meta cumprida em `--cor-primaria` e o dobro em `--area-eesc-texto`), o hoje com contorno e os dias que ainda não chegaram só com o contorno. Dia sem estudo é neutro, nunca vermelho (D22).
- **Resumo de fim de sessão:** duas ou três linhas positivas e concretas (tempo, unidades, próxima revisão). Sem confete.
- **A janela na tela Hoje (D46):** card com a cena da janela (§9) de ponta a ponta, com o canto de 24 px, e, embaixo, a legenda tocável "Sons para estudar" (ou "Tocando: Voo noturno") em `--cor-primaria`, com o ícone de som e a seta. Leva à página da janela.
- **A página da janela (D46):** a janela de perto, num card de até 380 px; a chave "Chuva na janela" (um interruptor de 52 × 32 px, em `--cor-texto-2` desligado e em `--cor-primaria` ligado, com a explicação embaixo); e a caixa "Sons para estudar", no estilo das caixas dos Raio-X: a faixa de título em `--cor-primaria`, com o texto em Fraunces `--cor-primaria-texto`, e o corpo claro. Dentro dela, as misturas prontas em 2 × 2 (a escolhida com borda e fundo da primária suave), o botão Tocar/Pausar, o volume geral e um volume por som (o zero desliga; o som ligado ganha o fundo `--cor-primaria-suave`), com o nome, o valor à direita e uma linha de explicação. As ondas binaurais trazem a escolha da diferença entre os ouvidos em pílulas 2 × 2 e as duas notas: a do fone, com o que a pesquisa diz, e a de que os sons são do app.
- **O tocador pequeno (D46):** uma pílula sobre as abas, à direita da coluna de leitura, com o ícone de som, o nome da mistura e o botão de pausa; só aparece enquanto um som toca e a pessoa está fora da página da janela. Some dentro do Cantinho do Vitor.
- **Árvore da constância (D39):** desenho em SVG (`app/ui/arvore.js`) com tronco e galhos em `--area-idiomas-texto`, chão em `--area-idiomas-suave`, copa em `--area-softwares-suave`, folhas em `--area-softwares`, flores em `--area-eesc` e frutos em `--area-idiomas`. Oito estágios; o enquadramento abre conforme ela cresce, com o chão sempre no mesmo lugar. Card com a árvore, o nome do estágio em Fraunces, os quatro números e quanto falta para o próximo estágio. Na página, cada eixo tem uma barra na cor da parte que faz crescer. Nunca murcha; o crescimento é um movimento suave, sem confete.

## 6. Escrita
Português do Brasil, frases curtas, tom calmo e sem culpa. Rótulos em caixa normal (não em maiúsculas). Erro e aviso dizem o que fazer a seguir.

## 7. Acessibilidade (conferir em todo pull request)
- Contraste WCAG AA: texto 4,5:1; foco e marcas gráficas 3:1 (`ferramentas/contraste.py`).
- Botões, links e campos de verdade (`<button>`, `<a href>`, `<input>` com `<label>`); `aria-label` em botão só com ícone; figura com descrição.
- Nada estoura a largura de 360 px; testar claro e escuro.
- Foco visível (`--cor-foco`).

## 8. Cantinho do Vitor (D45): direção "Biblioteca aconchegante"
Um outro mundo dentro do app: uma biblioteca em pixel art, à noite, de madeira escura e luz amarela, com o Nego Nei dormindo sobre o livro aberto. Dentro do portal (`data-mundo="vitor"` no `<body>`), os tokens do app apontam para a paleta do cantinho, então botões, linhas e campos ficam de madeira e dourado, e a barra das abas some. Fora dele, só o card do portal, em Estudar, usa essas cores.

- **Cores:** as `--vit-*` de `tokens.css`, com um valor só, a mesma noite nos dois temas. Nas telas: fundo #140E0B, superfícies #24170F e #33231A, texto #F3E9D8 e #CDB99A, dourado #E5B65C com texto #24170F e borda #8C6B42. Na cena: parede e madeira, luz, vidro e chuva, o preto e o branco do gato, a coleira, a prata dos instrumentos e oito cores de lombada, uma por referência da trilha. O `contraste.py` confere o texto, o botão, a borda, o foco, o nome bordado, o pelo e a coleira.
- **A cena** (`app/features/cantinho/cena.js`): SVG de 180 × 232 pixels, só retângulos, com `shape-rendering="crispEdges"`, de ponta a ponta no celular e com cantos no computador. A estante tem uma prateleira por etapa, com a plaquinha dourada do número; cada marco feito vira um livro, e a largura dos livros divide a prateleira pelos marcos da etapa, então a etapa completa enche a prateleira. Um enfeite no canto de cada prateleira some quando os livros chegam até ele. O nome do gato vem dos dados e é bordado com uma fonte de 5 linhas.
- **Tipografia:** a do app, com os títulos em Fraunces dourado.
- **Componentes:** o selo de livros e o crachá com as horas sobre a cena; o card "Agora", com a etapa, o próximo marco e o botão; folhas (diálogos) com cabeçalho e fechar; linhas com a barra da cor da referência; a lista de músicas com ícone e a marca dourada.
- **Movimento:** a chuva desce, o vapor da caneca sobe, o gato respira, os "z" flutuam e o disco gira quando a música toca; a entrada pelo portal clareia a tela em 500 ms. Tudo desliga com `prefers-reduced-motion`. É a exceção ao "uma animação por tela" do §4, porque o cantinho é um ambiente.
- **Som:** a música é gerada no Web Audio, só depois de um toque; nada toca ao abrir, e sair do portal desliga o som.

## 9. A janela da Letícia (D46): direção "Raio-X e janela"
O resto do app com a personalidade da Letícia, como o cantinho tem a do Vitor (§8): as cores dos Raio-X dela (§2), os aviões e a chuva de que ela gosta e sons para estudar. A cena é a única coisa ousada; em volta, o app fica quieto, com papel claro, tinta azul-marinho e pouca cor de uma vez.

- **A cena** (`app/ui/janela.js`): a vista do assento na janela de um jato executivo, num SVG de 320 × 200 (a parede da cabine com a janela no meio) ou de perto, só a janela. A asa esquerda aparece de cima, larga na raiz e afinando até a ponta, onde o winglet sobe; na ponta, a luz vermelha de navegação e, no alto do winglet, o strobe branco, que pisca duas vezes. Dois tempos: chovendo no pátio do aeroporto (o terminal com as janelas acesas, a torre de controle com o farol, a cauda de um avião no portão, a pista molhada com as luzes azuis da pista de táxi e os reflexos, as gotas paradas e as que escorrem no vidro e a chuva lá fora) e em voo, acima das nuvens (o mar de nuvens em duas camadas, o sol, a lua ou as estrelas). O céu segue a hora do aparelho: madrugada (4 h), manhã (6 h), tarde (11 h), fim de tarde (16 h) e noite (19 h). Em cima do vidro, a cortina meio baixada e um reflexo leve.
- **Cores:** as `--jan-*` de `tokens.css`. A cabine (parede, moldura e cortina) segue o tema; o lado de fora segue a hora e o tempo, por isso tem um valor só, como a noite do cantinho. O `janela.css` escolhe as do período e do tempo: o céu e as nuvens de cada período em voo, o céu, a pista e o terminal de dia, no crepúsculo e à noite na chuva, e a asa e o brilho das luzes por período. Nenhum texto fica sobre a cena.
- **Movimento:** as nuvens andam para trás, a chuva cai, as gotas escorrem, o strobe e as luzes piscam e, de vez em quando, um avião passa ao longe (em voo) ou decola (no pátio). Tudo desliga com `prefers-reduced-motion`, e aí os aviões ao longe não aparecem. Como o cantinho, é um ambiente: a exceção ao "uma animação por tela" do §4.
- **Som** (`app/features/janela/som.js`): gerado no Web Audio, sem arquivo e sem internet, e só depois de um toque. Cinco sons, cada um com o seu volume: chuva (o chiado ao longe e as gotas no vidro), cabine do avião (o ronco grave, o sopro do ar e o zumbido baixo dos motores), ruído marrom, lo-fi (quatro acordes em fá maior, piano elétrico, baixo, bateria suave e o chiado do vinil, compostos para o app) e ondas binaurais (um tom em cada ouvido, em torno de 200 Hz, com a diferença de 6, 10, 15 ou 40 Hz). Quatro misturas prontas: Voo noturno, Chuva na janela, Foco profundo e Só lo-fi. O som continua quando a pessoa troca de tela (o tocador pequeno, §5) e pausa ao entrar no cantinho. No iPhone, toca mesmo com a chave do silencioso.
- **Sem neuromito (§1):** a tela não promete que as ondas binaurais melhoram a concentração; diz que elas pedem fone e que os estudos ainda não chegaram a um acordo.
- **Preferências:** a mistura, os volumes, a onda binaural e a chuva na janela ficam neste aparelho (`localStorage`), fora do "Levar meus dados", porque não são dados de estudo.
