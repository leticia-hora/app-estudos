O eixo já tem medida, degraus e rasgos. Agora cada seção passa pela conta de fadiga.

## Dois ciclos numa tensão só
No eixo que gira com potência constante, a flexão é alternada simétrica e a torção é contínua. O material tem um limite para cada uma, e o fator $H$ faz a conversão:

$$\sigma^* = \sqrt{\sigma_{\text{máx}}^2 + H^2\tau^2}$$

$$H = \frac{S_{Faf}\,\beta_{kt}}{\tau_e\,\beta_{kf}}$$

- $S_{Faf}/\beta_{kf}$ é o limite da flexão, com o entalhe.
- $\tau_e/\beta_{kt}$ é o da torção contínua, com $\tau_e = 0{,}577\,\sigma_e$.

$H$ é a razão entre os dois limites; o que aparece nos dois se cancela. O critério compara com a admissível da **flexão**:

$$\sigma^* \le \frac{S_{Faf}\,b_1\,b_2}{\beta_{kf}\,\eta_1\cdots\eta_5}$$

## Todas as seções

![Eixo com degraus e cinco seções marcadas: o assento do mancal, os dois degraus, o rasgo de chaveta sob a engrenagem e o degrau da ponta, com o diagrama do momento de flexão embaixo.](../figuras/secoes-do-eixo.svg)

Cada seção tem momentos, diâmetro e entalhe próprios. Confira:
- o meio de cada cubo com rasgo de chaveta;
- cada degrau, com o **diâmetro menor**;
- a borda dos cubos montados com aperto.

Uma seção com momento menor pode ser a crítica, se for mais fina.

## Passou ou não
Olhe a razão entre a admissível e $\sigma^*$:
- **De 1,0 a 1,2:** bom, o eixo passa sem sobrar.
- **Abaixo de 1:** aumente o diâmetro, $d_{novo} = d\sqrt[3]{\sigma^*/S_{F,adm}}$, e refaça a conta, porque $b_2$ e $\beta_k$ mudam.
- **Bem acima de 1,2:** sobra material. Diminua, a não ser que o rolamento, a rigidez ou a montagem peçam a medida.

**Exemplo.** Sob a engrenagem, $d = 45\ \text{mm}$, $M_f = 480$ e $M_t = 290\ {\text{N}\cdot\text{m}}$: $\sigma = 53{,}7$ e $\tau = 16{,}2\ \text{MPa}$. O aço tem $S_{Faf} = 300$ e $\sigma_e = 360\ \text{MPa}$; o rasgo, $\beta_{kf} = 1{,}8$ e $\beta_{kt} = 1{,}6$. Então $H = 300 \times 1{,}6/(208 \times 1{,}8) = 1{,}28$ e

$$\sigma^* = \sqrt{53{,}7^2 + (1{,}28 \times 16{,}2)^2}$$

ou $57{,}5\ \text{MPa}$. Com $b_1 = 0{,}83$, $b_2 = 0{,}82$ e $\eta = 1{,}7$ no total, a admissível é $66{,}7\ \text{MPa}$. A razão é $1{,}16$: passa.
