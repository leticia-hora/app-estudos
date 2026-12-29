O material entra na conta por dois números do ensaio de tração, e a forma da curva diz qual deles usar.

![Curvas de tensão por deformação: o material dúctil escoa, deforma muito e só depois rompe; o frágil rompe quase sem deformar, com tensão maior.](../figuras/curvas-de-tracao.svg)

## Escoamento e ruptura
- **Tensão de escoamento,** $\sigma_e$: a partir dela, a deformação fica. Nos aços sem patamar, vale a tensão que deixa $0{,}2\%$ de deformação permanente.
- **Tensão de ruptura,** $\sigma_{rt}$: a maior tensão do ensaio.
- **Módulo de elasticidade,** $E$: a inclinação do trecho reto.

Um material **dúctil** deforma muito antes de quebrar e avisa. O limite de projeto dele é o escoamento. Um material **frágil**, como o ferro fundido cinzento, quebra sem avisar, e o limite é a ruptura.

Nas aulas da disciplina, há uma regra prática para os aços: até o ABNT XX35, trate como dúctil; de XX40 para cima, como frágil. O Shigley separa pelo alongamento na ruptura: dúctil com $5\%$ ou mais. Diga na prova qual critério você usou.

## O nome do aço
O código ABNT tem quatro algarismos. Os dois primeiros dizem a liga, e os dois últimos, o carbono, em centésimos de por cento:
- **1020:** aço ao carbono com $0{,}20\%$ de carbono, mole e fácil de soldar;
- **1045:** médio carbono, o comum dos eixos, que aceita têmpera;
- **4340:** níquel, cromo e molibdênio, para eixos muito carregados;
- **8620:** liga de baixo carbono, feita para cementar.

Mais carbono dá mais resistência e menos ductilidade. Na **cementação**, a peça de baixo carbono ganha carbono só na superfície: fica dura por fora e tenaz por dentro. Nos aços de médio carbono, o caminho é a têmpera com revenimento.

## O que o tratamento não muda
O módulo de elasticidade é praticamente o mesmo em todos os aços, perto de $210\ \text{GPa}$. Trocar um 1020 por um 4340 mais que dobra o escoamento, mas a flecha do eixo continua igual.

A dureza Brinell dá uma estimativa rápida da ruptura de um aço, sem ensaio de tração:

$$\sigma_{rt} \approx 3{,}4\,HB \quad (\text{MPa})$$

**Exemplo.** Um eixo com dureza de $180\ HB$ tem ruptura estimada em $3{,}4 \times 180 = 612\ \text{MPa}$.
