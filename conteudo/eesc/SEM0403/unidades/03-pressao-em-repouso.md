Num fluido em repouso não há tensão de cisalhamento: se houvesse, ele se deformaria e não estaria em repouso. Sobra só a **pressão**, uma força normal por unidade de área, em pascal ($1\ \text{Pa} = 1\ \text{N/m}^2$).

Num ponto, a pressão é a mesma em todas as direções (é a **lei de Pascal**). Por isso ela é um escalar: basta um número em cada ponto.

## Como a pressão muda com a profundidade

![Um tanque aberto com líquido. Na superfície livre, a pressão é p0. Um ponto a uma profundidade h abaixo da superfície tem pressão p0 mais gama vezes h. O eixo z aponta para cima.](../figuras/tanque.svg)

Pegue um pequeno elemento de fluido em repouso, com o eixo $z$ para cima. A pressão embaixo dele tem de ser maior que em cima, para segurar o peso do próprio elemento. O equilíbrio de forças na vertical dá a **equação fundamental da hidrostática**:

$$\frac{dp}{dz} = -\gamma$$

Num líquido, $\gamma$ é constante. Integrando da superfície livre, onde a pressão é $p_0$, até uma profundidade $h$:

$$p = p_0 + \gamma h$$

Consequências:
- a pressão cresce em linha reta com a profundidade;
- pontos na mesma altura, dentro do mesmo fluido contínuo, têm a mesma pressão;
- a forma do recipiente não importa. Três vasos de formatos diferentes, com a mesma altura de água, têm a mesma pressão no fundo (é o **paradoxo hidrostático**).

## Pressão absoluta e manométrica

A **pressão absoluta** é medida a partir do vácuo. A **pressão manométrica** é medida a partir da atmosfera local, como faz o calibrador de pneu:

$$p_{\text{abs}} = p_{\text{atm}} + p_{\text{man}}$$

**Exemplo.** No fundo de uma piscina de $5\ \text{m}$, com $\gamma = 9810\ \text{N/m}^3$ e $p_{\text{atm}} = 101{,}325\ \text{kPa}$:

$$p_{\text{man}} = 9810 \cdot 5 = 49\,050\ \text{Pa} \approx 49{,}1\ \text{kPa} \qquad p_{\text{abs}} \approx 150{,}4\ \text{kPa}$$

A cada $10\ \text{m}$ de água, a pressão sobe $98{,}1\ \text{kPa}$, quase uma atmosfera.
