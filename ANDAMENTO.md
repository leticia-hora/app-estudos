# Andamento

Atualizado em 04/12/2026 · Fase: configuração do repositório

## Estado atual
- Repositório criado e colega convidado pela Letícia. Kit inicial enviado pelo Claude do Projeto no primeiro commit: documentação, estrutura de pastas, design em tokens (direção B, Pastel sereno), conteúdo do Bloco 1 migrado, validação e publicação automáticas.
- A verificação `validar` passou no primeiro commit.
- A `main` ainda não está protegida: a Letícia cria a regra "main protegida" (item 2 abaixo), porque essa configuração não está acessível ao Claude do Projeto. Até lá vale o combinado do `CLAUDE.md`: nada vai direto para a `main`, só por pull request.
- GitHub Pages: falta escolher a fonte "GitHub Actions" (Letícia, item 1 abaixo). A primeira execução de "Publicar no Pages" falhou por isso ("Get Pages site failed"), o que é esperado.
- O app ainda não existe nesta versão: o `index.html` é uma página "em construção" que confirma que o Pages funciona.
- O app antigo (Bloco 1, v0.5) continua no artifact do Claude da Letícia. O código dele está em `legado/bloco1/` só como referência.
- Decisões em vigor: escopo C (pessoal agora, configurável depois), visual B, repositório público. Detalhes em `docs/DECISOES.md`.

## Próximos passos
### Letícia
1. Ligar o Pages: **Settings → Pages → Source: GitHub Actions**; depois **Actions → Publicar no Pages → Run workflow**. O site abre em https://leticia-hora.github.io/app-estudos/
2. Proteger a `main`: seguir a Parte 5 do `COMECE-AQUI.md` (regra "main protegida": pull request obrigatório, verificação `validar`, bloqueio de force push e de exclusão; 0 aprovações por enquanto).
3. Mandar ao colega o link de `docs/kickoff-colega.md`.
4. Quando o colega aceitar o convite: subir para 1 aprovação obrigatória em **Settings → Rules → Rulesets → main protegida**.
5. No app antigo (v0.5), exportar o backup JSON em "Dados e backup" e guardar fora do repositório. Ele será importado na 2.2.
6. Bloco 2.3: componentes de interface a partir do `docs/DESIGN.md`.
7. Bloco 2.4 e 2.5: catálogo, matrícula e página da disciplina; cronômetro e constância sem punição.

### Colega
1. Aceitar o convite e ler `CLAUDE.md`, este arquivo, `docs/PLANO.md` e `docs/DESIGN.md`.
2. Bloco 2.1: casca PWA (`index.html`, `manifest.webmanifest`, `sw.js`, rotas). Converter `app/core/calc.js` e `util.js` para ES modules, mantendo o teste passando.
3. Bloco 2.2: armazenamento em IndexedDB, backup com mesclagem e importador do backup da v0.5.
4. Bloco 2.6: endurecer a validação dos pacotes quando o formato da 3.1 sair.
5. Ajuste pequeno, quando mexer no `.github/`: o GitHub avisa que `actions/checkout@v4`, `actions/setup-python@v5` e `actions/configure-pages@v5` foram feitas para o Node 20, que está descontinuado. Hoje elas já rodam forçadas no Node 24 e nada quebra; basta trocar pelas versões feitas para o Node 24.

## Bloqueios
- Pages desligado e `main` sem proteção até a Letícia configurar (itens 1 e 2).
- Continuam abertas: E03 (licenças de Ansys e MATLAB), E04 (prova de inglês principal), E05 (lista final de Aeronáutica) e E06 (meta de mandarim).

## Registro de passagem de bastão
Mais recente no topo. Manter só as 10 últimas entradas; as antigas vão para `docs/historico.md`.

### 04/12/2026 · Claude do Projeto (claude.ai), a pedido da Letícia
- Feito: a Letícia criou o repositório e convidou o colega. O Claude enviou o kit no primeiro commit, direto na `main` (a única exceção prevista); a verificação `validar` passou. A criação da regra de proteção da `main` foi recusada pelo acesso do Claude do Projeto ao GitHub, assim como a configuração do Pages.
- Decisões: o Pages e a proteção da `main` ficam com a Letícia (Partes 4 e 5 do `COMECE-AQUI.md`). Aprovação obrigatória em 0 até o colega entrar, para não travar os pull requests da Letícia.
- Próximo passo: Letícia liga o Pages, protege a `main` e manda o prompt de início ao colega; depois as duas filas do Bloco 2 começam.

### 04/12/2026 · Letícia, com o Claude do Projeto no claude.ai
- Feito: pivô do app para este repositório. Kit inicial montado e conferido: validação, contraste (60 combinações no WCAG AA) e o teste de cálculo do Bloco 1 passando na nova estrutura.
- Decisões: D14 a D25 em `docs/DECISOES.md` (escopo C, visual B, repositório público, entre outras). Ajuste técnico: as pastas e cores de área usam os mesmos nomes dos dados do Bloco 1 (`eesc`, `aeronautica`, `softwares`, `idiomas`).
- Próximo passo: Letícia segue o `COMECE-AQUI.md`; depois as duas filas do Bloco 2 começam em paralelo.
