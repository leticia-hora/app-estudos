A fórmula da vida pede uma carga só, mas o rolamento costuma receber duas: a radial, $F_r$, e a axial, $F_a$. A **carga equivalente** é a radial que gastaria o rolamento do mesmo jeito.

## Radial com axial
$$P = X\,F_r + Y\,F_a$$

- Os fatores $X$ e $Y$ e o limite $e$ vêm do catálogo.
- Se $F_a/F_r \le e$, a axial é pequena e não conta: $P = F_r$.
- Nunca use $P$ menor que $F_r$.

No rígido de esferas, $e$ e $Y$ dependem de $F_a/C_0$, em que $C_0$ é a **capacidade estática**. Por isso é preciso ter um rolamento em mãos para calcular $P$. No de rolos cônicos, eles são fixos para cada tamanho.

## A axial que o rolamento cria
![Rolamento de rolos cônicos em corte: a força radial do eixo aperta o rolo no anel inclinado, e a reação tem uma parte axial que empurra o eixo.](../figuras/forca-axial-induzida.svg)

Nos rolamentos de pista inclinada, a força radial sozinha já empurra o eixo de lado. É a **força induzida**, $S$:
- rolos cônicos: $S = \dfrac{0{,}5\,F_r}{Y}$;
- contato angular, com 40°: $S = 1{,}14\,F_r$.

Por isso eles vão aos pares, um contra o outro.

![Dois pares de rolos cônicos: em X, os rolamentos empurram o eixo para dentro; em O, para fora; em cada um, a força externa e o rolamento A, que a segura.](../figuras/montagem-x-e-o.svg)

Chame de A o rolamento que segura a força externa $K_a$, e de B o outro. Compare $S_B + K_a$ com $S_A$:
- **Se for maior:** $F_{aA} = S_B + K_a$ e $F_{aB} = S_B$.
- **Se for menor:** $F_{aA} = S_A$ e $F_{aB} = S_A - K_a$.

Quando o giro inverte, a força axial da engrenagem helicoidal também inverte, e os papéis de A e B trocam. Faça a conta nos dois sentidos.

**Exemplo.** Par de rolos cônicos em X, com $F_{rA} = 6$, $F_{rB} = 4$ e $K_a = 2\ \text{kN}$, $e = 0{,}37$, $X = 0{,}4$ e $Y = 1{,}6$ nos dois. As induzidas são $S_A = 1{,}88$ e $S_B = 1{,}25\ \text{kN}$. Como $1{,}25 + 2 = 3{,}25$ passa de $1{,}88$, $F_{aA} = 3{,}25$ e $F_{aB} = 1{,}25\ \text{kN}$. Em A, $3{,}25/6 = 0{,}54 > e$ e $P_A = 0{,}4 \times 6 + 1{,}6 \times 3{,}25 = 7{,}6\ \text{kN}$. Em B, $1{,}25/4 = 0{,}31 < e$ e $P_B = 4\ \text{kN}$.
