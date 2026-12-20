Um sistema é **estável** se, perturbado, volta ao equilíbrio ou fica oscilando em torno dele com amplitude limitada. É **instável** se o movimento cresce sem parar. Para a equação

$$m\ddot x + c\dot x + k_{eq}\,x = 0$$

as raízes da equação característica dizem tudo: o sistema é estável quando $m$, $c$ e $k_{eq}$ são positivos. Com $c > 0$ e $k_{eq} > 0$, a resposta decai. Com $k_{eq} < 0$, uma das raízes é real e positiva, e o deslocamento cresce exponencialmente: o sistema cai. Com $k_{eq} = 0$, o equilíbrio é **neutro**: o sistema não volta nem foge.

## O pêndulo invertido

![Barra rígida vertical articulada num pino A na base, com uma massa m no topo, a uma altura h do pino. Duas molas horizontais de rigidez k, uma de cada lado, prendem a barra a uma altura a do pino. Quando a barra gira de theta, as molas puxam de volta, e o peso empurra para fora.](../figuras/pendulo-invertido.svg)

Uma barra leve, articulada embaixo, leva uma massa $m$ no topo, a uma altura $h$, e tem duas molas horizontais $k$ presas a uma altura $a$. Num giro pequeno $\theta$:
- cada mola deforma $a\theta$ e faz o momento restaurador $ka^2\theta$;
- o peso, agora acima do pino, faz o momento $mgh\theta$, que **empurra para fora**.

A equação do movimento é

$$mh^2\ddot\theta + (2ka^2 - mgh)\,\theta = 0$$

e a rigidez equivalente, $k_{eq} = 2ka^2 - mgh$, pode ficar negativa. A condição de estabilidade é

$$2ka^2 > mgh \quad\Leftrightarrow\quad m < \frac{2ka^2}{gh}$$

Abaixo desse limite, o sistema oscila com $\omega_n = \sqrt{(2ka^2 - mgh)/(mh^2)}$, e a frequência cai conforme a massa se aproxima do limite.

**Exemplo.** Com $k = 500\ \text{N/m}$, $a = 0{,}4\ \text{m}$ e $h = 0{,}8\ \text{m}$, a massa máxima no topo é

$$m_{\text{máx}} = \frac{2 \cdot 500 \cdot 0{,}4^2}{9{,}81 \cdot 0{,}8} \approx 20{,}4\ \text{kg}$$

## Instabilidade com amortecimento negativo

O sinal do amortecimento também importa. Se uma fonte de energia, como o vento numa ponte ou o atrito numa ferramenta de corte, age como um amortecimento negativo, a amplitude cresce mesmo com $k_{eq} > 0$: é a **vibração autoexcitada**, como o drapejamento de asas e a trepidação de ferramentas. Nesta disciplina, ela aparece só como ideia; o caso cobrado é o da rigidez negativa.
