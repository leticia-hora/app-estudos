O ensaio de tração tem uma tensão só. A superfície do eixo tem duas, $\sigma$ e $\tau$. Um **critério de resistência** transforma as duas em uma tensão equivalente, que se compara com a do ensaio. As aulas a chamam de **tensão de confronto**, $\sigma^*$.

![No plano das tensões principais, a elipse de von Mises envolve o hexágono de Tresca; os dois se tocam nos vértices do hexágono, e a maior diferença, de 15 por cento, está no cisalhamento puro.](../figuras/criterios-de-resistencia.svg)

## Três critérios
- **Máxima tensão normal,** para materiais frágeis: a peça rompe quando $\sigma_I$ chega à ruptura.
- **Máxima tensão tangencial (Tresca),** para dúcteis: a peça escoa quando $\tau_{\text{máx}}$ chega à do ensaio de tração no escoamento, $\sigma_e/2$.
- **Máxima energia de distorção (von Mises),** para dúcteis: a peça escoa quando a energia que muda a forma chega à do ensaio.

No eixo, com flexão e torção:

$$\sigma^*_{\text{Tresca}} = \sqrt{\sigma^2 + 4\tau^2}$$

$$\sigma^*_{\text{Mises}} = \sqrt{\sigma^2 + 3\tau^2}$$

Os ensaios com metais dúcteis ficam mais perto de von Mises, que é o critério das aulas. Tresca fica sempre do lado seguro, no máximo $15\%$ acima.

No cisalhamento puro, $\sigma^* = \tau\sqrt3$. Então o escoamento ao cisalhamento vale:

$$\tau_e = \frac{\sigma_e}{\sqrt3} \approx 0{,}577\,\sigma_e$$

## Como usar
- Calcule $\sigma$ e $\tau$ **no mesmo ponto** da seção.
- Junte as duas em $\sigma^*$.
- Compare com a tensão admissível do material: $\sigma^* \le \sigma_{adm}$.

O cisalhamento entra com o fator 3, mas a raiz amortece: um $\tau$ igual a um terço de $\sigma$ aumenta $\sigma^*$ em só $15\%$.

**Exemplo.** Na seção crítica da unidade 04, $\sigma = 33{,}9\ \text{MPa}$ e $\tau = 23{,}9\ \text{MPa}$. Por von Mises, $\sigma^* = \sqrt{33{,}9^2 + 3 \times 23{,}9^2} \approx 53{,}5\ \text{MPa}$. Por Tresca, seriam $58{,}6\ \text{MPa}$, quase $10\%$ a mais. Num aço com $\sigma_e = 300\ \text{MPa}$, a segurança ao escoamento é $300/53{,}5 = 5{,}6$. Parece muito, mas a conta ainda não tem a fadiga nem os entalhes, que são o bloco P1.
