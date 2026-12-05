# Comece aqui (Letícia)

Passo a passo para colocar o repositório no ar. Leva uns 40 minutos e só precisa ser feito uma vez. Os comandos vão em blocos cinza: copie e cole um por vez.

## Parte 1 · Preparar o computador
Quando o antivírus travou a instalação do Claude Code direto no Windows, o caminho que funcionou foi o WSL (Ubuntu). Use o mesmo:

1. Abra o **Ubuntu** pelo menu Iniciar.
2. Instale o Git, o GitHub CLI e o unzip:
   ```
   sudo apt update && sudo apt install -y git gh unzip
   ```
3. Diga ao Git quem assina os commits (use o e-mail da sua conta do GitHub):
   ```
   git config --global user.name "Letícia Hora"
   git config --global user.email "SEU-EMAIL-DO-GITHUB"
   ```
4. Entre no GitHub pelo terminal. Escolha GitHub.com, HTTPS e "Login with a web browser"; copie o código que aparecer e confirme no navegador:
   ```
   gh auth login
   gh auth setup-git
   ```
5. Se o Claude Code ainda não estiver instalado no Ubuntu, instale e confira:
   ```
   curl -fsSL https://claude.ai/install.sh | bash
   ```
   Feche e abra o Ubuntu e rode `claude --version`. Se aparecer um número de versão, deu certo.

## Parte 2 · Criar o repositório (no navegador)
1. Em github.com, clique no **+** (canto superior direito) e em **New repository**.
2. Preencha: Owner `leticia-hora`, nome `app-estudos`, **Public**. Não marque README, .gitignore nem licença (o kit já traz tudo). Clique em **Create repository**.
3. Convide o colega: **Settings → Collaborators → Add people**, digite o usuário do GitHub dele e envie. Ele aceita pelo e-mail.

## Parte 3 · Subir o kit (primeiro commit)
1. Baixe o `app-estudos-kit.zip` para a pasta Downloads do Windows.
2. No Ubuntu, troque `SEU-USUARIO-DO-WINDOWS` pelo nome da sua pasta em `C:\Users` e rode:
   ```
   cd ~
   gh repo clone leticia-hora/app-estudos
   cd app-estudos
   unzip /mnt/c/Users/SEU-USUARIO-DO-WINDOWS/Downloads/app-estudos-kit.zip -d /tmp/kit
   cp -r /tmp/kit/app-estudos/. .
   ```
   O aviso "You appear to have cloned an empty repository" é normal.
3. Abra o Claude Code dentro da pasta. Na primeira vez ele pede login: entre com a sua conta Pro.
   ```
   claude
   ```
4. Cole este pedido:
   > Leia o CLAUDE.md e o ANDAMENTO.md. Rode `python3 ferramentas/validar.py` e `python3 ferramentas/contraste.py`. Se os dois passarem, faça o primeiro commit direto na main com a mensagem "chore: kit inicial do repositório" e dê push. É a única vez que o push vai direto na main.
5. Atualize a página do repositório no navegador: os arquivos devem aparecer.

## Parte 4 · Ligar o GitHub Pages
1. No repositório: **Settings → Pages**. Em "Build and deployment", escolha **Source: GitHub Actions**.
2. Abra a aba **Actions**, clique em **Publicar no Pages** e, se ele ainda não tiver rodado, em **Run workflow**.
3. Em um ou dois minutos, a página "em construção" abre em **https://leticia-hora.github.io/app-estudos/**.

## Parte 5 · Proteger a main
1. **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. Nome `main protegida`, Enforcement **Active**, Target branches **Include default branch**.
3. Marque **Require a pull request before merging**. Em **Required approvals**, ponha **1**: você aprova os pull requests do colega e ele aprova os seus. Na opção de tipo de merge (**Allowed merge methods**), deixe só **Squash**.
4. Marque **Require status checks to pass**, clique em **+ Add checks**, digite `validar` e selecione a sugestão. Sem isso a lista fica vazia e a regra não exige nada. Confira se **Restrict deletions** e **Block force pushes** estão marcados. Salve.
5. Se o colega ainda não tiver aceitado o convite, use **0** aprovações no passo 3 e volte para pôr **1** quando ele aceitar. Ninguém aprova o próprio pull request; com 1 antes de ele entrar, os seus ficariam travados.
6. Em **Settings → General → Pull Requests**, deixe marcado só **Allow squash merging** e marque **Automatically delete head branches**. Assim o botão de merge já vem como squash e a branch é apagada sozinha depois do merge.

## Parte 6 · Chamar o colega
Mande para ele o arquivo `docs/kickoff-colega.md`. Ele clona o repositório, abre o Claude Code na pasta e cola o texto. O Claude dele já começa sabendo de tudo.

## Se algo der errado
- **`claude` não é encontrado:** feche e abra o Ubuntu. Se continuar, veja https://code.claude.com/docs/en/troubleshoot-install
- **Erro de permissão no push:** rode `gh auth login` e `gh auth setup-git` de novo.
- **Uma Action ficou vermelha:** abra a execução na aba Actions e cole o erro no Claude Code.
- **Prefere não fazer a Parte 3?** Crie o repositório vazio (Parte 2) e peça no Projeto do claude.ai: o Claude de lá consegue abrir o seu GitHub e subir o kit por você.
