## Massa equivalente

Quando várias massas se movem juntas, presas por uma alavanca, uma engrenagem ou um fio, o sistema continua com 1 grau de liberdade, e todas elas podem ser trocadas por uma **massa equivalente** num ponto de referência. A regra é igualar as **energias cinéticas**.

![Barra rígida articulada num pino na ponta esquerda, com uma massa m1 a uma distância l1 do pino e uma massa m2 na ponta, a uma distância l2. A massa equivalente na ponta é m2 mais m1 vezes l1 sobre l2 ao quadrado.](../figuras/massas-na-barra.svg)

Numa barra rígida que gira em torno de um pino, a massa $m_1$, a uma distância $l_1$ do pino, anda com velocidade $\dot x\, l_1/l_2$ quando o ponto de referência, a $l_2$, anda com $\dot x$. Igualando $\tfrac12 m_{eq}\dot x^2 = \tfrac12 m_2 \dot x^2 + \tfrac12 m_1 (\dot x\, l_1/l_2)^2$:

$$m_{eq} = m_2 + m_1\left(\frac{l_1}{l_2}\right)^2$$

O quadrado da razão entre os braços aparece de novo, como na mola vista de outro ponto.

Quando uma massa que translada está presa a uma peça que gira, como um bloco pendurado num fio enrolado numa polia de raio $r$ e momento de inércia $J$, a polia gira com $\dot\theta = \dot x/r$, e

$$m_{eq} = m + \frac{J}{r^2}$$

Olhando pelo lado da rotação, é a mesma conta ao contrário: $J_{eq} = J + m r^2$.

## Momento de inércia em relação ao pino

Num corpo que gira em torno de um pino $O$, a inércia que entra na equação é $J_O$, em relação ao pino, e não a do centro de massa. O **teorema dos eixos paralelos** liga as duas:

$$J_O = J_G + m d^2$$

onde $d$ é a distância do centro de massa $G$ ao pino. Os casos mais usados:
- massa concentrada a uma distância $r$: $J = m r^2$;
- barra delgada de comprimento $L$, pelo centro: $J_G = \dfrac{mL^2}{12}$; pela ponta: $J_O = \dfrac{mL^2}{3}$;
- disco ou cilindro de raio $R$, pelo centro: $J_G = \dfrac{mR^2}{2}$.

**Exemplo.** Uma barra delgada de $0{,}9\ \text{kg}$ e $1\ \text{m}$ gira em torno de uma ponta e leva uma massa de $2\ \text{kg}$ a $0{,}4\ \text{m}$ do pino e outra de $1\ \text{kg}$ na ponta livre. Em relação ao pino,

$$\begin{aligned} J_O &= \frac{0{,}9 \cdot 1^2}{3} + 2 \cdot 0{,}4^2 + 1 \cdot 1^2 \\ &= 1{,}62\ \text{kg}\cdot\text{m}^2 \end{aligned}$$

e a massa equivalente na ponta livre é $J_O/L^2 = 1{,}62\ \text{kg}$.

## O amortecedor viscoso

O **amortecedor viscoso** faz uma força proporcional à velocidade relativa entre as suas pontas e contrária a ela:

$$F = c\,\dot x$$

com $c$ em N·s/m. Ele transforma energia mecânica em calor. É o modelo mais usado porque deixa a equação do movimento linear; serve bem para os amortecedores a óleo e, de forma aproximada, para outros jeitos de dissipar energia.

![Uma placa de área A se move com velocidade v entre duas paredes fixas, com um filme de óleo de espessura h e viscosidade mu de cada lado. Em cada filme, o perfil de velocidade é linear, de zero na parede até v na placa.](../figuras/placas-fluido.svg)

Um jeito de construir um amortecedor viscoso é uma placa de área $A$ que desliza sobre um filme de fluido de viscosidade $\mu$ e espessura $h$. O perfil de velocidade no filme é linear, a tensão de cisalhamento é $\tau = \mu v/h$, e a força é $F = \tau A = (\mu A/h)\,v$. Então, para cada face molhada:

$$c = \frac{\mu A}{h}$$

Se a placa tiver fluido dos dois lados, as duas faces trabalham, e o coeficiente dobra.

Amortecedores se associam como as molas, só que pela velocidade: em paralelo, $c_{eq} = c_1 + c_2$; em série, somam-se os inversos.

Há também o **amortecimento de Coulomb**, do atrito seco, com uma força de módulo constante, e o **amortecimento histerético**, do próprio material que deforma. Nesta disciplina, quase sempre o amortecimento é viscoso.
