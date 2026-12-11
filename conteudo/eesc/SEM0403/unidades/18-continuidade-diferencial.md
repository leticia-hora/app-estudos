A análise integral (tópico 5) dá forças e vazões totais, mas não diz como a velocidade varia ponto a ponto. Para isso, as leis de conservação são aplicadas a um elemento infinitesimal, e viram **equações diferenciais**. A primeira é a da massa.

## A equação da continuidade

Num cubo infinitesimal de lados $dx$, $dy$ e $dz$, a massa que entra menos a que sai é igual ao quanto ela se acumula dentro. No limite:

$$\frac{\partial \rho}{\partial t} + \frac{\partial (\rho u)}{\partial x} + \frac{\partial (\rho v)}{\partial y} + \frac{\partial (\rho w)}{\partial z} = 0$$

Para um escoamento **incompressível** ($\rho$ constante), sobra só

$$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$$

Vale mesmo em regime transitório. Um campo de velocidade que não satisfaz essa equação não pode ser o de um líquido.

## Usando a continuidade para achar uma componente

Se $u$ é conhecida, a continuidade dá a outra componente, a menos de uma função que se acerta com uma condição de contorno.

**Exemplo.** Num escoamento plano incompressível com $u = 3x^2 - y^2$:

$$\frac{\partial v}{\partial y} = -\frac{\partial u}{\partial x} = -6x \quad \Rightarrow \quad v = -6xy + f(x)$$

Se $v = 0$ em $y = 0$ para todo $x$, então $f(x) = 0$ e $v = -6xy$.

A prova faz isso numa camada limite: com o perfil $u(x, y)$ dado, a continuidade mostra que existe uma velocidade $v$ para fora da placa.

## A função corrente

![Linhas de corrente de um escoamento num canto: hipérboles com x vezes y constante. O fluido desce junto ao eixo y, faz a curva perto da origem e sai junto ao eixo x. Na origem, o ponto de estagnação.](../figuras/canto.svg)

Num escoamento plano incompressível, define-se a **função corrente** $\psi(x, y)$ por

$$u = \frac{\partial \psi}{\partial y} \qquad v = -\frac{\partial \psi}{\partial x}$$

Com essa definição, a continuidade é satisfeita sozinha. E ela tem dois significados úteis:
- as curvas $\psi = $ constante são as **linhas de corrente**;
- a diferença de $\psi$ entre duas linhas de corrente é a **vazão por unidade de largura** que passa entre elas.

No escoamento do canto, $u = 2x$ e $v = -2y$ dão $\psi = 2xy$: as hipérboles $xy = C$ da cinemática.
