Para escolher o rolamento, é preciso a carga equivalente. Para a carga equivalente, é preciso o rolamento. O círculo se quebra com um chute bem dado e uma verificação.

![Fluxo da seleção: cargas e vida pedida, C mínimo com P igual à radial, escolha no catálogo, verificação da vida, da carga estática e da rotação; se não passa, volta à escolha.](../figuras/fluxo-da-selecao.svg)

## O primeiro chute
- **Cargas de cálculo:** multiplique as teóricas por um fator $f$, de 1 a 3, conforme os choques e a incerteza.
- **Vida:** passe as horas pedidas para milhões de rotações.
- **Relação necessária,** com $a_{23} = 1$:

$$\frac{C}{P} = \left(\frac{L}{a_1}\right)^{1/p}$$

- **Capacidade:** com $P = F_r$, ache $C_{\text{mín}}$ e procure um rolamento com pelo menos 10% a mais, no diâmetro do eixo.

## A verificação
Com o rolamento em mãos, refaça com os valores dele:
- **Vida:** $X$, $Y$, $P$, a viscosidade, $a_{23}$ e a vida ajustada.
- **Carga estática:** $P_0 = X_0F_r + Y_0F_a$, nunca menor que $F_r$, e $C_0 \ge s_0\,P_0$. O $s_0$ vai de 0,5 a 2 nas esferas e de 1 a 3,5 nos rolos, e cresce com os choques. É ela que manda quando o eixo gira devagar ou fica parado sob carga.
- **Rotação:** abaixo do limite do catálogo.
- **Atrito:** $M = 0{,}5\,\mu\,P\,d$, com $\mu$ de 0,001 a 0,002. Vale para $P$ perto de um décimo de $C$.

## Se não passar
![Quatro rolamentos com o mesmo furo de 40 mm e séries cada vez mais pesadas: o diâmetro externo, a largura e a capacidade crescem.](../figuras/series-do-rolamento.svg)

- **Mude de série:** com o mesmo furo, um rolamento maior por fora leva mais carga. O eixo não muda.
- **Melhore a lubrificação:** só corrige diferenças pequenas.
- **Troque esferas por rolos,** se a rotação deixar.
- **Aumente o eixo:** é o último recurso.

**Exemplo.** Um eixo de $40\ \text{mm}$ gira a $1000\ \text{rpm}$ com $3\ \text{kN}$ radiais, e a máquina pede $12\,000\ \text{h}$. Com $f = 1{,}2$, $P = 3{,}6\ \text{kN}$. São 720 milhões de rotações, $C/P = 8{,}96$ e $C_{\text{mín}} = 32{,}3\ \text{kN}$. Com os 10%, $35{,}5\ \text{kN}$. O da figura com $32{,}5\ \text{kN}$ fica curto; o de $42\ \text{kN}$ serve e dura $26\,500\ \text{h}$.
