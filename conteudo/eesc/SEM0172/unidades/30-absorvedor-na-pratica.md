## A máquina sobre uma viga

![À esquerda, uma máquina na ponta de uma viga em balanço, engastada na parede, com um absorvedor de massa m2 pendurado nela por uma mola k2. À direita, um poste vertical engastado no chão, com uma placa no alto e um pêndulo de comprimento l pendurado na placa como absorvedor.](../figuras/viga-absorvedor.svg)

Uma máquina sobre uma viga vira um sistema de 1 grau de liberdade se a viga entrar como mola e como uma parte da massa:
- em balanço, com a máquina na ponta: $k = 3EI/L^3$, e a massa equivalente é $\tfrac{33}{140}$ da massa da viga;
- biapoiada, com a máquina no meio: $k = 48EI/L^3$, e a massa equivalente é $\tfrac{17}{35}$ da massa da viga.

A massa principal é $m_1 = M + m_{eq}$, e $\omega_n = \sqrt{k/m_1}$.

**Exemplo.** Uma máquina de 40 kg está na ponta de uma viga de aço em balanço, com $L = 1{,}2$ m, $I = 1{,}2 \times 10^{-6}$ m⁴ e 20 kg de massa. A rigidez é $k = 3 \times 200 \times 10^9 \times 1{,}2 \times 10^{-6}/1{,}2^3 = 416{,}7$ kN/m, e $m_{eq} = 33 \times 20/140 = 4{,}71$ kg. Então $\omega_n = \sqrt{416\,700/44{,}71} = 96{,}5$ rad/s, ou 922 rpm. Se a máquina gira a 922 rpm com uma força de 200 N, um absorvedor que pode vibrar 4 mm tem $k_2 = 200/0{,}004 = 50$ kN/m e $m_2 = 50\,000/96{,}5^2 = 5{,}37$ kg.

## O pêndulo como absorvedor

Um pêndulo pendurado na estrutura também absorve: a "mola" dele é a gravidade, e a frequência é $\omega_a = \sqrt{g/l}$. Sintonizar é escolher o comprimento, $l = g/\omega^2$. Para uma placa no alto de um poste que balança a 1,2 Hz, $l = 9{,}81/(2\pi \times 1{,}2)^2 = 0{,}173$ m. O pêndulo serve para frequências baixas: para 15 Hz, ele teria pouco mais de 1 mm.

## O absorvedor amortecido

O absorvedor sem amortecimento só zera a vibração numa frequência e cria duas ressonâncias. Com um amortecedor $c_2$ entre as massas, as ressonâncias ficam limitadas. Para uma força de frequência variável, o melhor ajuste é

$$\frac{\omega_a}{\omega_1} = \frac{1}{1 + \mu}$$

$$\zeta_{\text{ót}} = \sqrt{\frac{3\mu}{8(1 + \mu)^3}}$$

com $\zeta = c_2/(2m_2\omega_1)$. A maior amplitude da máquina fica em torno de

$$\frac{X_1}{\delta_{\text{est}}} = \sqrt{1 + \frac{2}{\mu}}$$

Com $\mu = 0{,}05$: $\omega_a/\omega_1 = 0{,}952$, $\zeta_{\text{ót}} = 0{,}127$, e o pico é $\sqrt{41} = 6{,}4$ vezes a deflexão estática, em vez de infinito.
