Com $B$ a quantidade de movimento ($b = \vec V$), o teorema de transporte vira a segunda lei de Newton para um volume de controle. É a ferramenta para achar a força de um jato, o empuxo de um motor e a força que segura uma curva de tubulação.

## A equação

$$\sum \vec F = \frac{d}{dt}\int_{VC} \rho \vec V\, dV + \int_{SC} \rho \vec V\, (\vec V \cdot \vec n)\, dA$$

Em regime permanente, com velocidade uniforme em cada entrada e saída:

$$\sum \vec F = \sum \dot m \vec V_{\text{sai}} - \sum \dot m \vec V_{\text{entra}}$$

É uma equação **vetorial**: escreva uma por direção, com o sinal de cada componente de velocidade.

## Quais forças entram

$\sum \vec F$ é tudo o que age sobre o que está dentro do volume de controle:
- a força das paredes ou do suporte, quase sempre a incógnita;
- as **forças de pressão** nas seções de entrada e saída, $p A$, empurrando para dentro do volume. Com pressões manométricas, a atmosfera em volta se cancela;
- o peso do fluido e do tubo, quando há componente vertical.

Esquecer a força de pressão nas seções é o erro mais comum em curvas e bocais.

## Jato contra uma placa

![Um jato de água horizontal, de área A e velocidade V, bate numa placa vertical fixa e se espalha para cima e para baixo. O volume de controle envolve o jato e a placa. A força F da placa sobre o fluido aponta para a esquerda.](../figuras/jato-placa.svg)

Um jato horizontal bate numa placa vertical e sai na vertical. Na horizontal, entra $\dot m V$ e sai zero. A pressão em todo o jato é a atmosférica. Então a força da placa sobre o fluido é $-\dot m V$, e a do fluido na placa, $\dot m V$ para a direita.

**Exemplo.** Jato de água de $5\ \text{cm}$ a $20\ \text{m/s}$: $\dot m = 1000 \cdot \pi \cdot 0{,}05^2/4 \cdot 20 \approx 39{,}3\ \text{kg/s}$, e a força na placa é

$$F = \dot m V \approx 39{,}3 \cdot 20 \approx 785\ \text{N}$$

## Roteiro de prova

- Desenhe o volume de controle e marque as entradas, as saídas e os eixos.
- Escreva as hipóteses: regime permanente, incompressível, velocidade uniforme nas seções.
- Ache as velocidades pela continuidade e as pressões por Bernoulli ou pelo enunciado.
- Escreva a equação em $x$ e em $y$, com cada força de pressão e cada fluxo com o sinal certo.
