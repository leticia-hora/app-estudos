Uma máquina que trabalha perto da ressonância vibra demais. Nem sempre dá para mudar a rigidez ou a massa dela. O **absorvedor dinâmico** resolve com uma massa pequena, presa por uma mola.

## As equações

![Uma máquina de massa m1, apoiada em molas de rigidez total k1 sobre uma base rígida, recebe a força F0 sen omega t. Sobre ela, um absorvedor de massa m2 está preso por uma mola k2. Os deslocamentos são x1 e x2.](../figuras/absorvedor.svg)

A máquina, de massa $m_1$ sobre a rigidez $k_1$, recebe a força $F_0\operatorname{sen}\omega t$. O absorvedor, de massa $m_2$ e rigidez $k_2$, fica preso nela:

$$\begin{aligned} m_1\ddot x_1 &+ k_1x_1 + k_2(x_1 - x_2) \\ &= F_0\operatorname{sen}\omega t \end{aligned}$$

$$m_2\ddot x_2 + k_2(x_2 - x_1) = 0$$

Pela unidade 26, as amplitudes são

$$X_1 = \frac{(k_2 - m_2\omega^2)F_0}{D}$$

$$X_2 = \frac{k_2F_0}{D}$$

com $D = (k_1 + k_2 - m_1\omega^2)(k_2 - m_2\omega^2) - k_2^2$.

## A sintonia

Se $k_2/m_2 = \omega^2$, o numerador de $X_1$ zera: **a máquina para**. O absorvedor vibra com

$$X_2 = -\frac{F_0}{k_2}$$

e a mola dele puxa a máquina com $k_2X_2 = -F_0$, o que cancela a força. A frequência natural do absorvedor sozinho, $\omega_a = \sqrt{k_2/m_2}$, fica igual à da força.

**Projeto:** a amplitude que o absorvedor pode ter dá a rigidez, $k_2 = F_0/|X_2|$, e a sintonia dá a massa, $m_2 = k_2/\omega^2$.

## O preço: duas ressonâncias novas

![A amplitude da máquina, dividida pela deflexão estática, em função da razão entre a frequência da força e a frequência natural da máquina. Sem absorvedor, há um pico só, em 1. Com o absorvedor sintonizado, a amplitude zera em 1, e aparecem dois picos, um abaixo e outro acima.](../figuras/curva-absorvedor.svg)

O conjunto tem 2 graus de liberdade e duas frequências naturais, uma abaixo e outra acima da de operação. Com o absorvedor sintonizado na ressonância original da máquina, $\omega_a = \omega_1 = \sqrt{k_1/m_1}$, e a razão de massas $\mu = m_2/m_1$:

$$\left(\frac{\Omega}{\omega_1}\right)^2 = 1 + \frac{\mu}{2} \pm \sqrt{\mu + \frac{\mu^2}{4}}$$

Quanto maior $\mu$, mais afastadas ficam as ressonâncias, e mais larga é a faixa em que o absorvedor ajuda. Ao ligar e ao desligar, a máquina passa pela primeira delas.

**Exemplo.** Uma máquina de 200 kg sobre apoios de 2 MN/m tem $\omega_1 = 100$ rad/s (955 rpm) e trabalha nessa rotação, com uma força de 500 N. Com o absorvedor limitado a 5 mm: $k_2 = 500/0{,}005 = 100$ kN/m e $m_2 = 100\,000/100^2 = 10$ kg. Então $\mu = 0{,}05$ e $(\Omega/\omega_1)^2 = 1{,}025 \pm 0{,}225$: as ressonâncias novas ficam em $89{,}4$ e $111{,}8$ rad/s (854 e 1068 rpm).
