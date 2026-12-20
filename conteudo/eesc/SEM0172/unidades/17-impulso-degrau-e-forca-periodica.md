Nem toda força é uma senoide. As duas ferramentas para forças quaisquer são a **série de Fourier**, para as periódicas, e a **integral de convolução**, para as que não se repetem.

## Força periódica

Uma força que se repete com período $\tau$, mesmo com forma irregular (os golpes de uma prensa, a força de um motor a combustão), é uma soma de harmônicas nas frequências $\omega$, $2\omega$, $3\omega$…, com $\omega = 2\pi/\tau$:

$$\begin{aligned} F(t) = \frac{a_0}{2} + \sum_{j=1}^{\infty}\big(&a_j\cos j\omega t \\ &+ b_j\operatorname{sen} j\omega t\big) \end{aligned}$$

Como o sistema é linear, a resposta permanente é a soma das respostas a cada harmônica, cada uma com o seu fator de amplificação, calculado com $r_j = j\omega/\omega_n$. A harmônica cuja frequência cai perto da frequência natural é a que domina a resposta, mesmo que seja pequena na força.

## Impulso

![À esquerda, um impulso curto, uma força grande que dura muito pouco, e a resposta: uma oscilação amortecida que começa do zero com velocidade inicial. À direita, uma força constante aplicada de repente, um degrau, e a resposta sem amortecimento: o deslocamento oscila entre zero e duas vezes a deflexão estática.](../figuras/impulso-degrau.svg)

Uma força muito grande que dura muito pouco, como uma martelada, entrega um **impulso** $\tilde F = \int F\,dt$, em N·s. Pela quantidade de movimento, a massa sai do repouso com $\dot x(0^+) = \tilde F/m$, e o resto é vibração livre (unidade 10):

$$x(t) = \tilde F\,g(t)$$

$$g(t) = \frac{e^{-\zeta\omega_n t}}{m\,\omega_d}\operatorname{sen}\omega_d t$$

$g(t)$ é a **resposta ao impulso unitário**.

**Exemplo.** Uma martelada de $0{,}5\ \text{N}\cdot\text{s}$ atinge uma massa de $2\ \text{kg}$ presa a uma mola de $800\ \text{N/m}$, sem amortecimento. A massa sai com $\dot x = 0{,}25\ \text{m/s}$, e, com $\omega_n = 20\ \text{rad/s}$, o deslocamento máximo é $\tilde F/(m\omega_n) = 12{,}5\ \text{mm}$.

## A integral de convolução

Uma força qualquer pode ser vista como uma sequência de impulsos $F(\tau)\,d\tau$, um em cada instante $\tau$. Somando as respostas a todos eles (superposição), sai a **integral de convolução**, ou de Duhamel:

$$x(t) = \int_0^t F(\tau)\,g(t - \tau)\,d\tau$$

## Degrau: a força aplicada de repente

Para uma força constante $F_0$ aplicada de repente em $t = 0$, a convolução dá, sem amortecimento,

$$x(t) = \frac{F_0}{k}\left(1 - \cos\omega_n t\right)$$

O deslocamento oscila entre 0 e $2F_0/k$: uma carga aplicada de repente deforma **o dobro** do que a mesma carga aplicada devagar. Com amortecimento, a oscilação decai, e o máximo fica entre $F_0/k$ e $2F_0/k$.
