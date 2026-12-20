## Com amortecimento, os autovalores ficam complexos

Com amortecedores, a equação ganha a matriz $[c]$:

$$[m]\{\ddot x\} + [c]\{\dot x\} + [k]\{x\} = \{0\}$$

Procure uma solução $\{x\} = \{X\}e^{\lambda t}$. Ela dá $\left(\lambda^2[m] + \lambda[c] + [k]\right)\{X\} = \{0\}$, e

$$\det\left(\lambda^2[m] + \lambda[c] + [k]\right) = 0$$

é um polinômio de grau $2N$ em $\lambda$. Com pouco amortecimento, as raízes vêm em pares conjugados, um par por modo, como no 1 grau de liberdade:

$$\lambda = -\zeta\omega_n \pm i\,\omega_d$$

com $\omega_d = \omega_n\sqrt{1 - \zeta^2}$.

## Do autovalor à frequência e ao amortecimento

![O plano complexo, com a parte real na horizontal e a imaginária na vertical. Dois pares de autovalores conjugados estão à esquerda do eixo vertical. A distância de cada um à origem é a frequência natural do modo; a distância ao eixo vertical é zeta vezes omega n, que dá a rapidez com que o modo some.](../figuras/plano-complexo.svg)

Escreva o autovalor como $\lambda = \sigma \pm i\,\omega_d$, com $\sigma < 0$. Então:
- a frequência natural é a distância à origem: $\omega_n = |\lambda| = \sqrt{\sigma^2 + \omega_d^2}$;
- o fator de amortecimento é $\zeta = -\sigma/|\lambda|$;
- a parte real dá a envoltória $e^{\sigma t}$: o modo cai a 1% em $t = \ln 100/|\sigma|$.

**Exemplo.** Um sistema tem os autovalores $-1{,}2 \pm 11{,}94i$ e $-2{,}0 \pm 39{,}95i$ (em 1/s). O modo 1 tem $\omega_n = \sqrt{1{,}2^2 + 11{,}94^2} = 12{,}0\ \text{rad/s}$ e $\zeta = 1{,}2/12{,}0 = 0{,}10$; o modo 2, $\omega_n = 40{,}0\ \text{rad/s}$ e $\zeta = 2{,}0/40{,}0 = 0{,}05$.

## Qual modo dura mais?

O que manda é $|\sigma| = \zeta\omega_n$, e não $\zeta$ sozinho. No exemplo, o modo 2 tem metade do amortecimento do modo 1, mas some antes: cai a 1% em $\ln 100/2{,}0 = 2{,}30\ \text{s}$, contra $\ln 100/1{,}2 = 3{,}84\ \text{s}$ do modo 1. Depois de uma perturbação, o que sobra é a oscilação do modo 1. O modo que dura mais é o do autovalor mais perto do eixo imaginário.

## Amortecimento proporcional

Quando $[c] = \alpha[m] + \beta[k]$, o amortecimento é **proporcional**: os modos são os mesmos do sistema sem amortecimento, e cada modo se comporta como um sistema de 1 grau de liberdade, com

$$\zeta_i = \frac12\left(\frac{\alpha}{\omega_i} + \beta\,\omega_i\right)$$

Com $[c] = \beta[k]$, os modos altos são mais amortecidos. No sistema da unidade 20, com $\beta = 0{,}002\ \text{s}$: $\zeta_1 = 0{,}002 \times 9{,}02/2 = 0{,}0090$ e $\zeta_2 = 0{,}002 \times 19{,}20/2 = 0{,}0192$.

Sem essa forma, o amortecimento acopla os modos: os modos também ficam complexos (as coordenadas não passam pelo zero juntas), e os autovalores se acham com o computador, depois de reescrever as N equações de 2ª ordem como 2N de 1ª ordem.
