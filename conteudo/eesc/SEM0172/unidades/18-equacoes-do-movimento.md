Um sistema com N graus de liberdade precisa de N coordenadas, e a segunda lei de Newton dá uma equação para cada uma. As equações ficam **acopladas**: o movimento de uma massa aparece na equação da outra.

## Duas massas e três molas

![Duas massas, m1 e m2, num piso sem atrito. Uma mola k1 liga a parede à massa 1, uma mola k2 liga as duas massas, e uma mola k3 liga a massa 2 à outra parede. Os deslocamentos x1 e x2 são medidos a partir do equilíbrio.](../figuras/dois-gdl.svg)

Desloque as massas de $x_1$ e $x_2$. A mola do meio deforma $x_2 - x_1$, e cada massa sente as molas que a tocam:

$$m_1\ddot x_1 + (k_1 + k_2)x_1 - k_2 x_2 = F_1$$

$$m_2\ddot x_2 - k_2 x_1 + (k_2 + k_3)x_2 = F_2$$

Em forma de matriz, $[m]\{\ddot x\} + [k]\{x\} = \{F\}$, com

$$[m] = \begin{bmatrix} m_1 & 0 \\ 0 & m_2 \end{bmatrix}$$

$$[k] = \begin{bmatrix} k_1 + k_2 & -k_2 \\ -k_2 & k_2 + k_3 \end{bmatrix}$$

As duas matrizes são simétricas. Um jeito rápido de montar $[k]$: na diagonal, a soma das molas presas àquela massa; fora dela, menos a mola que liga as duas. Com amortecedores, a equação ganha $[c]\{\dot x\}$, e $[c]$ se monta do mesmo jeito que $[k]$.

## O acoplamento depende das coordenadas

![Carro visto de lado, modelado como uma barra rígida de massa m e momento de inércia J em torno do centro de massa G, apoiada numa mola k1 a uma distância l1 à frente de G e numa mola k2 a uma distância l2 atrás. As coordenadas são o deslocamento vertical x de G e o ângulo theta.](../figuras/carro-arfagem.svg)

Num carro visto de lado, com o deslocamento $x$ do centro de massa e o ângulo de arfagem $\theta$:

$$\begin{aligned} m\ddot x &+ (k_1 + k_2)x \\ &+ (k_2 l_2 - k_1 l_1)\theta = 0 \end{aligned}$$

$$\begin{aligned} J\ddot\theta &+ (k_2 l_2 - k_1 l_1)x \\ &+ (k_1 l_1^2 + k_2 l_2^2)\theta = 0 \end{aligned}$$

O termo $k_2 l_2 - k_1 l_1$ aparece nas duas: é um **acoplamento elástico** (ou estático), pela matriz de rigidez. Se $k_1 l_1 = k_2 l_2$, ele some, e o carro tem dois movimentos independentes: subir e descer, e arfar. Medindo $x$ e as distâncias a partir do ponto P em que $k_1 l_1' = k_2 l_2'$, o acoplamento elástico some e aparece um termo fora da diagonal na matriz de massa: é o **acoplamento inercial** (ou dinâmico). Num ponto qualquer, aparecem os dois. O acoplamento não é do sistema, é das coordenadas escolhidas. As coordenadas que deixam as equações desacopladas são as **coordenadas principais** (unidade 25).

Nas provas, as equações do movimento costumam vir prontas: o trabalho é ler $[m]$ e $[k]$ e seguir para as frequências.

**Exemplo.** Com $m_1 = 2\ \text{kg}$, $m_2 = 1\ \text{kg}$, $k_1 = 300\ \text{N/m}$, $k_2 = 200\ \text{N/m}$ e a massa 2 sem mola do outro lado ($k_3 = 0$):

$$[m] = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}\ \text{kg}$$

$$[k] = \begin{bmatrix} 500 & -200 \\ -200 & 200 \end{bmatrix}\ \text{N/m}$$

Esse sistema volta nas próximas unidades.
