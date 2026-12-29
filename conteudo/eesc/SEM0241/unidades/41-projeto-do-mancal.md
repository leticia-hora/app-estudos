O óleo depende da temperatura, a temperatura depende do atrito, e o atrito, do óleo. O projeto entra nesse círculo por uma escolha e fecha com uma conferência.

![Fluxo do projeto do mancal: medidas, gráfico, temperatura, óleo e a conferência, que volta às medidas se não passar.](../figuras/fluxo-do-mancal.svg)

## As escolhas
- **Largura:** $b$ de 0,8 a 1,5 vez $d$ nas tabelas da disciplina; os mancais mais novos usam de 0,4 a 1. Num mancal largo demais, o eixo flexionado encosta nas bordas.
- **Pressão média:** de 0,8 a 1,5 MPa em motores elétricos, turbinas e redutores. Nos motores a diesel, de 6 a 15.
- **Folga relativa:** $\psi$ de 0,0008 a 0,0014 com carga alta e rotação média; mais, se a rotação é alta.
- **Material:** metal patente, uma liga macia de estanho ou de chumbo, numa casca de aço. Ele aguenta o toque da partida e engole a sujeira sem riscar o eixo.

## O calor
![O calor gerado cai quando o óleo esquenta, e o retirado pelo ar sobe; o mancal trabalha onde os dois se cruzam.](../figuras/calor-do-mancal.svg)

O atrito vira calor, $P_{at} = \mu\,F\,v$. Sem óleo circulando, ele sai pela caixa, e a temperatura do óleo é:

$$T = T_{ar} + \frac{\mu\,p\,v}{\alpha}$$

O $\alpha$ é contado na área $b\,d$: perto de 150 W/(m²·°C) num mancal leve e de 430 num pesado, com muito ferro em volta, em ar parado.

Se passar de uns 80 °C, faça o óleo circular e esfriar fora, com a vazão:

$$q = \frac{P_{at}}{\rho\,c_p\,\Delta T}$$

Num óleo, $\rho\,c_p$ vale perto de 1,7 J por cm³ e por °C.

## Na partida e na parada
Quando $h_0$ cai até a altura da rugosidade, as pontas se tocam. O gráfico da viscosidade dá a rotação em que isso acontece.
- **Na partida,** o óleo frio é grosso, e o eixo descola em rotação baixa.
- **Na parada,** o óleo quente é fino, e o toque começa em rotação bem mais alta.

**Exemplo.** No eixo de $100\ \text{mm}$ a $900\ \text{rpm}$, com $p = 1{,}25\ \text{MPa}$ e $\mu = 0{,}003$, a velocidade é $4{,}71\ \text{m/s}$. Com $\alpha = 430$ e o ar a 25 °C, $T = 25 + 41 = 66$ °C. O gráfico pediu $0{,}009$ Pa·s, ou 10,3 mm²/s. A 66 °C, o VG 22 tem 9,4: é pouco. O VG 32 tem 12,6 e serve. Com ele, o atrito sobe um pouco, e o mancal se equilibra em 69 °C, o ponto da figura.
