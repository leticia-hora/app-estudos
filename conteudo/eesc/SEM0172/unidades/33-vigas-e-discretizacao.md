## A viga em flexão

Numa viga, o deslocamento é transversal, $w(x, t)$, e quem resiste é a rigidez à flexão $EI$:

$$EI\,\frac{\partial^4 w}{\partial x^4} + \rho A\,\frac{\partial^2 w}{\partial t^2} = 0$$

As frequências naturais têm a forma $\omega_n = (\beta_nl)^2\sqrt{\dfrac{EI}{\rho Al^4}}$, com $\beta_nl$ tirado das condições nas pontas:
- **biapoiada:** $\beta_nl = n\pi$, com os modos $\operatorname{sen}(n\pi x/l)$;
- **em balanço:** $\beta_nl = 1{,}875$, $4{,}694$ e $7{,}855$ para os três primeiros modos.

![Os três primeiros modos de uma viga em balanço, engastada à esquerda: no primeiro, a viga só se curva para um lado, com o máximo na ponta; no segundo, há um nó perto da ponta; no terceiro, dois nós.](../figuras/viga-modos.svg)

Ao contrário da barra, as frequências não são múltiplas da primeira: na viga em balanço, $\omega_2/\omega_1 = (4{,}694/1{,}875)^2 = 6{,}27$.

**Exemplo.** Uma régua de aço de 1 m, com seção de 40 × 10 mm, presa numa ponta e fletindo na direção fina, tem $I = 40 \times 10^3/12 = 3333$ mm⁴, $EI = 666{,}7$ N·m² e $\rho A = 3{,}14$ kg/m. Então $\omega_1 = 1{,}875^2\sqrt{666{,}7/3{,}14} = 51{,}2$ rad/s (8,15 Hz), e $\omega_2 = 321{,}1$ rad/s (51,1 Hz).

## O método de Rayleigh

Para a primeira frequência, basta supor uma forma $W(x)$ que respeite as condições nas pontas e igualar as energias máximas, como na unidade 07:

$$\omega^2 \approx \frac{\int_0^l EI\,(W'')^2\,dx}{\int_0^l \rho A\,W^2\,dx}$$

Com a deformada estática da viga em balanço com carga na ponta, $W = (3lx^2 - x^3)/(2l^3)$, sai $\omega \approx 3{,}568\sqrt{EI/(\rho Al^4)}$, só $1{,}47\%$ acima do valor exato, $3{,}516$. O numerador é a rigidez $3EI/l^3$, e o denominador, a massa equivalente $\tfrac{33}{140}\rho Al$ da unidade 30. O método de Rayleigh sempre erra para cima: a forma suposta é mais rígida que a verdadeira.

## Discretização

Outro caminho é trocar o contínuo por massas concentradas ligadas por molas e usar a P2. Na barra engastada e livre cortada em dois trechos, cada nó leva metade da massa de cada trecho vizinho:

![Em cima, uma barra engastada e livre de massa m e comprimento l. Embaixo, o modelo discreto: uma massa m sobre 2 no meio e uma massa m sobre 4 na ponta, ligadas ao engaste e entre si por molas de rigidez 2EA sobre l.](../figuras/barra-discreta.svg)

$$[m] = \begin{bmatrix} m/2 & 0 \\ 0 & m/4 \end{bmatrix}$$

$$[k] = \frac{2EA}{l}\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}$$

As frequências saem $\omega_1 = 1{,}531\,c/l$, $2{,}55\%$ abaixo do exato ($\pi/2 = 1{,}571$), e $\omega_2 = 3{,}696\,c/l$, $21{,}6\%$ abaixo ($3\pi/2 = 4{,}712$). Poucas massas representam bem os modos suaves; para os modos altos, é preciso cortar a barra em mais trechos. É a ideia dos elementos finitos.
