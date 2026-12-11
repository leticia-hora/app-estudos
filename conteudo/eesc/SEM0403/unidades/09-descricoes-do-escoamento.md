A cinemática descreve o movimento do fluido sem perguntar pelas forças. Há dois jeitos de olhar o mesmo escoamento.

## Lagrange e Euler

- **Descrição de Lagrange:** acompanha cada partícula de fluido, como uma câmera presa a ela. A posição de cada partícula é função do tempo.
- **Descrição de Euler:** fica parada em pontos fixos do espaço e registra o que passa por eles. O resultado é um **campo de velocidade**, $\vec V(x, y, z, t)$.

A mecânica dos fluidos usa quase sempre a de Euler, porque é o que um sensor fixo mede e porque o volume de controle (tópico 5) é uma região fixa do espaço.

O escoamento é **permanente** quando o campo não muda com o tempo num ponto fixo: $\partial \vec V/\partial t = 0$. Isso não quer dizer que a partícula não acelera (próxima unidade).

## Três tipos de linha

![Linhas de corrente de um escoamento num canto: hipérboles com x vezes y constante. O fluido desce junto ao eixo y, faz a curva perto da origem e sai junto ao eixo x. Na origem, o ponto de estagnação.](../figuras/canto.svg)

- **Linha de corrente:** tangente ao vetor velocidade em cada ponto, num mesmo instante. Ao longo dela, $dy/dx = v/u$.
- **Trajetória:** o caminho que uma partícula percorre ao longo do tempo.
- **Linha de emissão:** o lugar das partículas que passaram por um mesmo ponto, como a fumaça de um cigarro ou o corante num túnel de água.

Em regime permanente, as três coincidem. Fora dele, podem ser bem diferentes.

**Exemplo.** O escoamento num canto, $u = 2x$ e $v = -2y$ (em m/s, com $x$ e $y$ em metros). Na linha de corrente:

$$\frac{dy}{dx} = \frac{-2y}{2x} \quad \Rightarrow \quad xy = C$$

As linhas de corrente são hipérboles. Na origem, $u = v = 0$: é um ponto de estagnação, como o nariz de um corpo.

## Lagrange a partir de Euler

Para seguir uma partícula num campo dado, integre $dx/dt = u$ e $dy/dt = v$. No canto, $dx/dt = 2x$ dá $x = x_0 e^{2t}$: a partícula que passa por $x_0$ se afasta cada vez mais rápido, porque o campo é mais intenso longe da origem.
