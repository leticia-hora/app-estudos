Na superfície de um eixo há uma tensão normal $\sigma$, da flexão, e uma de cisalhamento $\tau$, da torção. Esses valores dependem da direção em que se olha: girando o elemento, as duas mudam. O **círculo de Mohr** mostra todas as direções de uma vez.

![À esquerda, um elemento com tensão normal de 80 MPa e cisalhamento de 30 MPa. À direita, o círculo de Mohr com centro em 40 MPa e raio de 50 MPa, que corta o eixo das tensões normais em 90 e em 10 negativo.](../figuras/circulo-de-mohr.svg)

## Como desenhar
- Marque o ponto X, com $(\sigma, \tau)$ da face transversal, e o ponto Y, com $(0, -\tau)$ da face longitudinal.
- O centro fica em $\sigma/2$, e o raio é a distância do centro até X:

$$R = \sqrt{\left(\frac{\sigma}{2}\right)^2 + \tau^2}$$

- Onde o círculo corta o eixo horizontal estão as **tensões principais**, e ali não há cisalhamento:

$$\sigma_{I,II} = \frac{\sigma}{2} \pm R$$

- O topo do círculo é a maior tensão de cisalhamento do plano, $\tau_{\text{máx}} = R$.

Um giro de $\theta$ no elemento é um giro de $2\theta$ no círculo: $\operatorname{tg}2\theta = 2\tau/\sigma$.

## Três casos para guardar
- **Tração pura:** $\sigma_I = \sigma$ e $\tau_{\text{máx}} = \sigma/2$, a $45°$.
- **Torção pura:** o centro fica na origem, com $\sigma_I = \tau$ e $\sigma_{II} = -\tau$, a $45°$ do eixo.
- **Flexão com torção:** o caso da figura, com uma principal de tração e outra de compressão.

![Um bastão frágil torcido quebra numa hélice a 45 graus; um bastão dúctil torcido quebra num plano perpendicular ao eixo.](../figuras/fratura-na-torcao.svg)

A torção pura mostra por que isso importa. Um giz torcido quebra numa hélice a $45°$: o material frágil cede à tração, e a tração máxima está nessa direção. Um aço dúctil torcido quebra num plano reto: ele cede ao cisalhamento, que é máximo na própria seção.

**Exemplo.** Com $\sigma = 80\ \text{MPa}$ e $\tau = 30\ \text{MPa}$, o centro fica em $40\ \text{MPa}$ e o raio é $R = \sqrt{40^2 + 30^2} = 50\ \text{MPa}$. As principais são $\sigma_I = 90\ \text{MPa}$ e $\sigma_{II} = -10\ \text{MPa}$, e $\tau_{\text{máx}} = 50\ \text{MPa}$. Como $\operatorname{tg}2\theta = 60/80$, a direção de $\sigma_I$ faz $\theta = 18{,}4°$ com o eixo.
