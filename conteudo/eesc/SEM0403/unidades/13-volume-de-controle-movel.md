Às vezes o volume de controle anda: a pá de uma turbina, um carrinho empurrado por um jato, um foguete. A regra é uma só: **use a velocidade do fluido em relação ao volume de controle**.

## Volume de controle com velocidade constante

Se o volume de controle se move com velocidade constante $\vec V_{VC}$, ele é um referencial inercial, e as equações da unidade anterior valem com a velocidade relativa $\vec W = \vec V - \vec V_{VC}$:
- na vazão: $\dot m = \rho W A$;
- nos fluxos de quantidade de movimento: $\dot m \vec W$.

**Exemplo.** Um jato de água de $5\ \text{cm}$ a $20\ \text{m/s}$ empurra uma placa que se afasta a $5\ \text{m/s}$. Em relação à placa, o jato chega a $W = 15\ \text{m/s}$, e a massa que a alcança por segundo é

$$\dot m = 1000 \cdot \pi \cdot 0{,}05^2/4 \cdot 15 \approx 29{,}5\ \text{kg/s}$$

A força é $\dot m W \approx 442\ \text{N}$, e a potência entregue à placa, $F \cdot 5 \approx 2{,}21\ \text{kW}$. Se a placa estivesse parada, a força seria $785\ \text{N}$, mas a potência, zero.

Numa pá que devolve o jato a $180^\circ$ (a ideia da turbina Pelton), a velocidade relativa inverte o sentido, e a força dobra: $F = 2 \dot m W$.

## Volume de controle acelerado: o foguete

Um foguete acelera, então o referencial preso a ele não é inercial. Para um foguete que sobe na vertical, sem arrasto, com os gases saindo a $V_e$ em relação a ele e na pressão do ambiente:

$$m \frac{dV}{dt} = \dot m V_e - m g$$

O termo $\dot m V_e$ é o **empuxo**. A massa $m$ diminui ao longo da queima, e a aceleração cresce.

**Exemplo.** Um foguete de $1000\ \text{kg}$ queima $10\ \text{kg/s}$, com os gases a $2000\ \text{m/s}$. O empuxo é $20\ \text{kN}$, e na partida

$$\frac{dV}{dt} = \frac{20\,000}{1000} - 9{,}81 = 10{,}19\ \text{m/s}^2$$

O mesmo raciocínio vale para o avião-tanque do reabastecimento em voo: a massa que entra ou sai leva quantidade de movimento com a velocidade relativa.
