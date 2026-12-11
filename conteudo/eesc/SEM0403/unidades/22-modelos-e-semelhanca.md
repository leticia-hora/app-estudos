Ensaiar um avião ou um navio em tamanho real é caro. Ensaia-se um **modelo** menor, e os resultados passam para o **protótipo** (o objeto real) pela semelhança.

## Os três níveis de semelhança

- **Geométrica:** o modelo é uma cópia em escala, com todas as razões de comprimento iguais.
- **Cinemática:** as linhas de corrente têm a mesma forma; as velocidades em pontos correspondentes guardam a mesma razão.
- **Dinâmica:** as forças em pontos correspondentes guardam a mesma razão. Acontece quando **todos os grupos adimensionais independentes são iguais** no modelo e no protótipo.

Se a semelhança dinâmica vale, os grupos dependentes (como o coeficiente de arrasto) também são iguais, e o resultado do modelo vale para o protótipo.

## Qual grupo igualar

![Um túnel de vento com um modelo de carro em escala reduzida. O ar entra pela esquerda com velocidade V_m, e uma balança embaixo do modelo mede a força de arrasto F_m.](../figuras/tunel.svg)

- Corpo **dentro** do fluido, sem superfície livre (carro, avião, tubo): igualar **Reynolds**.
- Escoamento **com superfície livre** (navio, vertedouro, rio): igualar **Froude**.

Nem sempre dá para igualar os dois, e o ensaio escolhe o mais importante.

## Igualando Reynolds

Com $Re_m = Re_p$:

$$V_m = V_p \frac{L_p}{L_m} \frac{\nu_m}{\nu_p}$$

Num modelo menor e no mesmo fluido, a velocidade do modelo tem de ser **maior**. Use a viscosidade de cada fluido **na temperatura de cada ensaio**: é uma armadilha comum de prova.

**Exemplo.** Um carro de $4\ \text{m}$ anda a $30\ \text{m/s}$ no ar ($\nu = 1{,}5 \times 10^{-5}\ \text{m}^2/\text{s}$). Um modelo 1:5 num túnel de **água** ($\nu = 1{,}0 \times 10^{-6}\ \text{m}^2/\text{s}$) precisa de

$$V_m = 30 \cdot 5 \cdot \frac{1{,}0 \times 10^{-6}}{1{,}5 \times 10^{-5}} = 10\ \text{m/s}$$

No ar, seriam $150\ \text{m/s}$, rápido demais. A força passa do modelo para o protótipo com o coeficiente de arrasto igual:

$$\frac{F_p}{F_m} = \frac{\rho_p}{\rho_m} \left(\frac{V_p}{V_m}\right)^2 \left(\frac{L_p}{L_m}\right)^2$$

Se o modelo mede $1000\ \text{N}$, o carro tem $1000 \cdot (1{,}2/1000) \cdot 3^2 \cdot 5^2 = 270\ \text{N}$ de arrasto.

## Igualando Froude

Com $Fr_m = Fr_p$ e a mesma gravidade, $V_m = V_p \sqrt{L_m/L_p}$. Num modelo de navio 1:25, a velocidade cai a um quinto.
