Uma tração constante somada ao ciclo mantém a trinca aberta: com ela, a peça aguenta menos amplitude. O diagrama de Goodman junta a média e a variação numa conta só.

## O diagrama simplificado

![Diagrama de Goodman com a tensão média no eixo horizontal e a maior tensão no vertical: a reta do limite vai do limite de fadiga da peça, no eixo vertical, até o escoamento, na reta a 45 graus; a reta de inclinação k sai da origem e cruza o limite em S Fk.](../figuras/goodman.svg)

- Sem média ($k \to \infty$), o limite é o da peça, $S'_{Fa}$.
- Sem variação ($k = 1$), o limite é o estático: o escoamento $S_e$ no material dúctil e a ruptura $S_{rt}$ no frágil.
- Entre os dois, uma reta.
- Os ciclos de mesmo $k$ ficam numa reta que sai da origem. Onde ela cruza a do limite está o **limite de fadiga para aquele ciclo**, $S_{Fk}$.

A semelhança de triângulos dá:

$$S_{Fk} = \frac{S'_{Fa}}{1 - \dfrac{1}{k}\left(1 - \dfrac{S'_{Fa}}{S_e}\right)}$$

Confira os extremos: $k \to \infty$ dá $S'_{Fa}$, e $k = 1$ dá $S_e$. A peça tem vida infinita se a maior tensão do ciclo, $S_m$, ficar abaixo de $S_{Fk}$.

## O diagrama de Smith

![Diagrama de Smith: a linha da tensão máxima e a da mínima em função da média, com a faixa entre elas fechando na ruptura e cortada no escoamento.](../figuras/smith.svg)

O de Smith traça a máxima e a mínima em função da média. A faixa entre as linhas é a variação que o material aguenta: ela fecha na ruptura e é cortada no escoamento, porque a peça não deve se deformar. O simplificado guarda só o lado da maior tensão, com retas.

## Outros critérios

![Amplitude em função da média: a reta de Soderberg até o escoamento, a de Goodman até a ruptura e a parábola de Gerber até a ruptura.](../figuras/criterios-de-media.svg)

- **Soderberg:** reta até o escoamento, o mais conservador. É o que a conta acima faz quando usa $S_e$.
- **Goodman:** reta até a ruptura.
- **Gerber:** parábola até a ruptura, a que passa mais perto dos ensaios.

**Exemplo.** A peça da unidade 13 tem $S'_{Fa} = 140\ \text{MPa}$ e $\sigma_e = 360\ \text{MPa}$. No ciclo com $k = 3$:

$$S_{Fk} = \frac{140}{1 - \frac{1}{3}\left(1 - \frac{140}{360}\right)}$$

Dá $S_{Fk} \approx 176\ \text{MPa}$. A maior tensão daquele ciclo era $47{,}7\ \text{MPa}$: a peça passa com folga.
