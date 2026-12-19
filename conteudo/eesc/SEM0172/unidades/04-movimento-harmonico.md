O movimento harmônico é o mais simples dos movimentos periódicos, e é o de todo sistema linear sem amortecimento que vibra livre:

$$x(t) = A\operatorname{sen}(\omega t + \phi)$$

- $A$ é a **amplitude**, o maior deslocamento a partir do equilíbrio;
- $\omega$ é a **frequência circular**, em rad/s;
- $\phi$ é o **ângulo de fase**, que diz onde o movimento está em $t = 0$.

## Período e frequência

O movimento se repete a cada **período** $\tau = 2\pi/\omega$, em segundos. A **frequência** é o número de ciclos por segundo, em hertz:

$$f = \frac{1}{\tau} = \frac{\omega}{2\pi}$$

Para máquinas, a rotação costuma vir em rpm (rotações por minuto), e $\omega = 2\pi n/60$. Uma máquina a $1500\ \text{rpm}$ gira a $25\ \text{Hz}$, ou $157{,}1\ \text{rad/s}$. Confundir rad/s, Hz e rpm é o erro mais comum nas provas.

## O vetor girante

![Um vetor de comprimento A gira no sentido anti-horário com velocidade angular omega. O ângulo dele com o eixo horizontal, num instante t, é omega t. A projeção vertical do vetor é x igual a A seno de omega t, desenhada ao lado como uma senoide no tempo.](../figuras/fasor.svg)

O movimento harmônico é a projeção de um vetor de comprimento $A$ que gira com velocidade angular $\omega$. Derivando:

$$\begin{aligned} \dot x &= \omega A\cos(\omega t + \phi) \\ \ddot x &= -\omega^2 A\operatorname{sen}(\omega t + \phi) = -\omega^2 x \end{aligned}$$

- a velocidade tem amplitude $\omega A$ e está $90°$ adiantada em relação ao deslocamento;
- a aceleração tem amplitude $\omega^2 A$ e é oposta ao deslocamento.

A relação $\ddot x = -\omega^2 x$ é a marca do movimento harmônico: a aceleração é proporcional ao deslocamento e aponta para o equilíbrio.

**Exemplo.** Uma peça vibra a $1500\ \text{rpm}$ com amplitude de $0{,}2\ \text{mm}$. Com $\omega = 157{,}1\ \text{rad/s}$, a velocidade máxima é $\omega A \approx 0{,}0314\ \text{m/s}$, e a aceleração máxima, $\omega^2 A \approx 4{,}93\ \text{m/s}^2$, meio $g$.

## Somar duas harmônicas de mesma frequência

Uma combinação de seno e cosseno de mesma frequência é ainda uma harmônica:

$$\begin{aligned} &C_1\cos\omega t + C_2\operatorname{sen}\omega t \\ &= A\cos(\omega t - \phi) \end{aligned}$$

$$A = \sqrt{C_1^2 + C_2^2}, \qquad \operatorname{tg}\phi = \frac{C_2}{C_1}$$

É assim que a resposta livre de um sistema, escrita com as duas constantes das condições iniciais, vira uma amplitude e uma fase.

## Batimento

Duas harmônicas de frequências próximas, $\omega$ e $\omega + \Delta\omega$, somadas, dão uma vibração na frequência média, com uma amplitude que sobe e desce devagar, na frequência $\Delta\omega$. É o **batimento**: ele se ouve em dois motores quase sincronizados e aparece num sistema forçado perto da ressonância (unidade 12).
