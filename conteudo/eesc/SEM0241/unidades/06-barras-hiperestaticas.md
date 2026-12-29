Uma barra presa nas duas pontas tem uma reação em cada parede e uma só equação de equilíbrio. O equilíbrio não basta: falta dizer como a barra **se deforma**.

![Barra com dois trechos de áreas diferentes, presa entre duas paredes, com uma força F aplicada na mudança de seção e as reações nas paredes.](../figuras/barra-escalonada.svg)

## A equação que falta
As paredes não se mexem. Então, o que um trecho estica, o outro encurta, e a soma é zero:

$$\frac{N_1 L_1}{E A_1} + \frac{N_2 L_2}{E A_2} = 0$$

$N$ é a força normal em cada trecho, positiva na tração. Com o equilíbrio, $N_1 - N_2 = F$, são duas equações para duas incógnitas. O roteiro é sempre este:
- equilíbrio;
- compatibilidade: a deformação que as ligações permitem;
- a lei do material, que liga as duas.

## Pela rigidez
Cada trecho é uma mola de rigidez $k = EA/L$. Os dois trechos estão ligados ao mesmo ponto, o do degrau, e se deslocam juntos. Por isso a força se divide **na proporção das rigidezes**:

$$N_1 = F\,\frac{k_1}{k_1 + k_2}$$

$$|N_2| = F\,\frac{k_2}{k_1 + k_2}$$

O trecho mais rígido, curto e grosso, leva a maior parte. Na torção, a conta é a mesma, com $k = G J_t/L$, em que $J_t$ é o momento de inércia à torção.

## Temperatura
Uma barra livre aquecida de $\Delta T$ cresce $\alpha\,\Delta T\,L$, sem tensão nenhuma. Presa, ela não cresce, e a parede precisa comprimi-la de volta. Numa barra de seção constante:

$$\sigma = E\,\alpha\,\Delta T$$

O comprimento e a área não entram: engrossar a barra não alivia a tensão, só aumenta a força na parede.

**Exemplo.** Na figura, $A_1 = 600\ \text{mm}^2$, $A_2 = 300\ \text{mm}^2$, $L_1 = L_2 = 200\ \text{mm}$ e $F = 90\ \text{kN}$. O trecho 1 tem o dobro da rigidez do trecho 2, então $N_1 = 60\ \text{kN}$, de tração, e $N_2 = -30\ \text{kN}$, de compressão. As tensões têm o mesmo módulo, $100\ \text{MPa}$: os dois trechos têm o mesmo comprimento e se deformam a mesma distância.
