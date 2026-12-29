O mancal de rolamento põe esferas ou rolos entre o eixo e a caixa. O **mancal de deslizamento** não põe nada disso: o eixo gira dentro de uma **bucha**, com óleo no meio.

![Mancal de deslizamento em corte: o eixo de diâmetro d dentro da bucha de largura b, com uma folga cheia de óleo.](../figuras/mancal-de-deslizamento.svg)

- **Prefira o deslizamento** em eixos grandes, em rotação alta sem parar, com choques, quando o silêncio importa, ou quando a bucha tem de abrir em duas metades, como na biela.
- **Prefira o rolamento** com muitas partidas, rotação baixa e pouca manutenção. O atrito dele já é baixo na partida.

## A viscosidade
![Película de óleo de espessura h: junto do eixo, o óleo anda com ele; junto da bucha, fica parado.](../figuras/cisalhamento-do-oleo.svg)

O óleo gruda nas duas superfícies, e as camadas do meio escorregam umas sobre as outras. A tensão que isso pede é:

$$\tau = \eta\,\frac{v}{h}$$

- **Dinâmica,** $\eta$, em Pa·s: é a da conta. A da água é $0{,}001$; a de um óleo de mancal quente, perto de $0{,}01$.
- **Cinemática,** $\nu = \eta/\rho$, em mm²/s: é a do catálogo de óleos. Com $\rho = 870\ \text{kg/m}^3$, 10 mm²/s são $0{,}0087$ Pa·s.

As duas caem muito quando o óleo esquenta.

## Os três regimes
![Curva de Stribeck: o atrito é alto no regime limite, cai no misto até um mínimo e sobe devagar na película completa.](../figuras/curva-de-stribeck.svg)

- **Limite:** as pontas da rugosidade se tocam. $\mu$ perto de 0,1, com desgaste.
- **Misto:** parte da carga vai no óleo, parte nas pontas.
- **Película completa:** o óleo separa tudo. $\mu$ de 0,002 a 0,01, sem desgaste.

À direita do mínimo, o mancal se corrige sozinho: se o óleo esquenta, a viscosidade cai, o atrito cai e o calor diminui. À esquerda é o contrário: quanto mais esquenta, mais atrito, até a bucha fundir.

## O atrito com o eixo centrado
Com pouca carga, o eixo gira no centro da folga, e a tensão do óleo dá a **equação de Petroff**:

$$\mu = \frac{\pi\,\eta\,\omega}{p\,\psi}$$

- $p = F/(b\,d)$ é a pressão média, na área projetada do eixo.
- $\psi = (D - d)/d$ é a folga relativa, perto de um milésimo. $D$ é o furo da bucha.

**Exemplo.** Um eixo de $100\ \text{mm}$ gira a $900\ \text{rpm}$ numa bucha de $80\ \text{mm}$, com $10\ \text{kN}$, $\psi = 0{,}0012$ e $\eta = 0{,}009$ Pa·s. $p = 1{,}25\ \text{MPa}$, $\omega = 94{,}2\ \text{rad/s}$ e $\mu = 0{,}0018$. Com a carga, o eixo sai do centro, e o atrito real é maior: a próxima unidade mostra quanto.
