Com $B$ a energia, o teorema de transporte vira a primeira lei da termodinâmica para um volume de controle. É ela que entra quando há bomba, turbina, ventilador ou perdas, que Bernoulli não aceita.

## A forma geral

Em regime permanente, com uma entrada 1 e uma saída 2:

$$\dot Q - \dot W_{\text{eixo}} = \dot m \left[ (h_2 - h_1) + \frac{V_2^2 - V_1^2}{2} + g (z_2 - z_1) \right]$$

com $h$ a entalpia, $\dot Q$ o calor que entra e $\dot W_{\text{eixo}}$ o trabalho de eixo que sai (o de uma bomba entra, então é negativo).

## A forma em cargas

![Uma bomba leva água de um reservatório baixo, ponto 1 na superfície, para um reservatório alto, ponto 2 na superfície, uma altura Delta z acima. A tubulação tem perdas h_L. A bomba fornece a carga h_b.](../figuras/bomba.svg)

Para um líquido, dividindo tudo por $\dot m g$:

$$\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_b = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_t + h_L$$

- $h_b$: a carga que a bomba entrega ao fluido;
- $h_t$: a carga que a turbina tira do fluido;
- $h_L$: a **perda de carga**, a energia mecânica que o atrito vira calor (tópico 6).

Sem bomba, turbina e perdas, sobra Bernoulli.

## Potência e rendimento

A potência que o fluido recebe ou entrega é $\gamma Q h$. O rendimento $\eta$ entra de um jeito na bomba e de outro na turbina:
- **bomba:** o motor entrega mais do que o fluido recebe, $\dot W_{\text{eixo}} = \gamma Q h_b/\eta$;
- **turbina:** o eixo recebe menos do que o fluido entrega, $\dot W_{\text{eixo}} = \eta\, \gamma Q h_t$.

Trocar os dois é uma armadilha clássica de prova.

**Exemplo.** Uma bomba leva $0{,}02\ \text{m}^3/\text{s}$ de água a um reservatório $30\ \text{m}$ acima, com $5\ \text{m}$ de perdas. Entre as duas superfícies livres, a pressão e a velocidade se cancelam, e $h_b = 30 + 5 = 35\ \text{m}$. A potência entregue ao fluido é $9810 \cdot 0{,}02 \cdot 35 = 6867\ \text{W}$; com $\eta = 0{,}75$, o motor precisa de

$$\dot W_{\text{eixo}} = \frac{6867}{0{,}75} = 9156\ \text{W} \approx 9{,}16\ \text{kW}$$
