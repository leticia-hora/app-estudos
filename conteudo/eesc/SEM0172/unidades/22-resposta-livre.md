## A resposta é a soma dos modos

Cada modo, sozinho, é um movimento possível. Como as equações são lineares, a soma também é. A resposta livre de um sistema sem amortecimento é

$$\{x(t)\} = \sum_{i=1}^{N} \{X\}^{(i)}\,q_i(t)$$

com

$$q_i(t) = C_i\cos\omega_i t + D_i\operatorname{sen}\omega_i t$$

São $2N$ constantes, e as condições iniciais dão $2N$ equações: N para os deslocamentos e N para as velocidades.

- Em $t = 0$: $\{x(0)\} = \sum C_i\{X\}^{(i)}$.
- Derivando, em $t = 0$: $\{\dot x(0)\} = \sum \omega_i D_i\{X\}^{(i)}$.

Solto do repouso, todas as velocidades iniciais são zero, e os $D_i$ também.

## Ortogonalidade: um atalho para as constantes

Dois modos diferentes são **ortogonais** em relação às matrizes de massa e de rigidez:

$$\{X\}^{(i)T}[m]\{X\}^{(j)} = 0$$

$$\{X\}^{(i)T}[k]\{X\}^{(j)} = 0, \quad i \ne j$$

Multiplicando $\{x(0)\} = \sum C_j\{X\}^{(j)}$ por $\{X\}^{(i)T}[m]$, todos os termos somem, menos o do modo $i$:

$$C_i = \frac{\{X\}^{(i)T}[m]\{x(0)\}}{\{X\}^{(i)T}[m]\{X\}^{(i)}}$$

e o mesmo vale para $\omega_i D_i$, com $\{\dot x(0)\}$ no lugar de $\{x(0)\}$. Em 2 graus de liberdade, resolver o sistema de duas equações dá no mesmo; a fórmula ajuda a partir de 3.

## Exemplo: solto do repouso depois de uma força estática

No sistema das unidades 18 e 20, uma força de 12 N, aplicada devagar na massa 2, deixa o sistema deformado. A rigidez dá a forma: $[k]\{x(0)\} = \{0;\ 12\}$, ou seja, $\{x(0)\} = \{0{,}04;\ 0{,}10\}\ \text{m}$. A força é retirada de repente, e o sistema sai do repouso.

Com os modos $\{1;\ 1{,}686\}$ e $\{1;\ -1{,}186\}$:

$$\begin{aligned} C_1 &= \frac{2(0{,}04) + 1{,}686(0{,}10)}{2 + 1{,}686^2} \\ &= 0{,}0513\ \text{m} \end{aligned}$$

e, da primeira linha, $C_2 = 0{,}04 - C_1 = -0{,}0113\ \text{m}$. A resposta, em milímetros:

$$\begin{aligned} x_1 &= 51{,}3\cos 9{,}02t \\ &\quad - 11{,}3\cos 19{,}20t \\ x_2 &= 86{,}6\cos 9{,}02t \\ &\quad + 13{,}4\cos 19{,}20t \end{aligned}$$

![O deslocamento x1 ao longo do tempo, solto do repouso: a curva não é uma senoide, é a soma da parcela do modo 1, de 51,3 mm, lenta, com a parcela do modo 2, de 11,3 mm, mais rápida.](../figuras/resposta-livre-2gdl.svg)

O modo 1 domina: a forma deformada por uma força estática se parece com o primeiro modo. Como as duas frequências não têm razão inteira, o movimento não se repete: não é periódico, embora cada parcela seja.

## Modos normalizados

Como o modo vale a menos de um fator, dá para escolher a escala. É comum normalizar pela massa, $\{X\}^{(i)T}[m]\{X\}^{(i)} = 1$: no exemplo, o modo 1 vira $\{1;\ 1{,}686\}/\sqrt{4{,}843} = \{0{,}454;\ 0{,}766\}$. Essa escala volta na análise modal da P3.
