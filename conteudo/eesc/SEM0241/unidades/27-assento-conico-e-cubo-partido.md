O ajuste forçado segura bem, mas é difícil de desmontar. Duas uniões por atrito trocam a interferência de fábrica por um aperto de parafuso: o assento cônico e o cubo partido.

## Assento cônico
![Ponta de eixo cônica com o cubo, a arruela e a porca; a força axial A da porca empurra o cubo, que sobe no cone e aperta o eixo.](../figuras/assento-conico.svg)

A porca empurra o cubo com a força $A$. Ele sobe no cone, abre um pouco e aperta o eixo:

$$A = H\,\frac{\mu + \operatorname{tg}\alpha}{\mu}$$

- $H = U/0{,}47$, com $U$ calculado no diâmetro médio $d_m$ do cone.
- A interferência $u_m$ sai da mesma fórmula do ajuste forçado, com $d_m$.
- O cubo precisa avançar $a = u_m/(2\operatorname{tg}\alpha)$ no aperto.

O ângulo decide a desmontagem:
- $\operatorname{tg}\alpha = 1/10$: solta fácil. É o usual em máquinas que se desmontam.
- $\operatorname{tg}\alpha = 1/20$ ou menos: aperta mais com a mesma porca, mas agarra.

Se $\operatorname{tg}\alpha < \mu$, o cone é **autorretentor**: tirada a porca, o cubo continua preso, e sai com um extrator.

## Cubo partido
![Polia partida em duas metades, unidas por parafusos dos dois lados do eixo; os parafusos puxam uma metade contra a outra e apertam o eixo.](../figuras/cubo-partido.svg)

As duas metades são apertadas por parafusos. A roda entra e sai sem mexer no resto do eixo. A força que os parafusos somam é:

$$P_s = p\,d\,L = \frac{U}{\pi\,\mu}$$

- Cada um dos $n$ parafusos leva $P_s/n$, em tração, na área do núcleo.
- O comprimento do cubo sai da pressão: $L \ge P_s/(d\,p_{adm})$.
- Para segurança, use o atrito de deslizamento, perto da metade do estático.

**Exemplo.** Um assento de $d_m = 45\ \text{mm}$ leva $300\ {\text{N}\cdot\text{m}}$, com $\operatorname{tg}\alpha = 0{,}1$ e $\mu = 0{,}2$. $U = 13\,333\ \text{N}$, $H = 28\,369\ \text{N}$ e $A = 28\,369 \times 0{,}3/0{,}2 = 42{,}6\ \text{kN}$, que a porca tem de aplicar. Num cubo de aço com $L = 50$ e $D = 90\ \text{mm}$, $u_m = 15\ \mu\text{m}$, e o cubo avança só $0{,}08\ \text{mm}$.
