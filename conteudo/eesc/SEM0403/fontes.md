# Fontes · SEM0403 Fundamentos da Mecânica dos Fluidos

Texto, exemplos, questões e figuras escritos por nós. Nenhum trecho, figura ou exercício foi copiado de livro, apostila, slide ou prova. Os números de todas as contas estão conferidos no `verificacao.py`.

## Programa da disciplina
- Júpiter Web, USP: SEM0403, Fundamentos da Mecânica dos Fluidos, versão ativada em 15/07/2024 (ementa e conteúdo programático). Consultado em 10/12/2026 e de novo em 13/12/2026, quando entraram nesta lista o Potter e Wiggert e o Brunetti, complementares no programa: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=SEM0403

## Bibliografia de referência (a da disciplina)
- HIBBELER, R. C. *Mecânica dos Fluidos*. Pearson, 2017. (bibliografia principal)
- FOX, R. W.; McDONALD, A. T.; PRITCHARD, P. J. *Introdução à Mecânica dos Fluidos*. 6. ed. LTC, 2006.
- MUNSON, B. R.; YOUNG, D. F.; OKIISHI, T. H. *Fundamentos da Mecânica dos Fluidos*. Blucher, 2002.
- ÇENGEL, Y. A.; CIMBALA, J. M. *Mecânica dos Fluidos: Fundamentos e Aplicações*. McGraw-Hill, 2007.
- POTTER, M. C.; WIGGERT, D. C. *Mecânica dos Fluidos*. Tradução da 3. ed. norte-americana. Thomson Pioneira, 2004.
- BRUNETTI, F. *Mecânica dos Fluidos*. Pearson Education do Brasil, 2005.

## Onde cada tópico está na bibliografia
| Tópico do pacote | Hibbeler | Fox, McDonald e Pritchard |
|---|---|---|
| 1 Fluidos e suas propriedades | cap. 1 | cap. 2 |
| 2 Estática dos fluidos | cap. 2 | cap. 3 |
| 3 Bernoulli | cap. 5 | cap. 6 |
| 4 Cinemática | cap. 3 | caps. 2, 4 e 5 |
| 5 Análise integral | caps. 4, 5 e 6 | cap. 4 |
| 6 Tubulações | caps. 9 e 10 | cap. 8 |
| 7 Navier-Stokes | cap. 7 | cap. 5 |
| 8 Semelhança | cap. 8 | cap. 7 |
| 9 Escoamento externo e camada limite | cap. 11 | cap. 9 |

## Calibração do nível N4
O N4 dos tópicos 2 a 9 segue o Raio-X da disciplina (D37), publicado em 11/12/2026 na issue #38: a análise das provas e listas, em palavras nossas. Nenhuma questão de prova, lista ou livro foi reproduzida; os enunciados, os números e as resoluções são nossos.

## Valores usados
- $g = 9{,}81\ \text{m/s}^2$; água com $\rho = 1000\ \text{kg/m}^3$ nas contas e $998\ \text{kg/m}^3$ e $\mu = 1{,}002 \times 10^{-3}\ \text{Pa}\cdot\text{s}$ a 20 °C; mercúrio com $SG = 13{,}6$; ar com $R = 287\ \text{J/(kg}\cdot\text{K)}$; atmosfera padrão com $101{,}325\ \text{kPa}$ e 15 °C. São os valores de tabela usuais, presentes em toda a bibliografia acima.
- Água a 20 °C com $\nu = 1{,}004 \times 10^{-6}\ \text{m}^2/\text{s}$; atmosfera padrão ao nível do mar com $\rho = 1{,}225\ \text{kg/m}^3$.
- Ar a cerca de 20 °C com $\rho = 1{,}2\ \text{kg/m}^3$ e $\nu = 1{,}5 \times 10^{-5}\ \text{m}^2/\text{s}$; a 10 °C, $\rho = 1{,}247\ \text{kg/m}^3$ e $\nu = 1{,}42 \times 10^{-5}\ \text{m}^2/\text{s}$; a 30 °C, $\rho = 1{,}164\ \text{kg/m}^3$ e $\nu = 1{,}60 \times 10^{-5}\ \text{m}^2/\text{s}$; som a cerca de $337\ \text{m/s}$ a 10 °C.
- Rugosidade: aço comercial $0{,}045\ \text{mm}$, ferro fundido $0{,}26\ \text{mm}$. Coeficientes de perda típicos: entrada de canto vivo $0{,}5$, saída $1$, curva de $90^\circ$ com flange $0{,}3$, válvula globo aberta $10$.
- Fator de atrito: $64/Re$ no laminar; Colebrook e Haaland no turbulento. A fórmula de Haaland fica a cerca de 2% de Colebrook, como o `verificacao.py` confere.
- Coeficientes de arrasto típicos, em $Re$ de $10^4$ a $10^5$: esfera $0{,}47$, cilindro $1{,}2$, carro $0{,}3$. Camada limite laminar de Blasius com $\delta \approx 5x/\sqrt{Re_x}$ e transição em $Re_x \approx 5 \times 10^5$.
- Gasolina com cerca de $32\ \text{MJ/L}$.
