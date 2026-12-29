Mesmo bem montado e lubrificado, um rolamento acaba por fadiga: a pista descasca depois de muitas passadas dos corpos rolantes. O projeto não evita isso. Ele garante que demore o bastante.

## A vida nominal
![Curva da porcentagem de rolamentos que chegam a cada vida: 90% chegam à vida nominal, e metade, a três vezes e meia ela.](../figuras/confiabilidade.svg)

Rolamentos iguais, com a mesma carga, duram tempos bem diferentes. A **vida nominal**, $L$, é a que 90% deles atingem. Ela se conta em milhões de rotações.

## A capacidade de carga
O catálogo dá a **capacidade de carga dinâmica**, $C$: a carga com que a vida nominal é de um milhão de rotações. Com outra carga $P$:

$$L = \left(\frac{C}{P}\right)^p$$

- Esferas: $p = 3$.
- Rolos: $p = 10/3$.

![Retas da vida contra a carga em escala logarítmica, para esferas e para rolos.](../figuras/vida-e-carga.svg)

O expoente faz a carga pesar muito. Com metade da carga, um rolamento de esferas dura 8 vezes mais, e um de rolos, 10.

## Em horas
Com o eixo a $n\ \text{rpm}$:

$$L_h = \frac{10^6\,L}{60\,n}$$

A vida em rotações não depende da velocidade. A vida em horas cai quando a velocidade sobe. Se a carga cresce junto, cai muito mais: com as duas $x$ vezes maiores, a vida em horas se divide por $x^{p+1}$.

## Quantas horas pedir
O catálogo sugere uma faixa por tipo de máquina:
- uso intermitente, como talhas e máquinas de obra: de 3 a 8 mil horas;
- 8 horas por dia, sem carga total: de 10 a 25 mil;
- 8 horas por dia, com carga total: de 20 a 30 mil;
- 24 horas por dia: de 40 a 50 mil.

**Exemplo.** Um rolamento de esferas com $C = 32{,}5\ \text{kN}$ leva $4\ \text{kN}$ a $1500\ \text{rpm}$. $L = (32{,}5/4)^3 = 536$ milhões de rotações, ou $L_h = 536 \times 10^6/(60 \times 1500) = 5960\ \text{h}$. Para $10\,000\ \text{h}$, são 900 milhões de rotações: $C/P = \sqrt[3]{900} = 9{,}65$, e $C$ precisa de $38{,}6\ \text{kN}$.
