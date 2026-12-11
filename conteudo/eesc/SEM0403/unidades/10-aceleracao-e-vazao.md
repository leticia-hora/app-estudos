Num campo de velocidade, a partícula acelera por dois motivos: o campo muda com o tempo, ou ela anda para um lugar onde a velocidade é outra.

## A derivada material

A aceleração de uma partícula, escrita com o campo de Euler, é a **derivada material**:

$$\vec a = \frac{D\vec V}{Dt} = \frac{\partial \vec V}{\partial t} + u \frac{\partial \vec V}{\partial x} + v \frac{\partial \vec V}{\partial y} + w \frac{\partial \vec V}{\partial z}$$

- o primeiro termo é a **aceleração local**, que some em regime permanente;
- os outros são a **aceleração convectiva**, que existe mesmo em regime permanente. A água acelera ao entrar num bocal, embora a velocidade em cada ponto do bocal não mude com o tempo.

**Exemplo.** No canto da unidade anterior, $u = 2x$ e $v = -2y$. No ponto $(1, 1)$:

$$a_x = u \frac{\partial u}{\partial x} + v \frac{\partial u}{\partial y} = 4x = 4\ \text{m/s}^2 \qquad a_y = u \frac{\partial v}{\partial x} + v \frac{\partial v}{\partial y} = 4y = 4\ \text{m/s}^2$$

O módulo é $|\vec a| = \sqrt{4^2 + 4^2} \approx 5{,}66\ \text{m/s}^2$, num escoamento permanente.

## Vazão

A **vazão volumétrica** é o volume que atravessa uma seção por segundo. Com a velocidade normal à seção, $Q = \int V\, dA$. A **velocidade média** é $\bar V = Q/A$, e a **vazão mássica**, $\dot m = \rho Q$.

**Exemplo.** Água a $2\ \text{m/s}$ num tubo de $10\ \text{cm}$: $Q = \pi \cdot 0{,}1^2/4 \cdot 2 \approx 0{,}0157\ \text{m}^3/\text{s}$, ou $15{,}7\ \text{L/s}$ e $15{,}7\ \text{kg/s}$.

## Quando o perfil não é uniforme

![Perfil de velocidade parabólico num tubo de raio R: a velocidade é zero na parede e máxima no centro, igual a u_max. Uma faixa anular de raio r e espessura dr mostra o elemento de área da integral.](../figuras/perfil-tubo.svg)

Com um perfil $u(r)$ num tubo de raio $R$, a integral é feita em anéis de área $dA = 2\pi r\, dr$. No escoamento laminar, $u = u_{\max}\left(1 - r^2/R^2\right)$:

$$Q = \int_0^R u_{\max}\left(1 - \frac{r^2}{R^2}\right) 2\pi r\, dr = \frac{\pi R^2 u_{\max}}{2}$$

A velocidade média é a metade da máxima. A prova cobra essa integral, e também a do fluxo de quantidade de movimento, $\int \rho u^2\, dA$, que o tópico 5 usa.

## Continuidade simples

Num tubo em regime permanente, a massa que entra sai: $\rho_1 V_1 A_1 = \rho_2 V_2 A_2$. Para um líquido, $V_1 A_1 = V_2 A_2$: num bocal que reduz o diâmetro de $10$ para $5\ \text{cm}$, a área cai a um quarto e a velocidade de $2$ vai a $8\ \text{m/s}$.
