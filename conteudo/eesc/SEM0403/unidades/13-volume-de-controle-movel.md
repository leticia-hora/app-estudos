Às vezes o volume de controle anda: a pá de uma turbina, um carrinho empurrado por um jato, um foguete. A regra é uma só: **use a velocidade do fluido em relação ao volume de controle**.

## Volume de controle com velocidade constante

Se o volume de controle se move com velocidade constante $\vec V_{vc}$, ele é um referencial inercial, e as equações da unidade anterior valem com a velocidade do fluido **em relação à superfície de controle**, que o Hibbeler escreve $\vec V_{f/sc} = \vec V_f - \vec V_{vc}$:
- na vazão: $\dot m = \rho V_{f/sc} A$;
- nos fluxos de quantidade de movimento: $\dot m \vec V_{f/sc}$.

![Jato de velocidade V e área A batendo em pás que se movem com velocidade u no sentido do jato; cada pá desvia a água de um ângulo θ em relação à direção de chegada.](../figuras/pas-movel.svg)

**Exemplo.** Um jato de água de $5\ \text{cm}$ a $20\ \text{m/s}$ empurra uma placa que se afasta a $5\ \text{m/s}$. Em relação à placa, o jato chega a $V_{f/sc} = 15\ \text{m/s}$, e a massa que a alcança por segundo é

$$\dot m = 1000 \cdot \pi \cdot 0{,}05^2/4 \cdot 15 \approx 29{,}5\ \text{kg/s}$$

A força é $\dot m V_{f/sc} \approx 442\ \text{N}$, e a potência entregue à placa, $F \cdot 5 \approx 2{,}21\ \text{kW}$. Se a placa estivesse parada, a força seria $785\ \text{N}$, mas a potência, zero.

Numa pá que desvia o jato de um ângulo $\theta$, sem atrito, a água sai com a mesma velocidade relativa, e a força na direção do jato é $F = \dot m V_{f/sc} (1 - \cos\theta)$. Se ela devolve o jato a $180^\circ$ (a ideia da turbina Pelton), a força dobra: $F = 2 \dot m V_{f/sc}$.

## Uma pá só ou uma série de pás

Numa **pá só**, que se afasta com $u$, a água que a alcança por segundo é só a relativa, $\rho A (V - u)$. Numa **série de pás**, como uma roda, sempre há uma pá recebendo o jato, e toda a água do jato trabalha: $\dot m = \rho A V$. A força e a potência ficam

$$F = \dot m (V - u)(1 - \cos\theta) \qquad P = F u$$

Na série de pás, $P = \rho A V (V - u)\,u\,(1 - \cos\theta)$ é máxima com $u = V/2$; numa pá só, com $u = V/3$. É por isso que a roda Pelton gira com as pás a cerca de metade da velocidade do jato.

## Volume de controle acelerado: o foguete

Um foguete acelera, então o referencial preso a ele não é inercial. Para um foguete que sobe na vertical, sem arrasto, com os gases saindo a $V_e$ em relação a ele e na pressão do ambiente:

$$m \frac{dV}{dt} = \dot m V_e - m g$$

O termo $\dot m V_e$ é o **empuxo**. Ele não aparece no diagrama de corpo livre: sai do fluxo de quantidade de movimento dos gases. A massa $m$ diminui ao longo da queima, e a aceleração cresce.

![Foguete subindo na vertical com velocidade V. Os gases saem por baixo com velocidade V_e em relação a ele, o peso W aponta para baixo, e o volume de controle envolve o foguete.](../figuras/foguete.svg)

**Exemplo.** Um foguete de $1000\ \text{kg}$ queima $10\ \text{kg/s}$, com os gases a $2000\ \text{m/s}$. O empuxo é $20\ \text{kN}$, e na partida

$$\frac{dV}{dt} = \frac{20\,000}{1000} - 9{,}81 = 10{,}19\ \text{m/s}^2$$

Com $\dot m$ constante, $m = m_0 - \dot m t$, e a equação se integra: $V = V_e \ln(m_0/m) - g t$. Para o foguete do exemplo, com $500\ \text{kg}$ de propelente, a queima dura $50\ \text{s}$ e termina com $V = 2000 \ln 2 - 9{,}81 \cdot 50 \approx 896\ \text{m/s}$.

O mesmo raciocínio vale para o avião-tanque do reabastecimento em voo: a massa que entra ou sai leva quantidade de movimento com a velocidade relativa.
