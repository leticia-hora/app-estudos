Quando o fluido acelera, a pressão muda. A **equação de Bernoulli** é a segunda lei de Newton aplicada a uma partícula de fluido que anda ao longo de uma **linha de corrente**, quando o atrito pode ser desprezado.

## A equação

Entre dois pontos 1 e 2 da mesma linha de corrente:

$$p_1 + \frac{\rho V_1^2}{2} + \rho g z_1 = p_2 + \frac{\rho V_2^2}{2} + \rho g z_2$$

Ela vale com quatro **hipóteses**, que a prova pede por escrito:
- regime permanente;
- escoamento incompressível;
- sem atrito (efeitos viscosos desprezíveis entre 1 e 2);
- ao longo de uma linha de corrente, sem bomba ou turbina entre os pontos.

Dividindo tudo por $\rho g$, cada termo vira uma altura (a **carga**, em metros): carga de pressão $p/\gamma$, carga de velocidade $V^2/2g$ e carga de elevação $z$. A soma, a carga total, é constante.

![Água sai de um reservatório por um tubo horizontal que se estreita. A linha de energia fica no nível da superfície. Nos tubos piezométricos, a água sobe até a linha piezométrica, que desce onde o tubo estreita e a velocidade cresce. No ponto 2, a carga total se divide em V²/2g, p/γ e z.](../figuras/linha-de-energia.svg)

Desenhada, a carga total é a **linha de energia**: sem atrito, ela fica na altura da superfície do reservatório. Um tubo piezométrico mostra só $p/\gamma + z$, a **linha piezométrica**. A distância entre as duas é $V^2/2g$: onde o tubo estreita e a velocidade cresce, a pressão cai.

## Pressões estática, dinâmica e de estagnação

- **Estática**, $p$: a que um sensor sente andando junto com o fluido.
- **Dinâmica**, $\rho V^2/2$: o quanto a pressão subiria se o fluido parasse sem perdas.
- **De estagnação**, $p_0 = p + \rho V^2/2$: a pressão num ponto onde o fluido para, como o nariz de um avião.

**Exemplo.** Ar a $50\ \text{m/s}$, com $\rho = 1{,}2\ \text{kg/m}^3$, tem pressão dinâmica

$$\frac{\rho V^2}{2} = \frac{1{,}2 \cdot 50^2}{2} = 1500\ \text{Pa}$$

No ponto de estagnação, a pressão fica $1{,}5\ \text{kPa}$ acima da estática.

## Como usar na prova

Escolha os pontos 1 e 2 onde quase tudo é conhecido:
- superfície livre de um **reservatório grande**: pressão atmosférica e velocidade desprezível;
- **jato livre** saindo para o ar: a pressão no jato é a atmosférica;
- a velocidade num ponto sai da vazão, pela continuidade: $V_1 A_1 = V_2 A_2$.

Com pressões manométricas, a atmosfera some das contas.
