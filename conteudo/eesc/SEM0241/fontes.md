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
- $\alpha_k$, o fator teórico de concentração de tensão, é o $K_t$; $\beta_k$, o de fadiga, é o $K_f$; $\eta_k$, a sensibilidade ao entalhe, é o $q$.
- $S_{Fa}$, o limite de fadiga do corpo de prova na carga alternada simétrica, é o $S'_e$; $b_1$ e $b_2$ são o $k_a$ (acabamento) e o $k_b$ (dimensão); $S'_{Fa}$ é o $S_e$ dividido por $K_f$.
- $k = \sigma_{\text{máx}}/\sigma_{\text{méd}}$ é o coeficiente de variação da solicitação. O Shigley usa a amplitude e a média, com $\sigma_a/\sigma_m = k - 1$.
- $\psi = (D - d)/d$, a folga relativa, é o $c/r$ do Shigley, que usa o inverso, $r/c$; $\eta$ é a viscosidade dinâmica, lá $\mu$; $\mu$ é o atrito, lá $f$; $b$ é a largura, lá $l$.
- O número do gráfico, $\eta\omega/(p\psi^2)$, é $2\pi$ vezes o número de Sommerfeld do Shigley.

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
- 10 Fadiga e a curva de Wöhler: Shigley 6–1 (a trinca e a fratura), 6–4 (o diagrama S–N) e 6–7 (o limite de fadiga).
- 11 O ciclo de tensão e o coeficiente k: Shigley 6–11 (tensões flutuantes); o coeficiente $k$ é o de Hänchen, usado na disciplina.
- 12 Concentração de tensão: Shigley 3–13 (concentração de tensão), 6–10 (o fator de fadiga e a sensibilidade ao entalhe) e 7–3 (o alívio nos degraus do eixo).
- 13 Do corpo de prova à peça: Shigley 6–9 (os fatores de acabamento e de dimensão).
- 14 Tensão média: Goodman, Smith e outros: Shigley 6–12 (os critérios com tensão média); a forma com o $k$ é a da disciplina.
- 15 Tensão admissível à fadiga: Shigley 1–11 (o fator de projeto como produto de estimativas); os cinco coeficientes são os da disciplina.
- 16 Vida finita: Shigley 6–8 (a reta entre mil ciclos e o limite de fadiga).
- 17 Danos acumulados: a soma de Miner: Shigley 6–15 (dano acumulado, com a regra de Miner e a reta depois da sobrecarga); a reta paralela é a convenção da disciplina.
- 18 A forma do eixo: Shigley 7–2 (materiais) e 7–3 (a disposição do eixo); Niemann, cap. 17.
- 19 Pré-dimensionamento do eixo: Shigley 7–4 (projeto pela tensão); Niemann, cap. 17 (o diâmetro pelo momento equivalente).
- 20 Verificação do eixo à fadiga: Shigley 6–14 (flexão e torção combinadas) e 7–4; a conta com o fator $H$ é a da disciplina.
- 21 Engrenagem louca e inversão do giro: Shigley 13–14 (as forças nos dentes) e 6–14.
- 22 Rigidez e velocidade crítica: Shigley 4–2 e 4–3 (torção e flexão), 7–5 (flecha e inclinação) e 7–6 (velocidade crítica).
- 23 Atrito, forma ou os dois: os tipos de união: Niemann 18.1 (os três grupos de uniões e a estimativa do cubo); Shigley 7–7 (componentes do eixo).
- 24 Ajuste forçado: a força que segura: Niemann 18.2 (uniões por atrito); Shigley 3–16 (a pressão do ajuste).
- 25 Interferência e a escolha do ajuste ISO: Niemann 18.2 (a interferência mínima e a máxima); Shigley 3–14 e 3–16 (cilindros sob pressão e ajuste por interferência) e 7–8 (limites e ajustes ISO).
- 26 Montagem a quente e por prensagem: Niemann 18.2 (montagem transversal e longitudinal); Shigley 3–17 (efeitos da temperatura).
- 27 Assento cônico e cubo partido: Niemann 18.2 (assento cônico e cubo partido).
- 28 Chavetas e eixos estriados: Niemann 18.3 (uniões por forma); Shigley 7–7 (chavetas).
- 29 Pinos: Niemann, cap. 11 (pinos); Shigley 7–7.
- 30 Acoplamentos: Niemann 19.2 a 19.4 (acoplamentos rígidos, de compensação e embreagens); Shigley 16–11.
- 31 Dentes frontais e uniões em série: Niemann 19.2 (dentes frontais); Shigley 3–12 (torção) e 3–16 (o eixo vazado).
- 32 Tipos de rolamento e a escolha: Shigley 11–1; Niemann 14.1.
- 33 Capacidade de carga e vida: Shigley 11–2 e 11–3; Niemann 14.2.
- 34 Carga equivalente e força axial induzida: Shigley 11–6 (radial com axial) e 11–9 (o par de rolos cônicos); a força induzida é a do catálogo da SKF.
- 35 Carga e rotação variáveis: Shigley 11–7 (carga variável); Niemann 14.2.
- 36 Lubrificação e vida ajustada: Shigley 11–4, 11–5 (confiabilidade) e 11–11 (lubrificação); os fatores $a_1$ e $a_{23}$ são os do método da SKF usado na disciplina.
- 37 Seleção no catálogo e verificações: Shigley 11–8 a 11–10 (seleção e avaliação); Niemann 14.2 e 14.3 (atrito).
- 38 Montagem: ajustes, fixação e vedação: Shigley 11–12 (montagem e caixa) e 7–8 (ajustes).
- 39 Atrito, viscosidade e os regimes de lubrificação: Shigley 12–1 a 12–4 (tipos de lubrificação, viscosidade, Petroff e a lubrificação estável); Niemann 15.1 e 16.2 a 16.3.
- 40 Mancal hidrodinâmico: a película que sustenta: Shigley 12–5 a 12–8 e 12–14 (o mancal axial); Niemann 15.2 (o método com $h_0/c$ e $b/d$) e 15.6.
- 41 Projeto do mancal e o calor: Niemann 15.3 (o roteiro do projeto e o aquecimento), 15.5 e 15.7; Shigley 12–7, 12–9, 12–11 e 12–12.
- 42 Mancais especiais: Shigley 12–1 (hidrostática), 12–13 e 12–15 (buchas porosas e o limite $p\,v$); Niemann 15.6 (o apoio com óleo sob pressão). Os mancais a gás e os magnéticos são do programa e vêm de conhecimento geral, sem conta de projeto.

## Vídeos (5.1, D05)
A playlist "Elementos de Máquinas I", de um curso de graduação gravado aula a aula: https://www.youtube.com/playlist?list=PL6HtcQmpdU1lT5y2YET0EcZZ_6cA77xqn. Conferida em 29/12/2026: está aberta (o oEmbed do YouTube responde) e em português. Pelos títulos, as 20 aulas cobrem a fadiga (4), os eixos (4), as molas (3), os parafusos (4), os mancais de rolamento (2) e os de deslizamento (3). As uniões por chaveta e por interferência não têm aula própria, e as molas estão fora do programa da disciplina.

A outra boa opção é um curso de vídeos curtos, de 2 a 25 minutos, também chamado "Elementos de Máquinas I": https://www.youtube.com/playlist?list=PLd10Go8vsVYj--cKKBCNS9sDlnVK_PWSJ. Ele trata das chavetas, dos eixos ranhurados, da interferência, da fadiga, dos eixos e dos parafusos, mas não tem aulas de mancais. O app só aponta para a primeira; nenhum vídeo é copiado.

## Blocos de prova (D41)
Pelo Raio-X da disciplina (edição 2, de 28/12/2026, sobre 26 provas), a P0 é a revisão de Mecânica dos Sólidos (os tópicos 1 e 2), a P1, a fadiga de um componente e o eixo à fadiga (3 e 4), e a P2, as uniões e os mancais de rolamento (5 a 7). Os mancais de deslizamento e os especiais (o tópico 8) estão no programa, mas quase não caem: ficam na "Parte extra".

## Valores usados
- $1\ \text{HP} = 745{,}7\ \text{W}$.
- Aço: $E = 210\ \text{GPa}$, $G = 80\ \text{GPa}$ e $\alpha = 12 \times 10^{-6}\ /°\text{C}$, os valores usuais das tabelas de propriedades.
- Escoamento e ruptura dos aços ABNT: valores típicos arredondados, dados no enunciado de cada questão.
- Os dados que na prova saem de um gráfico, de uma tabela ou do catálogo ($\alpha_k$, $b_1$, $b_2$, capacidade de carga, $a_{23}$ e outros) são **ilustrativos** e vêm no enunciado. Eles não substituem a leitura do gráfico nem do catálogo.
- Fator de acabamento $b_1$: as curvas da unidade 13 seguem a fórmula $a\,\sigma_{rt}^{\,b}$ da Tabela 6–2 do Shigley.
- Fator de dimensão: $b_2 = 1{,}189\,d^{-0{,}097}$, de 8 a 250 mm, a fórmula usada na disciplina, de uma edição anterior do Shigley.
- Limites de fadiga $S_{Fa}$ dos exemplos: perto de $0{,}5\,\sigma_{rt}$ na flexão, $0{,}33\,\sigma_{rt}$ na força axial e $0{,}28\,\sigma_{rt}$ na torção, dentro das faixas da unidade 10.
- **Gráfico do mancal** (unidade 40): as curvas não são cópia do livro. Foram calculadas para este pacote, pela equação de Reynolds em diferenças finitas, sem pressão negativa, e o `verificacao.py` as compara com os valores publicados por Raimondi e Boyd em 1958. O gráfico do Niemann, usado na disciplina, despreza o atrito na parte sem carga e dá um $\mu$ um pouco menor.
- $\alpha$ de 150 a 430 W/(m²·°C) na área $b\,d$: os valores do Niemann (0,16 a 0,44 em unidades antigas) passados para o SI.
- O limite de 80 °C é uma referência prática para o banho de óleo mineral. O Shigley aceita até 121 °C na película.
