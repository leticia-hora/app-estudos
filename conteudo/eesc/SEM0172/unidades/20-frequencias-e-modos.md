## O problema de autovalor

Sem força e sem amortecimento, $[m]\{\ddot x\} + [k]\{x\} = \{0\}$. Procure um movimento em que todas as coordenadas vibram na mesma frequência, juntas: $\{x\} = \{X\}\cos(\omega t + \phi)$. Substituindo:

$$\left([k] - \omega^2[m]\right)\{X\} = \{0\}$$

Para haver solução com $\{X\}$ diferente de zero, o determinante tem de zerar:

$$\det\left([k] - \omega^2[m]\right) = 0$$

É a **equação de frequências**: um polinômio de grau N em $\omega^2$, com N raízes. Elas dão as **frequências naturais**, $\omega_1 < \omega_2 < \dots < \omega_N$. Para cada uma, o sistema $([k] - \omega_i^2[m])\{X\} = \{0\}$ dá o **modo de vibrar** $\{X\}^{(i)}$: a forma do movimento, a menos de um fator. É costume fixar a primeira componente em 1.

## Exemplo com duas massas

Para o sistema da unidade 18, com $[m] = \operatorname{diag}(2, 1)$ kg e $[k]$ com 500, −200 e 200 N/m:

$$\det\begin{bmatrix} 500 - 2\omega^2 & -200 \\ -200 & 200 - \omega^2 \end{bmatrix} = 0$$

o que dá $\omega^4 - 450\,\omega^2 + 30\,000 = 0$. As raízes são $\omega^2 = 81{,}39$ e $368{,}6$, e as frequências, $\omega_1 = 9{,}02\ \text{rad/s}$ e $\omega_2 = 19{,}20\ \text{rad/s}$. Pela primeira linha, $X_2/X_1 = (500 - 2\omega^2)/200$:
- modo 1: $\{X\}^{(1)} = \{1;\ 1{,}686\}$, as duas massas no mesmo sentido;
- modo 2: $\{X\}^{(2)} = \{1;\ -1{,}186\}$, as massas em sentidos opostos.

![Os dois modos de vibrar do sistema de duas massas. No modo 1, as duas massas se deslocam para o mesmo lado, a massa 2 mais que a massa 1. No modo 2, elas se deslocam para lados opostos, e um ponto da mola entre elas fica parado: é o nó.](../figuras/modos-2gdl.svg)

## Nós e o desenho dos modos

No modo 2, as massas andam em sentidos opostos, e algum ponto entre elas fica parado: é um **nó**. Quanto mais alto o modo, mais nós. Desenhar o modo é marcar o deslocamento de cada coordenada, na escala do vetor, e ligar os pontos. Num modo, todas as coordenadas passam pelo zero juntas e chegam ao máximo juntas.

## O que cada modo diz

Se o sistema começar exatamente na forma de um modo, ele vibra só nesse modo, com a frequência dele. Qualquer outro movimento livre é uma soma dos modos (unidade 22).
