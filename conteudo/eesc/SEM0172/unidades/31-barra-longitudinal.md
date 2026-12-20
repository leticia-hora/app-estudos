Até aqui, cada sistema tinha um número contado de massas. Numa barra, a massa e a elasticidade estão espalhadas: cada ponto se move, e o sistema tem infinitos graus de liberdade e infinitas frequências naturais. Só uma das linhas de professor cobra esta parte, por isso ela fica num bloco à parte.

## A equação da barra

![Uma barra uniforme de comprimento l, área A, módulo de elasticidade E e densidade rho, engastada na parede à esquerda. A coordenada x mede a posição ao longo da barra, e u de x e t é o deslocamento axial de cada seção.](../figuras/barra.svg)

Numa barra uniforme, de módulo $E$, densidade $\rho$ e área $A$, o deslocamento axial $u(x, t)$ de cada seção obedece a

$$\frac{\partial^2 u}{\partial t^2} = c^2\,\frac{\partial^2 u}{\partial x^2}, \qquad c = \sqrt{\frac{E}{\rho}}$$

É a equação da onda: $c$ é a velocidade com que uma perturbação anda pela barra, cerca de $5050$ m/s no aço e $5090$ m/s no alumínio.

## Os modos

Procurando $u = U(x)\cos\omega t$, sobra $U'' + (\omega/c)^2U = 0$, e

$$U(x) = A\cos\frac{\omega x}{c} + B\operatorname{sen}\frac{\omega x}{c}$$

As condições nas pontas escolhem as frequências. Na ponta engastada, $u = 0$; na ponta livre, a força $EA\,\partial u/\partial x$ é zero, então $\partial u/\partial x = 0$.
- **Engastada e livre:** $\cos(\omega l/c) = 0$, e $\omega_n = \dfrac{(2n - 1)\pi c}{2l}$, com os modos $U_n = \operatorname{sen}\dfrac{(2n - 1)\pi x}{2l}$.
- **Livre e livre:** $\operatorname{sen}(\omega l/c) = 0$, e $\omega_n = \dfrac{n\pi c}{l}$, com $U_n = \cos\dfrac{n\pi x}{l}$. O $n = 0$ é o modo de corpo rígido (unidade 21): a barra anda inteira, com frequência zero.
- **Engastada nas duas pontas:** $\omega_n = \dfrac{n\pi c}{l}$, com $U_n = \operatorname{sen}\dfrac{n\pi x}{l}$ e $n$ a partir de 1.

![À esquerda, os três primeiros modos de uma barra engastada e livre: quartos, três quartos e cinco quartos de senoide, parados na ponta engastada. À direita, os três primeiros modos elásticos de uma barra livre e livre: meia, uma e uma e meia cossenoides, com um, dois e três nós.](../figuras/modos-barra.svg)

Nas duas barras, as frequências são múltiplos da primeira: os múltiplos ímpares na engastada e livre, todos os inteiros na livre e livre. O modo $n$ da engastada e livre tem $n - 1$ nós além do engaste; o modo $n$ da livre e livre tem $n$ nós.

**Exemplo.** Uma barra de aço engastada e livre, com $l = 2$ m, tem $c = \sqrt{200 \times 10^9/7850} = 5048$ m/s e $f_1 = c/(4l) = 631$ Hz; as próximas são $3f_1 = 1893$ Hz e $5f_1 = 3155$ Hz. Uma barra de alumínio livre e livre, com $l = 6$ m, tem $f_1 = c/(2l) = 424$ Hz, $f_2 = 849$ Hz e $f_3 = 1273$ Hz, além da frequência zero.
