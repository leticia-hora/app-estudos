Num sistema subamortecido, a amplitude cai pelo fator $e^{-\zeta\omega_n t}$. Dois picos separados por um período amortecido, $\tau_d = 2\pi/\omega_d$, estão sempre na mesma razão, que não depende de quando se começa a medir. O logaritmo dessa razão é o **decremento logarítmico**:

$$\delta = \ln\frac{x_1}{x_2} = \zeta\omega_n\tau_d = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

![Curva de vibração livre amortecida no tempo. Os picos x1, x2 e x3 ficam cada vez menores, separados pelo período amortecido tau d. Uma envoltória exponencial tracejada passa pelos picos.](../figuras/decremento.svg)

Invertendo, o fator de amortecimento sai do decremento:

$$\zeta = \frac{\delta}{\sqrt{(2\pi)^2 + \delta^2}} \approx \frac{\delta}{2\pi}$$

A aproximação $\delta/2\pi$ vale para $\zeta$ pequeno.

Quando o amortecimento é pequeno, dois picos vizinhos quase não diferem, e o erro de leitura pesa. Então se mede ao longo de $N$ ciclos:

$$\delta = \frac{1}{N}\ln\frac{x_1}{x_{N+1}}$$

Algumas provas escrevem $\ln(u_0/u_N) = \zeta\omega_n\Delta t$, com $\Delta t$ o tempo entre os dois picos. É a mesma coisa, porque $\Delta t = N\tau_d$.

## Identificar o sistema por uma curva

Uma curva de vibração livre medida, mais um dado do sistema (a massa, o peso ou a rigidez), basta para achar todo o resto:
- o tempo entre picos dá $\tau_d$ e $\omega_d = 2\pi/\tau_d$;
- a razão entre picos dá $\delta$ e $\zeta$;
- $\omega_n = \omega_d/\sqrt{1 - \zeta^2}$;
- $k = m\omega_n^2$ e $c = 2\zeta m\omega_n$.

**Exemplo.** Uma máquina de $40\ \text{kg}$, empurrada e solta, vibra com picos de $10\ \text{mm}$ e $6\ \text{mm}$ separados por $0{,}25\ \text{s}$. Então

$$\begin{aligned} \delta &= \ln\frac{10}{6} = 0{,}511 \\ \zeta &= \frac{0{,}511}{\sqrt{4\pi^2 + 0{,}511^2}} \approx 0{,}081 \end{aligned}$$

Com $\omega_d = 2\pi/0{,}25 = 25{,}13\ \text{rad/s}$, vem $\omega_n \approx 25{,}22\ \text{rad/s}$, quase igual. A rigidez é $k = 40 \cdot 25{,}22^2 \approx 25{,}4\ \text{kN/m}$, e o amortecimento, $c = 2 \cdot 0{,}081 \cdot 40 \cdot 25{,}22 \approx 164\ \text{N}\cdot\text{s/m}$.

## Quanto tempo até a vibração sumir

A envoltória $x_1 e^{-\zeta\omega_n t}$ dá o tempo para a amplitude cair de $x_1$ até um valor $x$:

$$t = \frac{1}{\zeta\omega_n}\ln\frac{x_1}{x}$$

Repare que $\zeta\omega_n = c/(2m)$: o decaimento só depende do amortecedor e da massa.
