Falta escolher a interferência. Pouca, e o cubo escorrega. Muita, e o material escoa. O ajuste certo fica entre os dois limites, mesmo com as peças variando dentro da tolerância.

## A menor que segura
$$u_m = \frac{H}{q_1\,L\left[1 - \left(\frac{d}{D}\right)^e\right]}$$

- Aço com aço: $q_1 = 5 \times 10^4\ \text{MPa}$ e $e = 2$.
- Eixo de aço e cubo de ferro fundido: $q_1 = 3{,}7 \times 10^4\ \text{MPa}$ e $e = 1$.

O $q_1$ vem de ensaios e já traz o atrito dentro. Num eixo maciço, com cubo do mesmo aço, a pressão do ajuste é:

$$p = \frac{u\,E}{2d}\left[1 - \left(\frac{d}{D}\right)^2\right]$$

Com essa pressão, $H = \mu\,p\,\pi\,d\,L$ dá $q_1 = \pi\mu E/2$, e o valor da tabela equivale a $\mu = 0{,}15$.

## A maior que não escoa
- Aço com aço: $u_e = 3{,}5\,d/1000$.
- Cubo de ferro fundido: $u_e = 2{,}2\,d/1000$.

Acima dela, o material escoa, e apertar mais não aumenta a força.

## O ajuste ISO
![Campos de tolerância para 50 mm: o furo H7 vai de 0 a mais 25 micrômetros, e o eixo s6, de mais 43 a mais 59; a menor interferência é 18, e a maior, 59.](../figuras/campos-de-tolerancia.svg)

No sistema furo-base, o furo é sempre H, que começa na medida nominal. A letra do eixo dá o aperto, que cresce de p para r, s, t, u, x e z. O número dá o tamanho da tolerância.
- **A menor interferência do ajuste** é a do menor eixo no maior furo, e tem de passar de $u_m$.
- **A maior** é a do maior eixo no menor furo, e tem de ficar abaixo de $u_e$.

Entre os ajustes que servem, fique com o menos apertado: ele pede menos calor na montagem.

**Exemplo.** O eixo de $50\ \text{mm}$ precisa de $H = 21\,277\ \text{N}$, num cubo de aço com $L = 40$ e $D = 110\ \text{mm}$. A conta dá $u_m = 13{,}4\ \mu\text{m}$ e $u_e = 175\ \mu\text{m}$. O eixo r6 vai de $+34$ a $+50$, e a menor interferência é $34 - 25 = 9$: não chega. O s6 dá de $18$ a $59\ \mu\text{m}$: serve. O ajuste é 50 H7/s6.
