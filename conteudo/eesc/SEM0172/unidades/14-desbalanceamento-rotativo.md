Uma máquina com uma peça girante desbalanceada, um rotor com o centro de massa fora do eixo, faz uma força que gira com ela. Seja $M$ a massa total da máquina, $m$ a massa desbalanceada, a uma distância $e$ do eixo (a **excentricidade**), e $\omega$ a velocidade de rotação. A força centrífuga, $me\omega^2$, gira com a peça; se a máquina só pode se mover na vertical, sobra a componente vertical:

$$M\ddot x + c\dot x + kx = me\,\omega^2\operatorname{sen}\omega t$$

![Máquina de massa total M sobre uma mola k e um amortecedor c, presa por guias para só se mover na vertical. Dentro dela, uma massa desbalanceada m gira a uma distância e do eixo, com velocidade angular omega, e faz uma força centrífuga m e omega ao quadrado.](../figuras/desbalanceamento.svg)

A amplitude da força cresce com $\omega^2$. Fazendo $F_0 = me\omega^2$ na fórmula da unidade 13 e reescrevendo com $r$:

$$\frac{MX}{me} = \frac{r^2}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

## O que a curva mostra
- Para $r \to 0$ (máquina lenta), a força é pequena, e $X \to 0$.
- Perto de $r = 1$, a amplitude é grande e limitada pelo amortecimento; na ressonância, $MX/(me) = 1/(2\zeta)$. O pico fica um pouco depois de $r = 1$, em $r = 1/\sqrt{1 - 2\zeta^2}$.
- Para $r$ grande, $MX/(me) \to 1$: a amplitude tende a $me/M$. A máquina e a massa desbalanceada giram em torno do centro de massa comum, que fica parado.

Para reduzir a vibração de uma máquina desbalanceada, o primeiro remédio é **balancear** o rotor, diminuindo $me$. O segundo é afastar a rotação de trabalho da frequência natural.

**Exemplo.** Um ventilador de $60\ \text{kg}$, com um desbalanceamento $me = 0{,}012\ \text{kg}\cdot\text{m}$, gira a $1200\ \text{rpm}$ sobre molas de $300\ \text{kN/m}$, com $\zeta = 0{,}08$. Então $\omega = 125{,}7\ \text{rad/s}$, $\omega_n = 70{,}7\ \text{rad/s}$ e $r = 1{,}78$:

$$\begin{aligned} X &= \frac{me}{M}\,\frac{r^2}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}} \\ &\approx 0{,}2 \cdot 1{,}45\ \text{mm} \approx 0{,}29\ \text{mm} \end{aligned}$$

Acima da ressonância, a amplitude já está perto do valor-limite, $me/M = 0{,}2\ \text{mm}$.
