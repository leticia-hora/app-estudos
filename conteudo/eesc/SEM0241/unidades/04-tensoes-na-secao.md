Com os esforços da seção crítica, o próximo passo é transformá-los em tensões. Cada esforço distribui a tensão de um jeito, e é isso que diz qual ponto da seção sofre mais.

![Distribuição das tensões na seção circular: a força normal dá tensão uniforme; a flexão, linear, máxima nas fibras de fora; a torção, linear a partir do centro; a cortante, parabólica, máxima no centro.](../figuras/tensoes-na-secao.svg)

## As quatro tensões
- **Força normal:** $\sigma = F/A$, uniforme em toda a seção.
- **Flexão:** zero na linha neutra e máxima nas fibras de fora, $\sigma = M_f/W_f$.
- **Torção:** zero no centro e máxima em toda a superfície, $\tau = M_t/W_t$.
- **Força cortante:** zero nas fibras de fora e máxima no centro; na seção circular, $\tau_{\text{máx}} = \dfrac{4Q}{3A}$.

$W_f$ e $W_t$ são os **módulos de resistência**. Na seção circular maciça:

$$W_f = \frac{\pi d^3}{32}, \quad W_t = \frac{\pi d^3}{16} = 2W_f$$

Na seção circular vazada, com diâmetros $D$ e $d$:

$$W_f = \frac{\pi(D^4 - d^4)}{32D}, \quad W_t = 2W_f$$

O cubo do diâmetro manda na conta: $10\%$ a mais de diâmetro dão $33\%$ a mais de módulo.

## Somar o que se soma
Tensões normais na mesma direção se somam com o sinal: $\sigma = \pm F/A \pm M_f/W_f$. Uma tensão normal e uma de cisalhamento **não se somam**; elas se juntam num critério de resistência (unidade 08).

O ponto crítico de um eixo fica na superfície, onde a flexão e a torção são máximas ao mesmo tempo. A cortante é zero ali. Por isso, em eixos com $L/D > 5$, ela fica fora da conta.

## Pressão de contato
Entre um pino e o furo, a pressão média usa a **área projetada**, o diâmetro vezes o comprimento de apoio: $p = F/(d\,l)$. Essa conta volta nas uniões e nos mancais.

**Exemplo.** O eixo da unidade 03 tem $M_f = 213\ {\text{N}\cdot\text{m}}$ e $M_t = 300\ {\text{N}\cdot\text{m}}$ na seção crítica. Com $d = 40\ \text{mm}$, $W_f = 6283\ \text{mm}^3$ e $W_t = 12\,566\ \text{mm}^3$:

$$\sigma = \frac{213\,000}{6283} = 33{,}9\ \text{MPa}$$

$$\tau = \frac{300\,000}{12\,566} = 23{,}9\ \text{MPa}$$
