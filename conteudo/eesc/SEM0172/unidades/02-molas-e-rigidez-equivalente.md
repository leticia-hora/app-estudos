Uma **mola linear** faz uma força proporcional à sua deformação, $F = kx$. A constante $k$ é a **rigidez**, em N/m. A mola guarda a energia potencial

$$U = \frac{1}{2}kx^2$$

A massa e o amortecimento das molas reais costumam ser desprezados. Quando a massa da mola importa, ela entra como uma fração da massa que vibra (unidade 07).

## Mola não linear: linearizar

A curva força × deformação de uma mola real pode não ser uma reta. Se o sistema vibra pouco em torno da posição de equilíbrio estático $x^*$, vale trocar a curva pela reta tangente nesse ponto. A rigidez que conta para a vibração é a **inclinação** da curva em $x^*$:

$$k = \left.\frac{dF}{dx}\right|_{x^*}$$

![Curva força por deformação de uma mola não linear, que fica mais rígida conforme deforma. No ponto de equilíbrio x estrela, a reta tangente mostra a rigidez linearizada k. A reta que vai da origem ao mesmo ponto, mais deitada, é a razão entre força e deformação, que não serve para a vibração.](../figuras/mola-nao-linear.svg)

**Exemplo.** Um coxim tem a curva $F = 8 \cdot 10^6\, x^3$, com $F$ em newtons e $x$ em metros, e sustenta uma máquina de $1000\ \text{N}$. No equilíbrio, $8 \cdot 10^6\, (x^*)^3 = 1000$, e $x^* = 0{,}05\ \text{m}$. A rigidez linearizada é

$$k = 3 \cdot 8 \cdot 10^6\, (x^*)^2 = 60\,000\ \text{N/m}$$

três vezes a razão $F/x^* = 20\,000\ \text{N/m}$. Como $k$ depende de $x^*$, a frequência natural muda com a carga ou com uma pré-deformação da mola.

## Peças elásticas como molas

Toda peça elástica que deforma sob carga funciona como mola. A rigidez é a carga dividida pelo deslocamento que ela causa, no ponto e na direção do movimento:
- barra sob carga axial, de comprimento $L$, área $A$ e módulo de elasticidade $E$: $k = \dfrac{EA}{L}$;
- viga em balanço com a carga na ponta: $k = \dfrac{3EI}{L^3}$;
- viga biapoiada com a carga no meio: $k = \dfrac{48EI}{L^3}$;
- viga biengastada com a carga no meio: $k = \dfrac{192EI}{L^3}$;
- eixo em torção, de diâmetro $d$ e módulo de cisalhamento $G$: $k_t = \dfrac{G J}{L}$, com $J = \dfrac{\pi d^4}{32}$, em N·m/rad.

## Molas em paralelo e em série

![À esquerda, duas molas k1 e k2 lado a lado sob o mesmo bloco: em paralelo, as duas têm a mesma deformação, e a rigidez equivalente é a soma. À direita, as duas molas uma depois da outra: em série, as duas têm a mesma força, e somam-se os inversos.](../figuras/molas-associadas.svg)

- Em **paralelo**, as molas têm a mesma deformação, e as forças se somam:
$$k_{eq} = k_1 + k_2$$
- Em **série**, as molas têm a mesma força, e as deformações se somam:
$$\frac{1}{k_{eq}} = \frac{1}{k_1} + \frac{1}{k_2}$$

Em série, a rigidez equivalente é menor que a menor das duas. Uma massa pendurada por um cabo na ponta de uma viga em balanço fica sobre duas molas em série: a viga e o cabo.

## Mola vista de outro ponto

Numa alavanca, uma mola presa a uma distância $a$ do pino é sentida de outro jeito num ponto à distância $b$. Igualam-se as energias potenciais, com o deslocamento $x$ no ponto de referência e $x\,a/b$ na mola:

$$k_{eq} = k\left(\frac{a}{b}\right)^2$$

O quadrado vem de a força e o deslocamento mudarem, os dois, com a razão entre os braços.

## A gravidade como mola

Num pêndulo de comprimento $l$, o peso $mg$ faz o momento $mgl\operatorname{sen}\theta \approx mgl\,\theta$ em relação ao pino, como uma mola de torção de rigidez

$$k_t = mgl$$

No pêndulo invertido, com a massa acima do pino, o peso empurra para longe do equilíbrio, e essa mola entra com o sinal negativo (unidade 11).
