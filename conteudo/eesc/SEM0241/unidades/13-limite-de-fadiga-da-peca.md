O corpo de prova do ensaio é pequeno, polido e sem entalhe. A peça é maior, mais áspera e cheia de degraus. O limite de fadiga dela é menor:

$$S'_{Fa} = \frac{S_{Fa}\,b_1\,b_2}{\beta_k}$$

- $S_{Fa}$ é o limite do material no ciclo alternado simétrico, para o tipo de carga da peça: flexão, força axial ou torção.
- $b_1$ é o fator de acabamento, e $b_2$, o de dimensão.
- $\beta_k$ é o fator de entalhe da unidade 12.

## Acabamento

![Fator de acabamento em função da tensão de ruptura, em quatro curvas: retificado, usinado, laminado a quente e forjado; todas caem quando a ruptura sobe.](../figuras/acabamento.svg)

Cada risco é um pequeno entalhe. Por isso o $b_1$ cai:
- do retificado para o usinado, o laminado e o forjado bruto;
- dos aços comuns para os mais resistentes, que sentem mais os riscos.

Trocar um aço por outro mais resistente, sem melhorar o acabamento, rende pouco. O **jateamento com granalha** deixa a superfície comprimida e melhora o limite.

## Dimensão

![Dois eixos com a mesma tensão máxima, um fino e um grosso: no grosso, a camada com tensão alta é bem maior.](../figuras/gradiente-dimensao.svg)

Na flexão e na torção, a peça grande cansa antes da pequena:
- ela tem mais material sob tensão alta, e a chance de um defeito ali é maior;
- na pequena, a tensão cai depressa para dentro, e as fibras internas ajudam mais as de fora.

O fator sai de um gráfico ou da fórmula, com $d$ em mm:

$$b_2 = 1{,}189\,d^{-0{,}097}$$

Ela vale de 8 a 250 mm; abaixo de 8 mm, $b_2 = 1$. Na **força axial**, $b_2 = 1$: a tensão é a mesma na seção inteira, em qualquer tamanho.

**Exemplo.** Um eixo usinado de $40\ \text{mm}$, de aço com $\sigma_{rt} = 600\ \text{MPa}$, tem $S_{Fa} = 300\ \text{MPa}$ na flexão, $b_1 = 0{,}83$ e $b_2 = 0{,}83$. No degrau da unidade 12:

$$S'_{Fa} = \frac{300 \times 0{,}83 \times 0{,}83}{1{,}48}$$

Dá $S'_{Fa} \approx 140\ \text{MPa}$, menos da metade do limite do corpo de prova, e nenhum coeficiente de segurança entrou ainda.
