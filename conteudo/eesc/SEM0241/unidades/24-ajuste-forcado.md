No ajuste forçado, o eixo é um pouco maior que o furo. A diferença é a **interferência**, de alguns centésimos de milímetro. Depois de montados, o cubo fica esticado, o eixo, comprimido, e entre os dois nasce uma pressão.

![À esquerda, o eixo um pouco maior que o furo do cubo; à direita, os dois montados, com a pressão p em toda a volta do contato.](../figuras/ajuste-forcado.svg)

## Da pressão à força
O momento de torção chega à superfície do eixo como uma força tangencial:

$$U = \frac{2M_t}{d}$$

O atrito age em toda a área de contato, que vale $\pi d L$. A maior força que ele segura é a **força de retenção**:

$$H = \mu\,p\,\pi\,d\,L$$

Se a engrenagem também empurra o eixo de lado, com uma força axial, use a soma das duas: $\sqrt{U^2 + F_a^2}$ no lugar de $U$.

## Depois que escorrega, segura menos
![Gráfico da força contra o escorregamento: ela sobe até o pico H, com o cubo parado, e cai para H R, com o cubo escorregando; a força U do momento fica abaixo de H R.](../figuras/escorregamento.svg)

O atrito parado é maior que o de deslizamento. Uma sobrecarga rápida faz o cubo escorregar, e daí em diante a união só segura a **força de deslizamento**, $H_R$:
- cubo montado a quente ou em assento cônico: $H_R = 0{,}47\,H$;
- cubo montado na prensa: $H_R = 0{,}66\,H$.

O projeto exige $H_R \ge U$. Assim, passada a sobrecarga, o cubo volta a segurar sozinho.

## O comprimento mínimo
A pressão não pode esmagar o material mais fraco:

$$L_{\text{mín}} = \frac{U}{\pi\,\mu\,d\,p_{adm}}$$

- **Atrito:** $\mu$ de 0,15, com óleo, a 0,30, a seco.
- **Pressão admissível:** de 30 a 50 MPa no cubo de ferro fundido e de 50 a 90 MPa no de aço.

**Exemplo.** Um eixo de $50\ \text{mm}$ leva $250\ {\text{N}\cdot\text{m}}$ a um cubo de aço, montado a quente. $U = 2 \times 250/0{,}05 = 10\,000\ \text{N}$, e a união precisa de $H = 10\,000/0{,}47 = 21\,277\ \text{N}$. Com $\mu = 0{,}2$ e $60\ \text{MPa}$, $L_{\text{mín}} = 5{,}3\ \text{mm}$. O cubo estimado, de $40\ \text{mm}$, passa com folga.
