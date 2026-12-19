Na P2, os modos serviram para a vibração livre. Na vibração forçada, eles fazem mais: trocam N equações acopladas por N equações de 1 grau de liberdade, que se resolvem com as ferramentas da P1.

## A matriz modal

Junte os modos normalizados pela massa, com $\{X\}^{(i)T}[m]\{X\}^{(i)} = 1$ (unidade 22), como colunas de uma matriz: é a **matriz modal** $[X]$. Pela ortogonalidade,

$$[X]^T[m][X] = [I]$$

$$[X]^T[k][X] = \operatorname{diag}(\omega_1^2, \dots, \omega_N^2)$$

## A troca de coordenadas

Escreva o movimento como a soma dos modos, $\{x\} = [X]\{q\}$. As novas coordenadas $q_i$ são as **coordenadas principais** (ou modais). Substituindo em $[m]\{\ddot x\} + [k]\{x\} = \{F\}$ e multiplicando por $[X]^T$, cada linha fica sozinha:

$$\ddot q_i + \omega_i^2 q_i = Q_i$$

com a força modal $Q_i = \{X\}^{(i)T}\{F\}$ (unidade 24).

![À esquerda, duas massas ligadas por molas, com as coordenadas físicas x1 e x2 acopladas. À direita, depois da troca de coordenadas, dois sistemas de uma massa e uma mola, separados: a coordenada principal q1, com a frequência omega 1 e a força modal Q1, e a coordenada principal q2, com omega 2 e Q2.](../figuras/desacoplamento.svg)

Cada coordenada principal é um sistema de 1 grau de liberdade, de massa 1 e rigidez $\omega_i^2$, empurrado pela força modal. O acoplamento sumiu: o fator de amplificação, o impulso e a convolução da P1 valem para cada $q_i$, e a resposta física volta pela soma $\{x\} = [X]\{q\}$.

As condições iniciais também passam para as coordenadas principais: $\{q(0)\} = [X]^T[m]\{x(0)\}$ e $\{\dot q(0)\} = [X]^T[m]\{\dot x(0)\}$.

## Exemplo: força harmônica

No sistema das unidades 18 e 20, os modos normalizados são $\{0{,}454;\ 0{,}766\}$ e $\{0{,}542;\ -0{,}643\}$. Uma força de 1 N, com $\omega = 12$ rad/s, age na massa 2. As forças modais são $Q_1 = 0{,}766$ N e $Q_2 = -0{,}643$ N, e cada coordenada responde como um sistema de 1 grau de liberdade sem amortecimento:

$$q_1 = \frac{0{,}766}{81{,}39 - 144} = -0{,}01224\ \text{m}$$

$$q_2 = \frac{-0{,}643}{368{,}6 - 144} = -0{,}00286\ \text{m}$$

De volta às coordenadas físicas:
- $x_1 = 0{,}454\,q_1 + 0{,}542\,q_2 = -7{,}11\ \text{mm}$;
- $x_2 = 0{,}766\,q_1 - 0{,}643\,q_2 = -7{,}54\ \text{mm}$.

O sinal negativo diz que as massas se movem contra a força: com $\omega$ acima de $\omega_1$, o modo 1, que domina, responde em oposição de fase (unidade 12).

## Por que vale a pena
- Com N grande, resolver N equações de 1 grau de liberdade é mais simples que inverter uma matriz para cada frequência.
- Perto de uma ressonância, um modo domina, e dá para ficar só com ele (unidade 28).
- Os modos medidos num ensaio já bastam para prever a resposta, sem montar as matrizes.
