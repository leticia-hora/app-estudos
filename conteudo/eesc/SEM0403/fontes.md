# Fontes · SEM0403 Fundamentos da Mecânica dos Fluidos

Texto, exemplos, questões e figuras escritos por nós. Nenhum trecho, figura ou exercício foi copiado de livro, apostila, slide ou prova. Os números de todas as contas estão conferidos no `verificacao.py`.

## Programa da disciplina
- Júpiter Web, USP: SEM0403, Fundamentos da Mecânica dos Fluidos, versão ativada em 15/07/2024 (ementa e conteúdo programático). Consultado em 10/12/2026 e de novo em 13/12/2026, quando entraram nesta lista o Potter e Wiggert e o Brunetti, complementares no programa: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=SEM0403

## Bibliografia de referência (a da disciplina)
- HIBBELER, R. C. *Mecânica dos Fluidos*. Tradução de Daniel Vieira. São Paulo: Pearson Education do Brasil, 2016 (©2017). ISBN 978-85-430-1626-9. (bibliografia principal; é a edição usada na revisão da #93)
- FOX, R. W.; McDONALD, A. T.; PRITCHARD, P. J. *Introdução à Mecânica dos Fluidos*. 6. ed. LTC, 2006.
- MUNSON, B. R.; YOUNG, D. F.; OKIISHI, T. H. *Fundamentos da Mecânica dos Fluidos*. Blucher, 2002.
- ÇENGEL, Y. A.; CIMBALA, J. M. *Mecânica dos Fluidos: Fundamentos e Aplicações*. McGraw-Hill, 2007.
- POTTER, M. C.; WIGGERT, D. C. *Mecânica dos Fluidos*. Tradução da 3. ed. norte-americana. Thomson Pioneira, 2004.
- BRUNETTI, F. *Mecânica dos Fluidos*. Pearson Education do Brasil, 2005.

## O pacote e o Hibbeler (D40, #93)
Desde a #93, a notação, as definições e as convenções seguem o Hibbeler. A ordem dos tópicos segue o programa do Júpiter e as provas, que trazem Bernoulli na P1, antes da cinemática e do volume de controle; no livro, Bernoulli está no cap. 5.

Notação do livro usada no pacote:
- $\rho$ é a massa específica (o livro diz densidade) e $S$, a densidade relativa;
- na superfície plana, $\bar h$ e $\bar y$ do centroide $C$, $\bar I_x$ e o centro de pressão $P$, em $y_P$;
- na equação da energia, $h_{\text{bomba}}$, $h_{\text{turb}}$ e $h_L$;
- no volume de controle móvel, $V_{f/sc}$, a velocidade do fluido em relação à superfície de controle;
- no escoamento externo, $F_A$ e $C_A$ de arrasto, $F_S$ e $C_S$ de sustentação, $A_p$ a área projetada e $C_{Af}$ o coeficiente do arrasto de atrito numa placa;
- o torque é $M$, e seno e tangente são $\operatorname{sen}$ e $\operatorname{tg}$.

Uma diferença ficou: o livro escreve o rendimento como $\varepsilon$, e o pacote, como $\eta$, porque $\varepsilon$ é a rugosidade dos tubos. A unidade 14 e o resumo da P2 avisam.

## Onde cada unidade está no Hibbeler
| Unidade | Seções |
|---|---|
| 01 O que é um fluido | 1.1, 1.2 e 1.7 |
| 26 Viscosidade em folgas finas | 1.7 e 1.8 |
| 02 Massa específica | 1.6 |
| 03 A pressão num fluido em repouso | 2.1 a 2.5 |
| 04 Barômetro e manômetros | 2.6 |
| 05 Força em superfícies planas | 2.7 a 2.10 |
| 06 A equação de Bernoulli | 5.1, 5.2 e 5.4 |
| 07 Jatos, Pitot e Venturi | 5.3 |
| 08 Cilindro no escoamento potencial | 7.8 a 7.10 |
| 09 Lagrange, Euler e as linhas | 3.1 a 3.3 |
| 10 Aceleração, vazão e continuidade | 3.4 e 4.3 |
| 11 Transporte de Reynolds e massa | 4.1, 4.2 e 4.4 |
| 12 Quantidade de movimento | 6.1 e 6.2 |
| 13 Volume de controle em movimento | 6.3, 6.6 e 6.8 |
| 14 A equação da energia | 5.5 |
| 15 Reynolds e a perda de carga | 9.3, 9.5 e 10.1 |
| 16 Moody e perdas localizadas | 10.1 e 10.2 |
| 17 Sistemas de tubulações | 10.3 e 10.4 |
| 18 Continuidade diferencial e função corrente | 7.4 e 7.7 |
| 19 Navier-Stokes | 7.5 e 7.11 |
| 20 Soluções exatas | 9.1 a 9.4 |
| 21 Análise dimensional | 8.1 a 8.3 |
| 22 Modelos e semelhança | 8.2 e 8.5 |
| 23 Camada limite | 11.1 a 11.5 |
| 24 Arrasto | 11.6 a 11.10 |
| 25 Sustentação | 11.11 |

No Fox, McDonald e Pritchard, os tópicos estão nos caps. 2 (propriedades), 3 (estática), 4 (volume de controle), 5 (diferencial), 6 (Bernoulli), 7 (semelhança), 8 (tubos) e 9 (escoamento externo).

## Vídeos (5.1, D05)
A playlist "Mecânica dos Fluidos - Graduação EESC - USP", com as aulas gravadas da disciplina, na ordem do curso: https://www.youtube.com/playlist?list=PLT4VCIB7ApTZ2eITro7pSpCPjoUdmxDG9. Indicada pela Letícia em 18/12/2026 (comentário da #55) e conferida em 19/12/2026: a playlist está aberta e em português. O app só aponta para ela; nenhum vídeo é copiado.

## Blocos de prova (D41)
Os blocos seguem o que cada prova cobra, pelo Raio-X: P1, tópicos 1 a 3; P2, tópicos 4 e 5; P3, tópicos 6 a 9. O resumo e a lista de cada bloco estão em `blocos/`. As questões das listas juntam assuntos como as provas, com números e enunciados nossos.

## Calibração do nível N4
O N4 segue o Raio-X da disciplina (D37), publicado em 11/12/2026 na issue #38, e a edição 2, de 18/12/2026, feita sobre um acervo maior de provas, listas e testes da disciplina: a análise, em palavras nossas. Nenhuma questão de prova, lista ou livro foi reproduzida; os enunciados, os números e as resoluções são nossos.

## Valores usados
- $g = 9{,}81\ \text{m/s}^2$; água com $\rho = 1000\ \text{kg/m}^3$ nas contas e $998\ \text{kg/m}^3$ e $\mu = 1{,}002 \times 10^{-3}\ \text{Pa}\cdot\text{s}$ a 20 °C; mercúrio com $S = 13{,}6$; ar com $R = 287\ \text{J/(kg}\cdot\text{K)}$; atmosfera padrão com $101{,}325\ \text{kPa}$ e 15 °C. São os valores de tabela usuais, presentes em toda a bibliografia acima.
- Água a 20 °C com $\nu = 1{,}004 \times 10^{-6}\ \text{m}^2/\text{s}$; atmosfera padrão ao nível do mar com $\rho = 1{,}225\ \text{kg/m}^3$.
- Ar a cerca de 20 °C com $\rho = 1{,}2\ \text{kg/m}^3$ e $\nu = 1{,}5 \times 10^{-5}\ \text{m}^2/\text{s}$; a 10 °C, $\rho = 1{,}247\ \text{kg/m}^3$ e $\nu = 1{,}42 \times 10^{-5}\ \text{m}^2/\text{s}$; a 30 °C, $\rho = 1{,}164\ \text{kg/m}^3$ e $\nu = 1{,}60 \times 10^{-5}\ \text{m}^2/\text{s}$; som a cerca de $337\ \text{m/s}$ a 10 °C.
- Rugosidade: aço comercial $0{,}045\ \text{mm}$, ferro fundido $0{,}26\ \text{mm}$. Coeficientes de perda típicos: entrada de canto vivo $0{,}5$, saída $1$, curva de $90^\circ$ com flange $0{,}3$, válvula globo aberta $10$.
- Fator de atrito: $64/Re$ no laminar; Colebrook e Haaland no turbulento. A fórmula de Haaland fica a cerca de 2% de Colebrook, como o `verificacao.py` confere.
- Coeficientes de arrasto típicos, em $Re$ de $10^4$ a $10^5$: esfera $0{,}47$, cilindro $1{,}2$, carro $0{,}3$. Camada limite laminar de Blasius com $\delta \approx 5x/\sqrt{Re_x}$ e transição em $Re_x \approx 5 \times 10^5$.
- Gasolina com cerca de $32\ \text{MJ/L}$.
- Água com $\nu = 1{,}00 \times 10^{-6}\ \text{m}^2/\text{s}$ nas questões dos blocos, e, na q98, $1{,}31 \times 10^{-6}$ a 10 °C e $0{,}554 \times 10^{-6}\ \text{m}^2/\text{s}$ a 50 °C, dados no enunciado.
- Placa plana: $C_{Af} = 1{,}328/\sqrt{Re_L}$ no laminar e $0{,}074/Re_L^{1/5}$ com a camada limite turbulenta desde a borda, até $Re_L = 10^7$, como no Hibbeler (seções 11.2 e 11.4).
