Uma **vibração** é um movimento que se repete em torno de uma posição de equilíbrio. O pêndulo de um relógio, a corda de um violão, o motor de um carro em marcha lenta e a asa de um avião em voo vibram.

Para vibrar, um sistema precisa de um meio de guardar **energia potencial** (uma mola, ou a gravidade, num pêndulo) e de um meio de guardar **energia cinética** (uma massa ou uma inércia). A vibração é a troca de uma energia pela outra: na posição de equilíbrio, a energia é toda cinética; nos extremos, toda potencial. Quando há um meio de **dissipar energia**, como um amortecedor ou o atrito, a amplitude cai a cada ciclo.

## Os três elementos

Os modelos de vibração são montados com três elementos ideais:
- a **mola**, de rigidez $k$, que faz uma força proporcional ao deslocamento;
- a **massa** $m$, ou o momento de inércia $J$ quando a peça gira, que resiste à aceleração;
- o **amortecedor**, de coeficiente $c$, que faz uma força proporcional à velocidade e dissipa energia.

## Graus de liberdade

![Três sistemas e seus graus de liberdade. Um pêndulo simples, descrito só pelo ângulo theta: 1 grau de liberdade. Um bloco preso a uma mola, que só anda na horizontal, descrito por x: 1 grau de liberdade. Um carro visto de lado, modelado como uma barra rígida sobre duas molas, que sobe e gira: 2 graus de liberdade, x e theta.](../figuras/graus-de-liberdade.svg)

O **número de graus de liberdade** (GDL) é o número mínimo de coordenadas independentes que descrevem a posição de todas as partes do sistema a qualquer instante:
- um pêndulo simples que oscila num plano precisa só do ângulo $\theta$: 1 grau de liberdade;
- um bloco que desliza preso a uma mola precisa só do deslocamento $x$: 1 grau de liberdade;
- um carro visto de lado, tratado como uma barra rígida sobre duas molas, sobe e gira ao mesmo tempo: 2 graus de liberdade, o deslocamento $x$ do centro de massa e o ângulo $\theta$ de arfagem.

Coordenadas a mais, ligadas por um vínculo, não contam. As coordenadas $x$ e $y$ da massa do pêndulo estão presas por $x^2 + y^2 = l^2$, e sobra uma só independente.

Um corpo elástico, como uma viga, tem infinitos pontos de massa e precisa de infinitas coordenadas para descrever a sua forma: é um **sistema contínuo**. Um sistema com um número finito de graus de liberdade é **discreto**. Na prática, quase todo sistema contínuo é aproximado por um discreto, com massas, molas e amortecedores concentrados; mais graus de liberdade dão um modelo mais fiel.

## Como classificar uma vibração
- **Livre ou forçada.** Na livre, o sistema recebe uma perturbação inicial e vibra sozinho. Na forçada, uma força externa age durante o movimento. Quando a frequência da força coincide com uma frequência natural do sistema, acontece a **ressonância**, com amplitudes perigosas.
- **Sem ou com amortecimento.** Sem perda de energia, a amplitude se mantém; com perda, ela cai. Muitas vezes o amortecimento é pequeno e pode ser desprezado, menos perto da ressonância, onde é ele que limita a amplitude.
- **Linear ou não linear.** Se a mola, a massa e o amortecedor são lineares, a equação do movimento é linear e vale a **superposição**: a resposta a duas forças é a soma das respostas a cada uma. Uma mola com $F = a x^3$ ou o pêndulo, com $\operatorname{sen}\theta$, dão equações não lineares, que para pequenos deslocamentos costumam ser linearizadas.
- **Determinística ou aleatória.** A força de um motor desbalanceado é conhecida a cada instante; a de um terremoto ou a de uma pista irregular só se descreve por estatística.

## Do sistema real ao modelo

A análise segue quatro passos:
- o **modelo físico**: decidir o que é massa, o que é mola e o que é amortecedor, e quantos graus de liberdade bastam;
- as **equações do movimento**, pela segunda lei de Newton ou por energia;
- a **solução** das equações, que dá a resposta no tempo ou a amplitude;
- a **interpretação**: a amplitude é aceitável? Há risco de ressonância?

**Exemplo.** Uma máquina sobre um coxim de borracha pode ser modelada com 1 grau de liberdade: a máquina é a massa $m$; a borracha é, ao mesmo tempo, a mola $k$ e o amortecedor $c$; e a coordenada é o deslocamento vertical $x$ da máquina. O modelo esquece que a máquina também pode girar e que a borracha tem massa. Só vale a pena incluir essas partes do movimento se elas importarem para a pergunta.
