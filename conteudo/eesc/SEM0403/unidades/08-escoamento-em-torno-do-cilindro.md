O escoamento sem atrito em torno de um cilindro é o exemplo clássico de **escoamento potencial**: um modelo que ignora a viscosidade e acerta muito bem a frente do corpo, mas erra feio a traseira.

## A velocidade na superfície

![Linhas de corrente em torno de um cilindro de raio R num escoamento uniforme de velocidade U, da esquerda para a direita. O ângulo theta é medido a partir do ponto de estagnação da frente. As linhas se apertam no topo e na base do cilindro, onde a velocidade é máxima.](../figuras/cilindro.svg)

Num escoamento uniforme $U$ em torno de um cilindro de raio $R$, a teoria potencial dá, na superfície, uma velocidade tangencial de módulo

$$V_s = 2 U \operatorname{sen}\theta$$

com $\theta$ medido a partir do ponto de estagnação da frente. Em $\theta = 0$ e $\theta = 180^\circ$, o fluido para. Em $\theta = 90^\circ$, a velocidade é o dobro da do escoamento livre.

## A pressão na superfície

Fora da superfície, todas as linhas de corrente vêm do mesmo escoamento uniforme, então Bernoulli vale entre o escoamento livre e qualquer ponto do cilindro. Com o **coeficiente de pressão**:

$$C_p = \frac{p - p_\infty}{\rho U^2/2} = 1 - 4 \operatorname{sen}^2\theta$$

**Exemplo.** Ar com $U = 10\ \text{m/s}$ e $\rho = 1{,}2\ \text{kg/m}^3$, logo $\rho U^2/2 = 60\ \text{Pa}$. No ponto de estagnação, $C_p = 1$ e a pressão fica $60\ \text{Pa}$ acima de $p_\infty$. No topo, $C_p = -3$:

$$p - p_\infty = 60 \cdot (1 - 4) = -180\ \text{Pa}$$

## O paradoxo de d'Alembert

A distribuição de pressão é simétrica entre a frente e a traseira ($C_p$ depende de $\operatorname{sen}^2\theta$). Somando a componente horizontal da força de pressão em toda a superfície:

$$F_x = -\int_0^{2\pi} (p - p_\infty) \cos\theta\, R\, d\theta = 0$$

O arrasto dá zero, e a sustentação também. É o **paradoxo de d'Alembert**. Num fluido real, a camada limite descola da traseira do cilindro, a pressão lá não se recupera e aparece o arrasto de pressão (tópico 9).
