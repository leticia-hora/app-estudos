Três propriedades dizem "quanto fluido" há num volume, e elas aparecem em quase toda conta da disciplina.

- **Massa específica:** $\rho = m/V$, em $\text{kg/m}^3$. A água a 20 °C tem $\rho \approx 998\ \text{kg/m}^3$; nas contas, é comum usar $1000$.
- **Peso específico:** $\gamma = \rho g$, em $\text{N/m}^3$. É o peso por unidade de volume. Com $\rho = 1000$ e $g = 9{,}81\ \text{m/s}^2$, a água tem $\gamma = 9810\ \text{N/m}^3$.
- **Densidade relativa:** $S = \rho/\rho_{\text{água}}$, sem unidade, com a água de referência a 4 °C ($1000\ \text{kg/m}^3$). O mercúrio tem $S \approx 13{,}6$; um óleo leve, cerca de $0{,}85$.

![Três cubos com o mesmo volume, 1 litro: o de água tem 1,00 kg, o de óleo, 0,85 kg, e o de mercúrio, 13,6 kg. A densidade relativa de cada um é a razão entre as massas específicas, com a água como referência.](../figuras/massa-volume.svg)

Os nomes mudam de livro para livro. O Hibbeler chama $\rho$ de **densidade** e usa $S$ para a densidade relativa; outros livros escrevem $SG$ (*specific gravity*). Aqui, $\rho$ é a massa específica, como na maior parte dos livros brasileiros.

## Gases: a lei dos gases ideais

A massa específica de um líquido quase não muda com a pressão. A de um gás muda muito, e na maioria dos problemas ela sai da lei dos gases ideais:

$$p = \rho R T$$

Aqui $p$ é a pressão **absoluta**, $T$ é a temperatura em **kelvin** e $R$ é a constante do gás. Para o ar, $R = 287\ \text{J/(kg}\cdot\text{K)}$. Usar a pressão manométrica ou a temperatura em graus Celsius é o erro mais comum nessa conta.

**Exemplo.** O ar ao nível do mar na atmosfera padrão, com $p = 101{,}325\ \text{kPa}$ e $T = 15\ °\text{C} = 288{,}15\ \text{K}$:

$$\rho = \frac{p}{RT} = \frac{101\,325}{287 \cdot 288{,}15} \approx 1{,}225\ \text{kg/m}^3$$

Esse valor de $1{,}225\ \text{kg/m}^3$ volta muitas vezes na aerodinâmica.

## Juntando com a viscosidade

A viscosidade cinemática $\nu = \mu/\rho$ junta a unidade anterior com esta. Para a água a 20 °C, com $\mu = 1{,}002 \times 10^{-3}\ \text{Pa}\cdot\text{s}$ e $\rho = 998\ \text{kg/m}^3$, ela vale $\nu \approx 1{,}004 \times 10^{-6}\ \text{m}^2/\text{s}$.
