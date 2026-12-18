Em escoamentos totalmente desenvolvidos, Navier-Stokes vira uma equação diferencial ordinária que se integra duas vezes. Três casos caem sempre.

## Couette: uma placa que se move

![Duas placas paralelas separadas por uma folga h. A placa de baixo está parada; a de cima se move com velocidade U. O fluido entre elas tem um perfil de velocidade linear, de zero embaixo até U em cima.](../figuras/placas-paralelas.svg)

Entre duas placas, sem gradiente de pressão, com a de cima a $U$: Navier-Stokes em $x$ fica $\mu\, d^2u/dy^2 = 0$. Com $u(0) = 0$ e $u(h) = U$:

$$u = U \frac{y}{h}$$

É o perfil linear da unidade de viscosidade, agora deduzido.

## Poiseuille: pressão empurrando entre placas fixas

Com as duas placas paradas e um gradiente de pressão $dp/dx$ (negativo, para o fluido andar no sentido $+x$):

$$\mu \frac{d^2 u}{dy^2} = \frac{dp}{dx} \qquad u(0) = u(h) = 0$$

Integrando duas vezes:

$$u = \frac{1}{2\mu}\left(-\frac{dp}{dx}\right) y (h - y)$$

O perfil é uma parábola, com máximo no meio, $u_{\max} = (-dp/dx)\, h^2/8\mu$, e a vazão por unidade de largura é $(-dp/dx)\, h^3/12\mu$.

## Hagen-Poiseuille: o tubo circular

Num tubo de raio $R$, em coordenadas cilíndricas, a mesma conta dá

$$u = \frac{1}{4\mu}\left(-\frac{dp}{dx}\right)(R^2 - r^2) \qquad Q = \frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right)$$

A vazão cresce com a quarta potência do raio: dobrar o diâmetro multiplica a vazão por 16. Escrevendo a queda de pressão em termos de $f$, sai o $f = 64/Re$ do escoamento laminar.

## Um filme que escorre

![Um filme de líquido de espessura h escorre por um plano inclinado de um ângulo theta. O eixo x segue o plano, para baixo, e o eixo y é perpendicular a ele. O perfil de velocidade é zero na parede e máximo na superfície livre, onde a tensão é nula.](../figuras/filme.svg)

Num plano inclinado de $\theta$, com o eixo $x$ ao longo do plano, quem empurra é o peso: $\mu\, d^2u/dy^2 = -\rho g \operatorname{sen}\theta$. As condições são $u(0) = 0$ na parede e $du/dy = 0$ na superfície livre, $y = h$:

$$u = \frac{\rho g \operatorname{sen}\theta}{\mu}\left(h y - \frac{y^2}{2}\right)$$

A velocidade máxima fica na superfície, $\rho g \operatorname{sen}\theta\, h^2/2\mu$, e a vazão por unidade de largura é $\rho g \operatorname{sen}\theta\, h^3/3\mu$.
