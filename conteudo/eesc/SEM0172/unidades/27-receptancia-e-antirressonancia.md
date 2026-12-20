## A receptância

A inversa da impedância é a **matriz de receptância**, $[\alpha(\omega)] = [Z(\omega)]^{-1}$. O termo $\alpha_{jk}$ é a amplitude na coordenada $j$ para uma força unitária na coordenada $k$:

$$X_j = \sum_k \alpha_{jk}(\omega)\,F_k$$

A matriz é simétrica, $\alpha_{jk} = \alpha_{kj}$: empurrar em $k$ e medir em $j$ dá o mesmo que empurrar em $j$ e medir em $k$ (reciprocidade). O $\alpha_{jj}$, com a força e a medida no mesmo ponto, é a **receptância de ponto**; o $\alpha_{jk}$ com $j \ne k$, a **de transferência**.

Na prova, a receptância pode vir pronta, numa frequência, e a amplitude sai de uma multiplicação. Com $\alpha_{11} = \alpha_{22} = 12$ mm/N e $\alpha_{12} = 8$ mm/N, forças de 3 N na massa 1 e de 1 N na massa 2 dão $X_1 = 12 \times 3 + 8 \times 1 = 44$ mm.

## A receptância pelos modos

Com os modos normalizados pela massa (unidade 25), cada termo é a soma das contribuições dos modos:

$$\alpha_{jk}(\omega) = \sum_{i=1}^{N} \frac{X_j^{(i)}X_k^{(i)}}{\omega_i^2 - \omega^2}$$

Com amortecimento proporcional, o denominador vira $\omega_i^2 - \omega^2 + 2i\zeta_i\omega_i\omega$.

## Antirressonância

Uma **antirressonância** é uma frequência em que $\alpha_{jk} = 0$: forçado em $k$, o ponto $j$ não se mexe.
- Na receptância de ponto, os numeradores são quadrados, $(X_j^{(i)})^2 > 0$. Entre duas ressonâncias seguidas, a soma vai de $-\infty$ a $+\infty$ e cruza o zero: **há uma antirressonância entre cada par de ressonâncias**.
- Na de transferência, os numeradores $X_j^{(i)}X_k^{(i)}$ podem ter sinais diferentes, e a antirressonância pode não existir. Por isso só alguns pontos têm antirressonância.
- Uma antirressonância de ponto é a frequência natural do resto do sistema com aquele ponto travado. Na unidade 26, travando a massa 1, a massa 2 fica presa por duas molas de 100 N/m: $\omega = \sqrt{200}$, a antirressonância de $X_1$.

![As receptâncias alfa 11 e alfa 21 do sistema de duas massas iguais, em escala logarítmica, em função da frequência: as duas vão ao infinito nas ressonâncias, em 10 e 17,3 rad/s; só alfa 11 cai a zero entre elas, na antirressonância em 14,1 rad/s.](../figuras/receptancias.svg)

No sistema de duas massas iguais da unidade 26, os modos normalizados são $\{1;\ 1\}/\sqrt2$ e $\{1;\ -1\}/\sqrt2$, com $\omega_1^2 = 100$ e $\omega_2^2 = 300$:

$$\alpha_{11} = \frac{1/2}{100 - \omega^2} + \frac{1/2}{300 - \omega^2}$$

$$\alpha_{21} = \frac{1/2}{100 - \omega^2} - \frac{1/2}{300 - \omega^2}$$

O $\alpha_{11}$ zera em $\omega^2 = 200$; o $\alpha_{21} = 100/[(100 - \omega^2)(300 - \omega^2)]$ nunca zera.

## A fase

Sem amortecimento, a resposta está em fase com a força quando $\alpha > 0$ e em oposição quando $\alpha < 0$. A fase salta 180° em cada ressonância e em cada antirressonância. Com amortecimento, os saltos ficam suaves: na ressonância, a fase passa por 90°, como em 1 grau de liberdade.
