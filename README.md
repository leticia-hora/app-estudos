# App de Estudos

App de estudos pessoal da Letícia (Engenharia Mecânica, EESC-USP, com foco em aeronáutica): disciplinas da EESC com teoria e questões por nível, uma certificação aeronáutica autodidata, trilhas de software com projetos práticos e idiomas (inglês e mandarim). Feito com base em ciência da aprendizagem: prática de recuperação, revisões espaçadas, intercalação, figuras ao lado dos conceitos e unidades curtas.

É um app web instalável (PWA) que funciona offline, feito em HTML, CSS e JavaScript puro, sem framework nem etapa de build. Os dados de estudo ficam só no aparelho (IndexedDB), com cópia em JSON. O desenvolvimento é feito por issues e pull requests revisados, com o Claude Code, e cada PR passa pela validação automática no GitHub Actions: formato dos pacotes, fórmulas conferidas no SymPy, contraste WCAG AA e testes.

**O que já está pronto:**
- **Fundação (Bloco 2):** catálogo da EESC e matrícula, cronômetro com foco e interrupções, constância (semana, mês e meta diária), tela Hoje e "Levar meus dados" / "Trazer dados".
- **Estudo ativo (Bloco 3):** leitor de unidades curtas, com fórmulas e figuras; Teste-se com retorno imediato e grau de confiança, inclusive questões discursivas; Revisões de hoje (1, 3, 7, 14 e 30 dias); prática intercalada e caderno de erros; resumo de fim de sessão; "Levar ao Claude", que copia a questão e a sua resposta para colar numa conversa com o Claude, sem IA dentro do app; árvore da constância; blocos de prova (P1, P2 e P3), com resumo e lista no fim de cada um.
- **Desempenho e notas (Bloco 4):** as notas de cada disciplina, com a média parcial, a nota necessária nas próximas avaliações para chegar à meta e o estudo antes de cada prova ao lado da nota; o desempenho nas questões, por disciplina, conteúdo e nível, com a tendência; o resumo do dia, da semana e do mês, com o gráfico da semana e o mapa de calor do mês; e o tempo de foco ideal, estimado a partir das próprias sessões.
- **Bloco 5, em andamento:** a playlist conferida de cada disciplina, antes da Teoria; a área de Aeronáutica, com os critérios de cada disciplina e o certificado autodidata; a área de Softwares, com as trilhas de projeto em marcos e os prompts do Copilot na CATIA; a área de Idiomas, com o teste de nivelamento de inglês, a rotina do dia no nível da pessoa, o vocabulário com a escada das Revisões e os prompts de fala para o computador; o mapa de competências, com o progresso em cada competência-chave num só gráfico; a sincronização automática entre o iPhone e o computador, por um repositório privado só de dados; e "Minhas trilhas", para cada pessoa escolher as trilhas que aparecem no app.
- **Conteúdo:** SEM0403 Fundamentos da Mecânica dos Fluidos, com 26 unidades, 99 questões de N1 a N4 e 56 figuras, em três blocos de prova; e SEM0172 Vibrações Mecânicas, com 33 unidades, 148 questões e 70 figuras, em quatro blocos (P1, P2, P3 e uma parte extra de sistemas contínuos).
- **Cantinho do Vitor:** a área do Vitor, uma biblioteca em pixel art com a trilha de Estruturas de Dados e POO, um cronômetro próprio e música gerada pelo app.

**A seguir:** os pacotes das disciplinas do semestre seguinte; o ponto de controle do Bloco 4; trilhas de aeronáutica, softwares e idiomas (Bloco 5). O detalhe está no `ANDAMENTO.md`.

**Endereço:** https://leticia-hora.github.io/app-estudos/

**No iPhone:** abra o endereço no Safari e toque em Compartilhar → Adicionar à Tela de Início (precisa do iOS 17.5 ou mais novo). Use sempre pelo ícone: ele guarda os dados separados do Safari.

## Como abrir no computador
O app é um site estático, sem instalação:
```
python3 -m http.server 8000
```
Depois abra http://localhost:8000 no navegador. O service worker guarda os arquivos para o app abrir offline, então uma mudança só aparece numa abertura seguinte. Enquanto estiver desenvolvendo, marque no DevTools do navegador **Application → Service workers → Bypass for network** para ver cada mudança na hora.

## Como contribuir
1. Leia o `CLAUDE.md` (regras e ritual de sessão), o `ANDAMENTO.md` (o que está acontecendo) e o `docs/PLANO.md`.
2. Uma tarefa, uma branch, um pull request para a `main`; a outra pessoa revisa.
3. Antes do pull request: `python3 ferramentas/validar.py`, `python3 ferramentas/contraste.py` e os testes de `testes/` (como rodar, no `testes/LEIAME.md`).

## Onde está cada coisa
- `app/`: código do app, design (`app/ui/tokens.css`), KaTeX e fontes.
- `conteudo/`: catálogo da EESC, trilhas e pacotes de conteúdo.
- `ferramentas/`: validação, contraste, índice dos pacotes e scripts do catálogo.
- `testes/`: testes em Node e a regressão no navegador (Playwright).
- `docs/`: plano, decisões, design e referências.

## Regras do conteúdo
Seus dados de estudo ficam só no seu aparelho. No repositório nunca entram: material da Embraer, PDFs, slides, provas antigas, vídeos de terceiros, senhas ou chaves. Todo resumo é escrito por nós, com fontes citadas, e toda conta é conferida no SymPy.

## Licenças de terceiros
KaTeX (MIT) em `app/vendor/katex/`; fontes Figtree e Fraunces (SIL Open Font License) em `app/vendor/fonts/`.
