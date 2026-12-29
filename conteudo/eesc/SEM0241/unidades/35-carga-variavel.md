Um guindaste sobe carregado e desce vazio. Uma máquina-ferramenta desbasta com força e acaba com pouca. O rolamento sente todas as cargas do ciclo, e a conta da vida pede uma só: a **carga média**.

## A média que gasta igual
![Gráfico da carga contra o número de rotações, com três degraus e a linha da carga média, mais perto do degrau alto.](../figuras/ciclo-de-carga.svg)

Cada trecho do ciclo tem uma carga $F_i$ e um número de rotações $u_i$:

$$F_m = \sqrt[3]{\frac{\sum F_i^3\,u_i}{\sum u_i}}$$

Por causa do cubo, os picos pesam muito mais que os trechos leves. A média simples erra contra a segurança.

## Rotações, e não tempo
O dano se conta por volta. Se a rotação muda ao longo do ciclo, o tempo não serve de peso:

$$u_i = n_i\,t_i$$

Um trecho rápido dá mais voltas no mesmo tempo. No fim, para passar a vida para horas, use a rotação média do ciclo, $n_m = \sum u_i/\sum t_i$.

## Quando a carga sobe em rampa
![Carga que sobe em linha reta de um mínimo a um máximo e desce, com a carga média a dois terços da rampa.](../figuras/rampa-de-carga.svg)

$$F_m = \frac{F_{\text{mín}} + 2F_{\text{máx}}}{3}$$

A fórmula vale para a carga que varia em linha reta com as rotações. Ela arredonda um pouco para cima, a favor da segurança.

## E a força axial?
- Se $F_a$ e $F_r$ mudam na mesma razão, faça a média de cada uma e depois a carga equivalente.
- Se a razão muda, calcule $P$ em cada trecho e faça a média dos $P$.

**Exemplo.** Um ciclo tem $10\ \text{kN}$ a $300\ \text{rpm}$, por 20 s, e $6\ \text{kN}$ a $900\ \text{rpm}$, por 40 s. São 100 e 600 rotações. $F_m = \sqrt[3]{(10^3 \times 100 + 6^3 \times 600)/700} = 6{,}9\ \text{kN}$, e $n_m = 700\ \text{rpm}$. Com o tempo no lugar das rotações, daria $7{,}8\ \text{kN}$: 13% a mais.
