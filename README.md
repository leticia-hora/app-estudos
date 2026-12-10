# App de Estudos

App de estudos pessoal da Letícia (Engenharia Mecânica, EESC-USP, com foco em aeronáutica): disciplinas da EESC com teoria e questões por nível, uma certificação aeronáutica autodidata, trilhas de software com projetos práticos e idiomas (inglês e mandarim). Feito com base em ciência da aprendizagem: prática de recuperação, revisões espaçadas, intercalação, figuras ao lado dos conceitos e unidades curtas.

**Situação:** a primeira versão do app está no ar (Bloco 2, Fundação): catálogo e matrícula, cronômetro, constância e a tela Hoje. O Bloco 3 (estudo ativo) vem a seguir, conduzido pelo colega (D26); veja o `ANDAMENTO.md`.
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
3. Antes do pull request: `python3 ferramentas/validar.py` e `python3 ferramentas/contraste.py`.

## Onde está cada coisa
- `app/`: código do app, design (`app/ui/tokens.css`), KaTeX e fontes.
- `conteudo/`: catálogo da EESC, trilhas e pacotes de conteúdo.
- `ferramentas/`: validação, contraste, índice dos pacotes e scripts do catálogo.
- `docs/`: plano, decisões, design e referências.

## Regras do conteúdo
Seus dados de estudo ficam só no seu aparelho. No repositório nunca entram: material da Embraer, PDFs, slides, provas antigas, vídeos de terceiros, senhas ou chaves. Todo resumo é escrito por nós, com fontes citadas, e toda conta é conferida no SymPy.

## Licenças de terceiros
KaTeX (MIT) em `app/vendor/katex/`; fontes Figtree e Fraunces (SIL Open Font License) em `app/vendor/fonts/`.
