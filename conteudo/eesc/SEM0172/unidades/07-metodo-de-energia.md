Sem amortecimento, a energia total se conserva. A energia cinética $T$ e a potencial $U$ trocam de valor, mas a soma não muda:

$$\begin{aligned} T + U &= \text{constante} \\ \frac{d}{dt}(T + U) &= 0 \end{aligned}$$

Derivar a energia no tempo é outro jeito de chegar à equação do movimento, muitas vezes mais rápido que desenhar o diagrama de corpo livre, porque as forças de vínculo não aparecem.

**Exemplo.** No massa-mola, $T = \tfrac12 m\dot x^2$ e $U = \tfrac12 kx^2$. Então $\tfrac{d}{dt}(T + U) = (m\ddot x + kx)\,\dot x = 0$, e, como $\dot x$ não é sempre zero, $m\ddot x + kx = 0$.

## O método de Rayleigh

No movimento harmônico, quando a massa passa pelo equilíbrio, $U = 0$ e $T$ é máxima; nos extremos, $T = 0$ e $U$ é máxima. Logo,

$$T_{\text{máx}} = U_{\text{máx}}$$

Com $x = X\operatorname{sen}\omega_n t$, a velocidade máxima é $\omega_n X$. No massa-mola, $\tfrac12 m(\omega_n X)^2 = \tfrac12 kX^2$, e volta $\omega_n = \sqrt{k/m}$. A vantagem aparece em sistemas com várias peças, em que é mais fácil escrever as energias do que as forças.

## Um cilindro que rola

![Cilindro de massa m e raio R que rola sem escorregar num piso horizontal, com uma mola de rigidez k presa ao eixo dele e a uma parede. O eixo se desloca x, e o cilindro gira de x sobre R.](../figuras/cilindro-rolando.svg)

Um cilindro maciço de massa $m$ e raio $R$ rola sem escorregar, preso pelo eixo a uma mola $k$. O eixo anda $x$, e o cilindro gira $x/R$:

$$\begin{aligned} T &= \frac12 m\dot x^2 + \frac12\left(\frac{mR^2}{2}\right)\left(\frac{\dot x}{R}\right)^2 \\ &= \frac12\left(\frac32 m\right)\dot x^2 \\ U &= \frac12 kx^2 \end{aligned}$$

A massa equivalente é $\tfrac32 m$, e $\omega_n = \sqrt{2k/(3m)}$. A rotação deixa o sistema mais lento do que se o cilindro deslizasse sem atrito.

## A massa da mola

Uma mola de massa $m_s$ também tem energia cinética. Supondo que a velocidade de cada pedaço da mola cresça em linha reta, de zero no apoio até $\dot x$ na ponta, a energia cinética da mola é $\tfrac12(m_s/3)\dot x^2$. Então

$$\omega_n = \sqrt{\frac{k}{m + m_s/3}}$$

Um terço da massa da mola se soma à massa que vibra. Para uma mola leve, a correção é pequena; para uma mola pesada ou uma massa pequena, ela importa.
