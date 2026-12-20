## A força que chega à fundação

![Máquina sobre um bloco de inércia de concreto, apoiado em molas k e amortecedores c sobre a fundação. Uma força harmônica F0 cos omega t age na máquina, e a força transmitida F T chega à fundação pelas molas e pelos amortecedores.](../figuras/isolamento.svg)

Uma máquina sobre molas e amortecedores, sob uma força $F_0\cos\omega t$, empurra a fundação pela mola e pelo amortecedor. A força transmitida tem amplitude $F_T = X\sqrt{k^2 + (c\omega)^2}$, e a razão entre ela e a força aplicada é a **transmissibilidade de força**:

$$T_f = \frac{F_T}{F_0} = \frac{\sqrt{1 + (2\zeta r)^2}}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

É a mesma expressão da transmissibilidade de deslocamento (unidade 15). Proteger a fundação de uma máquina e proteger um instrumento de uma base que vibra são o mesmo problema.

![Transmissibilidade em função da razão de frequências, para três fatores de amortecimento. Todas as curvas valem 1 em r zero, têm um pico perto de r igual a 1 e passam por 1 de novo em r igual a raiz de 2. Acima de raiz de 2 fica a região de isolamento, em que a transmissibilidade é menor que 1, e a curva com mais amortecimento fica acima das outras.](../figuras/curva-transmissibilidade.svg)

## Isolar é deixar o apoio macio
- A transmissibilidade só fica menor que 1 para $r > \sqrt2$. O **isolamento** pede um apoio com frequência natural bem abaixo da frequência da força; apoios rígidos ($r < \sqrt2$) amplificam.
- Sem amortecimento, $T_f = \dfrac{1}{r^2 - 1}$ para $r > \sqrt2$. A eficiência do isolamento é $1 - T_f$.
- Acima de $\sqrt2$, **mais amortecimento piora** o isolamento. Mas algum amortecimento é preciso para passar pela ressonância na partida e na parada da máquina sem amplitudes enormes.
- Um apoio macio deflete muito sob o peso: $\delta_{\text{est}} = g/\omega_n^2$. Por isso, às vezes se acrescenta um **bloco de inércia** de concreto, que aumenta a massa e permite molas mais rígidas para a mesma frequência natural.

**Exemplo.** Uma máquina de $300\ \text{kg}$ gira a $1800\ \text{rpm}$, e só 10% da força pode chegar ao piso. Sem amortecimento, $T_f = 1/(r^2 - 1) = 0{,}1$ dá $r^2 = 11$. Com $\omega = 188{,}5\ \text{rad/s}$, vem $\omega_n = 188{,}5/\sqrt{11} \approx 56{,}8\ \text{rad/s}$, e a rigidez total do apoio é

$$k = m\omega_n^2 \approx 969\ \text{kN/m}$$

com deflexão estática $g/\omega_n^2 \approx 3{,}04\ \text{mm}$.

## Projetar com várias condições

Num projeto, quase sempre há mais de uma exigência: a força transmitida na operação, a deflexão estática máxima, a amplificação máxima ao passar pela ressonância. Cada uma dá uma desigualdade em $k$ ou em $\zeta$, e a resposta é uma **faixa**:
- o isolamento e a deflexão estática dão um intervalo para $k$;
- a amplificação na ressonância, $T_f(r = 1) = \sqrt{1 + 4\zeta^2}/(2\zeta)$, dá um mínimo para $\zeta$;
- e, com esse $\zeta$, o isolamento fixa o maior $k$ que ainda serve.
