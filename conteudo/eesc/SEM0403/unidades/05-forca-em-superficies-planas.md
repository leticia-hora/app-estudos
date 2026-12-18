Uma comporta, a parede de um tanque ou a janela de um submarino recebem a pressão do líquido em cada ponto. Como a pressão cresce com a profundidade, a força não é uniforme. Para o projeto, interessam duas coisas: o **módulo da força resultante** e **onde ela atua**.

## O módulo da força

![Uma placa plana inclinada de um ângulo theta com a superfície livre, submersa em água. O eixo y corre ao longo da placa a partir da linha da superfície. O centroide C está à profundidade vertical h barra, na posição y barra ao longo da placa. A força resultante F_R atua no centro de pressão P, um pouco abaixo de C.](../figuras/comporta.svg)

Somando $p\,dA$ sobre a placa, com $p = \gamma h$ (pressão manométrica), a força resultante fica

$$F_R = \gamma \bar h A$$

em que $\bar h$ é a **profundidade vertical do centroide** da placa e $A$ é a área. É a pressão no centroide vezes a área. A atmosfera age dos dois lados da comporta e se cancela, por isso a conta usa a pressão manométrica.

Se houver gás pressurizado sobre o líquido, a pressão do gás soma em toda a placa: $F_R = (p_{\text{gás}} + \gamma \bar h) A$.

## Onde a força atua

A pressão é maior embaixo, então a força resultante passa **abaixo do centroide**, no **centro de pressão**, $P$. Medindo $y$ ao longo da placa, a partir da linha da superfície livre:

$$y_P = \bar y + \frac{\bar I_x}{\bar y A}$$

com $\bar I_x$ o momento de inércia da área em torno do eixo horizontal que passa pelo centroide. Para um retângulo de largura $b$ e comprimento $a$ ao longo da placa, $\bar I_x = b a^3/12$.

Cuidados que valem pontos:
- $\bar h$ é vertical; $\bar y$ é medido ao longo da placa. Na placa inclinada de $\theta$, $\bar h = \bar y \operatorname{sen}\theta$;
- quanto mais funda a placa, mais perto o centro de pressão fica do centroide;
- numa comporta articulada, a força que a mantém fechada sai do **momento em torno da articulação**, com o braço medido até o centro de pressão (e o peso da comporta, se o enunciado der).

**Exemplo.** Uma comporta vertical retangular de $2\ \text{m}$ de altura e $1\ \text{m}$ de largura tem a borda de cima $1\ \text{m}$ abaixo da superfície da água. O centroide está a $\bar h = 2\ \text{m}$:

$$F_R = 9810 \cdot 2 \cdot 2 = 39\,240\ \text{N} \qquad y_P = 2 + \frac{1 \cdot 2^3/12}{2 \cdot 2} \approx 2{,}17\ \text{m}$$

Com um gás a $20\ \text{kPa}$ manométricos sobre a água, a força passa a $79{,}2\ \text{kN}$, mais que o dobro.
