A **sustentação** é a força perpendicular ao escoamento. É ela que segura um avião, e é por ela que a mecânica dos fluidos vira aerodinâmica.

## O aerofólio

![Um perfil de asa num escoamento de velocidade V, inclinado de um ângulo de ataque alfa em relação ao escoamento. A sustentação L aponta para cima, perpendicular ao escoamento, e o arrasto D aponta para trás, na direção do escoamento. A corda c vai do bordo de ataque ao bordo de fuga.](../figuras/aerofolio.svg)

Um perfil de asa tem o **bordo de ataque** arredondado e o **bordo de fuga** afilado. A linha reta entre os dois é a **corda** $c$, e o ângulo entre ela e o escoamento é o **ângulo de ataque** $\alpha$.

O perfil desvia o escoamento para baixo. O ar passa mais rápido por cima (o **extradorso**), onde a pressão cai, e mais devagar por baixo (o **intradorso**). A diferença de pressão, somada em toda a asa, dá a sustentação. As duas explicações, a do ar desviado para baixo e a da diferença de pressão, são o mesmo fenômeno visto pela quantidade de movimento e por Bernoulli.

## O coeficiente de sustentação

$$F_S = C_S A_p \frac{\rho V^2}{2}$$

com $A_p$ a **área da asa em planta** (vista de cima), e não a área frontal do arrasto. A notação é a do Hibbeler: $F_S$ e $C_S$ de sustentação, $F_A$ e $C_A$ de arrasto. Nos livros em inglês, $C_L$ (*lift*) e $C_D$ (*drag*). Para ângulos pequenos, a teoria de perfis finos dá

$$C_S \approx 2\pi \alpha$$

com $\alpha$ em radianos: cerca de $0{,}55$ a $5^\circ$, num perfil simétrico.

## O estol

A sustentação cresce com o ângulo de ataque até um **valor máximo**, $C_{S,\max}$. Acima do ângulo crítico, o gradiente adverso de pressão no extradorso fica forte demais, a camada limite separa, e a sustentação despenca: é o **estol**. O arrasto, ao contrário, sobe.

Em voo nivelado, a sustentação é igual ao peso. Com o $C_S$ máximo, sai a menor velocidade em que o avião se sustenta, a **velocidade de estol**:

$$V_{\text{estol}} = \sqrt{\frac{2 W}{\rho A_p C_{S,\max}}}$$

**Exemplo.** Um avião leve de $1000\ \text{kg}$, com $A_p = 16\ \text{m}^2$ de asa e $C_{S,\max} = 1{,}6$, ao nível do mar ($\rho = 1{,}225\ \text{kg/m}^3$):

$$V_{\text{estol}} = \sqrt{\frac{2 \cdot 9810}{1{,}225 \cdot 16 \cdot 1{,}6}} \approx 25{,}0\ \text{m/s}$$

Cerca de $90\ \text{km/h}$. Os flapes aumentam o $C_{S,\max}$ e baixam essa velocidade no pouso.

## O preço da sustentação

Numa asa de envergadura finita, o ar de baixo escapa pela ponta para cima e forma os **vórtices de ponta de asa**. Eles inclinam o escoamento e criam o **arrasto induzido**, que cresce com o quadrado do $C_S$. Asas longas e estreitas, como as de planadores, têm menos arrasto induzido.
