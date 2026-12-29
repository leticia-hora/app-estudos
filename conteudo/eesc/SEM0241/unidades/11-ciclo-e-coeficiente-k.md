A curva de Wöhler do catálogo vale para um tipo de ciclo. As peças reais têm ciclos diferentes, e a mesma tensão máxima cansa mais ou menos conforme a forma dele.

## Os números de um ciclo
$S$ é uma tensão qualquer, normal ou de cisalhamento, com o sinal: tração positiva e compressão negativa.
- A média: $S_{\text{méd}} = (S_{\text{máx}} + S_{\text{mín}})/2$.
- A amplitude: $S_a = (S_{\text{máx}} - S_{\text{mín}})/2$.
- A maior em módulo, $S_m$: entre $|S_{\text{máx}}|$ e $|S_{\text{mín}}|$.

O **coeficiente de variação da solicitação** resume a forma do ciclo:

$$k = \frac{S_m}{|S_{\text{méd}}|}$$

![Cinco ciclos de tensão no tempo: contínua, com k igual a 1; pulsatória ondulada, com k entre 1 e 2; pulsatória, com k igual a 2; alternada, com k maior que 2; e alternada simétrica, com k infinito.](../figuras/tipos-de-ciclo.svg)

- **Contínua:** $k = 1$, sem fadiga.
- **Pulsatória ondulada:** $1 < k < 2$; varia sem chegar a zero.
- **Pulsatória:** $k = 2$; vai de zero ao máximo.
- **Alternada:** $k > 2$; troca de sinal.
- **Alternada simétrica:** $k \to \infty$; a média é zero.

Quanto maior o $k$, mais severo é o ciclo. No Shigley, a mesma informação vem na razão entre a amplitude e a média: $\sigma_a/\sigma_m = k - 1$.

## O eixo que gira
Uma força fixa parece uma carga constante. Para uma fibra do eixo que gira, não é: a cada volta ela passa pela tração e pela compressão.

![Eixo que gira com uma força fixa para baixo: a fibra A passa por cima, comprimida, e por baixo, tracionada, e a tensão nela é uma senoide de média zero.](../figuras/eixo-girante-ciclo.svg)

- **Flexão, eixo girando, força fixa:** alternada simétrica.
- **Flexão, eixo parado, força fixa:** contínua.
- **Torção com momento constante:** contínua, mesmo com o eixo girando.
- **Torção que liga e desliga:** pulsatória. Com inversão do momento, alternada.

Uma força normal constante desloca a média da flexão:

$$\sigma_{\text{máx, mín}} = \frac{N}{A} \pm \frac{M_f}{W_f}$$

**Exemplo.** Um eixo de $40\ \text{mm}$ gira com $M_f = 200\ {\text{N}\cdot\text{m}}$ e uma força axial de tração de $20\ \text{kN}$. A flexão dá $\pm 31{,}8\ \text{MPa}$, e a força normal, $15{,}9\ \text{MPa}$. O ciclo vai de $-15{,}9$ a $47{,}7\ \text{MPa}$, com média $15{,}9\ \text{MPa}$: $k = 47{,}7/15{,}9 = 3{,}0$.
