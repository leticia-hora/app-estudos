Muitos escoamentos não têm solução analítica, e a resposta vem de ensaios. A **análise dimensional** diz como organizar esses ensaios: em vez de variar cada grandeza separadamente, agrupa todas em poucos números sem dimensão.

## Dimensões

Toda grandeza da mecânica dos fluidos se escreve com massa ($M$), comprimento ($L$) e tempo ($T$):
- velocidade $V$: $L T^{-1}$;
- massa específica $\rho$: $M L^{-3}$;
- viscosidade $\mu$: $M L^{-1} T^{-1}$;
- força $F$: $M L T^{-2}$;
- pressão $p$: $M L^{-1} T^{-2}$.

Uma equação física certa tem a mesma dimensão em todos os termos. Conferir isso pega muito erro de conta.

## O teorema Pi de Buckingham

Se um fenômeno envolve $n$ grandezas, escritas com $k$ dimensões básicas, ele pode ser descrito por $n - k$ **grupos adimensionais**, os grupos $\Pi$.

O roteiro:
- liste as $n$ grandezas que importam, incluindo a que você quer achar;
- escreva a dimensão de cada uma e conte as dimensões básicas, $k$;
- escolha $k$ **variáveis repetidas**, que juntas tenham todas as dimensões e não formem um grupo adimensional entre si (em geral, $\rho$, $V$ e um comprimento);
- combine cada uma das outras com as repetidas, com expoentes que zerem $M$, $L$ e $T$.

![Esfera de diâmetro D num escoamento uniforme de velocidade V, de um fluido com massa específica ρ e viscosidade μ. A força de arrasto F depende dessas quatro variáveis.](../figuras/esfera-variaveis.svg)

**Exemplo.** O arrasto $F$ numa esfera depende do diâmetro $D$, da velocidade $V$, de $\rho$ e de $\mu$. São $n = 5$ grandezas e $k = 3$ dimensões, então $5 - 3 = 2$ grupos. Com $\rho$, $V$ e $D$ repetidas:

$$\Pi_1 = \frac{F}{\rho V^2 D^2} \qquad \Pi_2 = \frac{\rho V D}{\mu} = Re$$

E o resultado é que $F/(\rho V^2 D^2) = \phi(Re)$: uma curva só, em vez de uma família de curvas para cada fluido e cada esfera. O primeiro grupo, com a área frontal no lugar de $D^2$, é o **coeficiente de arrasto** do tópico 9.

## Os grupos famosos

- **Reynolds**, $Re = \rho V L/\mu$: inércia sobre viscosidade. Manda em escoamentos em tubos e em torno de corpos submersos.
- **Froude**, $Fr = V/\sqrt{g L}$: inércia sobre gravidade. Manda quando há superfície livre: ondas de navios, vertedouros.
- **Mach**, $Ma = V/c$: velocidade sobre a do som. Manda quando a compressibilidade importa, acima de $Ma \approx 0{,}3$.
- **Euler**, $Eu = \Delta p/(\rho V^2)$: pressão sobre inércia.
