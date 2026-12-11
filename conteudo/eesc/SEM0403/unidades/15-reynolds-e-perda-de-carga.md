Num tubo de verdade, o atrito com a parede consome energia mecânica. Essa energia perdida, por unidade de peso, é a **perda de carga** $h_L$ que apareceu na equação da energia. Para calculá-la, o primeiro passo é saber se o escoamento é laminar ou turbulento.

## O número de Reynolds

$$Re = \frac{\rho V D}{\mu} = \frac{V D}{\nu}$$

Ele compara a inércia com o atrito viscoso. Num tubo:
- $Re < 2300$: **laminar**, com camadas que deslizam umas sobre as outras;
- $Re > 4000$: **turbulento**, com redemoinhos que misturam o fluido;
- entre os dois, transição.

Na prática, quase todo escoamento de água em tubulação é turbulento.

## A equação de Darcy-Weisbach

Num trecho reto de comprimento $L$ e diâmetro $D$:

$$h_L = f \frac{L}{D} \frac{V^2}{2g}$$

O **fator de atrito** $f$ é adimensional e depende do regime. A perda cresce com o comprimento e com o quadrado da velocidade.

Num tubo horizontal de diâmetro constante, a equação da energia diz que toda a perda aparece como queda de pressão: $\Delta p = \gamma h_L$.

## O escoamento laminar

![Perfil de velocidade parabólico num tubo de raio R: a velocidade é zero na parede e máxima no centro, igual a u_max. Uma faixa anular de raio r e espessura dr mostra o elemento de área da integral.](../figuras/perfil-tubo.svg)

No laminar, o perfil é parabólico (tópico 7 deduz) e o fator de atrito sai da teoria, sem tabela:

$$f = \frac{64}{Re}$$

Não depende da rugosidade da parede.

**Exemplo.** Água a 20 °C ($\nu = 1{,}004 \times 10^{-6}\ \text{m}^2/\text{s}$) a $0{,}1\ \text{m/s}$ num tubo de $2\ \text{cm}$:

$$Re = \frac{0{,}1 \cdot 0{,}02}{1{,}004 \times 10^{-6}} \approx 1992$$

É laminar, com $f = 64/1992 \approx 0{,}0321$. Em $10\ \text{m}$ de tubo:

$$h_L = 0{,}0321 \cdot \frac{10}{0{,}02} \cdot \frac{0{,}1^2}{2 \cdot 9{,}81} \approx 8{,}19\ \text{mm}$$

## Onde a prova cobra

O primeiro item de quase toda questão de tubulação é calcular $Re$ e dizer o regime, porque ele decide como achar $f$. Cuide das unidades da viscosidade: $\mu$ em $\text{Pa}\cdot\text{s}$ com $\rho$, ou $\nu$ em $\text{m}^2/\text{s}$ sozinha.
