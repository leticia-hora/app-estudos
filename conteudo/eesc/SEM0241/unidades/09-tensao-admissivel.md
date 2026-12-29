A tensão admissível é a do material dividida por tudo o que não se sabe com certeza. Em vez de um coeficiente só, a disciplina usa um produto, em que cada fator responde por uma incerteza:

$$\sigma_{adm} = \frac{TP}{a\,b\,c\,d}$$

![Barras que diminuem: a tensão perigosa de 300 MPa vira 150 depois do fator da carga com reversão e 100 depois do fator de incerteza do material dúctil.](../figuras/escada-da-tensao-admissivel.svg)

## A tensão perigosa
$TP$ é a **tensão perigosa**: $\sigma_e$ no material dúctil e $\sigma_{rt}$ no frágil (unidade 07).

## Os quatro fatores
- **a, regime elástico:** 1 quando $TP$ já é o escoamento; 1,5 a 2 quando $TP$ é a ruptura, para trazer a tensão de volta ao regime elástico.
- **b, tipo de carga:**
  - constante: 1;
  - variável sem reversão: 1,5 a 2;
  - com reversão, como a flexão de um eixo que gira: 2 a 3.
- **c, aplicação da carga:**
  - gradual: 1;
  - com choque normal: 2; pesado: 3; violento: 5.
- **d, incerteza do material e da conta:** 1,5 a 2 no dúctil; 2 a 3 no frágil, que não avisa.

É a mesma ideia do fator de projeto do Shigley, em que o fator total também é o produto de uma estimativa para cada incerteza.

## Escolher dentro da faixa
- **Perto do mínimo:** material com certificado, cargas medidas, peça fácil de trocar.
- **Perto do máximo:** carga estimada, risco para pessoas, ambiente ruim.

Escreva o motivo ao lado de cada fator. E não conte a mesma incerteza duas vezes: se o choque já está em $c$, ele não aumenta também o $d$.

Esta tensão admissível serve para o **pré-dimensionamento**. Os fatores são grandes porque cobrem de longe a fadiga e os entalhes, que ainda não foram calculados. Na verificação à fadiga (unidade 15), eles saem e dão lugar a outros, mais detalhados.

**Exemplo.** Um eixo de ABNT 1030, com $\sigma_e = 300\ \text{MPa}$, gira com carga parada. O material é dúctil, então $TP = \sigma_e$ e $a = 1$. A flexão de um eixo que gira tem reversão: $b = 2$. A carga é gradual, $c = 1$, e o aço é comprado com certificado, $d = 1{,}5$:

$$\sigma_{adm} = \frac{300}{2 \times 1{,}5} = 100\ \text{MPa}$$
