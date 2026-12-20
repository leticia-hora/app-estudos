Uma força harmônica $F(t) = F_0\cos\omega t$ age numa massa presa a uma mola. A equação do movimento passa a ter um lado direito:

$$m\ddot x + kx = F_0\cos\omega t$$

![Bloco de massa m preso a uma parede por uma mola k e um amortecedor c, empurrado por uma força harmônica F0 cos omega t.](../figuras/massa-mola-forca.svg)

A resposta é a soma de duas partes: a vibração livre, na frequência natural, que depende das condições iniciais, e a resposta **permanente**, na frequência da força. Com algum amortecimento, a livre some com o tempo, e sobra a permanente. Tentando $x_p = X\cos\omega t$:

$$X = \frac{F_0}{k - m\omega^2} = \frac{\delta_{\text{est}}}{1 - r^2}$$

$$\delta_{\text{est}} = \frac{F_0}{k}, \qquad r = \frac{\omega}{\omega_n}$$

$\delta_{\text{est}}$ é a deflexão que a força causaria se fosse aplicada devagar, e $r$ é a **razão de frequências**. A razão $X/\delta_{\text{est}} = 1/(1 - r^2)$ diz quantas vezes a vibração é maior que a deflexão estática. Algumas provas escrevem $\Omega$ para a frequência da força.

## Os três regimes
- $r < 1$ (força lenta): $X$ é positivo, e a massa vibra **em fase** com a força. Para $r \to 0$, $X \to \delta_{\text{est}}$: a força quase estática só deforma a mola.
- $r = 1$ (**ressonância**): o denominador zera. Sem amortecimento, a amplitude cresce linearmente com o tempo, sem limite: $x_p = \dfrac{\delta_{\text{est}}\,\omega_n t}{2}\operatorname{sen}\omega_n t$.
- $r > 1$ (força rápida): $X$ é negativo, e a massa vibra **em oposição** à força (fase de $180°$). Para $r$ grande, $X \to 0$: a massa não consegue acompanhar a força.

Nas contas, use o módulo, $|X| = \delta_{\text{est}}/|1 - r^2|$, e lembre de que lado da ressonância o sistema está.

**Exemplo.** Uma força de $200\ \text{N}$ a $15\ \text{rad/s}$ age numa massa de $100\ \text{kg}$ com $k = 40\ \text{kN/m}$. Com $\omega_n = 20\ \text{rad/s}$, $r = 0{,}75$ e $\delta_{\text{est}} = 5\ \text{mm}$:

$$X = \frac{5}{1 - 0{,}75^2} \approx 11{,}4\ \text{mm}$$

em fase com a força.

## Batimento

Quando $r$ está perto de 1 e o sistema parte do repouso, a soma da resposta livre com a permanente dá um **batimento**: a vibração, na frequência média, tem amplitude que sobe e desce devagar, com o período $2\pi/|\omega_n - \omega|$ (unidade 04). Na ressonância exata, o batimento vira o crescimento linear.
