## A equação do movimento

![À esquerda, um bloco de massa m desliza sem atrito, preso a uma parede por uma mola de rigidez k; a coordenada x mede o deslocamento a partir do equilíbrio. À direita, a mesma massa pendurada numa mola vertical: no equilíbrio, a mola já está esticada da deflexão estática delta est, e x é medido a partir daí.](../figuras/massa-mola.svg)

Desloque o bloco de $x$ a partir do equilíbrio. A mola puxa de volta com $kx$, e a segunda lei de Newton dá

$$m\ddot x + kx = 0$$

A solução é harmônica:

$$\begin{aligned} x(t) &= x_0\cos\omega_n t + \frac{\dot x_0}{\omega_n}\operatorname{sen}\omega_n t \\ &= A_0\operatorname{sen}(\omega_n t + \phi_0) \end{aligned}$$

com $x_0$ e $\dot x_0$, o deslocamento e a velocidade iniciais, e

$$\omega_n = \sqrt{\frac{k}{m}}, \qquad \operatorname{tg}\phi_0 = \frac{x_0\,\omega_n}{\dot x_0}$$

$$A_0 = \sqrt{x_0^2 + \left(\frac{\dot x_0}{\omega_n}\right)^2}$$

A **frequência natural** $\omega_n$ só depende de $k$ e de $m$: não depende de como o movimento começou. Em hertz, $f_n = \omega_n/2\pi$; o **período natural** é $\tau_n = 2\pi/\omega_n$. Mais rigidez aumenta a frequência; mais massa diminui.

## Massa pendurada: a gravidade só muda o equilíbrio

Pendure a massa numa mola vertical. No equilíbrio, a mola já está esticada da **deflexão estática** $\delta_{\text{est}}$, com $k\,\delta_{\text{est}} = mg$. Medindo $x$ a partir desse equilíbrio, o peso e a parte da força da mola que o equilibra se cancelam, e sobra a mesma equação $m\ddot x + kx = 0$. Por isso a gravidade pode ser deixada de lado quando a coordenada parte do equilíbrio estático.

A deflexão estática dá a frequência natural sem precisar da massa e da rigidez separadas:

$$\omega_n = \sqrt{\frac{k}{m}} = \sqrt{\frac{g}{\delta_{\text{est}}}}$$

**Exemplo.** Um tanque cheio sobre uma plataforma faz a plataforma afundar $4\ \text{mm}$. A frequência natural vertical é

$$f_n = \frac{1}{2\pi}\sqrt{\frac{9{,}81}{0{,}004}} \approx 7{,}88\ \text{Hz}$$

Quanto mais macio o apoio (mais deflexão), mais baixa a frequência.

## Medir a massa pelo período

Se a massa ou a rigidez de uma estrutura não forem conhecidas, dá para descobri-las acrescentando uma massa conhecida $\Delta m$ e medindo os dois períodos, $\tau_1 = 2\pi\sqrt{m/k}$ e $\tau_2 = 2\pi\sqrt{(m + \Delta m)/k}$. A razão elimina $k$:

$$\left(\frac{\tau_2}{\tau_1}\right)^2 = \frac{m + \Delta m}{m}$$

## O análogo elétrico

![Circuito em série com um indutor L, um resistor R e um capacitor C; a carga q circula pela malha.](../figuras/circuito-rlc.svg)

Um circuito com indutância $L$, resistência $R$ e capacitância $C$ em série obedece a $L\ddot q + R\dot q + q/C = 0$, a mesma forma de $m\ddot x + c\dot x + kx = 0$, com a carga $q$ no papel do deslocamento. A indutância faz o papel da massa, a resistência o do amortecedor, e $1/C$ o da rigidez. Sem resistência, a carga oscila com $\omega_n = 1/\sqrt{LC}$.
