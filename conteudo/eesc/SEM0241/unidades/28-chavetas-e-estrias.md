A chaveta é a união mais comum: uma barra de aço metade no eixo, metade no cubo. O eixo empurra a barra, e a barra empurra o cubo.

## A chaveta plana
![Seção do eixo com a chaveta: largura b, altura h, profundidade t1 no eixo e h menos t1 no cubo, com a força U na lateral.](../figuras/chaveta-plana.svg)

A largura $b$, a altura $h$ e a profundidade $t_1$ no eixo são de norma, conforme o diâmetro. O que se calcula é o comprimento, em três verificações, com $U = 2M_t/d$:
- **Esmagamento no cubo:** $p = \dfrac{U}{(h - t_1)\,L}$. Costuma mandar, porque o lado do cubo é o mais raso.
- **Esmagamento no eixo:** $p = \dfrac{U}{t_1\,L}$.
- **Corte da chaveta:** $\tau = \dfrac{U}{b\,L}$.

Do primeiro sai o comprimento mínimo, com $i$ chavetas:

$$L_{\text{mín}} = \frac{2M_t}{(h - t_1)\,d\,p_{adm}\,i}$$

Em cada contato vale a pressão admissível do material mais fraco. Os valores da disciplina, para carga pulsatória:
- aço 1020, 65 MPa; 1030, 88; 1040, 105; 1050, 120;
- fundido nodular ou aço fundido, 55 MPa; ferro fundido cinzento, 45;
- corte, do 1020 ao 1050: 36, 48, 58 e 68 MPa.

Multiplique por 1,5 na carga constante e por 0,7 na alternada. Duas chavetas não encostam juntas: cada uma conta 0,75. Se nem duas bastam, a união é outra.

## O eixo estriado
![Seção de um eixo com oito estrias, com o diâmetro interno d1, o externo d2 e a largura b de cada estria.](../figuras/eixo-estriado.svg)

As estrias são muitas chavetas feitas no próprio eixo. Servem para momento alto, com inversão e choque, e para cubos que deslizam:

$$M_t = 0{,}75\,i\,h\,r_m\,L\,p_{adm}$$

- O fator 0,75 existe porque nem todos os dentes encostam.
- $h = (d_2 - d_1)/2$ é a altura do dente, e $r_m = (d_1 + d_2)/4$, o raio médio.

**Exemplo.** Um eixo de $50\ \text{mm}$ leva $300\ {\text{N}\cdot\text{m}}$ constantes a um cubo de ferro fundido cinzento. A chaveta é de $16 \times 10\ \text{mm}$, com $t_1 = 6\ \text{mm}$. $U = 12\,000\ \text{N}$ e $p_{adm} = 1{,}5 \times 45 = 67{,}5\ \text{MPa}$: $L_{\text{mín}} = 12\,000/(4 \times 67{,}5) = 44{,}4\ \text{mm}$. O corte pediria só $13{,}9\ \text{mm}$.
