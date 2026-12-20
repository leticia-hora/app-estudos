# Fontes · SEM0172 Vibrações Mecânicas

Texto, exemplos, questões e figuras escritos por nós. Nenhum trecho, figura ou exercício foi copiado de livro, apostila, slide ou prova. Os números de todas as contas estão conferidos no `verificacao.py`.

## Programa da disciplina
- Júpiter Web, USP: SEM0172, Vibrações Mecânicas, versão ativada em 15/07/2024 (ementa, objetivos e conteúdo programático). Consultado em 19/12/2026: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=SEM0172

## Bibliografia de referência (a da disciplina)
- RAO, S. S. *Mechanical Vibrations*. 5. ed. Upper Saddle River: Prentice Hall (Pearson), 2011. ISBN 978-0-13-212819-3. É a edição usada no pacote (D40). O programa cita a tradução da 4. ed. (*Vibrações Mecânicas*, Pearson Prentice Hall, 2008); a ordem dos capítulos e das seções usadas é a mesma.
- CRAIG Jr., R. R.; KURDILA, A. J. *Fundamentals of Structural Dynamics*. 2. ed. Wiley, 2006.
- Complementares do programa: CRAIG Jr., R. R. *Structural Dynamics: An Introduction to Computer Methods*. Wiley, 1981; INMAN, D. J. *Engineering Vibration*. 3. ed. Pearson Prentice Hall, 2008; THOMSON, W. T.; DAHLEH, M. D. *Theory of Vibration with Applications*. 4. ed. Stanley Thornes, 1998.

## O pacote e o Rao (D40)
A notação, as definições e a ordem seguem o Rao:
- $x$ é o deslocamento, $k$ a rigidez, $c$ o coeficiente de amortecimento, $\omega_n$ a frequência natural e $\omega_d$ a amortecida;
- $\zeta = c/c_c$ é o fator de amortecimento, com $c_c = 2m\omega_n$; $\delta$ é o decremento logarítmico;
- na vibração forçada, $\omega$ é a frequência da força, $r = \omega/\omega_n$ a razão de frequências, $\delta_{\text{est}} = F_0/k$ a deflexão estática e $X/\delta_{\text{est}}$ o fator de amplificação;
- no desbalanceamento, $M$ é a massa total, $m$ a massa desbalanceada e $e$ a excentricidade;
- $T_d$ e $T_f$ são as transmissibilidades de deslocamento e de força; $Z$ é o movimento relativo à base.
- em N graus de liberdade, $[m]$, $[c]$ e $[k]$ são as matrizes de massa, de amortecimento e de rigidez, $\{X\}^{(i)}$ é o modo $i$, com a frequência $\omega_i$, e $\lambda$ é o autovalor do sistema amortecido.
- nos sistemas contínuos, $u(x, t)$ é o deslocamento axial da barra e $w(x, t)$, a deflexão da viga; $c = \sqrt{E/\rho}$ é a velocidade da onda, $U_n(x)$ o modo $n$, e $\beta_n$ vem das condições de contorno da viga.

Algumas provas da disciplina escrevem $\Omega$ para a frequência da força (a unidade 12 avisa) e $d$ para o coeficiente de amortecimento.

## Capítulo e seção de cada unidade (Rao, 5. ed.)
- 01 O que é uma vibração e como modelar: 1.4 a 1.6.
- 02 Molas: 1.7 (linearização, elementos elásticos, associação, a gravidade como mola) e o Apêndice B (deflexão de vigas).
- 03 Massa equivalente, inércia e amortecedor: 1.8 e 1.9 (o amortecedor de placas paralelas).
- 04 Movimento harmônico: 1.10.
- 05 Massa e mola: 2.2.
- 06 Sistemas que giram e pêndulos: 2.2 e 2.3.
- 07 Método de energia e de Rayleigh: 2.2.2 e 2.5 (a massa da mola).
- 08 Amortecimento viscoso: 2.6.
- 09 Decremento logarítmico: 2.6.
- 10 Impacto e condições iniciais: 2.6 (o recuo com amortecimento crítico).
- 11 Estabilidade: 2.11.
- 12 Ressonância: 3.3.
- 13 Fator de amplificação: 3.4 (o fator de qualidade).
- 14 Desbalanceamento rotativo: 3.7.
- 15 Movimento da base e instrumentos: 3.6 e 10.3.
- 16 Transmissibilidade e isolamento: 3.6, 3.7 e 9.10.
- 17 Impulso, degrau e força periódica: 4.2, 4.4 e 4.5.
- 18 Equações do movimento e acoplamento: 5.2, 5.5 e 6.3 (o carro com translação e arfagem e o acoplamento elástico e inercial).
- 19 Equações de Lagrange: 6.5 a 6.7.
- 20 Frequências naturais e modos de vibrar: 5.3, 6.9 e 6.10.1.
- 21 Modo de corpo rígido e sistemas soltos: 5.7 e 6.12.
- 22 Resposta livre e ortogonalidade dos modos: 5.3, 6.10.2, 6.11 e 6.13.
- 23 Amortecimento e autovalores complexos: 6.15 (o amortecimento proporcional e as observações sobre o caso geral) e 5.10.
- 24 O que os modos dizem: 6.10 e 6.14 (a força modal), com os exemplos escritos para o pacote.
- 25 Coordenadas principais e análise modal: 5.5 e 6.14.
- 26 Resposta harmônica, a matriz de impedância: 5.6.
- 27 Receptância e antirressonância: 5.6 e 6.14, e 9.11 (a antirressonância como ideia do absorvedor).
- 28 Resposta modal com amortecimento e impulso: 6.14 e 6.15.
- 29 Absorvedor dinâmico: 9.11.1.
- 30 Absorvedor na viga, pêndulo e absorvedor amortecido: 9.11.2, e 2.5 (a massa equivalente pela energia, que dá os fatores das vigas).
- 31 Barra em vibração longitudinal: 8.3 (as condições de contorno e as frequências da barra engastada e livre, livre e livre e engastada nas duas pontas).
- 32 Resposta livre da barra: 8.3 (a resposta pela soma dos modos e a barra esticada e solta).
- 33 Vigas em flexão, Rayleigh e discretização: 8.5 (a viga biapoiada e a viga em balanço), 8.7 (o método de Rayleigh) e 6.2 (o contínuo como N graus de liberdade).

## Vídeos (5.1, D05)
A playlist "Vibrações Mecânicas", de um curso de graduação dado por um professor de engenharia, aula a aula: https://www.youtube.com/playlist?list=PLLn67v0IZ_Tru8K0hnIrTbBADszEG8_Kn. Conferida em 20/12/2026: está aberta (o oEmbed do YouTube responde) e em português, e as aulas cobrem a P1 (a vibração livre e a forçada de 1 grau de liberdade, a excitação de base e o desbalanceamento rotativo), a P2 (2 graus de liberdade, os autovalores e a análise modal, também com amortecimento) e a P3 (a análise modal da vibração forçada, o isolamento e os absorvedores de vibração, com e sem amortecimento). Não cobre os sistemas contínuos da Parte extra. Foi escolhida entre as playlists abertas em português da busca do YouTube: das outras com um curso inteiro, uma cobre os sistemas contínuos mas não o absorvedor dinâmico, e as demais não têm nem um nem outro; uma série completa que apareceu na busca é exclusiva para membros pagantes de um canal. O app só aponta para ela; nenhum vídeo é copiado.

## Blocos de prova (D41)
Pelo Raio-X da disciplina (edição 2, de 19/12/2026, sobre 21 provas das duas linhas de professor), a P1 é de 1 grau de liberdade (os tópicos 1 a 4), a P2, de N graus de liberdade em vibração livre (o tópico 5), e a P3, de vibração forçada de N graus de liberdade e do absorvedor dinâmico (os tópicos 6 e 7). Os sistemas contínuos (o tópico 8) ficam no bloco "Parte extra", porque só uma das linhas os cobra.

## Valores usados
- $g = 9{,}81\ \text{m/s}^2$.
- Aço: $E = 200$ a $210\ \text{GPa}$ e $G = 80\ \text{GPa}$, os valores usuais das tabelas de propriedades.
