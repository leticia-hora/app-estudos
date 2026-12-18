O **arrasto** é a força que o fluido faz sobre um corpo na direção do escoamento. Ele tem duas origens, e o formato do corpo decide qual manda.

## Atrito e pressão

![Escoamento em torno de um cilindro real: a camada limite separa um pouco depois do topo e da base, e atrás do cilindro fica uma esteira larga, de redemoinhos e pressão baixa. Ao lado, um perfil aerodinâmico, afilado na traseira, com uma esteira fina.](../figuras/esteira.svg)

- **Arrasto de atrito:** a soma das tensões de cisalhamento na superfície. Domina em corpos **aerodinâmicos**, afilados, como uma placa alinhada ou um perfil de asa.
- **Arrasto de pressão** (ou de forma): a diferença entre a pressão alta na frente e a baixa na esteira, depois da separação. Domina em corpos **rombudos**, como cilindros, esferas, carros e prédios.

Afilar a traseira adia a separação, estreita a esteira e corta o arrasto de pressão.

## O coeficiente de arrasto

$$F_A = C_A A_p \frac{\rho V^2}{2}$$

com $A_p$ a área projetada na direção do escoamento (a frontal) e $C_A$, o coeficiente de arrasto, de tabela ou de ensaio, função de $Re$ e da forma. Valores típicos, em $Re$ de $10^4$ a $10^5$:
- esfera: $C_A \approx 0{,}47$;
- cilindro longo, transversal ao escoamento: $C_A \approx 1{,}2$;
- carro de passeio: $C_A \approx 0{,}3$;
- perfil aerodinâmico alinhado: $C_A$ abaixo de $0{,}05$.

Na esfera e no cilindro, perto de $Re \approx 3 \times 10^5$ a camada limite vira turbulenta antes de separar, a esteira encolhe e o $C_A$ cai de repente: é a **crise do arrasto**.

## Potência

A potência para vencer o arrasto é a força vezes a velocidade do corpo: $P = F_A V$. Como $F_A$ cresce com $V^2$, a potência cresce com $V^3$.

**Exemplo.** Um carro com $C_A = 0{,}3$ e $A_p = 2\ \text{m}^2$ a $30\ \text{m/s}$ no ar parado ($\rho = 1{,}2\ \text{kg/m}^3$):

$$F_A = 0{,}3 \cdot 0{,}5 \cdot 1{,}2 \cdot 30^2 \cdot 2 = 324\ \text{N} \qquad P = 324 \cdot 30 = 9720\ \text{W}$$

## A armadilha do vento

Com vento contra, a **força** usa a velocidade do carro **em relação ao ar**; a **potência** usa a velocidade **em relação ao chão**, porque é nela que o motor empurra. Com $10\ \text{m/s}$ de vento contra, o mesmo carro sente o ar a $40\ \text{m/s}$: $F_A = 576\ \text{N}$, e a potência vai a $576 \cdot 30 = 17\,280\ \text{W}$.
