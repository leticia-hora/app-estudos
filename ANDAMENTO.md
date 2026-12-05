# Andamento

Atualizado em 05/12/2026 · Fase: Bloco 2 (Fundação)

## Estado atual
- Repositório criado pela Letícia; o colega aceitou o convite em 04/12. Kit inicial enviado pelo Claude do Projeto no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- A verificação `validar` passou no primeiro commit.
- A `main` ainda não está protegida: a Letícia cria a regra "main protegida" (item 2 abaixo), porque essa configuração não está acessível ao Claude do Projeto. Até lá vale o combinado do `CLAUDE.md`: nada vai direto para a `main`, só por pull request.
- GitHub Pages: falta escolher a fonte "GitHub Actions" (Letícia, item 1 abaixo). A primeira execução de "Publicar no Pages" falhou por isso ("Get Pages site failed"), o que é esperado.
- Casca do app pronta (2.1): `index.html` com as quatro abas do `docs/DESIGN.md` (Hoje, Estudar, Revisões e Progresso, ainda "em construção"), rotas por hash em `app/core/rotas.js`, `manifest.webmanifest`, ícones em `app/ui/icones/` e `sw.js` (abre offline a partir da primeira visita). `app/core/calc.js` e `util.js` já são módulos ES.
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia. O código dele está em `legado/bloco1/` só como referência.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia
1. Ligar o Pages: **Settings → Pages → Source: GitHub Actions**; depois **Actions → Publicar no Pages → Run workflow**. O site abre em https://leticia-hora.github.io/app-estudos/
2. Proteger a `main`: seguir a Parte 5 do `COMECE-AQUI.md` (regra "main protegida": pull request com 1 aprovação, merge só com squash, verificação `validar`, bloqueio de force push e de exclusão).
3. Mandar ao colega o link de `docs/kickoff-colega.md`.
4. No app antigo (v0.5), exportar o backup JSON em "Dados e backup" e guardar fora do repositório. Ele será importado na 2.2.
5. Bloco 2.3: componentes de interface a partir do `docs/DESIGN.md`.
6. Bloco 2.4 e 2.5: catálogo, matrícula e página da disciplina; cronômetro e constância sem punição.

### Colega
1. Ajuste pequeno no `.github/`, num PR próprio: o GitHub avisa que `actions/checkout@v4`, `actions/setup-python@v5` e `actions/configure-pages@v5` foram feitas para o Node 20, que está descontinuado. Hoje elas já rodam forçadas no Node 24 e nada quebra; basta trocar pelas versões feitas para o Node 24.
2. Bloco 2.2: armazenamento em IndexedDB, backup com mesclagem e importador do backup da v0.5.
3. Bloco 2.6: endurecer a validação dos pacotes quando o formato da 3.1 sair.
4. PR pequeno no `CLAUDE.md`, depois que o PR #3 entrar: tirar a "Legacy note" sobre `calc.js` e `util.js`, que já são módulos ES.

## Bloqueios
- Pages desligado e `main` sem proteção até a Letícia configurar (itens 1 e 2).
- Continuam abertas: E03 (licenças de Ansys e MATLAB), E04 (prova de inglês principal), E05 (lista final de Aeronáutica) e E06 (meta de mandarim).

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 05/12/2026 · Colega, com o Claude Code
- Feito: Bloco 2.1. `calc.js` e `util.js` viraram módulos ES, com o teste de cálculo igual e passando. Casca PWA: `index.html` com as quatro abas do `docs/DESIGN.md` e telas "em construção"; rotas por hash (`#nome/param`) em `app/core/rotas.js`; `manifest.webmanifest`; ícones em `app/ui/icones/` (proposta: quatro quadradinhos das áreas sobre a cor primária); `sw.js`. Teste novo: `testes/casca.test.mjs`. Conferido no Chrome em 360 px e 1280 px, claro e escuro: abas de 86 × 57 px, foco visível, sem rolagem lateral, abre offline num navegador limpo depois de uma visita, manifest sem erros e app instalável. Conferido com o `docs/PLANO.md` e o `docs/DESIGN.md`: sem divergências.
- Decisões: o service worker responde do cache e confere no servidor em segundo plano (com `no-cache`, para não ficar preso ao cache HTTP de 10 min do Pages); por isso uma publicação nova aparece na abertura seguinte do app. Na instalação, só a casca vai para o cache; o resto entra no primeiro uso, e os pacotes offline ficam para a 3.2. Todo arquivo novo que o `index.html` carregar entra na lista `CASCA` do `sw.js` (o teste cobra). As cores do manifest, do `theme-color` e do ícone são escritas por extenso, porque esses arquivos não leem os tokens; os valores são os do `tokens.css`.
- Próximo passo: a Letícia revisa o PR e aprova ou veta o ícone; a instalação no iPhone fica para o ponto de controle do Bloco 2. O colega segue com o ajuste das Actions para o Node 24 e com a 2.2.

### 04/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia
- Feito: a Letícia criou o repositório, e o colega aceitou o convite. O Claude enviou o kit no primeiro commit, direto na `main` (a única exceção prevista); a verificação `validar` passou. A criação da regra de proteção da `main` foi recusada pelo acesso do Claude do Projeto ao GitHub, assim como a configuração do Pages. As correções deste arquivo e do `COMECE-AQUI.md` entraram por pull request.
- Decisões: o Pages e a proteção da `main` ficam com a Letícia (Partes 4 e 5 do `COMECE-AQUI.md`). Como o colega já entrou, a regra nasce com 1 aprovação obrigatória e merge só com squash, como pede o `docs/PLANO.md`.
- Próximo passo: Letícia liga o Pages, protege a `main` e manda o prompt de início ao colega; depois as duas filas do Bloco 2 começam.

### 04/12/2026 · Letícia, com o Claude do Projeto no claude.ai
- Feito: pivô do app para este repositório. Kit inicial montado e conferido: validação, contraste (60 combinações no WCAG AA) e o teste de cálculo do Bloco 1 passando na nova estrutura.
- Decisões: D14 a D25 em `docs/DECISOES.md` (escopo C, visual B, repositório público, entre outras). Ajuste técnico: as pastas e cores de área usam os mesmos nomes dos dados do Bloco 1 (`eesc`, `aeronautica`, `softwares`, `idiomas`).
- Próximo passo: Letícia segue o `COMECE-AQUI.md`; depois as duas filas do Bloco 2 começam em paralelo.
