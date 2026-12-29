O acoplamento une a ponta de um eixo à de outro: a do motor à do redutor, por exemplo. Para escolher, a primeira pergunta é se os dois eixos ficam mesmo alinhados.

## Desalinhamentos
![Dois eixos em três situações: afastados na direção do eixo, deslocados em paralelo e formando um ângulo.](../figuras/desalinhamentos.svg)

Dois eixos podem ficar separados na direção axial, deslocados na transversal ou em ângulo. A causa é a montagem, o calor ou a base que cede. Num acoplamento rígido, o desalinhamento vira flexão: ele sobrecarrega os mancais e o eixo e faz vibrar.

## Três grupos
- **Rígidos:** flanges, luva partida, dentes frontais. Só para eixos bem alinhados.
- **De compensação:** aceitam desalinhamento, e os de borracha, couro ou mola também amortecem choques. São os usuais entre o motor e a máquina.
- **De engate:** ligam e desligam os eixos, como as embreagens. Não compensam desalinhamento.

Escolha pelo catálogo, com o momento nominal multiplicado por um fator de serviço. Ele cresce com os choques, as partidas e as inversões.

## Flange rígido
![Dois flanges unidos por parafusos num círculo de diâmetro Dk; os parafusos apertam os flanges, e o atrito entre eles leva o momento.](../figuras/acoplamento-de-flange.svg)

Os parafusos apertam um flange contra o outro, e quem leva o momento é o atrito. A força em cada um dos $n$ parafusos:

$$P = \frac{2M_t}{D_k\,n\,\mu}$$

Se eles afrouxam, o momento passa a cortar os parafusos, que não foram feitos para isso.

## Junta cardan
![Junta cardan entre dois eixos em ângulo beta, e a rotação do eixo movido, que oscila duas vezes por volta.](../figuras/junta-cardan.svg)

A cardan aceita ângulos grandes, mas a rotação do eixo movido oscila a cada volta, entre $n\cos\beta$ e $n/\cos\beta$. Duas juntas com ângulos iguais, uma depois da outra, cancelam a oscilação.

**Exemplo.** Um flange com $D_k = 120\ \text{mm}$ e 6 parafusos leva $1200\ {\text{N}\cdot\text{m}}$, com $\mu = 0{,}2$. Cada parafuso precisa de $P = 2 \times 1200/(0{,}12 \times 6 \times 0{,}2) = 16{,}7\ \text{kN}$. Num M12, com $76{,}3\ \text{mm}^2$ de núcleo, são $218\ \text{MPa}$.
