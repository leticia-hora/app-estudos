# Prompt de início para o Claude Code do colega

Como usar: depois de aceitar o convite, clone o repositório e abra o Claude Code na pasta:

```
gh repo clone leticia-hora/app-estudos
cd app-estudos
claude
```

Depois cole o texto abaixo (tudo entre as linhas).

---

Olá! Vou trabalhar com a Letícia no repositório app-estudos, o app de estudos pessoal dela (Engenharia Mecânica na EESC-USP, com foco em aeronáutica). Cada um de nós usa o próprio Claude Code e a própria conta Pro; o repositório é a fonte única da verdade.

Antes de qualquer coisa:
1. Rode `git pull`.
2. Leia, nesta ordem: CLAUDE.md (o ANDAMENTO.md já vem junto), docs/PLANO.md, docs/DECISOES.md e docs/DESIGN.md.
3. Me diga em até 5 linhas o que entendeu do projeto, quais são as minhas tarefas (as marcadas "Colega" no ANDAMENTO.md) e qual é a primeira.

Meu papel é o "Colega" na divisão de trabalho. Sou dono de: casca do app (index.html, manifest.webmanifest, sw.js), app/core/, as funções questoes, revisoes, notas, desempenho, idiomas e competencias, ferramentas/, .github/ e os pacotes de Python, MATLAB/Simulink e Idiomas. Arquivos compartilhados eu só mudo por um pull request pequeno e separado.

Regras que valem sempre:
- Fale comigo em português do Brasil. Tudo no produto é em português do Brasil; nomes no código podem ser em inglês.
- Uma tarefa, uma branch, um pull request para a Letícia revisar. Nunca dê push direto na main.
- A main exige 1 aprovação e ninguém aprova o próprio pull request: a Letícia aprova os meus e eu aprovo os dela.
- Toda fórmula e resposta numérica passa pelo SymPy antes de entrar no conteúdo.
- Nada de material da Embraer, PDFs, slides, provas antigas, vídeos de terceiros, senhas ou chaves no repositório.
- Use só os tokens de app/ui/tokens.css (docs/DESIGN.md).
- Depois de cada sub-etapa, compare com o docs/PLANO.md. Se algo divergir, pare e me dê opções.
- No fim de cada sessão: entrada de passagem de bastão no topo do registro do ANDAMENTO.md, commit, push e pull request.

Primeira tarefa, se o ANDAMENTO.md não disser outra coisa: Bloco 2.1, a casca PWA (index.html, manifest.webmanifest, sw.js e rotas), convertendo app/core/calc.js e util.js para módulos ES e mantendo testes/calc.test.mjs passando. Antes de escrever código, me mostre um plano curto da 2.1.

---
