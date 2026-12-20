Às vezes quem vibra não é uma força sobre a massa, mas o **apoio**: o carro numa estrada ondulada, um instrumento preso numa estrutura que vibra, um prédio num terremoto. Seja $y(t) = Y\operatorname{sen}\omega t$ o movimento da base. A mola e o amortecedor reagem ao movimento relativo:

$$m\ddot x + c(\dot x - \dot y) + k(x - y) = 0$$

![Massa m sobre uma mola k e um amortecedor c, presos a uma base que se move para cima e para baixo com deslocamento y igual a Y seno omega t; x é o deslocamento absoluto da massa.](../figuras/base.svg)

## Movimento absoluto da massa

A razão entre a amplitude da massa e a da base é a **transmissibilidade de deslocamento**:

$$T_d = \frac{X}{Y} = \frac{\sqrt{1 + (2\zeta r)^2}}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

Ela vale 1 para $r \to 0$ (a massa acompanha a base), cresce perto da ressonância e fica **menor que 1 só acima de** $r = \sqrt2$. A força que a base transmite à massa tem amplitude $F_T = kY\,r^2\,T_d$.

## Movimento relativo

Para um instrumento preso à base, interessa o movimento da massa **em relação à base**, $z = x - y$:

$$\frac{Z}{Y} = \frac{r^2}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

a mesma forma do desbalanceamento. Ela explica os instrumentos de medição:
- o **sismômetro** mede deslocamento: tem frequência natural bem baixa, $r \gg 1$, e então $Z \approx Y$. A massa fica quase parada no espaço, e o movimento relativo é o da base;
- o **acelerômetro** mede aceleração: tem frequência natural bem alta, $r \ll 1$, e então $Z \approx \omega^2 Y/\omega_n^2$. O movimento relativo é proporcional à aceleração da base.

## A estrada ondulada

![Modelo de 1 grau de liberdade de um carro: a massa m sobre a suspensão, com uma mola k e um amortecedor c, presos a uma roda sem massa que segue uma pista em forma de senoide, de comprimento de onda lambda e amplitude Y. O carro anda com velocidade v.](../figuras/carro-pista.svg)

Um carro que anda a uma velocidade $v$ sobre uma pista ondulada de comprimento de onda $\lambda$ sente a pista subir e descer com a frequência

$$\omega = \frac{2\pi v}{\lambda}$$

Cada velocidade dá um $r$ diferente. A pior velocidade é a que leva à ressonância; acima dela, quanto mais rápido, menos o carro balança.

**Exemplo.** Um carro de $1200\ \text{kg}$, com $k = 400\ \text{kN/m}$ e $\zeta = 0{,}4$, anda a $72\ \text{km/h}$ numa pista com $\lambda = 5\ \text{m}$ e $Y = 20\ \text{mm}$. Então $\omega = 2\pi \cdot 20/5 = 25{,}1\ \text{rad/s}$, $\omega_n = 18{,}3\ \text{rad/s}$ e $r = 1{,}38$, com $(1 - r^2)^2 \approx 0{,}80$ e $(2\zeta r)^2 \approx 1{,}21$:

$$\frac{X}{Y} = \frac{\sqrt{1 + 1{,}21}}{\sqrt{0{,}80 + 1{,}21}} \approx 1{,}05$$

e a amplitude do carro é $X \approx 21\ \text{mm}$, um pouco maior que a da pista.
