Algumas máquinas montam o eixo em pedaços: um trecho com a engrenagem, outro vazado, um parafuso que aperta tudo. O momento passa por cada união da fila, e a mais fraca decide quanto o conjunto leva.

## Dentes frontais
![A face com dentes, entre os diâmetros d e D; no detalhe, os dentes em V, a 60 graus, com a força tangencial U e a força que separa as duas peças.](../figuras/hirth.svg)

No engrenamento Hirth, cada peça tem dentes em V, a 60°, na face. Eles centram sozinhos e levam muito momento em pouco espaço. Como o flanco é inclinado 30°, a força do momento também empurra uma peça para longe da outra. Um parafuso no centro as mantém juntas, com o dobro dessa força:

$$P_a = 2\,\frac{M_t}{R}\operatorname{tg}30° \qquad R = \frac{D + d}{4}$$

Verifique também a torção da coroa:

$$\tau = \frac{M_t}{W_t}$$

$$W_t = \frac{\pi D^3}{16}\left[1 - \left(\frac{d}{D}\right)^4\right]$$

No aço-carbono, a disciplina usa $\tau_{adm}$ de $33{,}5\ \text{MPa}$ sem choques e de $18{,}5\ \text{MPa}$ com choques.

## Uniões em série
![Conjunto com uma engrenagem num assento cônico, dentes frontais ligando dois eixos, um parafuso no centro e uma polia com ajuste forçado na outra ponta.](../figuras/unioes-em-serie.svg)

- Ache o maior momento de cada união, uma por vez.
- O do conjunto é o **menor** deles.
- Para aumentar, mexa só na mais fraca, até ela alcançar a segunda.

O parafuso do centro aperta mais de uma união com a mesma força. Parta dela: $A$ no cone e $P_a$ nos dentes.

## Ajuste em eixo vazado
O eixo vazado cede mais que o maciço, e a mesma interferência dá menos pressão. As fórmulas da tabela valem para o maciço. No vazado, com cubo do mesmo material, multiplique a força por:

$$\frac{1 - (d_i/d)^2}{1 - (d_i/D)^2}$$

**Exemplo.** Dentes frontais de $60\ \text{mm}$ por fora e $40\ \text{mm}$ por dentro, apertados com $30\ \text{kN}$. $R = 25\ \text{mm}$ e $M_t = 30\,000 \times 25/(2\operatorname{tg}30°) = 650\ {\text{N}\cdot\text{m}}$. Nesse momento, a torção na coroa é de $19{,}1\ \text{MPa}$: passa sem choques e não passa com choques.
