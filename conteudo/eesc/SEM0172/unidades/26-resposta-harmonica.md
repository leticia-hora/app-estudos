## A matriz de impedância

Sob forças harmônicas de mesma frequência, $\{F(t)\} = \{F_0\}\cos\omega t$, a resposta permanente sem amortecimento tem essa frequência: $\{x(t)\} = \{X\}\cos\omega t$. Nas equações do movimento:

$$\left([k] - \omega^2[m]\right)\{X\} = \{F_0\}$$

A matriz $[Z(\omega)] = [k] - \omega^2[m]$ é a **matriz de impedância**. Com amortecimento, ela ganha $i\omega[c]$, e as amplitudes ficam complexas. Em 2 graus de liberdade, a inversa sai direto:

$$X_1 = \frac{Z_{22}F_{10} - Z_{12}F_{20}}{\det[Z]}$$

$$X_2 = \frac{-Z_{12}F_{10} + Z_{11}F_{20}}{\det[Z]}$$

Nas frequências naturais, $\det[Z] = 0$ (é a equação de frequências), e as amplitudes vão ao infinito: são as **ressonâncias**, uma por modo.

## Exemplo: duas massas iguais

![Duas massas iguais m num piso sem atrito, entre duas paredes, ligadas por três molas iguais k; uma força harmônica F0 cos omega t age na massa 1.](../figuras/dois-gdl-forca.svg)

Duas massas de 1 kg, três molas de 100 N/m e uma força de 2 N na massa 1 (figura). Com $Z_{11} = Z_{22} = 200 - \omega^2$ e $Z_{12} = -100$:

$$X_1 = \frac{(200 - \omega^2)F_{10}}{(100 - \omega^2)(300 - \omega^2)}$$

$$X_2 = \frac{100\,F_{10}}{(100 - \omega^2)(300 - \omega^2)}$$

As ressonâncias estão em $\omega = 10$ e $17{,}32$ rad/s. Com $\omega = 12$ rad/s ($\omega^2 = 144$): $X_1 = 112/(-6864) = -16{,}3$ mm e $X_2 = 200/(-6864) = -29{,}1$ mm.

## Uma massa que não vibra

Em $\omega = \sqrt{200} = 14{,}14$ rad/s, o numerador de $X_1$ zera: a massa em que a força age fica parada! A massa 2 vibra com $X_2 = 200/(-100 \times 100) = -0{,}02$ m, e a mola do meio puxa a massa 1 com $k(X_2 - X_1) = 100 \times (-0{,}02) = -2$ N, o que cancela a força. É a **antirressonância** (unidade 27), e é a ideia do absorvedor dinâmico (unidade 29).

## Simetria: quando uma coordenada não vibra

Num sistema simétrico, os modos são simétricos ou antissimétricos (unidade 24). Uma força que respeita a simetria tem força modal zero nos modos antissimétricos, e eles não respondem. Num carro com $k_1 l_1 = k_2 l_2$ (unidade 18), uma força vertical em $G$ só faz o carro subir e descer: a arfagem fica parada, em qualquer frequência.

## Fase

Sem amortecimento, cada amplitude é positiva (em fase com a força) ou negativa (em oposição). O sinal troca ao passar por uma ressonância ou por uma antirressonância. Acima das duas ressonâncias, no exemplo, $X_1$ fica em oposição e $X_2$ volta a ficar em fase.
