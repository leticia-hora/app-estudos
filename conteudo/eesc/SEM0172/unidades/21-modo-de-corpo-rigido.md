## Um sistema solto

![Dois vagões de massas m1 e m2, sobre trilhos, ligados por uma mola de engate k. Nenhum dos dois está preso ao chão. Abaixo, os dois modos: no modo 1, os dois vagões andam juntos, a mola não deforma e a frequência é zero; no modo 2, eles vibram em sentidos opostos.](../figuras/vagoes.svg)

Dois vagões ligados por uma mola de engate, sem nada que os prenda ao chão:

$$m_1\ddot x_1 + k(x_1 - x_2) = 0$$

$$m_2\ddot x_2 + k(x_2 - x_1) = 0$$

A equação de frequências dá

$$\omega^2\left[m_1 m_2\,\omega^2 - k(m_1 + m_2)\right] = 0$$

e uma das raízes é $\omega_1 = 0$. Não é erro de conta: os dois vagões podem andar juntos, com $x_1 = x_2$, sem deformar a mola. Nenhuma força os traz de volta, então não há oscilação. Esse é o **modo de corpo rígido**, $\{X\}^{(1)} = \{1;\ 1\}$.

A outra raiz é a vibração de verdade:

$$\omega_2 = \sqrt{\frac{k(m_1 + m_2)}{m_1 m_2}}$$

$$\{X\}^{(2)} = \left\{1;\ -\frac{m_1}{m_2}\right\}$$

No modo 2, os vagões vão um contra o outro, e o centro de massa fica parado: $m_1 X_1 + m_2 X_2 = 0$.

**Exemplo.** Com $m_1 = 20\ \text{t}$, $m_2 = 30\ \text{t}$ e $k = 6\ \text{MN/m}$: $\omega_2 = \sqrt{6 \times 10^6 \times 50\,000/(6 \times 10^8)} = 22{,}4\ \text{rad/s}$, e o modo 2 é $\{1;\ -0{,}667\}$.

## Como reconhecer

- O sistema não está preso: nenhuma mola liga as massas ao chão (ou a um ponto fixo).
- A matriz de rigidez é **singular**: $\det[k] = 0$. Por isso $\omega = 0$ satisfaz a equação de frequências.
- Há um modo de corpo rígido para cada movimento livre possível. Dois discos num eixo, soltos nos mancais, têm um (giram juntos); um avião em voo tem seis.

Um sistema assim se chama **semidefinido** (ou não restrito). A mesma conta vale para dois discos num eixo: com $J_1$, $J_2$ e a rigidez de torção $k_t$, $\omega_2 = \sqrt{k_t(J_1 + J_2)/(J_1 J_2)}$.

## Na prova

"Um sistema de 5 graus de liberdade, solto, vibra com só 4 frequências. Por quê?" Porque uma das 5 frequências naturais é zero, a do movimento de corpo rígido, que não oscila. O espectro medido mostra só as 4 frequências diferentes de zero.

"O que acontece com a primeira frequência se a mola que prende o sistema ao chão se romper?" O sistema fica solto, e a primeira frequência vai a zero: aparece o modo de corpo rígido.
