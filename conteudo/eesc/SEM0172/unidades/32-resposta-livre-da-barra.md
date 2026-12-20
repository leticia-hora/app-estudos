## A soma dos modos, de novo

Como nos sistemas discretos (unidade 22), a resposta livre é a soma dos modos:

$$u(x, t) = \sum_{n} U_n(x)\,q_n(t)$$

com $q_n(t) = C_n\cos\omega_n t + D_n\operatorname{sen}\omega_n t$.

Os modos são ortogonais, $\int_0^l U_mU_n\,dx = 0$ para $m \ne n$, e as constantes saem das condições iniciais $u_0(x)$ e $\dot u_0(x)$. Para os modos em seno da barra engastada e livre, com $\int_0^l U_n^2\,dx = l/2$:

$$C_n = \frac{2}{l}\int_0^l u_0\,U_n\,dx$$

$$\omega_n D_n = \frac{2}{l}\int_0^l \dot u_0\,U_n\,dx$$

## Exemplo: a barra esticada e solta

Uma força $F_0$ na ponta livre estica a barra de modo linear, $u_0(x) = \delta\,x/l$, com o alongamento $\delta = F_0l/(EA)$. A força é retirada de repente, e a barra sai do repouso. A integral dá

$$C_n = \frac{8\delta\,(-1)^{n+1}}{\pi^2(2n - 1)^2}$$

Na ponta livre, $U_n(l) = (-1)^{n+1}$, e as parcelas dos modos ficam todas com o mesmo sinal:

$$\begin{aligned} u(l, t) = \frac{8\delta}{\pi^2}\Big(&\cos\omega_1 t + \frac{\cos 3\omega_1 t}{9} \\ &+ \frac{\cos 5\omega_1 t}{25} + \dots\Big) \end{aligned}$$

O primeiro modo leva $8/\pi^2 = 81\%$ do deslocamento inicial da ponta, e os três primeiros, $93\%$.

![A forma inicial da barra esticada, uma reta de zero no engaste a delta na ponta livre, e as aproximações pela soma dos modos: só com o primeiro modo, uma senoide que fica abaixo da reta; com três modos, uma curva que já acompanha a reta, menos perto da ponta.](../figuras/barra-tres-modos.svg)

**Com números.** Uma barra de aço de 2 m e $4\ \text{cm}^2$, esticada por 40 kN, alonga $\delta = 40\,000 \times 2/(200 \times 10^9 \times 4 \times 10^{-4}) = 1$ mm. Com $\omega_1 = \pi c/(2l) = 3964$ rad/s, a ponta faz $u(l, t) = 0{,}811\cos\omega_1 t + 0{,}090\cos 3\omega_1 t + 0{,}0324\cos 5\omega_1 t + \dots$, em mm.

## Periódica, ao contrário da unidade 22

Como as frequências são múltiplos ímpares da primeira, a soma se repete a cada período do modo 1, $T = 2\pi/\omega_1 = 4l/c$: o tempo de a onda ir e voltar pela barra duas vezes. No exemplo, $T = 1{,}585$ ms. Somando todos os modos, a ponta vai de $+\delta$ a $-\delta$ em linha reta, em meio período, e volta: o movimento dela é um triângulo no tempo.
