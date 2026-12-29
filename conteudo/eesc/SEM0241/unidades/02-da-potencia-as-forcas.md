O catálogo do motor dá a potência e a rotação. O projeto do eixo precisa de forças. O caminho entre os dois é o **momento de torção**:

$$M_t = \frac{P}{\omega}, \qquad \omega = \frac{2\pi n}{60}$$

Com $P$ em kW e $n$ em rpm, $M_t = 9550\,P/n$, em ${\text{N}\cdot\text{m}}$. As provas gostam de HP: $1\ \text{HP} = 745{,}7\ \text{W}$, e a conta vira $M_t = 7121\,P/n$.

## Engrenagens de dentes retos

![Par de engrenagens separadas no contato. Na motora, que gira no sentido anti-horário, a força tangencial é contra o movimento; na movida, a favor; as radiais apontam para o centro de cada roda.](../figuras/par-de-engrenagens.svg)

A força entre os dentes age ao longo da linha de ação, inclinada do **ângulo de pressão** $\alpha$, quase sempre $20°$. Ela se separa em duas:

$$F_t = \frac{2M_t}{d_p}, \qquad F_r = F_t\,\operatorname{tg}\alpha$$

- $F_t$, a **tangencial**, é a que transmite o momento; $d_p$ é o diâmetro primitivo.
- $F_r$, a **radial**, só empurra uma roda para longe da outra.

O sentido decide os sinais dos diagramas:
- na **movida**, $F_t$ aponta no sentido do movimento, porque é ela que faz a roda girar;
- na **motora**, contra o movimento, porque é a resistência;
- a radial aponta sempre para o centro da roda, e não muda quando a máquina inverte o giro. A tangencial muda.

Nas helicoidais, com ângulo de hélice $\beta$, aparece ainda uma força axial:

$$F_a = F_t\,\operatorname{tg}\beta, \qquad F_r = \frac{F_t\,\operatorname{tg}\alpha_n}{\cos\beta}$$

## Do dente para o eixo

![A força tangencial no dente equivale à mesma força no centro da roda mais o momento de torção M igual a F vezes o raio.](../figuras/forca-no-eixo.svg)

O eixo recebe a força no centro da roda. Mover $F_t$ da circunferência para o centro cria o momento de torção $F_t\,d_p/2$. Mover $F_r$ não cria nada, porque ela já passa pelo centro. Mover $F_a$ cria um **momento de flexão concentrado**, $F_a\,d_p/2$.

## Correias
Numa polia, o ramo tenso puxa com $T_1$, e o frouxo, com $T_2$. A diferença transmite o momento, e a soma flete o eixo:

$$T_1 - T_2 = \frac{2M_t}{D}$$

$$F_{eixo} \approx T_1 + T_2$$

A segunda conta vale para ramos quase paralelos. Uma correia carrega o eixo bem mais do que uma engrenagem do mesmo diâmetro.

**Exemplo.** Um eixo transmite $10\ \text{kW}$ a $1000\ \text{rpm}$ por uma roda de dentes retos com $d_p = 100\ \text{mm}$ e $\alpha = 20°$: $M_t = 95{,}5\ {\text{N}\cdot\text{m}}$, $F_t = 1910\ \text{N}$ e $F_r = 695\ \text{N}$.
