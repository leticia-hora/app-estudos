A vida nominal supõe 90% de confiabilidade e uma lubrificação normal. Fora disso, dois fatores corrigem a conta:

$$L_{na} = a_1\,a_{23}\left(\frac{C}{P}\right)^p$$

## Confiabilidade, o fator a₁
Pedir que mais rolamentos cheguem ao fim encurta a vida garantida:
- 90%: $a_1 = 1$;
- 95%: $0{,}62$; 96%: $0{,}53$; 97%: $0{,}44$;
- 98%: $0{,}33$; 99%: $0{,}21$.

Num conjunto, as confiabilidades se multiplicam. Dois rolamentos de 95% dão $0{,}95^2 = 90\%$.

## O filme de óleo, o fator a₂₃
![Rolo e pista com o óleo entre eles: com filme fino, as pontas da rugosidade se tocam; com filme grosso, não.](../figuras/filme-de-oleo.svg)

O óleo separa o rolo da pista. O que decide a espessura do filme é a viscosidade **na temperatura de trabalho**:

$$\kappa = \frac{\nu}{\nu_1}$$

- $\nu$ é a viscosidade do óleo escolhido, na temperatura do mancal.
- $\nu_1$ é a necessária. Ela sai de um gráfico, com o diâmetro médio $(d + D)/2$ e a rotação: quanto maiores os dois, menor.
- Com $\kappa$ perto de 1, $a_{23} \approx 1$. Abaixo, há contato de metal, e a vida cai. Acima, ela cresce, até $\kappa = 4$.

![Viscosidade de quatro óleos em função da temperatura, em escala logarítmica: todas caem muito de 40 a 100 graus.](../figuras/viscosidade-temperatura.svg)

O número do óleo, como ISO VG 46, é a viscosidade a 40 °C, em $\text{mm}^2/\text{s}$. A 70 °C, resta de um quarto a um terço dela.

## Graxa ou óleo
- **Graxa:** até uns 70 °C e rotações moderadas. Fica no lugar e ajuda a vedar. Vale a viscosidade do óleo de base.
- **Banho de óleo:** rotação baixa, com o nível até o meio do corpo rolante mais baixo.
- **Óleo circulando:** rotação ou temperatura alta, porque ele leva o calor embora.
- **Jato ou névoa:** as rotações mais altas.

**Exemplo.** Um rolamento tem vida nominal de $20\,000\ \text{h}$. A máquina pede 95%, e o óleo dá $\kappa = 0{,}75$, com $a_{23} = 0{,}8$. A vida ajustada é $0{,}62 \times 0{,}8 \times 20\,000 = 9920\ \text{h}$: metade. Um óleo mais viscoso, com $a_{23} = 1{,}2$, a leva a $14\,880\ \text{h}$, sem trocar o rolamento.
