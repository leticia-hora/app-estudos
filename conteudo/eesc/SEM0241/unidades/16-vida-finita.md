Quando a tensão passa do limite de fadiga, a peça ainda dura um número contado de ciclos. Isso basta em peças trocadas na revisão, usadas poucas vezes ou que precisam ser leves.

## A reta entre dois pontos

![Curva S N da peça em escalas logarítmicas: uma reta entre o ponto de mil ciclos, em 0,9 da ruptura, e o ponto N c, no limite de fadiga; uma tensão S entre os dois leva à vida N.](../figuras/vida-finita.svg)

Na escala logarítmica, a zona II é quase uma reta entre dois pontos:
- $(10^3;\ 0{,}9\,\sigma_{rt})$: com poucos ciclos, o acabamento e o entalhe quase não contam;
- $(N_c;\ S_F)$: o limite de fadiga da peça, já corrigido.

A reta vira uma potência:

$$N = 10^3\left(\frac{0{,}9\,\sigma_{rt}}{S}\right)^m$$

$$m = \frac{\log N_c - 3}{\log(0{,}9\,\sigma_{rt}/S_F)}$$

$S$ é a maior tensão do ciclo. Cada $k$ tem a sua curva: com $k$ finito, o limite no segundo ponto é o $S_{Fk}$.

## O caminho contrário
Com a vida pedida, sai a tensão:

$$S = 0{,}9\,\sigma_{rt}\left(\frac{10^3}{N}\right)^{1/m}$$

Conte os ciclos com cuidado. Num eixo que gira, cada volta é um ciclo; num guincho, cada carga levantada é um ciclo de torção.

## A vida é muito sensível
O $m$ costuma ficar entre 5 e 10. Com $m = 5$, tirar $10\%$ da tensão multiplica a vida por $(1/0{,}9)^5 = 1{,}69$. O contrário também vale: um erro pequeno na tensão vira um erro grande na vida. O resultado serve como ordem de grandeza, com um coeficiente de segurança na tensão.

**Exemplo.** Uma peça tem $\sigma_{rt} = 600\ \text{MPa}$ e $S_F = 140\ \text{MPa}$ a $10^6$ ciclos. Ela trabalha com $220\ \text{MPa}$, em ciclo alternado simétrico:

$$m = \frac{3}{\log(540/140)} = 5{,}12$$

$$N = 10^3\left(\frac{540}{220}\right)^{5{,}12} \approx 99\,000$$

Esses ciclos passam em $66$ minutos a $1500\ \text{rpm}$. Num eixo, a vida finita acaba depressa; numa alavanca usada 40 vezes por dia, são quase sete anos.
