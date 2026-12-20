Toda prova de N graus de liberdade tem uma pergunta curta sobre modos: onde empurrar, onde medir, onde pôr um atuador. A resposta sai sempre da forma dos modos.

## Três massas entre duas paredes

![Três massas iguais m ligadas por quatro molas iguais k, entre duas paredes. Abaixo, os três modos: no modo 1, as três massas vão para o mesmo lado, a do meio mais que as outras; no modo 2, as das pontas vão para lados opostos e a do meio fica parada, num nó; no modo 3, as das pontas vão para um lado e a do meio para o outro.](../figuras/tres-massas.svg)

Com três massas iguais $m$ e quatro molas iguais $k$:

$$[k] = k\begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}$$

e $[m] = m\,[I]$. As frequências são $\omega^2 = (2 - \sqrt2)k/m$, $2k/m$ e $(2 + \sqrt2)k/m$, e os modos, $\{1;\ \sqrt2;\ 1\}$, $\{1;\ 0;\ -1\}$ e $\{1;\ -\sqrt2;\ 1\}$.

Com $m = 1\ \text{kg}$ e $k = 1000\ \text{N/m}$: $\omega_1 = 24{,}2$, $\omega_2 = 44{,}7$ e $\omega_3 = 58{,}4\ \text{rad/s}$. No modo 2, a massa do meio fica parada: ela está num **nó** desse modo.

## Onde empurrar

Uma força num ponto excita cada modo na proporção do deslocamento do modo naquele ponto. A conta é a **força modal**, $\{X\}^{(i)T}\{F\}$: com a força só na massa $j$, ela vale $X_j^{(i)}F$. Um empurrão na massa do meio não excita o modo 2, porque $X_2^{(2)} = 0$: o sistema responde só nos modos 1 e 3. Um empurrão na massa da ponta excita os três.

## Onde medir

Um sensor num nó não vê aquele modo. Um acelerômetro na massa do meio mostra, no espectro, só $\omega_1$ e $\omega_3$: "a frequência que falta" está lá, mas o sensor está no nó dela. Para medir todos os modos, ponha o sensor num ponto que não seja nó de nenhum.

## Onde pôr um atuador (ou um amortecedor)

Para controlar uma faixa de frequências, o atuador vai onde os modos daquela faixa têm deslocamento grande, longe dos nós deles. Num nó, ele não faz nada naquele modo.

## Quando a estrutura muda

- Mais rigidez (uma mola a mais) não baixa nenhuma frequência natural; mais massa não sobe nenhuma.
- Uma mola que se rompe baixa as frequências. Se era o que prendia o sistema ao chão, a primeira vai a zero (unidade 21).
- Num sistema simétrico, os modos são simétricos ou antissimétricos. Uma força simétrica não excita os antissimétricos, e vice-versa.
