O $S_{Fk}$ é a tensão em que a peça começa a falhar. O projeto trabalha abaixo dela, com uma margem para cada dúvida:

$$S_{F,adm} = \frac{S_{Fk}\,b_3}{\eta_1\,\eta_2\,\eta_3\,\eta_4\,\eta_5}$$

A peça passa quando $S_m \le S_{F,adm}$.

![Barras que descem do limite de fadiga do corpo de prova até a tensão admissível: acabamento e dimensão, entalhe, ciclo, que sobe um pouco, e coeficientes de segurança.](../figuras/escada-fadiga.svg)

## O fator de forma
Na seção circular, $b_3 = 1$. Na retangular, fica entre $0{,}63$ e $0{,}9$, por causa dos cantos e da área maior sob tensão alta.

## Os coeficientes de segurança
- $\eta_1$, os dados do material e o tratamento térmico: de $1{,}0$ a $1{,}2$.
- $\eta_2$, as hipóteses do cálculo: de $1{,}1$ a $1{,}25$; com o $\beta_k$ incerto, de $1{,}25$ a $1{,}5$.
- $\eta_3$, a importância da falha: de $1{,}0$ a $1{,}25$.
- $\eta_4$, o valor das cargas: de $1{,}0$ a $1{,}2$.
- $\eta_5$, os choques: leves, de $1{,}0$ a $1{,}1$; médios, até $1{,}5$; fortes, até $2{,}0$; muito fortes, até $3{,}0$.

## Como escolher
Escreva a faixa, o valor e o motivo de cada um.
- Dado medido ou certificado pede o valor de baixo; dado estimado, o de cima.
- Quebra que fere alguém ou para a fábrica pede $\eta_3$ alto.
- Turbina e ventilador têm choque leve; prensa e britador, muito forte.
- A mesma dúvida entra num fator só.

O produto cresce depressa: cinco fatores de $1{,}15$ já dão $2{,}0$. Um produto exagerado não é prudência: a peça fica pesada e cara.

**Exemplo.** O eixo de um ventilador tem $S_{Fk} = 176\ \text{MPa}$ e seção circular. As escolhas:
- $\eta_1 = 1{,}1$: aço de catálogo, sem ensaio;
- $\eta_2 = 1{,}15$: viga simples, com o $\beta_k$ de gráfico;
- $\eta_3 = 1{,}1$: a falha para a máquina, sem ferir ninguém;
- $\eta_4 = 1{,}1$: potência de placa;
- $\eta_5 = 1{,}2$: acionamento por correia, com partidas frequentes.

O produto é $1{,}84$, e $S_{F,adm} = 176/1{,}84 \approx 96\ \text{MPa}$. O coeficiente de segurança que a peça tem de fato é $S_{Fk}/S_m$, com a tensão dela.
