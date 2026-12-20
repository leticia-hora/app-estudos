Montar as equações pela segunda lei de Newton exige as forças de vínculo e as acelerações de cada corpo. As **equações de Lagrange** partem só das energias e são o caminho mais seguro quando há barras, pêndulos e corpos que giram.

## As equações

Escolha N coordenadas generalizadas $q_1, \dots, q_N$, independentes. Escreva a energia cinética $T$ e a potencial $V$ em função delas e das velocidades $\dot q_i$. Para cada coordenada:

$$\frac{d}{dt}\left(\frac{\partial T}{\partial \dot q_i}\right) - \frac{\partial T}{\partial q_i} + \frac{\partial V}{\partial q_i} = Q_i$$

$Q_i$ é a **força generalizada** das forças que não vêm de energia potencial: forças externas e amortecedores. Ela sai do trabalho virtual: é o trabalho dessas forças num deslocamento pequeno $\delta q_i$, dividido por $\delta q_i$.

## Pequenas oscilações: as matrizes saem das energias

Para pequenos movimentos em torno do equilíbrio, a energia cinética e a potencial ficam quadráticas:

$$T = \frac12\{\dot q\}^T[m]\{\dot q\}$$

$$V = \frac12\{q\}^T[k]\{q\}$$

e as matrizes são as derivadas segundas, no equilíbrio: $m_{ij} = \dfrac{\partial^2 T}{\partial\dot q_i\,\partial\dot q_j}$ e $k_{ij} = \dfrac{\partial^2 V}{\partial q_i\,\partial q_j}$. Assim, nem é preciso aplicar as equações de Lagrange termo a termo: basta escrever $T$ e $V$, linearizar e ler as matrizes.

## Carrinho com pêndulo

![Um carrinho de massa M preso a uma parede por uma mola k anda na horizontal, com deslocamento x. Do carrinho pende um pêndulo simples de comprimento l e massa m, com o ângulo theta.](../figuras/carrinho-pendulo.svg)

Um carrinho de massa $M$, preso por uma mola $k$, leva um pêndulo de massa $m$ e comprimento $l$. A massa do pêndulo está em $(x + l\operatorname{sen}\theta,\ -l\cos\theta)$, e

$$\begin{aligned} T &= \frac12(M + m)\dot x^2 + m l\cos\theta\,\dot x\dot\theta \\ &\quad + \frac12 m l^2\dot\theta^2 \end{aligned}$$

$$V = \frac12 kx^2 + mgl(1 - \cos\theta)$$

Linearizando, com $\cos\theta \approx 1$ e $1 - \cos\theta \approx \theta^2/2$:

$$[m] = \begin{bmatrix} M + m & ml \\ ml & ml^2 \end{bmatrix}$$

$$[k] = \begin{bmatrix} k & 0 \\ 0 & mgl \end{bmatrix}$$

O acoplamento está na matriz de massa: o carrinho que acelera faz o pêndulo balançar, e vice-versa. A gravidade entra como a rigidez do pêndulo, $mgl$.

## Grandes deslocamentos

Sem linearizar, as equações de Lagrange dão as equações não lineares, com $\operatorname{sen}\theta$, $\cos\theta$ e $\dot\theta^2$. Algumas provas pedem essas equações completas: escreva $T$ e $V$ exatos e derive, sem aproximar.
