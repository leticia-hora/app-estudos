A segunda lei de Newton num elemento infinitesimal de fluido newtoniano, incompressível e com viscosidade constante, dá as **equações de Navier-Stokes**. Junto com a continuidade, elas descrevem qualquer escoamento desse tipo.

## As equações

![Elemento de fluido de lados dx e dy. A pressão p age na face da esquerda, e p mais a sua variação, na da direita; a tensão de cisalhamento age nas faces de baixo e de cima, e o peso, no centro.](../figuras/elemento-tensoes.svg)

No elemento, a força líquida na direção $x$ vem da diferença de pressão entre as faces, da diferença das tensões viscosas e do peso. Dividindo pelo volume do elemento e trocando as tensões pela lei de Newton da viscosidade, chega-se à equação.

Na direção $x$ (as de $y$ e $z$ são iguais, trocando $u$, $\partial p/\partial x$ e $g_x$):

$$\rho\left(\frac{\partial u}{\partial t} + u \frac{\partial u}{\partial x} + v \frac{\partial u}{\partial y} + w \frac{\partial u}{\partial z}\right) = -\frac{\partial p}{\partial x} + \rho g_x + \mu\left(\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2}\right)$$

Lendo termo a termo:
- à esquerda, massa vezes aceleração: a local e a convectiva;
- $-\partial p/\partial x$: a força de pressão;
- $\rho g_x$: o peso;
- o termo com $\mu$: a força viscosa.

Sem viscosidade, elas viram as equações de Euler, e daí sai Bernoulli.

## Como a prova cobra

As equações completas não têm solução geral. A prova pede para **simplificar termo a termo** num escoamento simples e deduzir a equação que sobra. O roteiro:
- escolha o sistema de coordenadas que combina com a geometria: cartesiano para placas, cilíndrico para tubos e cilindros;
- escreva as hipóteses e risque cada termo que elas zeram, dizendo por quê;
- escreva as condições de contorno;
- integre.

Hipóteses comuns e o que cada uma zera:
- **regime permanente:** $\partial u/\partial t = 0$;
- **escoamento plano:** $w = 0$ e nada depende de $z$;
- **totalmente desenvolvido:** a velocidade não muda ao longo do escoamento, $\partial u/\partial x = 0$. Pela continuidade, $\partial v/\partial y = 0$, e com $v = 0$ na parede, $v = 0$ em todo lugar;
- com $v = 0$ e $\partial u/\partial x = 0$, **toda a aceleração convectiva some**.

## As condições de contorno

- **Não escorregamento:** na parede, o fluido tem a velocidade da parede (zero numa parede parada).
- **Superfície livre:** a tensão de cisalhamento é nula, $\mu\, \partial u/\partial y = 0$.
- **Simetria:** no plano de simetria, $\partial u/\partial y = 0$.

Esquecer a tensão nula na superfície livre, num filme que escorre, é o erro mais comum nessas questões.
