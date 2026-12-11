Num escoamento em torno de um corpo, a viscosidade só pesa numa faixa fina junto à superfície: a **camada limite**. Fora dela, o escoamento é quase sem atrito, e Bernoulli vale. Foi essa ideia, de Prandtl, que resolveu o paradoxo de d'Alembert.

## Como ela cresce

![Uma placa plana com o escoamento uniforme U vindo da esquerda. A camada limite começa com espessura zero na borda de ataque e engrossa ao longo da placa: primeiro laminar, fina; depois de uma região de transição, turbulenta e mais grossa. Dentro dela, o perfil de velocidade vai de zero na placa até U na borda.](../figuras/camada-limite.svg)

Numa placa plana alinhada com o escoamento, a camada limite começa com espessura zero na borda de ataque e engrossa ao longo da placa. O número de Reynolds local usa a distância $x$ desde a borda:

$$Re_x = \frac{U x}{\nu}$$

Ela é **laminar** até $Re_x \approx 5 \times 10^5$ e depois passa a **turbulenta**, mais grossa e com mais atrito. No regime laminar, a solução de Blasius dá a espessura:

$$\delta \approx \frac{5 x}{\sqrt{Re_x}}$$

**Exemplo.** Ar a $5\ \text{m/s}$ ($\nu = 1{,}5 \times 10^{-5}\ \text{m}^2/\text{s}$), a $1\ \text{m}$ da borda: $Re_x \approx 3{,}33 \times 10^5$, ainda laminar, e

$$\delta \approx \frac{5 \cdot 1}{\sqrt{333\,333}} \approx 8{,}66\ \text{mm}$$

Menos de um centímetro, depois de um metro de placa.

## O arrasto de atrito

O atrito na placa freia o fluido da camada limite. Por quantidade de movimento num volume de controle em volta da placa, o arrasto por unidade de largura é o **déficit de quantidade de movimento** que sai:

$$D = \rho \int_0^\delta u\,(U - u)\, dy$$

Com o perfil de Blasius, o coeficiente de arrasto de uma placa laminar de comprimento $L$ é $C_D = 1{,}328/\sqrt{Re_L}$.

A continuidade no mesmo volume de controle mostra outra coisa: como o fluido junto à placa anda mais devagar, parte da massa que entra sai pela fronteira de cima. A camada limite empurra o escoamento para fora.

## A separação

Quando a pressão **cresce** no sentido do escoamento (gradiente **adverso**, como na traseira de um cilindro ou no extradorso de uma asa muito inclinada), o fluido lento perto da parede não tem energia para subir a ladeira de pressão. Ele para, volta, e a camada limite **descola**. Atrás do ponto de separação fica uma esteira de redemoinhos com pressão baixa.

Uma camada limite turbulenta mistura mais energia até a parede e aguenta mais tempo antes de separar. É por isso que bolas de golfe têm covinhas.
