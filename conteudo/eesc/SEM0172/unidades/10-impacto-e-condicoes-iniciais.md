Muitos problemas de vibração livre começam com um choque: um projétil que se crava num bloco, uma caixa que cai, um canhão que dispara. O choque dura tão pouco que, durante ele, as molas e os amortecedores não chegam a se deformar. O que ele faz é dar uma **velocidade inicial** ao sistema, com o deslocamento inicial nulo.

## A velocidade depois do choque

Num choque em que os corpos seguem juntos (choque plástico), a energia não se conserva, mas a **quantidade de movimento**, sim:

$$m_1 v_1 = (m_1 + m_2)\,v_0$$

Só entra a componente da velocidade na direção em que o sistema pode se mover. Num disparo, o recuo é o mesmo raciocínio ao contrário: antes, tudo parado; depois, a quantidade de movimento do projétil, de massa $m$, saindo com velocidade $v$ a um ângulo $\alpha$ da horizontal, é igual e oposta à da arma, de massa $M$, que recua na horizontal:

$$M v_0 = m\,v\cos\alpha$$

Numa queda livre de uma altura $h$, a velocidade no instante do contato vem da cinemática: $v_0 = \sqrt{2gh}$.

## A resposta a uma velocidade inicial

![À esquerda, um projétil se aproxima de uma massa ligada a uma parede por uma mola k e um amortecedor c. À direita, a resposta no tempo a partir de deslocamento zero e velocidade v0: o deslocamento sobe até um máximo e volta, oscilando com amplitude que decai.](../figuras/impacto.svg)

Com $x_0 = 0$ e $\dot x_0 = v_0$:
- **subamortecido:** $x(t) = \dfrac{v_0}{\omega_d}e^{-\zeta\omega_n t}\operatorname{sen}\omega_d t$. Sem amortecimento, o máximo é $v_0/\omega_n$; com amortecimento, o máximo vem um pouco antes de um quarto de período e é um pouco menor.
- **crítico:** $x(t) = v_0\,t\,e^{-\omega_n t}$. Derivando e igualando a zero, o máximo acontece em $t = 1/\omega_n$ e vale
$$x_{\text{máx}} = \frac{v_0}{e\,\omega_n}$$
com $e \approx 2{,}718$.

**Exemplo.** Um canhão de $600\ \text{kg}$ dispara na horizontal um projétil de $5\ \text{kg}$ a $300\ \text{m/s}$. A velocidade de recuo é $v_0 = 5 \cdot 300/600 = 2{,}5\ \text{m/s}$. O mecanismo de recuo tem uma mola de $40\ \text{kN/m}$ e um amortecedor ajustado no crítico, para o canhão voltar à posição de tiro o mais rápido possível, sem oscilar:

$$\begin{aligned} \omega_n &= \sqrt{\frac{40\,000}{600}} \approx 8{,}165\ \text{rad/s} \\ c &= 2\sqrt{km} \approx 9798\ \text{N}\cdot\text{s/m} \\ x_{\text{máx}} &= \frac{2{,}5}{e \cdot 8{,}165} \approx 0{,}113\ \text{m} \end{aligned}$$

O recuo máximo acontece em $t = 1/\omega_n \approx 0{,}122\ \text{s}$.

## A força máxima

A força que o sistema transmite ao apoio é a da mola mais a do amortecedor, $kx + c\dot x$. Logo depois do choque, $x = 0$, mas $\dot x = v_0$ é máxima: com amortecimento, a força no primeiro instante já é $c\,v_0$, e o máximo da força pode vir antes do deslocamento máximo.
