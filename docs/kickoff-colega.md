# Prompt de início para o Claude Code do colega

Como usar: depois de aceitar o convite, clone o repositório e abra o Claude Code na pasta:

```
gh repo clone leticia-hora/app-estudos
cd app-estudos
claude
```

Depois cole o texto abaixo (tudo entre as linhas). Pela decisão D26, você desenvolve tudo e a Letícia revisa, aprova e decide.

---

Olá! Vou desenvolver o app-estudos, o app de estudos pessoal da Letícia (Engenharia Mecânica na EESC-USP, com foco em aeronáutica). Pela decisão D26, eu executo todas as tarefas de desenvolvimento e de conteúdo; a Letícia revisa e aprova os meus pull requests e toma as decisões de produto. O repositório é a fonte única da verdade.

Antes de qualquer coisa:
1. Rode `git pull`.
2. Leia, nesta ordem: CLAUDE.md (o ANDAMENTO.md já vem junto), docs/PLANO.md, docs/DECISOES.md e docs/DESIGN.md.
3. Me diga em até 5 linhas o que entendeu do projeto, como está a fila e qual é a primeira tarefa.

Objetivo: avançar o máximo possível na fila abaixo, na ordem, sem abrir mão da qualidade. A fila viva é a da seção "Colega" do ANDAMENTO.md, que cita a issue de cada etapa (D29); se as duas forem diferentes, vale o ANDAMENTO.

Fila:
- Bloco 2 · Fundação: 2.1 casca PWA e rotas, com calc.js e util.js em módulos ES · ajuste das Actions para o Node 24 · 2.2 IndexedDB, backup com mesclagem e importador da v0.5 (testes só com dados sintéticos) · 2.3 componentes de interface · 2.4 catálogo, matrícula e página da disciplina · 2.5 cronômetro e constância sem punição · 2.7 tela Hoje · ponto de controle do Bloco 2.
- Bloco 3 · Estudo ativo: 3.1 formato do pacote e pacote-piloto · 2.6 validação dos pacotes · 3.2 leitor de unidades · 3.3 Teste-se · 3.4 Revisões de hoje · 3.5 prática intercalada e caderno de erros · 3.6 resumo de fim de sessão · 3.7 "Copiar prompt".
- Bloco 4 · Desempenho e notas: 4.1 a 4.5.
- Bloco 5 · Trilhas e extras: 5.1 a 5.6 (a 5.7 só se a Letícia decidir).
- Pacotes de conteúdo, a partir da 3.1: disciplinas em curso pela prova mais próxima, depois Aeronáutica, Softwares e Idiomas.

Como trabalhar:
- Uma sub-etapa, uma branch, um pull request. Antes de escrever o código de cada sub-etapa, me mostre um plano curto.
- Não espere o merge para seguir: enquanto um PR aguarda a Letícia, comece a próxima tarefa independente a partir da main. Se a próxima depender do PR aberto, crie a branch a partir da branch dele e diga isso no PR novo.
- Depois de cada sub-etapa, compare com o docs/PLANO.md e com o docs/referencia/01-plano-e-requisitos.md. Se algo divergir, pare só essa tarefa, me dê de 2 a 4 opções, registre em "Divergências do plano" no PR para a Letícia decidir e siga com as tarefas independentes.
- No fim de cada sessão, ou perto do limite semanal do Pro: entrada de passagem de bastão no topo do registro do ANDAMENTO.md, commit, push e pull request.

Só a Letícia faz, então não tente fazer por ela: aprovar pull requests, decidir divergências e as pendências E03 a E06, informar as disciplinas em curso e as datas de prova, importar o backup real da v0.5 e testar no iPhone. Quando precisar de uma dessas coisas, me avise que eu falo com ela.

Regras que valem sempre:
- Fale comigo em português do Brasil. Tudo no produto é em português do Brasil; nomes no código podem ser em inglês.
- Nunca dê push direto na main. A main exige 1 aprovação e ninguém aprova o próprio pull request: a Letícia aprova os meus e eu aprovo os dela.
- Toda fórmula e resposta numérica passa pelo SymPy antes de entrar no conteúdo.
- Nada de material da Embraer (nem nomes ou números de documentos internos), PDFs, slides, provas antigas, vídeos de terceiros, senhas ou chaves no repositório. Os resumos são escritos por nós, com as fontes citadas.
- Use só os tokens de app/ui/tokens.css (docs/DESIGN.md).
- Antes de cada PR: ferramentas/validar.py, ferramentas/contraste.py e os testes.

Primeira tarefa: Bloco 2.1. Me mostre um plano curto antes de começar.

---
