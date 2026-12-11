No escoamento turbulento, o fator de atrito não sai da teoria: vem de experimentos, resumidos no **diagrama de Moody** e na equação de Colebrook. Ele depende de $Re$ e da **rugosidade relativa** $\varepsilon/D$.

## Rugosidade e o diagrama de Moody

A rugosidade $\varepsilon$ é a altura típica das irregularidades da parede: cerca de $0{,}045\ \text{mm}$ no aço comercial, $0{,}26\ \text{mm}$ no ferro fundido, quase zero em tubos de plástico ou vidro (os "lisos").

![Esboço do diagrama de Moody: o fator de atrito f no eixo vertical e o número de Reynolds no eixo horizontal, ambos em escala logarítmica. À esquerda, a reta laminar f igual a 64 sobre Re. À direita, curvas para rugosidades relativas diferentes, que ficam horizontais em Re alto, na região completamente rugosa.](../figuras/moody.svg)

Como ler o diagrama:
- calcule $Re$ e $\varepsilon/D$;
- ache a curva de $\varepsilon/D$ e suba até o $Re$;
- leia $f$ à esquerda.

Em $Re$ muito alto, as curvas ficam horizontais: é o regime **completamente rugoso**, em que $f$ depende só de $\varepsilon/D$.

## As fórmulas

A **equação de Colebrook** é a curva do diagrama, mas é implícita em $f$:

$$\frac{1}{\sqrt f} = -2 \log\left(\frac{\varepsilon/D}{3{,}7} + \frac{2{,}51}{Re \sqrt f}\right)$$

A **fórmula de Haaland** é explícita e fica a cerca de 2% de Colebrook:

$$\frac{1}{\sqrt f} = -1{,}8 \log\left[\left(\frac{\varepsilon/D}{3{,}7}\right)^{1{,}11} + \frac{6{,}9}{Re}\right]$$

**Exemplo.** Água a $2\ \text{m/s}$ num tubo de aço comercial de $5\ \text{cm}$: $Re \approx 99\,600$ e $\varepsilon/D = 0{,}045/50 = 0{,}0009$. Haaland dá $f \approx 0{,}0216$; Colebrook, $0{,}0218$.

## Perdas localizadas

Válvulas, curvas, entradas, saídas e mudanças de seção também dissipam energia. Cada uma entra como

$$h_L = K \frac{V^2}{2g}$$

com o **coeficiente de perda** $K$ de tabela. Alguns valores típicos:
- entrada de canto vivo, vinda de um reservatório: $K = 0{,}5$;
- saída para um reservatório: $K = 1$ (toda a energia cinética se perde);
- curva de $90^\circ$ com flange: $K \approx 0{,}3$;
- válvula globo aberta: $K \approx 10$.

A perda total é a soma da distribuída com as localizadas: $h_L = \left(f L/D + \sum K\right) V^2/2g$. Num tubo curto com muitas peças, as localizadas podem ser maiores que a do atrito.
