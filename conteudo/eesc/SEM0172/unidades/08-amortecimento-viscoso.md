Com um amortecedor viscoso, a equação do movimento ganha o termo $c\dot x$:

$$m\ddot x + c\dot x + kx = 0$$

![Bloco de massa m preso a uma parede por uma mola k e por um amortecedor c, lado a lado, com o deslocamento x medido a partir do equilíbrio.](../figuras/massa-mola-amortecedor.svg)

Tentando $x = Ce^{st}$, sai a equação característica $ms^2 + cs + k = 0$, com as raízes

$$s_{1,2} = \left(-\zeta \pm \sqrt{\zeta^2 - 1}\right)\omega_n$$

O comportamento depende só do **fator de amortecimento**

$$\zeta = \frac{c}{c_c}, \qquad c_c = 2m\omega_n = 2\sqrt{km}$$

em que $c_c$ é o **amortecimento crítico**, o valor de $c$ que zera a raiz quadrada.

## Os três casos

![Três respostas a partir do mesmo deslocamento inicial, sem velocidade inicial. A subamortecida oscila em torno de zero com amplitude que decai. A criticamente amortecida volta a zero sem oscilar, no menor tempo. A superamortecida também não oscila, mas volta mais devagar.](../figuras/tres-casos.svg)

- **Subamortecido**, com $\zeta < 1$: as raízes são complexas, e o sistema oscila com amplitude que decai:
$$\begin{aligned} x(t) &= e^{-\zeta\omega_n t}\Big(x_0\cos\omega_d t \\ &\qquad + \frac{\dot x_0 + \zeta\omega_n x_0}{\omega_d}\operatorname{sen}\omega_d t\Big) \end{aligned}$$
com a **frequência natural amortecida** $\omega_d = \omega_n\sqrt{1 - \zeta^2}$, sempre um pouco menor que $\omega_n$. Quase todas as máquinas e estruturas estão neste caso, com $\zeta$ entre $0{,}01$ e $0{,}2$.
- **Criticamente amortecido**, com $\zeta = 1$: a raiz é dupla, e
$$x(t) = \left[x_0 + (\dot x_0 + \omega_n x_0)\,t\right]e^{-\omega_n t}$$
O sistema volta ao equilíbrio sem oscilar, no menor tempo possível. É o ajuste dos mecanismos de recuo, dos fechadores de porta e dos ponteiros de instrumentos.
- **Superamortecido**, com $\zeta > 1$: as duas raízes são reais e negativas; o sistema volta sem oscilar, mas mais devagar que no crítico.

**Exemplo.** Uma máquina de $50\ \text{kg}$ sobre um apoio com $k = 20\ \text{kN/m}$ e $c = 300\ \text{N}\cdot\text{s/m}$ tem

$$\begin{aligned} \omega_n &= \sqrt{\frac{20\,000}{50}} = 20\ \text{rad/s} \\ c_c &= 2 \cdot 50 \cdot 20 = 2000\ \text{N}\cdot\text{s/m} \\ \zeta &= c/c_c = 0{,}15 \end{aligned}$$

e $\omega_d = 20\sqrt{1 - 0{,}15^2} \approx 19{,}77\ \text{rad/s}$: com pouco amortecimento, $\omega_d$ e $\omega_n$ quase não diferem.

## Mudar a rigidez muda $\zeta$

Como $c_c = 2\sqrt{km}$ depende da rigidez, mexer em $k$ com o mesmo amortecedor muda o caso. Uma mola não linear com pré-deformação ajustável (unidade 02) tem $k$ crescente com a pré-deformação: com pouca pré-deformação, $k$ é pequeno, $c_c$ fica abaixo de $c$ e o sistema deixa de oscilar; com mais, ele volta a oscilar.
