# Fontes · SEM0241 Elementos de Máquinas I

Texto, exemplos, questões e figuras escritos por nós. Nenhum trecho, figura ou exercício foi copiado de livro, apostila, slide, catálogo ou prova. Os números de todas as contas estão conferidos no `verificacao.py`.

## Programa da disciplina
- Júpiter Web, USP: SEM0241, Elementos de Máquinas I, versão ativada em 01/01/2011 (ementa, objetivos e conteúdo programático). Consultado em 28/12/2026: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=SEM0241

## Bibliografia
O programa lista os livros sem a edição e sem indicar um principal. As edições usadas no pacote (D40):
- BUDYNAS, R. G.; NISBETT, J. K. *Elementos de Máquinas de Shigley*. 10. ed. Porto Alegre: AMGH, 2016.
- NIEMANN, G. *Elementos de Máquinas*, v. 1. Usada a edição espanhola: *Tratado teórico-práctico de Elementos de Máquinas*. 2. ed. Barcelona: Labor, 1973, com a mesma divisão de capítulos.
- HÄNCHEN, R. *Resistencia a la fatiga de los materiales*, para o método de fadiga da disciplina.
- SKF. *Catálogo geral* de rolamentos, para o método de seleção.
- Do programa, para consulta: HALL, A. S.; HOLOWENKO, A. R.; LAUGHLIN, H. G. *Elementos Orgânicos de Máquinas*; ORLOV, P. *Fundamentals of Machine Design*; FAIRES, V. M.; FRATSCHNER, O.; DI GIACOMO, B. *Fadiga dos Materiais*.

## A notação do pacote
As aulas e as provas da disciplina seguem Hänchen na fadiga e Niemann nas uniões, com símbolos diferentes dos do Shigley. O pacote usa os da disciplina. A correspondência com o Shigley:
- $\sigma_e$, a tensão de escoamento, é o $S_y$; $\sigma_{rt}$, a de ruptura, é o $S_{ut}$. **Cuidado:** o $S_e$ do Shigley é o limite de fadiga da peça, e não o escoamento.
- $\sigma^*$, a tensão de confronto, é a tensão equivalente $\sigma'$; $\tau_e$ é o $S_{sy}$.

## Capítulo e seção de cada unidade
- 01 Projetar, dimensionar e verificar: Shigley 1–3 (as fases do projeto), 1–9 a 1–11 (tensão, incerteza e fator de projeto) e 1–14 (dimensões e tolerâncias).
- 02 Da potência às forças no eixo: Shigley 3–12 (torção e potência), 13–14 e 13–16 (forças nas engrenagens de dentes retos e helicoidais) e 17–2 (correias).
- 03 Diagramas em dois planos e a seção crítica: Shigley 3–1, 3–2 (diagramas), 3–10 (flexão em dois planos) e 7–4 (a seção crítica do eixo).
- 04 Tensões na seção: Shigley 3–9 a 3–12.
- 05 Tensões principais e o círculo de Mohr: Shigley 3–6.
- 06 Barras hiperestáticas: Shigley 4–10 (problemas estaticamente indeterminados) e 3–17 (efeitos da temperatura).
- 07 Materiais: dúctil, frágil e os aços dos eixos: Shigley 2–1, 2–4 (dureza), 2–7 (numeração dos aços), 2–14 e 2–15 (tratamento térmico e aços-liga) e 5–3 (dúctil e frágil).
- 08 Critérios de resistência e a tensão de confronto: Shigley 5–3 a 5–5 e 5–8.
- 09 Tensão admissível e os seus fatores: Shigley 1–11 (o fator de projeto como produto de estimativas); os quatro fatores são os da disciplina.

## Blocos de prova (D41)
Pelo Raio-X da disciplina (edição 2, de 28/12/2026, sobre 26 provas), a P0 é a revisão de Mecânica dos Sólidos (os tópicos 1 e 2), a P1, a fadiga de um componente e o eixo à fadiga (3 e 4), e a P2, as uniões e os mancais de rolamento (5 a 7). Os mancais de deslizamento e os especiais (o tópico 8) estão no programa, mas quase não caem: ficam na "Parte extra".

## Valores usados
- $1\ \text{HP} = 745{,}7\ \text{W}$.
- Aço: $E = 210\ \text{GPa}$, $G = 80\ \text{GPa}$ e $\alpha = 12 \times 10^{-6}\ /°\text{C}$, os valores usuais das tabelas de propriedades.
- Escoamento e ruptura dos aços ABNT: valores típicos arredondados, dados no enunciado de cada questão.
- Os dados que na prova saem de um gráfico, de uma tabela ou do catálogo ($\alpha_k$, $b_1$, $b_2$, capacidade de carga, $a_{23}$ e outros) são **ilustrativos** e vêm no enunciado. Eles não substituem a leitura do gráfico nem do catálogo.
