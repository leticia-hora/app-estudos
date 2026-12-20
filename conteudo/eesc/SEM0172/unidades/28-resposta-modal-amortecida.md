## As equações modais com amortecimento

Com amortecimento proporcional (unidade 23), a troca $\{x\} = [X]\{q\}$ também desacopla $[c]$:

$$\ddot q_i + 2\zeta_i\omega_i\dot q_i + \omega_i^2 q_i = Q_i$$

Cada modo é um sistema de 1 grau de liberdade amortecido, com o seu $\zeta_i$, e as fórmulas da P1 valem. Para uma força harmônica de amplitude $Q_{i0}$, com $r_i = \omega/\omega_i$:

$$|q_i| = \frac{Q_{i0}/\omega_i^2}{\sqrt{(1 - r_i^2)^2 + (2\zeta_i r_i)^2}}$$

## Perto de uma ressonância, um modo manda

Na ressonância do modo $i$ ($r_i = 1$), $|q_i| = Q_{i0}/(2\zeta_i\omega_i^2)$. Os outros modos respondem quase como a uma carga estática, bem menos. A resposta fica perto da forma do modo:

$$\{X\} \approx \{X\}^{(i)}\,\frac{Q_{i0}}{2\zeta_i\omega_i^2}$$

![A amplitude da massa 2 em função da frequência, com dois picos, nas duas frequências naturais. Junto, as parcelas de cada modo: perto do primeiro pico, a parcela do modo 1 é quase a resposta inteira; perto do segundo, a do modo 2.](../figuras/dominancia-modal.svg)

**Exemplo.** No sistema da unidade 20, com $[c] = 0{,}02[k]$ ($\zeta_1 = 0{,}090$ e $\zeta_2 = 0{,}192$), uma força de 1 N age na massa 2, na frequência $\omega_1 = 9{,}02$ rad/s. Com o modo normalizado $\{0{,}454;\ 0{,}766\}$, $Q_{10} = 0{,}766$ N e $|q_1| = 0{,}766/(2 \times 0{,}0902 \times 81{,}39) = 52{,}2$ mm. Só o modo 1 dá $|X_2| \approx 0{,}766 \times 52{,}2 = 40{,}0$ mm; a conta completa, com os dois modos, dá $40{,}3$ mm.

## Impulso

Uma pancada é uma força curta, de impulso $\{\hat F\}$. Ela dá a cada coordenada principal uma velocidade inicial, $\dot q_i(0) = \{X\}^{(i)T}\{\hat F\}$, e cada modo oscila com

$$q_i(t) = \frac{\dot q_i(0)}{\omega_i}\operatorname{sen}\omega_i t$$

Com amortecimento, $q_i(t) = \dfrac{\dot q_i(0)}{\omega_{di}}e^{-\zeta_i\omega_i t}\operatorname{sen}\omega_{di}t$, como na unidade 17. Uma pancada num nó de um modo não o excita (unidade 24).
