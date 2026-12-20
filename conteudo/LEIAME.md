# Conteúdo

- `catalogos/eesc-18063.json`: as 63 disciplinas obrigatórias do currículo 18063 da Mecânica EESC, conferidas item por item com o Júpiter Web no Bloco 1 (D11).
- `trilhas.json`: as trilhas de Aeronáutica, Softwares e Idiomas. Arquivo compartilhado: só a dona muda (Letícia).
- `competencias.json` (5.5, AD01): as competências do mapa de competências, na ordem da tela, cada uma com `id`, `nome`, `area` (a cor da barra) e `fontes`: `eesc` (as disciplinas da EESC que a pessoa cursa ou já estudou, com pacote) ou o código de uma trilha do `trilhas.json`. A validação confere as fontes. A ligação de cada trilha a uma competência é decisão da Letícia.
- Pacotes: uma pasta por disciplina ou trilha, dentro da área: `eesc/`, `aeronautica/`, `softwares/`, `idiomas/`. O nome da área é o mesmo dos dados e das cores do design.
- `cantinhos/`: o Cantinho do Vitor (D45), uma pasta por pessoa. O formato está no fim deste arquivo.

## Formato de um pacote (fechado na 3.1; o piloto é `eesc/SEM0403/`)
Uma pasta por pacote, com o código da disciplina ou da trilha como nome: `conteudo/<área>/<código>/`.

- `pacote.json`: `id` (o código), `titulo`, `area` (`eesc`, `aeronautica`, `softwares` ou `idiomas`), `codigo`, `ementa` (em palavras nossas) e `topicos`, na ordem de estudo. Cada tópico tem `titulo` e `unidades`, e cada unidade tem `id` (o nome do arquivo, sem extensão, como `01-o-que-e-um-fluido`), `titulo` e `minutos` (de 5 a 10). Um tópico ainda sem unidades fica com `"unidades": []`, para a ementa inteira aparecer desde o começo.
- `trilha.json` (5.3), nas trilhas de projeto de Softwares (`conteudo/softwares/SW-1/trilha.json`), que podem vir sem pacote: `id` (o código), `titulo`, `area`, `objetivo` e `marcos`, um para cada objetivo do plano original. Cada marco tem `id` (`m01`, `m02`…), `titulo`, `requisito` (o requisito do plano, como `R27`), `checklist` (de 1 a 10 passos), `validacao` (quando o marco está pronto) e `evidencia` (o que guardar). A trilha CATIA tem também `copilot`: os prompts genéricos para o Copilot da empresa, cada um com `titulo` e `prompt`, com `{documento}` no lugar do nome do documento, que a pessoa escreve no app e não é guardado. Nada da Embraer entra no arquivo (C04): a validação barra DSM, MPA e números de peça.
- `idioma.json` (5.4), nas trilhas de Idiomas (`conteudo/idiomas/ID-1/idioma.json`), que pode vir sem pacote: `id` (o código), `titulo`, `area` (`idiomas`), `lingua` (o código da língua estudada, como `en` ou `zh`, para o leitor de tela pronunciar certo), `objetivo` e `niveis` (os níveis em ordem, como `A1` a `C1`). E mais:
  - `nivelamento`, opcional: as questões do teste de nivelamento (C09), com `id` (`n01`, `n02`…), `nivel`, `enunciado` (a lacuna é `___`), `alternativas` (de 2 a 6) e `resposta` (o índice da certa, a partir de 0), com pelo menos 3 por nível. O nível é o mais alto em que a pessoa acerta 60% das questões, contando do primeiro sem pular nenhum. Sem teste, a trilha começa no primeiro nível;
  - `rotinas`: a rotina de cada faixa de nível, em ordem, cada uma com `ate` (o último nível da faixa; a última chega ao último nível), `novasPorDia` (as palavras novas por dia) e `passos` (de 1 a 8), cada passo com `titulo`, `minutos`, `texto` e `acao` opcional: `vocabulario`, que leva aos cartões de hoje, ou `fala`, a conversa no computador;
  - `fala`, opcional: os prompts de fala, com `titulo` e `prompt`, com `{nivel}` no lugar do nível da pessoa. A voz do Claude não funciona no iPhone, então a prática de fala é no computador (C03);
  - `vocabulario`: os cartões, com `id` (`v001`, `v002`…), `nivel`, `frente` (na língua estudada), `verso` (em português) e, opcionais, `exemplo` e `pronuncia` (o pinyin, no mandarim). As revisões seguem a escada das Revisões (3.4), e as palavras novas vêm na ordem do arquivo, do nível da pessoa para cima.
- `playlist` no `pacote.json` (5.1, D05), opcional: a playlist do YouTube em português para assistir antes das questões, só depois de conferida (aberta, em português e cobrindo o programa). Ou `{"titulo", "url", "conferidaEm", "nota"}`, com a `url` no formato `https://www.youtube.com/playlist?list=...` e a `nota` opcional, ou, quando não há uma boa, `{"nenhuma": "o motivo", "conferidaEm"}`: o aviso fica no lugar de uma playlist fraca. A data é `AAAA-MM-DD`. Sem o nome do canal quando ele for o nome de uma pessoa: o repositório é público.
- `projeto` no `pacote.json` (5.2, D31): o projeto aplicado da disciplina, com `titulo` e `descricao` (o que fazer e o que entregar). Obrigatório nas disciplinas de Aeronáutica, porque é um dos três critérios da certificação: a teoria estudada, o acerto mínimo nas questões N3 e N4 e o projeto. Nas outras áreas, opcional.
- `blocos` no `pacote.json` (3.9, D41), opcional: os blocos de prova, tirados do Raio-X, na ordem das provas. Cada bloco tem `id` (minúsculas e números, como `p1`), `titulo` (`P1`), `nome` (o que ele cobre, como "Propriedades, estática e Bernoulli") e `topicos`, os números dos tópicos, a partir de 1 (`[1, 2, 3]`). Todo tópico fica em um bloco só. Disciplina sem prova, como a SME0320, usa blocos por tema. Sem `blocos`, a Teoria mostra os tópicos em sequência, como antes.
- `blocos/<id do bloco>.md`: o resumo do bloco, no mesmo Markdown das unidades, com estas seções `## `, nesta ordem:
  - `## O que cai na prova`: do Raio-X, com a frequência;
  - `## Conceitos-chave`;
  - `## Fórmulas`: cada uma com quando usar e as hipóteses;
  - `## Armadilhas`;
  - `## Sei fazer?`: um item por linha, `- [<id da unidade>] o que a pessoa precisa saber fazer`, com uma unidade do bloco. O app mostra cada item com uma caixa de marcar e o link "Rever" para a unidade, e guarda as marcas na loja `checklist`.

  Pode ter figuras, como as unidades.
- `blocos/<id do bloco>.json`, opcional: as questões só do bloco, que juntam assuntos como a prova, no mesmo formato das `questoes/`. A lista do bloco mistura essas com as N3 e N4 das unidades do bloco. Os ids continuam a numeração do pacote (`q76`…), e as tentativas gravam a unidade `bloco-<id>`.
- `unidades/<id>.md`: o texto da unidade. O título fica no `pacote.json`, não no arquivo. Só este pedaço de Markdown, que o leitor (`app/features/leitor/pacote.js`) entende:
  - parágrafos;
  - `## subtítulo`;
  - listas com `- `, e um nível de itens dentro de um item, com dois espaços antes: `  - `;
  - `**negrito**`;
  - fórmula na linha com `$...$` e destacada com `$$...$$`, para o KaTeX, usando a vírgula decimal `0{,}30`;
  - figura com `![descrição completa](../figuras/<nome>.svg)`, logo antes do conceito que ela mostra. A descrição é o que o leitor de tela lê.
- `questoes/<id da unidade>.json`: uma lista de questões da unidade. Cada questão tem:
  - `id`, único no pacote (`q01`, `q02`…);
  - `nivel`, que vai de `N1` a `N4`:
    - `N1`: conceito;
    - `N2`: aplicação direta de uma fórmula;
    - `N3`: problema de várias etapas;
    - `N4`: nível de prova da USP;
  - `tipo`, que é `escolha`, `numero` ou `discursiva`:
    - em `escolha`, `alternativas` e a `resposta` como o índice da certa, a partir de 0;
    - em `numero`, a `resposta` como `{ "valor", "unidade", "tolerancia" }`, com a tolerância relativa (0.02 = 2%);
    - em `discursiva`, sem `resposta`: a `resolucao` é a resolução-modelo, e `criterios` é uma lista de 2 a 6 frases curtas do que a resolução precisa ter (as hipóteses, a equação de partida, o volume de controle, o resultado). A pessoa resolve no papel, vê o modelo e marca os critérios que cumpriu; acerta quem cumpriu todos. É o N4 das disciplinas com prova dissertativa, em que parte da nota vem do método;
  - `enunciado` e `resolucao`, no mesmo Markdown das unidades;
  - `figura` (D43), opcional: `{ "arquivo": "<nome>.svg", "descricao": "…" }`, uma figura da pasta `figuras/`, que aparece antes do enunciado no Teste-se, nas Revisões, na prática, na lista do bloco e no caderno de erros. Toda questão cujo enunciado dependa de uma geometria, de um sistema ou de um gráfico tem figura. A descrição é o que o leitor de tela lê.
  - as `alternativas` e os `criterios` são de uma linha só: fórmula com `$...$` e `**negrito**`.
- `figuras/*.svg`: desenhadas por nós, com `role="img"` e `<title>`. Sem cor escrita: só `currentColor` e as variáveis da área (`var(--area-eesc)`, `var(--area-eesc-suave)`…), porque o leitor coloca o SVG dentro da página e ele herda o tema claro ou escuro.
- `fontes.md`: o programa da disciplina e a bibliografia consultados, com data, e os valores de tabela usados.
- `verificacao.py`: roda de dentro da pasta e termina com erro se algo falhar. Confere:
  - no SymPy, as fórmulas das unidades e a conta de cada exemplo, com o trecho exato que tem de estar no texto;
  - a resposta de cada questão `numero` e cada conta da resolução-modelo das `discursiva`, com o trecho exato que tem de estar nela;
  - que toda questão numérica tem conta e que o `pacote.json` bate com os arquivos.

## O que a validação confere sozinha
Em todo pull request:
- **`ferramentas/validar.py`:**
  - confere o formato acima, com a função de `ferramentas/pacote.py`:
    - os campos do `pacote.json`, com o `id` igual ao da pasta e a `area` igual à da área;
    - as unidades, sem `.md` sobrando ou faltando;
    - as figuras citadas nas unidades, nos resumos e nas questões, que precisam existir e ter descrição;
    - os blocos: todo tópico em um bloco só, o resumo de cada bloco com as cinco seções na ordem e os itens do "Sei fazer?" apontando para unidades do bloco, e as questões só do bloco;
    - as questões: o `id` único, o nível, o tipo, as alternativas, a resposta e a tolerância;
    - as figuras sem cor escrita e com `role="img"` e `<title>`;
    - o `fontes.md`;
  - roda o `verificacao.py`.
- **`testes/pacotes.test.mjs`:** compila no KaTeX do repositório, no modo estrito, toda fórmula das unidades, das questões e dos blocos, e acusa um `$` sem par.

O `verificacao.py` de cada pacote cuida só das contas.

## Regras
- Toda fórmula e resposta numérica tem um assert no `verificacao.py` do pacote (SymPy). A validação roda esse arquivo em todo pull request.
- Escrito por nós, a partir do livro do professor da disciplina (D40), com as fontes citadas no `fontes.md`: a edição usada e o capítulo e a seção de cada unidade. O livro fica fora do repositório. Nada copiado de livros (nem trecho, figura ou exercício), apostilas, slides ou provas.
- Figura em toda questão cujo enunciado dependa de uma geometria, de um sistema ou de um gráfico, e ao lado de cada conceito-chave das unidades (D43).
- Antes de escrever um pacote: o livro do professor (D40), as provas antigas e as listas (D44), guardados numa pasta fora do projeto, e o Raio-X da disciplina, o público na issue do pacote e o completo na pasta privada do Drive (D42, link no `CLAUDE.md`). Disciplina sem Raio-X: o colega faz um (D44). Nada desse material entra no repositório.
- Nada da Embraer. A trilha CATIA usa exemplos públicos ou acadêmicos; o que depender de documentos da Embraer vira prompt para o Copilot da empresa.
- `indice.json` é gerado na publicação: não crie nem edite.

## Formato de um cantinho (D45; o primeiro é `cantinhos/vitor/`)
Uma pasta por pessoa, com o id dela em minúsculas como nome: `conteudo/cantinhos/<id>/`.

- `cantinho.json`: `id`, `nome` ("Cantinho do Vitor"), `dono`, `frase` (a frase da biblioteca), `gato` (`nome`, que é bordado no pano da mesa, e `frases`, que aparecem quando alguém toca no gato) e `disciplinas`, uma lista de `{ codigo, arquivo }`. Por enquanto, o app abre a primeira.
- `<CÓDIGO>.json`, uma trilha por disciplina: `codigo`, `titulo`, `curto`, `resumo`, `principio`, `consultado` (a data em que os links foram conferidos), `etapas` e `apoio`.
  - Cada etapa tem `id`, `numero` (de 1 em diante, na ordem), `titulo`, `objetivo`, `como` (como combinar as referências) e `recursos`. Cada etapa é uma prateleira da estante.
  - Cada recurso tem `id` (minúsculas e hífen), `tipo` (`curso`, `livro`, `site`, `pratica` ou `referencia`), `cor` (de 1 a 8, a cor da lombada: `--vit-livro-<cor>`), `titulo`, `autoria`, `url` (https; a prática pode não ter), `links` extras (`{ rotulo, url }`), `gratis`, `idioma`, `porque`, `nota` e `marcos`, cada um com `id` e `titulo`. Cada marco feito vira um livro na prateleira da etapa.
  - O `apoio` tem recursos sem marcos, para praticar em paralelo ou consultar.
- `fontes.md`: de onde veio cada referência, com a data, e a origem da música.

Livros pagos ficam de fora: a trilha só cita o título, a edição, o link e o tema de cada capítulo ou parte, nas nossas palavras. O `testes/cantinho.test.mjs` confere o formato (ids únicos e curtos, links https, cores, etapas em ordem e os ids de registro no padrão do backup).

