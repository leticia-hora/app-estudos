Quando o corpo gira em torno de um eixo, a coordenada é um ângulo $\theta$, a massa vira o momento de inércia e a força vira momento. A segunda lei de Newton para a rotação em torno de um pino fixo $O$ é

$$J_O\,\ddot\theta = \sum M_O$$

## Sistema torcional

![À esquerda, um disco de momento de inércia J preso na ponta de um eixo de comprimento l, engastado em cima: o disco gira de theta e o eixo torce. No meio, um pêndulo simples, com a massa m num fio de comprimento l. À direita, um pêndulo composto, um corpo rígido que gira em torno do pino O, com o centro de massa G a uma distância d do pino.](../figuras/pendulos.svg)

Um disco de inércia $J$ na ponta de um eixo que torce é a versão girante do massa-mola. O eixo faz um momento restaurador $k_t\theta$, com $k_t = GJ_p/l$ (unidade 02, em que $J_p = \pi d^4/32$ é o momento polar da seção do eixo), e

$$J\ddot\theta + k_t\theta = 0, \qquad \omega_n = \sqrt{\frac{k_t}{J}}$$

## Pêndulo simples e pêndulo composto

No pêndulo simples, o momento do peso em relação ao pino é $mgl\operatorname{sen}\theta$. Para ângulos pequenos, $\operatorname{sen}\theta \approx \theta$, e

$$ml^2\ddot\theta + mgl\,\theta = 0, \qquad \omega_n = \sqrt{\frac{g}{l}}$$

A frequência não depende da massa: só do comprimento e de $g$.

Num **pêndulo composto**, um corpo rígido qualquer que oscila em torno de um pino $O$, com o centro de massa $G$ a uma distância $d$ do pino, o peso faz o momento $mgd\,\theta$, e

$$J_O\ddot\theta + mgd\,\theta = 0, \quad \omega_n = \sqrt{\frac{mgd}{J_O}}$$

O pêndulo simples com a mesma frequência tem o comprimento $l = J_O/(md)$. A inércia é sempre em relação ao pino, pelos eixos paralelos.

## Barras com molas

Quando um corpo que gira tem molas e sofre a gravidade, cada efeito soma um termo de rigidez à equação.

![Barra delgada pendurada por um pino O na ponta de cima, com uma mola horizontal k presa na ponta de baixo, a uma distância a do pino; o centro de massa G fica a uma distância d abaixo do pino. A barra gira de theta.](../figuras/barra-mola.svg)

Para uma barra pendurada no pino $O$, com o centro de massa a $d$ abaixo do pino e uma mola horizontal $k$ presa a uma distância $a$ do pino, um giro pequeno $\theta$ desloca a ponta da mola de $a\theta$:

$$J_O\ddot\theta + (k a^2 + mgd)\,\theta = 0$$

A mola contribui com $ka^2$ (a força $ka\theta$ vezes o braço $a$), e o peso, com $mgd$. Se a barra estivesse acima do pino, o termo do peso trocaria de sinal (unidade 11).

**Exemplo.** Uma barra delgada de $2\ \text{kg}$ e $1\ \text{m}$ pende de um pino numa ponta, com uma mola horizontal de $50\ \text{N/m}$ presa na outra. Com $J_O = mL^2/3 = 0{,}667\ \text{kg}\cdot\text{m}^2$ e $d = 0{,}5\ \text{m}$:

$$\begin{aligned} \omega_n &= \sqrt{\frac{50 \cdot 1^2 + 2 \cdot 9{,}81 \cdot 0{,}5}{0{,}667}} \\ &\approx 9{,}47\ \text{rad/s} \end{aligned}$$

## O roteiro
- escolha o pino e a coordenada angular;
- calcule $J_O$, com os eixos paralelos;
- some os momentos restauradores de cada mola ($k$ vezes o braço ao quadrado) e o da gravidade ($\pm mgd$);
- a frequência é $\omega_n = \sqrt{k_{t,eq}/J_O}$.
