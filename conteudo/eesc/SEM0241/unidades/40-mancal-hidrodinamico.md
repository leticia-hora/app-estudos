Nenhuma bomba precisa levantar o eixo. Girando rápido o bastante, ele arrasta o óleo para baixo de si e flutua.

## A cunha de óleo
![Três posições do eixo: parado, encostado no fundo; na partida, mais à direita; e em regime, flutuando, deslocado para a esquerda.](../figuras/cunha-de-oleo.svg)

- **Parado:** o eixo encosta no fundo da bucha.
- **Partida:** quase sem óleo, ele sobe pela parede. É aqui que a bucha se gasta.
- **Em regime:** o óleo é arrastado para a parte estreita da folga, não cabe, e a pressão sobe. O eixo se levanta e passa para o outro lado.

A pressão precisa de três coisas: uma folga em cunha, movimento e viscosidade. No mancal axial, que segura a força ao longo do eixo, a cunha vem de segmentos um pouco inclinados:

![Disco do eixo deslizando sobre dois segmentos inclinados, com a pressão que sobe em cada um.](../figuras/mancal-axial.svg)

## A película mínima
![O eixo fora do centro, com a pressão do óleo embaixo e a película mínima à esquerda do fundo; na largura, a pressão é máxima no meio e zero nas bordas.](../figuras/pressao-no-mancal.svg)

Com o eixo no centro, a folga de cada lado é $c = \psi\,d/2$. A carga desce o centro de uma distância $e$, e no ponto mais apertado sobra:

$$h_0 = c - e$$

- Exija $h_0$ de pelo menos três vezes a rugosidade das superfícies.
- A pressão máxima fica perto de três vezes a média.
- Nas bordas, o óleo vaza, e a pressão é zero. Um rasgo na parte carregada faz o mesmo: o furo de óleo fica do outro lado.

## Os gráficos do mancal
A teoria junta tudo em números sem unidade. Entre com $h_0/c$ e com a largura $b/d$. O primeiro gráfico dá a viscosidade de que o mancal precisa:

![Gráfico do número eta omega sobre p psi ao quadrado contra a película mínima relativa, com uma curva para cada largura.](../figuras/grafico-da-viscosidade.svg)

O segundo dá o atrito:

![Gráfico do atrito dividido pela folga relativa contra a película mínima relativa, com uma curva para cada largura.](../figuras/grafico-do-atrito.svg)

O mancal mais largo vaza menos pelas bordas e sustenta a mesma carga com um óleo mais fino.

**Exemplo.** O eixo de $100\ \text{mm}$, a $900\ \text{rpm}$, com $b = 80\ \text{mm}$, $p = 1{,}25\ \text{MPa}$ e $\psi = 0{,}0012$, tem $c = 60\ \mu\text{m}$. Com $5\ \mu\text{m}$ de rugosidade, $h_0 = 15\ \mu\text{m}$ e $h_0/c = 0{,}25$. Os gráficos dão $0{,}47$ e $2{,}5$. Então $\eta = 0{,}47 \times 1{,}25 \times 10^6 \times 0{,}0012^2/94{,}2 = 0{,}009$ Pa·s e $\mu = 2{,}5 \times 0{,}0012 = 0{,}003$.
