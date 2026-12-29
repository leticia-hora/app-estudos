As forças num eixo quase nunca ficam no mesmo plano: a tangencial de uma roda é perpendicular à radial. O caminho é resolver **dois problemas planos** e juntar os resultados no fim.

![Eixo com uma engrenagem entre os mancais A e B e um acoplamento na ponta; abaixo, os momentos de flexão nos planos horizontal e vertical, com picos de 200 e 72,8 N·m na engrenagem, e o momento de torção de 300 N·m entre a engrenagem e o acoplamento.](../figuras/eixo-dois-planos.svg)

## Passo a passo
- Leve cada força para o eixo (unidade 02) e separe as do plano horizontal das do vertical.
- Em cada plano, ache as reações dos mancais e o diagrama de momento de flexão, como numa viga.
- Em cada seção, junte os dois momentos, que são perpendiculares:

$$M_f = \sqrt{M_h^2 + M_v^2}$$

- Trace à parte o diagrama do momento de torção. Ele só existe entre o ponto em que o momento entra e o ponto em que sai.

A conta da raiz vale **na mesma seção**. Juntar o pico de um plano com o pico do outro, quando eles caem em seções diferentes, dá um momento que não existe em lugar nenhum do eixo.

## A seção crítica
A seção mais perigosa nem sempre é a do maior momento. Confira:
- o pico de $M_f$;
- os pontos onde o eixo afina, porque ali o módulo de resistência cai com o cubo do diâmetro;
- os rasgos, os rebaixos e as mudanças de diâmetro, que concentram tensão (unidade 12).

**Exemplo.** No eixo da figura, os mancais estão a $300\ \text{mm}$ um do outro, e a engrenagem fica a $100\ \text{mm}$ de A. Ela recebe $F_t = 3000\ \text{N}$ na horizontal e $F_r = 1092\ \text{N}$ na vertical, e tem $d_p = 200\ \text{mm}$. Numa viga biapoiada, uma força $F$ a uma distância $a$ de um apoio e $b$ do outro dá, no ponto dela, $M = Fab/L$:
- na horizontal, $M_h = 3000 \times 0{,}1 \times 0{,}2/0{,}3 = 200\ {\text{N}\cdot\text{m}}$;
- na vertical, $M_v = 1092 \times 0{,}1 \times 0{,}2/0{,}3 = 72{,}8\ {\text{N}\cdot\text{m}}$.

Na engrenagem, $M_f = \sqrt{200^2 + 72{,}8^2} \approx 213\ {\text{N}\cdot\text{m}}$. O momento de torção, $M_t = 3000 \times 0{,}1 = 300\ {\text{N}\cdot\text{m}}$, só existe entre a engrenagem e o acoplamento. A seção crítica fica logo ao lado da engrenagem, do lado do acoplamento, onde os dois agem juntos.
