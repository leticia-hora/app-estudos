## O que cai na prova
- **Só uma das linhas de professor cobra, na segunda prova:**
  - a barra em vibração longitudinal: modos e frequências, livre e livre ou engastada e livre;
  - o esboço dos primeiros modos, com os nós;
  - a resposta a um deslocamento inicial, com três modos.
- **Vigas e discretização:** estão no programa, mas não apareceram nas provas analisadas.

## Conceitos-chave
- **Sistema contínuo:** a massa e a elasticidade estão espalhadas, e o sistema tem infinitos graus de liberdade e infinitas frequências naturais.
- **Barra:**
  - a equação é a da onda, com a velocidade $c = \sqrt{E/\rho}$;
  - as condições nas pontas escolhem as frequências: no engaste, $u = 0$; na ponta livre, $\partial u/\partial x = 0$;
  - engastada e livre, as frequências são os múltiplos ímpares da primeira; livre e livre, todos os múltiplos, mais a frequência zero do corpo rígido.
- **Resposta livre:** a soma dos modos, com as constantes tiradas das condições iniciais pela ortogonalidade. Na barra, ela é periódica, porque as frequências são múltiplas.
- **Viga:** as frequências não são múltiplas da primeira. O método de Rayleigh estima a primeira, sempre para cima.
- **Discretização:** massas concentradas ligadas por molas viram um problema da P2. Poucas massas acertam só os primeiros modos.

![Os três primeiros modos da barra engastada e livre e da barra livre e livre.](../figuras/modos-barra.svg)

## Fórmulas
- Barra: $\dfrac{\partial^2 u}{\partial t^2} = c^2\dfrac{\partial^2 u}{\partial x^2}$, com $c = \sqrt{E/\rho}$.
- Engastada e livre: $\omega_n = \dfrac{(2n - 1)\pi c}{2l}$, com $U_n = \operatorname{sen}\dfrac{(2n - 1)\pi x}{2l}$.
- Livre e livre: $\omega_n = \dfrac{n\pi c}{l}$, com $n = 0, 1, 2, \dots$ e $U_n = \cos\dfrac{n\pi x}{l}$.
  - **Engastada nas duas pontas:** o mesmo $\omega_n$, com $n$ a partir de 1 e $U_n = \operatorname{sen}(n\pi x/l)$.
- Resposta livre, com os modos em seno: $C_n = \dfrac{2}{l}\int_0^l u_0\,U_n\,dx$.
  - **Barra esticada e solta:** $C_n = \dfrac{8\delta\,(-1)^{n+1}}{\pi^2(2n - 1)^2}$, com o alongamento $\delta = F_0l/(EA)$.
- Viga: $\omega_n = (\beta_nl)^2\sqrt{\dfrac{EI}{\rho Al^4}}$, com $\beta_nl = n\pi$ na biapoiada e $1{,}875$ e $4{,}694$ na viga em balanço.
- Rayleigh: $\omega^2 \approx \dfrac{\int_0^l EI\,(W'')^2\,dx}{\int_0^l \rho A\,W^2\,dx}$, com uma forma $W$ que respeite as pontas.

## Armadilhas
- Na barra livre e livre, a frequência zero não conta como a primeira frequência elástica, mas existe.
- Engastada e livre usa quartos de onda ($f_1 = c/4l$); livre e livre e engastada nas duas pontas, meias ondas ($f_1 = c/2l$).
- Frequência em rad/s ou em Hz.
- Na viga, os $\beta_nl$ entram ao quadrado.
- O método de Rayleigh dá um valor acima do exato.
- Um modelo de poucas massas acerta o primeiro modo e erra muito os de cima.

## Sei fazer?
- [31-barra-longitudinal] Achar as frequências e os modos de uma barra engastada e livre ou livre e livre, com os nós
- [32-resposta-livre-da-barra] Achar a resposta de uma barra a um deslocamento inicial pela soma dos modos
- [33-vigas-e-discretizacao] Calcular a frequência de uma viga e estimá-la por Rayleigh ou por massas concentradas
